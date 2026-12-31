/* LG models (option model: lg_…). This file knows which models exist and how large each picture is; the drawings, what moves in them and their CSS are in src/lazy/lg, built as dist/assets/lg.js.
   That file is fetched with the first card that has one of these models. Until it is here the card shows its name, state and tiles beside an empty frame of the final size; when it cannot be fetched, the ordinary drawing of the card stands in that frame. */
const LG_FILE = /*@lazy lg*/'';

// colours LG sells each model in: the first one is the default (also used by the drawings)
const LG_TOWER = ["black", "white_24", "green_beige", "white", "green", "graphite_steel", "black_steel", "red"];
const LG_WASHERS = { series10: ["black", "white"], "16kg": ["white"], series9: ["black", "platinum_black"], series7: ["black", "silver", "white", "platinum_black"], series4: ["black"], series3: ["white", "black", "white_ez"], series2: ["onyx", "grey"], washcombo: ["black_steel", "graphite_steel"], washtower: LG_TOWER, mini: ["black_steel", "graphite_steel"] };
const LG_DRYERS = { series7: ["black", "platinum_black"], series5: ["white"], series4: ["grey", "white"], series2: ["onyx", "grey", "white"], washtower: LG_TOWER, styler: ["black", "white", "mirror", "espresso"], styler5: ["mirror", "beige"] };
// models, with the colours LG sells them in: one each
const LG_AIR = { ac_split: { dualcoolai: ["white"], artcoolai: ["mirror"], dualcool: ["white"], dualcoolstandard: ["white"], dualcoolwz: ["white"], dualcoolprestige: ["white"], artcoolmirror: ["mirror"], gallery: ["white"], galleryspecial: ["wood"], console: ["white"], cassette: ["white"], cassettemini: ["white"], portable: ["white"], window: ["white"], tower: ["white"], oneway: ["white", "beige"], round: ["white", "black"], floor: ["white"],
  whisentoweri: ["beige"], whisentowerimood: ["beige"], whisentowerheat: ["beige"], whisenviewipro: ["white", "beige"], whisenviewi: ["white", "beige"], whisenviewii: ["white"], whisencoolpro: ["white"], whisencool: ["silver", "gold"], whisenwinner: ["rose", "silver"], whisenkan: ["grey", "rose"] } };
// models per card, with the colours LG sells them in: the first one is the default
const LG_KITCHEN = {
  fridge: { american: ["black_steel", "black"], americaninstaview: ["black_steel", "stainless"], multidoor: ["silver", "black_steel"], multidoorplain: ["silver"], multidoorinstaview: ["black_steel"], french: ["black_steel"], frenchinstaview: ["black_steel"], moodup: ["lux"], tall: ["silver", "black_steel"], kimchi4: ["silver"], kimchi3: ["beige", "white", "silver"] },
  chest_freezer: { kimchilid: ["silver"] },
  wine_cooler: { cellartall: ["green", "beige"], cellar81: ["green"], cellar77: ["beige"], cellar: ["green"], cellarmini: ["beige", "pink"] },
  dishwasher: { dishwasher: ["black", "silver", "platinum"], dishwasherintegrated: ["white"], dishwashertop: ["stainless"], dishwasherfront: ["stainless", "white"] },
  oven: { walloven: ["stainless", "black"], doubleoven: ["stainless", "black_steel"], combooven: ["stainless", "white"], range: ["stainless"], rangedouble: ["stainless"], rangeback: ["stainless"] },
  microwave: { microwaveotr: ["stainless", "black_steel"], microwavemvel2033: ["stainless"], microwavemvem1825: ["stainless", "black_steel"], microwavemvef1323: ["stainless"], microwavemvef1337: ["stainless"], microwavestudio: ["white"], microwavebuiltin: ["stainless", "black_steel"] },
  hob: { induction: ["black"], rangeglass: ["stainless"], rangegas: ["stainless"] },
  range_hood: { hood: ["stainless", "black_steel"] },
  beer_tap: { homebrew: ["silver", "green", "beige"] },
};
const LG_TWO_OVENS = ["doubleoven", "combooven", "rangedouble"];
const LG_TV = { tv: { ...Object.fromEntries(["oledg", "oledw6", "oledm5", "oledc", "oledc42", "oledc6e", "oledb", "oledb6e", "oledb4", "oledb2", "oledc1", "oledt", "mrgb", "qned93", "qned85", "qned87", "qned81", "nano81", "nu80", "nu8043", "ur78", "lb65", "lr60"].map((k) => [k, ["black"]])), lq63: ["black", "white"], lx7: ["snow_white", "warm_walnut"], pose: ["beige"], stanbyme: ["beige"], stanbyme2: ["beige"] } };
// air purifiers, dehumidifiers and stick vacuums; humidifiers and robot vacuums (cards with a file of their own)
const LG_CARE = {
  air_purifier: { "360double": ["white"], 360: ["white"], "360hit": ["white", "brown"], aerohit: ["white"], aeromini: ["white", "green"], aerobooster: ["beige", "white"], aerotower: ["beige", "brown"], aerofurniture: ["white", "brown", "yellow", "rose", "black"], aerospeaker: ["white"], aerocattower: ["brown"], wallfit: ["beige"] },
  dehumidifier: { dd16: ["white"], md16: ["white", "silver"], md19: ["blue", "rose", "brown"], wd25: ["black"] },
  wet_vacuum: { a9ai: ["beige", "sky", "white", "green"], a9kompressor: ["beige", "green", "grey"], a9cx: ["beige"] },
  humidifier: { hydrotower: ["beige", "white"], hydroessential: ["white"] },
  robot_vacuum: { roni: ["white", "beige"], roboking: ["white", "beige"], r7: ["beige"], r5: ["white", "beige"], m9: ["beige", "green"], r9: ["beige", "grey"] },
  thermo_heater: { wh27s: ["silver"], wh20s: ["silver"] },
  air_water_heat_pump: { thermavr290: ["grey"], thermavmonoblocs: ["grey"], thermavmonoblocslarge: ["grey"], thermavmonobloc: ["white"], thermavsplit: ["white"], thermavhydrosplit: ["white"], thermaviwt: ["white"] },
  water_filter: { wd518: ["green", "pink", "white", "grey", "beige"], wd516: ["blue", "silver", "white"] },
  ceiling_fan: { dualwing: ["silver", "pink"] },
  heat_recovery: { ventilator: ["white"] },
  plant_monitor: { tiiun: ["green", "beige"], tiiunmini: ["pink", "green", "yellow"] },
};
// frame of the pictures that do not fill 120 x 140: x, y, width, height of an air conditioner; height of a television, 120 wide, on its stand and without it (style: wall). The same as .lgfit in the drawings
const LG_FRAME = {
  thermo_heater: { wh27s: [0, -8, 88, 146], wh20s: [0, 17, 88, 121] }, air_water_heat_pump: { thermavr290: [0, 0, 232, 133.5], thermavmonoblocs: [0, 0, 228, 133.5], thermavmonoblocslarge: [0, 0, 210, 133.5], thermavmonobloc: [0, 0, 228, 133.5], thermavsplit: [0, 0, 213, 133.5], thermavhydrosplit: [0, 0, 173, 133.5], thermaviwt: [0, 0, 154, 154] }, water_filter: { wd518: [0, 0, 150, 129.3], wd516: [0, 0, 150, 133] }, heat_recovery: { ventilator: [0, 0, 248, 120] }, plant_monitor: { tiiun: [0, 0, 133, 126.4], tiiunmini: [0, 0, 133, 88] }, // viewBox of a card with a file of its own
  ac_split: { dualcoolai: [2, 38, 116, 66.7], artcoolai: [2, 38, 116, 64.2], dualcool: [2, 38, 116, 69], dualcoolstandard: [2, 38, 116, 69], dualcoolwz: [2, 38, 116, 68.3], dualcoolprestige: [2, 38, 116, 66.8], artcoolmirror: [2, 38, 116, 69], gallery: [4, 29, 112, 94], galleryspecial: [4, 29, 112, 101], console: [8, 26, 104, 113], cassette: [6, 18, 108, 120], cassettemini: [6, 18, 108, 120], portable: [18, 4, 84, 135], window: [2, 37, 116, 89], oneway: [2, 26, 116, 88], round: [6, 18, 108, 120], ...Object.fromEntries(["tower", "floor", "whisentoweri", "whisentowerimood", "whisentowerheat", "whisenviewipro", "whisenviewi", "whisenviewii", "whisencoolpro", "whisencool", "whisenwinner", "whisenkan"].map((k) => [k, [16, 22, 88, 117]])) },
  tv: { oledg: [73.73, 70.59], oledw6: [84.68, 71], oledm5: [84.84, 70.58], oledc: [75.96, 70.83], oledc42: [75.92, 71.31], oledc6e: [75.96, 70.83], oledb: [76.15, 70.71], oledb6e: [72.49, 70.54], oledb4: [77.03, 70.98], oledb2: [74.38, 70.98], oledc1: [74.38, 70.79], oledt: [113.21, 72.6], pose: [123.13, 76.16], mrgb: [74.84, 70.69], qned93: [74.44, 70.45], qned85: [74.8, 70.76], qned87: [80.43, 71.81], qned81: [78.52, 72.05], nano81: [76.34, 70.74], nu80: [74.93, 70.45], nu8043: [79.98, 71.98], ur78: [78.19, 71.46], lx7: [73.84, 71.31], stanbyme: [128.1, 75.46], stanbyme2: [128.1, 71.88], lq63: [77.23, 72.97], lb65: [77.67, 73.47], lr60: [81.11, 74.18] },
};

// "lg_series7", "LG Series 7"… -> [series7, finish]; null when the model is not one of these drawings for this card
const lgLaundry = (c, table) => {
  const k = (String((c && c.model) || "").toLowerCase().replace(/[^a-z0-9]/g, "").match(/^lg(.+)$/) || [])[1], f = Object.hasOwn(table, k) ? table[k] : null;
  if (!f) return null;
  const want = String((c && c.finish) || "").toLowerCase().replace(/[^a-z0-9]+/g, "_");
  return [k, f.includes(want) ? want : f[0]];
};
const lgOnWall = (c) => /^(wall|mural)$/i.test(String((c && c.style) || ""));
// the drawing this card asks for, or null
const lgOf = (kind, c) => {
  if (kind === "washer_dryer") kind = "washer";
  if (kind === "washer" && /^lgseries5(white|black)?$/.test(String((c && c.model) || "").toLowerCase().replace(/[^a-z0-9]/g, ""))) return ["series5"];
  const table = { washer: LG_WASHERS, dryer: LG_DRYERS, ...LG_KITCHEN, ...LG_AIR, ...LG_TV, ...LG_CARE }[kind];
  return table ? lgLaundry(c, table) : null;
};

// what the file gives, once it is here: { sheet } or { css } for browsers without shared style sheets; null when it does not work
let LG_ART;
const LG_OWN = {}; // drawings for the cards with a file of their own: kind -> { svg, draw }
const lgArt = () => {
  const file = LG_ART === undefined && window.__acAssets && window.__acAssets[LG_FILE];
  if (file) {
    try {
      LG_ART = file[0]({ ApplianceCardBase, SVG, DEFS, ringPath, esc, tr, stateText, lgAirOf, lgLaundry, lgOnWall, lgLampList, lgWordOf, lgNoteOf, LG_AFAN, LG_CLAMPS, LG_CSTEP, LG_FX, LG_WASHERS, LG_DRYERS, LG_KITCHEN, LG_TV, LG_CARE, LG_OWN });
      const css = `@layer appliance{${LG_ART.css}}`;
      if (STYLE_SHEET) { LG_ART.sheet = new CSSStyleSheet(); LG_ART.sheet.replaceSync(css); } else LG_ART.css = css;
    } catch (e) { LG_ART = null; console.error("ha-appliance-electromenager-cards: LG drawings", e); }
  }
  return LG_ART;
};
// in place of the drawing until then: the frame, and the ordinary drawing of the card, not shown
const lgWait = (kind, model, c) => {
  const fr = (LG_FRAME[kind] || {})[model], [x, y, w, h] = !fr ? [0, 0, 120, 140] : kind === "tv" ? [0, 0, 120, fr[lgOnWall(c) ? fr.length - 1 : 0]] : fr, s = Math.min(w / 120, h / 140);
  return `${fr ? `<rect class="lgfit" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>` : ""}<g class="lgbox lgwait" style="display:none" transform="translate(${(x + (w - 120 * s) / 2).toFixed(2)} ${(y + (h - 140 * s) / 2).toFixed(2)}) scale(${s.toFixed(4)})">${SVG[kind](c)}</g>`;
};

const lgDress = (sr) => {
  if (LG_ART.sheet) sr.adoptedStyleSheets = [...sr.adoptedStyleSheets.filter((s) => s !== LG_ART.sheet), LG_ART.sheet];
  else { const st = document.createElement("style"); st.textContent = LG_ART.css; sr.appendChild(st); }
};
ApplianceCardBase.prototype._lgStyle = function () { lgDress(this.shadowRoot); };
// the loader is defined just after the cards, in the same file
const lgFetch = () => Promise.resolve().then(() => window.applianceLoadAsset && window.applianceLoadAsset(LG_FILE));
ApplianceCardBase.prototype._lgLoad = function () {
  lgFetch().then(() => {
    if (lgArt()) ACTIVE_BASE_CARDS.forEach((card) => card._lgShow());
    this._lgShow();
  });
};
ApplianceCardBase.prototype._lgShow = function () {
  const g = this._lgWaits && this.shadowRoot.querySelector(".lgwait"); if (!g) return;
  if (!LG_ART) { g.style.display = ""; return; }
  this._lgWaits = false;
  this.shadowRoot.querySelector(".illus svg").innerHTML = SVG[this._kind](this._config).replace(/ID-/g, `ac${++SEQ}-`);
  this._lgStyle(); this._lastKey = null; this._fitBox = null;
  if (this._hass) this._update(true);
};
// back on the page or on line again: the cards that are still waiting ask once more, as the cards without their own file do
window.addEventListener("appliance-chunk-retry", () => ACTIVE_BASE_CARDS.forEach((card) => { if (card._lgWaits) card._lgLoad(); }));
// cards with a file of their own (humidifier, robot vacuum…): an LG model puts its drawing beside the ordinary one, in the same frame. card._lgOwn(data) draws the state; without the file the ordinary drawing is shown
window.applianceLgArt = (card, kind, c, svg) => {
  const of = lgOf(kind, c); card._lgOwn = null; if (!of) return;
  const fr = (LG_FRAME[kind] || {})[of[0]], box = svg.getAttribute("viewBox"), frame = (on) => { if (fr) svg.setAttribute("viewBox", on ? fr.join(" ") : box); }; frame(true);
  const plain = [...svg.children], g = document.createElementNS("http://www.w3.org/2000/svg", "g"), show = (on) => plain.forEach((e) => { e.style.display = on ? "" : "none"; });
  let own = null, data = null;
  g.setAttribute("class", "wrap lgown"); svg.append(g); show(false); card._lgOwn = (d) => { data = d; if (own && d) own.draw(g, d); };
  const ask = () => lgFetch().then(() => {
    if (svg.getRootNode() !== card.shadowRoot) return; // built again since
    own = (lgArt() && LG_OWN[kind]) || null; show(!own); frame(own);
    if (!own) { window.addEventListener("appliance-chunk-retry", ask, { once: true }); return; }
    lgDress(card.shadowRoot); g.innerHTML = own.svg(of, svg.viewBox.baseVal).replace(/ID-/g, `ac${++SEQ}-`); card._lgOwn(data);
  });
  ask();
};
