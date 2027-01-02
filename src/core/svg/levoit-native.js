/* Levoit Core, white UK product fronts. Monitor only, one manually mapped VeSync fan. */
const levoitNative = (() => {
  const models = {
    levoit_core_200s_white: {code:'200S',width:115,seam:84,types:['Core200S','LAP-C201S-AUSR','LAP-C202S-WUSR']},
    levoit_core_300s_white: {code:'300S',width:106,seam:91,types:['Core300S','LAP-C301S-WJP','LAP-C302S-WUSB','LAP-C301S-WAAA','LAP-C302S-WGC']},
    levoit_core_400s_white: {code:'400S',width:84,seam:92,types:['Core400S','LAP-C401S-WJP','LAP-C401S-WUSR','LAP-C401S-WAAA']},
    levoit_core_600s_white: {code:'600S',width:90,seam:89,types:['Core600S','LAP-C601S-WUS','LAP-C601S-WUSR','LAP-C601S-WEU']}
  };
  const profile=c=>Object.hasOwn(models,c?.model)?models[c.model]:null;
  const name=m=>'Levoit Core '+m.code;
  const options=()=>Object.entries(models).map(([value,m])=>({value,label:name(m)+' · White'}));
  function front(m){
    const x=(220-m.width)/2,w=m.width,y=m.seam,small=m.code==='200S',square=m.code==='600S',foot=m.code==='400S';
    const edge=square?4:12,top=small?10:square?5:7;
    const body=`M0 22 Q0 11 ${edge} 10 H${w-edge} Q${w} 11 ${w} 22 V151 Q${w} 164 ${w-edge} 165 H${edge} Q0 164 0 151Z`;
    return `<svg class="lv-front" viewBox="0 0 220 180" role="img" aria-label="${name(m)}" data-view="front" data-model="${m.code}">
      <defs>
        <linearGradient id="lv-case"><stop stop-color="#b8bbc2"/><stop offset=".12" stop-color="#e4e5e9"/><stop offset=".4" stop-color="#fff"/><stop offset=".79" stop-color="#ecedef"/><stop offset="1" stop-color="#b6bac0"/></linearGradient>
        <pattern id="lv-vents" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".76" fill="#565960"/><circle cx="3" cy="3" r=".76" fill="#565960"/></pattern>
        <clipPath id="lv-cut"><path d="${body}"/></clipPath>
      </defs>
      <ellipse cx="110" cy="168" rx="${w*.61}" ry="5" fill="#111" opacity=".18"/>
      <g transform="translate(${x} 0)">
        <rect x="5" y="153" width="${w-10}" height="${foot?17:13}" rx="6" fill="${foot?'#242529':'#94979d'}"/>
        <path d="${body}" fill="url(#lv-case)" stroke="#a3a6ac" stroke-width=".6"/>
        <g clip-path="url(#lv-cut)">
          <path d="M0 ${y} Q${w/2} ${y+4} ${w} ${y}" fill="none" stroke="#b7b8bf" stroke-width=".7"/>
          <rect x="1" y="${y+4}" width="${w-2}" height="${158-y}" fill="url(#lv-vents)" opacity=".8"/>
        </g>
        <g transform="translate(${w/2} 12) scale(${(w-8)/100} ${top/50})">
          <circle r="50" fill="${foot?'#26262c':'#d6d8db'}"/>
          <circle r="36" fill="none" stroke="${foot?'#888':'#565960'}" stroke-width="24" stroke-dasharray="1.2 2.34"/>
          <circle r="${small?28:19}" fill="${square?'#aaaeb3':'#22232a'}" stroke="#e7e7ea" stroke-width="2"/>
        </g>
        <text x="${w/2}" y="${foot?35:49}" font-size="7" fill="#646870" text-anchor="middle" font-family="sans-serif">levoit</text>
      </g></svg>`;
  }
  const css=`
    :host{display:block;height:100%}ha-card{display:flex;flex-direction:column;box-sizing:border-box;height:100%;padding:12px;color:var(--primary-text-color);gap:6px;font:14px/1.35 system-ui}
    header,section{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere}
    strong{font-weight:500}span{font-size:11px;background:#81899726;padding:3px 8px;border-radius:12px}
    .lv-on span{background:#1396853a}.lv-unavailable svg,.lv-unknown svg{opacity:.58}
    svg{display:block;width:100%;max-width:calc(240px * var(--illus-scale,1));max-height:var(--appliance-illustration-height,210px);margin:auto;height:auto;min-height:40px}
    .lv-compact{padding:6px;font-size:12px}.lv-compact svg{max-height:130px}
    div{flex:1 1 80px;box-sizing:border-box;text-align:center;background:#8088971c;padding:5px;border-radius:8px}
    small,b{display:block}small{font-size:10px;color:var(--secondary-text-color)}[hidden]{display:none}
    @media(prefers-reduced-motion:no-preference){.lv-motion span{transition:background-color .3s ease}}
  `;
  function build(card,c){
    const root=card.shadowRoot||card.attachShadow({mode:'open'});
    if(root.adoptedStyleSheets)root.adoptedStyleSheets=[];
    root.innerHTML=`<style>${css}</style><ha-card><header><strong></strong><span></span></header>${front(profile(c))}
      <section>${['speed','preset'].map(k=>`<div class="lv-${k}" hidden><small></small><b></b></div>`).join('')}</section></ha-card>`;
  }
  function render(card,c,h){
    const root=card.shadowRoot,m=profile(c),id=c.entity,reg=h.entities?.[id],model=h.devices?.[reg?.device_id]?.model;
    const valid=typeof id==='string'&&/^fan\.[a-z0-9_]+$/.test(id)&&(!reg?.platform||reg.platform==='vesync')&&(!model||m.types.includes(model));
    const s=valid&&h.states[id]?.entity_id===id?h.states[id]:null,a=s?.attributes||{};
    const state=['on','off','unknown'].includes(s?.state)?s.state:'unavailable',on=state==='on';
    const lang=window.applianceLang(STRINGS,c,h),t=k=>STRINGS[lang]?.[k]??STRINGS.en[k];
    root.querySelector('ha-card').className='lv-'+state+(c.compact||c.layout==='compact'?' lv-compact':'')+(c.animations===false?'':' lv-motion');
    root.querySelector('header').hidden=c.illustration_only===true;
    root.querySelector('strong').textContent=c.name||name(m);
    const badge=root.querySelector('span');
    badge.textContent=t(on?'powered':state);badge.hidden=c.show_status===false;
    const preset=a.preset_mode,allowed=preset==='sleep'||(m.code!=='200S'&&preset==='auto');
    const hasPreset=on&&allowed&&(!Array.isArray(a.preset_modes)||a.preset_modes.includes(preset));
    const n=a.percentage,hasSpeed=on&&Number.isFinite(n)&&n>=0&&n<=100;
    function tile(k,v){
      const el=root.querySelector('.lv-'+k);
      el.hidden=!v;el.querySelector('small').textContent=t('rabbit_'+k);el.querySelector('b').textContent=v;
    }
    tile('speed',hasSpeed&&c.show_fan_speed!==false?n.toLocaleString(window.applianceLocale(c,h))+' %':'');
    tile('preset',hasPreset&&c.show_mode!==false?preset:'');
    root.querySelector('section').hidden=c.illustration_only===true||c.show_tiles===false||!root.querySelector('section div:not([hidden])');
  }
  return {profile,options,build,render};
})();
