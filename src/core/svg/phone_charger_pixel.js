// Google UK-compatible Pixel physical fronts, OEM dimensions + display specs and hardware diagrams.
// Factory finish approximates only visible rails. Pixel 6 and 6a have the same black rail across finishes.
const PX_FRAMES={
 stormy_black:"#34373a", kinda_coral:"#34373a", sorta_seafoam:"#34373a", cloudy_white:"#c7c9ca", sorta_sunny:"#c8ab80",
 charcoal:"#36393d",chalk:"#34373a",sage:"#34373a",snow:"#d3d5d5",sea:"#7ea6b9",coral:"#ce8e79",obsidian:"#32363a",
 lemongrass:"#b9b482",hazel:"#938f7d",porcelain:"#d1c8b8",bay:"#7398bb",mint:"#b3cabb",rose:"#d0a89e",aloe:"#9db957",
 wintergreen:"#a3bbab",peony:"#dc8d9f",rose_quartz:"#d6a9b1",iris:"#a99ac7",indigo:"#65769e",frost:"#cad0d1",
 moonstone:"#657786",jade:"#b4b9a0",lavender:"#ada5ca",berry:"#ba5576",fog:"#b8c5c5"
};
const PX_NAMES={stormy_black:"Stormy Black",kinda_coral:"Kinda Coral",sorta_seafoam:"Sorta Seafoam",cloudy_white:"Cloudy White",sorta_sunny:"Sorta Sunny",rose_quartz:"Rose Quartz"};
const pxFinishName=f=>PX_NAMES[f]||f.replace(/_/g," ").replace(/\b\w/g,x=>x.toUpperCase());
// body width, height (mm), nominal diagonal (mm), display pixel aspect, body corner radius (approx. mm)
// Fold views are manually selected artwork, not detected fold state; display proportions from OEM specs.
const PX_FAMILIES=[
 ["6","6",74.8,158.6,163,1080,2400,5.8,"slab","stormy_black kinda_coral sorta_seafoam"],
 ["6_pro","6 Pro",75.9,163.9,170,1440,3120,5.7,"curved","stormy_black cloudy_white sorta_sunny"],
 ["6a","6a",71.8,152.2,155,1080,2400,6,"slab","chalk charcoal sage"],
 ["7","7",73.2,155.6,160.5,1080,2400,6.1,"slab","obsidian snow lemongrass"],
 ["7_pro","7 Pro",76.6,162.9,170,1440,3120,5.9,"curved","obsidian snow hazel"],
 ["7a","7a",72.9,152,155,1080,2400,6.5,"slab","charcoal snow sea coral"],
 ["fold","Fold",79.5,139.7,146.7,1080,2092,8,"cover","obsidian porcelain"],
 ["fold_open","Fold",158.7,139.7,192.3,2208,1840,8,"open_old","obsidian porcelain"],
 ["8","8",70.8,150.5,157,1080,2400,8.2,"slab","obsidian hazel rose mint"],
 ["8_pro","8 Pro",76.5,162.6,170,1344,2992,8.7,"slab","obsidian porcelain bay mint"],
 ["8a","8a",72.7,152.1,155,1080,2400,10,"slab","obsidian porcelain bay aloe"],
 ["9","9",72,152.8,160,1080,2424,10,"slab","obsidian porcelain wintergreen peony"],
 ["9_pro","9 Pro",72,152.8,161,1280,2856,10,"slab","obsidian porcelain hazel rose_quartz"],
 ["9_pro_xl","9 Pro XL",76.6,162.8,171,1344,2992,10.7,"slab","obsidian porcelain hazel rose_quartz"],
 ["9_pro_fold","9 Pro Fold",77.1,155.2,160,1080,2424,10,"cover","obsidian porcelain"],
 ["9_pro_fold_open","9 Pro Fold",150.2,155.2,204,2076,2152,10,"open","obsidian porcelain"],
 ["9a","9a",73.3,154.7,160,1080,2424,10.6,"slab","obsidian porcelain iris peony"],
 ["10","10",72,152.8,160,1080,2424,10,"slab","indigo frost lemongrass obsidian"],
 ["10_pro","10 Pro",72,152.8,161,1280,2856,10,"slab","moonstone jade porcelain obsidian"],
 ["10_pro_xl","10 Pro XL",76.6,162.8,171,1344,2992,10.7,"slab","moonstone jade porcelain obsidian"],
 ["10_pro_fold","10 Pro Fold",76.3,155.2,162,1080,2364,10,"cover","moonstone jade"],
 ["10_pro_fold_open","10 Pro Fold",150.4,155.2,204,2076,2152,10,"open","moonstone jade"],
 ["10a","10a",73,153.9,160,1080,2424,10.6,"slab","lavender berry fog obsidian"]
];
const PX_MODELS=Object.fromEntries(PX_FAMILIES.flatMap(([id,name,w,h,diag,sw,sh,round,view,colors])=>colors.split(" ").map(f=>["pixel_"+id+"_"+f,{id,name:"Pixel "+name,w,h,diag,sw,sh,round,view,finish:f,color:id==="6"||id==="6a"?"#34373a":PX_FRAMES[f],label:"Pixel "+name+" — "+pxFinishName(f)+(view==="cover"?" (folded)":view.startsWith("open")?" (unfolded)":"")}])));
const pxModel=c=>Object.hasOwn(PX_MODELS,c?.model)?PX_MODELS[c.model]:null;
// Exact front models share one read-only telemetry/card contract; SVG wrappers retain OEM-specific geometry.
const nativeAndroidPhoneModel=c=>pxModel(c)||nothingModel(c)||cmfModel(c)||opModel(c)||galaxyModel(c)||honorModel(c)||oppoModel(c)||xperiaModel(c);
const companionTablet = key => UK_GALAXY_TABS.has(key) || OPPO_PADS.has(key);
const nativePhoneModel=c=>iphModel(c)||nativeAndroidPhoneModel(c);
const nativePhonePortrait=c=>galaxyModel(c)?'galaxy':honorModel(c)?'honor':oppoModel(c)?'oppo':xperiaModel(c)?'xperia':'iph';
const nativePhoneViewBox=c=>{
 const g=galaxyModel(c), h=honorModel(c), o=oppoModel(c);
 if(g?.ukTab)return g.w>g.h?'0 27 120 86':'20 5 80 130';
 if(g)return g.foldable?'0 0 120 140':g.w>g.h?'0 23 120 94':'25 2 70 136';
 if(h)return h.view==='unfolded'?'0 2 120 136':'25 2 70 136';
 if(o?.tablet)return '0 24 120 92';
 if(o)return o.view==='cover'?'16 20 88 100':'25 2 70 136';
 if(xperiaModel(c))return '25 2 70 136';
 if(iphModel(c)?.tablet)return '0 0 120 140';
 return (pxModel(c)||opModel(c))?.view.startsWith('open')?'0 8 120 124':'28 8 64 124';
};
const nativePhoneOptions=()=>[
 ...Object.entries(IPH_MODELS).map(([value,p])=>({value,label:p.label})),
 ...Object.entries(IPAD_MODELS).map(([value,p])=>({value,label:p.label})),
 ...Object.entries(PX_MODELS).map(([value,p])=>({value,label:p.label})),
 ...Object.entries(NOTHING_MODELS).map(([value,p])=>({value,label:p.label})),
 ...Object.entries(CMF_MODELS).map(([value,p])=>({value,label:p.label})),
 ...Object.entries(OP_MODELS).map(([value,p])=>({value,label:p.label})),
 ...galaxyOptions(), ...honorOptions(), ...oppoOptions(), ...xperiaOptions(),
 ...Array.from(UK_GALAXY_TABS,([value,p])=>({value,label:"Samsung Galaxy "+p.name+" — "+p.finish})),
 ...Array.from(OPPO_PADS,([value,p])=>({value,label:p.model+" — "+p.finish}))
];
const nativePhoneLabel=c=>{
 const g=galaxyModel(c),h=honorModel(c),o=oppoModel(c),x=xperiaModel(c);
 if(g)return 'Samsung Galaxy '+g.name+' — '+g.finish+(g.foldable?' — '+tr(null,'galaxy_foldable_'+g.view):'');
 if(h)return 'HONOR '+h.model+' — '+h.finish+(h.view==='front'?'':h.view==='cover'?' · Cover':' · Unfolded');
 if(o)return o.model+' — '+o.finish+(o.view==='cover'?' (cover)':'');
 if(x)return 'Sony Xperia '+x.name+' — '+x.finish;
 return nativePhoneModel(c)?.label;
};
const nativePhoneState=(c,main)=>{
 if(galaxyModel(c))return galaxyState(main,c.entity);
 if(honorModel(c))return honorState(main,c.entity);
 if(oppoModel(c))return oppoState(main,c.entity);
 if(xperiaModel(c))return xperiaState(main,c.entity);
 if(nativeAndroidPhoneModel(c))return pxState(main,c.entity);
 return iphModel(c)?.tablet&&c.entity&&!/^sensor\./.test(c.entity)?'unknown':iphState(main,c.entity);
};
const nativePhoneBattery=(c,st)=>{
 if(!/^sensor\./.test(String(c.battery_level||'')))return null;
 if(st?.attributes?.unit_of_measurement!=null&&st.attributes.unit_of_measurement!=='%')return null;
 if(st?.attributes?.device_class&&st.attributes.device_class!=='battery')return null;
 if(galaxyModel(c))return galaxyBattery(st,c.battery_level);
 if(honorModel(c))return honorBattery(st,c.battery_level);
 if(oppoModel(c))return oppoBattery(st,c.battery_level);
 if(xperiaModel(c))return xperiaBattery(st,c.battery_level);
 return iphBattery(st);
};
const pxBatteryConfig=(kind,c)=>{
 if(kind!=='phone_charger'||!nativePhoneModel(c))return c;
 const config={...c};
 for(const field of ['power','power_solar','energy','energy_solar','cost','price_per_kwh','switch','entity_focus','entity_activity','entity_presence','remaining','progress','program','last_cycle','estimate','extra_controls','extra_tiles','notify_entity'])delete config[field];
 const safe=a=>a&&['none','more-info','navigate','url'].includes(typeof a==='string'?a:a.action);
 if(!safe(config.tap_action))config.tap_action={action:'more-info'};
 if(!safe(config.hold_action))config.hold_action=false;
 if(!safe(config.double_tap_action))config.double_tap_action=false;
 return config;
};
const pxState=(main,entity)=>{
 if(!main)return "unavailable";
 if(!/^sensor\./.test(String(entity)))return "unknown";
 const raw=String(main.state).trim().toLowerCase().replace(/[ -]+/g,"_");
 return raw==="charging"?"charging":raw==="full"?"charged":["discharging","not_charging"].includes(raw)?"idle":raw==="unavailable"?"unavailable":"unknown";
};
const pxFront=p=>{
 const w=p.w*.69,h=p.h*.69,x=60-w/2,y=70-h/2,r=p.round*.69,open=p.view.startsWith("open"),cover=p.view==="cover",
 d=Math.hypot(p.sw,p.sh), sw=Math.min(w-2,p.diag*p.sw/d*.69),sh=Math.min(h-2,p.diag*p.sh/d*.69);
 const sy=y+(h-sh)/2,sx=cover?x+w-sw-Math.max(1.3,(w-sw)*.23):60-sw/2,sr=Math.max(2,r-Math.min(2.1,(h-sh)/2));
 const cameraX=open?sx+sw-5.4:sx+sw/2,cameraY=p.view==="open_old"?sy-2.8:sy+3.4;
 // Front cover hinge side is square; outside corners rounded, as in OEM diagrams.
 const outerPath=cover?`M${x+1.2} ${y}H${x+w-r}q${r} 0 ${r} ${r}v${h-r*2}q0 ${r} -${r} ${r}H${x+1.2}q-1.2 0 -1.2 -1.2v-${h-2.4}q0 -1.2 1.2 -1.2Z`:"";
 const rail=p.view==="curved"?.55:.85;
 return `<defs>
 <linearGradient id="ID-px-frame" x1="0" x2="1"><stop stop-color="${p.color}"/><stop offset=".12" stop-color="#dbe0e3" stop-opacity=".52"/><stop offset=".24" stop-color="${p.color}"/><stop offset=".85" stop-color="${p.color}"/><stop offset="1" stop-color="#14191d"/></linearGradient>
 <linearGradient id="ID-px-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1a2632"/><stop offset=".5" stop-color="#111b24"/><stop offset="1" stop-color="#070d13"/></linearGradient>
 </defs><g class="iph-native px-native${open?' px-open':''}" data-profile="${p.id}" data-finish="${p.finish}" data-view="${p.view}" data-body-width="${p.w}" data-body-height="${p.h}">
 <rect x="${x+w-.25}" y="${y+h*.24}" width=".9" height="${h*.06}" rx=".4" fill="${p.color}"/><rect x="${x+w-.25}" y="${y+h*.34}" width=".9" height="${h*.105}" rx=".4" fill="${p.color}"/>
 ${cover?`<path class="px-body" d="${outerPath}" fill="url(#ID-px-frame)" stroke="${p.color}" stroke-width=".65"/><path d="M${x+1.5} ${y+1}V${y+h-1}" stroke="#b2b8ba" stroke-width=".55" opacity=".5"/>`:`<rect class="px-body" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#ID-px-frame)" stroke="${p.color}" stroke-width=".65"/>`}
 <rect x="${x+rail+(cover?1.5:0)}" y="${y+rail}" width="${w-rail*2-(cover?1.5:0)}" height="${h-rail*2}" rx="${Math.max(1,r-rail)}" fill="#070a0e"/>
 <rect class="px-display" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#ID-px-glass)" stroke="#262f37" stroke-width=".25"/>
 ${open?`<path d="M59.3 ${y+.2}h1.4m-1.4 ${h-.4}h1.4" stroke="#0a0c0e" stroke-width=".6"/><path d="M60 ${sy+2}V${sy+sh-2}" stroke="#acbdca" opacity=".045" stroke-width=".5"/>`:""}
 <circle class="px-camera" cx="${cameraX}" cy="${cameraY}" r="${p.view==="open_old"?1.35:1.4}" fill="#06080b" stroke="#28313b" stroke-width=".35"/><circle cx="${cameraX}" cy="${cameraY}" r=".55" fill="#33495a"/>
 <g class="iph-telemetry">
 <rect x="43" y="61" width="32" height="14" rx="3" fill="none" stroke="#afbeca" stroke-width="1.3"/><rect x="76" y="65.5" width="2.5" height="5" rx="1" fill="#afbeca"/>
 <rect class="iph-meter" x="45" y="63" width="0" height="10" rx="1.6" fill="#43c07a"/>
 <path class="iph-charge" d="M61 45l-5 8h4l-1 5 6-9h-4z" fill="#65e8a0"/>
 <text class="iph-pct" x="60" y="88" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="600" fill="#e8eef3">—</text>
 </g>
 </g>`;
};
const PX_PREV=SVG.phone_charger;
SVG.phone_charger=c=>pxModel(c)?pxFront(pxModel(c)):PX_PREV(c);
