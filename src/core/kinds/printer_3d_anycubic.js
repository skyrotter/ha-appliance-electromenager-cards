/* Anycubic printers: every state of the integrations anycubic (chrisfore/anycubic_ha_local), anycubic_cloud (Nino6689/hass-anycubic, WaresWichall), of the readers for the Kobra X and of those for the Photon resin printers (anycubic_wifi, anycubic_photon, anycubic_photon_p1, anycubic_m7pro), as [state of the card, stage, word on the screen].
   Only used for a drawn Anycubic model or an entity of these integrations: other makes keep the rules of compute.js, and so do the words of Moonraker (printers with Rinkhals). */
const AC_STATE = Object.fromEntries(Object.entries({
  "idle": "idle available free stop", "busy work": "busy", "busy home MOVE": "moving", "busy what ?": "unknown", "busy link ONLINE": "online", "busy init INIT": "init", "busy dry DRY": "drying",
  "heating receive FILE": "downloading", "heating work SLICE": "slicing", "heating check": "checking monitoring", "heating": "preheating", "heating level": "auto_leveling levelling leveling",
  "self_test shake": "vibrating", "self_test flow FLOW": "flow_calibrating", "printing": "printing print", "printing resume": "resuming", "printing recover": "resumed",
  "paused pausing": "pausing", "paused": "paused pause", "stopped stopping": "stopping", "stopped": "stopped stoped canceled cancelled", "finished": "finished completed complete finish", "failed": "failed error",
}).flatMap(([k, v]) => v.split(" ").map((s) => { const [status, stage = "", lcd = ""] = k.split(" "); return [s, { status, stage, lcd }]; })));
const AC_PLATFORMS = ["anycubic", "anycubic_cloud", "anycubic_lan", "anycubic_kobrax", "anycubic_wifi", "anycubic_photon", "anycubic_photon_p1", "anycubic_m7pro"];
const acOn = (hass, c) => !!acModel(c.model) || !!(hass.entities && hass.entities[c.entity] && AC_PLATFORMS.includes(hass.entities[c.entity].platform));
// the filament unit of Anycubic is the ACE: its name replaces "AMS" in the labels, also next to the photo of the Kobra X; other makes keep theirs
const acMake = (m) => !!acModel(m) || /^\s*(anycubic|kobra ?x)/i.test(String(m || "")), acWord = (t) => t.replace(/\bAMS\b/g, "ACE");
// how much a state says, when `entity` and `stage` are the two sensors of anycubic_cloud (state of the printer, state of the job): the job keeps its last result until the next one
const acRank = (x) => (["unknown", "online"].includes(x.v) ? 0 : x.status === "idle" ? 1 : ["finished", "failed", "stopped"].includes(x.status) && !x.stage ? 2 : x.v === "busy" ? 3 : x.v === "moving" ? 4 : 5);
const acState = (hass, c) => {
  if (!acOn(hass, c)) return null;
  const all = [c.entity, c.stage].map((id) => ({ id, v: String((id && hass.states[id] && hass.states[id].state) ?? "").trim().toLowerCase() })).filter((x) => AC_STATE[x.v]).map((x) => ({ ...x, ...AC_STATE[x.v] }));
  if (!all.length) return null;
  const r = all.reduce((a, b) => (acRank(b) > acRank(a) ? b : a));
  return { status: r.status, stage: r.stage, lcd: r.lcd, st: r.stage ? hass.states[r.id] : null };
};
// a printer with its own table of states
const p3Own = (hass, c) => egOn(hass, c) || acOn(hass, c);
/* ACE: the colour is in an attribute of the slot; "Unknown" is a spool without a tag, "Empty" none. The slot in use is a number from 1 in one sensor per unit ("None" when there is none) */
const acSlots = (hass, c, m) => {
  if (!acOn(hass, c)) return;
  const on = p3List(c.ams_active), units = on.length && on.length * 4 <= Math.max(4, m.ams.length) && on.every((id) => domainOf(id) === "sensor");
  m.ams.forEach((x, i) => {
    const st = hass.states[x.id] || {}, a = st.attributes || {}, h = [a.color, a.color_hex].map((v) => (typeof v === "string" ? v.trim().match(/^#?([0-9a-f]{6})([0-9a-f]{2})?$/i) : null)).find(Boolean);
    if (h) x.color = `#${h[1]}`;
    if (st.state === "Unknown") { x.empty = false; x.type = "?"; }
    if (units) x.active = !x.empty && Number((hass.states[on[Math.floor(i / 4)]] || {}).state) === (i % 4) + 1 + (on.length === 1 ? Math.floor(i / 4) * 4 : 0);
  });
};
