// Four encastré simple, de face. Les vues de côté et double conservent leur géométrie.
// Bosch Series 8 UK, OEM-confirmed Home Connect models. Compact vs full size and
// TFT / Plus / Pro geometry follow the manufacturer front photographs. Shared
// physical fronts intentionally share geometry, not a guessed extra control.
const BOSCH_OVENS = Object.freeze({
  bosch_hbg7341b1b:['HBG7341B1B',false,'tft'], bosch_hbg7741b1b:['HBG7741B1B',false,'tft'],
  bosch_hbg7764b1b:['HBG7764B1B',false,'plus'], bosch_hbg7784b1:['HBG7784B1',false,'pro'],
  bosch_hmg7764b1b:['HMG7764B1B',false,'plus'], bosch_hrg7764b1b:['HRG7764B1B',false,'plus'],
  bosch_hsg7364b1b:['HSG7364B1B',false,'plus'], bosch_hsg7584b1:['HSG7584B1',false,'pro'],
  bosch_cmg7241b1b:['CMG7241B1B',true,'tft'], bosch_cmg7361b1b:['CMG7361B1B',true,'plus'],
  bosch_cmg7761b1b:['CMG7761B1B',true,'plus'], bosch_cmg778nb1:['CMG778NB1',true,'pro'],
  bosch_csg7361b1:['CSG7361B1',true,'plus'], bosch_csg7584b1:['CSG7584B1',true,'pro'],
});
// MBA578BS7B: exact OEM 888 x 594 mm stainless Series 6 double oven.
const BOSCH_DOUBLE_MODEL = "bosch_mba578bs7b";
const boschDoubleFront = () => `
<defs>${DEFS}
  <linearGradient id="ID-bdo-steel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d1d3d3"/><stop offset=".36" stop-color="#afb4b6"/><stop offset=".68" stop-color="#eeeef0"/><stop offset="1" stop-color="#8b9296"/></linearGradient>
  <linearGradient id="ID-bdo-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#25282b"/><stop offset=".4" stop-color="#101214"/><stop offset="1" stop-color="#08090b"/></linearGradient>
  <radialGradient id="ID-bdo-knob"><stop stop-color="#edf0f0"/><stop offset=".5" stop-color="#9da3a5"/><stop offset=".84" stop-color="#d5d9d9"/><stop offset="1" stop-color="#62696b"/></radialGradient>
  <pattern id="ID-bdo-mesh" width=".7" height=".7" patternUnits="userSpaceOnUse"><path d="M0 .3h.7" stroke="#66686a" opacity=".28" stroke-width=".12"/></pattern>
</defs><g class="bosch-oven bosch-double" data-model="${BOSCH_DOUBLE_MODEL}" data-housing="double" data-panel="knob-lcd" data-view="front" role="img" aria-label="Bosch MBA578BS7B straight-on double oven front">
  <ellipse cx="60" cy="133.7" rx="43" ry="3.3" fill="url(#ID-shadow)"/>
  <rect x="18" y="6" width="84" height="126" rx=".3" fill="#17191b" stroke="#737779" stroke-width=".55"/>
  <rect x="18.1" y="6.2" width="83.8" height="13.8" fill="url(#ID-bdo-steel)"/>
  <g stroke="#707476" fill="none" stroke-width=".28">${[28.5,44.5,75.5,91.5].map((x,i)=>`<path d="M${x-5} 10.3q5-4.3 10 0" stroke-dasharray=".9 .9"/><path d="M${x-4.8} 15h1m7.6 0h1"/><circle cx="${x}" cy="14" r="3.05" fill="url(#ID-bdo-knob)" stroke="#707779" stroke-width=".45"/><path d="M${x} 12.2v1.3" stroke="#e5e6e6" stroke-width=".55"/>`).join('')}</g>
  <rect x="50.6" y="8.5" width="18.8" height="9.6" rx=".35" fill="#232426" stroke="#747879" stroke-width=".4"/>
  <text class="lcd bdo-lcd" x="60" y="12.5" text-anchor="middle" dominant-baseline="middle">--</text>
  <path d="M54 15.5h12" stroke="#7a8589" stroke-width=".28" stroke-dasharray="1 .8"/>
  <path class="bo-cycle" d="M52 17.1h16" fill="none" stroke="#79cdf1" stroke-width=".65" stroke-dasharray="1.6 1.2" stroke-linecap="round"/>
  <path d="M18.5 20.6h83" stroke="#050608" stroke-width="1"/>
  ${[[1,21,57,24.4,33,15],[2,63.2,131.8,67,76.5,36]].map(([n,top,bottom,grip,wy,wh])=>`
    <g class="bdo-door bdo-door-${n}">
      <rect x="18.3" y="${top}" width="83.4" height="${bottom-top}" rx=".25" fill="url(#ID-bdo-glass)" stroke="#45494b" stroke-width=".4"/>
      <rect x="30.1" y="${wy}" width="59.8" height="${wh}" rx=".3" fill="#0c0d0e" stroke="#303234" stroke-width=".3"/>
      <rect x="30.1" y="${wy}" width="59.8" height="${wh}" fill="url(#ID-bdo-mesh)"/>
      <path d="M30.5 ${wy+wh*.62}H89.5" stroke="#45484a" opacity=".4" stroke-width=".7"/>
      <path d="M26.2 ${grip+1.5}h67.6" stroke="#030405" stroke-width="3.9"/>
      <rect x="26.2" y="${grip}" width="67.6" height="2.6" rx=".4" fill="url(#ID-bdo-steel)" stroke="#85898c" stroke-width=".25"/>
      <g class="bdo-cavity bdo-cavity-${n}" data-state="missing" data-motion="false" aria-label="Optional mapped cavity ${n} report">
        <circle cx="35.2" cy="${wy+wh-4}" r="2.5" fill="#14191e" stroke="#a2a6ab" stroke-width=".35"/>
        <circle class="bdo-motion" cx="35.2" cy="${wy+wh-4}" r="2" fill="none" stroke-width=".62" stroke-dasharray="2 1.1"/>
        <text class="bdo-cavity-label" x="39.2" y="${wy+wh-3.7}" font-size="3" text-anchor="start" dominant-baseline="middle">—</text>
      </g>
    </g>`).join('')}
  <rect x="18.2" y="57" width="83.6" height="6.2" fill="#16181a"/><path d="M18.3 58.2h83.4m-83.4 3.4h83.4" stroke="#55585b" stroke-width=".35"/>
  <g class="bdo-door-report" role="img" aria-label="Reported door open, cavity unspecified"><rect x="74" y="58.4" width="5.5" height="3" rx=".4" fill="#252b30" stroke="#ecba6f" stroke-width=".55"/><path d="M75 59.1h3.3l.7 1.6h-4" fill="none" stroke="#ecba6f" stroke-width=".45"/></g>
  <g class="bo-lock" fill="none" stroke="#d2d7d8" stroke-width=".6"><rect x="82" y="58.5" width="3.5" height="2.8" rx=".45"/><path d="M82.7 58.6v-1.2a1 1 0 0 1 2.1 0v1.2"/></g>
</g>`;
const boschOvenFront = model => {
  const [sku,compact,panel] = BOSCH_OVENS[model], top=compact?32:19, bottom=compact?113:123;
  const h=bottom-top, doorTop=top+20, grip=top+24, winTop=top+33,winH=compact?29:48, mid=winTop+winH/2;
  const screenW=panel==='pro'?31:panel==='plus'?16:11, screenH=panel==='pro'?11:screenW;
  return `<defs>
    ${DEFS}
    <linearGradient id="ID-bo-frame" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#111215"/><stop offset=".35" stop-color="#343539"/><stop offset=".65" stop-color="#202124"/><stop offset="1" stop-color="#0c0d10"/></linearGradient>
    <linearGradient id="ID-bo-glass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#08090b"/><stop offset=".3" stop-color="#212226"/><stop offset=".72" stop-color="#1b1c20"/><stop offset="1" stop-color="#08090a"/></linearGradient>
    <linearGradient id="ID-bo-handle" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#55565a"/><stop offset=".25" stop-color="#e0e0d9"/><stop offset=".55" stop-color="#b7b6ad"/><stop offset="1" stop-color="#333438"/></linearGradient>
    <pattern id="ID-bo-mesh" width="1.4" height="1.4" patternUnits="userSpaceOnUse"><circle cx=".7" cy=".7" r=".26" fill="#050607" opacity=".44"/></pattern>
  </defs><g class="built-in bosch-oven" data-model="${model}" data-panel="${panel}" data-housing="${compact?'compact':'full'}" role="img" aria-label="Bosch ${sku}">
    <ellipse cx="60" cy="${bottom+2}" rx="52" ry="4" fill="url(#ID-shadow)"/>
    <rect x="8" y="${top}" width="104" height="${h}" rx=".55" fill="url(#ID-bo-frame)" stroke="#050607" stroke-width=".65"/>
    <rect x="10" y="${doorTop}" width="100" height="${h-20}" fill="#111214"/>
    <rect x="21" y="${winTop-2}" width="78" height="${winH+7}" rx="1" fill="#171b21" stroke="#595b60" stroke-width=".7"/>
    <g class="bo-cavity" stroke="#55595f" fill="none"><circle cx="60" cy="${mid}" r="${compact?8:12}"/><circle cx="60" cy="${mid}" r="${compact?5:9}"/>${Array.from({length:8},(_,i)=>`<path d="M60 ${mid}q4 -3 2 -6" transform="rotate(${i*45} 60 ${mid})"/>`).join('')}<path d="M25 ${winTop+winH-5}H95M25 ${winTop+winH-3}H95M24 ${mid+4}h9m54 0h9"/></g>
    <rect class="ilight" x="22" y="${winTop}" width="76" height="${winH}" fill="url(#ID-warm)" opacity="0"/>
    <path class="element" d="M26 ${winTop+4}h6l4-2 5 2 5-2 5 2 5-2 5 2 5-2 5 2 5-2 5 2 5-2 4 2h5"/>
    <g class="haze"><path d="M42 ${mid+12}q-4-5 0-10t0-10M78 ${mid+12}q-4-5 0-10t0-10"/></g>
    <g class="bo-door" style="--bo-hinge:${bottom}px">
      <path d="M8 ${doorTop}H112V${bottom}H8ZM21 ${winTop}H99V${winTop+winH}H21Z" fill-rule="evenodd" fill="url(#ID-bo-glass)"/>
      <rect x="21" y="${winTop}" width="78" height="${winH}" fill="url(#ID-bo-mesh)"/><path d="M21 ${winTop}H60L21 ${winTop+winH-4}Z" fill="#fff" opacity=".035"/>
      <path d="M12 ${grip+1}h96" stroke="#020305" stroke-width="3.6"/><rect x="12" y="${grip}" width="96" height="2.8" rx="1" fill="url(#ID-bo-handle)"/>
      <text x="60" y="${grip+1.9}" font-size="2" text-anchor="middle" font-family="Arial" font-weight="bold" fill="#59595c">BOSCH</text>
    </g>
    <rect x="8" y="${top}" width="104" height="20" fill="url(#ID-bo-frame)"/><path d="M19 ${doorTop-1}H101" stroke="#050607" stroke-width="1.5"/>
    ${panel==='pro'?`<rect x="${60-screenW/2}" y="${top+3}" width="${screenW}" height="${screenH}" rx=".9" fill="#08090b" stroke="#43444a" stroke-width=".55"/><circle cx="49" cy="${top+8.5}" r="4.2" fill="#17191f" stroke="#4b596f" stroke-width=".45"/>`:`<circle cx="60" cy="${top+9}" r="${screenW/2}" fill="#0e1015" stroke="#82838a" stroke-width=".8"/><circle class="bo-ring" cx="60" cy="${top+9}" r="${screenW/2-1.2}" fill="#11151b" stroke="#6c6d77" stroke-width=".6"/>`}
    <text x="${panel==='pro'?64:60}" y="${top+9.35}" class="lcd bo-lcd" style="font-size:${panel==='pro'?3.8:panel==='plus'?3.4:2.9}px" text-anchor="middle" dominant-baseline="middle">--</text>
    <g stroke="#a0a0a2" fill="none" stroke-width=".42">${[36,41,79,84].map(x=>`<circle cx="${x}" cy="${top+9}" r=".85"/>`).join('')}<path d="M31 ${top+8}v2m58 -2v2M45 ${top+8}h2m26 0h2"/></g>
    <path class="bo-cycle" d="M${60-screenW/2+1} ${top+16.5}H${60+screenW/2-1}" stroke="#6fc4fb" stroke-width=".8" stroke-linecap="round" stroke-dasharray="2 1.5" fill="none"/>
    <g class="bo-lock" fill="none" stroke="#b6bbc5" stroke-width=".7"><rect x="90" y="${top+9}" width="3.6" height="3" rx=".5"/><path d="M90.8 ${top+9}v-1.5a1 1 0 0 1 2 0V${top+9}"/></g>
  </g>`;
};
const ovensView = (model) => {
  if (model===BOSCH_DOUBLE_MODEL) return boschDoubleFront();
  if (Object.hasOwn(BOSCH_OVENS,model)) return boschOvenFront(model);
  const brand = new Map([["bosch_hbg7741b1b", "BOSCH"], ["siemens_hb776g1b1b", "SIEMENS"], ["neff_b54cr71n0b", "NEFF"]]).get(model);
  if (!brand) return "";
  const bosch = brand === "BOSCH", neff = brand === "NEFF", siemens = brand === "SIEMENS";
  const edge = neff ? 14 : 9, handle = neff ? 17 : 13;
  return `<defs>${DEFS}
    <linearGradient id="ID-glass" x2=".6" y2="1"><stop stop-color="#313239"/><stop offset=".45" stop-color="#15161b"/><stop offset="1" stop-color="#050609"/></linearGradient>
    <pattern id="ID-mesh" width="1.5" height="1.5" patternUnits="userSpaceOnUse"><circle cx=".7" cy=".7" r=".35" fill="#111214" opacity=".32"/></pattern>
  </defs>
  <g class="built-in">
    <ellipse cx="60" cy="124" rx="56" ry="4" fill="url(#ID-shadow)"/>
    <rect x="6" y="16" width="108" height="108" rx=".8" fill="${neff ? 'url(#ID-inox)' : '#050607'}"/>
    <rect x="${edge-2}" y="16" width="${124-2*edge}" height="108" fill="url(#ID-glass)"/>
    <rect x="${edge}" y="34" width="${120-2*edge}" height="1.8" fill="${siemens ? 'url(#ID-chrome)' : '#070708'}"/>
    <path d="M24 36h72" stroke="#000" stroke-width="1.3"/>
    ${bosch ? '<circle cx="60" cy="25" r="8.1" fill="#101014" stroke="#58575c" stroke-width="1.4"/><circle cx="60" cy="25" r="6.9" fill="none" stroke="#e14451"/>' :
      `<rect x="45" y="19" width="30" height="11.5" rx="1" fill="#08090c"/>
       <path d="M46 30h28" stroke="${neff ? '#c24638' : '#35c5da'}" stroke-width=".7"/>`}
    <g transform="translate(60 25) scale(${bosch ? '.31' : '.62'})"><text class="lcd" text-anchor="middle" dominant-baseline="central">OFF</text></g>
    <circle class="led l1" cx="32" cy="25" r="1.1"/>
    <path d="M37 25h6m34 0h12" stroke="#aaa" stroke-width=".9" stroke-dasharray="1.5 3"/>
    <rect x="${handle}" y="41" width="${120-handle*2}" height="4" rx=".6" fill="#07080a"/>
    <rect x="${handle}" y="40" width="${120-handle*2}" height="3.2" rx=".6" fill="${siemens ? '#26272b' : 'url(#ID-chrome)'}"/>
    <rect x="21" y="51" width="78" height="53" rx=".8" fill="#141313"/>
    <rect class="ilight" x="21" y="51" width="78" height="53" fill="url(#ID-warm)"/>
    <g stroke="#555" fill="none"><circle cx="60" cy="77" r="13"/><circle cx="60" cy="77" r="10"/>
      ${Array.from({length:8},(_,i)=>`<path d="M60 76q5-3 3-8" transform="rotate(${i*45} 60 77)"/>`).join("")}</g>
    <path class="element" d="M26 57h6l4-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 4 3h5"/>
    <path d="M24 92h72M24 94h72M24 82h6m60 0h6M24 72h6m60 0h6" stroke="#909098"/>
    <g class="haze"><path d="M42 87q-4-5 0-10t0-10M78 87q-4-5 0-10t0-10"/></g>
    <rect x="21" y="51" width="78" height="53" fill="url(#ID-mesh)"/>
    <path d="M21 51h49l-49 39z" fill="white" opacity=".045"/>
    <text x="60" y="${siemens ? 114 : 42.45}" font-weight="bold" font-size="${siemens ? 3.2 : 2.4}" text-anchor="middle" fill="${siemens ? '#bbb' : '#333'}">${brand}</text>
  </g>`;
};

SVG.oven = (c) => ovensView(c?.model) || `
<defs>${DEFS}<clipPath id="ID-win"><rect x="22" y="56" width="76" height="56" rx="4"/></clipPath>
<linearGradient id="ID-cavity" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3330"/><stop offset="1" stop-color="#181412"/></linearGradient></defs>
<ellipse cx="60" cy="133" rx="52" ry="5" fill="url(#ID-shadow)"/>
<rect x="10" y="10" width="100" height="120" rx="5" fill="url(#ID-inox)" stroke="#949ca5" stroke-width=".8"/>
<rect x="10" y="10" width="100" height="22" rx="5" fill="url(#ID-dark)"/>
<rect x="10" y="26" width="100" height="6" fill="url(#ID-dark)"/>
<circle cx="24" cy="21" r="7" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<circle cx="24" cy="21" r="4.6" fill="#2a3036"/><g class="knob"><line x1="24" y1="21" x2="24" y2="17.2" stroke="#e7eaed" stroke-width="1.3" stroke-linecap="round"/></g>
<circle cx="96" cy="21" r="7" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<circle cx="96" cy="21" r="4.6" fill="#2a3036"/><line x1="96" y1="21" x2="99" y2="18.5" stroke="#e7eaed" stroke-width="1.3" stroke-linecap="round"/>
${lcd(43, 15, 34, 12)}
<circle class="led l1" cx="38" cy="21" r="1.3"/>
<rect x="14" y="36" width="92" height="90" rx="3" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".6"/>
<rect x="20" y="40.5" width="80" height="4.5" rx="2.25" fill="url(#ID-chrome)" stroke="#7d858e" stroke-width=".5"/>
<rect x="24" y="44.5" width="3" height="4" fill="#8f979f"/><rect x="93" y="44.5" width="3" height="4" fill="#8f979f"/>
<rect x="22" y="56" width="76" height="56" rx="4" fill="url(#ID-cavity)"/>
<g clip-path="url(#ID-win)">
  <rect class="ilight" x="22" y="56" width="76" height="56" fill="url(#ID-warm)"/>
  <path class="element" d="M26 61h8l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3h8"/>
  <path d="M24 97h72M24 99.5h72" stroke="#8d8680" stroke-width=".9"/>
  <path d="M36 97l3-10h42l3 10z" fill="#b5442f"/>
  <path d="M39 87q21-8 42 0z" fill="#d06a3c"/>
  <ellipse cx="60" cy="86.5" rx="5" ry="1.4" fill="#5b2a1a"/>
  <path d="M42 90h36" stroke="#e48a5c" stroke-width=".8"/>
  <g class="haze"><path d="M44 82q-3-5 0-10t0-10M60 80q-3-5 0-10t0-10M76 82q-3-5 0-10t0-10"/></g>
</g>
<path d="M22 70L44 56h16L22 82z" fill="#fff" opacity=".08"/>
<rect x="22" y="56" width="76" height="56" rx="4" fill="none" stroke="#5d656d" stroke-width="1.2"/>
<rect x="14" y="118" width="92" height="8" rx="1.5" fill="#000" opacity=".12"/>`;
