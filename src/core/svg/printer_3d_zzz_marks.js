/* Round marks in the corners, for the options that a drawing has no place for. Every printer model gets them, photos included, and only when one of these options is set.
   The stage mark: one symbol per kind of stage (see P3_STAGE in kinds/printer_3d.js), drawn 16 wide around 0, 0 */
const PD_ICON = {
  level: "M-6 4H6M-6 4V1M0 4V1M6 4V1M0 -6V-1M-2.5 -3.5L0 -1L2.5 -3.5", scan: "M-7 0Q0 -7 7 0Q0 7 -7 0ZM0 -2.2A2.2 2.2 0 1 0 .01 -2.2", check: "M-5 -5H5V5H-5ZM-2.6 0L-.6 2.2L3 -2.4",
  bed: "M-6 5H6M-4 2q-1.6 -2 0 -4t0 -4M0 2q-1.6 -2 0 -4t0 -4M4 2q-1.6 -2 0 -4t0 -4", nozzle: "M-4 -6H4V-1L1 3H-1L-4 -1ZM0 5V6.5M-3.5 4.5L-4.5 6M3.5 4.5L4.5 6", chamber: "M-6 -6H6V6H-6ZM-2 3.5q-1.6 -2 0 -3.6t0 -3.6M2 3.5q-1.6 -2 0 -3.6t0 -3.6",
  cool: "M0 -6.5V6.5M-5.6 -3.2L5.6 3.2M-5.6 3.2L5.6 -3.2", purify: "M-6 -3H2Q5 -3 5 -5M-6 0H5M-6 3H2Q5 3 5 5", home: "M-6 0L0 -6L6 0M-4 -1V5.5H4V-1", shake: "M-7 0L-4.5 -4L-1.5 4L1.5 -4L4.5 4L7 0",
  change: "M-6 -2H4L1.5 -4.5M6 2H-4L-1.5 4.5", load: "M0 -6V3M-4 -1L0 3L4 -1M-5 6H5", unload: "M0 3V-6M-4 -2L0 -6L4 -2M-5 6H5", clean: "M-6 5H6M-3 -6L3 0M-4.5 1.5L1.5 -4.5M-3 2V5M0 1V5M3 2V5", flow: "M-6 -4H6M-6 0H3M-6 4H0", calib: "M0 -7V-3M0 3V7M-7 0H-3M3 0H7M0 -4.2A4.2 4.2 0 1 0 .01 -4.2",
  tag: "M-6 -4H2L6 0L2 4H-6ZM-3 -.8A.8 .8 0 1 0 -2.99 -.8", work: "M0 -3A3 3 0 1 0 .01 -3M0 -6.5V-4.5M0 4.5V6.5M-6.5 0H-4.5M4.5 0H6.5M-4.6 -4.6L-3.2 -3.2M4.6 4.6L3.2 3.2M4.6 -4.6L3.2 -3.2M-4.6 4.6L-3.2 3.2", what: "M-2.8 -3A2.9 2.9 0 1 1 1.4 -.4Q0 .4 0 2M0 4.8V5.2",
  pause: "M-2.6 -5V5M2.6 -5V5", fault: "M0 -6V1.5M0 5V5.4", runout: "M0 -5.5A5.5 5.5 0 1 0 .01 -5.5M0 -1.6A1.6 1.6 0 1 0 .01 -1.6M-6.5 6.5L6.5 -6.5", cover: "M-5 -6H3V2H-5ZM-1 6H6M6 6L3.5 3.5M6 6L3.5 8", ntemp: "M-6 -5H0V-1L-2 2H-4L-6 -1ZM4 -6V2M4 6V6.4", btemp: "M-6 4H1M-4.5 1q-1.4 -1.7 0 -3.4t0 -3.4M-1 1q-1.4 -1.7 0 -3.4t0 -3.4M5 -6V2M5 6V6.4",
  skip: "M-6 5H-2V1H2M4 -3H7V-6M-1 -3L3 -7M-1 -7L3 -3", ams: "M-6 5V-2Q-6 -5 -3 -5H3Q6 -5 6 -2V5ZM-2.5 -2L2.5 3M2.5 -2L-2.5 3", hfan: "M0 0Q0 -6 4 -5Q4 -1 0 0Q6 0 5 4Q1 4 0 0Q0 6 -4 5Q-4 1 0 0Q-6 0 -5 -4Q-1 -4 0 0M-7 7L7 -7", ctemp: "M-6 -6H1V6H-6ZM-2.5 3q-1.4 -1.7 0 -3.2t0 -3.2M5 -6V2M5 6V6.4", blob: "M-3 -6H3V-3L1 -1H-1L-3 -3ZM-5 5Q-6 0 0 1Q6 0 5 5Q0 7.5 -5 5", cutter: "M-5 -6L4 4M5 -6L-4 4M-5 3.2A1.8 1.8 0 1 0 -4.99 3.2M5 3.2A1.8 1.8 0 1 0 5.01 3.2", layer: "M-6 5H6M-5 2H-1M2 1L5 -2M2 -2L5 1", clog: "M-4 -6H4V-1L1 3H-1L-4 -1ZM-2.5 7L2.5 4M-2.5 4L2.5 7",
  // Elegoo: file being checked or received, plate going down or up, curing light, heaters being tuned, print going on again, on its way to a pause or a stop, filament stuck
  file: "M-5 -6.5H1.5L5 -3V6.5H-5ZM-2.6 1.4L-.6 3.4L3 -1.2", receive: "M-5 -6.5H1.5L5 -3V6.5H-5ZM0 -3V3.6M-2.4 1.4L0 3.8L2.4 1.4", down: "M-6 6H6M0 -6.5V2.5M-3.4 -.8L0 2.6L3.4 -.8", up: "M-6 6H6M0 3V-6M-3.4 -2.6L0 -6L3.4 -2.6", expose: "M-4 -6H4M0 -3.4V-1M-3.6 -3L-4.8 -.8M3.6 -3L4.8 -.8M-6 2H6V5H-6Z", pid: "M-6.5 1Q-5 -7 -3 0T0 0T3 0T6.5 0M-6 6H6",
  recover: "M5 -3.6A6 6 0 1 0 6 1.4M5.6 -7V-3.2H1.8", resume: "M-3.4 -5.4L5.4 0L-3.4 5.4Z", pausing: "M-5.6 -4.6V4.6M-1.6 -4.6V4.6M2.4 0H2.5M6 0H6.1", stopping: "M-6 -4.4H1.6V4.4H-6ZM4.4 0H4.5M7 0H7.1", jam: "M0 3V-6M-4 -2L0 -6L4 -2M-5 6.4L5 1.6M-5 1.6L5 6.4",
  init: "M0 -6.8V-.6M-3.9 -4.6A6 6 0 1 0 3.9 -4.6", dry: "M-6 6H6M-4 3q-1.8 -2.2 0 -4.6t0 -4.6M0 3q-1.8 -2.2 0 -4.6t0 -4.6M4 3q-1.8 -2.2 0 -4.6t0 -4.6", link: "M-6.4 -1.6Q0 -8 6.4 -1.6M-3.6 1.6Q0 -2 3.6 1.6M0 5V5.3", // Anycubic: starting up, spools being dried, connected but state not sent yet
};
let pdMarkTop = 0; // for a low, wide drawing, whose free corners are the upper ones: the marks are mirrored, y becomes pdMarkTop - y, at most 128 to stay in the picture
const pdMark = (cls, x, y, body, r = 9) => `<g class="pd-m pd-m-${cls}" transform="translate(${x} ${pdMarkTop ? Math.min(pdMarkTop - y, 128) : y})"><circle class="pd-mc" r="${r}"/>${body}</g>`;
const pdMarks = (c, drawn) => {
  if (!c) return "";
  pdMarkTop = !drawn || !/\bbf-arm\b/.test(drawn) || /\bac-low\b/.test(drawn) ? 0 : /\bbf-wide\b/.test(drawn) ? 180 : 140;
  const u = drawn && /class="pd-hum"/.test(drawn), dry = drawn && /class="pd-dry"/.test(drawn), door = drawn && /class="pd-open"/.test(drawn), lid = drawn && /class="pd-lid"/.test(drawn), g = [];
  if (c.stage || c.filament_status || egModel(c.model) || acModel(c.model)) g.push(pdMark("stage", 11, 125, Object.keys(PD_ICON).map((k) => `<path class="ic-${k}" d="${PD_ICON[k]}"/>`).join(""), 10));
  if (c.door && !door) g.push(pdMark("door", 11, 103, `<path d="M-4 6V-6H4V6M-6 6H6M-4 -6L1 -4V8L-4 6"/>`));
  if (c.top_cover && !lid) g.push(pdMark("lid", 11, 83, `<path d="M-6 1H6V6H-6ZM-6 -1L5 -6"/>`));
  if (c.print_error || rsModel(c.model)) g.push(pdMark("err", 109, 125, `<path d="M0 -6.5L6.8 5H-6.8ZM0 -2.4V1.4M0 3.2V3.4"/>`, 10));
  if (c.hms) g.push(pdMark("hms", 109, 104, `<path d="M-5.5 -5H5.5V3H0L-3 6V3H-5.5ZM0 -3V-.4M0 1.1V1.3"/>`));
  if (c.online || c.stage || (drawn && /p3-bl/.test(drawn))) g.push(pdMark("net", 109, 125, `<path d="M-6 -2Q0 -7.5 6 -2M-3.4 1Q0 -2 3.4 1M0 4V4.2M-6 5L6 -6"/>`, 10));
  if (c.bed_light && !(drawn && /pd-bedl/.test(drawn))) g.push(pdMark("bedl", 11, 63, `<path d="M-6 4H6M-4 1L-5.5 -3M0 1V-4M4 1L5.5 -3"/>`));
  if (c.ams_humidity && !u) g.push(pdMark("hum", 109, 12, pdHum(0, .6, .72)));
  if (c.ams_drying && !dry) g.push(pdMark("dry", 109, 32, `<path d="M-4 5q-1.8 -2.5 0 -5t0 -5M0 5q-1.8 -2.5 0 -5t0 -5M4 5q-1.8 -2.5 0 -5t0 -5"/>`));
  if (c.fans && c.fans.length && !(drawn && /pd-fan/.test(drawn))) g.push(pdMark("fan", 11, 12, pdFan(0, 0, 0, 6.6)));
  return g.length ? `<g class="pd-marks">${g.join("")}</g>` : "";
};
const P3D_BEFORE_MARKS = SVG.printer_3d;
SVG.printer_3d = (c) => { const d = P3D_BEFORE_MARKS(c); return d + pdMarks(c, d); };
