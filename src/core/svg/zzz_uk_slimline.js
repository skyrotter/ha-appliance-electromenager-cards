// UK 845 × 450 mm fronts. Printed controls stay static, including the display.
const UK_SLIM_DISH = new Map([
  ["SPS2IKW04G","White","white","light"],
  ["SPS4HMI49G","Brushed steel anti-fingerprint","brushed-steel","inset"],
  ["SPS4HMW49G","White","white","inset"],
  ["SPS4HMW53G","White","white","raised"],
  ["SR23EI28ME","Brushed steel anti-fingerprint","brushed-steel","full"]
].map(([sku,label,finish,panel])=>{
  const brand=sku.startsWith("SR")?"Siemens":"Bosch";
  return [brand.toLowerCase()+"_"+sku.toLowerCase(),{brand,sku,label,finish,panel}];
}));
const freestandingBshReport=model=>BALAY_DISHWASHERS.has(model)||UK_SLIM_DISH.has(model);

function ukSlimFront({brand,sku,finish,panel}){
  const white=finish==="white",full=panel==="full",light=panel==="light";
  const top=panel==="raised"?20:22.5;
  const keys=x=>Array.from({length:6},(_,i)=>`
    <g transform="translate(${x+i*2.35} ${top+1})">
      <circle r=".43" fill="${light?'#636468':'#b4b4b5'}"/>
      <rect x="-.96" y="1.15" width="1.92" height="1.15" rx=".2" fill="${light?'#d9dce1':'#58595b'}"/>
    </g>`).join("");
  return `<defs>${DEFS}
    <linearGradient id="ID-uk-face" x2=".96" y2=".23">
      <stop stop-color="${white?'#d9dce0':'#81817f'}"/><stop offset=".48" stop-color="${white?'#fff':'#deddda'}"/>
      <stop offset="1" stop-color="${white?'#e3e6eb':'#92918f'}"/>
    </linearGradient>
    <linearGradient id="ID-uk-grip" x2="0" y2="1">
      <stop stop-color="#202124"/><stop offset="1" stop-color="${white?'#f1f3f6':'#b3b1ac'}"/>
    </linearGradient>
    <pattern id="ID-uk-brush" width="2" height=".52" patternUnits="userSpaceOnUse">
      <path d="M0 .1H2" stroke="#fff" stroke-opacity=".22" stroke-width=".12"/>
    </pattern>
  </defs>
  <g class="uk-slim-dw" data-model="${sku}" data-finish="${finish}" data-panel="${panel}" data-view="front" role="img" aria-label="${brand} ${sku}">
    <ellipse cx="60" cy="130" rx="33" ry="2.4" fill="url(#ID-shadow)"/>
    <g fill="url(#ID-uk-face)" stroke="${white?'#a2a5ac':'#656562'}" stroke-width=".33">
      <rect x="29.6" y="115" width="60.8" height="13" rx=".7"/>
      <rect x="29.11" y="12" width="61.78" height="104" rx=".6"/>
    </g>
    ${white?"":'<rect x="29.3" y="17" width="61.4" height="110" fill="url(#ID-uk-brush)"/>'}
    <path d="M29 16.4h62M29 116h62" stroke="#28292c" stroke-width="1"/>
    <rect x="${full?31:40.5}" y="${top}" width="${full?58:39}" height="5.2" rx=".45" fill="${light?'#f0f1f3':'#1b1c20'}"/>
    ${keys(full?34:42)}${keys(full?74:66)}
    <rect x="55.5" y="${top+.4}" width="9" height="3.6" rx=".3" fill="#101114"/>
    ${full?'':`<circle cx="36" cy="${top+2.4}" r="1.45" fill="none" stroke="#8f9092" stroke-width=".35"/>
      <circle cx="84" cy="${top+2.4}" r="1.45" fill="none" stroke="#8f9092" stroke-width=".35"/>`}
    <path d="${full?'M51 28h18v3H51Z':`M40.5 ${top+5.2}h39q-2 5.2-19.5 5.2t-19.5-5.2Z`}" fill="url(#ID-uk-grip)"/>
    <text x="${full?60:41}" y="${full?21:top-.5}" text-anchor="${full?'middle':'start'}" font-size="${full?2.6:1.65}" font-weight="bold" fill="#45464a">${brand.toUpperCase()}</text>
    ${dishReportSymbols}
  </g>`;
}
const beforeUkSlim=SVG.dishwasher;
SVG.dishwasher=c=>UK_SLIM_DISH.has(c.model)?ukSlimFront(UK_SLIM_DISH.get(c.model)):beforeUkSlim(c);
