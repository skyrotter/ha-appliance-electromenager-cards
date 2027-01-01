  // INKBIRD front views: native HA Bluetooth sensor entities only. Source ledger in docs/cards/inkbird.md.
  const INK_T = /*@i18n inkbird*/{};
  const INKBIRD = Object.freeze({
    inkbird_ibs_th1: {group:'room',label:'IBS-TH1',finish:'White', shape:'disc', keys:['temperature','humidity','battery']},
    inkbird_ibs_th2: {group:'room',label:'IBS-TH2',finish:'White',shape:'square',keys:['temperature','humidity','battery']},
    inkbird_ibs_p01b: {group:'room',label:'IBS-P01B',finish:'White',shape:'pool',keys:['temperature','battery']},
    inkbird_ith_12s: {group:'room',label:'ITH-12S',finish:'White',shape:'slim',keys:['temperature','humidity','battery']},
    inkbird_ith_11_b: {group:'room',label:'ITH-11-B',finish:'White',shape:'pill',keys:['temperature','humidity','battery']},
    inkbird_ith_13_b: {group:'room',label:'ITH-13-B',finish:'White',shape:'lcd13',keys:['temperature','humidity','battery']},
    inkbird_ith_21_b: {group:'room',label:'ITH-21-B',finish:'White',shape:'lcd21',keys:['temperature','humidity','battery']},
    inkbird_iam_t1: {group:'air',label:'IAM-T1',finish:'White / Grey',shape:'eink',keys:['co2','temperature','humidity','pressure']},
    inkbird_iam_t2: {group:'air',label:'IAM-T2',finish:'White',shape:'circle',keys:['co2','temperature','humidity']},
    inkbird_ibt_2x: {group:'bbq',label:'IBT-2X',finish:'Black',shape:'bbq2',ports:2},
    inkbird_ibt_4xs: {group:'bbq',label:'IBT-4XS',finish:'Black / Orange',shape:'bbq4',ports:4},
    inkbird_ibt_6xs_black: {group:'bbq',label:'IBT-6XS',finish:'Black',shape:'bbq6',ports:6},
    inkbird_ibt_6xs_red: {group:'bbq',label:'IBT-6XS',finish:'Black / Red',shape:'bbq6',ports:6},
  });
  const inkModel = (key,group) => Object.prototype.hasOwnProperty.call(INKBIRD,key) && INKBIRD[key].group===group ? INKBIRD[key] : null;
  const inkOptions = group => Object.entries(INKBIRD).filter(([,m])=>m.group===group).map(([value,m])=>({value,label:'INKBIRD '+m.label+' — '+m.finish}));
  // Explicit sensor domain and reported units; no unit defaults or inferred alarm/occupancy.
  const INK_METRICS = {temperature:{dc:['temperature'],unit:['°C','°F','K']},humidity:{dc:['humidity'],unit:['%']},battery:{dc:['battery'],unit:['%']},co2:{dc:['carbon_dioxide'],unit:['ppm']},pressure:{dc:['pressure','atmospheric_pressure'],unit:['hPa','mbar','Pa','kPa','bar','inHg','mmHg','psi']}};
  const inkRead = (h,id,k) => {
    const s=typeof id==='string' && id.startsWith('sensor.') && h?.states?.[id], a=s?.attributes||{}, raw=String(s?.state??'').trim(), metric=INK_METRICS[k], unit=a.unit_of_measurement;
    if(!s || a.assumed_state || !metric || !metric.unit.includes(unit) || (a.device_class&&!metric.dc.includes(a.device_class)) || !/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw))return null;
    const v=Number(raw);if(!Number.isFinite(v)||(k==='battery'||k==='humidity')&&(v<0||v>100)||(k==='co2'||k==='pressure')&&v<0)return null;
    return {v,unit};
  };
  const inkSafeConfig=(c,m)=>{
    if(!m)return c;const wh=['device','model','variant','style','name','language','locale','animations','compact','transparent','illustration_size','show_status','entity_temperature','entity_humidity','entity_battery','entity_co2','entity_pressure','entity','probes'];
    return Object.fromEntries(Object.entries(c).filter(([k])=>wh.includes(k)));
  };
  const inkCSS=`
    :host{display:block;min-width:0}
    ha-card.inkbird{display:block;height:auto;padding:12px;box-sizing:border-box;min-width:0;overflow:hidden;font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif);container-type:inline-size}
    .ink-head{font-size:14px;font-weight:600;line-height:1.3;overflow-wrap:anywhere;margin-bottom:5px;color:var(--primary-text-color)}
    .ink-front{width:min(100%,calc(218px * var(--illus-scale,1)));height:auto;display:block;margin:0 auto 6px;overflow:visible}
    .ink-readings{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,84px),1fr));gap:6px}
    .ink-row{appearance:none;border:0;border-radius:10px;text-align:left;background:var(--secondary-background-color,rgba(127,127,127,.12));color:var(--primary-text-color);padding:7px;min-width:0;font:inherit;cursor:pointer}
    .ink-row:disabled{cursor:default;opacity:.7}
    .ink-row span{display:block;overflow-wrap:anywhere;font-size:10px;line-height:1.2;color:var(--secondary-text-color)}
    .ink-row b{font-size:13px;line-height:1.4;overflow-wrap:anywhere}
    .ink-row[data-known="false"] b{color:var(--secondary-text-color)}
    .ink-live{opacity:.9}.inkbird[data-known="false"] .ink-live{opacity:.38}
    .ink-progress{background:rgba(127,127,127,.22);height:3px;border-radius:2px;margin-top:4px;overflow:hidden}
    .ink-progress i{display:block;background:#3299c1;width:0%;height:100%;transition:width .45s ease-out}
    .ink-row[data-known="false"] .ink-progress i{transition:none!important;visibility:hidden}
    .ink-change{animation:inkbird-sample .68s ease-out}
    @keyframes inkbird-sample{0%{opacity:.4}100%{opacity:1}}
    .inkbird.noanim .ink-change{animation:none}.inkbird.noanim .ink-progress i{transition:none}
    .inkbird.transparent{background:transparent!important;box-shadow:none!important;}
    @container(max-width:180px){.ink-head{font-size:12px}.ink-row{padding:5px}.ink-row b{font-size:11px}.ink-readings{gap:4px}.ink-front{width:100%}}
    @media(prefers-reduced-motion:reduce){.ink-change{animation:none}.ink-progress i{transition:none}}
  `;
  const inkSVG=m=>{
    const sh=m.shape, label=m.label, finish=m.finish;
    const r=(x,y,w,h,rx,fill,stroke='#aeb4b7')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width=".55"/>`;
    const widthMap={pool:{temperature:43},slim:{temperature:43,humidity:41},lcd13:{temperature:67,humidity:67},lcd21:{temperature:75,humidity:75},eink:{co2:50,temperature:29,humidity:29},circle:{co2:55,humidity:29,temperature:29},bbq2:{probe1:65,'probe-index':18},bbq4:{probe1:65,'probe-index':18},bbq6:{probe1:69,'probe-index':18}};
    const t=(x,y,sz,key,fill='#202d30',extra='')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="600" text-anchor="middle" fill="${fill}" ${key?'data-ink="'+key+'" data-ink-max="'+(widthMap[sh]?.[key]||60)+'" class="ink-live"':''} ${extra}>${key?'—':label}</text>`;
    const brand=(x,y,fill='#4e6a78',sz=5.5)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${fill}">INKBIRD</text>`;
    const lcd=(x,y,w,h,rx=3)=>r(x,y,w,h,rx,'url(#ink-lcd)','#b7c1bb');
    const body=(x,y,w,h,rx)=>r(x,y,w,h,rx,'url(#ink-white)');
    const bevel=(x,y,w,h,rx)=>r(x,y,w,h,rx,'none','#fff');
    const display=(x,y,w,h)=>r(x,y,w,h,3,'url(#ink-glass)','#303740');
    let a='';
    if(sh==='disc'){
      a=`<ellipse cx="120" cy="118" rx="56" ry="5" fill="#20323c" opacity=".16"/><circle cx="120" cy="65" r="53" fill="url(#ink-white)" stroke="#bfc6ca" stroke-width=".65"/><circle cx="120" cy="65" r="30" fill="url(#ink-dish)" stroke="#e4e7e9" stroke-width=".55"/>${brand(120,68,'#505962',8)}<path d="M109 112h22m-19 3h16" stroke="#bac2c7" stroke-width="1.4" stroke-linecap="round"/>`;
    }else if(sh==='square'){
      a=body(68,12,104,104,18)+bevel(70,14,100,100,16)+`<circle cx="151" cy="28" r="6.5" fill="#c8cdd0"/><circle cx="85" cy="45" r="2.4" fill="#252b31"/>`+brand(120,89,'#20a4d3',8);
    }else if(sh==='pill'){
      a=body(87,9,66,112,13)+bevel(89,11,62,108,11)+r(93,17,54,94,10,'#f1f2f2','#d4d8da')+brand(120,67,'#a2a9ac',7)+`<path d="M112 115h16" stroke="#c2c8cb" stroke-width="2" stroke-linecap="round"/>`;
    }else if(sh==='pool'){
      a=`<path d="M88 62 L91 108 Q120 125 149 108 L152 62Z" fill="url(#ink-white)" stroke="#c6cbcf" stroke-width=".8"/><ellipse cx="120" cy="54" rx="55" ry="28" fill="url(#ink-white)" stroke="#c5cbd0" stroke-width=".75"/><ellipse cx="120" cy="50" rx="48" ry="20" fill="#e5e9e9" stroke="#fff" stroke-width=".65"/><ellipse cx="120" cy="50" rx="25" ry="13.5" fill="url(#ink-lcd)" stroke="#9facaa" stroke-width=".65"/><path d="M163 35v-11q2-8 7 0v12" fill="#e5e9e9" stroke="#d0d6d8" stroke-width=".6"/><circle cx="99" cy="64" r="2" fill="#29353d"/>`+t(120,54,11,'temperature')+brand(120,74,'#79818a',4.8);
    }else if(sh==='slim'){
      a=body(24,40,192,67,9)+bevel(26,42,188,63,8)+lcd(49,48,92,47,4)+t(73,77,14,'temperature')+t(117,77,14,'humidity')+r(151,50,17,9,5,'#e0e3e4')+r(151,82,17,9,5,'#e0e3e4')+`<circle cx="38" cy="71" r="3.2" fill="#283137"/><path d="M176 50l4 4-4 4v-8" fill="none" stroke="#647178" stroke-width=".7"/><text x="189" y="90" font-size="4.5" text-anchor="middle" fill="#677176">MIN/MAX</text>`+brand(180,74,'#20a4d3',8);
    }else if(sh==='lcd13'||sh==='lcd21'){
      const large=sh==='lcd21',x=large?30:50,w=large?180:140,y=14,h=105;
      a=body(x,y,w,h,8)+bevel(x+2,y+2,w-4,h-4,7)+lcd(x+9,y+8,w-18,h-32,3);
      a+=large?t(80,79,23,'temperature')+t(157,79,23,'humidity')+`<path d="M${x+17} 38h${w-34}" stroke="#75857c" stroke-opacity=".25"/><text x="120" y="35" font-size="9" text-anchor="middle" fill="#61736c">— : —</text>`:t(91,52,20,'temperature')+t(91,84,20,'humidity')+`<path d="M61 61h118M133 26v65" stroke="#63716a" stroke-opacity=".33"/><text x="155" y="43" font-size="7" text-anchor="middle" fill="#5a6761">MAX —</text><text x="155" y="54" font-size="7" text-anchor="middle" fill="#5a6761">MIN —</text><text x="155" y="75" font-size="7" text-anchor="middle" fill="#5a6761">MAX —</text><text x="155" y="86" font-size="7" text-anchor="middle" fill="#5a6761">MIN —</text>`;
      a+=brand(120,110,'#849197',7);
    }else if(sh==='eink'){
      a=body(67,9,106,112,7)+bevel(69,11,102,108,6)+r(77,23,86,65,1,'#e3e7e7','#ccd1d0')+t(111,59,24,'co2')+t(148,46,10,'temperature')+t(148,71,10,'humidity')+`<path d="M83 75H158" stroke="#a3aaad" stroke-dasharray="2 1.7" stroke-width="4"/>`+r(67,93,106,28,4,'url(#ink-fabric)','#777b7e')+brand(120,111,'#f0f2f2',7);
    }else if(sh==='circle'){
      a=body(75,6,90,120,13)+bevel(77,8,86,116,11)+`<circle cx="120" cy="49" r="35" fill="#c7e7f2" stroke="#b9d6e3" stroke-width=".7"/><circle cx="120" cy="49" r="31.5" fill="url(#ink-lcd)" stroke="#eef9ff" stroke-width=".85"/>`+t(120,47,20,'co2')+t(105,64,10,'humidity')+t(138,64,10,'temperature')+brand(120,75,'#6e838a',4.5)+r(118,91,4,19,2,'#a0aeb2','#8f9ea4');
    }else{
      const hex=sh==='bbq6',two=sh==='bbq2',accent=m.finish.includes('Red')?'#bd3e3b':sh==='bbq4'?'#f48014':'#555d62';
      if(hex){
        a=`<path d="M83 7H157L190 66L157 125H83L50 66Z" fill="url(#ink-black)" stroke="#15191c" stroke-width="1.4"/><path d="M85 17H155L182 66L155 115H85L58 66Z" fill="${accent}" stroke="#34393d" stroke-width=".8"/><path d="M87 21H153L178 66L153 111H87L62 66Z" fill="url(#ink-glass)" stroke="#151a1e" stroke-width=".75"/>`;
      }else{
        a=r(61,13,118,106,28,accent,'#30363b')+r(63,15,114,102,26,'url(#ink-black)','#21272a')+r(72,26,96,80,14,'url(#ink-glass)','#3a4145')+(sh==='bbq4'?r(99,110,42,8,2,accent,'#af641b'):'');
      }
      a+=brand(120,37,'#7a8083',7)+t(128,72,25,'probe1','#e04235')+r(72,61,13,16,3,'#2a2f32','#596066')+t(78.5,72,10,'probe-index','#f46b5f')+r(112,85,16,11,5,'#343a40','#373c40');
      // Physical port count is static; separate numbered readouts are dashboard telemetry, not the physical screen multiplex state.
      const ports=Array.from({length:m.ports},(_,i)=>{if(hex){const [px,py]=[[59,83],[68,97],[181,83],[172,97],[110,13],[130,13]][i];return `<text x="${px}" y="${py}" font-size="4.5" fill="#c3c7c9" text-anchor="middle">${i+1}</text>`;}const px=two?(i===0?70:170):80+i*27;return `<circle cx="${px}" cy="20" r="2.6" fill="#080b0d" stroke="#697074" stroke-width=".7"/>`;}).join('');a+=ports;
    }
    return `<svg class="ink-front" data-model="${label}" data-finish="${finish}" data-view="front" viewBox="0 0 240 130" role="img" aria-label="INKBIRD ${label} front">
      <defs>
      <linearGradient id="ink-white" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#e9edf0"/><stop offset=".8" stop-color="#ced5d9"/><stop offset="1" stop-color="#adb7be"/></linearGradient>
      <radialGradient id="ink-dish"><stop stop-color="#d4dbe0"/><stop offset=".62" stop-color="#e9edef"/><stop offset="1" stop-color="#fdfefe"/></radialGradient>
      <linearGradient id="ink-lcd" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e3e9df"/><stop offset=".5" stop-color="#c8d4c8"/><stop offset="1" stop-color="#aab8ae"/></linearGradient>
      <linearGradient id="ink-black" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#686e72"/><stop offset=".5" stop-color="#30353a"/><stop offset="1" stop-color="#171c21"/></linearGradient>
      <linearGradient id="ink-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#555c62"/><stop offset=".28" stop-color="#23282c"/><stop offset=".52" stop-color="#111519"/><stop offset="1" stop-color="#05080a"/></linearGradient>
      <pattern id="ink-fabric" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#757b7d"/><path d="M0 0h1v1H0zM1 1h1v1H1z" fill="#a7afb0" opacity=".38"/></pattern>
      </defs><g font-family="system-ui,sans-serif">${a}</g></svg>`;
  };
  const inkFields = (c,m)=>{
    if(m.ports){
      const raw=Array.isArray(c.probes)?c.probes:[c.entity];
      return Array.from({length:m.ports},(_,i)=>({key:'probe'+(i+1),metric:'temperature',id:typeof raw[i]==='string'?raw[i]:raw[i]?.entity,index:i+1}));
    }
    return m.keys.map(key=>({key,metric:key,id:c['entity_'+key]}));
  };
  const inkRender=(el,m)=>{
    const c=el._c,h=el._hass,root=el.shadowRoot||el.attachShadow({mode:'open'}),fields=inkFields(c,m);
    const signature=m.label+'|'+m.finish+'|'+fields.map(x=>x.id||'').join('|');
    if(!el._built||el._inkSignature!==signature||!root.querySelector('.inkbird')){
      root.innerHTML='<style>'+inkCSS+'</style><ha-card class="inkbird"><div class="ink-head"></div>'+inkSVG(m)+'<div class="ink-readings"></div></ha-card>';
      const grid=root.querySelector('.ink-readings');fields.forEach(f=>{
        const button=document.createElement('button');button.className='ink-row';button.type='button';button.dataset.key=f.key;button.disabled=typeof f.id!=='string'||!f.id.startsWith('sensor.');
        button.innerHTML='<span></span><b>—</b>'+(['humidity','battery'].includes(f.key)?'<div class="ink-progress"><i></i></div>':'');
        if(!button.disabled)button.addEventListener('click',()=>el._more(f.id));
        grid.appendChild(button);
      });el._built=true;el._inkSignature=signature;el._root=root;el._card=root.querySelector('ha-card');
    }
    const card=el._card,locale=window.applianceLocale(c,h),fmt=(r,short=false)=>r?r.v.toLocaleString(locale,{maximumFractionDigits:1})+(short?'':' ')+r.unit:'—';
    card.className='inkbird'+(c.animations===false?' noanim':'')+(c.transparent?' transparent':'');card.dataset.known='false';root.querySelector('.ink-head').textContent=c.name||'INKBIRD '+m.label;
    let first=null;
    fields.forEach(f=>{
      const rd=inkRead(h,f.id,f.metric),row=root.querySelector('.ink-row[data-key="'+f.key+'"]');
      const labels=INK_T[window.applianceLang(INK_T,c,h)]||INK_T.en;const cap=f.index?labels.probe+' '+f.index:labels[f.key];
      row.querySelector('span').textContent=cap;row.dataset.known=String(!!rd);if(rd){card.dataset.known='true';if(!first&&f.index)first={rd,index:f.index};}
      const value=fmt(rd);const b=row.querySelector('b');if(!rd)b.classList.remove('ink-change');
      if(b.textContent!==value){b.textContent=value;if(c.animations!==false&&rd){b.classList.remove('ink-change');void b.offsetWidth;b.classList.add('ink-change');}}
      const p=row.querySelector('.ink-progress i');if(p)p.style.width=rd?rd.v+'%':'0%';
      const dt=!m.ports&&root.querySelector('[data-ink="'+f.key+'"]');if(dt&&!rd)dt.classList.remove('ink-change');if(dt&&dt.textContent!==fmt(rd,true)){dt.textContent=fmt(rd,true);if(rd&&c.animations!==false){dt.classList.remove('ink-change');void dt.getBoundingClientRect();dt.classList.add('ink-change');}}
    });
    // Physical BBQ display is a symbolic first available mapped probe; not the device's
    // own rotation programme or alarm. All hardware slots remain visible as dashboard readings.
    if(m.ports){const a=root.querySelector('[data-ink="probe1"]'),b=root.querySelector('[data-ink="probe-index"]');const val=first?fmt(first.rd,true):'—';if(a.textContent!==val){a.textContent=val;if(first&&c.animations!==false){a.classList.remove('ink-change');void a.getBoundingClientRect();a.classList.add('ink-change');}}b.textContent=first?String(first.index):'—';}
    root.querySelectorAll('[data-ink-max]').forEach(t=>{t.removeAttribute('textLength');const max=+t.dataset.inkMax;if(t.getComputedTextLength()>max){t.setAttribute('textLength',max);t.setAttribute('lengthAdjust','spacingAndGlyphs');}});
  };
