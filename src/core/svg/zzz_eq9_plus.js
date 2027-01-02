// German EQ.9 plus connect, 299 × 392 mm front. TI95 has a rotary dial below
// the display. The hopper layout is fixed by the SKU, never by the program.
const EQ9_PLUS = new Map(["TI9555X1DE","TI9558X1DE","TI9575X1DE","TI9578X1DE"].map(sku=>[
  "siemens_"+sku.toLowerCase(),{sku,finish:"Edelstahl",dual:sku.startsWith("TI957")}
]));

function eq9PlusFront(style) {
  const {sku,finish,dual}=EQ9_PLUS.get(style);
  const metal="url(#ID-ti-metal)",glass="url(#ID-ti-glass)";
  const hopper=x=>`<g transform="translate(${x} 11)">
    <rect width="25" height="10" rx="2.5" fill="${glass}" stroke="#38383b" stroke-width=".5"/>
    <path d="M1 3L4 0h17l3 3z" fill="${metal}"/>
    <path d="M1 4h23" stroke="#909198" stroke-width=".45"/>
  </g>`;
  return `<defs>${DEFS}
    <linearGradient id="ID-ti-metal">
      <stop stop-color="#82858a"/><stop offset=".16" stop-color="#e1e1e1"/><stop offset=".47" stop-color="#b6b7ba"/>
      <stop offset=".74" stop-color="#f1f1f2"/><stop offset="1" stop-color="#85868a"/>
    </linearGradient>
    <linearGradient id="ID-ti-glass" x2=".78" y2="1">
      <stop stop-color="#18191d"/><stop offset=".47" stop-color="#30333b"/><stop offset=".52" stop-color="#272a31"/><stop offset="1" stop-color="#08090c"/>
    </linearGradient>
    <pattern id="ID-ti-tray" width="2.2" height="2" patternUnits="userSpaceOnUse"><path d="M0 1h1.6" stroke="#787b80" stroke-width=".6"/></pattern>
  </defs>
  <g class="siemens-coffee eq9-plus" data-model="${sku}" data-view="front" data-finish="${finish}" data-hoppers="${dual?2:1}" role="img" aria-label="Siemens EQ.9 plus connect ${sku}">
    <ellipse cx="60" cy="122" rx="41" ry="3" fill="url(#ID-shadow)"/>
    ${dual?hopper(37):""}${hopper(63)}
    <rect x="24" y="20" width="72" height="97" rx="5" fill="${metal}" stroke="#71747a" stroke-width=".4"/>
    <rect x="25.6" y="51" width="68.8" height="56" fill="${metal}"/>
    <rect x="17" y="55" width="7" height="62" rx="1.6" fill="${metal}" stroke="#5d6064" stroke-width=".45"/>
    <path d="M17 60l1-6h5l1 6Z" fill="${glass}"/><path d="M18 61v51" stroke="#fafafa" stroke-width=".7"/>
    <rect x="47" y="51" width="26" height="17" rx="1" fill="${metal}" stroke="#85868a" stroke-width=".4"/>
    <path d="M53 68h4v2h-4zm10 0h4v2h-4z" fill="#212226"/>
    <text x="60" y="65" font-size="2.45" font-weight="bold" text-anchor="middle" fill="#242526">SIEMENS</text>
    <rect x="25" y="23" width="70" height="34" rx="3" fill="${metal}" stroke="#828286" stroke-width=".6"/>
    <rect x="36" y="23" width="48" height="34" rx=".7" fill="#101115"/>
    <rect x="37" y="24" width="46" height="19" fill="${glass}"/>
    <path d="M36 43h48" stroke="#696b70" stroke-width=".42"/>
    <circle cx="60" cy="50" r="5.35" fill="${glass}" stroke="${metal}" stroke-width="1.2"/>
    <text x="38" y="54.6" font-size="1.9" fill="#aaaeb4">EQ.9 plus</text>
    <text x="82" y="54.6" text-anchor="end" font-size="1.9" fill="#aaaeb4">${dual?"s700":"s500"}</text>
    <path d="M25 108h70l-5 13H30Z" fill="#18191c"/>
    <path d="M27 107l5-10h56l5 10Z" fill="url(#ID-ti-tray)" stroke="#393b3d" stroke-width="1"/>
    <path d="M25 109h70" stroke="${metal}" stroke-width="2.4"/>
    <path class="ncf-cycle" d="M39 131H81" stroke="#43a9e5" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/>
  </g>`;
}
