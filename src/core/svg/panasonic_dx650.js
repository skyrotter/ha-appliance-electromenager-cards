// US VIERA ST50 plasma. Cabinet, mounted height and active area (mm), TQB2AA0646 p. 19.
const VIERA_ST50=Object.freeze({
  panasonic_tcp50st50:["TC-P50ST50",1180,709,757,1105,622],
  panasonic_tcp55st50:["TC-P55ST50",1295,774,823,1221,686],
  panasonic_tcp60st50:["TC-P60ST50",1405,836,885,1330,748]
});
const st50Model=c=>Object.hasOwn(VIERA_ST50,c?.model)?VIERA_ST50[c.model]:null;
function st50Front(c,[sku,w,h,total,panelW,panelH]){
  const mount=["wall","mural"].includes(c.style)?"wall":"stand";
  const scale=112/w,H=h*scale,rise=(total-h)*scale,W=panelW*scale,P=panelH*scale;
  const y=(H-P)*.42;
  return `<defs>
    <linearGradient id="ID-st50-rim" x2=".1" y2="1"><stop stop-color="#c1c5ca"/><stop offset=".38" stop-color="#757a80"/><stop offset=".93" stop-color="#585b62"/><stop offset="1" stop-color="#b6bbc1"/></linearGradient>
    <linearGradient id="ID-st50-pane" x2="1" y2=".5"><stop stop-color="#14232c"/><stop offset=".5" stop-color="#21454c"/><stop offset="1" stop-color="#10202c"/></linearGradient>
  </defs>
  <g class="lgfit st50" data-model="${sku}" data-mount="${mount}" data-finish="crystal_frame">
   <title>Panasonic VIERA ${sku} · Crystal Frame</title>
   <g transform="translate(60 35)">
    ${mount==="wall"?"":`<g class="st50-base" transform="translate(0 ${H}) scale(1 ${rise/5})">
     <rect x="-3.4" width="6.8" height="4" fill="#36383e"/>
     <path d="M-20 2.3H20L22 4.4V5H-22V4.4Z" fill="#45464d"/>
     <path d="M-22 4.45H22V5H-22Z" fill="url(#ID-st50-rim)"/>
    </g>`}
    <rect x="-56" width="112" height="${H}" rx=".8" fill="url(#ID-st50-rim)"/>
    <rect x="-55.45" y=".55" width="110.9" height="${H-1.1}" rx=".45" fill="#28292e"/>
    <rect class="st50-panel" x="${-W/2}" y="${y}" width="${W}" height="${P}" fill="#090b10"/>
    <g class="dx650-power">
      <rect x="${-W/2}" y="${y}" width="${W}" height="${P}" fill="url(#ID-st50-pane)"/>
      <g transform="translate(0 ${y+P/2})" stroke="#a9ebde" fill="none" stroke-linecap="round">
        <circle class="dx650-ring" r="10" stroke-width="1"/>
        <path d="M-3 -4a5 5 0 1 0 6 0M0 -6V0" stroke-width="1.3"/>
      </g>
    </g>
    <path d="M-55 1H11L-31 ${H-1}H-55Z" fill="#ebf6ff" opacity=".032"/>
    <path d="M-55 ${H-1.3}H55" stroke="#15161b" stroke-width="1.3"/>
    <path d="M-2.3 ${H-2.48}h4.6" stroke="#acafb3" stroke-width=".48"/>
   </g>
  </g>`;
}

// UK TX-49DX650B, Panasonic TQB0E2654U pp. 7–9, 19 and 21.
// The same pair of feet reverses at fixed attachment points.
const vieraPowerModel=c=>c?.model==="panasonic_tx49dx650b"||!!st50Model(c);
function vieraPowerFront(c) {
  const plasma=st50Model(c);
  if(plasma)return st50Front(c,plasma);
  const mount=["wall","mural"].includes(c.style)?"wall":c.style==="feet_narrow"?"feet_narrow":"feet";
  const h=112*646/1106, rise=112*53/1106;
  const foot=mount==="feet_narrow"?"M-1 -.3H1L3 2.5Q4 3.7 16 4.5L17 5.35H1Q-1 5 -1 -.3Z":"M-1 -.3H1L4 4.6L3 5.35H-13L-12 4.4Q-2 3 -1 -.3Z";
  return `<defs>
    <linearGradient id="ID-dx650-frame" x2=".22" y2="1"><stop stop-color="#777e85"/><stop offset=".45" stop-color="#e8edf0"/><stop offset=".8" stop-color="#83878d"/><stop offset="1" stop-color="#bdc2c7"/></linearGradient>
    <linearGradient id="ID-dx650-foot"><stop stop-color="#71797f"/><stop offset=".38" stop-color="#dde0e4"/><stop offset="1" stop-color="#555b62"/></linearGradient>
    <linearGradient id="ID-dx650-glass" x2="1" y2=".5"><stop stop-color="#172633"/><stop offset=".5" stop-color="#203d4c"/><stop offset="1" stop-color="#101925"/></linearGradient>
  </defs>
  <g class="lgfit dx650" data-mount="${mount}" data-finish="silver" data-oem-size="1106x646">
    <title>Panasonic VIERA TX-49DX650B · Silver</title>
    <g transform="translate(60 35)">
      ${mount==="wall"?"":`<g class="dx650-base" transform="translate(0 ${h}) scale(1 ${rise/5.35})" fill="url(#ID-dx650-foot)" stroke="#585d62" stroke-width=".22">
        <path transform="translate(-28 0)" d="${foot}"/><path transform="translate(28 0) scale(-1 1)" d="${foot}"/>
      </g>`}
      <rect x="-56" width="112" height="${h}" rx=".55" fill="url(#ID-dx650-frame)" stroke="#717780" stroke-width=".18"/>
      <rect x="-55.4" y=".65" width="110.8" height="${h-2.1}" fill="#090c11"/>
      <g class="dx650-power">
        <rect x="-55" y="1" width="110" height="${h-2.8}" fill="url(#ID-dx650-glass)"/>
        <g transform="translate(0 ${h/2})" stroke="#a9ebde" fill="none" stroke-linecap="round">
          <circle class="dx650-ring" r="10" stroke-width="1"/>
          <path d="M-3 -4a5 5 0 1 0 6 0M0 -6V0" stroke-width="1.3"/>
        </g>
      </g>
      <path d="M-55 1H8L-32 ${h-2}H-55Z" fill="#ebf6ff" opacity=".035"/>
      <path d="M-3 ${h-.7}h6" stroke="#575b61" stroke-width=".4"/>
    </g>
  </g>`;
}
