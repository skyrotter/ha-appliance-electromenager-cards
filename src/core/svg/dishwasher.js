// Miele G7000 exact OEM material identities. Panel-ready products have customer cabinetry,
// not an exposed OEM steel/black door. The separated report badge is not a physical display.
const MIELE_DW=Object.freeze({
 miele_g7410_sc_bw:{label:"Miele G 7410 SC AutoDos · Brilliant White",material:11870240,w:598,h:845,finish:"brilliant_white",panel:"white_fascia",front:"freestanding",handle:"recess"},
 miele_g7410_sc_clst:{label:"Miele G 7410 SC AutoDos · CleanSteel",material:11870250,w:598,h:845,finish:"cleansteel",panel:"black_fascia",front:"freestanding",handle:"recess"},
 miele_g7196_scvi_sf:{label:"Miele G 7196 SCVi SF AutoDos · Clean Touch Steel",material:12496710,w:598,h:855,finish:"clean_touch_steel",panel:"hidden_steel",front:"prefinished",handle:"pureline"},
 miele_g7596_scvi:{label:"Miele G 7596 SCVi · Panel-ready",material:11388280,w:598,h:855,finish:"customer_cabinet",panel:"hidden_black",front:"panel_ready",handle:"none"},
 miele_g7771_scvi_gala:{label:"Miele G 7771 SCVi AD 125 Gala Ed. · Panel-ready",material:12472510,w:598,h:805,finish:"customer_cabinet",panel:"hidden_obsidian",front:"panel_ready",handle:"cabinet"},
 miele_g7695_scvi_xxl:{label:"Miele G 7695 SCVi XXL AutoDos K2O · Panel-ready",material:11886930,w:598,h:845,finish:"customer_cabinet",panel:"hidden_cleansteel_obsidian",front:"panel_ready",handle:"none"},
 miele_g7966_scvi_xxl:{label:"Miele G 7966 SCVi XXL AutoDos · Panel-ready",material:11388300,w:598,h:855,finish:"customer_cabinet",panel:"hidden_mtouch",front:"panel_ready",handle:"none"},
 miele_g7658_scvi_xxl:{label:"Miele G 7658 SCVi XXL AutoDos · Panel-ready",material:12912190,w:598,h:845,finish:"customer_cabinet",panel:"hidden_obsidian",front:"panel_ready",handle:"cabinet"}
});
const mieleDwModel=c=>Object.hasOwn(MIELE_DW,c?.model)?MIELE_DW[c.model]:null;
const mieleDwState=(id,e)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="sensor"||e.attributes?.device_class!=="enum"?"unknown":String(e.state)==="not_connected"?"unavailable":["off","on","programmed","waiting_to_start","in_use","pause","program_ended","failure","program_interrupted","idle","rinse_hold","service","autocleaning"].includes(String(e.state))?String(e.state):"unknown";
const mieleDwEnum=(id,e)=>domainOf(id)==="sensor"&&e?.attributes?.device_class==="enum"?String(e.state):"unknown";
const mieleDwBinary=(id,e,cls)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="binary_sensor"||e.attributes?.device_class!==cls?"unknown":["on","off"].includes(e.state)?e.state:"unknown";
const mieleDwView=(c,m)=>{
 const h=117,w=h*m.w/m.h,x=60-w/2,y=5,cab=m.front==="panel_ready",white=m.finish==="brilliant_white",fill=cab?"url(#ID-miel-cab)":white?"url(#ID-miel-white)":"url(#ID-miel-steel)",free=m.front==="freestanding";
 const fascia=free?`<rect x="${x+1}" y="${y+4}" width="${w-2}" height="17" fill="${fill}"/><rect x="${x+7}" y="${y+9}" width="${w-14}" height="9" rx=".45" fill="${white?'#d3d6d3':'#252829'}" stroke="#747a7f" stroke-width=".35"/><rect x="52" y="${y+10.5}" width="16" height="5.6" fill="#171b20"/><path d="M${x+10} ${y+13}h18M${60+11} ${y+13}h18" stroke="${white?'#8d9394':'#a5a9a9'}" stroke-width=".65" stroke-dasharray="1.1 2"/><text x="${x+w-12}" y="${y+19.5}" fill="#565c62" font-size="2.6" text-anchor="middle">Miele</text><path d="M${x+9} ${y+6}h${w-18}" stroke="#757b80" stroke-width="1.5"/><path d="M${x} ${y+22}h${w}" stroke="#6d7276" stroke-width=".5"/>`:"";
 const handle=m.handle==="pureline"?`<rect x="${x+4}" y="${y+11}" width="${w-8}" height="5.4" rx=".4" fill="url(#ID-miel-steel)" stroke="#6c7278" stroke-width=".45"/><path d="M${x+4} ${y+15.7}h${w-8}" stroke="#70767b" stroke-width=".75"/>`:m.handle==="cabinet"?`<path d="M${x+14} ${y+12}v5h${w-28}v-5" fill="none" stroke="#808589" stroke-width="2.8" stroke-linejoin="round"/>`:"";
 return `<defs>${DEFS}<linearGradient id="ID-miel-white"><stop stop-color="#d7d9d7"/><stop offset=".55" stop-color="#f5f6f4"/><stop offset="1" stop-color="#dfe1df"/></linearGradient><linearGradient id="ID-miel-steel"><stop stop-color="#90969a"/><stop offset=".62" stop-color="#d2d5d5"/><stop offset="1" stop-color="#969da0"/></linearGradient><linearGradient id="ID-miel-cab"><stop stop-color="#bdb7ad"/><stop offset=".55" stop-color="#d0c8bd"/><stop offset="1" stop-color="#b8b1a6"/></linearGradient></defs><g class="miele-dw" data-model="${c.model}" data-material="${m.material}" data-view="front" data-finish="${m.finish}" data-panel="${m.panel}" data-front="${m.front}" data-handle="${m.handle}" data-width="${m.w}" data-height="${m.h}" data-operation="unmapped" data-phase="none" data-door="unmapped" data-fault="false"><ellipse cx="60" cy="124" rx="47" ry="3.5" fill="url(#ID-shadow)"/><rect class="miele-dw-chassis" x="${x}" y="${y}" width="${w}" height="${h}" rx=".3" fill="${fill}" stroke="#686e70" stroke-width=".45"/><rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-10}" rx=".4" fill="${fill}" stroke="#a0a19e" stroke-width=".4"/>${free?`<path d="M${x} ${y+3}h${w}" stroke="#878d91" stroke-width=".8"/>`:""}${fascia}${handle}<rect x="${x}" y="${y+h-10}" width="${w}" height="10" fill="${cab?'#605a54':m.front==='prefinished'?'#20242a':fill}"/><path d="M${x} ${y+h-10}h${w}" stroke="#53595e" stroke-width=".65"/><g class="miele-dw-badge" transform="translate(60 126)"><rect x="-20" y="0" width="40" height="11" rx="2" fill="#15191e" stroke="#6e777c" stroke-width=".5"/><circle class="miele-dw-dot" cx="-15" cy="5.5" r="1.6" fill="#777d82"/><g transform="translate(1 5.5) scale(.52)"><text class="lcd" text-anchor="middle" dominant-baseline="central" fill="#e0e6eb">--</text></g><path class="miele-dw-door" d="M13 2.5v6h3v-6z" fill="none" stroke="#ffcf89" stroke-width=".7" opacity="0"/></g></g>`;
};
/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */
SVG.dishwasher = c => mieleDwModel(c)?mieleDwView(c,mieleDwModel(c)):`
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
