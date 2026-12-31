"use strict";
// node test.cjs : client Home Assistant contre un faux serveur WebSocket, sans dépendance ni vraie installation
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { once } = require("node:events");
const http = require("node:http");
const { HaClient, applyEntities, wsUrl } = require("./ha-client.js");

const TOKEN = "jeton-de-test";

function frame(text) {
  const b = Buffer.from(text), h = b.length < 126 ? Buffer.from([0x81, b.length]) : Buffer.from([0x81, 126, b.length >> 8, b.length & 255]);
  return Buffer.concat([h, b]);
}
function fakeHa() {
  const ha = { sockets: new Set(), calls: [], pong: true, results: {}, server: http.createServer() };
  ha.server.on("upgrade", (req, sock) => {
    ha.sockets.add(sock); sock.on("close", () => ha.sockets.delete(sock)); sock.on("error", () => {});
    const key = crypto.createHash("sha1").update(req.headers["sec-websocket-key"] + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64");
    sock.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${key}\r\n\r\n`);
    const send = (m) => sock.write(frame(JSON.stringify(m)));
    send({ type: "auth_required" });
    let buf = Buffer.alloc(0);
    sock.on("data", (d) => {
      buf = Buffer.concat([buf, d]);
      while (buf.length >= 6) {
        let len = buf[1] & 127, o = 2;
        if (len === 126) { len = buf.readUInt16BE(2); o = 4; }
        if (buf.length < o + 4 + len) return;
        const mask = buf.subarray(o, o + 4), body = Buffer.from(buf.subarray(o + 4, o + 4 + len).map((x, i) => x ^ mask[i % 4])), op = buf[0] & 15;
        buf = buf.subarray(o + 4 + len);
        if (op === 8) { sock.end(); return; }
        const m = JSON.parse(body);
        if (m.type === "auth") { send({ type: m.access_token === TOKEN ? "auth_ok" : "auth_invalid" }); continue; }
        ha.calls.push(m);
        if (m.type === "ping") { if (ha.pong) send({ id: m.id, type: "pong" }); continue; }
        if (m.type === "refuse") { send({ id: m.id, type: "result", success: false, error: { code: "non", message: "refusé" } }); continue; }
        const result = { get_config: { language: "fr" }, "auth/current_user": { id: "u" }, "config/entity_registry/list_for_display": { entities: [{ ei: "sensor.p", di: "d1" }] } , ...ha.results }[m.type] ?? null;
        send({ id: m.id, type: "result", success: true, result });
        if (m.type === "subscribe_entities") {
          if (ha.skipSnapshot) { ha.skipSnapshot = false; continue; }
          ha.push = (event) => send({ id: m.id, type: "event", event });
          ha.push({ a: { "sensor.p": { s: "5", a: { unit_of_measurement: "W", device_class: "power" }, lc: 1000 } } });
        }
      }
    });
  });
  return ha;
}

async function main() {
  assert.equal(wsUrl("https://ha.test/sous/"), "wss://ha.test/sous/api/websocket");
  assert.equal(wsUrl("http://ha.test:8123"), "ws://ha.test:8123/api/websocket");
  assert.throws(() => wsUrl("ftp://ha.test"));

  const st = {};
  applyEntities(st, { a: { "a.b": { s: "1", a: { x: 1, y: 2 }, lc: 10, lu: 20 } } });
  applyEntities(st, { c: { "a.b": { "+": { s: "2", lc: 30, a: { z: 3 } }, "-": { a: ["x"] } } } });
  assert.deepEqual(st["a.b"], { entity_id: "a.b", state: "2", attributes: { y: 2, z: 3 }, last_changed: new Date(30000).toISOString(), last_updated: new Date(30000).toISOString() });
  assert.deepEqual(applyEntities(st, { r: ["a.b"] }), { "a.b": null });
  assert.deepEqual(st, {});

  const ha = fakeHa();
  ha.server.listen(0, "127.0.0.1"); await once(ha.server, "listening");
  const url = `http://127.0.0.1:${ha.server.address().port}`;

  const bad = new HaClient(url, "mauvais", { retryDelays: [10] });
  bad.connect();
  await new Promise((r) => { bad.on("status", (s) => s === "auth_invalid" && r()); });
  await new Promise((r) => { setTimeout(r, 60); });
  assert.equal(bad.status, "auth_invalid", "un jeton refusé n'est pas réessayé");
  bad.close();

  ha.skipSnapshot = true;
  const stalled = new HaClient(url, TOKEN, { retryDelays: [20], snapshotTimeout: 200 });
  const statuses = [];
  stalled.on("status", status => statuses.push(status));
  stalled.connect();
  await once(stalled, "ready", { signal: AbortSignal.timeout(3000) });
  assert.deepEqual(statuses, ["connecting", "offline", "connecting", "online"]);
  assert.equal(stalled.states["sensor.p"].state, "5");
  stalled.close();

  const c = new HaClient(url, TOKEN, { retryDelays: [20], pingEvery: 50, pingTimeout: 50 });
  c.connect(); await once(c, "ready");
  assert.equal(c.status, "online");
  assert.equal(c.states["sensor.p"].state, "5");
  assert.equal(c.info.config.language, "fr");
  assert.equal(c.info.entities["sensor.p"].device_id, "d1");
  ha.push({ c: { "sensor.p": { "+": { s: "1850", lc: 1010 } } } });
  const [changed] = await once(c, "states");
  assert.equal(changed["sensor.p"].state, "1850");
  assert.equal(changed["sensor.p"].attributes.unit_of_measurement, "W");
  await c.call({ type: "call_service", domain: "switch", service: "turn_on" });
  assert.ok(ha.calls.some((m) => m.service === "turn_on"));
  await assert.rejects(c.call({ type: "refuse" }), { message: "refusé", code: "non" });

  for (const s of ha.sockets) s.destroy(); // coupure réseau
  await once(c, "ready");
  ha.pong = false; // serveur muet : détecté par le ping
  await new Promise((r) => { c.on("status", (s) => s === "offline" && r()); });
  ha.pong = true;
  await once(c, "ready");
  c.close();
  for (const s of ha.sockets) s.destroy();
  ha.server.close();
  console.log("OK");
}

module.exports = { fakeHa, TOKEN };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
