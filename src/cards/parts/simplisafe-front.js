  // Original model-specific apparatus fronts: the outer ring is HA UI, never LED,
  // siren, keypad display, armed status of a keypad, or physical safety telemetry.
  const SS = (() => {
    const models = {
      simplisafe_base_v2: ['SimpliSafe Original Base', 'base2', 'white'],
      simplisafe_base_v3_cloud: ['SimpliSafe SSBS3 · Cloud', 'base3', 'white'],
      simplisafe_base_v3_obsidian: ['SimpliSafe SSBS3 · Obsidian', 'base3', 'black'],
      simplisafe_keypad_cloud: ['SimpliSafe SSKP3 · Cloud', 'keypad', 'white'],
      simplisafe_keypad_obsidian: ['SimpliSafe SSKP3 · Obsidian', 'keypad', 'black'],
      simplisafe_sskf3: ['SimpliSafe Key Fob (SSKF3)', 'fob', 'black'],
      simplisafe_sspb3: ['SimpliSafe Panic Button (SSPB3)', 'panic', 'white'],
      simplisafe_ssws3: ['SimpliSafe Extra Siren (SSWS3)', 'siren', 'white'],
      simplisafe_ca003: ['SimpliSafe Bell Box (CA003)', 'bell', 'white'],
      simplisafe_ssfs3: ['SimpliSafe Temperature (SSFS3)', 'temp', 'white'],
      simplisafe_sses3: ['SimpliSafe Entry (SSES3)', 'entry', 'white'],
      simplisafe_ssms3: ['SimpliSafe Motion Gen 1 (SSMS3)', 'motion1', 'white'],
      simplisafe_motion_gen2: ['SimpliSafe Motion Gen 2', 'motion2', 'white'],
      simplisafe_ssgb3: ['SimpliSafe Glassbreak (SSGB3)', 'glass', 'white'],
      simplisafe_sssd3: ['SimpliSafe Smoke (SSSD3-0)', 'smoke', 'white'],
      simplisafe_ssco3: ['SimpliSafe CO (SSCO3-0)', 'co', 'white'],
      simplisafe_ca002: ['SimpliSafe Smoke & CO (CA002)', 'combo', 'white'],
      simplisafe_sswt3: ['SimpliSafe Water (SSWT3)', 'leak', 'white'],
    };
    const has=(m,...types)=>Object.hasOwn(models,m)&&types.includes(models[m][1]);
    const options=(...types)=>Object.entries(models).filter(([,v])=>types.includes(v[1])).map(([value,v])=>({value,label:v[0]}));
    const name=m=>models[m]?.[0], type=m=>models[m]?.[1];
    const binary=(s,...classes)=>s?.entity_id?.startsWith('binary_sensor.')&&classes.includes(s.attributes?.device_class)&&/^(on|off)$/.test(s.state)?s:null;
    const battery=s=>binary(s,'battery'); // native SimpliSafe V3 battery is low-battery binary, not percent
    const temperature=s=>s?.entity_id?.startsWith('sensor.')&&s.attributes?.device_class==='temperature'&&['°C','°F'].includes(s.attributes?.unit_of_measurement)&&/^-?\d+(?:\.\d+)?$/.test(s.state)&&Number.isFinite(Number(s.state))?Number(s.state):NaN;
    const panel=s=>s?.entity_id?.startsWith('alarm_control_panel.')&&/^(disarmed|armed_away|armed_home|arming|pending|triggered)$/.test(s.state)?s:null;
    const css=`
svg.ss-front{display:block;width:100%;height:auto;max-width:calc(220px * var(--illus-scale,1));margin:4px auto;overflow:visible}
.ss-cue{fill:none;stroke:#8995a1;stroke-width:3;opacity:0;transform-box:view-box;transform-origin:100px 74px}
.motion .ss-cue,.open .ss-cue,.left_open .ss-cue,.leak .ss-cue,.ss-warning .ss-cue{stroke:#e49b32;opacity:1;animation:ss-pulse 1.2s ease-in-out infinite}
.alarm .ss-cue,.co .ss-cue,.ss-alarm .ss-cue{stroke:#db4437;opacity:1;animation:ss-pulse 1.2s ease-in-out infinite}
.ss-armed .ss-cue{stroke:#3985db;opacity:.85}.ss-pending .ss-cue{stroke:#e49b32;opacity:1;animation:ss-pulse 1.2s ease-in-out infinite}
.lowbat .ss-cue,.low_battery .ss-cue,.ss-low .ss-cue{stroke:#e49b32;opacity:.8}
.unavailable .ss-cue,.unknown .ss-cue,.ss-unavailable .ss-cue{stroke:#929ba4;opacity:.7;stroke-dasharray:3 5;animation:none}
.ss-magnet{transition:transform .7s cubic-bezier(.2,.75,.3,1)}.open .ss-magnet,.left_open .ss-magnet{transform:translateX(-20px)}
.unavailable .ss-magnet,.unknown .ss-magnet{transform:translateX(-10px);opacity:.4;transition:none}
.ss-device .head{flex-wrap:wrap}.ss-device .title{min-width:min(100%,8em);overflow-wrap:anywhere}.ss-device .tiles,svg.ss-front~.tiles{grid-template-columns:repeat(auto-fit,minmax(82px,1fr))}
.ss-device .badge{white-space:normal;overflow-wrap:anywhere}.ss-device.compact .tiles{display:grid}.ss-device .tile[data-k=alarm] .v{font-size:12px}
.noanim .ss-cue,.noanim .ss-magnet{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.ss-cue{animation:none!important}.ss-magnet{transition:none!important}}
@keyframes ss-pulse{0%,100%{opacity:.48;transform:scale(.96)}50%{opacity:1;transform:scale(1.03)}}
`;
    const defs=dark=>`<defs><linearGradient id="ss-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark?'#46484b':'#fff'}"/><stop offset=".52" stop-color="${dark?'#27282a':'#f4f5f6'}"/><stop offset="1" stop-color="${dark?'#151617':'#cfd2d5'}"/></linearGradient><radialGradient id="ss-lens" cx=".26" cy=".2" r=".95"><stop stop-color="#fff"/><stop offset=".6" stop-color="#e3e5e7"/><stop offset="1" stop-color="#aeb3b8"/></radialGradient><radialGradient id="ss-recess"><stop stop-color="#b3b8bd"/><stop offset="1" stop-color="#eceef0"/></radialGradient><linearGradient id="ss-dark" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#34383b"/><stop offset="1" stop-color="#101213"/></linearGradient></defs>`;
    const box=(x,y,w,h,r=12,dark=false)=>`<rect x="${x+2}" y="${y+3}" width="${w}" height="${h}" rx="${r}" fill="#000" opacity=".17"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#ss-body)" stroke="${dark?'#111416':'#bfc4c9'}" stroke-width=".8"/>`;
    const logo=(x,y,dark)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="5.5" font-weight="600" fill="${dark?'#b5babf':'#8c959c'}">SimpliSafe</text>`;
    const base=(v2,d)=>v2?`<ellipse cx="100" cy="135" rx="33" ry="5" fill="#000" opacity=".16"/><path d="M83 12Q100 10 117 12L125 111Q135 115 134 126Q134 134 100 135Q66 134 66 126Q65 115 75 111Z" fill="url(#ss-body)" stroke="#c2c7cb"/><path d="M73 117Q100 121 127 117" fill="none" stroke="#b0b8bf" stroke-width="2"/><ellipse cx="100" cy="12" rx="17" ry="3.3" fill="#d6dce0"/>`:`<ellipse cx="100" cy="137" rx="34" ry="5" fill="#000" opacity=".17"/><path d="M81 12Q100 11 119 12Q117 65 131 118Q135 131 128 135Q100 141 72 135Q65 131 69 118Q83 65 81 12Z" fill="url(#ss-body)" stroke="${d?'#222':'#c3c8cd'}"/><path d="M69 118Q100 122 131 118" fill="none" stroke="${d?'#69747a':'#b0c0c8'}" stroke-width="3"/><ellipse cx="100" cy="12" rx="19" ry="3.4" fill="${d?'#282c2f':'#dfe3e6'}"/>${logo(100,112,d)}`;
    const keypad=d=>`${box(66,9,68,132,7,d)}<rect x="66" y="9" width="68" height="45" rx="5" fill="url(#ss-dark)"/><path d="M69 12H131" stroke="#55595c" opacity=".7"/>${['OFF','HOME','AWAY'].map((v,i)=>`<g><circle cx="${78+i*22}" cy="64" r="7.2" fill="${d?'#373b3f':'#f6f7f8'}" stroke="${d?'#5d6368':'#b9bfc4'}"/><text x="${78+i*22}" y="65.4" font-family="sans-serif" font-size="3.2" text-anchor="middle" fill="${d?'#cdd0d3':'#818890'}">${v}</text></g>`).join('')}${['1','2','3','4','5','6','7','8','9','menu','0','delete'].map((v,i)=>{let x=78+i%3*22,y=79+Math.floor(i/3)*14.4;return `<circle cx="${x}" cy="${y}" r="6.5" fill="${d?'#34383c':'#fff'}" stroke="${d?'#51565c':'#b9c0c7'}"/><text x="${x}" y="${y+1.7}" font-size="${v.length>1?3:6}" text-anchor="middle" fill="${d?'#d4dade':'#818890'}" font-family="sans-serif">${v}</text>`;}).join('')}${logo(100,137,d)}`;
    const fob=`${box(82,13,36,109,5,true)}${['OFF','HOME','AWAY'].map((v,i)=>`<circle cx="100" cy="${35+i*24}" r="9" fill="#22262a" stroke="#747b82"/><text x="100" y="${37+i*24}" font-size="4" text-anchor="middle" fill="#ced1d5" font-family="sans-serif">${v}</text>`).join('')}<path d="M96 123V130A10 10 0 1 0 104 130V123" stroke="#a7adb3" stroke-width="3" fill="none"/>`;
    const panic=`${box(65,23,70,102,12)}<circle cx="100" cy="61" r="19" fill="url(#ss-lens)" stroke="#aab1b7"/><text x="100" y="63" font-size="8" fill="#b97575" font-family="sans-serif" text-anchor="middle">PANIC</text><circle cx="125" cy="33" r="2" fill="#9fa5aa"/>`;
    const siren=`${box(55,16,90,116,21)}<circle cx="100" cy="58" r="31" fill="url(#ss-lens)" stroke="#806365" stroke-width="1.5"/><circle cx="100" cy="58" r="28" fill="#f2f4f5" stroke="#c3c8cd"/>${logo(100,119,false)}`;
    const bell=`${box(48,24,104,100,15)}<circle cx="100" cy="55" r="13" fill="url(#ss-lens)" stroke="#b0b5ba"/>${logo(100,105,false)}<rect x="82" y="124" width="36" height="4" fill="#754346"/>`;
    const temp=`${box(63,23,74,104,13)}<rect x="98.5" y="57" width="3" height="27" rx="1.5" fill="#b4bac0" stroke="#e1e4e6" stroke-width=".8"/>`;
    const entry=`${box(88,29,67,92,12)}<rect x="94" y="68" width="5" height="14" rx="2.5" fill="#b7bdc1"/><g class="ss-magnet">${box(50,29,29,92,10)}<path d="M75 68V82" stroke="#b4b9bd" stroke-width="1.6" stroke-linecap="round"/></g>`;
    const motion=g=>`${box(49,23,102,102,13)}<circle cx="100" cy="74" r="${g?32:25}" fill="url(#ss-recess)"/><circle cx="100" cy="74" r="${g?31:18}" fill="url(#ss-lens)" stroke="#a2a9af"/><path d="M${g?78:87} ${g?57:64} Q100 ${g?40:53} ${g?119:111} ${g?54:63}" fill="none" stroke="#fff" stroke-width="1.1" opacity=".8"/>`;
    const glass=`${box(49,23,102,102,13)}<circle cx="100" cy="74" r="26" fill="url(#ss-recess)" opacity=".8"/><circle cx="100" cy="74" r="2.1" fill="#4a4d50"/>`;
    const disc=`<circle cx="102" cy="77" r="54" fill="#000" opacity=".18"/><circle cx="100" cy="74" r="54" fill="url(#ss-body)" stroke="#b9bec2" stroke-width=".9"/><circle cx="100" cy="74" r="51" fill="none" stroke="#fff" stroke-opacity=".8"/>`;
    const smoke=`${disc}<path d="M75 88Q100 71 125 88L140 111Q100 138 60 111Z" fill="#e0e3e6" stroke="#c6cbd0"/><g fill="#a1a7ad">${Array.from({length:5},(_,j)=>Array.from({length:9},(_,i)=>{let x=70+i*7,y=88+j*5.5;return x>69-j*3&&x<131+j*3?`<circle cx="${x}" cy="${y}" r="1.45"/>`:''}).join('')).join('')}</g><circle cx="100" cy="80" r="3.6" fill="#e8eaed" stroke="#b3bbc2"/>`;
    const co=`${disc}<path d="M78 124V82Q78 51 100 39Q122 51 122 82V124" fill="url(#ss-lens)" stroke="#b5bbc1"/><path d="M89 124V85Q89 60 100 53Q111 60 111 85V124" fill="#f2f3f4" stroke="#c5cacf"/><rect x="95" y="114" width="10" height="4" rx="2" fill="#dce0e3" stroke="#b3b8bc"/><g fill="#9ca3a8"><circle cx="91" cy="38" r="1.8"/><circle cx="100" cy="34" r="1.8"/><circle cx="109" cy="38" r="1.8"/></g>`;
    const combo=`${disc}<rect x="76" y="67" width="48" height="13" rx="6.5" fill="#e8eaec" stroke="#b5bbc1"/><path d="M87 68V79" stroke="#a7adb4" stroke-width=".8"/><g fill="#9da3a9">${Array.from({length:3},(_,j)=>Array.from({length:10},(_,i)=>`<circle cx="${90+i*3.2}" cy="${70+j*3.4}" r=".8"/>`).join('')).join('')}</g>`;
    const leak=`${disc}<circle cx="100" cy="74" r="48" fill="url(#ss-body)" stroke="#d2d6d9"/><circle cx="100" cy="74" r="7" fill="#e9ebed" stroke="#c6c9cc" stroke-width=".7"/>`;
    const svg=m=>{const [label,t,f]=models[m],d=f==='black';const art={base2:()=>base(true,d),base3:()=>base(false,d),keypad:()=>keypad(d),fob:()=>fob,panic:()=>panic,siren:()=>siren,bell:()=>bell,temp:()=>temp,entry:()=>entry,motion1:()=>motion(false),motion2:()=>motion(true),glass:()=>glass,smoke:()=>smoke,co:()=>co,combo:()=>combo,leak:()=>leak}[t]();const square=['motion1','motion2','glass','bell','siren','panic','temp','keypad','base2','base3','fob'].includes(t);return `<svg class="ss-front" data-model="${m}" data-finish="${f}" data-view="front" viewBox="0 0 200 150" role="img" aria-label="${label.replace(/&/g,'&amp;')}">${defs(d)}${square?'<rect class="ss-cue" x="38" y="4" width="124" height="142" rx="28"/>':'<circle class="ss-cue" cx="100" cy="74" r="65"/>'}${art}</svg>`;};
    return {has,options,name,type,binary,battery,temperature,panel,css,svg};
  })();
