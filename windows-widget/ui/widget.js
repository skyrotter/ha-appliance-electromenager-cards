import "./ha-elements.js";
import "/dist/ha-appliance-electromenager-cards.js";
import { DEMO } from "./demo.js";
import { makeHass } from "./hass.js";

const api = window.widgetApi;
const $ = (id) => document.getElementById(id);
const STATUS = { connecting: "Connexion…", offline: "Hors ligne", auth_invalid: "Jeton refusé" };
let snap = null, card = null, cardKey = "";

const hass = () => makeHass(snap.demo
  ? { states: DEMO.states, dark: snap.dark, ws: () => Promise.reject(new Error("démo")) }
  : { states: snap.states, info: snap.info, dark: snap.dark, ws: api.ws });

function badge() {
  const text = snap.demo ? "Démo" : STATUS[snap.status] || "";
  $("badge").textContent = text; $("badge").hidden = !text;
  $("badge").classList.toggle("bad", !snap.demo && snap.status !== "connecting");
  $("card").classList.toggle("stale", !snap.demo && snap.status !== "online");
}

async function render() {
  const conf = snap.demo ? DEMO.card : snap.card, key = JSON.stringify(conf);
  document.documentElement.classList.toggle("dark", snap.dark);
  $("top").setAttribute("aria-pressed", String(snap.onTop));
  badge();
  if (key !== cardKey) {
    cardKey = key; card = null;
    // carte chargée d'abord : une option obligatoire manquante est alors signalée tout de suite par setConfig
    await window.applianceLoadChunkForTag(conf.appliance);
    if (cardKey !== key) return; // autre carte choisie entre-temps
    const c = document.createElement("appliance-card");
    try { c.setConfig(conf); } catch (e) { message("Cette carte a besoin d'une entité : choisis-la dans les réglages (roue dentée).", e.message); return; }
    card = c;
    $("card").replaceChildren(c);
  }
  if (card) card.hass = hass();
}
function message(text, detail) {
  const box = document.createElement("ha-card"), small = document.createElement("small");
  box.className = "message"; small.textContent = detail;
  box.append(text, small);
  $("card").replaceChildren(box);
}

$("gear").onclick = () => api.openSettings();
$("top").onclick = () => api.toggleTop();
// clic sur la carte ou une tuile : l'historique de l'entité s'ouvre dans le navigateur
const moreInfo = (id) => { if (id) api.openLink(`/history?${new URLSearchParams({ entity_id: id })}`); };
addEventListener("hass-more-info", (e) => { if (!snap.demo) moreInfo(e.detail.entityId); });
// actions que les cartes confient à Home Assistant (tap_action, hold_action…)
addEventListener("hass-action", (e) => {
  const { config, action } = e.detail, a = config[`${action}_action`] || {}, h = hass();
  if (snap.demo) return;
  if (a.action === "more-info") moreInfo(a.entity || config.entity);
  else if (a.action === "toggle") h.callService("homeassistant", "toggle", { entity_id: a.entity || config.entity });
  else if (a.action === "navigate") api.openLink(a.navigation_path);
  else if (a.action === "url") api.openLink(a.url_path);
  else if (a.action === "perform-action" || a.action === "call-service") {
    const [domain, service] = String(a.perform_action || a.service).split(".");
    h.callService(domain, service, a.data || a.service_data, a.target);
  }
});

api.onSnapshot((s) => { if (!snap) return; snap = s; render(); });
api.onStatus((s) => { if (snap) { snap.status = s; badge(); } });
api.onStates((changed) => {
  if (!snap || snap.demo) return;
  const states = { ...snap.states };
  for (const [id, st] of Object.entries(changed)) { if (st) states[id] = st; else delete states[id]; }
  snap.states = states;
  if (card) card.hass = hass();
});

// la carte unique arrive dans un morceau chargé après le fichier principal
await customElements.whenDefined("appliance-card");
snap = await api.snapshot();
render();
// la fenêtre suit la hauteur du contenu
new ResizeObserver(() => api.height(document.body.getBoundingClientRect().height)).observe(document.body);
