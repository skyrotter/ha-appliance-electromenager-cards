const hpOfficeConfig=(kind,c)=>{
  if(kind!=="printer"||!hpOfficeModel(c))return c;
  const model=hpOfficeModel(c);
  return {...c,switch:null,extra_controls:[],ink_color:null,...(model.colour?{}:{ink_cyan:null,ink_magenta:null,ink_yellow:null}),
    tap_action:{action:"more-info"},hold_action:{action:"none"},double_tap_action:{action:"none"}};
};
const hpOfficeSensorNumber=(s,units)=>s&&domainOf(s.entity_id)==="sensor"&&units.test(s.attributes?.unit_of_measurement||"")&&
 /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(s.state).trim())&&Number.isFinite(Number(s.state))&&Number(s.state)>=0?Number(s.state):null;
const hpOfficeCompute=(hass,c,m)=>{
 const S=i=>hass.states[i],model=hpOfficeModel(c),raw=m.main&&domainOf(m.main.entity_id)==="sensor"?String(m.main.state).toLowerCase().trim().replace(/[ -]+/g,"_"):"";
 // IPP actual enum: idle / printing / stopped. Explicit manually mapped status
 // reports may be more detailed; no inferred scanner, power or physical ink.
 const states={idle:"standby",ready:"standby",standby:"standby",sleep:"standby",deep_sleep:"standby",printing:"printing",processing:"running",warmup:"running",warming_up:"running",scanning:"scanning",other:"unavailable",stopped:"failed",failed:"failed",error:"failed",off:"off",power_off:"off",offline:"unavailable"};
 m.status=Object.hasOwn(states,raw)&&!(raw==="scanning"&&!model.scanner)?states[raw]:"unavailable";
 const msg=S(c.status_message),native=m.main?.attributes?.state_message;
 const text=msg&&domainOf(msg.entity_id)==="sensor"&&!BAD.includes(String(msg.state).toLowerCase())?String(msg.state).trim():typeof native==="string"?native.trim():"";
 const reasons=Array.isArray(m.main?.attributes?.state_reason)?m.main.attributes.state_reason:[m.main?.attributes?.state_reason];
 const fault=reasons.find(v=>typeof v==="string"&&/^(media-jam(-error)?|media-empty-error|marker-supply-empty-error|cover-open-error|door-open-error)$/.test(v));
 if(m.status!=="unavailable"&&m.status!=="off"&&(/^(paper_jam|paper jam|no_paper|no paper|out of paper|no_ink|no ink|no_toner|no toner|cover_open|cover open|door_open|door open|error|stopped|service requested)$/i.test(text)||fault)){
   m.alerts.push(fault||text);m.status="failed";
 }
 const mapped=[["k","ink_black",c.ink_black],...(model.colour?[["c","ink_cyan",c.ink_cyan],["m","ink_magenta",c.ink_magenta],["y","ink_yellow",c.ink_yellow]]:[])].filter(x=>x[2]);
 const low=Number(c.ink_low)>0&&Number(c.ink_low)<=100?Number(c.ink_low):15;
 m.ink=mapped.filter(x=>mapped.filter(y=>y[2]===x[2]).length===1).map(([k,key,id])=>{
   const q=S(id),v=/(waste|maintenance|drum|fuser|transfer)/i.test(id+" "+(q?.attributes?.marker_type||""))||(model.colour? /toner/i.test(id+" "+(q?.attributes?.marker_type||"")) : /ink/i.test(id+" "+(q?.attributes?.marker_type||"")))?null:hpOfficeSensorNumber(q,/^%$/),valid=v!==null&&v<=100?v:null;
   return {k,key,id,v:valid,low:valid!==null&&valid<low};
 });
 if(!m.ink.length)m.ink=null;
 const pg=hpOfficeSensorNumber(S(c.counter),/^(|pages?)$/i);m.hpOfficePages=Number.isInteger(pg)?pg:null;
 m.hpOfficeJob=raw;m.offline=raw==="offline";m.sw=null;m.lights=false;m.progress=null;m.remaining=null;
 const measured=hpOfficeSensorNumber(m.pw,/^(W|kW)$/);m.watts=m.wGrid=measured===null?null:measured*(m.pw.attributes.unit_of_measurement==="kW"?1000:1);m.wSolar=null;
 return m;
};
