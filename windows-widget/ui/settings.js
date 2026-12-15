const api = window.widgetApi;
const $ = (id) => document.getElementById(id);
const FIELDS = ["name", "power", "entity", "energy", "remaining", "switch"];
const STATUS = { online: "Connecté", connecting: "Connexion…", offline: "Adresse injoignable, nouvel essai automatique", auth_invalid: "Jeton refusé par Home Assistant" };
const KEPT = "Enregistré (laisser vide pour le garder)";
let known = new Set();

function say(el, text, ok) { el.textContent = text; el.className = ok ? "good" : "bad"; }
function status(s) { say($("status"), STATUS[s], s === "online" || s === "connecting"); }
function entities(list) {
  known = new Set(list.map((e) => e.id));
  list.sort((a, b) => a.id.localeCompare(b.id));
  const fill = (id, keep) => $(id).replaceChildren(...list.filter(keep).map((e) => { const o = document.createElement("option"); o.value = e.id; o.label = e.name; return o; }));
  fill("l-any", (e) => /^(sensor|binary_sensor|input_\w+|switch|timer)\./.test(e.id));
  fill("l-power", (e) => e.cls === "power");
  fill("l-energy", (e) => e.cls === "energy");
  fill("l-switch", (e) => /^(switch|input_boolean)\./.test(e.id));
}

$("conn").onsubmit = async (ev) => {
  ev.preventDefault();
  try {
    await api.connect({ url: $("url").value, token: $("token").value });
    $("token").value = ""; $("token").placeholder = KEPT;
  } catch (e) { say($("status"), e.message, false); }
};
$("card").onsubmit = async (ev) => {
  ev.preventDefault();
  const card = { type: "custom:appliance-washer-card" };
  for (const f of FIELDS) { const v = $(f).value.trim(); if (v) card[f] = v; }
  if (!card.power && !card.entity) { say($("saved"), "Renseigne au moins la puissance ou l'état.", false); return; }
  const missing = known.size ? FIELDS.slice(1).map((f) => card[f]).filter((v) => v && !known.has(v)) : [];
  if (missing.length) { say($("saved"), `Entité introuvable : ${missing.join(", ")}`, false); return; }
  try { await api.saveCard(card); say($("saved"), "Enregistré", true); } catch (e) { say($("saved"), e.message, false); }
};
$("demo").onclick = async () => { await api.saveCard(null); say($("saved"), "Démo affichée", true); };

api.onStatus(status);
api.onEntities(entities);
const s = await api.settings();
$("url").value = s.url;
if (s.hasToken) { $("token").placeholder = KEPT; status(s.status); }
for (const f of FIELDS) $(f).value = (s.card && s.card[f]) || "";
entities(s.entities);
