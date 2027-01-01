/* Explicit manual Midea/Comfee profiles, read-only HA telemetry. Shared by native portable AC and dehumidifier drawing choices. */
(() => {
  const T = /*@i18n portable_ac*/{};
  const models = {
    midea_portasplit: ['Midea PortaSplit · UK', 'split', 518, 646, false],
    midea_mp12svkba3rhm: ['Midea Duo MP12SVKBA3RHM · CA · black', 'duo', 496, 825, true],
    comfee_smart_cool_7000_1: ['Comfee Smart Cool 7000-1 · EU · white', 'portable', 355, 703, false],
    comfee_mpph_08crn7: ['Comfee MPPH-08CRN7 · EU · white', 'portable', 355, 703, false],
    midea_maw08u1qwt: ['Midea U MAW08U1QWT · US · white', 'window', 19.17, 13.46, false],
    midea_maw10u1qwt: ['Midea U MAW10U1QWT · US · white', 'window', 19.17, 13.46, false],
    midea_maw12av1qwt_c: ['Midea U MAW12AV1QWT-C · US · white', 'window', 19.17, 13.46, false],
    midea_mad20s1qwt: ['Midea Cube MAD20S1QWT · US · white', 'cube', 343, 610, false],
    midea_mad35s1qwt: ['Midea Cube MAD35S1QWT · US · white', 'cube', 375, 665, false],
    midea_mad50s1qwt: ['Midea Cube MAD50S1QWT · US · white', 'cube', 375, 665, false],
    midea_mad50ps1qwt: ['Midea Cube MAD50PS1QWT · US · white', 'cube', 375, 665, false],
    midea_mad35ps1qgr: ['Midea Cube MAD35PS1QGR · US · dark grey', 'cube', 367, 660, true],
    comfee_mddf_16den7_wf: ['Comfee MDDF-16DEN7-WF · EU · white', 'dehum', 350, 510, false],
    comfee_mddf_20den7_wf: ['Comfee MDDF-20DEN7-WF · EU · white', 'dehum', 350, 510, false],
  };
  const isDry = m => m && ['cube', 'dehum'].includes(m[1]);
  const profile = (c, dry) => Object.hasOwn(models, c?.model) && isDry(models[c.model]) === dry ? models[c.model] : null;
  const options = dry => Object.entries(models).filter(([,m]) => isDry(m) === dry).map(([value,m]) => ({value,label:m[0]}));
  const esc = v => String(v ?? '').replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  const valid = v => typeof v === 'number' && Number.isFinite(v);
  const css = `
:host{display:block;height:100%}ha-card{height:100%;font-family:var(--paper-font-body1_-_font-family,Roboto,Arial,sans-serif);box-sizing:border-box;padding:10px 12px;overflow:hidden;display:flex;flex-direction:column;align-items:stretch}
.mn-head{display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:space-between}.mn-title{font-size:14px;line-height:1.35;font-weight:500;overflow-wrap:anywhere;flex:1;min-width:0}.mn-badge{font-size:11px;line-height:1.35;border-radius:10px;padding:3px 7px;background:var(--secondary-background-color,#eceff2);color:var(--primary-text-color);overflow-wrap:anywhere}
.mn-art{display:block;width:100%;max-width:300px;height:auto;max-height:var(--appliance-illustration-height,200px);margin:4px auto;flex:1 1 auto;min-height:40px;cursor:pointer}.mn-status{fill:#83909c}.mn-ring{stroke:#83909c;opacity:0}.mn.active .mn-status,.mn.active .mn-badge{fill:var(--mn-accent,#58b9cd);color:var(--mn-accent-text,#188197)}.mn.active .mn-ring{stroke:var(--mn-accent,#58b9cd);animation:mn-pulse 1.8s ease-out infinite}.mn.full .mn-status,.mn.full .mn-badge{fill:#ef9a39;color:#b65d08}.mn.full .mn-ring{stroke:#ef9a39;animation:mn-pulse 1.8s ease-out infinite}.mn.unavailable .mn-art{opacity:.68}.mn.noanim .mn-ring{animation:none!important;opacity:0}@media(prefers-reduced-motion:reduce){.mn-ring{animation:none!important;opacity:0!important}}
@keyframes mn-pulse{0%{opacity:.9;transform:scale(.5)}100%{opacity:0;transform:scale(1.8)}}.mn-ring{transform-box:fill-box;transform-origin:center}
.mn-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(65px,1fr));gap:5px}.mn-tile{background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:9px;padding:4px;min-width:0;text-align:center;font-size:12px;overflow-wrap:anywhere}.mn-tile small{display:block;color:var(--secondary-text-color);font-size:10px}.mn-tile b{font-weight:600}.mn-tile[hidden]{display:none}.mn.compact{padding:6px}.compact .mn-title{font-size:12px}.compact .mn-badge{font-size:10px}.compact .mn-art{max-width:100%;height:auto}.compact .mn-tile{font-size:11px}
`;
  function art(m) {
    const [label, kind, w, h, dark] = m, scale = Math.min(190 / w, 152 / h), W = w * scale, H = h * scale, x = (280-W)/2, y=166-H;
    const light = dark ? '#46505a' : '#fff', mid = dark ? '#30383f' : '#e8ebed', edge = dark ? '#68727a' : '#b3bac1';
    const body = (a,b,c,d,r=8) => `<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="${r}" fill="url(#mn-shell)" stroke="${edge}" stroke-width=".9"/>`;
    const grille = (a,b,c,d,n=5) => `<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="3" fill="#252d34" stroke="${edge}" stroke-width=".6"/>${Array.from({length:n},(_,i)=>`<path d="M${a+4} ${b+(i+1)*d/(n+1)}h${c-8}" stroke="#68747d" stroke-width="1" stroke-linecap="round"/>`).join('')}`;
    const logo = (a,b) => `<text x="${a}" y="${b}" font-family="Arial,sans-serif" font-size="5.3" font-weight="600" fill="${dark?'#b6c0c9':'#8b969d'}" text-anchor="middle">${label.startsWith('Comfee')?'Comfee':'Midea'}</text>`;
    let front = '';
    if (kind === 'cube') {
      const t = H*.49;
      front = body(x,y,W,t,9)+body(x,y+t,W,H-t,8)+`<path d="M${x+3} ${y+t+2}h${W-6}" stroke="${edge}" stroke-width="1.5"/><path d="M${x+7} ${y+5}h${W-14}" stroke="${edge}" stroke-width="1" opacity=".7"/><rect x="${x+W*.34}" y="${y+t+6}" width="${W*.32}" height="5" rx="2.5" fill="${edge}" stroke="${dark?'#21282e':'#c8ced3'}" stroke-width=".4"/><rect x="${x+W*.76}" y="${y+t+17}" width="4" height="${H*.23}" rx="2" fill="${dark?'#87939a':'#aab5bb'}" stroke="${edge}" stroke-width=".4"/><rect x="${x+W*.15}" y="${y+H-1}" width="7" height="3" rx="1.4" fill="#505961"/><rect x="${x+W*.78}" y="${y+H-1}" width="7" height="3" rx="1.4" fill="#505961"/>${logo(140,y+t*.48)}`;
    } else if (kind === 'dehum') {
      front=body(x,y,W,H,10)+grille(x+W*.15,y+4,W*.7,10,3)+`<rect x="${x+W*.3}" y="${y+18}" width="${W*.40}" height="8" rx="3" fill="#c1c8cd"/>${logo(140,y+H*.26)}<path d="M${x+3} ${y+H*.68}h${W-6}" stroke="${edge}" stroke-width=".8"/><rect x="${x+W*.16}" y="${y+H*.74}" width="4" height="${H*.17}" rx="2" fill="#9ba9b0"/>`;
    } else if (kind === 'split') {
      front=body(x,y,W,H,12)+`<path d="M${x+10} ${y+8}h${W-20}q6 0 6 6v${H*.36}h-${W-8}v-${H*.36}q0-6 12-6z" fill="#bcc4c9"/><rect x="${x+4}" y="${y+10}" width="${W-8}" height="${H*.38}" rx="4" fill="url(#mn-fabric)"/><path d="M${x+6} ${y+5}h${W-12}" stroke="#8e999f" stroke-width="2" stroke-linecap="round"/><rect x="${x+W*.38}" y="${y+H*.17}" width="${W*.24}" height="6" rx="2" fill="#a2adb4"/>${logo(140,y+H*.31)}<path d="M${x+4} ${y+H*.42}h${W-8}" stroke="#bac2c8" stroke-width=".6"/><rect x="${x+W*.13}" y="${y+H-1}" width="9" height="4" rx="2" fill="#4b555d"/><rect x="${x+W*.78}" y="${y+H-1}" width="9" height="4" rx="2" fill="#4b555d"/>`;
    } else if (kind === 'window') {
      front=body(x,y,W,H,7)+grille(x+7,y+6,W-14,H*.22,4)+`<rect x="${x+7}" y="${y+H*.35}" width="${W-14}" height="${H*.56}" rx="3" fill="#dee3e7" stroke="${edge}"/><rect x="${x+7}" y="${y+H*.35}" width="${W-14}" height="${H*.56}" rx="3" fill="url(#mn-mesh)"/>${logo(140,y+H*.96)}`;
    } else {
      front=body(x,y,W,H,10)+grille(x+7,y+7,W-14,H*.18,5)+`<g stroke="${dark?'#737e86':'#d5dade'}" stroke-width="1.7" stroke-linecap="round">${Array.from({length:4},(_,i)=>`<path d="M${x+12} ${y+11+(i+1)*H*.18/5}h${W-24}"/>`).join('')}</g>`+`<rect x="${x+W*.35}" y="${y+2}" width="${W*.3}" height="4" rx="2" fill="#777f86"/>${logo(140,y+H*.39)}<path d="M${x+5} ${y+H*.89}h${W-10}" stroke="${edge}" stroke-width=".6"/><rect x="${x+W*.12}" y="${y+H-1}" width="8" height="4" rx="1.5" fill="#353d44"/><rect x="${x+W*.8}" y="${y+H-1}" width="8" height="4" rx="1.5" fill="#353d44"/>`;
    }
    return `<svg class="mn-art" viewBox="0 0 280 184" role="img" aria-label="${esc(label)}"><defs><linearGradient id="mn-shell" x1="0" x2="1"><stop stop-color="${mid}"/><stop offset=".18" stop-color="${light}"/><stop offset=".82" stop-color="${light}"/><stop offset="1" stop-color="${mid}"/></linearGradient><pattern id="mn-mesh" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h3" stroke="#a4aeb4" opacity=".6" stroke-width=".5"/></pattern><pattern id="mn-fabric" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#c4ccd0"/><circle cx=".7" cy=".7" r=".28" fill="#a2adb5"/><circle cx="1.7" cy="1.7" r=".25" fill="#e2e7eb"/></pattern></defs><ellipse cx="140" cy="171" rx="${W*.48}" ry="4" fill="#000" opacity=".15"/><g class="mn-front">${front}</g><g class="mn-reported-marker" aria-hidden="true"><circle class="mn-ring" cx="252" cy="157" r="8" fill="none" stroke-width="1.6"/><circle class="mn-status" cx="252" cy="157" r="3.5"/></g></svg>`;
  }
  function build(card,c,dry) {
    const m=profile(c,dry), root=card.shadowRoot || card.attachShadow({mode:'open'});
    if (root.adoptedStyleSheets) root.adoptedStyleSheets=[];
    root.innerHTML=`<style>${css}</style><ha-card class="mn"><div class="mn-head"><div class="mn-title"></div><div class="mn-badge"></div></div>${art(m)}<div class="mn-tiles"><div class="mn-tile current" hidden><small></small><b></b></div><div class="mn-tile target" hidden><small></small><b></b></div><div class="mn-tile tank" hidden><small></small><b></b></div></div></ha-card>`;
    root.querySelector('svg').addEventListener('click',()=>{if (window.applianceMore && c.entity?.startsWith(dry?'humidifier.':'climate.')) window.applianceMore(card,c.entity);});
  }
  function render(card,c,hass,dry) {
    const m=profile(c,dry), root=card.shadowRoot, host=root.querySelector('ha-card'), entity=c.entity?.startsWith(dry?'humidifier.':'climate.') ? hass.states[c.entity] : null;
    const a=entity?.attributes||{}, raw=String(entity?.state||'unavailable'), modes=['cool','dry','fan_only','auto',...(m[1]==='split'?['heat','heat_cool']:[])], live=dry?raw==='on':modes.includes(raw), off=raw==='off';
    const available=live||off, tank=dry&&c.tank_full?.startsWith('binary_sensor.')?hass.states[c.tank_full]?.state:null, full=available&&tank==='on';
    const langKey=window.applianceLang?window.applianceLang(T,c,hass):'en', t=k=>T[langKey]?.[k]??T.en[k]??k;
    const palette={cool:['#62b9ef','#1674a0'],heat:['#ee9551','#ac530d'],dry:['#9b86db','#7552ba'],fan_only:['#71b6a3','#247b65'],auto:['#72af84','#347c49'],heat_cool:['#72af84','#347c49']};
    const accent=palette[raw]||['#58b9cd','#188197'];host.style.setProperty('--mn-accent',accent[0]);host.style.setProperty('--mn-accent-text',accent[1]);
    host.className=`mn ${available?(full?'full':live?'active':'off'):'unavailable'}${c.animations===false?' noanim':''}${(c.compact===true||c.layout==='compact')?' compact':''}`;
    root.querySelector('.mn-title').textContent=c.name||m[0];
    const badge=root.querySelector('.mn-badge');
    badge.hidden=c.show_status===false;
    badge.textContent=!available?t('unavailable'):full?t('full'):dry?t(live?'reported_enabled':'off'):(off?t('off'):`${t('selected_mode')}: ${raw}`);
    const unit=dry?'%':hass.config?.unit_system?.temperature;
    const allowedUnit=dry||['°C','°F'].includes(unit);
    const tile=(key,label,value,show)=>{const el=root.querySelector('.'+key);el.hidden=!show;el.querySelector('small').textContent=label;el.querySelector('b').textContent=value;};
    const measure=(v)=>available&&allowedUnit&&valid(v)&&(dry?v>=0&&v<=100:true);
    const fmt=v=>`${v.toLocaleString(window.applianceLocale?window.applianceLocale(c,hass):undefined,{maximumFractionDigits:1})} ${unit}`;
    const current=dry?a.current_humidity:a.current_temperature, target=dry?a.humidity:a.temperature;
    tile('current',dry?t('native_humidity'):t('temperature'),measure(current)?fmt(current):'',measure(current)&&c.show_temperature!==false&&c.show_humidity!==false);
    tile('target',t('target'),measure(target)?fmt(target):'',measure(target)&&c.show_target!==false);
    tile('tank',t('tank'),tank==='on'?t('full'):t('ok'),available&&['on','off'].includes(tank)&&c.show_tank!==false);
  }
  window.applianceMideaNative={profile,options,build,render};
})();
