/* LG air conditioners (src/lazy/lg/4_air.js): what LG ThinQ (lg_thinq) and SmartThinQ LGE Sensors (ollo69) report, read only when one of these models is chosen. */

// mode -> sign, colour of the air
const LG_AMODE = { cool: ["frost", "#2ea8f5"], heat: ["wake", "#ff7a33"], dry: ["humid", "#2fbf9f"], fan_only: ["fan", "#8d9cab"], auto: ["auto", "#7b8cf0"], heat_cool: ["heatcool", "#b07be8"] };
// fan speed, 0 to 1. auto and diffuse have a sign of their own; power is the strongest
const LG_AFAN = { slow_low: 1 / 8, super_low: 1 / 8, quiet: 1 / 8, slow: 2 / 8, low: 3 / 8, low_mid: 4 / 8, medium_low: 4 / 8, mid: 5 / 8, medium: 5 / 8, mid_high: 6 / 8, medium_high: 6 / 8, high: 7 / 8, power: 1, turbo: 1 };
const LG_AFAN_SY = { auto: ["fan", .5, "A"], breeze: ["breeze", 1 / 4], diffuse: ["nature", 3 / 8], nature: ["nature", 3 / 8] };
const LG_APRESET = { energy_saving: "save", eco: "save", air_clean: "clean", aroma: "aroma", sleep: "moon", boost: "turbo", away: "home", comfort: "done" };
const LG_AVANE = { top: 1, middletop1: 2, middletop2: 3, middlebottom2: 4, middlebottom1: 5, bottom: 6 }, LG_AVANEH = { left: 1, middleleft: 2, center: 3, middleright: 4, right: 5 };
const LG_ALEVEL = { weak: [1, "#7fd17f"], good: [1, "#4cc36a"], normal: [2, "#f2c230"], strong: [3, "#ff9340"], bad: [3, "#ff9340"], very_strong: [4, "#ff5a4d"], very_bad: [4, "#ff5a4d"] };
// entities of the option lamps: device class, translation key or entity id -> sign
const LG_ALAMPS = [[/^pm1$|pm_?1(_0)?$/, "pm1"], [/pm_?2(_?5)?$/, "pm25"], [/pm_?10$/, "pm10"], [/humidity/, "humid"], [/odou?r/, "odor"], [/pollution/, "aqi"], [/filter/, "filter"], [/sleep/, "moon"], [/to_start|turn_on|_start$/, "ton"], [/to_stop|turn_off|_stop$/, "toff"],
  [/display_light|lighting|light/, "display"], [/power_save|energy_sav|smart_saving/, "save"], [/air_?clean|ioni[sz]er/, "clean"], [/monitoring/, "sensor"], [/jet|turbo/, "turbo"]];
const lgAirOf = (kind, c) => (LG_AIR[kind] ? lgLaundry(c, LG_AIR[kind]) : null);

const lgWordOf = (v) => String(v ?? "").toLowerCase().trim().replace(/[\s-]+/g, "_");
// entities of the option lamps -> lamps; true when the display is switched off. more: other signs, tried first
const lgLampList = (hass, c, list, alerts, more = []) => {
  let dark = false; const table = [...more, ...LG_ALAMPS];
  for (const id of [].concat(c.lamps || [])) {
    const st = typeof id === "string" ? hass.states[id] : null; if (lgBad(st)) continue;
    const at = st.attributes || {}, reg = (hass.entities || {})[id] || {}, keys = [at.device_class, String(reg.translation_key || "").replace(/_for_location$/, ""), id.split(".")[1]].filter(Boolean), hit = keys.map((k) => table.find(([re]) => re.test(k))).find(Boolean); if (!hit) continue;
    const sy = hit[1], v = lgWordOf(st.state), n = num(st), u = String(at.unit_of_measurement || ""), t = `${at.friendly_name || id}: ${stateText(hass, st)}${u ? ` ${u}` : ""}`, part = v.match(/^(?:level|angle)_(\d+)$/);
    if (sy === "display") { if (v === "off") dark = true; else if (part) list.push({ sy, p: part[1] / 3, b: part[1], t }); else if (v === "on") list.push({ sy, t }); continue; }
    if (["ton", "toff", "moon"].includes(sy) && v !== "on") { const left = parseRemaining(st); if (left > 0) list.push({ sy, b: left < 60 ? `${Math.ceil(left)}m` : `${Math.round(left / 60)}h`, t }); continue; }
    if (["off", "stop", "invalid", "none"].includes(v)) continue;
    if (sy === "mode" || sy === "hygiene") { list.push({ sy, mode: v, t }); continue; } // the sign is in the file of the drawings
    if (LG_ALEVEL[v]) { const [k, col] = LG_ALEVEL[v]; list.push({ sy, p: k / 4, c: col, b: String(k), t }); if (k === 4) alerts.push(t); continue; }
    if (sy === "sensor") { list.push({ sy, p: v === "always" ? 1 : .5, b: v === "always" ? "24h" : "", t }); continue; }
    if (n == null) { list.push({ sy, ...(part ? { b: part[1] } : {}), t }); continue; }
    const p = u === "%" ? n / 100 : null, w = sy === "filter" && (u === "%" ? n <= 10 : n <= 0); list.push({ sy, p, b: String(Math.round(n)), w, t }); if (w) alerts.push(t);
  }
  return dark;
};
// event entity of the option notification, shown for one hour: its lamps go first
const lgNoteOf = (hass, c, list) => {
  const nt = hass.states[c.notification], ne = nt && (nt.attributes || {}).event_type, at = nt ? Date.parse(nt.state) : NaN; if (!ne || !(Date.now() - at < 36e5)) return null;
  const more = ["bell", ...(LG_KNOTES.concat(LG_NOTES).find(([re]) => re.test(ne)) || []).slice(1)]; list.unshift(...more);
  let text = ""; try { text = hass.formatEntityAttributeValue(nt, "event_type"); } catch (e) { /* older Home Assistant */ }
  return { n: more.length, bad: /error|fail/.test(ne), type: ne, at, text: text && text !== ne ? text : (ne.charAt(0).toUpperCase() + ne.slice(1)).replace(/_/g, " ") };
};

ApplianceCardBase.prototype._lgAir = function (m, S) {
  const hass = this._hass, c = this._config, main = m.main, clim = main && domainOf(c.entity) === "climate", a = (clim && main.attributes) || {}, raw = clim ? String(main.state).toLowerCase() : "", word = lgWordOf;
  const on = !["off", "unavailable"].includes(m.status), mode = !on ? "" : LG_AMODE[raw] ? raw : { cooling: "cool", heating: "heat", ac_dry: "dry", ac_fan: "fan_only" }[m.status] || "auto";
  const list = [], text = (k, of = "Value") => { try { const t = hass[`formatEntityAttribute${of}`](main, k); if (t) return t; } catch (e) { /* older Home Assistant */ } return of === "Name" ? k.replace(/_/g, " ") : String(a[k]); }, say = (k) => `${text(k, "Name")}: ${text(k)}`;
  const A = m.air = { on, mode, sign: on ? LG_AMODE[mode][0] : null, colour: on ? LG_AMODE[mode][1] : "", l: .5, r: .5, x: 0, y: .85, vane: "", vaneh: "", dark: false };
  m.sy = m.status !== "unavailable" ? null : main && String(main.state).toLowerCase() === "unknown" ? "unknown" : "nolink"; m.syS = null; if (m.sy === "unknown") m.wmText = tr(hass, "unknown");
  const lo = num({ state: a.target_temp_low }), hi = num({ state: a.target_temp_high }), one = m.targetVal;
  A.target = one != null ? String(Math.round(one)) : lo != null && hi != null ? `${Math.round(lo)}-${Math.round(hi)}` : "";
  A.room = m.tempVal != null ? String(Math.round(m.tempVal)) : ""; A.hum = m.humidity != null ? String(Math.round(m.humidity)) : "";
  if (on) {
    const f = word(a.fan_mode), pair = f.match(/^(?:l_([a-z_]+?))?_?(?:r_([a-z_]+))?$/), lv = (k) => LG_AFAN[k] ?? (LG_AFAN_SY[k] || [])[1];
    if (LG_AFAN_SY[f]) { const [sy, p, b] = LG_AFAN_SY[f]; A.l = A.r = p; list.push({ sy, p: b ? null : p, b: b || "", t: say("fan_mode") }); } else if (LG_AFAN[f]) { A.l = A.r = LG_AFAN[f]; list.push({ sy: f === "power" ? "turbo" : "fan", p: A.l, t: say("fan_mode") }); } else if (pair && (pair[1] || pair[2])) {
      A.l = lv(pair[1]) || 0; A.r = lv(pair[2]) || 0; if (pair[1]) list.push({ sy: "fan", p: A.l, b: "L", t: say("fan_mode") }); if (pair[2]) list.push({ sy: "fan", p: A.r, b: "R", t: say("fan_mode") });
    } else if (f) list.push({ sy: "fan", b: lgInitials(f), t: say("fan_mode") });
    const key = (v) => word(v).replace(/_/g, ""), v = key(a.swing_mode), h = key(a.swing_horizontal_mode), sideways = !Object.hasOwn(LG_AVANE, v) && Object.hasOwn(LG_AVANEH, v) ? v : h; // a unit that only turns sideways reports it as swing_mode
    if (LG_AVANE[v]) { A.y = .5 + LG_AVANE[v] / 12; A.vane = String(LG_AVANE[v]); list.push({ sy: `v${LG_AVANE[v]}`, t: say("swing_mode") }); } else if (["on", "swing", "vertical", "both"].includes(v)) { A.vane = "swing"; list.push({ sy: "swingv", t: say("swing_mode") }); }
    if (LG_AVANEH[sideways]) { A.x = (LG_AVANEH[sideways] - 3) * 8; A.vaneh = String(LG_AVANEH[sideways]); list.push({ sy: `h${LG_AVANEH[sideways]}`, t: say(sideways === h ? "swing_horizontal_mode" : "swing_mode") }); } else if (/^(left|right)half$/.test(sideways) || ["on", "swing"].includes(h) || ["horizontal", "both"].includes(v)) {
      A.vaneh = sideways.startsWith("left") ? "left" : sideways.startsWith("right") ? "right" : "swing"; list.push({ sy: { left: "swingl", right: "swingr", swing: "swingh" }[A.vaneh], t: say(h ? "swing_horizontal_mode" : "swing_mode") });
    }
    const pre = word(a.preset_mode); if (pre && pre !== "none" && pre !== "off") list.push({ sy: LG_APRESET[pre] || "sliders", t: say("preset_mode") });
  }
  if (m.status !== "unavailable") {
    if (A.room && c.show_temperature !== false) list.push({ sy: "room", b: A.room, t: tr(hass, "temperature"), room: true });
    if (A.hum && c.lcd_humidity !== false) list.push({ sy: "humid", b: A.hum, t: tr(hass, "humidity"), hum: true });
  }
  A.dark = lgLampList(hass, c, list, m.alerts);
  const note = lgNoteOf(hass, c, list); if (note) { m.noteLamps = note.n; m.note = note.text; A.error = note.bad; }
  A.list = m.lamps = list;
  A.lcd = m.status === "unavailable" ? "" : A.error ? "CH" : !on || A.dark ? "" : c.lcd_value === "current" && A.room ? A.room : A.target || "--";
  if (["auto", "heat_cool"].includes(raw) && on && !a.hvac_action && !/cool|clim|heat|chauffage/i.test(c.hvac || "") && m.status !== "at_target") m.wmText = stateText(hass, main); // it does not say which way it works
  if (on) m.syS = A.error ? "warn" : A.sign;
};
