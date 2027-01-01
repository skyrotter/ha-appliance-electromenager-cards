// Exact UK Samsung SmartThings laundry model fronts; no generic power-based movement.
// SKU aliases only where identical OEM cabinet, door and control arrangement are evidenced.
const SAM_LAUNDRY = Object.fromEntries([
 ["ww90dg6u85lbu1","washer","Series 6 WW90DG6U85LBU1","black","6"],
 ["ww90dg6u85leu1","washer","Series 6 WW90DG6U85LEU1","white","6"],
 ["ww90dg6u25lbu1","washer","Series 6 WW90DG6U25LBU1","black","6"],
 ["ww90dg6u25leu1","washer","Series 6 WW90DG6U25LEU1","white","6"],
 ["ww90db8u95gbu1","washer","Series 8 WW90DB8U95GBU1","black","8"],
 ["ww90db8u95ghu1","washer","Series 8 WW90DB8U95GHU1","white","8"],
 ["ww90t534dan_s1","washer","Series 5+ WW90T534DAN/S1","inox","5"],
 ["ww90t534daw_s1","washer","Series 5+ WW90T534DAW/S1","white","5"],
 ["ww90t554dan_s1","washer","Series 5+ WW90T554DAN/S1","inox","5add"],
 ["ww90t554daw_s1","washer","Series 5+ WW90T554DAW/S1","white","5add"],
 ["ww90t684dlh_s1","washer","Series 6+/7 WW90T684DLH/S1","white","7add"],
 ["wd18db8995bzt1","washer_dryer","Bespoke AI Combo WD18DB8995BZT1","dark steel","combo"],
 ["dv90bb9445gbs1","dryer","Series 8 DV90BB9445GBS1","black","dryer"],
 ["dv90bb9445ghs1","dryer","Series 8 DV90BB9445GHS1","white","dryer"],
 ["dv90bb9545gbs1","dryer","Series 8 DV90BB9545GBS1","black","dryer"]
].map(([id,kind,name,finish,front])=>["samsung_"+id,{kind,label:"Samsung "+name+" — "+finish,finish,front}]));
const samLaundry = (kind,c) => Object.hasOwn(SAM_LAUNDRY,c.model) && SAM_LAUNDRY[c.model].kind===kind ? SAM_LAUNDRY[c.model] : null;
const samReadLaundry = (kind,h,c,m)=>{
  const source=id=>typeof id==="string" && id.startsWith("sensor.") ? h.states[id] : undefined;
  const main=source(c.entity), job=source(c.phase), machine=main?.state, phase=job?.state;
  // Native HA SmartThings sensor enum, not a guessed power draw or switch state.
  const wash={pre_wash:"wash",wash:"wash",ai_wash:"wash",rinse:"rinse",ai_rinse:"rinse",spin:"spin",ai_spin:"spin"};
  const dry={drying:"dry",ai_drying:"dry",cooling:"cool"};
  const knownWash=["weight_sensing","air_wash","wrinkle_prevent","freeze_protection","delay_wash",...Object.keys(wash)];
  const knownDry=["weight_sensing","refreshing","wrinkle_prevent","dehumidifying","sanitizing","internal_care","freeze_protection","continuous_dehumidifying","thawing_frozen_inside","delay_wash",...Object.keys(dry)];
  const valid=kind==="washer"?knownWash:kind==="dryer"?knownDry:knownWash.concat(knownDry);
  m.main=main; m.sw=null; m.phase=null; m.progress=null; m.remaining=null; m.program=null;
  m.status=machine==="pause"?"paused":machine==="stop"?(["finish","finished"].includes(phase)?"finished":"idle"):machine==="run"?"running":"unavailable";
  if(machine==="run"){
    if(phase==="delay_wash")m.status="delayed";
    else if(valid.includes(phase)){
      m.phase=(kind!=="dryer"&&Object.hasOwn(wash,phase)?wash[phase]:kind!=="washer"&&Object.hasOwn(dry,phase)?dry[phase]:null);
      m.phaseText=stateText(h,job); // reported stage name, not an inferred speed or water amount
    }
    const t=source(c.remaining);
    if(m.status==="running" && t && t.attributes?.device_class==="timestamp" && /^\d{4}-\d\d-\d\dT/.test(t.state)){
      const d=(Date.parse(t.state)-Date.now())/60000;if(Number.isFinite(d)&&d>0)m.remaining=d;
    }
    const progress=source(c.progress);
    if(m.status==="running" && progress?.attributes?.unit_of_measurement==="%" && /^\d+(?:\.\d+)?$/.test(progress.state) && +progress.state<=100)m.progress=+progress.state;
  }
  m.door=typeof c.door==="string"&&c.door.startsWith("binary_sensor.")?h.states[c.door]:null;
  if(isOn(m.door)){m.halted=true;m.phase=null;if(c.show_door_alert!==false)m.alerts.push("door_open");}
  return m;
};
const samDrawLaundry=(p,c)=>{
 const white=p.finish==="white",black=p.finish==="black",inox=p.finish==="inox",combo=p.front==="combo",dryer=p.front==="dryer",add=p.front.endsWith("add"),series8=p.front==="8",plain6=p.front==="6",x=combo?12:17,w=120-x*2,y=combo?8:9,b=combo?128:127;
 const paint=white?"#e9ecee":inox?"#5e6365":black?"#25282b":"#686e73",shade=white?"#b9c0c3":inox?"#33383b":black?"#101316":"#353a3f";
 const panel=white?(series8||dryer?"#c0c4c5":"#e6e9e9"):black?"#181b1e":"#646b6e";
 const darkDoor=series8||combo||dryer,cy=combo?78:74,r=combo?34:32,inner=darkDoor?20:22;
 return `<defs>${DEFS}<linearGradient id="ID-samcase" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${paint}"/><stop offset=".65" stop-color="${paint}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
 <linearGradient id="ID-samdoor" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c9d0d2"/><stop offset=".16" stop-color="#333b40"/><stop offset=".42" stop-color="#101418"/><stop offset=".8" stop-color="#262b2f"/><stop offset="1" stop-color="#777e82"/></linearGradient>
 <radialGradient id="ID-samglass"><stop stop-color="#51616a" stop-opacity=".38"/><stop offset=".7" stop-color="#0f151b" stop-opacity=".22"/><stop offset="1" stop-color="#05080e" stop-opacity=".65"/></radialGradient>
 <linearGradient id="ID-samdrum" x1="0" x2=".9" y1="0" y2="1"><stop stop-color="#71909e"/><stop offset=".4" stop-color="#263741"/><stop offset=".78" stop-color="#455460"/><stop offset="1" stop-color="#17232b"/></linearGradient>
 <clipPath id="ID-samwin"><circle cx="60" cy="${cy}" r="${inner}"/></clipPath></defs>
 <g class="sam-front" data-model="${String(c.model)}" data-finish="${p.finish}" data-front="${p.front}">
 <ellipse cx="60" cy="133" rx="${w/2+1}" ry="3" fill="url(#ID-shadow)"/>
 <rect x="${x+4}" y="${b-2}" width="9" height="5" rx="1" fill="#343a3e"/><rect x="${120-x-13}" y="${b-2}" width="9" height="5" rx="1" fill="#343a3e"/>
 <rect x="${x}" y="${y}" width="${w}" height="${b-y}" rx="${combo?3:1.6}" fill="url(#ID-samcase)" stroke="${shade}" stroke-width=".65"/>
 <path d="M${x+1} ${y+1}H${120-x-1}" stroke="#fff" stroke-opacity=".5" stroke-width=".75"/>
 ${combo?`<rect x="47" y="12" width="26" height="13" rx="1" fill="#101820" stroke="#222b31" stroke-width=".7"/><rect x="83" y="12" width="19" height="22" rx=".6" fill="${paint}" stroke="${shade}" stroke-width=".5"/><path d="M85 30h15" stroke="${shade}" stroke-width=".6"/><text x="16" y="16" font-size="3.05" fill="#d0d5d6">SAMSUNG</text>`:
  `<rect x="${x+.5}" y="${y+.8}" width="${w-1}" height="17" rx=".6" fill="${panel}"/><path d="M${x+1} 26.7H${120-x-1}" stroke="${shade}" stroke-width=".75"/>
    <rect x="${x+3}" y="12" width="27" height="12" rx=".8" fill="${paint}" stroke="${shade}" stroke-width=".5"/>
    <path d="M${x+5} 22.9H${x+28}" stroke="${shade}" stroke-width=".75"/><text x="${x+6}" y="16" font-size="3.05" fill="${white?'#414a50':'#c9cfd0'}" font-weight="bold">SAMSUNG</text>
    <circle cx="59" cy="17.3" r="5.2" fill="url(#ID-samdoor)" stroke="#6e777d" stroke-width=".6"/><circle cx="59" cy="17.3" r="3.5" fill="#c4c8c9"/><path d="M59 13.7v2" stroke="#424b50" stroke-width=".7"/>
    <rect x="68" y="11.5" width="${120-x-71}" height="11.8" rx=".5" fill="${white&&(series8||dryer||p.front==="7add")?'#b6bcbd':'#10161c'}" stroke="#606a6f" stroke-width=".45"/>`}
 <circle cx="60" cy="${cy}" r="${r}" fill="${darkDoor?'#12171b':'url(#ID-samdoor)'}" stroke="${plain6&&black?'#bec4c6':white?'#9fa8ab':'#4b535b'}" stroke-width="${plain6&&black?1.25:.65}"/>
 <circle cx="60" cy="${cy}" r="${r-2.3}" fill="#13191e" stroke="#20272b" stroke-width=".8"/>
 <circle cx="60" cy="${cy}" r="${inner+1}" fill="#05090c" stroke="#3a4a54" stroke-width=".9"/>
 <g clip-path="url(#ID-samwin)"><circle cx="60" cy="${cy}" r="${inner}" fill="url(#ID-samdrum)"/>
 <g class="sam-drum" style="transform-origin:60px ${cy}px">
  ${[0,120,240].map(a=>`<g transform="rotate(${a} 60 ${cy})"><path d="M60 ${cy-18}q-4 2 -5 8l2 7 5-5 3-8z" fill="#8797a0" stroke="#a4afb2" stroke-width=".4"/><path d="M60 ${cy-17}l-2 9" stroke="#c5cdd1" stroke-width=".8"/></g>`).join("")}
  ${Array.from({length:32},(_,i)=>{const a=i*Math.PI/16;return `<circle cx="${60+15*Math.cos(a)}" cy="${cy+15*Math.sin(a)}" r=".45" fill="#a8b4ba" opacity=".6"/>`}).join("")}
  <circle cx="60" cy="${cy}" r="4.2" fill="#53636e" stroke="#9da8aa" stroke-width=".7"/>
 </g><circle cx="60" cy="${cy}" r="${inner}" fill="url(#ID-samglass)"/>${darkDoor?`<circle cx="60" cy="${cy}" r="${inner}" fill="#101619" opacity=".33"/>`:""}<path d="M${60-inner+2} ${cy-5}q7 -22 25 -14" fill="none" stroke="#dce7ea" stroke-width="2" stroke-linecap="round" opacity=".22"/>
 </g>${add?`<path d="M44 ${cy-28}Q60 ${cy-33} 76 ${cy-28}L74 ${cy-6}Q72 ${cy+1} 60 ${cy+1}Q48 ${cy+1} 46 ${cy-6}Z" fill="url(#ID-samdoor)" stroke="#555d62" stroke-width=".8"/><path d="M48 ${cy-25}Q60 ${cy-28} 72 ${cy-25}L69 ${cy-7}Q60 ${cy-3} 51 ${cy-7}Z" fill="#141b20" stroke="#313940" stroke-width=".6"/><path d="M54 ${cy-5}h12" stroke="#818a90" stroke-width=".65"/>`:''}
 <path d="M${60+r-4} ${cy-9}q2 8 0 18" fill="none" stroke="#969fa3" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
 ${combo?`<path d="M${x+2} 119H${120-x-2}" stroke="#454c52" stroke-width=".6"/>`:dryer?`<path d="M${x+3} 112H${120-x-3}" stroke="${shade}" stroke-width=".55"/><rect x="22" y="112" width="36" height="12" rx=".7" fill="${paint}" stroke="${shade}" stroke-width=".5"/><g stroke="${white?'#858d90':'#52585d'}" stroke-width=".8">${Array.from({length:6},(_,i)=>`<path d="M66 ${113+i*1.8}H98"/>`).join("")}</g>`:`<rect x="82" y="112" width="17" height="11" rx="1.1" fill="${paint}" stroke="${shade}" stroke-width=".55"/>`}
 <!-- Explicit phase cue outside the real display; this is not a real LCD or measured drum speed. -->
 <circle class="sam-phase" cx="60" cy="${cy}" r="${r-3.5}" fill="none" stroke="#45d5e9" stroke-width="1.2" stroke-dasharray="4 4"/>
 </g>`;
};
for(const kind of ["washer","dryer","washer_dryer"]){
 const prev=SVG[kind]; SVG[kind]=c=>{const p=samLaundry(kind,c);return p?samDrawLaundry(p,c):prev(c);};
}
