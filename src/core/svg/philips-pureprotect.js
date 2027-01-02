// Philips PureProtect Mini 900, Quiet 2200, 3200 and Pro 4200. Static enclosure and read-only CoAP fan reports.
const pureProtect = (() => {
  const models = {
    philips_ac3220_10: {code:"AC3220/10", finish:"Silver / Arctic White", lid:"#f1f3f5", rim:"#e2e5e6", rib:"#ced0d0", foot:"#d7dadd"},
    philips_ac3221_13: {code:"AC3221/13", finish:"Dark Grey", lid:"#35363a", rim:"#535559", rib:"#85878b", foot:"#4a4c50"},
    philips_ac4220_12: {code:"AC4220/12", finish:"Supernova Silver", lid:"#bfc1c3", rim:"#d9dcde", rib:"#e2e4e5", foot:"#b4b7bc"},
    philips_ac4221_11: {code:"AC4221/11", finish:"Metallic Black", lid:"#232427", rim:"#4b4c50", rib:"#66676a", foot:"#26272b"},
    philips_ac0950_10: {code:"AC0950/10",series:900,finish:"Arctic White",body:"#f7f7f6",ink:"#74777b"},
    philips_ac0951_13: {code:"AC0951/13",series:900,finish:"Charcoal Grey",body:"#47474a",ink:"#d3d3d5"},
    philips_ac2210_10: {code:"AC2210/10",series:2200,finish:"Arctic White",body:"#f7f7f6",ink:"#74777b"},
    philips_ac2220_10: {code:"AC2220/10",series:2200,finish:"Arctic White",body:"#f7f7f6",ink:"#74777b"}
  };
  const profile=c=>Object.hasOwn(models,c?.model)?models[c.model]:null;
  const title=m=>"Philips "+m.code;
  const options=(compactRange=false)=>Object.entries(models).filter(([,m])=>!!m.series===compactRange).map(([value,m])=>({value,label:title(m)+" · "+m.finish}));
  function compactFront(m,angled){
    const mini=m.series===900, radius=mini?50:44, x=110-radius, ry=angled?11:1;
    const top=9+ry, bottom=165-ry, seam=top+(bottom-top)*(mini ? .47 : .37);
    const bend=y=>`M${x} ${y}q${radius} ${2*ry} ${2*radius} 0`;
    const ribs=Array.from({length:mini?36:42},(_,i)=>{
      const theta=(i+.5)*Math.PI/(mini?36:42), k=Math.sin(theta);
      return `<path d="M${110-radius*Math.cos(theta)} ${seam+k*ry}V${bottom-5+k*ry}" stroke="${m.body}" stroke-width="${k*(mini?2.65:1.8)}"/>`;
    }).join("");
    return `<svg class="pp-front" viewBox="0 0 220 176" role="img" aria-label="${title(m)}" data-view="${angled?"angled":"front"}" data-model="${m.code}" data-series="${m.series}">
      <defs>
        <linearGradient id="pp-shell"><stop stop-color="#0c1117" stop-opacity=".28"/><stop offset=".26" stop-color="#fff" stop-opacity=".08"/><stop offset=".6" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#06080d" stop-opacity=".35"/></linearGradient>
        <radialGradient id="pp-top"><stop stop-color="#36383c"/><stop offset="1" stop-color="#808287"/></radialGradient>
      </defs>
      <ellipse cx="110" cy="166" rx="${radius}" ry="4" opacity=".14"/>
      <rect x="${x}" y="${top}" width="${radius*2}" height="${bottom-top}" rx="${mini?9:4}" fill="${m.body}" stroke="#898b91" stroke-width=".5"/>
      <ellipse cx="110" cy="${bottom-2}" rx="${radius-3}" ry="${ry+2}" fill="${m.body}"/>
      <path d="${bend(seam)}V${bottom-5}q-${radius} ${2*ry} -${2*radius} 0Z" fill="#1d2024"/>
      ${ribs}
      <rect x="${x}" y="${top}" width="${radius*2}" height="${bottom-top}" rx="${mini?9:4}" fill="url(#pp-shell)"/>
      <ellipse cx="110" cy="${top+1}" rx="${radius-4}" ry="${ry}" fill="url(#pp-top)" stroke="${m.body}" stroke-width="1.5"/>
      ${angled?`<g stroke="#202328" stroke-width=".8">${Array.from({length:48},(_,i)=>`<path transform="translate(110 ${top+1}) scale(1 .25) rotate(${i*7.5})" d="M0 23V${radius-7}"/>`).join("")}</g>
      <ellipse cx="110" cy="${top+1}" rx="21" ry="5" fill="${m.body}"/>`:""}
      <text x="110" y="${top+ry+(mini?36:29)}" fill="${m.ink}" font-weight="bold" font-size="4.5" text-anchor="middle">PHILIPS</text>
    </svg>`;
  }
  function art(m,angled){
    if(m.series)return compactFront(m,angled);
    const r=angled?10:1, y=10+r, bottom=166-r;
    // Project equally spaced vertical fins around the 285 × 520 mm cylinder.
    const fins=Array.from({length:43},(_,i)=>{
      const theta=(i-21)*Math.PI/44, k=Math.cos(theta), x=110+42*Math.sin(theta);
      return `<path d="M${x} ${y+5+r*k}V${bottom-4+r*k}" stroke="${m.rib}" stroke-width="${1.55*k}"/>`;
    }).join("");
    return `<svg class="pp-front" viewBox="0 0 220 176" role="img" aria-label="${title(m)}" data-view="${angled?"angled":"front"}" data-model="${m.code}">
      <defs>
        <linearGradient id="pp-shade"><stop stop-color="#000" stop-opacity=".56"/><stop offset=".22" stop-color="#fff" stop-opacity=".04"/><stop offset=".39" stop-color="#fff" stop-opacity=".18"/><stop offset=".65" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
        <linearGradient id="pp-plate"><stop stop-color="#8d9198"/><stop offset=".53" stop-color="#eee"/><stop offset="1" stop-color="#82878c"/></linearGradient>
      </defs>
      <ellipse cx="110" cy="167" rx="48" ry="4" opacity=".16"/>
      <path d="M68 ${y}h84v${bottom-y}q-42 ${2*r} -84 0Z" fill="${m.foot}" stroke="#828487" stroke-width=".5"/>
      <path d="M68 ${y+4}q42 ${2*r} 84 0V${bottom-3}q-42 ${2*r} -84 0Z" fill="#191b1e"/>
      ${fins}
      <path d="M68 ${y}h84v${bottom-y}q-42 ${2*r} -84 0Z" fill="url(#pp-shade)"/>
      <path d="M68 ${y}v4q42 ${2*r} 84 0v-4Z" fill="${m.rim}"/>
      <ellipse cx="110" cy="${y}" rx="42" ry="${r}" fill="${m.lid}" stroke="#8e9297" stroke-width=".45"/>
      <ellipse cx="110" cy="${y}" rx="37" ry="${r*.89}" fill="none" stroke="#797d83" stroke-width=".7"/>
      ${angled?'<g fill="#929598"><circle cx="104" cy="20" r=".7"/><circle cx="110" cy="20" r="1"/><circle cx="116" cy="20" r=".7"/></g>':""}
      <g transform="translate(110 ${y+31+r})"><rect x="-10" y="-4" width="20" height="8" rx=".6" fill="url(#pp-plate)"/>
        <text y="1.4" text-anchor="middle" font-size="4.2" font-weight="bold" fill="#2b3037">PHILIPS</text></g>
    </svg>`;
  }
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
    const matches=code=>!code||code===m.code||code===m.code.slice(0,6);
    const devices=Array.isArray(c.device)?c.device:c.device?[c.device]:[];
    const valid=(!m.series||!devices.length||(devices.length===1&&devices[0]===reg?.device_id))&&typeof id==="string"&&/^fan\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
      (!reg?.platform||reg.platform==="philips_airpurifier_coap")&&matches(h.devices?.[reg?.device_id]?.model)&&matches(a.model_id);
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
    // Mini sleep, medium and turbo can report a matching preset and percentage together.
    const speed=a.percentage, preset=a.preset_mode;
    const feature=bit=>a.supported_features==null||(Number.isSafeInteger(a.supported_features)&&a.supported_features>=0&&(a.supported_features&bit)!==0);
    const mini=m.series===900;
    const pairs={sleep:33,medium:66,turbo:100};
    const paired=mini&&typeof preset==="string"&&Object.hasOwn(pairs,preset)&&pairs[preset]===speed;
    const showSpeed=on&&feature(1)&&(preset==null||paired)&&(mini?[33,66,100]:[20,40,60,80,100]).includes(speed);
    const showPreset=on&&feature(8)&&(speed==null||paired)&&["auto","medium","turbo","sleep"].includes(preset)&&
      (a.preset_modes==null||Array.isArray(a.preset_modes)&&a.preset_modes.includes(preset));
    function tile(k,v){
      const el=q(".pp-"+k);
      el.hidden=!v;el.querySelector("small").textContent=t("rabbit_"+k);el.querySelector("b").textContent=v;
    }
    tile("speed",showSpeed&&c.show_fan_speed!==false?speed.toLocaleString(window.applianceLocale(c,h))+" %":"");
    tile("preset",showPreset&&c.show_mode!==false?preset:"");
    q("section").hidden=c.illustration_only===true||c.show_tiles===false||!q("section div:not([hidden])");
  }
  return {profile,options,build,render};
})();
