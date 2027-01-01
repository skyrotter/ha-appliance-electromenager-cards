// Records a GIF of one or more cards with simulated entities: node .claude/skills/gif-carte/gif.cjs <scene.cjs> <docs/name.gif>
// Needs Chrome or Edge and ffmpeg, no npm package. The scene format is described in SKILL.md, next to this file.
'use strict';
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '../../..');
const [sceneFile, outFile] = process.argv.slice(2);
if (!sceneFile || !/\.gif$/i.test(outFile || '')) { console.error('Usage: node .claude/skills/gif-carte/gif.cjs <scene.cjs> <output.gif>'); process.exit(2); }

const scene = { width: 480, columns: 1, theme: 'light', language: 'en', fps: 10, colors: 128, states: {}, steps: [], ...require(path.resolve(sceneFile)) };
if (!scene.cards?.length) throw new Error('scene: cards is empty');
if (!(scene.duration > 0)) throw new Error('scene: duration (ms) is missing');
scene.steps.forEach((s, i) => { if (!(s.at > (i ? scene.steps[i - 1].at : 0) && s.at < scene.duration)) throw new Error(`scene: step ${i + 1}: "at" must grow and stay below duration`); });
const hasCaption = [scene, ...scene.steps].some((s) => s.caption);

const CHROME = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && fs.existsSync(p));
if (!CHROME) throw new Error('Chrome or Edge not found: set CHROME_BIN');
if (spawnSync('ffmpeg', ['-version']).error) throw new Error('ffmpeg not found in PATH');

// runs in the page
function client(scene) {
  const icons = new Map();
  window.report = { errors: [], icons: [] };
  addEventListener('error', (e) => report.errors.push(e.message));
  addEventListener('unhandledrejection', (e) => report.errors.push(String(e.reason)));
  customElements.define('ha-card', class extends HTMLElement {
    // the card border and background come from Home Assistant, and the page style does not reach inside the card
    connectedCallback() { this.style.cssText += ';display:block;background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:12px'; }
  });
  customElements.define('ha-icon', class extends HTMLElement {
    static observedAttributes = ['icon'];
    connectedCallback() { this.draw(); }
    attributeChangedCallback() { this.draw(); }
    async draw() {
      const name = (this.getAttribute('icon') || '').replace('mdi:', '');
      this.style.cssText += ';display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)';
      if (!name) { this.innerHTML = ''; return; }
      if (!icons.has(name)) icons.set(name, fetch(`/icon/${name}.svg`).then((r) => (r.ok ? r.text() : (report.icons.push(name), ''))));
      const svg = await icons.get(name);
      if ((this.getAttribute('icon') || '').replace('mdi:', '') !== name) return;
      this.innerHTML = svg;
      const el = this.querySelector('svg');
      if (el) { el.setAttribute('width', '100%'); el.setAttribute('height', '100%'); }
    }
  });
  const grid = document.getElementById('grid'), cap = document.getElementById('cap');
  let states, els;
  const put = (list) => {
    for (const [id, v] of Object.entries(list || {})) {
      const o = v !== null && typeof v === 'object' ? v : { state: v };
      const old = states[id];
      states[id] = { entity_id: id, state: String(o.state ?? old?.state), attributes: { ...old?.attributes, ...o.attributes }, last_changed: new Date(Date.now() - (o.minutes_ago || 0) * 6e4).toISOString() };
      states[id].last_updated = states[id].last_changed;
    }
  };
  const push = () => els.forEach((e) => { e.hass = { states: { ...states }, language: scene.language, locale: { language: scene.language }, config: {}, callService: async () => {}, callWS: async () => ({}) }; });
  const caption = (s) => { if (s.caption !== undefined) cap.textContent = s.caption; };
  window.reset = () => {
    states = {}; grid.textContent = ''; cap.textContent = '';
    put(scene.states); caption(scene);
    els = scene.cards.map((c) => {
      const type = c.type.replace('custom:', '');
      if (!customElements.get(type)) throw new Error(`unknown card: ${type}`);
      const e = document.createElement(type);
      e.setConfig({ language: scene.language, ...c });
      grid.append(e);
      return e;
    });
    push();
  };
  window.step = (i) => {
    const s = scene.steps[i];
    caption(s);
    put(s.states);
    if (s.config) els.forEach((e, n) => e.setConfig({ language: scene.language, ...scene.cards[n], ...(Array.isArray(s.config) ? s.config[n] : s.config) }));
    push();
    if (s.click) {
      const [n, selector] = s.click, target = els[n]?.shadowRoot.querySelector(selector);
      if (!target) throw new Error(`step ${i + 1}: "${selector}" not found in card ${n}`);
      target.click();
    }
  };
  addEventListener('appliance-cards-ready', () => { window.ready = true; });
}

const COLORS = scene.theme === 'dark'
  ? { page: '#111315', card: '#1c1f23', text: '#e6e6e6', second: '#9da3aa', back: '#2a2e33', line: '#33383e', cap: '#64b5f6' }
  : { page: '#fafafa', card: '#fff', text: '#212121', second: '#727272', back: '#e9e9e9', line: '#e0e0e0', cap: '#1565c0' };
// overflow hidden: no scrollbar; align-items start and height auto: cards keep their own height
const PAGE = `<!doctype html><meta charset="utf-8"><style>
html{--primary-color:#03a9f4;--error-color:#db4437;--success-color:#43a047;--warning-color:#ffa600;--disabled-text-color:#8a8a8a;--primary-text-color:${COLORS.text};--secondary-text-color:${COLORS.second};--card-background-color:${COLORS.card};--ha-card-background:${COLORS.card};--primary-background-color:${COLORS.page};--secondary-background-color:${COLORS.back};--divider-color:${COLORS.line}}
body{margin:0;overflow:hidden;background:${COLORS.page};color:${COLORS.text};font:14px/1.45 Roboto,"Segoe UI",system-ui,sans-serif}
#cap{height:38px;display:${hasCaption ? 'flex' : 'none'};align-items:center;justify-content:center;font:600 16px Consolas,monospace;color:${COLORS.cap}}
#grid{display:grid;grid-template-columns:repeat(${scene.columns},minmax(0,1fr));gap:12px;padding:${hasCaption ? 0 : 14}px 14px 14px;align-items:start}#grid>*{height:auto}
</style><div id="all"><div id="cap"></div><div id="grid"></div></div>
<script>window.__acWantAll=true;(${client})(${JSON.stringify(scene).replace(/</g, '\\u003c')})</script>
<script type="module" src="/dist/ha-appliance-electromenager-cards.js"></script>`;

const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const ICONS = path.join(os.tmpdir(), 'gif-carte-icons'); // icons come from Iconify once, then from this folder
const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const send = (code, type, body) => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };
  if (url === '/') return send(200, 'text/html; charset=utf-8', PAGE);
  const icon = url.match(/^\/icon\/([a-z0-9-]+)\.svg$/)?.[1];
  if (icon) {
    const f = path.join(ICONS, `${icon}.svg`);
    if (!fs.existsSync(f)) {
      const r = await fetch(`https://api.iconify.design/mdi/${icon}.svg`).catch(() => null);
      const svg = r?.ok ? await r.text() : '';
      if (!svg.startsWith('<svg')) return send(404, 'text/plain', '');
      fs.mkdirSync(ICONS, { recursive: true });
      fs.writeFileSync(f, svg);
    }
    return send(200, MIME['.svg'], fs.readFileSync(f));
  }
  const f = path.join(ROOT, url);
  if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return send(404, 'text/plain', '');
  send(200, MIME[path.extname(f)] || 'application/octet-stream', fs.readFileSync(f));
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ffmpeg = (...args) => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { encoding: 'utf8' }); if (r.status) throw new Error(`ffmpeg: ${r.stderr}`); };

async function main() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gif-carte-'));
  const frames = path.join(tmp, 'frames'), picks = path.join(tmp, 'picks');
  fs.mkdirSync(frames); fs.mkdirSync(picks);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${path.join(tmp, 'profile')}`, 'about:blank']);
  try {
    const browserWs = await new Promise((resolve, reject) => {
      let log = '';
      const t = setTimeout(() => reject(new Error('Chrome did not start')), 30000);
      chrome.on('error', reject);
      chrome.stderr.on('data', (d) => { log += d; const m = log.match(/listening on (ws:\S+)/); if (m) { clearTimeout(t); resolve(m[1]); } });
    });
    const tabs = await (await fetch(browserWs.replace('ws:', 'http:').replace(/\/devtools.*/, '/json/list'))).json();
    const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0;
    const pending = new Map();
    ws.onmessage = (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); };
    const call = (method, params = {}) => new Promise((resolve, reject) => {
      pending.set(++id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
    const run = async (expression) => {
      const r = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    const size = (height) => call('Emulation.setDeviceMetricsOverride', { width: scene.width, height, deviceScaleFactor: 1, mobile: false });
    await size(scene.height || 800);
    await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
    for (const t0 = Date.now(); !await run('!!window.ready');) { if (Date.now() - t0 > 30000) throw new Error(`cards not loaded: ${await run('JSON.stringify(window.report)')}`); await wait(200); }

    // rehearsal: loads every photo and icon, and finds the tallest step
    const measure = () => run('Math.ceil(document.getElementById("all").getBoundingClientRect().height)');
    await run('reset()'); await wait(1500);
    let height = await measure();
    for (let i = 0; i < scene.steps.length; i++) { await run(`step(${i})`); await wait(500); height = Math.max(height, await measure()); }
    if (scene.height && scene.height < height) console.warn(`WARNING: height ${scene.height} cuts the page, ${height} needed`);
    height = scene.height || height;
    await size(height);
    await run('reset()'); await wait(1000);

    // real time recording: each frame keeps its true duration
    const t0 = Date.now(), files = [], last = [];
    for (let next = 0; Date.now() - t0 < scene.duration;) {
      if (next < scene.steps.length && Date.now() - t0 >= scene.steps[next].at) { last.push(files.length - 1); await run(`step(${next++})`); }
      const at = Date.now(), { data } = await call('Page.captureScreenshot', { format: 'png' });
      const file = path.join(frames, `${String(files.length).padStart(5, '0')}.png`).replace(/\\/g, '/');
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
      files.push({ file, at });
      await wait(Math.max(0, 1000 / scene.fps - (Date.now() - at)));
    }
    last.push(files.length - 1);
    const end = Date.now(), list = path.join(tmp, 'list.txt');
    fs.writeFileSync(list, files.map((f, i) => `file '${f.file}'\nduration ${((files[i + 1]?.at ?? end) - f.at) / 1000}\n`).join('') + `file '${files.at(-1).file}'\n`);

    const report = await run('window.report');
    if (report.errors.length) throw new Error(`errors in the page:\n${[...new Set(report.errors)].join('\n')}`);
    if (report.icons.length) console.warn(`WARNING: icons not found: ${[...new Set(report.icons)].join(', ')}`);

    fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
    ffmpeg('-f', 'concat', '-safe', '0', '-i', list, '-filter_complex', `fps=${scene.fps},split[a][b];[a]palettegen=max_colors=${scene.colors}[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`, '-loop', '0', path.resolve(outFile));

    // one picture with the last frame of each step, before the GIF compression
    last.forEach((n, i) => fs.copyFileSync(files[Math.max(0, n)].file, path.join(picks, `${String(i).padStart(3, '0')}.png`)));
    const cols = last.length > 1 && scene.width < 700 ? 2 : 1, sheet = path.join(os.tmpdir(), `${path.basename(outFile, '.gif')}-steps.png`);
    ffmpeg('-i', path.join(picks, '%03d.png'), '-vf', `tile=${cols}x${Math.ceil(last.length / cols)}:padding=6:color=red`, '-frames:v', '1', sheet);
    console.log(`${outFile}: ${scene.width}x${height}, ${files.length} frames in ${(end - t0) / 1000} s, ${Math.round(fs.statSync(outFile).size / 1024)} KB`);
    console.log(`steps to check: ${sheet}`);
    ws.close();
  } finally {
    const closed = new Promise((r) => chrome.once('exit', r));
    if (chrome.exitCode === null && chrome.kill()) await closed;
    server.close();
    try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch (e) { console.warn(`temporary folder left: ${tmp} (${e.code})`); }
  }
}
main().then(() => process.exit(0), (e) => { console.error(e.message); process.exit(1); });
