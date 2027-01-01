/* Read-only status, never derived from watts or the generic switch mapping.
 * BLE status and dispensing can survive disconnect in the HACS integration;
 * require its explicit tracker. Wi-Fi requires its explicit connection and
 * parsed, non-stale machine monitor. Unknown values are not active. */
const DL_BLE_ALARMS = new Set([
  "empty_water_tank", "coffee_waste_container_full", "descale_alarm", "replace_water_filter",
  "coffee_ground_too_fine", "coffee_beans_empty", "machine_to_service", "coffee_heater_probe_failure",
  "too_much_coffee", "coffee_infuser_motor_not_working", "steamer_probe_failure", "empty_drip_tray",
  "hydraulic_circuit_problem", "tank_is_in_position", "clean_knob", "coffee_beans_empty_two",
  "tank_too_full", "bean_hopper_absent", "grid_presence", "infuser_sense", "not_enough_coffee",
  "expansion_comm_prob", "expansion_submodules_prob", "grinding_unit_1_problem", "grinding_unit_2_problem",
  "condense_fan_problem", "clock_bt_comm_problem", "spi_comm_problem", "unknown_alarm",
  "nowater", "nowatertank", "nogroundscontainer", "groundscontainerfull"
]);
const DL_BLE_PHASES = {
  turned_off: "standby", deviceoff: "standby", ready: "ready", deviceok: "ready",
  heating: "heating", shutting_down: "running", descaling: "running", delivering_steam: "running",
  brewing: "brewing", rinsing: "running", preparing: "running", delivering_hot_water: "running",
  cleaning_milk_spout: "running", changing_filter: "running"
};
const DL_WIFI_PHASES = {
  standby: "standby", waking_up: "running", going_to_sleep: "running", ready: "ready",
  preparing_steam: "running", descaling: "running", recovering: "attention", rinsing: "running",
  preparing_milk: "running", preparing_milk_alt: "running", dispensing_hot_water: "running",
  cleaning_milk: "running", preparing_chocolate: "running"
};
function dlCoffeeReport(c, m, hass) {
  const protocol = dlCoffeeModel(c)[4], ble = protocol === "ble";
  const read = (id, domain) => typeof id === "string" && domainOf(id) === domain ? hass.states[id] : undefined;
  const sensor = read(c.entity, "sensor"), con = read(c.dl_connection, ble ? "device_tracker" : "sensor");
  const state = (e) => String(e?.state ?? "").toLowerCase().trim();
  const flags = (key) => read(c[key], "binary_sensor");
  const connected = state(con) === (ble ? "home" : "online");
  m.dl = { protocol, cue: "unknown", text: "", count: null, countId: c.dl_counter };
  // Reset generic telemetry that could otherwise expose a fictitious cycle,
  // power control, progress, programme or temperature.
  Object.assign(m, { main: sensor, sw: null, progress: null, program: null, remaining: null, status: "unavailable" });
  if (!connected || !sensor || BAD.includes(state(sensor)) || (!ble && (sensor.attributes?.stale === true || sensor.attributes?.error))) return m;
  const s = state(sensor), phases = ble ? DL_BLE_PHASES : DL_WIFI_PHASES;
  const alarm = ble && DL_BLE_ALARMS.has(s);
  const known = Object.prototype.hasOwnProperty.call(phases, s);
  if (!known && !alarm) return m;
  m.status = alarm ? "attention" : phases[s];
  m.dl.text = stateText(hass, sensor);
  m.dl.cue = alarm || m.status === "attention" ? "attention" : m.status === "ready" ? "ready"
    : ["running", "brewing", "heating"].includes(m.status) ? "busy" : "standby";
  const dispensing = ble ? flags("dl_dispensing") : undefined;
  // BLE uses explicit binary dispensing to distinguish status 7 ready from
  // drinks. Do not override a contrary phase or an active machine alarm.
  if (ble && !alarm && ["ready", "deviceok", "brewing", "delivering_steam", "preparing", "delivering_hot_water"].includes(s)
      && state(dispensing) === "on") {
    m.status = "running"; m.dl.cue = "busy";
    m.dl.text = tr(hass, "dl_dispensing");
    const pct = dispensing.attributes?.percentage;
    if (typeof pct === "number" && Number.isFinite(pct) && pct >= 0 && pct <= 100) m.progress = pct;
  }
  if (ble && state(flags("dl_descale")) === "on") m.alerts.push("dl_descale");
  if (ble && state(flags("dl_filter")) === "on") m.alerts.push("replace_filter");
  if (alarm) m.alerts.push("attention");
  if (m.alerts.length) m.dl.cue = "attention";
  const count = read(c.dl_counter, "sensor"), n = /^[0-9]+$/.test(state(count)) ? Number(count.state) : null;
  if (count && !BAD.includes(state(count)) && n != null && Number.isSafeInteger(n) && n >= 0) m.dl.count = n;
  return m;
}
