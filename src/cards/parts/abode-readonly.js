  /* Abode native read-only profiles. The hardware itself is never a state-dependent control or LED. */
  const ABODE = (() => {
    const models={
      abode_gateway_gen2:{name:'Abode Smart Security Hub (Gen 2)',kind:'hub',finish:'black-white',w:43.18,h:195.58},
      abode_iota:{name:'Abode iota Hub',kind:'hub',finish:'black-white',w:77.72,h:178.05},
      abode_keypad_2:{name:'Abode Keypad 2',kind:'keypad',finish:'white-black',w:145,h:80},
      abode_mini_door_window:{name:'Abode Mini Door/Window Sensor',kind:'door',finish:'white',w:27.94,h:53.086},
    };
    const m=c=>Object.hasOwn(models,c?.model)?models[c.model]:null;
    const opts=kind=>Object.entries(models).filter(([,v])=>kind==='alarm'?v.kind!=='door':v.kind===kind).map(([value,v])=>({value,label:v.name}));
    const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const css=`
    :host{display:block;height:100%;container-type:inline-size}ha-card{height:100%;box-sizing:border-box;padding:12px;display:flex;flex-direction:column;gap:8px;overflow:hidden;min-width:0}
    .ab-title{font-size:14px;font-weight:600;color:var(--primary-text-color,#ddd);overflow-wrap:anywhere;line-height:1.25}
    .ab-art{width:min(100%,calc(168px * var(--illus-scale,1)));max-width:100%;margin:auto}
    .ab-art.ab-keypad{width:min(100%,calc(240px * var(--illus-scale,1)))}.ab-art svg{display:block;width:100%;height:auto}
    .ab-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
    .ab-row{padding:6px 7px;border-radius:8px;background:var(--ac-tile-bg,rgba(127,127,127,.10));min-width:0;overflow-wrap:anywhere}
    .ab-l{font-size:11px;color:var(--secondary-text-color,#a7afb7)}.ab-v{color:var(--primary-text-color,#ddd);font-size:14px;font-weight:600}
    .ab-svg.unavailable .ab-hardware,.ab-svg.unknown .ab-hardware{opacity:.55}
    .ab-mark{fill:#74808d;stroke:#c2c7cc;stroke-width:.65;opacity:.8;transition:fill .25s}
    .ab-svg.armed_home .ab-mark,.ab-svg.armed_away .ab-mark{fill:#62afe6;stroke:#bce7ff;animation:ab-pulse 2.6s ease-in-out infinite}
    .ab-svg.open .ab-mark,.ab-svg.battery-low .ab-bat{fill:#e7ab52;stroke:#f5d38f;animation:ab-pulse 2.7s ease-in-out infinite}
    .ab-svg.connected .ab-mark,.ab-svg.disarmed .ab-mark,.ab-svg.closed .ab-mark{fill:#6eb89f;stroke:#b9dccd}
    .ab-svg.unavailable .ab-mark,.ab-svg.unknown .ab-mark{fill:#394451;stroke-dasharray:1.5 1.5;animation:none}
    .ab-bat{fill:#73808d;stroke:#bbc4ca;stroke-width:.7;opacity:0}.ab-svg.battery-low .ab-bat{opacity:1}
    @keyframes ab-pulse{50%{opacity:.38}}
    .ab-noanim *{animation:none!important;transition:none!important}
    @media(prefers-reduced-motion:reduce){.ab-svg *{animation:none!important;transition:none!important}}
    @container(max-width:200px){ha-card{padding:7px;gap:5px}.ab-title{font-size:12px}.ab-list{grid-template-columns:minmax(0,1fr)}.ab-row{padding:4px 5px}.ab-v{font-size:12px}}
    `;
    const defs=`<defs>
      <linearGradient id="ab-black"><stop offset="0" stop-color="#2d2f31"/><stop offset=".035" stop-color="#4b4d4f"/><stop offset=".09" stop-color="#1d1e20"/><stop offset=".83" stop-color="#191a1c"/><stop offset="1" stop-color="#383a3d"/></linearGradient>
      <linearGradient id="ab-white"><stop offset="0" stop-color="#cfd2d4"/><stop offset=".045" stop-color="#f5f6f6"/><stop offset=".15" stop-color="#e8eaec"/><stop offset=".93" stop-color="#f4f5f5"/><stop offset="1" stop-color="#d1d4d6"/></linearGradient>
      <linearGradient id="ab-glass"><stop offset="0" stop-color="#030405"/><stop offset=".35" stop-color="#343d46"/><stop offset=".73" stop-color="#080a0b"/><stop offset="1" stop-color="#30363a"/></linearGradient>
      <linearGradient id="ab-key" x2=".5" y2="1"><stop offset="0" stop-color="#f3f5f5"/><stop offset="1" stop-color="#d9dcdc"/></linearGradient>
      <pattern id="ab-mesh" width="2.5" height="2.5" patternUnits="userSpaceOnUse"><circle cx=".8" cy=".8" r=".4" fill="#9ca0a3"/><circle cx="2" cy="2" r=".35" fill="#b2b6b8"/></pattern>
    </defs>`;
    const hub=(iota)=>{
      const w=iota?61.1:30.9,h=140,x=74-w/2,y=10,half=y+h/2;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${iota?3:1}" fill="url(#ab-white)" stroke="#9fa3a5" stroke-width=".65"/>
      <path d="M${x} ${half}V${y+(iota?3:1)}q0 -${iota?3:1} ${iota?3:1} -${iota?3:1}H${x+w-(iota?3:1)}q${iota?3:1} 0 ${iota?3:1} ${iota?3:1}V${half}Z" fill="url(#ab-black)" stroke="#2d3032" stroke-width=".8"/>
      ${iota?`<rect x="${x+1.2}" y="${half+1}" width="${w-2.4}" height="${h/2-3}" rx="1.6" fill="url(#ab-mesh)" opacity=".92"/>
       <circle cx="74" cy="${y+22}" r="5.4" fill="#252729" stroke="#383a3c" stroke-width=".7"/><circle cx="74" cy="${y+22}" r="3" fill="url(#ab-glass)"/><circle cx="73.3" cy="${y+21.2}" r=".65" fill="#9ba6ac" opacity=".55"/>
       <circle cx="74" cy="${y+59}" r="4.9" fill="#151718" stroke="#3f4244" stroke-width=".7"/><circle cx="74" cy="${y+59}" r="2.3" fill="url(#ab-glass)"/>`:`<rect x="73" y="${y+32}" width="2" height="2" rx=".25" fill="#8d9296"/>`}`;
    };
    const keypad=()=>{
      const key=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="url(#ab-key)" stroke="#a6a9aa" stroke-width=".55"/><text x="${x+w/2}" y="${y+h*.65}" fill="#f5f5f5" text-anchor="middle" font-size="8" font-weight="600">${t}</text>`;
      return `<rect x="13" y="12" width="145" height="80" rx="12" fill="url(#ab-black)" stroke="#585a5b" stroke-width=".65"/>
      <path d="M25 12H116V92H25Q13 92 13 80V24Q13 12 25 12Z" fill="url(#ab-white)" stroke="#bbbfc1" stroke-width=".5"/>
      <path d="M26 16H115M26 88H115" stroke="#fff" stroke-opacity=".75" stroke-width=".8"/>
      ${['1','2','3','4','5','6','7','8','9','△','0','□'].map((t,i)=>key(22+(i%3)*22,22+Math.floor(i/3)*16,18,12,t)).join('')}
      ${['AWAY','HOME','STANDBY'].map((t,i)=>`<rect x="89" y="${22+i*21}" width="21" height="18" rx="1" fill="url(#ab-key)" stroke="#9fa4a7" stroke-width=".65"/><text x="99.5" y="${33+i*21}" text-anchor="middle" fill="#666e71" font-size="3.5" font-weight="600">${t}</text>`).join('')}
      <circle cx="137" cy="27" r="2.1" fill="#101112"/><path d="M125 57l9-14h6l9 14q-7-1-12-8-5 7-12 8Z" fill="#808b98" stroke="#707a85" stroke-width=".2"/>
      ${Array.from({length:20},(_,i)=>`<rect x="${131+(i%5)*2.4}" y="${77+Math.floor(i/5)*2.4}" width="1.3" height="1.3" rx=".25" fill="#121416"/>`).join('')}`;
    };
    const door=()=>`<rect x="39" y="19" width="55.9" height="106.2" rx="4.2" fill="url(#ab-white)" stroke="#b6babc" stroke-width=".8"/>
      <rect x="40.7" y="20.5" width="52.6" height="103" rx="3.5" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>
      <path d="M40 62H94" stroke="#c4c8ca" stroke-width=".65"/><path d="M40 63H94" stroke="#fff" stroke-opacity=".75" stroke-width=".55"/>
      <rect x="101" y="75" width="35.6" height="50.8" rx="3.5" fill="url(#ab-white)" stroke="#bcc0c1" stroke-width=".7"/>
      <rect x="102.6" y="76.5" width="32.4" height="47.6" rx="2.8" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".7"/>`;
    const art=(c)=>{
      const p=m(c),k=p.kind==='keypad',d=p.kind==='door',iota=c.model==='abode_iota';
      return `<svg class="ab-svg" viewBox="${k?'0 0 188 105':d?'17 0 146 155':'28 0 115 165'}" role="img" aria-label="${esc(p.name)} front view">${defs}
        <g class="ab-hardware" data-model="${esc(c.model)}" data-finish="${p.finish}" data-width="${p.w}" data-height="${p.h}">${k?keypad():d?door():hub(iota)}</g>
        <!-- Abstract telemetry marks outside the housing: not the OEM LED. -->
        <circle class="ab-mark" cx="${k?173:d?148:128}" cy="${k?44:d?64:72}" r="4.3"/>
        <rect class="ab-bat" x="${k?167:d?142:122}" y="${k?55:d?75:83}" width="12" height="6" rx="1"/><path class="ab-bat" d="M${k?179:d?154:134} ${k?57:d?77:85}h2v2h-2Z"/>
      </svg>`;
    };
    const config=c=>{
      if(!m(c))return c;
      const out={...c},p=m(c);
      for(const k of ['tap_action','hold_action','double_tap_action','title_tap_action','title_hold_action','title_double_tap_action','status_tap_action','status_hold_action','status_double_tap_action','extra_controls','extra_tiles','entity_event','inputs','outputs','indicators','entity_battery','entity_control','entities','entity_rain','image','open_alert_minutes','event_seconds','battery_low'])delete out[k];
      if(p.kind==='hub'){delete out.entity_status;delete out.entity;}
      else if(p.kind==='keypad'){delete out.entity_alarm;delete out.entity;}
      else {delete out.entity_alarm;delete out.entity_status;}
      return out;
    };
    const rules=c=>{
      const p=m(c);
      if(!p)return null;
      if(Array.isArray(c.device)&&c.device.length!==1)return {};
      if(p.kind==='door')return {entity:'abode.binary_sensor@door+one;abode.binary_sensor@window+one'};
      if(p.kind==='keypad')return {entity_status:'abode.binary_sensor@connectivity+one'};
      return {}; // panel is read-only but still associated with an actuator domain; user maps explicitly
    };
    const render=(self,t)=>{
      const c=self._c,p=m(c),h=self._hass||{},key=p.kind==='hub'?'entity_alarm':p.kind==='keypad'?'entity_status':'entity',id=c[key],
        expected=p.kind==='hub'?'alarm_control_panel.':'binary_sensor.',reg=h.entities?.[id],s=h.states?.[id],a=s?.attributes||{};
      const devices=Array.isArray(c.device)?c.device:c.device?[c.device]:[];
      const source=typeof id==='string'&&id.startsWith(expected)&&(!reg||reg.platform==='abode'&&(!devices.length||devices.includes(reg.device_id)))&&s;
      let state='unavailable',low=null,backup=null;
      if(source&& !['unavailable','unknown'].includes(s.state)){
        if(p.kind==='hub'){
          if(['armed_away','armed_home','disarmed'].includes(s.state))state=s.state;
          if(state!=='unavailable'&&typeof a.battery_backup==='boolean')backup=a.battery_backup;
        } else {
          // Native Abode no_response is always a bool; missing/malformed/stale telemetry is not a read of physical status.
          const valid=p.kind==='door'?a.device_type==='Door Contact'&&['door','window'].includes(a.device_class):a.device_type==='Keypad'&&a.device_class==='connectivity';
          if(valid&&a.no_response===false&&['on','off'].includes(s.state)){
            state=p.kind==='door'?(s.state==='on'?'open':'closed'):(s.state==='on'?'connected':'disconnected');
            if(typeof a.battery_low==='boolean')low=a.battery_low;
          }
        }
      }
      if(!self._built){
        clearTimeout(self._late);self._late=null;
        if(self._raf){cancelAnimationFrame(self._raf);self._raf=null;}
        self._scene=null;
        const root=self.shadowRoot||self.attachShadow({mode:'open'});
        root.innerHTML=`<style>${css}</style><ha-card class="${c.animations===false?'ab-noanim':''}">
          <div class="ab-title">${esc(c.name||p.name)}</div><div class="ab-art ${p.kind==='keypad'?'ab-keypad':''}">${art(c)}</div><div class="ab-list"></div></ha-card>`;
        self._root=root;self._card=root.querySelector('ha-card');self._built=true;
      }
      self._card.dataset.state=state;
      const svg=self._root.querySelector('.ab-svg');svg.setAttribute('class','ab-svg '+state+(low===true?' battery-low':''));
      const row=(k,v)=>`<div class="ab-row"><div class="ab-l">${esc(t(k))}</div><div class="ab-v">${esc(v)}</div></div>`;
      const label=p.kind==='hub'?'alarm':p.kind==='keypad'?'link':'abode_contact',v=t(state);
      const rows=[row(label,v)];
      if(p.kind==='hub')rows.push(row('abode_battery_backup',backup===null?'—':t(backup?'abode_on':'abode_off')));
      else rows.push(row('abode_battery_low',low===null?'—':t(low?'abode_on':'abode_off')));
      self._root.querySelector('.ab-list').innerHTML=rows.join('');
    };
    return {m,opts,config,rules,render};
  })();
