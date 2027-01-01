/* Carte « Qualité de l'air » — custom:appliance-air-quality-card
 * Moniteur de qualité de l'air : CO₂, particules (PM0.3 à PM10), COV / TVOC, NOx, formaldéhyde, gaz (CO, NO₂, O₃, propane, O₂), radon, humidité, température,
 * pression, bruit, luminosité (tout est facultatif).
 *   - Indicateur central : un visage dans un anneau qui passe de « Bon » à « Mauvais » selon le pire polluant (CO₂, PM, COV, NOx, gaz, radon…) ;
 *     l'humidité, la température, la pression, le bruit, la luminosité et l'O₂ ne comptent pas dans l'indicateur. Particules en suspension qui s'agitent quand l'air se dégrade,
 *     étincelles quand il est bon.
 *   - Une tuile par mesure : valeur colorée selon des seuils, mini-courbe 24 h.
 *   - Courbe 24 h de la mesure choisie (un clic sur une tuile), avec les bandes de seuils colorées et une infobulle au survol.
 * L'historique vient du recorder de Home Assistant (history/history_during_period), complété par les valeurs vues en direct.
 */
(() => {
  const TAG = 'appliance-air-quality-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n air_quality*/{};

  /*@part unifi-sense*/
  /*@part inkbird*/
  const NF_CACHE = new Map();
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // mesures : clé de config, icône, seuils [bon → moyen, moyen → médiocre, médiocre → mauvais] ; comfort = plages de confort [bon min, bon max, moyen min, moyen max]
  // d = décimales affichées ; cm = marge (hors plage de confort) au-delà de laquelle le niveau passe à « mauvais »
  const METRICS = {
    co2: { opt: 'entity_co2', icon: 'mdi:molecule-co2', unit: 'ppm', th: [800, 1000, 1500], poll: true, d: 0 },
    pm03: { opt: 'entity_pm03', icon: 'mdi:dots-hexagon', unit: '#/cm³', th: [500, 1500, 3000], poll: true, d: 0 },
    pm1: { opt: 'entity_pm1', icon: 'mdi:blur-linear', unit: 'µg/m³', th: [10, 25, 40], poll: true },
    pm25: { opt: 'entity_pm25', icon: 'mdi:blur', unit: 'µg/m³', th: [12, 35, 55], poll: true },
    pm4: { opt: 'entity_pm4', icon: 'mdi:grain', unit: 'µg/m³', th: [15, 40, 75], poll: true },
    pm10: { opt: 'entity_pm10', icon: 'mdi:grain', unit: 'µg/m³', th: [20, 50, 100], poll: true },
    voc: { opt: 'entity_voc', icon: 'mdi:air-filter', unit: 'ppb', th: [220, 660, 2200], poll: true, d: 0 },
    nox: { opt: 'entity_nox', icon: 'mdi:molecule', unit: 'index', th: [20, 150, 300], poll: true, d: 0 },
    hcho: { opt: 'entity_hcho', icon: 'mdi:flask-outline', unit: 'µg/m³', th: [30, 60, 100], poll: true },
    co: { opt: 'entity_co', icon: 'mdi:molecule-co', unit: 'ppm', th: [9, 25, 50], poll: true },
    no2: { opt: 'entity_no2', icon: 'mdi:smog', unit: 'µg/m³', th: [40, 100, 200], poll: true },
    o3: { opt: 'entity_o3', icon: 'mdi:weather-hazy', unit: 'µg/m³', th: [60, 100, 180], poll: true },
    radon: { opt: 'entity_radon', icon: 'mdi:radioactive', unit: 'Bq/m³', th: [100, 150, 300], poll: true, d: 0 },
    radon_long_term: { opt: 'entity_radon_long_term', icon: 'mdi:radioactive', unit: 'Bq/m³', th: [100, 150, 300], poll: true, d: 0 },
    propane: { opt: 'entity_propane', icon: 'mdi:gas-cylinder', unit: '%LEL', th: [5, 10, 20], poll: true },
    o2: { opt: 'entity_o2', icon: 'mdi:gas-mask', unit: '%', comfort: [19.5, 23.5, 18, 25], cm: 2 },
    humidity: { opt: 'entity_humidity', icon: 'mdi:water-percent', unit: '%', comfort: [40, 60, 30, 70] },
    temperature: { opt: 'entity_temperature', icon: 'mdi:thermometer', unit: '°C', comfort: [19, 24, 17, 26] },
    pressure: { opt: 'entity_pressure', icon: 'mdi:gauge', unit: 'hPa', comfort: [1000, 1026, 985, 1040], cm: 30, d: 0 },
    noise: { opt: 'entity_noise', icon: 'mdi:volume-high', unit: 'dB', th: [45, 65, 80], d: 0 },
    illuminance: { opt: 'entity_illuminance', icon: 'mdi:brightness-6', unit: 'lx', d: 0 },
  };
  const ORDER = ['co2', 'pm03', 'pm1', 'pm25', 'pm4', 'pm10', 'voc', 'nox', 'hcho', 'co', 'no2', 'o3', 'radon', 'radon_long_term', 'propane', 'o2', 'humidity', 'temperature', 'pressure', 'noise', 'illuminance'];
  // seuils exprimés dans l'unité par défaut ci-dessus : facteur à appliquer quand l'entité utilise une autre unité (début de l'unité, en minuscules)
  const UCONV = { co: { ppb: 1000 }, no2: { ppb: 1 / 1.88 }, o3: { ppb: 1 / 1.96 }, radon: { 'pci': 1 / 37 }, radon_long_term: { 'pci': 1 / 37 }, propane: { ppm: 210 } };
  // pression : facteur vers l'hPa selon l'unité de l'entité
  const PFAC = { hpa: 1, mbar: 1, kpa: 10, pa: 0.01, inhg: 33.8639, mmhg: 1.33322 };
  const dec = (k, v) => (k === 'pressure' && v < 200 ? 2 : (METRICS[k] && METRICS[k].d) ?? 1); // pression en inHg : 2 décimales
  const AIR = {
    snzb_02ul:'SNZB-02UL', snzb_02m:'SNZB-02M', snzb_02b:'SNZB-02B', snzb_02dr2:'SNZB-02DR2',
    snzb_02ld:'SNZB-02LD', snzb_02p:'SNZB-02P', snzb_02d:'SNZB-02D', snzb_02wd:'SNZB-02WD',
    sawf_07p:'SAWF-07P', sawf_08p:'SAWF-08P'
  };
  const airModel = m => Object.hasOwn(AIR,m);
  const airMetrics = m => ['temperature', ...(m==='snzb_02ld'?[]:['humidity']),
    ...(m==='snzb_02m'?['pressure']:m==='sawf_07p'?['pm25','pm10']:m==='sawf_08p'?['co2']:[])];
  function reading(k,id,s) {
    if(s?.attributes?.assumed_state)return NaN;
    const raw=String(s?.state??'').trim(), u=s?.attributes?.unit_of_measurement, dc=s?.attributes?.device_class;
    const units={temperature:['°C','°F'],humidity:['%'],pressure:['Pa','kPa','hPa','mbar','inHg'],co2:['ppm'],pm25:['µg/m³','μg/m³'],pm10:['µg/m³','μg/m³']};
    const classes={pressure:['pressure','atmospheric_pressure'],co2:['carbon_dioxide']};
    if (!/^sensor\.[a-z0-9_]+$/.test(id) || !units[k]?.includes(u) || (dc && !(classes[k]||[k]).includes(dc))
        || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)) return NaN;
    const v=Number(raw);
    return Number.isFinite(v) && (k==='temperature' || v>=0) && (k!=='humidity'||v<=100) ? v : NaN;
  }
  function airFace(m,view) {
    const side=view==='side', probe=m==='snzb_02ld', waterproof=m==='snzb_02wd', wide=m==='snzb_02ul';
    const pm=m==='sawf_07p', monitor=pm||m==='sawf_08p', disc=m==='snzb_02m'||m==='snzb_02p', slim=m==='snzb_02b';
    const tall=m==='snzb_02dr2', x=probe?82:100, y=waterproof?89:probe?70:77;
    const [w,h,r]=wide?[184,91,29]:monitor?[96,144,6]:slim?[58,133,10]:disc?[132,132,66]:tall?[101,140,7]:probe||waterproof?[104,104,23]:[126,133,25];
    const box=(dx,dy,fill,stroke)=>`<rect x="${-w/2+dx}" y="${-h/2+dy}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".7"/>`;
    const lcd=(a,b,c)=>`<rect x="${-a/2-1.5}" y="${-b/2-1.5}" width="${a+3}" height="${b+3}" rx="${c+1}" fill="url(#snRim)"/>
      <rect x="${-a/2}" y="${-b/2}" width="${a}" height="${b}" rx="${c}" fill="${wide?'#e1e1df':'url(#snLCD)'}" stroke="#acaead" stroke-width=".7"/>`;
    const num=(k,a,b,size)=>`<text data-reading="${k}" x="${a}" y="${b}" font-size="${size}">—</text>`;
    const therm=`<path d="M-2 -8a2 2 0 0 1 4 0V2a5 5 0 1 1-4 0ZM0 -5V6M5 -6h3M5 -3h2" fill="none" stroke="#929499" stroke-width="1.1"/>`;
    const strap=slim?'<path d="M24 -64C55 -90 36 61 55 57S30 -72 34 -65" fill="none" stroke="#df7134" stroke-width="5"/>':
      waterproof?'<path d="M-6 -88L0 -62L6 -88M0 -62v10" fill="none" stroke="#de6534" stroke-width="4"/>':
      probe?'<path d="M0 48v14Q0 76 24 76H62Q83 76 83 52V4" fill="none" stroke="#bdbdc2" stroke-width="4"/><rect x="78" y="-49" width="10" height="72" rx="3" fill="url(#snMetal)"/><rect x="77" y="15" width="12" height="26" rx="3" fill="#e5e6ea"/>':'';
    let body;
    if(disc) body=(m==='snzb_02m'?'<circle r="54" fill="url(#snRim)"/><circle cy="2" r="52" fill="#eeeef0"/>':'<circle r="65" fill="url(#snDome)"/>')+therm;
    else if(slim) body='<rect x="-24" y="-54" width="48" height="106" rx="8" fill="none" stroke="#dedde0"/><g transform="translate(0 33)" opacity=".38">'+therm+'</g>';
    else if(monitor) body=lcd(75,109,2)+`<text y="-60" fill="#888" font-size="6">Sonoff</text><rect x="22" y="-64" width="4" height="2" fill="#888"/>
      <text y="-35" font-size="10" data-pollutant></text>${num(pm?'pm25':'co2',0,-12,20)}
      <text y="2" font-size="8" data-unit></text><path d="M-36 12H36" stroke="#767972"/>
      ${num('temperature',-17,39,9)}${num('humidity',19,39,9)}
      <text y="64" font-size="5.2" fill="#818185">${pm?'PM Air Quality Monitor':'CO₂ Air Quality Monitor'}</text>`;
    else if(wide) body=lcd(127,51,13)+num('temperature',-28,8,16)+num('humidity',32,8,16);
    else if(probe||waterproof) body=lcd(76,73,12)+num('temperature',0,probe?7:0,19)+(probe?'':num('humidity',0,21,14));
    else body=lcd(tall?72:107,tall?110:115,tall?3:17)+num('temperature',0,-11,tall?17:24)+'<path d="M-31 0H31" stroke="#767772"/>'+num('humidity',0,36,tall?19:25);
    return `<svg class="sn-air" data-view="${side?'side':'front'}" role="img" aria-label="SONOFF ${AIR[m]}" viewBox="0 0 200 154" text-anchor="middle" font-family="monospace" fill="#292d29">
      <defs>
        <linearGradient id="snBody" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset=".62" stop-color="#f3f3f5"/><stop offset="1" stop-color="#dcdde1"/></linearGradient>
        <linearGradient id="snRim" x2="0" y2="1"><stop stop-color="#bfbfc2"/><stop offset=".95" stop-color="#fafafa"/></linearGradient>
        <linearGradient id="snMetal"><stop stop-color="#85878e"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#818287"/></linearGradient>
        <linearGradient id="snLCD" x2=".9" y2="1"><stop stop-color="#989b95"/><stop offset=".14" stop-color="#bcbfb6"/><stop offset="1" stop-color="#d1d2c9"/></linearGradient>
        <radialGradient id="snDome" cx=".29" cy=".19" r=".89"><stop stop-color="#fff"/><stop offset=".92" stop-color="#dddde0"/><stop offset="1" stop-color="#ececef"/></radialGradient>
      </defs>
      <g transform="translate(${x-(side?8:0)} ${y}) ${side?'matrix(.88 .045 0 .94 0 0)':''}">${strap}
        ${side?Array.from({length:12},(_,i)=>box(17-i*1.4,(i-12)*.24,i===4?'#a3a4aa':'#d5d6db','none')).join(''):''}
        ${box(0,1,'#cbcdd0','#bdbfc5')}${box(0,0,'url(#snBody)','#d6d6d9')}${body}
      </g></svg>`;
  }
  function airUpdate(card,rows) {
    const root=card._root, svg=root.querySelector('.sn-air');
    const get=k=>rows.find(x=>x.k===k && Number.isFinite(x.v));
    const pm=get('pm25')||get('pm10'), main=pm||get('co2');
    svg.querySelectorAll('[data-reading]').forEach(el=>{
      const k=el.dataset.reading, x=k==='pm25'?pm:get(k);
      const text=x?card._fmt(x.v,1)+(['humidity','temperature'].includes(k)?x.unit:''):'—';
      if(el.textContent!==text) el.textContent=text;
    });
    if(svg.querySelector('[data-unit]')){
      svg.querySelector('[data-unit]').textContent=main?.unit||'';
      svg.querySelector('[data-pollutant]').textContent=main?({pm25:'PM2.5',pm10:'PM10',co2:'CO₂'})[main.k]:'';
    }
    svg.setAttribute('aria-label','SONOFF '+AIR[card._c.model]+' '+rows.filter(x=>Number.isFinite(x.v)).map(x=>card._l(x.k)+' '+x.v+' '+x.unit).join(', '));
    const missing=rows.filter(x=>!Number.isFinite(x.v));
    const badge=root.getElementById('aqbadge');
    if(missing.length) {
      badge.textContent=card._t(missing.every(x=>x.s?.state==='unknown')?'unknown':'unavailable');
      badge.style.setProperty('--aq-c','#83888e');
    } else badge.style.removeProperty('--aq-c');
    if(!missing.length && rows.length && !main) badge.style.display='none';
    root.getElementById('aqsub').textContent='';
  }


  const LEVELS = ['good', 'moderate', 'poor', 'bad'];

  const Q_AIR = Object.assign(Object.create(null), {
    qingping_air_monitor_lite_cgdn1_white: { label: 'Qingping Air Monitor Lite (CGDN1)', pm: true },
    qingping_co2_temp_rh_cgp22c_white: { label: 'Qingping CO₂ Temp & RH Monitor (CGP22C)', pm: false },
    qingping_baro_pro_s_cgp23w_white: { label: 'Qingping Temp & RH Barometer Pro S (CGP23W)', pm: false, pressure: true },
  });
  const QB = /*@i18n cat_flap*/{};
  const QACSS = `
ha-card.q-air{padding:10px;display:flex;flex-direction:column;container-type:inline-size;gap:5px}
.q-air .qtitle{display:grid;place-items:center;min-height:2.5em;text-align:center;font-size:13px;line-height:1.25;font-weight:600;color:var(--primary-text-color);overflow-wrap:anywhere}
.q-air .qair-front{width:calc(220px * var(--illus-scale,1));max-width:100%;display:block;margin:0 auto;cursor:pointer;height:auto}
.q-air .qa-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(75px,1fr));gap:5px}
.q-air .qa-value{display:grid;gap:3px;padding:5px 3px;text-align:center;border-radius:9px;background:var(--ac-tile-bg,rgba(127,127,127,.09));cursor:pointer;min-width:0;overflow:hidden}
.q-air .qa-value[hidden]{display:none}.q-air .qa-label{font-size:10px;color:var(--secondary-text-color);overflow-wrap:anywhere}.q-air .qa-num{font-size:13px;color:var(--primary-text-color);font-weight:600;white-space:nowrap}
.q-air .qa-num small{font-size:9px;font-weight:500}.q-air .qa-low .qa-num{color:var(--appliance-alert-color,#db4437)}
.q-air .qa-change{opacity:.25;fill:#9aa3ad}.q-air .qa-change.on{fill:#3593cc;opacity:1}
.q-air .qa-batt{opacity:0}.q-air.qa-low .qa-batt{opacity:1;animation:qairbat 1.6s ease-in-out infinite}
@keyframes qairbat{0%,100%{opacity:1}50%{opacity:.35}}
.q-air.noanim *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.q-air *{animation:none!important;transition:none!important}}
@container(max-width:170px){.q-air .qtitle{font-size:12px}.q-air .qa-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.q-air .qa-num{font-size:11px}}
`;
  const qairSVG = (key) => {
    const m=Q_AIR[key],lite=m.pm;
    // Exact original front. Reported HA measurements are represented on a fixed dashboard
    // view; actual physical display selection, brightness, alarm LED and charging aren't reported.
    const w=lite?164:144,h=lite?164*54.6/63.6:144, x=(240-w)/2,y=9+(144-h)/2,
      sw=lite?w*59.9/63.6:m.pressure?w*61.21/77.2:w*61/77,sh=lite?h*49.9/54.6:m.pressure?h*48.72/77.2:h*49/77,sx=(240-sw)/2,sy=y+(h-sh)/2;
    return `<svg class="qair-front" data-model="${key}" data-view="front" viewBox="0 0 240 184" role="img" aria-label="${esc(m.label)}">
      <defs><linearGradient id="qa-body" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#f2f4f5"/><stop offset="1" stop-color="#bbc6cb"/></linearGradient>
        <linearGradient id="qa-screen" x2=".8" y2="1"><stop stop-color="${lite?'#20252a':'#d8dfd9'}"/><stop offset="1" stop-color="${lite?'#07090a':'#b2c0b7'}"/></linearGradient></defs>
      <ellipse cx="120" cy="${y+h+3}" rx="${w*.43}" ry="4" fill="#000" opacity=".18"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="17" stroke="#b7c3c8" fill="url(#qa-body)"/>
      <rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="14" fill="none" stroke="#fff"/>
      <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${lite?13:7}" fill="url(#qa-screen)" stroke="${lite?'#5e696d':'#aab9b1'}"/>
      ${lite?`<rect x="106" y="${sy+10}" width="28" height="2.6" rx="1.3" fill="#3b454a"/>`:`<rect x="${sx+sw-5}" y="${sy+9}" width="2.5" height="${sh*.63}" rx="1.2" fill="#96a39a"/>`}
      <text id="qaco2" x="120" y="${sy+sh*.51}" fill="${lite?'#e4eef0':'#2a3730'}" text-anchor="middle" font-size="${lite?34:31}" font-weight="600" font-family="ui-monospace,monospace">--</text>
      <text id="qaco2unit" x="120" y="${sy+sh*.66}" fill="${lite?'#bccacf':'#465b50'}" text-anchor="middle" font-size="9" font-family="system-ui">${m.pressure?'°C':'CO₂'}</text>
      ${lite?'':`<path d="M${sx+8} ${sy+sh*.72}H${sx+sw-8}" stroke="#8e9f95" stroke-width=".7"/>
        <text id="qahum" x="${sx+sw*.27}" y="${sy+sh*.9}" fill="#34443a" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11">--</text>
        <text id="${m.pressure?'qapressure':'qatemp'}" x="${m.pressure?sx+sw-5:sx+sw*.73}" y="${sy+sh*.9}" fill="#34443a" text-anchor="${m.pressure?'end':'middle'}" font-family="ui-monospace,monospace" font-size="${m.pressure?8.5:11}">--</text>`}
      <path d="M${sx+6} ${sy+5} h${sw*.12} l${-sw*.09} ${sh*.27}Z" fill="#fff" opacity=".13"/>
      <rect id="qachange" class="qa-change" x="109" y="166" width="22" height="3" rx="1.5"/>
      <g class="qa-batt" aria-hidden="true" transform="translate(153 160)" stroke="#db4437" stroke-width="1.8" fill="none"><rect width="19" height="11" rx="2"/><rect x="19" y="3" width="3" height="5" fill="#db4437" stroke="none"/><rect x="3" y="3" width="4" height="5" fill="#db4437" stroke="none"/></g>
    </svg>`;
  };
  const CSS = `
svg.sn-air{display:block;max-width:210px;width:100%;height:auto;cursor:pointer}
ha-card:has(.sn-air) .tile{background-color:color-mix(in srgb,var(--tc) 9%,transparent);transition:background-color .28s ease,border-color .28s ease}
ha-card:has(.sn-air) .tile .v{color:var(--tc)}
ha-card.noanim:has(.sn-air) .tile,ha-card.noanim:has(.sn-air) .tile .v{transition:none}
@media(prefers-reduced-motion:reduce){ha-card:has(.sn-air) .tile,ha-card:has(.sn-air) .tile .v{transition:none}}
ha-card.sn-small{padding:5px 7px;height:auto;min-height:100%}
.sn-small svg.sn-air{height:91px}
.sn-small .tiles{margin-top:3px;grid-template-columns:repeat(auto-fit,minmax(min(100%,95px),1fr));gap:2px}
.sn-small .tile{padding:2px 5px}
.sn-small .tile .v{font-size:14px;line-height:16px}
.sn-small .tile .l{font-size:10px;line-height:12px}
.sn-small .title{font-size:12px}
.sn-small .badge{font-size:10px}

:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box;container-type:inline-size}
ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--aq-c0:var(--appliance-ok-color,#43a047);--aq-c1:#f9a825;--aq-c2:#f4511e;--aq-c3:var(--appliance-alert-color,#d32f2f);--aq-c:var(--aq-c0)}
ha-card.lv1{--aq-c:var(--aq-c1)}ha-card.lv2{--aq-c:var(--aq-c2)}ha-card.lv3{--aq-c:var(--aq-c3)}ha-card.unavailable{--aq-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--aq-c) 22%,transparent);color:var(--aq-c)}
.hero{display:flex;flex-direction:column;align-items:center;margin-top:4px}
svg.face{display:block;width:100%;max-width:calc(190px * var(--illus-scale,1));height:auto;cursor:pointer;overflow:visible}
.sub{margin-top:2px;text-align:center;font-size:12px;font-weight:600;color:var(--aq-c)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:6px;margin-top:10px}
.tile{position:relative;overflow:hidden;box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:6px 8px 4px;min-width:0;cursor:pointer;border:1.5px solid transparent;transition:border-color .2s}
.tile.sel{border-color:color-mix(in srgb,var(--tc) 70%,transparent)}
.tile:focus-visible{outline:2px solid var(--tc);outline-offset:1px}
:host([tile-order="value"]) .tile .v{order:-1}
.tile .l{display:flex;align-items:center;gap:4px;font-size:10.5px;line-height:14px;color:var(--secondary-text-color)}.tile .l ha-icon{--mdc-icon-size:14px;flex:none;color:var(--tc)}
.tile .v{font-size:17px;line-height:22px;font-weight:700;color:var(--tc);white-space:nowrap}.tile .v small{font-size:10px;font-weight:500;color:var(--secondary-text-color);margin-left:3px}
.tile svg{display:block;width:100%;height:22px;margin-top:2px}
.tile.hide{display:none}
.hero-extra{width:100%;max-width:146px;box-sizing:border-box}
.hero-extra .tile{margin-top:8px}
:host([no-tiles]) .hero-extra{display:none!important}
.chart{margin-top:10px;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:12px;padding:8px 8px 4px;position:relative}
.chart .ct{display:flex;justify-content:space-between;align-items:baseline;font-size:11px;color:var(--secondary-text-color);padding:0 2px}.chart .ct b{font-size:12px;color:var(--primary-text-color);font-weight:600}
.chart .cv{color:var(--tc);font-weight:700}
.chart svg{display:block;width:100%;height:auto;touch-action:none}
.chart .msg{padding:14px 4px;text-align:center;font-size:12px;color:var(--secondary-text-color)}
.chart.hide{display:none}
.unavailable .face{filter:grayscale(1) opacity(.6)}
/* ---- visage animé ---- */
.ring{fill:none;stroke:var(--aq-c);stroke-width:5;stroke-linecap:round;transition:stroke .4s}
.ringbg{fill:none;stroke:rgba(127,127,127,.18);stroke-width:5}
.facebg{fill:color-mix(in srgb,var(--aq-c) 22%,#fff);transition:fill .4s}
.glow{fill:var(--aq-c);opacity:.18;animation:aqglow 3s ease-in-out infinite}.lv2 .glow,.lv3 .glow{animation-duration:1.4s}
.eye{transform-box:fill-box;transform-origin:center;animation:aqblink 4.5s infinite}
.mouth{fill:none;stroke:#2b2f36;stroke-width:3.2;stroke-linecap:round}
.dust circle{fill:#9a8b78;opacity:0;animation:aqdust var(--d,6s) linear var(--w,0s) infinite}
.lv0 .dust,.lv1 .dust .hi,.lv1 .dust .mid,.lv2 .dust .hi{display:none}
.dust .lo{display:none}.lv1 .dust .lo{display:inline}
.spark{fill:#fff;opacity:0;animation:aqspark 2.6s ease-in-out var(--w,0s) infinite;transform-box:fill-box;transform-origin:center}
.lv1 .spark,.lv2 .spark,.lv3 .spark{display:none}
.lv3 .face-all{animation:aqshake 1.1s ease-in-out infinite}
.noanim *{animation:none!important;transition:none!important}
.noanim .dust circle{opacity:.5}.noanim .spark{opacity:.8}
@container (min-width:440px){
  :host(:not([tiles-pos])) .aq-wrap{display:grid;grid-template-columns:clamp(120px,24%,164px) minmax(0,1fr);column-gap:12px;align-items:center}
  :host(:not([tiles-pos])) .head,:host(:not([tiles-pos])) .chart{grid-column:1/-1}
  :host(:not([tiles-pos])) .hero{margin-top:0}
  :host(:not([tiles-pos])) svg.face{max-width:calc(146px * var(--illus-scale,1))}
  :host(:not([tiles-pos])) .tiles{margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));align-self:stretch;align-content:center}
}
@keyframes aqglow{50%{opacity:.34}}
@keyframes aqblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes aqdust{0%{opacity:0;transform:translate(0,0)}15%{opacity:.7}85%{opacity:.55}100%{opacity:0;transform:translate(var(--dx,12px),var(--dy,-30px))}}
@keyframes aqspark{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.95;transform:scale(1)}}
@keyframes aqshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.2px)}75%{transform:translateX(1.2px)}}
.airthings-front .at-cue{opacity:0}
.airthings-front[data-at-report="ready"] .at-cue{opacity:1;stroke-dasharray:10 30;animation:at-data-sweep 1.6s linear infinite}
.airthings-front[data-at-report="partial"] .at-cue{opacity:.7;stroke:#889aa4;stroke-dasharray:7 33;animation:at-data-sweep 1.6s linear infinite}
.noanim .airthings-front .at-cue{animation:none!important}
@media(prefers-reduced-motion:reduce){.airthings-front .at-cue{animation:none!important}}
@keyframes at-data-sweep{from{stroke-dashoffset:0}to{stroke-dashoffset:-40}}
ha-card.airthings{--aq-c:#617a8b!important}
.airgradient-front .ag-cue{opacity:0}
.airgradient-front[data-ag-report="ready"] .ag-cue{opacity:1;stroke-dasharray:10 30;animation:ag-data-sweep 1.6s linear infinite}
.airgradient-front[data-ag-report="partial"] .ag-cue{opacity:.7;stroke:#889aa4;stroke-dasharray:7 33;animation:ag-data-sweep 1.6s linear infinite}
@keyframes ag-data-sweep{from{stroke-dashoffset:0}to{stroke-dashoffset:-40}}
@media(prefers-reduced-motion:reduce){.airgradient-front .ag-cue{animation:none!important}}
ha-card.airgradient{--aq-c:#617a8b!important}
.noanim *{animation:none!important;transition:none!important}
.noanim .dust circle{opacity:.5}.noanim .spark{opacity:.8}
@container (min-width:440px){
  :host(:not([tiles-pos])) .aq-wrap{display:grid;grid-template-columns:clamp(120px,24%,164px) minmax(0,1fr);column-gap:12px;align-items:center}
  :host(:not([tiles-pos])) .head,:host(:not([tiles-pos])) .chart{grid-column:1/-1}
  :host(:not([tiles-pos])) .hero{margin-top:0}
  :host(:not([tiles-pos])) svg.face{max-width:calc(146px * var(--illus-scale,1))}
  :host(:not([tiles-pos])) .tiles{margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));align-self:stretch;align-content:center}
}
@keyframes aqglow{50%{opacity:.34}}
@keyframes aqblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes aqdust{0%{opacity:0;transform:translate(0,0)}15%{opacity:.7}85%{opacity:.55}100%{opacity:0;transform:translate(var(--dx,12px),var(--dy,-30px))}}
@keyframes aqspark{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.95;transform:scale(1)}}
@keyframes aqshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.2px)}75%{transform:translateX(1.2px)}}
.awair-uhoo-front .au-cue{opacity:0}
.awair-uhoo-front[data-au-report="ready"] .au-cue{opacity:1;stroke-dasharray:10 30;animation:au-data-sweep 1.6s linear infinite}
.awair-uhoo-front[data-au-report="partial"] .au-cue{opacity:.7;stroke:#889aa4;stroke-dasharray:7 33;animation:au-data-sweep 1.6s linear infinite}
@keyframes au-data-sweep{from{stroke-dashoffset:0}to{stroke-dashoffset:-40}}
@media(prefers-reduced-motion:reduce){.awair-uhoo-front .au-cue{animation:none!important}}
ha-card.awair-uhoo{--aq-c:#617a8b!important}
.noanim *{animation:none!important;transition:none!important}
.noanim .dust circle{opacity:.5}.noanim .spark{opacity:.8}
@container (min-width:440px){
  :host(:not([tiles-pos])) .aq-wrap{display:grid;grid-template-columns:clamp(120px,24%,164px) minmax(0,1fr);column-gap:12px;align-items:center}
  :host(:not([tiles-pos])) .head,:host(:not([tiles-pos])) .chart{grid-column:1/-1}
  :host(:not([tiles-pos])) .hero{margin-top:0}
  :host(:not([tiles-pos])) svg.face{max-width:calc(146px * var(--illus-scale,1))}
  :host(:not([tiles-pos])) .tiles{margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));align-self:stretch;align-content:center}
}
@keyframes aqglow{50%{opacity:.34}}
@keyframes aqblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes aqdust{0%{opacity:0;transform:translate(0,0)}15%{opacity:.7}85%{opacity:.55}100%{opacity:0;transform:translate(var(--dx,12px),var(--dy,-30px))}}
@keyframes aqspark{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.95;transform:scale(1)}}
@keyframes aqshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.2px)}75%{transform:translateX(1.2px)}}
` + USP.css;

  // The exact named model is a read-only view of explicitly mapped supported
  // measurements, not a representation of the physical LED/display or a safety alarm.
  const AIRTHINGS = Object.freeze({
    airthings_wave_gen1: { name:'Wave Gen 1 · 2900', code:'2900', finish:'white', shape:'gen1', metrics:['radon','radon_long_term','humidity','temperature'] },
    airthings_wave_radon: { name:'Wave Radon · 2950', code:'2950', finish:'white', shape:'radon', metrics:['radon','radon_long_term','humidity','temperature'] },
    airthings_wave_mini: { name:'Wave Mini · 2920', code:'2920', finish:'white', shape:'mini', metrics:['voc','humidity','temperature'] },
    airthings_wave_plus_white: { name:'Wave Plus · 2930 White', code:'2930', finish:'white', shape:'plus', metrics:['radon','radon_long_term','co2','voc','humidity','temperature','pressure'] },
    airthings_wave_plus_black: { name:'Wave Plus · 2930 Black', code:'2930', finish:'black', shape:'plus', metrics:['radon','radon_long_term','co2','voc','humidity','temperature','pressure'] },
    airthings_wave_enhance_eu: { name:'Wave Enhance · 3210 EU', code:'3210', finish:'white', shape:'enhance', metrics:['co2','voc','humidity','temperature','pressure','noise','illuminance'] },
    airthings_wave_enhance_us: { name:'Wave Enhance · 3220 NA', code:'3220', finish:'white', shape:'enhance', metrics:['co2','voc','humidity','temperature','pressure','noise','illuminance'] },
    airthings_corentium_home2: { name:'Corentium Home 2 · 325', code:'325', finish:'grey_black', shape:'home2', metrics:['radon','radon_long_term','humidity','temperature'] },
    airthings_view_plus: { name:'View Plus · 2960', code:'2960', finish:'white', shape:'view', metrics:['radon','co2','voc','pm1','pm25','humidity','temperature','pressure'] },
    airthings_view_radon: { name:'View Radon · 2989', code:'2989', finish:'white', shape:'view', metrics:['radon','humidity','temperature'] },
    airthings_view_pollution: { name:'View Pollution · 2980', code:'2980', finish:'white', shape:'view', metrics:['pm25','humidity','temperature'] },
  });
  const airthingsProfile = c => Object.prototype.hasOwnProperty.call(AIRTHINGS,String(c?.model||'')) ? AIRTHINGS[c.model] : null;
  const airthingsOptions = () => Object.entries(AIRTHINGS).map(([value,p])=>({value,label:'Airthings '+p.name}));
  const AIR_UNITS = {
    radon:/^(bq\/m[³3]|pci\/l)$/i,radon_long_term:/^(bq\/m[³3]|pci\/l)$/i,co2:/^(ppm|%)$/i,
    voc:/^(ppb|ppm|[µμu]g\/m[³3]|mg\/m[³3])$/i,pm1:/^[µμu]g\/m[³3]$/i,pm25:/^[µμu]g\/m[³3]$/i,
    humidity:/^%$/,temperature:/^(°[cf]|c|f)$/i,pressure:/^(hpa|mbar|kpa|pa|inhg|mmhg)$/i,
    noise:/^(db|dba|db\(a\))$/i,illuminance:/^(lx|lux)$/i
  };
  const AIR_CLASSES = { radon:['radon'],radon_long_term:['radon'],co2:['carbon_dioxide'],voc:['volatile_organic_compounds','volatile_organic_compounds_parts'],pm1:['pm1'],pm25:['pm25'],humidity:['humidity'],temperature:['temperature'],pressure:['atmospheric_pressure','pressure'],noise:['sound_pressure'],illuminance:['illuminance'] };
  const strictAir = v => /^-?\d+(?:[.,]\d+)?(?:e[+-]?\d+)?$/i.test(String(v).trim()) ? Number(String(v).replace(',','.')) : NaN;
  const airthingsMeasurement = (k,id,s,registry) => {
    if (!String(id||'').startsWith('sensor.') || !s || !AIR_UNITS[k]?.test(String(s.attributes?.unit_of_measurement||'').replace(/\s/g,''))) return NaN;
    const dc=s.attributes?.device_class; if(dc&&!AIR_CLASSES[k]?.includes(dc)) return NaN;
    const tk=registry?.[id]?.translation_key||'';
    if(/(?:^|[_.])(?:raw|dew_point|absolute_humidity)(?:[_.]|$)/i.test(id)||/^(raw_|dew_point$|absolute_humidity$)/i.test(tk))return NaN;
    const n=strictAir(s.state);
    if (!Number.isFinite(n) || (k!=='temperature'&&n<0) || (k==='humidity'&&n>100) || (k==='pressure'&&n<=0)) return NaN;
    return n;
  };
  const airthingsFront=(p,name)=>{
    const black=p.finish==='black',faceHi=black?'#424548':'#fff',faceLo=black?'#25282c':'#d5d9dc',edge=black?'#15191d':'#a9b0b5';
    const dots=(r,inner,step)=>{let a=[];for(let y=-r;y<=r;y+=step)for(let x=-r;x<=r;x+=step){let xx=x+((Math.round(y/step)&1)*step/2);const d=Math.hypot(xx,y); if(d<=r&&d>=inner&&!(Math.abs(xx)<8&&y>r-8))a.push(`<circle cx="${xx}" cy="${y}" r=".75" fill="${black?'#121517':'#9ba4a9'}" opacity="${black?.66:.53}"/>`)}return a.join('')};
    let body='';
    if(['gen1','radon','plus'].includes(p.shape)){
      body=`<circle r="56" cy="2" fill="#000" opacity=".13"/><circle r="55" fill="${edge}"/><circle r="53.6" fill="url(#at-shell)" stroke="${black?'#55595b':'#e7e9e9'}" stroke-width=".65"/>
      ${dots(48,17,4.3)}<circle r="15.2" fill="${black?'#383a3b':'#eef0f1'}" stroke="${edge}" stroke-width=".65"/><circle r="11.9" fill="none" stroke="${black?'#626466':'#c5cbd0'}" stroke-width="2.9"/><g fill="none" stroke="${black?'#777a7b':'#b7bfc2'}" stroke-width="1.05"><circle r="6.7"/><path d="M-3.1 3L0 -3.8 3.1 3M-1.5 .5h3"/></g>
      <circle cx="-14" cy="46" r="1.1" fill="${black?'#191c20':'#788287'}"/><circle cx="14" cy="46" r="1.1" fill="${black?'#191c20':'#788287'}"/>
      ${p.shape==='gen1'?'<circle r="1" cy="-9" fill="#879095"/>':''}`;
    }else if(p.shape==='mini'||p.shape==='enhance'){
      body=`<circle r="38" cy="1.7" fill="#000" opacity=".12"/><circle r="37.8" fill="#b7bdc1"/><circle r="36.3" fill="url(#at-shell)" stroke="#e9ebeb" stroke-width=".7"/>
      ${p.shape==='mini'?'<circle cx="0" cy="-3" r="2.3" fill="#d7dddf" stroke="#c2c9cd" stroke-width=".4"/><circle cx="-9" cy="24" r=".85" fill="#a9b0b4"/><circle cx="9" cy="24" r=".85" fill="#a9b0b4"/>':'<g fill="none" stroke="#c1c7c9" stroke-width=".7"><circle r="4.6" cy="18"/><path d="M-2 20 0 15.7 2 20M-1 18.3h2"/></g><circle cx="0" cy="-13" r="1.3" fill="#c7cdcf"/><path d="M-8 29h16" stroke="#c0c6c7" stroke-width=".6" stroke-dasharray="1 2"/>'}`;
    }else if(p.shape==='view'){
      body=`<rect x="-75" y="-39" width="150" height="79" rx="39.2" fill="#000" opacity=".13" transform="translate(0 2)"/><rect x="-75" y="-39" width="150" height="79" rx="39.2" fill="url(#at-shell)" stroke="#b7bfc4" stroke-width=".75"/>
      <rect x="-30.2" y="-13.1" width="60.4" height="25.2" rx="12.4" fill="#cbd0cc" stroke="#b6bcb8" stroke-width=".65"/><rect x="-28.6" y="-11.5" width="57.2" height="22.1" rx="10.8" fill="#e2e4dd"/>
      <circle cx="-7.2" cy="-21" r="1" fill="#747e82"/><circle cx="0" cy="-21" r="2" fill="#c7cdcf"/><circle cx="7.2" cy="-21" r="1" fill="#747e82"/>
      <g fill="none" stroke="#939b9e" stroke-width=".9"><circle r="5.2" cy="23.1"/><path d="M-2.5 25.4 0 20.2 2.5 25.4M-1.2 23.4h2.4"/></g>`;
    }else{
      body=`<rect x="-28.5" y="-52.7" width="57" height="105.4" rx="8.9" fill="#171b21" stroke="#555b63" stroke-width=".8"/><rect x="-27.4" y="-51.5" width="54.8" height="103" rx="8" fill="url(#at-home)" stroke="#8b939b" stroke-width=".5"/>
      <rect x="-25.6" y="-49.6" width="51.2" height="54.3" rx="9" fill="#14191f" stroke="#555d63" stroke-width=".9"/><rect x="-21.2" y="-38.6" width="42.4" height="38" rx="4.1" fill="#b9c4b0" stroke="#687363" stroke-width=".75"/>
      <text x="0" y="-43.5" fill="#c9ced0" text-anchor="middle" font-size="3.2" font-weight="600">AIRTHINGS</text><path d="M-14 -41.6h6m4 0h6m4 0h6" stroke="#555b60" stroke-width="1.4" stroke-linecap="round"/>
      <text x="0" y="2.1" fill="#aab2b5" text-anchor="middle" font-size="2.5">CORENTIUM HOME 2</text><g fill="none" stroke="#c4c8cb" stroke-width=".85"><circle r="6" cy="24"/><path d="M-3 26.2 0 20.9 3 26.2M-1.4 24h2.8"/></g>`;
    }
    return `<svg class="face airthings-front" viewBox="-90 -80 180 160" role="img" aria-label="${esc(name)}" data-at-code="${p.code}" data-at-finish="${p.finish}" data-at-shape="${p.shape}" data-at-view="front" data-at-report="missing">
    <defs><radialGradient id="at-shell" cx=".28" cy=".18" r=".88"><stop stop-color="${faceHi}"/><stop offset=".72" stop-color="${black?'#303337':'#ecedef'}"/><stop offset="1" stop-color="${faceLo}"/></radialGradient><linearGradient id="at-home" x2="1" y2="1"><stop stop-color="#9da1a8"/><stop offset="1" stop-color="#686e77"/></linearGradient></defs>
    <g class="at-body">${body}</g>
    <!-- Separate symbolic HA data cue; not a physical lamp or hazard indicator. -->
    <g class="at-ui" transform="translate(0 68)"><path d="M-20 0h40" stroke="#8b949d" stroke-width="1.6" opacity=".4"/><path class="at-cue" d="M-20 0h40" stroke="#37a5bf" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    </svg>`;
  };

  // visage : bouche selon le niveau (0 bon … 3 mauvais)
  const MOUTH = ['M-15 8 Q0 24 15 8', 'M-13 11 Q0 18 13 11', 'M-12 15 H12', 'M-14 19 Q0 4 14 19'];
  const face = (name) => {
    // particules : 14 grains placés autour du visage, plus ou moins visibles selon le niveau (classes hi / mid / lo)
    const P = [[-70, -20, 'hi'], [-62, 30, 'hi'], [-50, -52, 'lo'], [-30, 62, 'mid'], [-8, -68, 'hi'], [18, 64, 'lo'], [40, -58, 'mid'], [58, 40, 'hi'], [68, -14, 'lo'], [72, 12, 'hi'], [-76, 6, 'mid'], [28, -70, 'hi'], [-42, 54, 'lo'], [52, -36, 'mid']];
    const dust = P.map(([x, y, k], i) => `<circle class="${k}" cx="${x}" cy="${y}" r="${(2.2 + (i % 3) * .9).toFixed(1)}" style="--d:${(5 + (i % 5) * 1.2).toFixed(1)}s;--w:${(-i * .7).toFixed(1)}s;--dx:${(i % 2 ? 14 : -14)}px;--dy:${-26 - (i % 4) * 6}px"/>`).join('');
    const spk = [[-62, -34], [60, -42], [-48, 48], [66, 30], [4, -72], [-72, 8]].map(([x, y], i) => `<path class="spark" d="M${x} ${y - 5}L${x + 1.6} ${y - 1.6}L${x + 5} ${y}L${x + 1.6} ${y + 1.6}L${x} ${y + 5}L${x - 1.6} ${y + 1.6}L${x - 5} ${y}L${x - 1.6} ${y - 1.6}Z" style="--w:${(-i * .45).toFixed(2)}s"/>`).join('');
    return `<svg class="face" viewBox="-90 -90 180 180" role="img" aria-label="${esc(name)}">
      <circle class="glow" r="82"/><circle class="ringbg" r="66"/><circle class="ring" id="aqring" r="66" transform="rotate(-90)" stroke-dasharray="0 415"/>
      <g class="face-all"><circle class="facebg" r="50"/>
        <ellipse class="eye" cx="-17" cy="-9" rx="4.4" ry="6" fill="#2b2f36"/><ellipse class="eye" cx="17" cy="-9" rx="4.4" ry="6" fill="#2b2f36" style="animation-delay:.05s"/>
        <path class="mouth" id="aqmouth" d="${MOUTH[0]}"/>
        <g id="aqextra"></g></g>
      <g class="dust">${dust}</g>${spk}</svg>`;
  };

  // AirGradient fronts use explicitly mapped native Home Assistant measurements.
  // The data cue is outside the hardware and is not its display, LED or alarm.
  const AG_METRICS = ['co2','pm1','pm25','pm10','voc','nox','humidity','temperature'];
  const AIRGRADIENT = Object.freeze({
    airgradient_one_i9psl_de:{name:'ONE · I-9PSL-DE',code:'I-9PSL-DE',shape:'one',finish:'white',metrics:AG_METRICS},
    airgradient_open_air_o1pst:{name:'Open Air · O-1PST',code:'O-1PST',shape:'open',finish:'white_blue',metrics:AG_METRICS},
    airgradient_open_air_o1ppt:{name:'Open Air · O-1PPT',code:'O-1PPT',shape:'open',finish:'white_blue',metrics:AG_METRICS.filter(k=>k!=='co2')},
    airgradient_go_p1psg:{name:'Go · P-1PSG',code:'P-1PSG',shape:'go',finish:'translucent_blue',metrics:AG_METRICS}
  });
  const airgradientOptions = () => Object.entries(AIRGRADIENT).map(([value,p])=>({value,label:'AirGradient '+p.name}));
  const AG_UNITS = {co2:/^ppm$/i,pm1:/^[µμu]g\/m[³3]$/i,pm25:/^[µμu]g\/m[³3]$/i,pm10:/^[µμu]g\/m[³3]$/i,voc:/^(index)?$/i,nox:/^(index)?$/i,humidity:/^%$/,temperature:/^(°[cf]|c|f)$/i};
  const AG_CLASSES = {co2:['carbon_dioxide'],pm1:['pm1'],pm25:['pm25'],pm10:['pm10'],voc:[],nox:[],humidity:['humidity'],temperature:['temperature']};
  const agMeasurement=(k,id,s,registry)=>{
    if(!String(id||'').startsWith('sensor.')||!s||!AG_UNITS[k]?.test(String(s.attributes?.unit_of_measurement||'').replace(/\s/g,'')))return NaN;
    const dc=s.attributes?.device_class; if(dc&&!AG_CLASSES[k]?.includes(dc))return NaN;
    // Reject explicitly encoded raw PM/gas signals; unsupported count/tick units never qualify.
    if(/(?:^|[_.])raw(?:[_.]|$)/i.test(id)||/^raw_/i.test(registry?.[id]?.translation_key||''))return NaN;
    const n=strictAir(s.state);if(!Number.isFinite(n)||(k!=='temperature'&&n<0)||(k==='humidity'&&n>100)||(['voc','nox'].includes(k)&&n>500))return NaN;
    return n;
  };
  const agFront=(p,name)=>{
    const brand=(x,y,fill='#7b8389')=>`<g transform="translate(${x} ${y})" fill="${fill}"><circle r="5.2" fill="none" stroke="${fill}" stroke-width=".6" stroke-dasharray="20 10"/><text x="-3" y="1.8" font-size="3.6" font-family="sans-serif" font-weight="600">airgradient</text></g>`;
    let b='';
    if(p.shape==='one'){
      const leds=Array.from({length:11},(_,i)=>`<ellipse cx="${-37+i*7.4}" cy="-42" rx="2.5" ry="1.5" fill="#aab3b6" stroke="#929ba0" stroke-width=".25"/>`).join('');
      b=`<rect x="-56" y="-54" width="112" height="112" rx="10" fill="#000" opacity=".11"/><rect x="-56" y="-56" width="112" height="112" rx="10" fill="#b3bbbf"/><rect x="-54.7" y="-55.2" width="109.4" height="108.5" rx="9" fill="url(#ag-white)" stroke="#e4e8e9" stroke-width=".65"/>${leds}
        <rect x="5" y="19" width="34" height="18" rx=".8" fill="#171c20" stroke="#a6afb4" stroke-width=".6"/><rect x="7" y="20.5" width="30" height="14.9" fill="#242c2f"/><path d="M-45 52h90" stroke="#b5bec1" stroke-width=".9"/>${brand(-37,29)}`;
    }else if(p.shape==='open'){
      b=`<path d="M-51 54L-44-39Q-42-53-27-56Q0-60 27-56Q42-53 44-39L51 54Z" fill="#000" opacity=".12" transform="translate(0 2)"/>
      <path d="M-51 49L-44-39Q-42-53-27-56Q0-60 27-56Q42-53 44-39L51 49Q48 56 0 56Q-48 56-51 49Z" fill="url(#ag-blue)" stroke="#6595b3" stroke-width=".7"/>
      <path d="M-51 47L-44-39Q-42-53-27-56Q0-60 27-56Q42-53 44-39L51 47Q33 41 14 41Q9 33 0 33Q-9 33-14 41Q-33 41-51 47Z" fill="url(#ag-white)" stroke="#c4cbce" stroke-width=".6"/>
      <path d="M-49 48Q-30 42-13 42Q-8 34 0 34Q8 34 13 42Q30 42 49 48" fill="none" stroke="#ecf1f2" stroke-width="1.1"/><ellipse cy="52" rx="3" ry=".75" fill="#477997"/>${brand(-9,16)}`;
    }else{
      b=`<rect x="-38" y="-59" width="76" height="116" rx="3.5" fill="#000" opacity=".13" transform="translate(0 2)"/>
      <rect x="-38" y="-59" width="76" height="103" rx="3.5" fill="#c7d8d9" fill-opacity=".88" stroke="#9caeb2" stroke-width=".7"/>
      <rect x="-34.7" y="-55" width="69.4" height="90" rx="1.8" fill="#a0c3ba" opacity=".7"/><rect x="-19" y="-50" width="38" height="71" rx="1" fill="#dedacc" stroke="#929d98" stroke-width=".45"/><rect x="-15.6" y="-43" width="31.2" height="58.5" rx=".4" fill="#e3e2d9" stroke="#bfc5bd" stroke-width=".6"/>
      <circle cx="-23" cy="-27" r="1.8" fill="#e3e8e1"/><circle cx="23" cy="-27" r="1.8" fill="#e3e8e1"/><circle cx="-23" cy="-12" r="1.8" fill="#e3e8e1"/><path d="M-29 27h12v8h-12z" fill="#d2ddda" opacity=".65"/>
      <path d="M-38 38h10l3-5h50l3 5h10v19H15q-4 0-4-4v-2q0-3-3-3H-8q-3 0-3 3v2q0 4-4 4h-23z" fill="url(#ag-go-blue)" stroke="#7685b0" stroke-width=".6"/>
      <circle cx="-19" cy="52" r="2.5" fill="#526ea1"/><circle cx="19" cy="52" r="2.5" fill="#526ea1"/>${brand(-5,9,'#79817f')}<rect x="-37" y="-58" width="74" height="97" rx="2.7" fill="url(#ag-glass)" opacity=".27"/>`;
    }
    return `<svg class="face airgradient-front" viewBox="-90 -80 180 160" role="img" aria-label="${esc(name)}" data-ag-code="${p.code}" data-ag-finish="${p.finish}" data-ag-shape="${p.shape}" data-ag-view="front" data-ag-report="missing"><defs>
      <linearGradient id="ag-white" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".62" stop-color="#e9ecec"/><stop offset="1" stop-color="#cdd3d5"/></linearGradient>
      <linearGradient id="ag-blue" x2="0" y2="1"><stop stop-color="#9bd5f6"/><stop offset="1" stop-color="#408fc2"/></linearGradient>
      <linearGradient id="ag-go-blue" x2="0" y2="1"><stop stop-color="#748bd4"/><stop offset="1" stop-color="#465db8"/></linearGradient>
      <linearGradient id="ag-glass" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
      </defs><g class="ag-body">${b}</g><g transform="translate(0 68)"><path d="M-20 0h40" stroke="#8b949d" stroke-width="1.6" opacity=".4"/><path class="ag-cue" d="M-20 0h40" stroke="#37a5bf" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>`;
  };

  // Named fronts, manually mapped native Awair/uHoo sensor entities only.
  // The separate availability cue is not the physical display/LED or alarm.
  const AWAIR_METRICS=['co2','pm25','voc','humidity','temperature'];
  const UHOO_METRICS=[...AWAIR_METRICS,'co','no2','o3','pressure'];
  const AWAIR_UHOO=Object.freeze({
    awair_2nd_edition:{name:'Awair 2nd Edition',code:'Awair Rev2',shape:'awair',finish:'walnut_white',metrics:AWAIR_METRICS},
    awair_element:{name:'Awair Element',code:'Awair Element',shape:'awair',finish:'white',metrics:AWAIR_METRICS},
    uhoo_smart_air_monitor:{name:'uHoo Smart Air Monitor',code:'Smart Air Monitor',shape:'cylinder',finish:'white',metrics:UHOO_METRICS},
    uhoo_caeli:{name:'uHoo Caeli',code:'Caeli',shape:'caeli',finish:'white_grey',metrics:UHOO_METRICS}
  });
  const auOptions=()=>Object.entries(AWAIR_UHOO).map(([value,p])=>({value,label:p.name}));
  const AU_UNITS={co2:/^ppm$/i,co:/^ppm$/i,pm25:/^[µμu]g\/m[³3]$/i,voc:/^ppb$/i,no2:/^ppb$/i,o3:/^ppb$/i,humidity:/^%$/,temperature:/^(°[cf]|c|f)$/i,pressure:/^(hpa|mbar|kpa|pa|inhg|mmhg)$/i};
  const AU_CLASSES={co2:['carbon_dioxide'],co:['carbon_monoxide'],pm25:['pm25'],voc:['volatile_organic_compounds_parts'],no2:['nitrogen_dioxide'],o3:['ozone'],humidity:['humidity'],temperature:['temperature'],pressure:['atmospheric_pressure','pressure']};
  const auMeasurement=(k,id,s,registry)=>{
    if(!String(id||'').startsWith('sensor.')||!s||!AU_UNITS[k]?.test(String(s.attributes?.unit_of_measurement||'').replace(/\s/g,'')))return NaN;
    const dc=s.attributes?.device_class;if(dc&&!AU_CLASSES[k]?.includes(dc))return NaN;
    const tk=registry?.[id]?.translation_key||'';
    if(/(?:^|[_.])(?:raw|dew_point|absolute_humidity)(?:[_.]|$)/i.test(id)||/^(raw_|dew_point$|absolute_humidity$)/i.test(tk))return NaN;
    const n=strictAir(s.state);if(!Number.isFinite(n)||(k!=='temperature'&&n<0)||(k==='humidity'&&n>100)||(k==='pressure'&&n<=0))return NaN;
    return n;
  };
  const auFront=(p,name)=>{
    const emblem=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" fill="#aeb5ba"><path d="M-1.6-6Q-10 0-7 4Q-4 7-1.6 6Z"/><path d="M1.6-6Q10 0 7 4Q4 7 1.6 6Z"/></g>`;
    let b='';
    if(p.shape==='awair'){
      const wood=p.finish==='walnut_white';const perforation=[];
      for(let y=-30;y<=30;y+=2.3)for(let x=-20;x<62;x+=2.5){const xx=x+((Math.round((y+30)/2.3)&1)*1.25);if(xx<63)perforation.push(`<circle cx="${xx.toFixed(2)}" cy="${y.toFixed(2)}" r=".46" fill="#787f83" opacity=".77"/>`);}
      const grain=wood?Array.from({length:12},(_,i)=>`<path d="M-77 ${-36+i*.62}Q-35 ${-38+i*.75} 0 ${-36+i*.62}T77 ${-36+i*.62}M-77 ${34+i*.6}Q-24 ${32+i*.7} 12 ${34+i*.6}T77 ${34+i*.6}" stroke="#352219" stroke-width=".26" opacity=".36" fill="none"/>`).join(''):'';
      b=`<rect x="-80" y="-38" width="160" height="80" rx="${wood?1:13}" fill="#000" opacity=".12" transform="translate(0 2)"/><rect x="-80" y="-40" width="160" height="80" rx="${wood?1:13}" fill="${wood?'url(#au-wood)':'url(#au-frame)'}" stroke="${wood?'#6b4531':'#bbc2c5'}" stroke-width=".7"/>${grain}<rect x="-70" y="-32.5" width="140" height="65" rx="${wood?.5:7}" fill="url(#au-white)" stroke="${wood?'#5b4237':'#c3c9cb'}" stroke-width=".7"/>${perforation.join('')}<circle cx="-47" cy="0" r="4.4" fill="#2b3031" stroke="#8f9598" stroke-width=".5"/><rect x="-49.4" y="-.6" width="4.8" height="1.2" rx=".6" fill="#15181a"/><circle cx="59.5" cy="-24.8" r="1.65" fill="#aeb6b8" stroke="#848b8e" stroke-width=".3"/>`;
    }else if(p.shape==='cylinder'){
      b=`<ellipse cy="55" rx="30" ry="3" fill="#000" opacity=".12"/>
        <path d="M-30-49Q0-53 30-49L25-42Q0-40-25-42Z" fill="#bac1c4"/><ellipse cy="-49" rx="30" ry="3.7" fill="#eceded" stroke="#d8dedf" stroke-width=".6"/>
        <path d="M-29-40Q-21-7-24 20L-27 51Q0 56 27 51L24 20Q21-7 29-40Z" fill="url(#au-white)" stroke="#c1c6c9" stroke-width=".6"/>
        <path d="M-27 50Q0 54 27 50L27 53Q0 57-27 53Z" fill="#a3aaaf" stroke="#a8b0b3" stroke-width=".4"/>
        <path d="M-20 46Q0 48 20 46" fill="none" stroke="#7d8689" stroke-width="4" stroke-linecap="round"/><path d="M-20 46Q0 48 20 46" stroke="#252c30" stroke-width="2.4" stroke-linecap="round" fill="none"/>${emblem(0,33,.8)}`;
    }else{
      b=`<ellipse cy="56" rx="28" ry="3" fill="#000" opacity=".13"/><path d="M-30-56Q-27-52-27-45V49Q-27 53-31 55Q0 59 31 55Q27 53 27 49V-45Q27-52 30-56Z" fill="#aeb6bd" stroke="#9da6ab" stroke-width=".7"/>
        <path d="M-27-55Q-24-51-24-44V49Q-24 53-28 55Q0 57 28 55Q24 53 24 49V-44Q24-51 27-55Z" fill="url(#au-white)" stroke="#dce0e1" stroke-width=".6"/><path d="M-28-55Q0-57 28-55" stroke="#fff" stroke-width="1" fill="none"/>
        ${emblem(0,39,.8)}<rect x="-13" y="48" width="26" height="3.5" rx="1.6" fill="#2b3034" stroke="#a0a7aa" stroke-width=".55"/><path d="M-28 55Q0 58 28 55" stroke="#9ba3a8" stroke-width="1" fill="none"/>`;
    }
    return `<svg class="face awair-uhoo-front" viewBox="-90 -80 180 160" role="img" aria-label="${esc(name)}" data-au-code="${p.code}" data-au-finish="${p.finish}" data-au-shape="${p.shape}" data-au-view="front" data-au-report="missing"><defs>
      <linearGradient id="au-wood" x2="1" y2="1"><stop stop-color="#8c6750"/><stop offset=".45" stop-color="#5a3e2f"/><stop offset="1" stop-color="#825a42"/></linearGradient>
      <linearGradient id="au-frame" x2="0" y2="1"><stop stop-color="#f3f4f4"/><stop offset="1" stop-color="#bcc4c8"/></linearGradient>
      <linearGradient id="au-white" x2="1" y2="0"><stop stop-color="#d1d8da"/><stop offset=".15" stop-color="#f2f4f4"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#cdd3d5"/></linearGradient>
      </defs><g class="au-body">${b}</g><g transform="translate(0 68)"><path d="M-20 0h40" stroke="#8b949d" stroke-width="1.6" opacity=".4"/><path class="au-cue" d="M-20 0h40" stroke="#37a5bf" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>`;
  };


  // Shared chart-capable registry. Preserve exact brand-specific fronts and unit gates.
  const nativeGroups = [
    {models:AIRTHINGS, options:airthingsOptions, prefix:'at', cls:'airthings', title:p=>'Airthings '+p.name, front:airthingsFront, read:airthingsMeasurement},
    {models:AIRGRADIENT, options:airgradientOptions, prefix:'ag', cls:'airgradient', title:p=>'AirGradient '+p.name, front:agFront, read:agMeasurement},
    {models:AWAIR_UHOO, options:auOptions, prefix:'au', cls:'awair-uhoo', title:p=>p.name, front:auFront, read:auMeasurement},
  ];
  const categoryRegistry = new Map([
    ...Object.entries(AIR).map(([key,label])=>[key,{kind:"chart",cls:"sonoff",prefix:"sn",p:{model:key,name:label,metrics:airMetrics(key)},label:"SONOFF "+label,title:p=>"SONOFF "+p.name,read:reading}]),
    ...nativeGroups.flatMap(g=>g.options().map(o=>[o.value,{...g,p:g.models[o.value],kind:'chart',label:o.label}])),
    ...inkOptions('air').map(o=>[o.value,{kind:'ink',p:inkModel(o.value,'air'),label:o.label}]),
    ...Object.entries(Q_AIR).map(([key,p])=>[key,{kind:'qingping',p,label:p.label}]),
  ]);
  const categoryProfile = c => categoryRegistry.get(c?.model);
  const nativeProfile = c => {const p=categoryProfile(c);return p?.kind==='chart'?p:null;};
  const namedOptions = () => [...categoryRegistry].map(([value,p])=>({value,label:p.label}));
  const namedModel = c => !!categoryProfile(c);
  // Never auto-combine two selected hardware devices into a single named front.
  // Explicit manual overrides, including false, retain precedence.
  const namedConfig = (c,input,keys) => {
    const one=[].concat(input.device||[]).filter(Boolean).length===1;
    const out={...c,tap_action:null,hold_action:null,double_tap_action:null,extra_controls:[],extra_tiles:[]};
    for(const k of Object.keys(out))if(k.startsWith('entity_')&&!keys.includes(k))out[k]=false;
    for(const k of keys)out[k]=Object.prototype.hasOwnProperty.call(input,k)?input[k]:(one?c[k]:undefined);
    return out;
  };
  class ApplianceAirQualityCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if (Q_AIR[c?.model]) return { _: 'humidity battery', entity_temperature: '$temperature', ...(Q_AIR[c.model].pressure?{entity_pressure:'sensor@atmospheric_pressure;sensor@pressure'}:{entity_co2:'sensor@carbon_dioxide'}),
        ...(Q_AIR[c.model].pm ? { entity_pm25: 'sensor@pm25', entity_pm10: 'sensor@pm10' } : {}) };

      if(nativeProfile(c)?.cls==='airgradient')return {_: 'humidity',entity_temperature:'$temperature',entity_co2:'sensor@carbon_dioxide',entity_pm1:'sensor@pm1!raw',entity_pm25:'sensor@pm25!raw',entity_pm10:'sensor@pm10!raw',entity_voc:'sensor:voc_index',entity_nox:'sensor:nox_index'};
      return {
        _: 'humidity', entity_co2: 'sensor@carbon_dioxide', entity_pm1: 'sensor@pm1', entity_pm25: 'sensor@pm25', entity_pm4: 'sensor@pm4', entity_pm10: 'sensor@pm10',
        entity_voc: 'sensor@volatile_organic_compounds_parts;sensor@volatile_organic_compounds!formaldehyde|hcho', entity_temperature: '$temperature', entity_nox: 'sensor:nox_index',
        entity_co: 'sensor@carbon_monoxide', entity_no2: 'sensor@nitrogen_dioxide', entity_o3: 'sensor@ozone', entity_radon: 'sensor@radon!longterm|long',
        entity_radon_long_term: 'sensor:radon_longterm_avg', entity_pressure: 'sensor@atmospheric_pressure;sensor@pressure', entity_noise: 'sensor@sound_pressure',
        entity_illuminance: 'sensor@illuminance',
      };
    }
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const f = (...cls) => ids.find((i) => i.startsWith('sensor.') && cls.includes(dc(i))) || '';
      const cfg = { entity_co2: f('carbon_dioxide'), entity_pm25: f('pm25'), entity_pm10: f('pm10'), entity_voc: f('volatile_organic_compounds', 'volatile_organic_compounds_parts'), entity_humidity: f('humidity'), entity_temperature: f('temperature') };
      const opt = { entity_pm1: f('pm1'), entity_nox: f('nitrogen_oxide'), entity_no2: f('nitrogen_dioxide'), entity_o3: f('ozone'), entity_co: f('carbon_monoxide'), entity_pressure: f('atmospheric_pressure', 'pressure'), entity_noise: f('sound_pressure'), entity_illuminance: f('illuminance') };
      for (const [k, v] of Object.entries(opt)) if (v) cfg[k] = v;
      return cfg;
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      const model=nativeProfile(c), profile=categoryProfile(c), ink=profile?.kind==='ink'?profile.p:null, qm=profile?.kind==='qingping'?profile.p:null;
      const keys= model?model.p.metrics.map(k=>METRICS[k].opt):ink?ink.keys.map(k=>'entity_'+k):qm?[qm.pressure?'entity_pressure':'entity_co2','entity_temperature','entity_humidity','entity_battery',...(qm.pm?['entity_pm25','entity_pm10']:[])]:[];
      if(namedModel(c))c=namedConfig(c,this._dvIn||c,keys);
      if(airModel(c.model))c={show_chart:false,show_sparklines:false,view:"front",...c};
      if(qm)c={...c,show_status:false,show_chart:false,show_sparklines:false};
      if(ink)c=inkSafeConfig(c,ink);
      if (window.applianceSize) window.applianceSize(this, c);
      if (!namedModel(c) && !(c.device && c.device.length) && !ORDER.some((k) => c[METRICS[k].opt])) throw new Error('At least one sensor is required (entity_co2, entity_pm25, entity_pm10, entity_voc, entity_nox, entity_co, ...)');
      this._c = { show_status: true, show_chart: true, show_sparklines: true, ...c };
      const ap=nativeProfile(c); this._airMapped=ap?ap.p.metrics.filter(k=>typeof c[METRICS[k].opt]==="string"&&c[METRICS[k].opt]):null;
      if(this._ro){this._ro.disconnect();this._ro=null;}
      this._built = false; this._qaCue?.cancel(); this._qaLast=null; this._qaCue=null; this._hist = null; this._histAt = 0; this._live = {}; this._spkCache = {};
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c, this._c.show_chart === false && this._c.show_sparklines === false ? 0 : 60000); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _locale(dates) { return window.applianceLocale ? window.applianceLocale(this._c, this._hass, dates) : this._lang(); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _metricKeys() { return this._airMapped || ORDER; }
    _sample(id,raw) {const k=airModel(this._c.model)&&airMetrics(this._c.model).find(key=>this._c[METRICS[key].opt]===id);return k?reading(k,id,{state:raw,attributes:this._st(id)?.attributes}):NaN;}
    _airValue(k,id,s) { const p=nativeProfile(this._c); return p?p.read(k,id,s,this._hass?.entities):this._num(s); }
    _dec(k,v,unit) { return airthingsProfile(this._c)&&["radon","radon_long_term"].includes(k)&&/^pci/i.test(String(unit))?2:dec(k,v); }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); else if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _fmt(v, d) {
      const loc = this._locale(), key = `${loc}|${d}`;
      let nf = NF_CACHE.get(key);
      if (nf === undefined) {
        try { nf = new Intl.NumberFormat(loc, { maximumFractionDigits: d }); } catch (e) { nf = null; }
        NF_CACHE.set(key, nf);
      }
      return nf ? nf.format(v) : String(Math.round(v * 10 ** d) / 10 ** d);
    }
    _isF(s) {
      const u = String((s && s.attributes && s.attributes.unit_of_measurement) || (this._hass && this._hass.config && this._hass.config.unit_system && this._hass.config.unit_system.temperature) || '');
      return /f/i.test(u);
    }

    // seuils : option thresholds {co2: [a, b, c], …} sinon seuils par défaut (COV : adaptés à l'unité de l'entité)
    _th(k, s) {
      const o = this._c.thresholds && this._c.thresholds[k];
      if (Array.isArray(o) && o.length === 3 && o.every((x) => isFinite(Number(x)))) return o.map(Number);
      if (!METRICS[k].th) return null;
      const rawUnit = String((s && s.attributes && s.attributes.unit_of_measurement) || '').toLowerCase();
      const u=nativeProfile(this._c)?rawUnit.replace(/μ/g,'µ').replace(/\s/g,''):rawUnit;
      if (k === 'voc') return u.includes('µg') || u.includes('ug') || u.includes('mg') ? (u.includes('mg') ? [.3, 1, 3] : [300, 1000, 3000]) : u === 'ppm' ? [.22, .66, 2.2] : u === '' || u.includes('index') ? [100, 200, 300] : METRICS.voc.th;
      // formaldéhyde : seuils en µg/m³ convertis (mg/m³ ÷ 1000 ; 1 ppb ≈ 1,23 µg/m³)
      if (k === 'hcho') return u.includes('mg') ? [.03, .06, .1] : u === 'ppb' ? [24, 49, 81] : u === 'ppm' ? [.024, .049, .081] : METRICS.hcho.th;
      if (k === 'co2' && u === '%') return [.08, .1, .15];
      const cv = UCONV[k];
      if (cv) { const f = Object.keys(cv).find((p) => u.startsWith(p)); if (f) return METRICS[k].th.map((t) => +(t * cv[f]).toPrecision(3)); }
      return METRICS[k].th;
    }
    // plage de confort dans l'unité de l'entité (température en °F, pression convertie depuis l'hPa)
    _cmf(k, s) {
      const M = METRICS[k].comfort;
      if (k === 'temperature') return this._isF(s) ? M.map((v) => +(v * 1.8 + 32).toFixed(1)) : M;
      if (k !== 'pressure') return M;
      const f = PFAC[String((s && s.attributes && s.attributes.unit_of_measurement) || '').toLowerCase().replace(/\s/g, '')] || 1;
      return M.map((v) => v / f);
    }
    // niveau 0 (bon) … 3 (mauvais) d'une valeur
    _level(k, v, s) {
      if (!isFinite(v)) return -1;
      const M = METRICS[k];
      if (M.comfort) {
        const u = String((s && s.attributes && s.attributes.unit_of_measurement) || '');
        const x = k === 'temperature' && this._isF(s) ? (v - 32) / 1.8 : v, [a, b, c, d] = k === 'pressure' ? this._cmf(k, s) : M.comfort, m = (M.cm || 8) / (k === 'pressure' ? (PFAC[u.toLowerCase().replace(/\s/g, '')] || 1) : 1);
        return x >= a && x <= b ? 0 : x >= c && x <= d ? 1 : (x < c - m || x > d + m) ? 3 : 2;
      }
      const th = this._th(k, s);
      return th ? th.filter((t) => v >= t).length : 0;
    }

    // historique 24 h du recorder (toutes les entités en un appel, rafraîchi toutes les 10 min) + valeurs vues en direct
    _loadHist() {
      const h = this._hass, ids = this._metricKeys().map((k) => this._c[METRICS[k].opt]).filter(Boolean);
      if (!ids.length || this._histBusy || Date.now() - this._histAt < 10 * 60000 || !h || typeof h.callWS !== 'function') return;
      this._histBusy = true; this._histAt = Date.now();
      const end = Date.now(), start = end - 24 * 3600e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((r) => {
          const out = {};
          ids.forEach((id) => { out[id] = ((r && r[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: nativeProfile(this._c)?this._airValue(this._metricKeys().find(k=>this._c[METRICS[k].opt]===id),id,{...this._st(id),state:p.s}):parseFloat(p.s) })).filter((p) => isFinite(p.v) && isFinite(p.t)); });
          this._hist = out;
        }).catch(() => { this._hist = null; })
        // l'historique vient d'arriver : les courbes des tuiles, dessinées vides en attendant, sont à refaire (#1051)
        .finally(() => { this._histBusy = false; this._spkCache = {}; if (this._hass) this._render(); });
    }
    _series(id) {
      const now = Date.now(), k=this._metricKeys().find(k=>this._c[METRICS[k].opt]===id),cur = this._airValue(k,id,this._st(id)), L = (this._live[id] = this._live[id] || []);
      if (isFinite(cur) && (!L.length || now - L[L.length - 1].t > 60000)) L.push({ t: now, v: cur });
      while (L.length && L[0].t < now - 24 * 3600e3) L.shift();
      if(nativeProfile(this._c)&&!Number.isFinite(cur))return [];
      const H = ((this._hist && this._hist[id]) || []).filter((p) => p.t >= now - 24 * 3600e3);
      const lastH = H.length ? H[H.length - 1].t : 0;
      const pts = [...H, ...L.filter((p) => p.t > lastH)];
      if (isFinite(cur)) pts.push({ t: now, v: cur });
      return pts;
    }
    // regroupe en n cases (moyenne), une case vide reprend la dernière valeur
    _bucket(pts, n) {
      const end = Date.now(), start = end - 24 * 3600e3, step = (end - start) / n, out = [];
      let i = 0, last = null;
      while (i < pts.length && pts[i].t < start) { last = pts[i].v; i++; }
      for (let k = 0; k < n; k++) {
        const b1 = start + (k + 1) * step; let s = 0, c = 0;
        while (i < pts.length && pts[i].t < b1) { s += pts[i].v; c++; last = pts[i].v; i++; }
        out.push(c ? s / c : last);
      }
      return out;
    }

    connectedCallback() {
      if (this._built && this._card && !this._ro && typeof ResizeObserver !== 'undefined') this._observeResize();
    }
    disconnectedCallback() {
      if (this._ro) { this._ro.disconnect(); this._ro = null; }
    }
    _observeResize() {
      if (typeof ResizeObserver === 'undefined' || !this._card) return;
      this.disconnectedCallback();
      this._ro = new ResizeObserver(() => {
        const w = Math.round(this._card.clientWidth || 0);
        if (w && w !== this._lastW && this._lastRow) { this._lastW = w; this._drawChart(this._lastRow); }
      });
      this._ro.observe(this._card);
    }

    _title() { const ap=nativeProfile(this._c); return this._c.name || (ap?ap.title(ap.p):USP.has(this._c.model) ? USP.title(this._c.model) : this._t('name')); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const tileHtml = (k) => `<div class="tile hide" data-k="${k}" role="button" tabindex="0"><div class="l"><ha-icon icon="${METRICS[k].icon}"></ha-icon><span></span></div><div class="v"></div><svg viewBox="0 0 100 22" preserveAspectRatio="none"></svg></div>`;
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="aq-wrap">
        <div class="head"><div class="title" id="aqtitle"></div><div class="badge" id="aqbadge"></div></div>
        <div class="hero">${airModel(this._c.model)?airFace(this._c.model,this._c.view):nativeProfile(this._c)?nativeProfile(this._c).front(nativeProfile(this._c).p,this._title()):USP.has(this._c.model) ? USP.svg(this._title()) : face(this._title())}<div class="sub" id="aqsub"></div><div class="hero-extra">${tileHtml('illuminance')}</div></div>
        <div class="tiles">${ORDER.filter((k) => k !== 'illuminance').map(tileHtml).join('')}</div>
        <div class="chart hide" id="aqchart"><div class="ct"><b id="aqct"></b><span class="cv" id="aqcv"></span></div><div id="aqcc"></div></div>
      </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg.face,svg.usp,svg.sn-air'), () => this._more(this._sel && this._c[METRICS[this._sel].opt]));
      const selectTile = (el) => { this._sel = el.dataset.k; this._userSel = true; this._render(); };
      root.querySelectorAll('.tile').forEach((el) => {
        el.addEventListener('click', () => selectTile(el));
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectTile(el); } });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
      // la courbe est dessinee a la largeur du conteneur : la redessiner quand la carte est redimensionnee
      this._observeResize();
    }

    _qaRead(id,k) {
      const s=/^sensor[.]/.test(id||'')?this._st(id):null,a=s?.attributes||{},raw=s?.state;
      const cls={co2:'carbon_dioxide',pm25:'pm25',pm10:'pm10',temperature:'temperature',humidity:'humidity',battery:'battery',pressure:'atmospheric_pressure'}[k],
        units={co2:['ppm'],pm25:['µg/m³','μg/m³','ug/m³'],pm10:['µg/m³','μg/m³','ug/m³'],temperature:['°C','°F'],humidity:['%'],battery:['%'],pressure:['hPa','mbar','kPa','Pa','bar','inHg','mmHg']}[k];
      if(!s||(a.device_class&&a.device_class!==cls&&!(k==='pressure'&&a.device_class==='pressure'))||!units.includes(a.unit_of_measurement)||!/^-?[0-9]+(?:[.][0-9]+)?$/.test(String(raw)))return {v:NaN,unit:''};
      let v=Number(raw),u=a.unit_of_measurement;
      if(!Number.isFinite(v)||(k!=='temperature'&&v<0)||(['humidity','battery'].includes(k)&&v>100))return {v:NaN,unit:''};
      if(k==='temperature'&&window.applianceTemp){const tmp=window.applianceTemp(this._hass,this._c);v=tmp.conv(v,s);u=tmp.unit;}
      return {v,unit:u};
    }
    _qaBuild() {
      const r=this.shadowRoot||this.attachShadow({mode:'open'}),c=this._c,m=Q_AIR[c.model],
        keys=[m.pressure?'pressure':'co2',...(m.pm?['pm25','pm10']:[]),'temperature','humidity','battery'];
      r.innerHTML=`<style>${CSS}${QACSS}</style><ha-card class="q-air"><div class="qtitle" id="qatitle"></div>${qairSVG(c.model)}
      <div class="qa-grid">${keys.map(k=>`<div class="qa-value" data-k="${k}" role="button" tabindex="0"><span class="qa-label"></span><span class="qa-num"></span></div>`).join('')}</div></ha-card>`;
      const front=r.querySelector('.qair-front'),moreFront=()=>this._more(this._c.entity_co2||this._c.entity_pressure||this._c.entity_temperature||this._c.entity_humidity);
      front.setAttribute('tabindex','0');front.setAttribute('role','button');front.addEventListener('click',moreFront);front.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();moreFront();}});
      for(const el of r.querySelectorAll('.qa-value')){const more=()=>this._more(this._c['entity_'+el.dataset.k]);el.addEventListener('click',more);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();more()}})}
      this._root=r;this._card=r.querySelector('ha-card');this._built=true;
    }
    _qaRender() {
      if(!this._built)this._qaBuild();
      const c=this._c,r=this._root,$=id=>r.getElementById(id),m=Q_AIR[c.model],
        keys=[m.pressure?'pressure':'co2',...(m.pm?['pm25','pm10']:[]),'temperature','humidity','battery'], values=Object.fromEntries(keys.map(k=>[k,this._qaRead(c['entity_'+k],k)])),
        low=Number.isFinite(values.battery.v)&&values.battery.v<(Number(c.battery_low)>=0?Number(c.battery_low):20);
      this._card.className=`q-air${low?' qa-low':''}${c.animations===false?' noanim':''}`;
      $('qatitle').textContent=c.name||m.label;
      const format=(k)=>{const {v,unit}=values[k];return Number.isFinite(v)?this._fmt(v,k==='temperature'||k==='pressure'?1:0)+(unit?' '+unit:''):'--'};
      const main=values[m.pressure?'temperature':'co2'];
      $('qaco2').textContent=Number.isFinite(main.v)?this._fmt(main.v,m.pressure?1:0):'--';
      $('qaco2unit').textContent=m.pressure?(Number.isFinite(main.v)?main.unit:''):Number.isFinite(main.v)?'CO₂ · ppm':'CO₂';
      if($('qapressure')){
        const p=values.pressure,fac={hPa:.1,mbar:.1,kPa:1,Pa:.001,bar:100,inHg:3.386389,mmHg:.133322}[p.unit];
        $('qapressure').textContent=Number.isFinite(p.v)&&fac?this._fmt(p.v*fac,2)+' kPa':'--';
      }
      if($('qatemp'))$('qatemp').textContent=format('temperature');
      if($('qahum'))$('qahum').textContent=format('humidity');
      for(const el of r.querySelectorAll('.qa-value')){const k=el.dataset.k,{v,unit}=values[k];el.hidden=!c['entity_'+k];el.classList.toggle('qa-low',k==='battery'&&low);
        el.querySelector('.qa-label').textContent=k==='battery'?QB[this._lang()]?.battery||QB.en.battery:this._l(k);
        const val=el.querySelector('.qa-num');val.replaceChildren(Number.isFinite(v)?this._fmt(v,k==='temperature'||k==='pressure'?1:0):'--');if(Number.isFinite(v)&&unit){const sm=document.createElement('small');sm.textContent=' '+unit;val.append(sm)}}
      r.querySelector('.qair-front').setAttribute('aria-label',[c.name||m.label,...keys.filter(k=>k!=='battery'&&c['entity_'+k]).map(k=>this._l(k)+' '+format(k))].join(' · '));
      const next=keys.filter(k=>k!=='battery').map(k=>Number.isFinite(values[k].v)?values[k].v:null),
        changed=!!this._qaLast&&next.some((v,i)=>v!==null&&v!==this._qaLast[i]),lost=!!this._qaLast&&next.some((v,i)=>v===null&&this._qaLast[i]!==null),cue=$('qachange'),reduced=c.animations===false||matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(this._qaCue&&(lost||reduced)){this._qaCue.cancel();this._qaCue=null;cue.classList.remove('on')}
      if(changed&&!reduced){if(this._qaCue)this._qaCue.cancel();cue.classList.add('on');const a=cue.animate([{opacity:1},{opacity:.25}],{duration:550,easing:'ease-out'});this._qaCue=a;a.onfinish=()=>{if(this._qaCue===a){cue.classList.remove('on');this._qaCue=null;}}}
      this._qaLast=next;
    }

    _render() {
      const profile=categoryProfile(this._c);
      if(profile?.kind==='qingping')return this._qaRender();
      if(profile?.kind==='ink')return inkRender(this,profile.p);
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      if (c.show_chart !== false || c.show_sparklines !== false) this._loadHist();
      const ap=nativeProfile(c);
      const rows = this._metricKeys().filter((k) => c[METRICS[k].opt]).map((k) => {
        const id = c[METRICS[k].opt], s = this._st(id), v = this._airValue(k,id,s), lv = this._level(k, v, s);
        const u = s && s.attributes && s.attributes.unit_of_measurement;
        return { k, id, s, v, lv, M: METRICS[k], unit: u || (k === 'voc' && s ? 'index' : METRICS[k].unit) };
      });
      const live = rows.filter((x) => x.lv >= 0);
      // pire polluant (humidité et température exclues de l'indicateur)
      const pol = live.filter((x) => x.M.poll);
      const worst = pol.reduce((a, x) => (!a || x.lv > a.lv ? x : a), null);
      const level = !live.length ? -1 : worst ? worst.lv : Math.max(...live.map((x) => x.lv));
      const lvC = Math.max(0, level);
      card.className = `${level < 0 ? 'unavailable' : 'lv' + lvC}${c.animations === false ? ' noanim' : ''}${ap?' '+ap.cls:''}`;
      r.getElementById('aqtitle').textContent = this._title();
      const badge = r.getElementById('aqbadge'); badge.textContent = ap ? (live.length ? `${live.length}/${rows.length}` : this._t('unavailable')) : level < 0 ? this._t('unavailable') : this._t(LEVELS[lvC]); badge.style.display = c.show_status === false ? 'none' : '';
      // anneau : remplissage = niveau (¼ → plein), visage et bouche
      if (airModel(c.model)) airUpdate(this,rows);
      else if (ap) r.querySelector("."+ap.cls+"-front").setAttribute("data-"+ap.prefix+"-report",live.length===0?"missing":live.length<rows.length?"partial":"ready");
      else if (USP.has(c.model)) USP.draw(this, (Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id]), level < 0 && rows.some((x) => x.s && x.s.state === 'unknown') && !rows.some((x) => !x.s || x.s.state === 'unavailable') ? -2 : level);
      else r.getElementById('aqring').setAttribute('stroke-dasharray', `${(level < 0 ? 0 : (lvC + 1) / 4 * 414.7).toFixed(1)} 415`), r.getElementById('aqmouth').setAttribute('d', MOUTH[lvC]);
      if (!ap && !USP.has(c.model)) r.getElementById('aqextra').innerHTML = lvC === 3 ? '<path d="M-26 -22 L-10 -17M26 -22 L10 -17" stroke="#2b2f36" stroke-width="3" stroke-linecap="round"/>' : lvC === 2 ? '<path d="M30 -2 q4 7 0 11 q-4 -4 0 -11Z" fill="#6ab7ff"/>' : '';
      card.classList.toggle('sn-small',airModel(c.model)&&!!c.compact);
      r.getElementById('aqsub').textContent = ap ? '' : level < 0 ? '' : lvC === 0 || !worst ? this._t('all_good') : `${this._t('main')} : ${this._l(worst.k)} ${this._fmt(worst.v, dec(worst.k, worst.v))} ${worst.unit}`;

      // choix de la mesure du graphique : celle cliquée, sinon la pire, sinon la première
      if (!this._sel || !rows.find((x) => x.k === this._sel) || !this._userSel) this._sel = (worst || rows[0] || {}).k;
      const COL = ['var(--aq-c0)', 'var(--aq-c1)', 'var(--aq-c2)', 'var(--aq-c3)'];
      ORDER.forEach((k) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), x = rows.find((y) => y.k === k);
        el.classList.toggle('hide', !x);
        if (!x) return;
        el.style.setProperty('--tc', x.lv < 0 ? '#8a929a' : ap&&k==='illuminance'&&!this._th(k,x.s)?'#617a8b':COL[x.lv]);
        el.classList.toggle('sel', this._sel === k && c.show_chart !== false);
        const ic = window.applianceIcon ? window.applianceIcon(c, k, METRICS[k].icon) : METRICS[k].icon;
        const ico = el.querySelector('.l ha-icon'); if (ico && ico.getAttribute('icon') !== ic) ico.setAttribute('icon', ic);
        el.querySelector('.l span').textContent = this._l(k);
        const d = this._dec(k, x.v, x.unit), small = document.createElement('small'); small.textContent = isFinite(x.v) ? x.unit : '';
        el.querySelector('.v').replaceChildren(isFinite(x.v) ? this._fmt(x.v, d) : '--', small);
        const sv = el.querySelector('svg'); sv.style.display = c.show_sparklines === false ? 'none' : '';
        if (c.show_sparklines !== false) {
          const spkKey = `${x.id}|${this._histAt}|${Math.floor(Date.now() / 60000)}|${isFinite(x.v) ? x.v : ''}`;
          if (this._spkCache[k] !== spkKey) {
            this._spkCache[k] = spkKey;
            const b = this._bucket(this._series(x.id), 36).map((v) => (v == null ? NaN : v)), f = b.filter(isFinite);
            if (f.length > 1) {
              const mn = Math.min(...f), mx = Math.max(...f), rg = mx - mn || 1;
              const P = b.map((v, i) => (isFinite(v) ? [i / (b.length - 1) * 100, 19 - (v - mn) / rg * 16] : null)).filter(Boolean);
              sv.innerHTML = `<polyline points="${P.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--tc)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".85"/>`;
            } else sv.replaceChildren();
          }
        }
      });
      this._lastRow = rows.find((x) => x.k === this._sel);
      this._drawChart(this._lastRow);
    }

    // courbe 24 h de la mesure choisie, avec bandes de seuils colorées et infobulle
    _drawChart(x) {
      const r = this._root, box = r.getElementById('aqchart'), c = this._c;
      box.classList.toggle('hide', !x || c.show_chart === false);
      if (!x || c.show_chart === false) return;
      const COL = ['var(--aq-c0)', 'var(--aq-c1)', 'var(--aq-c2)', 'var(--aq-c3)'];
      r.getElementById('aqct').textContent = `${this._l(x.k)} · ${this._t('last24')}`;
      const cv = r.getElementById('aqcv'); cv.textContent = isFinite(x.v) ? `${this._fmt(x.v, this._dec(x.k, x.v, x.unit))} ${x.unit}` : ''; box.style.setProperty('--tc', x.lv < 0 ? '#8a929a' : airthingsProfile(c)&&x.k==='illuminance'&&!this._th(x.k,x.s)?'#617a8b':COL[x.lv]);
      const cc = r.getElementById('aqcc'), pts = this._series(x.id).filter((p) => isFinite(p.v));
      this._lastW = Math.round((this._card && this._card.clientWidth) || 0);
      if (USP.has(c.model)) { const w = cc.clientWidth || 320; box.classList.add('usp-chart'); box.style.setProperty('--uh', `${Math.round(115 * Math.min(1, w / 320))}px`); }
      if (pts.length < 2) { cc.innerHTML = `<div class="msg">${esc(this._t(this._hist === null && this._histAt ? 'no_history' : 'loading'))}</div>`; return; }
      const cw = Math.round(cc.clientWidth || (this._card && this._card.clientWidth - 40) || 0);
      const now = Date.now(), t0 = now - 24 * 3600e3, W = Math.max(320, cw || 320), H = 115, L = 34, R = 6, Tp = 8, B = 20, iw = W - L - R, ih = H - Tp - B;
      const vals = pts.map((p) => p.v), th = this._th(x.k, x.s) || null;
      let lo = Math.min(...vals), hi = Math.max(...vals);
      if (th) { lo = Math.min(lo, 0); hi = Math.max(hi, th[0] * 1.15); } else { const m = (hi - lo) * .15 || 1; lo -= m; hi += m; }
      const X = (t) => L + (t - t0) / (now - t0) * iw, Y = (v) => Tp + (1 - (v - lo) / (hi - lo)) * ih;
      let g = '';
      // bandes de seuils (polluants) ou plage de confort (humidité, température)
      if (th) {
        const e = [lo, ...th, Math.max(hi, th[2] * 1.2)], bandsHi = e[4];
        for (let i = 0; i < 4; i++) { const a = Math.min(e[i + 1], hi), b = Math.max(e[i], lo); if (a > b) g += `<rect x="${L}" y="${Y(a).toFixed(1)}" width="${iw}" height="${(Y(b) - Y(a)).toFixed(1)}" fill="${COL[i]}" opacity=".13"/>`; }
        let lastY = -99;
        th.forEach((t) => { if (t > lo && t < hi) { const yy = Y(t), show = Math.abs(yy - lastY) > 10; if (show) lastY = yy; g += `<line x1="${L}" x2="${W - R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" stroke="rgba(127,127,127,.35)" stroke-dasharray="3 3"/>${show ? `<text x="${L - 4}" y="${(yy + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--secondary-text-color)">${this._fmt(t, t < 10 ? 1 : 0)}</text>` : ''}`; } });
        void bandsHi;
      } else if (x.M.comfort) {
        const [a, b] = this._cmf(x.k, x.s); g += `<rect x="${L}" y="${Y(Math.min(b, hi)).toFixed(1)}" width="${iw}" height="${Math.max(0, Y(Math.max(a, lo)) - Y(Math.min(b, hi))).toFixed(1)}" fill="var(--aq-c0)" opacity=".13"/>`;
      }
      // axe du bas : -24 h, -12 h, maintenant
      [[0, '-24 h'], [.5, '-12 h'], [1, this._t('now')]].forEach(([f, lab]) => { g += `<text x="${(L + f * iw).toFixed(1)}" y="${H - 5}" text-anchor="${f === 0 ? 'start' : f === 1 ? 'end' : 'middle'}" font-size="9" fill="var(--secondary-text-color)">${esc(lab)}</text>`; });
      [lo, hi].forEach((v) => { if (!th) g += `<text x="${L - 4}" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--secondary-text-color)">${this._fmt(v, hi - lo < 5 ? Math.max(1, this._dec(x.k, v, x.unit)) : this._dec(x.k, v, x.unit))}</text>`; });
      const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('');
      const col = x.lv < 0 ? '#8a929a' : COL[x.lv];
      g += `<path d="${path}L${X(pts[pts.length - 1].t).toFixed(1)} ${Y(lo).toFixed(1)}L${X(pts[0].t).toFixed(1)} ${Y(lo).toFixed(1)}Z" fill="${col}" opacity=".16"/><path d="${path}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      const lp = pts[pts.length - 1]; g += `<circle cx="${X(lp.t).toFixed(1)}" cy="${Y(lp.v).toFixed(1)}" r="3.4" fill="${col}"/>`;
      g += '<g id="aqcur" style="display:none"><line y1="' + Tp + '" y2="' + (Tp + ih) + '" stroke="var(--secondary-text-color)" stroke-width="1" opacity=".6"/><circle r="3.6" fill="var(--primary-text-color)"/></g>';
      cc.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(this._l(x.k))}">${g}<rect x="${L}" y="${Tp}" width="${iw}" height="${ih}" fill="transparent" id="aqhit"/></svg>`;
      // infobulle : valeur et heure du point le plus proche
      const svg = cc.querySelector('svg'), cur = svg.querySelector('#aqcur'), hit = svg.querySelector('#aqhit'), vEl = r.getElementById('aqcv'), base = vEl.textContent;
      const move = (ev) => {
        const rc = svg.getBoundingClientRect(), px = (ev.clientX - rc.left) / rc.width * W, t = t0 + Math.min(1, Math.max(0, (px - L) / iw)) * (now - t0);
        let best = pts[0]; for (const p of pts) if (Math.abs(p.t - t) < Math.abs(best.t - t)) best = p;
        cur.style.display = ''; cur.setAttribute('transform', `translate(${X(best.t).toFixed(1)} 0)`); cur.querySelector('circle').setAttribute('cy', Y(best.v).toFixed(1));
        const hhmm = window.applianceClock(this._hass, new Date(best.t), this._locale(true));
        vEl.textContent = `${this._fmt(best.v, this._dec(x.k, best.v, x.unit))} ${x.unit} · ${hhmm}`;
      };
      const leave = () => { cur.style.display = 'none'; vEl.textContent = base; };
      hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); hit.addEventListener('pointerleave', leave);
    }
  }
  customElements.define(TAG, ApplianceAirQualityCard);

  /* ---- éditeur visuel ---- */
  const PRIMARY_ED = ['co2', 'pm1', 'pm25', 'pm10', 'voc', 'humidity', 'temperature'];
  const EXTRA_ED = ORDER.filter((k) => !PRIMARY_ED.includes(k));
  class ApplianceAirQualityCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const changed=this._c.model!==e.detail.value.model;this._c = e.detail.value;if(changed||airModel(this._c.model))this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name) => ({ name, selector: { entity: { domain: 'sensor' } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const lang = window.applianceLang(T, this._c, this._hass);
      const tr = { ...T.en, ...T[lang] }, moreTitle = (T[lang] || T.en).more_sensors || T.en.more_sensors || 'Additional sensors';
      this._form.hass = this._hass;
      this._form.data = airModel(this._c.model)?{view:"front",show_chart:false,show_sparklines:false,...this._c}:this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: tr.model_face }, ...USP.options('unifi_air_quality'), ...namedOptions()] } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        ...PRIMARY_ED.map((k) => ent(METRICS[k].opt)),
        { type: 'expandable', name: '', title: moreTitle, flatten: true, schema: EXTRA_ED.map((k) => ent(METRICS[k].opt)) },
        { name: 'thresholds', selector: { object: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_sparklines'), bool('show_chart'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      const ap=nativeProfile(this._c), ink=inkModel(this._c.model,'air');
      const basic=this._form.schema.filter(f=>['device','name','model','illustration_size','transparent'].includes(f.name));
      if(ap||ink){
        basic[0]={name:'device',selector:{device:{multiple:false}}};
        this._form.schema=[...basic,...(ap?ap.p.metrics:ink.keys).map(k=>ent('entity_'+k)),
          ...(airModel(this._c.model)?[{name:"view",selector:{select:{options:["front","side"].map(value=>({value,label:tr["v_"+value]}))}}}, {name:"compact",selector:{boolean:{}}}]:[]),
          ...(ap?this._form.schema.filter(f=>['thresholds','labels'].includes(f.name)):[]),
          ...(ap?[bool('show_status'),bool('show_sparklines'),bool('show_chart')]:[]),bool('animations'),window.applianceLanguageField(T)];
      }
      if (Q_AIR[this._c.model]) this._form.schema = [
        { name:'device',selector:{device:{multiple:false}} }, {name:'name',selector:{text:{}}},
        { name:'model',selector:{select:{mode:'dropdown',options:[{value:'',label:tr.model_face},...USP.options('unifi_air_quality'),...namedOptions()]}} },
        ...[Q_AIR[this._c.model].pressure?'entity_pressure':'entity_co2',...(Q_AIR[this._c.model].pm?['entity_pm25','entity_pm10']:[]),'entity_temperature','entity_humidity','entity_battery'].map(ent),
        {name:'battery_low',selector:{number:{min:1,max:100,step:1,mode:'box',unit_of_measurement:'%'}}}, window.applianceTempField,window.applianceLanguageField(T),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {type:'grid',name:'',schema:[bool('animations'),{name:'transparent',selector:{boolean:{}}}]}
      ];
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceAirQualityCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Qualité de l\'air : visage animé selon le pire polluant, CO₂, particules, COV, NOx, formaldéhyde, gaz, radon, humidité, température, pression, bruit, luminosité, courbes 24 h.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-quality.md',
  });
})();
