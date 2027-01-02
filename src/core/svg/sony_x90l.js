// UK X90L. Cabinet width, height, normal and raised total heights, wide and narrow spans in mm.
const SONY_X90L=Object.freeze({
  sony_xr55x90l:["XR-55X90L",1225,707,738,778,1067,404],
  sony_xr65x90l:["XR-65X90L",1445,831,861,901,1209,472],
  sony_xr75x90l:["XR-75X90L",1668,959,992,1032,1426,502],
  sony_xr85x90l:["XR-85X90L",1891,1085,1120,1160,1549,591]
});
// UK X90K, same measurement order. Black flush bezel with dark silver blades.
const SONY_X90K=Object.freeze({
  sony_xr55x90k:["XR-55X90K",1233,711,740,780,1027,424],
  sony_xr65x90k:["XR-65X90K",1452,834,863,903,1174,434],
  sony_xr75x90k:["XR-75X90K",1675,962,992,1032,1361,509],
  sony_xr85x90k:["XR-85X90K",1901,1090,1125,1165,1567,601]
});
// UK X95K adds the separate narrow-position height after the two spans.
const SONY_X95K=Object.freeze({
  sony_xr65x95k:["XR-65X95K",1443,835,846,907,1442,514,859],
  sony_xr75x95k:["XR-75X95K",1667,961,972,1033,1665,571,984],
  sony_xr85x95k:["XR-85X95K",1889,1086,1097,1158,1888,758,1110]
});
const x90Model=c=>Object.hasOwn(SONY_X95K,c?.model)?SONY_X95K[c.model]:Object.hasOwn(SONY_X90L,c?.model)?SONY_X90L[c.model]:Object.hasOwn(SONY_X90K,c?.model)?SONY_X90K[c.model]:null;
function x90Front(c,m){
  const [sku,w,h,standard,raised,span,narrow,narrowHeight=standard]=m;
  const mount=["wall","mural"].includes(c.style)?"wall":["feet_narrow","feet_soundbar"].includes(c.style)?c.style:"feet";
  const scale=112/w,H=h*scale,rise=((mount==="feet_soundbar"?raised:mount==="feet_narrow"?narrowHeight:standard)-h)*scale;
  const half=scale*(mount==="feet_narrow"?narrow:span)/2;
  const blade=Object.hasOwn(SONY_X90K,c.model);
  const edge=Object.hasOwn(SONY_X95K,c.model);
  const foot=edge?`M0 -.35H.78V${rise-.42}H2.25V${rise}H0Z`:blade?`M0 ${rise}V${rise-.85}L.35 -.35H1.5L1.8 ${rise-.85}V${rise}Z`:`M0 ${rise}L1.2 -.4H2.9L3.5 ${rise}Z`;
  return `<defs>
   <linearGradient id="ID-x90-metal" x2=".2" y2="1"><stop stop-color="#a6acb0"/><stop offset=".48" stop-color="${edge?"#b3b3af":"#515860"}"/><stop offset="1" stop-color="#83898e"/></linearGradient>
   <linearGradient id="ID-x90-glass" x2="1" y2=".45"><stop stop-color="#182733"/><stop offset=".56" stop-color="#274858"/><stop offset="1" stop-color="#12232e"/></linearGradient>
  </defs>
  <g class="lgfit x90-front${edge?" x95k":blade?" x90k":""}" data-model="${sku}" data-finish="${edge?"titanium_silver":blade?"black_dark_silver":"dark_silver"}" data-mount="${mount}"><g transform="translate(60 35)">
   <title>Sony BRAVIA XR ${sku} · ${edge?"Titanium Silver":blade?"Black / Dark Silver":"Dark Silver"}</title>
   ${mount==="wall"?"":`<g class="x90-feet" transform="translate(0 ${H})" fill="url(#ID-x90-metal)">
     <path d="${foot}" transform="translate(${-half} 0)"/><path d="${foot}" transform="translate(${half} 0) scale(-1 1)"/>
   </g>`}
   <rect x="-56" width="112" height="${H}" rx=".36" fill="${blade?"#17191d":"url(#ID-x90-metal)"}"/>
   <rect x="-55.6" y=".4" width="111.2" height="${H-1.4}" fill="#080b0f"/>
   <g class="x90-on">
    <rect x="-55.3" y=".7" width="110.6" height="${H-2}" fill="url(#ID-x90-glass)"/>
    <g transform="translate(0 ${H/2})" stroke="#b8e8ed" fill="none" stroke-linecap="round">
     <circle class="x90-halo" r="9" stroke-width=".65"/>
     <path d="M-3 -4a5 5 0 1 0 6 0M0 -6V0" stroke-width="1.3"/>
    </g>
   </g>
   <path d="M-55.5 1H13L-32 ${H-1.4}H-55.5Z" fill="#d6edff" opacity=".032"/>
   ${edge?`<path d="M-56 ${H-.56}H56V${H}H-56Z" fill="url(#ID-x90-metal)"/><rect x="-2.3" y="${H-.52}" width="4.6" height=".52" fill="#272829"/>`:blade?`<path d="M-55.7 ${H-1}H55.7V${H}H-55.7Z" fill="#26272b"/><path d="M-2 ${H-.5}h4" stroke="#a8abb0" stroke-width=".36"/>`:`<path d="M-55 ${H-.8}H55" stroke="#41494e" stroke-width=".32"/>`}
  </g></g>`;
}
