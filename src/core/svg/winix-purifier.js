// European WINIX WiFi towers. The housing and display are independent of fan reports.
const winixPurifier = (() => {
  const models={
    winix_at5u207_nwe:{name:"T500",code:"AT5U207-NWE",id:"T500_EU",short:true},
    winix_at8u457_nwe:{name:"T800",code:"AT8U457-NWE",id:"T800_EU",short:false}
  };
  const profile=c=>Object.hasOwn(models,c?.model)?models[c.model]:null;
  const title=m=>"WINIX "+m.name+" WiFi";
  const options=()=>Object.entries(models).map(([value,m])=>({value,label:title(m)+" · "+m.code+" · White / Grey"}));
  function art(m,angled){
    const r=angled?10:1, top=10+r, base=165-r, h=base-top;
    const bottomRadius=m.short?50:43, topRadius=m.short?44:41;
    const seam=top+h*(m.short ? .48 : .115), foot=base-(m.short?11:7);
    const widthAt=y=>topRadius+(bottomRadius-topRadius)*(y-top)/h;
    const band=(a,b)=>`M${110-widthAt(a)} ${a}q${widthAt(a)} ${2*r} ${2*widthAt(a)} 0L${110+widthAt(b)} ${b}q-${widthAt(b)} ${2*r} -${2*widthAt(b)} 0Z`;
    const ribs=Array.from({length:m.short?44:52},(_,i)=>{
      const theta=(i+.5)*Math.PI/(m.short?44:52), k=Math.sin(theta);
      const pt=y=>`${110-widthAt(y)*Math.cos(theta)} ${y+r*k}`;
      return `<path d="M${pt(seam)}L${pt(foot)}" stroke="#d3d4d5" stroke-width="${k*(m.short?1.55:1.26)}"/>`;
    }).join("");
    const grille=angled?Array.from({length:64},(_,i)=>{
      const t=i*Math.PI/32;
      return `<path d="M110 ${top}l${(topRadius-2)*Math.cos(t)} ${(r-1)*Math.sin(t)}"/>`;
    }).join(""):"";
    return `<svg class="winix-front" data-view="${angled?"angled":"front"}" data-model="${m.code}" role="img" aria-label="${title(m)}" viewBox="0 0 220 176">
      <defs><linearGradient id="wx-shell"><stop stop-opacity=".33"/><stop offset=".23" stop-color="#fff" stop-opacity=".18"/><stop offset=".68" stop-opacity=".04"/><stop offset="1" stop-opacity=".28"/></linearGradient></defs>
      <ellipse cx="110" cy="166" rx="${bottomRadius}" ry="4" opacity=".15"/>
      <path d="${band(top,base)}" fill="#f4f5f5" stroke="#a3a6aa" stroke-width=".4"/>
      <path d="${band(seam,foot)}" fill="#25262a"/>${ribs}
      <path d="${band(top,base)}" fill="url(#wx-shell)"/>
      <ellipse cx="110" cy="${top}" rx="${topRadius}" ry="${r}" fill="#17191c" stroke="#cdcfd1" stroke-width=".7"/>
      ${angled?`<g stroke="#64676a" stroke-width=".5">${grille}</g>
        <ellipse cx="110" cy="${top}" rx="${m.short?13:17}" ry="3.8" fill="${m.short?'#17181c':'#66696b'}" stroke="#898b8c" stroke-width=".5"/>`:""}
      <text x="110" y="${top+r+(seam-top)*.56}" text-anchor="middle" font-size="4.3" font-weight="bold" fill="#44484a">WINIX</text>
    </svg>`;
  }
  const manual=["Manual","Manual (PlasmaWave off)"];
  const presets=[...manual,"Auto","Auto (PlasmaWave off)","Sleep"];
  function readings(m,a,feature){
    const preset=a.preset_mode;
    const showPreset=feature(8)&&presets.includes(preset)&&
      (a.preset_modes==null||Array.isArray(a.preset_modes)&&a.preset_modes.includes(preset));
    const showSpeed=feature(1)&&[25,50,75,100].includes(a.percentage)&&
      (a.speed_count==null||a.speed_count===4)&&(preset==null||showPreset&&manual.includes(preset));
    return {showSpeed,showPreset};
  }
  return {options,profile,...purifierReportPanel({profile,title,art,readings,platform:"winix",
    matches:(m,v)=>!v||v===m.code||v===m.id||v===m.name,
    matchRegistry:(m,d)=>(!d?.model_id||d.model_id===m.id)&&(!d?.manufacturer||String(d.manufacturer).toLowerCase()==="winix")})};
})();
