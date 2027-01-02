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
// UK A90J. Last column is the raised span. Only the 83 has narrow feet.
const SONY_A90J=Object.freeze({
  sony_xr55a90j:["XR-55A90J",1223,709,709,776,1282,null,null,1150],
  sony_xr65a90j:["XR-65A90J",1444,833,834,902,1502,null,null,1365],
  sony_xr83a90j:["XR-83A90J",1850,1067,1072,1137,1880,700,1099,1880]
});
// UK XF9005: cabinet width, bare and installed height, silver L-foot span (mm).
const SONY_XF9005=Object.freeze({
  sony_kd49xf9005:["KD-49XF9005",1093,629,694,987],
  sony_kd55xf9005:["KD-55XF9005",1228,706,771,993],
  sony_kd65xf9005:["KD-65XF9005",1447,829,898,1148],
  sony_kd75xf9005:["KD-75XF9005",1674,958,1032,1382]
});
const BRAVIA_EXACT=Object.freeze({...SONY_X90L,...SONY_X90K,...SONY_X95K,...SONY_A90J,...SONY_XF9005});
const x90Model=c=>Object.hasOwn(BRAVIA_EXACT,c?.model)?BRAVIA_EXACT[c.model]:null;

function xf9005Front(c,[sku,w,h,total,span]){
  const scale=112/w,H=h*scale,rise=(total-h)*scale,half=span*scale/2;
  const mount=["wall","mural"].includes(c.style)?"wall":"feet";
  const leg=`M0 ${rise}V${rise-.66}L5.5 -.3H8.7L2.6 ${rise}Z`;
  return `<defs>
    <linearGradient id="ID-xf-silver" x2=".3" y2="1"><stop stop-color="#51565a"/><stop offset=".74" stop-color="#bfc4c6"/><stop offset="1" stop-color="#797e82"/></linearGradient>
    <linearGradient id="ID-xf-glass" x2=".9" y2=".65"><stop stop-color="#162532"/><stop offset=".48" stop-color="#324c58"/><stop offset="1" stop-color="#12232e"/></linearGradient>
   </defs>
   <g class="lgfit x90-front xf9005" data-model="${sku}" data-finish="black_silver" data-mount="${mount}"><g transform="translate(60 35)">
    <title>Sony BRAVIA ${sku} · Black / Silver</title>
    ${mount==="wall"?"":`<g class="x90-feet" transform="translate(0 ${H})" fill="url(#ID-xf-silver)">
      <path d="${leg}" transform="translate(${-half} 0)"/><path d="${leg}" transform="translate(${half} 0) scale(-1 1)"/>
    </g>`}
    <rect x="-56" width="112" height="${H}" rx=".3" fill="#222326"/>
    <rect x="-55.25" y=".75" width="110.5" height="${H-2.15}" fill="#080b0f"/>
    <g class="x90-on">
      <rect x="-55.25" y=".75" width="110.5" height="${H-2.15}" fill="url(#ID-xf-glass)"/>
      <g transform="translate(0 ${H/2})" stroke="#b8e8ed" fill="none" stroke-linecap="round">
        <circle class="x90-halo" r="9" stroke-width=".65"/>
        <path d="M-3 -4a5 5 0 1 0 6 0M0 -6V0" stroke-width="1.3"/>
      </g>
    </g>
    <path d="M-55 .9H8L-30 ${H-1.5}H-55Z" fill="#d6edff" opacity=".035"/>
    <rect x="-3" y="${H-.5}" width="6" height=".75" rx=".18" fill="#121317"/>
    <path d="M-1.65 ${H-.88}h3.3" stroke="#afb2b6" stroke-width=".24"/>
   </g></g>`;
}
function x90Front(c,m){
  if(Object.hasOwn(SONY_XF9005,c.model))return xf9005Front(c,m);
  const [sku,w,h,standard,raised,span,narrow,narrowHeight=standard,raisedSpan=span]=m;
  const mount=["wall","mural"].includes(c.style)?"wall":(c.style==="feet_soundbar"||(narrow&&c.style==="feet_narrow"))?c.style:"feet";
  const scale=112/w,H=h*scale,rise=((mount==="feet_soundbar"?raised:mount==="feet_narrow"?narrowHeight:standard)-h)*scale;
  const half=scale*(mount==="feet_narrow"?narrow:mount==="feet_soundbar"?raisedSpan:span)/2;
  const blade=Object.hasOwn(SONY_X90K,c.model);
  const edge=Object.hasOwn(SONY_X95K,c.model);
  const oled=Object.hasOwn(SONY_A90J,c.model);
  // Standard supports wrap the outer edges. On the smaller sets the raised feet move inboard.
  const oledFoot=mount==="feet"
    ? `M0 ${rise}V${rise-.68}L${half-56} -2.1H${half-54}V${rise}Z`
    : `M0 ${rise}V${rise-.54}L.35 -.25H1.55L1.9 ${rise}Z`;
  const foot=oled?oledFoot:edge?`M0 -.35H.78V${rise-.42}H2.25V${rise}H0Z`:blade?`M0 ${rise}V${rise-.85}L.35 -.35H1.5L1.8 ${rise-.85}V${rise}Z`:`M0 ${rise}L1.2 -.4H2.9L3.5 ${rise}Z`;
  return `<defs>
   <linearGradient id="ID-x90-metal" x2=".2" y2="1"><stop stop-color="#a6acb0"/><stop offset=".48" stop-color="${edge?"#b3b3af":"#515860"}"/><stop offset="1" stop-color="#83898e"/></linearGradient>
   <linearGradient id="ID-x90-glass" x2="1" y2=".45"><stop stop-color="#182733"/><stop offset=".56" stop-color="#274858"/><stop offset="1" stop-color="#12232e"/></linearGradient>
  </defs>
  <g class="lgfit x90-front${oled?" a90j":edge?" x95k":blade?" x90k":""}" data-model="${sku}" data-finish="${oled?"titanium_black":edge?"titanium_silver":blade?"black_dark_silver":"dark_silver"}" data-mount="${mount}"><g transform="translate(60 35)">
   <title>Sony BRAVIA XR ${sku} · ${oled?"Titanium Black":edge?"Titanium Silver":blade?"Black / Dark Silver":"Dark Silver"}</title>
   ${mount==="wall"?"":`<g class="x90-feet" transform="translate(0 ${H})" fill="${oled?"#343438":"url(#ID-x90-metal)"}">
     <path d="${foot}" transform="translate(${-half} 0)"/><path d="${foot}" transform="translate(${half} 0) scale(-1 1)"/>
   </g>`}
   <rect x="-56" width="112" height="${H}" rx=".36" fill="${oled?"#222225":blade?"#17191d":"url(#ID-x90-metal)"}"/>
   <rect x="-55.6" y=".4" width="111.2" height="${H-1.4}" fill="#080b0f"/>
   <g class="x90-on">
    <rect x="-55.3" y=".7" width="110.6" height="${H-2}" fill="url(#ID-x90-glass)"/>
    <g transform="translate(0 ${H/2})" stroke="#b8e8ed" fill="none" stroke-linecap="round">
     <circle class="x90-halo" r="9" stroke-width=".65"/>
     <path d="M-3 -4a5 5 0 1 0 6 0M0 -6V0" stroke-width="1.3"/>
    </g>
   </g>
   <path d="M-55.5 1H13L-32 ${H-1.4}H-55.5Z" fill="#d6edff" opacity=".032"/>
   ${oled?`<rect x="-56" y="${H-(narrow?1.12:.65)}" width="112" height="${narrow?1.12:.65}" fill="#303034"/><path d="M-2 ${H-.37}h4" stroke="#7b7b7e" stroke-width=".22"/>`:edge?`<path d="M-56 ${H-.56}H56V${H}H-56Z" fill="url(#ID-x90-metal)"/><rect x="-2.3" y="${H-.52}" width="4.6" height=".52" fill="#272829"/>`:blade?`<path d="M-55.7 ${H-1}H55.7V${H}H-55.7Z" fill="#26272b"/><path d="M-2 ${H-.5}h4" stroke="#a8abb0" stroke-width=".36"/>`:`<path d="M-55 ${H-.8}H55" stroke="#41494e" stroke-width=".32"/>`}
  </g></g>`;
}
