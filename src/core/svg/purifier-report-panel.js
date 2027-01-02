function purifierReportPanel({profile,title,art,readings,platform,matches,checkDevice=()=>true,matchRegistry=()=>true}){
  const css=`
    :host{display:block;height:100%}
    ha-card{display:flex;flex-direction:column;height:100%;box-sizing:border-box;gap:8px;padding:12px;color:var(--primary-text-color);font:14px/1.4 system-ui}
    header,section{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;overflow-wrap:anywhere}
    strong{font-weight:550}span{font-size:12px;border-radius:15px;background:#82889822;padding:3px 8px}
    span::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;background:#959ba6}
    [data-state=on] span{background:#23b59c26}[data-state=on] span::before{background:#15ab8d}
    @keyframes pp-report{50%{box-shadow:0 0 0 4px #15ab8d40}}
    @media(prefers-reduced-motion:no-preference){:host(:not([offscreen])) [data-state=on].motion span::before{animation:pp-report 2.4s ease-in-out infinite}}
    svg{width:100%;height:auto;max-width:calc(260px * var(--illus-scale,1));max-height:var(--appliance-illustration-height,210px);margin:auto;min-height:40px}
    .compact{padding:6px;font-size:12px}.compact svg{max-height:135px}
    div{flex:1 1 66px;min-width:0;background:#82889817;border-radius:10px;padding:5px;text-align:center}
    small,b{display:block}small{color:var(--secondary-text-color);font-size:11px}[hidden]{display:none}
  `;
  function build(card,c){
    const root=card.shadowRoot||card.attachShadow({mode:"open"});
    if(root.adoptedStyleSheets)root.adoptedStyleSheets=[];
    root.innerHTML=`<style>${css}</style><ha-card><header><strong></strong><span role="status"></span></header>
      ${art(profile(c),c.view==="angled")}<section><div class="pp-speed"><small></small><b></b></div>
      <div class="pp-preset"><small></small><b></b></div></section></ha-card>`;
  }
  function render(card,c,h){
    const root=card.shadowRoot, q=s=>root.querySelector(s), m=profile(c), id=c.entity;
    const reg=h.entities?.[id], s=h.states?.[id], a=s?.attributes||{};
    const devices=Array.isArray(c.device)?c.device:c.device?[c.device]:[];
    const valid=(!checkDevice(m)||!devices.length||(devices.length===1&&devices[0]===reg?.device_id))&&typeof id==="string"&&/^fan\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
      (!reg?.platform||reg.platform===platform)&&matches(m,h.devices?.[reg?.device_id]?.model)&&matches(m,a.model_id)&&matchRegistry(m,h.devices?.[reg?.device_id]);
    const state=!valid||s.state==="unavailable"?"unavailable":s.assumed_state||s.restored||a.assumed_state||a.restored||!["on","off"].includes(s.state)?"unknown":s.state;
    const on=state==="on", lang=window.applianceLang(STRINGS,c,h), t=k=>STRINGS[lang]?.[k]??STRINGS.en[k];
    const panel=q("ha-card");
    panel.dataset.state=state;
    panel.classList.toggle("compact",!!c.compact||c.layout==="compact");
    panel.classList.toggle("motion",c.animations!==false);
    q("header").hidden=c.illustration_only===true;
    q("strong").textContent=c.name||title(m);
    q("span").hidden=c.show_status===false;
    q("span").textContent=t(on?"powered":state);
    const speed=a.percentage, preset=a.preset_mode;
    const feature=bit=>a.supported_features==null||(Number.isSafeInteger(a.supported_features)&&a.supported_features>=0&&(a.supported_features&bit)!==0);
    const {showSpeed,showPreset}=on?readings(m,a,feature):{};
    function tile(k,v){
      const el=q(".pp-"+k);
      el.hidden=!v;el.querySelector("small").textContent=t("rabbit_"+k);el.querySelector("b").textContent=v;
    }
    tile("speed",showSpeed&&c.show_fan_speed!==false?speed.toLocaleString(window.applianceLocale(c,h))+" %":"");
    tile("preset",showPreset&&c.show_mode!==false?preset:"");
    q("section").hidden=c.illustration_only===true||c.show_tiles===false||!q("section div:not([hidden])");
  }
  return {build,render};
}
