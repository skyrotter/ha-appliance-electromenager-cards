/* Elegoo printers: every value of `print_status` and `current_status` of the elegoo_printer integration (2.18.0), as [state of the card, stage of the job].
   Only used for a drawn Elegoo model or an entity of that integration: other makes keep the rules of compute.js, and so do the values of Moonraker (Neptune 4). */
const EG_STATE = Object.fromEntries(Object.entries({
  "ready": "idle", "printing": "printing print_started", "paused": "paused", "stopped": "stopped", "finished": "complete", "failed": "error", "heating": "preheating",
  // the firmware of the Centauri Carbon stays on one of these for the rest of the print: they are a print, not its end
  "printing past": "auto_leveling_completed preheating_completed homing_completed resonance_testing_completed",
  "printing down": "dropping", "printing up": "lifting", "printing recover": "recovery printing_recovery", "printing resume": "resuming",
  "paused pausing": "pausing", "stopped stopping": "stopping", "paused unload": "filament_unload_paused", "attention jam": "filament_unload_abnormal",
  "heating home": "homing", "heating level": "leveling", "heating check": "printers_checking", "heating file": "file_checking", "heating load": "loading auto_feeding", "heating unload": "filament_unloading", "heating change": "loading_unloading",
  "self_test shake": "resonance_testing input_shaping", "self_test pid": "pid_tuning", "self_test expose": "exposure_testing", "self_test check": "devices_testing",
  "busy receive": "file_transferring", "busy what": "unrecognized",
}).flatMap(([k, v]) => v.split(" ").map((s) => { const [status, stage = ""] = k.split(" "); return [s, { status, stage }]; })));
// text on the screen of the drawing
const EG_LCD = { home: "HOME", level: "LEVEL", check: "CHECK", file: "FILE", receive: "FILE", load: "LOAD", unload: "UNLOAD", change: "SWAP", shake: "SHAKE", pid: "PID", expose: "UV", recover: "RESUME", resume: "RESUME", pausing: "PAUSE", stopping: "STOP", jam: "JAM", what: "?" };
const egPlatform = (hass, id) => !!(hass.entities && hass.entities[id] && hass.entities[id].platform === "elegoo_printer");
const egOn = (hass, c) => !!egModel(c.model) || egPlatform(hass, c.entity);
// name of a value as the integration translates it, or the bare value made readable
const egWords = (hass, st) => stateText(hass, st).replace(/_/g, " ").replace(/^./, (x) => x.toUpperCase());
/* `entity` is one of the two sensors and `stage` may be the other, in any order: the one that says more wins. pct: progress, null when not known */
const egState = (hass, c, pct) => {
  if (!egOn(hass, c)) return null;
  const all = [c.entity, c.stage].map((id) => ({ id, v: String((id && hass.states[id] && hass.states[id].state) ?? "").trim().toLowerCase() })).filter((x) => EG_STATE[x.v]).map((x) => ({ ...x, ...EG_STATE[x.v] }));
  if (!all.length) return null;
  const is = (...l) => all.find((x) => l.includes(x.v)), by = (f) => all.find(f), going = pct > 0 && pct < 100;
  const past = by((x) => x.stage === "past"), print = by((x) => x.status === "printing" && !x.stage), done = is("complete", "stopped"), sent = is("file_transferring");
  const busy = by((x) => x.stage && !["past", "what", "receive"].includes(x.stage)) || is("paused", "preheating");
  let r = is("error") || is("stopping");
  if (!r && busy) { r = busy; const p = is("paused", "pausing"), o = by((x) => x !== p && x.stage && !["past", "what", "receive"].includes(x.stage)); if (p && o) r = { ...o, status: "paused" }; } // filament changed during a pause
  // at rest according to one, printing according to the other: a new print has begun when there is progress
  if (!r && done) r = print && going ? print : is("complete") || done;
  if (!r) r = past && is("idle") ? is("idle") : print || past || sent || is("idle") || (going ? { status: "printing", stage: "" } : is("unrecognized"));
  if (r.stage === "past") r = { status: "printing", stage: "" };
  return { status: r.status, stage: r.stage, st: r.stage && r.id ? hass.states[r.id] : null }; // st: its translated name goes in the status line
};
/* CANVAS: one colour sensor per slot (`ams_colors`), one sensor with the number of the slot in use ("00" to "03") in `ams_active`, and "enabled: false" on an empty slot */
const egSlots = (hass, c, m) => {
  const col = p3List(c.ams_colors), on = p3List(c.ams_active), one = on.length === 1 && domainOf(on[0]) === "sensor" ? String((hass.states[on[0]] || {}).state).trim() : "";
  m.ams.forEach((x, i) => {
    const h = String((col[i] && hass.states[col[i]] && hass.states[col[i]].state) || "").trim().match(/^#?([0-9a-f]{6})([0-9a-f]{2})?$/i);
    if (h) x.color = `#${h[1]}`;
    if (egOn(hass, c) && ((hass.states[x.id] || {}).attributes || {}).enabled === false) x.empty = true;
    if (/^\d+$/.test(one)) x.active = !x.empty && Number(one) === i;
  });
};
