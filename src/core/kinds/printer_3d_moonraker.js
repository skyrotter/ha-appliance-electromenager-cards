// Verified QIDI physical models. Moonraker's print_stats.state is not printer.info.state.
// Never infer axis movement, a part, readiness, a heater state, or print progress from other telemetry.
const QIDI_MODELS = {
  qidi_x_max3_svg: { name: "QIDI X-Max 3", w:553, depth:553, h:601, finish:"graphite", front:"max3", x3:true },
  qidi_x_plus3_svg: { name: "QIDI X-Plus 3", finish:"graphite", front:"plus3", x3:true },
  qidi_x_smart3_svg: { name: "QIDI X-Smart 3", finish:"white", front:"smart3", x3:true },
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

// Original K1 series with an existing Moonraker host. Dimensions in mm, W × D × H.
const K1_MODELS = {
  creality_k1_svg: {name:"Creality K1", w:355, depth:355, h:480, finish:"graphite", front:"k1"},
  creality_k1c_svg: {name:"Creality K1C", w:355, depth:355, h:482, finish:"silver-graphite", front:"k1c"},
  creality_k1_max_svg: {name:"Creality K1 Max", w:435, depth:462, h:526, finish:"graphite", front:"k1max"},
  creality_k1_se_svg: {name:"Creality K1 SE", w:355, depth:355, h:482, finish:"silver-graphite", front:"k1se"},
};
const k1Model = model => Object.hasOwn(K1_MODELS,model) ? K1_MODELS[model] : null;
const p3MoonModel = model => qidiModel(model)||svvModel(model)||k1Model(model);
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
const k1Duration = st => {
  const a=st?.attributes, unit=a?.unit_of_measurement, factors={s:1,min:60,h:3600};
  if (!Object.hasOwn(factors,unit) || (a.device_class && a.device_class!=="duration") ||
      !/^\d+(?:\.\d+)?$/.test(st.state)) return null;
  const seconds=Math.round(Number(st.state)*factors[unit]);
  return Number.isSafeInteger(seconds) ? seconds : null;
};
const p3MoonCompute = (c, m, S, hass) => {
  const k1=k1Model(c.model), x3=qidiModel(c.model)?.x3;
  if(k1 || x3){
    const read=S, registry=hass.entities||{}, device=registry[c.entity]?.device_id;
    const roles={entity:"print_state",progress:"progress",temperature:"heater_temperature",bed_temperature:"bed_temperature",print_duration:"print_duration"};
    S=id=>{
      const st=read(id), entry=registry[id], fields=Object.keys(roles).filter(k=>c[k]===id);
      if (fields[0]==="print_duration" && /remaining|estimate|time_left|total_duration/.test(id)) return undefined;
      if (!st || !/^sensor\./.test(id) || fields.length!==1 || st.attributes?.restored || st.attributes?.assumed_state ||
          (entry?.platform && entry.platform!=="moonraker") || (entry?.translation_key && entry.translation_key!==roles[fields[0]]) ||
          (device && entry?.device_id && device!==entry.device_id)) return undefined;
      return st;
    };
    m.main=S(c.entity);
  }
  m.status = p3MoonState(m.main, c.entity);
  m.progress = ["standby", "unavailable", "unknown"].includes(m.status) ? null : p3MoonNumber(S(c.progress), c.progress, false);
  m.tempVal = p3MoonNumber(S(c.temperature), c.temperature, true);
  m.bedTemp = p3MoonNumber(S(c.bed_temperature), c.bed_temperature, true);
  if(k1 || x3){
    const valid=!["unavailable","unknown"].includes(m.status);
    if(!valid) m.tempVal=m.bedTemp=null;
    if(k1) m.printSeconds=valid && m.status!=="standby" ? k1Duration(S(c.print_duration)) : null;
  }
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
  const clock=g.querySelector(".k1-duration");
  if(clock){
    const n=m.printSeconds, pad=x=>String(x).padStart(2,"0");
    clock.textContent=n==null?"—":pad(Math.floor(n/3600))+":"+pad(Math.floor(n/60)%60)+":"+pad(n%60);
  }
  pct.textContent = m.progress == null ? "—" : `${Math.round(m.progress)} %`;
  g.querySelectorAll("."+p+"-progress").forEach(el=>el.style.setProperty("--"+p+"-progress", m.progress == null ? "0" : String(m.progress / 100)));
  g.classList.toggle(p+"-no-progress", m.progress == null);
};
