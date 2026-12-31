/* LG air purifiers, dehumidifiers and stick vacuums: what LG ThinQ (lg_thinq) and SmartThinQ LGE Sensors (ollo69) report, read only when one of these models is chosen. The drawings, and the sign of each mode, are in src/lazy/lg/4b_care.js and 4c_vacuum.js. */

// more entities of the option lamps than the air conditioners have
const LG_CLAMPS = [[/uv_?nano/, "uv"], [/warm/, "heat"], [/mood/, "mood"], [/hygiene/, "hygiene"], [/auto_mode/, "auto"], [/sleep_mode/, "moon"], [/angle/, "swingh"], [/wind_temp/, "goal"], [/personal|job_mode/, "mode"], [/temperature/, "room"]];
const LG_CSTEP = { auto: "A", power: "P", turbo: "T" }; // letter on the fan lamp
// states of a stick vacuum that the card does not know by itself
const LG_STICK = { working: "wv_cleaning", charging: "charging", charging_complete: "charged", power_off: "off", off: "off" };
const lgCareOf = (kind, c) => (LG_CARE[kind] && ["air_purifier", "dehumidifier", "wet_vacuum"].includes(kind) ? lgLaundry(c, LG_CARE[kind]) : null);

ApplianceCardBase.prototype._lgCare = function (m, S) {
  const hass = this._hass, c = this._config, kind = this._kind, main = m.main, a = (main && main.attributes) || {}, raw = main ? lgWordOf(main.state) : "", stick = kind === "wet_vacuum", said = main && ["sensor", "select"].includes(domainOf(c.entity)), list = [];
  if (m.status !== "unavailable" && stick && said) { m.status = LG_STICK[raw] || "idle"; m.wmText = stateText(hass, main); }
  const on = !["off", "idle", "unavailable"].includes(m.status), C = m.care = { on, raw, p: null, dark: false, error: raw === "error" };
  m.sy = m.status !== "unavailable" ? null : raw === "unknown" ? "unknown" : "nolink"; m.syS = null; if (m.sy === "unknown") m.wmText = tr(hass, "unknown");
  if (m.status !== "unavailable") {
    // fan speed, 0 to 1: a select or sensor (LG ThinQ), a fan entity (SmartThinQ) or the step of the card
    const fs = S(c.fan_speed), f = fs && !lgBad(fs) && domainOf(c.fan_speed) !== "fan" ? lgWordOf(fs.state) : "", step = f.match(/^(?:wind_)?(\d+)$/), pct = m.pct ?? (fs && fs.attributes && fs.attributes.percentage);
    if (on && !stick) {
      C.p = LG_AFAN[f] ?? (step ? step[1] / (step[1] > 10 ? 100 : 10) : pct > 0 ? pct / 100 : /^fan_/.test(m.status) ? m.status.slice(-1) / 3 : .5);
      list.push({ sy: "fan", p: f === "auto" ? null : C.p, b: LG_CSTEP[f] || (step ? step[1] : ""), t: `${tr(hass, "fan_speed")}${f ? `: ${stateText(hass, fs)}` : ""}` });
      if (kind === "air_purifier" && f) m.wmText = stateText(hass, fs);
    }
    const md = S(c.mode), mode = md && !lgBad(md) ? lgWordOf(md.state) : lgWordOf(a.mode ?? a.preset_mode); C.mode = mode;
    if (mode && mode !== "none" && mode !== "off" && (on || md)) list.push({ sy: "mode", mode, t: md ? stateText(hass, md) : m.dhMode || String(a.mode ?? a.preset_mode) });
    if (m.pm != null) list.push({ sy: "pm25", b: String(Math.round(m.pm)), t: tr(hass, "pm25"), shown: true });
    if (m.filterE && !lgBad(m.filterE)) list.push({ sy: "filter", p: m.filterPct == null ? null : m.filterPct / 100, b: m.filterPct == null ? "" : String(Math.round(m.filterPct)), w: m.filterBad, t: tr(hass, "filter") });
    if (kind === "dehumidifier" && m.humidity != null) list.push({ sy: "humid", p: m.humidity / 100, b: String(Math.round(m.humidity)), t: tr(hass, "humidity"), shown: true });
    if (kind === "dehumidifier" && m.targetHumVal != null) list.push({ sy: "goal", b: String(Math.round(m.targetHumVal)), t: tr(hass, "target") });
    if (stick && m.batt != null) list.push({ sy: m.status === "charging" ? "charge" : "battery", p: m.batt / 100, b: String(Math.round(m.batt)), w: m.battLow, t: tr(hass, "battery"), shown: true });
  }
  C.dark = lgLampList(hass, c, list, m.alerts, LG_CLAMPS);
  // air quality, 1 good to 4 very bad: what the appliance says, otherwise PM2.5
  const aqi = list.find((x) => x.sy === "aqi" && x.p); C.air = aqi ? aqi.p * 4 : m.pm != null ? 1 + [15, 35, 75].filter((v) => m.pm > v).length : 0;
  const note = lgNoteOf(hass, c, list); if (note) { m.noteLamps = note.n; m.note = note.text; C.error = C.error || note.bad; }
  // the tank: a binary sensor (SmartThinQ), or for an hour the message of LG ThinQ, unless it has started to work again since
  C.full = !!m.tankFull || (!!note && note.type === "water_is_full" && !(m.status === "drying" && Date.parse(main.last_changed) > note.at));
  if (C.full) list.unshift({ sy: "tankfull", w: true, t: tr(hass, "empty_tank") });
  C.lcd = m.status === "unavailable" ? "" : kind === "dehumidifier" ? (C.full ? "FL" : !on || m.humidity == null ? "" : String(Math.round(m.humidity))) : stick ? (m.batt == null ? "" : String(Math.round(m.batt))) : !on || C.dark || m.pm == null ? "" : String(Math.round(m.pm));
  C.list = m.lamps = list;
};
