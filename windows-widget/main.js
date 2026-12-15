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
};
const DEFAULTS = { url: "", token: "", card: null, size: "medium", onTop: false, pos: null };

protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

let cfg, client = null, widget = null, settings = null, tray = null, height = 240;
const cfgFile = () => path.join(app.getPath("userData"), "widget.json");

function loadCfg() {
  try { return { ...DEFAULTS, ...JSON.parse(fs.readFileSync(cfgFile(), "utf8")) }; } catch { return { ...DEFAULTS }; }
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
const snapshot = () => ({
  demo: !cfg.card, card: cfg.card, onTop: cfg.onTop, dark: nativeTheme.shouldUseDarkColors,
  status: client ? client.status : "offline", url: cfg.url,
  states: client ? client.states : {}, info: client ? client.info : {},
});
const refresh = () => send(widget, "snapshot", snapshot());

/* ---------- Home Assistant ---------- */
const entityList = () => Object.values(client ? client.states : {}).map((s) => ({ id: s.entity_id, name: s.attributes.friendly_name || "", cls: s.attributes.device_class || "" }));

function connect() {
  if (client) client.close();
  client = null;
  const token = cfg.token && decrypt(cfg.token);
  if (!cfg.url || !token) return;
  const c = (client = new HaClient(cfg.url, token));
  let batch = null;
  c.on("status", (s) => { send(widget, "status", s); send(settings, "status", s); });
  c.on("ready", () => { refresh(); send(settings, "entities", entityList()); });
  // changements regroupés : une grosse installation en envoie des dizaines par seconde
  c.on("states", (changed) => {
    if (batch) { Object.assign(batch, changed); return; }
    batch = { ...changed };
    setTimeout(() => { if (client === c) send(widget, "states", batch); batch = null; }, 200);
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
  win.once("ready-to-show", () => win.show());
  win.loadURL(`${ORIGIN}/ui/${page}`);
  return win;
}

const zoom = () => ZOOMS[cfg.size] || 1;
function bounds() {
  const w = Math.round(WIDTH * zoom()), h = Math.round(height * zoom());
  const area = screen.getPrimaryDisplay().workArea;
  const p = cfg.pos || { x: area.x + area.width - w - 24, y: area.y + 24 };
  // écran débranché ou résolution changée : le widget revient dans la zone visible
  const a = screen.getDisplayMatching({ ...p, width: w, height: h }).workArea;
  return { x: Math.max(a.x, Math.min(p.x, a.x + a.width - w)), y: Math.max(a.y, Math.min(p.y, a.y + a.height - h)), width: w, height: h };
}
function place() {
  if (!widget) return;
  widget.webContents.setZoomFactor(zoom());
  widget.setBounds(bounds());
}
function openWidget() {
  widget = makeWindow("widget.html", {
    ...bounds(), frame: false, transparent: true, hasShadow: false, resizable: false, maximizable: false, minimizable: false,
    fullscreenable: false, skipTaskbar: true, alwaysOnTop: cfg.onTop, title: "Appliance Widget",
  });
  widget.webContents.on("did-finish-load", place);
  widget.on("moved", () => { const [x, y] = widget.getPosition(); cfg.pos = { x, y }; saveCfg(); });
  widget.on("closed", () => { widget = null; });
}
const showWidget = () => { if (widget) widget.show(); else openWidget(); };
function openSettings() {
  if (settings) { settings.show(); settings.focus(); return; }
  settings = makeWindow("settings.html", { width: 520, height: 820, title: "Réglages du widget", autoHideMenuBar: true, backgroundColor: "#16181b" });
  settings.on("closed", () => { settings = null; });
}

function setOnTop(v) {
  cfg.onTop = v; saveCfg();
  if (widget) widget.setAlwaysOnTop(v);
  refresh(); menu();
}
// lancé avec « npm start », l'exécutable est electron.exe : il lui faut le dossier de l'app en argument
const login = () => ({ path: process.execPath, args: app.isPackaged ? [] : [`"${app.getAppPath()}"`] });
function menu() {
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: "Afficher le widget", click: showWidget },
    { label: "Réglages…", click: openSettings },
    { type: "separator" },
    { label: "Toujours au premier plan", type: "checkbox", checked: cfg.onTop, click: (i) => setOnTop(i.checked) },
    { label: "Taille", submenu: [["small", "Petite"], ["medium", "Moyenne"], ["large", "Grande"]].map(([k, label]) => (
      { label, type: "radio", checked: cfg.size === k, click: () => { cfg.size = k; saveCfg(); place(); } })) },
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
    try { return { ok: await fn(...args) }; } catch (err) { return { error: err.message, code: err.code }; }
  });
}
handle("snapshot", snapshot);
handle("ws", (msg) => { if (!client) throw new Error("Home Assistant n'est pas connecté"); return client.call(msg); });
handle("height", (h) => { if (Number.isFinite(h) && h > 0) { height = Math.min(Math.ceil(h), 2000); place(); } });
handle("toggle-top", () => setOnTop(!cfg.onTop));
handle("open-settings", openSettings);
handle("open-entity", (id) => {
  if (!cfg.url || !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(id)) return;
  const u = new URL(cfg.url);
  u.pathname = u.pathname.replace(/\/+$/, "") + "/history";
  u.search = new URLSearchParams({ entity_id: id }).toString();
  return shell.openExternal(u.href);
});
handle("settings", () => ({ url: cfg.url, hasToken: !!cfg.token, card: cfg.card, status: client ? client.status : "offline", entities: entityList() }));
handle("connect", ({ url, token }) => {
  url = String(url).trim();
  wsUrl(url); // adresse invalide : erreur affichée dans les réglages
  // une nouvelle adresse exige de ressaisir le jeton : l'ancien ne doit pas partir vers un autre serveur
  if (!token && (!cfg.token || new URL(url).origin !== new URL(cfg.url).origin)) throw new Error("Saisis le jeton d'accès pour cette adresse.");
  if (token) cfg.token = encrypt(String(token).trim());
  cfg.url = url;
  saveCfg(); connect(); refresh();
});
handle("save-card", (card) => { cfg.card = card; saveCfg(); refresh(); });

/* ---------- Démarrage ---------- */
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", showWidget);
  app.on("window-all-closed", () => { /* l'app reste dans la zone de notification */ });
  app.whenReady().then(() => {
    protocol.handle("app", (req) => {
      const [, root, ...rest] = decodeURIComponent(new URL(req.url).pathname).split("/");
      const base = Object.hasOwn(ROOTS, root) && ROOTS[root], file = base && path.resolve(base, ...rest);
      if (!file || !file.startsWith(base + path.sep) || !fs.existsSync(file)) return new Response("", { status: 404 });
      return net.fetch(pathToFileURL(file).href);
    });
    cfg = loadCfg();
    tray = new Tray(nativeImage.createFromPath(path.join(__dirname, "ui", "icon.png")));
    tray.setToolTip("Appliance Widget");
    tray.on("click", showWidget);
    menu(); openWidget(); connect();
    nativeTheme.on("updated", refresh);
    screen.on("display-metrics-changed", place);
    screen.on("display-removed", place);
    powerMonitor.on("resume", connect);
  });
}
