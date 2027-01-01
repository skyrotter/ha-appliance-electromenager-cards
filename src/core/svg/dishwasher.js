/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */
SVG.dishwasher = () => `
<defs>${DEFS}<clipPath id="ID-win"><rect x="22" y="38" width="76" height="76" rx="4"/></clipPath>
<clipPath id="ID-dwd"><path clip-rule="evenodd" d="M13 23H107V118H13ZM26 38H94a4 4 0 0 1 4 4V110a4 4 0 0 1 -4 4H26a4 4 0 0 1 -4 -4V42a4 4 0 0 1 4 -4Z"/></clipPath>
<linearGradient id="ID-tub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b646d"/><stop offset="1" stop-color="#2c3238"/></linearGradient></defs>
<ellipse class="floorlight" cx="60" cy="135" rx="9" ry="2.2"/>
<ellipse cx="60" cy="133" rx="50" ry="5" fill="url(#ID-shadow)"/>
<g>
  <rect x="14" y="8" width="92" height="120" rx="6" fill="url(#ID-inox)" stroke="#9aa2ab" stroke-width=".8"/>
  <rect x="14" y="8" width="92" height="15" rx="6" fill="url(#ID-dark)"/>
  <rect x="14" y="17" width="92" height="6" fill="url(#ID-dark)"/>
  ${lcd(45, 10, 30, 11)}
  <circle class="led l1" cx="22" cy="15.5" r="1.4"/><circle class="led l2" cx="28" cy="15.5" r="1.4"/>
  <circle class="led l4" cx="34" cy="15.5" r="1.4"/>
  <rect x="82" y="12.5" width="7" height="6" rx="1.5" fill="#3b424a" stroke="#58616b" stroke-width=".5"/>
  <rect x="92" y="12.5" width="7" height="6" rx="1.5" fill="#3b424a" stroke="#58616b" stroke-width=".5"/>
  <rect x="17" y="24" width="86" height="94" rx="3" fill="#8d959f"/><rect x="19" y="26" width="82" height="91" rx="3" fill="url(#ID-tub)"/>
  <path d="M20.5 62v8M99.5 62v8M20.5 100v8M99.5 100v8" stroke="#aab2ba" stroke-width="1.2"/>
  <g clip-path="url(#ID-win)">
    <g class="wash-light"><rect x="22" y="38" width="76" height="76" fill="#8fd3ff" opacity=".18"/></g>
    <path d="M26 62h68M26 66h68" stroke="#aab2ba" stroke-width="1.1"/>
    <path d="M30 62v-8M42 62v-8M54 62v-8M66 62v-8M78 62v-8M90 62v-8" stroke="#aab2ba" stroke-width=".7"/>
    <path d="M32 61l2-12h7l2 12z M47 61l2-12h7l2 12z M65 61l2-12h7l2 12z M80 61l2-12h7l2 12z" fill="#dff3ff" opacity=".7" stroke="#fff" stroke-width=".5"/>
    <path d="M26 100h68M26 104h68" stroke="#aab2ba" stroke-width="1.1"/>
    <ellipse cx="33" cy="88" rx="3.2" ry="13" fill="#f6f7f9" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="43" cy="88" rx="3.2" ry="13" fill="#f6f7f9" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="53" cy="88" rx="3.2" ry="13" fill="#f6f7f9" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="63" cy="91" rx="2.6" ry="10" fill="#e7f1fb" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="72" cy="91" rx="2.6" ry="10" fill="#e7f1fb" stroke="#c8ced5" stroke-width=".6"/>
    <path d="M80 99l3-14h9l3 14z" fill="#c4473a"/>
    <g class="arm arm-top"><rect x="36" y="68" width="48" height="2.6" rx="1.3" fill="#9aa3ad"/></g>
    <g class="arm arm-bot"><rect x="30" y="107" width="60" height="3" rx="1.5" fill="#9aa3ad"/></g>
    <circle cx="60" cy="69.3" r="2" fill="#7d868f"/><circle cx="60" cy="108.5" r="2.4" fill="#7d868f"/>
    <g class="jets">
      <path d="M40 106l-6-38M50 106l-2-40M70 106l2-40M80 106l6-38M45 67l-4-22M75 67l4-22"/>
    </g>
    <g class="drops">
      <circle cx="35" cy="44" r="1"/><circle cx="52" cy="46" r="1.2"/><circle cx="68" cy="43" r="1"/><circle cx="86" cy="47" r="1.1"/>
    </g>
    <g class="steam-in"><path d="M40 112q-4-10 2-18t0-16M60 112q-4-10 2-18t0-16M80 112q-4-10 2-18t0-16"/></g>
  </g>
  <rect x="14" y="118" width="92" height="10" rx="2" fill="#2b3036"/>
  <g class="dw-f"><g clip-path="url(#ID-dwd)"><rect x="14" y="8" width="92" height="120" rx="6" fill="url(#ID-inox)" stroke="#9aa2ab" stroke-width=".8"/></g>
  <rect x="40" y="26" width="40" height="5" rx="2.5" fill="#7c848d"/>
  <rect x="41" y="26" width="38" height="2.4" rx="1.2" fill="#2f353b" opacity=".6"/>
    <rect x="22" y="38" width="76" height="76" rx="4" fill="url(#ID-gloss)"/>
    <rect x="22" y="38" width="76" height="76" rx="4" fill="none" stroke="#7e8790" stroke-width="1.2"/></g>
  <g class="dw-b"><path d="M15 118H105L112 131H8Z" fill="url(#ID-inox)" stroke="#8a929b" stroke-width=".6"/><path d="M8 131H112V134.5Q112 136 110.5 136H9.5Q8 136 8 134.5Z" fill="#8b939c"/>
    <path d="M20 119.8H100L105 129H15Z" fill="#dfe3e7" stroke="#a7afb8" stroke-width=".5"/><path d="M48 122H62L63 127H47Z" fill="#59616a"/><path d="M66 122H73L74.4 127H66.8Z" fill="#7d868f"/></g>
</g>`;

// Verified Siemens exact UK Home Connect dishwasher fronts. Fully integrated
// facade is customer-supplied; only the open top control panel is OEM-visible.
const SIEMENS_DISHWASHERS = Object.freeze({
 siemens_sn95ex12cg:["SN95EX12CG",815,598,"built","cabinet","dark"],
 siemens_sn95zx62cg:["SN95ZX62CG",815,598,"built","cabinet","dark"],
 siemens_sn97t801ce:["SN97T801CE",815,598,"built","cabinet","premium"],
 siemens_sn97tx02ce:["SN97TX02CE",815,598,"built","cabinet","premium"],
 siemens_sn61hx02tg:["SN61HX02TG",815,598,"built","cabinet","entry"],
 siemens_sn61ix00tg:["SN61IX00TG",815,598,"built","cabinet","entry"],
 siemens_sr93ex25mg:["SR93EX25MG",815,448,"built","cabinet","silver"],
 siemens_sx97t801ce:["SX97T801CE",865,598,"built","cabinet","premium"],
 siemens_sn95yx02cg:["SN95YX02CG",815,598,"built","cabinet","dark"],
 siemens_sn73hx03vg:["SN73HX03VG",815,598,"built","cabinet","silver"],
 siemens_sn61hx00kg:["SN61HX00KG",815,598,"built","cabinet","entry"],
 siemens_sx73hx03vg:["SX73HX03VG",865,598,"built","cabinet","silver"],
 siemens_sn27ti02ce:["SN27TI02CE",845,600,"free","steel","center"],
 siemens_sn25ei13ce:["SN25EI13CE",845,600,"free","steel","strip"],
 siemens_sn25ew13ce:["SN25EW13CE",845,600,"free","white","strip"],
 siemens_sn25ec13ce:["SN25EC13CE",845,600,"free","darksteel","strip"],
});
const siemensDwModel=c=>Object.hasOwn(SIEMENS_DISHWASHERS,c?.model)?SIEMENS_DISHWASHERS[c.model]:null;
const siemensDwFront=c=>{
 const [sku,hh,ww,form,finish,panel]=siemensDwModel(c),built=form==="built",h=hh*120/845,w=ww*120/845,x=60-w/2,b=130,y=b-h,doorY=built?y+1:y+4,doorH=b-doorY-11,plinth=b-10;
 const material=built?({white:"white",black:"darksteel",stainless:"steel",inox:"steel",black_steel:"darksteel"}[c.finish]||"cabinet"):finish;
 const controls=(cy,hidden=false)=>{
  const dark=panel!=="silver",wide=panel!=="center",px=wide?x+3:60-w*.15,pw=wide?w-6:w*.3,ph=hidden?5.4:panel==="center"?10.5:6.7,dy=cy+ph/2-1.5;
  return `<g class="${hidden?"sdw-hidden-control":"sdw-free-control"}"><rect x="${px}" y="${cy}" width="${pw}" height="${ph}" rx=".35" fill="${dark?"#22262b":"#aeb3b8"}" stroke="#62676d" stroke-width=".35"/><rect x="${60-5}" y="${cy+.65}" width="10" height="${ph-1.3}" rx=".35" fill="#11161b"/> ${wide?Array.from({length:12},(_,i)=>{const xx=px+2+i*(pw-4)/11;return Math.abs(xx-60)<6?"":`<path d="M${xx} ${dy}v1.1" stroke="${dark?"#666d73":"#5c6269"}" stroke-width=".45" stroke-linecap="round"/>`;}).join(""):""}</g>`;
 };
 const rack=(r)=>`<g fill="none" stroke="#aeb6be" stroke-width=".65"><rect x="${x+7}" y="${r-10}" width="${w-14}" height="12" rx=".8"/><path d="M${x+7} ${r-1}h${w-14}M${x+7} ${r+2}h${w-14}"/>${Array.from({length:Math.floor(w/6)},(_,i)=>`<path d="M${x+8+i*(w-16)/(Math.floor(w/6)-1)} ${r-8}v8"/>`).join("")}</g>`;
 return `<defs>${DEFS}<linearGradient id="ID-sdw-steel" x1="0" y1="0" x2="1" y2=".12"><stop stop-color="#7d8184"/><stop offset=".22" stop-color="#b7bbbd"/><stop offset=".51" stop-color="#d3d5d5"/><stop offset=".84" stop-color="#a5a9ac"/><stop offset="1" stop-color="#777a7e"/></linearGradient><linearGradient id="ID-sdw-darksteel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#222629"/><stop offset=".54" stop-color="#535658"/><stop offset="1" stop-color="#202427"/></linearGradient><linearGradient id="ID-sdw-white" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#d6d9da"/><stop offset=".5" stop-color="#f7f7f5"/><stop offset="1" stop-color="#d3d5d6"/></linearGradient><linearGradient id="ID-sdw-cabinet" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#d9d7d1"/><stop offset=".5" stop-color="#efede6"/><stop offset="1" stop-color="#d4d2cc"/></linearGradient><linearGradient id="ID-sdw-tub" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#656a70"/><stop offset="1" stop-color="#353a42"/></linearGradient></defs>
 <g class="siemens-dw" data-model="${sku}" data-view="front" data-installation="${form}" data-finish="${finish}" data-panel="${panel}" data-width="${ww}" data-height="${hh}" role="img" aria-label="Siemens ${sku}">
 <ellipse cx="60" cy="134" rx="${w*.55}" ry="3" fill="url(#ID-shadow)"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".7" fill="url(#ID-sdw-steel)" stroke="#3d4246" stroke-width=".5"/>
 <rect x="${x+3}" y="${doorY+1}" width="${w-6}" height="${doorH-1}" rx="1.7" fill="url(#ID-sdw-tub)" stroke="#949ca5" stroke-width=".7"/>
 <g class="sdw-racks">${rack(doorY+26)}${rack(doorY+57)}${rack(plinth-13)}</g>
 <g class="sdw-door" style="transform-origin:60px ${plinth}px"><rect x="${x+1}" y="${doorY}" width="${w-2}" height="${doorH}" rx=".45" fill="url(#ID-sdw-${material})" stroke="#6d7073" stroke-width=".4"/><path d="M${x+2} ${doorY+1}h${w-4}" stroke="#fff" stroke-opacity=".35" stroke-width=".45"/>
 ${built?"":controls(doorY+1)+`<rect x="${60-w*.135}" y="${doorY+(panel==="center"?8.6:8.0)}" width="${w*.27}" height="4.1" rx=".65" fill="#353a3e" stroke="#777c80" stroke-width=".25"/><path d="M${60-w*.12} ${doorY+(panel==="center"?9:8.4)}h${w*.24}" stroke="#c9cbcb" stroke-width=".6"/>`}
 ${built?"":`<text x="${x+w-2.8}" y="${doorY+14}" text-anchor="end" font-size="2.1" font-weight="700" fill="${finish==="darksteel"?"#d1d3d4":"#5a5d5f"}">SIEMENS</text>`}</g>
 <rect x="${x+1}" y="${plinth+.3}" width="${w-2}" height="9" rx=".4" fill="${built?"#32363a":`url(#ID-sdw-${material})`}"/>
 <path d="M${x+1} ${plinth}h${w-2}" stroke="#13171b" stroke-width="1.4"/>
 <g class="sdw-open-top"><path d="M${x+3} ${plinth-1}h${w-6}l2.5 10h-${w-1}Z" fill="url(#ID-sdw-steel)" stroke="#71777d" stroke-width=".45"/>${built?controls(plinth+1,true):""}</g>
 <g class="sdw-cycle" aria-hidden="true" transform="translate(${x+w+9} ${y+9})"><circle r="3.4" fill="none" stroke="var(--ac-hi,#5b9ad9)" stroke-width="1.15" stroke-dasharray="3 2"/></g>
 <g class="sdw-lock" aria-hidden="true" fill="none" stroke="#8a9eaa" stroke-width=".8" transform="translate(${x+w+9} ${y+21})"><rect x="-2" y="0" width="4" height="3" rx=".5"/><path d="M-1.2 0v-1.5a1.2 1.2 0 0 1 2.4 0v1.5"/></g>
 </g>`;
};
const SIEMENS_DW_BASE=SVG.dishwasher;
SVG.dishwasher=c=>siemensDwModel(c)?siemensDwFront(c):SIEMENS_DW_BASE(c);
