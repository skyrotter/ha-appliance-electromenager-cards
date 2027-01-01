// Exact fully integrated Haier dishwashers: user cabinetry, hidden model-specific controls.
const HON_DISH=Object.freeze({haier_xib_3b2sfs_80:{panel:"silver",w:598,h:820},haier_xib_6b2d3fb:{panel:"black",w:598,h:820}});
const honDishModel=c=>Object.hasOwn(HON_DISH,c?.model)?HON_DISH[c.model]:null;
const honDishView=(c,m)=>`<defs>${DEFS}<linearGradient id="ID-hondwcab" x2="1" y2="1"><stop stop-color="#cbc3b7"/><stop offset="1" stop-color="#a8a094"/></linearGradient></defs><g class="hon-dish" data-model="${c.model}" data-view="front" data-finish="customer_cabinet" data-hidden-panel="${m.panel}" data-operation="unknown" data-phase="none" data-door="unmapped"><ellipse cx="60" cy="134" rx="47" ry="4" fill="url(#ID-shadow)"/><rect x="13" y="9" width="94" height="123" rx=".4" fill="#333638"/><rect x="14.2" y="10" width="91.6" height="115" rx=".4" fill="url(#ID-hondwcab)" stroke="#a1998e" stroke-width=".5"/><path d="M15 13h90" stroke="#e6e0d8" stroke-width=".7"/><rect x="17" y="127" width="86" height="4" fill="#3d3a36"/><g class="hon-dish-badge" transform="translate(91 115)"><rect x="-20" y="0" width="34" height="11" rx="2" fill="#15191e" stroke="#6d757c" stroke-width=".5"/><circle class="hon-dish-dot" cx="-16" cy="5.5" r="1.6" fill="#687178"/><g transform="translate(-3 5.5) scale(.5)"><text class="lcd" text-anchor="middle" dominant-baseline="central" fill="#e0e6eb">--</text></g><path class="hon-dish-door" d="M7 2v7h3v-7z" fill="none" stroke="#ffcf89" stroke-width=".6" opacity="0"/></g></g>`;
const honDishState=(id,e)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="sensor"?"unknown":new Map([["ready","ready"],["running","running"],["pause","paused"],["scheduled","delayed"],["error","error"],["test","test"],["ending","ending"],["off","off"]]).get(String(e.state).trim().toLowerCase())||"unknown";
const honDishPhase=(id,e)=>domainOf(id)==="sensor"&&e?new Map([["prewash","prewash"],["washing","wash"],["rinse","rinse"],["hot_rinse","rinse"],["drying","dry"]]).get(String(e.state).trim().toLowerCase())||"unknown":"unknown";
/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */
SVG.dishwasher = (c) => honDishModel(c) ? honDishView(c,honDishModel(c)) : `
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
