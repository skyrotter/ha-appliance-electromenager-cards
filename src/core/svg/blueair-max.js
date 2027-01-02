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
  const title=m=>"Blueair Blue Max "+m.code;
  const options=()=>Array.from(models,([value,m])=>({value,label:title(m)+" · "+m.finish}));
  const profile=c=>models.get(c?.model);
  function art(m,angled){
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
    const showPreset=feature(8)&&["auto","night"].includes(preset)&&
      Array.isArray(a.preset_modes)&&a.preset_modes.includes(preset);
    const showSpeed=feature(1)&&preset==null&&Number.isInteger(speed)&&speed>0&&speed<=100;
    return {showSpeed,showPreset};
  }
  return {profile,options,...purifierReportPanel({profile,title,art,readings,platform:"ha_blueair",
    matches:(m,v)=>!v||v===m.registry||v===m.sku||v===m.code,
    matchRegistry:(m,d)=>(!d?.model_id||d.model_id===m.sku)&&(!d?.manufacturer||String(d.manufacturer).toLowerCase()==="blueair")})};
})();
