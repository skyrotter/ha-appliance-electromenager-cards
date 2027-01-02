/* ------------------------------------------------------------------ */
/* Realistic illustrations — viewBox 0 0 120 140, "ID" = unique prefix  */
/* ------------------------------------------------------------------ */
// première Nintendo Switch (carte switch2, option model: switch) et Switch OLED (model: switch_oled), mêmes seuils
const swModelKey = (c) => String((c && c.model) || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const isSwitchOled = (c) => /^(nintendo)?(switch)?oled$/.test(swModelKey(c));
// PlayStation 4 (carte ps5, option model: ps4)
const isPs4 = (c) => /^(sony)?(playstation|ps)4(slim|pro)?$/.test(swModelKey(c));
// Xbox Series X and S (xbox_one card, option model: series_x, series_x_white, series_x_galaxy, series_x_halo, series_x_25, series_s,
// series_s_black): "x", "x_white"… or null for the One S
const xsModel = (c) => {
  const [, m, e] = swModelKey(c).match(/^(?:microsoft)?(?:xbox)?(?:series|xs)([xs])(.*)$/) || [];
  if (m === "s") return /black/.test(e) ? "s_black" : "s";
  return m ? (/white|digital/.test(e) ? "x_white" : /galaxy/.test(e) ? "x_galaxy" : /halo/.test(e) ? "x_halo" : /25/.test(e) ? "x_25" : "x") : null;
};
const isSeriesX = (c) => (xsModel(c) || "")[0] === "x";
const isSwitch1 = (c) => /^(nintendo)?switch1?$/.test(swModelKey(c)) || isSwitchOled(c);
const DEFS = `
<linearGradient id="ID-body" x1="0" x2="1"><stop offset="0" stop-color="#eef1f4"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#d4d9df"/></linearGradient>
<linearGradient id="ID-panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f5f7"/><stop offset="1" stop-color="#d9dee3"/></linearGradient>
<linearGradient id="ID-chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".3" stop-color="#a3abb4"/><stop offset=".55" stop-color="#eef1f4"/><stop offset=".8" stop-color="#8d959f"/><stop offset="1" stop-color="#c9ced4"/></linearGradient>
<linearGradient id="ID-inox" x1="0" x2="1"><stop offset="0" stop-color="#b9bfc6"/><stop offset=".22" stop-color="#eceff2"/><stop offset=".5" stop-color="#c5cad0"/><stop offset=".75" stop-color="#e6e9ec"/><stop offset="1" stop-color="#a8afb7"/></linearGradient>
<radialGradient id="ID-steel" cx=".42" cy=".38" r=".8"><stop offset="0" stop-color="#eef1f3"/><stop offset=".55" stop-color="#aab2ba"/><stop offset="1" stop-color="#5f6770"/></radialGradient>
<linearGradient id="ID-gloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3138"/><stop offset="1" stop-color="#101317"/></linearGradient>
<radialGradient id="ID-warm" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#ffe2a3"/><stop offset=".6" stop-color="#f3a54a" stop-opacity=".75"/><stop offset="1" stop-color="#7a3b12" stop-opacity=".2"/></radialGradient>
<pattern id="ID-holes" width="4.5" height="4.5" patternUnits="userSpaceOnUse"><circle cx="2.25" cy="2.25" r=".75" fill="#4f5760" opacity=".55"/></pattern>
<pattern id="ID-mesh" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".55" fill="#000" opacity=".45"/></pattern>`;

const lcd = (x, y, w, h) => `
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#0c1720" stroke="#8f98a2" stroke-width=".6"/>
<text class="lcd" x="${x + w / 2}" y="${y + h / 2 + 0.3}" text-anchor="middle" dominant-baseline="central" fill="#7ec8e3">OFF</text>`;

const clothes = `
<g class="clothes">
  <path d="M38 92 q8 -7 17 -2 q4 6 -3 9 q-8 3 -14 -7z" fill="#e5484d"/>
  <path d="M52 95 q9 -9 19 -3 q3 7 -6 9 q-9 2 -13 -6z" fill="#3e8ed0"/>
  <path d="M66 90 q8 -4 13 3 q-1 7 -9 6 q-6 -2 -4 -9z" fill="#f2c94c"/>
  <path d="M44 99 q10 -3 18 3 q-4 6 -12 5 q-6 -2 -6 -8z" fill="#9b6ad6"/>
  <path d="M60 101 q8 -5 15 1 q-3 6 -10 5z" fill="#3fbf7f"/>
  <path d="M41 86 q5 -4 10 0 q-2 4 -6 4z" fill="#ff8fab"/>
</g>`;

// Hublot en deux parties (#1085) : l'ouverture (joint, tambour), fixe, et la porte, qui pivote à gauche quand le capteur « door » est ouvert.
// Porte = face avant (ld-f, vue fermée) puis face intérieure (ld-b, vue ouverte) : l'une s'aplatit sur la charnière, l'autre se déplie.
const portHole = (cx, cy, r, tag) => `
<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#c9cfd5" stroke="#8d959f" stroke-width=".6"/>
<circle cx="${cx}" cy="${cy}" r="${r + 3.5}" fill="#59616a"/>
<circle cx="${cx}" cy="${cy}" r="${r + 1.6}" fill="none" stroke="#7d858e" stroke-width=".8"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ID-steel)"/>
<g clip-path="url(#ID-win)">${tag}</g>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#000" stroke-opacity=".25"/>`;
const ringPath = (cx, cy, a, b) => [a, b].map((r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`).join("");
// under : ce qui se dessine sous la porte fermée (épaisseur en vue de côté) ; w : demi-largeur de la porte ouverte
const portDoor = (cx, cy, r, w, under = "") => {
  const h = cx - r - 7, x = h + 1 - w, k = w / (r + 7), b = w * .3 + 3;
  const el = (dx, rx, ry, a) => `<ellipse cx="${(x + dx).toFixed(1)}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${ry}" ${a}/>`;
  return `<g class="ld-f" style="transform-origin:${h}px ${cy}px">${under}
<path d="${ringPath(cx, cy, r + 9, r)}" fill-rule="evenodd" opacity=".08"/>
<path d="${ringPath(cx, cy, r + 7, r)}" fill-rule="evenodd" fill="url(#ID-chrome)"/>
<path d="${ringPath(cx, cy, r + 3, r)}" fill-rule="evenodd" fill="#2a2f35"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ID-gloss)"/>
<path d="M${cx - r * 0.72} ${cy - r * 0.42} a${r * 0.85} ${r * 0.85} 0 0 1 ${r * 0.62} -${r * 0.48}" stroke="#fff" stroke-opacity=".75" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#000" stroke-opacity=".25"/>
${under ? "" : `<rect x="${cx + 35.5}" y="${cy - 6}" width="4" height="12" rx="1.5" fill="#9aa3ad"/>`}</g>
<g class="ld-b" style="transform-origin:${h}px ${cy}px">
${el(-1.6, w, r + 8, 'fill="#8b939c"')}${el(0, w, r + 8, 'fill="url(#ID-chrome)" stroke="#88919a" stroke-width=".5"')}
${el(0, (r + 4) * k, r + 4, 'fill="#eef1f4" stroke="#a9b1ba" stroke-width=".5"')}
${el(0, r * k, r, 'fill="#59636d"')}${el(b * .5, r * k * .9, r * .88, 'fill="#9fb2c2" opacity=".75"')}${el(b, r * k * .72, r * .7, 'fill="#cfdde8" opacity=".8" stroke="#fff" stroke-opacity=".7" stroke-width=".6"')}
<path d="M${(x + b - r * k * .4).toFixed(1)} ${cy - r * .35}q${(r * k * .15).toFixed(1)} ${-r * .2} ${(r * k * .5).toFixed(1)} ${-r * .24}" stroke="#fff" stroke-width="1.6" stroke-opacity=".85" fill="none" stroke-linecap="round"/></g>`;
};

const drumInside = (cx, cy, r) => `
<g class="drum">
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ID-holes)"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.35}" fill="none" stroke="#8b939c" stroke-opacity=".5"/>
  <path d="M${cx} ${cy - r} l-3 7 h6z M${cx - r * 0.866} ${cy + r / 2} l6.5 -1 l-3 -5.5z M${cx + r * 0.866} ${cy + r / 2} l-6.5 -1 l3 -5.5z" fill="#c9cfd5" stroke="#7d858e" stroke-width=".5"/>
  ${clothes}
</g>`;

const feet = (xs, y) => xs.map((x) => `<rect x="${x}" y="${y}" width="10" height="7" rx="1.5" fill="#3a3f45"/>`).join("");

const cfStyle = (c) => ({ bosch_ctl7181b0:"bosch_ctl7181b0", bosch_ctl636es6:"bosch_ctl636es6", filtre: "filtre", filter: "filtre", drip: "filtre", dosette: "dosette", dosettes: "dosette", pod: "dosette", capsule: "dosette", capsules: "dosette", senseo: "dosette", nespresso: "dosette", expresso: "expresso", espresso: "expresso", grains: "expresso", bean: "expresso", beans: "expresso", e61: "e61", e_61: "e61", "e-61": "e61", isomac: "e61", portafilter: "e61", porte_filtre: "e61", latte: "latte", lattego: "latte", ep544x: "latte", philips: "latte", philips5400: "latte", photo: "latte",
  eletta_explore: "eletta_explore", "eletta-explore": "eletta_explore", "eletta explore": "eletta_explore", eletta: "eletta_explore", delonghi_eletta_explore: "eletta_explore", ecam450: "eletta_explore", sage_oracle_dual_boiler_bss: "sage_oracle_dual_boiler_bss", sage_oracle_dual_boiler_btr: "sage_oracle_dual_boiler_btr" }[String(c?.style || "filtre").toLowerCase()] || "filtre");
// Oracle Dual Boiler is a native read-only mode, never the plug-power brewing heuristic.
const sageCoffeeStyle = (c) => ["sage_oracle_dual_boiler_bss", "sage_oracle_dual_boiler_btr"].includes(cfStyle(c));
const SAGE_FIELDS = ["sage_brew_temperature", "sage_brew_target", "sage_steam_temperature", "sage_steam_target", "sage_grind_size", "sage_water_fault"];
const MELITTA_STYLES = new Map([
  [
    "melitta_barista_t_smart_black",
    "Melitta Barista T Smart – Black"
  ],
  [
    "melitta_barista_t_smart_silver",
    "Melitta Barista T Smart – Silver"
  ],
  [
    "melitta_barista_ts_smart_black",
    "Melitta Barista TS Smart – Black"
  ],
  [
    "melitta_barista_ts_smart_silver",
    "Melitta Barista TS Smart – Silver"
  ],
  [
    "melitta_barista_ts_smart_stainless_steel",
    "Melitta Barista TS Smart – Stainless steel"
  ]
]);
const melittaCoffee = c => MELITTA_STYLES.has(c?.style);
const readOnlyCoffeeConfig = (c, fields) => {
  const keep = ["type", "style", "name", "labels", "state_labels", "icons", "language", "entity", ...fields,
    "layout", "transparent", "illustration_size", "illustration_width", "illustration_only", "illustration_background", "illustration_transparent", "illustration_position", "tiles_position", "tile_background", "tile_color", "tile_transparent", "tile_order", "tile_sort", "tile_size", "title_size", "title_bold", "title_layout", "text_color", "label_color", "show_tiles", "show_state", "animations", "show_sparklines", "color", "hide_when_inactive", "hide_delay", "vertical_align", "grid_options"];
  const cfg = Object.fromEntries(keep.filter(k => k in c).map(k => [k, c[k]]));
  for (const k of ["entity", ...fields]) {
    const domain = k === "sage_water_fault" ? "binary_sensor" : "sensor";
    if (typeof cfg[k] !== "string" || !new RegExp("^" + domain + "\\.[a-z0-9_]+$").test(cfg[k])) delete cfg[k];
  }
  return cfg;
};
const juraCoffee = (c) => ["jura_s8_eb_piano_black", "jura_giga6_ea_aluminium", "jura_giga10_ea_diamond_black", "jura_z10_inta_aluminium_white", "jura_z10_inta_diamond_black"].includes(c?.style);
// Exact Gaggenau UK Home Connect SKUs, each verified against its model-specific en-GB OEM specification.
// The finish is attached to the SKU, not a free colour that might never exist. Shared fronts are deliberate
// only where the specification photos have the same visible geometry.
const CF_GAG_MODELS = Object.fromEntries([
  ["CM450102", "coffee_maker", 400, "compact", "anthracite", "", "coffee"],
  ["CM450112", "coffee_maker", 400, "compact", "steel", "", "coffee"],
  ["CMP250102", "coffee_maker", 200, "compact", "anthracite", "", "coffee"],
  ["CMP250112", "coffee_maker", 200, "compact", "metallic", "", "coffee"],
  ["CMP250132", "coffee_maker", 200, "compact", "silver", "", "coffee"],
 ].map(([sku, kind, series, size, finish, hinge, layout]) =>
  ["gaggenau_" + sku.toLowerCase(), { sku, kind, series, size, finish, hinge, layout }]));
const cfGagModel = (kind, c) => {
  const key = String(kind === "coffee_maker" ? c?.style : c?.model).toLowerCase();
  return Object.hasOwn(CF_GAG_MODELS, key) && CF_GAG_MODELS[key].kind === kind ? CF_GAG_MODELS[key] : null;
};
const CF_GAG_FIELDS = ["gaggenau_connectivity", "gaggenau_local_control", "gaggenau_door", "gaggenau_progress", "gaggenau_finish_time", "gaggenau_temperature", "gaggenau_target"];
const cfGagFields = kind => CF_GAG_FIELDS.filter(k => k === "gaggenau_connectivity" ||
  (kind === "hob" ? k === "gaggenau_local_control" : ["gaggenau_progress", "gaggenau_finish_time"].includes(k) ||
  (["oven","dishwasher"].includes(kind) && k === "gaggenau_door") ||
  (kind === "oven" && ["gaggenau_temperature","gaggenau_target"].includes(k))));
const cfGagDomains = k => ["gaggenau_connectivity","gaggenau_local_control"].includes(k) ? ["binary_sensor"] :
  k === "gaggenau_target" ? ["number","sensor"] : ["sensor"];
const cfGagOptions = kind => Object.entries(CF_GAG_MODELS).filter(([, m]) => m.kind === kind).map(([value, m]) => ({
  value, label: "Gaggenau " + m.sku + " · " + m.series + " · " +
    ({anthracite:"Anthracite",metallic:"Metallic",silver:"Silver",steel:"Stainless steel-backed glass",steel_frame:"Stainless frame",black_glass:"Black glass",panel:"Integrated (cabinet panel)"})[m.finish] +
    (m.hinge ? " · " + m.hinge + " hinge" : kind === "hob" ? " · " + m.size + " cm" : "")
}));
const cfGagConfig = (kind, c) => {
  const fields = cfGagFields(kind);
  const keep = ["type","model","style","name","labels","state_labels","icons","language","entity",...fields,
    "layout","transparent","illustration_size","illustration_only","illustration_background","illustration_transparent","illustration_position","tiles_position",
    "tile_background","tile_color","tile_transparent","tile_order","tile_sort","tile_size","title_size","title_bold","title_layout",
    "text_color","label_color","show_tiles","show_state","animations","color","vertical_align","grid_options"];
  const cfg = Object.fromEntries(keep.filter(k => k in c).map(k => [k,c[k]]));
  if (kind === "hob") delete cfg.entity;
  for (const k of ["entity",...fields]) {
    const id = cfg[k];
    if (typeof id !== "string" || !cfGagDomains(k).some(d=>new RegExp("^"+d+"\\.[a-z0-9_]+$").test(id))) delete cfg[k];
  }
  return cfg;
};


const SVG = {};

// One fixed front profile for each verified UK Miele model/finish; models sharing identical cabinet/front details intentionally share geometry.
const MIELE_LAUNDRY = {
  "miele_wwr860wps_lotus_white": [
    "washer",
    "WWR860WPS",
    "10994870",
    "white_chrome",
    "touch",
    true,
    true,
    "white"
  ],
  "miele_wer865_lotus_white": [
    "washer",
    "WER865",
    "11359360",
    "chrome",
    "touch",
    false,
    true,
    "white"
  ],
  "miele_wwk360_lotus_white": [
    "washer",
    "WWK360",
    "12392770",
    "black_chrome",
    "direct",
    true,
    false,
    "chrome"
  ],
  "miele_wek365_lotus_white": [
    "washer",
    "WEK365",
    "12392780",
    "chrome",
    "direct",
    false,
    false,
    "chrome"
  ],
  "miele_wee385_lotus_white": [
    "washer",
    "WEE385",
    "12721040",
    "chrome",
    "direct",
    false,
    false,
    "chrome"
  ],
  "miele_wwb360_lotus_white": [
    "washer",
    "WWB360",
    "12721170",
    "white_ring",
    "direct",
    true,
    false,
    "white"
  ],
  "miele_web365_lotus_white": [
    "washer",
    "WEB365",
    "12721210",
    "graphite",
    "direct",
    false,
    false,
    "white"
  ],
  "miele_wwd380_lotus_white": [
    "washer",
    "WWD380",
    "12721220",
    "white_ring",
    "direct",
    true,
    false,
    "white"
  ],
  "miele_wwg880_lotus_white": [
    "washer",
    "WWG880",
    "12721230",
    "black_chrome",
    "direct",
    true,
    true,
    "chrome"
  ],
  "miele_wed385_lotus_white": [
    "washer",
    "WED385",
    "12721260",
    "graphite",
    "direct",
    false,
    false,
    "white"
  ],
  "miele_weg885_lotus_white": [
    "washer",
    "WEG885",
    "12721270",
    "chrome",
    "direct",
    false,
    true,
    "chrome"
  ],
  "miele_wwj880_lotus_white": [
    "washer",
    "WWJ880",
    "12774950",
    "black_chrome",
    "comfort",
    true,
    true,
    "chrome"
  ],
  "miele_wej885_lotus_white": [
    "washer",
    "WEJ885",
    "12774970",
    "chrome",
    "comfort",
    false,
    true,
    "chrome"
  ],
  "miele_wwe380_lotus_white": [
    "washer",
    "WWE380",
    "12788190",
    "black_chrome",
    "direct",
    true,
    false,
    "chrome"
  ],
  "miele_teh785wp_lotus_white": [
    "dryer",
    "TEH785WP",
    "11871830",
    "chrome",
    "direct",
    false,
    false,
    "chrome"
  ],
  "miele_twh780wp_lotus_white": [
    "dryer",
    "TWH780WP",
    "11871880",
    "black_chrome",
    "direct",
    true,
    false,
    "chrome"
  ],
  "miele_tcr780wp_lotus_white": [
    "dryer",
    "TCR780WP",
    "11871890",
    "chrome",
    "touch",
    false,
    false,
    "white"
  ],
  "miele_tel785wp_lotus_white": [
    "dryer",
    "TEL785WP",
    "11871900",
    "chrome",
    "comfort",
    false,
    false,
    "chrome"
  ],
  "miele_twl780wp_lotus_white": [
    "dryer",
    "TWL780WP",
    "11871920",
    "black_chrome",
    "comfort",
    true,
    false,
    "chrome"
  ],
  "miele_twr780wp_lotus_white": [
    "dryer",
    "TWR780WP",
    "11871930",
    "white_chrome",
    "touch",
    true,
    false,
    "white"
  ],
  "miele_twc640wp_lotus_white": [
    "dryer",
    "TWC640WP",
    "12719120",
    "white_ring",
    "direct",
    true,
    false,
    "white"
  ],
  "miele_tec645wp_lotus_white": [
    "dryer",
    "TEC645WP",
    "12719160",
    "graphite",
    "direct",
    false,
    false,
    "white"
  ],
  "miele_twd640wp_lotus_white": [
    "dryer",
    "TWD640WP",
    "12719170",
    "white_ring",
    "direct",
    true,
    false,
    "white"
  ],
  "miele_ted645wp_lotus_white": [
    "dryer",
    "TED645WP",
    "12719190",
    "graphite",
    "direct",
    false,
    false,
    "white"
  ],
  "miele_wtr860wpm_lotus_white": [
    "washer_dryer",
    "WTR860WPM",
    "11576550",
    "chrome",
    "touch",
    false,
    true,
    "white"
  ],
  "miele_wtd160_lotus_white": [
    "washer_dryer",
    "WTD160",
    "11576570",
    "graphite",
    "direct",
    false,
    false,
    "white"
  ],
  "miele_wtd165_lotus_white": [
    "washer_dryer",
    "WTD165",
    "11576590",
    "graphite",
    "direct",
    false,
    false,
    "white"
  ]
};
const mieleLaundry = (kind, c) => {
  const key = c?.model;
  return Object.hasOwn(MIELE_LAUNDRY, key) && MIELE_LAUNDRY[key][0] === kind ? MIELE_LAUNDRY[key] : null;
};
const mieleLaundryOptions = kind => Object.entries(MIELE_LAUNDRY).filter(([,p]) => p[0] === kind).map(([value,p]) => ({ value, label: `Miele ${p[1]} — Lotus white` }));


// Fixed manufacturer model and finish; OEM visually matching faces intentionally share their geometry.
const ELX_LAUNDRY = {
  "aeg_l6fbg841ca_white": [
    "washer",
    "AEG",
    "L6FBG841CA",
    "white",
    "white",
    "white",
    "silver"
  ],
  "aeg_l7fenq96_white": [
    "washer",
    "AEG",
    "L7FENQ96",
    "white",
    "silver",
    "silver",
    "white"
  ],
  "aeg_l7fbe941q_white": [
    "washer",
    "AEG",
    "L7FBE941Q",
    "white",
    "white",
    "white",
    "white"
  ],
  "aeg_l8fec96qs_white": [
    "washer",
    "AEG",
    "L8FEC96QS",
    "white",
    "silver",
    "silver",
    "silver"
  ],
  "aeg_l9wba61bc_white": [
    "washer_dryer",
    "AEG",
    "L9WBA61BC",
    "white",
    "silver",
    "black-textured",
    "silver"
  ],
  "aeg_lr9w75490_white": [
    "washer",
    "AEG",
    "LR9W75490",
    "white",
    "black",
    "black-textured",
    "black"
  ],
  "aeg_tr9dwp1699_white": [
    "dryer",
    "AEG",
    "TR9DWP1699",
    "white",
    "black",
    "black-gloss",
    "silver"
  ],
  "aeg_lwr9w80600_white": [
    "washer_dryer",
    "AEG",
    "LWR9W80600",
    "white",
    "black",
    "black-textured",
    "black"
  ],
  "electrolux_ew8f8669q8_white": [
    "washer",
    "Electrolux",
    "EW8F8669Q8",
    "white",
    "black",
    "black-gloss",
    "black"
  ],
  "electrolux_ew9f149sp_white": [
    "washer",
    "Electrolux",
    "EW9F149SP",
    "white",
    "black",
    "black-gloss",
    "black"
  ],
  "electrolux_ew9h283by_white": [
    "dryer",
    "Electrolux",
    "EW9H283BY",
    "white",
    "white",
    "black-gloss",
    "black"
  ],
  "electrolux_ew9h869e9_white": [
    "dryer",
    "Electrolux",
    "EW9H869E9",
    "white",
    "black",
    "black-gloss",
    "black"
  ],
  "electrolux_ew9h188spc_white": [
    "dryer",
    "Electrolux",
    "EW9H188SPC",
    "white",
    "black",
    "black-gloss",
    "black"
  ],
  "electrolux_yh7w979p9_white": [
    "dryer",
    "Electrolux",
    "YH7W979P9",
    "white",
    "white",
    "black-gloss",
    "black"
  ],
  "electrolux_ew9w161bc_white": [
    "washer_dryer",
    "Electrolux",
    "EW9W161BC",
    "white",
    "black",
    "black-gloss",
    "silver"
  ],
  "electrolux_ew7f3816db_white": [
    "washer",
    "Electrolux",
    "EW7F3816DB",
    "white",
    "white",
    "black-gloss",
    "white"
  ],
  "aeg_lfr94846ws_white": [
    "washer",
    "AEG",
    "LFR94846WS",
    "white",
    "black",
    "black-textured",
    "black"
  ],
  "aeg_lfr94946ws_white": [
    "washer",
    "AEG",
    "LFR94946WS",
    "white",
    "black",
    "black-textured",
    "black"
  ],
  "aeg_lfsr84146ud_white": [
    "washer",
    "AEG",
    "LFSR84146UD",
    "white",
    "black",
    "black-textured",
    "black"
  ],
  "aeg_tr948v4bc_white": [
    "dryer",
    "AEG",
    "TR948V4BC",
    "white",
    "black",
    "black-textured",
    "black"
  ],
  "aeg_tr959v6bc_white": [
    "dryer",
    "AEG",
    "TR959V6BC",
    "white",
    "black",
    "black-textured",
    "silver"
  ],
  "aeg_lwr7416u6ud_dark_silver_239": [
    "washer_dryer",
    "AEG",
    "LWR7416U6UD",
    "dark-silver-239",
    "black",
    "black-textured",
    "black"
  ],
  "aeg_lwr8516o5ud_white": [
    "washer_dryer",
    "AEG",
    "LWR8516O5UD",
    "white",
    "black",
    "black-textured",
    "silver"
  ],
  "aeg_lwr8516l6ud_white": [
    "washer_dryer",
    "AEG",
    "LWR8516L6UD",
    "white",
    "black",
    "black-textured",
    "silver"
  ]
};
const elxLaundry = (kind, c) => Object.hasOwn(ELX_LAUNDRY,c?.model) && ELX_LAUNDRY[c.model][0] === kind ? ELX_LAUNDRY[c.model] : null;
const elxLaundryOptions = kind => Object.entries(ELX_LAUNDRY).filter(([,p]) => p[0] === kind).map(([value,p]) => ({value,label:`${p[1]} ${p[2]} — ${p[3] === "dark-silver-239" ? "Dark Silver 239" : "White"}`}));


const categoryLaundryModel=(kind,c)=>["washer","dryer","washer_dryer"].includes(kind)&&(bekoProfile(kind,c)||boschLaundryModel(kind,c)||samLaundry(kind,c)||siemensLaundryModel(kind,c)||mieleLaundry(kind,c)||elxLaundry(kind,c)||whirlpoolModel(kind,c));
