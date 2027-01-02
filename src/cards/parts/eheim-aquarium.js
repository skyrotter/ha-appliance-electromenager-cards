// Standalone aquarium-equipment fronts, manual exact model. No commands.
// Physical LED, impeller, actual water flow, heating element and food level
// are not animated/inferred. An external UI pulse reflects only reported activity.
const EHEIM_MODELS={
 eheim_prof_5e_350:{label:'EHEIM professionel 5e 350 · 2274',type:'filter',w:238,h:398,small:true},
 eheim_prof_5e_450_550:{label:'EHEIM professionel 5e 450 / 550 · 2076',type:'filter',w:264,h:474},
 eheim_prof_5e_600t:{label:'EHEIM professionel 5e 600T · 2178',type:'filter',w:264,h:534,thermo:true},
 eheim_prof_5e_700_800:{label:'EHEIM professionel 5e 700 / 800 · 2078',type:'filter',w:264,h:534},
 eheim_classicvario_250:{label:'EHEIM classicVARIO+e 250 · 2214',type:'filter',w:170,h:355,vario:true},
};
const eheimModel=c=>c&&Object.hasOwn(EHEIM_MODELS,c.model)?EHEIM_MODELS[c.model]:null;
const eheimEntity=(h,id,domain)=>typeof id==="string"&&(!h?.entities?.[id]?.platform||h.entities[id].platform==="eheimdigital")&&id.startsWith(domain+'.')&&h?.states?.[id]&&!['unknown','unavailable',''].includes(h.states[id].state)?h.states[id]:null;
const eheimNum=(v,{negative=false}={})=>{
 if(typeof v!=='number'&&typeof v!=='string'||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(v)))return null;
 const n=Number(v);return isFinite(n)&&(negative||n>=0)?n:null;
};
const eheimMeasure=(h,id,units)=>{
 const e=eheimEntity(h,id,'sensor');if(!e||!units.includes(e.attributes?.unit_of_measurement))return null;const n=eheimNum(e.state);
 return n===null?null:{n,u:e.attributes.unit_of_measurement};
};
const eheimRead=(m,c,h)=>{
 const devices = new Set([c.entity_eheim_pump,c.entity_eheim_speed,c.entity_eheim_service]
   .map(id=>h?.entities?.[id]?.device_id).filter(Boolean));
 if(devices.size>1)return {state:'unavailable'};
 if(m.vario){
   // Current speed is a percentage on this filter. Never substitute the number setpoint.
   const report=(id,domain,key)=>{
     const e=eheimEntity(h,id,domain), a=e?.attributes, role=h?.entities?.[id]?.translation_key;
     if(!e||a?.restored||a?.assumed_state||(e.entity_id&&e.entity_id!==id)||(key&&role&&role!==key))return null;
     return e;
   };
   const pump=report(c.entity_eheim_pump,'switch');
   const speed=report(c.entity_eheim_speed,'sensor','current_speed');
   const service=report(c.entity_eheim_service,'sensor','service_hours');
   const pct=speed&&!speed.attributes?.device_class&&eheimMeasure(h,c.entity_eheim_speed,['%']);
   const unitClass=service?.attributes?.device_class;
   return {
     state:['on','off'].includes(pump?.state)?pump.state:'unavailable',
     speed:pct&&pct.n<=100?pct:null,
     service:service&&(!unitClass||unitClass==='duration')?eheimMeasure(h,c.entity_eheim_service,['h','d']):null,
   };
 }
 if(m.type==='filter'){
   const e=eheimEntity(h,c.entity_eheim_pump,'switch'),state=e?.state==='on'?'on':e?.state==='off'?'off':'unavailable';
   return {state,speed:eheimMeasure(h,c.entity_eheim_speed,['Hz']),service:eheimMeasure(h,c.entity_eheim_service,['h','d'])};
 }
};
const eheimOverlay=`<g class="eheim-signal" transform="translate(225 31)" fill="none" stroke="var(--eh-state,#9da3a9)" stroke-width="2.4"><circle r="11" opacity=".25"/><circle class="eheim-pulse" r="7"/><circle r="3.5" fill="var(--eh-state,#9da3a9)" stroke="none"/></g>`;
const eheimFront=m=>{
 const s=Math.min(184/m.w,249/m.h),W=m.w*s,H=m.h*s,X=(250-W)/2,Y=(290-H)/2,fw=W.toFixed(2),fh=H.toFixed(2);
 const frame=`<svg id="svg" class="eheim-art" viewBox="0 0 250 290" data-width="${m.w}" data-height="${m.h}" data-type="${m.type}" role="img" aria-label="${esc(m.label)}">`;
 if(m.vario)return frame+`<defs>
  <linearGradient id="cv-shell"><stop stop-color="#1c191d"/><stop offset=".06" stop-color="#756c72"/><stop offset=".16" stop-color="#524c54"/><stop offset=".48" stop-color="#33313d"/><stop offset=".83" stop-color="#44414a"/><stop offset=".97" stop-color="#71666b"/><stop offset="1" stop-color="#211e22"/></linearGradient>
  <linearGradient id="cv-cap"><stop stop-color="#27282e"/><stop offset=".23" stop-color="#53545c"/><stop offset=".62" stop-color="#3b3d45"/><stop offset=".94" stop-color="#2b2d34"/><stop offset="1" stop-color="#17181d"/></linearGradient>
  <linearGradient id="cv-clip"><stop stop-color="#454448"/><stop offset=".27" stop-color="#d6d4d5"/><stop offset=".52" stop-color="#848489"/><stop offset="1" stop-color="#414147"/></linearGradient>
 </defs>
 <g class="classic-vario" transform="translate(${X} ${Y}) scale(${s})">
  <path d="M128 301Q157 300 157 270" stroke="#25242a" fill="none" stroke-width="11"/>
  <path d="M152 251h10l1 19h-12z" fill="#2a2b30"/><rect x="147" y="264" width="20" height="17" rx="3" fill="url(#cv-cap)"/>
  <rect x="12" y="79" width="132" height="261" rx="7" fill="url(#cv-shell)" stroke="#201e23"/>
  <path d="M22 104v219m8-218v217M132 103v222" stroke="#dfdce6" stroke-opacity=".12" stroke-width="2"/>
  <rect x="7" y="332" width="142" height="23" rx="5" fill="url(#cv-cap)"/>
  <rect x="8" y="80" width="140" height="18" rx="4" fill="url(#cv-shell)"/>
  <path d="M9 85h138" stroke="#241713" stroke-width="5"/>
  <path d="M9 74V20Q9 4 24 4h108q15 0 15 16v54q-66 13-138 0" fill="url(#cv-cap)" stroke="#222328"/>
  <path d="M14 14Q76 107 142 14Q77 91 14 14" fill="#797982" opacity=".56"/>
  <path d="M1 56V27l8-8v38z" fill="#393a40"/>
  <circle cx="78" cy="24" r="14" fill="url(#cv-cap)" stroke="#202027"/><circle cx="78" cy="23" r="9" fill="#121318" stroke="#656671"/>
  ${[26,117].map(x=>`<g transform="translate(${x} 61)"><rect width="13" height="23" rx="2" fill="#16171b"/><path d="M1 6h11v23H1z" fill="url(#cv-clip)"/><rect x="-2" y="18" width="17" height="4" rx="1" fill="#98989b"/></g>`).join('')}
 </g>${eheimOverlay}</svg>`;
 if(m.type==='filter'){
  const head=H*.32,post=W*.145,bodyH=H-head,latW=W*.54,latX=(W-latW)/2;
  return frame+`<defs>
  <linearGradient id="eh-frame" x2="1" y2="0"><stop stop-color="#22282c"/><stop offset=".22" stop-color="#697277"/><stop offset=".47" stop-color="#434c52"/><stop offset="1" stop-color="#24292d"/></linearGradient>
  <linearGradient id="eh-head" x2=".7" y2="1"><stop stop-color="#697378"/><stop offset=".55" stop-color="#434c50"/><stop offset="1" stop-color="#252d31"/></linearGradient>
  <linearGradient id="eh-body" x2=".9" y2="1"><stop stop-color="${m.small||m.thermo?'#42484a':'#131719'}"/><stop offset=".4" stop-color="${m.small||m.thermo?'#343b3e':'#090b0c'}"/><stop offset="1" stop-color="#1b2022"/></linearGradient>
  <linearGradient id="eh-latch" x2="0" y2="1"><stop stop-color="#d2d9d8"/><stop offset=".55" stop-color="#a0a8ab"/><stop offset="1" stop-color="#697277"/></linearGradient></defs>
  <g class="eheim-body" transform="translate(${X} ${Y})">
  <rect x="0" y="0" width="${fw}" height="${fh}" rx="${W*.10}" fill="url(#eh-frame)" stroke="#1a2022" stroke-width="1.2"/>
  <rect x="${post}" y="${head*.77}" width="${W-2*post}" height="${H-head*.77-post*.55}" rx="${post*.27}" fill="url(#eh-body)" stroke="#15191b" stroke-width="1"/>
  ${m.small?`<path d="M${W*.31} ${head*1.07}V${H-post*.7}M${W*.62} ${head*1.07}V${H-post*.7}M${post} ${head+bodyH*.27}H${W-post}M${post} ${head+bodyH*.54}H${W-post}" stroke="#60666a" stroke-opacity=".36" stroke-width=".9"/>`:`<path d="M${post+4} ${head*1.08}L${W*.57} ${head*1.08}L${W*.31} ${H-post*.7}H${post+4}Z" fill="#fff" opacity=".045"/>`}
  <path d="M${W*.12} ${head*.93}V${H-post*.55}M${W*.88} ${head*.93}V${H-post*.55}" stroke="#929b9f" stroke-opacity=".32" stroke-width="1.2"/>
  <path d="M${W*.1} 0H${W*.9}Q${W} 0 ${W} ${head*.42}V${head*.84}H0V${head*.42}Q0 0 ${W*.1} 0Z" fill="url(#eh-head)" stroke="#293236" stroke-width="1.2"/>
  <path d="M${W*.06} ${head*.43}V${head*.19}Q${W*.08} ${head*.07} ${W*.24} ${head*.07}H${W*.76}Q${W*.94} ${head*.07} ${W*.94} ${head*.3}" stroke="#a1acb1" stroke-opacity=".36" stroke-width="1.1" fill="none"/>
  <rect x="${W*.39}" y="${head*.12}" width="${W*.22}" height="${head*.12}" rx="2" fill="#30373b" stroke="#192225"/>
  <rect x="${W*.42}" y="${head*.36}" width="${W*.16}" height="${head*.12}" rx="1.3" fill="#b94331" stroke="#a13a2c" stroke-width=".6"/>
  <path d="M${W*.44} ${head*.39}h${W*.12}m-${W*.12} 2h${W*.12}" stroke="#eb7665" stroke-width=".6"/>
  ${m.small?`<circle cx="${W*.77}" cy="${head*.30}" r="${W*.055}" fill="#22292c" stroke="#a6afb0" stroke-width="1"/><path d="M${W*.74} ${head*.30}h${W*.06}" stroke="#d0d5d3" stroke-width=".9"/>`:''}
  <path d="M${latX-2} ${head*.54}H${latX+latW+2}V${head*.98}H${latX-2}Z" fill="#13181b"/>
  <path d="M${latX} ${head*.55}H${latX+latW}V${head*.9}Q${latX+latW} ${head*.98} ${W/2} ${head*.99}Q${latX} ${head*.98} ${latX} ${head*.9}Z" fill="url(#eh-latch)" stroke="#858d91" stroke-width=".7"/>
  <path d="M${W*.39} ${head*.9}Q${W*.5} ${head*.865} ${W*.61} ${head*.9}" fill="none" stroke="#5b6264" stroke-width="1.5"/>
  <path d="M${post+2} ${H-post*.58}H${W-post-2}" stroke="#8e9699" stroke-opacity=".34"/>
  <rect x="${W*.09}" y="${H*.55}" width="2.8" height="7" rx=".45" fill="#22292d"/><rect x="${W*.89}" y="${H*.55}" width="2.8" height="7" rx=".45" fill="#22292d"/>
  ${m.thermo?`<rect x="${W*.31}" y="${H-post*.58}" width="${W*.39}" height="${post*.36}" rx=".8" fill="#52656c" stroke="#20292e"/><rect x="${W*.38}" y="${H-post*.48}" width="${W*.12}" height="${post*.17}" rx=".7" fill="#22292d"/><rect x="${W*.56}" y="${H-post*.48}" width="${W*.07}" height="${post*.17}" rx=".6" fill="#9b392f"/>`:''}
  <text x="${W/2}" y="${head*.31}" font-family="system-ui" font-weight="700" font-size="${W*.072}" text-anchor="middle" fill="#df5b4d">EHEIM</text>
  </g>${eheimOverlay}</svg>`;
 }
};
const eheimCSS=`
:host{display:block}:host{height:100%}.eheim-card{height:100%;box-sizing:border-box;padding:12px;overflow:hidden;--eh-state:#9da3a9}
.eheim-card .title{font-weight:600;overflow-wrap:anywhere;margin:0 4px 5px}
.eheim-card .eheim-art{display:block;width:100%;max-width:calc(235px * var(--illus-scale,1));height:auto;margin:auto;overflow:visible}
.eheim-card .eheim-label{text-align:center;font-weight:600;overflow-wrap:anywhere;margin:3px 0 6px}
.eheim-card .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:8px}
.eheim-card .stat{min-width:0;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:7px 4px;text-align:center}
.eheim-card .stat .v{font-weight:650;overflow-wrap:anywhere}.eheim-card .stat .l{font-size:.72em;opacity:.7;overflow-wrap:anywhere}
.eheim-card[data-state="on"]{--eh-state:#3ca9e7}
.eheim-card .eheim-pulse{transform-box:fill-box;transform-origin:center;opacity:0}
.eheim-card[data-state="on"] .eheim-pulse{animation:eheim-pulse 1.8s ease-out infinite}
@keyframes eheim-pulse{from{transform:scale(.55);opacity:.9}to{transform:scale(1.6);opacity:0}}
.eheim-card[data-motion="off"] .eheim-pulse{animation:none!important;opacity:0}
@media(prefers-reduced-motion:reduce){.eheim-card .eheim-pulse{animation:none!important;opacity:0}}
`;
