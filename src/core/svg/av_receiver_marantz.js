// Marantz connected face profiles, sourced from exact OEM front views and dimensions.
// The dashboard cue is separate from the real porthole, LEDs, or channel meters.
const MZ_PROFILES = Object.fromEntries([
 ["sr5010","SR5010",440,161,"sr"],
 ["sr5011","SR5011",440,161,"sr"],
 ["sr5015","SR5015",440,161,"sr"],
 ["sr6011","SR6011",440,161,"sr"],
 ["sr6012","SR6012",440,161,"sr"],
 ["sr7010","SR7010",440,185,"sr"],
 ["sr7012","SR7012",440,185,"sr"],
 ["cinema30","CINEMA 30",442,189,"flap"],
 ["cinema40","CINEMA 40",440,185,"flap"],
 ["cinema50","CINEMA 50",442,165,"flap"],
 ["cinema60","CINEMA 60",442,165,"buttons"],
 ["cinema70s","CINEMA 70s",442,109,"slim_buttons"],
 ["model40n","MODEL 40n",443,130,"integrated"],
 ["model60n","MODEL 60n",442,129,"integrated"],
 ["stereo70s","STEREO 70s",442,109,"slim_integrated"],
 ["modelm1","MODEL M1",217,84,"m1"],
 ["modelm4","MODEL M4",442,106,"m4"]
].flatMap(([id,label,w,h,panel])=>(id.startsWith("modelm")||panel==="sr"?["black"]:["black","silver_gold"]).map(f=>["marantz_"+id+"_"+f,{id,label:"Marantz "+label+" — "+(f==="black"?"Black":"Silver-Gold"),w,h,panel,finish:f}])));
const mzModel=c=>Object.hasOwn(MZ_PROFILES,c.model) ? MZ_PROFILES[c.model] : nadFront(c);
const mzText=v=>typeof v==="string" && v.trim() && !["unknown","unavailable"].includes(v.trim().toLowerCase()) ? v.trim() : null;
const mzVol=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1?v:null;
const MZ_STATES=new Set(["off","standby","idle","on","playing","paused","buffering"]);
const mzEntity=(h,c)=>{
 if(typeof c.entity!=="string"||!c.entity.startsWith("media_player."))return;
 const mp=h.states[c.entity];
 if(nadFront(c)){
  const platform=h.entities?.[c.entity]?.platform;
  if((platform&&platform!=="bluesound")||mp?.attributes?.restored||mp?.attributes?.assumed_state||
     (mp?.entity_id&&mp.entity_id!==c.entity))return;
 }
 return mp;
};
const mzRead=(h,c,m)=>{
 const mp=mzEntity(h,c), s=mp?.state, a=mp?.attributes||{}, live=MZ_STATES.has(s), online=live&&!["off","standby"].includes(s);
 m.status=!live?"unavailable":s==="on"?"powered":s;
 if(online && a.is_volume_muted===true)m.status="muted";
 m.main=mp;m.sw=null;m.vol=online?mzVol(a.volume_level):null;m.source=online?mzText(a.source):null;m.mz={state:s,online,mode:online?mzText(a.sound_mode):null};
 m.amp=null;
 return m;
};
// Return a service only if the currently selected native player explicitly advertises it.
// No fallback from missing features, remembered playback, guessed source, or wattage.
const mzCommand=(h,c,key,value)=>{
 const st=mzEntity(h,c), state=st?.state, a=st?.attributes||{}, sf=a.supported_features;
 if(!st||!MZ_STATES.has(state)||!Number.isSafeInteger(sf)||sf<0)return null;
 const has=bit=>(sf&bit)!==0, online=!["off","standby"].includes(state), vol=mzVol(a.volume_level);
 if(key==="power")return online?(has(256)?["turn_off",{}]:null):(has(128)?["turn_on",{}]:null);
 if(!online)return null;
 if(key==="play_pause")return state==="playing"&&has(1)?["media_pause",{}]:["paused","idle"].includes(state)&&has(16384)?["media_play",{}]:null;
 if(key==="prev_track")return has(16)?["media_previous_track",{}]:null;
 if(key==="next_track")return has(32)?["media_next_track",{}]:null;
 if(key==="mute")return has(8)&&typeof a.is_volume_muted==="boolean"?["volume_mute",{is_volume_muted:!a.is_volume_muted}]:null;
 if(key==="volume_set")return has(4)&&vol!==null&&(value===undefined||mzVol(value)!==null)?["volume_set",{volume_level:value??vol}]:null;
 if(key==="vol_up"||key==="vol_down"){
  const up=key==="vol_up",step=typeof c.volume_step==="number"&&c.volume_step>0&&c.volume_step<=1?c.volume_step:.05;
  if(has(4)&&vol!==null)return ["volume_set",{volume_level:Math.round(Math.max(0,Math.min(1,vol+(up?step:-step)))*100)/100}];
  return has(1024)?[up?"volume_up":"volume_down",{}]:null;
 }
 if(key==="source"||key==="sound_mode"){
  const v=a[key],list=a[key+"_list"],idx=Array.isArray(list)?list.indexOf(v):-1,bit=key==="source"?2048:65536;
  if(has(bit)&&idx>=0&&list.length>1&&list.every(x=>typeof x==="string"&&x.trim()))return [key==="source"?"select_source":"select_sound_mode",{[key]:list[(idx+1)%list.length]}];
 }
 return null;
};
// SR-series US fronts. Porthole and indicators are deliberately unlit.
const mzSeriesFront=(p,y,b,dial,port)=>{
 const exposed=p.id.startsWith("sr5"), tall=p.id.startsWith("sr7");
 const cy=y+(tall?13:12), strip=b-(tall?20:16);
 return `<g class="mz-sr" transform="translate(0 0)">
  ${[11,94].map(x=>`<rect x="${x}" y="${b-1}" width="15" height="4" rx="1.7" fill="url(#ID-srfoot)"/>`).join("")}
  <rect x="4" y="${y}" width="112" height="${b-y}" rx="1" fill="url(#ID-srwing)" stroke="#101114" stroke-width=".35"/>
  <path d="M26 ${y}v${b-y}M94 ${y}v${b-y}" stroke="#111" stroke-width="2"/>
  <rect x="28" y="${y+.3}" width="64" height="${b-y-.6}" fill="url(#ID-mzcase)"/>
  <path d="M5 ${y+.3}H115" stroke="#939599" stroke-width=".4"/>
  <text x="60" y="${y+4}" font-size="2.9" letter-spacing=".28" fill="#dad9d4" font-weight="700" text-anchor="middle">marantz</text>
  ${port(cy,6.2)}
  ${[27,93].map(cx=>`${dial(cx,cy,7)}<circle cx="${cx}" cy="${cy}" r="5.9" fill="url(#ID-srsteel)"/>`).join("")}
  ${dial(21,b-5.5,2.3)}
  <text x="60" y="${cy+8.2}" fill="#bcbcc0" font-size="1.55" text-anchor="middle">${p.id.toUpperCase()}</text>
  ${exposed?`<rect x="29" y="${b-10}" width="62" height="5" fill="#151518"/>
   ${Array.from({length:12},(_,i)=>`<rect x="${30+5*i}" y="${b-9.8}" width="4.8" height="1.95" fill="#919295"/>`).join("")}
   <path d="M30 ${b-5.6}h60" stroke="#888" stroke-width=".45"/>
   ${[35,85].map(x=>`<circle cx="${x}" cy="${b-14}" r="1.25" stroke="#929293" stroke-width=".42" fill="#0c0c0c"/>`).join("")}
   <rect x="70" y="${b-4}" width="4.5" height="1.5" fill="#151515" stroke="#777" stroke-width=".3"/>`:
   `<rect x="28.4" y="${strip}" width="63.2" height="${b-strip-.6}" fill="url(#ID-mzcase)" stroke="#17181a" stroke-width=".35"/>
   <rect x="29" y="${strip+.3}" width="62" height="1.15" fill="url(#ID-srfoot)"/>`}
 </g>`;
};
const MZ_PREV=SVG.av_receiver;
SVG.av_receiver=c=>{
 if(nadFront(c))return nadView(c,nadFront(c));
 const p=mzModel(c);if(!p)return MZ_PREV(c);
 const silver=p.finish==="silver_gold",m1=p.panel==="m1",m4=p.panel==="m4",slim=p.panel.startsWith("slim"),integrated=p.panel.includes("integrated"),flap=p.panel==="flap",cinema=p.id.startsWith("cinema");
 const w=112,h=Math.round(w*p.h/p.w),x=4,y=69-Math.round(h/2),b=y+h-3;
 const base=silver?"#d1c9bb":"#2a2b2c",edge=silver?"#8f8a82":"#121415",ink=silver?"#b49a6b":"#a6a3a0";
 const dial=(cx,cy,r)=>`<g><circle cx="${cx}" cy="${cy+.6}" r="${r+.45}" fill="#15191b" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ID-mzdial)" stroke="${edge}" stroke-width=".45"/><path d="M${cx-r*.7} ${cy-r*.5}a${r*.8} ${r*.8} 0 0 1 ${r*1.25} -1" fill="none" stroke="#fff" opacity=".24" stroke-width=".55"/></g>`;
 const port=(cy,r)=>`<circle cx="60" cy="${cy}" r="${r+.7}" fill="url(#ID-mzdial)" stroke="${edge}" stroke-width=".35"/><circle cx="60" cy="${cy}" r="${r}" fill="#080d12" stroke="#020508" stroke-width=".45"/><path d="M${60-r*.7} ${cy-r*.6}q${r*.6} -${r*.5} ${r} -${r*.25}" fill="none" stroke="#50585e" stroke-width=".4" opacity=".7"/>`;
 const side=cinema?(slim?15:p.id==="cinema30"?15:14):integrated?15:15;
 const cy=y+(flap?h*.28:integrated?h*.37:h*.43),r=slim?5.2:6,lower=b-5;
 return `<defs>${DEFS}
 <linearGradient id="ID-mzcase" x1="0" x2=".1" y1="0" y2="1"><stop stop-color="${silver?'#eee8df':'#454647'}"/><stop offset=".3" stop-color="${base}"/><stop offset="1" stop-color="${silver?'#bbb5ab':'#1a1b1d'}"/></linearGradient>
 <linearGradient id="ID-mzdial" x1=".1" x2=".8" y1="0" y2="1"><stop stop-color="${silver?'#faf6ee':'#474849'}"/><stop offset=".45" stop-color="${base}"/><stop offset="1" stop-color="${silver?'#a7a19a':'#141516'}"/></linearGradient>
 <pattern id="ID-mzdiamond" width="3.1" height="3.1" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0h3.1v3.1H0Z" fill="${base}"/><path d="M0 0h3.1L0 3.1Z" fill="#fff" opacity="${silver?.16:.08}"/><path d="M3.1 0v3.1H0Z" fill="#000" opacity=".12"/></pattern></defs>
 ${p.panel==="sr"?`<linearGradient id="ID-srwing"><stop stop-color="#121214"/><stop offset=".19" stop-color="#38393c"/><stop offset=".5" stop-color="#1d1e21"/><stop offset=".81" stop-color="#38393c"/><stop offset="1" stop-color="#121214"/></linearGradient>
 <linearGradient id="ID-srfoot"><stop stop-color="#202124"/><stop offset=".28" stop-color="#ccc"/><stop offset=".65" stop-color="#67696c"/><stop offset="1" stop-color="#19191a"/></linearGradient>
 <linearGradient id="ID-srsteel" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#aaa"/><stop offset=".5" stop-color="#242427"/><stop offset="1" stop-color="#848589"/></linearGradient>`:""}
 <g class="mz-front" data-model="${String(c.model)}" data-profile="${p.id}" data-finish="${p.finish}">
  <ellipse cx="60" cy="${b+5}" rx="53" ry="3" fill="url(#ID-shadow)"/>
  ${p.panel==="sr"?mzSeriesFront(p,y,b,dial,port):m1?`<rect x="4" y="${y}" width="112" height="${h-3}" rx="3" fill="url(#ID-mzcase)" stroke="#111416" stroke-width=".7"/><path d="M6 ${b}h108l-12 3H18Z" fill="#131516" stroke="#090c0e" stroke-width=".6"/><text x="60" y="${y+14}" font-size="5" font-weight="bold" text-anchor="middle" fill="#b8a17c">marantz</text><g stroke="#737775" stroke-width=".9" fill="none"><path d="M40 ${y+27}h3M78 ${y+27}h4m-2-2v4"/><path d="M57 ${y+25}l3 2-3 2zm5 0v4m2-4v4"/></g><path d="M58 ${b-1}h4" stroke="#424a4e" stroke-width=".65"/>`:
  `<rect x="15" y="${b-1}" width="14" height="4.2" rx="1.4" fill="url(#ID-mzdial)" stroke="#171719" stroke-width=".6"/><rect x="91" y="${b-1}" width="14" height="4.2" rx="1.4" fill="url(#ID-mzdial)" stroke="#171719" stroke-width=".6"/>
  <rect x="4" y="${y}" width="112" height="${h-3}" rx="2.1" fill="url(#ID-mzcase)" stroke="${edge}" stroke-width=".7"/>
  <rect x="4.5" y="${y+.6}" width="${side}" height="${h-4.2}" rx="1.6" fill="url(#ID-mzdiamond)"/>
  <rect x="${115.5-side}" y="${y+.6}" width="${side}" height="${h-4.2}" rx="1.6" fill="url(#ID-mzdiamond)"/>
  <rect x="${4+side}" y="${y+.4}" width="${112-2*side}" height="${h-3.8}" rx="1.15" fill="url(#ID-mzcase)" stroke="${edge}" stroke-width=".25"/>
  <path d="M${4+side+1} ${y+1.1}h${110-2*side}" stroke="#fff" opacity=".18" stroke-width=".6"/>
  <circle cx="11" cy="${y+(h-3)/2}" r="1.8" fill="url(#ID-mzdial)" stroke="${edge}" stroke-width=".45"/><path d="M11 ${y+(h-3)/2-1}v1" stroke="${silver?'#65625d':'#767776'}" stroke-width=".45"/>
  ${m4?`${port(y+(h-3)/2,6.8)}<text x="60" y="${y+(h-3)/2-3.3}" fill="#737778" font-size="1.6" text-anchor="middle">ZONE</text>${[55.5,58.5,61.5,64.5].map((d,i)=>`<text x="${d}" y="${y+(h-3)/2}" font-size="1.55" text-anchor="middle" fill="#777b7b">${i+1}</text><circle cx="${d}" cy="${y+(h-3)/2+1.5}" r=".48" fill="#3c4246"/>`).join("")}`:
  `<circle cx="109" cy="${y+(h-3)/2}" r="1.6" fill="#101417" stroke="${edge}" stroke-width=".4"/><circle cx="109" cy="${y+(h-3)/2}" r="1" fill="#06090b"/>
  <text x="60" y="${y+3.8}" font-size="${slim?2.3:2.8}" text-anchor="middle" fill="${ink}" font-weight="bold">marantz</text>
  ${port(cy,slim?4.8:integrated?5.6:6.2)}
  ${integrated?[28,42,54,66,78,92].map((cx,i)=>dial(cx,lower,i===0||i===5?3.65:2.75)).join(""):`${dial(29,cy,r)}${dial(91,cy,r)}`}
  ${flap?`<path d="M${4+side+1} ${y+h*.54}H${115-side}" stroke="${edge}" stroke-width=".65"/><path d="M${4+side+1} ${y+h*.54+.9}H${115-side}" stroke="#fff" stroke-opacity=".2" stroke-width=".5"/>`:!integrated?`<circle cx="31" cy="${lower}" r=".9" fill="#11161b"/>${[38,43,48,53,67,72,77,82].map(cx=>`<circle cx="${cx}" cy="${lower}" r="1.15" fill="url(#ID-mzdial)" stroke="${edge}" stroke-width=".35"/>`).join("")}<rect x="87" y="${lower-.6}" width="3.2" height="1.3" rx=".2" fill="#171c20"/>`:''}`}`}
 </g>
 <!-- State display belongs to the card, not physical lamps or the real porthole. -->
 <g class="mz-cue"><rect x="26" y="105" width="68" height="12" rx="6" fill="#1d2630" stroke="#61717c" stroke-width=".6"/>
  <circle class="mz-dot" cx="33" cy="111" r="2" fill="#75828c"/><text class="mz-status" x="38" y="112.8" font-size="4.2" font-weight="600" fill="#e4edf3">—</text>
  <text class="mz-vol" x="89" y="112.8" font-size="4.2" text-anchor="end" fill="#cbdce5"></text>
 </g>`;
};

// Integrated BluOS amplifiers share the strict media_player path above.
// Front dimensions include the feet. Keep glass dark and the dashboard cue separate.
const NAD_FRONTS = {
  nad_m10_v3: { label: "NAD M10 V3", w: 215, h: 100 },
  nad_c700_v2: { label: "NAD C 700 V2", w: 218, h: 96 },
};
const nadFront = c => Object.hasOwn(NAD_FRONTS, c.model) ? NAD_FRONTS[c.model] : null;
const nadView = (c, { label, w, h }) => {
  const classic = c.model === "nad_c700_v2";
  return `<defs>${DEFS}
    <linearGradient id="ID-nadFrame">
      <stop stop-color="#101116"/><stop offset=".024" stop-color="#505358"/>
      <stop offset=".066" stop-color="#25272b"/><stop offset=".75" stop-color="#17191d"/>
      <stop offset=".97" stop-color="#34373c"/><stop offset="1" stop-color="#101114"/>
    </linearGradient>
    <linearGradient id="ID-nadGlass" x2="1" y2=".36">
      <stop stop-color="#30333b"/><stop offset=".48" stop-color="#13151a"/>
      <stop offset=".49" stop-color="#0a0b0f"/><stop offset="1" stop-color="#14151a"/>
    </linearGradient>
    <linearGradient id="ID-nadDial" x2=".32" y2="1">
      <stop stop-color="#101114"/><stop offset=".55" stop-color="#414349"/><stop offset="1" stop-color="#1c1e22"/>
    </linearGradient>
  </defs>
  <g class="avr-exact nad-front" data-model="${c.model}"><g transform="translate(6 ${68-54*h/w}) scale(${108/w})">
    <title>${label}</title>
    <path d="M4 ${h-7}h16v7H4zm${w-24} 0h16v7h-16z" fill="#121316"/>
    <rect width="${w}" height="${h-4}" rx="5" fill="url(#ID-nadFrame)" stroke="#08090a"/>
    ${classic ? `
      <rect x="15" y="8" width="134" height="75" rx="3" fill="#060709"/>
      <rect x="27" y="16" width="110" height="59" fill="url(#ID-nadGlass)"/>
      <circle cx="181" cy="33" r="20" fill="#090a0d"/>
      <circle cx="182" cy="35" r="18.5" fill="url(#ID-nadDial)" stroke="#51535a" stroke-width=".55"/>
      <g fill="url(#ID-nadDial)" stroke="#08090a"><circle cx="171" cy="68" r="4.2"/><circle cx="189" cy="68" r="4.2"/></g>
      <path d="M172 75l-2 1.5 2 1.5m16-3 2 1.5-2 1.5" fill="none" stroke="#aaa"/>
    ` : `
      <rect x="8" y="5" width="199" height="85" rx="2" fill="#08090b" stroke="#47474c"/>
      <rect x="10" y="7" width="195" height="81" fill="url(#ID-nadGlass)"/>
      <rect x="27" y="17" width="161" height="61" fill="#07080b" opacity=".68"/>
      <path d="M4 4v87M211 4v87" stroke="#878991" stroke-opacity=".45"/>
    `}
  </g>
  </g>
  <g class="mz-cue nad-cue">
    <rect x="12" y="100" width="96" height="16" rx="8" fill="#1b2531"/>
    <circle class="mz-dot" cx="20" cy="108" r="2.6" fill="#75828c"/>
    <text class="mz-status" x="27" y="110" font-size="5.5" fill="#eff5fa"></text>
    <text class="mz-vol" x="101" y="110" text-anchor="end" font-size="5.5" fill="#cbe8ef"></text>
  </g>`;
};
