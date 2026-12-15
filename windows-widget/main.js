"use strict";
const { app, BrowserWindow, Menu, Tray, ipcMain, nativeImage, nativeTheme, net, powerMonitor, protocol, safeStorage, screen, shell } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { HaClient, wsUrl } = require("./ha-client.js");

const ORIGIN = "app://widget";
const WIDTH = 380;
const ZOOMS = { small: 0.8, medium: 1, large: 1.25 };
// dossiers servis aux fenêtres : /ui (pages), /dist (cartes du dépôt, telles quelles) et /mdi (icônes)
const ROOTS = {
  ui: path.join(__dirname, "ui"),
  dist: path.join(__dirname, "..", "dist"),
  mdi: path.join(__dirname, "node_modules", "@mdi", "svg", "svg"),
  yaml: path.join(__dirname, "node_modules", "js-yaml", "dist"),
};
// widgets : [{ id, card (null = démo), pos, onTop }]
const DEFAULTS = { url: "", token: "", size: "medium", widgets: [] };

protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

let cfg, client = null, settings = null, selected = null, tray = null;
const windows = new Map(); // id du widget → { win, height }
const cfgFile = () => path.join(app.getPath("userData"), "widget.json");

function loadCfg() {
  let c;
  try { c = { ...DEFAULTS, ...JSON.parse(fs.readFileSync(cfgFile(), "utf8")) }; } catch { c = { ...DEFAULTS }; }
  if (!c.widgets.length) {
    // 1re version : un seul widget, avec la carte lave-linge
    const { type, ...rest } = c.card || {};
    const card = type ? { type: "custom:appliance-card", appliance: type.replace(/^custom:/, ""), ...rest } : null;
    c.widgets = [{ id: crypto.randomUUID(), card, pos: c.pos || null, onTop: !!c.onTop }];
  }
  delete c.card; delete c.pos; delete c.onTop;
  return c;
}
function saveCfg() {
  fs.mkdirSync(path.dirname(cfgFile()), { recursive: true });
  fs.writeFileSync(cfgFile() + ".tmp", JSON.stringify(cfg, null, 2));
  fs.renameSync(cfgFile() + ".tmp", cfgFile());
}
// jeton chiffré par Windows (DPAPI) : lié à ce compte Windows, jamais transmis aux fenêtres
const encrypt = (t) => {
  if (!safeStorage.isEncryptionAvailable()) throw new Error("Le chiffrement de Windows est indisponible : jeton non enregistré.");
  return safeStorage.encryptString(t).toString("base64");
};
const decrypt = (t) => { try { return safeStorage.decryptString(Buffer.from(t, "base64")); } catch { return ""; } };

const send = (win, channel, data) => { if (win && !win.isDestroyed()) win.webContents.send(channel, data); };
const sendAll = (channel, data) => { for (const { win } of windows.values()) send(win, channel, data); };
const home = () => ({ status: client ? client.status : "offline", states: client ? client.states : {}, info: client ? client.info : {}, dark: nativeTheme.shouldUseDarkColors });
const snapshot = (w) => ({ ...home(), demo: !w.card, card: w.card, onTop: w.onTop });
const refresh = () => { for (const w of cfg.widgets) send(windows.get(w.id)?.win, "snapshot", snapshot(w)); };
const settingsData = () => ({ ...home(), url: cfg.url, hasToken: !!cfg.token, selected, widgets: cfg.widgets.map(({ id, card }) => ({ id, card })) });
const refreshSettings = () => send(settings, "settings", settingsData());

/* ---------- Home Assistant ---------- */
function connect() {
  if (client) client.close();
  client = null;
  const token = cfg.token && decrypt(cfg.token);
  if (!cfg.url || !token) return;
  const c = (client = new HaClient(cfg.url, token));
  let batch = null;
  c.on("status", (s) => { sendAll("status", s); send(settings, "status", s); });
  c.on("ready", () => { refresh(); refreshSettings(); });
  // changements regroupés : une grosse installation en envoie des dizaines par seconde
  c.on("states", (changed) => {
    if (batch) { Object.assign(batch, changed); return; }
    batch = { ...changed };
    setTimeout(() => { if (client === c) sendAll("states", batch); batch = null; }, 200);
  });
  c.connect();
}

/* ---------- Fenêtres ---------- */
function makeWindow(page, opts) {
  const win = new BrowserWindow({
    show: false, ...opts,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (e) => e.preventDefault());
  // Electron n'a pas de menu au clic droit par défaut
  win.webContents.on("context-menu", (e, p) => {
    if (!p.isEditable) return;
    const f = p.editFlags;
    Menu.buildFromTemplate([
      { label: "Couper", role: "cut", enabled: f.canCut }, { label: "Copier", role: "copy", enabled: f.canCopy },
      { label: "Coller", role: "paste", enabled: f.canPaste }, { type: "separator" },
      { label: "Tout sélectionner", role: "selectAll", enabled: f.canSelectAll },
    ]).popup({ window: win });
  });
  win.once("ready-to-show", () => win.show());
  win.loadURL(`${ORIGIN}/ui/${page}`);
  return win;
}

const zoom = () => ZOOMS[cfg.size] || 1;
function bounds(w) {
  const width = Math.round(WIDTH * zoom()), height = Math.round((windows.get(w.id)?.height || 240) * zoom());
  const area = screen.getPrimaryDisplay().workArea;
  // sans position enregistrée : rangés de droite à gauche en haut de l'écran
  const p = w.pos || { x: area.x + area.width - (width + 12) * (cfg.widgets.indexOf(w) + 1) - 12, y: area.y + 24 };
  // écran débranché ou résolution changée : le widget revient dans la zone visible
  const a = screen.getDisplayMatching({ ...p, width, height }).workArea;
  return { x: Math.max(a.x, Math.min(p.x, a.x + a.width - width)), y: Math.max(a.y, Math.min(p.y, a.y + a.height - height)), width, height };
}
function place(w) {
  const o = windows.get(w.id);
  if (!o) return;
  o.win.webContents.setZoomFactor(zoom());
  o.win.setBounds(bounds(w));
}
const placeAll = () => cfg.widgets.forEach(place);
function openWidget(w) {
  const win = makeWindow("widget.html", {
    ...bounds(w), frame: false, transparent: true, hasShadow: false, resizable: false, maximizable: false, minimizable: false,
    fullscreenable: false, skipTaskbar: true, alwaysOnTop: w.onTop, title: "Appliance Widget",
  });
  windows.set(w.id, { win, height: 240 });
  win.webContents.on("did-finish-load", () => place(w));
  win.on("moved", () => { const [x, y] = win.getPosition(); w.pos = { x, y }; saveCfg(); });
  win.on("closed", () => windows.delete(w.id));
}
const showWidgets = () => { for (const w of cfg.widgets) { const o = windows.get(w.id); if (o) o.win.show(); else openWidget(w); } };
function openSettings(id) {
  selected = cfg.widgets.some((w) => w.id === id) ? id : cfg.widgets[0].id;
  if (settings) { refreshSettings(); settings.show(); settings.focus(); return; }
  settings = makeWindow("settings.html", { width: 560, height: 860, title: "Réglages des widgets", autoHideMenuBar: true, backgroundColor: "#16181b" });
  settings.on("closed", () => { settings = null; });
}
function addWidget() {
  const w = { id: crypto.randomUUID(), card: null, pos: null, onTop: false };
  cfg.widgets.push(w); saveCfg();
  openWidget(w); openSettings(w.id);
}

// lancé avec « npm start », l'exécutable est electron.exe : il lui faut le dossier de l'app en argument
const login = () => ({ path: process.execPath, args: app.isPackaged ? [] : [`"${app.getAppPath()}"`] });
function menu() {
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: "Afficher les widgets", click: showWidgets },
    { label: "Ajouter un widget", click: addWidget },
    { label: "Réglages…", click: () => openSettings() },
    { type: "separator" },
    { label: "Taille", submenu: [["small", "Petite"], ["medium", "Moyenne"], ["large", "Grande"]].map(([k, label]) => (
      { label, type: "radio", checked: cfg.size === k, click: () => { cfg.size = k; saveCfg(); placeAll(); } })) },
    { label: "Lancer au démarrage de Windows", type: "checkbox", checked: app.getLoginItemSettings(login()).openAtLogin,
      click: (i) => app.setLoginItemSettings({ ...login(), openAtLogin: i.checked }) },
    { type: "separator" },
    { label: "Quitter", click: () => app.quit() },
  ]));
}

/* ---------- Échanges avec les fenêtres ---------- */
function handle(channel, fn) {
  ipcMain.handle(channel, async (e, ...args) => {
    if (!e.senderFrame || !e.senderFrame.url.startsWith(ORIGIN + "/")) throw new Error("Origine refusée");
    // l'erreur est renvoyée comme une valeur : Electron ne garde ni son code ni son message tel quel
    try { return { ok: await fn(e.sender, ...args) }; } catch (err) { return { error: err.message }; }
  });
}
// widget dont la fenêtre envoie le message
const own = (sender) => {
  const w = cfg.widgets.find((x) => windows.get(x.id)?.win.webContents === sender);
  if (!w) throw new Error("Widget inconnu");
  return w;
};
// lien d'une carte, absolu ou relatif à Home Assistant : ouvert dans le navigateur, http(s) seulement
const openLink = (link) => {
  const u = new URL(link, cfg.url);
  if (u.protocol === "http:" || u.protocol === "https:") return shell.openExternal(u.href);
};
handle("snapshot", (s) => snapshot(own(s)));
handle("ws", (s, msg) => { if (!client) throw new Error("Home Assistant n'est pas connecté"); return client.call(msg); });
handle("height", (s, h) => {
  const w = own(s);
  if (Number.isFinite(h) && h > 0) { windows.get(w.id).height = Math.min(Math.ceil(h), 2000); place(w); }
});
handle("toggle-top", (s) => {
  const w = own(s);
  w.onTop = !w.onTop; saveCfg();
  windows.get(w.id).win.setAlwaysOnTop(w.onTop);
  refresh();
});
handle("open-settings", (s) => openSettings(own(s).id));
handle("open-link", (s, link) => openLink(String(link)));
handle("settings", settingsData);
handle("add-widget", addWidget);
handle("remove-widget", (s, id) => {
  if (cfg.widgets.length < 2) throw new Error("Il faut garder au moins un widget.");
  cfg.widgets = cfg.widgets.filter((w) => w.id !== id); saveCfg();
  windows.get(id)?.win.destroy();
  selected = cfg.widgets[0].id; refreshSettings();
});
handle("save-card", (s, id, card) => {
  const w = cfg.widgets.find((x) => x.id === id);
  if (!w) throw new Error("Widget inconnu");
  w.card = card; saveCfg(); refresh();
});
handle("connect", (s, { url, token }) => {
  url = String(url).trim();
  if (!/^[a-z]+:\/\//i.test(url)) url = "http://" + url; // « 192.168.1.10:8123 » : http par défaut
  try { wsUrl(url); } catch { throw new Error("Adresse invalide. Exemple : http://192.168.1.10:8123"); }
  // une nouvelle adresse exige de ressaisir le jeton : l'ancien ne doit pas partir vers un autre serveur
  if (!token && (!cfg.token || new URL(url).origin !== new URL(cfg.url).origin)) throw new Error("Saisis le jeton d'accès pour cette adresse.");
  if (token) cfg.token = encrypt(String(token).trim());
  cfg.url = url;
  saveCfg(); connect(); refresh();
  return url;
});

/* ---------- Démarrage ---------- */
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", showWidgets);
  app.on("window-all-closed", () => { /* l'app reste dans la zone de notification */ });
  app.whenReady().then(() => {
    protocol.handle("app", async (req) => {
      const { pathname, search } = new URL(req.url);
      // images de Home Assistant (pochettes, caméras, /local) : relayées, et rien d'autre que des images ou des vidéos
      if (/^\/(api|local|media|hacsfiles)\//.test(pathname)) {
        if (!cfg.url || req.method !== "GET") return new Response("", { status: 404 });
        const r = await net.fetch(new URL(pathname + search, cfg.url).href, { credentials: "omit" }).catch(() => null);
        return r && r.ok && /^(image|video|multipart\/x-mixed-replace)/.test(r.headers.get("content-type") || "") ? r : new Response("", { status: 404 });
      }
      const [, root, ...rest] = decodeURIComponent(pathname).split("/");
      const base = Object.hasOwn(ROOTS, root) && ROOTS[root], file = base && path.resolve(base, ...rest);
      if (!file || !file.startsWith(base + path.sep) || !fs.existsSync(file)) return new Response("", { status: 404 });
      return net.fetch(pathToFileURL(file).href);
    });
    cfg = loadCfg();
    tray = new Tray(nativeImage.createFromPath(path.join(__dirname, "ui", "icon.png")));
    tray.setToolTip("Appliance Widget");
    tray.on("click", showWidgets);
    menu(); showWidgets(); connect();
    nativeTheme.on("updated", refresh);
    screen.on("display-metrics-changed", placeAll);
    screen.on("display-removed", placeAll);
    powerMonitor.on("resume", connect);
  });
}
