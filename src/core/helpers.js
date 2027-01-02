/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const BAD = ["unavailable", "unknown", "none", ""];
const OFF_STATES = ["off", "power_off", "idle", "inactive", "false", "standby", "stopped", "stop", "ready", "arret", "arrêt", "veille", "inactif", "pause", "paused", "0",
  // español
  "apagado", "apagar", "espera", "en espera", "reposo", "parado", "pausar", "pausa por retirada de cesta", "precalentamiento en pausa"];
const DONE_STATES = ["finished", "finish", "done", "end", "ended", "complete", "completed", "termine", "terminé", "fin", "cycle_finished", "completado", "terminado", "finalizado"];
// WashData (#1153), lave-linge, sèche-linge et lave-vaisselle seulement : cycle fini mais porte pas encore ouverte (« clean »), et états où la machine ne tourne pas
const WD_DONE = ["clean"], WD_STOPPED = ["interrupted", "force_stopped", "delay_wait"];
// same appliances, any integration: the cycle is paused, not over
const WASH_PAUSED = ["pause", "paused", "user_paused", "pausar"];
const CYCLE_KINDS = ["washer", "washer_dryer", "dryer", "dishwasher"];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (st) => {
  if (!st || BAD.includes(String(st.state).toLowerCase())) return null;
  const n = parseFloat(st.state);
  return Number.isFinite(n) ? n : null;
};
const domainOf = (id) => (id || "").split(".")[0];
// modes radiateur / sèche-serviettes : les 6 ordres du fil pilote
// (confort, confort -1, confort -2, éco, hors-gel, arrêt)
const C1 = /(confort|comfort)[\s_-]*(moins|minus)?[\s_-]*1(?![\d.,])/, C2 = /(confort|comfort)[\s_-]*(moins|minus)?[\s_-]*2(?![\d.,])/;
const MODE_RX = { comfort: /confort|comfort/, comfort_1: C1, comfort_2: C2, eco: /eco|nuit|night|sleep|economy|reduit|réduit/, frost: /hors|frost|gel|away|absent/, off: /^(off|arret|arrêt|stop)$/,
  // modes des sèche-serviettes : séchage, boost, programme, aucun
  drying: /s[eé]chage|dry/, boost: /boost/, program: /programme?|schedule/, none: /^(aucun|aucune|none|manuel|manual)$/ };
const MODE_ORDER = ["comfort", "comfort_1", "comfort_2", "eco", "frost", "drying", "boost", "program", "none", "off"];
const MODE_ICON = { comfort: "mdi:fire", comfort_1: "mdi:thermometer-minus", comfort_2: "mdi:thermometer-minus", eco: "mdi:leaf", frost: "mdi:snowflake", drying: "mdi:tumble-dryer", boost: "mdi:rocket-launch", program: "mdi:calendar-clock", none: "mdi:cancel", off: "mdi:power" };
// texte de mode (en minuscules) → clé ; un texte inconnu non vide compte comme confort
const modeKey = (raw) => /hors|frost|gel|away|absent/.test(raw) ? "frost"
  : /eco|nuit|night|sleep|economy|reduit|réduit/.test(raw) ? "eco"
  : /^(off|arret|arrêt|stop)$/.test(raw) ? "off"
  : MODE_RX.none.test(raw) ? "none"
  : MODE_RX.drying.test(raw) ? "drying"
  : MODE_RX.boost.test(raw) ? "boost"
  : MODE_RX.program.test(raw) ? "program"
  : C2.test(raw) ? "comfort_2"
  : C1.test(raw) ? "comfort_1"
  : raw ? "comfort" : null;
const modeOptions = (st) => {
  if (!st) return [];
  const d = domainOf(st.entity_id);
  if (d === "select" || d === "input_select") return st.attributes.options || [];
  if (d === "climate") return [...(st.attributes.preset_modes || []), ...(st.attributes.hvac_modes || [])];
  return [];
};
// option correspondant à la clé (« confort » ne prend pas « confort -1 »)
const pickMode = (opts, key) => opts.find((o) => { const r = String(o).toLowerCase(); return MODE_RX[key].test(r) && modeKey(r) === key; });
function modeOf(m, main, c) {
  const isClimate = main && domainOf(c.entity) === "climate";
  const raw = isClimate && main.state === "off" ? "off"
    : String(m.mode && !BAD.includes(String(m.mode.state).toLowerCase()) ? m.mode.state
      : isClimate ? (main.attributes.preset_mode || main.state) : "").toLowerCase();
  return modeKey(raw);
}
const loc = (hass) => hass?.locale?.language || hass?.language || undefined;
// nombres : format du profil HA (number_format) s'il est réglé, sinon la langue ; même règle que les cartes autonomes
// (window.applianceLocale, src/cards/card-helpers.js, chargé après le cœur mais avant tout rendu)
const numLoc = (hass) => (window.applianceLocale ? window.applianceLocale(null, hass) : loc(hass));

// eid : entité source du nombre ; si l'utilisateur a réglé « Précision d'affichage » dans HA (hass.entities[eid].display_precision),
// elle prime sur les décimales prévues par la carte (sans réglage, comportement inchangé)
// shift : la valeur est affichée dans une autre unité que celle du capteur (W → kW : +3, kW → W : -3, MWh → kWh : -3) ;
// la précision HA est alors décalée d'autant, sans dépasser les décimales prévues par la carte (1534 W à 0 décimale → 1,53 kW)
const dispPrec = (hass, eid) => { const p = eid && hass?.entities?.[eid]?.display_precision; return Number.isInteger(p) && p >= 0 && p <= 20 ? p : null; };
function fmtNum(hass, n, digits, minDigits = 0, eid, shift = 0) {
  const dp = dispPrec(hass, eid);
  if (dp !== null && !shift) { digits = dp; minDigits = dp; }
  else if (dp !== null) { digits = Math.max(0, Math.min(dp + shift, digits)); minDigits = Math.min(minDigits, digits); }
  try {
    return new Intl.NumberFormat(numLoc(hass), { maximumFractionDigits: digits, minimumFractionDigits: minDigits }).format(n);
  } catch (e) { return n.toFixed(digits); }
}
const powerW = (st) => { const v = num(st); if (v === null) return null; return st.attributes.unit_of_measurement === "kW" ? v * 1000 : v; };
function fmtPower(hass, st) {
  const w = powerW(st); if (w === null) return null;
  const kw = st.attributes.unit_of_measurement === "kW"; // unité du capteur : précision HA décalée si l'affichage en change
  return w >= 1000 ? `${fmtNum(hass, w / 1000, 2, 0, st.entity_id, kw ? 0 : 3)} kW` : `${fmtNum(hass, w, w < 10 ? 1 : 0, 0, st.entity_id, kw ? -3 : 0)} W`;
}
function fmtUnit(hass, st, digits, minDigits = 0) {
  const v = num(st); if (v === null) return null;
  const u = st.attributes.unit_of_measurement;
  return u ? `${fmtNum(hass, v, digits, minDigits, st.entity_id)} ${u}` : fmtNum(hass, v, digits, minDigits, st.entity_id);
}
// Coût : nombre lu même s'il est écrit avec sa devise ou à la française (capteurs template : « A$12.34 », « 12,34 € », « $1,234.56 »)
function costNum(st) {
  const v = num(st);
  if (v !== null && /^\s*[-+]?[\d.]+(e[-+]?\d+)?\s*$/i.test(String(st.state))) return { v, pre: "", suf: "" };
  if (!st || BAD.includes(String(st.state).toLowerCase())) return null;
  const m = String(st.state).trim().match(/^([^\d+\-.,]*?)\s*([-+]?\s*[\d][\d.,'\s\u00a0\u202f]*)\s*([^\d]*)$/);
  if (!m) return null;
  let t = m[2].replace(/[\s\u00a0\u202f']/g, "");
  const lc = t.lastIndexOf(","), ld = t.lastIndexOf(".");
  if (lc >= 0 && ld >= 0) t = lc > ld ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, ""); // 1.234,56 / 1,234.56
  else if (lc >= 0) t = /^[-+]?\d{1,3}(,\d{3})+$/.test(t) ? t.replace(/,/g, "") : t.replace(",", ".");   // 1,234 (milliers) / 12,34
  else if (/^[-+]?\d{1,3}(\.\d{3}){2,}$/.test(t)) t = t.replace(/\./g, "");                                // 1.234.567
  const n = parseFloat(t);
  return Number.isFinite(n) ? { v: n, pre: m[1].trim(), suf: m[3].trim() } : null;
}
function fmtCost(hass, st) {
  const p = costNum(st); if (!p) return null;
  const u = st.attributes && st.attributes.unit_of_measurement, n = fmtNum(hass, p.v, 2, 2, st.entity_id);
  return u ? `${n} ${u}` : `${p.pre}${n}${p.suf ? ` ${p.suf}` : ""}`;
}
// Énergie en kWh (Wh et MWh convertis), sans décimale au-delà de 1000 kWh ; autres unités inchangées
function fmtEnergy(hass, st) {
  const v = num(st); if (v === null) return null;
  const u = st.attributes.unit_of_measurement;
  const f = { Wh: 1e-3, kWh: 1, MWh: 1e3, GWh: 1e6 }[u];
  if (f === undefined) return fmtUnit(hass, st, 2);
  const k = v * f;
  return `${fmtNum(hass, k, Math.abs(k) >= 1000 ? 0 : 2, 0, st.entity_id, -Math.round(Math.log10(f)))} kWh`;
}
function parseRemaining(st) {
  if (!st) return null;
  const v = String(st.state);
  if (BAD.includes(v.toLowerCase())) return null;
  const a = st.attributes || {};
  if (a.device_class === "timestamp" || /^\d{4}-\d\d-\d\dT/.test(v)) {
    const d = (new Date(v).getTime() - Date.now()) / 60000;
    return Number.isFinite(d) ? Math.max(0, d) : null;
  }
  const m = v.match(/^(\d+):(\d{2})(?::(\d{2}))?$/);
  if (m) return (+m[1]) * 60 + (+m[2]) + (m[3] ? +m[3] / 60 : 0);
  // « 1h 2m », « 45m »
  const t = v.trim().match(/^(?=\d)(?:(\d+)\s?d\s*)?(?:(\d+)\s?h\s*)?(?:(\d+)\s?m(?:in)?\s*)?(?:(\d+)\s?s)?$/i);
  if (t && /[a-z]/i.test(v)) return (+t[1] || 0) * 1440 + (+t[2] || 0) * 60 + (+t[3] || 0) + (+t[4] || 0) / 60;
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return null;
  const u = String(a.unit_of_measurement || "min").toLowerCase();
  if (u === "h") return n * 60;
  if (u === "s") return n / 60;
  if (u === "d") return n * 1440;
  return n;
}
function fmtDuration(min) {
  const m = Math.round(min);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} h ${String(r).padStart(2, "0")}` : `${h} h`;
}
/* Dernier cycle terminé d'après l'historique de la puissance.
   pw : [{ t (ms), w (W) }] trié ; un cycle = puissance > seuil, les creux plus courts que gapMin (trempage, séchage) restent dans le cycle.
   en : [{ t, v (kWh) }] compteur d'énergie, facultatif. Renvoie { start, end, kwh } ou null (aucun cycle, ou cycle en cours). */
// somme de séries « en escalier » [{ t, v }] : à chaque instant, dernière valeur connue de chacune (0 avant son premier point)
function sumSeries(list) {
  const S = list.filter((s) => s.length);
  if (S.length <= 1) return S[0] || [];
  const ts = [...new Set(S.flatMap((s) => s.map((p) => p.t)))].toSorted((a, b) => a - b), idx = S.map(() => -1);
  return ts.map((t) => {
    let v = 0;
    S.forEach((s, k) => { while (idx[k] + 1 < s.length && s[idx[k] + 1].t <= t) idx[k]++; if (idx[k] >= 0) v += s[idx[k]].v; });
    return { t, v };
  });
}

function lastCycle(pw, threshold, gapMin = 15, en = []) {
  const gap = gapMin * 60000;
  let start = null, lastOn = null, cyc = null;
  for (let i = 0; i < pw.length; i++) {
    const p = pw[i], next = pw[i + 1];
    if (!(p.w > threshold)) continue;
    // fin de cette période au-dessus du seuil : instant du point suivant (ou maintenant)
    const offAt = next ? next.t : null;
    // période de moins de 2 min : pic parasite, ignoré (le dernier vrai cycle reste le résultat)
    if (start === null || p.t - lastOn > gap) { if (start !== null && lastOn - start >= 120000) cyc = { start, end: lastOn }; start = p.t; }
    lastOn = offAt;
    if (offAt === null) return null; // encore au-dessus du seuil : cycle en cours
  }
  if (start !== null && lastOn !== null && lastOn - start >= 120000) cyc = { start, end: lastOn };
  if (!cyc) return null;
  // énergie : écart du compteur, sinon intégrale de la puissance
  const at = (T) => { let v = null; for (const e of en) { if (e.t <= T) v = e.v; else break; } return v; };
  const e0 = at(cyc.start), e1 = at(cyc.end + 60000);
  let kwh = e0 != null && e1 != null && e1 >= e0 ? e1 - e0 : null;
  if (kwh === null) {
    kwh = 0;
    for (let i = 0; i < pw.length - 1; i++) {
      const a = Math.max(pw[i].t, cyc.start), b = Math.min(pw[i + 1].t, cyc.end);
      if (b > a && pw[i].w > 0) kwh += pw[i].w * (b - a) / 3.6e9;
    }
  }
  return { ...cyc, kwh };
}
// estimate : cycles terminés ({ start, end }, 5 min au moins) et début du cycle en cours (cur), même découpage que lastCycle
function cycleList(pw, threshold, gapMin = 15) {
  const gap = gapMin * 60000, out = [];
  let start = null, lastOn = null;
  for (let i = 0; i < pw.length; i++) {
    const p = pw[i], next = pw[i + 1];
    if (!(p.w > threshold)) continue;
    const offAt = next ? next.t : null;
    if (start === null || p.t - lastOn > gap) { if (start !== null) out.push({ start, end: lastOn }); start = p.t; }
    lastOn = offAt;
    if (offAt === null) break;
  }
  const cur = start !== null && lastOn === null ? start : null;
  if (start !== null && lastOn !== null) out.push({ start, end: lastOn });
  // le premier cycle peut être tronqué par le début de l'historique
  const t0 = pw.length ? pw[0].t : 0;
  return { done: out.filter((x) => x.start > t0 && x.end - x.start >= 300000), cur };
}
const median = (a) => { if (!a.length) return null; const s = a.toSorted((x, y) => x - y), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
// H:MM like a real washer/oven display; M:SS for short countdowns (microwave)
const lcdDuration = (min, short = false) => {
  if (short) { const s = Math.round(min * 60); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
  const m = Math.ceil(min - 1e-9); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};
// heure au format choisi dans le profil Home Assistant (hass.locale.time_format : language / system / 12 / 24)
function timeOpts(hass) {
  const tf = hass && hass.locale && hass.locale.time_format, o = { hour: "2-digit", minute: "2-digit" };
  if (tf === "24") o.hourCycle = "h23"; else if (tf === "12") o.hourCycle = "h12";
  return o;
}
function fmtClock(hass, date) {
  try {
    const tf = hass && hass.locale && hass.locale.time_format;
    const l = tf === "system" && typeof navigator !== "undefined" && navigator.language ? navigator.language : loc(hass);
    return date.toLocaleTimeString(l, timeOpts(hass));
  }
  catch (e) { return `${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`; }
}
// phase d'un cycle de lavage donnée par un capteur (option phase, #1076) : mots des 20 langues, sans accents ; « ^ » = en début de mot
const PHASE_RX = [
  ["cool", "cool|refroid|abkuhl|nachkuhl|^kuhl|knitterschutz|anti.?(froiss|crease|wrinkl)|wrinkle|afkoel|^koel|(av|ned|af)kjol|(av|ned|af)kol|^kylning|^kyler|enfri|raffredd|arrefec|resfri|racir|chlodz|schladz|chlaz|^hut|^hul|^kjol|^sval|остыв|остиг|охлажд|охолод|хладен|хлађ|hlad|sogut"],
  ["rinse", "rins|rinc|klarspul|nachspul|zwischenspul|spoel|skolj|skyl|aclar|enjuag|risciacqu|enxag|clat(ir|es)|oblit|plukan|plucze|machan|oplach|полоск|ополіск|испира|ispira|durula"],
  ["spin", "spin|essor|centrif|schleud|slyng|sentrifug|zentrif|zdim|odstred|wirow|stoarc|отжим|віджим|вiджим|центриф|sikma"],
  ["dry", "^dry|zeolit|^sech|^seca|trockn|trocken|torr|^tork|^drog|^droog|asciug|^usca|szarit|^suse|^susi|^susz|osusz|суш|kurut"],
  ["heat", "heat|chauff|heiz|erwarm|opvarm|oppvarm|uppvarm|^varm|verwarm|calent|calef|riscald|aquec|incalz|podgrz|grzan|ohrev|ohriv|zahriv|melegit|^futes|нагрев|нагрів|загрев|підігрів|подогрев|grejan|zagrev|греја|isit"],
  ["wash", "wash|^lav|prelav|wasch|hauptspul|vorspul|^spul|^was|hoofdwas|vask|tvatt|^disk|^pran|^pier|^myc|^myt|^myj|mosas|mosog|spalar|yika|стир|мытье|моик|^мит|^пран|прањ|soak|trempage|einweich"],
].map(([k, rx]) => [k, new RegExp(rx.replace(/\^/g, "(?:^|[^\\p{L}])"), "u")]);
const PHASE_KEYS = PHASE_RX.map(([k]) => k);
const plainTxt = (s) => String(s ?? "").toLowerCase().replace(/ł/g, "l").replace(/ø/g, "o").replace(/ı/g, "i").replace(/đ/g, "d").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
// → { text, key } : texte du capteur (traduit par Home Assistant) et phase interne (null si le nom n'est pas reconnu) ; null si le capteur ne donne pas de phase
function phaseOf(hass, st, kind, map) {
  if (!st || /^(|-+|—|none|unknown|unavailable|idle|off|no[_ ]?phase|inactive)$/i.test(String(st.state).trim())) return null;
  const text = stateText(hass, st), raw = [st.state, text].map(plainTxt);
  let key = null;
  if (map && typeof map === "object") {
    const e = Object.entries(map).find(([k]) => raw.includes(plainTxt(k)));
    if (e && PHASE_KEYS.includes(plainTxt(e[1]))) key = plainTxt(e[1]);
  }
  // en allemand « Spülen » est un rinçage au lave-linge, un lavage au lave-vaisselle
  if (!key && kind !== "dishwasher" && raw.some((r) => /(^|[^\p{L}])spul/u.test(r))) key = "rinse";
  if (!key) { const e = PHASE_RX.find(([, rx]) => raw.some((r) => rx.test(r))); key = e ? e[0] : null; }
  // phases que le dessin de l'appareil sait montrer
  if (key && kind === "dryer") key = key === "cool" ? "cool" : "dry";
  if (key && kind === "dishwasher") key = key === "cool" ? "dry" : key === "spin" ? null : key;
  return { text, key };
}
function stateText(hass, st) {
  if (!st) return "";
  try { if (hass.formatEntityState) return hass.formatEntityState(st); } catch (e) { /* ignore */ }
  return st.state;
}
// friteuse à deux bacs (option baskets) : état de chaque bac d'après son capteur (VeSync : cooking, cooking_stop, pull_out, hold…)
const basketStatus = (st) => {
  const s = String(st ? st.state : "unavailable").trim().toLowerCase().replace(/[\s-]+/g, "_");
  return BAD.includes(s) ? "unavailable" : /pull|drawer|tiroir|^open/.test(s) ? "bk_out" : /preheat_?(end|done|complete)/.test(s) ? "ready"
    : /paus|cook(ing)?_?stop|preheat(ing)?_?stop/.test(s) ? "paused" : DONE_STATES.includes(s) || /cook(ing)?_?(end|done|complete|finish)|^finish|^complet|^termin|^done/.test(s) ? "finished"
    : /^hold|appoint|schedul|delay|wait|attente/.test(s) ? "bk_wait" : /pre_?heat|^heating|chauff/.test(s) ? "preheating"
    : /^(ready|pr[eê]t)$/.test(s) ? "ready" : OFF_STATES.includes(s) ? "idle" : "cooking";
};
const basketList = (c) => (Array.isArray(c.baskets) ? c.baskets : []).map((b) => (typeof b === "string" ? { entity: b } : b)).filter((b) => b && typeof b.entity === "string" && b.entity).slice(0, 2);
const BASKET_KEYS = ["entity", "remaining", "temperature", "target_temperature", "duration", "pause", "resume", "stop"];
// grande zone (TwinFry sans séparateur) : VeSync « grandzone », tout est alors sur le bac 1
const basketWhole = (st) => /grand|whole|entier|^single$/i.test(String(st ? st.state : ""));
const basketIds = (c) => basketList(c).flatMap((b) => BASKET_KEYS.map((k) => b[k])).concat(c.active_basket, c.sync).filter((i) => typeof i === "string" && i);
const basketClass = (s) => ({ cooking: "on", preheating: "on", finished: "done", bk_out: "out", paused: "hold", bk_wait: "hold", ready: "hold" }[s] || "");
const isOn = (st) => !!st && String(st.state).toLowerCase() === "on";
