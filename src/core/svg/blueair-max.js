// UK hardware SKUs and replaceable textile pre-filters are independent of HA state.
const blueMax = (() => {
  const models=new Map();
  for(const [code,sku,family,ratio,grey] of [
    ["3250i","110085","411i",26.9/48.1,"#aaa8a9"],
    ["3350i","110086","311i",12.5/19,"#9aa5a7"],
    ["3450i","110088","311i+",31.8/55.3,"#9da7a8"]
  ]){
    for(const [key,finish,tone] of [
      ["grey","Grey",grey],["limestone","Limestone Beige","#b9afa0"],
      ["moss","Moss Green","#859e95"],["seabed","Seabed Blue","#4a616f"]
    ]){
      models.set("blueair_max_"+code+"_"+key,{code,sku,ratio,finish,tone,
        registry:"Blueair Blue Pure "+family+" Max ("+code+")"});
    }
  }
  for(const [code,sku,height] of [["CP7i","111762",599],["CP9i","111763",900]]){
    models.set("blueair_classic_pro_"+code.toLowerCase()+"_white",{
      code,sku,height,finish:"White",registry:"Blueair Classic Pro "+code
    });
  }
  function classicFront(m,angled){
    const width=150*500/m.height,depth=angled?22:0,left=(220-width-depth)/2;
    const band=m.code==="CP7i"?22:16;
    const vents=Array.from({length:39},(_,i)=>
      `<path d="M4 ${12+i*3.3}h16" stroke="#79828a" stroke-width="1.3"/>`).join("");
    return `<svg class="classic-pro" data-model="${m.code}" data-finish="${m.finish}" data-view="${angled?"angled":"front"}" role="img" aria-label="${m.registry} · White" viewBox="0 0 220 176">
      <defs>
        <linearGradient id="cp-shell" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".7" stop-color="#f1f0ee"/><stop offset="1" stop-color="#dadcdd"/></linearGradient>
        <linearGradient id="cp-glass"><stop stop-color="#17171b"/><stop offset=".6" stop-color="#37373a"/><stop offset="1" stop-color="#131418"/></linearGradient>
      </defs>
      <g transform="translate(${left} 10)">
        <ellipse cx="${(width+depth)/2}" cy="154" rx="${width*.58}" ry="4" opacity=".18"/>
        ${angled?`<rect width="${width+depth}" height="150" rx="11" fill="#cdced0"/><g transform="skewY(8)">${vents}</g>`:""}
        <g transform="translate(${depth} 0) skewY(${angled?-2:0})">
          <rect width="${width}" height="150" rx="11" fill="url(#cp-glass)"/>
          <rect y="${band}" width="${width}" height="${150-band}" rx="10" fill="url(#cp-shell)" stroke="#ccccce" stroke-width=".6"/>
          <rect x="${width/2-1}" y="${band+5}" width="2" height="5" rx="1" fill="#cdd3d8"/>
          ${[.2,.8].map(x=>`<path d="M${width*x-4} 148h8l1 7h-10Z" fill="${m.code==="CP7i"?"#252529":"#858588"}"/>`).join("")}
        </g>
      </g>
    </svg>`;
  }
  for(const [code,ratio,fog,midnight] of [
    ["SP1i",23.88/34.8,"114954","114953"],
    ["SP3i",30/49,"113861","113859"],
    ["SP4i",40/44,"112931","112932"]
  ]){
    for(const [key,finish,sku] of [["fog","Nordic Fog",fog],["midnight","Midnight",midnight]]){
      models.set("blueair_signature_"+code.toLowerCase()+"_"+key,{
        code,sku,ratio,finish,signature:true,registry:"Blueair Blue Signature "+code
      });
    }
  }
  function signatureFront(m,angled){
    const dark=m.finish==="Midnight",r=angled?12:1,w=(78-r)*m.ratio;
    const top=10+r,band=m.code==="SP4i"?35:32;
    const cap=dark?"#38383e":"#e6e4e2",fabric=dark?"#262733":"#bcbab9";
    const arc=y=>`M${110-w} ${y} q${w} ${2*r} ${2*w} 0`;
    const body=`${arc(top)}v${156-2*r-6}q0 6 -6 6q${6-w} ${2*r} ${12-2*w} 0q-6 0 -6 -6Z`;
    const grille=Array.from({length:6},(_,i)=>
      `<path d="${arc(top+5+i*(band-6)/5)}" stroke="${cap}" stroke-width="2.6" fill="none"/>`).join("");
    return `<svg class="blue-signature" data-model="${m.code}" data-finish="${m.finish}" data-view="${angled?"angled":"front"}" role="img" aria-label="${m.registry} · ${m.finish}" viewBox="0 0 220 176">
      <defs>
        <linearGradient id="sig-wrap"><stop stop-opacity=".38"/><stop offset=".23" stop-color="#fff" stop-opacity=".13"/><stop offset=".65" stop-opacity=".04"/><stop offset="1" stop-opacity=".32"/></linearGradient>
        <pattern id="sig-weave" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0l1 1m0 1l1 1" stroke="#fff" stroke-width=".65" opacity=".32"/>
          <path d="M2 1l1 -1" stroke="#000" stroke-width=".5" opacity=".24"/>
        </pattern>
      </defs>
      <ellipse cx="110" cy="166" rx="${w+2}" ry="5" opacity=".18"/>
      ${m.code==="SP1i"?"":`<rect x="${109+w}" y="${top+band+4}" width="4" height="11" rx="1" fill="#7c503c"/>`}
      <path d="${body}" fill="${fabric}"/><path d="${body}" fill="url(#sig-weave)"/>
      <path d="${arc(top)}v${band}q${-w} ${2*r} ${-2*w} 0Z" fill="${dark?"#0a0b10":"#797674"}"/>
      ${grille}
      <path d="${body}" fill="url(#sig-wrap)"/>
      <ellipse cx="110" cy="${top}" rx="${w}" ry="${r}" fill="${cap}" stroke="${fabric}" stroke-width=".8"/>
    </svg>`;
  }
  models.set("blueair_dustmagnet_5240i_grey",{
    code:"5240i",sku:"105924",finish:"Grey fabric / White",registry:"Blueair DustMagnet 5240i",dustMagnet:true
  });
  function dustMagnetFront(m,angled){
    const feet=[-1,1].map(side=>`<path d="M${110+side*31} 134l${side*2} 27" stroke="#646467" stroke-width="5" stroke-linecap="round"/>`).join("");
    const ribs=Array.from({length:11},(_,i)=>`<path d="M${61+1.7*i} 29v101" stroke="#a3a4a5" stroke-width=".8"/>`).join("");
    return `<svg class="dustmagnet" data-model="${m.code}" data-finish="${m.finish}" data-view="${angled?"angled":"front"}" role="img" aria-label="${m.registry} · ${m.finish}" viewBox="0 0 220 176">
      <defs>
        <linearGradient id="dm-rim"><stop stop-color="#bdbfc1"/><stop offset=".12" stop-color="#fafafa"/><stop offset=".85" stop-color="#efeff0"/><stop offset="1" stop-color="#b9bbbc"/></linearGradient>
        <linearGradient id="dm-cloth"><stop stop-color="#585859"/><stop offset=".15" stop-color="#929091"/><stop offset=".48" stop-color="#a4a2a3"/><stop offset=".89" stop-color="#8b898a"/><stop offset="1" stop-color="#626162"/></linearGradient>
        <pattern id="dm-thread" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0l2 1m0 1l1 1" stroke="#fff" stroke-width=".6" opacity=".24"/>
          <path d="M0 3l2 -1" stroke="#111" stroke-width=".6" opacity=".28"/>
        </pattern>
      </defs>
      <ellipse cx="110" cy="163" rx="46" ry="4" opacity=".17"/>
      ${angled?`<g transform="translate(0 -13) skewY(9)"><path d="M64 132l-2 23" stroke="#525458" stroke-width="5"/><rect x="59" y="24" width="36" height="111" rx="5" fill="#ddd"/>${ribs}<rect x="59" y="6" width="35" height="5" rx="2" fill="#ccc"/><path d="M65 10v15" stroke="#ddd" stroke-width="5"/></g>`:""}
      <g transform="${angled?"translate(10 5) skewY(-2)":"translate(0 0)"}">
        ${feet}
        <rect x="68" y="24" width="84" height="112" rx="5" fill="url(#dm-rim)"/>
        <rect x="68" y="28" width="84" height="104" rx="3" fill="url(#dm-cloth)"/>
        <rect x="68" y="28" width="84" height="104" rx="3" fill="url(#dm-thread)"/>
        <path d="M75 11q5 3 4 13h7q-1-10 6-13m36 0q7 3 6 13h7q-1-10 4-13" fill="url(#dm-rim)"/>
        <rect x="69" y="7" width="82" height="6" rx="3" fill="url(#dm-rim)"/>
      </g>
    </svg>`;
  }
  const title=m=>m.height||m.signature||m.dustMagnet?m.registry:"Blueair Blue Max "+m.code;
  const options=()=>Array.from(models,([value,m])=>({value,label:title(m)+" · "+m.finish}));
  const profile=c=>models.get(c?.model);
  function art(m,angled){
    if(m.dustMagnet)return dustMagnetFront(m,angled);
    if(m.signature)return signatureFront(m,angled);
    if(m.height)return classicFront(m,angled);
    const r=angled?10:1,y=9+r,b=165-r,h=b-y,w=h*m.ratio/2,t=w*.935;
    const seam=y+h*(m.code==="3450i" ? .206 : .222);
    const arc=(v,radius)=>`M${110-radius} ${v}q${radius} ${2*r} ${2*radius} 0`;
    const cloth=`${arc(seam,t)}L${110+w} ${b-5}q0 5 -6 5q-${w-6} ${2*r} -${2*w-12} 0q-6 0 -6 -5Z`;
    const slots=angled?Array.from({length:72},(_,i)=>{
      const a=i*Math.PI/36;
      return `<path d="M110 ${y}l${(t-2)*Math.cos(a)} ${(r-1)*Math.sin(a)}"/>`;
    }).join(""):"";
    return `<svg class="blue-max" data-model="${m.code}" data-finish="${m.finish}" data-view="${angled?"angled":"front"}" role="img" aria-label="${title(m)} · ${m.finish}" viewBox="0 0 220 176">
      <defs>
        <linearGradient id="bm-side"><stop stop-opacity=".35"/><stop offset=".26" stop-opacity=".08"/><stop offset=".72" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-opacity=".21"/></linearGradient>
        <pattern id="bm-knit" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0l.75 1.5L1.5 0M1.5 1.5l.75 1.5L3 1.5" stroke="#fff" stroke-opacity=".34" stroke-width=".45" fill="none"/>
          <path d="M0 2l1 1m1 -3l1 1" stroke="#111" stroke-opacity=".22" stroke-width=".5"/>
        </pattern>
      </defs>
      <ellipse cx="110" cy="166" rx="${w}" ry="4" opacity=".17"/>
      <rect x="${110+t-1}" y="${seam+3}" width="4" height="9" rx=".6" fill="#96583e"/>
      <path d="${cloth}" fill="${m.tone}"/><path d="${cloth}" fill="url(#bm-knit)"/>
      <path d="${arc(y,t)}V${seam}q-${t} ${2*r} -${2*t} 0Z" fill="#f2f4f5" stroke="#b9bec2" stroke-width=".55"/>
      <path d="${arc(y,t)}V${seam}L${110+w} ${b-5}q0 5 -6 5q-${w-6} ${2*r} -${2*w-12} 0q-6 0 -6 -5L${110-t} ${seam}Z" fill="url(#bm-side)"/>
      <ellipse cx="110" cy="${y}" rx="${t}" ry="${r}" fill="#ebedef" stroke="#bcc3c7" stroke-width=".6"/>
      ${angled?`<g stroke="#aeb5ba" stroke-width=".65">${slots}</g><ellipse cx="110" cy="${y}" rx="${t*.31}" ry="3" fill="#eceff1"/>`:""}
      <rect x="109.3" y="${seam+r-9}" width="1.4" height="5" rx=".7" fill="#a8b1b6"/>
    </svg>`;
  }
  function readings(m,a,feature){
    const preset=a.preset_mode, speed=a.percentage;
    if(m.signature){
      const showPreset=feature(8)&&["manual_fan","auto","night","eco"].includes(preset)&&
        Array.isArray(a.preset_modes)&&a.preset_modes.includes(preset);
      const showSpeed=showPreset&&preset==="manual_fan"&&feature(1)&&Number.isInteger(speed)&&speed>0&&speed<=100;
      return {showSpeed,showPreset};
    }
    const showPreset=feature(8)&&["auto","night"].includes(preset)&&
      Array.isArray(a.preset_modes)&&a.preset_modes.includes(preset);
    const showSpeed=feature(1)&&preset==null&&Number.isInteger(speed)&&speed>0&&speed<=100;
    return {showSpeed,showPreset};
  }
  return {profile,options,...purifierReportPanel({profile,title,art,readings,platform:"ha_blueair",
    matches:(m,v)=>!v||v===m.registry||v===m.sku||v===m.code,
    matchRegistry:(m,d)=>(!d?.model_id||d.model_id===m.sku)&&(!d?.manufacturer||String(d.manufacturer).toLowerCase()==="blueair")})};
})();
