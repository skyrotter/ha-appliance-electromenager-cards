/* ================================================================== */
/* appliance-ev-charger-card.js                                     */
/* ================================================================== */
(() => {
"use strict";
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
const define = (tag, cls) => { if (!(window.__acHasReal||customElements.get.bind(customElements))(tag)) (window.__acDefine||customElements.define.bind(customElements))(tag, cls); };
window.customCards = window.customCards || [];
/* appliance-ev-charger-card — wallbox murale + voiture branchée, animée
 * type: custom:appliance-ev-charger-card
 */

/* Photos détourées (scène « photo ») : borne Legrand Green'up sur pied, Renault Zoé blanche, Volkswagen ID.3 grise.
   pw / ph = taille de la photo ; box = emplacement dans la scène 340 × 190 ; port = prise de recharge de la voiture (fraction de la photo) ;
   lamp = voyant lumineux de la borne (fraction de la photo) ; rear = prise à l'arrière (câble qui passe derrière la voiture). */
const PHOTO = {
  green_up: { img: window.__acImg("ev-charger",0), pw: 90, ph: 321, box: [14, 18, 43, 154], lamp: [.30, .075, .46, .16], hook: [.58, .30] },
  zoe: { img: window.__acImg("ev-charger",1), pw: 480, ph: 261, box: [116, 53, 216, 117], port: [0.13, 0.52] },
  id3: { img: window.__acImg("ev-charger",2), pw: 480, ph: 247, box: [112, 56, 222, 114], port: [0.93, 0.5], rear: true },
  scenic: { img: window.__acImg("ev-charger",3), pw: 480, ph: 291, box: [126, 46, 206, 125], gauge: [.56, .40], port: [0.19, 0.515] },
  puma: { img: window.__acImg("ev-charger",4), pw: 560, ph: 314, box: [126, 56, 206, 116], gauge: [.55, .52], port: [0.27, 0.5] },
  megane: { img: window.__acImg("ev-charger",5), pw: 560, ph: 306, box: [126, 50, 206, 113], gauge: [.56, .42], port: [0.19, 0.51] },
  green_up_wall: { img: window.__acImg("ev-charger",6), pw: 200, ph: 241, box: [12, 54, 66, 80], hook: [.5, .985], wall: true },
  schneider: { img: window.__acImg("ev-charger",7), pw: 240, ph: 340, box: [16, 60, 58, 82], ring: [.55, .759, .15], hook: [.55, .78], wall: true },
  green_up_home: { img: window.__acImg("ev-charger",8), pw: 240, ph: 422, box: [19, 54, 50, 88], lamp: [.235, .440, .587, .019], hook: [.53, .75], wall: true, bar: true },
  tesla_y: { img: window.__acImg("ev-charger",9), pw: 480, ph: 208, box: [122, 77, 216, 94], gauge: [.42, .50], port: [0.08, 0.57] },
  keba_p30: { img: window.__acImg("ev-charger",10), pw: 240, ph: 313, box: [12, 52, 64, 84], lamp: [.269, .358, .336, .025], hook: [.45, .62], wall: true },
};
// Easee chargers: manual model/cover selection; one charger, no vehicle/cable inference.
// Exterior reference: OEM product sheets (classic and MID cover families).
const EASEE_COVERS = {
  black: ['Black','#77787a','#2f3032','#151618'],
  white: ['White','#f4f5f5','#dce0e2','#b6b9bd'],
  blue: ['Dark Blue','#92a3bd','#23456a','#14253e'],
  red: ['Red','#f28e7e','#c92b23','#650c0e'],
  anthracite: ['Anthracite','#a7abad','#676c70','#363a3e'],
};
const EASEE_MODELS = Object.fromEntries([
  ['home','Easee Home',false], ['charge','Easee Charge',false],
  ['one','Easee One',false], ['charge_lite','Easee Charge Lite',false],
  ['charge_up','Easee Charge Up',false], ['charge_core','Easee Charge Core',false],
  ['charge_max','Easee Charge Max',true], ['charge_pro','Easee Charge Pro',true],
].flatMap(([key,label,mid]) => (mid ? ['black','white'] : Object.keys(EASEE_COVERS)).map(cover =>
  ['easee_'+key+'_'+cover,{label:label+' · '+EASEE_COVERS[cover][0],mid,cover}])));
const easeeModel = c => !c.charger_image && Object.hasOwn(EASEE_MODELS,c.charger_model) ? EASEE_MODELS[c.charger_model] : null;
const EASEE_STATES = new Set(['disconnected','awaiting_start','charging','ready_to_charge','completed','error','authenticating','awaiting_authentication','awaiting_authorization','awaiting_load_balancing','awaiting_scheduled_start','awaiting_smart_start','de_authorizing','erratic_ev','error_dead_powerboard','error_overcurrent','error_pen_fault','error_temperature_too_high','offline','paused_due_to_equalizer','searching_for_master','start_charging','stop_charging']);
const easeeState = (h,id) => {
  const e=id?.startsWith('sensor.') && h?.states?.[id];
  return e && EASEE_STATES.has(e.state) ? e : null;
};
const easeeValue = (h,id,units) => {
  const e=id?.startsWith('sensor.') && h?.states?.[id];
  if (!e || !units.includes(e.attributes?.unit_of_measurement) || !/^[+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(e.state))) return null;
  const n=Number(e.state); return Number.isFinite(n) && n>=0 ? {n,u:e.attributes.unit_of_measurement} : null;
};
const easeeFront = m => {
  const [,light,mid,dark]=EASEE_COVERS[m.cover];
  return `<svg id="svg" class="easee-front" viewBox="0 0 250 287" role="img" aria-label="${esc(m.label)}">
    <defs><linearGradient id="easee-shell" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="${mid}"/><stop offset=".65" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <linearGradient id="easee-face" x1=".18" y1="0" x2=".84" y2="1"><stop stop-color="${light}"/><stop offset=".7" stop-color="${light}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
    <linearGradient id="easee-inset" x2=".8" y2="1"><stop stop-color="#161719"/><stop offset="1" stop-color="#08090a"/></linearGradient>
    <linearGradient id="easee-cap" x2="0" y2="1"><stop stop-color="#303133"/><stop offset=".6" stop-color="#17181a"/><stop offset="1" stop-color="#090a0b"/></linearGradient></defs>
    <g transform="translate(29 11)" class="easee-body">
    <path d="M34 1H159L181 9Q192 14 193 28V185Q193 200 181 208L123 250Q111 258 96 258Q82 258 71 250L12 208Q0 200 0 185V28Q0 14 12 9Z" fill="url(#easee-shell)" stroke="#111" stroke-opacity=".65" stroke-width="1"/>
    ${m.mid?`<path d="M26 13L73 211Q76 218 69 218L18 198Q6 191 6 180V28Q7 19 18 15Z" fill="url(#easee-inset)"/><path d="M167 13L120 211Q117 218 124 218L175 198Q187 191 187 180V28Q186 19 175 15Z" fill="url(#easee-inset)"/><path d="M9 114H16V127H9M9 143H16V156H9M184 114H177V127H184M184 143H177V156H184" fill="none" stroke="#626669" stroke-opacity=".5" stroke-width="3"/>`:''}
    <path d="M34 1H159L115 211Q111 220 106 222H87Q82 220 78 211Z" fill="url(#easee-face)" stroke="${light}" stroke-opacity=".25" stroke-width=".8"/>
    <path d="M36 2H157" stroke="#fff" stroke-opacity=".21" stroke-width="1"/>
    <text x="96.5" y="36" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" font-weight="600" letter-spacing=".8" fill="${m.cover==='white'?'#97999a':'#171819'}" opacity=".62">easee</text>
    <circle cx="96.5" cy="64" r="1.6" fill="#191a1b" opacity=".75"/>
    <rect x="95.2" y="74" width="2.6" height="60" rx="1.3" fill="${m.cover==='white'?'#7b7e81':'#202124'}" opacity=".75"/>
    <path d="M92 157h9m-8 4h7m-6 4h5" stroke="#18191a" stroke-width=".8" opacity=".55"/>
    <path d="M78 225Q88 220 96 220T115 225L125 241Q123 254 110 257H83Q70 254 68 241Z" fill="url(#easee-cap)" stroke="#111" stroke-width="1.1"/>
    <path d="M80 226Q96 223 113 226" fill="none" stroke="#777" stroke-opacity=".35"/>
    </g>
    <!-- Signal is a card overlay, not a reconstruction of the physical LED/cable. -->
    <g class="easee-signal" transform="translate(223 36)" fill="none" stroke="var(--easee-state,#9ca3af)" stroke-width="2.4">
      <circle r="11" opacity=".25"/><circle class="easee-pulse" r="7"/><circle r="3.5" fill="var(--easee-state,#9ca3af)" stroke="none"/>
    </g></svg>`;
};
const easeeMode = e => !e || e.state==='offline' ? 'unavailable' : e.state==='charging' ? 'charging' : e.state.startsWith('error') || e.state==='erratic_ev' ? 'error' : e.state==='completed' ? 'done' : e.state==='disconnected' ? 'idle' : 'waiting';
const easeeCSS = `
.easee-card{--easee-state:#9ca3af}
.easee-card[data-state="charging"]{--easee-state:#36aaf4}
.easee-card[data-state="waiting"]{--easee-state:#e4a43b}
.easee-card[data-state="done"]{--easee-state:#35bb78}
.easee-card[data-state="error"]{--easee-state:#ed665e}
.easee-card .easee-front{max-width:min(100%,calc(185px * var(--illus-scale,1)));overflow:visible}
.easee-card .easee-status{font-weight:600;overflow-wrap:anywhere;text-align:center;color:var(--primary-text-color);margin:3px 0 5px}
.easee-card .easee-pulse{transform-box:fill-box;transform-origin:center;opacity:0}
.easee-card[data-state="charging"] .easee-pulse{animation:easee-pulse 1.6s ease-out infinite}
@keyframes easee-pulse{from{transform:scale(.5);opacity:.9}to{transform:scale(1.65);opacity:0}}
.easee-card[data-motion="off"] .easee-pulse{animation:none!important;opacity:0}
.easee-card .stat .v,.easee-card .stat .l{overflow-wrap:anywhere}
.easee-card [hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){.easee-card .easee-pulse{animation:none!important;opacity:0}}
`;
// go-e chargers: two OEM front body shapes, with permanent supply lead artwork.
// Cable pictured on flex is its fixed mains lead, never an inferred vehicle cable.
const GOE_MODELS = Object.fromEntries([
 ['homefix','go-eCharger HOMEfix V3',true,false],['home_plus','go-eCharger HOME+ V3',true,true],
 ['gemini','go-e Charger Gemini',false,false],['gemini_flex','go-e Charger Gemini flex',false,true],
 ['gemini_2','go-e Charger Gemini 2.0',false,false],['gemini_flex_2','go-e Charger Gemini flex 2.0',false,true],
].flatMap(([id,name,home,flex])=>[11,22].map(kw=>['goe_'+id+'_'+kw,{label:name+' · '+kw+' kW · White',home,flex,kw,goe:true}])));
const goeModel=c=> !c.charger_image && Object.hasOwn(GOE_MODELS,c.charger_model)?GOE_MODELS[c.charger_model]:null;
const GOE_STATES={'0':'unavailable','1':'idle','2':'charging','3':'waiting','4':'done','5':'error','6':'waiting',unknown_error:'unavailable',idle:'idle',charging:'charging',wait_for_car:'waiting',waitcar:'waiting',complete:'done',error:'error',initializing:'waiting'};
const goeState=(h,id)=>{
 const e=id?.startsWith('sensor.')&&h?.states?.[id],key=e&&String(e.state).toLowerCase();
 return e&&Object.hasOwn(GOE_STATES,key)?e:null;
};
const goeMode=e=>e&&GOE_STATES[String(e.state).toLowerCase()]||'unavailable';
const goeStatusLabel=e=>{
 const v=String(e.state).toLowerCase(), labels={'0':'Unknown / error','1':'Idle','2':'Charging','3':'Wait for car','4':'Complete','5':'Error','6':'Initializing',waitcar:'Wait for car',wait_for_car:'Wait for car',unknown_error:'Unknown / error'};
 return labels[v]||String(e.state).replaceAll('_',' ');
};
const goeFront=m=>{
 const cable=m.home?'#006cb2':'#15181c',glow=m.home?'#5596d1':'#62666d',x=40,w=m.home?150:155,h=m.home?250:260,cy=m.home?171:178,r=m.home?52:55,rx=m.home?27:76;
 return `<svg id="svg" class="easee-front goe-front" viewBox="0 0 ${m.flex?310:235} 330" role="img" aria-label="${esc(m.label)}"><defs>
 <linearGradient id="goe-case" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#f1f2f2"/><stop offset="1" stop-color="#d9dbdc"/></linearGradient>
 <linearGradient id="goe-cap" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#474a4d"/><stop offset=".32" stop-color="#252729"/><stop offset="1" stop-color="#0b0c0d"/></linearGradient>
 <linearGradient id="goe-plug" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#66666a"/><stop offset=".35" stop-color="#a5a5a7"/><stop offset="1" stop-color="#38383a"/></linearGradient>
 <linearGradient id="goe-red" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#a71a1b"/><stop offset=".45" stop-color="#e13a2c"/><stop offset="1" stop-color="#8b1518"/></linearGradient></defs>
 ${m.flex?`<path d="M${x+w/2} 62C${x+w/2} 1 256 2 256 82" stroke="${cable}" stroke-width="${m.kw===22?12:10}" stroke-linecap="round" fill="none"/><path d="M${x+w/2-2} 62C${x+w/2-2} 4 252 5 252 82" stroke="${glow}" stroke-width="2" opacity=".5" fill="none"/>
 <g transform="translate(256 78) scale(${m.kw===22?1.05:.86})"><path d="M-12 0H12L14 16L18 20V33H23V51H-23V33H-18V20L-14 16Z" fill="url(#goe-plug)" stroke="#29292b" stroke-width="1.2"/><path d="M-23 50H23L22 82H-22Z" fill="url(#goe-red)" stroke="#78171a" stroke-width="1.1"/><path d="M-17 55V78M18 55V78" stroke="#ff9c8b" opacity=".35"/><path d="M-17 28H17M-20 39H20M-20 45H20" stroke="#28282b" stroke-width="2"/><path d="M-12 8H12M-12 13H12" stroke="#454548" stroke-width="2"/></g>`:`<path d="M${x+w/2} 0V62" stroke="${cable}" stroke-width="${m.kw===22?12:10}" stroke-linecap="round" fill="none"/><path d="M${x+w/2-2} 0V62" stroke="${glow}" stroke-width="1.8" opacity=".6"/>`}
 <g class="goe-body" transform="translate(${x} 54)">
 <rect x="${w/2-13}" y="-9" width="26" height="18" rx="5" fill="${cable}" stroke="#32363a"/><path d="M${w/2-9} -4H${w/2+9}M${w/2-9} 0H${w/2+9}" stroke="#6c7276" opacity=".5"/>
 ${m.home?`<path d="M27 1H123Q149 1 149 31V175Q149 249 75 251Q1 249 1 175V31Q1 1 27 1Z" fill="url(#goe-case)" stroke="#b6b8bb" stroke-width="1.4"/>`:`<path d="M77.5 1C28 1 1 40 1 91V176C1 227 32 259 77.5 259S154 227 154 176V91C154 40 127 1 77.5 1Z" fill="url(#goe-case)" stroke="#b6b8bb" stroke-width="1.4"/>`}
 <path d="M${m.home?'27 4H123':'77.5 4C30 4 4 42 4 91'}" fill="none" stroke="#fff" stroke-width="2.3" opacity=".89"/>
 <text x="${rx}" y="${m.home?27:51}" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="500" font-size="${m.home?15:22}" letter-spacing="-1.3" fill="${m.home?'#1471b4':'#22262a'}">go-e</text>
 ${m.home?`<circle cx="122" cy="114" r="10" fill="#242a30" stroke="#464a50"/><circle cx="122" cy="114" r="7" fill="#1c7cba"/><path d="M118 110Q122 106 126 110" fill="none" stroke="#92c8f2" opacity=".9"/>`:`<circle cx="25" cy="115" r="12.5" fill="#292c2e" stroke="#606368" stroke-width=".9"/><path d="M18 111Q24 106 31 110" fill="none" stroke="#818487" opacity=".35"/>`}
 <circle cx="${w/2}" cy="${cy}" r="${r+8}" fill="#e4e6e7" stroke="#c1c4c6" stroke-width=".7"/>
 ${Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return `<circle cx="${(w/2+Math.sin(a)*(r+4)).toFixed(2)}" cy="${(cy+Math.cos(a)*(r+4)).toFixed(2)}" r="1.7" fill="#c5cbd0" opacity=".69"/>`}).join('')}
 <circle cx="${w/2}" cy="${cy}" r="${r}" fill="url(#goe-cap)" stroke="#5d6164" stroke-width="1.4"/>
 <circle cx="${w/2}" cy="${cy}" r="${r-7}" fill="#242628" stroke="#141618" stroke-width="1.3"/>
 <path d="M${w/2-r+13} ${cy-r/2}Q${w/2} ${cy-r+3} ${w/2+r-13} ${cy-r/2}" stroke="#505357" opacity=".52" fill="none" stroke-width="1.6"/><path d="M${w/2-13} ${cy+r-9}h26" stroke="#111315" stroke-width="3" stroke-linecap="round"/>
 </g>
 <g class="easee-signal" transform="translate(${m.flex?285:210} 34)" fill="none" stroke="var(--easee-state,#9ca3af)" stroke-width="2.4"><circle r="11" opacity=".25"/><circle class="easee-pulse" r="7"/><circle r="3.5" fill="var(--easee-state,#9ca3af)" stroke="none"/></g></svg>`;
};


const goeCSS = '.easee-card .goe-front{max-width:min(100%,calc(235px * var(--illus-scale,1)))}';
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
const I18N_EV = {"en":{"name":"EV charger","power":"Power","energy":"Session","soc":"Battery","status":"Status","duration":"Duration","cost":"Cost","miles":"Range added","last_session":"Last session","last_cost":"Last cost","last_duration":"Last duration","charging":"Charging","plugged":"Plugged in","done":"Complete","disconnected":"Unplugged","climate_pill":"A/C","climate_heat_pill":"Heat","climate":"Climate","climate_heat":"Heating","climate_cool":"Cooling","climate_off":"Off","doors":"Doors","doors_open":"Open","doors_closed":"Closed","charger_image":"Charger image (URL or /local/ file, front view, transparent background)","current":"Current","current_l1":"Current phase L1","current_l2":"Current phase L2","current_l3":"Current phase L3","v2c_not_charging":"Not charging","v2c_unavailable":"Unavailable","v2c_unknown":"Unknown","v2c_conflict":"Conflicting sensor reports","v2c_current":"Measured current","oe_sleeping":"Sleeping","oe_disabled":"Disabled","oe_fault":"Fault","oe_current":"Measured current","oe_unknown":"Unknown","oe_unavailable":"Unavailable","nr_connected":"Connected","nr_standby":"Standby","nr_wakeup":"Waking up","nr_error":"Error","nr_current":"Measured current","nr_unknown":"Unknown","nr_unavailable":"Unavailable","charge_limit":"Charge limit"},"cs":{"name":"Nabíječka EV","power":"Výkon","energy":"Relace","soc":"Baterie","status":"Stav","duration":"Doba","cost":"Cena","miles":"Přidaný dojezd","last_session":"Poslední relace","last_cost":"Poslední cena","last_duration":"Poslední doba","charging":"Nabíjí se","plugged":"Připojeno","done":"Dokončeno","disconnected":"Odpojeno","climate_pill":"A/C","climate_heat_pill":"Topení","climate":"Klimatizace","climate_heat":"Vytápění","climate_cool":"Chlazení","climate_off":"Vypnuto","doors":"Dveře","doors_open":"Otevřeno","doors_closed":"Zavřeno","charger_image":"Obrázek nabíječky (URL nebo soubor /local/, pohled zepředu, průhledné pozadí)","current":"Proud","current_l1":"Proud fáze L1","current_l2":"Proud fáze L2","current_l3":"Proud fáze L3","v2c_not_charging":"Nenabíjí se","v2c_unavailable":"Nedostupné","v2c_unknown":"Neznámý","v2c_conflict":"Rozporné stavy senzorů","v2c_current":"Měřený proud","oe_sleeping":"Spánek","oe_disabled":"Zakázáno","oe_fault":"Porucha","oe_current":"Měřený proud","oe_unknown":"Neznámé","oe_unavailable":"Nedostupné","nr_connected":"Připojeno","nr_standby":"Pohotovost","nr_wakeup":"Probouzení","nr_error":"Chyba","nr_current":"Měřený proud","nr_unknown":"Neznámé","nr_unavailable":"Nedostupné","charge_limit":"Limit nabíjení"},"da":{"name":"Elbillader","power":"Effekt","energy":"Session","soc":"Batteri","status":"Status","duration":"Varighed","cost":"Pris","miles":"Tilføjet rækkevidde","last_session":"Seneste session","last_cost":"Seneste pris","last_duration":"Seneste varighed","charging":"Oplader","plugged":"Tilsluttet","done":"Færdig","disconnected":"Frakoblet","climate_pill":"A/C","climate_heat_pill":"Varme","climate":"Klima","climate_heat":"Opvarmning","climate_cool":"Køling","climate_off":"Slukket","doors":"Døre","doors_open":"Åbne","doors_closed":"Lukkede","charger_image":"Billede af laderen (URL eller /local/-fil, set forfra, gennemsigtig baggrund)","current":"Strøm","current_l1":"Strøm fase L1","current_l2":"Strøm fase L2","current_l3":"Strøm fase L3","v2c_not_charging":"Oplader ikke","v2c_unavailable":"Utilgængelig","v2c_unknown":"Ukendt","v2c_conflict":"Modstridende sensortilstande","v2c_current":"Målt strøm","oe_sleeping":"Dvale","oe_disabled":"Deaktiveret","oe_fault":"Fejl","oe_current":"Målt strøm","oe_unknown":"Ukendt","oe_unavailable":"Utilgængelig","nr_connected":"Forbundet","nr_standby":"Standby","nr_wakeup":"Vågner","nr_error":"Fejl","nr_current":"Målt strøm","nr_unknown":"Ukendt","nr_unavailable":"Utilgængelig","charge_limit":"Ladegrænse"},"de":{"name":"Wallbox","power":"Leistung","energy":"Ladevorgang","soc":"Akku","status":"Status","duration":"Dauer","cost":"Kosten","miles":"Reichweite geladen","last_session":"Letzter Ladevorgang","last_cost":"Letzte Kosten","last_duration":"Letzte Dauer","charging":"Lädt","plugged":"Eingesteckt","done":"Fertig","disconnected":"Nicht verbunden","climate_pill":"Klima","climate_heat_pill":"Heizen","climate":"Klimatisierung","climate_heat":"Heizen","climate_cool":"Kühlen","climate_off":"Aus","doors":"Türen","doors_open":"Offen","doors_closed":"Geschlossen","charger_image":"Bild der Ladestation (URL oder /local/-Datei, Frontansicht, transparenter Hintergrund)","current":"Strom","current_l1":"Strom Phase L1","current_l2":"Strom Phase L2","current_l3":"Strom Phase L3","v2c_not_charging":"Lädt nicht","v2c_unavailable":"Nicht verfügbar","v2c_unknown":"Unbekannt","v2c_conflict":"Widersprüchliche Sensormeldungen","v2c_current":"Gemessener Strom","oe_sleeping":"Ruhezustand","oe_disabled":"Deaktiviert","oe_fault":"Fehler","oe_current":"Gemessener Strom","oe_unknown":"Unbekannt","oe_unavailable":"Nicht verfügbar","nr_connected":"Verbunden","nr_standby":"Standby","nr_wakeup":"Aufwachen","nr_error":"Fehler","nr_current":"Gemessener Strom","nr_unknown":"Unbekannt","nr_unavailable":"Nicht verfügbar","charge_limit":"Ladelimit"},"es":{"name":"Cargador de coche eléctrico","power":"Potencia","energy":"Sesión","soc":"Batería","status":"Estado","duration":"Duración","cost":"Coste","miles":"Autonomía añadida","last_session":"Última sesión","last_cost":"Último coste","last_duration":"Última duración","charging":"Cargando","plugged":"Conectado","done":"Completa","disconnected":"Desconectado","climate_pill":"A/C","climate_heat_pill":"Calor","climate":"Climatización","climate_heat":"Calentando","climate_cool":"Enfriando","climate_off":"Apagada","doors":"Puertas","doors_open":"Abiertas","doors_closed":"Cerradas","charger_image":"Imagen del cargador (URL o archivo /local/, vista frontal, fondo transparente)","current":"Corriente","current_l1":"Corriente de la fase L1","current_l2":"Corriente de la fase L2","current_l3":"Corriente de la fase L3","v2c_not_charging":"No está cargando","v2c_unavailable":"No disponible","v2c_unknown":"Desconocido","v2c_conflict":"Estados de sensores contradictorios","v2c_current":"Corriente medida","oe_sleeping":"En reposo","oe_disabled":"Desactivado","oe_fault":"Fallo","oe_current":"Corriente medida","oe_unknown":"Desconocido","oe_unavailable":"No disponible","nr_connected":"Conectada","nr_standby":"En espera","nr_wakeup":"Activándose","nr_error":"Error","nr_current":"Corriente medida","nr_unknown":"Desconocido","nr_unavailable":"No disponible","charge_limit":"Límite de carga"},"fr":{"name":"Borne de recharge","power":"Puissance","energy":"Session","soc":"Batterie","status":"Statut","duration":"Durée","cost":"Coût","miles":"Autonomie ajoutée","last_session":"Dernière session","last_cost":"Dernier coût","last_duration":"Dernière durée","charging":"En charge","plugged":"Branchée","done":"Terminée","disconnected":"Débranchée","climate_pill":"Clim","climate_heat_pill":"Chauff.","climate":"Clim","climate_heat":"Chauffage","climate_cool":"Clim","climate_off":"Arrêt","doors":"Portes","doors_open":"Ouvertes","doors_closed":"Fermées","charger_image":"Image de la borne (URL ou fichier /local/, vue de face, fond transparent)","current":"Intensité","current_l1":"Courant phase L1","current_l2":"Courant phase L2","current_l3":"Courant phase L3","v2c_not_charging":"Ne charge pas","v2c_unavailable":"Indisponible","v2c_unknown":"Inconnu","v2c_conflict":"États de capteurs contradictoires","v2c_current":"Courant mesuré","oe_sleeping":"En veille","oe_disabled":"Désactivé","oe_fault":"Défaut","oe_current":"Courant mesuré","oe_unknown":"Inconnu","oe_unavailable":"Indisponible","nr_connected":"Connectée","nr_standby":"Veille","nr_wakeup":"Réveil","nr_error":"Erreur","nr_current":"Courant mesuré","nr_unknown":"Inconnu","nr_unavailable":"Indisponible","charge_limit":"Limite de charge"},"hu":{"name":"EV töltő","power":"Teljesítmény","energy":"Munkamenet","soc":"Akkumulátor","status":"Állapot","duration":"Időtartam","cost":"Költség","miles":"Hozzáadott hatótáv","last_session":"Utolsó munkamenet","last_cost":"Utolsó költség","last_duration":"Utolsó időtartam","charging":"Töltés","plugged":"Csatlakoztatva","done":"Kész","disconnected":"Leválasztva","climate_pill":"Klíma","climate_heat_pill":"Fűtés","climate":"Klíma","climate_heat":"Fűtés","climate_cool":"Hűtés","climate_off":"Ki","doors":"Ajtók","doors_open":"Nyitva","doors_closed":"Zárva","charger_image":"Töltő képe (URL vagy /local/ fájl, elölnézet, átlátszó háttér)","current":"Áram","current_l1":"Áramerősség L1 fázis","current_l2":"Áramerősség L2 fázis","current_l3":"Áramerősség L3 fázis","v2c_not_charging":"Nem tölt","v2c_unavailable":"Nem elérhető","v2c_unknown":"Ismeretlen","v2c_conflict":"Ellentmondó érzékelőállapotok","v2c_current":"Mért áram","oe_sleeping":"Alvó mód","oe_disabled":"Letiltva","oe_fault":"Hiba","oe_current":"Mért áram","oe_unknown":"Ismeretlen","oe_unavailable":"Nem elérhető","nr_connected":"Csatlakoztatva","nr_standby":"Készenlét","nr_wakeup":"Ébredés","nr_error":"Hiba","nr_current":"Mért áram","nr_unknown":"Ismeretlen","nr_unavailable":"Nem elérhető","charge_limit":"Töltési határ"},"it":{"name":"Colonnina di ricarica","power":"Potenza","energy":"Sessione","soc":"Batteria","status":"Stato","duration":"Durata","cost":"Costo","miles":"Autonomia aggiunta","last_session":"Ultima sessione","last_cost":"Ultimo costo","last_duration":"Ultima durata","charging":"In carica","plugged":"Collegata","done":"Completata","disconnected":"Scollegata","climate_pill":"A/C","climate_heat_pill":"Caldo","climate":"Clima","climate_heat":"Riscaldamento","climate_cool":"Raffrescamento","climate_off":"Spento","doors":"Porte","doors_open":"Aperte","doors_closed":"Chiuse","charger_image":"Immagine del caricatore (URL o file /local/, vista frontale, sfondo trasparente)","current":"Corrente","current_l1":"Corrente fase L1","current_l2":"Corrente fase L2","current_l3":"Corrente fase L3","v2c_not_charging":"Non in carica","v2c_unavailable":"Non disponibile","v2c_unknown":"Sconosciuto","v2c_conflict":"Stati dei sensori contraddittori","v2c_current":"Corrente misurata","oe_sleeping":"In sospensione","oe_disabled":"Disabilitato","oe_fault":"Guasto","oe_current":"Corrente misurata","oe_unknown":"Sconosciuto","oe_unavailable":"Non disponibile","nr_connected":"Connessa","nr_standby":"Stand-by","nr_wakeup":"Risveglio","nr_error":"Errore","nr_current":"Corrente misurata","nr_unknown":"Sconosciuto","nr_unavailable":"Non disponibile","charge_limit":"Limite di carica"},"nb":{"name":"Elbillader","power":"Effekt","energy":"Økt","soc":"Batteri","status":"Status","duration":"Varighet","cost":"Kostnad","miles":"Rekkevidde lagt til","last_session":"Siste økt","last_cost":"Siste kostnad","last_duration":"Siste varighet","charging":"Lader","plugged":"Tilkoblet","done":"Ferdig","disconnected":"Frakoblet","climate_pill":"Klima","climate_heat_pill":"Varme","climate":"Klima","climate_heat":"Oppvarming","climate_cool":"Kjøling","climate_off":"Av","doors":"Dører","doors_open":"Åpne","doors_closed":"Lukket","charger_image":"Bilde av laderen (URL eller /local/-fil, forfra, gjennomsiktig bakgrunn)","current":"Strøm","current_l1":"Strøm fase L1","current_l2":"Strøm fase L2","current_l3":"Strøm fase L3","v2c_not_charging":"Lader ikke","v2c_unavailable":"Utilgjengelig","v2c_unknown":"Ukjent","v2c_conflict":"Motstridende sensortilstander","v2c_current":"Målt strøm","oe_sleeping":"Hvilemodus","oe_disabled":"Deaktivert","oe_fault":"Feil","oe_current":"Målt strøm","oe_unknown":"Ukjent","oe_unavailable":"Utilgjengelig","nr_connected":"Tilkoblet","nr_standby":"Hvilemodus","nr_wakeup":"Våkner","nr_error":"Feil","nr_current":"Målt strøm","nr_unknown":"Ukjent","nr_unavailable":"Utilgjengelig","charge_limit":"Ladegrense"},"nl":{"name":"Laadpaal","power":"Vermogen","energy":"Sessie","soc":"Batterij","status":"Status","duration":"Duur","cost":"Kost","miles":"Toegevoegd bereik","last_session":"Laatste sessie","last_cost":"Laatste kost","last_duration":"Laatste duur","charging":"Laden","plugged":"Aangesloten","done":"Volgeladen","disconnected":"Niet aangesloten","climate_pill":"A/C","climate_heat_pill":"Verw.","climate":"Klimaat","climate_heat":"Verwarming","climate_cool":"Koeling","climate_off":"Uit","doors":"Portieren","doors_open":"Open","doors_closed":"Dicht","charger_image":"Afbeelding van de lader (URL of /local/-bestand, vooraanzicht, transparante achtergrond)","current":"Stroom","current_l1":"Stroom fase L1","current_l2":"Stroom fase L2","current_l3":"Stroom fase L3","v2c_not_charging":"Laadt niet op","v2c_unavailable":"Niet beschikbaar","v2c_unknown":"Onbekend","v2c_conflict":"Tegenstrijdige sensormeldingen","v2c_current":"Gemeten stroom","oe_sleeping":"Slaapstand","oe_disabled":"Uitgeschakeld","oe_fault":"Storing","oe_current":"Gemeten stroom","oe_unknown":"Onbekend","oe_unavailable":"Niet beschikbaar","nr_connected":"Verbonden","nr_standby":"Stand-by","nr_wakeup":"Ontwaakt","nr_error":"Fout","nr_current":"Gemeten stroom","nr_unknown":"Onbekend","nr_unavailable":"Niet beschikbaar","charge_limit":"Laadlimiet"},"pl":{"name":"Ładowarka EV","power":"Moc","energy":"Sesja","soc":"Bateria","status":"Status","duration":"Czas trwania","cost":"Koszt","miles":"Dodany zasięg","last_session":"Ostatnia sesja","last_cost":"Ostatni koszt","last_duration":"Ostatni czas","charging":"Ładowanie","plugged":"Podłączono","done":"Zakończono","disconnected":"Odłączono","climate_pill":"Klima","climate_heat_pill":"Ogrz.","climate":"Klimatyzacja","climate_heat":"Ogrzewanie","climate_cool":"Chłodzenie","climate_off":"Wyłączona","doors":"Drzwi","doors_open":"Otwarte","doors_closed":"Zamknięte","charger_image":"Obraz ładowarki (URL lub plik /local/, widok z przodu, przezroczyste tło)","current":"Prąd","current_l1":"Prąd fazy L1","current_l2":"Prąd fazy L2","current_l3":"Prąd fazy L3","v2c_not_charging":"Nie ładuje","v2c_unavailable":"Niedostępny","v2c_unknown":"Nieznany","v2c_conflict":"Sprzeczne stany czujników","v2c_current":"Zmierzony prąd","oe_sleeping":"Uśpienie","oe_disabled":"Wyłączone","oe_fault":"Usterka","oe_current":"Zmierzony prąd","oe_unknown":"Nieznany","oe_unavailable":"Niedostępny","nr_connected":"Połączony","nr_standby":"Czuwanie","nr_wakeup":"Wybudzanie","nr_error":"Błąd","nr_current":"Zmierzony prąd","nr_unknown":"Nieznany","nr_unavailable":"Niedostępny","charge_limit":"Limit ładowania"},"pt-BR":{"name":"Carregador de veículo elétrico","power":"Potência","energy":"Sessão","soc":"Bateria","status":"Estado","duration":"Duração","cost":"Custo","miles":"Autonomia adicionada","last_session":"Última sessão","last_cost":"Último custo","last_duration":"Última duração","charging":"Carregando","plugged":"Conectado à tomada","done":"Concluído","disconnected":"Desconectado da tomada","climate_pill":"A/C","climate_heat_pill":"Aquec.","climate":"Clima","climate_heat":"Aquecimento","climate_cool":"Resfriamento","climate_off":"Desligado","doors":"Portas","doors_open":"Abertas","doors_closed":"Fechadas","charger_image":"Imagem do carregador (URL ou arquivo /local/, vista de frente, fundo transparente)","current":"Corrente","current_l1":"Corrente fase L1","current_l2":"Corrente fase L2","current_l3":"Corrente fase L3","v2c_not_charging":"Não está carregando","v2c_unavailable":"Indisponível","v2c_unknown":"Desconhecido","v2c_conflict":"Estados de sensores contraditórios","v2c_current":"Corrente medida","oe_sleeping":"Em repouso","oe_disabled":"Desativado","oe_fault":"Falha","oe_current":"Corrente medida","oe_unknown":"Desconhecido","oe_unavailable":"Indisponível","nr_connected":"Conectada","nr_standby":"Em espera","nr_wakeup":"Despertando","nr_error":"Erro","nr_current":"Corrente medida","nr_unknown":"Desconhecido","nr_unavailable":"Indisponível","charge_limit":"Limite de carga"},"pt-PT":{"name":"Carregador de veículo elétrico","power":"Potência","energy":"Sessão","soc":"Bateria","status":"Estado","duration":"Duração","cost":"Custo","miles":"Autonomia adicionada","last_session":"Última sessão","last_cost":"Último custo","last_duration":"Última duração","charging":"A carregar","plugged":"Ligado à tomada","done":"Concluído","disconnected":"Desligado da tomada","climate_pill":"A/C","climate_heat_pill":"Aquec.","climate":"Clima","climate_heat":"Aquecimento","climate_cool":"Arrefecimento","climate_off":"Desligado","doors":"Portas","doors_open":"Abertas","doors_closed":"Fechadas","charger_image":"Imagem do carregador (URL ou ficheiro /local/, vista de frente, fundo transparente)","current":"Corrente","current_l1":"Corrente fase L1","current_l2":"Corrente fase L2","current_l3":"Corrente fase L3","v2c_not_charging":"Não está a carregar","v2c_unavailable":"Indisponível","v2c_unknown":"Desconhecido","v2c_conflict":"Estados de sensores contraditórios","v2c_current":"Corrente medida","oe_sleeping":"Em repouso","oe_disabled":"Desativado","oe_fault":"Falha","oe_current":"Corrente medida","oe_unknown":"Desconhecido","oe_unavailable":"Indisponível","nr_connected":"Ligada","nr_standby":"Em espera","nr_wakeup":"A despertar","nr_error":"Erro","nr_current":"Corrente medida","nr_unknown":"Desconhecido","nr_unavailable":"Indisponível","charge_limit":"Limite de carga"},"ro":{"name":"Stație de încărcare","power":"Putere","energy":"Sesiune","soc":"Baterie","status":"Stare","duration":"Durată","cost":"Cost","miles":"Autonomie adăugată","last_session":"Ultima sesiune","last_cost":"Ultimul cost","last_duration":"Ultima durată","charging":"Se încarcă","plugged":"Conectat","done":"Finalizat","disconnected":"Deconectat","climate_pill":"Clima","climate_heat_pill":"Încălz.","climate":"Climatizare","climate_heat":"Încălzire","climate_cool":"Răcire","climate_off":"Oprit","doors":"Uși","doors_open":"Deschis","doors_closed":"Închis","charger_image":"Imaginea stației de încărcare (URL sau fișier /local/, vedere din față, fundal transparent)","current":"Curent","current_l1":"Curent faza L1","current_l2":"Curent faza L2","current_l3":"Curent faza L3","v2c_not_charging":"Nu se încarcă","v2c_unavailable":"Indisponibil","v2c_unknown":"Necunoscut","v2c_conflict":"Stări contradictorii ale senzorilor","v2c_current":"Curent măsurat","oe_sleeping":"În repaus","oe_disabled":"Dezactivat","oe_fault":"Defecțiune","oe_current":"Curent măsurat","oe_unknown":"Necunoscut","oe_unavailable":"Indisponibil","nr_connected":"Conectat","nr_standby":"Standby","nr_wakeup":"Trezire","nr_error":"Eroare","nr_current":"Curent măsurat","nr_unknown":"Necunoscut","nr_unavailable":"Indisponibil","charge_limit":"Limită de încărcare"},"ru":{"name":"Зарядка электромобиля","power":"Мощность","energy":"Сессия","soc":"Батарея","status":"Статус","duration":"Длительность","cost":"Стоимость","miles":"Добавленный запас хода","last_session":"Последняя сессия","last_cost":"Последняя стоимость","last_duration":"Последняя длительность","charging":"Зарядка","plugged":"Подключено","done":"Завершено","disconnected":"Отключено","climate_pill":"Климат","climate_heat_pill":"Обогрев","climate":"Климат","climate_heat":"Обогрев","climate_cool":"Охлаждение","climate_off":"Выкл","doors":"Двери","doors_open":"Открыты","doors_closed":"Закрыты","charger_image":"Изображение зарядной станции (URL или /local/, вид спереди, прозрачный фон)","current":"Ток","current_l1":"Ток фазы L1","current_l2":"Ток фазы L2","current_l3":"Ток фазы L3","v2c_not_charging":"Не заряжается","v2c_unavailable":"Недоступно","v2c_unknown":"Неизвестно","v2c_conflict":"Противоречивые состояния датчиков","v2c_current":"Измеренный ток","oe_sleeping":"Спящий режим","oe_disabled":"Отключено","oe_fault":"Неисправность","oe_current":"Измеренный ток","oe_unknown":"Неизвестно","oe_unavailable":"Недоступно","nr_connected":"Подключено","nr_standby":"Ожидание","nr_wakeup":"Пробуждение","nr_error":"Ошибка","nr_current":"Измеренный ток","nr_unknown":"Неизвестно","nr_unavailable":"Недоступно","charge_limit":"Предел зарядки"},"sr":{"name":"Пуњач за EV","power":"Снага","energy":"Сесија","soc":"Батерија","status":"Статус","duration":"Трајање","cost":"Трошак","miles":"Додати домет","last_session":"Последња сесија","last_cost":"Последњи трошак","last_duration":"Последње трајање","charging":"Пуњење","plugged":"Прикључено","done":"Завршено","disconnected":"Искључено из пуњача","climate_pill":"Клима","climate_heat_pill":"Грејање","climate":"Клима","climate_heat":"Грејање","climate_cool":"Хлађење","climate_off":"Искључено","doors":"Врата","doors_open":"Отворено","doors_closed":"Затворено","charger_image":"Слика пуњача (URL или /local/ датотека, поглед спреда, провидна позадина)","current":"Струја","current_l1":"Струја фазе L1","current_l2":"Струја фазе L2","current_l3":"Струја фазе L3","v2c_not_charging":"Не пуни се","v2c_unavailable":"Недоступно","v2c_unknown":"Непознато","v2c_conflict":"Противречна стања сензора","v2c_current":"Измерена струја","oe_sleeping":"Мировање","oe_disabled":"Онемогућено","oe_fault":"Грешка","oe_current":"Измерена струја","oe_unknown":"Непознато","oe_unavailable":"Недоступно","nr_connected":"Повезано","nr_standby":"Приправност","nr_wakeup":"Буђење","nr_error":"Грешка","nr_current":"Измерена струја","nr_unknown":"Непознато","nr_unavailable":"Недоступно","charge_limit":"Ограничење пуњења"},"sr-Latn":{"name":"Punjač za EV","power":"Snaga","energy":"Sesija","soc":"Baterija","status":"Status","duration":"Trajanje","cost":"Trošak","miles":"Dodati domet","last_session":"Poslednja sesija","last_cost":"Poslednji trošak","last_duration":"Poslednje trajanje","charging":"Punjenje","plugged":"Priključeno","done":"Završeno","disconnected":"Isključeno iz punjača","climate_pill":"Klima","climate_heat_pill":"Grejanje","climate":"Klima","climate_heat":"Grejanje","climate_cool":"Hlađenje","climate_off":"Isključeno","doors":"Vrata","doors_open":"Otvoreno","doors_closed":"Zatvoreno","charger_image":"Slika punjača (URL ili /local/ datoteka, pogled spreda, providna pozadina)","current":"Struja","current_l1":"Struja faze L1","current_l2":"Struja faze L2","current_l3":"Struja faze L3","v2c_not_charging":"Ne puni se","v2c_unavailable":"Nedostupno","v2c_unknown":"Nepoznato","v2c_conflict":"Protivrečna stanja senzora","v2c_current":"Izmerena struja","oe_sleeping":"Mirovanje","oe_disabled":"Onemogućeno","oe_fault":"Greška","oe_current":"Izmerena struja","oe_unknown":"Nepoznato","oe_unavailable":"Nedostupno","nr_connected":"Povezano","nr_standby":"Pripravnost","nr_wakeup":"Buđenje","nr_error":"Greška","nr_current":"Izmerena struja","nr_unknown":"Nepoznato","nr_unavailable":"Nedostupno","charge_limit":"Ograničenje punjenja"},"sv":{"name":"Elbilsladdare","power":"Effekt","energy":"Session","soc":"Batteri","status":"Status","duration":"Varaktighet","cost":"Kostnad","miles":"Tillagd räckvidd","last_session":"Senaste session","last_cost":"Senaste kostnad","last_duration":"Senaste varaktighet","charging":"Laddar","plugged":"Inkopplad","done":"Klar","disconnected":"Urkopplad","climate_pill":"A/C","climate_heat_pill":"Värme","climate":"Klimat","climate_heat":"Värmer","climate_cool":"Kyler","climate_off":"Av","doors":"Dörrar","doors_open":"Öppen","doors_closed":"Stängd","charger_image":"Laddarbild (URL eller /local/-fil, framifrån, genomskinlig bakgrund)","current":"Ström","current_l1":"Ström fas L1","current_l2":"Ström fas L2","current_l3":"Ström fas L3","v2c_not_charging":"Laddar inte","v2c_unavailable":"Otillgänglig","v2c_unknown":"Okänd","v2c_conflict":"Motstridiga sensortillstånd","v2c_current":"Uppmätt ström","oe_sleeping":"Viloläge","oe_disabled":"Inaktiverad","oe_fault":"Fel","oe_current":"Uppmätt ström","oe_unknown":"Okänd","oe_unavailable":"Otillgänglig","nr_connected":"Ansluten","nr_standby":"Viloläge","nr_wakeup":"Vaknar","nr_error":"Fel","nr_current":"Uppmätt ström","nr_unknown":"Okänd","nr_unavailable":"Otillgänglig","charge_limit":"Laddgräns"},"tr":{"name":"Araç şarj istasyonu","power":"Güç","energy":"Oturum","soc":"Batarya","status":"Durum","duration":"Süre","cost":"Maliyet","miles":"Eklenen menzil","last_session":"Son oturum","last_cost":"Son maliyet","last_duration":"Son süre","charging":"Şarj oluyor","plugged":"Takılı","done":"Tamamlandı","disconnected":"Çıkarıldı","climate_pill":"Klima","climate_heat_pill":"Isıtma","climate":"İklimlendirme","climate_heat":"Isıtıyor","climate_cool":"Soğutuyor","climate_off":"Kapalı","doors":"Kapılar","doors_open":"Açık","doors_closed":"Kapalı","charger_image":"Şarj cihazı görseli (URL veya /local/ dosyası, ön görünüm, saydam arka plan)","current":"Akım","current_l1":"Akım faz L1","current_l2":"Akım faz L2","current_l3":"Akım faz L3","v2c_not_charging":"Şarj olmuyor","v2c_unavailable":"Kullanılamıyor","v2c_unknown":"Bilinmiyor","v2c_conflict":"Çelişkili sensör durumları","v2c_current":"Ölçülen akım","oe_sleeping":"Uyku modu","oe_disabled":"Devre dışı","oe_fault":"Arıza","oe_current":"Ölçülen akım","oe_unknown":"Bilinmiyor","oe_unavailable":"Kullanılamıyor","nr_connected":"Bağlı","nr_standby":"Beklemede","nr_wakeup":"Uyanıyor","nr_error":"Hata","nr_current":"Ölçülen akım","nr_unknown":"Bilinmiyor","nr_unavailable":"Kullanılamıyor","charge_limit":"Şarj sınırı"},"uk":{"name":"Зарядна станція для EV","power":"Потужність","energy":"Сесія","soc":"Акумулятор","status":"Стан","duration":"Тривалість","cost":"Вартість","miles":"Доданий запас ходу","last_session":"Остання сесія","last_cost":"Остання вартість","last_duration":"Остання тривалість","charging":"Заряджається","plugged":"Підключено","done":"Завершено","disconnected":"Відключено","climate_pill":"Кондиціонер","climate_heat_pill":"Обігрів","climate":"Клімат","climate_heat":"Обігрів","climate_cool":"Охолодження","climate_off":"Вимк.","doors":"Двері","doors_open":"Відчинені","doors_closed":"Зачинені","charger_image":"Зображення зарядної станції (URL або файл /local/, вигляд спереду, прозорий фон)","current":"Струм","current_l1":"Струм фази L1","current_l2":"Струм фази L2","current_l3":"Струм фази L3","v2c_not_charging":"Не заряджається","v2c_unavailable":"Недоступно","v2c_unknown":"Невідомо","v2c_conflict":"Суперечливі стани датчиків","v2c_current":"Виміряний струм","oe_sleeping":"Режим сну","oe_disabled":"Вимкнено","oe_fault":"Несправність","oe_current":"Виміряний струм","oe_unknown":"Невідомо","oe_unavailable":"Недоступно","nr_connected":"Підключено","nr_standby":"Режим очікування","nr_wakeup":"Пробудження","nr_error":"Помилка","nr_current":"Виміряний струм","nr_unknown":"Невідомо","nr_unavailable":"Недоступно","charge_limit":"Ліміт заряджання"}};
// Langue de Home Assistant (no / nn → nb), utilisée quand `language` n'est pas configuré
const lang = (h, cfg) => window.applianceLang(I18N_EV, cfg, h);

/* Drawn wall chargers (`charger_model`), seen straight from the front. Every drawing is in millimetres: W × H is the size of the front.
   hook = where the cable to the car starts; tethered = the cable is part of the charger. Nothing here is a photo.
   kind = what the charger is doing (KIND, one table per integration); LED = the maker's light for it: [colour, mode].
   Modes: s steady, b flashing, p fading, m moving, l only the last segment, o off. */
const EV_FONT = `font-family="'Helvetica Neue',Arial,sans-serif"`;
const evWords = (list) => Object.fromEntries(Object.entries(list).flatMap(([k, v]) => v.split('|').map((s) => [s, k])));
const KIND = {
  // ohme (built in): sensor « status »
  ohme: evWords({ idle: 'unplugged', plugged: 'plugged in', approval: 'pending approval', charging: 'charging', paused: 'paused', done: 'finished' }),
  // myenergi (community, CJNE/ha-myenergi): « Status », « Charger status », « Status detailed » and « EV status »
  zappi: evWords({ idle: 'disconnected|ev disconnected', plugged: 'ev connected|surplus available|ev ready to charge', wait: 'waiting for ev|ev is preventing charging',
    sun: 'waiting for surplus', sched: 'waiting|waiting for schedule|smart charge delay', queue: 'waiting for limit|waiting for temperature',
    paused: 'paused|charge stopping|finishing|charging stopped|session stopped', charging: 'charging', grid: 'importing', boost: 'boosting', done: 'completed|ev is full',
    warm: 'ev preconditioning', update: 'phase switching in progress|restarting', locked: 'zappi locked',
    error: 'fault|ev vent|check rcd|wrong cable|charging error (pilot signal)|lock fault|charging error (output)|pe fault|communications error|self test failed|contactor fault|rcd tripped|overload|voltage fault|voltage error|wrong phase rotation|wrong hardware detected|charging blocked|master lost|grid ct lost|not operative' }),
  // pod_point (community): sensor « Status »
  pod: evWords({ idle: 'available|idle', charging: 'charging', boost: 'charge override', done: 'suspended ev', paused: 'suspended evse', plugged: 'pending', sched_idle: 'waiting for schedule', sched: 'connected waiting for schedule', error: 'out of service' }),
  // tesla_wall_connector (built in): sensor « Status »
  tesla: evWords({ boot: 'booting', idle: 'not connected', plugged: 'connected|ready', talk: 'negotiating', wait: 'waiting car', charging: 'charging', reduced: 'charging reduced', done: 'charging finished', error: 'error' }),
  // wallbox (built in): sensor « Status description »
  wallbox: evWords({ idle: 'ready', dark: 'disconnected', wait: 'waiting|waiting for car demand', sched: 'scheduled', paused: 'paused', charging: 'charging', discharging: 'discharging', locked: 'locked', locked_car: 'locked, car connected', update: 'updating', error: 'error',
    queue: 'waiting in queue by power sharing|waiting in queue by power boost', sun: 'waiting in queue by eco smart', meter: 'waiting mid failed|waiting mid safety margin exceeded' }),
  // octopus_energy (community, BottlecapDave): « Intelligent State ». It says what the smart control does, not whether power flows
  octopus: evWords({ auth: 'authentication pending', setup: 'authentication complete', auth_error: 'authentication failed', test: 'test charge in progress', test_error: 'test charge failed', live: 'setup complete',
    idle: 'smart control not available|test charge not available', plugged: 'smart control capable', sched: 'smart control in progress', boost: 'boosting', smart_off: 'smart control off', offline: 'lost connection', retired: 'retired' }),
};
// scene for a kind: cable to the car, energy flowing, car full; everything else is « unplugged »
const KIND_ST = { charging: 'charging', grid: 'charging', boost: 'charging', reduced: 'charging', discharging: 'charging', done: 'done',
  ...Object.fromEntries(['plugged', 'approval', 'paused', 'wait', 'sun', 'sched', 'queue', 'warm', 'talk', 'meter', 'locked_car', 'test', 'offline_car'].map((k) => [k, 'plugged'])) };
const LED = {
  ohme_epod: { idle: ['#1fe36b', 's'], plugged: ['#1fe36b', 'l'], approval: ['#b56bff', 'm'], charging: ['#2f7bff', 'm'], paused: ['#ffffff', 'b'], done: ['#1fe36b', 'b'], sched: ['#2f7bff', 's'], error: ['#ff3b30', 'l'], '*': ['#2f7bff', 's'] },
  ohme_home_pro: { idle: ['', 'o'], done: ['', 'o'], charging: ['#22d94a', 'p'], sched: ['#2f7bff', 's'], error: ['#ff3b30', 's'], '*': ['#22d94a', 's'] },
  zappi: { idle: ['', 'o'], charging: ['#36e05c', 'p'], grid: ['#ffffff', 'p'], boost: ['#ffffff', 'p'], done: ['#3d8bff', 's'], error: ['#ff3b30', 'b'], '*': ['#ff4fa8', 's'] },
  pod: { idle: ['#3b8dff', 's'], plugged: ['#3b8dff', 's'], charging: ['#19e052', 's'], boost: ['#19e052', 's'], done: ['#19e052', 'b'], wait: ['#19e052', 'b'], update: ['#ffffff', 'b'], error: ['#ff3b30', 'b'], '*': ['#ffd21f', 's'] },
  tesla: { idle: ['#25e060', 'top'], done: ['#25e060', 'top'], charging: ['#25e060', 'm'], reduced: ['#25e060', 'red'], error: ['#ff3b30', 'err'], boot: ['#25e060', 'all'], '*': ['#4a5cff', 'blue'], talk: ['#4a5cff', 'blink'] },
  wallbox: { idle: ['#2fd36a', 's'], dark: ['', 'o'], charging: ['#2a4dff', 'p'], discharging: ['#2a4dff', 'p'], locked: ['#ffd21f', 's'], locked_car: ['#ffd21f', 's'], update: ['#ffffff', 'b'], error: ['#ff3b30', 's'], meter: ['#ff9226', 'b'], sched: ['#2fe0d2', 'b'], queue: ['#2fe0d2', 'b'], sun: ['#2fe0d2', 'b'], '*': ['#2fe0d2', 's'] },
  octopus: { idle: ['#a35cff', 's'], charging: ['#2be86a', 's'], auth: ['#ffffff', 'b'], setup: ['#ffffff', 'b'], auth_error: ['#ffffff', 'b'], offline: ['#ffa31a', 's'], offline_car: ['#ffa31a', 'b'], retired: ['', 'o'], '*': ['#ffffff', 's'] },
};
LED.wallbox_green = { ...LED.wallbox, update: ['#2fd36a', 'b'] }; // Copper SB and Commander 2: green while updating
// small signs, ±6: on the screens of the chargers that have one, and in the badge beside the charger
const SIGN = {
  sched: '<circle r="5"/><path d="M0 -3V.3L2.3 1.8"/>', paused: '<path d="M-2.2 -3.6V3.6M2.2 -3.6V3.6" stroke-width="2.2"/>', done: '<path d="M-4.2 .2L-1.3 3.2L4.3 -3.2"/>',
  locked: '<rect x="-3.8" y="-.8" width="7.6" height="5.6" rx="1.1" fill="currentColor"/><path d="M-2.4 -.8V-2.5A2.4 2.4 0 0 1 2.4 -2.5V-.8"/>',
  sun: '<circle r="2.2"/><path d="M0 -5.2V-3.9M0 5.2V3.9M-5.2 0H-3.9M5.2 0H3.9M-3.7 -3.7L-2.8 -2.8M3.7 3.7L2.8 2.8M-3.7 3.7L-2.8 2.8M3.7 -3.7L2.8 -2.8"/>',
  queue: '<path d="M-3.8 4V1.6M0 4V-1M3.8 4V-4" stroke-width="2"/>', wait: '<path d="M-3.4 -4.8H3.4M-3.4 4.8H3.4M-2.7 -4.8C-2.7 -1 2.7 1 2.7 4.8M2.7 -4.8C2.7 -1 -2.7 1 -2.7 4.8"/>',
  approval: '<rect x="-3" y="-5" width="6" height="10" rx="1.3"/><path d="M-1.4 .2L-.3 1.3L1.5 -1.1"/>', boost: '<path d="M-3.4 .2L0 -3.2L3.4 .2M-3.4 4L0 .6L3.4 4"/>', reduced: '<path d="M-3.4 -.2L0 3.2L3.4 -.2M-3.4 -4L0 -.6L3.4 -4"/>',
  discharging: '<path d="M4.6 0H-4M-.9 -3.2L-4.2 0L-.9 3.2"/>', warm: '<path d="M-1.4 1V-3.6A1.4 1.4 0 0 1 1.4 -3.6V1A2.4 2.4 0 1 1 -1.4 1Z"/><path d="M0 2.8V-1.6M3.6 -3.8H4.8M3.6 -1.4H4.8"/>',
  update: '<path d="M4 -2.2A4.6 4.6 0 1 0 4.6 .8M4.5 -5V-1.8H1.3"/>', talk: '<path d="M-4.4 -2H4M1.7 -4.3L4.2 -2L1.7 .3M4.4 2.6H-4M-1.7 .3L-4.2 2.6L-1.7 4.9"/>',
  meter: '<path d="M-4.6 3A5 5 0 1 1 4.6 3M0 1.4L2.4 -1.8"/>', error: '<path d="M0 -4.4V1M0 4V4.1" stroke-width="2"/>', off: '<path d="M-2.4 -2.2A2.5 2.5 0 1 1 0 .8V1.6M0 4.3V4.4"/>',
  charging: '<path d="M1.2 -5L-3 .8H0L-1.2 5L3 -.8H0Z" fill="currentColor" stroke-width=".8"/>', plugged: '<path d="M-1.8 -5V-2.4M1.8 -5V-2.4M-3.6 -2.4H3.6V-.6A3.6 3.6 0 0 1 -3.6 -.6ZM0 3V5.2"/>',
  idle: '<path d="M-1.8 -5V-2.4M1.8 -5V-2.4M-3.6 -2.4H3.6V-.6A3.6 3.6 0 0 1 -3.6 -.6ZM0 3V5.2M-5 -4.6L5 4.6"/>',
};
Object.assign(SIGN, { auth: SIGN.talk, setup: SIGN.wait, auth_error: SIGN.error, test_error: SIGN.error, test: SIGN.meter, live: SIGN.done, smart_off: SIGN.paused, retired: '<path d="M-3.4 -3.4L3.4 3.4M3.4 -3.4L-3.4 3.4"/>',
  offline: '<path d="M-4.8 -1.2A6.8 6.8 0 0 1 4.8 -1.2M-2.6 1.4A3.6 3.6 0 0 1 2.6 1.4M0 4V4.1M-4 -4.6L4.4 4.2"/>' });
Object.assign(SIGN, { offline_car: SIGN.offline, locked_car: SIGN.locked, sched_idle: SIGN.sched, boot: SIGN.update, grid: SIGN.charging });
const NO_BADGE = ['idle', 'dark', 'plugged', 'charging', 'grid']; // the light, the cable and the moving energy say it
const sign = (k, x, y, s, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${extra}>${SIGN[k] || ''}</g>`;
const evGrad = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="evx-${id}" ${dir}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const evText = (t, x, y, size, len, fill, more = '') => `<text ${EV_FONT} x="${x}" y="${y}" font-size="${size}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs" fill="${fill}"${more}>${t}</text>`;
// cable of the charger itself (16 mm), and a plug seen from the front, handle down
const evCable = (d) => `<path class="evc" d="${d}"/><path class="evch" d="${d}"/>`;
const evPlug = (x, y, white = false, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-31 -8C-31 -30 -18 -36 0 -36S31 -30 31 -8C31 12 24 26 21 44L18 92H-18L-21 44C-24 26 -31 12 -31 -8Z" fill="url(#evx-${white ? 'plw' : 'plb'})" stroke="${white ? '#b9bdc1' : '#0a0b0c'}" stroke-width="1.4"/>
  <rect x="-13" y="-38" width="26" height="13" rx="6" fill="${white ? '#a49f9d' : '#3a3d41'}"/><path d="M-22 -14C-21 10 -15 24 -13 44L-12 84" fill="none" stroke="#fff" stroke-opacity="${white ? .9 : .16}" stroke-width="4" stroke-linecap="round"/>
  <path d="M-20 88H20L17 98H-17Z" fill="#33363a"/><path d="M-11 98H11L9 118H-9Z" fill="#26282b"/><path d="M-10 103H10M-9.6 108H9.6M-9.2 113H9.2" stroke="#4a4d52" stroke-width="1.6"/></g>`;
// round lid of a socket, hinge on top
const evLid = (x, y, r, c, c2) => `<circle cx="${x}" cy="${y}" r="${r * 1.2}" fill="${c2}"/><path d="M${x - r * .4} ${y - r * 1.14}H${x + r * .4}V${y - r * .9}A${r} ${r} 0 0 1 ${x + r * .4} ${y + r * .9}V${y + r * 1.12}H${x - r * .4}V${y + r * .9}A${r} ${r} 0 0 1 ${x - r * .4} ${y - r * .9}Z" fill="${c}" stroke="#000" stroke-opacity=".55" stroke-width="1.6"/>
  <path d="M${x - r * .93} ${y - r * .2}A${r * .95} ${r * .95} 0 0 1 ${x - r * .4} ${y - r * .84}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6"/>`;
// open socket behind a plug
const evSocket = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.2}" fill="#101214"/><circle cx="${x}" cy="${y}" r="${r}" fill="#050607" stroke="#2c2f33" stroke-width="2"/>`;
const CHARGERS = {
  // Ohme ePod: socket, three touch buttons, light strip of eight
  ohme_epod: { label: 'Ohme ePod', kind: 'ohme', led: 'ohme_epod', W: 150, H: 226, hook: [74.6, 277], draw: () => ({
    defs: evGrad('eb', [[0, '#17191b'], [.5, '#202427'], [1, '#2d3235']]) + evGrad('eg', [[0, '#0b0d0f'], [.3, '#000'], [1, '#050708']]) + evGrad('el', [[0, '#24282b'], [1, '#101315']], 'x1="0" y1="0" x2="1" y2="1"'),
    body: `<path d="M31 2C60 -.6 90 -.6 119 2C135 3 143 12 144.5 27C149 90 151 140 149 196C148.5 215 139 223.5 122 225C90 227 60 227 28 225C11 223.5 1.5 215 1 196C-1 140 1 90 5.5 27C7 12 15 3 31 2Z" fill="url(#evx-eb)" stroke="#4d5358" stroke-width="1.2"/>
      <path d="M31 2.8C60 .2 90 .2 119 2.8C134 4 142 12 143.6 26" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3"/>
      ${[[16, 16.5], [134, 16.5], [15, 210], [135, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#33383b" stroke="#07090a" stroke-width="1"/><path d="M${x - 4.4} ${y - 2}A5 5 0 0 1 ${x + 2} ${y - 4.5}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".9"/>`).join('')}
      <path d="M46 9.5C64 8 86 8 104 9.5C124 11 131 24 134 46C139 92 140 140 138 178C136 203 126 213 104 214.5C86 216 64 216 46 214.5C24 213 14 203 12 178C10 140 11 92 16 46C19 24 26 11 46 9.5Z" fill="url(#evx-eg)" stroke="#6a7074" stroke-opacity=".75" stroke-width="1"/>
      <path d="M46 11C64 9.6 86 9.6 104 11C122 13 129 26 132 46C116 34 58 30 19 66C20 40 24 13 46 11Z" fill="#fff" opacity=".05"/>
      ${evText('Ohme', 75.5, 43, 27, 76, '#fff', ' font-weight="500"')}
      ${[[43, '<path d="M-1.5 -2.2L2.2 0L-1.5 2.2Z"/>'], [75.6, '<path d="M-1.3 -2V2M1.3 -2V2"/>'], [108, '<rect x="-1.9" y="-1.9" width="3.8" height="3.8" rx=".6"/>']].map(([x, i]) => `<g class="btn" transform="translate(${x} 61)"><circle r="5.8" fill="#2350b4"/><g fill="none" stroke="#cfe0ff" stroke-width=".8">${i}</g></g>`).join('')}
      <rect x="38" y="76.5" width="75" height="4.6" rx="2.3" fill="#1a1e21"/>
      <g class="led">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect class="lx sg s${i}" x="${(38.8 + i * 9.2).toFixed(1)}" y="77.2" width="8.9" height="3.2" rx="${i % 7 ? .4 : 1.5}"/>`).join('')}</g>
      <g class="away">${evLid(74.6, 159, 41, 'url(#evx-el)', '#16191b')}</g><g class="on">${evSocket(74.6, 159, 40)}</g>`,
    front: `<g class="on">${evPlug(74.6, 159)}</g>` }) },
  // Ohme Home Pro: display, two light strips, fixed cable
  ohme_home_pro: { label: 'Ohme Home Pro', kind: 'ohme', led: 'ohme_home_pro', W: 200, H: 170, hook: [60, 178], tethered: true, draw: () => ({
    defs: evGrad('hb', [[0, '#3a3e43'], [.25, '#1b1d20'], [1, '#0c0d0f']]) + evGrad('hg', [[0, '#121315'], [.4, '#020203'], [1, '#08090a']]) + evGrad('hs', [[0, '#1c39ff'], [1, '#0715c4']]),
    back: `<g class="away">${evCable('M60 160C58 250 58 300 98 300C124 300 132 294 132 274')}</g><rect x="51" y="160" width="18" height="17" rx="4" fill="#202327"/><path d="M52 166H68M52 171H68" stroke="#4a4d52" stroke-width="1.6"/>`,
    body: `<path d="M48 4C80 -1 120 -1 152 4C176 8 186 22 191 46C197 78 200 104 200 128C200 152 188 162 164 165.5C122 171 78 171 36 165.5C12 162 0 152 0 128C0 104 3 78 9 46C14 22 24 8 48 4Z" fill="url(#evx-hb)" stroke="#565c63" stroke-width="1.3"/>
      <path d="M50 8.5C82 4 118 4 150 8.5C172 12 181 25 185.5 48C191 78 193.5 104 193.5 127C193.5 148 184 156.5 162 160C122 165 78 165 38 160C16 156.5 6.5 148 6.5 127C6.5 104 9 78 14.5 48C19 25 28 12 50 8.5Z" fill="url(#evx-hg)" stroke="#5c6167" stroke-opacity=".55" stroke-width="1"/>
      <path d="M50 10C82 5.5 118 5.5 150 10C168 13 178 24 183 44C140 26 70 24 14 66C16 40 24 14 50 10Z" fill="#fff" opacity=".055"/>
      ${[37, 163].map((x) => `<rect x="${x - 2.9}" y="37.5" width="5.8" height="60" rx="2.9" fill="#23272b"/><rect class="lx" x="${x - 2.3}" y="38" width="4.6" height="59" rx="2.3"/>`).join('')}
      <rect x="62" y="43" width="77" height="49.5" rx="1.5" fill="#0a0c14"/>
      <g class="scr-on"><rect x="63.5" y="44.5" width="74" height="46.5" fill="url(#evx-hs)"/><rect x="65.5" y="54" width="70" height="26" fill="#0a16b0" opacity=".55"/><path d="M68 49.3H104M121 49.3H133" stroke="#dfe6ff" stroke-width="2.2" stroke-opacity=".8"/>
        <path d="M68.5 85.8H84M93 85.8H109M117 85.8H132" stroke="#dfe6ff" stroke-width="1.8" stroke-opacity=".65"/><path d="M88.5 83V88.5M113 83V88.5" stroke="#dfe6ff" stroke-width=".5" stroke-opacity=".6"/>
        <g class="sign" color="#fff"></g><text class="kw" ${EV_FONT} x="116" y="71.5" font-size="13" font-weight="600" text-anchor="middle" fill="#fff"></text><text class="kwu" ${EV_FONT} x="116" y="78.5" font-size="5.5" text-anchor="middle" fill="#cdd8ff">kW</text></g>
      ${[67.5, 101, 134.6].map((x) => `<circle class="btn" cx="${x}" cy="104" r="5" fill="#1d3fd8"/>`).join('')}
      ${evText('Ohme', 101, 143, 23, 64, '#fff', ' font-weight="500"')}`,
    front: `<g class="away">${evPlug(132, 194, false, .7)}</g>` }), at: [101, 67, 1.9], atC: [80, 67, 1.5] },
};
// myenergi zappi: the dome with the waist, grey panel with display, four keys and the flash that lights up; socket or fixed cable, white or black
const zappi = (black, tethered) => ({ kind: 'zappi', led: 'zappi', unlit: '#c3c8c8', W: 282, H: 439, hook: tethered ? [98, 446] : [138, 398], tethered, badge: [262, 0], at: [138, 122, 1.7], atC: [119, 124, 1.35], draw: () => {
  const edge = black ? '#8f8b8a' : '#9d9897', ink = black ? '#6d7276' : '#7d8286', face = black ? ['#4a4c4e', '#2b2c2e', '#232425'] : ['#ffffff', '#f4f5f5', '#d9dcdd'];
  return {
    defs: evGrad('zb', [[0, face[0]], [.3, face[1]], [1, face[2]]]) + evGrad('zp', [[0, '#a7abab'], [.45, '#8d9292'], [1, '#737878']]) + evGrad('zr', black ? [[0, '#0d0e0f'], [1, '#2b2d2f']] : [[0, '#b4b9bb'], [1, '#f1f2f2']]) + evGrad('zl', [[0, '#a9b9d6'], [1, '#8296bb']]) + evGrad('zk', [[0, '#a49f9d'], [1, '#7f7a78']]),
    back: tethered ? `<g class="away">${evCable('M98 428C96 520 134 560 190 552C262 540 268 430 266 330')}${evCable('M16 330C14 470 26 640 88 640C140 640 146 560 148 452')}</g><rect x="87" y="420" width="22" height="44" rx="5" fill="#2b2e31"/><path d="M87 434H109M87 443H109M87 452H109" stroke="#55595e" stroke-width="2"/>` : '',
    body: `<path d="M141 1.5C223 1.5 280.5 54 280.5 128C280.5 166 272 190 272 232C272 282 279.5 330 279.5 378C279.5 390 274 397 263 402L158 434.5C146 438.5 136 438.5 124 434.5L19 402C8 397 2.5 390 2.5 378C2.5 330 10 282 10 232C10 190 1.5 166 1.5 128C1.5 54 59 1.5 141 1.5Z" fill="url(#evx-zb)" stroke="${edge}" stroke-width="5"/>
      <path d="M141 9C216 9 272 58 272 128" fill="none" stroke="#fff" stroke-opacity="${black ? .22 : .9}" stroke-width="3"/><path d="M56 34C98 8 184 8 226 34C198 30 172 34 141 34S84 30 56 34Z" fill="#fff" opacity="${black ? .13 : .8}"/>
      <path d="M80 300C76 316 72 322 70 330C70 350 74 362 82 367L132 388C137 390 145 390 150 388L200 367C208 362 212 350 211 330C208 322 202 316 198 300Z" fill="url(#evx-zr)"/>
      <path d="M138 61C184 61 214 92 214 138C214 190 199 250 196 306C195.5 315 191 319 184 320.5L146 329C141 330 136 330 131 329L93 320.5C86 319 81.5 315 81 306C78 250 62 190 62 138C62 92 92 61 138 61Z" fill="url(#evx-zp)" stroke="${black ? '#1a1b1c' : '#c9cdce'}" stroke-width="2.5"/>
      ${evText('myenergi', 138, 93, 12, 47, '#eef0f0')}
      <rect x="104" y="100" width="68" height="40" rx="4" fill="#23272d"/><g class="scr-on"><rect x="107" y="103" width="62" height="34" rx="1.5" fill="url(#evx-zl)"/>
        <g fill="none" stroke="#24324f" stroke-width=".9"><path d="M112 111L114.5 105.5L117 111M112.5 109.5H116.5M135.5 108.5L138 106L140.5 108.5V111.5H135.5Z"/><circle cx="162" cy="108.5" r="1.6"/><path d="M162 105V106M162 111V112M158.5 108.5H159.5M164.5 108.5H165.5M120 108.5H132M144 108.5H156" stroke-dasharray="1.5 1.2"/></g>
        <g class="sign" color="#15203a"></g><text class="kw" ${EV_FONT} x="147" y="128" font-size="11" font-weight="700" text-anchor="middle" fill="#15203a"></text><text class="kwu" ${EV_FONT} x="147" y="135" font-size="5.5" text-anchor="middle" fill="#15203a">kW</text></g>
      ${[['M-3.5 -2.6H3.5M-3.5 0H3.5M-3.5 2.6H3.5', 107], ['M-3.2 1.8L0 -2L3.2 1.8', 127.7], ['M-3.2 -1.8L0 2L3.2 -1.8', 148.3], ['M-3.6 0H3.6M0 -3.6V3.6', 169]].map(([i, x]) => `<g transform="translate(${x} 162)"><circle r="8.3" fill="#e9ebea"/><path d="${i}" fill="none" stroke="#7b8080" stroke-width="1.9"/></g>`).join('')}
      <path class="ls" d="M147 183L126 201H139L130 216L151 198H138Z" fill="none" stroke-width="3.2" stroke-linejoin="round"/>
      ${tethered ? '<circle cx="138" cy="277" r="50" fill="url(#evx-zk)"/><circle cx="138" cy="280" r="42" fill="#6d6866"/><circle cx="138" cy="281" r="33" fill="#17191b"/><circle cx="138" cy="281" r="26" fill="#0a0b0c" stroke="#3a3d40" stroke-width="2"/>'
        : `<path d="M116 231H160L180 246C190 262 192 296 180 312L160 328H116L96 312C84 296 86 262 96 246Z" fill="url(#evx-zk)"/><g class="away">${evLid(138, 280, 38, '#8f8a88', '#99938f')}</g><g class="on">${evSocket(138, 280, 37)}</g>`}
      <g transform="translate(247 298) rotate(-90)">${evText('zappi', 0, 0, 38, 108, ink)}</g>`,
    front: tethered ? `<g class="away">${evPlug(138, 292, !black, 1.34)}</g>` : `<g class="on">${evPlug(138, 280)}</g>` };
} });
Object.assign(CHARGERS, { zappi: { label: 'myenergi zappi', ...zappi(false, false) }, zappi_black: { label: 'myenergi zappi, black', ...zappi(true, false) }, zappi_tethered: { label: 'myenergi zappi, tethered', ...zappi(false, true) }, zappi_tethered_black: { label: 'myenergi zappi, tethered, black', ...zappi(true, true) } });
// Pod Point Solo 3 / 3S: egg with a black panel, one light above the name; socket or fixed cable wound round the body
const POD_EGG = (g) => `M145 ${-g}C${234 + g} ${-g} ${289 + g} 62 ${289 + g} 148C${289 + g} 236 ${214 + g * .7} ${329 + g} 145 ${329 + g}S${1 - g} 236 ${1 - g} 148C${1 - g} 62 ${56 - g} ${-g} 145 ${-g}Z`;
const pod = (tethered) => ({ kind: 'pod', led: 'pod', W: 290, H: 330, hook: tethered ? [120, 338] : [145, 393], tethered, badge: [262, -4], draw: () => ({
    defs: evGrad('pb', [[0, '#4a5262'], [.35, '#363d4b'], [.75, '#2b313d'], [1, '#3b4352']]) + evGrad('pp', [[0, '#0b0c10'], [.55, '#14161c'], [.62, '#1c1f27'], [.7, '#0e1014'], [1, '#07080a']]) + evGrad('pe', [[0, '#8590a6'], [.4, '#4b5366'], [1, '#6a7489']]),
    back: tethered ? `<rect x="110" y="318" width="20" height="22" rx="4" fill="#24272b"/><g class="away"><path d="${POD_EGG(9)}" fill="none" stroke="#24272b" stroke-width="15"/><path d="${POD_EGG(12)}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2.5"/>${evCable('M112 334C140 366 200 362 206 326')}${evCable('M268 50C284 62 294 78 302 94')}</g>` : '',
    body: `<path d="${POD_EGG(0)}" fill="url(#evx-pb)" stroke="url(#evx-pe)" stroke-width="2"/>
      <path d="M36 74C62 24 104 9 145 9S228 24 254 74C226 38 186 26 145 26S64 38 36 74Z" fill="#fff" opacity=".1"/>
      ${tethered ? '' : '<path d="M145 28C206 28 240 78 240 150C240 214 222 278 204 312C188 324 168 327 145 327S102 324 86 312C68 278 50 214 50 150C50 78 84 28 145 28Z" fill="#262c38" stroke="#566079" stroke-opacity=".7" stroke-width="1.5"/>'}
      <path d="M145 42C202 42 229 88 229 148C229 206 212 262 198 300C194 312 184 318 172 319H118C106 318 96 312 92 300C78 262 61 206 61 148C61 88 88 42 145 42Z" fill="url(#evx-pp)" stroke="#5b657c" stroke-opacity=".75" stroke-width="1.5"/>
      <rect x="136" y="60.5" width="18" height="7.5" rx="3.7" fill="#20242c"/><rect class="lx" x="137" y="61" width="16" height="6.5" rx="3.2"/>
      ${evText('pod', 145, 103, 29, 52, 'none', ' font-weight="700" stroke="#f2f4f7" stroke-width="1.3"')}
      ${tethered ? '' : `<path d="M116 222H174L190 236C199 254 199 296 190 306H100C91 296 91 254 100 236Z" fill="#090a0d" stroke="#2c313c" stroke-width="1.5"/><g class="away">${evLid(145, 274, 39, '#131519', '#0c0d10')}</g><g class="on">${evSocket(145, 274, 38)}</g>`}`,
    front: tethered ? `<g class="away"><g transform="rotate(-20 306 100)">${evPlug(306, 218, false, 1.06).replace('scale(', 'rotate(180) scale(')}</g></g>` : `<g class="on">${evPlug(145, 274)}</g>` }) });
Object.assign(CHARGERS, { pod_point_solo_3: { label: 'Pod Point Solo 3 / 3S', ...pod(false) }, pod_point_solo_3_tethered: { label: 'Pod Point Solo 3 / 3S, tethered', ...pod(true) } });
// Tesla Wall Connector, 3rd generation: glass front, light bar behind it; white, or one of Tesla's four coloured fronts
const tesla = (a, b, c, word, rim) => ({ kind: 'tesla', led: 'tesla', W: 155, H: 345, hook: [77.5, 352], tethered: true, badge: [168, 0], draw: () => ({
    defs: evGrad('tf', [[0, a], [.32, b], [.5, a], [.68, b], [1, c]], 'x1="0" y1="0" x2="1" y2="0"') + evGrad('tv', [[0, '#fff', .3], [.4, '#fff', 0], [1, '#000', .16]]),
    back: `<path d="M20 60H135L141 300H14Z" fill="#1b1d1f"/><rect x="68" y="330" width="19" height="24" rx="3" fill="#1b1d1f"/><g class="away">${evCable('M77.5 346C74 470 100 520 136 516C176 510 180 420 185 312')}</g><path d="M138 168H158C166 172 168 184 166 206H138Z" fill="#232629" stroke="#44484d" stroke-width="1"/>`,
    body: `<path d="M23 7C58 .5 97 .5 132 7C142 9 147 15 148 26C151 58 154 88 154 116C154 176 147 250 138 322C137 331 133 335 125 336.5L84 344C80 344.7 75 344.7 71 344L30 336.5C22 335 18 331 17 322C8 250 1 176 1 116C1 88 4 58 7 26C8 15 13 9 23 7Z" fill="url(#evx-tf)" stroke="${rim}" stroke-width="1.6"/>
      <path d="M23 7C58 .5 97 .5 132 7C142 9 147 15 148 26C151 58 154 88 154 116C154 176 147 250 138 322C137 331 133 335 125 336.5L84 344C80 344.7 75 344.7 71 344L30 336.5C22 335 18 331 17 322C8 250 1 176 1 116C1 88 4 58 7 26C8 15 13 9 23 7Z" fill="url(#evx-tv)"/>
      <path d="M14 26C15 18 18 14 26 12.5C60 7 95 7 129 12.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
      ${evText('TESLA', 77.5, 69, 14, 66, word, ' font-weight="700"')}
      <g>${[0, 1, 2, 3, 4].map((i) => `<rect class="tl tg g${i}" x="75.3" y="${213 + i * 20}" width="4.4" height="13" rx="2.2"/>`).join('')}<rect class="tl tb" x="75.3" y="243" width="4.4" height="9" rx="2.2"/><rect class="tl tr" x="75.3" y="213" width="4.4" height="13" rx="2.2"/></g>`,
    front: `<g class="away"><g transform="rotate(-9 158 190)">${evPlug(164, 212, false, .9)}</g></g>` }) });
Object.assign(CHARGERS, Object.fromEntries([['', '', ['#f7f7f6', '#fdfdfd', '#dedddc', '#8b8d90', '#b4b6b8']], ['_black', ', black front', ['#17181a', '#2c2e31', '#0c0d0e', '#a9adb2', '#5a5e63']], ['_silver', ', midnight silver front', ['#4b5056', '#6d737a', '#363a3f', '#d3d7db', '#7d838a']],
  ['_blue', ', deep blue front', ['#14377f', '#2a57b4', '#0c2358', '#d3dcef', '#5576b8']], ['_red', ', red front', ['#9c0f1c', '#cf2333', '#6d0912', '#f3d6d8', '#c4545e']]].map(([k, l, c]) => ['tesla_wall_connector' + k, { label: 'Tesla Wall Connector (Gen 3)' + l, ...tesla(...c) }])));
// Wallbox Pulsar Plus: rounded square with a ring of light; white or black, fixed cable
const pulsar = (white) => ({ kind: 'wallbox', led: 'wallbox', W: 163, H: 166, hook: [116, 176], tethered: true, unlit: white ? '#c4c9cc' : '', draw: () => ({
    defs: evGrad('ub', white ? [[0, '#fff'], [.5, '#f1f2f3'], [1, '#cfd2d4']] : [[0, '#34373a'], [.3, '#17181a'], [1, '#08090a']]) + evGrad('ug', white ? [[0, '#fafbfb'], [1, '#e2e4e5']] : [[0, '#1b1d1f'], [.45, '#060708'], [1, '#0e0f10']]),
    back: `<g class="away">${evCable('M116 160C118 232 118 275 82 275C54 275 46 270 46 254')}</g><rect x="106" y="154" width="20" height="20" rx="4" fill="#232629"/><path d="M106 161H126M106 167H126" stroke="#4d5156" stroke-width="1.6"/>`,
    body: `<path d="M46 3.5C68 -.6 95 -.6 117 3.5C140 8 151 20 156 42C160 62 162.5 84 161.5 106C160.5 132 154 148 142 155C134 159.5 122 160.5 110 161.5L98 165H65L53 161.5C41 160.5 29 159.5 21 155C9 148 2.5 132 1.5 106C.5 84 3 62 7 42C12 20 23 8 46 3.5Z" fill="url(#evx-ub)" stroke="${white ? '#a9adb0' : '#565b60'}" stroke-width="1.3"/>
      <path d="M18 42C23 25 31 16 48 12.5C70 8 93 8 115 12.5C132 16 140 25 145 42" fill="none" stroke="#fff" stroke-opacity="${white ? .95 : .28}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M46 23C68 19.5 95 19.5 117 23C131 25.5 137 33 139 46C142 66 142.5 88 140.5 110C139 126 132 134 118 137C94 141 69 141 45 137C31 134 24 126 22.5 110C20.5 88 21 66 24 46C26 33 32 25.5 46 23Z" fill="${white ? '#dfe2e3' : '#0a0b0c'}" stroke="${white ? '#b9bdc0' : '#33373b'}" stroke-width="1"/>
      <path d="M48 26C69 23 94 23 115 26C129 28.5 134 35 136 48C138.5 67 139 87 137.5 108C136 123 130 131 117 133.5C94 137 69 137 46 133.5C33 131 27 123 25.5 108C24 87 24.5 67 27 48C29 35 34 28.5 48 26Z" fill="url(#evx-ug)"/><path class="ls" d="M48 26C69 23 94 23 115 26C129 28.5 134 35 136 48C138.5 67 139 87 137.5 108C136 123 130 131 117 133.5C94 137 69 137 46 133.5C33 131 27 123 25.5 108C24 87 24.5 67 27 48C29 35 34 28.5 48 26Z" fill="none" stroke-width="3.6"/>
      <path d="M48 29C69 26 94 26 115 29C126 31 131 37 133 49C106 40 62 44 28 74C28 64 29 56 30 49C32 37 37 31 48 29Z" fill="#fff" opacity="${white ? .5 : .06}"/>
      <path d="M69 27.5H94L92 35.5H71Z" fill="#aeb3b7"/>${evText('PLUS', 81.5, 33.7, 5.5, 16, '#1b1d1f', ' font-weight="700"')}
      ${evText('wallbox', 81.5, 88, 21, 80, '#2fc4a7', ' font-weight="700"')}`,
    front: `<g class="away">${evPlug(46, 184, false, .6)}</g>` }) });
Object.assign(CHARGERS, { wallbox_pulsar_plus: { label: 'Wallbox Pulsar Plus, black', ...pulsar(false) }, wallbox_pulsar_plus_white: { label: 'Wallbox Pulsar Plus, white', ...pulsar(true) },
  // Wallbox Copper SB: two large and two small corners, socket low on the right, one light at the top
  wallbox_copper_sb: { label: 'Wallbox Copper SB', kind: 'wallbox', led: 'wallbox_green', W: 192, H: 260, hook: [122, 322], draw: () => ({
    defs: evGrad('cu', [[0, '#54565a'], [1, '#2f3134']]) + evGrad('cl', [[0, '#101112'], [1, '#040505']]) + evGrad('ck', [[0, '#2e3134'], [1, '#0d0e10']], 'x1="0" y1="0" x2="1" y2="1"'),
    body: `<path d="M12 1H153C175 1 191 17 191 39V248C191 255 187 259 180 259H39C17 259 1 243 1 221V12C1 5 5 1 12 1Z" fill="#0b0c0d" stroke="#5a5f64" stroke-width="1.6"/>
      <path d="M12 4H153C173 4 188 19 188 39V97H4V12C4 7 7 4 12 4Z" fill="url(#evx-cu)"/><path d="M4 97H188V247C188 253 185 256 179 256H39C19 256 4 241 4 221Z" fill="url(#evx-cl)"/><path d="M4 97H188" stroke="#74787d" stroke-opacity=".6" stroke-width=".8"/>
      <circle cx="127" cy="14" r="4.2" fill="#1c1e20"/><circle class="lx" cx="127" cy="14" r="3.7"/>
      ${evText('wallbox', 96, 77, 21, 80, '#2fc4a7', ' font-weight="700"')}
      <path d="M150 132.5H140C138.5 132.5 138 133 138 134.5V140C138 141.5 138.5 142 140 142H149C150.5 142 151 141.5 151 140V136M149 131.5C151 131.5 152.5 133 152.5 135" fill="none" stroke="#8a9096" stroke-width="1.1"/>
      <path d="M84 163H160C164 163 166 165 166 169V238C166 243 163 246 158 246H86C81 246 78 243 78 238V169C78 165 80 163 84 163Z" fill="url(#evx-ck)" stroke="#3b3f44" stroke-width="1"/><path d="M79 164L104 164L104 176C96 178 88 184 84 192ZM165 164L140 164L140 176C148 178 156 184 160 192Z" fill="#6b7075" opacity=".55"/>
      <g class="away">${evLid(122, 206, 37, 'url(#evx-ck)', '#0c0d0f')}</g><g class="on">${evSocket(122, 206, 37)}</g>`,
    front: `<g class="on">${evPlug(122, 206)}</g>` }) },
  // Wallbox Commander 2: 7 inch touch screen, small light top right, fixed cable
  wallbox_commander_2: { label: 'Wallbox Commander 2', kind: 'wallbox', led: 'wallbox_green', W: 221, H: 152, hook: [110, 164], tethered: true, at: [110.5, 74, 2.6], atC: [110.5, 60, 1], draw: () => ({
    defs: evGrad('mr', [[0, '#e6e8ea'], [.5, '#85898d'], [1, '#c6c9cc']]) + evGrad('mu', [[0, '#4a4b4b'], [1, '#333434']]),
    back: `<g class="away">${evCable('M110 148C108 240 106 294 142 294C166 294 172 284 172 262')}</g><rect x="99" y="146" width="22" height="16" rx="4" fill="#232629"/>`,
    body: `<path d="M34 5C82 -1 139 -1 187 5C203 7 211 14 214 30C221 62 221 90 214 122C211 138 203 145 187 147C139 153 82 153 34 147C18 145 10 138 7 122C0 90 0 62 7 30C10 14 18 7 34 5Z" fill="#0a0b0b" stroke="url(#evx-mr)" stroke-width="3.2"/>
      <path d="M35 8C83 2 138 2 186 8C200 10 208 16 211 31C214 45 215.5 58 215.5 70H5.5C5.5 58 7 45 10 31C13 16 21 10 35 8Z" fill="url(#evx-mu)"/>
      <circle cx="186" cy="22" r="3" fill="#1c1e20"/><circle class="lx" cx="186" cy="22" r="2.6"/>
      <rect x="32" y="33" width="156" height="87" rx="2" fill="#15181a"/>
      <g class="scr-on"><rect x="33" y="34" width="154" height="85" rx="1.5" fill="#fbfcfc"/>${evText('wallbox', 110.5, 42.5, 8, 27, '#2fc4a7', ' font-weight="700"')}<path d="M36.5 38.5C39 36.2 42 36.2 44.5 38.5M38.2 40.3C39.7 39 41.3 39 42.8 40.3" fill="none" stroke="#a5abb0" stroke-width=".9"/><circle cx="181" cy="40" r="3.2" fill="none" stroke="#a5abb0" stroke-width=".8"/>
        <circle cx="110.5" cy="74" r="28.5" fill="none" stroke="#c9d3d4" stroke-width="3" stroke-dasharray=".8 1.2"/><path class="ls nog" d="M110.5 45.5A28.5 28.5 0 1 0 137.3 83.7" fill="none" stroke-width="3"/><circle class="disc" cx="110.5" cy="74" r="24.5"/>
        <g class="sign" color="#fff"></g><text class="kw" ${EV_FONT} x="110.5" y="81.5" font-size="15.5" font-weight="600" text-anchor="middle" fill="#fff"></text><text class="kwu" ${EV_FONT} x="110.5" y="91" font-size="7" text-anchor="middle" fill="#fff"></text>
        ${[[80, 104], [97, 109.5], [124, 109.5], [141, 104]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${i ? '#2fc4a7' : '#b9bfc3'}"/>`).join('')}${sign('charging', 80, 104, .001)}<g color="#fff">${sign('locked', 97, 109.5, .5)}${sign('sched', 124, 109.5, .5)}${sign('queue', 141, 104, .5)}${sign('discharging', 80, 104, .5)}</g></g>
      ${evText('wallbox', 110.5, 137.5, 10.5, 38, '#2fc4a7', ' font-weight="700"')}`,
    front: `<g class="away">${evPlug(172, 178, false, .75)}</g>` }) },
});
// Octopus Charge: flat pill behind smoked glass, name in two weights, one light; socket on the right, or a fixed cable with its holder on the wall
const octopus = (tethered) => {
  const W = tethered ? 240 : 276, y = tethered ? 59.5 : 61, [a, b, c, base, size] = tethered ? [45, 128, 197, 84, 24] : [26, 96, 152, 82, 19.5], [lx, ly, lw] = tethered ? [120, 32, 22] : [143, 27, 24];
  const word = (t, x1, x2, more) => evText(t, (x1 + x2) / 2, base, size, x2 - x1, '#1f1c20', more), pill = (g, r) => `M${g + r} ${g}H${W - g - r}A${r} ${75 - g} 0 0 1 ${W - g - r} ${150 - g}H${g + r}A${r} ${75 - g} 0 0 1 ${g + r} ${g}Z`;
  return { kind: 'octopus', led: 'octopus', metered: true, W, H: 150, hook: tethered ? [99, 166] : [212, 194], tethered, draw: () => ({
    defs: evGrad('oc', [[0, '#a39c9b'], [.5, '#746f71'], [1, '#918b8b']]) + evGrad('ou', [[0, '#3f3a3c'], [.35, '#2a2628'], [1, '#383336']]) + evGrad('ol', [[0, '#77757c'], [1, '#5b5960']]) + evGrad('oh', [[0, '#5b5759'], [1, '#353234']]),
    back: tethered ? `<rect x="83" y="146" width="72" height="11" rx="2" fill="#2c2a2c"/><rect x="90" y="150" width="18" height="16" rx="3" fill="#1c1d1f"/>
      <g class="away">${evCable('M99 162C99 236 104 300 158 302')}<g fill="none" stroke="#24272b" stroke-width="13"><circle cx="160" cy="240" r="62"/><circle cx="160" cy="240" r="51"/></g><g fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"><circle cx="160" cy="240" r="64"/><circle cx="160" cy="240" r="53"/></g></g>
      <path d="M136 192C136 176 146 168 160 168S184 176 184 192V212C184 224 174 230 160 230S136 224 136 212Z" fill="url(#evx-oh)" stroke="#7c7678" stroke-width="1.2"/><ellipse cx="160" cy="211" rx="19" ry="13" fill="#0c0c0d"/>` : '<rect x="112" y="146" width="42" height="7" rx="2" fill="#2c2a2c"/>',
    body: `<path d="${pill(1, 71)}" fill="url(#evx-oc)"/><path d="${pill(4, 69)}" fill="url(#evx-ol)"/>
      <path d="M${73} 4H${W - 73}A69 71 0 0 1 ${W - 5.5} ${y}H5.5A69 71 0 0 1 73 4Z" fill="url(#evx-ou)"/>
      <path d="${pill(4, 69)}" fill="none" stroke="#151315" stroke-opacity=".8" stroke-width="1.5"/>
      <path d="M72 9H${W - 72}M14 64C17 36 36 14 64 10" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.2" stroke-linecap="round"/><path d="M${W - 64} 10C${W - 36} 14 ${W - 17} 36 ${W - 14} 64" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2.2" stroke-linecap="round"/>
      ${word('octopus', a, b - 1, ' font-weight="700"')}${word('energy', b + 1, c, '')}
      <rect x="${lx - lw / 2 - 1}" y="${ly - 3}" width="${lw + 2}" height="6" rx="2" fill="#1b181a"/><rect class="lx" x="${lx - lw / 2}" y="${ly - 2.2}" width="${lw}" height="4.4" rx="1.5"/>
      ${tethered ? '' : `<circle cx="212" cy="76" r="49" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.6"/><g class="away">${evLid(212, 76, 38.5, '#1d1e22', '#0d0d0f')}</g><g class="on">${evSocket(212, 76, 38.5)}</g>`}`,
    front: tethered ? `<g class="away">${evPlug(160, 214, false, .800)}<path d="M136 210V192C136 176 146 168 160 168S184 176 184 192V210C176 201 144 201 136 210Z" fill="url(#evx-oh)" stroke="#7c7678" stroke-width="1.2"/></g>` : `<g class="on">${evPlug(212, 76)}</g>` }) };
};
Object.assign(CHARGERS, { octopus_charge: { label: 'Octopus Charge', ...octopus(false) }, octopus_charge_tethered: { label: 'Octopus Charge, tethered', ...octopus(true) } });
const EV_DEFS = evGrad('plb', [[0, '#17191b'], [.35, '#34383c'], [.7, '#1d2022'], [1, '#0c0d0e']], 'x1="0" y1="0" x2="1" y2="0"') + evGrad('plw', [[0, '#c9ccce'], [.3, '#fff'], [.75, '#eceeef'], [1, '#b7babd']], 'x1="0" y1="0" x2="1" y2="0"');
const EVX_CSS = `
      .evx .body > path:first-child { filter:drop-shadow(0 6px 7px rgba(0,0,0,.38)); }
      .evc { fill:none; stroke:#24272b; stroke-width:15; stroke-linecap:round; } .evch { fill:none; stroke:#fff; stroke-opacity:.2; stroke-width:4; stroke-linecap:round; }
      .evx .on, .evx .away { transition:opacity .4s; } .disconnected .evx .on, .evxs:not(.disconnected) .evx .away { opacity:0; }
      .evxs .cable { stroke-width:5; stroke:#24272b; filter:drop-shadow(0 0 .6px rgba(255,255,255,.5)); }
      .lx { fill:var(--lc,#2b3036); filter:drop-shadow(0 0 5px var(--lc,transparent)); }
      .ls { stroke:var(--lc,var(--lu,#2b3036)); filter:drop-shadow(0 0 5px var(--lc,transparent)); }
      [data-l="l"] .sg:not(.s7) { fill:#2b3036; filter:none; }
      [data-l="b"] .led, [data-l="b"] .lx:not(.sg), [data-l="b"] .ls { animation:evxb 1.4s steps(1,end) infinite; }
      [data-l="p"] .lx, [data-l="p"] .ls { animation:evxp var(--sp,2s) ease-in-out infinite; }
      [data-l="m"] .sg { animation:evxm 1.6s linear infinite; } ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `[data-l="m"] .s${i} { opacity:${(.3 + i * .1).toFixed(1)}; animation-delay:${(i * .16 - 1.6).toFixed(2)}s; }`).join(' ')}
      .disc { fill:var(--lc,#aab2b8); }
      .tl { opacity:0; } [data-l="top"] .g0, [data-l="m"] .tg, [data-l="red"] .tg, [data-l="all"] .tg { fill:#3df07a; opacity:1; filter:drop-shadow(0 0 3px #12c94d) drop-shadow(0 0 6px #12c94d) drop-shadow(0 0 10px #12c94d); }
      [data-l="blue"] .tb, [data-l="blink"] .tb, [data-l="all"] .tb { fill:#6f7dff; opacity:1; filter:drop-shadow(0 0 3px #3347ff) drop-shadow(0 0 6px #3347ff) drop-shadow(0 0 10px #3347ff); }
      [data-l="err"] .tr, [data-l="red"] .tr, [data-l="all"] .tr { fill:#ff5a4f; opacity:1; filter:drop-shadow(0 0 3px #ff2418) drop-shadow(0 0 6px #ff2418) drop-shadow(0 0 10px #ff2418); }
      [data-l="blink"] .tb, [data-l="err"] .tr, [data-l="red"] .tr { animation:evxb 1.4s steps(1,end) infinite; }
      [data-l="m"] .tg, [data-l="red"] .tg { animation:evxm 1.5s linear infinite; } ${[0, 1, 2, 3, 4].map((i) => `.tl.g${i} { animation-delay:${(i * .2 - 1.5).toFixed(1)}s !important; }`).join(' ')}
      .evb circle { fill:rgba(18,22,28,.86); stroke:var(--bc); stroke-width:1.1; } .evb { color:var(--bc); }
      [data-k="off"] .evx { opacity:.62; } [data-k="off"] .evx .btn { fill:#3a4048; opacity:.4; } [data-k="off"] .scr-on { display:none; }
      [data-k="discharging"] .flow { stroke:#ffb74d; animation-direction:reverse !important; } [data-k="reduced"] .flow { stroke-dasharray:2 20; }
      @keyframes evxb { 0%,100% { opacity:1; } 50% { opacity:.12; } } @keyframes evxp { 50% { opacity:.35; } } @keyframes evxm { 0%,60%,100% { opacity:.25; } 25% { opacity:1; } }
      .noanim, .noanim * { animation:none !important; transition:none !important; } .noanim.charging .spark { opacity:.9; }
      @media (prefers-reduced-motion: reduce) { .evxs, .evxs * { animation:none !important; transition:none !important; } }
`;

class ApplianceEvChargerCard extends HTMLElement {
  // option `device` (see core/device.js)
  static get deviceRules() {
    return {
      entity_power: 'sensor@power:charging_power|charge_power;$power', entity_status: 'sensor:charger_status|status_description|status|cp_state|vehicle_status|state!connection|network|wifi',
      entity_plugged: 'binary_sensor@plug;binary_sensor:vehicle_connected|vehicle|connected', entity_car_soc: 'sensor:vehicle_soc|state_of_charge', entity_session_miles: 'sensor:added_range',
      entity_cost: 'sensor:session_cost;$cost',
    };
  }
  static getStubConfig(hass) {
    // borne : puissance dont le nom évoque une borne / wallbox
    const S = (hass && hass.states) || {}, ids = Object.keys(S).filter((i) => i.startsWith('sensor.') && /charger|wallbox|borne|evse|zappi|easee|_ev_/i.test(i)), dc = (i) => (S[i].attributes || {}).device_class;
    return { entity_power: ids.find((i) => dc(i) === 'power') || '', entity_session_energy: '', entity_session_miles: '', entity_car_soc: '', entity_status: '', max_power: 7400, price_per_kwh: 0.2 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(),
        { name: 'extra_tiles', selector: { object: {} } },
        { name: 'entity_power', selector: { entity: { domain: 'sensor', device_class: 'power' } } },
        { name: 'entity_current', selector: { entity: { domain: 'sensor', device_class: 'current' } } },
        ...['entity_current_l1','entity_current_l2','entity_current_l3'].map(name=>({name,selector:{entity:{domain:'sensor',device_class:'current'}}})),
        { name: 'entity_hv_charging', selector: { entity: { domain: 'switch', integration: 'hypervolt_charger' } } },
        { name: 'entity_v2c_charging', selector: { entity: { domain: 'binary_sensor', device_class: 'battery_charging' } } },
        { name: 'entity_v2c_connected', selector: { entity: { domain: 'binary_sensor', device_class: 'plug' } } },
        { name: 'entity_v2c_current', selector: { entity: { domain: 'sensor', device_class: 'current' } } },
        { name: 'entity_oe_status', selector: { entity: { domain: 'sensor', device_class: 'enum' } } },
        { name: 'entity_oe_current', selector: { entity: { domain: 'sensor', device_class: 'current' } } },
        { name: 'entity_nr_status', selector: { entity: { domain: 'sensor', device_class: 'enum' } } },
        ...[1,2,3].map(i=>({name:'entity_nr_current_l'+i,selector:{entity:{domain:'sensor',device_class:'current'}}})),
        { name: 'entity_session_energy', selector: { entity: { domain: 'sensor', device_class: 'energy' } } },
        { name: 'entity_session_miles', selector: { entity: { domain: 'sensor', device_class: 'distance' } } },
        { name: 'entity_car_soc', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_status', selector: { entity: { domain: ['sensor', 'binary_sensor', 'select'] } } },
        { name: 'entity_cost', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_duration', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_session_start', selector: { entity: { domain: ['sensor', 'input_datetime'] } } },
        { name: 'entity_charge_limit', selector: { entity: { domain: ['sensor', 'number', 'input_number'] } } },
        { name: 'car_model', selector: { select: { mode: 'dropdown', options: [{ value: 'generic', label: 'Voiture de profil (dessin) / Drawn car' }, { value: 'zoe', label: 'Renault Zoé (photo)' }, { value: 'id3', label: 'Volkswagen ID.3 (photo)' }, { value: 'scenic', label: 'Renault Scénic E-Tech (photo)' }, { value: 'puma', label: 'Ford Puma Gen-E jaune (photo)' }, { value: 'megane', label: 'Renault Mégane E-Tech (photo)' }, { value: 'tesla_y', label: 'Tesla Model Y blanche (photo) / White' }] } } },
        { name: 'charger_model', selector: { select: { mode: 'dropdown', options: [{ value: 'green_up', label: "Legrand Green'up sur pied (photo) / Pedestal" }, { value: 'schneider', label: 'Schneider Charge murale (photo) / Wall box' }, { value: 'keba_p30', label: 'KEBA KeContact P30 PV Edition (photo) / Wall box' }, { value: 'green_up_wall', label: "Legrand Green'up prise murale (photo) / Wall socket" }, { value: 'green_up_home', label: "Legrand Green'up Home 7,4 kW (photo) / Wall box" }, { value: 'wallbox', label: 'Wallbox murale (dessin) / Drawn wallbox' }, ...Object.keys(CHARGERS).map((value) => ({ value, label: CHARGERS[value].label })), ...nativeChargerOptions] } } },
        { name: 'entity_plugged', selector: { entity: { domain: ['binary_sensor', 'switch', 'sensor'] } } },
        { name: 'entity_climate', selector: { entity: { domain: ['climate', 'binary_sensor', 'switch', 'sensor'] } } },
        { name: 'entity_doors', selector: { entity: { domain: ['binary_sensor', 'cover', 'sensor'], multiple: true } } },
        { type: 'grid', name: '', schema: [
          { name: 'max_power', selector: { number: { min: 1000, max: 22000, step: 100, mode: 'box', unit_of_measurement: 'W' } } },
          { name: 'price_per_kwh', selector: { text: {} } },
          { name: 'charge_efficiency', selector: { number: { min: 50, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
          { name: 'currency', selector: { text: {} } },
          { name: 'car_color', selector: { text: {} } },
          { name: 'car_image', selector: { text: {} } },
        { name: 'charger_image', selector: { text: {} } },
          { name: 'charger_image_scale', selector: { number: { min: 50, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'car_image_scale', selector: { number: { min: 50, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'car_image_entity', selector: { entity: { domain: ['input_select', 'select', 'sensor', 'input_text'] } } },
          { name: 'car_images', selector: { object: {} } },
          { name: 'car_socs', selector: { object: {} } },
          { name: 'car_image_align', selector: { select: { mode: 'dropdown', options: [{ value: 'right', label: 'Droite (défaut) / Right (default)' }, { value: 'center', label: 'Centre / Center' }, { value: 'left', label: 'Gauche, près de la borne / Left, next to the charger' }] } } },
        ] },
        { type: 'grid', name: '', schema: [
          { name: 'show_power', selector: { boolean: {} }, default: true },
          { name: 'show_energy', selector: { boolean: {} }, default: true },
          { name: 'show_soc', selector: { boolean: {} }, default: true },
          { name: 'show_status', selector: { boolean: {} }, default: true },
          { name: 'show_duration', selector: { boolean: {} }, default: true },
          { name: 'show_cost', selector: { boolean: {} }, default: true },
          { name: 'show_climate', selector: { boolean: {} }, default: true },
          { name: 'show_doors', selector: { boolean: {} }, default: true },
          { name: 'show_miles', selector: { boolean: {} }, default: true },
        ] },
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(I18N_EV),
      ],
      computeHelper: (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help') : undefined),
      computeLabel: (s) => s.name==='entity_hv_charging'?'Hypervolt Charging (switch)':window.applianceEditorLabel(s.name === 'entity_duration' ? 'ev_entity_duration' : s.name),
    };
  }

  setConfig(config) {
    if(nativeChargerModel(this._dvIn||config)) config=this._dvIn||config;
    if (window.applianceSize) window.applianceSize(this, config);
    this._config = { show_power: true, show_energy: true, show_soc: true, show_status: true, show_duration: true, show_cost: true,
      max_power: 7400, price_per_kwh: 0.2, car_color: '#3d6fb6', show_climate: true, show_doors: true, show_miles: true,
           car_model: 'generic', show_miles: true, ...config };
    // Standalone native charger telemetry never renders generic actuator controls or user-defined scene actions.
    if (nativeChargerModel(this._config)) {
      // Manual native mapping; never run inherited actions or generic widgets.
      for(const k of ['tap_action','hold_action','double_tap_action','title_tap_action','status_tap_action']) delete this._config[k];
      this._config.extra_controls=[];this._config.extra_tiles=[];
    }
    if(this.isConnected)this._setupNativeVisibility();
    this._built = false; this._build();
  }
  set hass(h) {
    this._hass = h;
    // Sans `language` dans la config, on suit la langue de Home Assistant (reconstruit si elle change)
    const l = lang(h, this._config);
    if (l !== this._lng) { this._lng = l; this._built = false; this._build(); }
    if (window.applianceChanged(this, h, this._config)) this._update();
  }
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }
  connectedCallback() { this._timer = setInterval(() => this._update(), 30000); this._setupNativeVisibility(); } // rafraîchit la durée
  disconnectedCallback() { clearInterval(this._timer);this._nativeObserver?.disconnect();this._nativeObserver=null; }
  _setupNativeVisibility() {
    this._nativeObserver?.disconnect();this._nativeObserver=null;this.removeAttribute('offscreen');
    if(nativeChargerModel(this._config)&&typeof IntersectionObserver!=='undefined'){
      this._nativeObserver=new IntersectionObserver(entries=>{for(const e of entries)this.toggleAttribute('offscreen',!e.isIntersecting);});
      this._nativeObserver.observe(this);
    }
  }
  _t(k) { return (I18N_EV[lang(this._hass, this._config)] || I18N_EV.en)[k] ?? I18N_EV.en[k] ?? k; }
  // libellé perso (option labels) sinon traduction
  _l(k) { const L = this._config && this._config.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }

  _css() {
    return `
      :host { display:block; }:host{height:100%} ha-card{height:100%;box-sizing:border-box}
      ha-card { padding:12px; overflow:hidden; }
      .title { font-weight:600; margin:0 4px 4px; }
      svg { width:100%; max-width:calc(100% * var(--illus-scale,1)); margin-left:auto; margin-right:auto; height:auto; display:block; overflow:visible; }
      .ledbar { fill:var(--st,#9e9e9e); filter:drop-shadow(0 0 4px var(--st,#9e9e9e)); transition:fill .6s; }
      .charging .ledbar { animation:breathe var(--sp,2s) ease-in-out infinite; }
      .scr { fill:#0c1a24; } .scrtxt { fill:#7fe0ff; font:700 8px 'Courier New',monospace; text-anchor:middle; }
      .cable { fill:none; stroke:#1b1b1b; stroke-width:6; stroke-linecap:round; }
      .flow { fill:none; stroke:#7cff9b; stroke-width:2.6; stroke-linecap:round; stroke-dasharray:2 9; opacity:0; }
      .charging .flow { opacity:1; animation:dash var(--sp,1s) linear infinite; }
      .plugged-cable { transition:opacity .6s; } .disconnected .plugged-cable { opacity:0; }
      .hang { opacity:0; transition:opacity .6s; } .disconnected .hang { opacity:1; }
      .spark { fill:#fff59d; opacity:0; } .charging .spark { animation:spark 1.2s ease-in-out infinite; }
      .gfill { fill:var(--gc,#43a047); transition:width 1.2s ease, fill .6s; }
      .glim { stroke:#fff; stroke-width:1.6; filter:drop-shadow(0 0 .8px #000); transition:transform .6s; }
      .charging .gfill { animation:breathe 2s ease-in-out infinite; }
      .gtxt { fill:#fff; font:800 10px system-ui,sans-serif; text-anchor:middle; text-shadow:0 1px 2px rgba(0,0,0,.6); }
      .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(78px,1fr)); gap:8px; margin-top:6px; }
      .stat { text-align:center; display:flex; flex-direction:column; background:var(--ac-tile-bg, rgba(127,127,127,.09)); border-radius:10px; padding:6px 4px; }
      :host([tile-order="name"]) .stat { flex-direction:column-reverse; }
      .stat .v { font-weight:700; font-size:1.05em; } .stat .l { font-size:.7em; opacity:.65; text-transform:uppercase; letter-spacing:.04em; }
      @keyframes dash { to { stroke-dashoffset:-11; } }
      @keyframes breathe { 50% { opacity:.45; } }
      @keyframes spark { 0%,100% { opacity:0; transform:scale(.6); } 50% { opacity:1; transform:scale(1.1); } }
      .carimg { transition:filter .4s; }
      .cimg { filter:drop-shadow(0 0 4px var(--st,#9e9e9e)); transition:filter .6s; } .charging .cimg { animation:cglow var(--sp,2s) ease-in-out infinite; }
      @keyframes cglow { 50% { filter:drop-shadow(0 0 1px var(--st,#9e9e9e)); } }
      .ring { fill:none; stroke-linecap:round; stroke:#3ddc5a; stroke-width:2.4; opacity:.95; filter:drop-shadow(0 0 1.6px #3ddc5a); transition:stroke .6s; } .charging .ring { stroke:#2f9bff; filter:drop-shadow(0 0 2.2px #2f9bff); animation:breathe var(--sp,2s) ease-in-out infinite; }
      .lamp.bar { opacity:1; filter:drop-shadow(0 0 1.6px var(--st,#9e9e9e)); }
      .lamp { fill:var(--st,#9e9e9e); opacity:.62; filter:blur(.6px); transition:fill .6s; } .charging .lamp { animation:breathe var(--sp,2s) ease-in-out infinite; }
      .clim-g, .doors-g { opacity:0; transition:opacity .5s; pointer-events:none; } .clim .clim-g, .doors .doors-g { opacity:1; }
      .cw { fill:none; stroke:var(--cc,#4fc3f7); stroke-width:2.2; stroke-linecap:round; opacity:0; } .clim .cw { animation:cwave 2.4s ease-out infinite; } .cw.w2 { animation-delay:.6s !important; } .cw.w3 { animation-delay:1.2s !important; }
      .pill { fill:rgba(20,24,30,.78); stroke:var(--cc,#4fc3f7); stroke-width:1.2; } .pilltxt { fill:#fff; font:700 8.5px system-ui,sans-serif; }
      .doors .carimg { filter:drop-shadow(0 0 5px rgba(255,152,0,.95)); animation:dblink 1.1s ease-in-out infinite; } .doors .pill.dp { stroke:#ff9800; }
      .tcable { fill:none; stroke:#2b2f36; stroke-width:4; stroke-linecap:round; } .tcableo { fill:none; stroke:rgba(255,255,255,.22); stroke-width:5.6; stroke-linecap:round; }
      @keyframes cwave { 0% { opacity:.9; transform:scale(.7); } 100% { opacity:0; transform:scale(1.5); } }
      @keyframes dblink { 50% { filter:drop-shadow(0 0 2px rgba(255,152,0,.4)); } }
    `;
  }

  _build() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    if (nativeChargerModel(this._config)) return this._buildNativeCharger();
    if (PHOTO[this._config.car_model]) return this._buildPhoto();
    const car = esc(this._config.car_color);
    // charger_model (photo intégrée de la borne) aussi avec la voiture dessinée ou car_image ; charger_image reste prioritaire
    const cm = this._config.charger_model, chImg = this._config.charger_image || (['green_up', 'green_up_wall', 'green_up_home', 'schneider', 'keba_p30'].includes(cm) ? PHOTO[cm].img : '');
    const dm = this._drawn(50, 112, 88, 124); // one of CHARGERS, else null
    // Green'up Home : la barre lumineuse suit l'état et le câble part de la prise
    const gh = cm === 'green_up_home' && !this._config.charger_image ? PHOTO.green_up_home : null, gH = 106 * this._chK(), gW = gh ? gH * gh.pw / gh.ph : 0;
    const from = gh ? `${(44 + (gh.hook[0] - .5) * gW).toFixed(1)} ${(112 - gH * (1 - gh.hook[1])).toFixed(1)}` : '44 112';
    const f1 = (n) => n.toFixed(1), cable = dm ? `M${f1(dm.hook[0])} ${f1(dm.hook[1])} C ${f1(dm.hook[0])} 170, 112 174, 134 118` : `M${from} C 44 168, 112 170, 134 118`;
    this.shadowRoot.innerHTML = `
    <style>${this._css()}${dm ? EVX_CSS : ''}</style>
    <ha-card>
      <div class="title">${esc(this._config.name || this._t('name'))}</div>
      <svg viewBox="${dm ? `0 ${f1(Math.min(0, dm.top - 6))} 340 ${f1(172 - Math.min(0, dm.top - 6))}` : `0 ${f1(-Math.max(0, 106 * (this._chK() - 1)))} 340 ${f1(172 + Math.max(0, 106 * (this._chK() - 1)))}`}" id="svg">
        <defs>
          <linearGradient id="wb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#40454d"/><stop offset="1" stop-color="#16191d"/></linearGradient>
          <linearGradient id="carb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${car}"/><stop offset="1" stop-color="${car}" stop-opacity=".75"/></linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fc3dc"/><stop offset="1" stop-color="#2d4456"/></linearGradient>
        </defs>

        <!-- Wallbox : image perso (charger_image) ou dessin -->
        ${chImg
          ? `<image class="cimg" href="${esc(chImg)}" x="${f1(44 - 32 * this._chK())}" y="${f1(112 - 106 * this._chK())}" width="${f1(64 * this._chK())}" height="${f1(106 * this._chK())}" preserveAspectRatio="xMidYMax meet"/>${gh ? `<rect class="lamp bar" x="${f1(44 + (gh.lamp[0] - .5) * gW)}" y="${f1(112 - gH * (1 - gh.lamp[1]))}" width="${f1(gh.lamp[2] * gW)}" height="${f1(gh.lamp[3] * gH)}" rx="1"/>` : ''}<text id="scr" style="display:none"></text>`
          : dm ? dm.svg : `        <rect x="12" y="6" width="64" height="106" rx="14" fill="url(#wb)"/>
        <rect x="18" y="12" width="52" height="94" rx="10" fill="#2c3036" stroke="rgba(255,255,255,.08)"/>
        <rect class="ledbar" x="41" y="22" width="6" height="44" rx="3"/>
        <rect class="scr" x="25" y="76" width="38" height="16" rx="3"/>
        <text class="scrtxt" x="44" y="87" id="scr"></text>
        <rect x="36" y="104" width="16" height="10" rx="3" fill="#111"/>`}
        <!-- Câble rangé (débranché) -->
        ${dm ? '' : `<path class="hang cable" d="M${from} C 44 150, 92 150, 84 110"/>
        <rect class="hang" x="78" y="96" width="12" height="16" rx="3" fill="#2a2a2a"/>`}

        <!-- Voiture de profil (avant à droite) -->
        <ellipse cx="228" cy="160" rx="108" ry="5" fill="rgba(0,0,0,.18)"/>
        ${(this._config.car_image || this._config.car_images)
          // image perso du véhicule (PNG / WebP détouré, vu de profil, avant à droite) à la place du dessin
          ? (() => {
            // zoom (car_image_scale, %) : la boîte grandit à partir du bas, ancrée selon l'alignement
            const al = this._config.car_image_align, k = Math.min(3, Math.max(0.5, (Number(this._config.car_image_scale) || 100) / 100)), w = 216 * k, h = 94 * k;
            const x = al === 'left' ? 122 : al === 'center' ? 230 - w / 2 : 338 - w;
            return `<image id="carimgc" href="${esc(this._carUrl())}" x="${x}" y="${146 - h}" width="${w}" height="${h}" preserveAspectRatio="${{ left: 'xMinYMax', center: 'xMidYMax' }[al] || 'xMaxYMax'} meet"/>`;
          })()
          : `
        <path d="M122 142 L122 120 Q124 108 142 104 L180 99 Q200 78 236 75 L272 75 Q300 77 318 98 L328 102 Q338 106 338 122 L338 142 Z" fill="url(#carb)"/>
        <path d="M188 99 Q206 82 236 80 L250 80 L250 99 Z" fill="url(#glass)"/>
        <path d="M256 80 L272 80 Q294 82 308 99 L256 99 Z" fill="url(#glass)"/>
        <rect x="251" y="80" width="4" height="20" fill="${car}"/>
        <path d="M200 104 V138 M256 104 V138" stroke="rgba(0,0,0,.25)" stroke-width="1"/>
        <rect x="236" y="108" width="10" height="2.5" rx="1" fill="rgba(0,0,0,.35)"/><rect x="292" y="108" width="10" height="2.5" rx="1" fill="rgba(0,0,0,.35)"/>
        <path d="M330 106 l6 2 v6 l-7 -1 z" fill="#fff6c2"/><rect x="122" y="108" width="5" height="8" rx="1" fill="#e53935"/>
        <rect x="122" y="132" width="216" height="6" fill="rgba(0,0,0,.25)"/>
        ${[160, 300].map((x) => `<g><circle cx="${x}" cy="142" r="17" fill="#141414"/><circle cx="${x}" cy="142" r="9" fill="#9aa3ad"/><circle cx="${x}" cy="142" r="3" fill="#555"/></g>`).join('')}
        <!-- Trappe de recharge -->
        <rect x="130" y="112" width="10" height="10" rx="2" fill="#1d1d1d"/>
`}
        <!-- Jauge batterie voiture sur la portière -->
        <g id="gauge">
          <rect x="205" y="110" width="80" height="20" rx="5" fill="rgba(0,0,0,.45)" stroke="rgba(255,255,255,.85)" stroke-width="1.5"/>
          <rect x="285" y="116" width="4" height="8" rx="1.5" fill="rgba(255,255,255,.85)"/>
          <rect class="gfill" id="gfill" x="208" y="113" width="0" height="14" rx="3"/>
          <path class="glim" id="glim" data-x="208" d="M0 110.5v19" style="display:none"/>
          <text class="gtxt" x="245" y="124" id="gtxt"></text>
        </g>

        <!-- Câble branché + flux -->
        <g class="plugged-cable">
          <path class="cable" d="${cable}"/>
          <path class="flow" d="${cable}"/>
          <rect x="128" y="111" width="12" height="12" rx="3" fill="#2a2a2a"/>
          <g transform="translate(134 117)"><path class="spark" d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z" style="transform-box:fill-box;transform-origin:center"/></g>
        </g>
      </svg>
      <div class="stats" id="stats" data-xt="stat"></div>
    </ha-card>`;
    window.applianceBindIllus(this, this.shadowRoot.getElementById('svg'), () => window.applianceMore(this, this._config.entity_status || this._config.entity_power));
    this._built = true;
  }

  _buildNativeCharger() {
    const c=this._config,m=nativeChargerModel(c),p=m.group==='goe'?'easee':m.group,old=p==='easee'||p==='anker';
    this._dm=null;
    this.shadowRoot.innerHTML=`<style>${this._css()}${easeeCSS}${goeCSS}
      :host{container-type:inline-size}
      .native-charger{padding:10px;overflow:hidden}.native-charger .title{text-align:center;overflow-wrap:anywhere}
      .native-charger svg{display:block;width:min(100%,220px);height:auto;margin:auto}
      .native-charger .goe-front{max-width:min(100%,calc(235px * var(--illus-scale,1)))}
      .native-charger .easee-front:not(.goe-front){max-width:min(100%,calc(185px * var(--illus-scale,1)))}
      .native-charger [role=status]{text-align:center;font-size:.85rem;font-weight:600;margin:2px 0 8px;overflow-wrap:anywhere}
      .native-charger .native-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,75px),1fr));gap:5px}
      .native-charger .native-tile{background:var(--ac-tile-bg,rgba(127,127,127,.09));padding:5px 2px;border-radius:8px;text-align:center;min-width:0;overflow-wrap:anywhere}
      .native-charger .native-tile b{display:block;font-size:.9rem}.native-charger .native-tile span{font-size:.72rem;opacity:.75}
      .native-charger [hidden]{display:none!important}
      .native-charger .v2c-indicator,.native-charger .oe-indicator,.native-charger .nr-indicator,.native-charger .anker-indicator,.native-charger .hv-indicator,.native-charger .zg-indicator{color:#889399}
      .native-charger [data-state=charging]{color:#20a5d9}.native-charger [data-state=plugged],.native-charger [data-state=nr_connected],.native-charger [data-state=done]{color:#35b783}
      .native-charger [data-state=conflict]{color:#db9241}.native-charger [data-state=fault],.native-charger [data-state=nr_error],.native-charger [data-state=error]{color:#e16b45}
      .native-charger [data-active=true] :is(.v2c-pulse,.oe-pulse,.nr-pulse,.anker-pulse,.hv-pulse,.zg-pulse){animation:native-ev-pulse 1.2s ease-in-out infinite;transform-origin:center;transform-box:fill-box}
      @keyframes native-ev-pulse{50%{opacity:.3;transform:scale(1.24)}}
      :host([offscreen]) .native-charger svg *,:host([no-animation]) .native-charger svg *,.native-charger[data-motion=off] svg *{animation:none!important}
      @media(prefers-reduced-motion:reduce){.native-charger svg *{animation:none!important}}
      @container(max-width:180px){.native-charger{padding:5px}.native-charger .title{font-size:.82rem}.native-charger [role=status]{font-size:.75rem}.native-charger .native-tile b{font-size:.8rem}}
    </style><ha-card class="native-charger ${p}-card" data-state="unavailable" data-motion="${c.animations===false?'off':'on'}"><div class="title">${esc(c.name||m.label)}</div>${p==='hv'?m.front(m,c.view):m.front(m)}<div class="${p}-status" id="${p}-status" role="status" hidden></div><div class="native-stats ${p}-stats ${old?'stats':''}" id="stats"></div></ha-card>`;
    this._built=true;this._updateNativeCharger();
  }
  _updateNativeCharger() {
    const c=this._config,h=this._hass,r=this.shadowRoot,m=nativeChargerModel(c);if(!this._built||!h||!m)return;
    const p=m.group,old=p==='easee'||p==='goe'||p==='anker',node=r.querySelector('.native-charger'),data=[];
    if(!node)return;
    let state='unavailable',active=false,status='—';
    const measure=(id,u,domains)=>nativeMeasure(h,id,u,domains);
    const W=p==='oe'?{mW:.001,W:1,kW:1000}:p==='anker'?{W:1,kW:1000,MW:1e6}:{W:1,kW:1000};
    let power=measure(c.entity_power,W);
    if(p==='anker'&&power>24200)power=null;
    const energy=measure(c.entity_session_energy,p==='anker'?{Wh:.001,kWh:1,MWh:1000}:{Wh:.001,kWh:1});
    const current=(id)=>measure(id,{A:1,mA:.001});
    const label=k=>this._l(k),add=(flag,k,id,v)=>{if(flag!==false&&id)data.push([label(k),v,id]);};
    const fixed=(n,d,u)=>n===null?'—':n.toFixed(d)+' '+u;
    const powerLabel=power===null?'—':power>=1000?(power/1000).toFixed(2)+' kW':Math.round(power)+' W';
    if(p==='zg'){
      const id=c.entity_status,e=nativeRead(h,id);
      const mode=zgValid(h,id,id,'charger_operation_mode','enum')?e.state:null;
      const modes={connected_charging:'charging',connected_requesting:'plugged',connected_finished:'done',disconnected:'disconnected'};
      const known=Object.hasOwn(modes,mode);
      state=known?modes[mode]:e?.state==='unavailable'?'v2c_unavailable':'v2c_unknown';
      status=known?(h.formatEntityState?.(e)||mode.replaceAll('_',' ')):this._t(state);
      const validPower=known&&zgValid(h,c.entity_power,id,'total_charge_power','power');
      active=mode==='connected_charging'&&validPower&&power>0;
      add(c.show_power,'power',c.entity_power,validPower?powerLabel:'—');
      add(c.show_energy,'energy',c.entity_session_energy,known&&zgValid(h,c.entity_session_energy,id,'total_charge_power_session','energy')?fixed(energy,3,'kWh'):'—');
    }else if(p==='hv'){
      const id=c.entity_hv_charging;
      const reported=hvValid(h,id,id,'_charging')?nativeRead(h,id,['switch'])?.state:null;
      const known=reported==='on'||reported==='off';
      state=reported==='on'?'charging':reported==='off'?'v2c_not_charging':reported==='unavailable'?'v2c_unavailable':'v2c_unknown';
      status=this._t(state);
      const validPower=known&&hvValid(h,c.entity_power,id,'_EV_Power','power');
      active=reported==='on'&&validPower&&power>0;
      add(c.show_power,'power',c.entity_power,validPower?powerLabel:'—');
      add(c.show_energy,'energy',c.entity_session_energy,known&&hvValid(h,c.entity_session_energy,id,'_Session_Energy','energy')?fixed(energy,3,'kWh'):'—');
    }else if(p==='easee'||p==='goe'){
      const e=p==='goe'?goeState(h,c.entity_status):easeeState(h,c.entity_status);
      state=p==='goe'?goeMode(e):easeeMode(e);active=state==='charging';
      status=e?(p==='goe'?goeStatusLabel(e):typeof h.formatEntityState==='function'?h.formatEntityState(e):e.state.replaceAll('_',' ')):'—';
      const addNative=(flag,key,id,units)=>{if(flag===false||!id?.startsWith('sensor.'))return;const v=e?.state==='offline'||p==='goe'&&e&&state==='unavailable'?null:easeeValue(h,id,units);data.push([label(key),v?`${v.n.toLocaleString(window.applianceLocale?window.applianceLocale(c,h):undefined,{maximumFractionDigits:3})} ${v.u}`:'—',id]);};
      addNative(c.show_power,'power',c.entity_power,['W','kW']);addNative(c.show_energy,'energy',c.entity_session_energy,['Wh','kWh']);
      if(p==='goe')for(const i of [1,2,3])addNative(true,'current_l'+i,c['entity_current_l'+i],['A']);else addNative(true,'current',c.entity_current,['A']);
    }else{
      if(p==='v2c'){
        const charging=nativeFlag(h,c.entity_v2c_charging),connected=nativeFlag(h,c.entity_v2c_connected);
        const mapped=[c.entity_v2c_charging,c.entity_v2c_connected].filter(Boolean),unavailable=mapped.length>0&&mapped.every(id=>nativeRead(h,id,['binary_sensor'])?.state==='unavailable');
        state=unavailable?'v2c_unavailable':charging===true&&connected===false?'conflict':charging===true?'charging':connected===true?'plugged':connected===false?'disconnected':charging===false?'v2c_not_charging':'v2c_unknown';
        active=state==='charging'&&(!c.entity_power||power!==null&&power>0);status=this._t(state==='conflict'?'v2c_conflict':state);
      }else if(p==='oe'){
        const e=nativeRead(h,c.entity_oe_status),reported=e?.state,key=Object.hasOwn(OPENEVSE_STATES,reported)?OPENEVSE_STATES[reported]:reported==='unavailable'?'oe_unavailable':'oe_unknown';
        const fault=['diode_check_failed','gfci_fault','gfci_self_test_failure','no_ground','over_temperature','stuck_relay','vent_required'].includes(reported),a=current(c.entity_oe_current);
        state=fault?'fault':key;active=key==='charging'&&(!c.entity_power||power!==null&&power>0)&&(!c.entity_oe_current||a!==null&&a>0);status=fault?this._t('oe_fault')+' — '+(typeof h.formatEntityState==='function'?h.formatEntityState(e):reported):this._t(key);
      }else if(p==='nr'){
        const reported=nativeRead(h,c.entity_nr_status)?.state;
        state=Object.hasOwn(NRGKICK_STATES,reported)?NRGKICK_STATES[reported]:reported==='unavailable'?'nr_unavailable':'nr_unknown';
        const currents=[1,2,3].map(i=>c['entity_nr_current_l'+i]).filter(Boolean);
        active=state==='charging'&&(c.entity_power?power!==null&&power>0:currents.length?currents.some(id=>current(id)>0):true);status=this._t(state);
      }else{
        const e=nativeRead(h,c.entity_status),reported=e?.state;
        state=Object.hasOwn(ANKER_V1_STATES,reported)?ANKER_V1_STATES[reported]:'unknown';
        const plug=nativeFlag(h,c.entity_plugged);
        if(state==='idle')state=plug===true?'plugged':plug===false?'idle':'unknown';
        if(plug===false&&['charging','plugged','paused','done','sched'].includes(state))state='unknown';
        if(state==='charging'&&c.entity_power&&(power===null||power<=0))state='plugged';
        active=state==='charging';status=e?(typeof h.formatEntityState==='function'?h.formatEntityState(e):reported):'—';
      }
      add(c.show_power,'power',c.entity_power,powerLabel);
      add(c.show_energy,'energy',c.entity_session_energy,p==='anker'?(energy===null?'—':energy.toLocaleString('en',{maximumFractionDigits:3})+' kWh'):fixed(energy,2,'kWh'));
      if(p==='v2c'||p==='oe'){const id=c[p==='v2c'?'entity_v2c_current':'entity_oe_current'];add(true,p+'_current',id,fixed(current(id),1,'A'));}
      if(p==='nr')for(const i of [1,2,3]){const id=c['entity_nr_current_l'+i];if(id)data.push(['L'+i+' '+this._t('nr_current'),fixed(current(id),1,'A'),id]);}
      if(p==='anker'){
        add(true,'current',c.entity_current,fixed(current(c.entity_current),1,'A'));
        const soc=measure(c.entity_car_soc,{'%':1}),lim=measure(c.entity_charge_limit,{'%':1},['sensor','number','input_number']),miles=measure(c.entity_session_miles,{mi:1,km:1/1.609344,m:1/1609.344});
        const cost=measure(c.entity_cost,{[c.currency||'€']:1});
        add(c.show_soc,'soc',c.entity_car_soc,soc!==null&&soc<=100?fixed(soc,0,'%'):'—');
        add(c.show_miles,'miles',c.entity_session_miles,fixed(miles,1,'mi'));
        add(c.show_cost,'cost',c.entity_cost,fixed(cost,2,c.currency||'€'));
        if(lim!==null&&lim>0&&lim<=100)data.push([this._l('charge_limit'),fixed(lim,0,'%'),c.entity_charge_limit]);
      }
    }
    node.dataset.state=state;
    const prefix=p==='goe'?'easee':p,ind=r.querySelector('.'+prefix+'-indicator');
    if(ind){ind.dataset.state=state;ind.dataset.active=String(active);}
    const statusEl=r.getElementById(prefix+'-status');statusEl.textContent=status;statusEl.hidden=c.show_status===false;
    const stats=r.getElementById('stats');stats.hidden=c.show_tiles===false;
    stats.innerHTML=data.map(([l,v])=>old?`<div class="native-tile stat"><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`:`<div class="native-tile ${prefix}-tile"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
  }

  // Scène « photo » : borne Legrand Green'up sur pied (ou wallbox dessinée) + Renault Zoé / Volkswagen ID.3 en photo détourée
  _buildPhoto() {
    const c = this._config, car = PHOTO[c.car_model], dm = this._drawn(46, 144, 76, 98);
    // charger_image : image perso de la borne (PNG / WebP détouré, vue de face) à la place des photos intégrées ; voyant d'état en haut de l'image
    const ch = c.charger_image ? { img: esc(c.charger_image), box: [12, 40, 64, 106], custom: true, hook: [.5, .96] }
      : dm ? { box: [dm.x, dm.top, dm.w, dm.h], wall: true, hook: [0, 0] } : c.charger_model === 'wallbox' ? null : c.charger_model === 'schneider' ? PHOTO.schneider : c.charger_model === 'keba_p30' ? PHOTO.keba_p30 : c.charger_model === 'green_up_wall' ? PHOTO.green_up_wall : c.charger_model === 'green_up_home' ? PHOTO.green_up_home : PHOTO.green_up;
    const [cx, cy, cw, chh] = car.box, port = [cx + car.port[0] * cw, cy + car.port[1] * chh];
    // départ du câble : prise de la borne (pied : au pied du voyant ; wallbox dessinée : sous le boîtier)
    const [bx, by, bw, bh] = ch ? ch.box : [12, 40, 64, 106], kk = ch && !dm ? this._chK() : 1;
    // zoom de la borne (charger_image_scale) : la boîte grandit autour de son centre, ancrée en bas
    const [px, py, pw, ph] = [bx + bw / 2 - (bw * kk) / 2, by + bh - bh * kk, bw * kk, bh * kk];
    const hook = dm ? dm.hook : ch ? [px + ch.hook[0] * pw, py + ch.hook[1] * ph] : [px + 32, py + 106 - 2];
    const f = (n) => n.toFixed(1);
    // creux du câble : 92 sous la borne au plus, moins quand il dépasserait du dessin et recouvrirait les tuiles
    const low = (d) => { let m = 0; for (let t = 0; t <= 1; t += .05) m = Math.max(m, (1 - t) ** 3 * hook[1] + 3 * (1 - t) ** 2 * t * (hook[1] + d) + 3 * (1 - t) * t * t * (port[1] + d * .8) + t ** 3 * port[1]); return m; };
    let drop = 92; while (drop > 10 && low(drop) > 185) drop -= 2;
    const cable = car.rear
      ? `M${f(hook[0])} ${f(hook[1])} C ${f(hook[0])} 170, 190 188, ${f(cx + cw * .96)} 168`
      : `M${f(hook[0])} ${f(hook[1])} C ${f(hook[0])} ${f(hook[1] + drop)}, ${f(port[0] - 46)} ${f(port[1] + drop * .8)}, ${f(port[0])} ${f(port[1])}`;
    const hang = `M${f(hook[0])} ${f(hook[1])} C ${f(hook[0])} ${f(hook[1] + 36)}, ${f(hook[0] + 20)} ${f(hook[1] + 36)}, ${f(hook[0] + 16)} ${f(hook[1] + 8)}`;
    // borne Schneider : anneau autour de la prise (vert = disponible, bleu qui respire = en charge) ; Green'up : rectangle du voyant
    const lamp = !ch || dm || ch.custom || (ch.wall && !ch.ring && !ch.lamp) ? '' : ch.wall && ch.ring
      ? (() => { const rx = px + ch.ring[0] * pw, ry = py + ch.ring[1] * ph, rr = ch.ring[2] * pw; return `<path class="ring" d="M${f(rx - rr)} ${f(ry)}A${f(rr)} ${f(rr)} 0 0 0 ${f(rx + rr)} ${f(ry)}"/>`; })()
      : `<rect class="lamp${ch.bar ? ' bar' : ''}" x="${f(px + ch.lamp[0] * pw)}" y="${f(py + ch.lamp[1] * ph)}" width="${f(ch.lamp[2] * pw)}" height="${f(ch.lamp[3] * ph)}" rx="3"/>`;
    const post = dm ? dm.svg : ch
      ? `<image${ch.custom ? ' class="cimg" preserveAspectRatio="xMidYMax meet"' : ''} href="${ch.img}" x="${px}" y="${py}" width="${pw}" height="${ph}"/>${lamp}`
      : `<rect x="12" y="40" width="64" height="106" rx="14" fill="url(#wb)"/><rect x="18" y="46" width="52" height="94" rx="10" fill="#2c3036" stroke="rgba(255,255,255,.08)"/><rect class="ledbar" x="41" y="56" width="6" height="44" rx="3"/><rect class="scr" x="25" y="110" width="38" height="16" rx="3"/><text class="scrtxt" x="44" y="121" id="scr"></text>`;
    const first = car.rear && ch && ch.bar; // prise à l'avant de la borne, prise arrière de la voiture : câble devant la borne, derrière la voiture
    const wx = cx + cw * .5, wy = cy + 2;
    // jauge de batterie : sur la voiture, ou juste au-dessus de la borne murale (Schneider)
    const gx = ch && ch.wall ? px + pw / 2 - 43 : cx + cw * (car.gauge ? car.gauge[0] : .30), gy = ch && ch.wall ? py - 26 : cy + chh * (car.gauge ? car.gauge[1] : .66);
    this.shadowRoot.innerHTML = `
    <style>${this._css()}${dm ? EVX_CSS : ''}</style>
    <ha-card>
      <div class="title">${esc(c.name || this._t('name'))}</div>
      <svg viewBox="0 ${f(-Math.max(0, 30 - py))} 340 ${f(190 + Math.max(0, 30 - py))}" id="svg" class="photo">
        <defs><linearGradient id="wb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#40454d"/><stop offset="1" stop-color="#16191d"/></linearGradient></defs>
        <ellipse cx="${f(cx + cw * .5)}" cy="${f(cy + chh - 1)}" rx="${f(cw * .52)}" ry="6" fill="rgba(0,0,0,.34)"/>
        ${ch && ch.wall ? "" : `<ellipse cx="${f(px + pw / 2)}" cy="${f(py + ph - 1)}" rx="${f(pw * .62)}" ry="4" fill="rgba(0,0,0,.3)"/>`}
        ${first ? post : ''}
        ${car.rear ? `<g class="plugged-cable"><path class="tcableo" d="${cable}"/><path class="tcable" d="${cable}"/><path class="flow" d="${cable}"/></g>` : ''}
        <image class="carimg" href="${car.img}" x="${cx}" y="${cy}" width="${cw}" height="${chh}"/>
        ${first ? '' : post}
        ${ch ? '<text id="scr" style="display:none"></text>' : ''}
        ${dm ? '' : `<g class="hang"><path class="tcableo" d="${hang}"/><path class="tcable" d="${hang}"/></g>`}
        ${car.rear ? '' : `<g class="plugged-cable"><path class="tcableo" d="${cable}"/><path class="tcable" d="${cable}"/><path class="flow" d="${cable}"/><rect x="${f(port[0] - 6)}" y="${f(port[1] - 6)}" width="12" height="12" rx="3" fill="#2a2a2a"/><g transform="translate(${f(port[0])} ${f(port[1])})"><path class="spark" d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z" style="transform-box:fill-box;transform-origin:center"/></g></g>`}
        <!-- Climatisation : ondes au-dessus du toit + pastille -->
        <g class="clim-g">
          <g style="transform-box:fill-box;transform-origin:center">${[0, 1, 2].map((i) => `<path class="cw w${i + 1}" d="M${f(wx - 26 - i * 6)} ${f(wy + 6 + i * 3)} Q${f(wx)} ${f(wy - 14 - i * 6)} ${f(wx + 26 + i * 6)} ${f(wy + 6 + i * 3)}" style="transform-box:fill-box;transform-origin:50% 100%"/>`).join('')}</g>
          <rect class="pill" x="${cx + 4}" y="${cy - 6}" width="46" height="16" rx="8"/>
          <g stroke="var(--cc,#4fc3f7)" stroke-width="1.4" stroke-linecap="round"><path d="M${cx + 14} ${cy + 2}h7M${cx + 17.5} ${cy - .5}v5M${cx + 15} ${cy - .2}l5 4.4M${cx + 20} ${cy - .2}l-5 4.4"/></g>
          <text class="pilltxt" x="${cx + 25}" y="${cy + 5.2}" id="climtxt">A/C</text>
        </g>
        <!-- Portes ouvertes : pastille orange sur la voiture -->
        <g class="doors-g"><rect class="pill dp" x="${cx + cw - 80}" y="${cy - 6}" width="76" height="16" rx="8"/>
          <path d="M${cx + cw - 72} ${cy + 3.5}v-6h6l2 6z" fill="none" stroke="#ff9800" stroke-width="1.3" stroke-linejoin="round"/>
          <text class="pilltxt" x="${cx + cw - 60}" y="${cy + 5.2}" id="doortxt">Portes</text></g>
        <!-- Jauge batterie sur la voiture -->
        <g id="gauge" transform="translate(${f(gx)} ${f(gy)})">
          <rect x="0" y="0" width="82" height="19" rx="5" fill="rgba(0,0,0,.55)" stroke="rgba(255,255,255,.85)" stroke-width="1.4"/>
          <rect x="82" y="5.5" width="4" height="8" rx="1.5" fill="rgba(255,255,255,.85)"/>
          <rect class="gfill" id="gfill" x="3" y="3" width="0" height="13" rx="3"/>
          <path class="glim" id="glim" data-x="3" d="M0 .5v18" style="display:none"/>
          <text class="gtxt" x="41" y="13.4" id="gtxt"></text>
        </g>
      </svg>
      <div class="stats" id="stats" data-xt="stat"></div>
    </ha-card>`;
    window.applianceBindIllus(this, this.shadowRoot.getElementById('svg'), () => window.applianceMore(this, this._config.entity_status || this._config.entity_power));
    this._built = true;
  }

  // charger_model in CHARGERS: the drawing, its place in the scene and the start of its cable. cx / bottom: where it stands, mw × mh: room it may take
  _drawn(cx, bottom, mw, mh) {
    const c = this._config, m = !c.charger_image && Object.hasOwn(CHARGERS, c.charger_model) ? CHARGERS[c.charger_model] : null;
    this._dm = m;
    if (!m) return null;
    const s = Math.min(mw / m.W, mh / m.H) * this._chK(), w = m.W * s, h = m.H * s, x = cx - w / 2, top = bottom - h, d = m.draw(), f = (n) => +n.toFixed(3), b = m.badge || [m.W, 0];
    return { x, top, w, h, hook: [x + m.hook[0] * s, top + m.hook[1] * s],
      svg: `<g class="evx" transform="translate(${f(x)} ${f(top)}) scale(${f(s)})"><defs>${EV_DEFS}${d.defs}</defs><g class="back">${d.back || ''}</g><g class="body">${d.body}</g>${d.front || ''}</g>
        <g class="evb" transform="translate(${f(x + b[0] * s + 9)} ${f(top + b[1] * s + 8)})"><circle r="7.6"/><g class="evbs"></g></g>` };
  }
  // screen of the drawn wall box (38 × 16): the whole word, smaller when it is long, on two lines when it has several words
  _screen(el, text) {
    let L = [text];
    if (text.length > 11 && text.includes(' ')) {
      const ws = text.split(' '), cuts = ws.slice(1).map((_, i) => [ws.slice(0, i + 1).join(' '), ws.slice(i + 1).join(' ')]), long = (l) => Math.max(...l.map((x) => x.length));
      L = cuts.reduce((a, b) => (long(b) < long(a) ? b : a));
    }
    const size = Math.min(L.length > 1 ? 6 : 8, 35 / (Math.max(...L.map((x) => x.length)) * .6)), x = el.getAttribute('x') || 0;
    el.style.fontSize = `${size.toFixed(2)}px`;
    el.innerHTML = L.map((t, i) => `<tspan x="${x}" dy="${L.length > 1 ? (i ? 6.4 : -3.6) : ((size - 8) * .35).toFixed(2)}">${esc(t)}</tspan>`).join('');
  }
  // what the drawn charger is doing: the state of entity_status in the integration's own list, null = not in that list
  _kind() {
    const c = this._config, S = this._hass.states, s = S[c.entity_status], p = S[c.entity_power], gone = (e) => ['unavailable', 'unknown'].includes(String(e.state).toLowerCase());
    if (!s) return p && gone(p) ? 'off' : null;
    return gone(s) ? 'off' : KIND[this._dm.kind][String(s.state).trim().toLowerCase().replace(/[-_\s]+/g, ' ')] || null;
  }
  // status tile of a drawn charger: the integration's own words, translated by Home Assistant
  _stText(st) {
    const s = this._hass.states[this._config.entity_status];
    if (!s || !this._kind()) return this._t(st);
    try { return this._hass.formatEntityState ? this._hass.formatEntityState(s) : String(s.state); } catch (e) { return String(s.state); }
  }
  _drawnUpdate(svg, kind, w, lamp = kind) {
    const m = this._dm, L = LED[m.led], [col, mode] = kind === 'off' ? ['', 'o'] : L[lamp] || L['*'], flow = KIND_ST[kind] === 'charging', set = (q, v) => svg.querySelectorAll(q).forEach((e) => { if (e.innerHTML !== v) e.innerHTML = v; });
    svg.classList.add('evxs'); svg.classList.toggle('noanim', this._config.animations === false);
    // Some states deliberately hide the badge. In that case gently brighten the charger.
    if (svg.dataset.k && svg.dataset.k !== kind && this._config.animations !== false &&
        !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      const body = NO_BADGE.includes(kind);
      svg.querySelector(body ? '.evx' : '.evb')?.animate?.([{ opacity: body ? .8 : .45 }, { opacity: 1 }],
        { duration: 320, easing: 'ease-out', id: 'state-cue' });
    }
    svg.dataset.k = kind; svg.dataset.l = mode;
    if (col) svg.style.setProperty('--lc', col); else svg.style.removeProperty('--lc');
    if (m.unlit) svg.style.setProperty('--lu', m.unlit);
    svg.style.setProperty('--bc', { off: '#9aa2ab', error: '#ff5a4f', auth_error: '#ff5a4f', test_error: '#ff5a4f', done: '#4ade80', meter: '#ffa53d' }[kind] || col || '#c7d0da');
    set('.evbs', NO_BADGE.includes(kind) ? '' : sign(kind, 0, 0, .82));
    svg.querySelector('.evb').style.display = NO_BADGE.includes(kind) ? 'none' : '';
    if (m.at) { const [x, y, k] = flow ? m.atC : m.at; set('.sign', kind === 'off' ? '' : sign(kind === 'dark' ? 'idle' : kind, x, y, k)); set('.kw', flow ? ((w || 0) / 1000).toFixed(1) : ''); set('.kwu', flow ? 'kW' : ''); }
  }
  // charger_image_scale (%, 50–300) : zoom de la borne, ancré en bas au centre
  _chK() { const n = Number(this._config.charger_image_scale); return n > 0 ? Math.min(3, Math.max(0.5, n / 100)) : 1; }
  // valeur de car_image_entity (« Tesla Model Y »…) → clé de la table (insensible à la casse et aux espaces) ; undefined si aucune ne correspond
  _carKey(map) {
    const c = this._config, st = c.car_image_entity && this._hass && this._hass.states[c.car_image_entity];
    if (!st || !map || typeof map !== 'object') return undefined;
    const v = String(st.state).trim().toLowerCase();
    return Object.keys(map).find((k) => k.trim().toLowerCase() === v);
  }
  // image du véhicule : car_images[état de car_image_entity], sinon car_images.default, sinon car_image
  _carUrl() {
    const c = this._config, m = c.car_images, k = this._carKey(m);
    return String((k !== undefined ? m[k] : m && typeof m === 'object' && m.default) || c.car_image || '');
  }
  // capteur de batterie : car_socs[état de car_image_entity] (propre au véhicule), sinon entity_car_soc
  _socId() {
    const c = this._config, k = this._carKey(c.car_socs);
    return k !== undefined ? c.car_socs[k] : c.entity_car_soc;
  }
  _num(id) {
    if (!id || !this._hass) return null;
    const s = this._hass.states[id];
    if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const n = parseFloat(s.state); return Number.isFinite(n) ? n : null;
  }
  // énergie en kWh (capteur en Wh, kWh ou MWh converti)
  _kwh(id) {
    const n = this._num(id); if (n === null) return null;
    const u = String((this._hass.states[id].attributes || {}).unit_of_measurement || '').trim();
    return /^wh$/i.test(u) ? n / 1000 : u === 'MWh' ? n * 1000 : n;
  }

  // rendement de la charge (charge_efficiency, en %) : kWh pris au réseau = kWh entrés dans la batterie / rendement ; 1 sans option
  _eff() { const n = parseFloat(String(this._config.charge_efficiency ?? '').replace(',', '.')); return n > 0 && n <= 100 ? n / 100 : 1; }
  // durée de la session en minutes : entity_duration, sinon depuis entity_session_start ; null = pas (encore) connue
  _session(charging) {
    const c = this._config, S = this._hass.states, ok = (s) => s && !/^(unavailable|unknown|none|)$/i.test(String(s.state).trim());
    if (c.entity_duration) {
      const s = S[c.entity_duration]; if (!ok(s)) return null;
      const t = String(s.state).trim(), p = /^(?:(\d+) days?, )?(\d+):(\d{1,2})(?::(\d{1,2})(?:\.\d+)?)?$/.exec(t);
      if (p) return (p[1] || 0) * 1440 + p[2] * 60 + +p[3] + (p[4] || 0) / 60;
      const n = parseFloat(t.replace(',', '.')), u = String((s.attributes || {}).unit_of_measurement || 'min').trim();
      return n >= 0 ? n * (/^d/i.test(u) ? 1440 : /^h/i.test(u) ? 60 : /^s/i.test(u) ? 1 / 60 : /^ms$/i.test(u) ? 1 / 60000 : 1) : null;
    }
    const s = S[c.entity_session_start], t0 = ok(s) ? new Date(String(s.state).trim().replace(' ', 'T')).getTime() : NaN;
    if (!(t0 <= Date.now())) return null;
    const end = charging ? Date.now() : this._sessionEnd(t0);
    return end >= t0 ? (end - t0) / 60000 : null;
  }
  // fin de la charge commencée à t0 : dernière hausse du compteur de la session (sinon dernière puissance au-dessus de 50 W), lue dans l'historique
  _sessionEnd(t0) {
    const c = this._config, S = this._hass.states, src = [c.entity_session_energy, c.entity_power].find((i) => i && S[i]);
    if (!src || typeof this._hass.callWS !== 'function') return NaN;
    const key = `${t0}|${src}|${S[src].state}`, e = this._endC;
    if (e && e.key === key && (e.busy || Date.now() - e.at < (e.v > 0 ? 6 * 3600e3 : 10 * 60000))) return e.v;
    const n = this._endC = { key, v: e && e.t0 === t0 ? e.v : NaN, t0, at: Date.now(), busy: true }, power = src === c.entity_power && src !== c.entity_session_energy;
    const min = /^\s*kw\s*$/i.test((S[src].attributes || {}).unit_of_measurement || '') ? .05 : 50;
    this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(t0).toISOString(), end_time: new Date().toISOString(), entity_ids: [src], minimal_response: true, no_attributes: true, significant_changes_only: false })
      .then((r) => {
        const L = ((r && r[src]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: parseFloat(p.s) })).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v));
        let end = NaN;
        for (let i = 1; i < L.length; i++) if (power ? L[i - 1].v > min : L[i].v > L[i - 1].v) end = L[i].t;
        n.v = end;
      }).catch(() => { n.v = NaN; })
      .finally(() => { n.busy = false; n.at = Date.now(); if (this._endC === n && this._built) this._update(); });
    return n.v;
  }

  // état d'une ou plusieurs entités : true / false / null (inconnu) ; texte, binary_sensor, switch, cover, climate…
  _flag(ids) {
    const L = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
    if (!L.length || !this._hass) return null;
    let any = false, known = false;
    for (const id of L) {
      const st = this._hass.states[id]; if (!st) continue;
      const v = String(st.state).toLowerCase(); if (['unavailable', 'unknown', ''].includes(v)) continue;
      known = true;
      const act = String((st.attributes && st.attributes.hvac_action) || '').toLowerCase();
      if (/^(off|closed|close|false|no|unplugged|disconnected|idle|none|locked|0)$/.test(v) && !/heat|cool/.test(act)) continue;
      if (st.entity_id.startsWith('climate.') && /^(off|idle)$/.test(act) && v !== 'heat' && v !== 'cool') continue;
      any = true;
    }
    return known ? any : null;
  }
  // climatisation : « heat » si l'entité chauffe, sinon « cool »
  _climMode() {
    const st = this._hass.states[this._config.entity_climate]; if (!st) return 'cool';
    const t = `${st.state} ${(st.attributes && st.attributes.hvac_action) || ''}`.toLowerCase();
    return /heat|chauff/.test(t) ? 'heat' : 'cool';
  }

  // Statut : depuis l'entité si fournie (mots-clés FR/EN), sinon déduit de la puissance
  _status(watts) {
    const c = this._config, s = c.entity_status && this._hass.states[c.entity_status];
    if (s) {
      // mots entiers ; un mot précédé d'une négation (not / no / non / pas, 2 mots avant au plus) ou suivi de « pas » ne compte pas,
      // et les préfixes négatifs (dis-, un-, dé-, off…) ne correspondent pas (« disconnected », « unplugged », « offline » ≠ connecté)
      const ws = String(s.state).toLowerCase().split(/[^a-z0-9à-ÿ]+/).filter(Boolean);
      const NEG = /^(not|no|non|pas|never|jamais)$/;
      const hit = (re) => ws.some((x, i) => re.test(x) && !NEG.test(ws[i - 1] || '') && !NEG.test(ws[i - 2] || '') && ws[i + 1] !== 'pas');
      const done = hit(/^(complete[d]?|finish[a-zà-ÿ]*|termin[a-zà-ÿ]*|full|plein|done)$/);
      if (hit(/^(charging|charge)$/) && !done) return 'charging';
      if (done) return 'done';
      if (hit(/^(connect[a-zà-ÿ]*|plug[a-zà-ÿ]*|branch[a-zà-ÿ]*|on|a?wait[a-zà-ÿ]*|attente|ready|prêt[a-zà-ÿ]*)$/)) return watts > 50 ? 'charging' : 'plugged';
      // « not charging » / « ne charge pas » : voiture branchée sans charge (sauf si l'état dit aussi débranché)
      if (ws.some((x) => /^charg/.test(x)) && !ws.some((x) => /^(disconn|unplug|offline|d[ée]branch)/.test(x))) return 'plugged';
      return 'disconnected';
    }
    return watts > 50 ? 'charging' : 'plugged';
  }

  _update() {
    if (!this._built || !this._hass) return;
    if(nativeChargerModel(this._config)) return this._updateNativeCharger();
    const c = this._config, r = this.shadowRoot;
    // plusieurs véhicules sur la même borne : l'image suit l'état de car_image_entity (car_images)
    const ci = r.getElementById('carimgc');
    if (ci) { const u = this._carUrl(); if (ci.getAttribute('href') !== u) ci.setAttribute('href', u); }
    const ps = c.entity_power && this._hass.states[c.entity_power];
    let w = this._num(c.entity_power);
    // capteur en kW converti en W ; sauf valeur absurde une fois convertie (capteur déclaré « kW » mais en réalité en W : 6875,9 « kW » = 6,9 MW),
    // alors la valeur est déjà en W
    if (w !== null && ps && /^\s*kw\s*$/i.test(ps.attributes.unit_of_measurement || '') && !(w * 1000 > Math.max(c.max_power * 5, 50000) && w <= Math.max(c.max_power * 5, 50000))) w *= 1000;
    const energy = this._kwh(c.entity_session_energy), soc = this._num(this._socId());
    let cost = this._num(c.entity_cost);
    let miles = this._num(c.entity_session_miles);
    if (cost === null && energy !== null && c.price_per_kwh && Number.isFinite(window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_session_energy, 'session'))) cost = energy / this._eff() * window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_session_energy, 'session');
    let st = this._status(w || 0);
    const dm = this._dm, kd = dm ? this._kind() : null;
    if (kd) st = KIND_ST[kd] || 'disconnected';
    // states that do not say whether power flows: entity_power decides; without it only a boost counts as charging
    const metered = dm && dm.metered && kd && kd !== 'off';
    if (metered) st = (w === null ? kd === 'boost' : w > 50) ? 'charging' : KIND_ST[kd] ? 'plugged' : 'disconnected';
    const pl = this._flag(c.entity_plugged), clim = this._flag(c.entity_climate), doors = this._flag(c.entity_doors);
    if (pl === true && st === 'disconnected') st = 'plugged'; else if (pl === false && st !== 'charging') st = 'disconnected';
    // drawn charger: its own state; entity_plugged only says whether the cable is in the car
    let kind = kd || (st === 'disconnected' ? 'idle' : st);
    if (pl === true) kind = { idle: 'plugged', dark: 'plugged', sched_idle: 'sched', locked: 'locked_car', offline: 'offline_car' }[kind] || kind;
    else if (pl === false) kind = { plugged: 'idle', sched: 'sched_idle', locked_car: 'locked' }[kind] || kind;

    const svg = r.getElementById('svg');
    svg.classList.remove('charging', 'plugged', 'done', 'disconnected', 'clim', 'doors'); svg.classList.add(st);
    if (clim) { svg.classList.add('clim'); svg.style.setProperty('--cc', this._climMode() === 'heat' ? '#ff9a3c' : '#4fc3f7'); }
    if (doors) svg.classList.add('doors');
    const ct = r.getElementById('climtxt'), dt = r.getElementById('doortxt');
    if (ct) ct.textContent = this._climMode() === 'heat' ? this._t('climate_heat_pill') : this._t('climate_pill');
    if (dt) dt.textContent = this._t('doors');
    const colors = { charging: '#43ff64', plugged: '#3fa9ff', done: '#43a047', disconnected: '#d0d0d0' };
    // Legrand Green'up Home (#1217), installer guide PRT224003: green = ready, blue = charging. The colour at the end of the charge is not given there
    if (c.charger_model === 'green_up_home' && !c.charger_image) Object.assign(colors, { charging: '#3fa9ff', plugged: '#43ff64' });
    svg.style.setProperty('--st', colors[st]);
    const ratio = Math.min((w || 0) / c.max_power, 1);
    svg.style.setProperty('--sp', `${(1.6 - ratio * 1.2).toFixed(2)}s`);
    const scrEl = r.getElementById('scr'); if (scrEl) this._screen(scrEl, st === 'charging' ? `${((w || 0) / 1000).toFixed(1)} kW` : this._t(st).toUpperCase());

    if (dm) this._drawnUpdate(svg, kind, w, !metered ? kind : st === 'charging' ? st : LED[dm.led][kind] ? kind : st === 'disconnected' ? 'idle' : '*');

    // Jauge voiture
    const pct = soc === null ? 0 : Math.max(0, Math.min(100, soc));
    r.getElementById('gfill').setAttribute('width', (74 * pct / 100).toFixed(1));
    r.getElementById('gauge').style.display = soc === null ? 'none' : '';
    const lim = this._num(c.entity_charge_limit), gl = r.getElementById('glim'), limOk = lim !== null && lim > 0 && lim <= 100;
    gl.style.display = limOk ? '' : 'none'; if (limOk) gl.setAttribute('transform', `translate(${(Number(gl.dataset.x) + 74 * lim / 100).toFixed(1)} 0)`);
    svg.style.setProperty('--gc', pct < 20 ? '#e53935' : pct < 50 ? '#fb8c00' : '#43a047');
    r.getElementById('gtxt').textContent = soc === null ? '' : `${Math.round(pct)}%`;

    // Durée depuis le dernier changement d'état (statut, sinon puissance)
    let dur = null;
    const ref = (c.entity_status && this._hass.states[c.entity_status]) || ps;
    if (st === 'charging' && ref && ref.last_changed) {
      const m = Math.max(0, Math.round((Date.now() - new Date(ref.last_changed).getTime()) / 60000));
      dur = `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`;
    }

    const durId = c.entity_duration || c.entity_session_start, ses = durId ? this._session(st === 'charging') : null;
    if (durId) { const m = ses === null ? null : Math.floor(ses + 1e-6); dur = m === null ? null : `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`; }

    const f = (v, d, u) => (v === null ? '—' : `${v.toFixed(d)} ${u}`);
    const it = [];
    if (c.show_power) it.push([this._l('power'), w === null ? '—' : w >= 1000 ? `${(w / 1000).toFixed(1)} kW` : `${Math.round(w)} W`, c.entity_power]);
    // voiture débranchée : le capteur garde souvent la valeur de la dernière charge, le libellé le dit (un libellé choisi dans labels reste)
    const own = (k) => { const L = c.labels; return L && L[k] != null && L[k] !== ''; }, last = (k, v, lk) => (st === 'disconnected' && v > 0 && !own(k) ? this._t(lk) : this._l(k));
    if (c.show_energy) it.push([last('energy', energy, 'last_session'), f(energy, 1, 'kWh'), c.entity_session_energy]);
    if (c.show_soc && soc !== null) it.push([this._l('soc'), f(soc, 0, '%'), this._socId()]);
    if (c.show_status) it.push([this._l('status'), dm ? this._stText(st) : this._t(st), c.entity_status || c.entity_power]);
    if (c.show_duration) it.push([last('duration', ses, 'last_duration'), dur || '—', durId || c.entity_status || c.entity_power]);
    // Devise : option `currency`, sinon l'unité du capteur de coût, sinon la devise de Home Assistant.
    const cs = c.entity_cost && this._hass.states[c.entity_cost];
    const costU = c.currency || (cs && cs.attributes && cs.attributes.unit_of_measurement) || window.applianceCurrency(c, this._hass);
    if (c.show_miles) it.push([this._l('miles'), f(miles, 1, String(((this._hass.states[c.entity_session_miles] || {}).attributes || {}).unit_of_measurement || 'mi')), c.entity_session_miles]);
    if (c.show_cost) it.push([last('cost', cost, 'last_cost'), f(cost, 2, costU), c.entity_cost || c.entity_session_energy]);
    if (c.show_climate && c.entity_climate && clim !== null) it.push([this._l('climate'), clim ? this._t(this._climMode() === 'heat' ? 'climate_heat' : 'climate_cool') : this._t('climate_off'), c.entity_climate]);
    if (c.show_doors && c.entity_doors && doors !== null) it.push([this._l('doors'), doors ? this._t('doors_open') : this._t('doors_closed'), [].concat(c.entity_doors)[0]]);
    // 5-6 valeurs → 2 lignes équilibrées
    r.getElementById('stats').style.gridTemplateColumns = `repeat(${it.length > 4 ? Math.ceil(it.length / 2) : it.length}, 1fr)`;
    r.getElementById('stats').innerHTML = it.map(([l, v, id]) => `<div class="stat"${window.applianceTileAttrs(id)}><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');
    window.applianceLinkTiles(r.getElementById('stats'), this);
  }
}
define('appliance-ev-charger-card', ApplianceEvChargerCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'appliance-ev-charger-card', name: 'Appliance – EV charger / Borne de recharge', names: Object.fromEntries(Object.keys(I18N_EV).map((l) => [l, I18N_EV[l].name])), description: 'Wallbox murale animée avec voiture branchée', preview: true });
})();
