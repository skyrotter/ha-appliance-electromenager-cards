// Exact marketed OnePlus OLED handset fronts. Dimensions and display proportions from OEM specs;
// punch-hole placement, visible rails and side controls follow OEM front photos / diagrams.
// No rear artwork, case or lock/current fold-state inferred.
const OP_FRAMES={
 volcanic_black:"#35383b", emerald_forest:"#6c8982", moonstone_black:"#313437", jade_green:"#a3b9a9",
 titan_black:"#303438", eternal_green:"#789a86", silky_black:"#35383a", flowy_emerald:"#849c92",
 cool_blue:"#859fba", iron_gray:"#666b72", electro_violet:"#8576ab", midnight_ocean:"#435879",
 arctic_dawn:"#dde0df", black_eclipse:"#292e31", astral_trail:"#a3a09a", nebula_noir:"#33363a",
 infinite_black:"#33373b", sand_storm:"#cbbda6", ultra_violet:"#aba1cc", mint_breeze:"#adc5b3",
 charcoal_black:"#30343a", misty_green:"#a7bdb0", tempest_gray:"#42464b", obsidian_midnight:"#44474a",
 mercurial_silver:"#cdd0d0", oasis_green:"#90b8af", marble_sands:"#d9d6cf", dry_ice:"#a4b9ce", phantom_grey:"#474b54",
 marble_mist:"#d8d7d3", black_infinity:"#30343a", voyager_black:"#303438", emerald_dusk:"#78968a", crimson_shadow:"#36363a",
 super_silver:"#8e9497", mega_blue:"#179aca"
};
// width / height, screen diagonal in mm, display pixel width/height, rounded corners (approx mm),
// front camera offset: left, centre, open-right. Side controls are depicted only where known.
// Rounded/glass/rail proportions are original illustrative artwork, not OEM CAD.
const OP_FAMILIES=[
 ["10_pro","10 Pro 5G",73.9,163,170.2,1440,3216,7.1,"curved","left","volcanic_black emerald_forest"],
 ["10t","10T 5G",75.4,163,170.2,1080,2412,7.4,"slab","center","moonstone_black jade_green"],
 ["11","11 5G",74.1,163.1,170.2,1440,3216,7.3,"curved","left","titan_black eternal_green"],
 ["12","12",75.8,164.3,173.2,1440,3168,7.6,"curved","center","silky_black flowy_emerald"],
 ["12r","12R",75.3,163.3,172.2,1264,2780,7.8,"curved","center","cool_blue iron_gray electro_violet"],
 ["13","13",76.5,162.9,173.2,1440,3168,8.9,"microcurve","center","midnight_ocean arctic_dawn black_eclipse"],
 ["13r","13R",75.77,161.72,172.2,1264,2780,8.7,"slab","center","astral_trail nebula_noir"],
 ["15","15",76.7,161.4,172.3,1272,2772,10,"slab","center","infinite_black sand_storm ultra_violet"],
 ["15r","15R",77.04,163.41,173.5,1272,2800,9.8,"slab","center","charcoal_black mint_breeze"],
 ["nord_3","Nord 3 5G",75.1,162.6,171.2,1240,2772,7.7,"slab","center","misty_green tempest_gray"],
 ["nord_4","Nord 4",75,162.6,171.2,1240,2772,8,"slab","center","obsidian_midnight mercurial_silver oasis_green"],
 ["nord_5","Nord 5",77.04,163.41,173.5,1272,2800,9.1,"slab","center","marble_sands dry_ice phantom_grey"],
 ["nord_ce4_lite","Nord CE4 Lite 5G",75.6,162.9,169.4,1080,2400,7.7,"slab","center","mega_blue super_silver"],
 ["nord_ce5","Nord CE5",76.02,163.58,172,1080,2392,8.5,"slab","center","marble_mist black_infinity"],
 ["open","Open",73.3,153.4,160.27,1116,2484,8,"cover","center","voyager_black emerald_dusk crimson_shadow"],
 ["open_open","Open",143.1,153.4,198.63,2268,2440,8,"open","right","voyager_black emerald_dusk crimson_shadow"]
];
const opFinish=f=>f.replace(/_/g," ").replace(/\b\w/g,x=>x.toUpperCase());
const OP_MODELS=Object.fromEntries(OP_FAMILIES.flatMap(([id,name,w,h,diag,sw,sh,round,view,camera,colors])=>colors.split(" ").map(f=>["oneplus_"+id+"_"+f,{id,name:"OnePlus "+name,w,h,diag,sw,sh,round,view,camera,finish:f,color:OP_FRAMES[f],label:"OnePlus "+name+" — "+opFinish(f)+(f==="electro_violet"?" (Genshin Impact Edition)":f==="crimson_shadow"?" (Apex Edition)":"")+(view==="cover"?" (folded)":view==="open"?" (unfolded)":"")}])));
// Historical name in the prerequisite is retained; native Android state filtering applies to both.
const opModel=c=>Object.hasOwn(OP_MODELS,c?.model)?OP_MODELS[c.model]:null;
const opFront=p=>{
 const w=p.w*.69,h=p.h*.69,x=60-w/2,y=70-h/2,r=p.round*.69,open=p.view==="open",cover=p.view==="cover",
 d=Math.hypot(p.sw,p.sh),sw=Math.min(w-2,p.diag*p.sw/d*.69),sh=Math.min(h-2,p.diag*p.sh/d*.69),
 sy=y+(h-sh)/2-(p.id==="nord_ce4_lite"?.65:p.id==="nord_ce5"?.35:0),sx=cover?x+w-sw-Math.max(1.1,(w-sw)*.21):60-sw/2,sr=Math.max(2,r-Math.min(2.1,(h-sh)/2)),
 cameraX=p.camera==="left"?sx+4.5:p.camera==="right"?sx+sw-5.9:sx+sw/2,cameraY=sy+3.5,
 rail=p.view==="curved"?.55:p.view==="microcurve"?.7:.85,
 outer=cover?`M${x+1.2} ${y}H${x+w-r}q${r} 0 ${r} ${r}v${h-r*2}q0 ${r} -${r} ${r}H${x+1.2}q-1.2 0 -1.2 -1.2v-${h-2.4}q0 -1.2 1.2 -1.2Z`:"";
 // Left-side volume/alert and right-side power/volume differ between generations; don't imply status.
 const rightNew=["12","12r","13","13r","15","15r","nord_4","nord_5","nord_ce4_lite","nord_ce5","open","open_open"].includes(p.id);
 const rb=(top,len)=>`<rect x="${x+w-.18}" y="${y+h*top}" width=".83" height="${h*len}" rx=".35" fill="${p.color}"/>`;
 const lb=(top,len)=>`<rect x="${x-.65}" y="${y+h*top}" width=".83" height="${h*len}" rx=".35" fill="${p.color}"/>`;
 return `<defs><linearGradient id="ID-op-frame" x1="0" x2="1"><stop stop-color="${p.color}"/><stop offset=".08" stop-color="#e7edef" stop-opacity=".55"/><stop offset=".19" stop-color="${p.color}"/><stop offset=".86" stop-color="${p.color}"/><stop offset="1" stop-color="#10171d"/></linearGradient>
 <linearGradient id="ID-op-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1a2632"/><stop offset=".5" stop-color="#101921"/><stop offset="1" stop-color="#060c12"/></linearGradient></defs>
 <g class="iph-native op-native${open?' px-open':''}" data-profile="${p.id}" data-finish="${p.finish}" data-view="${p.view}" data-body-width="${p.w}" data-body-height="${p.h}">
 ${rb(.36,.058)}${rightNew?rb(.21,.108):lb(.23,.105)}${!["10t","nord_ce4_lite","nord_ce5"].includes(p.id)?rightNew?lb(.17,.035):rb(.18,.035):""}
 ${cover?`<path class="op-body" d="${outer}" fill="url(#ID-op-frame)" stroke="${p.color}" stroke-width=".65"/><path d="M${x+1.4} ${y+1}V${y+h-1}" stroke="#b2b8ba" stroke-width=".55" opacity=".55"/>`:`<rect class="op-body" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#ID-op-frame)" stroke="${p.color}" stroke-width=".65"/>`}
 <rect x="${x+rail+(cover?1.5:0)}" y="${y+rail}" width="${w-rail*2-(cover?1.5:0)}" height="${h-rail*2}" rx="${Math.max(1,r-rail)}" fill="#070a0e"/>
 <rect class="op-display" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#ID-op-glass)" stroke="#26313a" stroke-width=".25"/>
 ${open?`<path d="M59.3 ${y+.2}h1.4m-1.4 ${h-.4}h1.4" stroke="#0a0c0e" stroke-width=".65"/><path d="M60 ${sy+2}V${sy+sh-2}" stroke="#acbdca" opacity=".045" stroke-width=".5"/>`:""}
 <circle class="op-camera" cx="${cameraX}" cy="${cameraY}" r="1.45" fill="#05080b" stroke="#28313b" stroke-width=".35"/><circle cx="${cameraX}" cy="${cameraY}" r=".55" fill="#3c5264"/>
 <g class="iph-telemetry"><rect x="43" y="61" width="32" height="14" rx="3" fill="none" stroke="#afbeca" stroke-width="1.3"/><rect x="76" y="65.5" width="2.5" height="5" rx="1" fill="#afbeca"/>
 <rect class="iph-meter" x="45" y="63" width="0" height="10" rx="1.6" fill="#43c07a"/><path class="iph-charge" d="M61 45l-5 8h4l-1 5 6-9h-4z" fill="#65e8a0"/>
 <text class="iph-pct" x="60" y="88" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="600" fill="#e8eef3">—</text></g></g>`;
};
const OP_PREV=SVG.phone_charger;
SVG.phone_charger=c=>opModel(c)?opFront(opModel(c)):OP_PREV(c);
