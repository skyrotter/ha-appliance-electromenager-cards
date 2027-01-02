// UK TX-49DX650B, Panasonic TQB0E2654U pp. 7–9, 19 and 21.
// The same pair of feet reverses at fixed attachment points.
const dx650Model=c=>c?.model==="panasonic_tx49dx650b";
function dx650Front(c) {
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
