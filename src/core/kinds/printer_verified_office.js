/* These exact model cards show only live reported status and measurements:
   real IPP/Brother monitor entities, no automatic switch or simulated job. */
const brotherOfficeConfig=(kind,c)=>{
  if(kind!=="printer"||!brotherOfficeModel(c))return c;
  const m=brotherOfficeModel(c);
  return {...c,switch:null,extra_controls:[],ink_color:null,
    ...(m.colour?{}:{ink_cyan:null,ink_magenta:null,ink_yellow:null}),
    tap_action:{action:"more-info"},hold_action:{action:"none"},double_tap_action:{action:"none"}};
};
const broOfficeSensorNumber=(s,units,positive=true)=>s&&domainOf(s.entity_id)==="sensor"&&
  units.test(s.attributes?.unit_of_measurement||"")&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(s.state).trim())&&Number.isFinite(Number(s.state))&&(!positive||Number(s.state)>=0)?Number(s.state):null;
const brotherOfficeCompute=(hass,c,m)=>{
  const S=i=>hass.states[i], model=brotherOfficeModel(c);
  const raw=m.main&&domainOf(m.main.entity_id)==="sensor"?String(m.main.state).toLowerCase().trim().replace(/[ -]+/g,"_"):"";
  // Actual Brother printer_status enum: idle, other, printing, warmup.
  // IPP HA printer state enum: idle, printing, stopped.
  const states={idle:"standby",ready:"standby",standby:"standby",sleep:"standby",deep_sleep:"standby",printing:"printing",processing:"running",warmup:"running",warming_up:"running",other:"unavailable",scanning:"scanning",stopped:"failed",failed:"failed",error:"failed",off:"off",offline:"unavailable",power_off:"off"};
  m.status=Object.hasOwn(states,raw)?states[raw]:"unavailable";
  const msg=S(c.status_message),text=msg&&domainOf(msg.entity_id)==="sensor"?String(msg.state).trim():"";
  if(m.status!=="unavailable"&&m.status!=="off"&&/^(paper_jam|paper jam|no_paper|no paper|out of paper|no toner|no_toner|cover_open|cover open|door_open|door open|error|stopped|service requested)$/i.test(text)){
    m.alerts.push(text);m.status="failed";
  }
  const mapped=[["k","ink_black",c.ink_black],...(model.colour?[["c","ink_cyan",c.ink_cyan],["m","ink_magenta",c.ink_magenta],["y","ink_yellow",c.ink_yellow]]:[])].filter(x=>x[2]);
  const low=Number(c.ink_low)>0&&Number(c.ink_low)<=100?Number(c.ink_low):15;
  m.ink=mapped.filter(x=>mapped.filter(y=>y[2]===x[2]).length===1).map(([k,key,id])=>{
    const v=broOfficeSensorNumber(S(id),/^%$/),valid=v!==null&&v<=100?v:null;
    return {k,key,id,v:valid,low:valid!==null&&valid<low};
  });
  if(!m.ink.length)m.ink=null;
  const pg=broOfficeSensorNumber(S(c.counter),/^(|pages?)$/i);m.broOfficePages=Number.isInteger(pg)?pg:null;
  // No job or standby inference from power measurements, no clamp/estimate.
  m.broOfficeJob=raw;m.offline=raw==="offline";m.sw=null;m.lights=false;m.progress=null;m.remaining=null;
  const measured=broOfficeSensorNumber(m.pw,/^(W|kW)$/);m.watts=m.wGrid=measured===null?null:measured*(m.pw.attributes.unit_of_measurement==="kW"?1000:1);m.wSolar=null;
  return m;
};
