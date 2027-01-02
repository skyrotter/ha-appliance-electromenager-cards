/* ================================================================== */
/* appliance-aquarium-card.js                                       */
/* ================================================================== */
(() => {
"use strict";
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
const define = (tag, cls) => { if (!(window.__acHasReal||customElements.get.bind(customElements))(tag)) (window.__acDefine||customElements.define.bind(customElements))(tag, cls); };
window.customCards = window.customCards || [];
/* appliance-aquarium-card — carte Lovelace aquarium animé (puissance, kWh, température, coût)
 * type: custom:appliance-aquarium-card
 */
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
const I18N_AQUARIUM = {"en":{"on":"On","off":"Off","eheim_speed":"Actual pump speed","eheim_service":"Time until service","power":"Power","energy":"Energy","temp":"Water","cost":"Cost","name":"Aquarium","alert":"Temperature out of range","unavailable":"Unavailable"},"cs":{"on":"On","off":"Vypnuto","eheim_speed":"Skutečná rychlost čerpadla","eheim_service":"Čas do údržby","power":"Výkon","energy":"Energie","temp":"Voda","cost":"Cena","name":"Akvárium","alert":"Teplota mimo rozsah","unavailable":"Nedostupné"},"da":{"on":"On","off":"Slukket","eheim_speed":"Faktisk pumpehastighed","eheim_service":"Tid til service","power":"Effekt","energy":"Energi","temp":"Vand","cost":"Pris","name":"Akvarium","alert":"Temperatur uden for området","unavailable":"Utilgængelig"},"de":{"on":"An","off":"Aus","eheim_speed":"Tatsächliche Pumpendrehzahl","eheim_service":"Zeit bis zur Wartung","power":"Leistung","energy":"Energie","temp":"Wasser","cost":"Kosten","name":"Aquarium","alert":"Temperatur außerhalb des Bereichs","unavailable":"Nicht verfügbar"},"es":{"on":"Marcha","off":"Apagado","eheim_speed":"Velocidad real de la bomba","eheim_service":"Tiempo hasta mantenimiento","power":"Potencia","energy":"Energía","temp":"Agua","cost":"Coste","name":"Acuario","alert":"Temperatura fuera de rango","unavailable":"No disponible"},"fr":{"on":"Marche","off":"Éteint","eheim_speed":"Vitesse réelle de la pompe","eheim_service":"Temps avant entretien","power":"Puissance","energy":"Énergie","temp":"Eau","cost":"Coût","name":"Aquarium","alert":"Température hors plage","unavailable":"Indisponible"},"hu":{"on":"On","off":"Ki","eheim_speed":"Tényleges szivattyúsebesség","eheim_service":"Karbantartásig hátralévő idő","power":"Teljesítmény","energy":"Energia","temp":"Víz","cost":"Költség","name":"Akvárium","alert":"Hőmérséklet a tartományon kívül","unavailable":"Nem elérhető"},"it":{"on":"Acceso","off":"Spento","eheim_speed":"Velocità effettiva pompa","eheim_service":"Tempo alla manutenzione","power":"Potenza","energy":"Energia","temp":"Acqua","cost":"Costo","name":"Acquario","alert":"Temperatura fuori intervallo","unavailable":"Non disponibile"},"nb":{"on":"On","off":"Av","eheim_speed":"Faktisk pumpehastighet","eheim_service":"Tid til service","power":"Effekt","energy":"Energi","temp":"Vann","cost":"Kostnad","name":"Akvarium","alert":"Temperatur utenfor område","unavailable":"Utilgjengelig"},"nl":{"on":"Aan","off":"Uit","eheim_speed":"Werkelijke pompsnelheid","eheim_service":"Tijd tot onderhoud","power":"Vermogen","energy":"Energie","temp":"Water","cost":"Kost","name":"Aquarium","alert":"Temperatuur buiten bereik","unavailable":"Niet beschikbaar"},"pl":{"on":"On","off":"Wył.","eheim_speed":"Rzeczywista prędkość pompy","eheim_service":"Czas do serwisu","power":"Moc","energy":"Energia","temp":"Woda","cost":"Koszt","name":"Akwarium","alert":"Temperatura poza zakresem","unavailable":"Niedostępny"},"pt-BR":{"on":"Ligado","off":"Desligado","eheim_speed":"Velocidade real da bomba","eheim_service":"Tempo até manutenção","power":"Potência","energy":"Energia","temp":"Água","cost":"Custo","name":"Aquário","alert":"Temperatura fora do intervalo","unavailable":"Indisponível"},"pt-PT":{"on":"Ligado","off":"Desligado","eheim_speed":"Velocidade real da bomba","eheim_service":"Tempo até manutenção","power":"Potência","energy":"Energia","temp":"Água","cost":"Custo","name":"Aquário","alert":"Temperatura fora do intervalo","unavailable":"Indisponível"},"ro":{"on":"On","off":"Oprit","eheim_speed":"Viteză reală pompă","eheim_service":"Timp până la service","power":"Putere","energy":"Energie","temp":"Apă","cost":"Cost","name":"Acvariu","alert":"Temperatură în afara intervalului","unavailable":"Indisponibil"},"ru":{"on":"On","off":"Выкл.","eheim_speed":"Фактическая скорость насоса","eheim_service":"Время до обслуживания","power":"Мощность","energy":"Энергия","temp":"Вода","cost":"Стоимость","name":"Аквариум","alert":"Температура вне диапазона","unavailable":"Недоступно"},"sr":{"on":"Укључено","off":"Искључено","eheim_speed":"Стварна брзина пумпе","eheim_service":"Време до сервиса","power":"Снага","energy":"Енергија","temp":"Вода","cost":"Трошак","name":"Акваријум","alert":"Температура ван опсега","unavailable":"Недоступно"},"sr-Latn":{"on":"Uključeno","off":"Isključeno","eheim_speed":"Stvarna brzina pumpe","eheim_service":"Vreme do servisa","power":"Snaga","energy":"Energija","temp":"Voda","cost":"Trošak","name":"Akvarijum","alert":"Temperatura van opsega","unavailable":"Nedostupno"},"sv":{"on":"På","off":"Av","eheim_speed":"Faktisk pumphastighet","eheim_service":"Tid till service","power":"Effekt","energy":"Energi","temp":"Vatten","cost":"Kostnad","name":"Akvarium","alert":"Temperatur utanför intervallet","unavailable":"Otillgänglig"},"tr":{"on":"Açık","off":"Kapalı","eheim_speed":"Gerçek pompa hızı","eheim_service":"Bakıma kalan süre","power":"Güç","energy":"Enerji","temp":"Su","cost":"Maliyet","name":"Akvaryum","alert":"Sıcaklık aralık dışında","unavailable":"Kullanılamıyor"},"uk":{"on":"Увімк.","off":"Вимк.","eheim_speed":"Фактична швидкість насоса","eheim_service":"Час до обслуговування","power":"Потужність","energy":"Енергія","temp":"Вода","cost":"Вартість","name":"Акваріум","alert":"Температура поза межами норми","unavailable":"Недоступно"}};
// Home Assistant language, used when `language` option is not explicitly set
const lang = (h, cfg) => window.applianceLang(I18N_AQUARIUM, cfg, h);

class ApplianceAquariumCard extends HTMLElement {
  // option `device` (see core/device.js)
  static get deviceRules() {
    return {
      _: 'power energy cost temperature', entity_light: 'light+one',
    };
  }
  static getStubConfig(hass) {
    const tc = window.applianceTemp(hass);
    // entités dont le nom évoque un aquarium (aperçu du sélecteur de cartes), sinon vide
    const S = (hass && hass.states) || {}, ids = Object.keys(S).filter((i) => /aqua/i.test(i));
    const dc = (i) => (S[i].attributes || {}).device_class;
    const find = (dom, d) => ids.find((i) => i.startsWith(dom) && (!d || dc(i) === d)) || '';
    return { entity_power: find('sensor.', 'power'), entity_energy: find('sensor.', 'energy'), entity_temperature: find('sensor.', 'temperature'),
      entity_light: find('light.') || find('switch.'), temp_min: tc.c(24), temp_max: tc.c(27), price_per_kwh: 0.2 };
  }

  // Éditeur visuel HA
  static getConfigForm() {
    const tc = window.applianceTemp(), tr = tc.range(0, 40);
    return {
      schema: [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(),
        { name: 'extra_tiles', selector: { object: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{value:'',label:window.applianceEditorLabel('bulb_model_drawing')},...Object.entries(EHEIM_MODELS).map(([value,m])=>({value,label:m.label}))] } } },
        { name: 'entity_eheim_pump', selector: { entity: {domain:'switch'} } },
        { name: 'entity_eheim_speed', selector: { entity: {domain:'sensor'} } },
        { name: 'entity_eheim_service', selector: { entity: {domain:'sensor',device_class:'duration'} } },
        { name: 'entity_power', selector: { entity: { domain: 'sensor', device_class: 'power' } } },
        { name: 'entity_energy', selector: { entity: { domain: 'sensor', device_class: 'energy' } } },
        { name: 'entity_temperature', selector: { entity: { domain: 'sensor', device_class: 'temperature' } } },
        { name: 'entity_light', selector: { entity: { domain: ['light', 'switch', 'input_boolean'] } } },
        { name: 'entity_cost', selector: { entity: { domain: 'sensor' } } },
        { name: 'price_per_kwh', selector: { text: {} } },
        { type: 'grid', name: '', schema: [
          { name: 'temp_min', selector: { number: { ...tr, step: 0.5, mode: 'box', unit_of_measurement: tc.unit } } },
          { name: 'temp_max', selector: { number: { ...tr, step: 0.5, mode: 'box', unit_of_measurement: tc.unit } } },
        ] },
        window.applianceTempField,
        { type: 'grid', name: '', schema: [
          { name: 'show_power', selector: { boolean: {} }, default: true },
          { name: 'show_energy', selector: { boolean: {} }, default: true },
          { name: 'show_temperature', selector: { boolean: {} }, default: true },
          { name: 'show_cost', selector: { boolean: {} }, default: true },
          { name: 'animations', selector: { boolean: {} }, default: true },
        ] },
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(I18N_AQUARIUM),
      ],
      computeHelper: (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help') : undefined),
      computeLabel: (s) => window.applianceEditorLabel(s.name),
    };
  }

  setConfig(config) {
    if (window.applianceSize) window.applianceSize(this, config);
    this._config = {
      show_power: true, show_energy: true, show_temperature: true, show_cost: true,
      price_per_kwh: 0.2, max_power: 200,
      ...config,
    };
    if(eheimModel(this._config)){
      this._config.extra_controls=[];
      this._config.extra_tiles=[];
      for(const key of Object.keys(this._config))if(key.endsWith('_action'))delete this._config[key];
    }
    this._built = false;
    this._build();
  }

  set hass(hass) {
    // Sans `language` dans la config, on suit la langue de Home Assistant (reconstruit si elle change)
    const l = this._config && lang(hass, this._config);
    if (l && l !== this._lng) { this._lng = l; this._hass = hass; this._built = false; this._build(); }
   
    this._hass = hass;
    if (window.applianceChanged(this, hass, this._config)) this._update();
  }

  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

  _t(k) { return (I18N_AQUARIUM[lang(this._hass, this._config)] || I18N_AQUARIUM.en)[k] ?? I18N_AQUARIUM.en[k] ?? k; }
  // libellé perso (option labels) sinon traduction
  _l(k) { const L = this._config && this._config.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }

  _build() {
    if(eheimModel(this._config))return this._buildEheim();
    const c = this._config;
    // Poisson tourné vers la droite (tête à x=34), flip automatique au retour
    const fish = (top, dur, delay, body, fin, scale, stripes) => `
      <g class="fish" style="--top:${top}px;--dur:${dur}s;--delay:${delay}s;--s:${scale}">
        <g style="transform:scale(${scale})">
          <path class="tail" d="M2 0 L-12 -9 L-9 0 L-12 9 Z" fill="${fin}"/>
          <path d="M0 0 C8 -10 26 -10 34 0 C26 10 8 10 0 0 Z" fill="${body}"/>
          <path d="M14 -8 L22 -14 L26 -7 Z" fill="${fin}"/>
          ${stripes ? '<path d="M10 -8 L12 8 M18 -9 L20 9 M26 -6 L27 6" stroke="#111" stroke-width="2.4" fill="none"/>' : ''}
          <circle cx="28" cy="-2" r="2" fill="#fff"/><circle cx="28.6" cy="-2" r="1" fill="#111"/>
        </g>
      </g>`;
    const bubbles = Array.from({ length: 10 }, (_, i) =>
      `<circle class="bubble" cx="${262 + (i % 4) * 5}" cy="140" r="${1.5 + (i % 3)}" style="--d:${3 + (i % 4)}s;--dl:${(i * 0.6) % 3}s"/>`).join('');
    const blade = (x, h, w, col, d, pd) => `<path class="plant" d="M${x} 146 q ${-w} ${-h / 3} 0 ${-h / 2} q ${w} ${-h / 3} 0 ${-h / 2}" stroke="${col}" style="--pd:${pd}s;transform-origin:${x}px 146px;stroke-width:${d}"/>`;
    const plants = [
      blade(30, 95, 8, '#3fbf4a', 6, 4), blade(42, 110, -9, '#58d65a', 5, 5), blade(54, 80, 7, '#35a842', 5, 6),
      blade(78, 100, 9, '#6be06a', 4, 5), blade(90, 85, -7, '#3fbf4a', 4, 4), blade(100, 70, 6, '#7ae27a', 4, 6),
      blade(195, 105, 8, '#4cc94c', 8, 4), blade(210, 85, -9, '#37ae3f', 7, 5), blade(280, 95, 7, '#4cc94c', 5, 5),
    ].join('');
    const feathers = [[135, 105], [148, 120], [160, 95], [170, 110]].map(([x, h], i) =>
      `<path class="plant" d="M${x} 146 C ${x - 10} ${146 - h / 2}, ${x + 10} ${146 - h / 1.5}, ${x} ${146 - h}" stroke="#c0789a" style="--pd:${5 + i}s;transform-origin:${x}px 146px;stroke-width:12;opacity:.85"/>`).join('');
    const urchin = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2; return `<line x1="232" y1="136" x2="${232 + Math.cos(a) * 13}" y2="${136 + Math.sin(a) * 11}"/>`; }).join('');
    const speckles = Array.from({ length: 40 }, (_, i) => `<circle cx="${14 + (i * 37) % 292}" cy="${150 + (i * 13) % 12}" r="1" fill="#6f86d6" opacity=".6"/>`).join('');

    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
    <style>
      :host { display:block; }:host{height:100%} ha-card{height:100%;box-sizing:border-box}
      ha-card { padding:12px; overflow:hidden; }
      .title { font-weight:600; font-size:1.05em; margin:0 4px 8px; display:flex; justify-content:space-between; align-items:center; }
      .badge { font-size:.75em; color:#fff; background:#e53935; border-radius:10px; padding:2px 8px; display:none; animation:blink 1s infinite; }
      .alert .badge { display:inline-block; }
      svg { width:100%; max-width:calc(100% * var(--illus-scale,1)); margin-left:auto; margin-right:auto; height:auto; display:block; border-radius:10px; transform:scale(0.8); transform-origin:top center; }
      .tint { fill:var(--water, #2a8fd6); opacity:.45; transition:fill 1.5s; }
      .night-overlay { fill:#050b24; opacity:0; transition:opacity 1.2s; }
      .night .night-overlay { opacity:.6; }
      .lamp-glow { fill:#bfe6ff; opacity:0; transition:opacity 1s; }
      .lit .lamp-glow { opacity:.22; } .lit .lamp-led { fill:#e8f6ff; } .lamp-led { fill:#444; }
      .plant { fill:none; stroke-linecap:round; animation:sway var(--pd) ease-in-out infinite alternate; }
      .bubble { fill:rgba(255,255,255,.35); stroke:rgba(255,255,255,.85); stroke-width:.6;
        animation:rise calc(var(--d) / var(--speed,1)) linear infinite; animation-delay:var(--dl); }
      .fish { animation:swim var(--dur) linear infinite; animation-delay:var(--delay); }
      .tail { transform-origin:2px 0; animation:wag calc(.5s / var(--speed,1)) ease-in-out infinite alternate; }
      .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(70px,1fr)); gap:8px; margin-top:10px; }
      .stat { text-align:center; display:flex; flex-direction:column; background:var(--ac-tile-bg, rgba(127,127,127,.09)); border-radius:10px; padding:6px 4px; }
      :host([tile-order="name"]) .stat { flex-direction:column-reverse; }
      .stat.link { cursor:pointer; } .stat.link:hover { background:rgba(127,127,127,.2); }
      svg { cursor:pointer; }
      .stat .v { font-weight:700; font-size:1.05em; } .stat .l { font-size:.7em; opacity:.65; text-transform:uppercase; letter-spacing:.04em; }
      .alert .stat.t .v { color:#e53935; animation:blink 1s infinite; }
      @keyframes rise { from { transform:translateY(0); opacity:.9 } to { transform:translateY(-105px); opacity:0 } }
      @keyframes sway { from { transform:rotate(-4deg) } to { transform:rotate(4deg) } }
      /* aller vers la droite, demi-tour, retour vers la gauche */
      @keyframes swim {
        0% { transform:translate(0px,var(--top)) scaleX(1) } 49.9% { transform:translate(290px,var(--top)) scaleX(1) }
        50% { transform:translate(290px,var(--top)) scaleX(-1) } 99.9% { transform:translate(0px,var(--top)) scaleX(-1) }
        100% { transform:translate(0px,var(--top)) scaleX(1) } }
      @keyframes wag { from { transform:scaleY(.7) } to { transform:scaleY(1.2) } }
      @keyframes blink { 50% { opacity:.35 } }
    </style>
    <ha-card>
      <div class="title"><span id="name">${esc(c.name || this._t('name'))}</span><span class="badge" id="badge">${this._t('alert')}</span></div>
      <svg viewBox="0 0 320 200" id="tank">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d8cf0"/><stop offset="1" stop-color="#0b4fb8"/></linearGradient>
          <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98534"/><stop offset="1" stop-color="#b8661e"/></linearGradient>
          <clipPath id="glass"><rect x="10" y="24" width="300" height="140"/></clipPath>
        </defs>
        <rect width="320" height="200" fill="#efe6dc"/>
        <rect x="4" y="170" width="312" height="30" fill="url(#wood)"/><line x1="160" y1="172" x2="160" y2="200" stroke="#8a4a14" stroke-width="1.5"/>
        <rect x="10" y="24" width="300" height="140" fill="url(#bg)"/>
        <g clip-path="url(#glass)">
          <rect class="tint" x="10" y="24" width="300" height="140"/>
          <rect x="10" y="24" width="300" height="5" fill="rgba(255,255,255,.35)"/>
          <rect x="108" y="28" width="9" height="115" fill="#10244a" opacity=".85"/>
          ${plants}${feathers}
          <g stroke="#c62828" stroke-width="1.6" stroke-linecap="round">${urchin}</g><circle cx="232" cy="136" r="5" fill="#b71c1c"/>
          <polygon points="95,146 112,120 140,112 160,128 165,146" fill="#555a60"/><polygon points="112,120 140,112 130,128" fill="#6b7076"/>
          <polygon points="180,146 190,124 215,118 228,146" fill="#4a4e54"/><polygon points="270,146 280,128 300,126 306,146" fill="#5a5f66"/>
          <polygon points="45,150 55,140 80,138 90,150" fill="#6a6f76"/>
          <ellipse cx="82" cy="130" rx="9" ry="7" fill="#e8e8e8"/><ellipse cx="128" cy="144" rx="8" ry="5" fill="#dcdcdc"/>
          <circle cx="205" cy="146" r="6" fill="#4caf50"/><circle cx="222" cy="148" r="5" fill="#5cc45c"/><circle cx="244" cy="147" r="6" fill="#4caf50"/><circle cx="258" cy="148" r="5" fill="#5cc45c"/>
          <rect x="10" y="148" width="300" height="16" fill="#12245e"/>${speckles}
          <g>${bubbles}</g>
          ${fish(40, 16, 0, '#ff9a2e', '#ff7a00', 1, false)}
          ${fish(65, 22, -9, '#ffb62e', '#ff9a00', 0.9, false)}
          ${fish(85, 19, -4, '#d8dce6', '#555', 1.05, true)}
          ${fish(105, 25, -14, '#e8c86a', '#c9a227', 0.8, true)}
          ${fish(55, 28, -20, '#ff4d4d', '#d32f2f', 0.7, false)}
          ${fish(120, 21, -6, '#ffc233', '#ff9a00', 0.95, false)}
          <rect class="night-overlay" x="10" y="24" width="300" height="140"/>
          <polygon class="lamp-glow" points="70,24 250,24 305,164 15,164"/>
        </g>
        <rect x="6" y="14" width="308" height="11" fill="#111"/><rect x="6" y="162" width="308" height="8" fill="#111"/>
        <rect x="8" y="24" width="3" height="140" fill="rgba(180,220,255,.5)"/><rect x="309" y="24" width="3" height="140" fill="rgba(180,220,255,.5)"/>
        <rect x="75" y="2" width="170" height="12" rx="3" fill="#1c1c1c"/><rect class="lamp-led" x="82" y="9" width="156" height="3" rx="1.5"/>
      </svg>
      <div class="stats" id="stats" data-xt="stat"></div>
    </ha-card>`;
    const root = this.shadowRoot;
    root.getElementById('stats').addEventListener('click', (e) => { const t = e.target.closest('[data-e]'); if (t) this._more(t.dataset.e); });
    root.getElementById('stats').addEventListener('keydown', (e) => { const t = e.target.closest('[data-e]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this._more(t.dataset.e); } });
    window.applianceBindIllus(this, root.querySelector('svg'), () => { const c2 = this._config; this._more(c2.entity_light || c2.entity_temperature || c2.entity_power); });
    this._built = true;
  }

  // fiche de l'entité (more-info de Home Assistant)
  _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

  _num(id) {
    if (!id || !this._hass) return null;
    const s = this._hass.states[id];
    if (!s || s.state === 'unavailable' || s.state === 'unknown') return null;
    const n = parseFloat(s.state);
    return Number.isFinite(n) ? n : null;
  }

  // puissance en W (capteur en W, kW ou MW converti)
  _w(id) {
    const s = id && this._hass && this._hass.states[id];
    if (!s || s.state === 'unavailable' || s.state === 'unknown') return null;
    const n = window.applianceWatts ? window.applianceWatts(s) : parseFloat(s.state);
    return Number.isFinite(n) ? n : null;
  }

  // énergie en kWh (capteur en Wh, kWh ou MWh converti)
  _kwh(id) {
    const n = this._num(id); if (n === null) return null;
    const u = String((this._hass.states[id].attributes || {}).unit_of_measurement || '').trim();
    return /^wh$/i.test(u) ? n / 1000 : u === 'MWh' ? n * 1000 : n;
  }

  _cur() { return window.applianceCurrency(this._config, this._hass); }

  _buildEheim(){
    const c=this._config,m=eheimModel(c);
    if(!this.shadowRoot)this.attachShadow({mode:'open'});
    this.shadowRoot.innerHTML=`<style>${eheimCSS}</style><ha-card class="eheim-card" data-state="unavailable" data-motion="${c.animations===false?'off':'on'}"><div class="title">${esc(c.name||m.label)}</div>${eheimFront(m)}<div class="eheim-label" id="eheim-state"></div><div class="stats" id="stats"></div></ha-card>`;
    this._built=true;this._updateEheim();
  }
  _updateEheim(){
    const c=this._config,h=this._hass,m=eheimModel(c),root=this.shadowRoot,r=eheimRead(m,c,h),card=root.querySelector('.eheim-card');
    card.dataset.state=r.state;
    root.getElementById('eheim-state').textContent=this._l(r.state);
    const data=[],add=(k,v)=>data.push([this._l(k),v?`${v.n.toLocaleString(window.applianceLocale(c,h),{maximumFractionDigits:2})} ${v.u}`:'—']);
    if(m.type==='filter'){if(c.entity_eheim_speed)add('eheim_speed',r.speed);if(c.entity_eheim_service)add('eheim_service',r.service);}
    root.getElementById('stats').innerHTML=data.map(([l,v])=>`<div class="stat"><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');
  }
  _update() {
    if (!this._built || !this._hass) return;
    if(eheimModel(this._config))return this._updateEheim();
    const c = this._config, root = this.shadowRoot;
    const power = this._w(c.entity_power), energy = this._kwh(c.entity_energy);
    // température dans l'unité d'affichage (°C / °F) ; seuils par défaut 24-27 °C convertis
    const tc = window.applianceTemp(this._hass, c), temp = tc.conv(this._num(c.entity_temperature), this._hass.states[c.entity_temperature]);
    const tMin = c.temp_min ?? tc.c(24), tMax = c.temp_max ?? tc.c(27);
    let cost = this._num(c.entity_cost);
    if (cost === null && energy !== null && c.price_per_kwh && Number.isFinite(window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_energy))) cost = energy * window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_energy);

    // Vitesse des bulles/queues liée à la puissance (0.5× à 3×)
    const ratio = power === null ? 0 : Math.min(power / (c.max_power || 200), 1);
    root.querySelector('svg').style.setProperty('--speed', (0.5 + ratio * 2.5).toFixed(2));

    // Couleur de l'eau selon la température : froid=bleu, idéal=turquoise, chaud=orange/rouge
    let water = '#2a8fd6', alert = false;
    if (temp !== null) {
      if (temp < tMin) { water = '#1e5fb5'; alert = true; }
      else if (temp > tMax) { water = temp > tMax + tc.d(3) ? '#d64a2a' : '#d6962a'; alert = true; }
      else water = '#2ab5c4';
    }
    root.querySelector('svg').style.setProperty('--water', water);
    root.querySelector('ha-card').classList.toggle('alert', alert);

    // Éclairage jour/nuit
    const lightState = c.entity_light && this._hass.states[c.entity_light];
    const lit = lightState ? lightState.state === 'on' : true;
    const tank = root.getElementById('tank');
    tank.classList.toggle('lit', lit);
    tank.classList.toggle('night', !lit);

    const fmt = (v, d, u) => v === null ? '—' : `${v.toFixed(d)} ${u}`;
    const items = [];
    if (c.show_power) items.push(['p', this._l('power'), fmt(power, 0, 'W'), c.entity_power]);
    if (c.show_energy) items.push(['e', this._l('energy'), fmt(energy, 2, 'kWh'), c.entity_energy]);
    if (c.show_temperature) items.push(['t', this._l('temp'), fmt(temp, 1, tc.unit), c.entity_temperature]);
    if (c.show_cost) items.push(['c', this._l('cost'), fmt(cost, 2, this._cur()), c.entity_cost || c.entity_energy]);
    root.getElementById('stats').innerHTML = items.map(([k, l, v, id]) =>
      `<div class="stat ${k}${id ? ' link' : ''}"${id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : ''}><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');
  }
}

define('appliance-aquarium-card', ApplianceAquariumCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'appliance-aquarium-card', name: 'Appliance – Aquarium', names: Object.fromEntries(Object.keys(I18N_AQUARIUM).map((l) => [l, I18N_AQUARIUM[l].name])), description: 'Aquarium animé : puissance, kWh, température, coût', preview: true });
})();
