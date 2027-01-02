// Exact webOS sets. Panel W/H/D and assembled height in mm, approximate
// support span as a fraction of panel width. See docs/cards/lg-webos-exact.md.
const LG_WEBOS_TV = Object.freeze({
  lg_oled55c8pla: [1228,707,47,757,.69,"scoop"],
  lg_oled65c9pla: [1449,830,46.9,862,.689,"wedge"],
  lg_43un7000pub: [975,574,80.3,627,.87,"feet"],
  lg_65nano917na: [1456,840,70.5,910,.6,"arc"],
  lg_65qned916qe: [1444,834,29.5,902,.576,"silver"],
  lg_55uj6307: [1249,730,83.4,785,.90,"feet"],
  lg_43uq70006lb: [967,567,88.1,616,.788,"feet"],
  lg_55uh605v: [1240,722,57,778,.80,"fork"]
});
// LG UK C54LA. Width, bare height, installed height, support span and optional raised height in mm.
const LG_C54LA=Object.freeze({
  lg_oled42c54la:[932,540,577,718],
  lg_oled48c54la:[1071,618,675,470],
  lg_oled55c54la:[1222,703,757,470],
  lg_oled65c54la:[1441,826,880,470],
  lg_oled77c54la:[1711,982,1035,520],
  lg_oled83c54la:[1842,1055,1096,460,1144]
});
// UK C44LA uses a different 48-inch cabinet and a fixed low 83-inch plinth.
const LG_C44LA=Object.freeze({
  lg_oled42c44la:[932,540,577,718],
  lg_oled48c44la:[1071,620,675,470],
  lg_oled55c44la:[1222,703,757,470],
  lg_oled65c44la:[1441,826,880,470],
  lg_oled77c44la:[1711,982,1035,520],
  lg_oled83c44la:[1851,1062,1092,1199]
});
// LG US G4 dimensions in inches. Only ratios enter the SVG.
// SUB includes a two-position stand. WUA defaults to the supplied wall mount.
const LG_G4_US=Object.freeze({
  lg_oled55g4sub:[48.1,27.7,29.2,19.1,30.9],
  lg_oled65g4sub:[56.7,32.5,34,19.1,36],
  lg_oled77g4wua:[67.4,38.7,40.9,19.7],
  lg_oled83g4wua:[72.7,41.6,43.9,19.7],
  lg_oled97g4wua:[84.8,48.8,48.8,0]
});
// UK NanoCell, mm. Width, panel height, fitted height, wide and optional narrow spans.
const LG_NANO90A6B=Object.freeze({
  lg_43nano90a6b:[968,565,633,845],
  lg_50nano90a6b:[1123,652,720,941],
  lg_55nano90a6b:[1236,716,783,1074],
  lg_65nano90a6b:[1456,840,904,1167,425],
  lg_75nano90a6b:[1677,965,1032,1349,524]
});
const LG_WEBOS_PROFILES=Object.freeze({...LG_C54LA,...LG_C44LA,...LG_G4_US,...LG_NANO90A6B});
const lgWebosProfile=c=>Object.hasOwn(LG_WEBOS_PROFILES,c?.model)?LG_WEBOS_PROFILES[c.model]:null;
function lgWebosFront(c,[w,h,total,span,option]){
  const nano=Object.hasOwn(LG_NANO90A6B,c.model);
  const raised=nano?null:option,narrow=nano?option:null;
  const g4=Object.hasOwn(LG_G4_US,c.model),wallKit=g4&&c.model.endsWith("wua");
  const c4=Object.hasOwn(LG_C44LA,c.model);
  const feet=c.model==="lg_oled42c54la"||c.model==="lg_oled42c44la";
  const mount=(wallKit&&(!span||c.style!=="stand"))||["wall","mural"].includes(c.style)?"wall":nano?(narrow&&c.style==="feet_narrow"?"feet_narrow":"feet"):feet?"feet":raised&&c.style==="lg_raised"?"lg_raised":"stand";
  const scale=112/w,H=h*scale,rise=((mount==="lg_raised"?raised:total)-h)*scale,half=(mount==="feet_narrow"?narrow:span)*scale/2;
  const support=nano
    ? [-1,1].map(side=>`<g transform="scale(${side} 1) translate(${half} 0)">
        <rect x="${-rise*.32}" width="${rise*.32}" height="${rise}" fill="#25252a"/>
        <path d="M-.24 0V${rise-.28}" stroke="#56565a" stroke-width=".22"/>
      </g>`).join("")
    :g4
    ? wallKit
      ? `<rect x="${-half*.94}" width="${half*1.88}" height="${rise}" fill="#33363b"/>
         <path d="M-${half} ${rise}l.6 -1.45H${half-.6}L${half} ${rise}Z" fill="url(#ID-g4-alloy)"/>`
      : `<rect x="-2.5" width="5" height="${rise}" fill="#34353a"/>
         <path d="M-${half} ${rise}l1.8 -1.75H${half-1.8}L${half} ${rise}Z" fill="#353439"/>
         <path d="M-${half} ${rise-.26}H${half}" stroke="#76757a" stroke-width=".32"/>`
    :c4&&feet
    ? [-1,1].map(side=>`<path transform="scale(${side} 1)" d="M${half-4.2} 0H${half-2.7}L${half} ${rise-.65}V${rise}L${half-4.2} 1.3Z"/>`).join("")
    :c4&&w===1851
    ? `<path d="M-${half} 0H${half}L${half-1.8} ${rise}H${1.8-half}Z"/>`
    :c4
    ? `<path d="M-${half} 0H${half}V${rise}H-${half}Z"/><path d="M-${half} ${rise-.45}H${half}" stroke="#343234" stroke-width=".48"/>`
    :feet?`<rect x="${-half}" width="1.1" height="${rise}"/><rect x="${half-1.1}" width="1.1" height="${rise}"/>`
    :`<rect x="${-half*.77}" width="${half*1.54}" height="${rise}" fill="#25282c"/>
      <path d="M-${half} ${rise}l.55 -${Math.min(3,rise)}H${half-.55}L${half} ${rise}Z"/>`;
  return `<defs>
   <linearGradient id="ID-c5-metal"><stop stop-color="#3b3b40"/><stop offset=".48" stop-color="#73757e"/><stop offset="1" stop-color="#404045"/></linearGradient>
   ${c4?`<linearGradient id="ID-c4-metal"><stop stop-color="#272627"/><stop offset=".54" stop-color="#625d5b"/><stop offset="1" stop-color="#292728"/></linearGradient>`:""}
   ${wallKit&&mount==="stand"?`<linearGradient id="ID-g4-alloy"><stop stop-color="#77787d"/><stop offset=".53" stop-color="#d1d3d9"/><stop offset="1" stop-color="#83848c"/></linearGradient>`:""}
   <linearGradient id="ID-c5-pane" x2=".85" y2=".55"><stop stop-color="#172433"/><stop offset=".5" stop-color="#254558"/><stop offset="1" stop-color="#0d1d2a"/></linearGradient>
  </defs>
  <g class="lgfit lg-exact c5${nano?" lg-nano":g4?" lg-g4":c4?" lg-c4":""}" data-model="${c.model}" data-view="front" data-mount="${mount}">
   <title>LG ${nano?"NanoCell":"OLED evo"} ${c.model.slice(3).toUpperCase()}</title>
   <g transform="translate(60 34)">
    ${mount==="wall"?"":`<g class="c5-base" transform="translate(0 ${H})" fill="url(#ID-${c4?"c4":"c5"}-metal)">${support}</g>`}
    <rect x="-56" width="112" height="${H}" rx=".35" fill="#17181b" stroke="${g4?"#909194":"#47484e"}" stroke-width="${g4?".42":".26"}"/>
    <rect x="-55.55" y=".45" width="111.1" height="${H-1.3}" fill="#080a0e"/>
    <g class="c5-active">
      <rect x="-55.55" y=".45" width="111.1" height="${H-1.3}" fill="url(#ID-c5-pane)"/>
      <g transform="translate(0 ${H/2})" stroke="#b3e6f4" fill="none" stroke-linecap="round">
        <circle class="c5-ring" r="9" stroke-width=".8"/>
        <path class="c5-power" d="M-3 -4a5 5 0 1 0 6 0M0 -6V0" stroke-width="1.3"/>
        <path class="c5-play" d="M-3 -5L5 0L-3 5Z" fill="#b3e6f4"/>
        <path class="c5-pause" d="M-2 -4V4M2 -4V4" stroke-width="2.1"/>
      </g>
    </g>
    <path d="M-55 1H9L-32 ${H-1}H-55Z" fill="#ebf6ff" opacity=".028"/>
    <path d="M-2 ${H-.32}h4" stroke="#494a51" stroke-width=".46"/>
   </g>
  </g>`;
}
function lgExactTvModel(c) {
  if(lgWebosProfile(c))return LG_WEBOS_PROFILES[c.model];
  return c && typeof c.model==="string" && Object.hasOwn(LG_WEBOS_TV,c.model) && LG_WEBOS_TV[c.model];
}
function readOnlyTvModel(c) { return lgExactTvModel(c) || hisenseTvModel(c) || x90Model(c) || vieraPowerModel(c); }

function lgExactFront(c,[w,h,d,total,span,base]) {
  if(lgWebosProfile(c))return lgWebosFront(c,LG_WEBOS_PROFILES[c.model]);
  const angled=c.style==="angle", wall=["wall","mural"].includes(c.style);
  const H=112*h/w, rise=112*(total-h)/w, arm=56*span, depth=36*d/w;
  const edge=base==="silver"?"#b3bac2":"#42464a";
  const inset=["feet","fork"].includes(base)?1.4:.55;
  let support="";
  if (!wall) {
    if (base==="feet" || base==="fork") {
      support=[-1,1].map(sign=>`<g transform="scale(${sign} 1)">
        <path d="M${arm-7} -1 h3 l4 ${rise+1} h-2Z" fill="#22272c"/>
        <path d="M${arm-5} 0 l${base==="fork"?-4:-1.4} ${rise}" stroke="#45494c" stroke-width="1.25"/>
        </g>`).join("");
    } else if (base==="silver" || base==="arc") {
      support=`<rect x="-6" y="-1" width="12" height="${rise}" fill="url(#ID-rail)"/>
        <path d="M-${arm} 2 Q0 ${2*rise-2} ${arm} 2 Q0 ${2*rise-6} -${arm} 2" fill="${edge}" stroke="${edge}" stroke-width=".6"/>`;
    } else {
      support=`<path d="M-${arm-2} -1 H${arm-2} L${arm} ${rise} H-${arm}Z" fill="url(#ID-rail)" stroke="#35393d" stroke-width=".4"/>
        ${base==="scoop"?`<path d="M-${arm-2} 0 Q0 ${rise*1.55} ${arm-2} 0" fill="#20252b"/>`:""}`;
    }
  }
  return `<defs>${DEFS}
    <linearGradient id="ID-rail" x2="0" y2="1"><stop stop-color="#25292f"/><stop offset=".8" stop-color="${base==="scoop"||base==="silver"?"#b3b8be":"#666c72"}"/><stop offset="1" stop-color="#454a50"/></linearGradient>
    <linearGradient id="ID-glass" x2=".95" y2=".6"><stop stop-color="#37424c"/><stop offset=".52" stop-color="#10171f"/><stop offset="1" stop-color="#20262e"/></linearGradient>
    </defs>
    <g class="lgfit lg-exact" data-model="${esc(c.model)}" data-view="${angled?"angle":"front"}">
      <g transform="${angled?"matrix(.90 .065 0 1 60 30)":"translate(60 34)"}">
        ${wall?"":`<ellipse cy="${H+rise+.7}" rx="${arm+3}" ry="1.3" fill="#000" opacity=".13"/>`}
        <g transform="translate(0 ${H})">${support}</g>
        ${angled?`<path d="M56 0 l${depth} -1 v${H} l-${depth} 1Z" fill="#454a50"/>`:""}
        <rect x="-56" width="112" height="${H}" rx=".6" fill="#101214" stroke="${edge}" stroke-width=".42"/>
        <rect x="${-56+inset}" y="${inset}" width="${112-2*inset}" height="${H-2*inset-.6}" fill="url(#ID-glass)"/>
        <path d="M-54 2 H14 L-32 ${H-3} H-54Z" fill="#d6edff" opacity=".036"/>
        <path d="M-55 ${H-.38} h110" stroke="${edge}" stroke-width=".45"/>
      </g>
    </g>`;
}
