/*
 * Remplissage automatique des entités d'une carte, sans DOM (testé par test-autofill.mjs) :
 * 1. l'appareil Home Assistant dont le nom évoque la carte (findDevices) ;
 * 2. pour chaque champ « entité » du formulaire, l'entité de cet appareil qui correspond au nom du champ (fill).
 * Un champ sans correspondance claire reste vide : mieux vaut rien qu'une mauvaise entité.
 */
const arr = (v) => (v == null || v === "" ? [] : [].concat(v));
// « Lave-linge_Énergie » → « lave linge energie »
export const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const hasWord = (text, word) => ` ${text} `.includes(` ${word} `);

function matches(id, hass, f) {
  const st = hass.states[id], reg = hass.entities[id] || {};
  return (!f.domain || arr(f.domain).includes(id.split(".")[0]))
    && (!f.device_class || arr(f.device_class).includes(st.attributes.device_class))
    && (!f.integration || f.integration === reg.platform);
}
/* Entités acceptées par un sélecteur « entity » de Home Assistant. */
export function entitiesFor(hass, sel) {
  const filters = sel.filter ? arr(sel.filter) : [sel];
  return Object.keys(hass.states).filter((id) => filters.some((f) => matches(id, hass, f))).sort();
}

/* ---------- Vocabulaire : mot d'un nom de champ → device_class ou mots attendus dans l'entité ---------- */
const C = (dc, re) => ({ dc: arr(dc), re });
const WORDS = {
  power: C("power"), energy: C("energy"), temperature: C("temperature"), temp: C("temperature"), humidity: C("humidity"),
  battery: C("battery"), soc: C("battery"), voltage: C("voltage"), current: C("current"), pressure: C(["pressure", "atmospheric_pressure"]),
  co2: C("carbon_dioxide"), co: C("carbon_monoxide"), pm25: C("pm25"), pm10: C("pm10"), pm1: C("pm1"), voc: C(["volatile_organic_compounds", "volatile_organic_compounds_parts"]),
  signal: C("signal_strength", /\b(signal|rssi|lqi|linkquality)\b/), illuminance: C("illuminance"), lux: C("illuminance"),
  motion: C("motion"), presence: C(["presence", "occupancy"]), occupancy: C(["occupancy", "presence"]), smoke: C("smoke"), leak: C("moisture"), tamper: C("tamper"),
  door: C(["door", "opening"], /\b(door|porte)\b/), window: C("window", /\b(window|fenetre)\b/),
  cost: C("monetary", /\b(cost|cout|prix|price)\b/), weight: C("weight"), distance: C("distance"),
  target: C([], /\b(target|setpoint|consigne|cible)\b/), remaining: C([], /\b(remaining|restant|restante|time left|left)\b/),
  progress: C([], /\b(progress|progression|avancement|completion)\b/), program: C([], /\b(program|programme|course|cycle)\b/),
  status: C([], /\b(status|state|statut|etat|operation|phase)\b/), state: C([], /\b(status|state|statut|etat|operation|phase)\b/),
  error: C("problem", /\b(error|erreur|fault|defaut|problem|probleme)\b/), fault: C("problem", /\b(error|erreur|fault|defaut|problem|probleme)\b/),
  filter: C([], /\b(filter|filtre)\b/), water: C([], /\b(water|eau)\b/), level: C([], /\b(level|niveau)\b/), speed: C([], /\b(speed|vitesse)\b/),
  mode: C([], /\bmode\b/), tank: C([], /\b(tank|bac|reservoir|cuve)\b/), dirty: C([], /\b(dirty|sale|waste|usee)\b/), clean: C([], /\b(clean|propre|fresh)\b/),
  light: C([], /\b(light|lumiere|eclairage|lampe)\b/), heater: C([], /\b(heater|heating|chauffage|resistance)\b/), volume: C([], /\bvolume\b/),
  flow: C(["volume_flow_rate"], /\b(flow|debit)\b/), outdoor: C([], /\b(outdoor|outside|exterieur|exterieure)\b/), indoor: C([], /\b(indoor|inside|interieur|interieure)\b/),
  freezer: C([], /\b(freezer|congelateur)\b/), solar: C([], /\b(solar|solaire|pv)\b/), today: C([], /\b(today|daily|jour|journalier|journaliere|day)\b/),
  month: C([], /\b(month|monthly|mois|mensuel|mensuelle)\b/), total: C([], /\b(total|totale|lifetime)\b/), uptime: C([], /\b(uptime|boot|demarrage)\b/),
  cpu: C([], /\b(cpu|processor|processeur)\b/), memory: C([], /\b(memory|ram|memoire)\b/), disk: C([], /\b(disk|disque|storage)\b/),
  min: C([], /\b(min|minimum|minimale?)\b/), max: C([], /\b(max|maximum|maximale?)\b/),
};
// qualificatif présent dans l'entité mais pas dans le champ : ce n'est pas la même mesure (consigne ≠ température, hier ≠ aujourd'hui)
const FOREIGN = ["target", "freezer", "outdoor", "solar", "min", "max", "month", "remaining"];
const PAST = /\b(yesterday|hier|last|dernier|derniere|previous|week|semaine|year|annee|returned|export|exported|apparent|reactive|factor|standby|overload|limit|limite|threshold|seuil)\b/;
const DEVICE_DOMAINS = ["vacuum", "lawn_mower", "media_player", "climate", "water_heater", "humidifier", "fan", "cover", "lock", "camera", "alarm_control_panel", "valve", "light", "timer", "siren", "weather"];
const LIGHTS = /light|bulb|lamp|spot|garland|led-strip|chandelier|christmas|globe|pendant/;
const COVERS = /door|gate|barrier|shutter|blind|curtain|pergola|window|awning|screen|coop/;
const SKIP = new Set(["automation", "script", "scene", "update", "zone", "person", "group", "persistent_notification", "conversation", "tts", "stt", "event"]);

// noms courants absents du nom des cartes
const SYNONYMS = {
  fridge: "frigo|refrigerateur|refrigerator|frigidaire", "chest-freezer": "congelateur|freezer", "drawer-freezer": "congelateur|freezer",
  washer: "machine a laver|lave linge|washing machine", dryer: "seche linge|tumble dryer", dishwasher: "lave vaisselle", microwave: "micro onde|micro ondes",
  "ac-split": "clim|climatiseur|climatisation|air conditioner", tv: "television|tele|televiseur", oven: "four", hob: "plaque induction|plaques|table de cuisson",
  "water-heater": "chauffe eau|ballon eau chaude|cumulus|ballon", "coffee-maker": "cafetiere|machine a cafe|expresso|nespresso", kettle: "bouilloire",
  "robot-vacuum-solo": "robot aspirateur|aspirateur robot|aspirateur|roborock|roomba", "robot-mower-solo": "tondeuse|robot tondeuse",
  "desktop-pc": "pc|ordinateur", laptop: "ordinateur portable|pc portable", monitor: "ecran", "printer-3d": "imprimante 3d", printer: "imprimante",
  "heat-pump": "pac|pompe a chaleur", "internet-box": "freebox|livebox|bbox|routeur|router", nas: "synology|qnap", "smart-speaker": "echo|alexa|sonos|google home|nest",
  ps5: "playstation", "xbox-one": "xbox", switch2: "nintendo switch", "pool-pump": "pompe piscine|pompe de piscine", "garage-door": "porte de garage|garage", radiator: "radiateur",
  "towel-dryer": "seche serviette|seche serviettes", "smart-plug": "prise", "range-hood": "hotte", "air-purifier": "purificateur", dehumidifier: "deshumidificateur",
};
/* Noms possibles de l'appareil d'une carte. names : noms traduits de la carte ({ fr, en… }). */
export function keywords(tag, names = {}, lang = "fr") {
  const key = tag.replace(/^appliance-|-card$/g, "");
  const out = [key, ...(SYNONYMS[key] || "").split("|")];
  for (const l of new Set([lang, "fr", "en"])) out.push(...String(names[l] || "").replace(/\(.*?\)/g, "").split("/"));
  return [...new Set(out.map(norm).filter((k) => k.length > 1))];
}
// « batterie », « porte »… désignent aussi une mesure de n'importe quel appareil : cherchés dans le nom des appareils seulement
const isMeasure = (k) => Object.values(WORDS).some((w) => w.re && w.re.test(k) && k.split(" ").length === 1) || ["batterie", "battery", "temperature", "humidite", "puissance", "energie", "power", "energy", "prise"].includes(k);

const textOf = (id, hass) => norm(`${id.split(".")[1]} ${hass.states[id].attributes.friendly_name || ""}`);
const usable = (id, hass) => !SKIP.has(id.split(".")[0]) && !(hass.entities[id] || {}).hidden;

/* Appareils et leurs entités : [{ id, name, ids }] ; devices = { id: nom }. */
export function groups(hass, devices) {
  const by = new Map();
  for (const id of Object.keys(hass.states)) {
    const d = (hass.entities[id] || {}).device_id;
    if (!d || !usable(id, hass)) continue;
    if (!by.has(d)) by.set(d, { id: d, name: devices[d] || hass.states[id].attributes.friendly_name || id, ids: [] });
    by.get(d).ids.push(id);
  }
  return [...by.values()].sort((a, b) => a.name.localeCompare(b.name));
}
/* Appareils dont le nom (ou, à défaut, celui de leurs entités) évoque la carte, du plus probable au moins probable. */
export function findDevices(all, keys, hass) {
  const score = (text) => Math.max(0, ...keys.filter((k) => hasWord(text, k)).map((k) => k.length));
  const named = all.map((g) => ({ g, s: score(norm(g.name)) })).filter((x) => x.s);
  const weak = keys.filter((k) => !isMeasure(k));
  const list = named.length ? named : all.map((g) => ({ g, s: Math.max(0, ...g.ids.map((id) => Math.max(0, ...weak.filter((k) => hasWord(textOf(id, hass), k)).map((k) => k.length)))) })).filter((x) => x.s);
  return list.sort((a, b) => b.s - a.s || b.g.ids.length - a.g.ids.length).map((x) => x.g);
}
/* Entités sans appareil (assistants, modèles…) dont le nom évoque la carte. */
export function looseEntities(hass, keys) {
  const weak = keys.filter((k) => !isMeasure(k));
  return Object.keys(hass.states).filter((id) => usable(id, hass) && !(hass.entities[id] || {}).device_id && weak.some((k) => hasWord(textOf(id, hass), k)));
}

/* Champs « entité » d'un schéma ha-form, sous-groupes à plat compris. */
export function entityFields(schema) {
  return (schema || []).flatMap((i) => (i.schema ? (i.name && !i.flatten ? [] : entityFields(i.schema)) : i.selector && "entity" in i.selector ? [{ name: i.name, sel: i.selector.entity || {} }] : []));
}

function rank(id, tokens, hass, groupName) {
  const st = hass.states[id], domain = id.split(".")[0], dc = st.attributes.device_class, cat = (hass.entities[id] || {}).category;
  let text = textOf(id, hass);
  // le nom de l'appareil ne décrit pas la mesure : « Congélateur Température » n'est pas une température de congélateur en plus
  for (const w of new Set(norm(groupName).split(" "))) if (w) text = ` ${text} `.replaceAll(` ${w} `, " ").replaceAll(` ${w} `, " ").trim();
  if (PAST.test(text) || cat === "config" && domain !== "select" && domain !== "number") return 0;
  if (cat === "diagnostic" && tokens.some((t) => ["temperature", "temp", "switch"].includes(t))) return 0; // température interne d'une prise…
  let s = 10;
  for (const t of tokens) {
    const w = WORDS[t];
    if (t === "switch") { if (!["switch", "input_boolean"].includes(domain) || /\b(lock|child|led|indicator|verrou|voyant|enfant|mute|notification)\b/.test(text)) return 0; s += 2; } else if (DEVICE_DOMAINS.includes(t) && domain === t) s += 5;
    else if (w) {
      if (w.dc.includes(dc)) s += 5; else if (w.re && w.re.test(text)) s += 3; else return 0;
    } else if (hasWord(text, t)) s += 3; else return 0;
  }
  for (const f of FOREIGN) if (!tokens.includes(f) && WORDS[f].re.test(text)) return 0;
  if (tokens.includes("energy") && !tokens.includes("total") && WORDS.today.re.test(text)) s += 2; // l'énergie du jour avant le compteur total
  return s - Math.min(1.9, text.split(" ").length / 10); // à égalité, le nom le plus simple
}
function mainEntity(ids, tag, hass, groupName) {
  for (const d of DEVICE_DOMAINS) {
    if ((d === "light" && !LIGHTS.test(tag)) || (d === "cover" && !COVERS.test(tag))) continue;
    const id = ids.find((i) => i.startsWith(d + ".") && !["config", "diagnostic"].includes((hass.entities[i] || {}).category));
    if (id) return id;
  }
  const DC = { "door-sensor": ["door", "window", "opening", "garage_door"], "motion-sensor": ["motion", "occupancy", "presence"], "smoke-detector": ["smoke", "carbon_monoxide"], "leak-detector": ["moisture"] };
  const dcs = DC[tag.replace(/^appliance-|-card$/g, "")];
  if (dcs) { const id = ids.find((i) => i.startsWith("binary_sensor.") && dcs.includes(hass.states[i].attributes.device_class)); if (id) return id; }
  const best = ids.filter((i) => /^(sensor|select|binary_sensor|input_\w+)\./.test(i) && !["power", "energy", "connectivity", "problem"].includes(hass.states[i].attributes.device_class))
    .map((i) => [rank(i, ["status"], hass, groupName), i]).sort((a, b) => b[0] - a[0])[0];
  if (best && best[0] > 0) return best[1];
  return ids.find((i) => /^(input_boolean|binary_sensor)\./.test(i) && /\b(running|en cours|marche|cycle)\b/.test(textOf(i, hass)));
}

/* { champ: entité } pour la carte `tag`, pris dans le groupe ; extra : entités en renfort (sans appareil), après celles du groupe. */
export function fill({ tag, schema, group, extra = [], hass }) {
  const out = {}, used = new Set(), pool = [...group.ids, ...extra];
  const fields = entityFields(schema).filter((f) => !f.sel.multiple).map((f) => ({ ...f, tokens: f.name.split("_").filter((t) => t && t !== "entity") }));
  const main = (f) => !f.tokens.length || (f.tokens.length === 1 && ["status", "state"].includes(f.tokens[0]));
  // champs les plus précis d'abord : « target_temperature » avant « temperature »
  for (const f of fields.filter((x) => !main(x)).sort((a, b) => b.tokens.length - a.tokens.length)) {
    const ok = new Set(entitiesFor(hass, f.sel));
    const best = pool.filter((id) => ok.has(id) && !used.has(id)).map((id) => [rank(id, f.tokens, hass, group.name), id]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0])[0];
    if (best) { out[f.name] = best[1]; used.add(best[1]); }
  }
  for (const f of fields.filter(main)) {
    const ok = new Set(entitiesFor(hass, f.sel));
    const id = mainEntity(pool.filter((i) => ok.has(i) && !used.has(i)), tag, hass, group.name);
    if (id) { out[f.name] = id; used.add(id); }
  }
  return out;
}

/*
 * Choix complet pour une carte qui vient d'être sélectionnée. stub : config proposée par la carte elle-même.
 * Renvoie { device, sure, values } ; sure = false quand l'appareil vient de la proposition de la carte, à vérifier.
 */
export function autofill({ tag, names, schema, stub = {}, hass, devices }) {
  const keys = keywords(tag, names, hass.language), all = groups(hass, devices), extra = looseEntities(hass, keys);
  const found = findDevices(all, keys, hass).map((g) => ({ g, values: fill({ tag, schema, group: g, extra, hass }) })).filter((x) => Object.keys(x.values).length);
  if (found.length) {
    const { g, values } = found[0];
    return { device: g.id, sure: true, values };
  }
  if (extra.length) {
    const values = fill({ tag, schema, group: { name: "", ids: extra }, hass });
    if (Object.keys(values).length) return { device: "", sure: true, values };
  }
  const known = Object.fromEntries(entityFields(schema).map((f) => [f.name, stub[f.name]]).filter(([, v]) => typeof v === "string" && hass.states[v]));
  const first = Object.values(known)[0], g = first && all.find((x) => x.ids.includes(first));
  if (!g) return { device: "", sure: false, values: known };
  return { device: g.id, sure: false, values: { ...fill({ tag, schema, group: g, hass }), ...Object.fromEntries(Object.entries(known).filter(([, v]) => g.ids.includes(v))) } };
}
