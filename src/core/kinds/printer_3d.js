/* 3D printer: what an integration reports next to the print state (stage, door, errors, fans, AMS air). Values are those of ha-bambulab 3.0.2.
   The looks are in the drawings (svg/printer_3d_zz_a_stages.js, printer_3d_zzz_marks.js) and in printer-3d.css, by class. */
// kind of stage: [what the drawing does, sensor values]. "fault" stages stop the printer: each has its own symbol, on a red mark
const P3_STAGE = {
  level: "auto_bed_leveling bed_level_high_temperature bed_level_phase_1 bed_level_phase_2 measuring_surface measuring_rotary_attachment",
  scan: "scanning_bed_surface inspecting_first_layer calibrating_micro_lidar identifying_build_plate_type build_plate_alignment_detection heatbed_surface_foreign_object_detection heatbed_underside_foreign_object_detection check_plaform check_material check_material_position",
  check: "check_quick_release check_door_and_cover hotend_type_detection hotend_pick_place_test check_birdeye_camera_position self_check",
  bed: "heatbed_preheating heatbed_stabilizing waiting_for_heatbed_temperature thermal_preconditioning",
  nozzle: "heating_hotend checking_extruder_temperature preparing_hotend heating_nozzle",
  chamber: "heating_chamber waiting_chamber_temperature_equalize",
  cool: "cooling_chamber heated_bedcooling cooling_nozzle",
  purify: "purifying_chamber_air",
  home: "homing_toolhead homing_blade_holder moving_toolhead_above_purge_chute moving_toolhead_to_center_of_heatbed checking_position",
  shake: "sweeping_xy_mech_mode calibrating_motor_noise motor_noise_showoff",
  change: "changing_filament preparing_ams cutting_filament", load: "filament_loading pushing_new_filament", unload: "filament_unloading pulling_back_filament cold_pull",
  clean: "cleaning_nozzle_tip purging_old_filament",
  flow: "calibrating_extrusion calibrating_extrusion_flow print_calibration_lines pre_extrusion_before_printing calibrating_detection_nozzle_clumping",
  calib: "check_absolute_accuracy_before_calibration absolute_accuracy_calibration check_absolute_accuracy_after_calibration calibrate_nozzle_offset laser_calibration calibrate_birdeye_camera calibrating_live_view_camera calibrating_cutter_model_offset calibrating_camera_offset calibrating_blade_holder_position calibration",
  tag: "rfid_identifying", what: "unknown", pause: "paused_user paused_user_gcode m400_pause",
  runout: "paused_filament_runout", cover: "paused_front_cover_falling", ntemp: "paused_nozzle_temperature_malfunction", btemp: "paused_heat_bed_temperature_malfunction", skip: "paused_skipped_step", ams: "paused_ams_lost", hfan: "paused_low_fan_speed_heat_break",
  ctemp: "paused_chamber_temperature_control_error", blob: "paused_nozzle_filament_covered_detected", cutter: "paused_cutter_error", layer: "paused_first_layer_error", clog: "paused_nozzle_clog",
  // nothing to add to the print state
  "": "idle printing active_arc_fitting filament_loaded offline unavailable",
};
const P3_KIND = Object.fromEntries(Object.entries(P3_STAGE).flatMap(([k, v]) => v.split(" ").map((s) => [s, k])));
const P3_FAULT = ["runout", "cover", "ntemp", "btemp", "skip", "ams", "hfan", "ctemp", "blob", "cutter", "layer", "clog", "fault", "jam"];
const p3Stage = (st) => { const s = String(st ? st.state : "").trim().toLowerCase(); return P3_KIND[s] ?? (!s ? "" : /^paus/.test(s) ? "fault" : "work"); };
const P3_LISTS = ["fans", "ams_active", "ams_humidity", "ams_temperature", "ams_drying", "ams_drying_time", "ams_colors"], P3_ONE = ["stage", "filament_status", "top_cover", "print_error", "hms", "online", "bed_light", "ams_connected", "release_film", "release_film_max", "vat_target", "vat_heating"];
const p3List = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter((i) => typeof i === "string" && i);
const p3Ids = (c) => [...P3_ONE, ...P3_LISTS].flatMap((k) => p3List(c[k]));
// which fan is it: translation_key of the integration, else the entity id, else its place in the list
const P3_FANS = [["aux2", /right_aux|aux(iliary)?_?(fan_?)?2|second/], ["aux", /aux/], ["exhaust", /exhaust|chamber/], ["hotend", /heat_?break|hot_?end/], ["part", /part|cooling|print_fan|fan_print/]];
const P3_FANS_EG = [["part", /model_?fan/], ["exhaust", /box_?fan|enclosure|purif/], ...P3_FANS];
// spools or tools whose sensors only give the material (PrusaLink, Prusa Connect): `ams_active` says which one is in use, in the order of `ams`, and `filament_color` may list one colour each
const p3Colors = (c) => String(c.filament_color || "").split(/,(?![^(]*\))/).map((x) => x.trim());
const p3Slots = (hass, c, m) => {
  const on = p3List(c.ams_active), col = p3Colors(c), drawn = prModel(c.model) || p3Own(hass, c);
  egSlots(hass, c, m); acSlots(hass, c, m);
  m.ams.forEach((x, i) => {
    if (drawn && /^-+$/.test(x.type)) x.empty = true;
    if (!x.color && (col.length > 1 || drawn)) x.color = col[i] || "#b4bbc2";
    x.plain = drawn && x.pct == null; // no remaining length there: the number of the slot instead
    if (on.length && !x.empty && !x.active) x.active = isOn(hass.states[on[i]]);
  });
};
// resin printers have no nozzle and no bed: `temperature` is that of the UV LED and `bed_temperature` that of the vat
const rsOn = (c) => rsModel(c.model) || !!(c.release_film || c.release_film_max || c.vat_target || c.vat_heating);
const p3Extra = (hass, c, m) => {
  const S = (i) => (i ? hass.states[i] : undefined), bad = (st) => !st || BAD.includes(String(st.state).toLowerCase()), low = (st) => (st ? String(st.state).toLowerCase() : "");
  // the filament sensor says more than "changing filament": it wins when it has something to say
  const none = (prModel(c.model) || p3Own(hass, c)) && low(S(c.stage)) === "unknown", a = m.eg ? m.eg.stage : none ? "" : p3Stage(S(c.stage)), b = p3Stage(S(c.filament_status)), fil = b && b !== "what" && !P3_FAULT.includes(a) && a !== "pause";
  m.offline = (!!c.online && low(S(c.online)) === "off") || low(m.main) === "offline" || low(S(c.stage)) === "offline";
  if (m.offline) { m.status = "off"; m.lights = false; }
  const quiet = m.status === "off" || m.status === "unavailable";
  m.stage = quiet ? "" : fil ? b : a || (b === "what" ? b : ""); m.stageEnt = m.stage ? S(fil || !a ? c.filament_status : c.stage) : null; if (m.eg && !fil && a) { m.stageEnt = null; m.stageText = m.eg.st ? egWords(hass, m.eg.st) : ""; } m.stageFault = P3_FAULT.includes(m.stage);
  m.cover = S(c.top_cover); m.bedLight = !quiet && isOn(S(c.bed_light));
  if (isOn(m.cover)) m.alerts.push("top_cover_open");
  const err = S(c.print_error);
  if (!m.offline && isOn(err)) m.alerts.push("print_error");
  // Elegoo, Anycubic: a sensor with the reason, in its own words
  else if (!m.offline && err && p3Own(hass, c) && !bad(err) && !/^(ok|none|off|normal|(paused|stopped) by user)$/.test(low(err))) { m.alerts.push(egWords(hass, err)); m.egErr = true; }
  m.amsLost = low(S(c.ams_connected)) === "off";
  if (!m.offline && isOn(S(c.hms))) m.alerts.push("hms_error");
  // drawn Prusa printers: no "heating" state there, so a hot nozzle and a warm bed show by themselves (above 50 and 40 °C)
  const warm = (v, u, t) => v != null && toDegC(v, u) > t, bed = S(c.bed_temperature), pru = !quiet && (prModel(c.model) || egModel(c.model) || acModel(c.model));
  m.hotNozzle = pru && warm(m.tempVal, m.tempUnit, 50); m.hotBed = pru && warm(num(bed), (bed && bed.attributes.unit_of_measurement) || m.tempUnit, 40);
  // resin printers: a warm vat, and the use of the release film against its limit (low from 80 %). No light of their own unless a sensor says so
  if (rsModel(c.model) && !c.light) m.lights = false;
  m.vatHeat = !quiet && isOn(S(c.vat_heating));
  const film = num(S(c.release_film)), top = num(S(c.release_film_max));
  m.film = film == null || !(top > 0) || quiet ? "" : film >= top ? "worn" : film >= top * .8 ? "low" : "ok";
  if (m.film === "worn") m.alerts.push("film_worn");
  const free = ["part", "aux", "aux2", "exhaust", "hotend"];
  m.fans = p3List(c.fans).map((id) => {
    const st = S(id), e = hass.entities && hass.entities[id], role = ((p3Own(hass, c) ? P3_FANS_EG : P3_FANS).find(([, rx]) => rx.test(`${(e && e.translation_key) || ""} ${id.split(".")[1]}`)) || [])[0];
    const sw = domainOf(id) === "switch", v = bad(st) ? null : sw || domainOf(id) === "fan" ? (isOn(st) ? Number(st.attributes.percentage ?? 100) : 0) : num(st);
    return { id, role: free.includes(role) ? free.splice(free.indexOf(role), 1)[0] : null, v, sw, pur: sw && /purif/.test(id), u: (domainOf(id) !== "fan" && st && /rpm/i.test(String(st.attributes.unit_of_measurement)) && "RPM") || "%", on: !quiet && v > 0 };
  });
  m.fans.forEach((f) => { if (!f.role) f.role = free.shift(); });
  // air of the spools, one value per unit; the drawing shows the most humid one. Index: 1 (dry) to 5 (wet); %: by steps of 10 from 20
  m.amsHum = p3List(c.ams_humidity).map((id) => { const st = S(id), v = num(st), pct = v != null && (v > 5 || String(st.attributes.unit_of_measurement || "") === "%"); return { id, v, pct, lv: v == null ? null : pct ? Math.max(1, Math.min(5, Math.floor(v / 10))) : Math.max(1, Math.min(5, Math.round(v))) }; });
  m.humLv = Math.max(0, ...m.amsHum.map((h) => h.lv || 0));
  if (m.humLv > 3 && !quiet) m.alerts.push("ams_humid");
  m.amsDry = !quiet && p3List(c.ams_drying).some((id) => isOn(S(id))) || m.stage === "dry";
};
const p3Classes = (m) => [m.offline ? "is-offline" : "", m.stage ? `sg-on sg-${m.stage}` : "", m.stageFault ? "sg-bad" : "", isOn(m.cover) ? "lid-open" : "", m.bedLight ? "bedlight-on" : "", m.alerts.includes("print_error") || m.egErr ? "p3-err" : "", m.alerts.includes("hms_error") ? "p3-hms" : "", m.humLv ? `hum-${m.humLv}` : "", m.amsDry ? "ams-dry" : "", m.amsLost ? "ams-lost" : "", m.hotNozzle ? "hot-nozzle" : "", m.hotBed ? "hot-bed" : "", m.vatHeat ? "vat-heat" : "", m.film ? `film-${m.film}` : ""].filter(Boolean).join(" ");
const p3Fans = (sr, m) => {
  const N = { part: "1", aux: "2", aux2: "3", exhaust: "4", hotend: "5" };
  sr.querySelectorAll(".pd-fan").forEach((g) => { const r = g.dataset.fan, on = r === "0" ? m.fans.some((f) => f.on) : m.fans.some((f) => f.on && N[f.role] === r); g.classList.toggle("on", on); });
  sr.querySelectorAll(".pd-m-stage > path").forEach((p) => p.classList.toggle("on", p.classList.contains(`ic-${m.stage}`)));
  const mk = sr.querySelector(".pd-m-fan"); if (mk) mk.classList.toggle("on", m.fans.some((f) => f.on));
};
