// IKEA STARKVIND. Manual ZHA fan only. The two assemblies have distinct registry models.
const starkvind = (() => {
  const models={
    ikea_starkvind_black:{finish:"Black",dark:true},
    ikea_starkvind_white:{finish:"White"},
    ikea_starkvind_table_dark_brown:{finish:"Stained oak / Dark brown",table:true,dark:true},
    ikea_starkvind_table_white:{finish:"Stained oak / White",table:true}
  };
  const profile=c=>Object.hasOwn(models,c?.model)?models[c.model]:null;
  const name=m=>"IKEA STARKVIND"+(m.table?" table":"");
  const options=()=>Object.entries(models).map(([value,m])=>({value,label:name(m)+" · "+m.finish}));
  function front(m){
    const frame=m.dark?"#17181b":"#eae9e4",edge=m.dark?"#08090a":"#b9b9b4",light=m.dark?"#48464a":"#fffef9";
    const wood=m.dark?"#42342c":"#dbcaaf",grain=m.dark?"#231a14":"#b19978";
    const legs=[32,188].map(x=>`<path d="M${x} 48l${x<110?-10:10} 118h${x<110?5:-5}l${x<110?15:-15}-118Z" fill="${wood}" stroke="${grain}"/>`).join("");
    const vents=Array.from({length:35},(_,i)=>`<rect x="${38+i*4.1}" y="27" width="2" height="22" rx="1" fill="${edge}"/>`).join("");
    return `<svg class="starkvind-front" viewBox="0 0 220 180" role="img" aria-label="${name(m)} · ${m.finish}" data-assembly="${m.table?"table":"floor"}">
      <defs>
        <linearGradient id="sv-body"><stop stop-color="${edge}"/><stop offset=".18" stop-color="${light}"/><stop offset=".8" stop-color="${frame}"/><stop offset="1" stop-color="${edge}"/></linearGradient>
        <pattern id="sv-weave" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h3M0 2h1M2 1v2" stroke="${edge}" stroke-width=".7" opacity=".52"/></pattern>
      </defs>
      <ellipse cx="110" cy="168" rx="90" ry="5" opacity=".12"/>
      ${m.table?`<g transform="translate(0 1)">
        <path d="M27 15h166l-8 39Q110 61 35 54Z" fill="url(#sv-body)"/>
        ${vents}${legs}
        <rect x="28" y="9" width="164" height="10" rx="3" fill="${wood}" stroke="${grain}"/>
        <path d="M32 12q72 2 142 0M60 16h127" fill="none" stroke="${grain}" opacity=".6"/>
        <rect x="93" y="22" width="34" height="34" rx="4" fill="${frame}"/>
        <circle cx="110" cy="38" r="9" fill="url(#sv-body)" stroke="${edge}"/>
        <path d="M110 31v4" stroke="${light}"/>
      </g>`:`<g>
        <path d="M56 127L33 166H48L70 134M164 127L187 166H172L150 134" stroke="${frame}" stroke-width="5" fill="none" stroke-linejoin="round"/>
        <rect x="104" y="6" width="12" height="10" rx="2" fill="url(#sv-body)"/>
        <circle cx="110" cy="88" r="77" fill="${light}" stroke="${frame}" stroke-width="3"/>
        <circle cx="110" cy="88" r="76" fill="url(#sv-weave)"/>
        ${[45,135,225,315].map(a=>`<rect transform="rotate(${a} 110 88)" x="106" y="9" width="8" height="12" rx="2" fill="${frame}" stroke="${edge}" stroke-width=".6"/>`).join("")}
      </g>`}
    </svg>`;
  }
  function build(card,c){
    const r=card.shadowRoot||card.attachShadow({mode:"open"});
    if(r.adoptedStyleSheets)r.adoptedStyleSheets=[];
    r.innerHTML=`<style>
      :host{display:block;height:100%}ha-card{display:flex;flex-direction:column;gap:6px;padding:12px;height:100%;box-sizing:border-box;color:var(--primary-text-color);font:14px/1.35 system-ui;overflow-wrap:anywhere}
      header,section{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px}
      span{border-radius:14px;padding:3px 8px;background:#81899726;font-size:12px}
      [data-state=on] span{background:#13968540}
      svg{width:100%;max-width:calc(245px * var(--illus-scale,1));max-height:210px;margin:auto}
      [data-state=unknown] svg,[data-state=unavailable] svg{opacity:.58}
      .compact{padding:6px;font-size:12px}.compact svg{max-height:130px}
      div{flex:1 1 74px;background:#8189971a;padding:4px;text-align:center;border-radius:8px}
      small,b{display:block}[hidden]{display:none!important}
      @keyframes sv-on{50%{box-shadow:0 0 0 4px #13968547}}
      @media(prefers-reduced-motion:no-preference){:host(:not([offscreen]):not([no-animation])) .motion[data-state=on] span{animation:sv-on 2.4s ease-in-out infinite}}
    </style><ha-card><header><strong></strong><span role="status"></span></header>${front(profile(c))}
    <section><div class="speed"><small></small><b></b></div><div class="preset"><small></small><b></b></div></section></ha-card>`;
  }
  function render(card,c,h){
    const m=profile(c),id=c.entity,r=h.entities?.[id],device=h.devices?.[r?.device_id],e=h.states?.[id],a=e?.attributes||{};
    const valid=typeof id==="string"&&/^fan\.[a-z0-9_]+$/.test(id)&&e?.entity_id===id&&r?.platform==="zha"&&r.device_id&&
      device?.manufacturer==="IKEA of Sweden"&&device.model==="STARKVIND Air purifier"+(m.table?" table":"");
    const state=!valid?"unavailable":a.assumed_state||a.restored?"unknown":["on","off","unknown"].includes(e.state)?e.state:"unavailable";
    const q=k=>card.shadowRoot.querySelector(k),panel=q("ha-card"),on=state==="on";
    const lang=window.applianceLang(STRINGS,c,h),t=k=>STRINGS[lang]?.[k]??STRINGS.en[k];
    panel.dataset.state=state;
    panel.classList.toggle("compact",!!c.compact||c.layout==="compact");
    panel.classList.toggle("motion",c.animations!==false);
    q("header").hidden=c.illustration_only===true;
    q("strong").textContent=c.name||name(m);
    q("span").textContent=t(on?"powered":state);
    q("span").hidden=c.show_status===false||c.show_state===false;
    function tile(key,value){
      const el=q("."+key);
      el.hidden=!value;
      el.querySelector("small").textContent=t("rabbit_"+key);
      el.querySelector("b").textContent=value;
    }
    const n=a.percentage,percent=Number.isInteger(n)&&n>=0&&n<=100&&(!a.unit_of_measurement||a.unit_of_measurement==="%");
    const auto=a.preset_mode==="auto"&&(!a.preset_modes||Array.isArray(a.preset_modes)&&a.preset_modes.includes("auto"));
    tile("speed",on&&percent&&c.show_fan_speed!==false?n.toLocaleString(window.applianceLocale(c,h))+" %":"");
    tile("preset",on&&auto&&c.show_mode!==false?"auto":"");
    q("section").hidden=c.illustration_only===true||c.show_tiles===false||!q("section div:not([hidden])");
  }
  return {profile,options,build,render};
})();
