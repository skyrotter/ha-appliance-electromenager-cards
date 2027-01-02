// V2C native local telemetry: the same physical front is used by ISO and conventional
// families. Socket/tethered hardware is selected, never derived from connection state.
const V2C_MODELS = Object.fromEntries([
  ['trydan','Trydan',false], ['trydan_pro','Trydan Pro',true],
  ['trydan_iso','Trydan ISO 15118-20',false], ['trydan_pro_iso','Trydan Pro ISO 15118-20',true],
].flatMap(([id, label, pro]) => ['tethered','socket'].map(port => [
  'v2c_'+id+'_'+port, {label:'V2C '+label+' — '+port+', black', pro, port}
])));
const v2cFront = (m) => `<svg class="v2c-portrait" viewBox="0 0 300 370" role="img" aria-label="${esc(m.label)}">
  <defs>
    <linearGradient id="v2c-rim" x2="1" y2="1"><stop stop-color="#73777a"/><stop offset=".22" stop-color="#33363a"/><stop offset=".6" stop-color="#131517"/><stop offset="1" stop-color="#54585a"/></linearGradient>
    <linearGradient id="v2c-face" x2=".8" y2="1"><stop stop-color="#191d20"/><stop offset=".35" stop-color="#090b0d"/><stop offset=".7" stop-color="#08090b"/><stop offset="1" stop-color="#14171a"/></linearGradient>
    <linearGradient id="v2c-screen" x2=".8" y2="1"><stop stop-color="#142631"/><stop offset="1" stop-color="#080e13"/></linearGradient>
  </defs>
  <ellipse cx="150" cy="345" rx="100" ry="10" fill="#10161c" opacity=".13"/>
  ${m.port==='socket' ? '<path d="M115 320h70v12q-1 8-9 8h-52q-9 0-9-8z" fill="#202429" stroke="#61676c"/><path d="M122 332h56" stroke="#090b0d" stroke-width="2"/>' : '<path d="M138 320h24v23h-24z" fill="#1b1e21" stroke="#4d5154"/><path d="M138 329h24m-24 4h24m-24 4h24" stroke="#090a0b" stroke-width="2"/>'}
  <rect x="40" y="14" width="220" height="306" rx="24" fill="url(#v2c-rim)" stroke="#33383b"/>
  <rect x="44" y="18" width="212" height="298" rx="20" fill="url(#v2c-face)" stroke="#08090b"/>
  <path d="M65 21h168q18 0 20 19M47 42q0-19 19-21" fill="none" stroke="#f4f7fa" stroke-opacity=".15" stroke-width="1.5"/>
  <path d="M48 245v47q0 20 21 21h163" stroke="#727b80" stroke-opacity=".23" fill="none"/>
  <path d="M49 45q0-20 20-22h162q17 0 20 19L49 209Z" fill="#fff" opacity=".018"/>
  <g fill="#e5e7e8" aria-hidden="true"><text x="145" y="104" font-family="Arial,sans-serif" font-weight="700" font-size="31" text-anchor="middle" letter-spacing="-2">V2C</text><g fill="#15181b"><circle cx="170" cy="85" r="1.2"/><circle cx="174" cy="89" r="1.2"/><circle cx="170" cy="93" r="1.2"/><circle cx="174" cy="97" r="1.2"/></g></g>
  <rect x="115" y="132" width="70" height="18" rx="2" fill="#080b0f" stroke="#252d34"/>
  <rect x="118" y="135" width="64" height="12" rx="1" fill="url(#v2c-screen)"/>
  ${m.pro?'<g fill="none" stroke="#b2b5b7" stroke-width="1.2"><rect x="138" y="177" width="24" height="16" rx="2"/><path d="M148 181q4 4 0 8m3-10q6 6 0 12m3-13q8 7 0 14"/></g>':''}
  <!-- This exterior badge is card telemetry, not a physical V2C display or LED. -->
  <g class="v2c-indicator" transform="translate(270 28)"><circle r="11" fill="#68757d" opacity=".18"/><circle class="v2c-pulse" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle r="3.6" fill="currentColor"/></g>
</svg>`;

// OEM Advanced Series clear polycarbonate enclosure, current colour-screen or legacy two-line display.
// Plug standards share the same cabinet; front shows only fixed glands, not a cable route.
const OPENEVSE_MODELS = {
  openevse_advanced_48a_j1772:{label:'OpenEVSE Advanced 48A J1772, clear / teal',legacy:false},
  openevse_advanced_48a_nacs:{label:'OpenEVSE Advanced 48A NACS, clear / teal',legacy:false},
  openevse_advanced_kit_35:{label:'OpenEVSE Advanced kit, OEM 3.5-inch enclosure',legacy:false},
  openevse_advanced_40a_legacy:{label:'OpenEVSE Advanced 40A, original LCD',legacy:true},
};
const OPENEVSE_STATES = {
  charging:'charging',connected:'plugged',not_connected:'disconnected',sleeping:'oe_sleeping',disabled:'oe_disabled',
  diode_check_failed:'oe_diode_check_failed',gfci_fault:'oe_gfci_fault',gfci_self_test_failure:'oe_gfci_self_test_failure',
  no_ground:'oe_no_ground',over_temperature:'oe_over_temperature',stuck_relay:'oe_stuck_relay',vent_required:'oe_vent_required'
};
const openEvseFront = (m) => `<svg class="oe-portrait" viewBox="0 0 300 370" role="img" aria-label="${esc(m.label)}">
 <defs>
  <linearGradient id="oe-clear" x2="1" y2=".8"><stop stop-color="#859394" stop-opacity=".92"/><stop offset=".12" stop-color="#d4dbd4" stop-opacity=".8"/><stop offset=".47" stop-color="#5a6d70" stop-opacity=".8"/><stop offset=".84" stop-color="#a7b2af" stop-opacity=".9"/><stop offset="1" stop-color="#727e7e"/></linearGradient>
  <linearGradient id="oe-teal" x2=".65" y2="1"><stop stop-color="#9ebfc4"/><stop offset=".3" stop-color="#709fa6"/><stop offset="1" stop-color="#3b7380"/></linearGradient>
  <linearGradient id="oe-screen" x2="1" y2="1"><stop stop-color="#13282f"/><stop offset=".65" stop-color="#071318"/><stop offset="1" stop-color="#1a333c"/></linearGradient>
  <pattern id="oe-circuit" width="86" height="78" patternUnits="userSpaceOnUse">
   <g fill="none" stroke="#d7e6dc" stroke-width="2" opacity=".15"><path d="M3 12h16v12h13v20h25v13h29M0 38h12v15h16v18M45 0v14h25v17h12M19 0v11m34 8h10m-13 34h15v20"/><path d="M8 5v7m11 22v13m60-38v15"/></g>
   <g fill="#deebe2" opacity=".16"><rect x="29" y="15" width="8" height="8"/><rect x="5" y="58" width="9" height="9"/><rect x="58" y="45" width="8" height="8"/><circle cx="76" cy="33" r="3"/><circle cx="43" cy="63" r="4"/></g>
  </pattern>
 </defs>
 <ellipse cx="150" cy="348" rx="103" ry="9" fill="#152228" opacity=".16"/>
 <g fill="#20272b" stroke="#0b1013"><path d="M92 326h36v26q-1 9-9 9h-18q-9 0-9-9z"/><path d="M173 326h36v26q-1 9-9 9h-18q-9 0-9-9z"/></g>
 <g stroke="#4d5456" stroke-width="2"><path d="M96 339h28m-28 5h28m-28 5h28M177 339h28m-28 5h28m-28 5h28"/></g>
 <rect x="49" y="8" width="202" height="326" rx="20" fill="#404e50" opacity=".5"/>
 <rect x="48" y="7" width="204" height="328" rx="19" fill="url(#oe-clear)" stroke="#879398" stroke-width="2"/>
 <rect x="56" y="15" width="188" height="312" rx="15" fill="#405154" stroke="#d3d8d3" stroke-opacity=".75" stroke-width="2"/>
 <path d="M61 30v266q0 20 14 22M239 29v271q0 13-14 18" fill="none" stroke="#e9e7d7" stroke-opacity=".65" stroke-width="2"/>
 <rect x="62" y="22" width="176" height="293" rx="7" fill="url(#oe-teal)" stroke="#748e91"/>
 <rect x="62" y="22" width="176" height="293" rx="7" fill="url(#oe-circuit)"/>
 <path d="M63 24h174v72L63 196Z" fill="#fff" opacity=".055"/>
 ${[23,170,316].flatMap(y=>[57,243].map(x=>`<g transform="translate(${x} ${y})"><circle r="5.6" fill="#b6bdb7" opacity=".86" stroke="#5a6b6c"/><circle r="3" fill="#6e7774"/><path d="M-2 0h4M0-2v4" stroke="#d9ddd6" stroke-width=".8"/></g>`)).join('')}
 ${m.legacy?'<rect x="105" y="46" width="90" height="25" rx="1" fill="#070a0b" stroke="#3d4c4f"/><rect x="108" y="49" width="84" height="19" fill="url(#oe-screen)"/><path d="M143 104h14l3 4v12h-20v-12z" fill="#dae6e1" opacity=".74"/><path d="M144 110h12m-12 3h12m-12 3h12" stroke="#567b80"/>':'<rect x="82" y="47" width="136" height="92" fill="#182328" stroke="#c8d5cf" stroke-width="2"/><rect x="86" y="51" width="128" height="84" fill="url(#oe-screen)"/><path d="M89 54h122v2H89Z" fill="#96c0c5" opacity=".2"/>'}
 <rect x="111" y="250" width="125" height="36" rx="2" fill="#ece9cf" stroke="#cad1c4"/>
 <g transform="translate(123 268)" fill="#468091"><path d="M-3-9h6l1 3 3 1 3-1 3 5-3 2v3l2 2-3 5-3-1-3 1-1 3h-6l-1-3-3-1-3 1-3-5 2-2V1l-3-2 3-5 3 1 3-1z" transform="scale(.7)"/><circle r="3" fill="#ece9cf"/></g>
 <text x="178" y="274" font-family="Georgia,serif" font-size="16" fill="#243536" text-anchor="middle" textLength="92" lengthAdjust="spacingAndGlyphs">OpenEVSE</text>
 <!-- Exterior state indicator belongs to the card, not to the physical LCD. -->
 <g class="oe-indicator" transform="translate(268 27)"><circle r="12" fill="#6e8c94" opacity=".18"/><circle class="oe-pulse" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle r="3.8" fill="currentColor"/></g>
</svg>`;

// NRGkick Gen2 portable white/black control unit. SIM changes internal connectivity,
 // not the housing; upgraded 16A Light uses the same 16A scale. Cable stubs are static.
const NRGKICK_MODELS = {
 nrgkick_gen2_16a:{label:'NRGkick Gen2 16A, white / black',rating:16},
 nrgkick_gen2_16a_sim:{label:'NRGkick Gen2 16A SIM, white / black',rating:16},
 nrgkick_gen2_32a:{label:'NRGkick Gen2 32A, white / black',rating:32},
 nrgkick_gen2_32a_sim:{label:'NRGkick Gen2 32A SIM, white / black',rating:32},
 nrgkick_gen2_16a_light_upgraded:{label:'NRGkick Gen2 16A Light (API upgraded)',rating:16},
};
const NRGKICK_STATES={charging:'charging',connected:'nr_connected',standby:'nr_standby',wakeup:'nr_wakeup',error:'nr_error'};
const nrgkickFront=m=>`<svg class="nr-portrait" viewBox="0 0 300 405" role="img" aria-label="${esc(m.label)}">
 <defs>
  <linearGradient id="nr-body" x2="1" y2=".8"><stop stop-color="#fffff9"/><stop offset=".22" stop-color="#e9e7db"/><stop offset=".48" stop-color="#faf9f1"/><stop offset=".8" stop-color="#eeece2"/><stop offset="1" stop-color="#c7c4ba"/></linearGradient>
  <linearGradient id="nr-grip" x2=".5" y2="1"><stop stop-color="#25292a"/><stop offset=".45" stop-color="#121415"/><stop offset="1" stop-color="#424547"/></linearGradient>
  <linearGradient id="nr-blue" gradientUnits="userSpaceOnUse" x1="141" y1="0" x2="159" y2="0"><stop stop-color="#005baf"/><stop offset=".34" stop-color="#149ddd"/><stop offset=".75" stop-color="#0073c1"/><stop offset="1" stop-color="#034c8e"/></linearGradient>
  <linearGradient id="nr-panel" x2="1" y2="1"><stop stop-color="#efeee5"/><stop offset="1" stop-color="#dad8cd"/></linearGradient>
 </defs>
 <ellipse cx="150" cy="359" rx="69" ry="13" fill="#101920" opacity=".15"/>
 <path d="M150 0v46m0 313v46" fill="none" stroke="url(#nr-blue)" stroke-width="17"/>
 <path d="M147 0v42m0 320v40" stroke="#91d1f4" stroke-opacity=".27" stroke-width="2" fill="none"/>
 <path d="M130 31h40l18 36h-76zM112 337h76l-18 37h-40z" fill="url(#nr-grip)" stroke="#303335"/>
 <g stroke="#5c6262" stroke-width="1.6" opacity=".52"><path d="M129 38h42m-45 7h48m-52 7h56m-60 7h64M118 345h64m-60 7h56m-52 7h48m-45 7h42"/></g>
 <path d="M150 60C93 60 85 78 78 127c-7 54-5 136 11 186 9 29 27 41 61 41s52-12 61-41c16-50 18-132 11-186-7-49-15-67-72-67Z" fill="url(#nr-body)" stroke="#bcbcb7" stroke-width="1.6"/>
 <path d="M93 77Q81 94 78 130c-5 63-2 123 10 172 3 12 9 21 17 27l-8-29C86 250 85 140 98 85Z" fill="url(#nr-grip)"/>
 <path d="M207 77q12 17 15 53c5 63 2 123-10 172-3 12-9 21-17 27l8-29c11-50 12-160-1-215Z" fill="url(#nr-grip)"/>
 <path d="M108 70q39-12 83 0" stroke="#fff" stroke-opacity=".9" stroke-width="2" fill="none"/>
 <rect x="119" y="88" width="62" height="55" rx="10" fill="#e0ded4" stroke="#e7e5dc"/>
 <rect x="125" y="93" width="50" height="44" rx="7" fill="#24292b"/>
 <circle cx="150" cy="116" r="17.5" fill="none" stroke="#ecece5" stroke-width="1.2"/>
 <text x="150" y="115" fill="#f2f2ed" font-family="Arial,sans-serif" font-weight="700" font-size="10" text-anchor="middle">NRG</text>
 <text x="150" y="126" fill="#f2f2ed" font-family="Arial,sans-serif" font-weight="700" font-size="10" text-anchor="middle">kick</text>
 <circle cx="164" cy="103" r="4" stroke="#e7e9e2" fill="#24292b"/><circle cx="164" cy="103" r="1.1" fill="#e7e9e2"/>
 <path d="M119 153h62l-8 164q0 16-23 17t-23-17z" fill="url(#nr-panel)" stroke="#ceccc1" stroke-width="1"/>
 ${(m.rating===16?['16A','14A','12A','10A','8A','6A','STATUS']:['32A','24A','16A','13A','10A','8A','6A']).map((mark,j)=>`<g transform="translate(150 ${165+j*23})"><rect x="-11" y="-2.5" width="22" height="3.8" rx="1.8" fill="#6b777a" opacity=".58"/><text y="10.5" text-anchor="middle" font-size="${mark==='STATUS'?6.7:9}" font-family="Arial,sans-serif" fill="#5e6466">${mark}</text></g>`).join('')}
 <!-- Read-only exterior card indicator, not the physical amperage setting LEDs. -->
 <g class="nr-indicator" transform="translate(251 66)"><circle r="12" fill="#6e9299" opacity=".18"/><circle class="nr-pulse" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle r="3.5" fill="currentColor"/></g>
</svg>`;

const ankerV1Artwork = (tethered) => ({
  defs: evGrad('v1f', [[0, '#b7b9bb'], [.4, '#929598'], [1, '#63666a']]) + evGrad('v1b', [[0, '#27292b'], [.4, '#141517'], [1, '#202224']]) + evGrad('v1r', [[0, '#787b7e'], [.55, '#b8babc'], [1, '#898b8e']]),
  body: `<rect x="1" y="1" width="209" height="358" rx="7" fill="url(#evx-v1b)" stroke="#64686b" stroke-width="1.4"/>
    <path d="M7 5L87 121Q93 129 93 147V243Q93 260 87 269L7 355Z" fill="url(#evx-v1f)" stroke="#b9bbbd" stroke-width="1.2"/>
    <path d="M204 5L124 121Q118 129 118 147V243Q118 260 124 269L204 355Z" fill="url(#evx-v1r)" stroke="#b9bbbd" stroke-width="1.2"/>
    <path d="M12 8L89 124M200 8L122 124" fill="none" stroke="#f0f1f2" stroke-opacity=".65" stroke-width="1.7"/>
    ${evText('ANKER',105.5,43,13,54,'#d3d5d7',' font-weight="600"')}${evText('S O L I X',105.5,55,7,47,'#bcc0c3')}
    <circle cx="105.5" cy="95" r="3.1" fill="#252729" stroke="#494c4e"/>
    <rect x="99" y="133" width="13" height="118" rx="3" fill="#080a0c" stroke="#282a2d"/>
    <rect fill="#393e40" x="104" y="137" width="3" height="110" rx="1.4"/>
    ${tethered ? '<circle cx="105.5" cy="303" r="34" fill="#111315" stroke="#303234" stroke-width="2"/><circle cx="105.5" cy="303" r="24" fill="#080a0b" stroke="#202226" stroke-width="2"/>' : `<circle class="v1-socket-recess" cx="105.5" cy="303" r="34" fill="#121416" stroke="#303234" stroke-width="2"/>${evLid(105.5,303,32,'#202224','#121416')}`}`
});
const ANKER_V1_MODELS={
 anker_solix_v1_socket:{label:'Anker SOLIX V1 · Type 2 socket',tethered:false},
 anker_solix_v1_cable:{label:'Anker SOLIX V1 · Type 2 cable',tethered:true},
};
const ankerFront=m=>{
 const art=ankerV1Artwork(m.tethered);
 return `<svg id="svg" class="anker-portrait" viewBox="0 0 285 390" role="img" aria-label="${esc(m.label)}"><defs>${art.defs}</defs><g transform="translate(20 10)" class="body">${art.body}${m.tethered?'<rect x="143" y="350" width="20" height="18" rx="4" fill="#272a2c"/><path d="M153 360v18" stroke="#24282a" stroke-width="12"/>':''}</g><g class="anker-indicator" transform="translate(260 28)"><circle r="12" fill="#68757d" opacity=".18"/><circle class="anker-pulse" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle r="3.8" fill="currentColor"/></g></svg>`;
};
const HV_MODELS={
 hypervolt_home_3_pro_ultra_white:{label:'Hypervolt Home 3 Pro · Ultra White',light:'#ffffff',dark:'#d8dfe7',mark:'#424950'},
 hypervolt_home_3_pro_ultra_black:{label:'Hypervolt Home 3 Pro · Ultra Black',light:'#303239',dark:'#06070a',mark:'#aab5bc'},
 hypervolt_home_3_pro_space_grey:{label:'Hypervolt Home 3 Pro · Space Grey',light:'#848890',dark:'#41464f',mark:'#dce1e6'},
};
// The separate status badge is a dashboard cue. The physical light strip stays neutral.
const hvFront=(m,view)=>{
 const angle=view==='side';
 return `<svg id="svg" viewBox="0 0 320 414" role="img" aria-label="${esc(m.label)}">
 <defs>
  <linearGradient id="hv-face" x2=".6" y2="1"><stop stop-color="${m.light}"/><stop offset=".68" stop-color="${m.dark}"/><stop offset="1" stop-color="${m.light}"/></linearGradient>
  <linearGradient id="hv-edge"><stop stop-color="#11141a"/><stop offset=".55" stop-color="#50565d"/><stop offset="1" stop-color="#191b20"/></linearGradient>
 </defs>
 <ellipse cx="155" cy="389" rx="113" ry="7" opacity=".09"/>
 <g transform="${angle?'matrix(.86 -.055 0 1 55 10)':'translate(38 12)'}">
  <g fill="none" stroke-linecap="round">
   <path d="M85 315C85 413 222 374 243 301Q270 146 240 62C219 -7 29 -9 5 62Q-19 173 4 289Q15 338 70 344" stroke="#16181d" stroke-width="16"/>
   <path d="M81 316C81 407 218 371 239 300Q266 146 236 62C219 -3 29 -5 9 62Q-15 173 8 289Q19 338 70 340" stroke="#43474f" stroke-width="3"/>
  </g>
  <rect x="72" y="307" width="26" height="37" rx="6" fill="url(#hv-edge)"/>
  ${angle?'<rect x="-34" y="-3" width="250" height="328" rx="56" fill="url(#hv-edge)"/><rect x="-12" y="-1" width="244" height="328" rx="52" fill="#101318" stroke="#888f97" stroke-width="4"/>':''}
  <rect width="243" height="328" rx="53" fill="#20232a" stroke="#494d55" stroke-width="2"/>
  <rect x="5" y="5" width="233" height="318" rx="49" fill="url(#hv-face)" stroke="#abb3bf" stroke-width="2"/>
  <path d="M162 101L88 176H115L86 224L155 151H129Z" fill="${m.mark}"/>
 </g>
 <g class="hv-indicator" transform="translate(279 364)"><circle r="24" fill="#22313e" stroke="#eef2f5" stroke-width="3"/><circle class="hv-pulse" r="12" fill="currentColor"/></g>
 </svg>`;
};
const hvValid=(h,id,anchor,suffix,deviceClass)=>{
 const entry=h.entities?.[id],device=h.entities?.[anchor]?.device_id,a=h.states?.[id]?.attributes;
 return !!a&&!a.restored&&!a.assumed_state&&(!entry?.platform||entry.platform==='hypervolt_charger')&&
  (!entry?.unique_id||entry.unique_id.endsWith(suffix))&&(!device||!entry?.device_id||device===entry.device_id)&&
  (!deviceClass||!a.device_class||a.device_class===deviceClass);
};
// Original Zaptec Go. The badge sits outside the neutral physical light ring.
const ZAPTEC_GO_MODELS={
 zaptec_go_asphalt_black:{label:'Zaptec Go · Asphalt Black',light:'#393a3d',dark:'#161719'},
 zaptec_go_cloud_white:{label:'Zaptec Go · Cloud White',light:'#fff',dark:'#d7d9da'},
 zaptec_go_rock_grey:{label:'Zaptec Go · Rock Grey',light:'#656366',dark:'#434145'},
 zaptec_go_midnight_blue:{label:'Zaptec Go · Midnight Blue',light:'#466075',dark:'#253847'},
 zaptec_go_moss_green:{label:'Zaptec Go · Moss Green',light:'#91937d',dark:'#626453'},
 zaptec_go_wood_brown:{label:'Zaptec Go · Wood Brown',light:'#79634b',dark:'#453526'},
};
const zaptecGoFront=m=>`<svg id="svg" class="zg-front" viewBox="0 0 224 284" role="img" aria-label="${esc(m.label)}">
 <defs>
  <linearGradient id="zg-face" x2=".8" y2="1"><stop stop-color="${m.light}"/><stop offset=".84" stop-color="${m.dark}"/><stop offset="1" stop-color="${m.light}"/></linearGradient>
  <linearGradient id="zg-core" x2=".2" y2="1"><stop stop-color="#303135"/><stop offset="1" stop-color="#101113"/></linearGradient>
 </defs>
 <ellipse cx="112" cy="273" rx="88" ry="5" opacity=".11"/>
 <rect x="16" y="9" width="192" height="260" rx="7" fill="url(#zg-face)" stroke="#1114"/>
 <rect x="18" y="11" width="188" height="256" rx="6" fill="none" stroke="#fff3"/>
 <rect x="56" y="34" width="112" height="201" rx="56" fill="url(#zg-core)" stroke="#111"/>
 <circle cx="112" cy="89" r="37" fill="#232426" stroke="#d2d3d4" stroke-width="2.5"/>
 <path d="M105 80h14l-15 17 21-7" stroke="#070809" stroke-width="3" fill="none"/>
 <rect x="99" y="131" width="26" height="14" rx="3" fill="#070809"/>
 <circle cx="112" cy="180" r="38" fill="url(#zg-core)" stroke="#050607" stroke-width="2"/>
 <rect x="100" y="214" width="24" height="13" rx="3" fill="#08090b"/>
 <path d="M102 217h20" stroke="#444"/>
 <text x="160" y="254" font-family="sans-serif" font-size="9" fill="${m.label.endsWith('White')?'#444':'#eee'}">Zaptec</text>
 <g class="zg-indicator" transform="translate(201 22)">
  <circle r="16" fill="#172129" stroke="#fff6"/>
  <circle r="10" stroke="currentColor" stroke-width="2" fill="none"/>
  <circle class="zg-pulse" r="6" fill="currentColor"/>
 </g>
</svg>`;
const zgValid=(h,id,mode,key,deviceClass)=>{
 const a=nativeRead(h,id)?.attributes,reg=h.entities?.[id],base=h.entities?.[mode];
 if(!a||a.restored||a.assumed_state||a.device_class!==deviceClass)return false;
 if(reg?.platform&&reg.platform!=='zaptec'||reg?.translation_key&&reg.translation_key!==key)return false;
 if(base?.device_id&&reg?.device_id&&base.device_id!==reg.device_id)return false;
 if(reg?.unique_id&&!reg.unique_id.endsWith('_'+key))return false;
 return !base?.unique_id||!reg?.unique_id||reg.unique_id===base.unique_id.replace(/_charger_operation_mode$/,'_'+key);
};
const NATIVE_CHARGER_GROUPS=[
 {id:'easee',models:EASEE_MODELS,front:easeeFront},
 {id:'goe',models:GOE_MODELS,front:goeFront},
 {id:'v2c',models:V2C_MODELS,front:v2cFront},
 {id:'oe',models:OPENEVSE_MODELS,front:openEvseFront},
 {id:'nr',models:NRGKICK_MODELS,front:nrgkickFront},
 {id:'anker',models:ANKER_V1_MODELS,front:ankerFront},
 {id:'hv',models:HV_MODELS,front:hvFront},
 {id:'zg',models:ZAPTEC_GO_MODELS,front:zaptecGoFront},
];
const nativeChargerModel=c=>{
 if(!c || c.charger_image)return null;
 const group=NATIVE_CHARGER_GROUPS.find(g=>Object.hasOwn(g.models,c.charger_model));
 return group?{...group.models[c.charger_model],group:group.id,front:group.front}:null;
};
const nativeChargerOptions=NATIVE_CHARGER_GROUPS.flatMap(g=>Object.entries(g.models).map(([value,m])=>({value,label:m.label})));
const nativeRead=(h,id,domains=['sensor'])=>typeof id==='string'&&domains.includes(id.split('.')[0])?h?.states?.[id]:undefined;
const nativeMeasure=(h,id,units,domains=['sensor'])=>{
 const e=nativeRead(h,id,domains),raw=String(e?.state??'').trim();
 if(!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i.test(raw)||!Object.hasOwn(units,e?.attributes?.unit_of_measurement))return null;
 const n=Number(raw)*units[e.attributes.unit_of_measurement];return Number.isFinite(n)&&n>=0?n:null;
};
const nativeFlag=(h,id)=>({on:true,off:false})[nativeRead(h,id,['binary_sensor'])?.state];
const ANKER_V1_STATES={standby:'idle',preparing:'plugged',charging:'charging',charger_paused:'paused',vehicle_paused:'paused',completed:'done',reserving:'sched',disabled:'locked',error:'error',unavailable:'off'};
