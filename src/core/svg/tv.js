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

/* Exact Philips /12 Google TV cabinet references. OEM leaflets in docs/cards/philips-google-tv.md. */
const PHILIPS_TV = {
 philips_42oled809:["Philips 42OLED809/12 (2024)",932,541,606,400,"metal_bezel","octagon",3,0,0,["stand","wall"]],
 philips_48oled809:["Philips 48OLED809/12 (2024)",1070,618,684,450,"metal_bezel","octagon",3,0,0,["stand","wall"]],
 philips_55oled809:["Philips 55OLED809/12 (2024)",1225,701,773,500,"metal_bezel","octagon",3,0,0,["stand","wall"]],
 philips_65oled809:["Philips 65OLED809/12 (2024)",1444,831,900,550,"metal_bezel","octagon",3,0,0,["stand","wall"]],
 philips_77oled809:["Philips 77OLED809/12 (2024)",1723,991,1011,805,"metal_bezel","stick_chrome",3,1057,0,["feet","feet_soundbar","wall"]],
 philips_42oled810:["Philips 42OLED810/12 (2025)",932,541,606,400,"metal_bezel","pill",3,0,0,["stand","wall"]],
 philips_48oled810:["Philips 48OLED810/12 (2025)",1068,618,684,450,"metal_bezel","pill",3,0,0,["stand","wall"]],
 philips_55oled810:["Philips 55OLED810/12 (2025)",1226,708,773,500,"metal_bezel","pill",3,0,0,["stand","wall"]],
 philips_65oled810:["Philips 65OLED810/12 (2025)",1444,831,896,550,"metal_bezel","pill",3,0,0,["stand","wall"]],
 philips_77oled810:["Philips 77OLED810/12 (2025)",1723,991,1059,801,"metal_bezel","stick_chrome",3,0,0,["feet","wall"]],
 philips_55oled909:["Philips 55OLED909/12 (2024)",1225,740,761,631,"metal_bezel","stick_black_grille",4,0,0,["feet","wall"]],
 philips_65oled909:["Philips 65OLED909/12 (2024)",1444,863,885,801,"metal_bezel","stick_black_grille",4,0,0,["feet","wall"]],
 philips_77oled909:["Philips 77OLED909/12 (2024)",1712,1017,1040,805,"metal_bezel","stick_black_grille",4,0,0,["feet","wall"]],
 philips_55oled910:["Philips 55OLED910/12 (2025)",1225,740,762,625,"metal_bezel","diamond_grey_grille",4,0,0,["feet","wall"]],
 philips_65oled910:["Philips 65OLED910/12 (2025)",1444,863,888,795,"metal_bezel","diamond_grey_grille",4,0,0,["feet","wall"]],
 philips_77oled910:["Philips 77OLED910/12 (2025)",1712,1017,1042,798,"metal_bezel","diamond_grey_grille",4,0,0,["feet","wall"]],
 philips_65oled950:["Philips 65OLED950/12 (2025)",1444,831,843,795,"metal_bezel","diamond_black",4,0,0,["feet","wall"]],
 philips_77oled950:["Philips 77OLED950/12 (2025)",1712,991,1011,798,"metal_bezel","diamond_black",4,0,0,["feet","wall"]],
 philips_65oled959:["Philips 65OLED959/12 (2024)",1444,863,1336,720,"metal_bezel","floor_grille",3,0,0,["stand","wall"]],
 philips_43pus8808:["Philips 43PUS8808/12 (2023)",963,570,628,400,"anthracite_grey","central_grey",3,0,0,["stand","wall"]],
 philips_50pus8808:["Philips 50PUS8808/12 (2023)",1116,655,715,500,"anthracite_grey","central_grey",3,0,0,["stand","wall"]],
 philips_55pus8808:["Philips 55PUS8808/12 (2023)",1231,720,783,500,"anthracite_grey","central_grey",3,0,0,["stand","wall"]],
 philips_65pus8808:["Philips 65PUS8808/12 (2023)",1451,844,905,550,"anthracite_grey","central_grey",3,0,0,["stand","wall"]],
 philips_75pus8808:["Philips 75PUS8808/12 (2023)",1671,970,1032,1450,"anthracite_grey","feet_grey",3,0,808,["feet","feet_narrow","wall"]],
 philips_85pus8808:["Philips 85PUS8808/12 (2023)",1894,1097,1158,1450,"anthracite_grey","feet_grey",3,0,811,["feet","feet_narrow","wall"]],
};
const philipsTvModel=c=>Object.hasOwn(PHILIPS_TV,c?.model)?PHILIPS_TV[c.model]:null;
const reportedTvBrand=c=>philipsTvModel(c)?"philips":"";
const reportedTvMeasuredVolume=a=>typeof a?.volume_level==="number"&&Number.isFinite(a.volume_level)&&a.volume_level>=0&&a.volume_level<=1;
// Android TV Remote API publishes an assumed playback state, not actual playback (HA docs).
const philipsReportedPlayback=(hass,c,st)=>!!st && (st.attributes?.assumed_state===undefined||st.attributes?.assumed_state===false) && hass?.entities?.[c.entity]?.platform!=="androidtv_remote";
const philipsReportedAmbilight=(hass,c)=>{
 if(!/^light\./.test(c?.ambilight||"")||c.ambilight_mode!=="light")return null;
 const st=hass?.states?.[c.ambilight],a=st?.attributes||{},rgb=a.rgb_color;
 if(st?.state!=="on"||!Array.isArray(rgb)||rgb.length!==3||!rgb.every(v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=255)|| (a.effect&& !["none","off"].includes(String(a.effect).toLowerCase())))return null;
 const opacity=typeof a.brightness==="number"&&Number.isFinite(a.brightness)&&a.brightness>=0&&a.brightness<=255?a.brightness/255:0.65;
 return {rgb,opacity};
};
const philipsTvView=c=>{
 const d=philipsTvModel(c);if(!d)return "";
 const [label,w,h,total,span,finish,body,sides,raised,narrow,mounts]=d;
 const requested=({wall:"wall",mural:"wall",stand:"stand",pied:"stand",base:"stand",feet:"feet",pieds:"feet",legs:"feet",feet_narrow:"feet_narrow",feet_soundbar:"feet_soundbar"})[String(c.style||"").toLowerCase()]||mounts[0], mount=mounts.includes(requested)?requested:mounts[0];
 const scale=116/w,x=2,y=body==="floor_grille"&&mount==="stand"?14:36,bh=h*scale,end=y+bh,
 sh=mount==="wall"?0:((mount==="feet_soundbar"?raised:total)-h)*scale,bottom=end+sh,sw=(mount==="feet_narrow"?narrow:span)*scale,left=60-sw/2,right=60+sw/2;
 const grille=body.endsWith("grille"), grey=finish==="anthracite_grey", top=y+(grey?1.6:1.1), screenW=grey?112:113.5,sx=(120-screenW)/2,screenH=Math.min(screenW*9/16,bh-(top-y)-.7),center=top+screenH/2;
 const metal=["octagon","pill","stick_chrome"].includes(body)?"#9ba1a5":body==="diamond_grey_grille"||body==="floor_grille"?"#767d83":"#30383f", edge=grey?"#48535c":"#292f35";
 let support="";
 if(mount!=="wall"){
  if(body==="floor_grille")support=`<g class="philips-floor-stand"><rect x="58.2" y="${end-.15}" width="3.6" height="${sh-.7}" fill="#6e787e" stroke="#9ba3a9" stroke-width=".25"/><rect x="${left}" y="${bottom-1.25}" width="${sw}" height="1.25" rx=".35" fill="#4e585f" stroke="#8b969c" stroke-width=".35"/></g>`;
  else if(["octagon","pill","central_grey"].includes(body)){
   const plate=body==="octagon"?`M${left} ${bottom-1.35}l2 -1.1h${sw-4}l2 1.1-2 1.35h${-sw+4}z`:body==="pill"?`M${left+2} ${bottom}q-2 0 -2 -1.1t2 -1.1h${sw-4}q2 0 2 1.1t-2 1.1z`:`M${left} ${bottom-1.5}l2-1h${sw-4}l2 1v1.5H${left}z`;
   support=`<g class="philips-center-stand" fill="${metal}" stroke="#6b757d" stroke-width=".35"><rect x="${body==="pill"?55:57}" y="${end-.2}" width="${body==="pill"?10:6}" height="${Math.max(.6,sh-1.1)}" rx=".25"/><path d="${plate}"/></g>`;
  }else{
   const diamond=body.startsWith("diamond"),stick=body.startsWith("stick"),fp=diamond?`M-1 ${end-.15}h2.5l3 ${sh}H1.5L0 ${end+sh*.65}l-1 ${sh*.35}h-2z`:stick?`M-.7 ${end-.2}h2l2.1 ${sh}H1l-.8-${sh*.6}-1 ${sh*.6}h-1.6z`:`M-.7 ${end-.2}h3l4 ${sh}H1l-2-1.2-2 1.2h-2z`;
   support=`<g class="philips-feet" fill="${metal}" stroke="#676e75" stroke-width=".3"><path d="${fp}" transform="translate(${left+2} 0)"/><path d="${fp}" transform="translate(${right-2} 0) scale(-1 1)"/></g>`;
  }
 }
 const halo=typeof c.ambilight==="string"&&c.ambilight_mode==="light"?`<g class="philips-ambi-light" fill="none" stroke="var(--philips-ambi-rgb,transparent)" stroke-width="3.5" stroke-linecap="round"><path d="M${x+1} ${end-1}V${y+1}H${118-1}V${end-1}${sides===4?'H'+(x+1):''}"/></g>`:"";
 return `<defs><clipPath id="ID-philips-pane"><rect x="${sx}" y="${top}" width="${screenW}" height="${screenH}" rx=".25"/></clipPath><linearGradient id="ID-philips-case" x2="0" y2="1"><stop stop-color="${grey?"#79818a":"#3e474e"}"/><stop offset=".6" stop-color="${grey?"#414950":"#20272d"}"/><stop offset="1" stop-color="${grey?"#56606a":"#343d43"}"/></linearGradient><linearGradient id="ID-philips-off" x2="1" y2="1"><stop stop-color="#1c252e"/><stop offset="1" stop-color="#0b1016"/></linearGradient><linearGradient id="ID-philips-on" x2="1" y2="1"><stop stop-color="#213c51"/><stop offset="1" stop-color="#182033"/></linearGradient></defs>
 <g class="philips-tv m-${c.model} f-${finish} mount-${mount} view-front" data-oem-size="${w}x${h}" data-ambi-sides="${sides}"><title>${label}</title>${halo}${support}<rect x="${x}" y="${y}" width="116" height="${bh}" rx=".35" fill="url(#ID-philips-case)" stroke="${edge}" stroke-width=".45"/>
 ${grille?`<rect x="${x+.7}" y="${top+screenH+.35}" width="114.6" height="${Math.max(.55,end-top-screenH-.65)}" rx=".22" fill="#30383e"/><path d="M${x+2} ${end-.7}h112" stroke="#667078" stroke-opacity=".6" stroke-width=".3" stroke-dasharray=".35 .65"/>`:''}
 <rect class="philips-tv-pane" x="${sx}" y="${top}" width="${screenW}" height="${screenH}" rx=".25" fill="url(#ID-philips-off)"/><g class="tv-content" clip-path="url(#ID-philips-pane)"><rect x="${sx}" y="${top}" width="${screenW}" height="${screenH}" fill="url(#ID-philips-on)"/>
 <g transform="translate(0 ${center-69.5})"><g class="philips-tv-play"><path class="philips-tv-track" d="M24 73h11v-4h11v8h11v-4h11v-4h11v4h17" fill="none" stroke="#9bcdea" stroke-width="1.25" stroke-linejoin="round" stroke-dasharray="17 12"/><path d="m55 59 13 8-13 8z" fill="#e7f3fb"/></g><g class="philips-tv-pause" fill="#e7f3fb"><rect x="54" y="62" width="4" height="14" rx=".6"/><rect x="62" y="62" width="4" height="14" rx=".6"/></g><g class="philips-tv-buffer"><circle cx="60" cy="69.5" r="8" fill="none" stroke="#587d9c" stroke-width="1.6"/><path d="M60 61.5a8 8 0 0 1 8 8" fill="none" stroke="#e7f3fb" stroke-width="1.8" stroke-linecap="round"/></g><path class="philips-tv-mute" d="M97 48h3l4-3v9l-4-3h-3zm9-1 4 5m0-5-4 5" fill="none" stroke="#eac9a8" stroke-width="1"/></g></g></g>`;
};

SVG.tv = (c) => philipsTvView(c) || `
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
