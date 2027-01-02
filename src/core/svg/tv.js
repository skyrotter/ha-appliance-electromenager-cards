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
 philips_42oled808:["Philips 42OLED808/12 (2023)",932,541,606,400,"metal_bezel","evo",3,0,0,["stand","wall"]],
 philips_48oled808:["Philips 48OLED808/12 (2023)",1070,618,684,450,"metal_bezel","evo",3,0,0,["stand","wall"]],
 philips_55oled808:["Philips 55OLED808/12 (2023)",1225,707,773,500,"metal_bezel","evo",3,0,0,["stand","wall"]],
 philips_65oled808:["Philips 65OLED808/12 (2023)",1444,831,896,550,"metal_bezel","evo",3,0,0,["stand","wall"]],
 philips_77oled808:["Philips 77OLED808/12 (2023)",1723,991,1011,803,"metal_bezel","stick_chrome",3,1056,0,["feet","feet_soundbar","wall"]],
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
const reportedTvBrand=c=>samsungTvModel(c)?"samsung":sonyTvModel(c)?"sony":tclTvModel(c)?"tcl":panasonicTvModel(c)?"panasonic":philipsTvModel(c)?"philips":epsonProjectorModel(c)?"epson":"";
const reportedTvMeasuredVolume=a=>typeof a?.volume_level==="number"&&Number.isFinite(a.volume_level)&&a.volume_level>=0&&a.volume_level<=1;
// Android TV Remote API publishes an assumed playback state, not actual playback (HA docs).
// Cast can report playing without a media session, or while displaying a dashboard.
const oled808Playback=(c,st)=>{
 if(!/^philips_(42|48|55|65|77)oled808$/.test(c?.model)||st.state!=="playing")return true;
 const app=st.attributes?.app_id;
 return app!=="A078F6B0"&&app!=="Netflix";
};
const philipsReportedPlayback=(hass,c,st)=>!!st && oled808Playback(c,st) && (st.attributes?.assumed_state===undefined||st.attributes?.assumed_state===false) && hass?.entities?.[c.entity]?.platform!=="androidtv_remote";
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
 const metal=["evo","octagon","pill","stick_chrome"].includes(body)?"#9ba1a5":body==="diamond_grey_grille"||body==="floor_grille"?"#767d83":"#30383f", edge=grey?"#48535c":"#292f35";
 let support="";
 if(mount!=="wall"){
  if(body==="floor_grille")support=`<g class="philips-floor-stand"><rect x="58.2" y="${end-.15}" width="3.6" height="${sh-.7}" fill="#6e787e" stroke="#9ba3a9" stroke-width=".25"/><rect x="${left}" y="${bottom-1.25}" width="${sw}" height="1.25" rx=".35" fill="#4e585f" stroke="#8b969c" stroke-width=".35"/></g>`;
  else if(["evo","octagon","pill","central_grey"].includes(body)){
   const plate=body==="evo"?`M${left} ${bottom}l1-2h${sw-2}l1 2z`:body==="octagon"?`M${left} ${bottom-1.35}l2 -1.1h${sw-4}l2 1.1-2 1.35h${-sw+4}z`:body==="pill"?`M${left+2} ${bottom}q-2 0 -2 -1.1t2 -1.1h${sw-4}q2 0 2 1.1t-2 1.1z`:`M${left} ${bottom-1.5}l2-1h${sw-4}l2 1v1.5H${left}z`;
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

const SAMSUNG_FRAME_FINISHES = ["black","brown","teak","white","sand_gold"];
const SAMSUNG_TV = {
 samsung_frame_ls03n: ["Samsung The Frame 55 LS03N (2018 US)", "frame_legacy", ["black","white","beige_wood","warm_walnut","legacy_red"], ["wall"]],
 samsung_frame_ls03t_32: ["Samsung The Frame 32 LS03T (2020 AU)", "frame32t", ["black","white","brown","beige_wood","vivid_lemon","natural_pink","platinum_silver"], ["wall","feet","portrait","portrait_wall"]],
 samsung_frame_ls03t: ["Samsung The Frame 55 LS03T (2020 AU/Caribbean)", "frame_2020", ["black","white","beige_wood","warm_walnut"], ["wall","feet"]],
 samsung_frame_ls03a_65_au: ["Samsung The Frame 65 LS03A (2021 AU regional bezels)", "frame", ["black","white","brown","teak","beige_wood","brick_red","white_beveled","sand_gold"], ["wall","feet"]],
 samsung_frame_disney100: ["Samsung The Frame 65 Disney100 (2023 UK)", "frame", ["platinum_silver"], ["wall","feet"]],
 samsung_frame_ls03c_32: ["Samsung The Frame 32 LS03C (2023 UK, Mini One Connect)", "frame32", SAMSUNG_FRAME_FINISHES, ["wall","feet","portrait","portrait_wall"]],
 samsung_frame: ["Samsung The Frame LS03F (2025)", "frame", SAMSUNG_FRAME_FINISHES, ["wall","feet"]],
 samsung_frame_pro: ["Samsung The Frame Pro LS03FW (2025)", "pro", SAMSUNG_FRAME_FINISHES, ["wall","feet"]],
 samsung_frame_ls03ha: ["Samsung The Frame 55 LS03HA (2026)", "frame26", SAMSUNG_FRAME_FINISHES, ["wall","feet"]],
 samsung_frame_ls03he_43: ["Samsung The Frame 43 LS03HE (2026, built in)", "frame26compact", ["black","brown","teak","white"], ["wall","feet"]],
 samsung_frame_pro_ls03hw: ["Samsung The Frame Pro 65 LS03HW (2026)", "pro26", SAMSUNG_FRAME_FINISHES, ["wall","feet"]],
 samsung_serif_mini_24: ["Samsung Serif TV Mini 24 LS001 (2015 UK)", "serif_original", ["white","serif_red"], ["stand"]],
 samsung_serif_ls001: ["Samsung Serif TV 40 LS001 (2015 UK)", "serif_original", ["white","serif_dark_blue"], ["feet","stand"]],
 samsung_serif_ls01r: ["Samsung The Serif 43 LS01R Burgundy Red (2019 UK)", "serif", ["burgundy_red","white"], ["feet","stand"]],
 samsung_serif: ["Samsung The Serif LS01B (2022)", "serif", ["white","cotton_blue"], ["feet","stand"]],
 samsung_serif_ls01d: ["Samsung The Serif LS01D (2024)", "serif", ["ivy_green","white"], ["feet","stand"]],
 samsung_terrace: ["Samsung The Terrace LST7T (2021 UK)", "terrace", ["black"], ["wall"]],
 samsung_terrace_lst7d: ["Samsung The Terrace LST7D (2025 UK, Hairline Titan Black)", "terrace", ["titan_black_hairline"], ["wall"]],
 samsung_terrace_lst9c: ["Samsung The Terrace 85 LST9C Full Sun (2023 US)", "terrace_full", ["black"], ["wall"]],
 samsung_sero: ["Samsung The Sero LS05B (2022)", "sero", ["navy_blue"], ["stand","portrait"]],
 samsung_qn90b: ["Samsung Neo QLED 55 QN90B (2022 UK)", "qn90b", ["black"], ["stand","wall"]],
 samsung_qn90c_eclipse: ["Samsung Neo QLED 55 QN90C Eclipse Silver stand (2023 AU)", "qn90c", ["black"], ["stand","wall"]],
 samsung_qn90f_115: ["Samsung Neo QLED 115 QN90F (2025 UK, Metal Linear)", "qn90f115", ["black"], ["feet","feet_narrow","wall"]],
 samsung_qn90f: ["Samsung Neo QLED QN90F (2025)", "qn90", ["black"], ["stand","wall"]],
 samsung_qn90h: ["Samsung Neo QLED 65 QN90H (2026 US)", "qn90h", ["black"], ["feet","feet_narrow","wall"]],
 samsung_qn80f: ["Samsung Neo QLED QN80F (2025)", "qn80", ["silver","black"], ["stand","wall"]],
 samsung_qn80f_100: ["Samsung Neo QLED 100 QN80F (2025 UK, Metal Linear)", "qn80_100", ["silver"], ["feet","wall"]],
 samsung_qn80h_100: ["Samsung Neo QLED 100 QN80H (2026 UK, Metal Linear)", "qn80_100", ["black"], ["feet","wall"]],
 samsung_qn80h: ["Samsung Neo QLED 55 QN80H (2026)", "qn80h", ["black"], ["feet","wall"]],
 samsung_s90c: ["Samsung OLED S90C 55 (2023, Simple Plus Metal)", "s90c", ["black"], ["stand","wall"]],
 samsung_s90c_77: ["Samsung OLED S90C 77 (2023, Simple Plus Metal)", "s90c77", ["black"], ["stand","wall"]],
 samsung_s90f: ["Samsung OLED S90F (2025)", "s90", ["black"], ["stand","wall"]],
 samsung_s90f_42: ["Samsung OLED 42 S90F (2025, Simple Blade)", "s90f42", ["black"], ["feet","wall"]],
 samsung_s90f_48_au: ["Samsung OLED 48 S90F (2025 AU, Simple Blade Wide)", "s90f48wide", ["black"], ["feet","wall"]],
 samsung_s90h: ["Samsung OLED 77 S90H (2026)", "s90h", ["black"], ["stand","wall"]],
 samsung_s95b: ["Samsung OLED 55 S95B (2022 AU)", "s95b", ["silver"], ["stand","wall"]],
 samsung_s95f: ["Samsung OLED S95F (2025)", "s95", ["black"], ["stand","wall"]],
 samsung_s95h: ["Samsung OLED 77 S95H (2026)", "s95h", ["black"], ["stand","wall"]],
};
// These exact historical references use a listed front drawing rather than multiplying equivalent selectors.
const SAMSUNG_TV_ALIASES = {
 samsung_frame_ls003: ["samsung_frame_ls03n","Samsung The Frame 55 LS003 (2017 US)",["black","white","oak","warm_walnut","legacy_red"],["wall"]],
 samsung_frame_ls03r: ["samsung_frame_ls03n","Samsung The Frame 55 LS03R (2019 regional)",["black","white","beige_wood","warm_walnut","legacy_red"],["wall"]],
 samsung_frame_ls03a: ["samsung_frame","Samsung The Frame 55 LS03A (2021 CA)"],
 samsung_frame_ls03b: ["samsung_frame","Samsung The Frame 55 LS03B (2022 SG)"],
 samsung_frame_ls03bg: ["samsung_frame","Samsung The Frame 55 LS03BG (2023 EE)"],
 samsung_frame_ls03d: ["samsung_frame","Samsung The Frame 55 LS03D (2024 SG)"],
 samsung_serif_medium_32: ["samsung_serif_ls001","Samsung Serif TV Medium 32 LS001 (2015 EU)"],
 samsung_serif_mini_32_red: ["samsung_serif_mini_24","Samsung Serif TV Mini Red 32 LS001 (UK)",["serif_red"],["stand"]],
 samsung_serif_ls01t: ["samsung_serif","Samsung The Serif LS01T (2020 CA/SI)"],

 samsung_sero_ls05t: ["samsung_sero","Samsung The Sero 43 LS05T (2020)"],
 samsung_terrace_lst7c: ["samsung_terrace_lst9c","Samsung The Terrace 85 LST7C Partial Sun (2023 CA)"],
 samsung_terrace_lst9t: ["samsung_terrace_lst9c","Samsung The Terrace 65 LST9T Full Sun (2021 US)"],
 samsung_qn90a: ["samsung_qn90b","Samsung Neo QLED 55 QN90A (2021)"],
 samsung_qn90c_ca: ["samsung_qn90f","Samsung Neo QLED 55 QN90C (2023 CA)"],
 samsung_qn90d: ["samsung_qn90f","Samsung Neo QLED 55 QN90D (2024 UK)"],
 samsung_s90c_83: ["samsung_s90c_77","Samsung OLED S90C 83 (2023 US, Simple Plus Metal)"],
 samsung_s90d_42: ["samsung_s90f_42","Samsung OLED S90D 42 (2024 CA, Simple Blade)"],
 samsung_s90d_48_nz: ["samsung_s90f_48_au","Samsung OLED 48 S90D (2024 NZ, Simple Blade Wide)"],
 samsung_s90h_48_nz: ["samsung_s90f_48_au","Samsung OLED 48 S90H (2026 NZ, Simple Blade Wide)"],
 samsung_s90h_42: ["samsung_s90f_42","Samsung OLED 42 S90H (2026 UK, Simple Blade)"],
 samsung_s90d: ["samsung_s90f","Samsung OLED 55 S90D (2024 UK)"],
 samsung_s95c: ["samsung_s95f","Samsung OLED 55 S95C (2023 CA)"],
 samsung_s95d: ["samsung_s95f","Samsung OLED 55 S95D (2024 UK)"],
};
const samsungTvModel = c => {
 const alias = Object.hasOwn(SAMSUNG_TV_ALIASES,c?.model) ? SAMSUNG_TV_ALIASES[c.model] : null;
 if (alias) { const [,shape,finishes,mounts]=SAMSUNG_TV[alias[0]]; return [alias[1],shape,alias[2]||finishes,alias[3]||mounts]; }
 return Object.hasOwn(SAMSUNG_TV,c?.model) ? SAMSUNG_TV[c.model] : null;
};
const samsungMeasuredVolume = a => typeof a?.volume_level === "number" && Number.isFinite(a.volume_level) && a.volume_level >= 0 && a.volume_level <= 1;
const SAMSUNG_TV_PALETTE = {
 vivid_lemon:["#e3d65c","#aba133","#faf191"], natural_pink:["#d8b9b2","#a68a84","#f5ddd6"], serif_red:["#b9483e","#7c2d29","#ed8274"], titan_black_hairline:["#454b50","#1e2226","#92999c"], platinum_silver:["#d8d9d8","#858c91","#f1f2f1"], brick_red:["#a05a49","#733827","#d48468"], white_beveled:["#f4f2e9","#c5c1b7","#fffdfa"],
 beige_wood:["#d6c4a9","#99856c","#f0e0c8"], warm_walnut:["#89684b","#4e3525","#b48e66"], oak:["#af9575","#756048","#ddc3a1"], legacy_red:["#763a3b","#482329","#b56661"],
 black:["#3e454d","#15191e","#626a72"], brown:["#966f54","#523729","#c89877"], teak:["#caa878","#826244","#efcfa0"],
 white:["#f4f2ea","#ccc8bf","#fffefa"], sand_gold:["#d8c3a1","#a18a69","#f3dfbe"], ivy_green:["#7a856e","#405045","#a8b99f"],
 navy_blue:["#465d7b","#19283b","#6f87a2"], cotton_blue:["#7890a0","#3c5362","#adbfca"], serif_dark_blue:["#32495c","#192c3b","#7190a1"], burgundy_red:["#7c3d46","#482331","#b26770"], silver:["#b6b9bb","#5d656a","#d8dddf"],
};
const SAMSUNG_TV_MOUNTS = {
 frame_2020:'<path class="samsung-frame-legacy-feet" d="M10.8 102.5h3.5v4.4l-2 1.2H9l1.8-1.2zm95 0h3.5v4.4l1.8 1.2H108l-2-1.2z" fill="#282c30" stroke="#666b73" stroke-width=".35"/>',
 s90c:'<path class="samsung-simple-plus-metal" d="M43.3 101h2.1v7.1h29.2V101h2.1v9.3H43.3z" fill="#262b30" stroke="#7a818a" stroke-width=".45"/><path d="M45.4 109h29.2" stroke="#a2a9ad" stroke-width=".3"/>',
 s90c77:'<path class="samsung-simple-plus-metal" d="M48.1 101h1.8v7.2h20.2V101h1.8v9.2H48.1z" fill="#262b30" stroke="#7a818a" stroke-width=".45"/><path d="M49.9 109h20.2" stroke="#a2a9ad" stroke-width=".3"/>',
 frame32t:'<path class="samsung-frame32t-feet" d="M11.3 103h1.8v4.8h-1.8zm95.6 0h1.8v4.8h-1.8z" fill="#292d32"/>',
 frame32:'<path d="M12.8 103h1.8v5.6h-1.8zm92.6 0h1.8v5.6h-1.8z" fill="#292d32"/>',
 qn90f115:'<path class="samsung-metal-linear" d="M14.4 101h.65v4.5h-.65zm90.55 0h.65v4.5h-.65z" fill="#b2b6ba" stroke="#d0d4d6" stroke-width=".3"/>',
 qn80_100:'<path class="samsung-metal-linear" d="M15.7 101h.65v5h-.65zm87.95 0h.65v5h-.65z" fill="#181c21" stroke="#747e86" stroke-width=".3"/>',
 frame:'<path d="M19 103h4l-2 7h-4zm78 0h4l2 7h-4z" fill="#24272b"/>',
 frame26:'<path d="M18 103h5l-.4 5.5H18zm79 0h5v5.5h-4.6z" fill="#292d32" stroke="#535b64" stroke-width=".35"/>',
 frame26compact:'<path d="M23 103h3v4.8h-3zm71 0h3v4.8h-3z" fill="#272d33"/><rect x="21.8" y="107.5" width="5.5" height="1.5" rx=".75" fill="#3c444b"/><rect x="92.8" y="107.5" width="5.5" height="1.5" rx=".75" fill="#3c444b"/>',
 pro26:'<path d="M18 103h4v5.8h-4zm80 0h4v5.8h-4z" fill="#252b30"/><rect x="16.2" y="108" width="7.6" height="2.3" rx="1.15" fill="#3b4248"/><rect x="96.2" y="108" width="7.6" height="2.3" rx="1.15" fill="#3b4248"/>',
 pro:'<path d="M16 103h4v5.5h-4zm84 0h4v5.5h-4z" fill="#24272b"/><rect x="14.5" y="108" width="7" height="2" rx="1" fill="#3b4248"/><rect x="98.5" y="108" width="7" height="2" rx="1" fill="#3b4248"/>',
 serif:'<path d="M17 104h2l-7 22h-2zm84 0h2l7 22h-2z" fill="#31373a" stroke="#818588" stroke-width=".5"/>',
 serif_original:'<path d="M16 106h2l-6 21h-2zm86 0h2l6 21h-2z" fill="#33393d" stroke="#818488" stroke-width=".55"/><path d="M25 107h1.3l-2 17h-1.3zm68 0h1.3l2 17h-1.3z" fill="#424a50"/>',
 sero:'<path d="M33 101h54l4 25H29z" fill="url(#ID-sam-body)" stroke="#142234" stroke-width=".7"/><path d="M34 105h52l2 17H32z" fill="url(#ID-sam-fabric)"/><path d="M24 126h72l7 3H17z" fill="#172432" stroke="#4b607a" stroke-width=".5"/>',
 qn90:'<path d="M54 101h12v7l10 4H44l10-4z" fill="#25292e"/><path d="M45 109h30l4 4-6 2H47l-6-2z" fill="#15181c" stroke="#70767b" stroke-width=".45"/>',
 qn80:'<path d="M53 101h14v10H53z" fill="#535b60"/><path d="M48 109h24l2 4H46z" fill="#4b5258" stroke="#a6aeb2" stroke-width=".5"/>',
 qn90b:'<path d="M52 101h16v6l13 4v2H39v-2l13-4z" fill="#31343a" stroke="#707880" stroke-width=".45"/><path d="M41 111.6h38" stroke="#8a9096" stroke-width=".4" stroke-opacity=".7"/>',
 qn90c:'<path d="M54 101h12v7l10 4H44l10-4z" fill="#696f75"/><path d="M45 109h30l4 4-6 2H47l-6-2z" fill="#a1a8ad" stroke="#c6cbd0" stroke-width=".45"/>',
 qn90h:'<path d="M9 101h5v7H9zm97 0h5v7h-5z" fill="#222930"/><rect x="7" y="108" width="9" height="2" rx="1" fill="#3a4249"/><rect x="104" y="108" width="9" height="2" rx="1" fill="#3a4249"/>',
 qn80h:'<path d="M16 101h5v7h-5zm83 0h5v7h-5z" fill="#252a30"/><rect x="13" y="108" width="12" height="2" rx="1" fill="#42494f"/><rect x="95" y="108" width="12" height="2" rx="1" fill="#42494f"/>',
 s90f42:'<path d="M18 101h3v6l4 1H16l2-1zm81 0h3v6l2 1h-9l4-1z" fill="#24272b" stroke="#565e65" stroke-width=".35"/>',
 s90f48wide:'<path class="samsung-simple-blade-wide" d="M32.5 101h2.3v6.3l-2.2 1.8h-1.2l1.1-2.1zm52.7 0h2.3v5.8l1.1 2.3h-1.2l-2.2-1.8z" fill="#24272b" stroke="#565e65" stroke-width=".35"/>',
 s90h:'<path d="M54 101h12v8H54z" fill="#676e77"/><path d="M46 109h28l3 2v1H43v-1z" fill="#a1a7aa" stroke="#d3d5d8" stroke-width=".45"/>',
 s95b:'<path d="M51 101h18v7l14 3v2H37v-2l14-3z" fill="#303a44" stroke="#697581" stroke-width=".45"/><path d="M39 112h42" stroke="#77828a" stroke-width=".45"/>',
 s95h:'<path d="M53 101h14v10H53z" fill="#30363f"/><path d="M46 110h28l4 3.5v1H42v-1z" fill="#313740" stroke="#777e84" stroke-width=".4"/><path d="M47 111.5h26" stroke="#656f79" stroke-width=".35"/>',
 s90:'<path d="M54 101h12l3 8H51z" fill="#24272a"/><path d="M44 111l4-3h24l4 3v1H44z" fill="#20252a" stroke="#7a828a" stroke-width=".45"/>',
 s95:'<path d="M53 101h14v10H53z" fill="#252a2e"/><path d="M46 109h28l4 4v1H42v-1z" fill="#171b1e" stroke="#676d73" stroke-width=".5"/><path d="M47 110h26" stroke="#8a9095" stroke-width=".45"/>',
};
const samsungTvView = c => {
 const data = samsungTvModel(c); if (!data) return "";
 const [label,shape,finishes,mounts] = data;
 const finish = finishes.includes(c.finish) ? c.finish : finishes[0];
 const option = String(c.style || "").toLowerCase(), desired = ["portrait","portrait_wall","feet_narrow"].includes(option) ? option : TV_STYLE_ALIASES[option];
 const mount = mounts.includes(desired) ? desired : mounts[0], portrait = (shape === "sero" || shape.startsWith("frame32")) && (mount === "portrait" || mount === "portrait_wall");
 const panel = portrait ? 'x="28.5" y="13.5" width="63" height="112"' : 'x="4" y="38" width="112" height="63"';
 const [light,dark,edge] = SAMSUNG_TV_PALETTE[finish];
 const frame = /^(frame|pro)/.test(shape), serif = shape.startsWith("serif"), terrace = shape.startsWith("terrace");
 const legacy = /^frame_(legacy|2020)$/.test(shape), bevel = ["brick_red","white_beveled","sand_gold"].includes(finish);
 const shell = portrait
  ? '<rect x="27.15" y="12.15" width="65.7" height="114.7" rx=".65" fill="url(#ID-sam-body)" stroke="url(#ID-sam-edge)" stroke-width=".5"/>'
  : shape === "serif_original"
  ? '<path d="M.8 30h118.4v5.75h-3.5v67.8h3.5v5.5H.8v-5.5h3.5v-67.8H.8z" fill="url(#ID-sam-body)" stroke="url(#ID-sam-edge)" stroke-width=".7"/><path d="M2 32.2h116M2 106.9h116" stroke="#fff" stroke-opacity=".24" stroke-width=".5"/>'
  : serif
  ? '<path d="M0 31h120v5h-3v67h3v5H0v-5h3V36H0z" fill="url(#ID-sam-body)" stroke="url(#ID-sam-edge)" stroke-width=".65"/><path d="M1 33h118M1 105h118" stroke="#fff" stroke-opacity=".3" stroke-width=".4"/>'
  : legacy
    ? '<rect class="samsung-frame-legacy" x=".2" y="33.7" width="119.6" height="71.6" rx=".2" fill="url(#ID-sam-body)" stroke="url(#ID-sam-edge)" stroke-width=".7"/><path d="M1 34.5l3 3.5m115-3.5-3 3.5M1 104.5l3-3.5m115 3.5-3-3.5" fill="none" stroke="#fff" stroke-opacity=".24" stroke-width=".5"/>'
  : frame
    ? '<rect x=".6" y="34.4" width="118.8" height="70.2" rx=".4" fill="url(#ID-sam-body)" stroke="url(#ID-sam-edge)" stroke-width=".7"/><path d="M1 35l3 3m115-3-3 3M1 104l3-3m115 3-3-3" stroke="#fff" stroke-opacity=".35" stroke-width=".45"/><path d="M2 36h116M2 103h116" stroke="#fff" stroke-opacity=".18" stroke-width=".4"/>'
    : shape === "terrace_full"
      ? '<rect x=".5" y="34.9" width="119" height="69.2" rx=".85" fill="url(#ID-sam-body)" stroke="#687682" stroke-width=".7"/><path d="M2.15 36.55h115.7v65.8H2.15z" fill="none" stroke="#5d6872" stroke-width=".45"/><path d="M3.3 102.65h113.4" stroke="#9099a0" stroke-opacity=".54" stroke-width=".45"/>'
      : terrace
      ? '<rect x=".8" y="34.7" width="118.4" height="69.6" rx="1.2" fill="url(#ID-sam-body)" stroke="#747b82" stroke-width=".75"/><path d="M2.5 37v65m115-65v65m-113 1h111" fill="none" stroke="#828a91" stroke-opacity=".6" stroke-width=".45"/>'
      : '<rect x="2.9" y="36.8" width="114.2" height="65.6" rx=".65" fill="url(#ID-sam-body)" stroke="url(#ID-sam-edge)" stroke-width=".5"/>';
 return `<defs>
  <clipPath id="ID-sam-screen"><rect ${panel} rx=".35"/></clipPath>
  <linearGradient id="ID-sam-body" x2="0" y2="1"><stop stop-color="${light}"/><stop offset=".43" stop-color="${dark}"/><stop offset="1" stop-color="${light}"/></linearGradient>
  <linearGradient id="ID-sam-edge" x2="1" y2="1"><stop stop-color="${edge}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
  <linearGradient id="ID-sam-off" x2="1" y2="1"><stop stop-color="#232a31"/><stop offset=".62" stop-color="#0c1014"/><stop offset="1" stop-color="#171d22"/></linearGradient>
  <linearGradient id="ID-sam-on" x2="1" y2="1"><stop stop-color="#203b4e"/><stop offset="1" stop-color="#171d2a"/></linearGradient>
  <pattern id="ID-sam-fabric" width="1.4" height="1.4" patternUnits="userSpaceOnUse"><circle cx=".45" cy=".45" r=".27" fill="#a9bfd5" opacity=".65"/><circle cx="1.1" cy="1.1" r=".24" fill="#111d2a"/></pattern>
 </defs>
 <g class="samsung-tv m-${c.model} f-${finish} mount-${mount} view-front"><title>${label}</title>
  ${portrait ? `<g transform="rotate(90 60 69.5)">${tvAmbi(c)}</g>` : tvAmbi(c)}${mount === "wall" || mount === "portrait_wall" || (serif && mount === "stand") ? "" : shape.startsWith("frame32") && portrait ? '<path class="samsung-frame32-portrait-feet" d="M38.3 125h2v4h-2zm41.4 0h2v4h-2z" fill="#292d32"/>' : shape === "qn90f115" && mount === "feet_narrow" ? '<path class="samsung-metal-linear" d="M44.6 101h.65v4.5h-.65zm30.15 0h.65v4.5h-.65z" fill="#b2b6ba" stroke="#d0d4d6" stroke-width=".3"/>' : mount === "feet_narrow" ? '<path d="M47 101h5v7h-5zm21 0h5v7h-5z" fill="#222930"/><rect x="45" y="108" width="9" height="2" rx="1" fill="#3a4249"/><rect x="66" y="108" width="9" height="2" rx="1" fill="#3a4249"/>' : SAMSUNG_TV_MOUNTS[shape]}
  ${shell}
  ${finish === "titan_black_hairline" ? '<path class="samsung-hairline" d="M2 35.6h116M2 36.4h116M2 103.1h116M2 103.8h116" stroke="#9da4a8" stroke-width=".2" stroke-opacity=".56"/>':""}
  ${frame && bevel && !portrait ? `<path class="samsung-beveled-bezel" d="M1.5 35.1h117L116 38H4zM1.5 35.1 4 38v63l-2.5 2.9zM118.5 35.1 116 38v63l2.5 2.9zM1.5 103.9 4 101h112l2.5 2.9z" fill="url(#ID-sam-edge)" opacity=".74"/>`:""}
  ${shape === "qn90h" ? '<path d="M4 101.5h112v1.35H4z" fill="#293139"/><path d="M6 102.2h108" stroke="#707c86" stroke-opacity=".6" stroke-width=".4"/>' : ""}
  ${shape === "qn80h" ? '<path d="M3 101.6h114v1.25H3z" fill="#242b31"/><path d="M5 102.2h110" stroke="#637079" stroke-opacity=".55" stroke-width=".35"/>' : ""}
  ${shape === "qn80_100" ? '<path d="M4 101.5h112" stroke="url(#ID-sam-edge)" stroke-width=".65"/>' : ""}
  ${shape.startsWith("frame32") ? '<g class="samsung-connect wired mini"><rect x="99" y="117" width="16" height="3.2" rx=".4" fill="#20252a" stroke="#697681" stroke-width=".45"/><path d="M101 118h12" stroke="#798892" stroke-width=".4"/></g>' : ""}
  ${shape === "qn80" ? '<path d="M4 101.5h112" stroke="#aeb4b7" stroke-width=".55"/>' : ""}
  ${legacy ? '<g class="samsung-connect wired legacy"><rect x="85" y="113" width="31" height="5.2" rx=".3" fill="#242a2f" stroke="#697681" stroke-width=".4"/><path d="M87 114.2h27" stroke="#78828a" stroke-width=".35"/></g>':""}
  ${shape === "frame" ? '<g class="samsung-connect wired" transform="translate(0,-1)"><rect x="94" y="113" width="22" height="4" rx=".45" fill="#20252a" stroke="#68737d" stroke-width=".4"/><path d="M96 114h18" stroke="#7c8994" stroke-opacity=".6" stroke-width=".35"/></g>' : ""}
  ${shape === "frame26" ? '<g class="samsung-connect wired y26"><rect x="93" y="112.5" width="23" height="4.5" rx=".65" fill="#2a3035" stroke="#697681" stroke-width=".45"/><path d="M95 113.6h19" stroke="#798892" stroke-width=".4"/></g>' : ""}
  ${shape === "pro26" ? '<g class="samsung-connect wireless y26"><rect x="92" y="111.8" width="24" height="6.1" rx="1.55" fill="#282d33" stroke="#78838d" stroke-width=".45"/><path d="M95 113.3h18m-17.5 2h7.5" stroke="#697680" stroke-width=".45"/></g>' : ""}
  ${shape === "pro" ? '<g class="samsung-connect wireless"><rect x="92" y="111.5" width="24" height="6.5" rx="1.3" fill="#1d2226" stroke="#58636c" stroke-width=".45"/><path d="M94 113h20" stroke="#85929e" stroke-opacity=".55" stroke-width=".55"/><path d="M95 116h7m2 0h4" stroke="#313c45" stroke-width=".45"/></g>' : ""}
  ${(shape === "s95" || shape === "s95h") && mount === "wall" ? '<g class="samsung-connect wired"><path d="M96 112h17l3 2v3H94v-3z" fill="#20262b" stroke="#646c75" stroke-width=".45"/><path d="M96 115h18" stroke="#79818a" stroke-width=".4"/></g>' : ""}
  <rect class="samsung-tv-pane" ${panel} rx=".35" fill="url(#ID-sam-off)"/>
  <g class="tv-content" clip-path="url(#ID-sam-screen)">
   <rect ${panel} fill="url(#ID-sam-on)"/>
   <g class="samsung-tv-play"><path class="samsung-tv-track" d="M19 73q12-20 25-13t16 7 14-3 27-3" fill="none" stroke="#8bcde1" stroke-opacity=".75" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="38 10 15 5"/><path d="M56 62l13 7.5L56 77z" fill="#e3f4fc"/></g>
   <g class="samsung-tv-pause" fill="#e3f4fc"><rect x="54" y="63" width="4" height="13" rx=".6"/><rect x="62" y="63" width="4" height="13" rx=".6"/></g>
   <circle class="samsung-tv-buffer" cx="60" cy="69.5" r="8" fill="none" stroke="#e3f4fc" stroke-width="1.8" stroke-dasharray="29 22" stroke-linecap="round"/>
   <path class="samsung-tv-mute" ${portrait ? 'transform="translate(-28 -25)"' : ""} d="M97 46h3l4-3v9l-4-3h-3zm9-1 4 5m0-5-4 5" fill="none" stroke="#f0cd8b" stroke-width="1"/>
  </g>
  <path d="${portrait ? "M28.5 13.5h24l-24 18z" : "M4 38h35L4 59z"}" fill="#fff" opacity="${frame || terrace ? ".025" : ".052"}"/>
 </g>`;
};


const TCL_TV = {
 tcl_c655_55: ["TCL 55C655 (2024 AU)", "c655", "black", ["feet","wall"]],
 tcl_c755_55: ["TCL 55C755 (2024 AU)", "c755", "black", ["stand","wall"]],
 tcl_roku_rc650k_55: ["TCL Roku TV 55RC650K (UK)", "rc650k", "brushed_metal", ["feet","wall"]],
 tcl_roku_rp630k_55: ["TCL Roku TV 55RP630K (UK)", "rp630k", "brushed_metal", ["feet","wall"]],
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
// Android TV Remote's media_player can report an assumed playback state, not actual playback.
const TV_STYLE_ALIASES={wall:"wall",mural:"wall",stand:"stand",pied:"stand",base:"stand",feet:"feet",pieds:"feet",legs:"feet"};
const tclTvView = c => {
 const data=tclTvModel(c); if (!data) return "";
 const [label,body,finish,mounts]=data, option=String(c.style || "").toLowerCase();
 const desired=option==="feet_narrow"?option:TV_STYLE_ALIASES[option], mount=mounts.includes(desired)?desired:mounts[0];
 const brushed=finish==="brushed_metal", nearEdge=["c8k","c8l","c8k98","c8l98","c845","s535"].includes(body);
 const basePath={c755:"M46.3 102h27.4v4.8l.5 1.4H45.8l.5-1.4z",c7l75:"M48 102h24v6h9v2H39v-2h9z",c745:"M45 102h3v3h24v-3h3l1 5v1H44v-1z",c845:"M45 102h30v6l1 1H44l1-1z",q825:"M58 103h4v6h34v2H24v-2h34z",c7k:"M51 101h18v7l8 3v2H43v-2l8-3z",c8k:"M52 101h16l2 7 10 2v2H40v-2l10-2z",c8l:"M54 101h12v7l12 2v2H42v-2l12-2z",c855:"M55 101h10v7h13l4 3v1H38v-1l4-3h13z",r655:"M54 101h12v8h12l3 2v2H39v-2l3-2h12z"};
 const legs=["c6k","r617","r635","c7k98","c8k98","c7l98","c8l98","c645","s325","s435","s535","c655","rc650k","rp630k"].includes(body), left=mount==="feet_narrow"?37:({c7k98:13,c8k98:8,c7l98:9,c8l98:8,c645:12,c655:20,rc650k:10,rp630k:12,s325:15,s435:14,s535:6}[body]??12), y=body==="r617"||body==="s325"?104:102.8;
 const foot=({c655:"M-1 102h2l3.3 6.2H3l-3-4.5-3.2 4.5h-1.2z",rc650k:"M0 102h2.4l5.6 5.4H5.6l-4.4-3.1-7.2 3.1h-2.5z",rp630k:"M0 102h2.7l3.3 4.7H3l-2.3-2.4-3.9 2.4H-5.9z",c7k98:"M-2 102h5l-1 3-6 1v-1z",c8k98:"M-1 102h4l-1 3-4 1z",c7l98:"M-2 102h6v3l-9 1v-1z",c8l98:"M-2 102h3v2l-4 3v-3z",c645:"M0 102h2v2l-8 4h-2l7-5z",s325:"M0 104h3l5 8H6l-4-5-5 5h-3z",s435:"M0 103h3l5 5.5h-3l-3-3-5 3h-3z",s535:"M0 102h2v4l6 3H5l-4-3-3 4h-2z"}[body])|| (body==="c6k"?`M0 ${y}h3l5 6.5H6l-4-3-4 3h-2z`:
  body==="r617"?`M0 ${y}h3l5 6H5l-3-3-6 3h-2z`:`M0 ${y}h3l4 7.1H5l-4-4-4 4h-3z`);
 const support= mount==="wall"?"":legs?`<g class="tcl-tv-feet" fill="${body==="rc650k"?"#59636b":body==="rp630k"?"#292f35":brushed?"#444e57":"#292f35"}" stroke="#626c75" stroke-width=".4"><path d="${foot}" transform="translate(${left} 0)"/><path d="${foot}" transform="translate(${120-left} 0) scale(-1 1)"/></g>`:
  `<g class="tcl-tv-stand"><path d="${basePath[body]}" fill="${["c8l","q825"].includes(body)?"#545e64":"#282f37"}" stroke="#717b84" stroke-width=".45"/><path d="${body==="c755"?"M46 107.6h28":"M46 110.7h28"}" stroke="#68747d" stroke-opacity=".7" stroke-width=".4"/></g>`;
 // Four exact 55-inch physical dimensions scaled to the 112-unit 16:9 active panel.
 const exact={c655:[1224,708],c755:[1224,710],rc650k:[1225,712],rp630k:[1226,715]}[body];
 const cabinetW=exact?112*exact[0]/1217.6:(nearEdge?113.7:116), cabinetX=60-cabinetW/2;
 const y0=exact?37.5:nearEdge?36.85:36, h=exact?112*exact[1]/1217.6:["r617","s325"].includes(body)?68.4:nearEdge?65.8:67.3;
 const trimExact=exact? `<path d="M${cabinetX} 101.6h${cabinetW}" stroke="${body==="rc650k"?"#92969b":"#535960"}" stroke-width=".5"/><rect x="59" y="102" width="2" height=".35" rx=".1" fill="#91969a"/>${body==="rc650k"||body==="rp630k"||body==="c655"?'<path d="M54 102.7h12v.7H54z" fill="#25292f"/>':""}`:"";
 const edge=exact?trimExact:(body==="s325"?'<path d="M2 101.5h116v3H2z" fill="#33383d"/><path d="M3 102h114" stroke="#4a5157" stroke-width=".35"/>':body==="s435"?'<path d="M2 101.5h116" stroke="#525a61" stroke-width=".55"/><rect x="57.5" y="102" width="5" height="1.5" fill="#b7bdc1"/>':["c7k98","c8k98","c7l98","c8l98","c645","c745"].includes(body)?'<rect x="55" y="102" width="10" height=".65" rx=".15" fill="#22282b"/>':"")+ (brushed?'<path d="M2 102h116m-116 .6h116m-116 .6h116" stroke="#85909a" stroke-width=".23" stroke-opacity=".57"/>' :
  body==="c8l"?'<path d="M3.3 101.9h113.4" stroke="#737d87" stroke-width=".35"/>' : '<path d="M3 102h114" stroke="#65717d" stroke-opacity=".48" stroke-width=".35"/>');
 return `<defs>
  <clipPath id="ID-tcl-pane"><rect x="4" y="38" width="112" height="63" rx=".28"/></clipPath>
  <linearGradient id="ID-tcl-case" x2="0" y2="1"><stop stop-color="${brushed?"#53616a":"#414b54"}"/><stop offset=".6" stop-color="#20262c"/><stop offset="1" stop-color="${brushed?"#4f5a63":"#333d45"}"/></linearGradient>
  <linearGradient id="ID-tcl-off" x2="1" y2="1"><stop stop-color="#1a222b"/><stop offset="1" stop-color="#0b1016"/></linearGradient>
  <linearGradient id="ID-tcl-on" x2="1" y2="1"><stop stop-color="#263b35"/><stop offset="1" stop-color="#141e28"/></linearGradient>
 </defs>
 <g class="tcl-tv m-${c.model} f-${finish} mount-${mount} view-front"><title>${label}</title>
  ${tvAmbi(c)}${support}
  <rect x="${cabinetX}" y="${y0}" width="${cabinetW}" height="${h}" rx=".45" fill="url(#ID-tcl-case)" stroke="#65727b" stroke-width=".45"/>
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


SVG.tv = (c) => samsungTvView(c) || sonyTvView(c) || tclTvView(c) || panasonicTvView(c) || philipsTvView(c) || `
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
