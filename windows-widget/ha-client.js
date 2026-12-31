"use strict";
/*
 * Client WebSocket de Home Assistant (processus principal, sans dépendance).
 * Événements : "status" (connecting | online | offline | auth_invalid), "ready", "states" (entités modifiées ou supprimées).
 */
const { EventEmitter } = require("node:events");

const COMMAND_TIMEOUT = 30000;

/* https://maison.exemple/ → wss://maison.exemple/api/websocket */
function wsUrl(base) {
  const u = new URL(base);
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error("L'adresse doit commencer par http:// ou https://");
  u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
  u.pathname = u.pathname.replace(/\/+$/, "") + "/api/websocket";
  u.search = u.hash = "";
  return u.href;
}

const iso = (seconds) => new Date(seconds * 1000).toISOString();

/* Applique un message de subscribe_entities (format compressé) à `states` ; renvoie { id: état | null } pour ce qui a changé. */
function applyEntities(states, ev) {
  const out = {};
  for (const [id, s] of Object.entries(ev.a || {})) {
    out[id] = { entity_id: id, state: s.s, attributes: s.a || {}, last_changed: iso(s.lc), last_updated: iso(s.lu ?? s.lc) };
  }
  for (const [id, d] of Object.entries(ev.c || {})) {
    const old = states[id];
    if (!old) continue;
    const st = { ...old, attributes: { ...old.attributes } }, add = d["+"] || {};
    if (add.s !== undefined) st.state = add.s;
    Object.assign(st.attributes, add.a);
    for (const k of (d["-"] && d["-"].a) || []) delete st.attributes[k];
    if (add.lc !== undefined) st.last_changed = st.last_updated = iso(add.lc); // lu n'est envoyé que s'il diffère de lc
    if (add.lu !== undefined) st.last_updated = iso(add.lu);
    out[id] = st;
  }
  for (const id of ev.r || []) out[id] = null;
  for (const [id, st] of Object.entries(out)) { if (st) states[id] = st; else delete states[id]; }
  return out;
}

class HaClient extends EventEmitter {
  constructor(url, token, { retryDelays = [1000, 2000, 5000, 10000, 30000], pingEvery = 30000, pingTimeout = 10000, snapshotTimeout = 15000 } = {}) {
    super();
    Object.assign(this, { token, retryDelays, pingEvery, pingTimeout, snapshotTimeout });
    this.wsUrl = wsUrl(url);
    this.states = {}; this.info = {}; this.status = "offline";
    this.pending = new Map(); this.seq = 0; this.tries = 0; this.closed = false;
  }

  _status(s) { if (s !== this.status) { this.status = s; this.emit("status", s); } }

  connect() {
    if (this.closed) return;
    this._status("connecting");
    const ws = (this.ws = new WebSocket(this.wsUrl));
    const mine = () => this.ws === ws;
    this.openTimer = setTimeout(() => { if (mine()) this._drop(); }, 15000);
    ws.onmessage = (e) => { if (mine()) this._message(JSON.parse(e.data)); };
    ws.onclose = () => { if (mine()) this._drop(); };
    ws.onerror = () => { if (mine()) this._drop(); };
  }

  /* Abandonne la connexion en cours sans attendre la fin de la fermeture (réseau coupé, sortie de veille) et en reprogramme une. */
  _drop() {
    const ws = this.ws;
    this.ws = null;
    this._firstStates?.(); this._firstStates = null;
    clearTimeout(this.openTimer); clearInterval(this.pingTimer);
    try { if (ws) ws.close(); } catch { /* déjà fermée */ }
    for (const p of this.pending.values()) { clearTimeout(p.timer); p.reject(new Error("Connexion à Home Assistant perdue")); }
    this.pending.clear();
    if (this.closed || this.status === "auth_invalid") return;
    this._status("offline");
    const delay = this.retryDelays[Math.min(this.tries++, this.retryDelays.length - 1)];
    clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(() => this.connect(), delay);
  }

  _message(m) {
    for (const x of Array.isArray(m) ? m : [m]) this._one(x);
  }

  _one(m) {
    if (m.type === "auth_required") this.ws.send(JSON.stringify({ type: "auth", access_token: this.token }));
    else if (m.type === "auth_invalid") { this._status("auth_invalid"); this._drop(); }
    else if (m.type === "auth_ok") {
      const ws = this.ws;
      this._start(ws).catch(() => { if (this.ws === ws) this._drop(); });
    } else if (m.type === "event" && m.id === this.subId) {
      const changed = applyEntities(this.states, m.event);
      if (this.ready) this.emit("states", changed);
      else this._firstStates?.();
    } else if (m.type === "result" || m.type === "pong") {
      const p = this.pending.get(m.id);
      if (!p) return;
      this.pending.delete(m.id); clearTimeout(p.timer);
      if (m.type === "pong" || m.success) p.resolve(m.result);
      else p.reject(Object.assign(new Error((m.error && m.error.message) || "Erreur Home Assistant"), { code: m.error && m.error.code }));
    }
  }

  async _start(ws) {
    clearTimeout(this.openTimer);
    this.ready = false; this.states = {};
    const first = new Promise((r) => { this._firstStates = r; });
    const [config, user, registry] = await Promise.all([
      this.call({ type: "get_config" }),
      this.call({ type: "auth/current_user" }),
      this.call({ type: "config/entity_registry/list_for_display" }).catch(() => null),
      this.call({ type: "subscribe_entities" }, (id) => { this.subId = id; }),
    ]);
    if (this.ws !== ws) return;
    // L’abonnement peut être accepté sans que le premier état arrive.
    this.openTimer = setTimeout(() => { if (this.ws === ws) this._drop(); }, this.snapshotTimeout);
    await first;
    if (this.ws !== ws) return;
    clearTimeout(this.openTimer);
    this._firstStates = null;
    const entities = {};
    for (const e of (registry && registry.entities) || []) {
      entities[e.ei] = { entity_id: e.ei, device_id: e.di, area_id: e.ai, platform: e.pl, name: e.en, translation_key: e.tk, display_precision: e.dp,
        category: registry.entity_categories?.[e.ec], hidden: !!e.hb };
    }
    this.info = { config, user, entities };
    this.ready = true; this.tries = 0;
    this._status("online");
    this.emit("ready");
    this.pingTimer = setInterval(() => {
      this.call({ type: "ping" }, null, this.pingTimeout).catch(() => { if (this.ws === ws) this._drop(); });
    }, this.pingEvery);
  }

  call(msg, onId, timeout = COMMAND_TIMEOUT) {
    return new Promise((resolve, reject) => {
      if (!this.ws || this.ws.readyState !== 1) { reject(new Error("Home Assistant n'est pas connecté")); return; }
      const id = ++this.seq;
      if (onId) onId(id);
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error("Home Assistant ne répond pas")); }, timeout);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ ...msg, id }));
    });
  }

  close() {
    this.closed = true;
    clearTimeout(this.retryTimer);
    this._drop();
    this.removeAllListeners();
  }
}

module.exports = { HaClient, applyEntities, wsUrl };
