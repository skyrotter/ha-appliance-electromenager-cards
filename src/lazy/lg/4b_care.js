/* LG air purifiers, dehumidifiers and humidifiers. All drawn in SVG, no photo, straight from the front, in the proportions of LG's data sheets (docs/cards/lg-air-care.md).
   Each drawing has one .lgbox (the body) and lamps (.lgbd) beside it; .lgp-air is the air that comes out, .lgp-dust the dirt that goes in, .lgp-q the air quality light, .lcd what the display shows,
   .lgp-w the water in the tank. _lgCareDraw below sets their classes and variables, 5_care.css moves them. The body has no rule there: it never changes. */
const LG_PAW = "M-4.6 4.4Q-4.4 1 0 .4Q4.4 1 4.6 4.4Q4.4 7.6 0 6Q-4.4 7.6-4.6 4.4M-8.2-1.4A1.7 2.2 0 1 0-4.8-1.4A1.7 2.2 0 1 0-8.2-1.4M4.8-1.4A1.7 2.2 0 1 0 8.2-1.4A1.7 2.2 0 1 0 4.8-1.4M-4.2-6A1.7 2.2 0 1 0-.8-6A1.7 2.2 0 1 0-4.2-6M.8-6A1.7 2.2 0 1 0 4.2-6A1.7 2.2 0 1 0 .8-6";
Object.assign(LG_SY, {
  pet: LG_PAW, baby: "M-7 0A7 7 0 1 0 7 0A7 7 0 1 0-7 0M-2.6-1h.01M2.6-1h.01M-2.4 2.6Q0 4.6 2.4 2.6M0-7Q3-9 1.4-10.4", uv: "M-8-8V-3A3 3 0 0 0-2-3V-8M2-8L5 0L8-8M-8 6h.01M-4 4h.01M0 7h.01M4 4h.01M8 6h.01", mood: "M-6-2A6 6 0 0 1 6-2ZM0-2V7M-4 8H4M-9 3L-7 1.4M9 3L7 1.4",
  quiet: "M-8-3H-4L1-7V7L-4 3H-8ZM5-3L9 3M9-3L5 3", smoke: "M-9 5H4V9H-9ZM7 5V9M1 2q-3-3 0-5.5t0-5.5M6 2q-3-3 0-5.5t0-5.5", gym: "M-9-3V3M-6-6V6M6-6V6M9-3V3M-6 0H6", one: LG_RING + "M-2-3.4L.6-5V5", two: LG_RING + "M-3-2.4A3 3 0 0 1 3-2.4Q3-.4-3 4.6H3.4", battery: "M-9-4.5H6.5V4.5H-9ZM9-1.6V1.6",
  // what the robot is doing
  map: "M-9-6L-3-8L3-6L9-8V6L3 8L-3 6L-9 8ZM-3-8V6M3-6V8", edge: "M-8-8V8H8M-4-7V4H7M4 1L7 4L4 7", zigzag: "M-8-7H6L-6-1H8L-4 5H7", cells: "M-8-8H8V8H-8ZM0-8V8M-8 0H8", spiral: "M0 0Q2-3 4 0T-2 4.6T-6-2T4-7.6T9 2", spot: "M-8.5 0A8.5 8.5 0 1 0 8.5 0A8.5 8.5 0 1 0-8.5 0M-3.5 0A3.5 3.5 0 1 0 3.5 0A3.5 3.5 0 1 0-3.5 0", mop: "M0-9V1M-7 1H7L8.5 5H-8.5ZM-6 8h.01M0 8h.01M6 8h.01", hand: "M-3 9L-7 2L-4 1L-2 3V-7H1V0H7V5L5 9Z",
  brush: "M0 0L0-8M0 0L7 4M0 0L-7 4M-2 0A2 2 0 1 0 2 0A2 2 0 1 0-2 0", wheel: "M-8 0A8 8 0 1 0 8 0A8 8 0 1 0-8 0M-4 0A4 4 0 1 0 4 0A4 4 0 1 0-4 0", bin: "M-6-5L-5 9H5L6-5M-8-5H8M-3-5V-8H3V-5", stairs: "M-9 8V-6H-3V1H3V8H9M6-8V2M3-1L6 2L9-1", stuck: "M-8-8V8M8-8V8M-4 0H4M-4 0L-1.6-2.4M-4 0L-1.6 2.4M4 0L1.6-2.4M4 0L1.6 2.4", nobattery: "M-9-4.5H6.5V4.5H-9ZM9-1.6V1.6M-5-9L3 9",
});
// operating modes (LG ThinQ and SmartThinQ) -> sign, letters
const LG_MODES = { air_clean: ["clean"], auto: ["auto", "A"], baby_care: ["baby"], baby: ["baby"], circulator: ["breeze"], clean: ["one"], single: ["one"], dual_clean: ["two"], dual: ["two"], direct_clean: ["go"], fast: ["quick"], turbo: ["turbo"], power: ["turbo"], heat_pump: ["heat"], humidify: ["humid"], humidify_and_air_clean: ["humid", "+"], humidity: ["humid", "H"], nature_clean: ["leaf"], pet_clean: ["pet"], pet: ["pet"],
  silent: ["quiet"], cilent: ["quiet"], quiet_humidity: ["quiet"], sleep: ["moon"], smart: ["auto", "S"], smart_humidity: ["auto", "S"], space_clean: ["nature"], spot_clean: ["swingh"], up_feature: ["update"], vacation: ["calendar"], clothes_dry: ["load"], cloth_dry: ["load"], intensive_dry: ["spot"], conc_dry: ["spot"], rapid_humidity: ["turbo"], ionizer: ["clean", "I"],
  auto_inside: ["auto", "IN"], auto_outside: ["link"], cooking: ["pot"], exercise: ["gym"], sick_house: ["home"], smoke: ["smoke"], others: ["sliders", "+"], normal: ["fan", "N"], high: ["fan", "H"], mop: ["mop"], edge: ["edge"], macro: ["recipe"], sector_base: ["cells"], select: ["map"], spot: ["spiral"], zigzag: ["zigzag"] };
LG_SY.go = "M-9 0H7M1-6L7 0L1 6"; LG_SY.nature = LG_SY.nature || LG_SY.leaf;
const lgInit = (t) => String(t).split("_").filter(Boolean).map((w, i, l) => (l.length > 1 ? w[0] : w.slice(0, 2))).join("").slice(0, 2).toUpperCase();
const lgModeLamp = (x) => { if (!x.mode) return x; if (x.sy === "hygiene") return { ...x, sy: "dry", p: { silent: .33, normal: .66, fast: 1 }[x.mode] }; const [sy, b] = LG_MODES[x.mode] || ["sliders", lgInit(x.mode)]; return { ...x, sy, b: b || "" }; };
const LG_QUALITY = ["#a9d8ff", "#35d07f", "#ffd23f", "#ff9340", "#ff4a3d"];

/* ---- parts ---- */
const lgpCone = (c, w1, w2, y1, y2, fill, more = "") => `<path d="M${f1(c - w1 / 2)} ${f1(y1)}H${f1(c + w1 / 2)}L${f1(c + w2 / 2)} ${f1(y2)}H${f1(c - w2 / 2)}Z" fill="${fill}"${more}/>`;
// a round body: colour, then the light of a cylinder over it
const lgpBody = (c, w1, w2, y1, y2, col, more = "") => lgpCone(c, w1, w2, y1, y2, col, more) + lgpCone(c, w1, w2, y1, y2, "url(#ID-lgpcyl)");
// n columns round a cylinder: [x at the top, x at the bottom, how wide it looks]
const lgpRound = (c, w1, w2, n) => Array.from({ length: n }, (_, i) => { const t = (-90 + 180 * (i + .5) / n) * Math.PI / 180; return [f1(c + w1 / 2 * Math.sin(t)), f1(c + w2 / 2 * Math.sin(t)), Math.cos(t)]; });
// holes: columns of dots, every other one half a step lower; they get smaller towards the sides
const lgpHoles = (c, w1, w2, y1, y2, n, step, r, ink) => { const id = `ID-lgph${Math.round(y1)}`; return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(y1)}" x2="0" y2="${f1(y1 + 12)}"><stop offset="0" stop-color="${ink}" stop-opacity=".18"/><stop offset="1" stop-color="${ink}"/></linearGradient></defs><g fill="none" stroke="url(#${id})" stroke-linecap="round" stroke-dasharray="0 ${step}">${lgpRound(c, w1, w2, n).map(([a, b, k], i) => `<path d="M${a} ${f1(y1 + (i % 2 ? step / 2 : 0))}L${b === a ? b + .001 : b} ${y2}" stroke-width="${f1(Math.max(r * .3, r * (.25 + .75 * k)))}"/>`).join("")}</g>`; };
// upright slats with dark gaps
const lgpSlats = (c, w1, w2, y1, y2, n, light, dark, k = .56) => `${lgpCone(c, w1, w2, y1, y2, dark)}<g stroke="${light}">${lgpRound(c, w1 * .985, w2 * .985, n).map(([a, b, t]) => `<path d="M${a} ${y1}L${b} ${y2}" stroke-width="${f1(Math.PI * (w1 + w2) / 4 / n * k * Math.max(.22, t))}"/>`).join("")}</g>${lgpCone(c, w1, w2, y1, y2, "url(#ID-lgpcyl)")}`;
const lgpAir = (id, x1, x2, y, h) => lgaFlow(id, x1, x2, y, h, 180, (x1 + x2) / 2).replace('class="lgaq', 'class="lgp-air lgaq');
// dirt on its way to the body, from both sides; more of it when the air is worse
const lgpDust = (l, r, y1, y2) => `<g class="lgp-dust">${Array.from({ length: 12 }, (_, i) => { const left = i % 2, y = y1 + (y2 - y1) * ((i * 5) % 12) / 11; return `<circle class="lgp-d${i % 4 + 1} ${left ? "l" : "r"}" cx="${f1(left ? l - 9 + i % 3 * 2 : r + 9 - i % 3 * 2)}" cy="${f1(y)}" r="${[.75, 1, .6][i % 3]}" style="animation-delay:-${f1(i * .37)}s"/>`; }).join("")}</g>`;
const lgpFloor = (c, rx, y = 135) => `<ellipse cx="${c}" cy="${y}" rx="${rx}" ry="2.6" fill="url(#ID-shadow)"/>`;
const lgpGrads = (extra = "") => `<defs>${DEFS}${lgGrad("lgpcyl", [[0, "#1d2329", .44], [.05, "#1d2329", .24], [.17, "#1d2329", .06], [.3, "#fff", .22], [.46, "#fff", .1], [.62, "#1d2329", 0], [.84, "#1d2329", .1], [.95, "#1d2329", .26], [1, "#1d2329", .46]], 0, 0, 1, 0)}${lgGrad("lgpblack", [[0, "#050607"], [.3, "#2b2e32"], [.5, "#15171a"], [.8, "#24272b"], [1, "#040505"]], 0, 0, 1, 0)}${lgGrad("lgpgap", [[0, "#000", .75], [1, "#000", 0]])}${extra}</defs>`;
const lgpKeys = (x, y, d, n, r, ink) => Array.from({ length: n }, (_, i) => `<circle cx="${f1(x + (i - (n - 1) / 2) * d)}" cy="${y}" r="${r}" fill="none" stroke="${ink}" stroke-width="${f1(r * .28)}"/>`).join("");
const lgpAll = (defs, body, c, lamps, cls = "") => `${defs}<g class="lga lgp${cls}">${body}${lgLamps(...lamps)}${lgaMark(c, 74, .9)}<path class="lgsy lgsy-s"/></g>`;

/* ---- air purifiers ---- */
// the turning head of the 360 models: white bowl, black fins, brushed disc with the air quality ring, the reading and the row of keys
const lgpHead = (c, y, rx, ry) => {
  const at = (k, dy = 0) => `transform="translate(${c} ${f1(y + dy)}) scale(${f1(rx * k)} ${f1(ry * k)})"`;
  return `<g><ellipse cx="${c}" cy="${f1(y + ry * .1)}" rx="${rx}" ry="${f1(ry * 1.02)}" fill="#e3e5e7"/><ellipse cx="${c}" cy="${f1(y + ry * .1)}" rx="${rx}" ry="${f1(ry * 1.02)}" fill="url(#ID-lgpcyl)"/><circle r="1" ${at(.955)} fill="#0b0c0e"/>
<g ${at(.955)}><g class="lgp-fan" stroke="#565b61" stroke-width=".022">${Array.from({ length: 44 }, (_, i) => { const t = i * 360 / 44 * Math.PI / 180, u = t + .2; return `<path d="M${(.5 * Math.cos(t)).toFixed(3)} ${(.5 * Math.sin(t)).toFixed(3)}L${(.95 * Math.cos(u)).toFixed(3)} ${(.95 * Math.sin(u)).toFixed(3)}"/>`; }).join("")}</g><circle r=".97" fill="none" stroke="#2f3338" stroke-width=".05"/><circle r=".74" fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".05"/></g>
<circle class="lgp-q" r="1" ${at(.55, ry * .02)}/><circle r="1" ${at(.52)} fill="url(#ID-lgpdisc)"/><path d="M-1 0A1 1 0 0 1 1 0" ${at(.5)} fill="#fff" opacity=".12"/>
<text class="lcd lgp-n" x="${c}" y="${f1(y - ry * .1)}" text-anchor="middle" dominant-baseline="central" style="font-size:${f1(ry * .34)}px !important"></text>${lgpKeys(c, f1(y + ry * .17), rx * .145, 6, rx * .05, "#6d747b")}<circle class="lgp-on" cx="${c}" cy="${f1(y + ry * .34)}" r="${f1(rx * .055)}"/></g>`;
};
const LG_DISC = lgGrad("lgpdisc", [[0, "#8f959a"], [.25, "#d7dadc"], [.45, "#aeb3b7"], [.62, "#e6e8e9"], [.8, "#a4a9ae"], [1, "#c9cccf"]], 0, .2, 1, .8);
// 360 Double: 376 x 1073 mm with the head down; drawn with the head up, as on LG's pictures (about 240 mm more). Two drums with a black gap between them
const lgp360Double = () => {
  const c = 50, w = "#f3f4f4", drum = (y1, y2, a, b, logo) => `${lgpBody(c, a, b, y1, y2, w, ' class="lgbox"')}${lgpHoles(c, a + (b - a) * .32, b, y1 + (y2 - y1) * .34, y2 - .8, 23, 1.35, .74, "#50565d")}${logo ? lgaLogo(c + .8, f1(y1 + 6.4), 2.3, "#5d646b", w) : ""}<path d="M${c - b / 2} ${y2}H${c + b / 2}" stroke="#aab0b6" stroke-width=".5"/>`;
  return lgpAll(lgpGrads(LG_DISC), `${lgpFloor(c, 21)}${lgpAir("", 38, 62, 17, 15)}${lgpDust(33, 67, 50, 124)}
${lgpBody(c, 32.2, 33, 132.6, 135, "#14161a")}<path d="M${c - 16.4} 134.7H${c + 16.4}" stroke="#4a4f55" stroke-width=".5"/>${drum(88.4, 132.8, 30.8, 32.8)}${lgpBody(c, 28.4, 30.4, 82.6, 88.4, "#101215")}<path class="lgp-q lgp-line" d="M${c - 7} 86H${c + 7}"/>${drum(41, 83.4, 29, 30.8, true)}${lgpCone(c, 28.2, 29, 39.4, 41, "#101215")}${lgpHead(c, 29.6, 14.2, 12.8)}`, c, [76, 20, 42, 114]);
};
// 360 single: 343 x 587 mm with the head down; the same head on one drum, a wide black glossy foot
const lgp360 = () => {
  const c = 45, w = "#f3f4f4";
  return lgpAll(lgpGrads(LG_DISC), `${lgpFloor(c, 30)}${lgpAir("", 28, 62, 19, 17)}${lgpDust(18, 72, 76, 124)}
<path d="M${c - 22} 125L${c - 24} 132Q${c - 24.2} 135 ${c - 21.6} 135H${c + 21.6}Q${c + 24.2} 135 ${c + 24} 132L${c + 22} 125Z" fill="url(#ID-lgpblack)"/><path d="M${c - 23.8} 132.8H${c + 23.8}" stroke="#7a8087" stroke-width=".5"/>${lgpBody(c, 40, 42, 122, 126.6, "#0c0d0f")}
${lgpBody(c, 44.4, 47, 58.6, 124, w, ' class="lgbox"')}${lgpHoles(c, 45, 46.8, 79, 123, 33, 1.5, .84, "#5a6067")}${lgpCone(c, 43.6, 44.4, 56.6, 58.6, "#101215")}<path d="M${c - 23.5} 124H${c + 23.5}" stroke="#aeb4ba" stroke-width=".6"/>${lgaLogo(c + .9, 70.6, 3.2, "#4b5258", w)}${lgpHead(c, 40.6, 21.8, 19.6)}`, c, [80, 16, 38, 118]);
};
// 360 Hit: 315 x 511 mm; the keys are on top, only the edge of the fins is in view
const lgpHit = (finish) => {
  const c = 47, w = "#fafafa", fin = finish === "brown" ? ["#6b5243", "#b08e78"] : ["#0e1012", "#4a4f55"];
  return lgpAll(lgpGrads(), `${lgpFloor(c, 38)}${lgpAir("", 22, 72, 21, 19)}${lgpDust(12, 82, 56, 124)}
<g><rect x="${c - 33.6}" y="131.6" width="67.2" height="3.4" rx="1.5" fill="#f1f2f3"/><rect x="${c - 33.6}" y="131.6" width="67.2" height="3.4" rx="1.5" fill="url(#ID-lgpcyl)"/>${lgpBody(c, 55, 56, 126, 131.8, "#101215")}</g>
<path d="M${c - 27} 24.6Q${c - 26} 22.6 ${c - 23} 22.6H${c + 23}Q${c + 26} 22.6 ${c + 27} 24.6Z" fill="${fin[0]}"/><g stroke="${fin[1]}" stroke-width=".5">${lgpRound(c, 50, 53, 34).map(([a, b]) => `<path d="M${a} 22.9L${b} 24.6"/>`).join("")}</g><path class="lgp-q lgp-line" d="M${c - 14} 22.4H${c + 14}"/>
<path class="lgbox" d="M${c - 31} 28Q${c - 31} 24.2 ${c - 27} 24.2H${c + 27}Q${c + 31} 24.2 ${c + 31} 28V123Q${c + 31} 127 ${c + 27} 127H${c - 27}Q${c - 31} 127 ${c - 31} 123Z" fill="${w}"/><path d="M${c - 31} 28Q${c - 31} 24.2 ${c - 27} 24.2H${c + 27}Q${c + 31} 24.2 ${c + 31} 28V123Q${c + 31} 127 ${c + 27} 127H${c - 27}Q${c - 31} 127 ${c - 31} 123Z" fill="url(#ID-lgpcyl)"/>
${lgpHoles(c, 62, 62, 54, 121, 37, 1.9, 1.12, "#2e3338")}<path d="M${c - 27} 24.6H${c + 27}" stroke="#fff" stroke-width=".6"/><path d="M${c - 30.6} 124.2H${c + 30.6}" stroke="#c9ced2" stroke-width=".5"/>${lgaLogo(c + 1, 40, 5, "#8a9198", w)}`, c, [84, 16, 34, 118]);
};
// AeroHit: 240 x 500 mm, slim cylinder, black line of the outlet under a white cover
const lgpAeroHit = () => {
  const c = 50, w = "#f4f3ef", d = `M${c - 26.6} 27Q${c - 26.6} 24.6 ${c - 24} 24.6H${c + 24}Q${c + 26.6} 24.6 ${c + 26.6} 27V130.6H${c - 26.6}Z`;
  return lgpAll(lgpGrads(), `${lgpFloor(c, 32)}${lgpAir("", 28, 72, 20, 18)}${lgpDust(18, 82, 50, 126)}
<rect x="${c - 26.8}" y="131.4" width="53.6" height="3.8" rx="1.3" fill="${w}"/><rect x="${c - 26.8}" y="131.4" width="53.6" height="3.8" rx="1.3" fill="url(#ID-lgpcyl)"/><path d="M${c - 25.6} 131H${c + 25.6}" stroke="#30353a" stroke-width="1"/>
<path d="M${c - 22} 22.2Q${c - 21.6} 21 ${c - 20} 21H${c + 20}Q${c + 21.6} 21 ${c + 22} 22.2V23H${c - 22}Z" fill="#fbfbf9"/><rect x="${c - 23.6}" y="22.8" width="47.2" height="2.6" fill="#0c0e10"/><path class="lgp-q lgp-line" d="M${c - 9} 21H${c + 9}"/>
<path class="lgbox" d="${d}" fill="${w}"/><path d="${d}" fill="url(#ID-lgpcyl)"/>${lgpHoles(c, 53, 53, 47.6, 128.6, 33, 1.85, 1, "#4a4c4b")}<path d="M${c - 24} 25H${c + 24}" stroke="#fff" stroke-width=".6"/><path d="M${c - 26.4} 45.4H${c + 26.4}M${c - 26.4} 129.6H${c + 26.4}" stroke="#cfcec9" stroke-width=".4"/>${lgaLogo(c + 1, 38, 4, "#7d8488", w)}`, c, [84, 16, 34, 118]);
};
// AeroMini: 250 x 360 mm, slightly bulging, the holes begin half-way
const lgpMini = (finish) => {
  const c = 45, w = finish === "green" ? "#cfe0d3" : "#f5f5f5", d = `M${c - 32} 40Q${c - 31.6} 35 ${c - 27} 35H${c + 27}Q${c + 31.6} 35 ${c + 32} 40Q${c + 37.6} 84 ${c + 33.4} 129Q${c + 32.6} 135 ${c + 26} 135H${c - 26}Q${c - 32.6} 135 ${c - 33.4} 129Q${c - 37.6} 84 ${c - 32} 40Z`;
  return lgpAll(lgpGrads(), `${lgpFloor(c, 40)}${lgpAir("", 18, 72, 32, 28)}${lgpDust(8, 82, 88, 126)}<path class="lgbox" d="${d}" fill="${w}"/><path d="${d}" fill="url(#ID-lgpcyl)"/>
<g fill="none" stroke="${finish === "green" ? "#5f7768" : "#7b8288"}" stroke-linecap="round" stroke-dasharray="0 2.5">${lgpRound(c, 70, 66, 29).map(([a, b, k], i) => `<path d="M${a} ${f1(83.6 + (i % 2 ? 1.25 : 0))}Q${f1(a + (a - c) * .02)} 104 ${b} 131" stroke-width="${f1(.4 + .85 * k)}"/>`).join("")}</g>
<path d="M${c - 29} 36.2Q${c} 34.4 ${c + 29} 36.2" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width=".8"/><path class="lgp-q lgp-line" d="M${c - 12} 34.6H${c + 12}"/>${lgaLogo(c + 1.2, 70, 5, finish === "green" ? "#7f9586" : "#979da2", w)}`, c, [84, 8, 34, 126]);
};
// AeroBooster: 240 x 997 mm, round head with the light ring, long body of fine slats
const lgpBooster = (finish) => {
  const c = 50, w = finish === "white" ? "#f4f4f3" : "#ece6dd", grey = finish === "white" ? "#8d8e90" : "#8a857d";
  return lgpAll(lgpGrads(lgGrad("lgprim", [[0, "#8b8e92"], [.5, "#d8dadc"], [1, "#7c8085"]], 0, 0, 1, 1)), `${lgpFloor(c, 20)}${lgpAir("", 38, 62, 15, 14)}${lgpDust(32, 68, 58, 124)}
<rect x="${c - 15}" y="130.6" width="30" height="4.4" rx="1.6" fill="${w}"/><rect x="${c - 15}" y="130.6" width="30" height="4.4" rx="1.6" fill="url(#ID-lgpcyl)"/>${lgpBody(c, 24, 23, 127.6, 130.8, "#26282b")}
${lgpSlats(c, 27.6, 27.6, 52.6, 128, 23, grey === "#8d8e90" ? "#dcdddd" : "#d9d1c5", "#26272a")}<path d="M${c - 13.8} 128H${c + 13.8}" stroke="#1b1c1e" stroke-width=".7"/>${lgpBody(c, 27.6, 27.6, 41.6, 52.6, w, ' class="lgbox"')}<path d="M${c - 13.8} 52.6H${c + 13.8}" stroke="#4a4c50" stroke-width=".5"/>${lgaLogo(c + .6, 47.4, 2.4, "#8b8f93", w)}
<path d="M${c - 13.4} 41.8L${c - 12} 39H${c + 12}L${c + 13.4} 41.8Z" fill="#16181b"/><rect x="${c - 3}" y="36.4" width="6" height="4" fill="#a8abae"/>
<ellipse cx="${c}" cy="27.6" rx="13.8" ry="11.8" fill="${w}"/><ellipse cx="${c}" cy="27.6" rx="13.8" ry="11.8" fill="url(#ID-lgpcyl)"/><ellipse cx="${c}" cy="27" rx="12.7" ry="10.8" fill="url(#ID-lgprim)"/><ellipse class="lgp-q lgp-ring" cx="${c}" cy="27" rx="12.1" ry="10.2"/><ellipse cx="${c}" cy="26.6" rx="11.2" ry="9.4" fill="${w}"/><path d="M${c - 9.6} 22.4A11 9.2 0 0 1 ${c + 9.6} 22.4" fill="none" stroke="#fff" stroke-width=".7" opacity=".9"/>
${lgpKeys(c, 29.2, 2.6, 3, .55, "#8f9499")}<circle class="lgp-on" cx="${c}" cy="32" r=".7"/>`, c, [80, 20, 38, 114]);
};
// AeroTower: 265 x 1120 mm, two wings with the outlet between them, round display, slatted foot
const lgpTower = (finish) => {
  const brown = finish === "brown", c = 50, w = brown ? "#bba995" : "#f1ede6", inn = brown ? "#8f7f6f" : "#cdc6bc", pan = brown ? "#a08d74" : "#a39d92", wing = (s) => `<g transform="translate(${c} 0) scale(${s * .87} 1)"><path d="M3.1 18.6Q3.2 17 4.6 17L7.8 17.4Q8.8 17.6 8.9 19L13.9 98.6H0V86Q3 85 3.1 80Z" fill="${w}"/><path d="M3.1 18.6Q3.2 17 4.6 17V80Q4.4 86 0 86.6V84Q3 83.4 3.1 79Z" fill="${inn}"/><path d="M4.6 17.1L7.8 17.5" stroke="#fff" stroke-opacity=".7" stroke-width=".5"/></g>`;
  return lgpAll(lgpGrads(), `${lgpFloor(c, 20)}<g class="lgp-warm"><path d="M${c - 2.5} 22V82H${c + 2.5}V22Z"/></g><g class="lgp-turn">${[24, 37, 50, 63, 76].map((y, i) => `<g class="lgp-blow b${i}"><path d="M${c - 1.4} ${y}q-7-3-13 0t-13 0M${c + 1.4} ${y}q7-3 13 0t13 0"/></g>`).join("")}</g>${lgpDust(30, 70, 104, 126)}
<rect x="${c - 14}" y="132.4" width="28" height="2.8" rx="1.2" fill="${brown ? "#e8e4df" : "#5b4a3f"}"/><rect x="${c - 14}" y="132.4" width="28" height="2.8" rx="1.2" fill="url(#ID-lgpcyl)"/>${lgpSlats(c, 24.2, 27.4, 98.6, 131.4, 23, brown ? "#a8947f" : "#dedcd8", brown ? "#2f261e" : "#25262a")}${lgpCone(c, 26, 25.4, 131.4, 132.6, "#101113")}
<path class="lgbox" d="M${c - 7.7} 19L${c - 12.1} 98.6H${c + 12.1}L${c + 7.7} 19H${c + 2.7}V80Q${c + 2.6} 85.4 ${c} 85.4T${c - 2.7} 80V19Z" fill="${w}"/>${wing(1)}${wing(-1)}<path d="M${c - 7.7} 19L${c - 12.1} 98.6H${c + 12.1}L${c + 7.7} 19H${c + 2.7}V80Q${c + 2.6} 85.4 ${c} 85.4T${c - 2.7} 80V19Z" fill="url(#ID-lgpcyl)" opacity=".8"/>
<path d="M${c - 3.1} 81Q${c} 88 ${c + 3.1} 81V93.6Q${c + 3} 96.6 ${c} 96.6T${c - 3.1} 93.6Z" fill="${pan}"/>${lgaLogo(c + .4, 87.6, 1.5, "#3b3f43", pan)}<circle cx="${c}" cy="92.4" r="2.75" fill="#4b4640" opacity=".75"/><circle class="lgp-q lgp-ring lgp-thin" cx="${c}" cy="92.4" r="2.5"/><text class="lcd lgp-n lgp-light" data-q="2.9" data-n="2.4" x="${c}" y="92.6" text-anchor="middle" dominant-baseline="central" style="font-size:2.9px !important"></text>
<path d="M${c - 12.1} 98.6H${c + 12.1}" stroke="#2a2c2e" stroke-width=".5"/>`, c, [80, 20, 38, 114], " lgp-tower");
};
// AeroFurniture 410 x 561 mm, AeroSpeaker 426 x 603 mm: a table top or a speaker over the outlet, slatted body
const LG_AF = { white: ["#f3f3f3", "#d9dadb", "#4b4d50", "#9ea3a7"], brown: ["#d3c6b5", "#b9ab99", "#3c332a", "#8d8274"], yellow: ["#e6d489", "#cdb968", "#4b421f", "#9a8b4b"], rose: ["#d0384a", "#b32c3d", "#3d0d15", "#f0a5ad", "#ea6e7b"], black: ["#35373a", "#2b2d30", "#0c0d0e", "#8d9196"] };
const lgpTable = (finish, speaker) => {
  const [w, slat, dark, ink, top = w] = LG_AF[finish], c = 46, t = speaker ? [24, 45] : [27, 36.4], r = speaker ? 40.6 : 41.6, vy = t[1] + 1.4, by = vy + (speaker ? 6 : 6.4), my = by + 27, d = speaker ? `M${c - r} 25.4Q${c - r} 24 ${c - r + 1.4} 24H${c + r - 1.4}Q${c + r} 24 ${c + r} 25.4V32Q${c + r - 1} 39 ${c + r - 8} 41Q${c + 18} 46 ${c + 13} 46H${c - 13}Q${c - 18} 46 ${c - r + 8} 41Q${c - r + 1} 39 ${c - r} 32Z` : `M${c - r} 29.6Q${c - r} 27.4 ${c - r + 2.4} 27.4H${c + r - 2.4}Q${c + r} 27.4 ${c + r} 29.6Q${c + r} 31.4 ${c + r - 4} 32.4Q${c + 20} 37.4 ${c + 14} 37.4H${c - 14}Q${c - 20} 37.4 ${c - r + 4} 32.4Q${c - r} 31.4 ${c - r} 29.6Z`;
  return lgpAll(lgpGrads(`${lgGrad("lgptop", [[0, "#fff", .3], [.3, "#fff", 0], [1, "#000", .3]])}<pattern id="ID-lgpknit" width="1.5" height="1.5" patternUnits="userSpaceOnUse"><path d="M0 .4h.8M.75 1.15h.8" stroke="#5f656b" stroke-width=".34" opacity=".7"/></pattern>`), `${lgpFloor(c, 33)}<g class="lgp-side">${[0, 1, 2].map((i) => `<path class="s${i}" d="M${c - 22 - i * 1.6} ${f1(vy + 2.6 + i * 1.4)}q-6-2.4-11 .8t-9 .4M${c + 22 + i * 1.6} ${f1(vy + 2.6 + i * 1.4)}q6-2.4 11 .8t9 .4"/>`).join("")}</g>${lgpDust(16, 76, my + 8, 126)}
<rect x="${c - 27.6}" y="131.6" width="55.2" height="3.6" rx="1.4" fill="${w}"/><rect x="${c - 27.6}" y="131.6" width="55.2" height="3.6" rx="1.4" fill="url(#ID-lgpcyl)"/><path d="M${c - 25.4} 131.2H${c + 25.4}" stroke="#0e0f10" stroke-width="1"/>${lgpSlats(c, 44.6, 51.2, my, 130.8, 29, slat, dark)}${lgpBody(c, 41.6, 44.6, by, my, w, ' class="lgbox"')}<path d="M${c - 22.3} ${my}H${c + 22.3}" stroke="${dark}" stroke-width=".6"/>${lgaLogo(c + .9, f1(by + 14), 3, ink, w)}
${lgpCone(c, 26, 41.6, vy - 1, by, "#17191b")}<g stroke="${slat}" stroke-width=".95">${lgpRound(c, 25, 40.6, 25).map(([a, b]) => `<path d="M${a} ${f1(vy - 1)}L${b} ${f1(by)}"/>`).join("")}</g>${lgpCone(c, 26, 41.6, vy - 1, by, "url(#ID-lgpcyl)")}
<ellipse class="lgp-mood" cx="${c}" cy="${t[1] + 1}" rx="17" ry="2.2"/><path d="${d}" fill="${speaker ? "#e8e9ea" : top}"/>${speaker ? `<path d="${d}" fill="url(#ID-lgpknit)"/><path d="M${c - r + .4} 25H${c + r - .4}" stroke="#fff" stroke-width="1.2"/><path d="M${c - r + 6} 40.6Q${c - 18} 46 ${c - 13} 46H${c + 13}Q${c + 18} 46 ${c + r - 6} 40.6Q${c} 45 ${c - r + 6} 40.6Z" fill="#f1f2f2"/>` : ""}<path d="${d}" fill="url(#ID-lgptop)"/><path d="${d}" fill="url(#ID-lgpcyl)" opacity=".5"/>${speaker ? "" : `<path d="M${c - r + 1.6} 28H${c + r - 1.6}" stroke="#fff" stroke-opacity="${finish === "black" ? .3 : .8}" stroke-width=".6"/>`}
<path class="lgp-q lgp-line" d="M${c - 10} ${speaker ? 23.4 : 26.8}H${c + 10}"/>`, c, [92, speaker ? 50 : 42, 26, speaker ? 84 : 92]);
};
// AeroCatTower: 710 x 800 mm deep x high, 403 wide from the front: a bowl for the cat on top, a step in front of the body
const lgpCat = () => {
  const c = 48, w = "#cdb49f", slat = "#b79e88", dark = "#33291f", cream = "#f1ece2", bowl = `M${c - 28.6} 27Q${c - 28.6} 24.6 ${c - 27} 24.6H${c + 27}Q${c + 28.6} 24.6 ${c + 28.6} 27Q${c + 28} 39 ${c + 22} 46.6Q${c + 20.6} 48 ${c + 17} 48.6L${c + 9} 50.6H${c - 9}L${c - 17} 48.6Q${c - 20.6} 48 ${c - 22} 46.6Q${c - 28} 39 ${c - 28.6} 27Z`;
  return lgpAll(lgpGrads(`${lgGrad("lgptop", [[0, "#fff", .16], [.3, "#fff", 0], [1, "#000", .26]])}<pattern id="ID-lgpfluff" width="2.2" height="2.2" patternUnits="userSpaceOnUse"><path d="M.3.5q.5.6 1 0M1.3 1.6q.4.5.8 0" stroke="#cfc6b6" stroke-width=".3" fill="none"/></pattern>`), `${lgpFloor(c, 34)}<g class="lgp-side">${[0, 1, 2].map((i) => `<path class="s${i}" d="M${c - 17 - i * 1.4} ${f1(51.6 + i * 1.3)}q-6-2.4-11 .8t-9 .4M${c + 17 + i * 1.4} ${f1(51.6 + i * 1.3)}q6-2.4 11 .8t9 .4"/>`).join("")}</g>${lgpDust(23, 73, 92, 122)}
<path d="M${c - 26} 131.6Q${c - 26} 129 ${c - 22} 129H${c + 22}Q${c + 26} 129 ${c + 26} 131.6V133.4Q${c + 26} 135.2 ${c + 23} 135.2H${c - 23}Q${c - 26} 135.2 ${c - 26} 133.4Z" fill="${w}"/><path d="M${c - 25} 129.8H${c + 25}" stroke="#fff" stroke-opacity=".45" stroke-width=".5"/><path d="M${c - 26} 132.6H${c + 26}V133.4Q${c + 26} 135.2 ${c + 23} 135.2H${c - 23}Q${c - 26} 135.2 ${c - 26} 133.4Z" fill="#000" opacity=".16"/>
${lgpBody(c, 35, 36, 126.4, 129.2, w)}${lgpSlats(c, 29.6, 33.6, 72.6, 126.4, 23, slat, dark)}${lgpBody(c, 27, 29.6, 56, 72.6, w, ' class="lgbox"')}<path d="M${c - 14.8} 72.6H${c + 14.8}" stroke="${dark}" stroke-width=".5"/>${lgaLogo(c + .7, 65, 2.6, "#8b7462", w)}
${lgpCone(c, 17, 27, 50.6, 56, "#221c16")}<g stroke="${slat}" stroke-width=".7">${lgpRound(c, 16.4, 26.4, 21).map(([a, b]) => `<path d="M${a} 50.6L${b} 56"/>`).join("")}</g>${lgpCone(c, 17, 27, 50.6, 56, "url(#ID-lgpcyl)")}
<path d="${bowl}" fill="${w}"/><path d="${bowl}" fill="url(#ID-lgptop)"/><path d="${bowl}" fill="url(#ID-lgpcyl)" opacity=".7"/><path d="M${c - 27.6} 25.2Q${c - 27} 21.4 ${c - 22} 21.2H${c + 22}Q${c + 27} 21.4 ${c + 27.6} 25.2Z" fill="${cream}"/><path d="M${c - 27.6} 25.2Q${c - 27} 21.4 ${c - 22} 21.2H${c + 22}Q${c + 27} 21.4 ${c + 27.6} 25.2Z" fill="url(#ID-lgpfluff)"/><path d="M${c - 28.4} 25.6H${c + 28.4}" stroke="#a58c77" stroke-width=".6"/>
<path d="M${c - 23} 43.4Q${c} 49 ${c + 23} 43.4" fill="none" stroke="#a58c77" stroke-width=".4"/>${lgpKeys(c, 40.4, 3.2, 3, .6, "#8b7462")}<path class="lgp-q lgp-line" d="M${c - 6} 37.6H${c + 6}"/><g fill="#f3e7d9" opacity=".8"><ellipse cx="${c - 4.6}" cy="47.4" rx="1.4" ry=".45"/><ellipse cx="${c}" cy="47.6" rx="1.4" ry=".45"/><ellipse cx="${c + 4.6}" cy="47.4" rx="1.4" ry=".45"/></g>
<path d="M${c - 3} 88H${c + 3}V122Q${c + 3.4} 128 ${c + 10} 130.4H${c - 10}Q${c - 3.4} 128 ${c - 3} 122Z" fill="${w}"/><path d="M${c - 3} 88H${c + 3}V122Q${c + 3.4} 128 ${c + 10} 130.4H${c - 10}Q${c - 3.4} 128 ${c - 3} 122Z" fill="url(#ID-lgpcyl)"/><path d="M${c - 7} 87H${c + 7}L${c + 3} 91H${c - 3}Z" fill="#b99f8a"/><rect x="${c - 21.6}" y="78.6" width="43.2" height="7.2" rx="3.2" fill="${cream}"/><rect x="${c - 21.6}" y="78.6" width="43.2" height="7.2" rx="3.2" fill="url(#ID-lgpfluff)"/><path d="M${c - 19} 85.4H${c + 19}" stroke="#a99f8d" stroke-width=".6"/><path d="M${c - 16} 86.4H${c + 16}V90H${c - 16}Z" fill="url(#ID-lgpgap)" opacity=".35"/>`, c, [82, 20, 36, 114]);
};
// WallFit: 560 x 540 mm without the legs, flat, square holes; the cover on top stands up while it runs
const lgpWall = () => {
  const w = "#ece5db", x = 4, W = 84, y = 38.4, H = 81.6, r = 7, R = x + W, B = y + H, d = `M${x} ${y + r}Q${x} ${y} ${x + r} ${y}H${R - r}Q${R} ${y} ${R} ${y + r}V${B - r}Q${R} ${B} ${R - r} ${B}H${x + r}Q${x} ${B} ${x} ${B - r}Z`, leg = (a) => `<path d="M${a - 1.5} ${B - 1}H${a + 1.5}V133.6Q${a + 1.5} 134.8 ${a} 134.8T${a - 1.5} 133.6Z" fill="url(#ID-lgpleg)"/>`;
  return lgpAll(lgpGrads(`${lgGrad("lgpleg", [[0, "#77736c"], [.35, "#e8e5df"], [.6, "#b3aea6"], [1, "#6c6861"]], 0, 0, 1, 0)}${lgGrad("lgpwall", [[0, "#3a332a", .3], [.05, "#3a332a", .1], [.14, "#fff", .12], [.5, "#fff", 0], [.86, "#3a332a", .03], [.95, "#3a332a", .12], [1, "#3a332a", .3]], 0, 0, 1, 0)}`), `${lgpFloor(46, 42)}${lgpAir("", 16, 76, 35, 24)}${leg(12)}${leg(80)}<g class="lgp-lid"><path d="M13 38.8L15 35.4H77L79 38.8Z" fill="#d8d0c5"/><path d="M15 35.4H77" stroke="#fff" stroke-width=".7"/><path d="M13 38.8H79" stroke="#3a3733" stroke-width=".8"/></g>
<path class="lgbox" d="${d}" fill="${w}"/><g stroke="#57524b" stroke-width=".98" stroke-dasharray=".98 .78">${Array.from({ length: 40 }, (_, i) => `<path d="M${x + 1.2} ${f1(49.4 + i * 1.76)}H${R - 1}"/>`).join("")}</g><path d="${d}" fill="none" stroke="${w}" stroke-width="2.2"/><path d="M${x} ${y + r}Q${x} ${y} ${x + r} ${y}H${R - r}Q${R} ${y} ${R} ${y + r}V47.6H${x}Z" fill="${w}"/><path d="M${x + .4} 47.7H${R - .4}" stroke="#bfb6a9" stroke-width=".4"/>
<path d="${d}" fill="url(#ID-lgpwall)"/><path d="${d}" fill="none" stroke="#c9c0b4" stroke-width=".5"/><path d="M${x + r} ${y + .5}H${R - r}" stroke="#fff" stroke-opacity=".9" stroke-width=".7"/>${lgaLogo(16.6, 43.6, 2.8, "#6d6861", w)}<rect x="32.6" y="43.4" width="27" height="1.8" rx=".9" fill="none" stroke="#b8afa3" stroke-width=".3"/><path class="lgp-q lgp-line" d="M34.4 44.3H57.8"/>`, 46, [92, 38, 26, 97]);
};
const LG_PURIFIER = { "360double": lgp360Double, 360: lgp360, "360hit": lgpHit, aerohit: lgpAeroHit, aeromini: lgpMini, aerobooster: lgpBooster, aerotower: lgpTower, aerofurniture: (f) => lgpTable(f), aerospeaker: (f) => lgpTable(f, true), aerocattower: lgpCat, wallfit: lgpWall };
const PURIFIER_BEFORE_LG = SVG.air_purifier;
SVG.air_purifier = (c) => { const g = lgLaundry(c, LG_CARE.air_purifier); return g ? LG_PURIFIER[g[0]](g[1]) : PURIFIER_BEFORE_LG(c); };

/* ---- dehumidifiers ---- */
// clear tank with the shape d: water (its height from --lgl), drops that fall into it, light while it works; red when it is full. x, y, w, h: its box
const lgpTank = (d, x, y, w, h, tint) => { const c = f1(x + w / 2), wh = f1(h * .9), wy = f1(y + h - wh - h * .03); return `<clipPath id="ID-lgpt"><path d="${d}"/></clipPath><path d="${d}" fill="${tint}"/><g clip-path="url(#ID-lgpt)"><rect class="lgp-glow" x="${x}" y="${y}" width="${w}" height="${h}"/><g class="lgp-w"><rect x="${x}" y="${wy}" width="${w}" height="${f1(wh + h * .05)}" fill="url(#ID-lgpwater)"/><path class="lgp-rip" d="M${f1(x - 8)} ${wy}q2-1.1 4 0t4 0t4 0t4 0t4 0t4 0t4 0V${f1(+wy + 1.2)}H${f1(x - 8)}Z" fill="#e9f8ff" opacity=".85"/></g>
${[-.2, .16, 0].map((k, i) => `<g class="lgp-dr n${i}">${`<path d="M${f1(+c + w * k)} ${f1(y + 2)}q1.5 2.3 0 3.2q-1.5-.9 0-3.2" fill="#bfeaff"/>`}</g>`).join("")}</g><path d="${d}" fill="url(#ID-lgpglass)"/><path class="lgp-rim" d="${d}" fill="none" stroke="#2f3439" stroke-width=".5"/>`; };
// clear part of a humidifier, with its light; red when the tank is empty
const lgpClear = (d, tint, cls = "") => `<path d="${d}" fill="${tint}"/><path class="lgp-glow${cls}" d="${d}"/><path d="${d}" fill="url(#ID-lgpglass)"/><path class="lgp-rim" d="${d}" fill="none" stroke="#2f3439" stroke-width=".5"/>`;
const lgpDryGrads = (extra = "") => lgpGrads(`${lgGrad("lgpwater", [[0, "#a4e2ff", .95], [.12, "#5cb8ee", .9], [1, "#2b7fc4", .95]])}${lgGrad("lgpglass", [[0, "#fff", .1], [.14, "#fff", .5], [.24, "#fff", .06], [.7, "#fff", 0], [.88, "#101418", .16], [1, "#101418", .42]], 0, 0, 1, 0)}${lgGrad("lgpfront", [[0, "#22282e", .3], [.04, "#22282e", .12], [.13, "#fff", .1], [.3, "#fff", .3], [.62, "#fff", 0], [.88, "#22282e", .05], [.97, "#22282e", .16], [1, "#22282e", .32]], 0, 0, 1, 0)}${lgGrad("lgpdown", [[0, "#fff", .22], [.4, "#fff", 0], [1, "#22282e", .13]])}${extra}`);
const lgpShade = (d) => `<path d="${d}" fill="url(#ID-lgpdown)"/><path d="${d}" fill="url(#ID-lgpfront)"/>`;
// DD series: 410 x 640 mm, plain front, dark handle over the tank at the right
const lgpDD = () => {
  const w = "#f1f1f0", x = 8, R = 74.6, tx = 60.8, d = `M${x} 36Q${x} 31.6 ${x + 6} 31.6H${R - 6}Q${R} 31.6 ${R} 36V130Q${R} 134.4 ${R - 6} 134.4H${x + 6}Q${x} 134.4 ${x} 130Z`, t = `M${tx} 85.4H${R - .2}V127.6H${tx}Z`;
  return lgpAll(lgpDryGrads(), `${lgpFloor(41, 37)}${lgpAir("", 46, 70, 30, 24)}<path d="M20 134H25V135.4H20ZM57 134H62V135.4H57Z" fill="#17191b"/><g class="lgp-lid"><path d="M46 31.8L47.6 27.6Q48 26.8 49 26.8H67Q68 26.8 68.4 27.6L70 31.8Z" fill="#e4e5e5"/><path d="M47.8 27.3H68.2" stroke="#fff" stroke-width=".6"/><path d="M46 31.7H70" stroke="#3a3e42" stroke-width=".7"/></g>
<path class="lgbox" d="${d}" fill="${w}"/>${lgpShade(d)}<path d="M${tx} 80H${R}V128H${tx}Z" fill="#24282c"/>${lgpTank(t, tx, 85.4, R - tx - .2, 42.2, "#aeb3b6")}<path d="M${tx} 80.4Q${tx} 79.6 ${tx + 1} 79.6H${R}V85.2H${tx}Z" fill="#3b4045"/><path d="M${tx} 81.6H${R}" stroke="#80878d" stroke-width=".6"/><path d="M${tx} 88.6H${R}" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/>
<path d="M${tx} 127.6H${R}V130Q${R} 134.4 ${R - 6} 134.4H${tx}Z" fill="#ececeb"/><path d="M${tx} 79V134.4" stroke="#8f959a" stroke-width=".35"/><path d="M${x + 5} 32.1H${R - 5}" stroke="#fff" stroke-width=".7"/>${lgaLogo(41.8, 45.2, 3.6, "#6b7177", w)}`, 36, [82, 32, 36, 102]);
};
// MD series: 382 x 685 mm (MD16) or 415 wide with a tank that stands out (MD18, MD19): slanting handle at the top right, castors
const lgpMD = (big, finish) => {
  const w = finish === "brown" ? "#d6c8bb" : "#f4f4f4", hd = { white: ["#f7f7f7", "#d8dadc"], silver: ["#a9adb1", "#74797e"], blue: ["#c4dff2", "#93b9d6"], rose: ["#c3b0b8", "#8f7884"], brown: ["#d2c3b5", "#a99887"] }[finish], ink = finish === "brown" ? "#a49584" : "#9ba1a6", x = 8, R = 70, px = 62.4, ly = finish === "rose" || finish === "silver" ? 54 : 47.6;
  const back = `M56 33H66Q${R} 35 ${R} 41V127Q${R} 130.4 66 131H56Z`, front = `M${x} 38Q${x} 33 ${x + 6} 33H56Q${px - .4} 33.4 ${px} 41V128Q${px} 131.4 58 131.6H${x + 7}Q${x} 131.4 ${x} 127Z`, tr = big ? 76.4 : R - .3, t = big ? `M${px + .4} 86.4L${px + 1.4} 84.6H70.4L${tr} 88.8V123.4Q${tr} 125.4 ${tr - 2} 125.4H${px + .4}Z` : `M${px + .4} 86.4H${tr}V125.6H${px + .4}Z`;
  const trim = ["white", "brown"].includes(finish) ? "" : `<path d="M${x + .2} 37.4Q${x + .4} 33.2 ${x + 6} 33.2H56" fill="none" stroke="${hd[1]}" stroke-width=".9"/>`;
  return lgpAll(lgpDryGrads(lgGrad("lgphan", [[0, hd[0]], [.45, hd[0]], [1, hd[1]]], 0, 0, 1, 1)), `${lgpFloor(38, 34)}${lgpAir("", 16, 48, 30, 22)}<g fill="#141618"><circle cx="16" cy="132" r="2.2"/><circle cx="57" cy="132" r="2.2"/><circle cx="37" cy="132.4" r="2.7"/></g><circle cx="37" cy="132.6" r="1.2" fill="#c9cdd1"/>
<g class="lgp-lid"><path d="M15 33.4L16.4 28.2Q16.8 27.2 18 27.2H29.4Q30.6 27.2 31 28.2V33.4ZM33 33.4V28.2Q33.4 27.2 34.6 27.2H46Q47.2 27.2 47.6 28.2L49 33.4Z" fill="${finish === "brown" ? "#cbbcae" : "#e3e5e6"}"/><path d="M17 27.6H30.4M33.6 27.6H47" stroke="#fff" stroke-opacity=".8" stroke-width=".5"/><path d="M14 33.3H50" stroke="#3a3e42" stroke-width=".7"/></g>
<path d="${back}" fill="${w}"/><path d="${back}" fill="url(#ID-lgpfront)"/><path d="M${px} 80.6H${R}M${px} 84.4H${R}" stroke="#a9aeb3" stroke-width=".35"/><path d="M${px} 84.6H${R}V126H${px}Z" fill="#3a3834"/>${lgpTank(t, +(px + .4).toFixed(2), 84.6, +(tr - px - .4).toFixed(2), 41, finish === "brown" ? "#b6b7ac" : "#c3b4a6")}<path d="M${px + .6} 88.4H${tr}" stroke="#3f4144" stroke-width=".8" opacity=".7"/>
<path class="lgbox" d="${front}" fill="${w}"/>${lgpShade(front)}<path d="M${x} 45.6H${x + 1.4}Q${x + 2.6} 48.8 ${x + 1.4} 52H${x}Z" fill="#83898e" opacity=".8"/><path d="M${x + 6} 33.5H55" stroke="#fff" stroke-opacity=".9" stroke-width=".6"/>${trim}
<path d="M46 33.2Q56 31 62.4 24.2Q63.6 22.8 65.4 23.2L70 25.4Q71.4 26.2 70.6 27.8Q65 37 62.4 43Q62.4 34.6 55.6 33.4Z" fill="url(#ID-lgphan)"/><path d="M57 32.6Q62.6 30 66.4 25.2" fill="none" stroke="${hd[1]}" stroke-width=".6"/><path d="M46.6 33Q56 31 62.6 24.2Q63.8 22.9 65.4 23.3" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width=".5"/>${lgaLogo(36, ly, 3.9, ink, w)}`, 35, [82, 32, 36, 102]);
};
// WD25: 427 x 670 mm, glossy black, display in the grille on top
const lgpWD = () => {
  const x = 8, R = 73, px = 67, y = 33, d = `M${x} 38Q${x} ${y} ${x + 5} ${y}H${R - 5}Q${R} ${y} ${R} 38V126Q${R} 131.6 ${R - 7} 131.6H${x + 7}Q${x} 131.6 ${x} 126Z`, t = `M${px + .4} 88H${R - .3}V126.4H${px + .4}Z`;
  return lgpAll(lgpDryGrads(lgGrad("lgpink", [[0, "#2f3133"], [.2, "#17181a"], [.55, "#0b0b0c"], [1, "#1d1e20"]])), `${lgpFloor(40.5, 36)}${lgpAir("", 16, 65, 31, 24)}<path d="M15 131H19.4L19 135.2H16ZM61.6 131H66L65 135.2H62Z" fill="#0c0d0e"/>
<path class="lgbox" d="${d}" fill="url(#ID-lgpink)"/><path d="M${x} 39.6V38Q${x} ${y} ${x + 5} ${y}H${R - 5}Q${R} ${y} ${R} 38V39.6Z" fill="#3e4144"/><g stroke="#1a1c1e" stroke-width=".5">${[34.4, 35.8, 37.2].map((v) => `<path d="M${x + 3} ${v}H${R - 3}"/>`).join("")}</g><rect x="35.4" y="34" width="10.4" height="4.4" rx=".7" fill="#050607"/><text class="lcd lgp-n lgp-light" x="40.6" y="36.4" text-anchor="middle" dominant-baseline="central" style="font-size:3.7px !important"></text><path d="M${x} 39.8H${R}" stroke="#6b7074" stroke-width=".4"/>
<path d="M${x} 46H${x + 1.2}Q${x + 2.2} 49 ${x + 1.2} 52H${x}ZM${R} 46H${R - 1.2}Q${R - 2.2} 49 ${R - 1.2} 52H${R}Z" fill="#000" stroke="#4c5054" stroke-width=".3"/><path d="M${x + 6} 40.4H${x + 14}L${x + 9} 131H${x + 4}Z" fill="#fff" opacity=".07"/><path d="M${x + 1} 42V124" stroke="#8a9095" stroke-width=".5" opacity=".7"/><path d="M${px} 40V131.4M${px} 84.6H${R}" stroke="#4c5054" stroke-width=".4"/><path d="M${px} 87.4H${R}V127H${px}Z" fill="#050607"/>${lgpTank(t, px + .4, 88, R - px - .7, 38.4, "#5c6165")}${lgaLogo(40.6, 50, 3.4, "#e6e8ea", "#17181a")}`, 38, [82, 32, 36, 102]);
};
const LG_DRYAIR = { dd16: lgpDD, md16: (f) => lgpMD(false, f), md19: (f) => lgpMD(true, f), wd25: lgpWD };
const DEHUMIDIFIER_BEFORE_LG = SVG.dehumidifier;
SVG.dehumidifier = (c) => { const g = lgLaundry(c, LG_CARE.dehumidifier); return g ? LG_DRYAIR[g[0]](g[1]) : DEHUMIDIFIER_BEFORE_LG(c); };

/* ---- humidifiers: drawn 120 x 205.6 in the frame of the humidifier card ---- */
const lgpMist = (c, y, w) => `<g class="lgp-mist">${Array.from({ length: 9 }, (_, i) => `<ellipse fill="url(#ID-lgpfog)" cx="${f1(c + (((i * 4) % 9) / 8 - .5) * w)}" cy="${y}" rx="${f1(w * .2 + i % 3)}" ry="${f1(w * .16 + i % 3)}" style="animation-delay:-${f1(i * .44)}s"/>`).join("")}</g>`;
const lgpHum = (body, c, my) => `${lgpDryGrads('<radialGradient id="ID-lgpfog"><stop offset="0" class="lgp-fog"/><stop offset="1" class="lgp-fog" stop-opacity="0"/></radialGradient>')}<g class="lga lgp">${body}${lgLamps(80, 36, 40, 160)}${lgaMark(c, my, 1.2)}</g>`;
// HydroTower: 310 x 986 mm, column 240 wide: plain top, clear tank with light, slats, black display
const lgpHydroTower = (finish) => {
  const c = 40, w = finish === "white" ? "#f4f4f3" : "#eee8df", b = finish === "white" ? "#ececeb" : "#dccfc3", tank = `M${c - 19.4} 72.2H${c + 19.4}V86H${c - 19.4}Z`;
  return lgpHum(`<ellipse cx="${c}" cy="200.4" rx="30" ry="2.8" fill="url(#ID-shadow)"/>${lgpMist(c, 33, 30)}<rect x="${c - 26}" y="191.4" width="52" height="8.8" rx="2.2" fill="${b}"/><rect x="${c - 26}" y="191.4" width="52" height="8.8" rx="2.2" fill="url(#ID-lgpcyl)"/><path d="M${c - 25} 192.2H${c + 25}" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>${lgpBody(c, 36, 34, 188.6, 191.6, "#141618")}
${lgpBody(c, 32, 32, 70.6, 86, "#e8edf0")}${lgpClear(tank, "#c9d7df66")}<path class="lgp-q lgp-soft" d="M${c - 18.6} 85.4H${c + 18.6}"/><path d="M${c - 19.6} 86.4H${c + 19.6}" stroke="#2a2d30" stroke-width="1"/>
${lgpSlats(c, 40, 40, 86.8, 188.8, 37, finish === "white" ? "#d9dadb" : "#cfc9c1", "#2b2c2e")}<path d="M${c - 20} 188.8H${c + 20}" stroke="#1b1c1e" stroke-width=".8"/>
<path d="M${c - 19} 37Q${c - 19} 34.6 ${c - 16.6} 34.6H${c + 16.6}Q${c + 19} 34.6 ${c + 19} 37Z" fill="#26292c"/><path class="lgbox" d="M${c - 20} 36.4H${c + 20}V72.4H${c - 20}Z" fill="${w}"/><path d="M${c - 20} 36.4H${c + 20}V72.4H${c - 20}Z" fill="url(#ID-lgpcyl)"/><path d="M${c - 19} 36.8H${c + 19}" stroke="#fff" stroke-width=".6"/><path d="M${c - 20} 72.4H${c + 20}" stroke="#a9a39a" stroke-width=".5"/>
<rect x="${c - 6}" y="93" width="12" height="26" rx="1.2" fill="#08090a"/><rect x="${c - 6}" y="93" width="12" height="26" rx="1.2" fill="none" stroke="#4d5257" stroke-width=".35"/>${lgaLogo(c + .5, 96, 1.7, "#b9bec3", "#08090a")}<circle class="lgp-q lgp-ring lgp-half" cx="${c}" cy="103.6" r="4.4"/><text class="lcd lgp-n lgp-light" x="${c}" y="103.8" text-anchor="middle" dominant-baseline="central" style="font-size:4.4px !important"></text>${lgpKeys(c, 111.4, 3, 3, .7, "#9aa0a6")}<circle class="lgp-on" cx="${c}" cy="115.6" r=".9"/>`, c, 140);
};
// HydroEssential: 270 x 750 mm: white lid over a clear collar with a warm light, plain body with hidden digits
const lgpHydroEss = () => {
  const c = 40, w = "#f4f4f4", y = 50, Y = (v) => f1(y + 150 * v), glass = `M${c - 23.4} ${Y(.02)}H${c + 23.4}V${Y(.128)}H${c - 23.4}Z`;
  return lgpHum(`<ellipse cx="${c}" cy="200.4" rx="30" ry="2.8" fill="url(#ID-shadow)"/>${lgpMist(c, 47, 34)}<rect x="${c - 26}" y="192" width="52" height="8.2" rx="2.4" fill="#f1f1f1"/><rect x="${c - 26}" y="192" width="52" height="8.2" rx="2.4" fill="url(#ID-lgpcyl)"/><path d="M${c - 25} 192.8H${c + 25}" stroke="#fff" stroke-width=".6"/>${lgpBody(c, 40, 39, 187.4, 192.2, "#111315")}
<path d="M${c - 19.6} ${Y(.045)}H${c + 19.6}L${c + 18} ${Y(.128)}H${c - 18}Z" fill="#dfe2e4"/><path class="lgp-mood lgp-cup" d="M${c - 19.6} ${Y(.045)}H${c + 19.6}L${c + 18} ${Y(.128)}H${c - 18}Z"/><path d="M${c - 20} ${Y(.03)}H${c + 20}V${Y(.056)}H${c - 20}Z" fill="#9ea2a5"/>${lgpClear(glass, "#c9d4da33", " lgp-plain")}
<rect x="${c - 19}" y="${y}" width="38" height="4" rx="1.8" fill="#fbfbfb"/><path d="M${c - 18} ${f1(y + 3.8)}H${c + 18}" stroke="#aeb4b9" stroke-width=".5"/><path class="lgbox" d="M${c - 23.6} ${Y(.128)}H${c + 23.6}V185Q${c + 23.6} 187.6 ${c + 21} 187.6H${c - 21}Q${c - 23.6} 187.6 ${c - 23.6} 185Z" fill="${w}"/><path d="M${c - 23.6} ${Y(.128)}H${c + 23.6}V185Q${c + 23.6} 187.6 ${c + 21} 187.6H${c - 21}Q${c - 23.6} 187.6 ${c - 23.6} 185Z" fill="url(#ID-lgpcyl)"/><path d="M${c - 23.6} ${Y(.13)}H${c + 23.6}" stroke="#4a4f54" stroke-width=".7"/>
${lgaLogo(c + 1, Y(.168), 3.6, "#9ba1a6", w)}<text class="lcd lgp-n lgp-ghost" x="${c}" y="${Y(.245)}" text-anchor="middle" dominant-baseline="central" style="font-size:8.6px !important"></text><circle class="lgp-on" cx="${c}" cy="${Y(.3)}" r="1"/>`, c, 125);
};
const LG_HUM = { hydrotower: lgpHydroTower, hydroessential: lgpHydroEss };
LG_OWN.humidifier = {
  svg: ([model, finish]) => `<g transform="translate(-40 -250) scale(9.1917)">${LG_HUM[model](finish)}</g>`,
  draw: (g, { hass, c, d }) => {
    const main = hass.states[c.entity] || hass.states[c.switch], bad = d.st === "unavailable", list = [], sel = hass.states[c.fan_speed], f = lgWordOf(d.fanTxt), step = f.match(/^(?:wind_)?(\d+)$/), p = d.on ? LG_AFAN[f] ?? (step ? step[1] / 10 : .5) : 0;
    if (!bad) {
      if (d.on && f) list.push({ sy: "fan", p: f === "auto" ? null : p, b: LG_CSTEP[f] || (step ? step[1] : ""), t: stateText(hass, sel) });
      if (d.mode) list.push({ sy: "mode", mode: lgWordOf(d.mode), t: d.mode });
      if (!Number.isNaN(d.hum)) list.push({ sy: "humid", p: d.hum / 100, b: String(Math.round(d.hum)), t: tr(hass, "humidity") });
      if (!Number.isNaN(d.tgt)) list.push({ sy: "goal", b: String(Math.round(d.tgt)), t: tr(hass, "target") });
    }
    const alerts = [], dark = lgLampList(hass, c, list, alerts, LG_CLAMPS), aqi = list.find((x) => x.sy === "aqi" && x.p), note = bad ? null : lgNoteOf(hass, c, list), low = d.low || !!note && note.type === "lack_of_water"; if (low && !bad) list.unshift({ sy: "tankempty", w: true });
    const wet = d.on && d.st === "humidifying" && !low, set = (k, v) => g.style.setProperty(k, v), has = (n) => list.some((x) => (x.sy || x) === n);
    lgLampsIn(g.querySelector(".lgbd"), list.map(lgModeLamp), note ? note.n : 0, 4);
    g.querySelector(".lgsy-b").setAttribute("d", !bad ? "" : LG_SY[main && main.state === "unknown" ? "unknown" : "nolink"]); g.querySelector(".lgback").setAttribute("r", bad ? "14.5" : "0");
    g.querySelector(".lcd").textContent = !d.on || dark || Number.isNaN(d.hum) ? "" : String(Math.round(d.hum));
    set("--lgq", low ? "#ff4a3d" : LG_QUALITY[aqi ? Math.round(aqi.p * 4) : 0]); set("--lgv", `${(1.9 - p * 1.2).toFixed(2)}s`);
    g.querySelectorAll(".lgp-mist ellipse").forEach((e, i) => e.classList.toggle("on", wet && i < 3 + Math.round(p * 6)));
    Object.entries({ "lgp-lit": d.on && !dark, "lgp-run": wet, "lgp-clean": d.on && d.st === "clean", "lgp-moody": d.on && has("mood"), "lgp-hot": wet && has("heat"), "lgp-low": low && !bad }).forEach(([k, v]) => g.classList.toggle(k, !!v));
  },
};
