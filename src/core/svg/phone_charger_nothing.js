// Original orthographic Nothing phone fronts: UK marketed models, source-backed dimensions,
// front camera positioning and approximate visible factory finish rails.
// No rear Glyph lighting, dock, lock state or physical screen state is represented.
const NOTHING_FAMILIES=[
  ["1", "(1)", 75.8, 159.2, 6.55, 1080, 2400, 7.5, "left", false, "black white"],
  ["2", "(2)", 76.4, 162.1, 6.7, 1080, 2412, 7.3, "centre", false, "dark_grey white"],
  ["2a", "(2a)", 76.32, 161.74, 6.7, 1084, 2412, 7.2, "centre", false, "black white milk special_edition"],
  ["2a_plus", "(2a) Plus", 76.32, 161.74, 6.7, 1084, 2412, 7.2, "centre", false, "black grey community_edition_green"],
  ["3", "(3)", 75.59, 160.6, 6.67, 1260, 2800, 7.2, "centre", true, "black white"],
  ["3a", "(3a)", 77.5, 163.52, 6.77, 1084, 2392, 7.8, "centre", true, "black white blue community_edition_2025"],
  ["3a_pro", "(3a) Pro", 77.5, 163.52, 6.77, 1084, 2392, 7.8, "centre", true, "black grey"],
  ["3a_lite", "(3a) Lite", 78.08, 164.1, 6.77, 1084, 2392, 7.8, "centre", true, "black white"],
  ["4a", "(4a)", 77.5, 163.9, 6.78, 1224, 2720, 7.8, "centre", true, "white black blue pink"],
  ["4a_pro", "(4a) Pro", 76.6, 163.6, 6.83, 1260, 2800, 7.4, "centre", true, "silver black pink"],
  ["4b", "(4b)", 78.2, 164.4, 6.77, 1080, 2344, 7.8, "centre", true, "white black blue"],
];
const NOTHING_FRAME={black:"#303339",white:"#dedfdf",dark_grey:"#6b6f74",grey:"#9ca0a5",milk:"#f0eade",blue:"#91b7d4",pink:"#d8a9bd",silver:"#ced1d4",special_edition:"#e6e6e2",community_edition_green:"#c3d7c9",community_edition_2025:"#e4e4de"};
const NOTHING_NAMES={special_edition:"Special Edition",community_edition_green:"Community Edition (2024)",community_edition_2025:"Community Edition (2025)"};
const NOTHING_MODELS=Object.fromEntries(NOTHING_FAMILIES.flatMap(([id,name,w,h,diag,sw,sh,round,hole,essential,colors])=>colors.split(" ").map(finish=>["nothing_phone_"+id+"_"+finish,{id,name:"Nothing Phone "+name,w,h,diag:diag*25.4,sw,sh,round,hole,essential,finish,color:NOTHING_FRAME[finish],label:"Nothing Phone "+name+" — "+(NOTHING_NAMES[finish]||finish.replace(/_/g," ").replace(/\b\w/g,x=>x.toUpperCase()))} ])));
const nothingModel=c=>Object.hasOwn(NOTHING_MODELS,c?.model)?NOTHING_MODELS[c.model]:null;
const nothingFront=p=>{
 const w=p.w*.69,h=p.h*.69,x=60-w/2,y=70-h/2,r=p.round*.69;
 const d=Math.hypot(p.sw,p.sh),sw=Math.min(w-2.7,p.diag*p.sw/d*.69),sh=Math.min(h-2.7,p.diag*p.sh/d*.69);
 const sx=60-sw/2,sy=y+(h-sh)/2,sr=Math.max(2,r-(w-sw)/2);
 const cx=p.hole==="left"?sx+4.6:60,cy=sy+3.3;
 const btn=(xx,yy,hh,c=p.color)=>`<rect x="${xx}" y="${y+h*yy}" width=".95" height="${h*hh}" rx=".42" fill="${c}"/>`;
 return `<defs>
 <linearGradient id="ID-nothing-frame" x1="0" x2="1"><stop stop-color="${p.color}"/><stop offset=".09" stop-color="#f4f4f4" stop-opacity=".62"/><stop offset=".23" stop-color="${p.color}"/><stop offset=".86" stop-color="${p.color}"/><stop offset="1" stop-color="#171b21"/></linearGradient>
 <linearGradient id="ID-nothing-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#28313d"/><stop offset=".39" stop-color="#19222c"/><stop offset=".40" stop-color="#151d26"/><stop offset="1" stop-color="#090c11"/></linearGradient>
 </defs><g class="iph-native nothing-native" data-profile="${p.id}" data-finish="${p.finish}" data-camera="${p.hole}" data-body-width="${p.w}" data-body-height="${p.h}">
 ${btn(x-.6,.225,.063)}${btn(x-.6,.303,.063)}${btn(x+w-.22,.235,.107)}${p.essential?btn(x+w-.22,.38,.055,p.finish==="community_edition_2025"?"#ec3b91":p.color):""}
 <rect class="nothing-body" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="${p.color}" stroke-width=".65" fill="url(#ID-nothing-frame)"/>
 <rect x="${x+.8}" y="${y+.8}" width="${w-1.6}" height="${h-1.6}" rx="${Math.max(1,r-.8)}" fill="#05070a"/>
 <rect class="nothing-display" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#ID-nothing-glass)" stroke="#25313b" stroke-width=".17"/>
 <circle class="nothing-camera" cx="${cx}" cy="${cy}" r="1.4" fill="#06080b" stroke="#28313b" stroke-width=".22"/><circle cx="${cx}" cy="${cy}" r=".48" fill="#344b5c"/>
 <g class="iph-telemetry">
 <rect x="43" y="61" width="32" height="14" rx="3" fill="none" stroke="#afbeca" stroke-width="1.3"/><rect x="76" y="65.5" width="2.5" height="5" rx="1" fill="#afbeca"/>
 <rect class="iph-meter" x="45" y="63" width="0" height="10" rx="1.6" fill="#43c07a"/>
 <path class="iph-charge" d="M61 45l-5 8h4l-1 5 6-9h-4z" fill="#65e8a0"/>
 <text class="iph-pct" x="60" y="88" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="600" fill="#e8eef3">—</text>
 </g></g>`;
};
const NOTHING_PREV=SVG.phone_charger;
SVG.phone_charger=c=>nothingModel(c)?nothingFront(nothingModel(c)):NOTHING_PREV(c);
