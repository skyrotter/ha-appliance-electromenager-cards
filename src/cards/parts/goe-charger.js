// go-e chargers: two OEM front body shapes, with permanent supply lead artwork.
// Cable pictured on flex is its fixed mains lead, never an inferred vehicle cable.
const GOE_MODELS = Object.fromEntries([
 ['homefix','go-eCharger HOMEfix V3',true,false],['home_plus','go-eCharger HOME+ V3',true,true],
 ['gemini','go-e Charger Gemini',false,false],['gemini_flex','go-e Charger Gemini flex',false,true],
 ['gemini_2','go-e Charger Gemini 2.0',false,false],['gemini_flex_2','go-e Charger Gemini flex 2.0',false,true],
].flatMap(([id,name,home,flex])=>[11,22].map(kw=>['goe_'+id+'_'+kw,{label:name+' · '+kw+' kW · White',home,flex,kw,goe:true}])));
const goeModel=c=> !c.charger_image && Object.hasOwn(GOE_MODELS,c.charger_model)?GOE_MODELS[c.charger_model]:null;
const GOE_STATES={'0':'unavailable','1':'idle','2':'charging','3':'waiting','4':'done','5':'error','6':'waiting',unknown_error:'unavailable',idle:'idle',charging:'charging',wait_for_car:'waiting',waitcar:'waiting',complete:'done',error:'error',initializing:'waiting'};
const goeState=(h,id)=>{
 const e=id?.startsWith('sensor.')&&h?.states?.[id],key=e&&String(e.state).toLowerCase();
 return e&&Object.hasOwn(GOE_STATES,key)?e:null;
};
const goeMode=e=>e&&GOE_STATES[String(e.state).toLowerCase()]||'unavailable';
const goeStatusLabel=e=>{
 const v=String(e.state).toLowerCase(), labels={'0':'Unknown / error','1':'Idle','2':'Charging','3':'Wait for car','4':'Complete','5':'Error','6':'Initializing',waitcar:'Wait for car',wait_for_car:'Wait for car',unknown_error:'Unknown / error'};
 return labels[v]||String(e.state).replaceAll('_',' ');
};
const goeFront=m=>{
 const cable=m.home?'#006cb2':'#15181c',glow=m.home?'#5596d1':'#62666d',x=40,w=m.home?150:155,h=m.home?250:260,cy=m.home?171:178,r=m.home?52:55,rx=m.home?27:76;
 return `<svg id="svg" class="easee-front goe-front" viewBox="0 0 ${m.flex?310:235} 330" role="img" aria-label="${esc(m.label)}"><defs>
 <linearGradient id="goe-case" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#f1f2f2"/><stop offset="1" stop-color="#d9dbdc"/></linearGradient>
 <linearGradient id="goe-cap" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#474a4d"/><stop offset=".32" stop-color="#252729"/><stop offset="1" stop-color="#0b0c0d"/></linearGradient>
 <linearGradient id="goe-plug" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#66666a"/><stop offset=".35" stop-color="#a5a5a7"/><stop offset="1" stop-color="#38383a"/></linearGradient>
 <linearGradient id="goe-red" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#a71a1b"/><stop offset=".45" stop-color="#e13a2c"/><stop offset="1" stop-color="#8b1518"/></linearGradient></defs>
 ${m.flex?`<path d="M${x+w/2} 62C${x+w/2} 1 256 2 256 82" stroke="${cable}" stroke-width="${m.kw===22?12:10}" stroke-linecap="round" fill="none"/><path d="M${x+w/2-2} 62C${x+w/2-2} 4 252 5 252 82" stroke="${glow}" stroke-width="2" opacity=".5" fill="none"/>
 <g transform="translate(256 78) scale(${m.kw===22?1.05:.86})"><path d="M-12 0H12L14 16L18 20V33H23V51H-23V33H-18V20L-14 16Z" fill="url(#goe-plug)" stroke="#29292b" stroke-width="1.2"/><path d="M-23 50H23L22 82H-22Z" fill="url(#goe-red)" stroke="#78171a" stroke-width="1.1"/><path d="M-17 55V78M18 55V78" stroke="#ff9c8b" opacity=".35"/><path d="M-17 28H17M-20 39H20M-20 45H20" stroke="#28282b" stroke-width="2"/><path d="M-12 8H12M-12 13H12" stroke="#454548" stroke-width="2"/></g>`:`<path d="M${x+w/2} 0V62" stroke="${cable}" stroke-width="${m.kw===22?12:10}" stroke-linecap="round" fill="none"/><path d="M${x+w/2-2} 0V62" stroke="${glow}" stroke-width="1.8" opacity=".6"/>`}
 <g class="goe-body" transform="translate(${x} 54)">
 <rect x="${w/2-13}" y="-9" width="26" height="18" rx="5" fill="${cable}" stroke="#32363a"/><path d="M${w/2-9} -4H${w/2+9}M${w/2-9} 0H${w/2+9}" stroke="#6c7276" opacity=".5"/>
 ${m.home?`<path d="M27 1H123Q149 1 149 31V175Q149 249 75 251Q1 249 1 175V31Q1 1 27 1Z" fill="url(#goe-case)" stroke="#b6b8bb" stroke-width="1.4"/>`:`<path d="M77.5 1C28 1 1 40 1 91V176C1 227 32 259 77.5 259S154 227 154 176V91C154 40 127 1 77.5 1Z" fill="url(#goe-case)" stroke="#b6b8bb" stroke-width="1.4"/>`}
 <path d="M${m.home?'27 4H123':'77.5 4C30 4 4 42 4 91'}" fill="none" stroke="#fff" stroke-width="2.3" opacity=".89"/>
 <text x="${rx}" y="${m.home?27:51}" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="500" font-size="${m.home?15:22}" letter-spacing="-1.3" fill="${m.home?'#1471b4':'#22262a'}">go-e</text>
 ${m.home?`<circle cx="122" cy="114" r="10" fill="#242a30" stroke="#464a50"/><circle cx="122" cy="114" r="7" fill="#1c7cba"/><path d="M118 110Q122 106 126 110" fill="none" stroke="#92c8f2" opacity=".9"/>`:`<circle cx="25" cy="115" r="12.5" fill="#292c2e" stroke="#606368" stroke-width=".9"/><path d="M18 111Q24 106 31 110" fill="none" stroke="#818487" opacity=".35"/>`}
 <circle cx="${w/2}" cy="${cy}" r="${r+8}" fill="#e4e6e7" stroke="#c1c4c6" stroke-width=".7"/>
 ${Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return `<circle cx="${(w/2+Math.sin(a)*(r+4)).toFixed(2)}" cy="${(cy+Math.cos(a)*(r+4)).toFixed(2)}" r="1.7" fill="#c5cbd0" opacity=".69"/>`}).join('')}
 <circle cx="${w/2}" cy="${cy}" r="${r}" fill="url(#goe-cap)" stroke="#5d6164" stroke-width="1.4"/>
 <circle cx="${w/2}" cy="${cy}" r="${r-7}" fill="#242628" stroke="#141618" stroke-width="1.3"/>
 <path d="M${w/2-r+13} ${cy-r/2}Q${w/2} ${cy-r+3} ${w/2+r-13} ${cy-r/2}" stroke="#505357" opacity=".52" fill="none" stroke-width="1.6"/><path d="M${w/2-13} ${cy+r-9}h26" stroke="#111315" stroke-width="3" stroke-linecap="round"/>
 </g>
 <g class="easee-signal" transform="translate(${m.flex?285:210} 34)" fill="none" stroke="var(--easee-state,#9ca3af)" stroke-width="2.4"><circle r="11" opacity=".25"/><circle class="easee-pulse" r="7"/><circle r="3.5" fill="var(--easee-state,#9ca3af)" stroke="none"/></g></svg>`;
};


const goeCSS = '.easee-card .goe-front{max-width:min(100%,calc(235px * var(--illus-scale,1)))}';
