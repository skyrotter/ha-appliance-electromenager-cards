// Exact 60 cm integrated AEG/Electrolux units. Cabinet panel is furnished by the kitchen owner.
// The status plaque is a symbolic UI annotation outside the appliance, not a floor projection or physical control.
const ELUX_DISH = Object.freeze({
  aeg_fsk83828p: {pnc:"911434654",controls:"quickselect",mechanism:"comfortlift",floor:"beam",height:818},
  electrolux_eeg68600w: {pnc:"911434834",controls:"quickselect",mechanism:"standard",floor:"timebeam",height:818},
  electrolux_eeg88520w: {pnc:"911438465",controls:"quickselect",mechanism:"standard",floor:"timebeam",height:818},
  aeg_gi7210b2sn: {pnc:"911472038",controls:"smartselect",mechanism:"standard",floor:"light",height:815},
  aeg_gi8200a2tn: {pnc:"911473025",controls:"smartselect",mechanism:"standard",floor:"light",height:815},
  aeg_fse76738p: {pnc:"911434829",controls:"quickselect",mechanism:"standard",floor:"timebeam",height:818},
  electrolux_eem69410w: {pnc:"911434689",controls:"quickselect",mechanism:"standard",floor:"beam",height:818},
  electrolux_eeg69410w: {pnc:"911434682",controls:"quickselect",mechanism:"standard",floor:"beam",height:818},
  electrolux_kegb9300w: {pnc:"911434683",controls:"quickselect",mechanism:"standard",floor:"beam",height:818},
  aeg_fss96828p: {pnc:"911437406",controls:"quickselect",mechanism:"comfortlift",floor:"beam",height:818},
  aeg_fsk96838p: {pnc:"911437407",controls:"quickselect",mechanism:"comfortlift",floor:"timebeam",height:818},
  aeg_gi8210x2pn: {pnc:"911473024",controls:"smartselect",mechanism:"push2open",floor:"time_on_floor",height:815},
  aeg_gi8200x5tn: {pnc:"911474018",controls:"smartselect",mechanism:"comfortlift",floor:"time_on_floor",height:815},
});
const eluxDishModel = (c) => Object.hasOwn(ELUX_DISH, c?.model) ? ELUX_DISH[c.model] : null;
const eluxDishState = (c, entity) => {
  const word=String(entity?.state ?? "").trim().toLowerCase();
  if (!entity || word === "unavailable") return "unavailable";
  if (domainOf(c.entity) === "binary_sensor" && entity.attributes?.device_class === "running") return word === "on" ? "running" : word === "off" ? "idle" : "unknown";
  if (domainOf(c.entity) !== "sensor") return "unknown";
  const states = { running:"running",run:"running",idle:"idle",ready:"ready",ready_to_start:"ready",on:"idle",power_on:"idle",off:"off",power_off:"off",standby:"standby",paused:"paused",pause:"paused",delayed:"delayed",delay_start:"delayed",delayed_start:"delayed",scheduled:"delayed",finished:"finished",end_of_cycle:"finished",complete:"finished",error:"error",alarm:"error",fault:"error" };
  return Object.hasOwn(states,word) ? states[word] : "unknown";
};
const eluxDishPhase = (s) => { const phases={ prewash:"prewash",mainwash:"wash",wash:"wash",coldrinse:"rinse",hotrinse:"rinse",extrarinse:"rinse",rinse:"rinse",drying:"dry",ado_drying:"dry" },word=String(s?.state ?? "").trim().toLowerCase(); return Object.hasOwn(phases,word)?phases[word]:"unknown"; };
const eluxDishNumeric = (entity) => { const raw=String(entity?.state ?? "").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Number.isFinite(Number(raw))?Number(raw):null; };
const eluxDishView = (c) => {
 const m=eluxDishModel(c);if(!m)return "";
 // All are fully integrated; exact physical width/height are close, the customer-supplied furniture front has no OEM colour.
 const h=110*m.height/818;
 return `<defs>${DEFS}<linearGradient id="ID-eluxdwpanel" x2=".8" y2="1"><stop stop-color="#f4f0e9"/><stop offset=".55" stop-color="#e4e0d8"/><stop offset="1" stop-color="#d6d3cd"/></linearGradient></defs>
 <g class="elux-dish" data-model="${c.model}" data-pnc="${m.pnc}" data-view="front" data-installation="integrated" data-finish="cabinet-supplied" data-controls="${m.controls}" data-mechanism="${m.mechanism}" data-floor="${m.floor}">
 <ellipse cx="60" cy="121" rx="44" ry="3" fill="url(#ID-shadow)"/><rect x="20" y="9" width="80" height="${h}" rx="1.2" fill="#62646a"/>
 <rect x="20" y="9" width="80" height="${h-9}" rx=".4" fill="url(#ID-eluxdwpanel)" stroke="#a5a29e" stroke-width=".5"/>
 <path d="M21 10h78" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/><path d="M21 ${h-1}h78" stroke="#aba7a0" stroke-width=".45"/><rect x="20" y="${h}" width="80" height="9" fill="#bab5ad"/>
 <g class="elux-dw-status-ui"><rect x="15" y="126" width="90" height="11" rx="4" fill="#172b39"/>
 <circle class="elux-dw-cycle" cx="23" cy="131.5" r="2.2" fill="#8398a8"/>
 <text x="60" y="131.9" class="lcd elux-dw-lcd" font-size="4.8" text-anchor="middle" dominant-baseline="central" fill="#f2f4f5"></text>
 <text x="89" y="131.9" class="elux-dw-salt" font-size="3.6" text-anchor="middle" dominant-baseline="central" fill="#ffc36b" opacity="0">S!</text><text x="98" y="131.9" class="elux-dw-rinse" font-size="3.6" text-anchor="middle" dominant-baseline="central" fill="#ffc36b" opacity="0">R!</text>
 <g class="elux-dw-door" opacity="0" fill="none" stroke="#ffc36b" stroke-width=".7"><rect x="29" y="128.5" width="4.5" height="5.5"/><path d="M29 128.5l-2 1v5l2-.5"/></g>
 </g></g>`;
};

/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */
SVG.dishwasher = (c) => eluxDishView(c) || `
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
