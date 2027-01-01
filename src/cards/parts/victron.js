  // Victron energy-component fronts (manual selection); exact OEM sources and HA topic scopes in docs/victron-components-scope.md.
  const VIC_T = /*@i18n victron*/{};
  const VIC_MODELS = Object.freeze(Object.fromEntries([
    ['cerbo','Cerbo GX','gx','cerbo',154,48,''],
    ['cerbo_mk2','Cerbo GX MK2','gx','cerbo',154,48,'MK2'],
    ['ekrano','Ekrano GX','gx','ekrano',187,124,''],
    ['multi_12_2k','MultiPlus 12/2000/80-32 230V','vebus','multi',236,506,'12 | 2000 | 80'],
    ['multi_48_2k','MultiPlus 48/2000/25-32 230V','vebus','multi',236,506,'48 | 2000 | 25'],
    ['mpii_12_3k','MultiPlus-II 12/3000/120-32 230V','vebus','mpii',275,546,'12 | 3000 | 120'],
    ['mpii_24_3k','MultiPlus-II 24/3000/70-32 230V','vebus','mpii',268,499,'24 | 3000 | 70'],
    ['mpii_48_3k','MultiPlus-II 48/3000/35-32 230V','vebus','mpii',268,499,'48 | 3000 | 35'],
    ['mpii_24_5k','MultiPlus-II 24/5000/120-50 230V','vebus','mpii',330,607,'24 | 5000 | 120'],
    ['mpii_48_5k','MultiPlus-II 48/5000/70-50 230V','vebus','mpii',320,565,'48 | 5000 | 70'],
    ['quattro_24_5k','Quattro 24/5000/120-100/100 230V','vebus','quattro',328,444,'24 | 5000 | 120'],
    ['quattroii_24_5k','Quattro-II 24/5000/120-50/50 230V','vebus','quattroii',329,607,'24 | 5000 | 120'],
    ['quattroii_48_5k','Quattro-II 48/5000/70-50/50 230V','vebus','quattroii',320,565,'48 | 5000 | 70'],
    ...[[75,10,113,100],[75,15,113,100],[100,15,113,100],[100,20,131,100],[100,30,186,130],[100,50,186,130]].flatMap(([vol,amp,w,h])=>['ss','bs'].map(brand=>[brand+'_'+vol+'_'+amp,(brand==='ss'?'SmartSolar':'BlueSolar')+' MPPT '+vol+'/'+amp+(brand==='bs'&&vol===100&&amp===20?' 48V':''),'solar',amp<=20?'mpptsmall':'mpptmid',w,h,vol+' | '+amp])),
    ['ss_150_70_tr','SmartSolar MPPT 150/70-Tr VE.Can','solar','mpptlarge',250,185,'150 | 70'],
    ['ss_150_100_tr','SmartSolar MPPT 150/100-Tr VE.Can','solar','mpptlarge',295,216,'150 | 100'],
    ['ss_250_70_tr','SmartSolar MPPT 250/70-Tr VE.Can','solar','mpptlarge',250,185,'250 | 70'],
    ['ss_250_100_tr','SmartSolar MPPT 250/100-Tr VE.Can','solar','mpptlarge',295,216,'250 | 100'],
    ...[[300,120,44],[500,120,46],[1000,168,68],[2000,168,68]].flatMap(([amp,w,h])=>[false,true].map(ip=>['shunt_'+amp+(ip?'_ip65':''),'SmartShunt '+amp+'A / 50mV'+(ip?' IP65':' (IP21)'),'monitor',ip?'shuntip':'shunt',w,h,String(amp)])),
    ['bmv_black','BMV-712 Smart Black','monitor','bmv',63,63,'black'],
    ['bmv_grey','BMV-712 Smart Grey','monitor','bmv',63,63,'grey'],
    ['rs_solar','Inverter RS 48/6000 230V Smart Solar','rs','rs',440,425,'48 | 6000']
  ].map(([id,name,group,shape,w,h,mark])=>['victron_'+id,{id,name:'Victron '+name,group,shape,w,h,mark}])));
  const vicModel=k=>Object.hasOwn(VIC_MODELS,k)?VIC_MODELS[k]:null;
  const VIC_FIELDS={
    gx:[['firmware','firmware'],['heartbeat','duration']],
    vebus:[['state','state'],['ac_input','power'],['ac_output','power'],['dc_power','power'],['dc_voltage','voltage'],['dc_current','current']],
    rs:[['state','state'],['ac_output','power'],['pv_power','power'],['pv_voltage','voltage']],
    solar:[['state','state'],['pv_power','power'],['pv_voltage','voltage'],['dc_voltage','voltage'],['dc_current','current'],['yield','energy']],
    monitor:[['soc','percent'],['dc_voltage','voltage'],['dc_current','current'],['dc_power','power']]
  };
  const VIC_STATE=new Set(['absorption','auto_equalize','battery_safe','blocked','bulk','discharging','dynamic_ess','equalize','external_control','fault','float','inverting','load_detect','low_power','off','passthrough','power_assist','power_supply','recharging','repeated_absorption','reverse_charging','reverse_charging_blocked','scheduled_recharging','starting_up','storage','sustain','sustain_alt','test']);
  const VIC_UNIT={power:{W:1,kW:1e3,MW:1e6},current:{A:1,mA:.001},voltage:{V:1,mV:.001,kV:1000},energy:{Wh:1,kWh:1e3,MWh:1e6},percent:{'%':1},duration:{s:1,min:60,h:3600,d:86400}};
  const VIC_DC={power:'power',current:'current',voltage:'voltage',energy:'energy',percent:'battery',duration:'duration',state:'enum'};
  const vicRead=(ha,id,type)=>{
    if(typeof id!=='string'||!id.startsWith('sensor.'))return null;
    const st=ha?.states?.[id],raw=String(st?.state??'').trim(),u=st?.attributes?.unit_of_measurement,dc=st?.attributes?.device_class;
    if(!st||!raw||/^(unknown|unavailable|none)$/i.test(raw)||dc&&VIC_DC[type]&&dc!==VIC_DC[type])return null;
    if(type==='firmware')return !u&&/^[vV]?\d[\d.a-zA-Z+_~\-]{0,35}$/.test(raw)?{value:raw}:null;
    if(type==='state')return !u&&VIC_STATE.has(raw.toLowerCase())?{value:raw.toLowerCase(),entity:st}:null;
    if(!Object.hasOwn(VIC_UNIT[type],u)||! /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return null;
    const v=Number(raw),n=v*VIC_UNIT[type][u];if(!Number.isFinite(n)||(type==='percent'&&(v<0||v>100))||(['voltage','duration','energy'].includes(type)&&v<0))return null;
    return {value:v,unit:u,normalized:n};
  };
  const vicConfig=(c)=>{const m=vicModel(c.model);if(!m)return c;const ks=new Set(['model','name','language','locale','animations','transparent','illustration_size','show_status','show_tiles',...VIC_FIELDS[m.group].map(([k])=>'entity_victron_'+k)]);return Object.fromEntries(Object.entries(c).filter(([k])=>ks.has(k)));};
  const VIC_CSS=`
:host{display:block;min-width:0}
[hidden]{display:none!important}
.victron-card{padding:12px;box-sizing:border-box;min-width:0;overflow:hidden;container-type:inline-size;color:var(--primary-text-color);font:13px system-ui,sans-serif}
.victron-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px}
.victron-title{font-size:14px;font-weight:600;overflow-wrap:anywhere;min-width:0;flex:1 1 130px}
.victron-badge{padding:3px 8px;border-radius:20px;background:rgba(127,127,127,.16);font-size:11px;overflow-wrap:anywhere;max-width:100%;text-transform:capitalize}
.victron-badge[data-state="fault"]{background:rgba(197,61,52,.2);color:var(--error-color,#c53d34)}
.victron-badge[data-state="bulk"],.victron-badge[data-state="inverting"],.victron-badge[data-state="float"],.victron-badge[data-state="absorption"]{background:rgba(34,145,195,.17);color:var(--primary-color,#177caa)}
.victron-art{width:min(100%,calc(280px * var(--illus-scale,1)));height:auto;display:block;margin:5px auto}
.victron-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(80px,100%),1fr));gap:5px}
.victron-tile{appearance:none;border:0;border-radius:10px;padding:7px;text-align:left;background:var(--secondary-background-color,rgba(127,127,127,.13));color:var(--primary-text-color);font:inherit;min-width:0;cursor:pointer}
.victron-tile:disabled{cursor:default}
.victron-tile span{display:block;overflow-wrap:anywhere;font-size:10px;color:var(--secondary-text-color);line-height:1.25}
.victron-tile b{display:block;overflow-wrap:anywhere;font-size:13px}
.victron-tile[data-known="false"] b{color:var(--secondary-text-color)}
.victron-soc{height:4px;background:rgba(127,127,127,.18);border-radius:3px;overflow:hidden;margin-top:5px}
.victron-soc i{display:block;height:100%;width:0;background:#2193c7;transition:width .4s}
.victron-glyph{opacity:0;transition:opacity .15s;transform-box:fill-box;transform-origin:center}
.victron-active .victron-glyph{opacity:1;animation:victron-pulse 1.8s ease-in-out infinite}
.victron-change{animation:victron-update .65s ease-out}
@keyframes victron-pulse{50%{opacity:.5;transform:scale(.93)}}
@keyframes victron-update{from{opacity:.5}to{opacity:1}}
.victron-card.noanim .victron-glyph,.victron-card.noanim .victron-change{animation:none;transition:none}
.victron-card.noanim .victron-soc i{transition:none}
.victron-card.transparent{background:none!important;box-shadow:none!important}
@media(prefers-reduced-motion:reduce){.victron-glyph,.victron-change{animation:none!important;transition:none!important}.victron-soc i{transition:none!important}}
@container(max-width:180px){.victron-card{padding:8px}.victron-title{font-size:12px}.victron-tile b{font-size:11px}.victron-tile{padding:5px}.victron-art{width:100%}}
  `;
  const vicArt=m=>{
    const sc=Math.min(241/m.w,165/m.h),w=m.w*sc,h=m.h*sc,x=(280-w)/2,y=(180-h)/2,sh=m.shape;
    const R=(a,b,c,d,r,fill,stroke='#174f6c')=>`<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".45"/>`;
    const text=(a,b,size,txt,fill='#ecf7ff',anchor='start',font='600')=>`<text x="${a}" y="${b}" font-size="${size}" font-weight="${font}" text-anchor="${anchor}" fill="${fill}">${txt}</text>`;
    const screen=(a,b,max,size,key,fill='#0d297c')=>`<text data-victron-screen="${key}" data-max="${max}" x="${a}" y="${b}" font-size="${size}" font-weight="600" fill="${fill}" text-anchor="middle">—</text>`;
    const logo=(a,b,size)=>text(a,b,size,'victron energy','#f1f8fb','start','700');
    const screw=(a,b)=>`<circle cx="${a}" cy="${b}" r="1.45" fill="#c4d2d9" stroke="#447283" stroke-width=".45"/><path d="M${a-0.8} ${b}h1.6" stroke="#66767a" stroke-width=".4"/>`;
    const bolt=(a,b,r)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="url(#vic-brass)" stroke="#836b32" stroke-width=".6"/><path d="M${a-r*.5} ${b-r*.3}h${r}v${r*.6}h-${r}z" fill="#937b43" stroke="#dec480" stroke-width=".4"/>`;
    let art='';
    if(sh==='cerbo'){
      art=R(0,h*.84,w,h*.16,1.8,'#191d22','#31343a')+R(w*.05,2,w*.9,h*.85,3,'url(#vic-blue)')+R(w*.075,5,w*.85,3,1,'#75bce3','#3d91b7');
      art+=logo(w*.11,h*.20,5.7)+text(w*.88,h*.22,5.4,m.mark?'CERBO GX '+m.mark:'CERBO GX','#e7f4fa','end')+R(w*.12,h*.40,w*.11,h*.16,1,'#20272c','#274958');
      const pins=(xx,n)=>Array.from({length:n},(_,i)=>R(xx+i*w*.030,h*.58,w*.025,h*.27,.3,'#1c2227','#9cb5be')).join('');
      art+=pins(w*.12,10)+pins(w*.60,7)+R(w*.83,h*.60,w*.065,h*.22,1,'#263537','#6d818c')+screw(w*.05,h*.91)+screw(w*.95,h*.91);
    } else if(sh==='ekrano'){
      art=R(0,0,w,h,6,'url(#vic-silver)','#808a92')+R(w*.028,h*.035,w*.944,h*.93,4,'#12171d','#292f35')+R(w*.085,h*.115,w*.83,h*.77,2,'url(#vic-display)','#a5b9cb');
      art+=text(w*.5,h*.27,8,'VENUS OS','#93b4d1','middle')+screen(w*.5,h*.47,w*.67,14,'firmware','#f2f8ff')+screen(w*.5,h*.67,w*.64,11,'heartbeat','#d9e8f2')+text(w*.5,h*.955,5.5,'victron energy','#e5e8e9','middle');
    } else if(sh==='bmv'){
      const cx=w/2,cy=h/2,r=w/2;
      art=`<circle cx="${cx}" cy="${cy}" r="${r-.6}" fill="#151b21" stroke="#343c44" stroke-width=".85"/><circle cx="${cx}" cy="${cy}" r="${r*.92}" fill="${m.mark==='grey'?'#555b60':'#21272b'}" stroke="#7d848c" stroke-opacity=".45" stroke-width=".6"/>`;
      art+=text(cx,h*.15,6.5,'BMV-712 SMART','#fff','middle')+text(cx,h*.245,5.3,'BATTERY MONITOR','#fff','middle')+text(cx,h*.33,8,'victron energy','#fff','middle')+R(w*.16,h*.39,w*.68,h*.25,2,'url(#vic-lcd)','#7cb2ef')+screen(cx,h*.54,w*.59,17,'soc','#0a2b72')+text(w*.26,h*.72,5.2,'SETUP','#eee','middle')+text(w*.74,h*.72,5.2,'SELECT','#eee','middle');
      art+=Array.from([[.26,.81,''],[.50,.75,'+'],[.50,.88,'−'],[.74,.81,'']],([px,py,l])=>`<circle cx="${w*px}" cy="${h*py}" r="${w*.052}" fill="#192127" stroke="#e7eef3" stroke-width="1.6"/>`+text(w*px,h*py+2.2,7,l,'#fff','middle')).join('');
    } else if(sh==='shunt'||sh==='shuntip'){
      const ip=sh==='shuntip',large=+m.mark>=1000,by=h*.13,bh=h*.72,bw=w*(large?.21:.18),lx=w*.10,rx=w-lx-bw;
      art=R(0,h*.87,w,h*.12,1.5,'#171d21','#313940')+R(lx,by,bw,bh,1,'url(#vic-brass)','#927844')+R(rx,by,bw,bh,1,'url(#vic-brass)','#927844')+R(lx+bw,h*.20,rx-lx-bw,h*.50,1,'#252b2c','#474e51');
      art+=Array.from({length:6},(_,i)=>R(lx+bw+1,h*.23+i*h*.071,rx-lx-bw-2,h*.025,.2,'#7e8081','#343a3b')).join('');
      art+=bolt(lx+bw/2,by+h*.04,Math.min(bw*.27,7))+bolt(rx+bw/2,by+h*.04,Math.min(bw*.27,7));
      const mx=large?w*.285:w*.135,mw=large?w*.43:w*.73,my=h*.32,mh=h*.52;
      art+=R(mx,my,mw,mh,3,ip?'url(#vic-blue)':'#22282d','#2d4349')+R(mx+2,my+2,mw-4,mh-4,2,'url(#vic-blue)','#253b48')+logo(mx+5,my+9,4.8)+text(mx+5,my+18,6.5,'SmartShunt '+m.mark+'A')+text(mx+5,my+25,4.8,ip?'50mV   IP65':'50mV')+R(mx+mw*.77,my+mh*.65,mw*.15,mh*.24,.6,ip?'#1677a3':'#72a87b','#244b55');
      if(large)art+=bolt(lx+bw*.48,h*.44,bw*.20)+bolt(rx+bw*.55,h*.44,bw*.20);
      if(ip)art+=`<path d="M${mx} ${my+mh*.23}h-${w*.085}M${mx} ${my+mh*.50}h-${w*.105}M${mx} ${my+mh*.73}h-${w*.075}" stroke="#647179" stroke-width="1.8" fill="none"/>`;
    } else if(sh.startsWith('mppt')){
      const small=sh==='mpptsmall',large=sh==='mpptlarge',blue=m.id.startsWith('bs'),cap=h*(small?.79:.80),margin=w*.038;
      art=R(0,h*.085,w,h*.89,small&&m.w<=113?5:2,small&&m.w<=113?'url(#vic-blue)':'#232d33',small&&m.w<=113?'#176f9d':'#27363e');
      if(!small||m.w>113)art+=Array.from({length:12},(_,i)=>R(w*(.03+.08*i),h*.73,w*.032,h*.26,.5,'#293237','#2e363b')).join('');
      art+=R(margin,2,w-margin*2,cap,small?8:5,'url(#vic-blue)','#146b94')+R(w*.07,6,w*.86,4,1.5,'#58b7de','#348eb7')+R(w*.05,h*.22,w*.08,h*.49,3,'#147fae','#227ba3')+R(w*.87,h*.22,w*.08,h*.49,3,'#147fae','#227ba3');
      art+=logo(w*.24,h*.15,Math.min(w*.036,6.7))+text(w*.24,h*.26,Math.min(w*.042,8),blue?'BlueSolar charge controller':'SmartSolar charge controller')+text(w*.24,h*.36,Math.min(w*.061,12),'MPPT '+m.mark)+R(w*.24,h*.40,w*.58,h*.035,.4,'#f57a22','#e87321');
      if(large)art+=R(w*.40,h*.06,w*.23,h*.045,1,'#20262d','#34414a');
      art+=text(w*.24,h*.49,4.6,large?'VE.Can':'VE.Direct')+text(w*.24,h*.55,4.1,'IP43 • CE');
      const tx=w*.25,ty=h*.67,tw=w*.51,th=h*.18,count=small?6:4;
      art+=R(tx,ty,tw,th,2,'#1d2529','#345c68')+R(tx+2,ty+2,tw-4,th-4,1.5,small||large?'#6c9a72':'#b5bfc6','#384947')+Array.from({length:count},(_,i)=>R(tx+3+i*(tw-6)/count,ty+4,(tw-6)/count-1.4,th-8,.7,'#1c2927','#737f74')).join('');
      art+=Array.from({length:3},(_,i)=>`<circle cx="${w*.87}" cy="${h*.47+i*h*.07}" r="1.45" fill="#223941" stroke="#4e97a2" stroke-width=".4"/>`).join('');
      if(large)art+=R(w*.81,h*.67,w*.11,h*.09,.7,'#26333a','#87a9b5')+R(w*.81,h*.78,w*.11,h*.07,.7,'#243a40','#87a9b5');
      art+=screw(w*.07,h*.89)+screw(w*.93,h*.89);
    } else {
      // Distinct 230V metal cabinets. Standard MultiPlus-II caps versus original Quattro metal cover.
      if(sh==='quattro'){
        art=R(0,0,w,h*.96,2,'url(#vic-blue)')+R(0,0,w,h*.14,2,'#4fa7d3','#247ea7')+R(2,h*.15,w-4,h*.80,1,'url(#vic-blue)')+R(0,h*.23,w,h*.025,0,'#f77d27','#e77522');
        art+=logo(w*.05,h*.29,Math.min(w*.052,6))+text(w*.08,h*.64,Math.min(w*.07,8),'Quattro')+text(w*.08,h*.68,Math.min(w*.048,5.5),m.mark);
        art+=text(w*.53,h*.36,5,'charger','#eaf6fa')+text(w*.78,h*.36,5,'inverter','#eaf6fa')+Array.from({length:8},(_,i)=>{const px=w*(i<4?.54:.79),py=h*.4+(i%4)*4.1;return `<circle cx="${px}" cy="${py}" r="1" fill="#53676d" stroke="#a2d4e6" stroke-width=".3"/><path d="M${px+2} ${py}h${w*.13}" stroke="#b7ddec" stroke-width=".5"/>`;}).join('');
        art+=text(w*.08,h*.55,4.6,'AC   DC','#b6dbe8')+`<path d="M${w*.12} ${h*.45}h${w*.22}m-${w*.1} -8v16" fill="none" stroke="#a9d5e4" stroke-width=".6"/>`;
        art+=Array.from({length:4},(_,i)=>R(w*(.11+.20*i),h*.94,w*.12,h*.055,1.3,'#20272d','#3d4b52')).join('');
        art+=screw(4,h*.16)+screw(w-4,h*.16)+screw(4,h*.91)+screw(w-4,h*.91);
      }else{
        const rs=sh==='rs',classic=sh==='multi',ends=rs?.22:.14,orange=rs?.34:classic?.27:.45;
        art=R(0,1,w,h-2,2,'url(#vic-blue)')+R(0,0,w,h*.035,1,'#56aadb','#227aa7')+R(0,h*(1-ends),w,h*ends,1.5,'url(#vic-dark)','#252f35');
        for(const a of [0,w-w*.10])art+=R(a,0,w*.10,h*.105,1.5,'url(#vic-dark)','#2c373e')+R(a,h*.89,w*.10,h*.11,1.5,'url(#vic-dark)','#2e373a');
        art+=logo(w*.08,h*.15,Math.min(w*.065,8))+R(w*.025,h*orange,w*.95,h*.030,.15,'#fa7c23','#ea7824');
        const fam=rs?'Inverter RS Smart Solar':sh==='quattroii'?'Quattro-II':classic?'MultiPlus':'MultiPlus-II';
        art+=text(w*.06,h*(orange+.065),Math.min(w*.075,11),fam)+text(w*.06,h*(orange+.115),Math.min(w*.050,7),m.mark);
        if(rs){art+=R(w*.38,h*.105,w*.24,h*.14,2,'#253b49','#1a394a')+R(w*.41,h*.132,w*.18,h*.083,1,'url(#vic-lcd)','#4975a8')+screen(w*.5,h*.19,w*.16,6.8,'ac_output','#163b6b');}
        else{
          const panelY=classic?h*.73:h*.62,pw=w*(classic?.29:.47),px=classic?(w-pw)/2:w*.08;
          art+=R(px,panelY,pw,h*.095,1.7,'#252e34','#29373e')+Array.from({length:classic?3:8},(_,i)=>`<circle cx="${px+3+(i>3?pw*.5:0)}" cy="${panelY+3+(i%4)*3}" r=".85" fill="#536168"/><path d="M${px+5+(i>3?pw*.5:0)} ${panelY+3+(i%4)*3}h${pw*.25}" stroke="#8999a1" stroke-width=".5"/>`).join('');
        }
        if(!classic&&!rs)art+=text(w*.72,h*.69,3.8,'AC / DC','#c8e8f3','middle')+`<path d="M${w*.63} ${h*.64}h${w*.18}m-${w*.09} -4v8" fill="none" stroke="#a8cfdf" stroke-width=".45"/>`;
        if(rs)art+=text(w*.06,h*.51,Math.min(w*.06,8),'MPPT 450/100','#ecf7ff')+R(w*.02,h*.58,w*.96,.8,.1,'#94c8de','#85bbd2');
        art+=text(w*.90,h*.81,4.5,'CE   230V','#b9dfee','end');
      }
    }
    return `<svg class="victron-art" viewBox="0 0 280 199" role="img" data-view="front" data-model="${m.id}" data-scope="${m.group}">
    <defs><linearGradient id="vic-blue" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#65b8e0"/><stop offset=".16" stop-color="#269fd0"/><stop offset=".55" stop-color="#078bbd"/><stop offset="1" stop-color="#056b9b"/></linearGradient><linearGradient id="vic-dark"><stop stop-color="#4b545b"/><stop offset=".4" stop-color="#2c3339"/><stop offset="1" stop-color="#182025"/></linearGradient><linearGradient id="vic-brass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2b7"/><stop offset=".45" stop-color="#bd9b48"/><stop offset=".7" stop-color="#e8c97d"/><stop offset="1" stop-color="#947538"/></linearGradient><linearGradient id="vic-lcd"><stop stop-color="#93d2ff"/><stop offset="1" stop-color="#4891e8"/></linearGradient><linearGradient id="vic-display" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3e5269"/><stop offset="1" stop-color="#152330"/></linearGradient><linearGradient id="vic-silver"><stop stop-color="#e7eef2"/><stop offset=".4" stop-color="#a6b1bc"/><stop offset="1" stop-color="#7f8b95"/></linearGradient></defs>
    <ellipse cx="140" cy="${Math.min(181,y+h+3)}" rx="${w*.49}" ry="2.5" fill="#0e2939" opacity=".15"/><g class="victron-shell" transform="translate(${x} ${y})" data-width="${w}" data-height="${h}">${art}</g>
    <g class="victron-glyph" aria-hidden="true" transform="translate(140 190)"><circle r="7.5" fill="#258fc2" opacity=".19"/><circle r="5" fill="#fff" stroke="#2492c5" stroke-width=".9"/><circle r="2.1" fill="#208ab8"/></g></svg>`;
  };
  const vicRender=(el,m)=>{
    const c=el._c,h=el._hass,root=el.shadowRoot||el.attachShadow({mode:'open'}),fields=VIC_FIELDS[m.group],labels=VIC_T[window.applianceLang(VIC_T,c,h)]||VIC_T.en;
    if(!el._built||!root.querySelector('.victron-card')){
      root.innerHTML='<style>'+VIC_CSS+'</style><ha-card class="victron-card"><div class="victron-head"><div class="victron-title"></div><span class="victron-badge"></span></div>'+vicArt(m)+'<div class="victron-tiles"></div></ha-card>';
      const grid=root.querySelector('.victron-tiles');
      fields.forEach(([k])=>{const id=c['entity_victron_'+k];if(k==='state')return;const b=document.createElement('button');b.type='button';b.className='victron-tile';b.dataset.key=k;b.disabled=typeof id!=='string'||!id.startsWith('sensor.');b.innerHTML='<span></span><b>—</b>'+(k==='soc'?'<div class="victron-soc"><i></i></div>':'');if(!b.disabled)b.addEventListener('click',()=>el._more(id));grid.appendChild(b);});
      const badge=root.querySelector('.victron-badge'),id=c.entity_victron_state;if(typeof id==='string'&&id.startsWith('sensor.')){badge.tabIndex=0;badge.setAttribute('role','button');badge.addEventListener('click',()=>el._more(id));badge.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el._more(id)}})}
      el._root=root;el._card=root.querySelector('ha-card');el._built=true;
    }
    const card=el._card,mapped=fields.map(([k,type])=>[k,type,c['entity_victron_'+k],vicRead(h,c['entity_victron_'+k],type)]),values=Object.fromEntries(mapped.map(([k,,,v])=>[k,v])),state=values.state?.value;
    // A glyph denotes a real nonzero measured power only. Do not assert which direction/source.
    const hasState=fields.some(([k])=>k==='state'),validState=!hasState||(!c.entity_victron_state||state&&!['off','fault','blocked','reverse_charging_blocked'].includes(state));
    const active=validState&&mapped.some(([,type,,v])=>type==='power'&&v&&v.normalized!==0);
    card.className='victron-card'+(active?' victron-active':'')+(c.animations===false?' noanim':'')+(c.transparent?' transparent':'');
    root.querySelector('.victron-title').textContent=c.name||m.name;
    const badge=root.querySelector('.victron-badge'),offline=mapped.filter(([, ,id])=>id).length>0&&mapped.filter(([, ,id])=>id).every(([, ,id])=>h?.states?.[id]?.state==='unavailable');
    badge.dataset.state=state|| (offline?'unavailable':'unknown');badge.hidden=c.show_status===false||(!hasState&&!offline);
    badge.textContent=state?(typeof h?.formatEntityState==='function'?h.formatEntityState(values.state.entity):state.replaceAll('_',' ')):(offline?labels.unavailable:labels.unknown);
    const loc=window.applianceLocale(c,h),fmt=v=>!v?'—':typeof v.value==='number'?v.value.toLocaleString(loc,{maximumFractionDigits:2})+' '+v.unit:String(v.value);
    root.querySelector('.victron-tiles').hidden=c.show_tiles===false;
    function put(e,txt,animate){if(e.textContent!==txt){e.textContent=txt;if(animate&&c.animations!==false){e.classList.remove('victron-change');void e.getBoundingClientRect();e.classList.add('victron-change');}}}
    mapped.forEach(([k,type,id,v])=>{
      if(k==='state')return;const row=root.querySelector('.victron-tile[data-key="'+k+'"]');
      row.dataset.known=String(!!v);row.querySelector('span').textContent=labels[k];put(row.querySelector('b'),fmt(v),!!v);
      const bar=row.querySelector('.victron-soc i');if(bar)bar.style.width=(v?v.value:0)+'%';
      const screen=root.querySelector('[data-victron-screen="'+k+'"]');if(screen){put(screen,fmt(v),!!v);screen.removeAttribute('textLength');const max=+screen.dataset.max;if(screen.getComputedTextLength()>max){screen.setAttribute('textLength',max);screen.setAttribute('lengthAdjust','spacingAndGlyphs');}}
    });
  };
