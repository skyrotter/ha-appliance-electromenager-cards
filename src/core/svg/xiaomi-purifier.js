// Xiaomi Smart Air Purifier 4 family, xiaomi_miio fan entities only.
const miPurifier = (() => {
  const models={
    xiaomi_ac_m16_sc:{name:"Xiaomi Smart Air Purifier 4",code:"AC-M16-SC",ids:["zhimi.airp.mb5"],speed:true},
    xiaomi_ac_m17_sc:{name:"Xiaomi Smart Air Purifier 4 Lite",code:"AC-M17-SC",ids:["zhimi.airpurifier.rma1","zhimi.airp.rmb1"],speed:false}
  };
  const profile=c=>Object.hasOwn(models,c?.model)?models[c.model]:null;
  const title=m=>m.name;
  const options=()=>Object.entries(models).map(([value,m])=>({value,label:m.name+" · "+m.code+" · White"}));
  function art(m,angled){
    const lite=!m.speed, y=angled?23:10, bottom=lite?163:159, seam=lite?82:68;
    return `<svg class="mi-front" data-model="${m.code}" data-view="${angled?"angled":"front"}" role="img" aria-label="${m.name}" viewBox="0 0 220 176">
      <defs>
        <linearGradient id="mi-case"><stop stop-color="#b9bdbc"/><stop offset=".06" stop-color="#fff"/><stop offset=".8" stop-color="#f0f0ef"/><stop offset="1" stop-color="#c5c8c8"/></linearGradient>
        <pattern id="mi-intake" width="3.6" height="3.6" patternUnits="userSpaceOnUse">
          <circle cx=".9" cy=".9" r=".65" fill="#292c30"/><circle cx="2.7" cy="2.7" r=".65" fill="#292c30"/>
        </pattern>
      </defs>
      <ellipse cx="110" cy="166" rx="38" ry="3.5" opacity=".16"/>
      <rect x="79" y="${bottom-1}" width="62" height="${166-bottom}" rx="1" fill="${lite?'#c8caca':'#202123'}"/>
      ${angled?`<path d="M76 24l7 -14h54l7 14Z" fill="#dddedd" stroke="#a9adad" stroke-width=".5"/>
        <ellipse cx="110" cy="17" rx="25" ry="5.6" fill="#46484b"/>
        <g stroke="#c5c8c8" stroke-width=".7">${Array.from({length:36},(_,i)=>{
          const t=i*Math.PI/18;
          return `<path d="M110 17l${25*Math.cos(t)} ${5.6*Math.sin(t)}"/>`;
        }).join("")}</g><ellipse cx="110" cy="17" rx="6" ry="1.5" fill="#eee"/>`:""}
      <rect x="76" y="${y}" width="68" height="${bottom-y}" rx="${lite?1:3}" fill="url(#mi-case)" stroke="#a5a7a7" stroke-width=".4"/>
      <rect x="80" y="${seam}" width="60" height="${bottom-seam-4}" fill="url(#mi-intake)"/>
      <circle cx="110" cy="${y+(lite?30:27)}" r="${lite?8:7.5}" fill="#151617" stroke="#888" stroke-width=".45"/>
      ${lite?'<text x="141" y="'+(y+5)+'" font-size="2.8" text-anchor="end" fill="#646768">xiaomi</text>':""}
    </svg>`;
  }
  function readings(m,a,feature){
    const presets=m.speed?["Auto","Silent","Favorite","Fan"]:["Auto","Silent","Favorite"];
    const preset=a.preset_mode;
    const showPreset=feature(8)&&presets.includes(preset)&&
      (a.preset_modes==null||Array.isArray(a.preset_modes)&&a.preset_modes.includes(preset));
    // A retained fan level in an automatic mode need not reflect the current speed.
    const showSpeed=m.speed&&feature(1)&&[33,66,100].includes(a.percentage)&&
      (preset==null||showPreset&&preset==="Fan");
    return {showSpeed,showPreset};
  }
  return {options,profile,...purifierReportPanel({profile,title,art,readings,platform:"xiaomi_miio",
    matches:(m,code)=>!code||m.ids.includes(code)||code===m.code})};
})();
