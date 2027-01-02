/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */
// Bosch UK Home Connect dishwasher fronts, exact dimensions and panel/finish
// grouping from OEM product images. Integrated cabinetry is a neutral visual
// placeholder (manufacturer finish N/A), not a marketed appliance colour.
const BOSCH_DISHWASHERS = Object.freeze({
  bosch_sbh4hvx14g:["SBH4HVX14G",865,598,"built","cabinet","lighttop"],
  bosch_smd6ycx02g:["SMD6YCX02G",815,598,"built","cabinet","lighttop"],
  bosch_smd6zcx61g:["SMD6ZCX61G",815,598,"built","cabinet","lighttop"],
  bosch_smd8ycx04g:["SMD8YCX04G",815,598,"built","cabinet","lighttop"],
  bosch_smh4htx11g:["SMH4HTX11G",815,598,"built","cabinet","lighttop"],
  bosch_smh4hvx14g:["SMH4HVX14G",815,598,"built","cabinet","lighttop"],
  bosch_smi2hts06g:["SMI2HTS06G",815,598,"semi","steel","strip"],
  bosch_sms2hvi06g:["SMS2HVI06G",845,600,"free","steel","basic"],
  bosch_sms2hvw06g:["SMS2HVW06G",845,600,"free","white","basic"],
  bosch_sms2iti67g:["SMS2ITI67G",845,600,"free","steel","small"],
  bosch_sms2itw67g:["SMS2ITW67G",845,600,"free","white","small"],
  bosch_sms4eki06g:["SMS4EKI06G",845,600,"free","steel","wide"],
  bosch_sms4ekw06g:["SMS4EKW06G",845,600,"free","white","wide"],
  bosch_sms4emi06g:["SMS4EMI06G",845,600,"free","steel","wide"],
  bosch_sms4emw06g:["SMS4EMW06G",845,600,"free","white","wide"],
  bosch_sms6tci02g:["SMS6TCI02G",845,600,"free","steel","premium"],
  bosch_sms6zci10g:["SMS6ZCI10G",845,600,"free","steel","wide"],
  bosch_sms6zcw10g:["SMS6ZCW10G",845,600,"free","white","wide"],
  bosch_smv2htx02g:["SMV2HTX02G",815,598,"built","cabinet","darktop"],
  bosch_smv2itx55g:["SMV2ITX55G",815,598,"built","cabinet","darktop"],
  bosch_smv4eax23g:["SMV4EAX23G",815,598,"built","cabinet","lighttop"],
  bosch_smv4ecx23g:["SMV4ECX23G",815,598,"built","cabinet","lighttop"],
  bosch_smv6zcx10g:["SMV6ZCX10G",815,598,"built","cabinet","lighttop"],
  bosch_sps2ikw01g:["SPS2IKW01G",845,450,"free","white","basic"],
  bosch_sps4hmi14g:["SPS4HMI14G",845,450,"free","steel","wide"],
  bosch_sps4hmw14g:["SPS4HMW14G",845,450,"free","white","wide"],
  bosch_spv2hkx02g:["SPV2HKX02G",815,448,"built","cabinet","darktop"],
  bosch_spv4emx17g:["SPV4EMX17G",815,448,"built","cabinet","lighttop"],
});
const boschDishwasher = model => {
 const [sku,height,width,type,finish,panel]=BOSCH_DISHWASHERS[model], built=type==='built', semi=type==='semi', steel=finish==='steel', h=height>=860?122:height>=840?119:115, w=h*width/height,x=60-w/2,b=129,y=b-h,top=y+5,ctrl=top+11,doorTop=built?y+3:ctrl+2,winW=w-12;
 const dark=panel==='darktop'||['wide','premium','strip'].includes(panel), panelW=(panel==='premium'?.66:panel==='wide'||panel==='strip'?.67:panel==='small'?.25:.62)*w;
 const finishFill=built||semi?'url(#ID-dw-cabinet)':steel?'url(#ID-dw-steel)':'url(#ID-dw-white)';
 const controls=(cy,hidden=false)=>`<g class="bdw-controls ${hidden?'bdw-hidden-controls':''}"><rect x="${x+2}" y="${cy-5}" width="${w-4}" height="10" rx=".5" fill="${hidden?(panel==='darktop'?'#25282c':'url(#ID-dw-steel)'):(steel||semi?'url(#ID-dw-steel)':'url(#ID-dw-white)')}"/><rect x="${60-panelW/2}" y="${cy-2.7}" width="${panelW}" height="${panel==='premium'?6.7:5.2}" rx=".55" fill="${dark||panel==='small'?'#25282b':'#dadcde'}" stroke="#6a6c70" stroke-width=".35"/><rect x="${60-(panel==='small'?5:4)}" y="${cy-1.9}" width="${panel==='small'?10:8}" height="3.9" rx=".45" fill="#101318"/><text class="lcd bdw-lcd" x="60" y="${cy+.3}" text-anchor="middle" dominant-baseline="middle" style="font-size:1.9px;fill:#d1edff;">--</text><g fill="${dark?'#82878e':'#7b7e83'}">${[-4,-3,-2,2,3,4].map(i=>`<circle cx="${60+i*(panelW/11)}" cy="${cy}" r=".55"/>`).join('')}</g>${hidden?'':`<circle cx="${x+6}" cy="${cy}" r="1.2" fill="none" stroke="#808489" stroke-width=".4"/><circle cx="${x+w-6}" cy="${cy}" r=".75" fill="none" stroke="#85898e" stroke-width=".4"/>`}</g>`;
 return `<defs>${DEFS}
 <linearGradient id="ID-dw-steel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#66696c"/><stop offset=".17" stop-color="#b0b2b2"/><stop offset=".47" stop-color="#e2e2df"/><stop offset=".72" stop-color="#b6b7b7"/><stop offset="1" stop-color="#707274"/></linearGradient>
 <linearGradient id="ID-dw-white" x1="0" y1="0" x2="1" y2=".3"><stop stop-color="#c9cbd0"/><stop offset=".3" stop-color="#fafafa"/><stop offset=".75" stop-color="#e9e9e9"/><stop offset="1" stop-color="#c4c6c8"/></linearGradient>
 <linearGradient id="ID-dw-cabinet" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e0e1e1"/><stop offset=".35" stop-color="#f7f7f6"/><stop offset="1" stop-color="#d7d9da"/></linearGradient>
 <linearGradient id="ID-dw-tub" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6e747a"/><stop offset="1" stop-color="#353c43"/></linearGradient>
 </defs><g class="bosch-dw" data-model="${model}" data-installation="${type}" data-width="${width}" data-finish="${finish}" role="img" aria-label="Bosch ${sku}, ${width} mm ${type}">
 <ellipse cx="60" cy="131" rx="${w/2}" ry="4" fill="url(#ID-shadow)"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="url(#ID-dw-steel)" stroke="#96989c" stroke-width=".45"/>
 <rect x="${x+4}" y="${doorTop}" width="${w-8}" height="${b-doorTop-7}" rx="2" fill="url(#ID-dw-tub)" stroke="#a4a7aa" stroke-width=".75"/>
 <g stroke="#adb3ba" fill="none" stroke-width=".8"><path d="M${x+8} ${doorTop+23}H${x+w-8}M${x+8} ${doorTop+26}H${x+w-8}M${x+8} ${b-27}H${x+w-8}M${x+8} ${b-24}H${x+w-8}"/>${Array.from({length:7},(_,i)=>`<path d="M${x+8+i*winW/7} ${doorTop+18}v5M${x+8+i*winW/7} ${b-34}v7"/>`).join('')}</g>
 <g class="bdw-door" style="--bdw-hinge:${b-7}px"><rect x="${x+1}" y="${doorTop}" width="${w-2}" height="${b-doorTop-7}" rx=".35" fill="${finishFill}"/><path d="M${x+2} ${doorTop+1}H${x+w-2}" stroke="#fff" stroke-opacity=".65" stroke-width=".5"/>${type==='free'?`<path d="M${60-panelW/2} ${ctrl+1}H${60+panelW/2}Q${60+panelW/2-2} ${ctrl+8} 60 ${ctrl+8}T${60-panelW/2} ${ctrl+1}Z" fill="#5a5d61"/><path d="M${60-panelW/2+2} ${ctrl+1.5}H${60+panelW/2-2}" stroke="#ececec" stroke-width="1.1"/>`:''}</g>
 ${built?controls(doorTop+3,true):controls(ctrl-4)}
 ${type==='free'?`<path d="M${x+1} ${b-8}H${x+w-1}" stroke="#121416" stroke-width="1.6"/><rect x="${x+1}" y="${b-6}" width="${w-2}" height="5.5" fill="${finishFill}"/>`:''}
 <g class="bdw-open-door" opacity="0"><path d="M${x+2} ${b-7}H${x+w-2}L${x+w+3} ${b+3}H${x-3}Z" fill="url(#ID-dw-steel)" stroke="#696d73" stroke-width=".5"/></g>
 <g class="bdw-symbol" aria-hidden="true"><circle cx="${x+w+7}" cy="${y+9}" r="3.3" fill="none" stroke="#5b9ad9" stroke-width=".9" stroke-dasharray="3 2"/></g><g class="bdw-lock" aria-hidden="true" fill="none" stroke="#8a9eaa" stroke-width=".8"><rect x="${x+w+5}" y="${y+20}" width="4" height="3" rx=".5"/><path d="M${x+w+5.8} ${y+20}v-1.5a1.2 1.2 0 0 1 2.4 0v1.5"/></g>
 </g>`;
};

// Exact 60 cm integrated AEG/Electrolux units. Cabinet panel is furnished by the kitchen owner.
// The status plaque is a symbolic UI annotation outside the appliance, not a floor projection or physical control.
const ELUX_DISH = Object.freeze({
  aeg_fsk83828p: {pnc:"911434654",controls:"quickselect",mechanism:"comfortlift",floor:"beam",height:818},
  electrolux_eeg68600w: {pnc:"911434834",controls:"quickselect",mechanism:"standard",floor:"timebeam",height:818},
  electrolux_eeg88520w: {pnc:"911438465",controls:"quickselect",mechanism:"standard",floor:"timebeam",height:818},
  aeg_gi7210b2sn: {pnc:"911472038",controls:"smartselect",mechanism:"standard",floor:"light",height:815},
  aeg_gi8200a2tn: {pnc:"911473025",controls:"smartselect",mechanism:"standard",floor:"light",height:815},
  aeg_fse76738p: {pnc:"911434829",controls:"quickselect",mechanism:"standard",floor:"timebeam",height:818},
  electrolux_eem69410w: {pnc:"911434689",controls:"quickselect",mechanism:"standard",floor:"beam",height:818},
  electrolux_eeg69410w: {pnc:"911434682",controls:"quickselect",mechanism:"standard",floor:"beam",height:818},
  electrolux_kegb9300w: {pnc:"911434683",controls:"quickselect",mechanism:"standard",floor:"beam",height:818},
  aeg_fss96828p: {pnc:"911437406",controls:"quickselect",mechanism:"comfortlift",floor:"beam",height:818},
  aeg_fsk96838p: {pnc:"911437407",controls:"quickselect",mechanism:"comfortlift",floor:"timebeam",height:818},
  aeg_gi8210x2pn: {pnc:"911473024",controls:"smartselect",mechanism:"push2open",floor:"time_on_floor",height:815},
  aeg_gi8200x5tn: {pnc:"911474018",controls:"smartselect",mechanism:"comfortlift",floor:"time_on_floor",height:815},
});
const eluxDishModel = (c) => Object.hasOwn(ELUX_DISH, c?.model) ? ELUX_DISH[c.model] : null;
const eluxDishState = (c, entity) => {
  const word=String(entity?.state ?? "").trim().toLowerCase();
  if (!entity || word === "unavailable") return "unavailable";
  if (domainOf(c.entity) === "binary_sensor" && entity.attributes?.device_class === "running") return word === "on" ? "running" : word === "off" ? "idle" : "unknown";
  if (domainOf(c.entity) !== "sensor") return "unknown";
  const states = { running:"running",run:"running",idle:"idle",ready:"ready",ready_to_start:"ready",on:"idle",power_on:"idle",off:"off",power_off:"off",standby:"standby",paused:"paused",pause:"paused",delayed:"delayed",delay_start:"delayed",delayed_start:"delayed",scheduled:"delayed",finished:"finished",end_of_cycle:"finished",complete:"finished",error:"error",alarm:"error",fault:"error" };
  return Object.hasOwn(states,word) ? states[word] : "unknown";
};
const eluxDishPhase = (s) => { const phases={ prewash:"prewash",mainwash:"wash",wash:"wash",coldrinse:"rinse",hotrinse:"rinse",extrarinse:"rinse",rinse:"rinse",drying:"dry",ado_drying:"dry" },word=String(s?.state ?? "").trim().toLowerCase(); return Object.hasOwn(phases,word)?phases[word]:"unknown"; };
const eluxDishNumeric = (entity) => { const raw=String(entity?.state ?? "").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Number.isFinite(Number(raw))?Number(raw):null; };
const eluxDishView = (c) => {
 const m=eluxDishModel(c);if(!m)return "";
 // All are fully integrated; exact physical width/height are close, the customer-supplied furniture front has no OEM colour.
 const h=110*m.height/818;
 return `<defs>${DEFS}<linearGradient id="ID-eluxdwpanel" x2=".8" y2="1"><stop stop-color="#f4f0e9"/><stop offset=".55" stop-color="#e4e0d8"/><stop offset="1" stop-color="#d6d3cd"/></linearGradient></defs>
 <g class="elux-dish" data-model="${c.model}" data-pnc="${m.pnc}" data-view="front" data-installation="integrated" data-finish="cabinet-supplied" data-controls="${m.controls}" data-mechanism="${m.mechanism}" data-floor="${m.floor}">
 <ellipse cx="60" cy="121" rx="44" ry="3" fill="url(#ID-shadow)"/><rect x="20" y="9" width="80" height="${h}" rx="1.2" fill="#62646a"/>
 <rect x="20" y="9" width="80" height="${h-9}" rx=".4" fill="url(#ID-eluxdwpanel)" stroke="#a5a29e" stroke-width=".5"/>
 <path d="M21 10h78" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/><path d="M21 ${h-1}h78" stroke="#aba7a0" stroke-width=".45"/><rect x="20" y="${h}" width="80" height="9" fill="#bab5ad"/>
 <g class="elux-dw-status-ui"><rect x="15" y="126" width="90" height="11" rx="4" fill="#172b39"/>
 <circle class="elux-dw-cycle" cx="23" cy="131.5" r="2.2" fill="#8398a8"/>
 <text x="60" y="131.9" class="lcd elux-dw-lcd" font-size="4.8" text-anchor="middle" dominant-baseline="central" fill="#f2f4f5"></text>
 <text x="89" y="131.9" class="elux-dw-salt" font-size="3.6" text-anchor="middle" dominant-baseline="central" fill="#ffc36b" opacity="0">S!</text><text x="98" y="131.9" class="elux-dw-rinse" font-size="3.6" text-anchor="middle" dominant-baseline="central" fill="#ffc36b" opacity="0">R!</text>
 <g class="elux-dw-door" opacity="0" fill="none" stroke="#ffc36b" stroke-width=".7"><rect x="29" y="128.5" width="4.5" height="5.5"/><path d="M29 128.5l-2 1v5l2-.5"/></g>
 </g></g>`;
};

/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */

// Exact fully integrated Haier dishwashers: user cabinetry, hidden model-specific controls.
const HON_DISH=Object.freeze({haier_xib_3b2sfs_80:{panel:"silver",w:598,h:820},haier_xib_6b2d3fb:{panel:"black",w:598,h:820},hoover_hdpn_4s603pw_e:{panel:"ring",finish:"white",w:600,h:850,brand:"Hoover",badge:true},hoover_hfb_5b2d3fw:{panel:"ring",finish:"white",w:598,h:850,brand:"Hoover"},hoover_hfb_6b2s3fx:{panel:"touch_ring",finish:"stainless_steel",w:598,h:850,brand:"Hoover"},candy_cf_3c7l0x:{panel:"oval",finish:"stainless_steel",w:597,h:850,brand:"Candy"}});
const honDishModel=c=>Object.hasOwn(HON_DISH,c?.model)?HON_DISH[c.model]:null;
// Freestanding OEM fronts; the separate external status badge is symbolic, not an OEM LCD.
const honDishFree=(c,m)=>{
 const h=117,w=h*m.w/m.h,x=60-w/2,y=5,t=17,white=m.finish==="white",fill=white?"url(#ID-hondwwhite)":"url(#ID-hondwsteel)",ring=m.panel!=="oval",touch=m.panel==="touch_ring",handleW=m.panel==="oval"?w*.72:m.badge?w*.40:w*.38;
 return `<defs>${DEFS}<linearGradient id="ID-hondwwhite"><stop stop-color="#d7dad8"/><stop offset=".55" stop-color="#f4f5f3"/><stop offset="1" stop-color="#d8dad8"/></linearGradient><linearGradient id="ID-hondwsteel"><stop stop-color="#92989c"/><stop offset=".6" stop-color="#c7cbcd"/><stop offset="1" stop-color="#93999c"/></linearGradient></defs><g class="hon-dish" data-model="${c.model}" data-view="front" data-finish="${m.finish}" data-panel="${m.panel}" data-width="${m.w}" data-height="${m.h}" data-operation="unknown" data-phase="none" data-door="unmapped"><ellipse cx="60" cy="125" rx="48" ry="3" fill="url(#ID-shadow)"/><rect class="hon-dw-chassis" x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#666e74" stroke-width=".45" rx=".45"/><path d="M${x} ${y+3}h${w}M${x} ${y+t}h${w}M${x} ${y+h-12}h${w}" stroke="#555d62" stroke-width=".6"/><text x="${x+4}" y="${y+10}" font-size="2.7" fill="#41474a" font-weight="600">${m.brand}</text>${ring?`<rect x="43" y="${y+6}" width="34" height="11" fill="${touch?'#92979b':'#c5c8c6'}" opacity=".8"/><circle cx="60" cy="${y+10.8}" r="3.1" fill="none" stroke="#d38e79" stroke-width=".65"/><path d="M47 ${y+7}h26" stroke="#797e81" stroke-width=".5" stroke-dasharray="1 1.2"/>`:`<rect x="46" y="${y+8}" width="28" height="4.3" rx="2.1" fill="#24282a"/><path d="M48 ${y+10}h24" stroke="#a0a6a6" stroke-width=".5" stroke-dasharray="1 1.7"/>`}<rect x="${60-handleW/2}" y="${y+t+.5}" width="${handleW}" height="${m.panel==='oval'?4:3.5}" rx=".5" fill="${white?'#85898b':'#22262a'}"/>${m.badge?`<circle cx="60" cy="${y+t+10}" r="2.9" fill="#626768"/><text x="60" y="${y+t+11}" text-anchor="middle" font-size="2.8" fill="#fff">H</text>`:m.panel==="oval"?`<text x="60" y="${y+t+9}" text-anchor="middle" font-size="2.6" fill="#51575b">Candy</text>`:""}<path d="M${x+5} ${y+h}h3m${w-16} 0h3" stroke="#333638" stroke-width="1.2"/><g class="hon-dish-badge" transform="translate(60 127)"><rect x="-20" y="0" width="40" height="10" rx="2" fill="#15191e" stroke="#6d757c" stroke-width=".5"/><circle class="hon-dish-dot" cx="-15" cy="5" r="1.6" fill="#687178"/><g transform="translate(0 5) scale(.5)"><text class="lcd" text-anchor="middle" dominant-baseline="central" fill="#e0e6eb">--</text></g><path class="hon-dish-door" d="M13 2v6h3v-6z" fill="none" stroke="#ffcf89" stroke-width=".6" opacity="0"/></g></g>`;
};
const honDishView=(c,m)=>m.finish?honDishFree(c,m):`<defs>${DEFS}<linearGradient id="ID-hondwcab" x2="1" y2="1"><stop stop-color="#cbc3b7"/><stop offset="1" stop-color="#a8a094"/></linearGradient></defs><g class="hon-dish" data-model="${c.model}" data-view="front" data-finish="customer_cabinet" data-hidden-panel="${m.panel}" data-operation="unknown" data-phase="none" data-door="unmapped"><ellipse cx="60" cy="134" rx="47" ry="4" fill="url(#ID-shadow)"/><rect x="13" y="9" width="94" height="123" rx=".4" fill="#333638"/><rect x="14.2" y="10" width="91.6" height="115" rx=".4" fill="url(#ID-hondwcab)" stroke="#a1998e" stroke-width=".5"/><path d="M15 13h90" stroke="#e6e0d8" stroke-width=".7"/><rect x="17" y="127" width="86" height="4" fill="#3d3a36"/><g class="hon-dish-badge" transform="translate(91 115)"><rect x="-20" y="0" width="34" height="11" rx="2" fill="#15191e" stroke="#6d757c" stroke-width=".5"/><circle class="hon-dish-dot" cx="-16" cy="5.5" r="1.6" fill="#687178"/><g transform="translate(-3 5.5) scale(.5)"><text class="lcd" text-anchor="middle" dominant-baseline="central" fill="#e0e6eb">--</text></g><path class="hon-dish-door" d="M7 2v7h3v-7z" fill="none" stroke="#ffcf89" stroke-width=".6" opacity="0"/></g></g>`;
const honDishState=(id,e)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="sensor"?"unknown":new Map([["ready","ready"],["running","running"],["pause","paused"],["scheduled","delayed"],["error","error"],["test","test"],["ending","ending"],["off","off"]]).get(String(e.state).trim().toLowerCase())||"unknown";
const honDishPhase=(id,e)=>domainOf(id)==="sensor"&&e?new Map([["prewash","prewash"],["washing","wash"],["rinse","rinse"],["hot_rinse","rinse"],["drying","dry"]]).get(String(e.state).trim().toLowerCase())||"unknown":"unknown";
/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */

// Miele G7000 exact OEM material identities. Panel-ready products have customer cabinetry,
// not an exposed OEM steel/black door. The separated report badge is not a physical display.
const MIELE_DW=Object.freeze({
 miele_g7410_sc_bw:{label:"Miele G 7410 SC AutoDos · Brilliant White",material:11870240,w:598,h:845,finish:"brilliant_white",panel:"white_fascia",front:"freestanding",handle:"recess"},
 miele_g7410_sc_clst:{label:"Miele G 7410 SC AutoDos · CleanSteel",material:11870250,w:598,h:845,finish:"cleansteel",panel:"black_fascia",front:"freestanding",handle:"recess"},
 miele_g7196_scvi_sf:{label:"Miele G 7196 SCVi SF AutoDos · Clean Touch Steel",material:12496710,w:598,h:855,finish:"clean_touch_steel",panel:"hidden_steel",front:"prefinished",handle:"pureline"},
 miele_g7596_scvi:{label:"Miele G 7596 SCVi · Panel-ready",material:11388280,w:598,h:855,finish:"customer_cabinet",panel:"hidden_black",front:"panel_ready",handle:"none"},
 miele_g7771_scvi_gala:{label:"Miele G 7771 SCVi AD 125 Gala Ed. · Panel-ready",material:12472510,w:598,h:805,finish:"customer_cabinet",panel:"hidden_obsidian",front:"panel_ready",handle:"cabinet"},
 miele_g7695_scvi_xxl:{label:"Miele G 7695 SCVi XXL AutoDos K2O · Panel-ready",material:11886930,w:598,h:845,finish:"customer_cabinet",panel:"hidden_cleansteel_obsidian",front:"panel_ready",handle:"none"},
 miele_g7966_scvi_xxl:{label:"Miele G 7966 SCVi XXL AutoDos · Panel-ready",material:11388300,w:598,h:855,finish:"customer_cabinet",panel:"hidden_mtouch",front:"panel_ready",handle:"none"},
 miele_g7658_scvi_xxl:{label:"Miele G 7658 SCVi XXL AutoDos · Panel-ready",material:12912190,w:598,h:845,finish:"customer_cabinet",panel:"hidden_obsidian",front:"panel_ready",handle:"cabinet"}
});
const mieleDwModel=c=>Object.hasOwn(MIELE_DW,c?.model)?MIELE_DW[c.model]:null;
const mieleDwState=(id,e)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="sensor"||e.attributes?.device_class!=="enum"?"unknown":String(e.state)==="not_connected"?"unavailable":["off","on","programmed","waiting_to_start","in_use","pause","program_ended","failure","program_interrupted","idle","rinse_hold","service","autocleaning"].includes(String(e.state))?String(e.state):"unknown";
const mieleDwEnum=(id,e)=>domainOf(id)==="sensor"&&e?.attributes?.device_class==="enum"?String(e.state):"unknown";
const mieleDwBinary=(id,e,cls)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="binary_sensor"||e.attributes?.device_class!==cls?"unknown":["on","off"].includes(e.state)?e.state:"unknown";
const mieleDwView=(c,m)=>{
 const h=117,w=h*m.w/m.h,x=60-w/2,y=5,cab=m.front==="panel_ready",white=m.finish==="brilliant_white",fill=cab?"url(#ID-miel-cab)":white?"url(#ID-miel-white)":"url(#ID-miel-steel)",free=m.front==="freestanding";
 const fascia=free?`<rect x="${x+1}" y="${y+4}" width="${w-2}" height="17" fill="${fill}"/><rect x="${x+7}" y="${y+9}" width="${w-14}" height="9" rx=".45" fill="${white?'#d3d6d3':'#252829'}" stroke="#747a7f" stroke-width=".35"/><rect x="52" y="${y+10.5}" width="16" height="5.6" fill="#171b20"/><path d="M${x+10} ${y+13}h18M${60+11} ${y+13}h18" stroke="${white?'#8d9394':'#a5a9a9'}" stroke-width=".65" stroke-dasharray="1.1 2"/><text x="${x+w-12}" y="${y+19.5}" fill="#565c62" font-size="2.6" text-anchor="middle">Miele</text><path d="M${x+9} ${y+6}h${w-18}" stroke="#757b80" stroke-width="1.5"/><path d="M${x} ${y+22}h${w}" stroke="#6d7276" stroke-width=".5"/>`:"";
 const handle=m.handle==="pureline"?`<rect x="${x+4}" y="${y+11}" width="${w-8}" height="5.4" rx=".4" fill="url(#ID-miel-steel)" stroke="#6c7278" stroke-width=".45"/><path d="M${x+4} ${y+15.7}h${w-8}" stroke="#70767b" stroke-width=".75"/>`:m.handle==="cabinet"?`<path d="M${x+14} ${y+12}v5h${w-28}v-5" fill="none" stroke="#808589" stroke-width="2.8" stroke-linejoin="round"/>`:"";
 return `<defs>${DEFS}<linearGradient id="ID-miel-white"><stop stop-color="#d7d9d7"/><stop offset=".55" stop-color="#f5f6f4"/><stop offset="1" stop-color="#dfe1df"/></linearGradient><linearGradient id="ID-miel-steel"><stop stop-color="#90969a"/><stop offset=".62" stop-color="#d2d5d5"/><stop offset="1" stop-color="#969da0"/></linearGradient><linearGradient id="ID-miel-cab"><stop stop-color="#bdb7ad"/><stop offset=".55" stop-color="#d0c8bd"/><stop offset="1" stop-color="#b8b1a6"/></linearGradient></defs><g class="miele-dw" data-model="${c.model}" data-material="${m.material}" data-view="front" data-finish="${m.finish}" data-panel="${m.panel}" data-front="${m.front}" data-handle="${m.handle}" data-width="${m.w}" data-height="${m.h}" data-operation="unmapped" data-phase="none" data-door="unmapped" data-fault="false"><ellipse cx="60" cy="124" rx="47" ry="3.5" fill="url(#ID-shadow)"/><rect class="miele-dw-chassis" x="${x}" y="${y}" width="${w}" height="${h}" rx=".3" fill="${fill}" stroke="#686e70" stroke-width=".45"/><rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-10}" rx=".4" fill="${fill}" stroke="#a0a19e" stroke-width=".4"/>${free?`<path d="M${x} ${y+3}h${w}" stroke="#878d91" stroke-width=".8"/>`:""}${fascia}${handle}<rect x="${x}" y="${y+h-10}" width="${w}" height="10" fill="${cab?'#605a54':m.front==='prefinished'?'#20242a':fill}"/><path d="M${x} ${y+h-10}h${w}" stroke="#53595e" stroke-width=".65"/><g class="miele-dw-badge" transform="translate(60 126)"><rect x="-20" y="0" width="40" height="11" rx="2" fill="#15191e" stroke="#6e777c" stroke-width=".5"/><circle class="miele-dw-dot" cx="-15" cy="5.5" r="1.6" fill="#777d82"/><g transform="translate(1 5.5) scale(.52)"><text class="lcd" text-anchor="middle" dominant-baseline="central" fill="#e0e6eb">--</text></g><path class="miele-dw-door" d="M13 2.5v6h3v-6z" fill="none" stroke="#ffcf89" stroke-width=".7" opacity="0"/></g></g>`;
};
/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */

const SIEMENS_DISHWASHERS = Object.freeze({
 siemens_sn95ex12cg:["SN95EX12CG",815,598,"built","cabinet","dark"],
 siemens_sn95zx62cg:["SN95ZX62CG",815,598,"built","cabinet","dark"],
 siemens_sn97t801ce:["SN97T801CE",815,598,"built","cabinet","premium"],
 siemens_sn97tx02ce:["SN97TX02CE",815,598,"built","cabinet","premium"],
 siemens_sn61hx02tg:["SN61HX02TG",815,598,"built","cabinet","entry"],
 siemens_sn61ix00tg:["SN61IX00TG",815,598,"built","cabinet","entry"],
 siemens_sr93ex25mg:["SR93EX25MG",815,448,"built","cabinet","silver"],
 siemens_sx97t801ce:["SX97T801CE",865,598,"built","cabinet","premium"],
 siemens_sn95yx02cg:["SN95YX02CG",815,598,"built","cabinet","dark"],
 siemens_sn73hx03vg:["SN73HX03VG",815,598,"built","cabinet","silver"],
 siemens_sn61hx00kg:["SN61HX00KG",815,598,"built","cabinet","entry"],
 siemens_sx73hx03vg:["SX73HX03VG",865,598,"built","cabinet","silver"],
 siemens_sn27ti02ce:["SN27TI02CE",845,600,"free","steel","center"],
 siemens_sn25ei13ce:["SN25EI13CE",845,600,"free","steel","strip"],
 siemens_sn25ew13ce:["SN25EW13CE",845,600,"free","white","strip"],
 siemens_sn25ec13ce:["SN25EC13CE",845,600,"free","darksteel","strip"],
});
const siemensDwModel=c=>Object.hasOwn(SIEMENS_DISHWASHERS,c?.model)?SIEMENS_DISHWASHERS[c.model]:null;
const siemensDwFront=c=>{
 const [sku,hh,ww,form,finish,panel]=siemensDwModel(c),built=form==="built",h=hh*120/845,w=ww*120/845,x=60-w/2,b=130,y=b-h,doorY=built?y+1:y+4,doorH=b-doorY-11,plinth=b-10;
 const material=built?({white:"white",black:"darksteel",stainless:"steel",inox:"steel",black_steel:"darksteel"}[c.finish]||"cabinet"):finish;
 const controls=(cy,hidden=false)=>{
  const dark=panel!=="silver",wide=panel!=="center",px=wide?x+3:60-w*.15,pw=wide?w-6:w*.3,ph=hidden?5.4:panel==="center"?10.5:6.7,dy=cy+ph/2-1.5;
  return `<g class="${hidden?"sdw-hidden-control":"sdw-free-control"}"><rect x="${px}" y="${cy}" width="${pw}" height="${ph}" rx=".35" fill="${dark?"#22262b":"#aeb3b8"}" stroke="#62676d" stroke-width=".35"/><rect x="${60-5}" y="${cy+.65}" width="10" height="${ph-1.3}" rx=".35" fill="#11161b"/> ${wide?Array.from({length:12},(_,i)=>{const xx=px+2+i*(pw-4)/11;return Math.abs(xx-60)<6?"":`<path d="M${xx} ${dy}v1.1" stroke="${dark?"#666d73":"#5c6269"}" stroke-width=".45" stroke-linecap="round"/>`;}).join(""):""}</g>`;
 };
 const rack=(r)=>`<g fill="none" stroke="#aeb6be" stroke-width=".65"><rect x="${x+7}" y="${r-10}" width="${w-14}" height="12" rx=".8"/><path d="M${x+7} ${r-1}h${w-14}M${x+7} ${r+2}h${w-14}"/>${Array.from({length:Math.floor(w/6)},(_,i)=>`<path d="M${x+8+i*(w-16)/(Math.floor(w/6)-1)} ${r-8}v8"/>`).join("")}</g>`;
 return `<defs>${DEFS}<linearGradient id="ID-sdw-steel" x1="0" y1="0" x2="1" y2=".12"><stop stop-color="#7d8184"/><stop offset=".22" stop-color="#b7bbbd"/><stop offset=".51" stop-color="#d3d5d5"/><stop offset=".84" stop-color="#a5a9ac"/><stop offset="1" stop-color="#777a7e"/></linearGradient><linearGradient id="ID-sdw-darksteel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#222629"/><stop offset=".54" stop-color="#535658"/><stop offset="1" stop-color="#202427"/></linearGradient><linearGradient id="ID-sdw-white" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#d6d9da"/><stop offset=".5" stop-color="#f7f7f5"/><stop offset="1" stop-color="#d3d5d6"/></linearGradient><linearGradient id="ID-sdw-cabinet" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#d9d7d1"/><stop offset=".5" stop-color="#efede6"/><stop offset="1" stop-color="#d4d2cc"/></linearGradient><linearGradient id="ID-sdw-tub" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#656a70"/><stop offset="1" stop-color="#353a42"/></linearGradient></defs>
 <g class="siemens-dw" data-model="${sku}" data-view="front" data-installation="${form}" data-finish="${finish}" data-panel="${panel}" data-width="${ww}" data-height="${hh}" role="img" aria-label="Siemens ${sku}">
 <ellipse cx="60" cy="134" rx="${w*.55}" ry="3" fill="url(#ID-shadow)"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".7" fill="url(#ID-sdw-steel)" stroke="#3d4246" stroke-width=".5"/>
 <rect x="${x+3}" y="${doorY+1}" width="${w-6}" height="${doorH-1}" rx="1.7" fill="url(#ID-sdw-tub)" stroke="#949ca5" stroke-width=".7"/>
 <g class="sdw-racks">${rack(doorY+26)}${rack(doorY+57)}${rack(plinth-13)}</g>
 <g class="sdw-door" style="transform-origin:60px ${plinth}px"><rect x="${x+1}" y="${doorY}" width="${w-2}" height="${doorH}" rx=".45" fill="url(#ID-sdw-${material})" stroke="#6d7073" stroke-width=".4"/><path d="M${x+2} ${doorY+1}h${w-4}" stroke="#fff" stroke-opacity=".35" stroke-width=".45"/>
 ${built?"":controls(doorY+1)+`<rect x="${60-w*.135}" y="${doorY+(panel==="center"?8.6:8.0)}" width="${w*.27}" height="4.1" rx=".65" fill="#353a3e" stroke="#777c80" stroke-width=".25"/><path d="M${60-w*.12} ${doorY+(panel==="center"?9:8.4)}h${w*.24}" stroke="#c9cbcb" stroke-width=".6"/>`}
 ${built?"":`<text x="${x+w-2.8}" y="${doorY+14}" text-anchor="end" font-size="2.1" font-weight="700" fill="${finish==="darksteel"?"#d1d3d4":"#5a5d5f"}">SIEMENS</text>`}</g>
 <rect x="${x+1}" y="${plinth+.3}" width="${w-2}" height="9" rx=".4" fill="${built?"#32363a":`url(#ID-sdw-${material})`}"/>
 <path d="M${x+1} ${plinth}h${w-2}" stroke="#13171b" stroke-width="1.4"/>
 <g class="sdw-open-top"><path d="M${x+3} ${plinth-1}h${w-6}l2.5 10h-${w-1}Z" fill="url(#ID-sdw-steel)" stroke="#71777d" stroke-width=".45"/>${built?controls(plinth+1,true):""}</g>
 <g class="sdw-cycle" aria-hidden="true" transform="translate(${x+w+9} ${y+9})"><circle r="3.4" fill="none" stroke="var(--ac-hi,#5b9ad9)" stroke-width="1.15" stroke-dasharray="3 2"/></g>
 <g class="sdw-lock" aria-hidden="true" fill="none" stroke="#8a9eaa" stroke-width=".8" transform="translate(${x+w+9} ${y+21})"><rect x="-2" y="0" width="4" height="3" rx=".5"/><path d="M-1.2 0v-1.5a1.2 1.2 0 0 1 2.4 0v1.5"/></g>
 </g>`;
};

const honFridgeBinary=(id,e,dc)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="binary_sensor"||e.attributes?.device_class!==dc?"unknown":e.state==="on"?"on":e.state==="off"?"off":"unknown";
// Exact Gaggenau UK Home Connect SKUs, each verified against its model-specific en-GB OEM specification.
// The finish is attached to the SKU, not a free colour that might never exist. Shared fronts are deliberate
// only where the specification photos have the same visible geometry.
const GAG_MODELS = Object.fromEntries([
  ["DF261101", "dishwasher", 200, "integrated", "panel", "", "handle"],
  ["DF270101F", "dishwasher", 200, "integrated", "panel", "", "handleless"],
  ["DF271101", "dishwasher", 200, "integrated", "panel", "", "handleless"],
  ["DF480101", "dishwasher", 400, "integrated", "panel", "", "handleless"],
  ["DF480101F", "dishwasher", 400, "integrated", "panel", "", "handleless"],
  ["DF481101", "dishwasher", 400, "integrated", "panel", "", "handleless"],
  ["DF481101F", "dishwasher", 400, "integrated", "panel", "", "handleless"],
 ].map(([sku, kind, series, size, finish, hinge, layout]) =>
  ["gaggenau_" + sku.toLowerCase(), { sku, kind, series, size, finish, hinge, layout }]));
const gagModel = (kind, c) => {
  const key = String(kind === "coffee_maker" ? c?.style : c?.model).toLowerCase();
  return Object.hasOwn(GAG_MODELS, key) && GAG_MODELS[key].kind === kind ? GAG_MODELS[key] : null;
};
const GAG_FIELDS = ["gaggenau_connectivity", "gaggenau_local_control", "gaggenau_door", "gaggenau_progress", "gaggenau_finish_time", "gaggenau_temperature", "gaggenau_target"];
const gagFields = kind => GAG_FIELDS.filter(k => k === "gaggenau_connectivity" ||
  (kind === "hob" ? k === "gaggenau_local_control" : ["gaggenau_progress", "gaggenau_finish_time"].includes(k) ||
  (["oven","dishwasher"].includes(kind) && k === "gaggenau_door") ||
  (kind === "oven" && ["gaggenau_temperature","gaggenau_target"].includes(k))));
const gagDomains = k => ["gaggenau_connectivity","gaggenau_local_control"].includes(k) ? ["binary_sensor"] :
  k === "gaggenau_target" ? ["number","sensor"] : ["sensor"];
const gagOptions = kind => Object.entries(GAG_MODELS).filter(([, m]) => m.kind === kind).map(([value, m]) => ({
  value, label: "Gaggenau " + m.sku + " · " + m.series + " · " +
    ({anthracite:"Anthracite",metallic:"Metallic",silver:"Silver",steel:"Stainless steel-backed glass",steel_frame:"Stainless frame",black_glass:"Black glass",panel:"Integrated (cabinet panel)"})[m.finish] +
    (m.hinge ? " · " + m.hinge + " hinge" : kind === "hob" ? " · " + m.size + " cm" : "")
}));
const gagConfig = (kind, c) => {
  const fields = gagFields(kind);
  const keep = ["type","model","style","name","labels","state_labels","icons","language","entity",...fields,
    "show_door_alert","layout","transparent","illustration_size","illustration_only","illustration_background","illustration_transparent","illustration_position","tiles_position",
    "tile_background","tile_color","tile_transparent","tile_order","tile_sort","tile_size","title_size","title_bold","title_layout",
    "text_color","label_color","show_tiles","show_state","animations","color","vertical_align","grid_options"];
  const cfg = Object.fromEntries(keep.filter(k => k in c).map(k => [k,c[k]]));
  if (kind === "hob") delete cfg.entity;
  for (const k of ["entity",...fields]) {
    const id = cfg[k];
    if (typeof id !== "string" || !gagDomains(k).some(d=>new RegExp("^"+d+"\\.[a-z0-9_]+$").test(id))) delete cfg[k];
  }
  return cfg;
};



/* Original, source-verified Gaggenau UK Home Connect fronts. The small stroke below the
   portrait represents reported operation/local-control state only, not a real status lamp.
   Physical glass/control panel stays neutral; no implied fan, heat, steam or coffee flow. */
const gagDefs = m => {
  const pal = ({
    anthracite: ["#11161a","#4e565d","#20272c"], metallic:["#5b6368","#c2c6c8","#737b7f"],
    silver:["#abb0b3","#f1f3f3","#b8bec1"], steel:["#70777d","#e9ecec","#9ca3a6"],
    black_glass:["#191e24","#393d43","#080d13"], steel_frame:["#191e24","#373d43","#070b12"],
    panel:["#a1a6a9","#e1e2de","#aab0b3"],
  })[m.finish];
  return `<defs>${DEFS}
  <linearGradient id="ID-gg-sur" x2="1" y2=".12"><stop stop-color="${pal[0]}"/><stop offset=".16" stop-color="${pal[1]}"/><stop offset=".67" stop-color="${pal[1]}"/><stop offset="1" stop-color="${pal[2]}"/></linearGradient>
  <linearGradient id="ID-gg-steel"><stop stop-color="#5b6268"/><stop offset=".12" stop-color="#eef0ee"/><stop offset=".45" stop-color="#a9b0b4"/><stop offset=".78" stop-color="#edf0f0"/><stop offset="1" stop-color="#60686d"/></linearGradient>
  <linearGradient id="ID-gg-glass" x2=".9" y2="1"><stop stop-color="#13171c"/><stop offset=".5" stop-color="#262d34"/><stop offset=".51" stop-color="#393f45"/><stop offset="1" stop-color="#11181c"/></linearGradient>
  <linearGradient id="ID-gg-steam" x2="1" y2=".2"><stop stop-color="#636d72"/><stop offset=".45" stop-color="#aeb6ba"/><stop offset="1" stop-color="#515c65"/></linearGradient>
  <linearGradient id="ID-gg-dark" x2="0" y2="1"><stop stop-color="#343a3f"/><stop offset="1" stop-color="#14171a"/></linearGradient>
  <radialGradient id="ID-gg-knob"><stop stop-color="#f3f5f5"/><stop offset=".7" stop-color="#b4b9bc"/><stop offset=".84" stop-color="#f0f1ef"/><stop offset="1" stop-color="#62686d"/></radialGradient>
  </defs>`;
};
const gagPanel=(top=14)=>`<g transform="translate(0 ${top})">
  <rect x="46" y="0" width="28" height="26" rx=".3" fill="#252a2f" stroke="#5f666a" stroke-width=".65"/>
  <rect x="50" y="3.5" width="20" height="10.5" rx=".5" fill="#14191e" stroke="#515a5e" stroke-width=".5"/>
  <path d="M52 5.1h16" stroke="#6e777a" opacity=".35" stroke-width=".45"/>
  <circle cx="52" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  <circle cx="68" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  </g>`;
const gagDishwasher = m => `${gagDefs(m)}<g class="gaggenau-front gg-dishwasher" data-gg-sku="${m.sku}" data-gg-finish="panel" data-gg-size="integrated">
  <ellipse cx="60" cy="130" rx="45" ry="3" fill="#22282e" opacity=".2"/>
  <rect x="18" y="12" width="84" height="114" rx="1" fill="url(#ID-gg-steel)" stroke="#667076" stroke-width=".7"/>
  <g class="gg-dw-shut"><rect x="20" y="15" width="80" height="108" rx=".7" fill="url(#ID-gg-sur)" stroke="#969d9f" stroke-width=".6"/>
  ${m.layout==="handle"?`<rect x="30" y="23" width="60" height="3.4" rx="1.1" fill="url(#ID-gg-steel)" stroke="#6c7376" stroke-width=".45"/>`:""}<path d="M20 121H100" stroke="#5e656a" opacity=".43" stroke-width=".65"/></g>
  <g class="gg-dw-open">
   <rect x="22" y="16" width="76" height="82" rx="3" fill="url(#ID-gg-dark)" stroke="#888e91" stroke-width="1.3"/>
   <rect x="25" y="19" width="70" height="75" rx="2" fill="url(#ID-gg-steel)" opacity=".68"/>
   <path d="M29 22v70m62-70v70M32 23l4 5v61M88 23l-4 5v61" fill="none" stroke="#f1f2f1" stroke-opacity=".5" stroke-width="1"/>
   <path d="M32 26H88L92 30H28Z" fill="url(#ID-gg-steel)" stroke="#566168" stroke-width=".55"/>
   <path d="M30 30H90v8H30z" fill="#3c444a" stroke="#858c8e" stroke-width=".6"/>
   ${Array.from({length:18},(_,n)=>`<path d="M${31+n*3.35} 31v6" stroke="#b1b8bc" stroke-width=".48"/>`).join("")}
   <path d="M30 34H90" stroke="#d0d6d8" stroke-width=".55"/>
   ${[47,73].map((v,i)=>`<path d="M31 ${v-5}h58l4 6H27Z" fill="#4d585e" stroke="#a2a9ac" stroke-width=".5"/>
    <path d="M27 ${v+1}h66v${i?15:12}H27Z" fill="#1f282d" stroke="#92999f" stroke-width=".7"/>
    ${Array.from({length:16},(_,n)=>`<path d="M${29+n*4.1} ${v+2}v${i?12:9}m0 -8l2 2" stroke="#aeb5b8" stroke-width=".6" fill="none"/>`).join("")}
    <path d="M27 ${v+6}H93M27 ${v+(i?13:10)}H93" stroke="#949fa4" stroke-width=".75"/>
    <rect x="51" y="${v+3}" width="18" height="2.5" rx=".8" fill="#8b959b" stroke="#414a50" stroke-width=".45"/>`).join("")}
   <path d="M23 99H97L106 123H14Z" fill="url(#ID-gg-steel)" stroke="#5e676e" stroke-width=".65"/>
   <path d="M31 102H89L97 117H23Z" fill="#555f65" stroke="#b4bdc0" stroke-width=".6"/>
   <rect x="68" y="108" width="10" height="6" rx="1" fill="#737f85" stroke="#d0d4d5" stroke-width=".6"/>
   <path d="M18 119H102v5H18z" fill="url(#ID-gg-dark)"/><rect x="48" y="120" width="24" height="3" fill="#151a1e" />
   ${Array.from({length:8},(_,n)=>`<circle cx="${24+n*2.8}" cy="121.3" r=".55" fill="#aeb8bb"/><circle cx="${76+n*2.8}" cy="121.3" r=".55" fill="#aeb8bb"/>`).join("")}
  </g>
  <path class="gg-phase" d="M25 137h70"/>
  </g>`;

const categoryDishModel = c => bekoProfile("dishwasher",c) || (NEFF_DW.has(c?.model) || bshDishProfile(c?.model)) || Object.hasOwn(BOSCH_DISHWASHERS,c?.model) || siemensDwModel(c) || eluxDishModel(c) || honDishModel(c) || mieleDwModel(c) || gagModel("dishwasher",c);
const CATEGORY_DW_BASE = SVG.dishwasher;
SVG.dishwasher = c => Object.hasOwn(BOSCH_DISHWASHERS,c?.model) ? boschDishwasher(c.model) : siemensDwModel(c) ? siemensDwFront(c) : eluxDishModel(c) ? eluxDishView(c) : honDishModel(c) ? honDishView(c,honDishModel(c)) : mieleDwModel(c) ? mieleDwView(c,mieleDwModel(c)) : gagModel("dishwasher",c) ? gagDishwasher(gagModel("dishwasher",c)) : CATEGORY_DW_BASE(c);
