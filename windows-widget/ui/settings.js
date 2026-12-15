import "./ha-elements.js";

const api = window.widgetApi;
if (!api) throw new Error("Page ouverte hors de l'app : seul l'avertissement reste affiché");
const { makeHass } = await import("./hass.js");
await import("./ha-form.js");
const { autofill, entityFields, fill, findDevices, groups, keywords } = await import("./autofill.js");
// liste complète des cartes dans window.customCards (la « carte unique » les retire sinon)
window.applianceCardsSinglePicker = false;
await import("/dist/ha-appliance-electromenager-cards.js");
await customElements.whenDefined("appliance-card-editor");

const $ = (id) => document.getElementById(id);
// gardés en variables : ce bloc est déplacé dans l'éditeur, sous le type d'appareil
const autoBox = $("auto"), deviceList = $("device"), found = $("found");
const STATUS = { online: "Connecté", connecting: "Connexion…", offline: "Adresse injoignable, nouvel essai automatique", auth_invalid: "Jeton refusé par Home Assistant" };
const EMPTY = { type: "custom:appliance-card" };
let data = null, editor = null, shown = null, hass = null, devices = {};

function status(s) {
  $("status").textContent = data.hasToken ? STATUS[s] : "Non connecté";
  $("status").className = data.hasToken && (s === "online" || s === "connecting") ? "good" : "bad";
}
const cardName = (card) => {
  if (!card) return "Nouveau widget (démo)";
  const c = window.customCards.find((x) => x.type === card.appliance);
  return card.name || (c && ((c.names && (c.names[data.info.config?.language] || c.names.fr)) || c.name)) || card.appliance;
};
function widgets() {
  $("widget").replaceChildren(...data.widgets.map((w, i) => new Option(`${i + 1}. ${cardName(w.card)}`, w.id, false, w.id === data.selected)));
  $("remove").disabled = data.widgets.length < 2;
}
/* ---------- Entités remplies automatiquement ---------- */
const names = (tag) => window.customCards.find((c) => c.type === tag)?.names || {};
// formulaire de la carte choisie, une fois son fichier chargé
async function cardSchema(ed, tag) {
  for (let i = 0; i < 60; i++) {
    const sub = ed._subTag === tag && ed._sub, form = sub && (sub.localName === "ha-form" ? sub : sub._form);
    if (form && form.schema.length) return form.schema;
    await new Promise((r) => { setTimeout(r, 100); });
  }
  return [];
}
function deviceMenu(tag, chosen) {
  const all = groups(hass, devices), likely = findDevices(all, keywords(tag, names(tag), hass.language), hass);
  const option = (g) => new Option(g.name, g.id, false, g.id === chosen), group = (label, list) => { const o = document.createElement("optgroup"); o.label = label; o.append(...list.map(option)); return o; };
  const menu = [new Option("—", "", false, !chosen)];
  if (likely.length) menu.push(group("Correspond à la carte", likely));
  menu.push(group("Tous les appareils", all.filter((g) => !likely.includes(g))));
  deviceList.replaceChildren(...menu);
}
async function apply(ed, w, schema, values) {
  const card = { ...w.card };
  // les entités de l'appareil précédent ne restent pas mélangées aux nouvelles
  for (const f of entityFields(schema)) if (!f.sel.multiple) delete card[f.name];
  Object.assign(card, values);
  w.card = card;
  ed.setConfig(card);
  await save(w);
  const n = Object.keys(values).length;
  return n ? `${n} ${n > 1 ? "entités remplies" : "entité remplie"}` : "";
}
async function auto(ed, w) {
  const tag = w.card.appliance, schema = await cardSchema(ed, tag);
  if (ed !== editor || w.card.appliance !== tag) return; // autre carte choisie entre-temps
  const r = autofill({ tag, names: names(tag), schema, stub: w.card, hass, devices });
  const text = await apply(ed, w, schema, r.values);
  deviceMenu(tag, r.device);
  found.textContent = !text ? "Aucun appareil reconnu par son nom : choisis-le dans la liste, ou remplis les champs ci-dessous."
    : r.sure ? `${text}. Vérifie-les ci-dessous.` : `${text}, mais aucun appareil ne porte le nom de cette carte : à vérifier.`;
}
deviceList.onchange = async () => {
  const w = data.widgets.find((x) => x.id === shown), g = groups(hass, devices).find((x) => x.id === deviceList.value);
  if (!g || !w.card) return;
  const schema = await cardSchema(editor, w.card.appliance);
  const text = await apply(editor, w, schema, fill({ tag: w.card.appliance, schema, group: g, hass }));
  found.textContent = text ? `${text} depuis « ${g.name} ».` : `Rien dans « ${g.name} » ne correspond à cette carte.`;
};

async function save(w) {
  w.card = JSON.parse(JSON.stringify(w.card)); // sans les champs vidés (undefined)
  widgets();
  try { await api.saveCard(w.id, w.card); } catch (err) { $("error").textContent = err.message; $("ha").open = true; }
}
async function loadDevices() {
  const list = await api.ws({ type: "config/device_registry/list" }).catch(() => null) || [];
  devices = Object.fromEntries(list.map((d) => [d.id, d.name_by_user || d.name || d.id]));
  const w = data.widgets.find((x) => x.id === shown);
  if (w?.card) deviceMenu(w.card.appliance, deviceList.value);
}

function render() {
  status(data.status); widgets();
  const ready = Object.keys(data.states).length > 0;
  $("wait").hidden = ready; if (!ready) autoBox.hidden = true;
  $("editor").hidden = $("saved").hidden = !ready;
  if (!ready) return;
  hass = makeHass({ states: data.states, info: data.info, dark: true, ws: api.ws });
  if (shown !== data.selected) {
    shown = data.selected;
    const id = shown;
    // éditeur de la carte unique : catégorie, type d'appareil, puis les options propres à la carte
    editor = document.createElement("appliance-card-editor");
    const ed = editor, w = data.widgets.find((x) => x.id === id);
    ed.addEventListener("config-changed", async (e) => {
      const changed = w.card?.appliance !== e.detail.config.appliance;
      w.card = e.detail.config;
      autoBox.hidden = false;
      if (changed) await auto(ed, w); else await save(w);
    });
    autoBox.hidden = !w.card; found.textContent = "";
    if (w.card) deviceMenu(w.card.appliance, "");
    editor.hass = hass;
    editor.setConfig(w.card || EMPTY);
    editor.firstElementChild.after(autoBox);
    $("editor").replaceChildren(editor);
    loadDevices();
  } else editor.hass = hass;
}

$("conn").onsubmit = async (ev) => {
  ev.preventDefault();
  $("error").textContent = "";
  try {
    $("url").value = await api.connect({ url: $("url").value, token: $("token").value });
    $("token").value = ""; $("token").placeholder = "Enregistré (laisser vide pour le garder)";
    data.hasToken = true;
  } catch (e) { $("error").textContent = e.message; }
};
$("widget").onchange = () => { data.selected = $("widget").value; render(); };
$("add").onclick = () => api.addWidget();
$("remove").onclick = () => {
  const w = data.widgets.find((x) => x.id === data.selected);
  if (confirm(`Supprimer le widget « ${cardName(w.card)} » ?`)) api.removeWidget(w.id);
};

api.onStatus((s) => { if (data) { data.status = s; status(s); } });
api.onSettings((d) => {
  if (!data) return;
  // mêmes objets « widget » d'une mise à jour à l'autre : l'éditeur ouvert garde le sien
  d.widgets = d.widgets.map((w) => Object.assign(data.widgets.find((x) => x.id === w.id) || {}, w));
  data = d; render();
});
data = await api.settings();
$("url").value = data.url;
if (data.hasToken) $("token").placeholder = "Enregistré (laisser vide pour le garder)";
$("ha").open = data.status !== "online";
$("outside").hidden = true; $("app").hidden = false;
render();
