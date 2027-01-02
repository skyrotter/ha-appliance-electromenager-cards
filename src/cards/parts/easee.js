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
