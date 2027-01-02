/* ------------------------------------------------------------------ */
/* Option `device`: choose the device, the card finds its entities      */
/* ------------------------------------------------------------------ */
// device: one device id or a list (a washing machine and its smart plug, a boiler split into several devices…).
// Only the options left empty are filled, at display time: what is written in the config always wins, and `false` keeps an option empty.
// Each option has its searches in one text, separated by ";" and tried in order on all the devices. One search reads
//   platform.domain/domain@device_class:words!excluded~place+flags     (all but the domain is optional)
// words: looked for in the translation_key given by the integration, which does not change with the language, then at the end of the
// entity_id. excluded: words that rule an entity out. place: a word the entity_id must contain, for appliances in several parts whose
// entities share one key ("upper" and "lower" oven). "$power" stands for the shared search of that name.
// flags: one = only if a single entity fits; all = a list, every entity that fits, sorted; many = a list of at least two;
//   kids = also the devices attached to this one (drives of a NAS, spools of a printer);
//   own = the switch, lock, cover or valve that the card is about; set = a harmless setting (child lock, chime).
// Without own or set, a search never returns an entity that can cut the power, open, unlock, sound or restart something.
const DV_ACT = ["switch", "lock", "cover", "valve", "button", "input_button", "siren", "script", "alarm_control_panel"];
const DV_SHARED = {
  power: "sensor@power!apparent|reactive|max|min|solar|returned|production|produced|power_output|output_power|compressor_power",
  energy: "sensor@energy:energy_usage_today|energy_today|today|today_energy|today_s_consumption|daily|daily_energy|energy_daily|jour!solar|production|produced|returned|export;sensor@energy!production|produced|capacity|yesterday|month|week|year|forecast|saved|difference|returned|export|solar",
  cost: "sensor@monetary:today|daily|jour|cost_today;sensor@monetary+one",
  current: "sensor@current", voltage: "sensor@voltage", humidity: "sensor@humidity",
  temperature: "sensor@temperature:temperature|temp|current_temperature!target|max|min|chip|cpu|device|set;sensor@temperature!target|chip|cpu|device+one",
  battery: "sensor@battery!plus|low|type|replaced", signal: "sensor@signal_strength",
  // the switch of a plug or a relay; nothing on a strip, where several would fit
  relay: "switch@outlet+own;switch:switch|power|outlet|socket|state|relay+own;switch+own",
};
const DV_COMMON = Object.fromEntries(["power", "energy", "cost", "current", "voltage", "temperature", "humidity"].map((k) => [k, "$" + k]).concat([["battery_level", "$battery"]]));
const DV_CYCLE = {
  entity: "sensor:current_state|current_status|operation_state|(washer|dryer|dishwasher)_machine_state|machine_state|washer_state|dryer_state|operational_state|status!sub;binary_sensor@running;binary_sensor:running",
  remaining: "sensor:remain|remaining_time|time_remaining|program_finish_time|completion_time|end_time|estimated_end_time|time_left!sub",
  progress: "sensor:program_progress|(washer|dryer|dishwasher)_progress|progress!sub",
  program: "select:active_program|care_program;sensor:program_id|current_dish_washing_course",
  phase: "sensor:program_phase|(washer|dryer|dishwasher)_job_state|job_state|current_phase|cycle_phase!sub",
  door: "binary_sensor@door;binary_sensor/sensor:door",
};
// a heating appliance measures many temperatures: only the one of the room is of use
const DV_OUT = "!target|max|min|set|chip|cpu|device|outdoor|outside|outlet|flow|return|supply|tank|average|boiler|exhaust|coil";
const DV_MEDIA = { entity: "media_player" }, DV_FAN = { entity: "fan" }, DV_CLIMATE = { entity: "climate", temperature: "sensor@temperature:temperature|temp|current_temperature|room_temperature|inside_temperature" + DV_OUT + ";sensor@temperature" + DV_OUT + "+one" }, DV_LIGHT = { entity: "light+one" }, DV_COVER = { entity: "cover+own" };
const DV_COOK = { entity: "sensor:oven_machine_state|operation_state|oven_state|current_state|status!lower|sub", remaining: "sensor:remain|remaining_time|program_finish_time|completion_time",
  program: "select:active_program|cook_mode|oven_cook_mode;sensor:oven_cook_mode|program_id|oven_mode", door: "binary_sensor@door;binary_sensor:door" };
// sports machines (FTMS): the power and the energy they report are those of the athlete, not of the mains
const DV_FIT = { power: "sensor@power!average|instant|output", energy: "sensor@energy!energy_total|hour|minute+one", speed: "sensor:speed_instant", cadence: "sensor:cadence_instant|stroke_rate_instant",
  distance: "sensor:distance_total", heart_rate: "sensor:heart_rate", calories: "sensor:energy_total", usage_time: "sensor:time_elapsed" };
const DV_FREEZER = { temperature: "sensor:freezer_temperature|freezer_actual_temp;$temperature;number:freezer_setpoint_temperature|freezer_target_temperature;number:target_temperature~freezer", door: "binary_sensor:freezer_door|freezer_door_state;binary_sensor@door+one" };
const DV_KINDS = {
  washer: DV_CYCLE, washer_dryer: DV_CYCLE, dryer: DV_CYCLE, dishwasher: DV_CYCLE,
  tv: { ...DV_MEDIA, picture_mode: "select:picture_mode" }, av_receiver: DV_MEDIA, smart_speaker: DV_MEDIA, ps5: DV_MEDIA, xbox_one: DV_MEDIA,
  fan: DV_FAN, ceiling_fan: { ...DV_FAN, light: "light+one" }, vmc: DV_FAN,
  air_purifier: { ...DV_FAN, pm25: "sensor@pm25", filter: "sensor:filter_life|filter_life_remaining|filter_lifetime|filter_life_level|filter_remaining|hepa_filter_life" },
  ac_split: DV_CLIMATE, heat_pump: DV_CLIMATE, towel_dryer: DV_CLIMATE, infrared_panel: DV_CLIMATE,
  radiator: { ...DV_CLIMATE, window: "binary_sensor@window;binary_sensor:window|open_window" },
  pellet_stove: { ...DV_CLIMATE, temperature: "", power: "sensor@power!apparent|reactive|max|min|output", power_level: "number:combustion_power|power_level", pellet_level: "sensor:fuel_quantity" },
  dehumidifier: { entity: "humidifier", tank_full: "binary_sensor:tank_full|tankfull" },
  water_heater: { entity: "water_heater", hot_water_level: "sensor:available_hot_water|hot_water_availability", hot_water_volume: "sensor:v40_min", leak: "binary_sensor@moisture" },
  wet_vacuum: { entity: "vacuum", clean_water: "binary_sensor:clean_box_empty", dirty_water: "binary_sensor:dirty_box_full" },
  projector_screen: DV_COVER, projector_lift: DV_COVER, garland: DV_LIGHT,
  smart_plug: { entity: "$relay" }, power_strip: { power: "sensor@power:total_power;sensor@power+one", energy: "sensor@energy:total_energy;sensor@energy+one" },
  air_compressor: { pressure: "sensor@pressure" },
  oven: { ...DV_COOK, online:"home_connect.binary_sensor@connectivity;home_connect.binary_sensor:connected|connectivity",door:DV_COOK.door+";sensor:door_state",progress:"sensor:program_progress|oven_progress",remaining:DV_COOK.remaining+";sensor:finish_time", entity: DV_COOK.entity + ";sensor:oven_state_upper|oven_upper_state;sensor:current_state~upper",
    temperature: "sensor:oven_current_cavity_temperature|oven_current_temperature|upperoven_display_temperature|oven_current_temperature_upper|oven_upper_current_temperature;sensor@temperature:temperature!target|core|probe|food|set",
    target_temperature: "number:setpoint_temperature|oven_target_temperature|target_temperature!core;sensor:oven_setpoint|target_temperature!core|day|night;number/sensor:oven_target_temperature_upper|oven_upper_target_temperature;number:target_temperature~upper",
    program: DV_COOK.program + ";select:oven_cook_mode_upper;select:cook_mode~upper",
    status_2: "sensor:oven_state_lower|oven_lower_state|oven_machine_state_cavity_01|bottomoven_appliance_state;sensor:current_state~lower",
    temperature_2: "sensor:oven_current_temperature_lower|oven_lower_current_temperature|oven_temperature_cavity_01|bottomoven_display_temperature",
    target_temperature_2: "number/sensor:oven_target_temperature_lower|oven_lower_target_temperature|oven_setpoint_cavity_01;number:target_temperature~lower",
    remaining_2: "sensor:oven_completion_time_cavity_01|bottomoven_time_left;sensor:remain~lower" },
  microwave: DV_COOK,
  air_fryer: { entity: "sensor:cook_status|air_fryer_status", remaining: "sensor:cook_end_time", temperature: "sensor:current_temp" },
  range_hood: { entity: "fan+one;sensor:operation_state;binary_sensor:operation_mode", speed: "select:venting_level|hood_fan_speed;number:hood_fan_speed", light: "light:cooking_lighting|hood_light|light;light+one" },
  hob: { entity: "sensor:cooktop_operating_state|operation_state", ...Object.fromEntries(["left_front|front_left", "right_front|front_right", "left_rear|rear_left|left_back", "right_rear|rear_right|right_back"].map((p, i) => ["zone_" + (i + 1), "sensor:power_level~" + p])) },
  beer_tap: { entity: "sensor:current_state" },
  fridge: {
    // an appliance that only tells the temperature it is set to: that one is shown
    temperature: "sensor:cooler_temperature|refrigerator_actual_temp|fridge_temp;sensor@temperature:temperature!target|freezer|flex|set|zone;sensor@temperature!target|freezer|flex|set|zone+one;number:refrigerator_setpoint_temperature|fridge_target_temperature;number:target_temperature~fridge|refrigerator",
    freezer_temperature: "sensor:freezer_temperature|freezer_actual_temp|freezer_temp!target|set;number:freezer_setpoint_temperature|freezer_target_temperature;number:target_temperature~freezer",
    flex_temperature: "sensor:flex_zone_actual_temp!right",
    door: "binary_sensor:cooler_door|refrigerator_door|fridge_door|fridge_door_state|common_chiller_door|chiller_door!freezer|left|right;binary_sensor@door~fridge|refrigerator;binary_sensor@door!freezer|flex+one;binary_sensor:door_open+one",
    freezer_door: "binary_sensor:freezer_door|freezer_door_state;binary_sensor@door~freezer",
  },
  chest_freezer: DV_FREEZER, drawer_freezer: DV_FREEZER,
  wine_cooler: {
    temperature: "$temperature;sensor:top_zone;number:wine_compartment_setpoint_temperature;number:target_temperature~upper|top",
    zone2_temperature: "sensor:temperature_zone_2|bottom_zone;number:wine_compartment_2_setpoint_temperature;number:target_temperature~lower|bottom",
    door: "binary_sensor:wine_compartment_door;binary_sensor@door+one",
  },
  pool_pump: { ph: "sensor@ph", orp: "sensor:orp|oxydo_reduction_potential|redox_potential|measure_rx", tds: "sensor:tds", salt: "sensor:salt", chlorine: "sensor:chlorine", pressure: "sensor@pressure" },
  dosing_pump: { ph: "sensor@ph" },
  // here the production is what matters, and nothing the house or the battery draws
  solar: {
    power: "sensor@power:total_pv_power;sensor@power:solar_power|pv_power|solar_instant_power|power_photovoltaics|current_power_production|power_production|solar_input_power|solar_power_total|input_power|power_ac;apsystems.sensor@power:total_power;sensor@power+one",
    energy: "sensor@energy:solar_energy_today|daily_production|today_production|today_energy|energy_today|energy_day|daily_yield|yield_day|yield_today|daily_solar_production|power_production_today|energy_production_today;sensor@energy+one",
  },
  printer: {
    entity: "sensor:printer|printer_status|status", counter: "sensor:page_counter|total_pages",
    ...Object.fromEntries(["black", "cyan", "magenta", "yellow"].map((k) => ["ink_" + k, "sensor:" + k + "_toner_remaining|" + k + "_ink_remaining|toner_" + k + "|" + k + "_level|" + k + "_ink|" + k + "_toner|" + k + "_cartridge!photo|matte|light|drum|low|empty"])),
    ink_color: "sensor:tri_color_level|tri_color_ink|tri_color_cartridge",
  },
  phone_charger: {
    entity: "mobile_app.sensor:battery_state!watch;mobile_app.sensor:battery_state+one", battery_level: "mobile_app.sensor:battery_level!watch;$battery",
    entity_focus: "mobile_app.binary_sensor:focus", entity_activity: "mobile_app.sensor:activity|detected_activity", entity_presence: "mobile_app.device_tracker+one",
  },
  elliptical: DV_FIT, exercise_bike: DV_FIT, rowing_machine: DV_FIT, treadmill: { ...DV_FIT, incline: "sensor:inclination" },
  printer_3d: {
    // Moonraker has both: printer_state is the firmware (ready), current_print_state is the print
    entity: "sensor:print_status|print_state|current_print_state;sensor:printer_state;prusa_connect.sensor:state",
    progress: "sensor:print_progress|progress;elegoo_printer.sensor:percent_complete", remaining: "sensor:remaining_time|print_left_time|print_time_left|time_left|print_finish!drying|slicer;prusa_connect.sensor:time_remaining;elegoo_printer.sensor:remaining_print_time",
    program: "sensor:stage|current_stage|print_stage", // never the name of the print or of its file
    current_layer: "sensor:current_layer|working_layer", total_layers: "sensor:total_layers|total_layer|total_layer_count",
    temperature: "sensor:nozzle_temperature|nozzle_temp|extruder_temperature!target|max|min;elegoo_printer.sensor:uv_led_temp", // resin printers: UV LED and vat
    bed_temperature: "sensor:bed_temperature|bed_temp|heatbed_temperature!target|max|min;elegoo_printer.sensor:vat_temp!target",
    light: "light:chamber_light|light;light+one;elegoo_printer.binary_sensor:chamber_light",
    nozzle_temperatures: "sensor:left_nozzle_temp|right_nozzle_temp!target+many;sensor:extruder[0-9]*_temperature!target|max|min+many",
    ams: "sensor:tray|cfs_slot_filament+all+kids;prusa_connect.sensor:material|slot_material+all;elegoo_printer.sensor:a[1-4]_attributes+all",
    ams_active: "prusa_connect.binary_sensor:active|slot_active+all;elegoo_printer.sensor:active_tray_id+all",
    ams_colors: "elegoo_printer.sensor:a[1-4]_color+all", ams_connected: "elegoo_printer.binary_sensor:canvas_connected",
    release_film: "elegoo_printer.sensor:release_film", release_film_max: "elegoo_printer.sensor:release_film_max", vat_target: "elegoo_printer.sensor:target_vat_temp", vat_heating: "elegoo_printer.binary_sensor:vat_heating",
    camera: "camera:printer_camera|camera|p1p_camera!preview|thumbnail;camera!preview|thumbnail+one",
    // where each thing happens on the drawing
    stage: "bambu_lab.sensor:stage;prusa_connect.sensor:feeder_command;elegoo_printer.sensor:current_status", filament_status: "bambu_lab.sensor:filament_change_status", door: "binary_sensor:door_open", top_cover: "binary_sensor:top_cover_open",
    print_error: "binary_sensor:print_error;elegoo_printer.sensor:print_error", hms: "binary_sensor:hms_errors", online: "bambu_lab.binary_sensor:online;prusa_connect.binary_sensor@connectivity", bed_light: "light:heatbed_light",
    fans: "bambu_lab.fan:part_fan|left_aux_fan|right_aux_fan|exhaust_fan|chamber_fan+all;bambu_lab.sensor:heatbreak_fan_speed+all;prusalink.sensor:fan_hotend|fan_print+all;elegoo_printer.fan:model_fan|auxiliary_fan|enclosure_fan+all",
    ams_humidity: "bambu_lab.sensor:humidity_index+all+kids", ams_temperature: "bambu_lab.sensor:ams_temp+all+kids",
    ams_drying: "bambu_lab.binary_sensor:drying+all+kids", ams_drying_time: "bambu_lab.sensor:remaining_drying_time+all+kids",
  },
};
const dvParsed = new Map();
const dvParse = (txt) => {
  if (!dvParsed.has(txt)) dvParsed.set(txt, String(txt || "").split(";").filter(Boolean).flatMap((s) => {
    if (s[0] === "$") return dvParse(DV_SHARED[s.slice(1)]);
    const m = /^(?:(\w+)\.)?([\w/]+)(?:@(\w+))?(?::([^!~+]+))?(?:!([^~+]+))?(?:~([^+]+))?((?:\+[a-z]+)*)$/.exec(s), f = m ? m[7].split("+") : [], w = m && m[4];
    if (!m || (!f.includes("own") && !f.includes("set") && m[2].split("/").some((d) => DV_ACT.includes(d)))) return [];
    const word = (x) => x && new RegExp(`(^|_)(${x})(_|$)`);
    return [{ p: m[1], d: m[2].split("/"), dc: m[3], eq: w && new RegExp(`^(${w})(_for_location)?$`), re: w && new RegExp(`(^|_)(${w})(_for_location)?(_\\d+)?$`), no: word(m[5]), at: word(m[6]),
      one: f.includes("one") || f.includes("own"), own: f.includes("own"), min: f.includes("many") ? 2 : f.includes("all") ? 1 : 0, kids: f.includes("kids") }];
  }));
  return dvParsed.get(txt);
};
const dvPage = () => (typeof document !== "undefined" && document.querySelector ? document.querySelector("home-assistant")?.hass : undefined);
const dvIds = (c) => (c ? [].concat(c.device) : []).filter((i) => typeof i === "string" && i);
// { cfg: config with the options found, reg, dev: registries read, miss: entities that had no state yet }
const deviceFill = (rules, cfg, hass) => {
  const ids = dvIds(cfg), reg = hass && hass.entities;
  if (!rules || !ids.length) return { cfg };
  if (!reg) return { cfg, wait: true };
  const S = hass.states || {}, D = hass.devices || {}, rank = (e) => ids.indexOf(e.device_id);
  const live = Object.values(reg).filter((e) => e && !e.hidden && !e.hidden_by && !e.disabled_by), up = (e) => ids.indexOf(D[e.device_id]?.via_device_id);
  const all = live.filter((e) => rank(e) >= 0).sort((a, b) => rank(a) - rank(b)), kids = live.filter((e) => rank(e) < 0 && up(e) >= 0).sort((a, b) => up(a) - up(b));
  const out = { ...cfg }, name = (e) => e.entity_id.split(".")[1], key = (e) => e.translation_key || "";
  // the entity_id without the name of the device: a "Solar shed" plug must not lose its power to the word "solar"
  const part = (e) => { const d = D[e.device_id] || {}, n = name(e), p = String(d.name_by_user || d.name || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") + "_"; return p.length > 1 && n.startsWith(p) ? n.slice(p.length) : n; };
  const find = (s) => {
    const list = (s.kids ? all.concat(kids) : all).filter((e) => (!s.p || e.platform === s.p) && s.d.includes(e.entity_id.split(".")[0]) && (!s.dc || (S[e.entity_id]?.attributes || {}).device_class === s.dc)
      && !(s.no && (s.no.test(key(e)) || s.no.test(part(e)))) && (!s.at || s.at.test(name(e))) && !(s.own && e.entity_category));
    // the exact key first (light before heatbed_light), then a key that ends with it, then the entity_id
    let hit = list;
    if (s.re) for (const f of [(e) => s.eq.test(key(e)), (e) => s.re.test(key(e)), (e) => s.re.test(name(e))]) { hit = list.filter(f); if (hit.length) break; }
    // the same key for several parts of the appliance, and no place asked for: which one is meant is not known
    if (!s.min && hit.length > 1 && /_for_location$/.test(key(hit[0])) && hit.some((e, i) => i && key(e) === key(hit[0]) && e.device_id === hit[0].device_id)) return [];
    return (s.one && hit.length > 1) || hit.length < s.min ? [] : hit;
  };
  for (const k of Object.keys(rules)) {
    if (cfg[k] === false || cfg[k] === null) { delete out[k]; continue; }
    if (cfg[k] !== undefined && cfg[k] !== "" && !(Array.isArray(cfg[k]) && !cfg[k].length)) continue;
    const steps = dvParse(rules[k]), list = new Set();
    for (const s of steps) {
      const hit = find(s);
      if (!hit.length) continue;
      if (!s.min) { out[k] = hit[0].entity_id; break; }
      hit.forEach((e) => list.add(e));
    }
    if (list.size) out[k] = [...list].sort((a, b) => Math.max(rank(a), up(a)) - Math.max(rank(b), up(b)) || a.entity_id.localeCompare(b.entity_id, "en", { numeric: true })).map((e) => e.entity_id);
  }
  return { cfg: out, reg, dev: hass.devices, miss: all.concat(kids).map((e) => e.entity_id).filter((i) => !S[i]) };
};
const deviceRules = (kind,c) => {
  if (kind === "fridge" && samsungFridgeModel(c)) return { power:"$power", energy:"$energy", cost:"$cost", temperature:"sensor@temperature:cooler_temperature|refrigerator_actual_temp|fridge_temp!target|setpoint|desired|freezer", freezer_temperature:"sensor@temperature:freezer_temperature|freezer_actual_temp|freezer_temp!target|setpoint|desired", door:"binary_sensor@door:cooler_door|refrigerator_door|fridge_door!freezer", freezer_door:"binary_sensor@door:freezer_door", samsung_power_cool:"smartthings.switch:power_cool+set", samsung_power_freeze:"smartthings.switch:power_freeze+set" };
  const legacy = DV_KINDS[kind] || {};
  const own = kind==="fridge"&&Object.hasOwn(BOSCH_FRIDGES,c?.model)?{
    // an appliance that only tells the temperature it is set to: that one is shown
    temperature: "sensor:cooler_temperature|refrigerator_actual_temp|fridge_temp;sensor@temperature:temperature!target|freezer|flex|set|zone;sensor@temperature!target|freezer|flex|set|zone+one;number:refrigerator_setpoint_temperature|fridge_target_temperature;number:target_temperature~fridge|refrigerator",
    freezer_temperature: "sensor:freezer_temperature|freezer_actual_temp|freezer_temp!target|set;number:freezer_setpoint_temperature|freezer_target_temperature;number:target_temperature~freezer",
    flex_temperature: "sensor:flex_zone_actual_temp!right",
    door: "binary_sensor:cooler_door|refrigerator_door|fridge_door|fridge_door_state|common_chiller_door|chiller_door!freezer|left|right;binary_sensor@door~fridge|refrigerator;binary_sensor@door!freezer|flex+one;binary_sensor:door_open+one;sensor:door_state|fridge_door_state|refrigerator_door_state!freezer|left|right",
    door_left:"binary_sensor:left_chiller_door|left_refrigerator_door;sensor:left_chiller_door|left_refrigerator_door",door_right:"binary_sensor:right_chiller_door|right_refrigerator_door;sensor:right_chiller_door|right_refrigerator_door",
    freezer_door: "binary_sensor:freezer_door|freezer_door_state;binary_sensor@door~freezer;sensor:freezer_door_state|freezer_door",
  }:kind==="fridge"&&siemensCoolingModel(c,"fridge")?{
    online:"home_connect.binary_sensor@connectivity;home_connect.binary_sensor:connected|connectivity",
    // an appliance that only tells the temperature it is set to: that one is shown
    temperature: "sensor:cooler_temperature|refrigerator_actual_temp|fridge_temp;sensor@temperature:temperature!target|freezer|flex|set|zone;sensor@temperature!target|freezer|flex|set|zone+one;number:refrigerator_setpoint_temperature|fridge_target_temperature;number:target_temperature~fridge|refrigerator",
    freezer_temperature: "sensor:freezer_temperature|freezer_actual_temp|freezer_temp!target|set;number:freezer_setpoint_temperature|freezer_target_temperature;number:target_temperature~freezer",
    target_temperature:"number:refrigerator_setpoint_temperature|fridge_target_temperature;number:target_temperature~fridge|refrigerator",
    freezer_target_temperature:"number:freezer_setpoint_temperature|freezer_target_temperature;number:target_temperature~freezer",
    flex_temperature: "sensor:flex_zone_actual_temp!right",
    door: "binary_sensor:cooler_door|refrigerator_door|fridge_door|fridge_door_state|common_chiller_door|chiller_door!freezer|left|right;binary_sensor@door~fridge|refrigerator;binary_sensor@door!freezer|flex+one;binary_sensor:door_open+one;sensor:door_state|refrigerator_door_state|fridge_door_state!freezer|left|right",
    freezer_door: "binary_sensor:freezer_door|freezer_door_state;binary_sensor@door~freezer;sensor:freezer_door_state|freezer_door",
  }:kind==="drawer_freezer"&&c?.model===BOSCH_FREEZER_MODEL ? {...DV_FREEZER,door:DV_FREEZER.door+";sensor:door_state|freezer_door_state"} :kind==="drawer_freezer"&&siemensFreezerModel(c,kind)?{...DV_FREEZER,online:"home_connect.binary_sensor@connectivity;home_connect.binary_sensor:connected|connectivity",target_temperature:"number:freezer_setpoint_temperature|freezer_target_temperature;number:target_temperature~freezer",door:DV_FREEZER.door+";sensor:freezer_door_state|door_state"}:legacy;
  const rules={ ...Object.fromEntries(DEF[kind].fields.filter((f) => DV_COMMON[f]).map((f) => [f, DV_COMMON[f]])), ...own };
  if(kind==="hob"&&nativeHob(c))return localControlHob(c.model)||hobCat_honHobModel(c)||hobCat_gagModel('hob',c)?{}:{...rules,switch:""};
  if(kind==="range_hood"&&nativeHood(c))return connectedWallHood(c)||hoodCat_honHoodModel(c)?{}:{...rules,switch:""};
  if(kind!=="oven")return rules;
  if(ovCat_samsungBespokeOven(c))return ovCat_samsungBespokeRules(c,rules);
  if(categoryOvenModel(c)){
    const safe={...rules,switch:""};
    if(Object.hasOwn(ovCat_BOSCH_OVENS,c.model)||c.model===ovCat_BOSCH_DOUBLE_MODEL||Object.hasOwn(ovCat_SIEMENS_OVENS,c.model)){
      safe.online="home_connect.binary_sensor@connectivity;home_connect.binary_sensor:connected|connectivity";safe.door=DV_COOK.door+";sensor:door_state";safe.progress="sensor:program_progress|oven_progress";
      if(c.model===ovCat_BOSCH_DOUBLE_MODEL)safe.status_1="sensor:oven_state_upper|oven_upper_state;sensor:current_state~upper";
      return safe;
    }
    // Exact manual bindings for other OEM integrations.
    return {};
  }
  return rules;
};
// registry changed, or an entity of the device that had no state has one now
const deviceStale = (r, hass) => !!r && !!hass && ((r.wait && !!hass.entities) || (!!r.reg && (r.reg !== hass.entities || r.dev !== hass.devices || r.miss.some((i) => hass.states[i]))));
// cards with their own file: their rules are in the class (static deviceRules), so they load with the card.
// "_" lists the options entity_<name> that use the shared search of that name. setConfig receives the completed config
const dvOwn = (cls, cfg) => {
  const spec = cls && cls.deviceRules;
  // A card with several modes can use a different set of sensors for each one.
  const { _, ...r } = (typeof spec === "function" ? spec(cfg) : spec) || {};
  return _ || Object.keys(r).length ? { ...Object.fromEntries((_ || "").split(" ").filter(Boolean).map((k) => ["entity_" + k, "$" + k])), ...r } : null;
};
window.applianceDeviceWrap = (tag, cls) => {
  if (/-editor$/.test(tag)) { if (cls && cls.prototype && cls.prototype._draw) deviceEditor(cls.prototype); return; }
  const rules = dvOwn(cls), P = cls && cls.prototype;
  if (!rules || !P || Object.prototype.hasOwnProperty.call(P, "_dvWrapped")) return;
  let o = P, d;
  while (o && !(d = Object.getOwnPropertyDescriptor(o, "hass"))) o = Object.getPrototypeOf(o);
  if (!d || !d.set) return;
  const setConfig = P.setConfig, form = cls.getConfigForm;
  const rulesFor = typeof cls.deviceRules === "function" ? (c) => dvOwn(cls, c) : () => rules;
  P._dvWrapped = true;
  if (form) cls.getConfigForm = function () { return deviceForm(form.call(this), rules); };
  P.setConfig = function (c) {
    if (this._dvOn) return setConfig.call(this, c); // a card that extends another one: already completed
    this._dvIn = c; this._dv = deviceFill(rulesFor(c), c, this._hass || dvPage()); this._dvOn = true;
    try { setConfig.call(this, this._dv.cfg); } finally { this._dvOn = false; }
  };
  Object.defineProperty(P, "hass", { ...d, set(h) {
    if (deviceStale(this._dv, h)) {
      const n = deviceFill(rulesFor(this._dvIn), this._dvIn, h), same = JSON.stringify(n.cfg) === JSON.stringify(this._dv.cfg);
      this._dv = n;
      if (!same) { this._dvOn = true; try { setConfig.call(this, n.cfg); } finally { this._dvOn = false; } }
    }
    d.set.call(this, h);
  } });
};
// for the tests: the searches of a card, and what they give
window.applianceDeviceRules = (tag, cls) => { const k = Object.keys(DEF).find((x) => `appliance-${x.replace(/_/g, "-")}-card` === tag); return k ? deviceRules(k) : dvOwn(cls); };
window.applianceDeviceFill = (rules, cfg, hass) => deviceFill(rules, cfg, hass).cfg;
window.applianceDeviceParse = dvParse;
