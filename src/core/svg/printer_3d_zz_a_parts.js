/* Parts shared by the drawn 3D printers (any brand): colours, printed part, screen, camera, spools, nozzle.
   Each printer is drawn in its own units (mm or a front-view grid) inside one scaled group made by pdWrap, so its proportions are the real ones.
   Movements and state colours: .p3-pd in printer-3d.css, with classes on groups:
   .pd-x head, .pd-gantry gantry that rises, .pd-zbed bed that goes down, .pd-bed bed that moves front to back (it slides a little up and down, it never changes size), .pd-reel spool seen from the front.
   Variables given to pdWrap: --zh travel of the bed or gantry, --zp how far it moves away when idle, --sw half sweep of the head, --park parked head.
   Loaded before the brand files (alphabetical order). */
const PD_BASE = `<linearGradient id="ID-fil" x1="0" x2="1"><stop offset="0" style="stop-color:color-mix(in srgb, var(--fil) 65%, #000)"/><stop offset=".42" style="stop-color:var(--fil)"/><stop offset="1" style="stop-color:color-mix(in srgb, var(--fil) 60%, #000)"/></linearGradient>
<linearGradient id="ID-k2frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d3d7dc"/><stop offset=".45" stop-color="#a3a9b0"/><stop offset="1" stop-color="#7b8189"/></linearGradient>
<linearGradient id="ID-k2glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262b31"/><stop offset="1" stop-color="#0b0d10"/></linearGradient>
<linearGradient id="ID-k2round" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="ID-k2dome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd6de" stop-opacity=".34"/><stop offset=".3" stop-color="#5a626b" stop-opacity=".16"/><stop offset="1" stop-color="#14171a" stop-opacity=".3"/></linearGradient>
<linearGradient id="ID-k2rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7eb"/><stop offset="1" stop-color="#767d85"/></linearGradient>
<linearGradient id="ID-k2pei" x1="0" x2="1"><stop offset="0" stop-color="#4a4030"/><stop offset=".5" stop-color="#8a754c"/><stop offset="1" stop-color="#4a4030"/></linearGradient>
<radialGradient id="ID-k2lamp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".5" stop-color="#dfe9ff" stop-opacity=".22"/><stop offset="1" stop-color="#dfe9ff" stop-opacity="0"/></radialGradient>
<radialGradient id="ID-glow"><stop offset="0" style="stop-color:var(--p3-tip)"/><stop offset=".4" style="stop-color:var(--p3-tip)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--p3-tip)" stop-opacity="0"/></radialGradient>
<pattern id="ID-layers" width="4" height="1.3" patternUnits="userSpaceOnUse"><rect width="4" height=".5" fill="#000" opacity=".2"/></pattern>
`;
// "no connection" mark, shown when the state is unknown or unavailable
const PD_LOST = `<g class="pd-lost"><circle cx="60" cy="92" r="12" fill="#0b0d10" fill-opacity=".85" stroke="#fff" stroke-width="1.2"/><g class="pd-sig"><path d="M52.5 89.5Q60 82.5 67.5 89.5M55 93Q60 88.5 65 93M57.5 96.3Q60 94.2 62.5 96.3" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/><circle cx="60" cy="98.7" r="1.3" fill="#fff"/><path d="M52.5 99.5L67.5 84.5" stroke="#ff5252" stroke-width="2" stroke-linecap="round"/></g><g class="pd-unk"><path d="M55.6 88.6A4.5 4.5 0 1 1 62.2 92.5Q60 93.7 60 95.7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="60" cy="99.8" r="1.7" fill="#fff"/></g></g>`;
const PD_DEFS = `${PD_BASE}<linearGradient id="ID-pdwhite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".55" stop-color="#e6e9ec"/><stop offset="1" stop-color="#c3c8cd"/></linearGradient>
<linearGradient id="ID-pdgrey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9afb6"/><stop offset="1" stop-color="#757c84"/></linearGradient>
<linearGradient id="ID-pdcoal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d646c"/><stop offset=".5" stop-color="#424850"/><stop offset="1" stop-color="#2c3137"/></linearGradient>
<linearGradient id="ID-pdpost" x1="0" x2="1"><stop offset="0" stop-color="#6c747c"/><stop offset=".35" stop-color="#4a5158"/><stop offset="1" stop-color="#2d3237"/></linearGradient>
<linearGradient id="ID-pdpostw" x1="0" x2="1"><stop offset="0" stop-color="#fafbfc"/><stop offset=".5" stop-color="#dde1e5"/><stop offset="1" stop-color="#b3b9bf"/></linearGradient>
<linearGradient id="ID-pdgold" x1="0" x2="1"><stop offset="0" stop-color="#9a7a36"/><stop offset=".5" stop-color="#dcb96a"/><stop offset="1" stop-color="#9a7a36"/></linearGradient>
<linearGradient id="ID-pddark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5057"/><stop offset="1" stop-color="#23272b"/></linearGradient>
<linearGradient id="ID-pdcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#e8f0ff" stop-opacity="0"/></linearGradient>
<clipPath id="ID-obj"><rect class="objclip" data-b="114" data-h="32" x="40" y="114" width="40" height="0"/></clipPath>`;
const pdFil = (i) => (i ? `var(--ams${i}, ${["var(--fil)", "#2fb34a", "#c04be0", "#2f6fd6"][i - 1] || "#8d949b"})` : "var(--fil)");
// the part being printed, on a grid of its own (base at 60, 114; 28 wide, 32 high), placed at (cx, y) and enlarged k times; heat rises from the bed
const pdPart = (cx, y, k) => `<g transform="translate(${cx} ${y}) scale(${k}) translate(-60 -114)">
<g class="bedheat"><path d="M45 112q-2-3 0-6t0-6"/><path d="M55 112q-2-3 0-6t0-6"/><path d="M65 112q-2-3 0-6t0-6"/><path d="M75 112q-2-3 0-6t0-6"/></g>
<g clip-path="url(#ID-obj)"><g class="object"><path d="M50 114C47 106 46 100 49 93C51 88 53 85 53 82H67C67 85 69 88 71 93C74 100 73 106 70 114Z" fill="url(#ID-fil)"/><path d="M50 114C47 106 46 100 49 93C51 88 53 85 53 82H67C67 85 69 88 71 93C74 100 73 106 70 114Z" fill="url(#ID-layers)"/></g></g></g>`;
// touchscreen: text (font size f), progress bar, frame lit in the colour of the state
const pdScreen = (x, y, w, h, r, f) => `<rect class="pd-scr" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke-width="${h * .07}"/>
<g style="--lf:${f}px"><text class="lcd pd-lcd" text-rendering="geometricPrecision" x="${x + w / 2}" y="${y + h * .44}" text-anchor="middle" dominant-baseline="central" fill="#7ec8e3">OFF</text></g>
<g class="p3-bar"><rect x="${x + w * .12}" y="${y + h * .76}" width="${w * .76}" height="${h * .11}" rx="${h * .055}" fill="#3a3f47"/><rect class="p3-bar-fill" x="${x + w * .12}" y="${y + h * .76}" width="${w * .76}" height="${h * .11}" rx="${h * .055}" fill="#3ddc84"/></g>`;
const pdCam = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0b0d10" stroke="#59616a" stroke-width="${r * .25}"/><circle class="pd-cam" cx="${x}" cy="${y}" r="${r * .45}"/>`;
// spool seen edge-on; i: tray 1 to 4, or 0 for a single spool (colour of the filament); tube: path of its feed tube, tw wide, coloured while the tray is loaded.
// The .p1-sp groups must follow the order of the trays.
const pdSpool = (i, x, y, w, h, tube, tw) => {
  const f = w * .14, n = Math.max(4, Math.round(h / (w * .3))), st = h * .88 / n, line = (style, k) => (tube ? `<path d="${tube}" fill="none" ${style} stroke-width="${tw * k}" stroke-linecap="round"/>` : "");
  return `${line(`stroke="#aab2ba" stroke-opacity=".5"`, 1)}<rect x="${x + w * .2}" y="${y + h * .08}" width="${w * .6}" height="${h * .84}" rx="${w * .06}" fill="#22262b"/>
<g class="${i ? `p1-sp p1-sp${i}` : "pd-one"}"><path d="M${x + f} ${y + h * .06}H${x + w - f}V${y + h * .94}H${x + f}Z" style="fill:${pdFil(i)}"/>
<g class="p1-wind">${Array.from({ length: n }, (_, k) => `<rect x="${x + f}" y="${y + h * .06 + (k + .4) * st}" width="${w - 2 * f}" height="${st * .22}" fill="#fff" opacity=".32"/>`).join("")}</g>
<rect x="${x + f}" y="${y + h * .06}" width="${w - 2 * f}" height="${h * .88}" fill="url(#ID-k2round)"/>${line(`style="stroke:${pdFil(i)}"`, .6)}
${i ? `<rect class="p1-act pd-act" x="${x - f * .4}" y="${y - f * .4}" width="${w + f * .8}" height="${h + f * .8}" rx="${f}"/>` : ""}</g>
<rect x="${x}" y="${y}" width="${f}" height="${h}" rx="${f / 2}" fill="#4a5158"/><rect x="${x + w - f}" y="${y}" width="${f}" height="${h}" rx="${f / 2}" fill="#3b4148"/><rect x="${x + f * .25}" y="${y + h * .04}" width="${f * .25}" height="${h * .92}" fill="#fff" opacity=".25"/>`;
};
// clear feed tube: dark edge and light core, visible on a light and a dark theme
const pdTube = (d, w) => `<path d="${d}" fill="none" stroke="#868f98" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#eef1f4" stroke-width="${(w * .55).toFixed(1)}" stroke-linecap="round"/>`;
// spool seen from the front: it turns while printing
const pdReel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a2f34"/><circle cx="${x}" cy="${y}" r="${r * .86}" style="fill:var(--fil)"/>${[.78, .69, .6].map((k) => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="${r * .03}"/>`).join("")}
<g class="pd-reel"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#4a5158" stroke-width="${r * .06}"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="#363c42"/>${[0, 120, 240].map((a) => `<rect x="${x - r * .07}" y="${y - r * .97}" width="${r * .14}" height="${r * .8}" rx="${r * .06}" fill="#4a5158" fill-opacity=".85" transform="rotate(${a} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="${r * .17}" fill="#14171a"/></g>`;
const pdNozzle = (x, y, k) => `<path d="M${x - 2 * k} ${y - 3 * k}H${x + 2 * k}L${x + .8 * k} ${y}H${x - .8 * k}Z" fill="#c9a43a" stroke="#8a6d1f" stroke-width="${k * .3}"/><circle class="p3-tip" cx="${x}" cy="${y}" r="${4.4 * k}" fill="url(#ID-glow)"/>`;
// light strip (x, y, w, h) and the beam down to the bed (path); lit with `light`, or while printing and heating
const pdLamp = (x, y, w, h, beam) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#dfe6ec"/><rect class="p1-lamp" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff"/><path class="p1-lamp pd-cone" d="${beam}" fill="url(#ID-pdcone)"/>`;
// cls: classes of the group, s: scale, (tx, ty): place in the 120 x 140 picture, vars: CSS variables, rx: half width of the shadow, defs: extra clip paths
const pdWrap = (cls, s, tx, ty, vars, rx, body, defs = "") => `<defs>${DEFS}
${PD_DEFS}${defs}</defs>
<ellipse cx="60" cy="134.5" rx="${rx.toFixed(1)}" ry="3.4" fill="url(#ID-shadow)"/>
<g class="p3-pd ${cls}" style="--aw:${(.9 / s).toFixed(2)};${vars}" transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})">${body}</g>${PD_LOST}`;
const pdVars = (zh, zp, sw, park) => `--zh:${zh.toFixed(1)}px;--zp:${zp.toFixed(1)}px;--sw:${sw.toFixed(1)}px;--park:${park.toFixed(1)}px`;
const pdClip = (id, x, y, w, h, r = 0) => `<clipPath id="ID-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>`;
