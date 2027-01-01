/* Chargeur d'appareil Apple / Android : iPhone (défaut) sur un support de charge à induction, iPad sur son pied ou Apple Watch sur son
   socle de charge magnétique (option model). Dessins détaillés : cadres en métal brossé, boutons latéraux, verre avec reflet, socles en
   épaisseur avec câble. Écran : heure, batterie et éclair en charge (.phn-ui) ; hors charge, écran « toujours allumé » à luminosité réduite
   (.phn-aod) avec le mode Concentration ou l'activité (icône + libellé), remplis par la carte. Mêmes classes (phn-*) et même CSS pour les trois. */
const PHN_BOLT = "M61 63l-5 9h4l-2 7l6-10h-4z"; // éclair, boîte 56-66 × 63-79, centre (61, 71)
// petit logo Apple, discret, sur la tranche avant du socle (icône 24 × 24)
const PHN_APPLE = "M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z";
const PHN_LAYOUT = {
  // iphone / ipad : écran vertical centré en (60, 64)
  phone: { time: [60, 52, 12], batt: [45, 66, 30, 12], bolt: [61, 71, 1], pct: [60, 92, 7], aTime: [60, 40, 9], aIcon: [60, 66, 20], aLab: [60, 88, 6.4], aPct: [60, 99, 6] },
  // apple watch : cadran carré 36 × 36
  watch: { time: [60, 57, 9], batt: [50, 63, 20, 8], bolt: [60, 67, .78], pct: [60, 77, 5.5], aTime: [60, 54, 8.5], aIcon: [60, 63.5, 12], aLab: [60, 72.5, 4.8], aPct: [60, 77.5, 4.4] },
};
const phnUi = (L) => `
  <g class="phn-ui">
    <text class="phn-time" x="${L.time[0]}" y="${L.time[1]}" text-anchor="middle" font-size="${L.time[2]}" font-weight="700" fill="#fff" font-family="sans-serif">--:--</text>
    <rect x="${L.batt[0]}" y="${L.batt[1]}" width="${L.batt[2]}" height="${L.batt[3]}" rx="${L.batt[3] / 4}" fill="none" stroke="#fff" stroke-width="${L.batt[3] > 10 ? 1.4 : 1}"/><rect x="${L.batt[0] + L.batt[2]}" y="${L.batt[1] + L.batt[3] / 2 - 2}" width="2.4" height="4" rx="1" fill="#fff"/>
    <rect class="phn-fill" x="${L.batt[0] + 2}" y="${L.batt[1] + 2}" width="${L.batt[2] - 4}" height="${L.batt[3] - 4}" rx="1.4"/>
    <path class="phn-bolt" transform="translate(${(L.bolt[0] - 61 * L.bolt[2]).toFixed(2)} ${(L.bolt[1] - 71 * L.bolt[2]).toFixed(2)}) scale(${L.bolt[2]})" d="${PHN_BOLT}" fill="#fff" stroke="#1b1f24" stroke-width=".5"/>
    <text class="phn-pct" x="${L.pct[0]}" y="${L.pct[1]}" text-anchor="middle" font-size="${L.pct[2]}" fill="#fff" font-family="sans-serif"></text>
  </g>
  <g class="phn-aod">
    <text class="phn-atime" x="${L.aTime[0]}" y="${L.aTime[1]}" text-anchor="middle" font-size="${L.aTime[2]}" font-weight="600" fill="#fff" font-family="sans-serif">--:--</text>
    <path class="phn-aico" fill="#fff" d="" transform="translate(${L.aIcon[0] - L.aIcon[2] / 2} ${L.aIcon[1] - L.aIcon[2] / 2}) scale(${(L.aIcon[2] / 24).toFixed(3)})"/>
    <text class="phn-alab" x="${L.aLab[0]}" y="${L.aLab[1]}" text-anchor="middle" font-size="${L.aLab[2]}" fill="#fff" font-family="sans-serif"></text>
    <text class="phn-apct" x="${L.aPct[0]}" y="${L.aPct[1]}" text-anchor="middle" font-size="${L.aPct[2]}" fill="#fff" opacity=".7" font-family="sans-serif"></text>
  </g>`;
// dégradés communs : fond d'écran, titane / aluminium, socle mat, reflet du verre
const PHN_DEFS = `
<linearGradient id="ID-phnwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d1450"/><stop offset=".45" stop-color="#5b34c4"/><stop offset=".8" stop-color="#d9609b"/><stop offset="1" stop-color="#ffb08a"/></linearGradient>
<linearGradient id="ID-phnti" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d727a"/><stop offset=".08" stop-color="#d6d9dd"/><stop offset=".22" stop-color="#9ea4ab"/><stop offset=".78" stop-color="#8f959c"/><stop offset=".92" stop-color="#dfe2e5"/><stop offset="1" stop-color="#666b72"/></linearGradient>
<linearGradient id="ID-phnalu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".4" stop-color="#c3c8cd"/><stop offset=".7" stop-color="#9aa0a7"/><stop offset="1" stop-color="#d3d7db"/></linearGradient>
<linearGradient id="ID-phnglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity=".04"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-phnpadtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset="1" stop-color="#25292e"/></linearGradient>
<linearGradient id="ID-phnpadside" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#15181b"/><stop offset=".5" stop-color="#3a4047"/><stop offset="1" stop-color="#15181b"/></linearGradient>
<linearGradient id="ID-phnstand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c1f23"/><stop offset=".55" stop-color="#3b4148"/><stop offset="1" stop-color="#202428"/></linearGradient>
<linearGradient id="ID-phnband" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#23272c"/><stop offset=".5" stop-color="#454c54"/><stop offset="1" stop-color="#23272c"/></linearGradient>
<radialGradient id="ID-phnled" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#38a8ff" stop-opacity="0"/><stop offset="1" stop-color="#38a8ff" stop-opacity=".55"/></radialGradient>`;
// socle de charge en épaisseur (dessus mat, tranche, anneau lumineux, câble qui part à droite) ; (cx, cy) = centre du dessus
const phnPad = (cx, cy, rx, ry, h) => `
<ellipse cx="${cx}" cy="${cy + h + 9}" rx="${rx + 8}" ry="${ry * .7}" fill="url(#ID-shadow)"/>
<path d="M${cx + rx - 4} ${cy + h * .6} q14 2 20 9" fill="none" stroke="#1a1d21" stroke-width="3.6" stroke-linecap="round"/>
<path d="M${cx + rx - 4} ${cy + h * .6} q14 2 20 9" fill="none" stroke="#e8eaed" stroke-width="2.4" stroke-linecap="round"/>
<path d="M${cx - rx} ${cy}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${h}a${rx} ${ry} 0 0 1 ${-rx * 2} 0z" fill="url(#ID-phnpadside)"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#ID-phnpadtop)"/>
<ellipse cx="${cx}" cy="${cy - ry * .15}" rx="${rx * .86}" ry="${ry * .7}" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1"/>
<ellipse class="phn-ring" cx="${cx}" cy="${cy}" rx="${rx - 3.5}" ry="${ry - 1.6}" fill="none" stroke-width="1.8"/>
<circle class="phn-ring" cx="${cx + rx * .55}" cy="${cy + ry * .84 + h * .5}" r="1.1" fill="#38a8ff" stroke-width="0"/>
<path d="${PHN_APPLE}" fill="#fff" opacity=".55" transform="translate(${cx - 2.6} ${cy + ry + h * .5 - 2.9}) scale(.22)"/>`;
// Apple Support model identification (108044) + respective technical specification IDs.
// Exact marketed finishes, proportional body size, approximate visible frame swatches only.
const IPH_FRAME = {
  midnight:"#30343e", starlight:"#d9d3c5", red:"#a71830", blue:"#476782", pink:"#ead0d5", green:"#4b6450",
  graphite:"#4f5054", gold:"#d5bd89", silver:"#d4d9dd", sierra_blue:"#8ca8bf", alpine_green:"#53665e",
  purple:"#c9b9d7", yellow:"#eacb63", space_black:"#3d3c40", deep_purple:"#62576d",
  black:"#34363a", white:"#e0e0dd", light_blue:"#bfced7", light_green:"#c8d9c9", light_yellow:"#e7dfad", light_pink:"#e5bdc8",
  black_titanium:"#45464a", white_titanium:"#d5d6d3", blue_titanium:"#536076", natural_titanium:"#b1a69a", desert_titanium:"#bb967e",
  teal:"#457f84", ultramarine:"#5a6cab", mist_blue:"#b7cbd7", sage:"#9ea992", lavender:"#c8b9db", cosmic_orange:"#d06e37",
  deep_blue:"#36465f", space_black_air:"#38383b", cloud_white:"#dcdbd9", light_gold:"#d5c7a7", sky_blue:"#b8d0e0", soft_pink:"#ebd5dd",
};
const IPH_FINISH_NAME = {red:"(PRODUCT)RED",light_blue:"Blue",light_green:"Green",light_yellow:"Yellow",light_pink:"Pink",space_black_air:"Space Black"};
// key, name, W/H (mm), front cutout, action button, camera control, material, source ID, finishes.
const IPH_FAMILIES = [
  ["13_mini","13 mini",64.2,131.5,"notch",false,false,"aluminium",111873,"red starlight midnight blue pink green"],
  ["13","13",71.5,146.7,"notch",false,false,"aluminium",111872,"red starlight midnight blue pink green"],
  ["13_pro","13 Pro",71.5,146.7,"notch",false,false,"steel",111871,"graphite gold silver sierra_blue alpine_green"],
  ["13_pro_max","13 Pro Max",78.1,160.8,"notch",false,false,"steel",111870,"graphite gold silver sierra_blue alpine_green"],
  ["14","14",71.5,146.7,"notch",false,false,"aluminium",111850,"midnight starlight red blue purple yellow"],
  ["14_plus","14 Plus",78.1,160.8,"notch",false,false,"aluminium",111854,"midnight starlight red blue purple yellow"],
  ["14_pro","14 Pro",71.5,147.5,"island",false,false,"steel",111849,"silver gold space_black deep_purple"],
  ["14_pro_max","14 Pro Max",77.6,160.7,"island",false,false,"steel",111846,"silver gold space_black deep_purple"],
  ["15","15",71.6,147.6,"island",false,false,"aluminium",111831,"black light_blue light_green light_yellow light_pink"],
  ["15_plus","15 Plus",77.8,160.9,"island",false,false,"aluminium",111830,"black light_blue light_green light_yellow light_pink"],
  ["15_pro","15 Pro",70.6,146.6,"island",true,false,"titanium",111829,"black_titanium white_titanium blue_titanium natural_titanium"],
  ["15_pro_max","15 Pro Max",76.7,159.9,"island",true,false,"titanium",111828,"black_titanium white_titanium blue_titanium natural_titanium"],
  ["16","16",71.6,147.6,"island",true,true,"aluminium",121029,"black white pink teal ultramarine"],
  ["16_plus","16 Plus",77.8,160.9,"island",true,true,"aluminium",121030,"black white pink teal ultramarine"],
  ["16_pro","16 Pro",71.5,149.6,"island",true,true,"titanium",121031,"black_titanium white_titanium natural_titanium desert_titanium"],
  ["16_pro_max","16 Pro Max",77.6,163,"island",true,true,"titanium",121032,"black_titanium white_titanium natural_titanium desert_titanium"],
  ["16e","16e",71.5,146.7,"notch",true,false,"aluminium",122208,"black white"],
  ["17","17",71.5,149.6,"island",true,true,"aluminium",125089,"black white mist_blue sage lavender"],
  ["17_pro","17 Pro",71.9,150,"island",true,true,"aluminium",125090,"silver cosmic_orange deep_blue"],
  ["17_pro_max","17 Pro Max",78,163.4,"island",true,true,"aluminium",125091,"silver cosmic_orange deep_blue"],
  ["air","Air",74.7,156.2,"island",true,true,"titanium",125092,"space_black_air cloud_white light_gold sky_blue"],
  ["17e","17e",71.5,146.7,"notch",true,false,"aluminium",126470,"black white soft_pink"],
];
const IPH_MODELS = Object.fromEntries(IPH_FAMILIES.flatMap(([key,name,w,h,cut,action,camera,material,spec,colors]) =>
  colors.split(" ").map(finish => ["iphone_"+key+"_"+finish, {name:"iPhone "+name, w,h,cut,action,camera,material,spec,finish,color:IPH_FRAME[finish],
    label:"iPhone "+name+" — "+(IPH_FINISH_NAME[finish] || finish.replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase()))}])));
// UK model identification and technical specifications: front geometry and factory finishes.
// Similar generations share visible front geometry deliberately; the model key identifies the hardware.
const IPAD_FRAME = {silver:"#cbd0d4",space_grey:"#66686c",space_black:"#35363b",starlight:"#dad2bf",midnight:"#303944",blue:"#a6c4cc",purple:"#c4bdd4",pink:"#e5bfc5",rose_gold:"#d9a89f",green:"#a7bfa9",sky_blue:"#8cacc8",yellow:"#e5c754"};
const IPAD_FAMILIES = [
  ["pro_13_m5", "Pro 13-inch (M5, 2025)", 215.5, 281.6, "side", "pro", 125407, "silver space_black"],
  ["pro_11_m5", "Pro 11-inch (M5, 2025)", 177.5, 249.7, "side", "pro", 125406, "silver space_black"],
  ["pro_13_m4", "Pro 13-inch (M4, 2024)", 215.5, 281.6, "side", "pro", 119891, "silver space_black"],
  ["pro_11_m4", "Pro 11-inch (M4, 2024)", 177.5, 249.7, "side", "pro", 119892, "silver space_black"],
  ["pro_129_6", "Pro 12.9-inch (6th gen, 2022)", 214.9, 280.6, "top", "pro", 111841, "silver space_grey"],
  ["pro_11_4", "Pro 11-inch (4th gen, 2022)", 178.5, 247.6, "top", "pro", 111842, "silver space_grey"],
  ["pro_129_5", "Pro 12.9-inch (5th gen, 2021)", 214.9, 280.6, "top", "pro", 111896, "silver space_grey"],
  ["pro_11_3", "Pro 11-inch (3rd gen, 2021)", 178.5, 247.6, "top", "pro", 111897, "silver space_grey"],
  ["air_13_m4", "Air 13-inch (M4, 2026)", 214.9, 280.6, "side", "air", 126472, "blue purple starlight space_grey"],
  ["air_11_m4", "Air 11-inch (M4, 2026)", 178.5, 247.6, "side", "air", 126471, "blue purple starlight space_grey"],
  ["air_13_m3", "Air 13-inch (M3, 2025)", 214.9, 280.6, "side", "air", 122242, "blue purple starlight space_grey"],
  ["air_11_m3", "Air 11-inch (M3, 2025)", 178.5, 247.6, "side", "air", 122241, "blue purple starlight space_grey"],
  ["air_13_m2", "Air 13-inch (M2, 2024)", 214.9, 280.6, "side", "air", 119893, "blue purple starlight space_grey"],
  ["air_11_m2", "Air 11-inch (M2, 2024)", 178.5, 247.6, "side", "air", 119894, "blue purple starlight space_grey"],
  ["air_5", "Air (5th gen, 2022)", 178.5, 247.6, "top", "air", 111887, "space_grey starlight pink purple blue"],
  ["air_4", "Air (4th gen, 2020)", 178.5, 247.6, "top", "air", 111905, "silver space_grey rose_gold green sky_blue"],
  ["mini_a20_pro", "mini (A20 Pro, 2026)", 132.6, 195.3, "side", "mini", 149482, "midnight starlight"],
  ["mini_a17_pro", "mini (A17 Pro, 2024)", 134.8, 195.4, "top", "mini", 121456, "blue purple starlight space_grey"],
  ["mini_6", "mini (6th gen, 2021)", 134.8, 195.4, "top", "mini", 111886, "space_grey pink purple starlight"],
  ["a16", "(A16, 2025)", 179.5, 248.6, "side", "standard", 122240, "silver blue pink yellow"],
  ["10", "(10th gen, 2022)", 179.5, 248.6, "side", "standard", 111840, "silver blue pink yellow"],
  ["9", "(9th gen, 2021)", 174.1, 250.6, "home", "classic", 111898, "silver space_grey"],
];
const IPAD_MODELS = Object.fromEntries(IPAD_FAMILIES.flatMap(([key,name,w,h,cut,profile,spec,colors])=>colors.split(" ").map(finish=>{
  const color = profile==="standard" ? ({blue:"#398db9",pink:"#e46d9a",yellow:"#efd044"}[finish]||IPAD_FRAME[finish]) : key==="air_5"&&finish==="blue"?"#739bb7":IPAD_FRAME[finish];
  return ["ipad_"+key+"_"+finish,{name:"iPad "+name,w,h,cut,profile,spec,finish,color,tablet:true,
    label:"iPad "+name+" — "+finish.replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase())}];
})));
const iphModel = c => Object.prototype.hasOwnProperty.call(IPH_MODELS,c?.model) ? IPH_MODELS[c.model] : Object.prototype.hasOwnProperty.call(IPAD_MODELS,c?.model) ? IPAD_MODELS[c.model] : null;
const iphBattery = st => {
  const raw=String(st?.state ?? "").trim(), unit=st?.attributes?.unit_of_measurement;
  return /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw) && (unit==null || unit==="%") && Number(raw)<=100 ? Number(raw) : null;
};
const iphState = (main, entity) => {
  if (!main) return "unavailable";
  if (!/^(sensor|input_select|select)\./.test(String(entity))) return "unknown";
  const bs = String(main.state).trim().toLowerCase().replace(/[_-]+/g," ");
  return bs==="charging"?"charging":bs==="full"?"charged":bs==="not charging"?"idle":bs==="unavailable"?"unavailable":"unknown";
};
// Straight-on physical front with diagram overlay (not a claim that the real display is illuminated).
// The device does not report its physical screen state, charger hardware, lock state or accessories.
const iphFront = p => {
  const w=p.w*.69,h=p.h*.69,x=60-w/2,y=70-h/2, r=w*.147;
  const border=p.cut==="notch"?2.7:(p.spec>=121029?1.85:2.25), sx=x+border, sy=y+border, sw=w-2*border, sh=h-2*border;
  const notch=p.cut==="notch" ? `<path d="M${60-sw*.25} ${sy}h${sw*.5}v2.6q0 2 -2 2h-${sw*.5-4}q-2 0 -2 -2z" fill="#08090b"/><path d="M57.3 ${sy+1.1}h5.4" stroke="#34383c" stroke-width=".6"/><circle cx="67.2" cy="${sy+2.4}" r=".9" fill="#293747"/>`
    : `<rect x="${60-sw*.19}" y="${sy+1.8}" width="${sw*.38}" height="4.3" rx="2.15" fill="#050608"/><circle cx="65.4" cy="${sy+3.95}" r=".82" fill="#293747"/>`;
  const side=(xx,yy,hh)=>`<rect x="${xx}" y="${y+h*yy}" width="1.05" height="${h*hh}" rx=".44" fill="${p.color}"/>`;
  return `<defs><linearGradient id="ID-iph-frame" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${p.color}"/><stop offset=".10" stop-color="#fff" stop-opacity=".65"/><stop offset=".24" stop-color="${p.color}"/><stop offset=".85" stop-color="${p.color}"/><stop offset="1" stop-color="#171a1d"/></linearGradient><linearGradient id="ID-iph-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#202932"/><stop offset=".38" stop-color="#11181e"/><stop offset="1" stop-color="#040609"/></linearGradient></defs>
  <g class="iph-native" data-finish="${p.finish}" data-body-width="${p.w}" data-body-height="${p.h}" data-cutout="${p.cut}">
    ${side(x-.65,.18,p.action ? .045 : .037)}${side(x-.65,.265,.067)}${side(x-.65,.345,.067)}${side(x+w-.4,.25,.115)}${p.camera?side(x+w-.15,.68,.085):""}
    <rect class="iph-body" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#ID-iph-frame)" stroke="${p.color}" stroke-width=".7"/>
    <rect x="${x+.72}" y="${y+.72}" width="${w-1.44}" height="${h-1.44}" rx="${r-.72}" fill="#07090b"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${Math.max(3,r-border)}" fill="url(#ID-iph-glass)"/>
    ${notch}
    <g class="iph-telemetry">
      <rect x="43" y="61" width="32" height="14" rx="3" fill="none" stroke="#afbeca" stroke-width="1.3"/>
      <rect x="76" y="65.5" width="2.5" height="5" rx="1" fill="#afbeca"/>
      <rect class="iph-meter" x="45" y="63" width="0" height="10" rx="1.6" fill="#43c07a"/>
      <path class="iph-charge" d="M61 45l-5 8h4l-1 5 6-9h-4z" fill="#65e8a0"/>
      <text class="iph-pct" x="60" y="88" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="600" fill="#e8eef3">—</text>
    </g>
    <rect x="50" y="${y+h-5}" width="20" height="1.3" rx=".65" fill="#81909c" opacity=".5"/>
  </g>`;
};

// Original orthographic tablet front. No stand, rear camera, cable, lock screen or power accessory.
const ipadFront = p => {
  const w=p.w*.40,h=p.h*.40,x=60-w/2,y=70-h/2,r=p.cut==="home"?3.7:p.profile==="mini"?4.4:5.1;
  const classic=p.cut==="home", b=classic?3.1:p.profile==="pro"?2.7:p.profile==="mini"?3.2:3.6;
  const edge=classic?8.7:b, sx=x+b, sy=y+edge, sw=w-2*b, sh=h-2*edge, cx=p.cut==="side"?x+w-b/2:60, cy=p.cut==="side"?70:y+edge/2;
  const button=(xx,yy,ww,hh)=>`<rect x="${xx}" y="${yy}" width="${ww}" height="${hh}" rx=".35" fill="${p.color}"/>`;
  return `<defs><linearGradient id="ID-ipad-metal"><stop stop-color="${p.color}"/><stop offset=".08" stop-color="#fff" stop-opacity=".55"/><stop offset=".22" stop-color="${p.color}"/><stop offset=".86" stop-color="${p.color}"/><stop offset="1" stop-color="#202429"/></linearGradient><linearGradient id="ID-ipad-glass" x2="1" y2="1"><stop stop-color="#252e38"/><stop offset=".42" stop-color="#151c25"/><stop offset=".43" stop-color="#10161f"/><stop offset="1" stop-color="#10151b"/></linearGradient></defs>
  <g class="iph-native ipad-native" data-finish="${p.finish}" data-body-width="${p.w}" data-body-height="${p.h}" data-cutout="${p.cut}" data-profile="${p.profile}">
    ${button(x+w*.78,y-.5,w*.12,1)}${button(x+w-.4,y+h*.16,1,h*.07)}${button(x+w-.4,y+h*.25,1,h*.07)}
    <rect class="ipad-body" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="${p.color}" stroke-width=".55" fill="url(#ID-ipad-metal)"/>
    <rect x="${x+.8}" y="${y+.8}" width="${w-1.6}" height="${h-1.6}" rx="${r-.8}" fill="#07090b"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${classic?.4:Math.max(1,r-b+.9)}" fill="url(#ID-ipad-glass)"/>
    <circle class="ipad-front-camera" cx="${cx}" cy="${cy}" r=".82" fill="#26313e"/><circle cx="${cx-.15}" cy="${cy-.17}" r=".28" fill="#69808d"/>
    ${classic?`<circle class="ipad-home" cx="60" cy="${y+h-edge/2}" r="2.6" fill="#0b0d10" stroke="${p.color}" stroke-width=".45"/>`:""}
    <g class="iph-telemetry">
      <rect x="43" y="61" width="32" height="14" rx="3" fill="none" stroke="#afbeca" stroke-width="1.3"/>
      <rect x="76" y="65.5" width="2.5" height="5" rx="1" fill="#afbeca"/>
      <rect class="iph-meter" x="45" y="63" width="0" height="10" rx="1.6" fill="#43c07a"/>
      <path class="iph-charge" d="M61 45l-5 8h4l-1 5 6-9h-4z" fill="#65e8a0"/>
      <text class="iph-pct" x="60" y="88" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="600" fill="#e8eef3">—</text>
    </g>
  </g>`;
};
SVG.phone_charger = (c) => {
  const native = iphModel(c); if (native) return native.tablet ? ipadFront(native) : iphFront(native);
  const model = c && ["ipad", "apple_watch"].includes(c.model) ? c.model : "iphone";
  const defs = `<defs>${DEFS}${PHN_DEFS}</defs>`;
  if (model === "ipad") return `${defs}
${phnPad(60, 112, 32, 7.5, 5)}
<path d="M55 113 L59 66 L66 66 L65 113 Z" fill="url(#ID-phnstand)"/><path d="M59 66 L66 66 L65.5 72 L59.5 72 Z" fill="#4b525a"/>
<g>
  <rect x="25" y="14" width="70" height="90" rx="8.5" fill="url(#ID-phnalu)"/>
  <rect x="25.8" y="14.8" width="68.4" height="88.4" rx="7.8" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/>
  <rect x="26.6" y="15.6" width="66.8" height="86.8" rx="7.2" fill="#08090b"/>
  <rect x="30" y="19" width="60" height="80" rx="4.5" fill="#0d1116"/>
  <rect class="phn-scr" x="30" y="19" width="60" height="80" rx="4.5" fill="url(#ID-phnwall)"/>
  <circle cx="60" cy="17.3" r="1" fill="#141b24"/><circle cx="60" cy="17.3" r=".4" fill="#2c4a66"/>
  <rect x="79" y="13.3" width="9" height="1.2" rx=".6" fill="#8c939a"/>
  <rect x="94.9" y="24" width="1.2" height="7" rx=".6" fill="#8c939a"/><rect x="94.9" y="33" width="1.2" height="7" rx=".6" fill="#8c939a"/>
  ${phnUi(PHN_LAYOUT.phone)}
  <rect x="30" y="19" width="60" height="80" rx="4.5" fill="url(#ID-phnglass)" pointer-events="none"/>
</g>`;
  if (model === "apple_watch") return `${defs}
${phnPad(60, 113, 28, 6.5, 5)}
<rect x="53" y="76" width="14" height="38" rx="4" fill="url(#ID-phnstand)"/>
<circle cx="60" cy="62" r="13" fill="#f1f2f4"/><circle cx="60" cy="62" r="11" fill="#e2e4e7"/>
<rect x="44" y="10" width="32" height="34" rx="10" fill="url(#ID-phnband)"/>
${[18, 25, 32].map((y) => `<circle cx="60" cy="${y}" r="1.3" fill="#15181b"/>`).join("")}
<rect x="44" y="80" width="32" height="34" rx="10" fill="url(#ID-phnband)"/>
<rect x="44" y="96" width="32" height="5" rx="2" fill="#2a2f35" stroke="#3d444b" stroke-width=".6"/>
<rect x="46" y="38" width="28" height="6" fill="#1c2024"/><rect x="46" y="80" width="28" height="6" fill="#1c2024"/>
<rect x="36.5" y="37.5" width="47" height="49" rx="13.5" fill="url(#ID-phnalu)"/>
<rect x="37.3" y="38.3" width="45.4" height="47.4" rx="12.8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".5"/>
<rect x="38.8" y="39.8" width="42.4" height="44.4" rx="11.6" fill="#050607"/>
<rect x="42" y="44" width="36" height="36" rx="9" fill="#0d1116"/>
<rect class="phn-scr" x="42" y="44" width="36" height="36" rx="9" fill="url(#ID-phnwall)"/>
<rect x="83" y="49" width="5" height="10" rx="2" fill="url(#ID-phnalu)" stroke="#7b828a" stroke-width=".4"/>
${[50.8, 52.6, 54.4, 56.2, 58].map((y) => `<line x1="83.6" y1="${y}" x2="87.4" y2="${y}" stroke="#7d848b" stroke-width=".35"/>`).join("")}
<circle cx="87.2" cy="54" r=".7" fill="#e5484d"/>
<rect x="83" y="64" width="2.6" height="11" rx="1.2" fill="#a7adb4"/>
${phnUi(PHN_LAYOUT.watch)}
<rect x="38.8" y="39.8" width="42.4" height="44.4" rx="11.6" fill="url(#ID-phnglass)" pointer-events="none"/>`;
  return `${defs}
${phnPad(60, 114, 34, 7.5, 5)}
<g>
  <path d="M42 30 Q42 26 46 26 L80 26 Q84 26 84 30 L86 112 L40 112 Z" fill="url(#ID-phnstand)"/>
  <circle cx="63" cy="64" r="11" fill="none" stroke="#4a5158" stroke-width="1"/>
</g>
<g>
  <rect x="32.4" y="38" width="1.8" height="7" rx=".9" fill="#a1a7ae"/><rect x="32.4" y="49" width="1.8" height="11" rx=".9" fill="#a1a7ae"/><rect x="32.4" y="62" width="1.8" height="11" rx=".9" fill="#a1a7ae"/>
  <rect x="85.8" y="46" width="1.8" height="16" rx=".9" fill="#a1a7ae"/>
  <rect x="34" y="18" width="52" height="92" rx="10" fill="url(#ID-phnti)"/>
  <rect x="34.8" y="18.8" width="50.4" height="90.4" rx="9.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".5"/>
  <rect x="35.4" y="19.4" width="49.2" height="89.2" rx="8.8" fill="#060708"/>
  <rect x="37" y="22" width="46" height="84" rx="7.5" fill="#0d1116"/>
  <rect class="phn-scr" x="37" y="22" width="46" height="84" rx="7.5" fill="url(#ID-phnwall)"/>
  <rect x="52" y="24.4" width="16" height="4.6" rx="2.3" fill="#000"/><circle cx="64.6" cy="26.7" r="1" fill="#14202c"/><circle cx="64.6" cy="26.7" r=".4" fill="#2f5577"/>
  ${phnUi(PHN_LAYOUT.phone)}
  <rect x="37" y="22" width="46" height="84" rx="7.5" fill="url(#ID-phnglass)" pointer-events="none"/>
</g>
<path d="M36 108 Q36 104 40 104 L82 104 Q86 104 86 108 L86 112 L36 112 Z" fill="url(#ID-phnstand)"/>
<rect x="38" y="104.6" width="46" height="1" rx=".5" fill="#fff" opacity=".12"/>`;
};
