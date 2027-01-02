// Siemens EQ700 Germany. Front widths 309 mm (classic) or 352 mm (integral).
const EQ700 = new Map([
  ["TP705D01","Grau","#44484b"],
  ["TP707D06","Silber","#22262a"],
  ["TQ703D07","Inox silver metallic","#43484d"],
  ["TQ707D03","Edelstahl","#34383b"],
  ["TQ713D03","Edelstahl","#34383b"],
  ["TQ715D03","Edelstahl, Weiß","#eff0ed"],
  ["TQ717D03","Edelstahl","#34383b"]
].map(([sku,finish,paint])=>["siemens_"+sku.toLowerCase(),{sku,finish,paint,integral:sku.startsWith("TQ")}]));

const siemensEQConfig = c => {
  const fields=["type","style","entity","online","progress","view","name","language","labels","layout",
    "animations","transparent","illustration_size","illustration_only","illustration_background",
    "illustration_position","title_layout","title_size","show_state","show_tiles","grid_options"];
  return {...Object.fromEntries(fields.filter(k=>Object.hasOwn(c,k)).map(k=>[k,c[k]])),
    name:c.name||"Siemens "+siemensEQ(c.style).sku,view:!EQ9_PLUS.has(c.style)&&c.view==="side"?"side":"front",
    tap_action:{action:"more-info"},hold_action:false,double_tap_action:false,switch:false,extra_controls:[],estimate:false};
};

const eq700Front = c => {
  const {sku,finish,paint,integral}=EQ700.get(c.style), side=c.view==="side";
  const width=integral?96.34:84.57, left=integral?17:0, w=width-left;
  const center=(w-10)/2, silver=sku==="TP707D06";
  const slots=Array.from({length:7},(_,i)=>`<path d="M8 ${90+i*1.18}h${w-26}" stroke="#696c6f" stroke-width=".52"/>`).join("");
  return `<defs>${DEFS}
    <linearGradient id="ID-eq-metal">
      <stop stop-color="#63666b"/><stop offset=".24" stop-color="#babdc1"/><stop offset=".57" stop-color="#f0f0ed"/><stop offset="1" stop-color="#878d92"/>
    </linearGradient>
    <linearGradient id="ID-eq-panel" x2="1" y2=".36">
      <stop stop-color="#111417"/><stop offset=".48" stop-color="#22282d"/><stop offset=".5" stop-color="#14181c"/><stop offset="1" stop-color="#090b0c"/>
    </linearGradient>
    <linearGradient id="ID-eq-tint"><stop stop-color="#535d66"/><stop offset=".4" stop-color="#92999d"/><stop offset="1" stop-color="#45494c"/></linearGradient>
  </defs>
  <g class="siemens-coffee eq700" data-model="${sku}" data-finish="${finish}" data-view="${side?'side':'front'}" data-series="${integral?'integral':'classic'}" role="img" aria-label="Siemens ${sku}">
    <ellipse cx="60" cy="122" rx="47" ry="3.5" fill="url(#ID-shadow)"/>
    <g transform="translate(${60-width/2+(side?10:0)+left} 17)">
      ${side?`<path d="M0 3l-20 -13h${w}l20 13Z" fill="#676c70" stroke="#26282b"/>
        <path d="M0 3l-20 -13v100l20 13Z" fill="${paint}" stroke="#25272a"/>
        <path d="M-16 -9h${w-16}l9 6h-${w-16}Z" fill="#181b20" stroke="#45484c"/>
        <path d="M-5 -2h${w-17}l6 4h-${w-17}Z" fill="${/707|717/.test(sku)?'url(#ID-eq-metal)':'#272b2d'}"/>`:""}
      <rect x="1" y="0" width="${w-14}" height="6" rx="2" fill="#1a1b1e" stroke="#424648"/>
      <rect y="3" width="${w}" height="100" rx="2" fill="${paint}" stroke="#212428"/>
      <rect x="2" y="36" width="${w-13}" height="59" fill="${silver?'url(#ID-eq-panel)':'url(#ID-eq-metal)'}"/>
      <rect x="${w-10}" y="4" width="9" height="76" rx="1" fill="url(#ID-eq-tint)" stroke="#41474c"/>
      <path d="M${w-9} 6v71" stroke="#ced4d9" opacity=".55"/>
      <rect x="1" y="4" width="${w-12}" height="36" rx="1" fill="url(#ID-eq-panel)" stroke="#72777b"/>
      <rect x="${center-18}" y="7" width="36" height="22" rx=".6" fill="#0b1014"/>
      <path d="M5 33H${w-15}" stroke="#414548" stroke-width=".5"/>
      <text x="${center}" y="38" fill="#eeeff0" font-size="3.6" font-weight="bold" text-anchor="middle">SIEMENS</text>
      <g transform="translate(${center} 40)">
        <rect x="-14" width="28" height="17" fill="url(#ID-eq-metal)" stroke="#626668" stroke-width=".5"/>
        <path d="M-14 17h28" stroke="#1f2125" stroke-width="1.7"/>
        <path d="M-6 18v3m12-3v3" stroke="#373a3c" stroke-width="3.5"/>
      </g>
      <path d="M1 87H${w-11}l3 12H-2Z" fill="url(#ID-eq-metal)" stroke="#323539"/>
      <rect x="4" y="89" width="${w-18}" height="9" rx="1" fill="#141619"/>${slots}
      <path d="M-2 99H${w-8}l-3 5H1Z" fill="#232629"/>
      ${integral?`<rect x="-17" y="41" width="17" height="60" rx="2" fill="url(#ID-eq-tint)" stroke="#555c61"/>
        <path d="M-15 48v50h12V48Z" fill="#c8ced2" opacity=".45"/>
        <rect x="-17" y="39" width="17" height="6" rx="1" fill="#18191b"/>`:""}
    </g>
    <path class="ncf-cycle" d="M39 131H81" stroke="#43a9e5" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/>
  </g>`;
};

// EQ900 — 315 mm wide, 392 mm high, 470 mm deep. No drink, level or display state implied.
const EQ900 = new Map([
  ["TQ903D03","Edelstahl"], ["TQ903D09","Schwarz"], ["TQ905D03","Edelstahl"],
  ["TQ907D03","Edelstahl"], ["TQ907R03","Edelstahl"], ["TQ907GB3","Stainless steel"]
].map(([sku,finish])=>["siemens_"+sku.toLowerCase(),{sku,finish,dual:sku.startsWith("TQ907")}]));

const eq900Front = c => {
  const {sku,finish,dual}=EQ900.get(c.style), side=c.view==="side", black=finish==="Schwarz";
  const hopper=dual?54:39, metal="url(#ID-eq9-metal)", dark="url(#ID-eq9-dark)";
  return `<defs>${DEFS}
    <linearGradient id="ID-eq9-metal">
      <stop stop-color="#83868a"/><stop offset=".22" stop-color="#e0e1df"/>
      <stop offset=".52" stop-color="#aaaeb1"/><stop offset=".81" stop-color="#f3f2ef"/><stop offset="1" stop-color="#8a8b8d"/>
    </linearGradient>
    <linearGradient id="ID-eq9-dark" x2=".86" y2=".4">
      <stop stop-color="#0c0d10"/><stop offset=".53" stop-color="#22262a"/><stop offset=".55" stop-color="#131619"/><stop offset="1" stop-color="#040506"/>
    </linearGradient>
    <linearGradient id="ID-eq9-wall" x2="0" y2="1">
      <stop stop-color="#27292b"/><stop offset=".32" stop-color="#96999b"/>
      <stop offset=".72" stop-color="#dcdedc"/><stop offset="1" stop-color="#787a7b"/>
    </linearGradient>
    <pattern id="ID-eq9-slots" width="2" height="1.7" patternUnits="userSpaceOnUse"><path d="M0 0H2" stroke="#515459" stroke-width=".64"/></pattern>
  </defs>
  <g class="siemens-coffee eq900" data-model="${sku}" data-finish="${finish}" data-hoppers="${dual?2:1}" data-view="${side?'side':'front'}" role="img" aria-label="Siemens ${sku}">
    <ellipse cx="60" cy="123" rx="47" ry="3" fill="url(#ID-shadow)"/>
    <g transform="translate(${side?25:16} 13)">
      ${side?`<path d="M10 10L-12 1H64L86 10Z" fill="${metal}" stroke="#777"/>
      <path d="M-12 1L10 10V105L-12 96Z" fill="${metal}" stroke="#696b6e"/>
      <path d="M0 48L-10 43V97L0 106Z" fill="#989a9b" stroke="#525658"/>
      <path d="M0 48L-10 43L2 41L12 46Z" fill="#212224"/>`:""}
      <g transform="translate(${48-hopper/2} 0)">
        <rect width="${hopper}" height="12" rx="1.5" fill="#3a3f44" stroke="#141619"/>
        <rect width="${hopper}" height="2.4" rx="1" fill="#666b70"/>
        ${dual?'<path d="M27 1v10" stroke="#15191c" stroke-width="1.6"/>':""}
      </g>
      <rect x="10" y="10" width="76" height="96" rx="2" fill="${metal}" stroke="#65676a"/>
      <rect x="14" y="42" width="69" height="53" fill="${black?dark:'url(#ID-eq9-wall)'}"/>
      <rect x="0" y="47" width="12" height="58" rx="1" fill="${metal}" stroke="#5e6263"/>
      <rect x="0" y="46" width="12" height="5" rx="1" fill="#222426"/>
      <rect x="1" y="51" width="10" height="6" fill="#717980"/>
      <g transform="translate(48 42)">
        <rect x="-14" width="28" height="22" fill="${sku.startsWith("TQ903")?dark:metal}" stroke="#343537" stroke-width=".55"/>
        <path d="M-14 22H14" stroke="#161719" stroke-width="1.7"/>
        <path d="M-7 23v3m4-3v3m6-3v3m4-3v3" stroke="#373a3c" stroke-width="2.2"/>
      </g>
      <rect x="11" y="11" width="75" height="34" rx=".7" fill="${dark}" stroke="#121315"/>
      <rect x="25" y="14" width="47" height="20" rx=".4" fill="#0a0d10" stroke="#303338" stroke-width=".5"/>
      <path d="M12 38H85" stroke="#65676a" stroke-width=".45"/>
      <text x="48" y="43" fill="#f0f2f3" font-size="3.7" font-weight="bold" text-anchor="middle">SIEMENS</text>
      <path d="M14 93H83L88 103H10Z" fill="${metal}" stroke="#525558"/>
      <rect x="19" y="94" width="59" height="8" rx=".5" fill="#121417"/>
      <rect x="19" y="94" width="59" height="8" fill="url(#ID-eq9-slots)"/>
      <path d="M10 103H88L84 109H14Z" fill="#24272a"/>
      <path d="M32 109l2-3h29l2 3" fill="#101213"/>
    </g>
    <path class="ncf-cycle" d="M39 131H81" stroke="#43a9e5" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/>
  </g>`;
};

const siemensEQ = style => EQ700.get(style) || EQ900.get(style) || EQ9_PLUS.get(style);
const beforeSiemensEQ = SVG.coffee_maker;
SVG.coffee_maker=c=>EQ9_PLUS.has(c?.style)?eq9PlusFront(c.style):EQ900.has(c?.style)?eq900Front(c):EQ700.has(c?.style)?eq700Front(c):beforeSiemensEQ(c);
