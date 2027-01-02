// Spanish 60 and 45 cm freestanding models. The door finish extends down to the kick plate.
const BALAY_DISHWASHERS = new Map([
  ["3VS5010BP","Blanco","white"],
  ["3VS5010IP","Acero antihuellas","steel"],
  ["3VS5330BP","Blanco","white"],
  ["3VS5330IP","Acero cepillado antihuellas","brushed-steel"],
  ["3VN4010BA","Blanco","white"],
  ["3VN4010IA","Acero cepillado antihuellas","brushed-steel"],
  ["3VN5330BA","Blanco","white"],
  ["3VN5330IA","Acero antihuellas","steel"]
].map(([sku,label,finish])=>["balay_"+sku.toLowerCase(),{sku,label,finish}]));

const balayDefs=white=>`<defs>${DEFS}
    <linearGradient id="ID-3vs-body" x2=".97" y2=".13">
      <stop stop-color="${white?'#d8dde4':'#969696'}"/><stop offset=".45" stop-color="${white?'#f9fafd':'#f1f1f2'}"/>
      <stop offset=".95" stop-color="${white?'#e3e8ee':'#acabad'}"/><stop offset="1" stop-color="${white?'#d1d5df':'#919192'}"/>
    </linearGradient>
    <linearGradient id="ID-3vs-grip" x2="0" y2="1">
      <stop stop-color="${white?'#bbc1cb':'#232528'}"/><stop offset="1" stop-color="${white?'#edf0f4':'#e0dfdc'}"/>
    </linearGradient>
    <pattern id="ID-3vs-brush" width="2" height=".5" patternUnits="userSpaceOnUse">
      <path d="M0 .1H2" stroke="#fff" stroke-opacity=".23" stroke-width=".12"/>
    </pattern>
  </defs>`;

function balayFront({sku,finish}) {
  const white=finish==="white";
  const keys=x=>Array.from({length:6},(_,i)=>`
    <g transform="translate(${x+i*3.15} 20)">
      <rect width="2.95" height="2" rx=".23" fill="${white?'#fff':'#e0e1e1'}" stroke="#959a9f" stroke-width=".12"/>
      <path d="M1 1h1m-1.5 2h2" stroke="#71757a" stroke-width=".2"/>
    </g>`).join("");
  if(sku.startsWith("3VN")){
    return `${balayDefs(white)}
  <g class="balay-dw balay-slim" data-model="${sku}" data-finish="${finish}" data-view="front" role="img" aria-label="Balay ${sku}">
    <ellipse cx="60" cy="130" rx="34" ry="2.6" fill="url(#ID-shadow)"/>
    <g fill="url(#ID-3vs-body)" stroke="${white?'#a0a7ae':'#686869'}" stroke-width=".35">
      <rect x="30" y="117" width="60" height="11" rx="1"/>
      <rect x="29.11" y="12" width="61.78" height="106" rx=".65"/>
      <path d="M29 17.5h62M29 30h62" stroke-width=".25"/>
    </g>
    ${finish==="brushed-steel"?'<rect x="29" y="30" width="62" height="87" fill="url(#ID-3vs-brush)"/>':''}
    <path d="M29 118h62" stroke="#34363a" stroke-width="1"/>
    <rect x="32" y="19" width="56" height="5.5" rx=".6" stroke="#86898d" stroke-width=".22" fill="#555" fill-opacity=".08"/>
    <text x="34" y="28.5" fill="#444951" font-size="2.9" font-weight="bold">Balay</text>
    <rect x="55" y="19.6" width="10" height="3.2" rx=".25" fill="#23292f"/>
    ${keys(34)}${keys(67)}
    <path d="M49 25h22v2.5q0 1.6-2 1.6H51q-2 0-2-1.6Z" fill="url(#ID-3vs-grip)"/>
    ${dishReportSymbols}
  </g>`;
  }
  return `${balayDefs(white)}
  <g class="balay-dw" data-model="${sku}" data-finish="${finish}" data-view="front" role="img" aria-label="Balay ${sku}">
    <ellipse cx="60" cy="130" rx="44" ry="2.6" fill="url(#ID-shadow)"/>
    <g fill="url(#ID-3vs-body)" stroke="${white?'#a0a7ae':'#686869'}" stroke-width=".35">
      <rect x="19.5" y="117" width="81" height="11" rx="1"/>
      <rect x="18.82" y="12" width="82.36" height="106" rx=".65"/>
      <path d="M19 16h82M19 31h82" stroke-width=".25"/>
    </g>
    ${finish==="brushed-steel"?'<rect x="19" y="31" width="82" height="86" fill="url(#ID-3vs-brush)"/>':''}
    <path d="M19 118h82" stroke="#34363a" stroke-width="1"/>
    <text x="26" y="22.4" fill="#444951" font-size="2.9" font-weight="bold">Balay</text>
    <rect x="55" y="19.6" width="10" height="3.2" rx=".25" fill="#23292f"/>
    ${keys(35)}${keys(66)}
    <path d="M49 25h22v2.5q0 1.6-2 1.6H51q-2 0-2-1.6Z" fill="url(#ID-3vs-grip)"/>
    ${dishReportSymbols}
  </g>`;
}
const beforeBalay=SVG.dishwasher;
SVG.dishwasher=c=>BALAY_DISHWASHERS.has(c.model)?balayFront(BALAY_DISHWASHERS.get(c.model)):beforeBalay(c);
