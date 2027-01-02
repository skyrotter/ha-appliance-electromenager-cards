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
function lgExactTvModel(c) {
  return c && typeof c.model==="string" && Object.hasOwn(LG_WEBOS_TV,c.model) && LG_WEBOS_TV[c.model];
}
function readOnlyTvModel(c) { return lgExactTvModel(c) || hisenseTvModel(c) || x90Model(c) || vieraPowerModel(c); }

function lgExactFront(c,[w,h,d,total,span,base]) {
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
