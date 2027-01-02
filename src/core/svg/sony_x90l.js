// UK X90L. Cabinet width, height, normal and raised total heights, wide and narrow spans in mm.
const SONY_X90L=Object.freeze({
  sony_xr55x90l:["XR-55X90L",1225,707,738,778,1067,404],
  sony_xr65x90l:["XR-65X90L",1445,831,861,901,1209,472],
  sony_xr75x90l:["XR-75X90L",1668,959,992,1032,1426,502],
  sony_xr85x90l:["XR-85X90L",1891,1085,1120,1160,1549,591]
});
const x90Model=c=>Object.hasOwn(SONY_X90L,c?.model)?SONY_X90L[c.model]:null;
function x90Front(c,m){
  const [sku,w,h,standard,raised,span,narrow]=m;
  const mount=["wall","mural"].includes(c.style)?"wall":["feet_narrow","feet_soundbar"].includes(c.style)?c.style:"feet";
  const scale=112/w,H=h*scale,rise=((mount==="feet_soundbar"?raised:standard)-h)*scale;
  const half=scale*(mount==="feet_narrow"?narrow:span)/2;
  const foot=`M0 ${rise}L1.2 -.4H2.9L3.5 ${rise}Z`;
  return `<defs>
   <linearGradient id="ID-x90-metal" x2=".2" y2="1"><stop stop-color="#a6acb0"/><stop offset=".48" stop-color="#515860"/><stop offset="1" stop-color="#83898e"/></linearGradient>
   <linearGradient id="ID-x90-glass" x2="1" y2=".45"><stop stop-color="#182733"/><stop offset=".56" stop-color="#274858"/><stop offset="1" stop-color="#12232e"/></linearGradient>
  </defs>
  <g class="lgfit x90-front" data-model="${sku}" data-finish="dark_silver" data-mount="${mount}"><g transform="translate(60 35)">
   <title>Sony BRAVIA XR ${sku} · Dark Silver</title>
   ${mount==="wall"?"":`<g class="x90-feet" transform="translate(0 ${H})" fill="url(#ID-x90-metal)">
     <path d="${foot}" transform="translate(${-half} 0)"/><path d="${foot}" transform="translate(${half} 0) scale(-1 1)"/>
   </g>`}
   <rect x="-56" width="112" height="${H}" rx=".36" fill="url(#ID-x90-metal)"/>
   <rect x="-55.6" y=".4" width="111.2" height="${H-1.4}" fill="#080b0f"/>
   <g class="x90-on">
    <rect x="-55.3" y=".7" width="110.6" height="${H-2}" fill="url(#ID-x90-glass)"/>
    <g transform="translate(0 ${H/2})" stroke="#b8e8ed" fill="none" stroke-linecap="round">
     <circle class="x90-halo" r="9" stroke-width=".65"/>
     <path d="M-3 -4a5 5 0 1 0 6 0M0 -6V0" stroke-width="1.3"/>
    </g>
   </g>
   <path d="M-55.5 1H13L-32 ${H-1.4}H-55.5Z" fill="#d6edff" opacity=".032"/>
   <path d="M-55 ${H-.8}H55" stroke="#41494e" stroke-width=".32"/>
  </g></g>`;
}
