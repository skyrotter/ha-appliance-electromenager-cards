import "./ha-elements.js";
import "/dist/ha-appliance-electromenager-cards.js";
import { DEMO } from "./demo.js";

const api = window.widgetApi;
const $ = (id) => document.getElementById(id);
const STATUS = { connecting: "Connexion…", offline: "Hors ligne", auth_invalid: "Jeton refusé" };
let snap = null, card = null, cardKey = "";

// objet « hass » attendu par les cartes ; un nouvel objet à chaque changement, comme dans Home Assistant
function makeHass() {
  const { config = {}, user, entities = {} } = snap.demo ? {} : snap.info;
  const language = config.language || "fr";
  const callWS = snap.demo ? () => Promise.reject(new Error("démo")) : (msg) => api.ws(msg);
  return {
    states: snap.demo ? DEMO.states : snap.states,
    config, user, entities, language, callWS,
    locale: { language, number_format: "language", time_format: "language" },
    themes: { darkMode: snap.dark },
    localize: () => "",
    hassUrl: (p = "") => (snap.url ? new URL(p, snap.url).href : p),
    callService: (domain, service, service_data = {}, target) => callWS({ type: "call_service", domain, service, service_data, ...(target ? { target } : {}) }),
  };
}

function badge() {
  const text = snap.demo ? "Démo" : STATUS[snap.status] || "";
  $("badge").textContent = text; $("badge").hidden = !text;
  $("badge").classList.toggle("bad", !snap.demo && snap.status !== "connecting");
  $("card").classList.toggle("stale", !snap.demo && snap.status !== "online");
}

function render() {
  const conf = snap.demo ? DEMO.card : snap.card, key = JSON.stringify(conf);
  document.documentElement.classList.toggle("dark", snap.dark);
  $("top").setAttribute("aria-pressed", String(snap.onTop));
  badge();
  if (key !== cardKey) {
    cardKey = key;
    card = document.createElement(conf.type.replace(/^custom:/, ""));
    card.setConfig(conf);
    $("card").replaceChildren(card);
  }
  card.hass = makeHass();
}

$("gear").onclick = () => api.openSettings();
$("top").onclick = () => api.toggleTop();
// clic sur la carte ou une tuile : l'historique de l'entité s'ouvre dans le navigateur
addEventListener("hass-more-info", (e) => { if (!snap.demo && e.detail.entityId) api.openEntity(e.detail.entityId); });

api.onSnapshot((s) => { snap = s; render(); });
api.onStatus((s) => { if (snap) { snap.status = s; badge(); } });
api.onStates((changed) => {
  if (!snap || snap.demo) return;
  const states = { ...snap.states };
  for (const [id, st] of Object.entries(changed)) { if (st) states[id] = st; else delete states[id]; }
  snap.states = states;
  card.hass = makeHass();
});

snap = await api.snapshot();
render();
// la fenêtre suit la hauteur du contenu
new ResizeObserver(() => api.height(document.body.getBoundingClientRect().height)).observe(document.body);
