/* ------------------------------------------------------------------ */
/* Option `device`: choose the device, the card finds its entities      */
/* ------------------------------------------------------------------ */
// device: one device id or a list (a washing machine and its smart plug, a boiler split into several devices…).
// Only the options left empty are filled, at display time: what is written in the config always wins, and `false` keeps an option empty.
// Each option has its searches, tried in order on all the devices: domain, device_class (dc), words (re) looked for in the
// translation_key given by the integration, which does not change with the language, then at the end of the entity_id;
// no = words that rule an entity out; one = only if a single entity of the device fits.
// Never filled: switch and entity_lock. A button that cuts the power or opens a door is only there when it is asked for.
const dvRe = (w) => new RegExp(`(^|_)(${w})(_\\d+)?$`);
const dvStep = (d, o = {}) => ({ d: [].concat(d), dc: o.dc, eq: o.re && new RegExp(`^(${o.re})$`), re: o.re && dvRe(o.re), no: o.no && new RegExp(`(^|_)(${o.no})(_|$)`), one: o.one });
const DV_BATTERY = [dvStep("sensor", { dc: "battery", no: "plus|low|type|replaced" })];
const DV_POWER = [dvStep("sensor", { dc: "power", no: "apparent|reactive|max|min|solar|returned" })];
const DV_ENERGY = [dvStep("sensor", { dc: "energy", re: "energy_usage_today|energy_today|today|today_energy|today_s_consumption|daily|daily_energy|energy_daily|jour" }),
  dvStep("sensor", { dc: "energy", no: "yesterday|month|week|year|forecast|saved|difference|returned|export|solar" })];
const DV_COST = [dvStep("sensor", { dc: "monetary", re: "today|daily|jour|cost_today" }), dvStep("sensor", { dc: "monetary", one: true })];
const DV_TEMP = [dvStep("sensor", { dc: "temperature", re: "temperature|temp|current_temperature", no: "target|max|min|chip|cpu|device|set" }), dvStep("sensor", { dc: "temperature", no: "target|chip|cpu|device", one: true })];
const DV_COMMON = { power: DV_POWER, energy: DV_ENERGY, cost: DV_COST,
  current: [dvStep("sensor", { dc: "current" })], voltage: [dvStep("sensor", { dc: "voltage" })], temperature: DV_TEMP,
  humidity: [dvStep("sensor", { dc: "humidity" })], battery_level: DV_BATTERY };
const DV_CYCLE = {
  entity: [dvStep("sensor", { re: "current_state|current_status|operation_state|(washer|dryer|dishwasher)_machine_state|machine_state|status", no: "sub" }),
    dvStep("binary_sensor", { dc: "running" }), dvStep("binary_sensor", { re: "running" })],
  remaining: [dvStep("sensor", { re: "remain|remaining_time|time_remaining|program_finish_time|completion_time", no: "sub" })],
  progress: [dvStep("sensor", { re: "program_progress|(washer|dryer|dishwasher)_progress|progress", no: "sub" })],
  phase: [dvStep("sensor", { re: "program_phase|(washer|dryer|dishwasher)_job_state|job_state", no: "sub" })],
  door: [dvStep("binary_sensor", { dc: "door" }), dvStep(["binary_sensor", "sensor"], { re: "door" })],
};
const DV_MEDIA = { entity: [dvStep("media_player")] };
const DV_KINDS = {
  washer: DV_CYCLE, washer_dryer: DV_CYCLE, dryer: DV_CYCLE, dishwasher: DV_CYCLE,
  tv: DV_MEDIA, av_receiver: DV_MEDIA, smart_speaker: DV_MEDIA, ps5: DV_MEDIA, xbox_one: DV_MEDIA,
  fan: { entity: [dvStep("fan")] }, ceiling_fan: { entity: [dvStep("fan")] }, air_purifier: { entity: [dvStep("fan")] },
  ac_split: { entity: [dvStep("climate")] }, heat_pump: { entity: [dvStep("climate")] }, radiator: { entity: [dvStep("climate")] },
  dehumidifier: { entity: [dvStep("humidifier")] }, water_heater: { entity: [dvStep("water_heater")] }, wet_vacuum: { entity: [dvStep("vacuum")] },
  printer_3d: {
    // Moonraker has both: printer_state is the firmware (ready), current_print_state is the print
    entity: [dvStep("sensor", { re: "print_status|print_state|current_print_state" }), dvStep("sensor", { re: "printer_state" })],
    progress: [dvStep("sensor", { re: "print_progress|progress" })],
    remaining: [dvStep("sensor", { re: "remaining_time|print_left_time|print_time_left|time_left", no: "drying|slicer" })],
    program: [dvStep("sensor", { re: "subtask_name|task_name|filename" })],
    current_layer: [dvStep("sensor", { re: "current_layer|working_layer" })],
    total_layers: [dvStep("sensor", { re: "total_layers|total_layer|total_layer_count" })],
    temperature: [dvStep("sensor", { re: "nozzle_temperature|nozzle_temp|extruder_temperature", no: "target|max|min" })],
    bed_temperature: [dvStep("sensor", { re: "bed_temperature|bed_temp", no: "target|max|min" })],
    light: [dvStep("light", { re: "chamber_light|light" }), dvStep("light", { one: true })],
  },
};
// cards with their own file: the option exists only for those listed here
const DV_CARDS = {
  "appliance-video-doorbell-card": {
    entity_camera: [dvStep("camera", { re: "live_view" }), dvStep("camera", { no: "recording|package" })],
    entity_ring: [dvStep("event", { re: "ding|doorbell|ring|chime" }), dvStep("event", { dc: "doorbell" }), dvStep("binary_sensor", { re: "ding|doorbell|ring|visitor" })],
    entity_last_ring: [dvStep("sensor", { re: "last_ring|last_ding" })],
    entity_motion: [dvStep("binary_sensor", { dc: "motion" }), dvStep("binary_sensor", { re: "motion" })],
    entity_person: [dvStep("binary_sensor", { re: "person|person_detected" })],
    entity_package: [dvStep("binary_sensor", { re: "package|package_detected" })],
    entity_battery: DV_BATTERY,
    entity_charging: [dvStep("binary_sensor", { dc: "battery_charging" })],
    entity_signal: [dvStep("sensor", { dc: "signal_strength" })],
    entity_chime: [dvStep("switch", { re: "in_home_chime|chime" })],
    entity_light: [dvStep("light", { one: true })],
  },
  "appliance-trv-card": {
    entity: [dvStep("climate")],
    entity_window: [dvStep("binary_sensor", { dc: "window" }), dvStep("binary_sensor", { re: "window|open_window" })],
    entity_humidity: [dvStep("sensor", { dc: "humidity" })],
    entity_battery: DV_BATTERY,
    entity_valve_position: [dvStep("sensor", { re: "valve_position|valve_opening|pi_heating_demand" })],
    entity_child_lock: [dvStep(["switch", "lock"], { re: "child_lock" })],
  },
  "appliance-gas-boiler-card": {
    entity_status: [dvStep("climate"), dvStep("water_heater")],
    entity_flame: [dvStep("binary_sensor", { re: "burner|boiler_burner|flame|boiler_flame|flame_active" })],
    entity_power: DV_POWER,
    entity_energy: DV_ENERGY,
    entity_gas: [dvStep("sensor", { dc: "gas" })],
    entity_flow_temp: [dvStep("sensor", { re: "supply_temperature|flow_temperature|boiler_temperature", no: "target|max|min|set" })],
    entity_return_temp: [dvStep("sensor", { re: "return_temperature" })],
    entity_pressure: [dvStep("sensor", { dc: "pressure" }), dvStep("sensor", { re: "system_pressure|water_pressure" })],
    entity_modulation: [dvStep("sensor", { re: "modulation|modulation_level", no: "pump" })],
    entity_outdoor_temp: [dvStep("sensor", { re: "outdoor_temperature|outside_temperature" })],
    entity_hot_water_temp: [dvStep("sensor", { re: "dhw_temperature|hot_water_temperature", no: "target|set" })],
  },
};
const dvPage = () => (typeof document !== "undefined" && document.querySelector ? document.querySelector("home-assistant")?.hass : undefined);
const dvIds = (c) => (c ? [].concat(c.device) : []).filter((i) => typeof i === "string" && i);
// { cfg: config with the options found, reg: registry read, miss: entities that had no state yet }
const deviceFill = (rules, cfg, hass) => {
  const ids = dvIds(cfg), reg = hass && hass.entities;
  if (!rules || !ids.length) return { cfg };
  if (!reg) return { cfg, wait: true };
  const S = hass.states || {}, all = Object.values(reg).filter((e) => e && !e.hidden && !e.hidden_by && !e.disabled_by && ids.includes(e.device_id));
  all.sort((a, b) => ids.indexOf(a.device_id) - ids.indexOf(b.device_id));
  const out = { ...cfg };
  for (const [k, steps] of Object.entries(rules)) {
    if (cfg[k] === false || cfg[k] === null) { delete out[k]; continue; }
    if (cfg[k] !== undefined && cfg[k] !== "") continue;
    for (const s of steps) {
      const fit = (e, words, re) => s.d.includes(e.entity_id.split(".")[0]) && (!s.dc || (S[e.entity_id]?.attributes || {}).device_class === s.dc)
        && !(s.no && (s.no.test(e.translation_key || "") || s.no.test(e.entity_id.split(".")[1]))) && (!re || re.test(words(e)));
      // the exact key first (light before heatbed_light), then a key that ends with it, then the entity_id
      const key = (x) => x.translation_key || "";
      let hit = all.filter((e) => fit(e, key, s.eq));
      if (!hit.length && s.re) hit = all.filter((e) => fit(e, key, s.re));
      if (!hit.length && s.re) hit = all.filter((e) => fit(e, (x) => x.entity_id.split(".")[1], s.re));
      if (hit.length && (!s.one || hit.length === 1)) { out[k] = hit[0].entity_id; break; }
    }
  }
  return { cfg: out, reg, miss: all.map((e) => e.entity_id).filter((i) => !S[i]) };
};
const deviceRules = (kind) => {
  const r = { ...DV_COMMON, ...(DV_KINDS[kind] || {}) };
  return Object.fromEntries(DEF[kind].fields.filter((f) => r[f]).map((f) => [f, r[f]]));
};
// registry changed, or an entity of the device that had no state has one now
const deviceStale = (r, hass) => !!r && !!hass && ((r.wait && !!hass.entities) || (!!r.reg && (r.reg !== hass.entities || r.miss.some((i) => hass.states[i]))));
// cards with their own file: setConfig receives the completed config
window.applianceDeviceWrap = (tag, cls) => {
  const rules = DV_CARDS[tag], P = cls && cls.prototype, d = rules && P && Object.getOwnPropertyDescriptor(P, "hass");
  if (!d || !d.set || P._dvWrapped) return;
  const setConfig = P.setConfig;
  P._dvWrapped = true;
  P.setConfig = function (c) {
    this._dvIn = c; this._dv = deviceFill(rules, c, this._hass || dvPage());
    setConfig.call(this, this._dv.cfg);
  };
  Object.defineProperty(P, "hass", { ...d, set(h) {
    if (deviceStale(this._dv, h)) {
      const n = deviceFill(rules, this._dvIn, h), same = JSON.stringify(n.cfg) === JSON.stringify(this._dv.cfg);
      this._dv = n;
      if (!same) setConfig.call(this, n.cfg);
    }
    d.set.call(this, h);
  } });
};
