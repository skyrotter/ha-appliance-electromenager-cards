// Bosch UK exact connected laundry model/finish fronts. No implied drum motion,
// heat, contents or cycle phase; the animated cue is only an operation indicator.
const BOSCH_LAUNDRY = Object.freeze({
  bosch_wgb256a2gb: ["washer", "WGB256A2GB", "white", "8washer", 845],
  bosch_wgb264a1gb: ["washer", "WGB264A1GB", "white", "8washer", 845],
  bosch_wgb264a2gb: ["washer", "WGB264A2GB", "white", "8washer", 845],
  bosch_wgh254a0gb: ["washer", "WGH254A0GB", "white", "6washer", 845],
  bosch_wgh254argb: ["washer", "WGH254ARGB", "cast_iron_grey", "6washer", 845],
  bosch_wgj25400gb: ["washer", "WGJ25400GB", "white", "6white", 845],
  bosch_wnc25410gb: ["washer_dryer", "WNC25410GB", "white", "combo", 848],
  bosch_wnc254argb: ["washer_dryer", "WNC254ARGB", "cast_iron_grey", "combo", 848],
  bosch_wqb246c9gb: ["dryer", "WQB246C9GB", "white", "8dryer", 842],
  bosch_wqh246d9gb: ["dryer", "WQH246D9GB", "white", "6dryer", 842],
  bosch_wqh246drgb: ["dryer", "WQH246DRGB", "cast_iron_grey", "6dryer", 842],
  bosch_wrb247c9gb: ["dryer", "WRB247C9GB", "white", "8plain", 842],
});
const boschLaundryModel = (kind,c) => {
  const key=String(c.model||"");
  return Object.prototype.hasOwnProperty.call(BOSCH_LAUNDRY,key) && BOSCH_LAUNDRY[key][0]===kind ? BOSCH_LAUNDRY[key] : null;
};
function boschLaundryOptions(kind) {
  return Object.entries(BOSCH_LAUNDRY).filter(([,m])=>m[0]===kind).map(([value,m])=>({value,label:`Bosch ${m[1]}, ${m[2]==="white"?"White":"Cast iron grey"}`}));
}
function boschLaundryFront(m) {
  const [kind,sku,finish,face,height]=m, grey=finish!=="white", dryer=kind==="dryer", combo=face==="combo", whitePanel=face==="6white", series8=face.startsWith("8"), darkGlass=series8 || dryer&&grey, vent=dryer&&face!=="8plain";
  const edge=grey?"#858589":"#a6acb2", bodyHi=grey?"#8b8c8e":"#fefefe", bodyLo=grey?"#53565a":"#e6e8eb";
  const cx=60,cy=68,r=series8?36.5:combo?35.5:34, windowR=darkGlass?r-4:r-10.5, rim=whitePanel||grey||combo?"#b6bbc0":"#262b31", bottom=8+86*height/598;
  const panelTop=whitePanel?"#f7f8fa":"#30343a", panelBot=whitePanel?"#d8dce0":"#14171d", knob=whitePanel?"#c0c6cc":grey?"#ccd0d2":"#767b81";
  return `<defs>${DEFS}
    <linearGradient id="ID-bo-body" x2="0" y2="1"><stop stop-color="${bodyHi}"/><stop offset=".48" stop-color="${grey?"#737578":"#f4f5f6"}"/><stop offset="1" stop-color="${bodyLo}"/></linearGradient>
    <linearGradient id="ID-bo-panel" x2=".9" y2="1"><stop stop-color="${panelTop}"/><stop offset="1" stop-color="${panelBot}"/></linearGradient>
    <radialGradient id="ID-bo-ring" cx=".3" cy=".21" r=".92"><stop stop-color="#777d84"/><stop offset=".23" stop-color="#32363b"/><stop offset=".92" stop-color="#080b10"/><stop offset="1" stop-color="#40454c"/></radialGradient>
    <radialGradient id="ID-bo-glass" cx=".32" cy=".2" r=".75"><stop stop-color="${darkGlass?"#484d51":"#dce2e5"}"/><stop offset=".57" stop-color="${darkGlass?"#22272c":"#8f979e"}"/><stop offset="1" stop-color="#20262b"/></radialGradient>
    <linearGradient id="ID-bo-reflect" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity=".37"/><stop offset=".48" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <g class="bosch-laundry" data-bosch-view="front" data-bosch-model="${sku}" data-bosch-finish="${finish}" data-bosch-face="${face}">
    <ellipse cx="60" cy="${bottom+2}" rx="47" ry="3" fill="#000" opacity=".16"/>
    <rect x="17" y="8" width="86" height="${bottom-8}" rx="1.7" fill="url(#ID-bo-body)" stroke="${edge}" stroke-width=".8"/>
    <rect x="20" y="10" width="80" height="16" rx="1.2" fill="url(#ID-bo-panel)" stroke="${edge}" stroke-width=".55"/>
    <rect x="20.6" y="10.7" width="27" height="13.6" rx="1.5" fill="${whitePanel?"#ecedef":"#25282d"}"/>
    <rect x="24" y="15" width="17" height="1.8" rx=".9" fill="${whitePanel?"#737980":"#a0a5ab"}"/>
    <path d="M22 23h22" stroke="#080b10" opacity=".45" stroke-width="1.1"/>
    <text x="23" y="13.8" fill="${whitePanel?"#383c41":"#d2d5d7"}" font-size="2.8" font-weight="700">BOSCH</text>
    <circle cx="56" cy="18" r="5.5" fill="${knob}" stroke="${edge}" stroke-width=".7"/>
    <circle cx="56" cy="18" r="${series8?4.3:3.6}" fill="${whitePanel?"#f4f5f6":"#252b30"}" stroke="#7f858a" stroke-width=".55"/>
    <path d="M56 15.7v-1.8" stroke="#e0e5e8" stroke-width=".65" stroke-linecap="round"/>
    ${[0,1,2,3,4,5].map(i=>`<path d="M${48+i*2.8} 12h1.3M${48+i*2.8} 24h1.3" stroke="${whitePanel?"#858a8f":"#73777e"}" stroke-width=".4"/>`).join("")}
    <rect x="68" y="12.1" width="30.4" height="11.5" rx=".7" fill="#0a1014" stroke="#575e64" stroke-width=".45"/>
    <text class="bo-lcd" x="82.6" y="18.9" fill="#92aabd" text-anchor="middle" font-size="4.8" font-family="monospace">—</text>
    <circle class="bo-activity" cx="94.9" cy="21.1" r="1.6" fill="#4d646e"/>
    <path d="M71 21h2m2 0h2m2 0h2m2 0h2m2 0h2" stroke="#809099" stroke-width=".55" opacity=".75"/>
    <path d="M17 27h86" stroke="${edge}" stroke-width=".6"/><path class="bo-overlay" d="M69 25h27" fill="none" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="${r+1}" fill="${rim}" stroke="${edge}" stroke-width=".65"/>
    <circle cx="${cx}" cy="${cy}" r="${r-1.2}" fill="url(#ID-bo-ring)" stroke="#22282e" stroke-width=".65"/>
    <circle cx="${cx}" cy="${cy}" r="${windowR}" fill="url(#ID-bo-glass)" stroke="#151b22" stroke-width=".9"/>
    <g opacity="${darkGlass?.16:.71}" fill="none" stroke="#e2e6e8" stroke-width=".7">
      ${[0,120,240].map(a=>`<path d="M60 68q7 -5 8 -${windowR-6} q-4 -3 -8 0" transform="rotate(${a} 60 68)"/>`).join("")}
      <circle cx="60" cy="68" r="4.5" stroke="#c3cbd0" stroke-width="1.7"/>
      ${dryer?Array.from({length:20},(_,i)=>`<circle cx="${60+(windowR-5)*Math.cos(i*Math.PI/10)}" cy="${68+(windowR-5)*Math.sin(i*Math.PI/10)}" r=".72"/>`).join(""):""}
    </g>
    <path d="M${cx-windowR*.9} ${cy-windowR*.22}q${windowR*.85} -${windowR*1.1} ${windowR*1.75} -${windowR*.5}q-${windowR*.5} -${windowR*.09} -${windowR*1.75} ${windowR*.5}z" fill="url(#ID-bo-reflect)"/>
    ${combo?'<rect x="78" y="67" width="15.2" height="2.2" rx=".7" fill="#bec3c7" stroke="#777d84" stroke-width=".35"/><path d="M17 102q19 -3 28 5t29 1q14 -9 29 -6" stroke="#9a9fa3" fill="none" stroke-width=".7"/>':""}
    ${!combo&&!dryer?'<circle cx="88" cy="117" r="10.2" fill="none" stroke="'+edge+'" stroke-width=".6"/><rect x="86.6" y="107.1" width="2.8" height="1.2" rx=".25" fill="#62686d"/>':""}
    ${vent?`<path d="M17 107h86" stroke="${edge}" stroke-width=".65"/><circle cx="88" cy="117" r="10.2" fill="${grey?"#4c4e50":"#d4d8db"}" stroke="${edge}" stroke-width=".5"/>${Array.from({length:45},(_,i)=>{const a=i*2.399963,r=Math.sqrt(i/45)*9.2;return `<circle cx="${88+r*Math.cos(a)}" cy="${117+r*Math.sin(a)}" r=".65" fill="#34393e"/>`}).join("")}`:""}
    </g>`;
}
