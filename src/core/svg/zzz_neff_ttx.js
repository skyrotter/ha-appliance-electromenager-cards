// German NEFF N90 Twist Pad hobs, viewed perpendicular to the glass with
// the controls facing the viewer. All printed marks are static.
const NEFF_TTX = new Map([
  ["neff_t66ttx4l0",{sku:"T66TTX4L0",width:610,banks:2}],
  ["neff_t69ttx4l0",{sku:"T69TTX4L0",width:930,banks:3}]
]);
function localControlHobConfig(c){
  const fields=["type","model","name","language","layout","animations","controls_size","transparent",
    "illustration_size","illustration_background","illustration_only","illustration_position",
    "title_layout","title_size","show_state","show_tiles","grid_options","labels","entity","online"];
  return Object.fromEntries(fields.filter(k=>Object.hasOwn(c,k)).map(k=>[k,c[k]]));
}

function ttxFront(model){
  const {sku,width,banks}=NEFF_TTX.get(model);
  const scale=112/width;
  const bank=(i)=>{
    const x=24+i*310;
    return `<g class="ttx-bank" transform="translate(${x} 37)" stroke="#a3a6a9">
      ${Array.from({length:5},(_,j)=>`<path d="M0 ${j*95}h252" stroke-dasharray="3 4" stroke-width="2.9"/>`).join("")}
      ${Array.from({length:4},(_,j)=>`<circle cx="126" cy="${47.5+j*95}" r="2.5" fill="#aaa"/>`).join("")}
    </g>`;
  };
  return `<defs>
    <linearGradient id="ID-ttx-black" x2=".85" y2=".35">
      <stop stop-color="#121315"/><stop offset=".6" stop-color="#292a2c"/><stop offset="1" stop-color="#191a1c"/>
    </linearGradient>
    <linearGradient id="ID-ttx-steel" x2=".8" y2="1">
      <stop stop-color="#85878b"/><stop offset=".45" stop-color="#eeedeb"/><stop offset="1" stop-color="#929397"/>
    </linearGradient>
  </defs>
  <g class="ttx-hob" data-model="${sku}" data-width="${width}" data-view="top" role="img" aria-label="NEFF ${sku}">
    <g transform="translate(4 ${65-263.5*scale}) scale(${scale})">
      <rect width="${width}" height="527" rx="3" fill="url(#ID-ttx-steel)"/>
      <rect x="10" width="${width-20}" height="527" fill="url(#ID-ttx-black)"/>
      ${Array.from({length:banks},(_,i)=>bank(i)).join("")}
      <text x="54" y="496" fill="#d1d1cf" font-size="17" font-weight="bold">NEFF</text>
      <g transform="translate(${width/2} 462)">
        <circle cy="3" r="30" fill="#0e0e10"/>
        <circle r="28" fill="url(#ID-ttx-steel)" stroke="#bbbbbd" stroke-width="2"/>
        <path d="M-44 -17h5v7m-5 27h5v-7M44 -17h-5v7m5 27h-5v-7" stroke="#afb1b5" stroke-width="2" fill="none"/>
        <path d="M-156 26h73m165 0h73" stroke="#96969a" stroke-width="5" stroke-dasharray="6 13"/>
      </g>
    </g>
    <path class="ttx-local" d="M39 ${75+263.5*scale}h42" stroke="#319fc7" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 5"/>
  </g>`;
}
const beforeTtx=SVG.hob;
SVG.hob=c=>NEFF_TTX.has(c?.model)?ttxFront(c.model):beforeTtx(c);
