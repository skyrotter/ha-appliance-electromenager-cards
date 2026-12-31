/* Vehicle card — custom:appliance-vehicle-card
 * One car seen from the left side and, below at the same scale, from above: doors, bonnet, tailgate, windows, sunroof, flaps, tires,
 * lights, fluids, lock, charging, battery and fuel level, range, service. Works for electric, plug-in hybrid and combustion cars.
 *
 * Three separate parts, so that adding a make does not touch the others:
 *  - src/assets/vehicle-models-<make>.json: the shapes of the models (metres, measured from the front bumper and the ground) and the paints;
 *  - src/assets/vehicle-map-<make>.json: for an integration, card option -> domain + translation_keys (first match wins; `dc:x` looks for
 *    a device_class when the integration gives no key), and the words of the integration translated into the card's own states;
 *  - this file: draws any shape, reads the states. A new make = its two files + one line in MODELS and MAPS.
 *
 * Layers: whatever can change is a <g data-l="…"> shown or hidden by _draw(). The car itself, the view and the layout never change.
 */
(() => {
  const TAG = 'appliance-vehicle-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n vehicle*/{};
  const MODELS = [/*@asset vehicle-models-volvo*/{}];
  const MAPS = [/*@asset vehicle-map-volvo*/{}];

  /* ---- models: a variant (`base`) takes everything it does not redefine from another model of its make ---- */
  const CARS = {}, PAINTS = {};
  for (const m of MODELS) {
    Object.assign(PAINTS, m.paints);
    for (const [k, v] of Object.entries(m.models)) {
      const c = CARS[k] = { ...(v.base ? m.models[v.base] : {}), ...v, make: m.make }, up = (p) => (typeof p[0] === 'number' ? [p[0], +(p[1] + v.lift).toFixed(3), ...p.slice(2)] : p.map(up));
      if (v.lift) { for (const q of ['o', 'gb', 'gt', 'cowl', 'lid0', 'head', 'tail']) c[q] = up(c[q]); c.g = { ...c.g, h: up(c.g.h), y: c.g.y + v.lift }; } // raised version (Cross Country)
    }
  }
  const DOMAINS = MAPS.map((m) => m.domain);
  const OPTIONS = {}; // card option -> domains accepted in the editor
  for (const m of MAPS) for (const [k, [d]] of Object.entries(m.options)) (OPTIONS[k] = OPTIONS[k] || []).includes(d) || OPTIONS[k].push(d);
  // options no integration of MAPS fills yet: they work when set by hand
  Object.assign(OPTIONS, { entity_driving: ['binary_sensor', 'sensor'], entity_climate: ['climate', 'binary_sensor', 'switch', 'sensor'], entity_charge_flap: ['binary_sensor', 'cover'] });
  const BUTTONS = ['lock', 'unlock', 'climate_start', 'climate_stop', 'engine_start', 'engine_stop', 'flash', 'honk', 'honk_flash', 'lock_reduced'];
  const GUARDED = ['unlock', 'engine_start']; // two taps
  const POWER = ['electric', 'plug_in_hybrid', 'combustion'];
  const CORNERS = ['fl', 'fr', 'rl', 'rr'];
  const FLUIDS = ['brake_fluid', 'oil', 'coolant', 'washer_fluid'];
  const BULBS = Object.keys(OPTIONS).filter((k) => k.startsWith('entity_bulb_')).map((k) => k.slice(12));
  const PARTS = [...CORNERS.map((c) => `door_${c}`), ...CORNERS.map((c) => `window_${c}`), 'hood', 'tailgate', 'sunroof', 'tank_lid', 'charge_flap', ...CORNERS.map((c) => `tire_${c}`)];
  const OPEN_RE = /^(on|open|opening|closing|true|ajar|unlocked)$/, NA_RE = /^(unavailable|unknown|none|)$/;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* ---- geometry ---- */
  const VW = 460, VH = 478, K = 64, GY = 168, PY = 290; // view, units per metre, ground of the side view, axis of the top view
  const f1 = (n) => +n.toFixed(1);
  // closed or open line through points [x, y, radius] with rounded corners
  const line = (pts, close = true) => {
    const n = pts.length, at = (i) => pts[(i + n) % n], cut = (p, q, r) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, t = Math.min(r || 0, d / 2) / d; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; };
    let s = '';
    pts.forEach((p, i) => {
      if (!close && (i === 0 || i === n - 1)) { s += `${i ? 'L' : 'M'}${f1(p[0])} ${f1(p[1])}`; return; }
      const a = cut(p, at(i - 1), p[2]), b = cut(p, at(i + 1), p[2]);
      s += `${i ? 'L' : 'M'}${f1(a[0])} ${f1(a[1])}${p[2] ? `Q${f1(p[0])} ${f1(p[1])} ${f1(b[0])} ${f1(b[1])}` : ''}`;
    });
    return s + (close ? 'Z' : '');
  };
  // part of a polygon between two vertical lines
  const clipX = (poly, x0, x1) => {
    const half = (pts, inside, x) => pts.flatMap((p, i) => {
      const q = pts[(i + 1) % pts.length], a = inside(p[0]), b = inside(q[0]);
      const mid = a !== b ? [[x, p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])]] : [];
      return a ? [p, ...mid] : mid;
    });
    return half(half(poly, (x) => x >= x0, x0), (x) => x <= x1, x1);
  };
  const at = (pts, x) => { // height of a line of points at x
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, x - a[0]) / (b[0] - a[0] || 1); }
    return pts[pts.length - 1][1];
  };
  // mix a #rrggbb colour with white (t > 0) or black (t < 0)
  const mix = (hex, t) => `#${[1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)).toString(16).padStart(2, '0'); }).join('')}`;
  const L = (name, body, attr = '') => `<g data-l="${name}" style="display:none"${attr}>${body}</g>`;
  const circ = (x, y, r, a) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" ${a}/>`;

  /* ---- signs, all drawn in a 20 × 20 box ---- */
  const S = {
    lock: '<rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="currentColor" stroke-width="2"/>',
    unlock: '<rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M6.5 9V5.5a3.5 3.5 0 0 1 6.8-1.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    plug: '<path d="M7 2v5M13 2v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4.500 7h11v3a5.500 5.500 0 0 1-11 0Z" fill="currentColor"/><path d="M10 15v4" stroke="currentColor" stroke-width="2"/>',
    engine: '<path d="M5 7h3V5h5v2h2l2 2v2h2v4h-2v2h-7l-2-2H5v-2H3v2H1.500V9H3v2h2Z" fill="currentColor"/>',
    climate: '<path d="M10 10C8 6 8 3 10.500 2S14 5 10 10c4-2 7-2 8 .5S15 14 10 10c2 4 2 7-.5 8S6 15 10 10c-4 2-7 2-8-.5S5 6 10 10Z" fill="currentColor"/>',
    tire: '<path d="M4 4C1.500 8 2 13 5 16.500h10c3-3.500 3.500-8.500 1-12.500" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/><path d="M5.500 19v-2M8.500 19v-2M11.500 19v-2M14.500 19v-2" stroke="currentColor" stroke-width="1.500"/><path d="M10 5v5.500" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="13.500" r="1.200" fill="currentColor"/>',
    brake_fluid: '<circle cx="10" cy="10" r="5.600" fill="none" stroke="currentColor" stroke-width="1.700"/><path d="M3.500 4a9 9 0 0 0 0 12M16.500 4a9 9 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M10 7v3.500" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><circle cx="10" cy="12.900" r="1" fill="currentColor"/>',
    oil: '<path d="M1 8.500 4.500 7 7 9h5l5.500-3 1 1.500-5 6.500H6V10.500L4.500 9.500 2 10.500Z" fill="currentColor"/><path d="M8 6.500h4M10 9V6.500" stroke="currentColor" stroke-width="1.600"/><path d="M18.500 11.500c1.200 1.700 1.200 3 0 3s-1.200-1.300 0-3Z" fill="currentColor"/>',
    coolant: '<path d="M9 3a1.500 1.500 0 0 1 3 0v7.500a3 3 0 1 1-3 0Z" fill="currentColor"/><path d="M12 4.500h3M12 7.500h3" stroke="currentColor" stroke-width="1.500"/><path d="M1.500 17.500q2-1.600 4 0t4 0 4 0 4 0M1.500 13q1.800-1.500 4 0M14.500 13q2-1.500 4 0" fill="none" stroke="currentColor" stroke-width="1.500"/>',
    washer_fluid: '<path d="M2 9q8-5 16 0l-3 8H5Z" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round"/><path d="M10 14V7" stroke="currentColor" stroke-width="1.600" stroke-dasharray="2 1.500"/><path d="M10 6Q8 2.500 4.500 3.500M10 6q2-3.500 5.500-2.500" fill="none" stroke="currentColor" stroke-width="1.600" stroke-dasharray="2 1.500"/>',
    service: '<path d="M16.800 4.200 13.900 7.100l-1.800-.4-.4-1.800 2.900-2.900a4.800 4.800 0 0 0-6 6.200L2.200 14.600a2.100 2.100 0 0 0 3 3l6.400-6.400a4.800 4.800 0 0 0 5.200-7Z" fill="currentColor"/>',
    bulb: '<path d="M10 2a5.500 5.500 0 0 0-3 10.100V14h6v-1.900A5.500 5.500 0 0 0 10 2Z" fill="currentColor"/><path d="M7.500 16h5M8.500 18.200h3" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/>',
    fuel: '<path d="M3.500 18V4a1.500 1.500 0 0 1 1.500-1.500h6A1.500 1.500 0 0 1 12.500 4v14Z" fill="currentColor"/><path d="M12.500 9.500H14a1.500 1.500 0 0 1 1.500 1.500v3a1.300 1.300 0 0 0 2.600 0V7.500L15 4.500" fill="none" stroke="currentColor" stroke-width="1.600"/><path d="M5.500 5h5v3.500h-5Z" fill="#12151a"/>',
    bolt: '<path d="M11.500 1.500 4 11.500h5L8 18.500 16 8h-5.200Z" fill="currentColor"/>',
    out: '<path d="M10 17V4M4.500 9 10 3.500 15.500 9" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="10" cy="10" r="7.500" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M10 5.500V10l3.500 2" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    check: '<path d="m3.500 10.500 4.500 4.500 8.500-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    bang: '<path d="M10 3v8.500" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/><circle cx="10" cy="16.300" r="2" fill="currentColor"/>',
    pause: '<path d="M6.500 4v12M13.500 4v12" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/>',
    nopower: '<path d="M11.500 2 5 11h4.500L9 18l6-9h-4.500Z" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M3 3l14 14" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    dots: '<circle cx="4" cy="10" r="2.200" fill="currentColor"/><circle cx="10" cy="10" r="2.200" fill="currentColor"/><circle cx="16" cy="10" r="2.200" fill="currentColor"/>',
    idle: '<circle cx="10" cy="10" r="4" fill="currentColor"/>',
    moon: '<path d="M13 2.500a8 8 0 1 0 5 11.500A7 7 0 0 1 13 2.500Z" fill="currentColor"/><path d="M12.500 3.500h4l-4 4.500h4" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" transform="translate(1.500 1)"/>',
    offline: '<path d="M2 8q8-7 16 0M5 11.500q5-4.200 10 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="15.500" r="1.900" fill="currentColor"/><path d="M3 2.500 17 18" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    download: '<path d="M10 3v9M6 8.500l4 4 4-4M4 16.500h12" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"/>',
    wheel: '<circle cx="10" cy="10" r="7.500" fill="none" stroke="currentColor" stroke-width="2.200"/><circle cx="10" cy="10" r="2.200" fill="currentColor"/><path d="M3 9h5M12 9h5M10 12v5" stroke="currentColor" stroke-width="2.200"/>',
    ask: '<path d="M6 7a4 4 0 1 1 5.500 3.700c-1.200.6-1.500 1.200-1.500 2.300" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><circle cx="10" cy="17" r="1.800" fill="currentColor"/>',
    gone: '<path d="M4 4l12 12M16 4 4 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    low_beam: '<path d="M11 3.500c5 0 7.500 3 7.500 6.500s-2.500 6.500-7.500 6.500Z" fill="currentColor"/><path d="M9 5 2 7M9 8.500l-7 2M9 12l-7 2M9 15.500l-7 2" stroke="currentColor" stroke-width="1.700"/>',
    high_beam: '<path d="M11 3.500c5 0 7.500 3 7.500 6.500s-2.500 6.500-7.500 6.500Z" fill="currentColor"/><path d="M9 4.500H2M9 8.200H2M9 11.800H2M9 15.500H2" stroke="currentColor" stroke-width="1.700"/>',
    drl: '<circle cx="10" cy="10" r="4.500" fill="currentColor"/><path d="M10 1v3M10 16v3M1 10h3M16 10h3M3.600 3.600l2.200 2.200M14.200 14.200l2.200 2.200M16.400 3.600l-2.200 2.200M5.800 14.200l-2.200 2.200" stroke="currentColor" stroke-width="1.700"/>',
    position: '<path d="M8 5.500C4 5.500 2.500 7.500 2.500 10S4 14.500 8 14.500ZM12 5.500c4 0 5.500 2 5.500 4.500s-1.500 4.500-5.500 4.500Z" fill="currentColor"/>',
    turn: '<path d="M1.500 10 9 3.500V7h9v6H9v3.500Z" fill="currentColor"/>',
    brake: '<circle cx="10" cy="10" r="7.500" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="10" r="3.800" fill="currentColor"/>',
    fog: '<path d="M11 3.500c5 0 7.500 3 7.500 6.500s-2.500 6.500-7.500 6.500Z" fill="currentColor"/><path d="M9 5 2 7M9 10l-7 2M9 15l-7 2" stroke="currentColor" stroke-width="1.700"/><path d="M5.500 3q2 3.500 0 7t0 7.500" fill="none" stroke="currentColor" stroke-width="1.500"/>',
    reverse: '<path d="M5 17V3.500h5a3.700 3.700 0 0 1 0 7.500H5M10 11l5 6" fill="none" stroke="currentColor" stroke-width="2.600"/>',
    plate: '<rect x="1.500" y="8" width="17" height="8" rx="1.500" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M4.500 12h2.500M8.800 12h2.500M13 12h2.500" stroke="currentColor" stroke-width="2.200"/><path d="M6 5.500 5 3M10 5V2.500M14 5.500 15 3" stroke="currentColor" stroke-width="1.500"/>',
    side: '<path d="M2 6.500 9 10l-7 3.500ZM18 6.500 11 10l7 3.500Z" fill="currentColor"/>',
    hazard: '<path d="M10 2.500 18.500 17h-17Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 8l4 6.500H6Z" fill="currentColor"/>',
  };
  const sign = (k, x, y, s) => `<g transform="translate(${f1(x - s / 2)} ${f1(y - s / 2)}) scale(${(s / 20).toFixed(3)})">${S[k]}</g>`;
  // round sign on a dark disc, readable on any paint and any theme
  const disc = (k, x, y, r) => `${circ(x, y, r, 'fill="#12151a" stroke="currentColor" stroke-width="1.500"')}${sign(k, x, y, r * 1.25)}`;

  // warning strip: slot -> signs it can show (the first one is the dimmed sign)
  const TELL = ['lock', 'plug', 'engine', 'climate', 'tire', 'brake_fluid', 'oil', 'coolant', 'washer_fluid', 'service', 'bulb', 'fuel'];
  // bulbs: place on the car seen from above [side: front / rear, metres from that end, share of the half width], then the row of its sign beside the car
  const LAMP = {
    turn_fr: ['f', .50, -.92, 0], position_fr: ['f', .36, -.85, 1], drl_right: ['f', .24, -.75, 2], low_beam_right: ['f', .16, -.63, 3], high_beam_right: ['f', .12, -.50, 4], fog_front: ['f', .05, 0, 5],
    high_beam_left: ['f', .12, .50, 6], low_beam_left: ['f', .16, .63, 7], drl_left: ['f', .24, .75, 8], position_fl: ['f', .36, .85, 9], turn_fl: ['f', .50, .92, 10],
    turn_rr: ['r', .30, -.90, 0], position_rr: ['r', .18, -.80, 1], brake_right: ['r', .10, -.66, 2], reverse: ['r', .05, -.40, 3], brake_center: ['r', .62, 0, 4], plate: ['r', .03, 0, 5], fog_rear: ['r', .05, .40, 6],
    brake_left: ['r', .10, .66, 7], position_rl: ['r', .18, .80, 8], turn_rl: ['r', .30, .90, 9],
  };
  const bulbSign = (b) => Object.keys(S).find((k) => b === k || b.startsWith(`${k}_`));

  /* ---- drawing of a car ---- */
  function drawing(m, power, label) {
    const x0 = 48 + (5.09 - m.l) / 2 * K, X = (x) => x0 + x * K, Y = (y) => GY - y * K, h2 = m.w / 2, Z = (z) => PY + z * h2 * K;
    const P = (pts, close = true) => line(pts.map(([x, y, r]) => [X(x), Y(y), (r || 0) * K]), close);
    const Q = (pts, close = true) => line(pts.map(([x, z, r]) => [X(x), Z(z), (r || 0) * K]), close); // top view: z = share of the half width, + = left side of the car
    const fx = m.fo, rx = m.fo + m.wb, wr = m.wr, ar = wr + .055, sill = m.gc + .19;
    const [fa, fb, fc] = m.d, [cx, cy] = m.cowl, [hx, hy] = m.g.h;
    const glass = [...m.gb, ...[...m.gt].reverse()], body = m.o;
    const low = body[body.length - 1], outline = [...body, [rx + ar, m.gc + .05, .03], [fx - ar, m.gc + .04, .03]];
    const beltAt = (x) => at(m.gb, x), topAt = (x) => at(m.gt, x);
    const win = (a, b) => clipX(glass, a, b).map((p) => [p[0], p[1], .03]);
    const wF = win(0, fb - .045), wR = win(fb + .045, fc - .03), wQ = win(fc + .035, 9);
    // doors: metal below the window line + frame around the windows; the rear one is cut by the wheel arch
    const cut = Math.min(fc, rx - ar - .03);
    const frame = m.gt.map(([x, y]) => [x, y + .035]).filter(([x]) => x > m.gt[0][0] && x < fc);
    const doorsP = [[fa + .02, sill, .04], [fa, .62], [fa + .02, m.gb[0][1] - .01, .03], [m.gb[0][0] - .02, m.gb[0][1] + .02], [m.gt[0][0] - .03, m.gt[0][1] + .03], ...frame, [fc, topAt(fc) + .035], [fc, beltAt(fc) - .1], [fc - .01, .84, .1], [cut, .56, .1], [cut, sill, .04]];
    const dF = clipX(doorsP, 0, fb), dR = clipX(doorsP, fb, 9);
    const seg = (a, b) => body.filter(([x]) => x > a && x < b);
    const lid = [[m.lid0[0], m.lid0[1]], ...seg(m.lid0[0] + .02, cx - .02).map(([x, y]) => [x, y, .1]), [cx, cy]];
    const down = (pts, dx, dy) => [...pts].reverse().map(([x, y, r]) => [x + dx, y + dy, r]);
    const gi = body.findIndex(([x]) => x > hx + .01), ge = body.findIndex((p, i) => i > gi && p[1] < m.g.y), gate = [[hx, hy], ...body.slice(gi, ge).map(([x, y, r]) => [x, y, r]), [at2(body, ge, m.g.y), m.g.y]];
    function at2(o, i, y) { const a = o[i - 1], b = o[i]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); }
    const gi2 = m.g.lid ? down(gate, -.10, -.10) : down(gate, -.17, 0);
    const grille = m.face === 'grille', ev = power === 'electric', phev = power === 'plug_in_hybrid', plugIn = ev || phev;
    const portFront = plugIn && (m.port === 'front');
    const px = portFront ? fx + .30 : rx + .36, py = portFront ? cy - .24 : Math.min(beltAt(9) - .16, rx + .36 > m.l - .3 ? .9 : 9);
    const post = portFront ? 21 : VW - 34;

    /* ---- side view ---- */
    const wheel = (x) => `<g class="wh" style="transform-origin:${f1(X(x))}px ${f1(Y(wr))}px">${circ(X(x), Y(wr), wr * K, 'fill="#17191c"')}${circ(X(x), Y(wr), wr * K - 1, 'fill="none" stroke="#33373c" stroke-width="1"')}
      ${circ(X(x), Y(wr), wr * K * .74, 'fill="#1f2327"')}${Array.from({ length: m.wheel }, (_, i) => `<path transform="rotate(${f1(i * 360 / m.wheel)} ${f1(X(x))} ${f1(Y(wr))})" d="M${f1(X(x) - 2.2)} ${f1(Y(wr) - 2)}L${f1(X(x) - 3.6)} ${f1(Y(wr) - wr * K * .7)}h2.700L${f1(X(x))} ${f1(Y(wr) - 5)}l.9-${f1(wr * K * .7 - 5)}h2.700L${f1(X(x) + 2.2)} ${f1(Y(wr) - 2)}Z" fill="url(#ID-rim)"/>`).join('')}
      ${circ(X(x), Y(wr), wr * K * .74, 'fill="none" stroke="url(#ID-rim)" stroke-width="1.600"')}${circ(X(x), Y(wr), 2.700, 'fill="#9aa1a8"')}</g>`;
    const seat = (x, s = 1) => `<path d="${P([[x, sill + .12, .02], [x + .02, sill + .30, .06], [x + .40, sill + .32, .05], [x + .52, beltAt(x + .5) + .02, .08], [x + .58, beltAt(x + .5) + .20 * s, .05], [x + .70, beltAt(x + .5) + .20 * s, .05], [x + .66, beltAt(x + .5) - .02, .06], [x + .54, sill + .12, .04]])}"/>`;
    const xf = fa + .42, xr = Math.min(fb + .25, fc - .75), seats = seat(xf) + seat(xr);
    const handle = (x) => `<path d="M${f1(X(x))} ${f1(Y(beltAt(x) - .115))}h${f1(.17 * K)}" stroke="#000" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><path d="M${f1(X(x))} ${f1(Y(beltAt(x) - .11))}h${f1(.17 * K)}" stroke="var(--vp1)" stroke-width="1.700" stroke-linecap="round"/>`;
    const skin = (d) => `<path d="${d}" fill="url(#ID-pt)"/><path d="${d}" fill="url(#ID-sheen)"/>`;
    const leaf = (d, w, x, a) => `<g class="leaf" style="transform-origin:${f1(X(x))}px ${f1(Y(.8))}px">${skin(P(d))}<path d="${P(w)}" fill="url(#ID-gl)" stroke="#0b0d0f" stroke-width="1"/><path d="${P(d)}" fill="none" stroke="var(--veh-warn)" stroke-width="2"/>${handle(a)}</g>`;
    const hole = (d) => `<path d="${P(d)}" fill="#23282d"/><g clip-path="url(#ID-cd${d === dF ? 1 : 2})"><g fill="#8d7f6d">${seats}</g><path d="${P([[fa, sill], [fc, sill], [fc, sill + .06], [fa, sill + .06]])}" fill="#4a5057"/></g><path d="${P(d)}" fill="none" stroke="#0b0d0f" stroke-width="1.200"/>`;
    // open window: the cabin shows, the glass is down to a thin edge
    const wopen = (name, w, part) => {
      const xs = w.map((p) => p[0]), ys = w.map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), t = Math.max(...ys), s = Math.min(...ys), g = s + (t - s) * part;
      const id = `ID-w${name}`;
      return `<clipPath id="${id}"><path d="${P(w)}"/></clipPath><g clip-path="url(#${id})"><path d="${P(w)}" fill="#d9d3c6"/><g fill="#6e6354">${seats}</g><path d="${P([[a, s], [b, s], [b, g], [a, g]])}" fill="#5d7382" fill-opacity=".82"/><path d="${P([[a, g], [b, g]], false)}" stroke="#eaf4fb" stroke-width="1.600"/></g><path d="${P(w)}" fill="none" stroke="var(--veh-warn)" stroke-width="1.800"/>`;
    };
    const cable = portFront
      ? `M${f1(X(px))} ${f1(Y(py))}C${f1(X(px) - 26)} ${f1(Y(py) - 22)} ${f1(X(-.12))} ${f1(Y(1.25))} ${f1(X(-.13))} ${f1(Y(.6))}S${post + 14} ${GY + 2} ${post + 7} ${GY - 42}`
      : `M${f1(X(px))} ${f1(Y(py))}C${f1(X(px) + 26)} ${f1(Y(py) - 8)} ${f1(X(m.l + .15))} ${f1(Y(.9))} ${f1(X(m.l + .16))} ${f1(Y(.4))}S${post - 16} ${GY + 2} ${post - 7} ${GY - 42}`;
    const CH = { charging: ['bolt', 'ok'], discharging: ['out', 'mid'], done: ['check', 'ok'], scheduled: ['clock', 'info'], fault: ['bang', 'bad'], power_fault: ['bang', 'bad'], no_power: ['nopower', 'mid'], starting: ['dots', 'info'], ready: ['pause', 'info'], plugged: ['idle', 'dim'] };
    const packA = fx + ar + .06, packB = rx - ar - .06, tankA = packB - (phev ? .62 : .80), pB = phev ? tankA - .12 : packB, y1 = m.gc + .155, y0 = m.gc + .02;
    const cells = plugIn ? `<g class="xr"><path d="${P([[packA, y0, .03], [pB, y0, .03], [pB, y1, .03], [packA, y1, .03]])}" fill="#0c1014" stroke="#aeb9c4" stroke-width="1"/>
      <rect data-r="soc" x="${f1(X(packA) + 1.5)}" y="${f1(Y(y1) + 1.5)}" height="${f1((y1 - y0) * K - 3)}" width="0" data-w="${f1((pB - packA) * K - 3)}" rx="1.500" fill="var(--veh-ok)"/>
      <path d="${Array.from({ length: Math.round((pB - packA) * 5) - 1 }, (_, i) => `M${f1(X(packA + (i + 1) / 5))} ${f1(Y(y1) + 1.5)}V${f1(Y(y0) - 1.5)}`).join('')}" stroke="#0c1014" stroke-width="1.100"/>
      ${L('soc-run', `<path data-r="run" d="" data-d="M${f1(X(packA) + 3)} ${f1(Y((y0 + y1) / 2))}h" class="flow" stroke="#fff" stroke-width="2.400"/>`)}
      ${L('soc-target', `<path data-r="target" d="M0 ${f1(Y(y1) - 3)}V${f1(Y(y0) + 2)}" stroke="#fff" stroke-width="2"/>`)}${['q', 'x'].map((k) => L(`tgt-${k}`, disc(k === 'q' ? 'ask' : 'gone', X(pB) - 7, (Y(y0) + Y(y1)) / 2, 5.500), ` class="c-${k === 'q' ? 'mid' : 'dim'}"`)).join('')}
      ${L('soc-q', `<path d="${P([[packA, y0], [pB, y0], [pB, y1], [packA, y1]])}" fill="url(#ID-hatch)"/>`)}${L('soc-x', `<path d="${P([[packA, y0], [pB, y0], [pB, y1], [packA, y1]])}" fill="#0c1014" stroke="var(--veh-dim)" stroke-width="1.500" stroke-dasharray="5 3"/>`)}</g>` : '';
    const ty1 = m.gc + .24, tw = (packB - tankA) * K, th = (ty1 - y0) * K, tpath = P([[tankA, y0, .07], [packB, y0, .07], [packB, ty1, .06], [tankA + .12, ty1, .06], [tankA, y1, .06]]);
    const tank = ev ? '' : `<g class="xr"><clipPath id="ID-tk"><path d="${tpath}"/></clipPath><path d="${tpath}" fill="#0c1014" fill-opacity=".92"/><g clip-path="url(#ID-tk)"><rect data-r="fuel" x="${f1(X(tankA))}" width="${f1(tw)}" y="${f1(Y(y0))}" height="0" data-h="${f1(th)}" data-y="${f1(Y(y0))}" fill="var(--veh-fuel)"/>${L('fuel-q', `<path d="${tpath}" fill="url(#ID-hatch)"/>`)}</g><path d="${tpath}" fill="none" stroke="#aeb9c4" stroke-width="1.100"/>${L('fuel-x', `<path d="${tpath}" fill="#0c1014" stroke="var(--veh-dim)" stroke-width="1.500" stroke-dasharray="5 3"/>`)}</g>`;
    const poly = (list, a) => list.map((p) => `<path d="${P(p.map(([x, y]) => [x, y, .025]))}" ${a}/>`).join('');
    const hl = m.head, hm = [(hl[0][0] + hl[3][0]) / 2, (hl[0][1] + hl[4][1]) / 2];
    const ringArch = (x) => circ(X(x), Y(wr), (ar + .065) * K, `fill="${m.clad}"`);
    const side = `
      ${L('home', `<g opacity=".5"><path d="M318 ${GY}V82L372 44l54 38v${GY - 82}Z" fill="var(--veh-scene)"/><path d="M308 88 372 42l64 46" fill="none" stroke="var(--veh-scene2)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="361" y="66" width="22" height="18" rx="2" fill="#ffd98a"/><path d="M396 52V38h10v22Z" fill="var(--veh-scene2)"/></g>`)}
      ${L('away', `<path d="M0 ${GY}V128Q58 82 118 116T240 98T360 104T${VW} 90V${GY}Z" fill="var(--veh-scene)" opacity=".42"/><path d="M0 ${GY}V146Q80 118 170 138T330 128T${VW} 128V${GY}Z" fill="var(--veh-scene)" opacity=".5"/>`)}
      ${L('zone', `<path d="M392 62c-12-16-18-24-18-33a18 18 0 0 1 36 0c0 9-6 17-18 33Z" fill="var(--veh-info)" opacity=".85"/>${circ(392, 29, 7, 'fill="#fff"')}`)}
      ${[['q', 'ask', 'mid'], ['x', 'gone', 'dim']].map(([k, g, c]) => L(`loc-${k}`, `<path d="M392 62c-12-16-18-24-18-33a18 18 0 0 1 36 0c0 9-6 17-18 33Z" fill="#12151a" stroke="currentColor" stroke-width="2"/>${sign(g, 392, 29, 18)}`, ` class="c-${c}"`)).join('')}
      <path d="M0 ${GY}H${VW}" stroke="var(--veh-line)" stroke-width="1.500"/>
      ${L('road', `<path class="dash" d="M-40 ${GY + 7}H${VW + 40}" stroke="var(--veh-line)" stroke-width="3" stroke-dasharray="22 18"/><path class="wind" d="M${f1(X(m.l) + 8)} ${f1(Y(1.25))}h44M${f1(X(m.l) + 14)} ${f1(Y(.95))}h58M${f1(X(m.l) + 8)} ${f1(Y(.6))}h36" stroke="var(--veh-line)" stroke-width="2.500" stroke-linecap="round"/>`)}
      <ellipse cx="${f1(X(m.l / 2))}" cy="${GY + 1}" rx="${f1(m.l * K * .52)}" ry="5" fill="#000" opacity=".38"/>
      ${L('beam', `<path d="M${f1(X(hm[0]))} ${f1(Y(hm[1]) - 3)}L0 ${f1(Y(hm[1]) - 14)}V${GY - 2}L${f1(X(hm[0]))} ${f1(Y(hm[1]) + 4)}Z" fill="url(#ID-beam)"/>`)}
      ${L('exhaust', `<g fill="var(--veh-smoke)" class="smoke">${circ(X(m.l) + 6, Y(.26), 4, '')}${circ(X(m.l) + 17, Y(.33), 6, '')}${circ(X(m.l) + 32, Y(.42), 8, '')}</g>`)}
      ${L('ready', `<path d="M${f1(X(fx + .4))} ${GY + 4}H${f1(X(rx - .4))}" stroke="var(--veh-ok)" stroke-width="5" stroke-linecap="round" class="pulse" opacity=".9"/>`)}
      <g class="car">
        <path d="${P([[fx - .3, m.gc + .02], [rx + .3, m.gc + .02], [rx + .3, .6], [fx - .3, .6]])}" fill="#0b0d0f"/>
        ${m.rails ? `<path d="${P([[m.gt[1][0] - .25, topAt(m.gt[1][0]) + .085], [m.gt[1][0], topAt(m.gt[1][0]) + .115, .2], [m.gt[2][0], at(body.filter(([x, y]) => y > cy), m.gt[2][0]) + .02, .2], [hx - .15, hy + .07]], false)}" fill="none" stroke="#9ba2a9" stroke-width="2.200" stroke-linecap="round"/>` : ''}
        <path d="${P([[hx - .42, hy + .02], [hx - .24, hy + .14, .03], [hx - .16, hy + .14, .02], [hx - .12, hy]])}" fill="#17191c" stroke="#6b747d" stroke-width=".8"/>
        ${skin(P(outline))}
        <g clip-path="url(#ID-cb)">
          <path d="${P([[-.1, m.gc + .33], [m.l + .1, m.gc + .33], [m.l + .1, 0], [-.1, 0]])}" fill="#000" opacity=".16"/>
          <path d="${P([[.1, hl[1][1] - .02], [fa, cy - .115, .5], [fb, beltAt(fb) - .055, .5], [m.l - .1, m.tail[0][0][1] > cy + .1 ? cy + .0 : m.tail[0][0][1] - .03]], false)}" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.700"/>
          <path d="${P([[.1, hl[1][1] - .055], [fa, cy - .155, .5], [fb, beltAt(fb) - .095, .5], [m.l - .1, m.tail[0][0][1] > cy + .1 ? cy - .04 : m.tail[0][0][1] - .07]], false)}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.600"/>
          <path d="${P([[fx + ar, sill + .17], [fb, sill + .11, .5], [rx - ar, sill + .24]], false)}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2.200"/>
          <path d="${P([[fx + ar, sill + .15], [fb, sill + .09, .5], [rx - ar, sill + .22]], false)}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.200"/>
          ${m.roof ? `<path d="${P([[cx + .1, cy + .05], [m.gt[0][0] - .02, m.gt[0][1]], ...m.gt.map(([x, y]) => [x, y + .02]), [hx + .06, m.gt[3][1] - .02], ...(m.g.lid ? [] : [[body[gi][0] + .02, body[gi][1] - .02]]), [m.l, 2.2], [0, 2.2]])}" fill="${m.roof}"/><path d="${P(body.slice(7, 13).map(([x, y, r]) => [x, y - .02, r]), false)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>` : ''}
          ${m.clad ? `<path d="${P([[-.1, m.gc + .13], [.35, m.gc + .13], [.45, m.gc + .16], [m.l - .5, m.gc + .16], [m.l - .4, m.gc + .2], [m.l + .1, m.gc + .2], [m.l + .1, 0], [-.1, 0]])}" fill="${m.clad}"/>` : `<path d="${P([[-.1, m.gc + .05], [m.l + .1, m.gc + .05], [m.l + .1, 0], [-.1, 0]])}" fill="#15181b"/>`}
          ${m.arch ? ringArch(fx) + ringArch(rx) : ''}
          ${circ(X(fx), Y(wr), ar * K, 'fill="#08090b"')}${circ(X(rx), Y(wr), ar * K, 'fill="#08090b"')}
          ${grille ? `<path d="${P([[-.05, m.lid0[1] - .06], [.045, m.lid0[1] - .06], [.05, m.lid0[1] - .36], [-.05, m.lid0[1] - .36]])}" fill="#0d0f11"/><path d="M${f1(X(.05))} ${f1(Y(m.lid0[1] - .05))}V${f1(Y(m.lid0[1] - .37))}" stroke="#c8cdd2" stroke-width="1.300"/>` : ''}
          <path d="${P([[-.05, m.gc + .22, 0], [.20, m.gc + .22, .04], [.26, m.gc + .13, .03], [-.05, m.gc + .10]])}" fill="#0d0f11"/>
          <path d="M${f1(X(m.l) - 3)} ${f1(Y(m.gc + .28))}h-15" stroke="#c22a33" stroke-width="2.200"/>
        </g>
        <path d="${P(outline)}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/><path d="${P(body.slice(2, -2).map(([x, y, r]) => [x, y - .008, r]), false)}" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1"/>
        <path d="${P([[cx + .05, cy + .02], [m.gt[0][0] - .06, m.gt[0][1] + .055]], false)}" stroke="#1c242b" stroke-width="4.200" stroke-linecap="round"/>
        ${m.g.lid ? `<path d="${P([[m.gt[3][0] + .02, m.gt[3][1] + .05], [hx - .06, hy + .02]], false)}" stroke="#1c242b" stroke-width="3" stroke-linecap="round"/>` : `<path d="${P([[hx + .07, hy - .05], [body[gi][0] + (m.roof ? .0 : .0), body[gi][1] + .02]], false)}" stroke="#1c242b" stroke-width="3.400" stroke-linecap="round"/>`}
        <path d="${P(glass.map(([x, y]) => [x, y, .04]))}" fill="#0d1013" stroke="#0b0d0f" stroke-width="3.600" stroke-linejoin="round"/>
        <g clip-path="url(#ID-cg)"><path d="${P(glass)}" fill="url(#ID-gl)"/><g fill="#0b0f13" opacity=".6">${seats}</g><path d="M${f1(X(m.gt[0][0] + .1))} ${f1(Y(m.h))}l-34 60h20l34-60ZM${f1(X(fb + .55))} ${f1(Y(m.h))}l-34 60h11l34-60Z" fill="#fff" opacity=".12"/></g>
        <path d="${P([[fb - .045, beltAt(fb) - .01], [fb + .045, beltAt(fb) - .01], [fb + .045, topAt(fb) + .02], [fb - .045, topAt(fb) + .02]])}" fill="#0b0d0f"/><path d="M${f1(X(fc))} ${f1(Y(beltAt(fc)))}V${f1(Y(topAt(fc)))}" stroke="#0b0d0f" stroke-width="3"/>
        <path d="${P(m.gb.map(([x, y]) => [x, y - .022]), false)}" fill="none" stroke="#b8bec4" stroke-opacity="${grille ? .9 : .35}" stroke-width="1.100"/>
        <g fill="none" stroke="#000" stroke-opacity=".55" stroke-width="1.100"><path d="${P(dF)}"/><path d="${P(dR)}"/><path d="${P(down(lid, .03, -.055), false)}"/><path d="${P(gi2, false)}"/></g>
        ${handle(fb - .30)}${handle(fc - .33)}
        <path d="${P([[fa + .16, cy + .02, .02], [fa + .20, cy + .15, .05], [fa + .38, cy + .13, .05], [fa + .38, cy + .03, .03]])}" fill="var(--vp1)" stroke="#0b0d0f" stroke-width="1"/><path d="M${f1(X(fa + .19))} ${f1(Y(cy + .055))}H${f1(X(fa + .37))}" stroke="#0b0d0f" stroke-opacity=".6" stroke-width="2"/>
        <path d="${P(hl.map(([x, y]) => [x, y, .03]))}" fill="#dfe7ee" stroke="#0b0d0f" stroke-width="1.200"/><path d="${P([[hl[0][0] + .02, hm[1]], [hl[1][0] - .06, hl[1][1] - .055]], false)}" stroke="#fff" stroke-width="2.600"/><path d="${P([[hl[0][0] + .13, hl[0][1] - .015], [hl[0][0] + .11, hl[4][1] + .015]], false)}" stroke="#fff" stroke-width="2.600"/>
        ${poly(m.tail, 'fill="#8c1620" stroke="#3a070b" stroke-width=".8"')}
        ${m.lidar ? `<path d="${P([[m.gt[0][0] - .02, m.gt[0][1] + .10], [m.gt[0][0] + .12, m.gt[0][1] + .165, .05], [m.gt[0][0] + .34, m.h - .0, .05], [m.gt[0][0] + .2, m.gt[0][1] + .08]])}" fill="#0d0f11"/>` : ''}
        ${plugIn ? `<path d="${P([[px - .075, py - .08, .03], [px + .075, py - .08, .03], [px + .075, py + .08, .03], [px - .075, py + .08, .03]])}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>` : ''}
      </g>
      ${L('lights', `<path d="${P(hl.map(([x, y]) => [x, y, .03]))}" fill="#fff" class="glow"/>${poly(m.tail, 'fill="#ff2b3c" class="glow"')}`)}
      <g class="wheels">${wheel(fx)}${wheel(rx)}</g>
      <g class="pack">${cells}${tank}</g>
      ${L('h-lock', [fb - .30, fc - .33].map((x) => circ(X(x) + 5.5, Y(beltAt(x) - .11), 2.500, 'fill="currentColor"')).join(''))}
      ${[['fl', wF], ['rl', wR]].map(([c, w]) => L(`window_${c}`, wopen(c, w, .1)) + L(`window_${c}-ajar`, wopen(`${c}a`, w, .72))).join('')}
      ${L('sunroof', `<path d="${P([[m.gt[1][0] - .20, m.h - .005], [m.gt[1][0] + .45, m.h + .10]], false)}" stroke="#7f93a1" stroke-width="3.600" stroke-linecap="round"/><path d="${P([[m.gt[1][0] - .20, m.h - .0], [m.gt[1][0] + .45, m.h + .10], [m.gt[1][0] + .45, m.h - .0]])}" fill="none" stroke="var(--veh-warn)" stroke-width="1.400"/>`)}
      ${L('clim', `<g class="air" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round">${[fb - .55, fb - .25, fb + .28, fb + .58].map((x) => { const y = beltAt(fb) + .01; return `<path d="M${f1(X(x))} ${f1(Y(y + .06))}q-5-4 0-8t0-8"/>`; }).join('')}</g>`)}
      ${L('door_fl', hole(dF) + leaf(dF, wF, fa, fb - .30))}${L('door_rl', hole(dR) + leaf(dR, wR, fb, fc - .33))}
      ${L('hood', `<path d="${P([...lid, ...down(lid, .06, -.20)])}" fill="#0c0e10"/><path d="${P([[m.lid0[0] + .2, m.lid0[1] - .11], [cx - .2, cy - .12]], false)}" stroke="#59616a" stroke-width="5" stroke-dasharray="13 5 24 6"/><path d="M${f1(X(m.lid0[0] + .5))} ${f1(Y(m.lid0[1] - .06))}L${f1(X(cx - .62))} ${f1(Y(cy + .44))}" stroke="#7d858d" stroke-width="1.800"/>
        <g class="lid" style="transform-origin:${f1(X(cx))}px ${f1(Y(cy))}px"><path d="${P([...lid, ...down(lid, .0, -.05)])}" fill="url(#ID-pt)" stroke="var(--veh-warn)" stroke-width="2"/></g>`)}
      ${L('tailgate', `<path d="${P([...gate, ...gi2])}" fill="#0c0e10"/><path d="${P(gi2, false)}" fill="none" stroke="#8a7a62" stroke-width="2"/>
        <g class="gate" style="transform-origin:${f1(X(hx))}px ${f1(Y(hy))}px">${skin(P([...gate, ...down(gate, m.g.lid ? -.05 : -.08, m.g.lid ? -.06 : 0)]))}<path d="${P([...gate, ...down(gate, m.g.lid ? -.05 : -.08, m.g.lid ? -.06 : 0)])}" fill="none" stroke="var(--veh-warn)" stroke-width="2"/></g>`)}
      ${plugIn ? L('port', `<path d="${P([[px - .075, py - .08, .02], [px + .075, py - .08, .02], [px + .075, py + .08, .02], [px - .075, py + .08, .02]])}" fill="#0d0f11" stroke="currentColor" stroke-width="1.600"/>${circ(X(px), Y(py), 2.600, 'fill="currentColor"')}<path d="${P([[px + .075, py - .08, 0], [px + .17, py - .11, .01], [px + .17, py + .11, .01], [px + .075, py + .08]])}" fill="var(--vp1)" stroke="#0b0d0f" stroke-width=".8"/>`) : ''}
      ${plugIn ? L('cable', `<rect x="${post - 8}" y="${GY - 66}" width="16" height="66" rx="4" fill="#3a4149" stroke="#7b848d" stroke-width="1"/><path d="${cable}" fill="none" stroke="#0b0d0f" stroke-width="5" stroke-linecap="round"/><path d="${cable}" fill="none" stroke="#6b747d" stroke-width="2.600" stroke-linecap="round"/><rect x="${f1(X(px) - 5)}" y="${f1(Y(py) - 4)}" width="10" height="8" rx="2.500" fill="#12151a" stroke="#aeb9c4" stroke-width="1"/>`) : ''}
      ${plugIn ? L('dc', `<path d="${cable}" fill="none" stroke="#e58a2b" stroke-width="5.500" stroke-linecap="round"/><path d="M${post - 5} ${GY - 20}h10M${post - 5} ${GY - 16}h2.500m1.250 0h2.500m1.250 0h2.500" stroke="#fff" stroke-width="1.700"/>`) + L('ac', `<path d="M${post - 5} ${GY - 18}q2.500-5 5 0t5 0" fill="none" stroke="#fff" stroke-width="1.700"/>`) + L('type-q', sign('ask', post, GY - 18, 11), ' class="c-mid"') + L('type-x', sign('gone', post, GY - 18, 10), ' class="c-dim"') : ''}
      ${plugIn ? L('flow-in', `<path class="flow" d="${cable}" fill="none" stroke="var(--veh-ok)" stroke-width="3.400" stroke-linecap="round"/>`) + L('flow-out', `<path class="flow rev" d="${cable}" fill="none" stroke="var(--veh-mid)" stroke-width="3.400" stroke-linecap="round"/>`) + L('car-fault', `<circle class="pulse" cx="${f1(X(px))}" cy="${f1(Y(py))}" r="12" fill="none" stroke="var(--veh-bad)" stroke-width="3"/>`) : ''}
      ${plugIn ? Object.entries(CH).map(([k, [s, c]]) => L(`ch-${k}`, disc(s, portFront ? post + 1 : post, GY - 82, 15), ` class="c-${c}${/charging|fault|starting/.test(k) ? ' pulse' : ''}"`)).join('') : ''}
      ${['fl', 'rl'].map((c) => { const x = X(c === 'fl' ? fx : rx); return L(`tire_${c}`, `<g class="pulse">${circ(x, Y(wr), wr * K, 'fill="none" stroke="var(--veh-bad)" stroke-width="4"')}<path d="M${f1(x - 13)} ${GY}q13 5 26 0" stroke="var(--veh-bad)" stroke-width="4" fill="none" stroke-linecap="round"/></g>`); }).join('')}
      ${L('ghost', `<path d="${P(outline)}M${f1(X(fx - wr))} ${f1(Y(wr))}a${f1(wr * K)} ${f1(wr * K)} 0 1 0 ${f1(wr * 2 * K)} 0a${f1(wr * K)} ${f1(wr * K)} 0 1 0-${f1(wr * 2 * K)} 0M${f1(X(rx - wr))} ${f1(Y(wr))}a${f1(wr * K)} ${f1(wr * K)} 0 1 0 ${f1(wr * 2 * K)} 0a${f1(wr * K)} ${f1(wr * K)} 0 1 0-${f1(wr * 2 * K)} 0${P(glass)}" fill="none" stroke="var(--veh-dim)" stroke-width="1.600" stroke-dasharray="5 4"/>`)}
      ${L('fog', `<path d="${P(outline)}" fill="url(#ID-hatch)"/>`)}
      ${[['asleep', 'moon', 'info'], ['offline', 'offline', 'mid'], ['updating', 'download', 'info'], ['in_use', 'wheel', 'ok'], ['unknown', 'ask', 'mid'], ['unavailable', 'gone', 'dim']].map(([k, s, c]) => L(`s-${k}`, disc(s, 24, 24, 17) + (k === 'updating' ? '<circle class="spin" style="transform-origin:24px 24px" cx="24" cy="24" r="20.500" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="40 90" stroke-linecap="round"/>' : ''), ` class="c-${c}"`)).join('')}`;

    /* ---- top view ---- */
    const l = m.l, wx = m.gt[0][0] + .05, re = m.g.lid ? m.gt[2][0] + .1 : hx - .02, rg = m.g.lid ? hx - .04 : Math.min(l - .28, body[gi][0]), rw = .66;
    const plan = [[0, 0], [0, .55, .25], [.07, .80, .16], [.35, .95, .3], [1.0, 1, .5], [l - 1.1, 1, .5], [l - .30, .94, .3], [l - .05, .80, .16], [l, .52, .25], [l, 0]];
    const full = [...plan, ...[...plan].slice(1, -1).reverse().map(([x, z, r]) => [x, -z, r])];
    const sgn = { fl: 1, rl: 1, fr: -1, rr: -1 }, nose = m.lid0[0] + .06;
    const bonnet = [[nose, .58, .12], [nose + .32, .76, .15], [cx - .02, .80, .05], [cx - .10, 0, .3], [cx - .02, -.80, .05], [nose + .32, -.76, .15], [nose, -.58, .12]];
    const back = m.g.lid ? [[rg + .05, .74, .05], [l - .10, .70, .12], [l - .10, -.70, .12], [rg + .05, -.74, .05]] : [[re + .03, .60, .05], [rg, .74, .05], [l - .09, .70, .1], [l - .09, -.70, .1], [rg, -.74, .05], [re + .03, -.60, .05]];
    const wz = (a, b, s) => [[a, .845 * s, .02], [b, .845 * s, .02], [Math.min(b, re), (rw + .03) * s, .02], [Math.max(a, wx + .02), (rw + .03) * s, .02]];
    const pw = { fl: wz(m.gb[0][0] + .05, fb - .05, 1), fr: wz(m.gb[0][0] + .05, fb - .05, -1), rl: wz(fb + .05, fc - .03, 1), rr: wz(fb + .05, fc - .03, -1) };
    const doorT = (c) => { const f = c[0] === 'f', s = sgn[c], a = f ? fa : fb, b = (f ? fb : fc) - .02;
      return [a, [[a, .985 * s, .03], [b, .985 * s, .05], [b, .80 * s, .04], [a, .80 * s, .02]], s]; };
    const fluid = { oil: [cx * .52, .30], coolant: [cx * .52, -.30], brake_fluid: [cx * .82, .30], washer_fluid: [cx * .82, -.30] };
    const sr0 = wx + .16, sr1 = Math.min(re - .5, wx + 1.05), lockX = (sr1 + re) / 2 + .02, tireX = (c) => (c[0] === 'f' ? fx : rx);
    const lampXY = (b) => { const [e, d, z] = LAMP[b]; return [X(e === 'f' ? d : l - d), Z(z)]; };
    const top = `
      <ellipse cx="${f1(X(l / 2))}" cy="${PY + 3}" rx="${f1(l * K * .47)}" ry="${f1(h2 * K * 1.07)}" fill="#000" opacity=".18"/>
      ${L('beam2', `<path d="M${f1(X(.1))} ${f1(Z(.75))}L2 ${f1(Z(1.05))}V${f1(Z(.1))}L${f1(X(.05))} ${f1(Z(.5))}ZM${f1(X(.1))} ${f1(Z(-.75))}L2 ${f1(Z(-1.05))}V${f1(Z(-.1))}L${f1(X(.05))} ${f1(Z(-.5))}Z" fill="url(#ID-beam)"/>`)}
      <g class="car">
        ${CORNERS.map((c) => `<rect x="${f1(X(tireX(c) - wr))}" y="${f1(Z(sgn[c] > 0 ? .80 : -1.035))}" width="${f1(wr * 2 * K)}" height="${f1(.235 * h2 * K)}" rx="4" fill="#17191c"/>`).join('')}
        <path d="${Q([[fa + .20, .9], [fa + .22, 1.17, .04], [fa + .36, 1.18, .04], [fa + .40, .9]])}${Q([[fa + .20, -.9], [fa + .22, -1.17, .04], [fa + .36, -1.18, .04], [fa + .40, -.9]])}" fill="var(--vp1)" stroke="#0b0d0f" stroke-width=".8"/>
        <path d="${Q(full)}" fill="url(#ID-pt2)"/><path d="${Q(full)}" fill="url(#ID-sheen2)"/><path d="${Q(full)}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>
        <path d="${Q(bonnet)}" fill="#fff" fill-opacity=".07" stroke="#000" stroke-opacity=".4" stroke-width="1"/><path d="${Q([[nose + .15, .38], [cx - .12, .52]], false)}${Q([[nose + .15, -.38], [cx - .12, -.52]], false)}" stroke="#fff" stroke-opacity=".22" stroke-width="1.400"/>
        <path d="${Q([[cx - .02, .80, .05], [wx, rw, .05], [wx + .05, 0, .3], [wx, -rw, .05], [cx - .02, -.80, .05], [cx - .11, 0, .3]])}" fill="url(#ID-gl2)" stroke="#0b0d0f" stroke-width="1"/>
        ${Object.values(pw).map((p) => `<path d="${Q(p)}" fill="url(#ID-gl2)" stroke="#0b0d0f" stroke-width=".8"/>`).join('')}
        <path d="${Q([[wx + .02, rw - .02, .06], [re, rw - .06, .08], [re, -(rw - .06), .08], [wx + .02, -(rw - .02), .06]])}" fill="${m.roof || 'var(--vp1)'}" stroke="#000" stroke-opacity=".35" stroke-width="1"/>
        <path d="${Q([[sr0 - .05, .50, .05], [re - .12, .48, .06], [re - .12, -.48, .06], [sr0 - .05, -.50, .05]])}" fill="#141a20" stroke="#000" stroke-opacity=".5" stroke-width="1"/><path d="${Q([[sr1 + .04, .48], [sr1 + .04, -.48]], false)}" stroke="#39434c" stroke-width="1.500"/><path d="${Q([[sr0, .38], [sr1, .12], [sr1, -.12], [sr0, .14]])}" fill="#fff" opacity=".08"/>
        <path d="${Q([[re + .02, .58, .05], [rg, .72, .05], [rg + .04, 0, .3], [rg, -.72, .05], [re + .02, -.58, .05]])}" fill="url(#ID-gl2)" stroke="#0b0d0f" stroke-width="1"/>
        <path d="${Q(back)}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>
        <g fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1">${CORNERS.map((c) => `<path d="${Q(doorT(c)[1])}"/>`).join('')}</g>
        ${[1, -1].map((s) => `<path d="${Q([[.06, .52 * s, .03], [.10, .70 * s, .06], [.34, .90 * s, .06], [.52, .945 * s, .02], [.40, .82 * s, .06], [.18, .60 * s, .05]])}" fill="#dfe7ee" stroke="#0b0d0f" stroke-width=".8"/><path d="${Q([[l - .03, .50 * s, .03], [l - .06, .76 * s, .06], [l - .36, .92 * s, .04], [l - .22, .76 * s, .06], [l - .11, .54 * s, .03]])}" fill="#8c1620" stroke="#3a070b" stroke-width=".8"/>`).join('')}
        ${ev ? '' : `<path d="${Q([[rx - .02, -.985, .02], [rx + .20, -.975, .02], [rx + .20, -.90, .02], [rx - .02, -.90, .02]])}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>`}
      </g>
      ${L('lights2', [1, -1].map((s) => `<path d="${Q([[.06, .52 * s, .03], [.10, .70 * s, .06], [.34, .90 * s, .06], [.52, .945 * s, .02], [.40, .82 * s, .06], [.18, .60 * s, .05]])}" fill="#fff"/><path d="${Q([[l - .03, .50 * s, .03], [l - .06, .76 * s, .06], [l - .36, .92 * s, .04], [l - .22, .76 * s, .06], [l - .11, .54 * s, .03]])}" fill="#ff2b3c"/>`).join(''))}
      ${CORNERS.map((c) => L(`t-window_${c}`, `<path d="${Q(pw[c])}" fill="#e9e3d6" stroke="var(--veh-warn)" stroke-width="2.200"/>`) + L(`t-window_${c}-ajar`, `<path d="${Q(pw[c])}" fill="url(#ID-hatch)" stroke="var(--veh-warn)" stroke-width="2.200"/>`)).join('')}
      ${L('t-sunroof', `<path d="${Q([[sr0, .44, .04], [sr1, .44, .04], [sr1, -.44, .04], [sr0, -.44, .04]])}" fill="#e9e3d6" stroke="var(--veh-warn)" stroke-width="2.200"/><path d="${Q([[sr1 - .22, .44, .04], [sr1 + .32, .44, .04], [sr1 + .32, -.44, .04], [sr1 - .22, -.44, .04]])}" fill="#33414c" stroke="var(--veh-warn)" stroke-width="1.600"/>`)}
      ${L('t-hood', `<path d="${Q(bonnet)}" fill="#0c0e10" stroke="var(--veh-warn)" stroke-width="2.200"/><path d="${Q([[nose + .28, .46, .05], [cx - .34, .46, .05], [cx - .34, -.46, .05], [nose + .28, -.46, .05]])}" fill="#2a3036" stroke="#59616a" stroke-width="1.200"/><path d="${Q([[cx - .20, .84, .03], [cx + .02, .84, .03], [cx + .02, -.84, .03], [cx - .20, -.84, .03]])}" fill="var(--vp1)" stroke="var(--veh-warn)" stroke-width="1.600"/>`)}
      ${L('t-tailgate', `<path d="${Q(back)}" fill="#0c0e10" stroke="var(--veh-warn)" stroke-width="2.200"/><path d="${Q([[l - .52, .52, .04], [l - .16, .52, .04], [l - .16, -.52, .04], [l - .52, -.52, .04]])}" fill="#3b3a36"/><path d="${Q([[l + .02, .72, .06], [l + .30, .64, .08], [l + .30, -.64, .08], [l + .02, -.72, .06]])}" fill="var(--vp1)" stroke="var(--veh-warn)" stroke-width="2"/>`)}
      ${CORNERS.map((c) => { const [a, d, s] = doorT(c); return L(`t-door_${c}`, `<path d="${Q(d)}" fill="#23282d"/><g class="dt${s > 0 ? '' : ' n'}" style="transform-origin:${f1(X(a))}px ${f1(Z(.985 * s))}px"><path d="${Q(d)}" fill="var(--vp1)" stroke="var(--veh-warn)" stroke-width="2"/></g>`); }).join('')}
      ${ev ? '' : L('t-tank_lid', `<path d="${Q([[rx - .02, -.985, .02], [rx + .20, -.975, .02], [rx + .20, -.88, .02], [rx - .02, -.88, .02]])}" fill="#0c0e10" stroke="var(--veh-warn)" stroke-width="1.500"/><path d="${Q([[rx + .20, -.98], [rx + .26, -1.20]], false)}" stroke="var(--veh-warn)" stroke-width="4" stroke-linecap="round"/><g color="var(--veh-warn)">${disc('fuel', X(rx + .02), Z(-1.30), 10)}</g>`)}
      ${plugIn ? L('t-port', `<path d="${Q([[px - .11, .985, .02], [px + .11, .985, .02], [px + .11, .88, .02], [px - .11, .88, .02]])}" fill="#0c0e10" stroke="currentColor" stroke-width="1.500"/><path d="${Q([[px + .11, .98], [px + .17, 1.18]], false)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`) + L('t-port-lit', `<g class="pulse">${circ(X(px), Z(.95), 5.500, 'fill="currentColor"')}</g>`) : ''}
      ${CORNERS.map((c) => { const s = sgn[c], x = tireX(c); return L(`t-tire_${c}`, `<g class="pulse"><rect x="${f1(X(x - wr))}" y="${f1(Z(s > 0 ? .84 : -1.05))}" width="${f1(wr * 2 * K)}" height="${f1(.21 * h2 * K)}" rx="4" fill="var(--veh-bad)"/></g><g color="var(--veh-bad)">${disc('tire', X(x), Z(1.25 * s), 11)}</g>`); }).join('')}
      ${FLUIDS.map((k) => L(`t-${k}`, disc(k, X(fluid[k][0]), Z(fluid[k][1]), 13), ` class="${k === 'washer_fluid' ? 'c-info' : k === 'brake_fluid' ? 'c-bad' : 'c-mid'} pulse"`)).join('')}
      ${['soon', 'due', 'overdue', 'check'].map((k, i) => L(`t-service-${k}`, `${disc(k === 'check' ? 'ask' : 'service', X(wx + .02), PY, 14)}${k === 'check' ? '' : `<path d="M${f1(X(wx + .02) - [3.5, 7.5, 12][i])} ${PY + 19}h${[7, 15, 24][i]}" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/>`}`, ` class="${k === 'overdue' ? 'c-bad' : 'c-mid'}${i === 2 ? ' pulse' : ''}"`)).join('')}
      ${[['locked', 'lock', 'ok'], ['unlocked', 'unlock', 'mid'], ['locking', 'lock', 'info'], ['unlocking', 'unlock', 'info'], ['jammed', 'bang', 'bad']].map(([k, s, c]) => L(`t-${k}`, disc(s, X(lockX), PY, 14) + (/ing$/.test(k) ? `<circle class="spin" style="transform-origin:${f1(X(lockX))}px ${PY}px" cx="${f1(X(lockX))}" cy="${PY}" r="17.500" fill="none" stroke="currentColor" stroke-width="2.500" stroke-dasharray="30 80"/>` : ''), ` class="c-${c}"`)).join('')}
      ${BULBS.filter((b) => LAMP[b]).map((b) => { const [x, y] = lampXY(b), [e, , , row] = LAMP[b], sx = e === 'f' ? 13 : VW - 13, sy = (e === 'f' ? 192 : 212) + row * 19.600;
        return L(`b-${b}`, `<path d="M${f1(x)} ${f1(y)}L${sx} ${f1(sy)}" stroke="currentColor" stroke-width="1.200" stroke-dasharray="3 2"/>${circ(x, y, 4, 'fill="currentColor" stroke="#12151a" stroke-width="1"')}${disc(bulbSign(b), sx, sy, 9.500)}`, ' class="c-bad"'); }).join('')}
      ${BULBS.map((b) => L(`n-bulb_${b}`, (b === 'side' ? [1, -1].map((s) => [X(fx + .55), Z(s)]) : b === 'hazard' ? [[X(.42), Z(.9)], [X(.42), Z(-.9)]] : [lampXY(b)]).map(([x, y]) => `<path d="M${f1(x - 5)} ${f1(y)}a5 5 0 1 0 10 0a5 5 0 1 0-10 0" fill="none" stroke="currentColor" stroke-width="2"/>`).join(''))).join('')}
      ${L('b-side', [1, -1].map((s) => circ(X(fx + .55), Z(s), 4, 'fill="currentColor" stroke="#12151a"') + circ(X(l - .55), Z(.96 * s), 4, 'fill="currentColor" stroke="#12151a"')).join('') + disc('side', X(l - .62), Z(1.27), 10), ' class="c-bad"')}
      ${L('b-hazard', [[.42, 1], [.42, -1], [l - .3, 1], [l - .3, -1]].map(([x, s]) => circ(X(x), Z(.9 * s), 4, 'fill="currentColor" stroke="#12151a"')).join('') + disc('hazard', X(.27), PY, 12), ' class="c-bad"')}
      ${PARTS.map((k) => { const [t, c] = k.split('_'), d = t === 'door' ? Q(doorT(c)[1]) : t === 'window' ? Q(pw[c]) : k === 'hood' ? Q(bonnet) : k === 'tailgate' ? Q(back) : k === 'sunroof' ? Q([[sr0, .44, .04], [sr1, .44, .04], [sr1, -.44, .04], [sr0, -.44, .04]])
        : t === 'tire' ? Q([[tireX(c) - wr, .84 * sgn[c]], [tireX(c) + wr, .84 * sgn[c]], [tireX(c) + wr, 1.05 * sgn[c]], [tireX(c) - wr, 1.05 * sgn[c]]]) : k === 'tank_lid' && !ev ? Q([[rx - .06, -1.03], [rx + .24, -1.03], [rx + .24, -.86], [rx - .06, -.86]]) : Q([[px - .15, 1.03], [px + .15, 1.03], [px + .15, .86], [px - .15, .86]]);
        return L(`n-${k}`, `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.400"/>`); }).join('')}
      ${L('ghost2', `<path d="${Q(full)}${Q([[wx, rw, .06], [re, rw - .06, .08], [re, -(rw - .06), .08], [wx, -rw, .06]])}${Q(bonnet)}" fill="none" stroke="var(--veh-dim)" stroke-width="1.600" stroke-dasharray="5 4"/>`)}
      ${L('fog2', `<path d="${Q(full)}" fill="url(#ID-hatch)"/><g class="c-mid">${disc('ask', X(l / 2), PY, 20)}</g>`)}
      ${L('compass', `${circ(VW - 22, PY - 98, 14, 'fill="#12151a" stroke="#7b848d" stroke-width="1.200"')}<path d="M${VW - 22} ${PY - 110}v4M${VW - 22} ${PY - 86}v-4M${VW - 34} ${PY - 98}h4M${VW - 10} ${PY - 98}h-4" stroke="#7b848d" stroke-width="1.300"/><g data-r="dir" style="transform-origin:${VW - 22}px ${PY - 98}px"><path d="M${VW - 22} ${PY - 108}l4.500 10h-9Z" fill="var(--veh-bad)"/><path d="M${VW - 22} ${PY - 88}l4.500-10h-9Z" fill="#dfe4e8"/></g>`)}
      ${['q', 'x'].map((k) => L(`dir-${k}`, `${circ(VW - 22, PY - 98, 14, `fill="#12151a" stroke="currentColor" stroke-width="1.200"${k === 'x' ? ' stroke-dasharray="4 3"' : ''}`)}${sign(k === 'q' ? 'ask' : 'gone', VW - 22, PY - 98, 15)}`, ` class="c-${k === 'q' ? 'mid' : 'dim'}"`)).join('')}`;

    /* ---- warning strip and range ---- */
    const sw = (VW - 16) / TELL.length, ty = 418;
    const strip = `<rect x="8" y="${ty - 17}" width="${VW - 16}" height="34" rx="9" fill="#12151a"/>${TELL.map((k, i) => {
      const x = 8 + sw * (i + .5), alt = { lock: ['unlock'], plug: ['bolt'] }[k] || [];
      return `<g color="#3a4149">${sign(k, x, ty, 22)}</g>${[k, ...alt].map((s) => L(`w-${s}`, sign(s, x, ty, 22))).join('')}${L(`w-${k}-q`, sign('ask', x + 9, ty - 7, 11), ' class="c-mid"')}${L(`w-${k}-x`, sign('gone', x + 9, ty - 7, 9), ' class="c-dim"')}`; }).join('')}`;
    const ry = 450, range = `<g class="rg"><rect x="8" y="${ry}" width="${VW - 16}" height="9" rx="4.500" fill="var(--veh-track)"/><rect data-r="rng" x="8" y="${ry}" width="0" height="9" rx="4.500" fill="var(--veh-ok)"/><rect data-r="rngf" x="8" y="${ry}" width="0" height="9" rx="4.500" fill="var(--veh-fuel)"/>
      ${L('rng-q', `<rect x="8" y="${ry}" width="${VW - 16}" height="9" rx="4.500" fill="url(#ID-hatch)"/>`)}${L('rng-x', `<rect x="8" y="${ry}" width="${VW - 16}" height="9" rx="4.500" fill="none" stroke="var(--veh-dim)" stroke-width="1.500" stroke-dasharray="5 3"/>`)}<g data-r="ticks"></g></g>`;

    return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(label)}"><defs>
      <linearGradient id="ID-pt" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f1(Y(m.h))}" y2="${f1(Y(m.gc))}"><stop offset="0" stop-color="var(--vp0)"/><stop offset=".38" stop-color="var(--vp1)"/><stop offset=".75" stop-color="var(--vp2)"/><stop offset="1" stop-color="var(--vp3)"/></linearGradient>
      <linearGradient id="ID-pt2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--vp3)"/><stop offset=".16" stop-color="var(--vp1)"/><stop offset=".5" stop-color="var(--vp0)"/><stop offset=".84" stop-color="var(--vp1)"/><stop offset="1" stop-color="var(--vp3)"/></linearGradient>
      <linearGradient id="ID-sheen" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f1(Y(m.h))}" y2="${f1(Y(m.gc))}"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".2" stop-color="#fff" stop-opacity=".02"/><stop offset=".40" stop-color="#fff" stop-opacity=".22"/><stop offset=".52" stop-color="#fff" stop-opacity=".02"/><stop offset=".78" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>
      <linearGradient id="ID-sheen2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".1" stop-color="#fff" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".95" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>
      <linearGradient id="ID-gl" x1="0" x2=".25" y1="0" y2="1"><stop offset="0" stop-color="#6f8494"/><stop offset=".45" stop-color="#3b4a56"/><stop offset="1" stop-color="#1b242b"/></linearGradient>
      <linearGradient id="ID-gl2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#566a79"/><stop offset="1" stop-color="#1b242b"/></linearGradient>
      <linearGradient id="ID-rim" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e6eaed"/><stop offset="1" stop-color="#8b939b"/></linearGradient>
      <linearGradient id="ID-beam" gradientUnits="userSpaceOnUse" x1="${f1(X(.1))}" x2="0" y1="0" y2="0"><stop offset="0" stop-color="var(--veh-beam)" stop-opacity=".85"/><stop offset="1" stop-color="var(--veh-beam)" stop-opacity=".12"/></linearGradient>
      <pattern id="ID-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#12151a" fill-opacity=".35"/><rect width="4" height="9" fill="#f2b84b" fill-opacity=".75"/></pattern>
      <clipPath id="ID-cb"><path d="${P(outline)}"/></clipPath><clipPath id="ID-cg"><path d="${P(glass)}"/></clipPath><clipPath id="ID-cd1"><path d="${P(dF)}"/></clipPath><clipPath id="ID-cd2"><path d="${P(dR)}"/></clipPath>
    </defs>${side}${top}${strip}${range}</svg>`.replace(/\n\s+/g, '');
  }
  /* ---- card ---- */
  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--veh-ok:var(--appliance-ok-color,#3ecf76);--veh-info:#4aa8ff;--veh-mid:#ffb02e;--veh-warn:#ffb02e;--veh-bad:var(--appliance-error-color,#ff4d3f);
  --veh-dim:#8a939c;--veh-fuel:#e0a03a;--veh-line:#8a939c;--veh-track:rgba(127,127,127,.28);--veh-scene:#66788a;--veh-scene2:#8597a8;--veh-smoke:rgba(150,158,166,.75);--veh-beam:#ffe9a8}
.head{display:flex;align-items:center;gap:8px;min-height:var(--ac-head-min,22px)}
.title{flex:1 1 auto;min-width:0;font-size:var(--ac-title-size,14px);line-height:1.4;font-weight:var(--ac-title-weight,500);color:var(--primary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.badge{flex:0 1 auto;min-width:0;max-width:62%;box-sizing:border-box;font-size:11px;line-height:16px;font-weight:600;padding:2px 9px;border-radius:12px;background:var(--secondary-background-color,rgba(127,127,127,.16));color:var(--primary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.badge::before{content:"";display:inline-block;width:7px;height:7px;margin-right:6px;border-radius:50%;background:var(--bc,var(--veh-dim))}
.stage{margin-top:4px;text-align:center}
svg.veh{display:block;width:calc(100% * min(1,var(--illus-scale,1)));margin:0 auto;height:auto;cursor:pointer}
.alert{height:18px;margin:4px 0 8px;font-size:12px;line-height:18px;color:var(--secondary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}
.alert.on{color:var(--primary-text-color);font-weight:600}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:var(--ac-tile-label-size,10px);line-height:1.4;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:var(--ac-tile-value-size,14px);line-height:1.3;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.btns{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px;margin-top:8px}.btns:empty{display:none}
.btns button{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;height:36px;padding:0 8px;border:0;border-radius:10px;background:var(--secondary-background-color,rgba(127,127,127,.16));color:var(--primary-text-color);font:600 12px/16px inherit;font-family:inherit;cursor:pointer}
.btns button span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.btns ha-icon{--mdc-icon-size:17px;flex:none}
.btns button:disabled{opacity:.4;cursor:default}.btns button.arm{background:var(--veh-bad);color:#fff}
/* ---- drawing ---- */
.c-ok{color:var(--veh-ok)}.c-info{color:var(--veh-info)}.c-mid{color:var(--veh-mid)}.c-bad{color:var(--veh-bad)}.c-dim{color:var(--veh-dim)}
.rg text{font:600 10px sans-serif;fill:var(--secondary-text-color,#9aa0a6)}
.s-asleep .car,.s-asleep .wheels{filter:brightness(.5) saturate(.6)}.s-offline .car,.s-offline .wheels{filter:saturate(.35)}
.s-unavailable .car,.s-unavailable .wheels,.s-unavailable .pack{opacity:.13}
.s-unknown .car,.s-unknown .wheels,.s-unknown .pack{opacity:.6}
.nu path{stroke-dasharray:2.5 2.5;color:var(--veh-mid)}.nx path{stroke-dasharray:7 4;color:#c9d0d6}
.leaf{transform:scaleX(.42) skewY(5deg)}.lid{transform:rotate(24deg)}.gate{transform:rotate(-62deg)}
.dt{transform:rotate(38deg)}.dt.n{transform:rotate(-38deg)}
.flow{stroke-dasharray:7 11}
.s-in_use .wh{animation:vehspin .9s linear infinite reverse}.s-in_use .dash{animation:vehroad .8s linear infinite}.s-in_use .wind{animation:vehwind 1s ease-in-out infinite}
.flow{animation:vehflow 1s linear infinite reverse}.flow.rev{animation-direction:normal}.xr .flow{animation-direction:normal}
.pulse{animation:vehpulse 1.6s ease-in-out infinite}.spin{animation:vehspin 1.4s linear infinite}.smoke{animation:vehwind 1.8s ease-in-out infinite}.air{animation:vehair 1.8s ease-in-out infinite}
@keyframes vehspin{to{transform:rotate(360deg)}}@keyframes vehroad{to{stroke-dashoffset:-40px}}@keyframes vehflow{to{stroke-dashoffset:18px}}
@keyframes vehpulse{50%{opacity:.5}}@keyframes vehwind{50%{opacity:.35;transform:translateX(5px)}}@keyframes vehair{50%{opacity:.4;transform:translateY(-3px)}}
.noanim *{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

  const TILES = { // tile -> [icon, option, option of the matching charging / level reading]
    battery: 'mdi:car-electric', range: 'mdi:map-marker-distance', fuel: 'mdi:gas-station', fuel_range: 'mdi:map-marker-distance', charging_power: 'mdi:flash', charging_time: 'mdi:timer-sand',
    lock: 'mdi:lock', location: 'mdi:map-marker', odometer: 'mdi:counter', service_distance: 'mdi:wrench-clock',
  };
  const ICONS = { lock: 'mdi:lock', unlock: 'mdi:lock-open-variant', climate_start: 'mdi:fan', climate_stop: 'mdi:fan-off', engine_start: 'mdi:engine', engine_stop: 'mdi:engine-off', flash: 'mdi:car-light-high', honk: 'mdi:bugle', honk_flash: 'mdi:alarm-light', lock_reduced: 'mdi:lock-minus' };
  const TONE = { unavailable: 'dim', unknown: 'mid', updating: 'info', offline: 'mid', asleep: 'info', driving: 'ok', engine_on: 'ok', charging: 'ok', discharging: 'mid', done: 'ok', scheduled: 'info', fault: 'bad', power_fault: 'bad', starting: 'info', ready: 'info', no_power: 'mid', plugged: 'info', parked: 'dim' };
  // names of the parts are put together from a few words: "Door, front left"
  const NOUN = { door: 'door', window: 'window', tire: 'tire', low_beam: 'low_beam', high_beam: 'high_beam', drl: 'drl', position: 'position_light', turn: 'turn_light', brake: 'brake_light', fog: 'fog_light', reverse: 'reverse_light', plate: 'plate_light', side: 'side_light', hazard: 'hazard_light' };

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceVehicleCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const e = Object.values((hass && hass.entities) || {}).find((x) => DOMAINS.includes(x.platform) && x.device_id);
      return e ? { device: e.device_id } : { model: 'ex40' };
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (c.model && !CARS[c.model]) throw new Error(`Unknown model "${c.model}" (known: ${Object.keys(CARS).join(', ')})`);
      if (window.applianceSize) window.applianceSize(this, c);
      this._cancelArm(); this._c = { ...c }; this._sig = null; this._reg = null; this._ids = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      this._hass = h; if (!this._c) return;
      const registryChanged = this._reg !== h.entities;
      this._resolve();
      if (this._arm && (!this._available(this._arm) || this._btn[this._arm] !== this._armedId || h.states[this._armedId]?.state !== this._armedState)) this._cancelArm();
      const changed = window.applianceChanged(this, h, this._watch); // always called: it also adds the shared extra tiles and controls
      if (registryChanged || changed || !this._sig) this._render();
    }
    disconnectedCallback() { this._cancelArm(); }
    _cancelArm() {
      clearTimeout(this._armT);
      this._arm = this._armedId = this._armedState = null;
      this._armedUntil = 0;
      this._pending = null;
    }
    _available(b) {
      const id = this._btn[b], st = this._hass.states[id];
      if (!id || !st || st.state == null || st.state === 'unavailable') return false;
      if (b === 'lock' || b === 'unlock') return id.startsWith('lock.') && ['locked', 'unlocked'].includes(st.state);
      // A button can have no last-pressed timestamp yet.
      return /^(button|input_button)\./.test(id) || (/^(switch|script)\./.test(id) && /^(on|off)$/.test(st.state));
    }
    getCardSize() { return 9; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : partLabel(k, (x) => this._t(x)); }

    /* Entities: those of the config, completed with those of the same car. The lock found this way is only read, see _press(). */
    _resolve() {
      const h = this._hass, reg = h.entities || {}, c = this._c;
      if (this._ids && this._reg === reg) return;
      this._reg = reg;
      const list = Object.values(reg).filter((e) => DOMAINS.includes(e.platform) && e.device_id), manual = Object.keys(OPTIONS).map((k) => c[k]).filter(Boolean);
      const candidates = new Set(list.filter(e => !manual.length || manual.includes(e.entity_id)).map(e => e.device_id));
      const dev = c.device || (candidates.size === 1 ? [...candidates][0] : undefined);
      const mine = dev ? list.filter((e) => e.device_id === dev) : [];
      const map = MAPS.find((m) => mine.some((e) => e.platform === m.domain));
      const find = ([dom, ...keys] = []) => keys.map((k) => mine.find((e) => e.entity_id.startsWith(`${dom}.`)
        && (k.startsWith('dc:') ? h.states[e.entity_id]?.attributes?.device_class === k.slice(3) : e.translation_key === k))).find(Boolean)?.entity_id;
      this._ids = {}; this._btn = {};
      for (const k of Object.keys(OPTIONS)) { const id = c[k] || (map && map.options[k] && find(map.options[k])); if (id) this._ids[k] = id; }
      // Only a user-selected device may supply automatic command targets.
      for (const b of BUTTONS) {
        const lock = b === 'lock' || b === 'unlock';
        const explicit = lock ? c.entity_lock : c[`entity_btn_${b}`];
        const spec = map && (lock ? map.options.entity_lock : map.buttons[b]);
        const matches = c.device && spec && b !== 'unlock' ? mine.filter(e =>
          e.entity_id.startsWith(spec[0] + '.') && spec.slice(1).includes(e.translation_key)) : [];
        const id = explicit || (matches.length === 1 ? matches[0].entity_id : undefined);
        const owner = id && reg[id]?.device_id;
        if (id && !(owner && dev && owner !== dev)) this._btn[b] = id;
      }
      this._map = map;
      this._dev = dev && h.devices && h.devices[dev];
      const name = String((this._dev && this._dev.model) || '').toUpperCase();
      this._key = c.model || Object.keys(CARS).find((k) => new RegExp(CARS[k].match).test(name)) || 'ex40';
      const fuel = /PETROL|DIESEL|GASOLINE/.test(name) || this._ids.entity_fuel || this._ids.entity_fuel_range, elec = /ELECTRIC|RECHARGE/.test(name) || this._ids.entity_battery || this._ids.entity_range || this._ids.entity_charging;
      const p = CARS[this._key].power;
      this._pw = POWER.includes(c.powertrain) ? c.powertrain : fuel && elec ? 'plug_in_hybrid' : elec && !fuel ? 'electric' : fuel ? 'combustion' : p[0];
      this._watch = { ...this._ids, ...Object.fromEntries(Object.entries(this._btn).map(([k, v]) => [`b_${k}`, v])) };
    }
    _s(k) { return this._st(this._ids[k]); }
    // 'unavailable' or 'unknown' when a configured entity gives nothing, '' otherwise
    _na(k) { if (!this._ids[k]) return ''; const s = this._s(k), v = s ? String(s.state).trim().toLowerCase() : 'unavailable'; return !NA_RE.test(v) ? '' : v === 'unavailable' ? v : 'unknown'; }
    _v(k) { const s = this._s(k); return s && !this._na(k) ? String(s.state).trim().toLowerCase() : ''; }
    _n(k) { const v = parseFloat(this._v(k).replace(',', '.')); return isFinite(v) ? v : NaN; }
    // state of an integration in the words of the card
    _m(k) {
      const v = this._v(k); if (!v) return '';
      for (const m of this._map ? [this._map] : MAPS) { const t = (m.values[k] || {})[v]; if (t !== undefined) return t; }
      return v;
    }
    _unit(k) { return this._s(k)?.attributes?.unit_of_measurement || ''; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d }); }

    _charge() {
      const cs = this._m('entity_charging'), cc = this._m('entity_charger_connection'), cp = this._m('entity_charger_status');
      const plugged = /^(plugged|on|true)$/.test(cc), out = /^(unplugged|off|false)$/.test(cc);
      if (cc === 'fault' || cs === 'fault') return 'fault';
      if (cs === 'discharging') return cs;
      if (cs === 'charging' || /^(on|true)$/.test(cs)) return cp === 'starting' ? cp : 'charging';
      if (out) return cs === 'scheduled' ? 'scheduled_out' : '';
      if (cs === 'scheduled' || cs === 'done') return cs;
      if (cp === 'charging' && cs) return plugged ? 'plugged' : '';
      if (/^(power_fault|starting|ready|no_power|charging)$/.test(cp) && (plugged || !cc)) return cp;
      return plugged ? 'plugged' : '';
    }

    // everything the drawing and the texts need, read once
    _read() {
      const ids = Object.keys(this._ids), na = ids.map((k) => this._na(k)), r = { on: {}, open: [], warn: [] };
      const all = ids.length > 0 && na.every(Boolean), conn = this._m('entity_connection'), run = this._v('entity_engine'), drv = this._v('entity_driving');
      r.charge = this._pw === 'combustion' ? '' : this._charge();
      const using = conn === 'in_use' || /^(on|true|driving|d|r)$/.test(drv), engine = OPEN_RE.test(run) || run === 'running';
      r.sign = all ? (na.includes('unknown') ? 'unknown' : 'unavailable') : using ? 'in_use' : /^(asleep|offline|updating)$/.test(conn) ? conn : '';
      r.gone = all; r.engine = engine; r.using = using;
      r.connNa = !all && this._na('entity_connection');
      r.main = all ? r.sign : using ? 'driving' : r.sign || (engine ? 'engine_on' : r.charge === 'scheduled_out' ? 'scheduled' : r.charge || 'parked');
      return r;
    }

    _build() {
      const c = this._c, m = CARS[this._key], root = this._ensureRoot(), e = (k) => esc(window.applianceIcon(c, k, TILES[k] || ICONS[k]));
      const tiles = (Array.isArray(c.tiles) ? c.tiles : Object.keys(TILES)).filter((k) => TILES[k] && this._ids[`entity_${k}`] && !(this._pw === 'electric' && /^fuel/.test(k)) && !(this._pw === 'combustion' && /^(battery|range|charging)/.test(k)));
      const btns = (Array.isArray(c.controls) ? c.controls : []).filter((b) => BUTTONS.includes(b) && this._btn[b]);
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="head"><div class="title"></div><div class="badge"></div></div>
        <div class="stage">${drawing(m, this._pw, c.name || m.name).replace(/ID-/g, 'vh').replace('<svg ', '<svg class="veh" ')}</div><div class="alert"></div>
        <div class="tiles">${tiles.map((k) => `<div class="tile" data-k="${k}"><div class="l"><ha-icon icon="${e(k)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        <div class="btns">${btns.map((b) => `<button type="button" data-b="${b}"><ha-icon icon="${e(b)}"></ha-icon><span></span></button>`).join('')}</div></ha-card>`;
      this._card = root.querySelector('ha-card'); this._svg = root.querySelector('svg.veh');
      this._layers = {}; this._refs = {};
      this._svg.querySelectorAll('[data-l]').forEach((el) => { this._layers[el.dataset.l] = el; });
      this._svg.querySelectorAll('[data-r]').forEach((el) => { this._refs[el.dataset.r] = el; });
      const paint = PAINTS[m.colors.includes(c.car_color) || PAINTS[c.car_color] ? c.car_color : m.colors[0]], [, hex, metal] = paint, k = metal ? 1 : .7;
      [mix(hex, .26 * k), hex, mix(hex, -.16 * k), mix(hex, -.40 * k)].forEach((v, i) => this._svg.style.setProperty(`--vp${i}`, v));
      window.applianceBindIllus(this, this._svg, () => this._more(this._ids.entity_battery || this._ids.entity_fuel || this._ids.entity_lock || Object.values(this._ids)[0]));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._ids[`entity_${el.dataset.k}`])));
      root.querySelectorAll('.btns button').forEach((el) => el.addEventListener('click', (ev) => { ev.stopPropagation(); this._press(el.dataset.b); }));
    }

    _press(b) {
      const id = this._btn[b];
      if (!this.isConnected || !this._hass || !this._available(b)) { this._cancelArm(); return; }
      if (this._arm !== b || this._armedId !== id || Date.now() >= this._armedUntil) this._cancelArm();
      if (GUARDED.includes(b) && this._c.confirm !== false && this._arm !== b) {
        this._arm = b; this._armedId = id; this._armedState = this._hass.states[id].state;
        this._armedUntil = Date.now() + 4000;
        this._armT = setTimeout(() => { this._arm = null; this._render(); }, 4000);
        this._render(); return;
      }
      this._cancelArm();
      const pending = this._pending = {}, state = this._hass.states[id].state;
      const act = { action: 'toggle', entity: id };
      window.applianceConfirm(this, act, () => {
        if (!this.isConnected || this._pending !== pending || this._btn[b] !== id || !this._available(b) || this._hass.states[id]?.state !== state) return;
        this._pending = null;
        if (b === 'lock' || b === 'unlock') this._hass.callService('lock', b, { entity_id: id });
        else window.applianceToggle(this._hass, id);
      });
      this._render();
    }

    _render() {
      this._resolve();
      const sig = [this._key, this._pw, this._lang(T), ...Object.keys(this._ids), ...Object.keys(this._btn).filter((b) => this._btn[b])].join();
      if (this._sig !== sig) { this._build(); this._sig = sig; }
      const r = this._read(); this._draw(r); this._text(r);
    }

    _draw(r) {
      const on = {}, set = (k, tone) => { on[k] = tone || true; }, ids = this._ids, m = CARS[this._key], $ = this._refs, elec = this._pw !== 'combustion', burn = this._pw !== 'electric';
      const miss = (slot, ...keys) => { const n = keys.map((k) => this._na(k)); if (n.includes('unknown')) set(`w-${slot}-q`); else if (n.includes('unavailable')) set(`w-${slot}-x`); };
      const gap = (l, k) => { const n = this._na(k); if (n) set(`${l}-${n === 'unknown' ? 'q' : 'x'}`); };
      if (r.sign) set(`s-${r.sign}`); else if (r.connNa) set(`s-${r.connNa}`);
      if (r.gone) { set(r.sign === 'unknown' ? 'fog' : 'ghost'); set(r.sign === 'unknown' ? 'fog2' : 'ghost2'); }
      else {
        for (const p of PARTS) {
          const k = `entity_${p}`, v = this._v(k), na = this._na(k); if (!ids[k]) continue;
          if (na) { set(`n-${p}`, na); continue; }
          if (!OPEN_RE.test(v)) continue;
          if (p.startsWith('tire_')) { r.warn.push(p); set(`t-${p}`); set(p); set('w-tire', 'bad'); continue; }
          r.open.push(p);
          const aj = v === 'ajar' && p.startsWith('window_') ? '-ajar' : '';
          if (p === 'charge_flap') { set('port', 'warn'); set('t-port', 'warn'); } else { set(p + aj); set(`t-${p}${aj}`); }
        }
        for (const f of FLUIDS) if (OPEN_RE.test(this._v(`entity_${f}`))) { r.warn.push(f); set(`t-${f}`); set(`w-${f}`, f === 'washer_fluid' ? 'info' : f === 'brake_fluid' ? 'bad' : 'mid'); }
        for (const b of BULBS) if (OPEN_RE.test(this._v(`entity_bulb_${b}`))) { r.warn.push(`bulb_${b}`); set(`b-${b}`); set('w-bulb', 'mid'); } else if (this._na(`entity_bulb_${b}`)) set(`n-bulb_${b}`, this._na(`entity_bulb_${b}`));
        const sv = this._m('entity_service'), lvl = OPEN_RE.test(sv) ? 'due' : sv;
        if (/^(soon|due|overdue|check)$/.test(lvl)) { r.warn.push(`service_${lvl}`); set(`t-service-${lvl}`); set('w-service', lvl === 'overdue' ? 'bad' : 'mid'); }
        const lk = this._v('entity_lock');
        if (/^(locked|unlocked|locking|unlocking|jammed)$/.test(lk)) { const t = { locked: 'ok', unlocked: 'mid', jammed: 'bad' }[lk] || 'info'; set(`t-${lk}`); set('h-lock', t); set(/^unlock/.test(lk) ? 'w-unlock' : 'w-lock', t); }
        r.lock = lk;
        // moving, engine, cabin
        if (r.using) { set('road'); set('w-engine', 'ok'); set('lights'); set('lights2'); }
        if (r.engine) { set(burn ? 'exhaust' : 'ready'); set('w-engine', 'ok'); set('beam'); set('beam2'); set('lights'); set('lights2'); }
        const cl = this._v('entity_climate'), ca = String(this._s('entity_climate')?.attributes?.hvac_action || cl).toLowerCase();
        if (cl && !/^(off|false|0|idle|inactive|not_active)$/.test(cl)) { const t = /heat/.test(ca) ? 'mid' : /cool/.test(ca) ? 'info' : 'ok'; set('clim', t); r.clim = true; set('w-climate', t); }
        // charging
        const ch = r.charge;
        if (elec && ch) {
          const tone = /fault/.test(ch) ? 'bad' : /^(charging|done)$/.test(ch) ? 'ok' : ch === 'discharging' ? 'mid' : 'info';
          if (ch === 'scheduled_out') set('ch-scheduled');
          else {
            set('cable'); set(`ch-${ch}`); set('port', tone); set('t-port', tone); set('t-port-lit', tone); set(ch === 'charging' ? 'w-bolt' : 'w-plug', tone);
            const ty = this._m('entity_charging_type'); if (ty === 'dc' || ty === 'ac') set(ty); else gap('type', 'entity_charging_type');
            if (ch === 'charging') { set('flow-in'); set('soc-run'); } if (ch === 'discharging') { set('flow-out'); set('soc-run'); } if (ch === 'fault') set('car-fault');
          }
        }
        const lo = this._v('entity_location');
        if (lo) set(lo === 'home' ? 'home' : /^(not_home|away)$/.test(lo) ? 'away' : 'zone'); else if (this._na('entity_location')) set(this._na('entity_location') === 'unknown' ? 'loc-q' : 'loc-x');
        const dir = this._n('entity_direction'); if (!isNaN(dir)) { set('compass'); $.dir.style.transform = `rotate(${dir}deg)`; } else gap('dir', 'entity_direction');
        // warning strip: what the car does not say
        miss('lock', 'entity_lock'); miss('tire', ...CORNERS.map((x) => `entity_tire_${x}`)); FLUIDS.forEach((f) => miss(f, `entity_${f}`)); miss('service', 'entity_service'); miss('bulb', ...BULBS.map((b) => `entity_bulb_${b}`));
        miss('engine', 'entity_engine', 'entity_driving'); miss('climate', 'entity_climate'); if (elec) miss('plug', 'entity_charging', 'entity_charger_connection', 'entity_charger_status');
      }
      // levels
      const pct = (v) => Math.max(0, Math.min(100, v)), soc = this._n('entity_battery'), tone = (v) => (v <= 10 ? 'var(--veh-bad)' : v <= 20 ? 'var(--veh-mid)' : '');
      if (elec) {
        const w = +$.soc.dataset.w, x = +$.soc.getAttribute('x'), tg = this._n('entity_charge_target');
        $.soc.setAttribute('width', isNaN(soc) || r.gone ? 0 : f1(pct(soc) / 100 * w)); $.soc.style.fill = tone(soc);
        $.run.setAttribute('d', $.run.dataset.d + f1(Math.max(8, pct(soc || 0) / 100 * w - 4)));
        if (!r.gone && this._na('entity_battery')) set(this._na('entity_battery') === 'unknown' ? 'soc-q' : 'soc-x');
        if (!isNaN(tg)) { set('soc-target'); $.target.setAttribute('transform', `translate(${f1(x + pct(tg) / 100 * w)} 0)`); } else if (!r.gone) gap('tgt', 'entity_charge_target');
      }
      const fu = this._n('entity_fuel'), un = this._unit('entity_fuel'), cap = Number(this._c.tank_capacity) || (this._pw === 'plug_in_hybrid' && m.tank_phev) || m.tank || 60;
      r.fuel = isNaN(fu) ? NaN : pct(un === '%' ? fu : (/gal/i.test(un) ? fu * 3.785 : fu) / cap * 100);
      if (burn) {
        const h = +$.fuel.dataset.h * (isNaN(r.fuel) || r.gone ? 0 : r.fuel) / 100;
        $.fuel.setAttribute('height', f1(h)); $.fuel.setAttribute('y', f1(+$.fuel.dataset.y - h)); $.fuel.style.fill = tone(r.fuel);
        if (!r.gone) { if (r.fuel <= 12) set('w-fuel', 'mid'); miss('fuel', 'entity_fuel'); if (this._na('entity_fuel')) set(this._na('entity_fuel') === 'unknown' ? 'fuel-q' : 'fuel-x'); }
      }
      // range: electric part, then fuel part
      const re = elec ? this._n('entity_range') : NaN, rf = burn ? this._n('entity_fuel_range') : NaN, mi = /^mi/i.test(this._unit('entity_range') || this._unit('entity_fuel_range'));
      const max = Number(this._c.range_max) || (burn ? (mi ? 600 : 1000) : mi ? 400 : 700), W = VW - 16, wd = (v) => (isNaN(v) || r.gone ? 0 : Math.max(0, Math.min(1, v / max)) * W), a = wd(re), b = Math.min(W - a, wd(rf));
      $.rng.setAttribute('width', f1(a)); $.rng.style.fill = tone(isNaN(soc) ? re / max * 200 : soc); $.rngf.setAttribute('width', f1(b)); $.rngf.setAttribute('x', f1(8 + a)); $.rngf.style.fill = tone(r.fuel);
      const rn = [elec && this._na('entity_range'), burn && this._na('entity_fuel_range')]; if (!r.gone && (rn[0] || rn[1])) set(rn.includes('unknown') ? 'rng-q' : 'rng-x');
      if (this._max !== `${max}${mi}` || !$.ticks.firstChild) { this._max = `${max}${mi}`; $.ticks.innerHTML = [0, .25, .5, .75, 1].map((q) => `<text x="${f1(8 + q * W)}" y="472" text-anchor="${q === 0 ? 'start' : q === 1 ? 'end' : 'middle'}">${esc(this._fmt(max * q))}${q === 1 ? (mi ? ' mi' : ' km') : ''}</text>`).join(''); }
      for (const [k, el] of Object.entries(this._layers)) {
        const v = on[k]; el.style.display = v ? '' : 'none';
        if (typeof v === 'string') { if (k.startsWith('n-')) el.setAttribute('class', v === 'unknown' ? 'nu' : 'nx'); else el.style.color = `var(--veh-${v})`; }
      }
      this._card.className = `${r.sign ? `s-${r.sign}` : ''}${this._c.animations === false ? ' noanim' : ''}`.trim();
    }

    _text(r) {
      const root = this._root, c = this._c, q = (s) => root.querySelector(s), title = c.name || (this._dev && (this._dev.name_by_user || this._dev.name)) || CARS[this._key].name;
      const none = !Object.keys(this._ids).length, main = none ? this._t('no_vehicle') : this._l(r.main);
      q('.title').textContent = title; const bd = q('.badge'); bd.textContent = main; bd.title = main; bd.style.setProperty('--bc', `var(--veh-${TONE[r.main] || 'dim'})`);
      this._svg.setAttribute('aria-label', `${title}: ${main}`);
      const parts = [], sep = /^fr/.test(this._lang(T)) ? ' : ' : ': ';
      const bulbs = r.warn.filter((k) => k.startsWith('bulb_'));
      parts.push(...r.warn.filter((k) => !bulbs.includes(k)).map((k) => this._l(k)));
      if (bulbs.length) parts.push(`${this._t('bulb')}${sep}${bulbs.map((k) => this._l(k)).join('; ')}`);
      if (r.open.length) parts.push(`${this._t('open')}${sep}${r.open.map((k) => this._l(k)).join('; ')}`);
      if (!r.gone && r.main !== r.charge && r.charge && r.charge !== 'scheduled_out') parts.push(this._l(r.charge));
      if (r.clim) parts.push(this._l('climate_on'));
      const al = q('.alert'); al.textContent = parts.join(' · '); al.title = al.textContent; al.classList.toggle('on', r.warn.length + r.open.length > 0);
      const num = (k, d) => { const n = this._n(`entity_${k}`); return [this._fmt(n, d), isNaN(n) ? '' : this._unit(`entity_${k}`)]; };
      const VAL = {
        charging_power: () => { const w = window.applianceWatts(this._s('entity_charging_power')); return this._v('entity_charging_power') && isFinite(w) ? [this._fmt(w / 1000, 1), 'kW'] : ['--', '']; },
        charging_time: () => { const n = this._n('entity_charging_time') * (/^h/.test(this._unit('entity_charging_time')) ? 60 : 1); return isNaN(n) ? ['--', ''] : n < 60 ? [this._fmt(n), 'min'] : [`${Math.floor(n / 60)} h ${String(Math.round(n % 60)).padStart(2, '0')}`, '']; },
        lock: () => [r.lock ? this._l(r.lock) : '--', ''],
        location: () => { const s = this._s('entity_location'), v = this._v('entity_location'); return [!v ? '--' : v === 'home' ? this._l('home') : /^(not_home|away)$/.test(v) ? this._l('away') : s.state, '']; },
      };
      root.querySelectorAll('.tile[data-k]').forEach((el) => {
        const k = el.dataset.k, [v, u] = VAL[k] ? VAL[k]() : num(k, 0);
        el.querySelector('.lbl').textContent = this._l(k);
        const sm = document.createElement('small'); sm.textContent = u; el.querySelector('.v').replaceChildren(String(v), sm);
      });
      root.querySelectorAll('.btns button').forEach((el) => {
        const b = el.dataset.b, arm = this._arm === b;
        el.disabled = !this._available(b); el.classList.toggle('arm', arm);
        el.querySelector('span').textContent = arm ? this._t('confirm') : this._l(`btn_${b}`); el.title = this._l(`btn_${b}`);
      });
    }
  }

  // text of a part (door_fl, bulb_low_beam_left…) from the words of the language; anything else is a key of its own
  function partLabel(k, t) {
    const b = k.replace(/^bulb_/, ''), m = b.match(/^(.+)_(fl|fr|rl|rr|left|right|center|front|rear)$/), n = m && NOUN[m[1]];
    if (n) return `${t(n)}, ${t(`pos_${m[2]}`)}`;
    return k.startsWith('bulb_') && NOUN[b] ? t(NOUN[b]) : t(k);
  }

  /* ---- visual editor ---- */
  class ApplianceVehicleCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = e.detail.value;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
          this._draw();
        });
        this.appendChild(this._form);
      }
      const l = window.applianceLang(T, this._c, this._hass), t = (k) => (T[l] || {})[k] ?? T.en[k] ?? k, sel = (options, multiple) => ({ select: { mode: multiple ? 'list' : 'dropdown', ...(multiple ? { multiple: true } : {}), options } });
      const car = CARS[this._c.model], cols = car ? car.colors : Object.keys(PAINTS), ent = (name, domain) => ({ name, selector: { entity: { domain } } });
      const box = (title, icon, names) => ({ type: 'expandable', name: '', flatten: true, title, icon, schema: names.map((k) => ent(k, OPTIONS[k])) });
      const has = (re) => Object.keys(OPTIONS).filter((k) => re.test(k)), P1 = /_(door|window|hood|tailgate|sunroof|tank_lid|charge_flap|lock)/, P2 = /_(tire|brake_fluid|oil|coolant|washer|service)/, P3 = /_bulb_/;
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { filter: DOMAINS.map((integration) => ({ integration })) } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: sel(Object.entries(CARS).map(([value, m]) => ({ value, label: `${m.make} ${m.name}` }))) },
        { name: 'car_color', selector: sel(cols.map((value) => ({ value, label: PAINTS[value][0] }))) },
        { name: 'powertrain', selector: sel(POWER.map((value) => ({ value, label: t(value) }))) },
        { type: 'grid', name: '', schema: [{ name: 'tank_volume_l', selector: { number: { min: 10, max: 150, step: 1, mode: 'box', unit_of_measurement: 'L' } } }, { name: 'range_max', selector: { number: { min: 50, max: 2000, step: 50, mode: 'box' } } }].map((x) => (x.name === 'tank_volume_l' ? { ...x, name: 'tank_capacity' } : x)) },
        { name: 'controls', selector: sel(BUTTONS.map((value) => ({ value, label: t(`btn_${value}`) })), true) },
        { name: 'confirm', selector: { boolean: {} }, default: true },
        { name: 'tiles', selector: sel(Object.keys(TILES).map((value) => ({ value, label: t(value) })), true) },
        box(t('sec_general'), 'mdi:car', has(/./).filter((k) => !P1.test(k) && !P2.test(k) && !P3.test(k))),
        box(t('sec_openings'), 'mdi:car-door', has(P1)), box(t('sec_warnings'), 'mdi:car-tire-alert', has(P2)), box(t('bulb'), 'mdi:car-light-alert', has(P3)),
        { type: 'expandable', name: '', flatten: true, title: t('sec_buttons'), icon: 'mdi:gesture-tap-button', schema: BUTTONS.slice(2).map((b) => ent(`entity_btn_${b}`, ['button', 'switch', 'script', 'input_button'])) },
        { name: 'labels', selector: { object: {} } }, { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } }, ...(window.applianceControlFields || []),
        ...window.applianceActionFields, window.applianceLanguageField(T),
        { name: 'animations', selector: { boolean: {} }, default: true },
      ];
      const REN = { model: 'car_model', tank_capacity: 'tank_volume', controls: 'vehicle_controls', confirm: 'vehicle_confirm', tiles: 'vehicle_tiles', range_max: 'vehicle_range_max', powertrain: 'vehicle_powertrain' };
      this._form.computeLabel = (s) => {
        const k = s.name.replace(/^entity_/, '');
        if (s.name.startsWith('entity_')) return partLabel({ charging: 'charging_state', driving: 'driving_state' }[k] || k, t);
        return window.applianceEditorLabel(REN[s.name] || s.name, this._hass);
      };
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', ApplianceVehicleCardEditor);

  window.applianceDefine(TAG, ApplianceVehicleCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Car seen from the side and from above: doors, windows, lights, tires, fluids, charging, battery, fuel, range (Volvo).',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/vehicle.md',
  });
})();
