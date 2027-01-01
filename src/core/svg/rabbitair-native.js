/* Rabbit Air: original manual exact front profiles with only actually reported HA telemetry. */
(() => {
  const M = {
    rabbitair_spa780n_white: ['Rabbit Air MinusA2 SPA-780N (2nd gen) · White', 'a2', false],
    rabbitair_spa780n_black: ['Rabbit Air MinusA2 SPA-780N (2nd gen) · Black', 'a2', true],
    rabbitair_spa1000n_white: ['Rabbit Air A3 SPA-1000N · White', 'a3', false],
    rabbitair_spa1000n_black: ['Rabbit Air A3 SPA-1000N · Black', 'a3', true],
  };
  const profile=c=>Object.hasOwn(M,c?.model)?M[c.model]:null;
  const options=()=>Object.entries(M).map(([value,m])=>({value,label:m[0]}));
  const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  const css=`
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:flex;flex-direction:column;padding:10px 12px;overflow:hidden;font-family:var(--paper-font-body1_-_font-family,Roboto,Arial,sans-serif)}
.ra-head{display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap}.ra-title{flex:1;min-width:0;font-size:var(--ac-title-size,14px);font-weight:var(--ac-title-weight,500);line-height:1.35;overflow-wrap:anywhere;color:var(--primary-text-color)}.ra-badge{font-size:11px;font-weight:500;padding:3px 8px;border-radius:10px;background:var(--secondary-background-color,#eceff3);color:var(--secondary-text-color,#65717b)}.ra-status-on .ra-badge{color:#157c97}
.ra-art{display:block;width:100%;max-width:calc(240px * var(--illus-scale,1));max-height:var(--appliance-illustration-height,210px);margin:5px auto;height:auto;flex:1 1 auto;min-height:40px;cursor:pointer}.ra-status-unavailable .ra-art{opacity:.6}.ra-ring{stroke:#61b8d0;opacity:0;transform-box:fill-box;transform-origin:center}.ra-dot{fill:#8e99a2}.ra-status-on .ra-dot{fill:#61b8d0}.ra-status-on .ra-ring{animation:ra-pulse 1.8s ease-out infinite}.ra-status-on.ra-speed-valid .ra-ring{animation-duration:var(--ra-speed-period,1.8s)}@keyframes ra-pulse{from{transform:scale(.5);opacity:.88}to{transform:scale(1.7);opacity:0}}
.ra-noanim .ra-ring,:host([offscreen]) .ra-ring{animation:none!important;opacity:0}@media(prefers-reduced-motion:reduce){.ra-ring{animation:none!important;opacity:0!important}}
.ra-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(65px,1fr));gap:5px}.ra-tile{display:flex;flex-direction:column;align-items:center;text-align:center;padding:5px 4px;border-radius:9px;background:var(--ac-tile-bg,rgba(127,127,127,.09));font-size:var(--ac-tile-size,13px);min-width:0;overflow-wrap:anywhere;color:var(--primary-text-color)}.ra-tile small{color:var(--secondary-text-color);font-size:10px}.ra-tile b{font-weight:600}.ra-tile[hidden],.ra-head[hidden],.ra-tiles[hidden],.ra-badge[hidden]{display:none}:host([tile-order="value"]) .ra-tile{flex-direction:column-reverse}
.ra-compact{padding:6px}.ra-compact .ra-title{font-size:12px}.ra-compact .ra-badge{font-size:10px}.ra-compact .ra-tile{font-size:11px;padding:3px}
`;
  function art(m) {
    const [label,kind,dark]=m, a3=kind==='a3';
    // A2 cabinet 21.4 W × 20.25 H including stand; front plate ~18.25 square.
    // A3 18.9 W × 19.7 H, with an upper strip and vertical front slot.
    const W=a3?145:158,H=a3?151:149,x=(230-W)/2,y=12;
    const shell=dark?'#24292e':'#e1e5e8',edge=dark?'#657077':'#aeb6be',panel=dark?'#24292d':'#f4f5f6', panelEdge=dark?'#41484f':'#d2d8dc';
    const defs=`<defs><linearGradient id="ra-shell" x1="0" x2="1"><stop stop-color="${dark?'#181c20':'#bdc4ca'}"/><stop offset=".08" stop-color="${shell}"/><stop offset=".92" stop-color="${shell}"/><stop offset="1" stop-color="${dark?'#111416':'#b7c0c8'}"/></linearGradient><radialGradient id="ra-panel" cx=".42" cy=".35" r=".8"><stop stop-color="${dark?'#3a4146':'#fcfcfd'}"/><stop offset="1" stop-color="${panel}"/></radialGradient><linearGradient id="ra-strip" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#586570"/><stop offset=".48" stop-color="#aab4bc"/><stop offset="1" stop-color="#6e7b84"/></linearGradient></defs>`;
    const title=`<title>${esc(label)}</title>`;
    let front;
    if(a3){
      front=`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="url(#ra-shell)" stroke="${edge}" stroke-width="1"/><rect x="${x+4}" y="${y+2}" width="${W-8}" height="7" rx="3" fill="#111619" stroke="#515b63" stroke-width=".4"/>${Array.from({length:7},(_,i)=>`<circle cx="${x+W*.33+i*7}" cy="${y+6}" r=".65" fill="#727c84"/>`).join('')}<rect x="${x+5}" y="${y+14}" width="${W-10}" height="2.5" rx="1.2" fill="url(#ra-strip)"/><rect x="${x+5}" y="${y+20}" width="${W-10}" height="${H-25}" rx="4" fill="url(#ra-panel)" stroke="${panelEdge}" stroke-width=".7"/><rect x="112.6" y="${y+39}" width="4.8" height="${H*.62}" rx="2.4" fill="#6e7b83" stroke="${edge}" stroke-width=".6"/><path d="M114.2 ${y+42}v${H*.62-6}" stroke="${dark?'#2c3338':'#dce1e5'}" stroke-width="1.3"/><text text-anchor="middle" x="115" y="${y+H-13}" font-size="5.6" font-weight="600" fill="${dark?'#aeb6bc':'#a0aab1'}">Rabbit Air</text>`;
    }else{
      const bodyH=H-7,left=x+5, panelW=W-21, cy=y+bodyH*.5;
      front=`<rect x="${x}" y="${y}" width="${W}" height="${bodyH}" rx="2" fill="#181c20" stroke="#545d64" stroke-width=".8"/><rect x="${left}" y="${y+4}" width="${panelW}" height="${bodyH-8}" rx="1" fill="url(#ra-panel)" stroke="${panelEdge}" stroke-width=".6"/><rect x="${x+W-14}" y="${y+4}" width="11" height="${bodyH-8}" rx="1" fill="#1e252a" stroke="#485158" stroke-width=".4"/><rect x="${left+1}" y="${cy-2}" width="9" height="4" rx="2" fill="#272f34" stroke="#75818b" stroke-width=".4"/><text x="${left+14}" y="${cy+1.6}" font-size="5.1" font-weight="600" fill="${dark?'#aeb8c0':'#8e969d'}">Rabbit Air</text><circle cx="${left+34}" cy="${cy}" r="2" fill="none" stroke="${dark?'#aeb8c0':'#8e969d'}" stroke-width=".5"/><rect x="${left+40}" y="${cy-2.6}" width="${panelW-45}" height="5.2" rx=".9" fill="url(#ra-strip)" stroke="#78838c" stroke-width=".4"/>${Array.from({length:10},(_,i)=>`<path d="M${x+W-11} ${y+18+i*9}h5" stroke="#68727b" stroke-width=".8" stroke-linecap="round"/>`).join('')}<circle cx="${x+W-8}" cy="${y+104}" r="1.8" fill="#818b92"/><rect x="${x-2}" y="${y+bodyH+1}" width="${W+4}" height="6" rx="2" fill="${dark?'#474e54':'#d1d8dc'}" stroke="${edge}" stroke-width=".5"/>`;
    }
    return `<svg class="ra-art" viewBox="0 0 230 184" role="img" aria-label="${esc(label)}">${title}${defs}<ellipse cx="115" cy="166" rx="${W*.48}" ry="4" fill="#000" opacity=".15"/><g class="ra-front">${front}</g><g aria-hidden="true"><circle class="ra-ring" cx="210" cy="156" r="7" fill="none" stroke-width="1.6"/><circle class="ra-dot" cx="210" cy="156" r="3.1"/></g></svg>`;
  }
  function build(card,c) {
    const root=card.shadowRoot||card.attachShadow({mode:'open'}),m=profile(c);
    if(root.adoptedStyleSheets) root.adoptedStyleSheets=[];
    root.innerHTML=`<style>${css}</style><ha-card class="ra"><div class="ra-head"><div class="ra-title"></div><div class="ra-badge"></div></div>${art(m)}<div class="ra-tiles tiles">${['speed','preset','quality','pm25'].map(k=>`<div class="ra-tile ra-${k}" hidden><small></small><b></b></div>`).join('')}</div></ha-card>`;
    root.querySelector('svg').addEventListener('click',()=>{if(typeof c.entity==='string'&&c.entity.startsWith('fan.')&&window.applianceMore)window.applianceMore(card,c.entity);});
  }
  function render(card,c,hass){
    const m=profile(c),r=card.shadowRoot,host=r.querySelector('ha-card'),s=typeof c.entity==='string'&&c.entity.startsWith('fan.')?hass.states[c.entity]:null, a=s?.attributes||{};
    const on=s?.state==='on',off=s?.state==='off',available=on||off, numeric=typeof a.percentage==='number'&&Number.isFinite(a.percentage)&&a.percentage>=0&&a.percentage<=100, speed=available&&numeric?a.percentage:null;
    const presets=m[1]==='a2'?['Auto','Manual','Pollen']:['Auto','Manual'],preset=on&&presets.includes(a.preset_mode)?a.preset_mode:null;
    const q=typeof c.rabbit_quality==='string'&&c.rabbit_quality.startsWith('sensor.')?hass.states[c.rabbit_quality]:null, quality=q&&q.attributes?.device_class==='enum'&&['lowest','low','medium','high','highest'].includes(q.state)?q.state:null;
    const pm=typeof c.pm25==='string'&&c.pm25.startsWith('sensor.')&&m[1]==='a3'?hass.states[c.pm25]:null, pmValue=pm&&pm.attributes?.device_class==='pm25'&&['µg/m³','μg/m³'].includes(pm.attributes?.unit_of_measurement)&&/^\d+(?:\.\d+)?$/.test(pm.state)?Number(pm.state):null;
    const language = window.applianceLang ? window.applianceLang(STRINGS,c,hass) : lang(hass), t=k=>STRINGS[language]?.[k]??STRINGS.en[k]??k;
    const compact=c.compact===true||c.layout==='compact';
    host.className=`ra ra-status-${on?'on':off?'off':'unavailable'}${speed!==null&&on?' ra-speed-valid':''}${compact?' ra-compact':''}${c.animations===false?' ra-noanim':''}`;
    host.style.setProperty('--ra-speed-period',`${speed!==null&&on?2.4-speed/100*1.4:1.8}s`);
    r.querySelector('.ra-head').hidden=c.illustration_only===true;
    r.querySelector('.ra-title').textContent=c.name||m[0];
    const badge=r.querySelector('.ra-badge');badge.hidden=c.show_status===false;badge.textContent=t(on?'powered':off?'off':'unavailable');
    const tile=(key,label,value,visible)=>{const el=r.querySelector('.ra-'+key);el.hidden=!visible;el.querySelector('small').textContent=label;el.querySelector('b').textContent=value;};
    const fmt=n=>n.toLocaleString(window.applianceLocale?window.applianceLocale(c,hass):undefined,{maximumFractionDigits:1});
    tile('speed',t('rabbit_speed'),speed!==null?`${fmt(speed)} %`:'',speed!==null&&c.show_fan_speed!==false);
    tile('preset',t('rabbit_preset'),preset||'',!!preset&&c.show_mode!==false);
    tile('quality',t('rabbit_quality'),quality||'',available&&!!quality);
    tile('pm25',t('pm25'),pmValue!==null?`${fmt(pmValue)} µg/m³`:'',available&&pmValue!==null&&Number.isFinite(pmValue)&&c.show_pm25!==false);
    r.querySelector('.ra-tiles').hidden=c.show_tiles===false||c.illustration_only===true||[...r.querySelectorAll('.ra-tile')].every(e=>e.hidden);
  }
  window.applianceRabbitAir={profile,options,build,render};
})();
