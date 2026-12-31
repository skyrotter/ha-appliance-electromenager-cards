/* LG Series 5 AI front loader, option model of the washer card: lg_series5 (white, black panel, ezDispense), lg_series5_white (white panel) and lg_series5_black (LG's "Matte Black", a dark brushed charcoal).
   Drawn in SVG, no photo. Measured on LG's own pictures and data sheet (600 x 850 x 565 mm); shares of the width and height of the body, which is 88 x 122.4 here:
   panel 11.9 % high, drawer seam at 35 %, dial centre 50.3 / 5.4 %, display 70 to 97 %, door 87.7 % wide with its centre at 46.2 %, flap 70 to 95 % and 85.5 to 98 %.
   Front view only: `view: side` keeps this drawing. The drum, water, foam, display, LEDs, dial and door use the shared classes,
   drawn in the generic coordinates (drum centred on 60,80, dial on 93,21) and moved by a parent <g>.
   Only these drawings have .dose (ezDispense tanks), .stm (steam), .frz (frost protection), .lgdim (light of the drum) and an empty drum (.lgs5): see the LG ThinQ part of washer-dryer.css.
   It wraps SVG.washer. */
// ---- helpers of the LG drawings: gradients, arc of light round 0,0 (degrees, 0 on the right, clockwise), ring of round holes, brushed metal
const lgGrad = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => `<linearGradient id="ID-${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${lgStops(stops)}</linearGradient>`;
const lgRad = (id, stops, r, cx = 0, cy = 0) => `<radialGradient id="ID-${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">${lgStops(stops)}</radialGradient>`;
const lgStops = (stops) => stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? "" : ` stop-opacity="${a}"`}/>`).join("");
const lgArc = (r, a, b, stroke, w, o = 1) => { const p = (t) => `${(r * Math.cos(t * Math.PI / 180)).toFixed(2)} ${(r * Math.sin(t * Math.PI / 180)).toFixed(2)}`; return `<path d="M${p(a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${p(b)}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round"/>`; };
const lgBrush = (id, light, dark) => {
  let r = 11; const next = (n) => (r = (r * 1103 + 377) % 9973) % n, set = (from) => Array.from({ length: 21 }, (_, i) => `M${next(80) - 10} ${(from + i * .36).toFixed(2)}h${26 + next(70)}`).join("");
  return `<pattern id="ID-${id}" width="120" height="7.56" patternUnits="userSpaceOnUse"><path d="${set(.1)}" stroke="#fff" stroke-opacity="${light}" stroke-width=".13"/><path d="${set(.28)}" stroke="#000" stroke-opacity="${dark}" stroke-width=".13"/></pattern>`;
};
// body: left edge, middle, right edge, outline, filter flap, door recess, recess outline, light along the edges
const LG_S5_BODY = {
  white: ["#dcdcdb", "#fbfaf8", "#cbcccd", "#bfc3c7", "#f9f8f6", "#eceded", "#c6cacf", 0],
  black: ["#49484d", "#403f44", "#323136", "#29282c", "#3c3b40", "#37363b", "#29282c", .16],
};
// body: top left, bottom right, outline, light on the edges; panel: left, middle, right; print; slot of the drawer: hole, grip top, grip bottom
const LG_S5 = {
  ez: ["#f8f7f5", "#ebe8e6", "#d3d2d0", .9, "#4c4b51", "#323238", "#1f1f24", "#d3d4d8", "#0c0c0f", "#55545a", "#3c3b41"],
  white: ["#f8f7f5", "#ebe8e6", "#d3d2d0", .9, "#fbfaf9", "#f5f3f1", "#eeecea", "#55565a", "#d2d0ce", "#f0eeec", "#fbfaf9"],
  black: ["#4d4c51", "#3a393e", "#1f1e22", .3, "#525156", "#47464b", "#3b3a3f", "#d3d4d8", "#151417", "#5b5a60", "#47464b"],
};
const lgS5Cloth = `<g class="clothes"><path d="M32 86.6Q35.6 81.6 42.4 84Q47.6 79.6 54 83.4Q60.6 79.4 67 83.2Q73.6 80.6 78.4 84.8Q85 83.4 88 88V108H32Z" fill="#d9d5cb"/>
<path d="M54 83.4Q60.6 79.4 67 83.2Q71 86 70 92Q64 96.6 57 94Q51.6 90 54 83.4Z" fill="url(#ID-lgc1)"/><path d="M57.4 85.4Q62 83.2 65.4 86.2M57 89.4Q62.6 87.4 67.4 90.4" fill="none" stroke="#a9a498" stroke-width=".5" stroke-linecap="round"/>
<path d="M32 86.6Q35.6 81.6 42.4 84Q50 86 50.4 93Q48.4 101.4 40 102.4Q32 100 32 86.6Z" fill="url(#ID-lgc2)"/><path d="M36.4 87.4Q42 86.2 45.4 91.4M35.6 91.4Q40.6 91 43.4 96" fill="none" stroke="#7f98be" stroke-opacity=".8" stroke-width=".5" stroke-linecap="round"/><path d="M47.4 87.6Q48.6 92 45.6 97.6" fill="none" stroke="#1b2a45" stroke-opacity=".6" stroke-width=".7" stroke-linecap="round"/>
<path d="M68.4 88Q70.6 82.4 78.4 84.8Q85 83.4 88 88Q88 99.4 79.6 103.4Q70.6 101 68.4 88Z" fill="url(#ID-lgc3)"/><path d="M73 87.4Q78.6 87.6 80.8 93M71.8 91.4Q75.4 93 76.4 98" fill="none" stroke="#efb39d" stroke-opacity=".8" stroke-width=".5" stroke-linecap="round"/><path d="M83.6 87Q84.4 92.6 80.6 97.4" fill="none" stroke="#6f2f1f" stroke-opacity=".5" stroke-width=".7" stroke-linecap="round"/>
<path d="M44 98.6Q47.4 91.4 55 93.6Q62.4 89.8 69 94.4Q75 97.6 75.4 108H43.6Q42 102.6 44 98.6Z" fill="url(#ID-lgc4)"/><path d="M48.6 97Q55.4 94 60.6 98.2M57.4 101.6Q63.8 97.6 69.8 101.6" fill="none" stroke="#c7d5cb" stroke-opacity=".85" stroke-width=".5" stroke-linecap="round"/><path d="M62.6 94.4Q65.6 98 64.4 104" fill="none" stroke="#33483c" stroke-opacity=".5" stroke-width=".7" stroke-linecap="round"/></g>`;
// drum: polished back plate with three curved panels, the arms between them and the pale hub; the laundry turns with it
const lgS5Drum = `<g class="drum"><g transform="translate(60 80)"><circle r="28.4" fill="url(#ID-lgarm)"/>
${[0, 120, 240].map((t) => `<g transform="rotate(${t})"><path d="M-2.4 7H2.4L3.4 28H-3.4Z" fill="url(#ID-lgstreak)" opacity=".2"/><path d="M-1.4 9H-.7L.2 28H-1.6Z" fill="url(#ID-lgstreak)" opacity=".6"/><path d="M1.9 10H2.4L3.2 28H2.2Z" opacity=".22"/></g>`).join("")}
${[0, 120, 240].map((t) => `<g transform="rotate(${t})"><path d="M-23-17.6A45 45 0 0 0 23-17.6A29 29 0 0 0-23-17.6Z" fill="url(#ID-lgband)"/><path d="M-19.4-21.4A33 33 0 0 0 19.4-21.4A29 29 0 0 0-19.4-21.4Z" fill="url(#ID-lgpan)"/>
<path d="M-23-17.6A45 45 0 0 0 23-17.6" fill="none" stroke="#fff" stroke-opacity=".72" stroke-width=".75"/><path d="M-22.4-16.6A45 45 0 0 0 22.4-16.6" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".8"/><path d="M-19.4-21.4A33 33 0 0 0 19.4-21.4" fill="none" stroke="#f4f5f6" stroke-opacity=".6" stroke-width=".6"/>
<path d="M-15.4-21.6A26.5 26.5 0 0 1 15.4-21.6" fill="none" stroke="#17181a" stroke-width="1" stroke-linecap="round" stroke-dasharray="0 2.14"/><path d="M-12.4-21.4A24.8 24.8 0 0 1 12.4-21.4" fill="none" stroke="#17181a" stroke-width=".85" stroke-linecap="round" stroke-dasharray="0 2.1"/></g>`).join("")}
<circle r="6.3" fill="#000" opacity=".22"/><circle r="5.6" fill="url(#ID-lghub)"/>${lgArc(5.4, 190, 300, "#fff", .35, .8)}<circle r=".9" fill="#c3cbd0" stroke="#8b9499" stroke-width=".25"/></g>
${lgS5Cloth}</g>`;
const lgS5Frost = `<g class="frz" fill="none" stroke="#d9f1ff" stroke-width=".55" stroke-linecap="round">${[8, 52, 98, 141, 186, 229, 274, 318].map((t, i) => `<g transform="translate(60 80) rotate(${t}) translate(27.6) scale(${i % 2 ? 1 : 1.35})"><path d="M0 0H-9M-2.4 0L-4.6-2.4M-2.4 0L-4.6 2.4M-4.8 0L-6.6-1.9M-4.8 0L-6.6 1.9M-7 0L-8.2-1.2M-7 0L-8.2 1.2M0-3.6L-3-5M0 3.6L-3 5"/></g>`).join("")}</g>`;
// gradients of the door and of what is behind it
const lgS5Defs = (black) => `${lgGrad("lgglass", [[0, "#5e5d5b"], [.22, "#3c3c3b"], [.5, "#1f1f1f"], [.78, "#121213"], [1, "#0b0b0c"]], .22, .02, .72, 1)}${lgGrad("lgrim", [[0, "#85847f"], [.4, "#26262a"], [1, "#4a4a4e"]], .1, 0, .8, 1)}
${lgRad("lgarm", [[0, "#6d6c70"], [.3, "#57565a"], [.62, "#77767a"], [1, "#a5a5a8"]], 28.4)}${lgGrad("lgband", [[0, "#808084"], [.45, "#4b4a4e"], [1, "#35343a"]])}${lgGrad("lgpan", [[0, "#7b7b7e"], [.5, "#b4b5b7"], [1, "#d6d7d9"]], 0, 0, .35, 1)}${lgGrad("lghub", [[0, "#e4eaee"], [1, "#b4bec5"]], 0, 0, .6, 1)}
${lgGrad("lgc1", [[0, "#f2efe8"], [1, "#cfcabe"]])}${lgGrad("lgc2", [[0, "#4a6695"], [1, "#263a5c"]])}${lgGrad("lgc3", [[0, "#cf7c60"], [1, "#94452f"]])}${lgGrad("lgc4", [[0, "#93aa9a"], [1, "#5d7567"]])}
${lgRad("lgfallen", [[.88, "#000", 0], [.9, "#000", black ? .5 : .2], [.95, "#000", black ? .2 : .1], [1, "#000", 0]], 41)}${lgGrad("lgstreak", [[0, "#fff", 0], [1, "#fff", 1]])}${lgRad("lgdepth", [[0, "#000", 0], [.72, "#000", .06], [.9, "#000", .34], [1, "#000", .62]], 28, 60, 80)}${lgRad("lgbowl", [[0, "#101012", .16], [.6, "#101012", .24], [.8, "#111113", .46], [1, "#161618", .82]], 26.3)}${lgRad("lglight", [[0, "#fff8ea", .34], [.45, "#fff8ea", .14], [1, "#fff8ea", 0]], 40, 60, 58)}${lgRad("lgheat", [[0, "#ffb347", .55], [1, "#ff7b2e", .12]], 28, 60, 84)}
${lgGrad("lgseal", [[0, "#9298a1"], [.5, "#7b818a"], [1, "#666c75"]], 0, 0, .3, 1)}${lgGrad("lgdial", [[0, "#4a4a4e"], [.45, "#1d1d20"], [1, "#0d0d0f"]], .1, 0, .8, 1)}${lgGrad("lgback", [[0, "#5a5a5b"], [.5, "#3d3d3e"], [1, "#2a2a2b"]], 0, 0, 1, .7)}${lgGrad("lgclear", [[0, "#ffffff", .92], [.5, "#e9eef1", .7], [1, "#ffffff", .9]], 0, 0, 1, .6)}${lgGrad("lgmetal", [[0, "#c4c7ca"], [.5, "#9a9ea2"], [1, "#7c8084"]], 0, 0, 1, 0)}`;
// face of the closed glass door, centred on 0,0
const lgS5Face = (R, black) => `    <circle cx=".5" cy="1.5" r="41" fill="url(#ID-lgfallen)"/><path fill-rule="evenodd" d="${ringPath(0, .25, R + .15, 26.6)}" fill="#000" opacity=".5"/><circle class="lgdark" r="26.4"${black ? ' style="--lgd:.75"' : ""}/>
    <path fill-rule="evenodd" d="${ringPath(0, 0, R, 26.3)}" fill="url(#ID-lgglass)"/><circle class="lgdim" r="26.4" fill="#0c0c0e"/><circle class="lgtint" r="26.4" fill="url(#ID-lgbowl)"/>
    <circle r="${R - .2}" fill="none" stroke="#09090a" stroke-width=".5"/><circle r="${R - .75}" fill="none" stroke="url(#ID-lgrim)" stroke-width=".4"/>
    ${lgArc(27.2, 176, 318, "#fff", .3, .22)}${lgArc(26.2, 160, 300, "#fff", .45, .2)}${lgArc(26.2, 20, 128, "#fff", .4, .12)}${lgArc(28.6, 62, 118, "#fff", .3, .12)}${lgArc(24.7, 196, 258, "#fff", 1.5, .12)}${lgArc(23.6, 318, 350, "#fff", .9, .16)}${lgArc(23.2, 50, 100, "#fff", .5, .1)}
    <path d="M10.4-21.6L15.2-18.5L14.2-16.3L9-19.4Z" fill="#fff" opacity=".3"/><path d="M-20.6 3.4Q-20.2-6.6-14.4-13.6" fill="none" stroke="#fff" stroke-opacity=".055" stroke-width="2.4" stroke-linecap="round"/>`;
// opening, seal, drum and door, face: another front of the door, R: radius of the door; inside: what turns; big: scale of the signs on the ring. Also the doors of the WashTower
const lgS5Hatch = (cy, R, black, rim, inside = lgS5Drum + LG_WATER, big = "", face = lgS5Face(R, black)) => {
  const screw = (x, y) => `<circle cx="${x}" cy="${y}" r=".75" fill="#d6d8da" stroke="#7e8286" stroke-width=".2"/><path d="M${x - .4} ${y}h.8M${x} ${y - .4}v.8" stroke="#55585c" stroke-width=".2"/>`;
  return `  <g transform="translate(60 ${cy})"><circle r="35.7" fill="none" stroke="#000" stroke-opacity="${black ? .35 : .07}" stroke-width=".6"/><circle r="36.2" fill="none" stroke="#fff" stroke-opacity="${rim * .6}" stroke-width=".4"/>
    <path d="M-31.6-14.4H-26.4Q-28.8 0-26 13.6H-31.2Q-32-0-31.6-14.4Z" fill="url(#ID-lgmetal)" stroke="#6e7276" stroke-width=".2"/>${screw(-29.6, -12.6)}${screw(-28.8, 11.8)}<rect x="29" y="-2.4" width="3" height="5" rx=".5" fill="#0c0c0e" stroke="#77777a" stroke-width=".2"/><path d="M30-1.4h1v2.6h-1z" fill="#38383c"/>${screw(30.5, -4.8)}${screw(30.5, 5)}
    <circle r="27.5" fill="url(#ID-lgseal)" stroke="#4b5057" stroke-width=".4"/>${[[26.4, "#c2c7ce", .4, .5], [25.3, "#3f444b", .5, .55], [24.5, "#aeb4bc", .5, .5], [23.5, "#33373d", .9, .7]].map(([r, c, w, o]) => `<circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}"/>`).join("")}</g>
  <g transform="translate(60 ${cy}) scale(.82) translate(-60 -80)"><g clip-path="url(#ID-win)">${inside}<circle class="lgtint" cx="60" cy="80" r="28" fill="url(#ID-lgdepth)"/><circle class="lglit" cx="60" cy="80" r="28" fill="url(#ID-lglight)"/><circle class="heat" cx="60" cy="80" r="28" fill="url(#ID-lgheat)"/></g></g>
  <g transform="translate(60 ${cy})">${[[-128, 5.4], [-52, 4.6], [150, 4.4], [30, 4.4]].map(([t, s]) => `<g transform="rotate(${t}) translate(23.4)"><path d="M1.6-${s}Q-2.6-${s * .55}-2.2 0Q-2.6 ${s * .55} 1.6 ${s}Z" fill="#868c95" stroke="#50555c" stroke-width=".25"/></g>`).join("")}</g>
  <g class="ld-f" style="transform-origin:23px ${cy}px"><g transform="translate(60 ${cy})">
${face}</g></g>
  <g class="ld-b" style="transform-origin:28px ${cy}px"><g transform="translate(14.6 ${cy})">
    <ellipse cx="-.9" cy=".6" rx="13.4" ry="${R}" fill="#1b1b1c"/><ellipse rx="13.3" ry="${R - .3}" fill="url(#ID-lgback)" stroke="#1d1d1e" stroke-width=".3"/><ellipse cx=".9" rx="11.3" ry="29.6" fill="#313132" stroke="#565657" stroke-width=".35"/>
    <path d="M-7.6-31.4Q-11.4-23.6-12.6-11.6L-10.2-12.4Q-9.2-22.4-5.8-29.6Z" fill="#161617" stroke="#4d4d4e" stroke-width=".25"/>
    <ellipse cx="1.4" rx="9.7" ry="26" fill="#6f7478"/><ellipse cx="1.4" rx="9.3" ry="25.4" fill="url(#ID-lgclear)"/><ellipse cx="4.6" cy="1.2" rx="6.4" ry="21.4" fill="#fff" fill-opacity=".45" stroke="#aab4ba" stroke-width=".3"/><path d="M2-15.4Q-1 0 2.4 15.6M9.6-11.6Q11.2 0 9.4 12.6" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round"/><path d="M7-20.6Q10.6-10 10.2 2" fill="none" stroke="#8b959b" stroke-opacity=".7" stroke-width=".3"/>
    <rect x="-12.4" y="-3.4" width="3.6" height="6.8" rx=".5" fill="#1d1d1e"/><rect x="-12.2" y="-.6" width="2.6" height="1.9" rx=".3" fill="url(#ID-lgmetal)"/><path d="M12.4-7.6H16.4M12.4 7H16.4" stroke="#a2a6aa" stroke-width="1.5"/></g></g>
  <g transform="translate(60 ${cy}) scale(.86) translate(-60 -80)"><g class="stm" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M49 94q-5-6 0-12t0-12t0-12"/><path d="M60 92q-5-6 0-12t0-12t0-12"/><path d="M71 94q-5-6 0-12t0-12t0-12"/></g>${lgS5Frost}</g>
  <g transform="translate(60 ${cy + 32.6})${big}"><g class="lgmk1"><circle class="lgback" r="14.5" transform="scale(.3)"/><path class="lgsy lgsy-b" transform="scale(.34)"/></g><g class="lgmk2"><path class="lgsy lgsy-s" transform="scale(.34)"/></g></g>`;
};
// o: another drum and flap (dry), other programme names (rows, more: second line of the last one on the left); used for the dryer and for Series 3
const lgS5Svg = (look, o = {}) => {
  const [hi, lo, line, rim, p0, p1, p2, print, hole, g0, g1] = LG_S5[look], black = look === "black", R = 38.6, cy = 62.6;
  const word = (x, y, s, t, at = "start", more = "") => `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${s}" fill="${print}" text-anchor="${at}" ${more}>${t}</text>`;
  const rows = o.rows ? o.rows.map(([l, r], i) => [l, l.length * .39, r, r.length * (r.length > 14 ? .33 : .37), 8.4 + i * 1.37, 55]) : [["Cotton", 2.36, "AI Wash", 2.65, 8.4, 56], ["Eco 40-60", 3.6, "TurboWash 39", 4.7, 9.65, 55], ["Mixed Fabric", 4.06, "Quick 14", 2.8, 10.95, 54.5], ["Easy Care", 3.2, "Allergy Care", 4.1, 12.35, 54.4], ["Hand/Wool", 3.7, "Microplastic Care", 5.4, 13.8, 54.6], ["Activewear", 3.7, "Download Cycle", 5.2, 15.25, 55.2]];
  const badge = (y) => o.dry ? lgTen(100.1, y, print, true) : `<g fill="${look === "white" ? print : black ? "#b9b9bd" : "#8d8e91"}" font-family="Arial, Helvetica, sans-serif"><text x="91.4" y="${y}" font-size="1" textLength="5.2" lengthAdjust="spacingAndGlyphs">DIRECT DRIVE</text><text x="92.7" y="${y - 1}" font-size=".62" textLength="2.6" lengthAdjust="spacingAndGlyphs">INVERTER</text><text x="93.2" y="${y + .75}" font-size=".62" textLength="1.6" lengthAdjust="spacingAndGlyphs">MOTOR</text><text x="97.5" y="${y + .55}" font-size="2.6" font-weight="700" textLength="2.6" lengthAdjust="spacingAndGlyphs">10</text><path d="M97 ${y - 1.6}h.1v2.5h-.1z" opacity=".6"/></g>`;
  return `<defs>${DEFS}<clipPath id="ID-win"><circle cx="60" cy="80" r="28"/></clipPath>
${lgGrad("lgbody", [[0, hi], [1, lo]], 0, 0, .7, 1)}${lgGrad("lgside", [[0, "#000", black ? .3 : .05], [.004, "#fff", rim * .7], [.012, "#fff", 0], [.984, "#000", 0], [.99, "#000", black ? .3 : .05], [.994, "#fff", rim * .7], [1, "#000", black ? .4 : .06]], 0, 0, 1, 0)}${lgGrad("lgpanel", [[0, p0], [.5, p1], [1, p2]], 0, 0, 1, .35)}${black ? lgBrush("lgbr", .035, .085) : ""}
${lgGrad("lggrip", [[0, g0], [1, g1]])}${lgGrad("lgscreen", [[0, "#17181b"], [1, "#050506"]], 0, 0, .4, 1)}${lgS5Defs(black)}${o.dry ? lgTwDefs(true) : ""}</defs>
<ellipse cx="60" cy="131" rx="49" ry="4.2" fill="url(#ID-shadow)"/>
<g class="${o.dry ? "shake-soft" : "shake"} lgs5 lgs5n${o.dry ? " lgclear" : ""}">
  ${[17.4, 97.4].map((x) => `<rect x="${x}" y="127.6" width="5.2" height="2.6" rx=".7" fill="url(#ID-lgmetal)" stroke="#55585c" stroke-width=".2"/><path d="M${x + 1.6} 128.6v1.5M${x + 3.6} 128.6v1.5" stroke="#5f6367" stroke-width=".18"/>`).join("")}
  <rect class="lgbox" x="16" y="6" width="88" height="122.4" rx=".6" fill="url(#ID-lgbody)" stroke="${line}" stroke-width=".3"/>${black ? '<rect x="16" y="6" width="88" height="122.4" rx=".6" fill="url(#ID-lgbr)"/>' : ""}
  <path d="M16.2 20.6V7A.8 .8 0 0 1 17 6.2H103A.8 .8 0 0 1 103.8 7V20.6Z" fill="url(#ID-lgpanel)"/>${black ? '<rect x="16.2" y="6.2" width="87.6" height="14.4" fill="url(#ID-lgbr)" opacity=".6"/>' : ""}
  <rect x="16" y="6" width="88" height="122.4" rx=".6" fill="url(#ID-lgside)"/><path d="M16.8 6.35H103.2" stroke="#fff" stroke-opacity="${look === "ez" ? .45 : rim * .7}" stroke-width=".3"/><path d="M16.2 20.6H103.8" stroke="#000" stroke-opacity="${look === "white" ? .28 : .6}" stroke-width=".22"/><path d="M16.2 20.85H103.8" stroke="#fff" stroke-opacity="${rim * .6}" stroke-width=".25"/>
  <path d="M47 6.4V20.5" stroke="#000" stroke-opacity="${look === "white" ? .3 : .6}" stroke-width=".2"/><path d="M47.22 6.4V20.5" stroke="#fff" stroke-opacity="${look === "white" ? .8 : .14}" stroke-width=".2"/>
  <circle cx="21" cy="8.75" r="1.15" fill="none" stroke="${print}" stroke-width=".28"/><path d="M20.95 8.05V9.3H21.7" fill="none" stroke="${print}" stroke-width=".24"/>${word(22.7, 9.6, 2.35, "LG", "start", 'font-weight="700"')}
  <rect x="23.1" y="14.5" width="20.2" height="4.9" rx=".6" fill="${hole}" stroke="#fff" stroke-opacity="${look === "white" ? 0 : .1}" stroke-width=".2"/><rect x="24.5" y="15.2" width="17.9" height="3.5" rx=".35" fill="url(#ID-lggrip)"/><path d="M24.6 15.35H42.3" stroke="#000" stroke-opacity="${look === "white" ? .45 : .5}" stroke-width=".45"/><path d="M24.6 18.65H42.3" stroke="#fff" stroke-opacity=".3" stroke-width=".18"/>
  ${rows.map(([l, lw, r, rw, y, x]) => `${word(48.4, y, 1.05, l, "start", `textLength="${lw}" lengthAdjust="spacingAndGlyphs"`)}${word(72.2 - rw, y, 1.05, r, "start", `textLength="${rw}" lengthAdjust="spacingAndGlyphs"`)}<path d="M${(48.7 + lw).toFixed(1)} ${(y - .36).toFixed(2)}H${x}M${(120.4 - x).toFixed(1)} ${(y - .36).toFixed(2)}H${Math.max(120.4 - x, 71.9 - rw).toFixed(1)}" stroke="${print}" stroke-opacity=".55" stroke-width=".1"/>`).join("")}
  ${o.more ? word(48.4, 16.35, 1.05, o.more, "start", `textLength="${o.more.length * .39}" lengthAdjust="spacingAndGlyphs"`) : ""}<path d="M51.05 17.6a.9 .9 0 1 0 1.3 0M51.7 17v1.1M68.4 17.4v1.7l1.1-.85zM70 17.4v1.7M70.6 17.4v1.7" fill="none" stroke="${print}" stroke-width=".2" stroke-linecap="round" stroke-linejoin="round"/><path d="M48.7 17.4h1.2v1h-1.2zM49.1 18.9h.4" fill="none" stroke="${print}" stroke-opacity=".7" stroke-width=".15"/>
  <g transform="translate(60.2 12.65)"><circle cy=".5" r="5.85" fill="#000" opacity=".35"/><circle r="5.6" fill="url(#ID-lgdial)" stroke="#000" stroke-width=".2"/><circle r="4.95" fill="#1b1b1e" stroke="#a5a6aa" stroke-width=".22"/>
  ${Array.from({ length: 30 }, (_, i) => { const p = (t) => `${(4.85 * Math.cos(t * Math.PI / 180)).toFixed(2)} ${(4.85 * Math.sin(t * Math.PI / 180)).toFixed(2)}`, t = i * 12, o = .34 * Math.max(0, Math.cos((t + 58) * Math.PI / 90)) ** 3 + .03; return `<path d="M0 0L${p(t - .3)}A4.85 4.85 0 0 1 ${p(t + 12.3)}Z" fill="#fff" opacity="${o.toFixed(3)}"/>`; }).join("")}${[1.2, 2.1, 3, 3.9].map((r) => `<circle r="${r}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".16"/>`).join("")}</g>
  ${o.dry ? lgKnob(60.2, 12.65, 1.07, true, "#fff") : '<g transform="translate(-32.8 -8.35)"><g class="knob"><path d="M93 15.55V16.7" stroke="#fff" stroke-width=".6" stroke-linecap="round"/></g></g>'}
  <rect x="77.4" y="8.05" width="23.8" height="9.4" rx=".45" fill="url(#ID-lgscreen)" stroke="${look === "white" ? "#8f8f91" : "#4b4b50"}" stroke-width=".14"/><path d="M77.6 8.2H88L82 17.3H77.6Z" fill="#fff" opacity=".035"/>
  <g class="lgkeys" stroke="#c9cace" stroke-opacity=".62" stroke-width=".28" stroke-linecap="round">${[0, 1, 2].map((i) => `<path d="M95.5 ${9.9 + i * 2.75}h1.8M98.6 ${9.9 + i * 2.75}h1.8"/><path d="M95.7 ${10.7 + i * 2.75}h1.4M98.8 ${10.7 + i * 2.75}h1.4" stroke-width=".18" stroke-opacity=".4"/>`).join("")}</g>
  <text class="lcd" x="86.3" y="11.7" text-anchor="middle" dominant-baseline="central" fill="#7ec8e3" style="font-size:var(--lcs,5.5px) !important;letter-spacing:0 !important">OFF</text>
  ${[86.2, 88.3, 90.4, 92.5].map((x, i) => `<circle class="led l${i + 1}" cx="${x}" cy="15.9" r=".5"/>`).join("")}
  ${look !== "ez" ? "" : `<g class="dose"><path d="M78.5 14.9v1.9h1.7v-1.9M81.6 14.9v1.9h1.7v-1.9M80.6 14.7h.5v.7M83.7 14.7h.5v.7" fill="none" stroke="#c9ccd1" stroke-width=".24" stroke-linejoin="round"/><path d="M78.8 15.8h1.1v.75h-1.1zM81.9 15.8h1.1v.75h-1.1z" fill="#c9ccd1" opacity=".7"/></g>`}
  ${look === "white" ? `${word(90.6, 19.5, 1.25, "ThinQ", "end", 'font-weight="700"')}${badge(19.1)}` : `${word(101.1, 19.4, 1.25, "ThinQ", "end", 'font-weight="700"')}${badge(23.6)}`}
  <rect ${o.dry ? 'x="21.7" y="103.6" width="35.1" height="21.7"' : 'x="77.6" y="110.6" width="21.8" height="15.2"'} rx="1.3" fill="#fff" fill-opacity="${black ? .02 : .25}" stroke="${black ? "#1c1b1f" : "#6f6e6c"}" stroke-width=".16"/><path d="${o.dry ? "M23 125.45H55.6" : "M78.8 125.95H98.2"}" stroke="#fff" stroke-opacity="${rim * .7}" stroke-width=".2"/>
  ${o.dry ? lgLamps(58.6, 105, 43, 20) : lgLamps(19, 105, 56, 20)}
${o.dry ? lgS5Hatch(cy, R, black, rim, lgTwDry(true)) : lgS5Hatch(cy, R, black, rim)}
</g>`;
};
const WASHER_BEFORE_LG = SVG.washer;
SVG.washer = (c) => {
  const k = String((c && c.model) || "").toLowerCase().replace(/[^a-z0-9]/g, "").match(/^lgseries5(white|black)?$/);
  return k ? lgS5Svg(k[1] || "ez") : WASHER_BEFORE_LG(c);
};
