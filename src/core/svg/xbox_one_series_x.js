/* Xbox Series X and Series S (xbox_one card, option model: see xsModel): one drawing for each shape, one colour table for every edition.
   Series X: upright tower, square in plan, twice as high as wide, dished top grille of round holes; power button, disc slot (except the
   all-digital one) and ports on the front. Series S: slim body, turned like the official pictures; round black vent on the large face, power button and ports on the front.
   Same animated classes as the One S (xb-pwr, xb-air, xb-amb, xb-cable, xb-pad, xb-guide, xb-btn), plus xb-grn (colour seen through the
   grille) and xb-top (glow over it while gaming). Colours measured on the official pictures. Silhouettes only: no logo, and the patterns of
   the special editions are only suggested with simple shapes of our own. */
const XS_ABXY = ["#f2c94c", "#e5484d", "#4cc94c", "#3e8ed0"], XS_MONO = Array(4).fill("#b4b8bd");
// controllers: b = shell, u = bumpers, e = outline, m = small buttons, a = Y B A X, r = their radius
const XS_PAD_BLACK = { b: ["#4c4d51", "#232326"], u: "#17181a", e: "#74797f", m: "#0b0d10", a: XS_ABXY };
const XS_PAD_WHITE = { b: ["#ffffff", "#d3d5d8"], u: "#e3e5e7", e: "#9ba1a7", m: "#b9bec3", a: XS_ABXY };
// consoles: f = face, s = side, t = top (gradients), e = edges, h = lit edges, o = button when off, l = lit, v = colour under the grille
const XS_BLACK = { f: ["#535357", "#404044"], s: ["#2a2a2d", "#232325"], t: ["#3f4043", "#28292b"], e: "#73787e", h: "#94999f", v: "#3fc23f", disc: 1, pad: XS_PAD_BLACK };
const XS_WHITE = { f: ["#fbfbfb", "#f3f3f3"], s: ["#cac9c9", "#bdbcbc"], t: ["#f0f0f1", "#dfdfe1"], e: "#a5aab0", h: "#ffffff", o: "#2d2e30", pad: XS_PAD_WHITE };
const XS_EDITIONS = {
  x: XS_BLACK,
  x_white: XS_WHITE,
  x_galaxy: { ...XS_BLACK, f: ["#454646", "#262626"], s: ["#272727", "#151515"], stars: ["#c9cbcb", "#5eca5e"], pad: { ...XS_PAD_BLACK, b: ["#3b3c3e", "#161718"], a: XS_MONO, back: "#1fae2e" } },
  x_halo: { ...XS_BLACK, f: ["#202022", "#17181a"], s: ["#191d20", "#131518"], stars: ["#e8eaec", "#3fb8c4"], plates: 1, o: "#b8963c", l: "#ffdf7a", v: "#00a6e0", pad: { ...XS_PAD_BLACK, b: ["#55575b", "#2b2c2e"], a: XS_MONO, trim: "#d9b64c" } },
  x_25: { ...XS_BLACK, f: ["#366315", "#1c3606"], s: ["#538335", "#3b5b2e"], t: ["#518e18", "#2f5a10"], e: "#6fae2c", h: "#a4dd65", o: "#2e4a16", l: "#a8ff3d", v: "#a4dd65", clear: 1, pad: { b: ["#5b8c33", "#1f3a0c"], u: "#24300f", e: "#7fb548", m: "#12180b", a: ["#fac850", "#e2483b", "#a5c63b", "#3f7fd6"], r: 1.35 } },
  s: { ...XS_WHITE, f: ["#f3f3f4", "#efeff1"], s: ["#abacad", "#b9b9bb"] },
  s_black: { ...XS_BLACK, s: ["#262628", "#1c1c1e"] },
};
// n dots at fixed pseudo-random places in a w x h box, as a path of round points
const xsDots = (n, w, h, seed) => {
  let d = "", r = seed;
  const next = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) d += `M${(next() * w).toFixed(1)} ${(next() * h).toFixed(1)}h0`;
  return d;
};
// play / pause mark over the controller (state of the Xbox integration), hidden otherwise
const XB_MARK = `<g class="xb-mark"><circle class="xb-m-disc" cx="60" cy="60" r="10.5"/><path class="xb-m-play" d="M56.6 54L66.4 60L56.6 66Z"/><path class="xb-m-pause" d="M55.4 54.4h3.4v11.2h-3.4ZM61.2 54.4h3.4v11.2h-3.4Z"/></g>`;
// controller, drawn at the One S controller's place
const xsPad = (p) => `<g class="xb-pad xb-sx">
  <path d="M44.6 77C46 73.6 51 73 54 73.6H66C69 73 74 73.6 75.4 77Z" fill="${p.u}" stroke="${p.e}" stroke-width=".4"/>
  <path d="M46 76C50 74.4 70 74.4 74 76C79 78 84 91 82.6 98C81.6 102.6 76.6 102.6 73.6 98.4C71.6 95.6 70 94 67.6 94H52.4C50 94 48.4 95.6 46.4 98.4C43.4 102.6 38.4 102.6 37.4 98C36 91 41 78 46 76Z" fill="url(#ID-sxp)" stroke="${p.e}" stroke-width=".5"/>
  ${p.back ? `<path d="M41.8 101.2C44 101.2 45.2 100 46.4 98.4C48.4 95.6 50 94 52.4 94H67.6C70 94 71.6 95.6 73.6 98.4C74.8 100 76 101.2 78.2 101.2" fill="none" stroke="${p.back}" stroke-width="1.2" stroke-linecap="round"/>` : ""}
  ${p.trim ? `<path d="M40 92L46 95.4L50 91.6M80 92L74 95.4L70 91.6M52 76.4L54 78.4M68 76.4L66 78.4" fill="none" stroke="${p.trim}" stroke-width=".5" stroke-linejoin="round"/>` : ""}
  <circle class="xb-guide" cx="60" cy="78.6" r="2"/>
  <circle cx="56.4" cy="82.8" r=".8" fill="${p.m}"/><circle cx="63.6" cy="82.8" r=".8" fill="${p.m}"/><rect x="59" y="84.4" width="2" height="1.1" rx=".5" fill="${p.m}"/>
  ${[[48.4, 82.4], [66, 89]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#0b0d10"/><circle cx="${x}" cy="${y}" r="2.2" fill="#3a3c3f" stroke="#5d6064" stroke-width=".3"/>`).join("")}
  <circle cx="54" cy="89" r="3.4" fill="#0b0d10" stroke="#4a4d51" stroke-width=".3"/>
  <path d="M51.6 89h4.8M54 86.6v4.8" stroke="#4a4d51" stroke-width="1.5" stroke-linecap="round"/>
  ${[[71.6, 79.2], [74.8, 82.4], [71.6, 85.6], [68.4, 82.4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.45" fill="#0b0d10"/>`).join("")}
  <g class="xb-btn">${[[71.6, 79.2], [74.8, 82.4], [71.6, 85.6], [68.4, 82.4]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${p.r || .85}" fill="${p.a[i]}"/>`).join("")}</g>
</g>`;
// Series X: face x 10-58, y 34-130; depth 14 right, 17 up
const xsTower = (k) => {
  const n = 11, btn = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k.o || "#17181b"}" stroke="${k.e}" stroke-width=".3"/>`;
  let holes = "", under = "";
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = (i + .5) / n, v = (j + .5) / n, d = Math.hypot(u - .5, v - .5) * 2;
    const x = 10 + u * 48 + v * 14, y = 34 - v * 17 + 1.6 * Math.max(0, 1 - d * d), g = Math.max(0, 1 - d / .94);
    holes += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="1.65" ry=".58"/>`;
    if (k.v && g > .12) under += `<ellipse cx="${x.toFixed(1)}" cy="${(y + .1).toFixed(1)}" rx="${(1.5 * Math.min(1, .55 + g)).toFixed(2)}" ry="${(.5 * Math.min(1, .3 + g)).toFixed(2)}"/>`;
  }
  const side = "matrix(1 -1.214 0 1 58 34)";
  return `
  <path d="M58 34L72 17V113L58 130Z" fill="url(#ID-sxs)"/>
  <path d="M10 34L24 17H72L58 34Z" fill="url(#ID-sxt)"/>
  <ellipse cx="41" cy="26" rx="27" ry="8" fill="url(#ID-sxd)"/>
  <g fill="${k.o && !k.v ? "#4b4d50" : "#07090b"}">${holes}</g>
  ${k.v ? `<g class="xb-grn" fill="${k.v}">${under}</g>` : ""}
  <rect x="10" y="34" width="48" height="96" fill="url(#ID-sxf)"/>
  ${k.clear ? `<g fill="none" stroke-linejoin="round">
    <g filter="url(#ID-sxb)"><path d="M23 58H32V78H23ZM42.5 63H57V79H42.5Z" fill="#76a72f"/><path d="M33 60H41.5V125H33Z" fill="#5a8d11"/><path d="M33 60H41.5V79H33Z" fill="#98c33c"/><path d="M42.5 86H57V108H42.5Z" fill="#52820f"/>
    <path d="M23 77.5L57 79V86L41 83H23Z" fill="#1b3306"/><path d="M12.5 47H20V57H12.5ZM12.5 60H20V70H12.5ZM45 111.5H57V127.5H45Z" fill="#21400e" stroke="#142a08" stroke-width=".5"/></g>
    <path d="M11 35.7H57.4" stroke="#8fe03a" stroke-width=".7" opacity=".85"/><path d="M60.4 40L69.8 28.6V60L60.4 71.4ZM60.4 80L69.8 68.6V101L60.4 112.4Z" stroke="#2c4a17" stroke-width=".6"/></g>` : ""}
  ${k.stars ? [[0, k.plates ? 60 : 260, "translate(10 34)", 48, k.plates ? 44 : 96], [1, k.plates ? 14 : 80, side, 14, k.plates ? 34 : 96]].map(([q, m, t, w, h]) => `<g transform="${t}" fill="none" stroke-linecap="round"${q ? ' opacity=".7"' : ""}>
    <path d="${xsDots(m, w, h, 11 + q)}" stroke="${k.stars[0]}" stroke-width=".35"/><path d="${xsDots(m / 6, w, h, 71 + q)}" stroke="${k.stars[0]}" stroke-width=".65"/><path d="${xsDots(m / 2, w, h, 37 + q)}" stroke="${k.stars[1]}" stroke-width=".4"/></g>`).join("") : ""}
  ${k.plates ? `<path d="M10 72L22 78H44L58 70V130H10Z" fill="#505257"/><path d="M10 96L20 86H40L48 94V130H10Z" fill="#3b3a3f"/><path d="M58 70L72 48V113L58 130Z" fill="#272b2e"/>
  <path d="M10 72L22 78H44L58 70L72 48M10 96L20 86H40L48 94V130M48 108H58L72 88M26 90H36" fill="none" stroke="#d9b64c" stroke-width=".55" stroke-linejoin="round"/>` : ""}
  <path d="M10 34L24 17H72V113L58 130H10Z" fill="none" stroke="${k.e}" stroke-width=".5" stroke-linejoin="round"/>
  <path d="M10.2 34.2H58L71.8 17.4" fill="none" stroke="${k.h}" stroke-width=".5" stroke-linejoin="round"/>
  <path d="M58 34.4V129.8" stroke="${k.e}" stroke-width=".4"/>
  <circle cx="15.8" cy="40.2" r="2.7" fill="#17181b" stroke="${k.e}" stroke-width=".35"/>
  <circle class="xb-pwr" cx="15.8" cy="40.2" r="1.8"/>
  ${k.disc ? `${btn(14.6, 82.6, .95)}<rect x="13.7" y="86" width="1.8" height="40" rx=".5" fill="#050608" stroke="${k.e}" stroke-width=".3"/>` : ""}
  ${btn(53.6, 119, .95)}
  <rect x="52.6" y="122" width="2" height="4.4" rx=".3" fill="#050608" stroke="${k.e}" stroke-width=".3"/>`;
};
// Series S, turned so that both faces are narrow: vent face x 12-47, front x 47-61.4, near edge y 42-130 (real console: 65 x 151 x 275 mm).
// XS_VENT and the two matrices below place flat shapes on the vent face, the top and the front.
const XS_VENT = "matrix(1 .2257 0 1 12 34.1)";
const xsSlim = (k) => `
  <path d="M47 42L61.4 38.6V126.6L47 130Z" fill="url(#ID-sxs)"/>
  <path d="M12 34.1L26.4 30.7L61.4 38.6L47 42Z" fill="url(#ID-sxt)"/>
  <rect x=".9" y=".9" width="33.2" height="12.6" fill="url(#ID-sxh)" transform="matrix(1 .2257 1 -.236 12 34.1)"/>
  <path d="M12 34.1L47 42V130L12 122.1Z" fill="url(#ID-sxf)"/>
  <g transform="${XS_VENT}"><ellipse cx="17.2" cy="27.7" rx="16.1" ry="22.2" fill="#2f2f30"/><ellipse cx="17.2" cy="27.7" rx="15.5" ry="21.4" fill="url(#ID-sxv)"/>
    <ellipse cx="17.2" cy="27.7" rx="15.9" ry="22" fill="none" stroke="${k.disc ? "#18181a" : "#1f1f20"}" stroke-width=".5"/></g>
  <path d="M12 34.1L26.4 30.7L61.4 38.6V126.6L47 130L12 122.1Z" fill="none" stroke="${k.e}" stroke-width=".5" stroke-linejoin="round"/>
  <path d="M12.2 34.3L47 42.1L61.2 38.8M47 42V129.8" fill="none" stroke="${k.h}" stroke-width=".45" stroke-linejoin="round"/>
  <g transform="matrix(.692 -.163 0 1 47 42)">
    <circle cx="6" cy="7.4" r="2.7" fill="#17181b" stroke="${k.e}" stroke-width=".35"/><circle class="xb-pwr" cx="6" cy="7.4" r="1.8"/>
    <circle cx="15.1" cy="74.4" r="1.1" fill="#17181b" stroke="${k.e}" stroke-width=".3"/><rect x="14.1" y="77.8" width="2" height="4.8" rx=".3" fill="#050608" stroke="${k.e}" stroke-width=".3"/>
  </g>`;
const XBOX_ONE_DRAW = SVG.xbox_one;
SVG.xbox_one = (c = {}) => {
  const m = xsModel(c);
  if (!m) return XBOX_ONE_DRAW(c) + XB_MARK;
  const k = XS_EDITIONS[m], slim = m[0] === "s", glow = k.v || "#3fc23f", top = slim ? 32 : 22;
  const lin = (id, [a, b]) => `<linearGradient id="ID-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const rad = (id, col, o) => `<radialGradient id="ID-${id}"><stop offset="0" stop-color="${col}" stop-opacity="${o}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
  return `
<defs>${DEFS}
${lin("sxf", k.f)}${lin("sxs", k.s)}${lin("sxt", [k.t[1], k.t[0]])}${lin("sxp", k.pad.b)}
${k.clear ? `<filter id="ID-sxb" x="-.05" y="-.05" width="1.1" height="1.1"><feGaussianBlur stdDeviation=".55"/></filter>` : ""}${rad("xbamb", glow, .55)}${rad("sxg", glow, .6)}${rad("sxd", "#000", k.disc ? .5 : .16)}
<pattern id="ID-sxv" width="1.7" height="1.7" patternUnits="userSpaceOnUse"><circle cx=".85" cy=".85" r=".55" fill="#0b0b0c"/></pattern>
<pattern id="ID-sxh" width="1.8" height="1.8" patternUnits="userSpaceOnUse"><circle cx=".9" cy=".9" r=".5" fill="#000" opacity="${k.disc ? .7 : .28}"/></pattern></defs>
<ellipse class="xb-amb" cx="${slim ? 37 : 44}" cy="${slim ? 79 : 68}" rx="${slim ? 44 : 52}" ry="${slim ? 60 : 68}" fill="url(#ID-xbamb)"/>
<path d="${slim ? "M12 123L47 129L61 126L76 118L74 125L52 133.4Z" : "M4 131L58 126L80 112L78 120L62 134Z"}" fill="#000" opacity=".12"/>
<ellipse cx="38" cy="130.6" rx="${slim ? 25 : 33}" ry="3" fill="url(#ID-shadow)"/>
<g class="xb-body xb-sx"${k.o ? ` style="--xo:${k.o}${k.l ? `;--xl:${k.l}` : ""}"` : k.l ? ` style="--xl:${k.l}"` : ""}>${slim ? xsSlim(k) : xsTower(k)}
</g>
${slim ? `<g transform="${XS_VENT}"><ellipse class="xb-top" cx="17.2" cy="27.7" rx="15.4" ry="21.2" fill="url(#ID-sxg)"/></g>` : k.v ? `<ellipse class="xb-top" cx="41" cy="22" rx="34" ry="15" fill="url(#ID-sxg)"/>` : ""}
<g class="xb-air" fill="none" stroke-width="1.3" stroke-linecap="round">
  ${[30, 42, 54].map((x, i) => `<path d="M${slim ? x - 4 : x} ${top - 3 - i}q-2.5-3 0-6t0-6"/>`).join("")}
</g>
<path class="xb-cable" d="${slim ? "M57.4 119.6C57 130 63 127 65 114C67 102 81 98 85 106" : "M53.6 125C56 137 66 128 69 114C72 101 87 98 91 106"}" fill="none" stroke="#6b747d" stroke-width="1.1" stroke-linecap="round"/>
<ellipse cx="${slim ? 85 : 91}" cy="133" rx="25" ry="2.2" fill="url(#ID-shadow)"/>
<g transform="translate(${slim ? 25 : 31} 31)"${k.o || k.l ? ` style="${k.o ? `--xo:${k.o};` : ""}${k.l ? `--xl:${k.l}` : ""}"` : ""}>${xsPad(k.pad)}${XB_MARK}</g>`;
};
