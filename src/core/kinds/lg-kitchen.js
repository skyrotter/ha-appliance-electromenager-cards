/* LG kitchen drawings (src/lazy/lg/5_kitchen.js): what LG ThinQ (lg_thinq) and SmartThinQ LGE Sensors (ollo69) report, read only when one of these models is chosen. */

// word of the state sensor -> [r: works, s: switched on and waiting, f: finished, symbol, display]; the words not listed are read from LG_MORE and LG_WASH (compute.js)
const LG_KIT = {
  running: ["r", "run", "ON"], start: ["r", "run", "ON"], on: ["r", "run", "ON"], cook: ["r", "pot", "COOK"], cooking: ["r", "pot", "COOK"], cooking_in_progress: ["r", "pot", "COOK"], cook_complete: ["f", "done", "END"], end: ["f", "done", "END"],
  rinsing: ["r", "rinse", "RINSE"], spinning: ["r", "spin", "SPIN"], cleaning: ["r", "clean", "CLEAN"], working: ["r", "clean", "CLEAN"], cleaning_is_done: ["f", "cleandone", "END"], proofing: ["r", "dough", "PROOF"],
  stop: ["s", "stop", "STOP"], wake_up: ["s", "wake", "WAKE"], oven_setting: ["s", "link", "LINK"], frozen_prevent_initial: ["s", "frost", "FROST"], none: ["s", "standby", "STBY"], "-": ["s", "standby", "STBY"], "": ["s", "standby", "STBY"],
  prepareing_fermentation: ["r", "prep", "PREP"], melting: ["r", "wort", "MELT"], extracting_capsule: ["r", "capsule", "CAPS"], during_fermentation: ["r", "ferment", "FERM"], carbonation: ["r", "fizz", "CO2"], during_aging: ["r", "aging", "AGE"], extraction_mode: ["s", "store", "KEEP"],
  // the same sensor also has the words of the robots and of what has a battery
  homing: ["r", "home", "HOME"], monitoring_moving: ["r", "eyego", "GUARD"], monitoring_positioning: ["r", "eyepos", "GUARD"], monitoring_detecting: ["r", "eye", "GUARD"], charging: ["r", "charge", "CHARG"], charging_complete: ["f", "charged", "FULL"],
};
const lgKitWord = (w) => {
  const e = LG_KIT[w], o = LG_MORE[w] || LG_WASH[w];
  return e ? { st: { r: "running", s: "standby", f: "finished" }[e[0]], sy: e[1], lcd: e[2] } : o ? { st: o.st || "running", ph: o.ph, sy: o.sy, syS: o.syS, lcd: o.lcd, txt: ["error", "paused"].includes(o.st) ? o.txt : undefined } : { st: "running", sy: "run", lcd: "ON" };
};
// symbol of the step -> what moves in the drawing (kx-…, src/lazy/lg/2_kitchen.css); go: the normal work of the appliance
const LG_FX = { heat: "pre", presteam: "pre", hot: "hot", temper: "hot", cool: "cool", endcool: "cool", frost: "cool", dry: "dry", night: "dry", steam: "steam", steamsoft: "steam", fresh: "steam", shield: "steam", clean: "clean", fizz: "fizz", ferment: "fizz", aging: "still", clock: "still" };
// cycle, cooking mode or recipe -> symbol of the first lamp
const LG_PROGRAM = {
  auto: "auto", delicate: "wineglass", download_cycle: "update", eco: "leaf", express: "turbo", heavy: "pot", machine_clean: "tubclean", normal: "plate", quick: "quick", refresh: "fresh", rinse: "rinse", short_mode: "short", spray: "spray", steam: "steam", turbo: "fan",
  bake: "bake", broil: "broil", roast: "roast", convection_bake: "cbake", convection_roast: "croast", crisp_convection: "crisp",
  ipa: "recipe", my_recipe: "recipe", pale_ale: "recipe", pilsner: "recipe", red_ale: "recipe", stout: "recipe", wheat: "recipe",
};
// Home Brew: colour of the beer, of the wort, of the yeast, hop and flavour capsules
const LG_BREW = {
  ipa: "#d07a22", my_recipe: "#7d8fd6", pale_ale: "#e0a02e", pilsner: "#f2cf4a", red_ale: "#b8431f", stout: "#6b4630", wheat: "#f3dc92", dark: "#7a4a2c", deep_gold: "#d8891c", hoppy: "#8fbf4d", american_ale: "#c8702a", english_ale: "#a8623a", lager: "#ecca4e", weizen: "#f5e6ac",
  cascade: "#8fc04f", chinook: "#4f9a44", citrussy: "#e6c229", fuggles: "#8a9a45", goldings: "#d0a62a", hallertau: "#5aa88a", coriander: "#b98b4e", coriander_seed: "#b98b4e", orange: "#ff8f3d",
};
// compartment of a kimchi fridge -> symbol
const LG_ROOM = { kimchi: "kimchi", fridge: "shelf", freezer: "frost", meat_fish: "fish", rice_grain: "rice", vegetable_fruit: "veg", storage: "box", off: "standby", temperature_number: "number", unknown: "unknown", unavailable: "nolink" };
// option lamps: translation key (LG ThinQ), otherwise end of the entity id, and attributes of the main sensor (SmartThinQ) -> symbol; true: asks for something, so it is also an alert
const LG_KLAMPS = [[/express_(mode|freeze)$/, "express"], [/(rapid|quick)_freeze$/, "frost"], [/express_(fridge|cool)$/, "cool"], [/ice_plus$/, "ice"], [/eco_friendly/, "leaf"], [/power_sav|smart_saving/, "save"], [/sabbath/, "candles"], [/water_filter_used|used_time$/, "wfilter"], [/water_filter/, "wfilter"], [/air_filter|touch_filter/, "filter"],
  [/remote/, "remote"], [/rinse_refill/, "rinseaid", true], [/salt_refill/, "salt", true], [/machine_clean/, "tubclean", true], [/clean_(light|indicator)/, "dishdone"], [/signal_level|chime|sound/, "beep"], [/rinse_(aid_dispenser_)?level/, "rinseaid"], [/softening_level/, "softener"], [/optimal_humidity|ventilation/, "humid"],
  [/clock_display/, "clock"], [/scroll/, "scroll"], [/weight/, "weigh"], [/light|lamp|brightness/, "bulb"], [/fan_speed|vent/, "fan"], [/wort/, "wort"], [/yeast/, "yeast"], [/hop.*_1$/, "hop1"], [/hop.*_2$/, "hop2"], [/hop/, "hop"], [/flavou?r.*_1$/, "flavor1"], [/flavou?r.*_2$/, "flavor2"], [/flavou?r/, "flavor"], [/elapsed_day|brewing_(period|duration)/, "calendar"],
  [/auto_door/, "autodoor"], [/dual_zone/, "dual"], [/energy_saver/, "save"], [/extra_dry/, "extradry"], [/high_temp/, "hightemp"], [/half_load/, "half"], [/pre_steam/, "presteam"], [/child_lock/, "child"], [/night_dry/, "night"], [/delay_start/, "clock"], [/^steam$/, "steamon"]];
// event of the notification entity, before the ones of LG_NOTES (compute.js)
const LG_KNOTES = [[/water_filter_reset/, "wfilter", "done"], [/change_water_filter/, "wfilter", "update"], [/cleaning_is_failed/, "warn", "clean"], [/cleaning_is_completed/, "cleandone"], [/cleaning_is_complete/, "done", "run"], [/scheduled_cleaning/, "clock", "clean"], [/charging/, "charged"], [/preheating/, "done", "heat"], [/cooking/, "done", "pot"],
  [/rinse_is_not/, "rinseaid"], [/salt/, "salt"], [/homeguard/, "eye", "stop"], [/motion/, "eyego"], [/location/, "eyepos"], [/pollution/, "warn", "fan"]];
const LG_FILTER = { auto: "auto", power: "turbo", replace: "update", smart_on: "shield", smart_power: "shield", off: "cancel", smart_off: "cancel" };
const LG_LEVELS = { slow: 1 / 3, normal: 2 / 3, fast: 1, low: .5, high: 1 };
const lgKitOf = (kind, c) => (LG_KITCHEN[kind] ? lgLaundry(c, LG_KITCHEN[kind]) : null);
const lgBad = (st) => !st || BAD.includes(String(st.state).toLowerCase());
// symbol of an entity without a value -> its word in the language of the card; otherwise the state as Home Assistant writes it
const lgSaid = (hass, sy, st) => (sy === "nolink" ? tr(hass, "unavailable") : sy === "unknown" ? tr(hass, sy) : stateText(hass, st));
const lgInitials = (t) => String(t).split(/[\s/_-]+/).filter(Boolean).map((w, i, l) => (l.length > 1 ? w[0] : w.slice(0, 2))).join("").slice(0, 2).toUpperCase();
// how open a fan or a light is, 0 to 1, whatever the entity: fan (percentage), light (brightness, LOW / HIGH effect), number, text; null when it says nothing
const lgOpen = (st) => {
  if (lgBad(st)) return null;
  const t = String(st.state).toLowerCase(), a = st.attributes || {}, dom = domainOf(st.entity_id), n = parseFloat(t);
  if (t === "off") return 0;
  if (dom === "fan" && a.percentage != null) return Math.min(1, Number(a.percentage) / 100);
  if (dom === "light" && a.effect && LG_LEVELS[String(a.effect).toLowerCase()]) return LG_LEVELS[String(a.effect).toLowerCase()];
  if (dom === "light" && a.brightness != null) return Number(a.brightness) / 255;
  if (Number.isFinite(n)) return n <= 0 ? 0 : Math.min(1, n / (Number(a.max) || (n > 5 ? 100 : 5)));
  if (dom === "fan" || dom === "select" || dom === "sensor") { const i = ["low", "mid", "high", "turbo", "max"].findIndex((k) => t.includes(k)); if (i >= 0) return (i + 1) / 5; if (/power|boost/.test(t)) return 1; }
  return t === "on" ? 1 : null;
};

// after the ordinary state of the card: words, second oven, zones, fan and light, compartments, lamps of the options
ApplianceCardBase.prototype._lgKitchen = function (m, S, model) {
  const hass = this._hass, c = this._config, kind = this._kind, main = m.main, a = (main && main.attributes) || {}, words = ["dishwasher", "oven", "microwave", "hob", "beer_tap"].includes(kind);
  const step = typeof a.run_state === "string", onOff = main && /^(on|off)$/i.test(main.state), active = { oven: "heating", hob: "cooking" }[kind] || "running";
  const stOf = (W) => (W.st !== "running" ? W.st : kind === "oven" && LG_FX[W.sy] === "pre" ? "preheating" : active);
  const cut = m.sw && String(m.sw.state).toLowerCase() === "off";
  if (words && !lgBad(main) || (words && main && String(main.state).toLowerCase() === "none")) {
    const w = step && onOff ? (a.error_state === "on" ? "error" : isOn(main) ? lgWord(a.run_state) : a.run_completed === "on" ? "end" : "power_off") : lgWord(main.state);
    m.alerts = m.alerts.filter((x) => x !== "error");
    if (cut || /^(power_)?off$/.test(w)) { m.status = "off"; m.phase = null; } else if (!(kind === "beer_tap" && m.status === "pouring")) {
      m.wm = lgKitWord(w); if (step && w === "running" && /wash/i.test(a.run_state)) Object.assign(m.wm, { sy: "wash", lcd: "WASH" }); m.status = stOf(m.wm); if (m.status === "error") m.alerts.push("error");
      m.wm.ph = kind === "dishwasher" && m.status === "running" ? { heat: "heat", hot: "heat", dry: "dry", endcool: "dry", night: "dry", rinse: "rinse", cool: "none", run: "wash", clean: "wash" }[m.wm.sy] || m.wm.ph || "wash" : null;
      if (m.wm.ph === "none") m.wm.ph = null;
      if (!m.phaseText) m.phase = m.wm.ph;
      if (step && !m.wm.txt) m.wmText = /^@/.test(a.run_state) ? (w.charAt(0).toUpperCase() + w.slice(1)).replace(/_/g, " ") : a.run_state;
      else if (onOff && !m.wm.txt) m.wmText = tr(hass, m.status);
    }
  }
  if (LG_TWO_OVENS.includes(model[0])) {
    const s2 = S(c.status_2), w = !s2 ? "power_off" : lgBad(s2) ? "" : lgWord(s2.state), W = lgBad(s2) ? { st: s2 ? "unavailable" : "off", sy: s2 ? (String(s2.state).toLowerCase() === "unknown" ? "unknown" : "nolink") : null } : /^(power_)?off$/.test(w) ? { st: "off" } : lgKitWord(w), st = stOf(W);
    const t2 = num(S(c.temperature_2)) ?? num(S(c.target_temperature_2)), left = parseRemaining(S(c.remaining_2));
    m.oven2 = { st, sy: W.sy, syS: W.syS, on: ["heating", "preheating"].includes(st), lcd: st === "off" ? "" : st === "unavailable" ? "--" : ["heating", "preheating"].includes(st) && left > 0 ? lcdDuration(left) : ["heating", "preheating"].includes(st) && t2 != null ? `${Math.round(t2)}°` : W.lcd };
    if (s2 && st !== "off") m.kitExtra = `2: ${lgSaid(hass, W.sy, s2)}`;
  }
  if (kind === "hob") {
    const zone = [1, 2, 3, 4, 5].map((i) => {
      const z = S(c[`zone_${i}`]), s = S(c[`zone_state_${i}`]), n = lgBad(z) ? NaN : /boost|^p$/i.test(z.state) ? 9 : parseFloat(z.state), w = !lgBad(s) ? lgWord(s.state) : !lgBad(z) && !Number.isFinite(n) ? lgWord(z.state) : null;
      const bad = [s, z].find((e) => e && lgBad(e)), W = w == null ? null : /^(power_)?off$/.test(w) ? { st: "off" } : lgKitWord(w), on = W ? W.st === "running" : n > 0;
      const watts = z && /^k?W$/.test((z.attributes || {}).unit_of_measurement || "");
      return { lv: !on ? 0 : watts ? m.zones[i - 1] : n > 0 ? n : 5, sy: W ? (W.sy === "run" && n > 0 ? null : W.syS || W.sy) : bad && !(n >= 0) ? (String(bad.state).toLowerCase() === "unknown" ? "unknown" : "nolink") : null, st: W ? W.st : "", of: W ? (lgBad(s) ? z : s) : bad };
    });
    const given = [1, 2, 3, 4, 5].some((i) => c[`zone_${i}`] || c[`zone_state_${i}`]);
    if (given) {
      m.zoneRaw = zone.map((z) => z.lv); m.zones = zone.map((z) => Math.max(0, Math.min(9, Math.round(z.lv)))); m.zones.forEach((v, i) => { if (zone[i].lv > 0 && !v) m.zones[i] = 1; });
    } else m.zones = [...m.zones, 0].map((v) => (m.wm && m.status !== "cooking" ? 0 : v));
    m.zones.forEach((v, i) => { if (v > 0) this._hot[i] = Date.now(); });
    m.residualZones = m.zones.map((v, i) => v === 0 && this._hot[i] > 0 && Date.now() - this._hot[i] < (c.residual_minutes ?? 10) * 60000);
    if (given) {
      m.activeZones = m.zones.filter((v) => v > 0).length;
      if (!m.wm && !cut) m.status = m.activeZones ? "cooking" : m.residualZones.some(Boolean) ? "residual" : "off";
      m.kitExtra = zone.map((z, i) => (z.sy ? `${i + 1}: ${lgSaid(hass, z.sy, z.of)}` : "")).filter(Boolean).join(" · ");
      if (m.status === "off" && !m.wm && m.kitExtra) { m.wmText = m.kitExtra; m.kitExtra = ""; }
      zone.forEach((z) => { if (z.st === "error") m.alerts.push(stateText(hass, z.of)); });
    }
    m.zoneSy = zone;
  }
  if (["range_hood", "microwave", "wine_cooler"].includes(kind)) {
    m.lum = lgOpen(S(c.light)); m.fan = lgOpen(S(kind === "range_hood" ? c.speed : c.fan_speed)); m.lights = m.lum > 0;
    if (kind === "range_hood" && (m.lum != null || m.fan != null || onOff) && m.status !== "unavailable") {
      m.status = cut || (main && lgWord(main.state) === "off") ? "off" : m.fan > .5 ? "speed2" : m.fan > 0 ? "speed1" : m.lights ? "lights" : isOn(main) ? "standby" : "off";
      if (m.status === "standby") m.wmText = stateText(hass, main);
      if (m.status === "off") { m.fan = 0; m.lights = false; } else if (m.fan > 0) m.kitExtra = `${Math.round(m.fan * 100)} %`;
    }
  }
  if (kind === "fridge" || kind === "chest_freezer") m.rooms = [1, 2, 3, 4].map((i) => { const st = S(c[`compartment_${i}`]); return !st ? null : LG_ROOM[String(st.state).toLowerCase()] || (Number.isFinite(parseFloat(st.state)) ? "number" : "unknown"); });
  if (m.rooms && m.rooms.some(Boolean)) m.kitExtra = [1, 2, 3, 4].map((i) => S(c[`compartment_${i}`])).filter(Boolean).map((st) => (lgBad(st) ? "?" : stateText(hass, st))).join(" / ");
  if (["fridge", "chest_freezer", "wine_cooler"].includes(kind) && main && !lgBad(main) && /^off$/i.test(main.state)) m.status = "off";
  // lamps: the program first, then the entities of the option, then the functions the main sensor of SmartThinQ says are on
  const list = [], nameOf = (st) => (st.attributes || {}).friendly_name || st.entity_id, prog = m.program && !lgBad(m.program) ? lgWord(m.program.state) : "";
  if (Object.hasOwn(LG_PROGRAM, prog)) list.push({ sy: LG_PROGRAM[prog], c: LG_BREW[prog], b: LG_BREW[prog] ? lgInitials(prog) : "", t: `${nameOf(m.program)}: ${stateText(hass, m.program)}` });
  // a microwave with no hood under it has no place of its own for them
  if (model[0] === "microwavebuiltin") { if (m.fan > 0) list.push({ sy: "fan", p: m.fan, t: nameOf(S(c.fan_speed)) }); if (m.lights) list.push({ sy: "bulb", p: m.lum, t: nameOf(S(c.light)) }); }
  m.beer = LG_BREW[prog]; if (prog && prog !== "-" && !m.kitExtra && !["running", "heating", "preheating"].includes(m.status) && m.status !== "off" && m.status !== "unavailable") m.kitExtra = stateText(hass, m.program);
  const air = (v, text) => { list.push({ sy: "filter", w: v === "replace", t: text }, { sy: LG_FILTER[v], w: v === "replace", t: text }); if (v === "replace") m.alerts.push(text); };
  for (const id of [].concat(c.lamps || [])) {
    const st = S(id); if (typeof id !== "string" || !st) continue;
    const reg = (hass.entities || {})[id] || {}, key = String(reg.translation_key || id.split(".")[1]).replace(/_for_location$/, ""), hit = LG_KLAMPS.find(([re]) => re.test(key)) || LG_KLAMPS.find(([re]) => re.test(id));
    if (!hit || lgBad(st)) continue;
    const v = String(st.state).toLowerCase().replace(/\s+/g, "_"), n = /^[\d.]+$/.test(v) ? parseFloat(v) : /level_\d$/.test(v) ? Number(v.slice(-1)) : NaN, sy = hit[1], u = String((st.attributes || {}).unit_of_measurement || ""), text = `${nameOf(st)}: ${stateText(hass, st)}${u ? ` ${u}` : ""}`;
    if (["fan", "bulb"].includes(sy)) { const p = lgOpen(st); if (p > 0) list.push({ sy, p, t: text }); continue; }
    if (v === "off" && !["filter"].includes(sy) || (v === "off" && ["binary_sensor", "switch"].includes(domainOf(id)))) continue;
    if (v === "on") { list.push({ sy, w: !!hit[2], t: nameOf(st) }); if (hit[2]) m.alerts.push(nameOf(st)); } else if (sy === "filter" && Object.hasOwn(LG_FILTER, v)) {
      air(v, text);
    } else if (sy === "wfilter" && Number.isNaN(n)) { const w = /replace|change|expired/.test(v); list.push({ sy, w, t: text }, { sy: w ? "update" : "done", w, t: text }); if (w) m.alerts.push(text); } else if (!Number.isNaN(n)) {
      const share = u === "%" || /percent|remain/.test(key), p = share ? n / 100 : /level/.test(key) ? n / 4 : null, w = share && /filter/.test(sy) && n <= 10;
      list.push({ sy, p, b: String(Math.round(n)), w, t: text }); if (/total|duration/.test(key)) list[list.length - 1].p = 1; if (w) m.alerts.push(text);
    } else if (Object.hasOwn(LG_BREW, v)) list.push({ sy, c: LG_BREW[v], b: lgInitials(v), t: text });
    else if (sy === "weigh") list.push({ sy, c: /^lb/.test(v) ? "#ffb347" : "#6fd8ff", b: v.slice(0, 2).toUpperCase(), t: text });
    else if (LG_LEVELS[v]) list.push({ sy, p: LG_LEVELS[v], b: v[0].toUpperCase(), t: text });
  }
  // the same two as text attributes of the fridge
  const said = (v) => (typeof v === "string" && !/^(-|on|off|unknown|none|)$/i.test(v) ? v.toLowerCase() : ""), fresh = ["replace", "power", "auto", "off"].find((k) => said(a.fresh_air_filter).includes(k));
  // name and value of an attribute in the language of Home Assistant, or as they are in an older one
  const say = (k, of) => { try { const t = hass[`formatEntityAttribute${of}`](main, k); if (t) return t; } catch (e) { /* older Home Assistant */ } return of === "Name" ? (k.charAt(0).toUpperCase() + k.slice(1)).replace(/_/g, " ") : String(a[k]); };
  const both = (k) => `${say(k, "Name")}: ${say(k, "Value")}`;
  if (fresh) air(fresh, both("fresh_air_filter"));
  if (said(a.smart_saving_mode) && !/off/.test(said(a.smart_saving_mode))) list.push({ sy: "save", t: both("smart_saving_mode") });
  for (const [k, v] of Object.entries(a)) if (v === "on" && !/door_open|error|run_completed/.test(k)) { const hit = LG_KLAMPS.find(([re]) => re.test(k)); if (hit) { list.push({ sy: hit[1], w: !!hit[2], t: say(k, "Name") }); if (hit[2]) m.alerts.push(say(k, "Name")); } }
  m.kitLamps = list;
};
// display: the word, or what the appliance itself would show
ApplianceCardBase.prototype._lgKitchenLcd = function (m) {
  const works = ["running", "heating", "preheating", "cooking"].includes(m.status);
  if (["fridge", "wine_cooler", "chest_freezer"].includes(this._kind)) return m.status === "off" ? "" : m.tempVal != null ? `${fmtNum(this._hass, m.tempVal, 0)}°` : this._config.temperature ? "--°" : "";
  if (m.status === "off") return "";
  if (works && m.remaining > 0) return lcdDuration(m.remaining, this._kind === "microwave" && m.remaining < 60);
  const t = m.tempVal ?? m.targetVal;
  if (works && this._kind === "oven" && t != null) return `${Math.round(t)}°`;
  return m.wm ? m.wm.lcd : works ? "ON" : m.status === "finished" ? "END" : "STBY";
};
