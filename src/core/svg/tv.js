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

/* Panasonic VIERA — exact manufacturer model geometry, straight-on. Source ledger in docs/cards/panasonic-viera.md. */
const PANASONIC_TV = {
 panasonic_tx48jz980e:["Panasonic VIERA TX-48JZ980E (2021)",1069,622,"black","jz",["feet","feet_narrow","wall"],690,660,1002,536],
 panasonic_tx55fz802b:["Panasonic VIERA TX-55FZ802B (2018)",1228,713,"black","pedestal",["stand","wall"],774,0,509,0],
 panasonic_tx65gz1000e:["Panasonic VIERA TX-65GZ1000E (2019)",1449,837,"black","pedestal",["stand","wall"],907,0,600,0],
 panasonic_tx65hz1500b:["Panasonic VIERA TX-65HZ1500B (2020 UK)",1449,874,"black","swivel",["stand","wall"],896,0,388,0],
 panasonic_tx40dx700b:["Panasonic VIERA TX-40DX700B (2016)",895,514,"silver","triangular",["feet","wall"],559,0,750,0],
 panasonic_tx50dx700b:["Panasonic VIERA TX-50DX700B (2016)",1115,647,"silver","triangular",["feet","feet_narrow","wall"],692,707,950,580],
 panasonic_tx58dx700b:["Panasonic VIERA TX-58DX700B (2016)",1290,753,"silver","triangular",["feet","feet_narrow","wall"],805,820,1100,660],
 panasonic_tx55cx680b:["Panasonic VIERA TX-55CX680B (2015)",1242,719,"black","loop",["stand","wall"],761,0,650,0],
 panasonic_txp50gt60e:["Panasonic VIERA TX-P50GT60E Plasma (2013)",1170,697,"black","plasma",["stand","wall"],750,0,575,0],
 panasonic_tx65exw784:["Panasonic VIERA TX-65EXW784 (2017)",1457,841,"silver","cross",["stand","wall"],921,0,850,0],
 panasonic_tx58dx800e:["Panasonic VIERA TX-58DX800E (2016)",1290,753,"silver","easel",["stand","wall"],828,0,1369,0],
 panasonic_tx58ax802b:["Panasonic VIERA TX-58AX802B (2014)",1306,779,"black","rail",["stand","wall"],803,0,1306,0],
};
const panasonicTvModel=c=>Object.hasOwn(PANASONIC_TV,c?.model)?PANASONIC_TV[c.model]:null;
const reportedTvBrand=c=>panasonicTvModel(c)?"panasonic":"";
const reportedTvMeasuredVolume=a=>typeof a?.volume_level==="number"&&Number.isFinite(a.volume_level)&&a.volume_level>=0&&a.volume_level<=1;
const panasonicTvView=c=>{
 const d=panasonicTvModel(c);if(!d)return "";
 const [label,w,h,finish,body,mounts,wh,nh,ww,nw]=d, requested=({wall:"wall",mural:"wall",stand:"stand",pied:"stand",base:"stand",feet:"feet",pieds:"feet",legs:"feet",feet_narrow:"feet_narrow"})[String(c.style||"").toLowerCase()]||mounts[0],mount=mounts.includes(requested)?requested:mounts[0],narrow=mount==="feet_narrow",silver=finish==="silver";
 // Normalize the physical width; unusually wide easel support is included in total assembly width.
 const bw=mount==="stand"&&body==="easel"?109.2:116, scale=bw/w, x=(120-bw)/2, y=36, bh=h*scale, end=y+bh, sh=mount==="wall"?0:((narrow?nh:wh)-h)*scale, bottom=end+sh, sw=(narrow?nw:ww)*scale, left=60-sw/2, right=60+sw/2;
 const top=y+(body==="plasma"?2.5:1.4), screenW=bw-(body==="plasma"?5:3), screenH=Math.min(screenW*9/16,bh-(top-y)-.75), sx=(120-screenW)/2;
 const metal=silver||["plasma","loop","cross","easel"].includes(body)?"#a7aeb2":"#282e33", baseStroke=silver?"#666e76":"#555e66";
 let support="";
 if(mount!=="wall"){
  if(body==="jz"||body==="triangular"){
   const fp=body==="triangular"?`M0 ${end-.3}h2l5 ${sh}H-7l5-1.3z M.5 ${end+1}l-3 ${Math.max(1,sh-2)}h5z`:`M0 ${end-.2}h2.5l3 ${sh}H1.4l-2-1z`;
   support=`<g class="panasonic-feet" fill="${metal}" fill-rule="evenodd" stroke="${baseStroke}" stroke-width=".35"><path d="${fp}" transform="translate(${left+2} 0)"/><path d="${fp}" transform="translate(${right-2} 0) scale(-1 1)"/></g>`;
  } else if(body==="easel") support=`<g class="panasonic-easel" fill="${metal}" stroke="${baseStroke}" stroke-width=".35"><path d="M${x+.3} ${y+22}L2 ${bottom}H118L${120-x-.3} ${y+22}" fill="none" stroke="${metal}" stroke-width="1.6"/><rect x="13" y="${end+1}" width="94" height="${Math.max(1,sh-1.25)}" rx=".5"/></g>`;
  else if(body==="rail")support=`<rect x="${x}" y="${end}" width="${bw}" height="${Math.max(.9,sh)}" rx=".4" fill="#797e81" stroke="#484e52" stroke-width=".35"/>`;
  else if(body==="loop")support=`<path d="M${left+5} ${end}l-5 ${sh-.9}v.9h${sw}v-.9l-5 ${-(sh-.9)}h-2l3.5 ${sh-1.4}h${-sw+7}l3.5 ${-(sh-1.4)}z" fill="${metal}" stroke="${baseStroke}" stroke-width=".35"/>`;
  else if(body==="cross")support=`<path d="M57 ${end}h6v${sh*.35}l${sw/2-3} ${sh*.47}v${sh*.18}L60 ${end+sh*.65} ${left} ${bottom}v${-sh*.18}l${sw/2-3} ${-sh*.47}z" fill="${metal}" stroke="${baseStroke}" stroke-width=".4"/>`;
  else support=`<g class="panasonic-pedestal"><rect x="56" y="${end-.2}" width="8" height="${Math.max(.6,sh-.75)}" rx=".4" fill="${metal}"/><rect x="${left}" y="${bottom-1.4}" width="${sw}" height="1.4" rx="${body==="swivel"?.7:.2}" fill="${metal}" stroke="${baseStroke}" stroke-width=".35"/></g>`;
 }
 return `<defs><clipPath id="ID-panasonic-pane"><rect x="${sx}" y="${top}" width="${screenW}" height="${screenH}" rx=".3"/></clipPath><linearGradient id="ID-panasonic-case" x2="0" y2="1"><stop stop-color="${silver?"#a0a8b0":"#3d464d"}"/><stop offset=".6" stop-color="${silver?"#78828a":"#20242a"}"/><stop offset="1" stop-color="${silver?"#b2b9bd":"#343c43"}"/></linearGradient><linearGradient id="ID-panasonic-off" x2="1" y2="1"><stop stop-color="#17212a"/><stop offset="1" stop-color="#080b10"/></linearGradient><linearGradient id="ID-panasonic-on" x2="1" y2="1"><stop stop-color="#293e4b"/><stop offset="1" stop-color="#16202a"/></linearGradient></defs>
 <g class="panasonic-tv m-${c.model} f-${finish} mount-${mount} view-front" data-oem-size="${w}x${h}"><title>${label}</title>${tvAmbi(c)}${support}<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx=".45" fill="url(#ID-panasonic-case)" stroke="${silver?"#bec4ca":"#68727a"}" stroke-width=".4"/>
 ${body==="swivel"?`<rect x="${x+.8}" y="${top+screenH+.45}" width="${bw-1.6}" height="${Math.max(.7,end-top-screenH-.8)}" fill="#242829"/><path d="M${x+2} ${end-.65}h${bw-4}" stroke="#4f5759" stroke-width=".3" stroke-dasharray=".4 .6"/>`:body==="plasma"?`<path d="M${x} ${end-.5}h${bw}" stroke="#c8cdd1" stroke-width=".65"/>`:''}
 <rect x="${sx}" y="${top}" width="${screenW}" height="${screenH}" rx=".3" fill="url(#ID-panasonic-off)"/><g class="tv-content" clip-path="url(#ID-panasonic-pane)"><rect x="${sx}" y="${top}" width="${screenW}" height="${screenH}" fill="url(#ID-panasonic-on)"/>
 <g class="panasonic-tv-play"><path class="panasonic-tv-track" d="M24 73h11v-4h11v8h11v-4h11v-4h11v4h17" fill="none" stroke="#afcfe8" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="17 12"/><path d="m55 59 13 8-13 8z" fill="#e5f3fb"/></g><g class="panasonic-tv-pause" fill="#e5f3fb"><rect x="54" y="62" width="4" height="14" rx=".6"/><rect x="62" y="62" width="4" height="14" rx=".6"/></g><g class="panasonic-tv-buffer"><circle cx="60" cy="69.5" r="8" fill="none" stroke="#587d9c" stroke-width="1.6"/><path d="M60 61.5a8 8 0 0 1 8 8" fill="none" stroke="#e5f3fb" stroke-width="1.8" stroke-linecap="round"/></g><path class="panasonic-tv-mute" d="M97 48h3l4-3v9l-4-3h-3zm9-1 4 5m0-5-4 5" fill="none" stroke="#eac9a8" stroke-width="1"/></g></g>`;
};

SVG.tv = (c) => panasonicTvView(c) || `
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
