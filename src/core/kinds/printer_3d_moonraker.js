// Verified QIDI physical models. Moonraker's print_stats.state is not printer.info.state.
// Never infer axis movement, a part, readiness, a heater state, or print progress from other telemetry.
const QIDI_MODELS = {
  qidi_q1_pro_svg: { name: "QIDI Q1 Pro", w: 477, h: 489, depth: 467, finish: "graphite", front: "q1" },
  qidi_plus4_svg: { name: "QIDI Plus4", w: 505, h: 550, depth: 487, finish: "silver", front: "plus4" },
  qidi_q2_svg: { name: "QIDI Q2", w: 402, h: 494, depth: 438, finish: "silver", front: "q2" },
  qidi_q2c_svg: { name: "QIDI Q2C", w: 402, h: 494, depth: 438, finish: "graphite", front: "q2c" },
  qidi_max4_svg: { name: "QIDI Max4", w: 558, h: 612, depth: 578, finish: "silver", front: "max4" },
};
const qidiModel = model => Object.hasOwn(QIDI_MODELS, model) ? QIDI_MODELS[model] : null;

// Sovol physical models and representative Voron Design configurations, not generic stock firmware claims.
const SVV_MODELS = {
  sovol_sv06_ace_svg: { name: "Sovol SV06 ACE", w: 410, h: 600, finish: "black-cyan", front: "ace" },
  sovol_sv06_plus_ace_svg: { name: "Sovol SV06 Plus ACE", w: 575, h: 710, finish: "black-cyan", front: "plus" },
  sovol_sv08_svg: { name: "Sovol SV08", w: 550, h: 575, finish: "silver-cyan", front: "sv08" },
  sovol_sv08_enclosed_svg: { name: "Sovol SV08 (glass enclosure)", w: 550, h: 575, finish: "silver-cyan", front: "sv08-glass" },
  sovol_sv08_max_svg: { name: "Sovol SV08 Max", w: 700, h: 750, finish: "silver-blue", front: "max" },
  sovol_sv08_max_enclosed_svg: { name: "Sovol SV08 Max (enclosure)", w: 700, h: 750, finish: "silver-blue", front: "max-glass" },
  voron_zero_02r1_svg: { name: "Voron 0.2r1 (reference kit)", w: 200, h: 300, finish: "reference-black-red", front: "v0" },
  voron_24r2_250_svg: { name: "Voron 2.4r2 250 (reference kit)", w: 410, h: 430, finish: "reference-black-red", front: "v2" },
  voron_trident_250_svg: { name: "Voron Trident 250 (reference kit)", w: 410, h: 500, finish: "reference-black-red", front: "vt" },
};
const svvModel = model => Object.hasOwn(SVV_MODELS, model) ? SVV_MODELS[model] : null;

const p3MoonModel = model => qidiModel(model)||svvModel(model);
const p3MoonFields = ["entity", "progress", "temperature", "bed_temperature"];
const p3MoonRules = { entity: "moonraker.sensor:print_state+one", progress: "moonraker.sensor:progress+one", temperature: "moonraker.sensor:heater_temperature+one", bed_temperature: "moonraker.sensor:bed_temperature+one" };
const p3MoonConfig = (kind, c) => {
  if (kind !== "printer_3d" || !p3MoonModel(c?.model)) return c;
  const out = { ...c };
  for (const k of [...DEF.printer_3d.fields, ...P3_ONE, ...P3_LISTS, "camera", "nozzle_temperatures", "ams", "power_solar", "energy_solar", "price_per_kwh", "switch_low", "switch_high", "extra_tiles", "extra_controls", "estimate", "last_cycle", "unload_entity", "target_temperature", "outlets", "progress_reverse"]) {
    if (!p3MoonFields.includes(k)) delete out[k];
  }
  for(const k of ["tap_action","hold_action","double_tap_action","title_tap_action","status_tap_action"]){
    const a=out[k]; if(a && !["more-info","navigate","url","none"].includes(typeof a==="string"?a:a.action))delete out[k];
  }
  return out;
};
const p3MoonNumber = (st, id, isTemp) => {
  if (!st || !/^sensor\./.test(String(id))) return null;
  const raw = String(st.state).trim(), val = Number(raw), unit = st.attributes?.unit_of_measurement;
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(val) || /target|setpoint|desired/.test(id)) return null;
  if (!isTemp) return unit === "%" && val >= 0 && val <= 100 ? val : null;
  if (!["°C", "°F"].includes(unit)) return null;
  return unit === "°F" ? (val - 32) * 5 / 9 : val;
};
const p3MoonState = (main, id) => {
  if (!main) return "unavailable";
  if (!/^sensor\./.test(String(id))) return "unknown";
  const word = String(main.state).toLowerCase().trim();
  const map = { standby: "standby", printing: "printing", paused: "paused", complete: "finished", cancelled: "stopped", error: "failed", unavailable: "unavailable" };
  return Object.hasOwn(map, word) ? map[word] : "unknown";
};
const p3MoonCompute = (c, m, S) => {
  m.status = p3MoonState(m.main, c.entity);
  m.progress = ["standby", "unavailable", "unknown"].includes(m.status) ? null : p3MoonNumber(S(c.progress), c.progress, false);
  m.tempVal = p3MoonNumber(S(c.temperature), c.temperature, true);
  m.bedTemp = p3MoonNumber(S(c.bed_temperature), c.bed_temperature, true);
  m.tempUnit = "°C";
  m.watts = m.wGrid = m.wSolar = m.pw = m.pwS = m.sw = m.energy = m.energyS = m.cost = m.remaining = null;
  m.nozzles = []; m.ams = []; m.fans = []; m.amsHum = [];
  m.lights = false;
  return m;
};
const p3MoonRender = (sr, m) => {
  const p=sr.querySelector(".qd-front")?"qd":"svv";
  const g = sr.querySelector("."+p+"-front");
  if (!g) return;
  const pct = g.querySelector("."+p+"-progress-value"), text = g.querySelector("."+p+"-lcd");
  const word = { standby:"STBY", printing:"PRINT", paused:"PAUSE", finished:"DONE", stopped:"STOP", failed:"ERROR", unavailable:"—", unknown:"?" }[m.status] || "?";
  text.textContent = word;
  pct.textContent = m.progress == null ? "—" : `${Math.round(m.progress)} %`;
  g.querySelectorAll("."+p+"-progress").forEach(el=>el.style.setProperty("--"+p+"-progress", m.progress == null ? "0" : String(m.progress / 100)));
  g.classList.toggle(p+"-no-progress", m.progress == null);
};
