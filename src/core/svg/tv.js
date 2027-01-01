/* style de télé : murale (défaut, rien autour), sur pied central, sur deux pieds */
const tvStyle = (c) => ({ wall: "wall", mural: "wall", stand: "stand", pied: "stand", base: "stand", feet: "feet", pieds: "feet", legs: "feet" }[String(c?.style || "wall").toLowerCase()] || "wall");
const TV_STAND = {
  wall: "",
  // pied central trapézoïdal
  stand: `
<ellipse cx="60" cy="113.5" rx="30" ry="2.6" fill="url(#ID-shadow)"/>
<rect x="53" y="102" width="14" height="7" fill="#15181d"/>
<path d="M40 113l5-5h30l5 5z" fill="#0b0d10" stroke="#2c3138" stroke-width=".5"/>
<path d="M45 108h30" stroke="#fff" stroke-opacity=".18" stroke-width=".6"/>`,
  // deux pieds inclinés aux extrémités
  feet: `
<ellipse cx="60" cy="108.5" rx="46" ry="2.4" fill="url(#ID-shadow)"/>
<path d="M13 102l-5 5.6q-.8 1 .5 1h10.5q1.5 0 2-1l3.5-5.6z" fill="#0b0d10" stroke="#2c3138" stroke-width=".5"/>
<path d="M107 102l5 5.6q.8 1-.5 1h-10.5q-1.5 0-2-1l-3.5-5.6z" fill="#0b0d10" stroke="#2c3138" stroke-width=".5"/>`,
};

/* Ambilight (#1100) : halo continu derrière la télé, sur 3 côtés ou 4 (ambilight_sides). Trois jeux de couleurs, repris de l'écran animé, se
 * fondent l'un dans l'autre au rythme de la rangée de tuiles ; ambilight_mode: light = un seul halo, à la couleur de l'entité.
 * Le halo est calculé une fois dans une petite image (somme de la lumière de LED réparties sur le contour) : dégradé lisse, sans bosses ni
 * filtre de flou à recalculer à chaque image sur une tablette murale. */
const AMBI_COLORS = [ // du bas gauche au bas droit en passant par le haut (9), puis retour par le bas (3)
  ["#2fa79c", "#2389c9", "#3f6be0", "#6a4fe0", "#9a4fdc", "#d9569a", "#ff8a4a", "#ffb04a", "#e8705a", "#a55cd6", "#5b7cfa", "#3f9bd0"],
  ["#5b7cfa", "#7a55e6", "#b04fd6", "#e0568e", "#ff8a5a", "#ffb35c", "#e8b04a", "#6fb86a", "#2fae9c", "#2f9bc9", "#5b7cfa", "#6a68ee"],
  ["#e8705a", "#e0568e", "#b04fd6", "#6a5ae6", "#3f86ea", "#29aed0", "#3f8fe8", "#6a5ae6", "#9a4fdc", "#d9569a", "#f08a5a", "#f0a04a"],
];
const AMBI_BOX = [-34, 2, 188, 135], AMBI_REACH = 34, AMBI_CACHE = {};
const tvHalo = (set, four) => {
  const key = `${set}-${four}`; if (AMBI_CACHE[key]) return AMBI_CACHE[key];
  const [bx, by, bw, bh] = AMBI_BOX, W = 94, H = 68, x1 = 4, y1 = 38, x2 = 116, y2 = 101;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext && cv.getContext("2d"); if (!g) return "";
  const rgb = set < 0 ? null : AMBI_COLORS[set].map((h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)));
  // LED tous les 4 environ : gauche (de bas en haut), haut, droite, puis bas ; couleur interpolée entre les couleurs clés
  const leds = [], up = 2 * (y2 - y1) + (x2 - x1), low = x2 - x1;
  const mix = (t, from, n) => { const f = t * (n - 1), k = Math.min(n - 2, Math.floor(f)), u = f - k, a = rgb[(from + k) % 12], b = rgb[(from + k + 1) % 12]; return a.map((v, q) => v + (b[q] - v) * u); };
  for (let d = 0; d <= up; d += 4) leds.push([...(d < y2 - y1 ? [x1, y2 - d] : d < y2 - y1 + low ? [x1 + d - (y2 - y1), y1] : [x2, y1 + d - (y2 - y1) - low]), rgb ? mix(d / up, 0, 9) : [255, 255, 255]]);
  if (four) for (let d = 4; d < low; d += 4) leds.push([x2 - d, y2, rgb ? mix(d / low, 8, 5) : [255, 255, 255]]);
  const im = g.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = bx + ((i + .5) * bw) / W, y = by + ((j + .5) * bh) / H;
    let l = 0, sw = 0; const col = [0, 0, 0];
    for (const [lx, ly, c] of leds) {
      const r2 = (x - lx) ** 2 + (y - ly) ** 2, w = Math.exp(-r2 / 500); l += .75 * Math.exp(-r2 / 150) + .16 * Math.exp(-r2 / 700); sw += w;
      for (let q = 0; q < 3; q++) col[q] += c[q] * w;
    }
    // s'éteint complètement avant le bord de l'image
    const dist = Math.hypot(Math.max(x1 - x, 0, x - x2), Math.max(y1 - y, 0, y - y2)), f = Math.max(0, 1 - dist / AMBI_REACH), k = (j * W + i) * 4;
    for (let q = 0; q < 3; q++) im.data[k + q] = sw > 1e-6 ? col[q] / sw : 0;
    im.data[k + 3] = 255 * .92 * (1 - Math.exp(-l / 3.2)) * f * f * (3 - 2 * f);
  }
  g.putImageData(im, 0, 0);
  return (AMBI_CACHE[key] = cv.toDataURL("image/png"));
};
const tvAmbi = (c) => {
  if (!c || !c.ambilight || typeof document === "undefined") return "";
  const four = String(c.ambilight_sides) === "4", box = `x="${AMBI_BOX[0]}" y="${AMBI_BOX[1]}" width="${AMBI_BOX[2]}" height="${AMBI_BOX[3]}"`;
  const img = (n, cls) => `<image${cls ? ` class="${cls}"` : ""} ${box} preserveAspectRatio="none" href="${tvHalo(n, four)}"/>`;
  if (c.ambilight_mode === "light") return `<g class="tv-ambi own"><mask id="ID-ambi" style="mask-type:alpha" maskUnits="userSpaceOnUse" ${box}>${img(-1)}</mask><rect class="tv-am-own" ${box} mask="url(#ID-ambi)"/></g>`;
  return `<g class="tv-ambi">${AMBI_COLORS.map((_, n) => img(n, `tv-am tv-am${n}`)).join("")}</g>`;
};

/* TCL's physical reference families; similar retail codes do not assume equivalent feet. */
const TCL_TV = {
 tcl_c7k_98: ["TCL 98C7K (2025 AU)", "c7k98", "black", ["feet","wall"]],
 tcl_c8k_98: ["TCL 98C8K (2025 AU)", "c8k98", "black", ["feet","wall"]],
 tcl_c7l_75: ["TCL 75C7L (2026 AU/UK)", "c7l75", "black", ["stand","wall"]],
 tcl_c7l_98: ["TCL 98C7L (2026 AU/UK)", "c7l98", "black", ["feet","wall"]],
 tcl_c8l_98: ["TCL 98C8L-UK (2026 UK)", "c8l98", "black", ["feet","wall"]],
 tcl_c645_55: ["TCL 55C645 (2023 AU)", "c645", "black", ["feet","wall"]],
 tcl_c745_55: ["TCL 55C745 (2023 AU)", "c745", "black", ["stand","wall"]],
 tcl_c845_65: ["TCL 65C845 (2023 AU)", "c845", "black", ["stand","wall"]],
 tcl_roku_s325_32: ["TCL Roku TV 32S325 (3-series US/CA)", "s325", "black", ["feet","wall"]],
 tcl_roku_s435_55: ["TCL Roku TV 55S435 (2020 US/CA)", "s435", "black", ["feet","wall"]],
 tcl_roku_s535_55: ["TCL Roku TV 55S535 (2020 US/CA)", "s535", "brushed_metal", ["feet","wall"]],
 tcl_roku_q825_65: ["TCL Roku TV 65Q825 (2019 US)", "q825", "brushed_metal", ["stand","wall"]],

 tcl_c6k: ["TCL 55C6K (2025)", "c6k", "black", ["feet","wall"]],
 tcl_c7k: ["TCL 65C7K (2025)", "c7k", "black", ["stand","wall"]],
 tcl_c8k: ["TCL 65C8K / C85K (2025)", "c8k", "black", ["stand","wall"]],
 tcl_c8l: ["TCL 65C8L (2026)", "c8l", "black", ["stand","wall"]],
 tcl_c855k: ["TCL 65C855K (2024 UK)", "c855", "black", ["stand","wall"]],
 tcl_roku_6_2018: ["TCL Roku TV 55R617 / 55R613 (2018 US)", "r617", "brushed_metal", ["feet","wall"]],
 tcl_roku_r635_65: ["TCL Roku TV 65R635 (2020 US)", "r635", "brushed_metal", ["feet","feet_narrow","wall"]],
 tcl_roku_r655_65: ["TCL Roku TV 65R655 (2022 US)", "r655", "black", ["stand","wall"]],
};
const tclTvModel = c => Object.hasOwn(TCL_TV,c?.model) ? TCL_TV[c.model] : null;
const reportedTvBrand = c => sonyTvModel(c) ? "sony" : tclTvModel(c) ? "tcl" : epsonProjectorModel(c) ? "epson" : "";
const reportedTvMeasuredVolume = a => typeof a?.volume_level==="number" && Number.isFinite(a.volume_level) && a.volume_level>=0 && a.volume_level<=1;
const TV_STYLE_ALIASES={wall:"wall",mural:"wall",stand:"stand",pied:"stand",base:"stand",feet:"feet",pieds:"feet",legs:"feet"};
const tclTvView = c => {
 const data=tclTvModel(c); if (!data) return "";
 const [label,body,finish,mounts]=data, option=String(c.style || "").toLowerCase();
 const desired=option==="feet_narrow"?option:TV_STYLE_ALIASES[option], mount=mounts.includes(desired)?desired:mounts[0];
 const brushed=finish==="brushed_metal", nearEdge=["c8k","c8l","c8k98","c8l98","c845","s535"].includes(body);
 const basePath={c7l75:"M48 102h24v6h9v2H39v-2h9z",c745:"M45 102h3v3h24v-3h3l1 5v1H44v-1z",c845:"M45 102h30v6l1 1H44l1-1z",q825:"M58 103h4v6h34v2H24v-2h34z",c7k:"M51 101h18v7l8 3v2H43v-2l8-3z",c8k:"M52 101h16l2 7 10 2v2H40v-2l10-2z",c8l:"M54 101h12v7l12 2v2H42v-2l12-2z",c855:"M55 101h10v7h13l4 3v1H38v-1l4-3h13z",r655:"M54 101h12v8h12l3 2v2H39v-2l3-2h12z"};
 const legs=["c6k","r617","r635","c7k98","c8k98","c7l98","c8l98","c645","s325","s435","s535"].includes(body), left=mount==="feet_narrow"?37:({c7k98:13,c8k98:8,c7l98:9,c8l98:8,c645:12,s325:15,s435:14,s535:6}[body]??12), y=body==="r617"||body==="s325"?104:102.8;
 const foot=({c7k98:"M-2 102h5l-1 3-6 1v-1z",c8k98:"M-1 102h4l-1 3-4 1z",c7l98:"M-2 102h6v3l-9 1v-1z",c8l98:"M-2 102h3v2l-4 3v-3z",c645:"M0 102h2v2l-8 4h-2l7-5z",s325:"M0 104h3l5 8H6l-4-5-5 5h-3z",s435:"M0 103h3l5 5.5h-3l-3-3-5 3h-3z",s535:"M0 102h2v4l6 3H5l-4-3-3 4h-2z"}[body])|| (body==="c6k"?`M0 ${y}h3l5 6.5H6l-4-3-4 3h-2z`:
  body==="r617"?`M0 ${y}h3l5 6H5l-3-3-6 3h-2z`:`M0 ${y}h3l4 7.1H5l-4-4-4 4h-3z`);
 const support= mount==="wall"?"":legs?`<g class="tcl-tv-feet" fill="${brushed?"#444e57":"#292f35"}" stroke="#626c75" stroke-width=".4"><path d="${foot}" transform="translate(${left} 0)"/><path d="${foot}" transform="translate(${120-left} 0) scale(-1 1)"/></g>`:
  `<g class="tcl-tv-stand"><path d="${basePath[body]}" fill="${["c8l","q825"].includes(body)?"#545e64":"#282f37"}" stroke="#717b84" stroke-width=".45"/><path d="M46 110.7h28" stroke="#68747d" stroke-opacity=".7" stroke-width=".4"/></g>`;
 const y0=nearEdge?36.85:36, h=["r617","s325"].includes(body)?68.4:nearEdge?65.8:67.3;
 const edge=(body==="s325"?'<path d="M2 101.5h116v3H2z" fill="#33383d"/><path d="M3 102h114" stroke="#4a5157" stroke-width=".35"/>':body==="s435"?'<path d="M2 101.5h116" stroke="#525a61" stroke-width=".55"/><rect x="57.5" y="102" width="5" height="1.5" fill="#b7bdc1"/>':["c7k98","c8k98","c7l98","c8l98","c645","c745"].includes(body)?'<rect x="55" y="102" width="10" height=".65" rx=".15" fill="#22282b"/>':"")+ (brushed?'<path d="M2 102h116m-116 .6h116m-116 .6h116" stroke="#85909a" stroke-width=".23" stroke-opacity=".57"/>' :
  body==="c8l"?'<path d="M3.3 101.9h113.4" stroke="#737d87" stroke-width=".35"/>' : '<path d="M3 102h114" stroke="#65717d" stroke-opacity=".48" stroke-width=".35"/>');
 return `<defs>
  <clipPath id="ID-tcl-pane"><rect x="4" y="38" width="112" height="63" rx=".28"/></clipPath>
  <linearGradient id="ID-tcl-case" x2="0" y2="1"><stop stop-color="${brushed?"#53616a":"#414b54"}"/><stop offset=".6" stop-color="#20262c"/><stop offset="1" stop-color="${brushed?"#4f5a63":"#333d45"}"/></linearGradient>
  <linearGradient id="ID-tcl-off" x2="1" y2="1"><stop stop-color="#1a222b"/><stop offset="1" stop-color="#0b1016"/></linearGradient>
  <linearGradient id="ID-tcl-on" x2="1" y2="1"><stop stop-color="#263b35"/><stop offset="1" stop-color="#141e28"/></linearGradient>
 </defs>
 <g class="tcl-tv m-${c.model} f-${finish} mount-${mount} view-front"><title>${label}</title>
  ${tvAmbi(c)}${support}
  <rect x="${nearEdge?3.15:2}" y="${y0}" width="${nearEdge?113.7:116}" height="${h}" rx=".45" fill="url(#ID-tcl-case)" stroke="#65727b" stroke-width=".45"/>
  ${edge}
  <rect x="4" y="38" width="112" height="63" rx=".28" fill="url(#ID-tcl-off)"/>
  <g class="tv-content" clip-path="url(#ID-tcl-pane)">
   <rect x="4" y="38" width="112" height="63" fill="url(#ID-tcl-on)"/>
   <g class="tcl-tv-play"><path class="tcl-tv-track" d="M24 73h11v-4h11v8h11v-4h11v-4h11v4h17" fill="none" stroke="#9cdcb9" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="17 12"/><path d="m55 59 13 8-13 8z" fill="#e7f9ee"/></g>
   <g class="tcl-tv-pause" fill="#e7f9ee"><rect x="54" y="62" width="4" height="14" rx=".6"/><rect x="62" y="62" width="4" height="14" rx=".6"/></g>
   <g class="tcl-tv-buffer"><circle cx="60" cy="69.5" r="8" fill="none" stroke="#58806f" stroke-width="1.6"/><path d="M60 61.5a8 8 0 0 1 8 8" fill="none" stroke="#e7f9ee" stroke-width="1.8" stroke-linecap="round"/></g>
   <path class="tcl-tv-mute" d="M97 48h3l4-3v9l-4-3h-3zm9-1 4 5m0-5-4 5" fill="none" stroke="#f0c8a9" stroke-width="1"/>
  </g>
 </g>`;
};

/* Sony UK reference cabinets. The panel is orthographic; stands are depicted in tested front positions. */
const SONY_TV = {
 sony_bravia_a80j: ["Sony BRAVIA XR A80J · XR-55A80J (2021)", "a80j", "titanium_black", .843, .564, true, false],
 sony_bravia_a80j_65: ["Sony BRAVIA XR A80J · XR-65A80J (2021)", "a80j", "titanium_black", 0.7141, 0.4779, true, false],
 sony_bravia_a80j_77: ["Sony BRAVIA XR A80J · XR-77A80J (2021)", "a80j", "titanium_black", 0.6005, 0.4019, true, false],
 sony_bravia_a80k: ["Sony BRAVIA XR A80K · XR-55A80K (2022)", "a80k", "titanium_black", .965, .690, true, false],
 sony_bravia_a80k_65: ["Sony BRAVIA XR A80K · XR-65A80K (2022)", "a80k", "titanium_black", 0.8177, 0.5849, true, false],
 sony_bravia_a80k_77: ["Sony BRAVIA XR A80K · XR-77A80K (2022)", "a80k", "titanium_black", 0.8182, 0.3595, true, false],
 sony_bravia_a80l: ["Sony BRAVIA XR A80L · XR-55A80L (2023)", "a80", "titanium_black", .949, .707, true, false],
 sony_bravia_a80l_65: ["Sony BRAVIA XR A80L · XR-65A80L (2023)", "a80", "titanium_black", 0.8039, 0.5988, true, false],
 sony_bravia_a80l_77: ["Sony BRAVIA XR A80L · XR-77A80L (2023)", "a80", "titanium_black", 0.8043, 0.3455, true, false],
 sony_bravia_a80l_83: ["Sony BRAVIA XR A80L · XR-83A80L (2023 US front reference)", "a80edge", "titanium_black", 1.0162, 0.3784, true, false],
 sony_bravia_a95l: ["Sony BRAVIA XR A95L · XR-55A95L (2023)", "a95", "black", .999, null, true, false],
 sony_bravia_a95l_77: ["Sony BRAVIA XR A95L · XR-77A95L (2023)", "a95", "black", .999, .341, true, false],
 sony_bravia_a95k: ["Sony BRAVIA XR A95K · XR-55A95K (2022)", "a95k", "titanium_black", null, null, false, false],
 sony_bravia_3: ["Sony BRAVIA 3 · K-55S3 (2025 UK)", "br3", "black", .834, .345, false, false],
 sony_bravia_3_43: ["Sony BRAVIA 3 · K-43S3 (2025 UK)", "br3", "black", 0.7417, null, false, false],
 sony_bravia_3_50: ["Sony BRAVIA 3 · K-50S3 (2025 UK)", "br3", "black", 0.639, null, false, false],
 sony_bravia_3_85: ["Sony BRAVIA 3 · K-85S3 (2025 UK, Slim Blade)", "br3blade", "black", 0.8059, 0.3472, false, false],
 sony_bravia_3_ii: ["Sony BRAVIA 3 II · K-55XR35M2 (2026)", "br3m2", "black", .843, .367, false, false],
 sony_bravia_3_ii_43: ["Sony BRAVIA 3 II · K-43XR35M2 (2026)", "br3m2", "black", 0.8445, null, false, false],
 sony_bravia_7: ["Sony BRAVIA 7 · K-65XR70 (2024)", "br7", "dark_silver", .842, .332, true, true],
 sony_bravia_7_ii: ["Sony BRAVIA 7 II · K-65XR75M2 (2026)", "br7m2", "black", null, null, false, false],
 sony_bravia_7_ii_98: ["Sony BRAVIA 7 II · K-98XR75M2 (2026, T Shape)", "br7m2large", "black", 0.8491, null, false, false],
 sony_bravia_8: ["Sony BRAVIA 8 · K-65XR80 (2024)", "br8", "dark_silver", .863, .405, true, true],
 sony_bravia_8_ii: ["Sony BRAVIA 8 II · K-65XR8M2 (2025)", "br8m2", "black", .999, null, true, false],
 sony_bravia_9: ["Sony BRAVIA 9 · K-65XR90 (2024)", "br9", "dark_silver", .983, .333, true, true],
 sony_bravia_9_ii: ["Sony BRAVIA 9 II · K-75XR95M2 (2026)", "br9m2", "black", null, null, false, false],
 sony_bravia_9_ii_115: ["Sony BRAVIA 9 II · K-115XR95M2 (2026, T Shape)", "br9m2large", "aluminum_black", 0.7349, null, false, false],
};
const sonyTvModel = c => Object.hasOwn(SONY_TV,c?.model) ? SONY_TV[c.model] : null;
const sonyTvView = c => {
 const data=sonyTvModel(c); if (!data) return "";
 const [label, body, finish, outside, inside, tall, insideTall]=data;
 const requested=String(c.style || "").toLowerCase(), central=outside===null;
 const mount=TV_STYLE_ALIASES[requested]==="wall" ? "wall" : central ? "stand" : requested==="feet_narrow" && inside ? "feet_narrow" :
  requested==="feet_soundbar" && tall ? "feet_soundbar" : requested==="feet_narrow_soundbar" && insideTall ? "feet_narrow_soundbar" : "feet";
 const tucked=mount==="feet_narrow" || mount==="feet_narrow_soundbar", raised=mount.endsWith("soundbar");
 const metal=finish==="dark_silver", oled=/^(a80|a80j|a80k|a80edge|a95|a95k|br8|br8m2)$/.test(body);
 const [light,deep,edge]=metal?["#65717a","#292f35","#9da7ab"]:["titanium_black","aluminum_black"].includes(finish)?["#454c51","#1c2227","#757e86"]:["#343c44","#171d22","#57616b"];
 const feetMetal=!/^(br3|br3m2|br3blade|a80j|a80k)$/.test(body), footPaint=feetMetal?"#505b64":"#242a31";
 const maxFoot=Math.min(body==="a80edge"?114:109,112*(tucked?inside:outside)), origin=60-maxFoot/2, y=(body==="br3"||body==="br3blade")?104:oled?102.5:101.9;
 const lift=raised?9:(body==="br3"||body==="br3blade")?6:body==="a95"?3:body==="br8"?3.7:4.4;
 const end=y+lift;
 const path=/^br[79]m2large$/.test(body) ? `M-1 ${y}h2v${lift-1}h4v1H-4v-1h3z` : body==="br3blade" ? `M0 ${y}h2v${lift-1}h3v1H-3z` : body==="a80edge" ? `M0 ${y}h2.9v${lift}h-4.1v-1.1z` : body==="br3m2" ? `M0 ${y}h2v${lift-1}h5v1H-5v-1h5z` : body==="br3" || /^a80/.test(body) ? `M0 ${y}h3l5 ${lift}H-3z` :
  body==="a95" || body==="br8m2" ? `M0 ${y}h2.9v${lift}h-4.1v-1.1z` : `M-1 ${y}h3v${lift-.7}h5v.7H-4v-.7h3z`;
 const feet=mount==="wall"?"":body==="a95k"?
   '<g class="sony-tv-slab"><path d="M1.5 102.1h117v3.4H1.5z" fill="#242930" stroke="#555e68" stroke-width=".55"/><path d="M3 104.2h114" stroke="#5d6872" stroke-opacity=".65" stroke-width=".45"/></g>':
   central ? `<g class="sony-tv-mirage"><rect x="39" y="102.2" width="42" height="8" rx=".8" fill="${body==="br9m2"?"#aebbca":"#8fadb9"}" fill-opacity=".23" stroke="#94aab7" stroke-width=".4"/><path d="M40 104h40m-39 2h38m-37 2h36" stroke="#adc2ca" stroke-width=".45" stroke-opacity=".45"/><path d="M34 109.5h52v1.4H34z" fill="${body==="br9m2"?"#87949e":"#53606a"}" stroke="#9eafb8" stroke-width=".35"/></g>`:
   `<g class="sony-tv-feet" fill="${footPaint}" stroke="${feetMetal?"#85929c":"#4b535a"}" stroke-width=".4"><path d="${path}" transform="translate(${origin.toFixed(2)} 0)"/><path d="${path}" transform="translate(${(120-origin).toFixed(2)} 0) scale(-1 1)"/><path d="M${(origin-2).toFixed(2)} ${end.toFixed(2)}h4m${(116-2*origin).toFixed(2)} 0h4" fill="none" opacity=".48"/></g>`;
 const lip=/^br[79]m2/.test(body) ? '<path d="M2.4 101.7h115.2" stroke="#6e8990" stroke-width=".55" stroke-dasharray=".8 .65"/><path d="M2.4 102.55h115.2" stroke="#42515c" stroke-width=".45"/>' :
  body==="br3m2" ? '<path d="M3 101.7h114" stroke="#5b6570" stroke-width=".5"/><path d="M56 102.4h8" stroke="#7a838f" stroke-opacity=".55" stroke-width=".32"/>' :
  (body==="br3"||body==="br3blade") ? '<path d="M3 102h114v2H3z" fill="#202831"/><path d="M50 103h20" stroke="#54616b" stroke-width=".35"/>' :
  body==="br9" ? '<path d="M3 101.7h114m-114 .55h114m-114 .55h114" stroke="#7f8991" stroke-opacity=".74" stroke-width=".25"/>' :
  body==="br7" ? '<path d="M2 102.7h116" stroke="#87939b" stroke-width=".55" stroke-dasharray="1.1 .6"/>' :
  body==="br8" ? '<path d="M3.2 101.7h113.6" stroke="#a0a9b2" stroke-width=".45"/>' :
  '<path d="M3.5 102h113" stroke="#74808a" stroke-opacity=".62" stroke-width=".3"/>';
 return `<defs>
  <clipPath id="ID-sony-screen"><rect x="4" y="38" width="112" height="63" rx=".25"/></clipPath>
  <linearGradient id="ID-sony-cab" x2="0" y2="1"><stop stop-color="${light}"/><stop offset=".55" stop-color="${deep}"/><stop offset="1" stop-color="${light}"/></linearGradient>
  <linearGradient id="ID-sony-off" x2="1" y2="1"><stop stop-color="${oled?"#141b25":"#242b35"}"/><stop offset="1" stop-color="#090d14"/></linearGradient>
  <linearGradient id="ID-sony-on" x2="1" y2="1"><stop stop-color="#423044"/><stop offset=".55" stop-color="#252338"/><stop offset="1" stop-color="#141d30"/></linearGradient>
 </defs>
 <g class="sony-tv m-${c.model} f-${finish} mount-${mount} view-front"><title>${label}</title>
  ${tvAmbi(c)}${feet}
  <rect x="${oled?2.7:1.65}" y="${oled?36.85:35.85}" width="${oled?114.6:116.7}" height="${(body==="br3"||body==="br3blade")?68.35:66.25}" rx="${body==="a95"?".2":".65"}" fill="url(#ID-sony-cab)" stroke="${edge}" stroke-width=".5"/>
  ${lip}
  <rect x="4" y="38" width="112" height="63" rx=".25" fill="url(#ID-sony-off)"/>
  <g class="tv-content" clip-path="url(#ID-sony-screen)">
   <rect x="4" y="38" width="112" height="63" fill="url(#ID-sony-on)"/>
   <g class="sony-tv-play"><path d="M37 84h46" stroke="#73718e" stroke-width="1.4" stroke-linecap="round"/><path class="sony-tv-track" d="M37 84h46" stroke="#f1bada" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="13 33"/><path d="m55 60 13 8-13 8z" fill="#f8ecff"/></g>
   <g class="sony-tv-pause" fill="#f8ecff"><rect x="54" y="62" width="4" height="14" rx=".7"/><rect x="62" y="62" width="4" height="14" rx=".7"/></g>
   <g class="sony-tv-buffer"><circle cx="60" cy="69.5" r="8" stroke="#746d95" stroke-width="1.5" fill="none"/><path d="M60 61.5a8 8 0 0 1 8 8" stroke="#f8ecff" stroke-width="2" stroke-linecap="round" fill="none"/></g>
   <path class="sony-tv-mute" d="M97 48h3l4-3v9l-4-3h-3zm9-1 4 5m0-5-4 5" fill="none" stroke="#f0c8a9" stroke-width="1"/>
  </g>
 </g>`;
};

SVG.tv = (c) => sonyTvView(c) || tclTvView(c) || `
<defs>${DEFS}<clipPath id="ID-scr"><rect x="4" y="38" width="112" height="63" rx="1"/></clipPath>
<linearGradient id="ID-off" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2027"/><stop offset=".6" stop-color="#0a0c0f"/><stop offset="1" stop-color="#14181d"/></linearGradient>
<linearGradient id="ID-hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f5a73"/><stop offset=".55" stop-color="#3b2a7a"/><stop offset="1" stop-color="#0f1420"/></linearGradient>
<linearGradient id="ID-fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f1420" stop-opacity=".95"/><stop offset=".6" stop-color="#0f1420" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-tvgloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-logo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38e1ff"/><stop offset="1" stop-color="#8a5cff"/></linearGradient></defs>
${tvAmbi(c)}
${TV_STAND[tvStyle(c)]}
<rect x="2.5" y="36.5" width="115" height="66" rx="2" fill="#0b0d10" stroke="#2c3138" stroke-width=".7"/>
<rect x="4" y="38" width="112" height="63" rx="1" fill="url(#ID-off)"/>
<g clip-path="url(#ID-scr)">
  <g class="tv-content">
    <rect x="4" y="38" width="112" height="63" fill="#0f1420"/>
    <rect x="4" y="38" width="112" height="33" fill="url(#ID-hero)"/>
    <circle cx="92" cy="50" r="9" fill="#ffb35c" opacity=".85"/>
    <path d="M60 71l14-12l9 6l12-10l21 16z" fill="#1d1640" opacity=".9"/>
    <rect x="4" y="38" width="112" height="33" fill="url(#ID-fade)"/>
    <rect x="9" y="51" width="30" height="3.2" rx="1" fill="#fff"/>
    <rect x="9" y="56" width="22" height="1.6" rx=".8" fill="#9aa3b8"/>
    <rect x="9" y="61" width="11" height="4" rx="1" fill="#fff"/><path d="M12 61.9l2.4 1.1l-2.4 1.1z" fill="#0f1420"/>
    <rect x="22" y="61" width="11" height="4" rx="1" fill="#59616b"/>
    <rect x="9" y="74" width="16" height="1.6" rx=".8" fill="#c9d0db"/>
    <g class="tv-row">
      <rect x="9" y="77.5" width="17" height="11" rx="1.2" fill="#e85d75"/><rect x="28" y="77.5" width="17" height="11" rx="1.2" fill="#3fb6a8"/>
      <rect x="47" y="77.5" width="17" height="11" rx="1.2" fill="#f2b84b"/><rect x="66" y="77.5" width="17" height="11" rx="1.2" fill="#5b7cfa"/>
      <rect x="85" y="77.5" width="17" height="11" rx="1.2" fill="#a55cd6"/><rect x="104" y="77.5" width="17" height="11" rx="1.2" fill="#4fb36b"/>
      <rect x="123" y="77.5" width="17" height="11" rx="1.2" fill="#e8834a"/><rect x="142" y="77.5" width="17" height="11" rx="1.2" fill="#3a8fd6"/>
      <path d="M12 86h8M31 86h10M50 86h7M69 86h9M88 86h10M107 86h8M126 86h9M145 86h8" stroke="#fff" stroke-opacity=".75" stroke-width="1" stroke-linecap="round"/>
    </g>
    <rect class="tv-sel" x="8.4" y="76.9" width="18.2" height="12.2" rx="1.6" fill="none" stroke="#fff" stroke-width=".9"/>
    <rect x="9" y="91.5" width="12" height="1.6" rx=".8" fill="#c9d0db"/>
    <g class="tv-row2">
      <rect x="9" y="95" width="24" height="9" rx="1.2" fill="#2f6f8f"/><rect x="35" y="95" width="24" height="9" rx="1.2" fill="#8f3f5f"/>
      <rect x="61" y="95" width="24" height="9" rx="1.2" fill="#6f6f2f"/><rect x="87" y="95" width="24" height="9" rx="1.2" fill="#3f4f8f"/>
      <rect x="113" y="95" width="24" height="9" rx="1.2" fill="#2f8f5f"/>
    </g>
  </g>
  <g class="tv-intro">
    <rect x="4" y="38" width="112" height="63" fill="#05070c"/>
    <g class="tv-streaks" stroke-linecap="round" fill="none">
      <path d="M4 44L60 69.5" stroke="#38e1ff"/><path d="M116 44L60 69.5" stroke="#8a5cff"/>
      <path d="M4 95L60 69.5" stroke="#8a5cff"/><path d="M116 95L60 69.5" stroke="#38e1ff"/>
      <path d="M60 38v31.5" stroke="#5fd0ff"/><path d="M60 101v-31.5" stroke="#a07cff"/>
    </g>
    <g class="tv-logo">
      <circle cx="60" cy="69.5" r="11" fill="none" stroke="url(#ID-logo)" stroke-width="2.2"/>
      <path d="M56.5 63.5q0-1.6 1.4-.8l8.6 5.4q1.3.8 0 1.6l-8.6 5.4q-1.4.8-1.4-.8z" fill="url(#ID-logo)"/>
    </g>
  </g>
  <rect class="tv-flash" x="4" y="38" width="112" height="63" fill="#eef6ff"/>
</g>
<path d="M4 38L46 38L4 78z" fill="#fff" opacity=".06"/>
<path class="tv-gloss" d="M4 38L78 38L30 101H4z" fill="url(#ID-tvgloss)"/>
<rect x="4" y="38" width="112" height="63" rx="1" fill="none" stroke="#000" stroke-opacity=".5"/>
<circle class="tv-led" cx="60" cy="101.8" r=".7"/>`;
