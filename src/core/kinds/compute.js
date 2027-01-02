/* State model per appliance kind (split out of base.js). */
// LG ThinQ washers: the states that are not simply off, washing, rinsing, spinning, drying, cooling or finished.
// st: status (default: running), ph: phase, cls: extra movement (washer-dryer.css), txt: own text (default: the one of Home Assistant), lcd: display, sy: symbol of the LG drawings (LG_SY; default: the one of the phase)
const LG_WASH = {
  initial: { st: "standby", lcd: "READY", sy: "standby" },
  reserved: { st: "delayed", lcd: "DELAY", sy: "clock" },
  detecting: { cls: "wm-rock", txt: "wm_weighing", lcd: "SENSE", sy: "weigh" },
  detergent_amount: { cls: "wm-dose", txt: "wm_detergent", lcd: "DOSE", sy: "measure" },
  dispensing: { cls: "wm-dose wm-fill", lcd: "DOSE", sy: "dose" },
  soaking: { ph: "wash", cls: "wm-soak", lcd: "SOAK", sy: "soak" },
  rinse_hold: { ph: "rinse", cls: "wm-hold", txt: "wm_rinse_hold", lcd: "HOLD", sy: "hold" },
  add_drain: { ph: "rinse", cls: "wm-drain", txt: "wm_draining", lcd: "DRAIN", sy: "drain" },
  steam_softening: { cls: "wm-steam", lcd: "STEAM", sy: "steamsoft" },
  refreshing: { cls: "wm-steam", lcd: "STEAM", sy: "fresh" },
  pause: { st: "paused", txt: "paused", lcd: "PAUSE", sy: "pause" },
  error: { st: "error", txt: "error", lcd: "ERROR", sy: "warn" },
  frozen_prevent_initial: { st: "standby", cls: "wm-frost", lcd: "FROST" },
  frozen_prevent_running: { cls: "wm-frost wm-rock", lcd: "FROST", sy: "frost" },
  frozen_prevent_pause: { st: "paused", cls: "wm-frost", lcd: "PAUSE", sy: "pause", syS: "frost" },
};
// The other words of the same sensor that concern laundry, read only with an LG drawing (model: lg_…), so that nothing changes for the other brands
const LG_STANDBY = { st: "standby", lcd: "STBY", sy: "standby" }, LG_REMOTE = { st: "standby", lcd: "REMOTE", sy: "remote" }, LG_UPDATE = { st: "standby", lcd: "UPDATE", sy: "update" }, LG_DONE = { st: "finished", lcd: "END", sy: "done" };
const LG_HEAT = { cls: "wm-heat", lcd: "HEAT", sy: "heat" }, LG_HOT = { cls: "wm-hot", lcd: "HOT", sy: "hot" }, LG_REFRESH = { cls: "wm-steam", lcd: "STEAM", sy: "steam" }, LG_COOL = { ph: "cool", lcd: "COOL", sy: "cool" };
const LG_MORE = {
  standby: LG_STANDBY, initializing: LG_STANDBY, power_on: { st: "standby", lcd: "ON", sy: "on" }, sleep: { st: "standby", cls: "wm-sleep", lcd: "SLEEP", sy: "moon" }, cancel: { st: "standby", lcd: "CANCEL", sy: "cancel" },
  lock: { st: "standby", lcd: "LOCK", sy: "lock" }, change_condition: { st: "standby", lcd: "SET", sy: "sliders" }, preference: { st: "standby", lcd: "SET", sy: "gear" }, diagnosis: { st: "standby", lcd: "CHECK", sy: "pulse" },
  setdate: LG_REMOTE, reservation: LG_REMOTE, macrosector: LG_REMOTE, firmware: LG_UPDATE, fota: LG_UPDATE, power_fail: { st: "error", lcd: "POWER", sy: "outage" }, as_pop_up: { st: "error", txt: "error", lcd: "ERROR", sy: "warn" },
  paused: { st: "paused", txt: "paused", lcd: "PAUSE", sy: "pause" }, complete: LG_DONE, done: LG_DONE, running_end: LG_DONE,
  prewash: { ph: "wash", cls: "wm-pre", lcd: "PRE", sy: "prewash" }, display_loadsize: { cls: "wm-rock", lcd: "LOAD", sy: "load" }, checking_turbidity: { ph: "wash", cls: "wm-soil", lcd: "SOIL", sy: "soil" }, softening: { cls: "wm-dose wm-fill", lcd: "SOFT", sy: "softener" },
  presteam: { cls: "wm-heat", lcd: "HEAT", sy: "presteam" }, preheat: LG_HEAT, preheating: LG_HEAT, preheat_complete: LG_HOT, preheating_is_done: LG_HOT, temperature_stabilization: { cls: "wm-hot", lcd: "TEMP", sy: "temper" },
  steam: LG_REFRESH, stay: LG_REFRESH, sterilize: { cls: "wm-steam wm-heat", lcd: "STERIL", sy: "shield" }, drying: { ph: "dry", lcd: "DRY", sy: "dry" }, cooling: LG_COOL, cool_down: LG_COOL, end_cooling: { ph: "cool", lcd: "COOL", sy: "endcool" },
  night_dry: { ph: "dry", cls: "wm-night", lcd: "NIGHT", sy: "night" }, shoes_module: { ph: "dry", cls: "wm-shoes", lcd: "SHOES", sy: "shoes" }, wrinkle_care: { ph: "cool", cls: "wm-rock", lcd: "CARE", sy: "care" }, smart_grid_run: { cls: "wm-grid", lcd: "GRID", sy: "grid" },
};
// a dryer or a steam closet has no water: running and detecting are not washing and weighing
const LG_DRY = { running: { ph: "dry", lcd: "RUN", sy: "run" }, detecting: { cls: "wm-rock", lcd: "SENSE", sy: "weigh" } };
// SmartThinQ LGE Sensors (ollo69): the main sensor is on / off, the step is in run_state, in words or as the code of the LG app
const LG_WORDS = { _: "power_off", washing: "running", reserve: "reserved", delay_set: "reserved", ux30_card_delay_set: "reserved", steamsoftening: "steam_softening", rinsehold: "rinse_hold", cooldown: "cool_down", finished: "end" };
const lgWord = (t) => { const s = String(t).toLowerCase().trim(); if (/^@ov_state_initial/.test(s)) return "power_off"; const k = s.replace(/^@?(wm_|cp_|ov_|dw_)?(ux30_)?(term_)?(state_)?/, "").replace(/_w$/, "").replace(/[\s-]+/g, "_"); return LG_WORDS[k] || k; };
// reason of an error -> large symbol, then small one: two reasons look the same only when Home Assistant gives them the same text
const LG_ERRORS = [[/clutch/, "motor", "gear"], [/drain.?motor/, "motor", "drain"], [/fan/, "motor", "fan"], [/^le2_/, "motor", "sensor"], [/^le_/, "motor", "bolt"], [/locked.?motor|driver/, "motor", "run"], [/motor.?lock/, "motor", "lock"], [/motor/, "motor"], [/tub.?clean/, "tubclean"],
  [/child/, "lock", "child"], [/lock/, "lock", "door"], [/door.?sensor/, "door", "sensor"], [/door.?close/, "door", "cancel"], [/lid/, "door", "load"], [/door/, "door"], [/need_water_drain|empty.?water/, "tankfull"], [/replenish|fill.?water/, "tankempty"], [/drain/, "drain"], [/leak/, "leak"],
  [/vibration/, "balance", "sensor"], [/balance/, "balance"], [/overfill/, "overfill"], [/turbidity/, "soil", "sensor"], [/water.*sensor/, "hold", "sensor"], [/temperature.?sensor|thermistor/, "temp", "sensor"], [/power.?(code|cord)/, "bolt", "grid"], [/power.?fail/, "outage"], [/power|voltage/, "bolt"],
  [/steam/, "steam", "temp"], [/supply/, "tap"], [/circuit/, "temp", "bolt"], [/temperature|heat/, "temp"], [/frozen|frost|freez/, "frost"], [/no.?filter/, "filter", "cancel"], [/filter|dust|clog/, "filter"], [/dispens/, "dosefail"], [/compressor/, "cool"], [/timeout/, "warn", "clock"], [/malfunction|^aie/, "warn", "gear"]];
// event of the notification entity -> lamps next to the bell, shown for an hour
const LG_NOTES = [[/leak/, "leak"], [/drying_failed/, "warn", "dry"], [/error_during_cleaning/, "warn", "tubclean"], [/error_during_washing/, "warn", "wash"], [/^error|fail/, "warn"], [/filter_reset/, "filter", "done"], [/change_filter/, "filter", "update"], [/filter/, "filter", "tubclean"], [/door/, "door"], [/water_is_full/, "tankfull"], [/lack_of_water/, "tankempty"],
  [/rinse/, "rinse"], [/time_to_clean/, "tubclean"], [/frozen/, "done", "frost"], [/timer/, "done", "clock"], [/drying/, "done", "dry"], [/washing/, "done", "wash"], [/styling/, "done", "load"], [/complete/, "done"]];
// on / off features of the same integration (attributes of the main sensor) -> lamp; the warnings first
const LG_LAMPS = { detergent_low: "detlow", softener_low: "softlow", door_lock: "doorlock", child_lock: "child", remote_start: "remote", standby: "standby", detergent: "detergent", softener: "softener", steam: "steam", steam_softener: "steamsoft", turbo_wash: "turbo", pre_wash: "prewash",
  medic_rinse: "medic", crease_care: "crease", anti_crease: "anticrease", hand_iron: "handiron", damp_dry_beep: "beep", self_clean: "tubclean", night_dry: "night", delay_start: "clock", reservation: "calendar" };
const boschFreezerDecimal = (value) => { const t=String(value??"").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t)&&Number.isFinite(Number(t))?Number(t):null; };
const badBoschFreezerSensor = st => !!st && !["climate","water_heater"].includes(domainOf(st.entity_id)) && boschFreezerDecimal(st.state)===null;
const siemensFreezerReport=(c,m,hass,kind)=>{
  const model=siemensFreezerModel(c,kind),shape=model[2],multi=["four","dispenser","beverage"].includes(shape),dual=multi||shape==="combi",isFree=kind==="drawer_freezer";
  const S=id=>id?hass.states[id]:null,word=st=>String(st?.state??"").trim().toLowerCase();
  const good=st=>!!st&&!BAD.includes(word(st))&&word(st)!=="";
  const target=st=>!!st&&(["number","input_number"].includes(domainOf(st.entity_id))||/setpoint|target|set_temperature/i.test((st.entity_id||"")+" "+String(hass.entities?.[st.entity_id]?.translation_key||"")));
  const unit=st=>String(st?.attributes?.unit_of_measurement||"").replace(/\s|°/g,"").toUpperCase();
  const preferred=String(c.temperature_unit||hass.config?.unit_system?.temperature||"C").replace(/\s|°/g,"").toUpperCase()==="F"?"F":"C";
  const temp=st=>{
    if(!good(st)||!/^[-+]?\d+(?:\.\d+)?$/.test(word(st))||!["C","F"].includes(unit(st)))return null;
    const v=Number(st.state);
    if(!Number.isFinite(v))return null;
    return unit(st)===preferred?v:preferred==="F"?v*9/5+32:(v-32)*5/9;
  };
  const door=st=>good(st)?["open","on"].includes(word(st))?true:["closed","off","locked"].includes(word(st))?false:null:null;
  const raw=word(m.main),switchState=S(c.switch),online=S(c.online),connection=word(online);
  const connectivity=/connectivity|connected|connection_status/i.test(m.main?.entity_id||"")||m.main?.attributes?.device_class==="connectivity";
  const unavailable=(c.online&&(!good(online)||!["on","connected","online"].includes(connection)))||(c.entity&&(!good(m.main)||["disconnected","offline"].includes(raw)||(connectivity&&raw==="off")))||(c.switch&&!good(switchState));
  const off=!unavailable&&((c.switch&&word(switchState)==="off")||(!connectivity&&raw==="off"));
  const actual1=target(m.temp)?null:temp(m.temp),actual2=dual&&!target(m.ftemp)?temp(m.ftemp):null;
  m.scTarget=c.target_temperature!==undefined?temp(S(c.target_temperature)):target(m.temp)?temp(m.temp):null;
  m.scFreeTarget=dual?(c.freezer_target_temperature!==undefined?temp(S(c.freezer_target_temperature)):target(m.ftemp)?temp(m.ftemp):null):null;
  m.scTargetId=c.target_temperature!==undefined?c.target_temperature:c.temperature;m.scFreeTargetId=c.freezer_target_temperature!==undefined?c.freezer_target_temperature:c.freezer_temperature;
  m.scCooling=true;m.tempUnit="°"+preferred;m.tempVal=actual1;m.ftempVal=actual2;m.targetVal=null;m.flexVal=null;
  const a=door(m.door),z=dual?door(m.fdoor):null;
  m.scOpenMain=!multi&&a===true&&!unavailable;m.scOpenFree=!multi&&dual&&z===true&&!unavailable;
  m.scAggMain=multi&&a===true&&!unavailable;m.scAggFree=multi&&z===true&&!unavailable;
  m.door=null;m.fdoor=null;m.ftemp=actual2!=null?{...m.ftemp,state:String(actual2),attributes:{...m.ftemp.attributes,unit_of_measurement:m.tempUnit}}:null;
  const any=[m.tempVal,m.ftempVal,m.scTarget,m.scFreeTarget,a,z].some(v=>v!==null);
  m.status=unavailable?"unavailable":off?"off":["error","fault"].includes(raw)?"error":["cooling","compressor_on"].includes(raw)?"cooling":m.main&&good(m.main)?(connectivity?"online":"idle"):online&&good(online)?"online":any?"idle":"unavailable";
  if(m.status==="unavailable"){m.tempVal=m.ftempVal=m.scTarget=m.scFreeTarget=null;m.ftemp=null;return m;}
  const cv=v=>preferred==="F"?v*9/5+32:v;
  m.maxF=c.max_temperature??cv(8);m.maxZ=c.freezer_max_temperature??(isFree?c.max_temperature:undefined)??cv(-12);
  m.minF=c.min_temperature;m.minZ=c.freezer_min_temperature??(isFree?c.min_temperature:undefined);
  const mx=isFree?m.maxZ:m.maxF,mn=isFree?m.minZ:m.minF;
  if(m.tempVal!=null&&m.tempVal>mx||m.ftempVal!=null&&m.ftempVal>m.maxZ)m.alerts.push("too_warm");
  if(m.tempVal!=null&&mn!=null&&m.tempVal<mn||m.ftempVal!=null&&m.minZ!=null&&m.ftempVal<m.minZ)m.alerts.push("too_cold");
  if(a===true||z===true)m.alerts.unshift("door_open");
  if(m.status==="error")m.alerts.push("error");
  return m;
};


const boschFridgeDecimal = (value) => { const t=String(value??"").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t)&&Number.isFinite(Number(t))?Number(t):null; };
const badBoschFridgeSensor = st => !!st && !["climate","water_heater"].includes(domainOf(st.entity_id)) && boschFridgeDecimal(st.state)===null;
const siemensCoolingReport=(c,m,hass,kind)=>{
  const model=siemensCoolingModel(c,kind),shape=model[2],multi=["four","dispenser","beverage"].includes(shape),dual=multi||shape==="combi",isFree=kind==="drawer_freezer";
  const S=id=>id?hass.states[id]:null,word=st=>String(st?.state??"").trim().toLowerCase();
  const good=st=>!!st&&!BAD.includes(word(st))&&word(st)!=="";
  const target=st=>!!st&&(["number","input_number"].includes(domainOf(st.entity_id))||/setpoint|target|set_temperature/i.test((st.entity_id||"")+" "+String(hass.entities?.[st.entity_id]?.translation_key||"")));
  const unit=st=>String(st?.attributes?.unit_of_measurement||"").replace(/\s|°/g,"").toUpperCase();
  const preferred=String(c.temperature_unit||hass.config?.unit_system?.temperature||"C").replace(/\s|°/g,"").toUpperCase()==="F"?"F":"C";
  const temp=st=>{
    if(!good(st)||!/^[-+]?\d+(?:\.\d+)?$/.test(word(st))||!["C","F"].includes(unit(st)))return null;
    const v=Number(st.state);
    if(!Number.isFinite(v))return null;
    return unit(st)===preferred?v:preferred==="F"?v*9/5+32:(v-32)*5/9;
  };
  const door=st=>good(st)?["open","on"].includes(word(st))?true:["closed","off","locked"].includes(word(st))?false:null:null;
  const raw=word(m.main),switchState=S(c.switch),online=S(c.online),connection=word(online);
  const connectivity=/connectivity|connected|connection_status/i.test(m.main?.entity_id||"")||m.main?.attributes?.device_class==="connectivity";
  const unavailable=(c.online&&(!good(online)||!["on","connected","online"].includes(connection)))||(c.entity&&(!good(m.main)||["disconnected","offline"].includes(raw)||(connectivity&&raw==="off")))||(c.switch&&!good(switchState));
  const off=!unavailable&&((c.switch&&word(switchState)==="off")||(!connectivity&&raw==="off"));
  const actual1=target(m.temp)?null:temp(m.temp),actual2=dual&&!target(m.ftemp)?temp(m.ftemp):null;
  m.scTarget=c.target_temperature!==undefined?temp(S(c.target_temperature)):target(m.temp)?temp(m.temp):null;
  m.scFreeTarget=dual?(c.freezer_target_temperature!==undefined?temp(S(c.freezer_target_temperature)):target(m.ftemp)?temp(m.ftemp):null):null;
  m.scTargetId=c.target_temperature!==undefined?c.target_temperature:c.temperature;m.scFreeTargetId=c.freezer_target_temperature!==undefined?c.freezer_target_temperature:c.freezer_temperature;
  m.scCooling=true;m.tempUnit="°"+preferred;m.tempVal=actual1;m.ftempVal=actual2;m.targetVal=null;m.flexVal=null;
  const a=door(m.door),z=dual?door(m.fdoor):null;
  m.scOpenMain=!multi&&a===true&&!unavailable;m.scOpenFree=!multi&&dual&&z===true&&!unavailable;
  m.scAggMain=multi&&a===true&&!unavailable;m.scAggFree=multi&&z===true&&!unavailable;
  m.door=null;m.fdoor=null;m.ftemp=actual2!=null?{...m.ftemp,state:String(actual2),attributes:{...m.ftemp.attributes,unit_of_measurement:m.tempUnit}}:null;
  const any=[m.tempVal,m.ftempVal,m.scTarget,m.scFreeTarget,a,z].some(v=>v!==null);
  m.status=unavailable?"unavailable":off?"off":["error","fault"].includes(raw)?"error":["cooling","compressor_on"].includes(raw)?"cooling":m.main&&good(m.main)?(connectivity?"online":"idle"):online&&good(online)?"online":any?"idle":"unavailable";
  if(m.status==="unavailable"){m.tempVal=m.ftempVal=m.scTarget=m.scFreeTarget=null;m.ftemp=null;return m;}
  const cv=v=>preferred==="F"?v*9/5+32:v;
  m.maxF=c.max_temperature??cv(8);m.maxZ=c.freezer_max_temperature??(isFree?c.max_temperature:undefined)??cv(-12);
  m.minF=c.min_temperature;m.minZ=c.freezer_min_temperature??(isFree?c.min_temperature:undefined);
  const mx=isFree?m.maxZ:m.maxF,mn=isFree?m.minZ:m.minF;
  if(m.tempVal!=null&&m.tempVal>mx||m.ftempVal!=null&&m.ftempVal>m.maxZ)m.alerts.push("too_warm");
  if(m.tempVal!=null&&mn!=null&&m.tempVal<mn||m.ftempVal!=null&&m.minZ!=null&&m.ftempVal<m.minZ)m.alerts.push("too_cold");
  if(a===true||z===true)m.alerts.unshift("door_open");
  if(m.status==="error")m.alerts.push("error");
  return m;
};
const ovCat_boschDecimal = (value) => { const t=String(value??"").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t)&&Number.isFinite(Number(t))?Number(t):null; };
const ovCat_badBoschSensor = st => !!st && !["climate","water_heater"].includes(domainOf(st.entity_id)) && ovCat_boschDecimal(st.state)===null;
const hbgReport = (c,m,hass) => {
  const sensor=(id,key)=>{
    const s=hass.states[id], reg=hass.entities?.[id], device=hass.entities?.[c.entity]?.device_id;
    if (!id || !s || (!key && s.attributes?.device_class && s.attributes.device_class!=="connectivity") ||
        domainOf(id)!==(key?"sensor":"binary_sensor") || s.attributes?.assumed_state || s.attributes?.restored ||
        (reg?.platform && reg.platform!=="home_connect") || (key && reg?.translation_key && reg.translation_key!==key) ||
        (device && reg?.device_id && device!==reg.device_id)) return null;
    if (c.model.startsWith("bosch_hrg") || NEFF_B64.has(c.model)) {
      const {device_class:dc,unit_of_measurement:unit}=s.attributes||{};
      if (s.entity_id!==id || ((!key || key==="operation_state" || key==="door") && unit)) return null;
      if (key && dc && dc!==({operation_state:"enum",door:"enum",oven_current_cavity_temperature:"temperature"})[key]) return null;
    }
    return s;
  };
  const states={inactive:"off",ready:"idle",delayedstart:"idle",run:"running",pause:"paused",
    actionrequired:"attention",finished:"finished",error:"error",aborting:"idle"};
  const raw=sensor(c.entity,"operation_state")?.state;
  const valid=(!c.online || sensor(c.online)?.state==="on") && Object.hasOwn(states,raw);
  m.boschReport=true;
  m.boschRaw=raw;
  m.status=valid?states[raw]:"unavailable";
  const door=valid?sensor(c.door,"door")?.state:null;
  m.door=null;
  m.boschDoor=door==="open";
  m.boschLocked=door==="locked";
  m.boschCycle=m.status==="running" && !m.boschDoor;
  if(m.boschDoor && c.show_door_alert!==false)m.alerts.push("door_open");
  if(m.status==="error" || m.status==="attention")m.alerts.push(m.status);
  const p=sensor(c.progress,"program_progress"), pct=ovCat_boschDecimal(p?.state);
  m.progress=m.boschCycle && p?.attributes?.unit_of_measurement==="%" && pct!==null && pct>=0 && pct<=100 ? pct : null;
  const t=valid?sensor(c.temperature,"oven_current_cavity_temperature"):null;
  m.tempVal=["°C","°F"].includes(t?.attributes?.unit_of_measurement)?ovCat_boschDecimal(t.state):null;
  m.temp=m.tempVal===null?null:t;
  m.targetVal=m.program=m.remaining=m.sw=null;
  return m;
};

const ovCat_siemensOvenReport = (c,m,hass) => {
  const S=id=>id?hass.states[id]:undefined;
  const raw=String(m.main?.state??"unknown").trim().toLowerCase();
  const states={inactive:'idle',idle:'idle',off:'off',standby:'idle',ready:'ready',delayedstart:'idle',run:'running',running:'running',pause:'paused',paused:'paused',actionrequired:'attention',finished:'finished',error:'error',aborting:'idle',on:'ready',heating:'heating',preheating:'preheating'};
  m.siemensReport=true;m.siemensRaw=raw;m.siemensModel=c.model;m.accent='active';
  m.status=Object.hasOwn(states,raw)?states[raw]:'unavailable';
  m.siemensUnknown=m.status==='unavailable'&&raw!=='unavailable';
  const connection=String(S(c.online)?.state??'unknown').trim().toLowerCase(),lost=c.online&&!['on','connected','online'].includes(connection);
  if(lost){m.status='unavailable';m.siemensUnknown=false;}else if(!c.entity&&c.online&&['on','connected','online'].includes(connection)){m.status='online';m.siemensUnknown=false;}
  // A manually configured power switch may be read as an override; never
  // select or start a program, and never infer running from a powered switch.
  if(c.switch){const sw=String(m.sw?.state??'unknown').trim().toLowerCase();if(BAD.includes(sw)){m.status='unavailable';m.siemensUnknown=false;}else if(sw==='off'&&m.status!=='unavailable')m.status='off';}
  const d=String(m.door?.state??'unknown').trim().toLowerCase();
  m.siemensDoor=!lost&&(d==='open'||(d==='on'&&['binary_sensor','input_boolean'].includes(domainOf(c.door))));
  m.siemensLocked=!lost&&d==='locked';if(lost)m.door=null;
  if(m.siemensDoor){m.door={...m.door,state:'on'};m.alerts.push('door_open');}
  if(m.status==='attention')m.alerts.push('attention');
  if(m.status==='error')m.alerts.push('error');
  const run=m.status==='running';
  m.siemensCycle=run&&!m.siemensDoor;
  const decimal=s=>/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(s??'').trim())?Number(s):null;
  const p=S(c.progress),pct=decimal(p?.state);
  m.progress=run&&p?.attributes?.unit_of_measurement==='%'&&Number.isFinite(pct)&&pct>=0&&pct<=100?pct:null;
  const r=S(c.remaining),rs=String(r?.state??'').trim(),u=String(r?.attributes?.unit_of_measurement??'').toLowerCase();
  const ts=r?.attributes?.device_class==='timestamp'||/^\d{4}-\d{2}-\d{2}T/.test(rs);
  const duration=decimal(rs),clock=/^\d+:[0-5]\d(?::[0-5]\d)?$/.test(rs);
  if(!run||!r||!(ts?Number.isFinite(Date.parse(rs)):clock||Number.isFinite(duration)&&duration>=0&&['s','min','h','d'].includes(u))||!Number.isFinite(m.remaining)||m.remaining<=0)m.remaining=null;
  // A selected program is not an active program. Explicit active program
  // readouts only while the operation report is running.
  if(!run||!m.program||BAD.includes(String(m.program.state).trim().toLowerCase())||/selected_program/i.test(String(c.program||'')+' '+String(hass.entities?.[c.program]?.translation_key||'')))m.program=null;
  const actual=S(c.temperature),target=S(c.target_temperature),unit=st=>String(st?.attributes?.unit_of_measurement??'').trim().toUpperCase().replace('°','');
  const au=unit(actual),tu=unit(target),av=decimal(actual?.state),tv=decimal(target?.state);
  m.tempVal=['C','F'].includes(au)&&Number.isFinite(av)?av:null;
  m.targetVal=['C','F'].includes(tu)&&Number.isFinite(tv)?tv:null;
  if(m.status==='unavailable'){m.tempVal=null;m.targetVal=null;}
  if(m.tempVal!=null)m.tempUnit=au==='F'?'°F':'°C';else if(m.targetVal!=null)m.tempUnit=tu==='F'?'°F':'°C';
  if(m.tempVal!=null&&m.targetVal!=null&&au!==tu)m.targetVal=au==='F'?m.targetVal*1.8+32:(m.targetVal-32)/1.8;
  return m;
};


// Native Home Connect often publishes setpoints and door enums, not measured
// temperatures or compressor activity. These semantics apply only to exact
// Siemens portraits; the existing generic power-threshold card is unchanged.
const ovCat_samsungOvenJob = st => {
  if(!st||domainOf(st.entity_id)!=="sensor")return {job:"unavailable",status:"unavailable",active:false};
  const k=String(st.state??"").toLowerCase().trim().replace(/[ -]+/g,"_");
  const states={ready:"standby",idle:"idle",off:"off",paused:"paused",pause:"paused",finished:"finished",finish:"finished",preheat:"preheating",fast_preheat:"preheating",time_hold_preheat:"preheating",preheating:"preheating",cooking:"cooking",cooling:"cooling",running:"running",active:"running",run:"running",cleaning:"running",draining:"running",rinsing:"running",warming:"running",defrosting:"running",sensing:"running",searing:"running",stone_heating:"running",scheduled_start:"delayed",scheduled_end:"delayed"};
  const status=Object.hasOwn(states,k)?states[k]:"unavailable",active=["preheating","cooking","cooling","running"].includes(status);
  return {job:status==="unavailable"?"unavailable":k,status,active};
};
const ovCat_samsungOvenTemperature = (st,target=false) => st && (domainOf(st.entity_id)==="sensor" || target&&domainOf(st.entity_id)==="number") &&
  /^(°?C|°?F)$/i.test(String(st.attributes?.unit_of_measurement||"")) &&
  (target || !/target|setpoint|desired|probe|food/i.test(st.entity_id||"")) &&
  /^-?\d+(?:\.\d+)?$/.test(String(st.state)) && Number.isFinite(Number(st.state)) ? Number(st.state):null;
// Native connected coffee operation report means a cycle (may grind, rinse or heat); never infer dispensing, milk, beans or water level.
const siemensEQReport=(c,m,hass)=>{
  const sensor=(id,key)=>{
    const s=hass.states[id], reg=hass.entities?.[id], device=hass.entities?.[c.entity]?.device_id;
    if (!id || !s || domainOf(id)!==(key?"sensor":"binary_sensor") ||
        s.attributes?.assumed_state || s.attributes?.restored ||
        (!key && s.attributes?.device_class && s.attributes.device_class!=="connectivity") ||
        (reg?.platform && reg.platform!=="home_connect") ||
        (key && reg?.translation_key && reg.translation_key!==key) ||
        (device && reg?.device_id && device!==reg.device_id)) return null;
    if (EQ9_PLUS.has(c.style) && s.entity_id !== id) return null;
    if (EQ900.has(c.style) || EQ9_PLUS.has(c.style)) {
      const attr=s.attributes||{};
      if (key==="operation_state" && (attr.unit_of_measurement || (attr.device_class && attr.device_class!=="enum"))) return null;
      if (key==="program_progress" && attr.device_class && attr.device_class!=="progress") return null;
      if (!key && (attr.unit_of_measurement || (reg?.translation_key && !["connected","connectivity","appliance_connected"].includes(reg.translation_key)))) return null;
    }
    return s;
  };
  const states={inactive:"idle",ready:"ready",delayedstart:"idle",run:"running",pause:"paused",
    actionrequired:"attention",finished:"finished",error:"error",aborting:"idle"};
  const raw=sensor(c.entity,"operation_state")?.state;
  const linked=!c.online || sensor(c.online)?.state==="on";
  m.status=linked && Object.hasOwn(states,raw)?states[raw]:"unavailable";
  m.ncf=true;
  m.ncfRaw=raw;
  m.ncfCycle=m.status==="running";
  if(m.status==="attention" || m.status==="error")m.alerts.push(m.status);
  const p=sensor(c.progress,"program_progress"), pct=categoryDecimal(p?.state);
  m.progress=m.ncfCycle && p?.attributes?.unit_of_measurement==="%" && pct!==null && pct>=0 && pct<=100 ? pct : null;
  m.sw=m.program=m.remaining=null;
  return m;
};

const nativeCoffeeReport=(c,m,hass)=>{
 const S=id=>id?hass.states[id]:null, word=st=>String(st?.state??"unknown").trim().toLowerCase(),raw=word(m.main),online=S(c.online),connection=word(online);
 const state={inactive:"idle",off:"off",ready:"ready",idle:"idle",delayedstart:"idle",run:"running",running:"running",brewing:"running",pause:"paused",paused:"paused",actionrequired:"attention",finished:"finished",error:"error",aborting:"idle",on:"powered"};
 m.ncf=true;m.ncfRaw=raw;m.status=c.entity?(domainOf(c.entity)==="sensor"&&Object.hasOwn(state,raw)?state[raw]:"unavailable"):online&&connection==="on"?"online":"unavailable";
 const lost=c.online&&(!online||!["on","connected","online"].includes(connection));
 if(lost)m.status="unavailable";
 if(c.switch){const sw=word(m.sw);if(!m.sw||BAD.includes(sw))m.status="unavailable";else if(sw==="off"&&m.status!=="unavailable")m.status="off";}
 if(m.status==="attention")m.alerts.push("attention");
 if(m.status==="error")m.alerts.push("error");
 const run=m.status==="running";m.ncfCycle=run;
 const decimal=s=>/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(s??"").trim())?Number(s):null;
 const p=S(c.progress),pct=decimal(p?.state);m.progress=run&&p?.attributes?.unit_of_measurement==="%"&&Number.isFinite(pct)&&pct>=0&&pct<=100?pct:null;
 const r=S(c.remaining),rs=String(r?.state??"").trim(),u=String(r?.attributes?.unit_of_measurement??"").toLowerCase(),ts=r?.attributes?.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}T/.test(rs),duration=decimal(rs),clock=/^\d+:[0-5]\d(?::[0-5]\d)?$/.test(rs);
 if(!run||!r||!(ts?Number.isFinite(Date.parse(rs)):clock||Number.isFinite(duration)&&duration>=0&&["s","min","h","d"].includes(u))||!Number.isFinite(m.remaining)||m.remaining<=0)m.remaining=null;
 if(!run||!m.program||BAD.includes(word(m.program))||/selected_program/i.test(String(c.program||"")+" "+String(hass.entities?.[c.program]?.translation_key||"")))m.program=null;
 return m;
};


// Native Miele 2026.12 status enum, separate from Home Connect. Explicit operation reports only, no brew or heat inference.
const mieleCoffeeReport=(c,m,hass)=>{
 const S=id=>id?hass.states[id]:null,word=st=>String(st?.state??"unknown").trim().toLowerCase(),raw=word(m.main),online=S(c.online),connection=word(online);
 const status={off:"off",on:"powered",idle:"idle",in_use:"running",autocleaning:"running",pause:"paused",program_ended:"finished",program_interrupted:"attention",failure:"error",waiting_to_start:"idle",programmed:"idle",reserved:"idle",locked:"attention",service:"attention",not_connected:"unavailable"};
 const valid=domainOf(c.entity)==="sensor"&&Object.hasOwn(status,raw);
 m.ncf=true;m.mieleCoffee=true;m.mieleRaw=valid?raw:null;
 m.status=c.entity?(valid?status[raw]:"unavailable"):online&&connection==="on"?"online":"unavailable";
 if(c.online&&(!online||!["on","connected","online"].includes(connection))){m.status="unavailable";m.mieleRaw=null;}
 if(c.switch){const sw=word(m.sw);if(!m.sw||BAD.includes(sw)){m.status="unavailable";m.mieleRaw=null;}else if(sw==="off"&&m.status!=="unavailable"){m.status="off";m.mieleRaw=null;}}
 if(m.status==="attention")m.alerts.push("attention");if(m.status==="error")m.alerts.push("error");
 const run=m.status==="running"&&raw==="in_use";m.ncfCycle=m.status==="running"&&["in_use","autocleaning"].includes(raw);
 const decimal=s=>/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(s??"").trim())?Number(s):null;
 const p=S(c.progress),pct=decimal(p?.state);m.progress=run&&p?.attributes?.unit_of_measurement==="%"&&Number.isFinite(pct)&&pct>=0&&pct<=100?pct:null;
 const r=S(c.remaining),rs=String(r?.state??"").trim(),u=String(r?.attributes?.unit_of_measurement??"").toLowerCase(),ts=r?.attributes?.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}T/.test(rs),duration=decimal(rs),clock=/^\d+:[0-5]\d(?::[0-5]\d)?$/.test(rs);
 if(!run||!r||!(ts?Number.isFinite(Date.parse(rs)):clock||Number.isFinite(duration)&&duration>=0&&["s","min","h","d"].includes(u))||!Number.isFinite(m.remaining)||m.remaining<=0)m.remaining=null;
 if(!run||domainOf(c.program)!=="sensor"||!m.program||BAD.includes(word(m.program))||/selected_program/i.test(String(c.program||"")+" "+String(hass.entities?.[c.program]?.translation_key||"")))m.program=null;
 const profile=m.program?.attributes?.profile;
 m.mieleProfile=(typeof profile==="string"||typeof profile==="number")&&!BAD.includes(String(profile).trim().toLowerCase())?String(profile).trim().slice(0,60):"";
 return m;
};


// Bosch reports must be actual decimal quantities; Number() alone accepts hexadecimal and generic num() accepts trailing junk.
const cfBoschDecimal = (value) => { const t=String(value??"").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t)&&Number.isFinite(Number(t))?Number(t):null; };
const categoryDecimal=s=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(s??"").trim())?Number(s):null;
const BOSCH_OPERATION = Object.freeze({ inactive: "idle", ready: "standby", delayedstart: "delayed",
  run: "running", pause: "paused", actionrequired: "attention", finished: "finished", error: "error", aborting: "paused" });
const BOSCH_DISPLAY = Object.freeze({ inactive: "—", ready: "READY", delayedstart: "WAIT", run: "RUN",
  pause: "PAUSE", actionrequired: "CHECK", finished: "END", error: "ERROR", aborting: "STOP" });
function boschLaundryReport(m, c, S, hass) {
  const raw = m.main && domainOf(c.entity) === "sensor" ? String(m.main.state).trim().toLowerCase() : "";
  const known = Object.prototype.hasOwnProperty.call(BOSCH_OPERATION, raw);
  m.boschRaw = known ? raw : null;
  m.status = known ? BOSCH_OPERATION[raw] : "unavailable";
  m.boschDisplay = known ? BOSCH_DISPLAY[raw] : "—";
  if (raw === "error" || raw === "actionrequired") m.alerts.push("error");
  const valid = (id,domains) => {
    const st = S(id);
    return st && domains.includes(domainOf(id)) && !BAD.includes(String(st.state).trim().toLowerCase()) && String(st.state).trim() !== "" ? st : null;
  };
  // Only currently running telemetry. Paused/finished/offline data may be stale.
  const run = raw === "run";
  m.program = run ? valid(c.program,["sensor","select"]) : null;
  const time = run && valid(c.remaining,["sensor"]);
  m.remaining = time ? parseRemaining(time) : null;
  if (m.remaining != null && (!Number.isFinite(m.remaining) || m.remaining < 0)) m.remaining = null;
  const progress = run && valid(c.progress,["sensor"]);
  const pct = progress && /^\d+(?:\.\d+)?$/.test(String(progress.state).trim()) && String(progress.attributes?.unit_of_measurement||"") === "%" ? Number(progress.state) : NaN;
  m.progress = Number.isFinite(pct) && pct>=0 && pct<=100 ? pct : null;
  // Home Connect does not expose a standard laundry phase or door-contact here.
  // Manual independent phase/door sources are read only, never inferred.
  const phase = run && valid(c.phase,["sensor"]);
  if (phase) m.boschPhase = stateText(hass, phase);
  m.door = known ? valid(c.door,["binary_sensor"]) : null;
  if(isOn(m.door)){m.halted=true;if(c.show_door_alert!==false)m.alerts.push("door_open");}
  return m;
}
// Home Connect Operation State is authoritative. A programme selection,
// a power reading or a closed door alone never implies a running machine.
const semiIntegratedReport = (c, m, hass) => {
  const states = { inactive:"idle", ready:"ready", delayedstart:"idle", run:"running",
    pause:"paused", actionrequired:"attention", finished:"finished", error:"error", aborting:"idle" };
  const reported = (id, key) => {
    if (!bshDishProfile(c.model)) return true;
    if ((BOSCH_SMI6.has(c.model) || SIEMENS_SN53.has(c.model) || BOSCH_SPI.has(c.model) || freestandingBshReport(c.model)) && ((hass.states[id]?.entity_id ?? id) !== id ||
        (key !== "program_progress" && hass.states[id]?.attributes?.unit_of_measurement))) return false;
    const attr = hass.states[id]?.attributes, reg = hass.entities?.[id];
    if (freestandingBshReport(c.model) && attr?.device_class &&
        attr.device_class !== (key==="program_progress" ? null : key ? "enum" : "connectivity")) return false;
    const device = hass.entities?.[c.entity]?.device_id;
    return !attr?.assumed_state && !attr?.restored &&
      (!reg?.platform || reg.platform === "home_connect") &&
      (!device || !reg?.device_id || reg.device_id === device) &&
      (!key || !reg?.translation_key || reg.translation_key === key);
  };
  const operation = domainOf(c.entity) === "sensor" && reported(c.entity,"operation_state") ? m.main?.state : null;
  const linked = !c.online || (domainOf(c.online) === "binary_sensor" && reported(c.online) && hass.states[c.online]?.state === "on");
  const valid = linked && typeof operation === "string" && Object.hasOwn(states, operation);
  m.status = valid ? states[operation] : "unavailable";
  if (valid) m.phaseText = stateText(hass, m.main);
  const door = valid && domainOf(c.door) === "sensor" && reported(c.door,"door") ? m.door?.state : null;
  m.neffDoor = door === "open" || door === "locked" ? door : null;
  m.door = null;
  if (door === "open" && c.show_door_alert !== false) m.alerts.push("door_open");
  const running = m.status === "running" && door !== "open";
  m.halted = door === "open";
  const p = domainOf(c.progress) === "sensor" && reported(c.progress,"program_progress") ? hass.states[c.progress] : null;
  const value = p?.attributes?.unit_of_measurement === "%" ? categoryDecimal(p.state) : null;
  m.progress = running && Number.isFinite(value) && value >= 0 && value <= 100 ? value : null;
  return m;
};

const siemensDwReport=(c,m,hass)=>{
 const S=id=>id?hass.states[id]:null, word=st=>String(st?.state??"unknown").trim().toLowerCase(),raw=word(m.main),online=S(c.online),connection=word(online);
 const state={inactive:"idle",off:"off",ready:"ready",idle:"idle",delayedstart:"idle",run:"running",running:"running",pause:"paused",paused:"paused",user_paused:"paused",ending:"running",actionrequired:"attention",finished:"finished",error:"error",aborting:"idle",on:"powered"};
 m.sdw=true;m.sdwRaw=raw;m.status=c.entity?(Object.hasOwn(state,raw)?state[raw]:"unavailable"):online&&connection==="on"?"online":"unavailable";
 const lost=c.online&&(!online||!["on","connected","online"].includes(connection));
 if(lost)m.status="unavailable";
 if(c.switch){const sw=word(m.sw);if(!m.sw||BAD.includes(sw))m.status="unavailable";else if(sw==="off"&&m.status!=="unavailable")m.status="off";}
 const d=word(m.door),doorValid=!lost&&m.status!=="unavailable";
 m.sdwOpen=doorValid&&(d==="open"||d==="on"&&["binary_sensor","input_boolean"].includes(domainOf(c.door)));
 m.sdwLocked=doorValid&&d==="locked";
 m.door=m.sdwOpen?{...m.door,state:"on"}:null;
 m.halted=m.sdwOpen;
 if(m.sdwOpen&&c.show_door_alert!==false)m.alerts.push("door_open");
 if(m.status==="attention")m.alerts.push("attention");
 if(m.status==="error")m.alerts.push("error");
 m.ending=m.status==="running"&&raw==="ending";
 const run=m.status==="running"&&!m.ending;m.sdwCycle=run&&!m.sdwOpen;
 const decimal=s=>/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(s??"").trim())?Number(s):null;
 const p=S(c.progress),pct=decimal(p?.state);m.progress=run&&p?.attributes?.unit_of_measurement==="%"&&Number.isFinite(pct)&&pct>=0&&pct<=100?pct:null;
 const r=S(c.remaining),rs=String(r?.state??"").trim(),u=String(r?.attributes?.unit_of_measurement??"").toLowerCase(),ts=r?.attributes?.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}T/.test(rs),duration=decimal(rs),clock=/^\d+:[0-5]\d(?::[0-5]\d)?$/.test(rs);
 if(!run||!r||!(ts?Number.isFinite(Date.parse(rs)):clock||Number.isFinite(duration)&&duration>=0&&["s","min","h","d"].includes(u))||!Number.isFinite(m.remaining)||m.remaining<=0)m.remaining=null;
 if(!run||!m.program||BAD.includes(word(m.program))||/selected_program/i.test(String(c.program||"")+" "+String(hass.entities?.[c.program]?.translation_key||"")))m.program=null;
 const ph=run&&c.phase?phaseOf(hass,S(c.phase),"dishwasher",c.phase_map):null;
 m.phase=ph?.key||null;m.phaseText=ph?.text||null;
 return m;
};


const hobCat_boschDecimal = (value) => { const t=String(value??"").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t)&&Number.isFinite(Number(t))?Number(t):null; };
const hoodCat_boschDecimal = (value) => { const t=String(value??"").trim(); return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t)&&Number.isFinite(Number(t))?Number(t):null; };
ApplianceCardBase.prototype._compute = function () {
  const hass = this._hass, c = this._config, d = this._def, kind = this._kind;
  const sf = kind === "fridge" && samsungFridgeModel(c);
  const S = (i) => (i ? hass.states[i] : undefined);
  const sfDoor = st => st && domainOf(st.entity_id) === "binary_sensor" && /^(on|off)$/.test(st.state) ? st : null;
  const sfMode = st => st && domainOf(st.entity_id) === "switch" && /^(on|off)$/.test(st.state) ? st : null;
  const sfTemp = st => {
    if (!st || domainOf(st.entity_id) !== "sensor" || /target|setpoint|desired/.test(st.entity_id) || st.attributes?.device_class !== "temperature" || !/^(°C|°F|K)$/.test(st.attributes?.unit_of_measurement || "") || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(st.state).trim()) || !Number.isFinite(Number(st.state))) return null;
    return st;
  };
  const sfPower = st => st && domainOf(st.entity_id) === "sensor" && /^(W|kW)$/.test(st.attributes?.unit_of_measurement || "") && (!st.attributes.device_class || st.attributes.device_class === "power") && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(st.state).trim()) && Number.isFinite(Number(st.state)) ? st : null;
  const main = S(c.entity), pw = sf ? sfPower(S(c.power)) : S(c.power), pwS = sf ? sfPower(S(c.power_solar)) : S(c.power_solar), sw = S(c.switch);
  const threshold = c.threshold ?? d.threshold;
  // deux sources de puissance possibles (ex. contacteur réseau + routeur solaire) : on additionne
  const wGrid = powerW(pw), wSolar = powerW(pwS);
  const watts = wGrid === null && wSolar === null ? null : (wGrid || 0) + (wSolar || 0);
  const m = {
    main, pw, pwS, wGrid, wSolar, sw, watts, threshold,
    energy: S(c.energy), energyS: S(c.energy_solar), cost: S(c.cost), remaining: parseRemaining(S(c.remaining)),
    progress: num(S(c.progress)), program: S(c.program), door: S(c.door),
    temp: S(c.temperature), target: S(c.target_temperature),
    ftemp: S(c.freezer_temperature), fdoor: S(c.freezer_door), flex: S(c.flex_temperature),
    level: num(S(c.power_level)), pellets: num(S(c.pellet_level)),
    pool: kind === "pool_pump" || kind === "dosing_pump" ? Object.fromEntries(["ph", "orp", "pressure", "tds", "salt", "chlorine"].map((k) => [k, S(c[k])])) : null,
    fit: FIT_KINDS.includes(kind) ? { incline: S(c.incline), cadence: S(c.cadence), distance: S(c.distance), hr: S(c.heart_rate), kcal: S(c.calories) } : null,
    runtime: parseRemaining(S(c.runtime)), runtimeTotal: parseRemaining(S(c.runtime_total)), usage: parseRemaining(S(c.usage_time)), speed: S(c.speed), bedTemp: num(S(c.bed_temperature)), humidity: num(S(c.humidity)), mode: S(c.mode), window: S(c.window), light: S(c.light), keg: num(S(c.keg_level)), pouring: S(c.pouring), batt: num(S(c.battery_level)), zone2: num(S(c.zone2_temperature)), zone2Ent: S(c.zone2_temperature),
    lampE: S(c.lamp_hours), picMode: S(c.picture_mode), tank: S(c.tank_full), fanSpeed: S(c.fan_speed), targetHum: S(c.target_humidity), cleanW: S(c.clean_water), dirtyW: S(c.dirty_water), pm25: S(c.pm25), filterE: S(c.filter),
    status: "idle", phase: null, alerts: [],
  };
  if (bekoProfile(kind,c)) return bekoReport(m,c,hass);
  if (sf) {
    m.door = sfDoor(m.door); m.fdoor = sfDoor(m.fdoor);
    m.temp = sfTemp(m.temp); m.ftemp = sfTemp(m.ftemp); m.flex = null;
    m.sfCool = sfMode(S(c.samsung_power_cool)); m.sfFreeze = sfMode(S(c.samsung_power_freeze));
  }
  if(kind==="hob"&&localControlHob(c.model)){
    // Local control indicates a user interaction. No heat, zone or power state follows from it.
    const registry=id=>hass.entities?.[id];
    const read=(id,local)=>{
      const s=S(id),r=registry(id),a=s?.attributes;
      if(!id||domainOf(id)!=="binary_sensor"||s?.entity_id!==id||!a||a.restored||a.assumed_state||
         a.unit_of_measurement||(a.device_class&&(local||a.device_class!=="connectivity"))||
         (r?.platform&&r.platform!=="home_connect"))return null;
      if(r?.translation_key && !(local?["local_control"]:["connected","connectivity","appliance_connected"]).includes(r.translation_key))return null;
      const owner=registry(c.entity)?.device_id;
      if(owner&&r?.device_id&&owner!==r.device_id)return null;
      return ["on","off"].includes(s.state)?s.state:null;
    };
    const linked=!c.online||(c.online!==c.entity&&read(c.online,false)==="on");
    const local=linked?read(c.entity,true):null;
    m.status=local==="on"?"in_use":local==="off"?"idle":"unavailable";
    if(local)m.stageText=tr(hass,local==="on"?"gg_local_control":"gg_no_local_control");
    return m;
  }
  if(kind==="hob"&&hobCat_honHobModel(c)){
    const manual=this._cfgIn||c;
    m.honHob=hobCat_honFridgeBinary(manual.entity,S(manual.entity),"running");
    m.honHot=hobCat_honFridgeBinary(manual.hot_status,S(manual.hot_status),"heat");
    m.status=m.honHot==="on"?"residual":m.honHob==="on"?"idle":m.honHob==="off"?"off":"unavailable";
    m.zones=null;m.remaining=null;m.program=null;return m;
  }
  if (ovCat_gagModel(kind,c)||cfGagModel(kind,c)||hobCat_gagModel(kind,c)) {
    const conn = S(c.gaggenau_connectivity), local = S(c.gaggenau_local_control);
    const connected = !c.gaggenau_connectivity || conn?.state === "on";
    if (kind === "hob") {
      // Home Connect exposes local interaction, not element/zone power or surface heat.
      m.status = !connected ? "unavailable" : local?.state === "on" ? "in_use" :
        local?.state === "off" ? "idle" : conn?.state === "on" && !c.gaggenau_local_control ? "idle" : "unavailable";
      if (connected && local?.state === "on") m.stageText = tr(hass,"gg_local_control");
      if (connected && local?.state === "off") m.stageText = tr(hass,"gg_no_local_control");
      if (connected && conn?.state === "on" && !c.gaggenau_local_control) m.stageText = tr(hass,"gg_connected");
    } else {
      const state = String(main?.state ?? "").toLowerCase().trim();
      const status = { inactive:"idle", ready:"ready", delayedstart:"delayed", run:"running", pause:"paused", actionrequired:"paused", finished:"finished", error:"error", aborting:"paused" };
      m.status = connected && Object.hasOwn(status,state) ? status[state] : "unavailable";
      if (connected && Object.hasOwn(status,state)) m.stageText = state === "actionrequired" ? tr(hass,"gg_action_required") : state === "aborting" ? tr(hass,"gg_aborting") : state === "delayedstart" ? tr(hass,"gg_delayed_start") : tr(hass,m.status);
      const ds = connected && m.status !== "unavailable" ? String(S(c.gaggenau_door)?.state ?? "") : "";
      m.wmCls = ds === "open" ? "gg-door-open" : "";
    }
    return m; // never fall through to generic power-based heat/brew/wash/zone estimations
  }
  if(kind==="oven"&&ovCat_whirlpoolModel(kind,c))return ovCat_whirlpoolReport(kind,this._cfgIn||c,m,hass);
  if(kind==="coffee_maker" && siemensEQ(c.style))return siemensEQReport(c,m,hass);
  if(kind==="coffee_maker"&&(neffCoffeeModel(c)||siemensCoffeeModel(c)))return nativeCoffeeReport(c,m,hass);
  if(kind==="coffee_maker"&&mieleCoffeeModel(c))return mieleCoffeeReport(c,m,hass);
  if (kind === "coffee_maker" && dlCoffeeModel(c)) return dlCoffeeReport(this._cfgIn, m, hass);
  if (kind === "coffee_maker" && lmModel(c)) return lmRead(hass, this._cfgIn, m);
  if (kind === "coffee_maker" && melittaCoffee(c)) {
    // Melitta Barista State (PROCESS_LABELS). Busy alone says nothing about the process.
    const raw = domainOf(c.entity) === "sensor" ? main?.state : null;
    const states = {
      Ready: "ready", Brewing: "running", Cleaning: "running", Descaling: "running",
      "Easy Clean": "running", "Intensive Clean": "running", Evaporating: "running",
      "Filter Insert": "attention", "Filter Replace": "attention", "Filter Remove": "attention",
      Busy: "idle", Off: "off"
    };
    m.status = typeof raw === "string" && Object.hasOwn(states, raw) ? states[raw] : "unavailable";
    if (m.status !== "unavailable") m.phaseText = raw;
    return m;
  }
  if (kind === "coffee_maker" && sageCoffeeStyle(c)) {
    const raw = String(main?.state ?? "").trim().toLowerCase();
    m.status = raw === "asleep" ? "standby" : raw === "warming" ? "preheating" : raw === "ready" ? "ready" : "unavailable";
    if (raw === "asleep") m.stageText = tr(hass, "sage_asleep");
    if (raw === "warming") m.stageText = tr(hass, "sage_warming");
    if (raw === "offline") m.stageText = tr(hass, "sage_offline");
    return m;
  }
  if (boschLaundryModel(kind,c)) return boschLaundryReport(m,c,S,hass);
  if (samLaundry(kind,c)) return samReadLaundry(kind,hass,this._cfgIn,m);
  if (siemensLaundryModel(kind,c)) return siemensLaundryReport(this._cfgIn,m,hass);
  if (whirlpoolModel(kind,c)) return whirlpoolReport(kind,this._cfgIn,m,hass);
  if (kind === "dishwasher" && (NEFF_DW.has(c.model) || bshDishProfile(c.model))) return semiIntegratedReport(c,m,hass);
  if (kind==="dishwasher"&&siemensDwModel(c)) return siemensDwReport(c,m,hass);
  if (mieleLaundry(kind, c)) {
    const raw = domainOf(c.entity) === "sensor" ? String(main?.state || "") : "";
    const states = { off: "off", on: "idle", idle: "idle", in_use: "running", pause: "paused", rinse_hold: "paused",
      programmed: "delayed", waiting_to_start: "delayed", reserved: "delayed", program_ended: "finished",
      program_interrupted: "attention", failure: "error", service: "attention", locked: "attention", autocleaning: "running",
      not_connected: "unavailable", default: "unavailable" };
    m.status = Object.hasOwn(states, raw) ? states[raw] : "unavailable";
    const stage = domainOf(c.phase) === "sensor" ? S(c.phase) : null, p = String(stage?.state || "");
    const washer = ["pre_wash","soak","main_wash","rinse","rinse_hold","cleaning","cooling_down","drain","spin","anti_crease","finished","venting","starch_stop","freshen_up_and_moisten","steam_smoothing","hygiene","drying","disinfecting","flex_load_active","automatic_start","paused","cancelled"];
    const dryer = ["program_running","drying","machine_iron","hand_iron_2","normal","normal_plus","cooling_down","hand_iron_1","anti_crease","finished","extra_dry","hand_iron","hygiene_drying","moisten","thermo_spin","timed_drying","warm_air","steam_smoothing","comfort_cooling","rinse_out_lint","rinses","smoothing","slightly_dry","safety_cooling","automatic_start","perfect_dry_active"];
    const phaseSet = kind === "washer" ? washer : kind === "dryer" ? dryer : [...washer, ...dryer].filter(x=>!["flex_load_active","automatic_start","paused","cancelled","perfect_dry_active","hygiene_drying"].includes(x));
    const running = raw === "in_use" || raw === "autocleaning";
    const actual = raw === "in_use" && phaseSet.includes(p);
    // An open door contact suppresses the motion cue, including contradictory stale activity reports.
    m.door = m.status !== "unavailable" && domainOf(c.door) === "binary_sensor" ? S(c.door) : null;
    const stopped = ["rinse_hold","starch_stop","finished","paused","cancelled","automatic_start","flex_load_active"].includes(p);
    if (m.status !== "unavailable") m.phaseText = stateText(hass, main).replace(/_/g," ");
    if (actual) {
      m.phaseText += " · " + stateText(hass, stage).replace(/_/g," ");
      if (["pre_wash","soak","main_wash","cleaning","hygiene","disinfecting"].includes(p)) m.phase = "wash";
      if (["rinse","rinses","rinse_out_lint"].includes(p)) m.phase = "rinse";
      if (["spin","thermo_spin"].includes(p)) m.phase = "spin";
      if (["drying","timed_drying","machine_iron","hand_iron","hand_iron_1","hand_iron_2","normal","normal_plus","extra_dry","slightly_dry","hygiene_drying","warm_air","perfect_dry_active"].includes(p)) m.phase = "dry";
      if (["cooling_down","comfort_cooling","safety_cooling"].includes(p)) m.phase = "cool";
    }
    m.wmCls = !isOn(m.door) && (raw === "autocleaning" || (actual && !stopped)) ? "miele-activity" : "";
    if (isOn(m.door)&&c.show_door_alert!==false) m.alerts.push("door_open");
    if (m.status === "error") m.alerts.push("error");
    const validProgram = domainOf(c.program) === "sensor" && m.program && !BAD.includes(String(m.program.state).toLowerCase());
    if (!running || !validProgram) m.program = null;
    // The official integration reports actual remaining time, not native percentage.
    // Optional user-supplied real percent is accepted only in use, never inferred from power or elapsed time.
    if (raw !== "in_use" || domainOf(c.remaining) !== "sensor" || !Number.isFinite(m.remaining) || m.remaining < 0) m.remaining = null;
    if (raw !== "in_use" || domainOf(c.progress) !== "sensor" || !Number.isFinite(m.progress) || m.progress < 0 || m.progress > 100) m.progress = null;
    m.sw = null;
    return m;
  }
  if (elxLaundry(kind,c)) {
    // Electrolux Status converts string values to Title Case, while other OCP integrations may preserve the raw enum.
    const norm = v => String(v ?? "").trim().toUpperCase().replace(/ +/g,"_");
    const current = domainOf(c.entity) === "sensor" ? norm(main?.state) : "";
    const link = S(c.online), ld = domainOf(c.online);
    const connected = ld === "sensor" ? norm(link?.state) === "CONNECTED" : ld === "binary_sensor" && link?.state === "on";
    const states = { OFF:"off", IDLE:"idle", READY_TO_START:"ready", RUNNING:"running", PAUSED:"paused", DELAYED_START:"delayed", END_OF_CYCLE:"finished", ALARM:"error" };
    m.status = connected && Object.hasOwn(states,current) ? states[current] : "unavailable";
    const run = m.status === "running", phase = domainOf(c.phase) === "sensor" ? S(c.phase) : null, raw = norm(phase?.state);
    // Exact enum in the published EW7F3816DB capability sample and WM/WD/TD community integration catalogs.
    const wash = ["PREWASH","WASH","RINSE","SPIN","STEAM","DRAIN","ANTICREASE","DRY"], dry = ["DRY","ANTICREASE","COOL"], phases = kind === "washer" ? wash : kind === "dryer" ? dry : [...wash,...dry];
    const activePhase = run && phases.includes(raw);
    if (m.status !== "unavailable") m.phaseText = stateText(hass,main).replace(/_/g," ");
    if (activePhase) {
      m.phaseText += " · " + stateText(hass,phase).replace(/_/g," ");
      m.phase = ({PREWASH:"wash",WASH:"wash",RINSE:"rinse",SPIN:"spin",DRY:"dry",COOL:"cool"})[raw] || null;
    }
    m.door = m.status !== "unavailable" && domainOf(c.door) === "binary_sensor" ? S(c.door) : null;
    m.wmCls = activePhase && !isOn(m.door) ? "elx-activity" : "";
    if (isOn(m.door)&&c.show_door_alert!==false) m.alerts.push("door_open");
    if (m.status === "error") m.alerts.push("error");
    const validProgram = ["sensor","select"].includes(domainOf(c.program)) && m.program && !BAD.includes(String(m.program.state).toLowerCase());
    if (!run || !validProgram) m.program = null;
    if (!run || domainOf(c.remaining) !== "sensor" || !Number.isFinite(m.remaining) || m.remaining < 0) m.remaining = null;
    if (!run || domainOf(c.progress) !== "sensor" || !Number.isFinite(m.progress) || m.progress < 0 || m.progress > 100) m.progress = null;
    m.sw = null;
    return m;
  }
  if (kind === "dishwasher" && eluxDishModel(c)) {
    m.eluxDish = eluxDishState(c, main);
    m.status = m.eluxDish === "unknown" ? "unavailable" : m.eluxDish;
    const door = S(c.door);
    m.eluxDoor = domainOf(c.door) === "binary_sensor" ? door?.state === "on" ? "open" : door?.state === "off" ? "closed" : "unknown" : "unknown";
    m.eluxPhase = m.status === "running" && domainOf(c.phase) === "sensor" ? eluxDishPhase(S(c.phase)) : "none";
    if (m.eluxPhase !== "unknown" && m.eluxPhase !== "none") m.phase = m.eluxPhase === "prewash" ? "wash" : m.eluxPhase;
    const reported = !["unknown", "unavailable"].includes(m.eluxDish);
    const actualAlert = (id) => reported && domainOf(id) === "binary_sensor" && S(id)?.state === "on" && S(id)?.attributes?.device_class === "problem";
    m.eluxSalt = actualAlert(c.salt_alert); m.eluxRinse = actualAlert(c.rinse_aid_alert);
    if (m.eluxSalt) m.alerts.push("dishwasher_salt_alert"); if (m.eluxRinse) m.alerts.push("dishwasher_rinse_aid_alert");
    if (m.status === "error") m.alerts.push("error"); if (m.eluxDoor === "open"&&c.show_door_alert!==false) m.alerts.unshift("door_open");
    const duration=eluxDishNumeric(S(c.remaining)), progress=eluxDishNumeric(S(c.progress));
    if (duration == null || duration < 0 || !["running","paused","delayed"].includes(m.status)) m.remaining=null;
    m.progress = progress != null && progress >= 0 && progress <= 100 && ["running","paused"].includes(m.status) ? progress : null;
    // Never infer state/phase from watts or selected program, even if generic cycle estimation is configured.
    return m;
  }
  if(kind==="dishwasher"&&honDishModel(c)){
    const manual=this._cfgIn||c; m.honDish=honDishState(manual.entity,S(manual.entity));
    m.status=({unknown:"unavailable",unmapped:"unavailable",test:"idle",ending:"idle"})[m.honDish]||m.honDish;
    m.honDishPhase=m.honDish==="running"?honDishPhase(manual.phase,S(manual.phase)):"none";
    if(["prewash","wash","rinse","dry"].includes(m.honDishPhase))m.phase=m.honDishPhase==="prewash"?"wash":m.honDishPhase;
    const door=honFridgeBinary(manual.door,S(manual.door),"door");m.honDishDoor=door==="on"?"open":door==="off"?"closed":door;
    if(m.honDishDoor==="open"&&c.show_door_alert!==false)m.alerts.push("door_open");if(m.honDish==="error")m.alerts.push("error");
    const alert=(id)=>honFridgeBinary(id,S(id),"problem")==="on";
    m.honSalt=alert(manual.salt_alert);m.honRinse=alert(manual.rinse_aid_alert);if(m.honSalt)m.alerts.push("dishwasher_salt_alert");if(m.honRinse)m.alerts.push("dishwasher_rinse_aid_alert");
    const r=S(manual.remaining);if(!["running","paused","delayed"].includes(m.honDish)||domainOf(manual.remaining)!=="sensor"||r?.attributes?.unit_of_measurement!=="min"||!/^\d+(?:\.\d+)?$/.test(String(r?.state??"")))m.remaining=null;
    m.program=null;m.door=null;return m;
  }
  if(kind==="dishwasher"&&mieleDwModel(c)){
    const manual=this._cfgIn||c,op=mieleDwState(manual.entity,S(manual.entity));
    m.mieleDw=op; m.main=S(manual.entity);
    const door=mieleDwBinary(manual.door,S(manual.door),"door"), fault=mieleDwBinary(manual.miele_failure,S(manual.miele_failure),"problem")==="on"||op==="failure";
    m.mieleDoor=door==="on"?"open":door==="off"?"closed":door;
    m.mieleFault=fault;
    const rawPhase=mieleDwEnum(manual.phase,S(manual.phase));
    m.mielePhase=op==="in_use"&&!fault?({pre_dishwash:"prewash",main_dishwash:"wash",rinse:"rinse",interim_rinse:"rinse",final_rinse:"rinse",drying:"dry",reactivating:"reactivating",finished:"finished",not_running:"none"})[rawPhase]||"unknown":"none";
    if(op==="in_use"&&!fault&&!["unknown","none"].includes(m.mielePhase))m.phaseText=stateText(hass,S(manual.phase));
    m.status=fault?"error":({off:"off",on:"idle",programmed:"idle",waiting_to_start:"delayed",in_use:"running",pause:"paused",program_ended:"finished",program_interrupted:"paused",idle:"idle",rinse_hold:"paused",service:"idle",autocleaning:"idle"})[op]||"unavailable";
    // Actual operation enum is authoritative, and stale program or watts never start the illustration.
    if(m.mieleDoor==="open"&&c.show_door_alert!==false)m.alerts.push("door_open");if(fault)m.alerts.push("error");
    const remaining=S(manual.remaining);
    if(op!=="in_use"||fault||domainOf(manual.remaining)!=="sensor"||remaining?.attributes?.device_class!=="duration"||remaining?.attributes?.unit_of_measurement!=="min"||!/^\d+(?:\.\d+)?$/.test(String(remaining?.state??"")))m.remaining=null;
    m.door=null;m.program=null;m.progress=null;
    return m;
  }
  if (kind==="dishwasher"&&gagModel(kind,c)) {
    const conn = S(c.gaggenau_connectivity), local = S(c.gaggenau_local_control);
    const connected = !c.gaggenau_connectivity || conn?.state === "on";

      const state = String(main?.state ?? "").toLowerCase().trim();
      const status = { inactive:"idle", ready:"ready", delayedstart:"delayed", run:"running", pause:"paused", actionrequired:"paused", finished:"finished", error:"error", aborting:"paused" };
      m.status = connected && Object.hasOwn(status,state) ? status[state] : "unavailable";
      if (connected && Object.hasOwn(status,state)) m.stageText = state === "actionrequired" ? tr(hass,"gg_action_required") : state === "aborting" ? tr(hass,"gg_aborting") : state === "delayedstart" ? tr(hass,"gg_delayed_start") : tr(hass,m.status);
      const ds = connected && m.status !== "unavailable" ? String(S(c.gaggenau_door)?.state ?? "") : "";
      m.wmCls = ds === "open" ? "gg-door-open" : ""; if(ds==="open"&&c.show_door_alert!==false)m.alerts.push("door_open");

    return m; // never fall through to generic power-based heat/brew/wash/zone estimations
  }
  if(kind==="range_hood"&&connectedWallHood(c)){
    const cfg=this._cfgIn||c;
    const report=(id,domain,key)=>{
      const e=S(id),a=e?.attributes,r=hass.entities?.[id];
      if(!id||domainOf(id)!==domain||!e||(e.entity_id&&e.entity_id!==id)||a?.assumed_state||a?.restored||a?.unit_of_measurement)return;
      if((r?.platform&&r.platform!=="home_connect")||(r?.translation_key&&r.translation_key!==key))return;
      return e;
    };
    const op=report(cfg.entity,"sensor","operation_state");
    const device=hass.entities?.[cfg.entity]?.device_id, other=hass.entities?.[cfg.light]?.device_id;
    const lamp=device&&other&&device!==other?null:report(cfg.light,"light","cooking_lighting");
    const states={inactive:"idle",ready:"ready",delayedstart:"idle",run:"running",pause:"paused",actionrequired:"attention",finished:"finished",error:"error",aborting:"idle"};
    const raw=op?.state,brightness=lamp?.attributes?.brightness;
    m.status=typeof raw==="string"&&Object.hasOwn(states,raw)&&(!op.attributes?.device_class||op.attributes.device_class==="enum")?states[raw]:"unavailable";
    m.lights=lamp?.state==="on"&&(brightness==null||(Number.isInteger(brightness)&&brightness>0&&brightness<=255));
    m.speed=null;m.light=null;m.sw=null;
    if(m.status==="error"||m.status==="attention")m.alerts.push(m.status);
    return m;
  }
  if(kind==="range_hood"&&hoodCat_honHoodModel(c)){
    const manual=this._cfgIn||c,e=S(manual.entity);
    // Native hOn fan state is derived from wind-speed setting, not RPM/airflow.
    m.honHood=!manual.entity?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(manual.entity)!=="fan"?"unknown":e.state==="on"?"on":e.state==="off"?"off":"unknown";
    m.status=m.honHood==="on"?"idle":m.honHood==="off"?"off":"unavailable";
    m.lights=false;m.speed=null;m.light=null;return m;
  }
  if (!sf && main && ["water_heater", "climate"].includes(domainOf(c.entity))) {
    if (!m.temp && main.attributes.current_temperature != null) m.tempVal = main.attributes.current_temperature;
    if (!m.target && main.attributes.temperature != null) m.targetVal = main.attributes.temperature;
    // humidité du thermostat (current_humidity) quand aucun capteur n'est choisi
    if (!c.humidity && Number.isFinite(Number(main.attributes.current_humidity ?? NaN))) m.humidity = Number(main.attributes.current_humidity);
  }
  // déshumidificateur : entité humidifier, humidité mesurée (current_humidity) et consigne (humidity)
  if (main && domainOf(c.entity) === "humidifier") {
    const a = main.attributes || {};
    if (!c.humidity && Number.isFinite(Number(a.current_humidity ?? NaN))) m.humidity = Number(a.current_humidity);
    if (!c.target_humidity && Number.isFinite(Number(a.humidity ?? NaN))) m.targetHumVal = Number(a.humidity);
  }
  if (m.targetHumVal == null) m.targetHumVal = m.targetHum && domainOf(c.target_humidity) === "humidifier"
    ? (Number.isFinite(Number(m.targetHum.attributes.humidity ?? NaN)) ? Number(m.targetHum.attributes.humidity) : null) : num(m.targetHum);
  // une entité climate / water_heater dans temperature ou target_temperature : son état est un mode (« off », « heat »),
  // les valeurs sont dans current_temperature et temperature
  const tOf = (st, key) => (st && ["climate", "water_heater"].includes(domainOf(st.entity_id))
    ? (st.attributes[key] != null && Number.isFinite(Number(st.attributes[key])) ? Number(st.attributes[key]) : null) : num(st));
  if (m.tempVal == null) m.tempVal = tOf(m.temp, "current_temperature");
  if (m.targetVal == null) m.targetVal = tOf(m.target, "temperature");
  m.tempUnit = m.temp?.attributes.unit_of_measurement || hass.config?.unit_system?.temperature || "°C";
  if(kind==="oven" && reportedOvenModel(c.model))return hbgReport(c,m,hass);
  if(kind==="oven"&&ovCat_siemensOvenModel(c))return ovCat_siemensOvenReport(c,m,hass);
  if (kind === "oven" && ovCat_eluxOvenModel(c)) {
    m.eluxOven = ovCat_eluxOvenState(c, main);
    m.tempVal = ovCat_eluxOvenNumeric(S(c.temperature)); m.targetVal = ovCat_eluxOvenNumeric(S(c.target_temperature));
    if (ovCat_eluxOvenNumeric(S(c.remaining)) == null || ovCat_eluxOvenNumeric(S(c.remaining)) < 0) m.remaining = null;
    // An aggregate actual door contact is merely a static symbol. Unknown is not closed.
    m.eluxDoor = domainOf(c.door) === "binary_sensor" && S(c.door)?.state === "on";
  }
  if(kind==="oven"&&ovCat_honOvenModel(c)){
    const manual=this._cfgIn||c;
    m.honOven=ovCat_honFridgeBinary(manual.entity,S(manual.entity),"running");
    m.status=m.honOven==="on"?"idle":m.honOven==="off"?"off":"unavailable";
    const temp=ovCat_honFridgeNumber(manual.temperature,S(manual.temperature)),target=ovCat_honFridgeNumber(manual.target_temperature,S(manual.target_temperature),true);
    m.tempVal=temp?.value??null;m.targetVal=target?.value??null;m.tempUnit=temp?.unit||target?.unit||"°C";
    if(temp&&target&&temp.unit!==target.unit)m.targetVal=null;
    m.remaining=null;m.program=null;m.door=null;
    return m;
  }
  // four à deux cavités (cavities: 2) : température, consigne, temps restant et état de la cavité 2 ; en cuisson d'après l'état (en cours,
  // chauffe…) ou, sans entité d'état, d'après la température ≥ 50 °C
  if (kind === "oven" && !ovCat_eluxOvenModel(c) && (Number(c.cavities) === 2 || c.model===ovCat_BOSCH_DOUBLE_MODEL)) {
    m.dual = true; m.st2 = S(c.status_2);
    m.temp2 = num(S(c.temperature_2)); m.target2 = num(S(c.target_temperature_2)); m.remaining2 = parseRemaining(S(c.remaining_2));
    const raw2 = m.st2 ? String(m.st2.state).toLowerCase() : "";
    const t2u = S(c.temperature_2)?.attributes?.unit_of_measurement || m.tempUnit; // seuil de 50 °C : capteur en °F converti
    m.active2 = c.model===ovCat_BOSCH_DOUBLE_MODEL ? false : m.st2 ? /running|cooking|heating|preheat|en cours|chauff|cuisson|^on$|^true$/.test(raw2) : m.temp2 != null && toDegC(m.temp2, t2u) >= 50;
  }
  // frigo : option temperature_unit (C / F). Les valeurs sont converties depuis l'unité de chaque capteur ; les seuils saisis
  // sont dans l'unité choisie, les seuils par défaut (écrits en °C) sont convertis. Sans l'option, rien ne change.
  if (["fridge", "wine_cooler", "chest_freezer", "drawer_freezer"].includes(kind) && (c.temperature_unit || sf) && window.applianceTemp) {
    m.T = window.applianceTemp(hass, c);
    m.tempUnit = m.T.unit;
    if (m.tempVal != null) m.tempVal = m.T.conv(m.tempVal, m.temp);
    if (m.zone2 != null) m.zone2 = m.T.conv(m.zone2, m.zone2Ent);
  }
  m.nozzles = kind === "printer_3d" ? this._nozzles() : [];
  // bobines AMS (ha-bambulab) ou CFS (Creality, ha_creality_ws : color_hex, selected) : couleur (#RRGGBB ou #RRGGBBAA), matière, reste en %, vide, active ; les noms d'attributs varient selon la version
  m.ams = kind === "printer_3d" ? this._amsIds().map((id) => {
    const st = hass.states[id], a = {}; Object.entries((st && st.attributes) || {}).forEach(([k, v]) => { a[k.toLowerCase().replace(/[^a-z]+/g, "_")] = v; });
    const yes = (v) => v === true || /^(true|on|yes|1)$/i.test(String(v ?? "")), hex = String(a.color ?? a.tray_color ?? a.color_hex ?? "").trim().match(/^#?([0-9a-f]{6})([0-9a-f]{2})?$/i);
    const raw = st ? String(st.state).trim() : "", bad = !st || BAD.includes(raw.toLowerCase()), type = String(a.type ?? a.tray_type ?? "").trim();
    const empty = bad || yes(a.empty) || /^(empty|vide|leer|\?)?$/i.test(raw) || /^empty$/i.test(type), left = a.remaining_filament ?? a.remaining ?? a.remain;
    const pct = left == null || left === "" ? NaN : parseFloat(left);
    return { id, empty, color: hex ? `#${hex[1]}` : null, type: type && type !== "?" ? type : raw, name: raw, pct: pct >= 0 && pct <= 100 ? pct : null, active: !empty && (yes(a.active) || yes(a.in_extruder) || yes(a.in_use) || yes(a.selected)) };
  }) : [];
  if (m.ams.length) p3Slots(hass, c, m);
  if (m.nozzles.length) {
    const t = m.nozzles.map((i) => num(S(i))).filter((v) => v != null);
    if (t.length) m.tempVal = Math.max(...t);
  }

  if (kind === "fridge" && eluxFridgeModel(c)) {
    const manual=this._cfgIn || c; // never treat generic device-picker fallback as exact compartment mapping
    const zones = [["fridge",manual.entity,manual.door,manual.target_temperature],["freezer",manual.freezer_operation,manual.freezer_door,manual.freezer_target_temperature],["flex",manual.flex_operation,manual.flex_door,manual.flex_target_temperature]];
    m.eluxFridge=Object.fromEntries(zones.map(([zone,op,door,target])=>[zone,{ operation:eluxFridgeOperation(op,S(op)),door:eluxFridgeDoor(door,S(door)),target:eluxFridgeTarget(target,S(target),c.temperature_unit) }]));
    const reports=Object.values(m.eluxFridge), ops=reports.map(z=>z.operation).filter(x=>x!=="unmapped");
    m.status=ops.includes("error")?"error":ops.includes("running")?"running":ops.includes("paused")?"paused":ops.includes("idle")?"idle":ops.length&&ops.every(x=>x==="off")?"off":"unavailable";
    m.eluxFridgeUnknown=m.status==="unavailable"&&ops.includes("unknown");
    if(m.status==="error") m.alerts.push("error");
    if(reports.some(z=>z.door==="open")) m.alerts.unshift("door_open");
    // Existing automatic generic temperature slots may contain number setpoints.
    // Named portraits only use explicit target fields; no measured or inferred values.
    m.tempVal=m.ftempVal=m.flexVal=m.targetVal=null; m.door=m.fdoor=null; m.remaining=null; m.program=null;
    return m;
  }

  if(kind==="fridge" && honFridgeModel(c)){
    const manual=this._cfgIn||c, zones=[["fridge",manual.entity,manual.door,manual.fridge_door_2,manual.temperature,manual.target_temperature],["freezer",manual.freezer_quick_mode,manual.freezer_door,manual.freezer_door_2,manual.freezer_temperature,manual.freezer_target_temperature]];
    m.honFridge=Object.fromEntries(zones.map(([zone,q,d1,d2,temp,target])=>{
      const doors=[d1,d2].map(id=>honFridgeReportBinary(id,S(id),"door")).filter(x=>x!=="unmapped");
      const door=doors.includes("on")?"open":doors.includes("unknown")?"unknown":doors.includes("unavailable")?"unavailable":doors.length&&doors.every(x=>x==="off")?"closed":"unmapped";
      return [zone,{quick:honFridgeReportBinary(q,S(q),"running"),door,temp:honFridgeNumber(temp,S(temp)),target:honFridgeNumber(target,S(target),true)}];
    }));
    const zonesReports=Object.values(m.honFridge), qw=zonesReports.map(r=>r.quick);
    m.status=qw.includes("on")?"running":qw.some(x=>x==="off")?"idle":zonesReports.some(z=>z.temp||z.target||["open","closed"].includes(z.door))?"idle":"unavailable";
    m.honFridgeUnknown=m.status==="unavailable"&&qw.includes("unknown");
    if(zonesReports.some(z=>z.door==="open"))m.alerts.push("door_open");
    // A quick-program mode is not compressor/fan telemetry. Ordinary mode remains still.
    // Only explicit actual tempZ1/Z2 sensor inputs are measured; number inputs are target only.
    m.tempVal=m.ftempVal=m.flexVal=m.targetVal=null;m.door=m.fdoor=null;m.remaining=null;m.program=null;
    return m;
  }

  if(kind==="fridge"&&siemensCoolingModel(c,kind))return siemensCoolingReport(c,m,hass,kind);
  if(kind==="fridge"&&lgExactFridge(c)){
    const manual=this._cfgIn||c;
    const report=Object.hasOwn(LG_UK_SIDE,c.model)?lgUkReports(hass,manual):S;
    const doorId=manual.door||manual.entity,door=lgExactDoor(doorId,report(doorId));
    m.lgExactFridge={door,fridge:lgExactTarget(manual.target_temperature,report(manual.target_temperature)),freezer:lgExactTarget(manual.freezer_target_temperature,report(manual.freezer_target_temperature))};
    m.status=["open","closed"].includes(door)||m.lgExactFridge.fridge||m.lgExactFridge.freezer?"idle":"unavailable";
    if(door==="open")m.alerts.push("door_open");
    // Targets are read-only reports of requested values, never measured compartment temperatures.
    m.tempVal=m.ftempVal=m.flexVal=m.targetVal=null;m.temp=m.ftemp=m.flex=null;m.door=m.fdoor=null;m.remaining=null;m.program=null;
    return m;
  }
  const ref = main || sw;
  const mainIds = ["entity", "power", "power_solar", "switch", "switch_low", "switch_high", "temperature", "zone_1", "zone_2", "zone_3", "zone_4", "zone_5", "zone_state_1", "zone_state_2", "zone_state_3", "zone_state_4", "zone_state_5"].map((k) => c[k]).filter(Boolean)
    .concat(kind === "air_fryer" ? basketList(c).map((b) => b.entity) : [])
    .concat(kind === "power_strip" && Array.isArray(c.outlets) ? c.outlets.filter((i) => typeof i === "string" && i) : []); // multiprise : les prises comptent
  // lave-linge / sèche-linge / lave-vaisselle : « none » (SmartThings job_state au repos) est un état valide = au repos, pas « indisponible »
  const noneIdle = CYCLE_KINDS.includes(kind);
  const usable = (sf && !!(m.door || m.fdoor || m.temp || m.ftemp || m.sfCool || m.sfFreeze || pw || pwS)) || mainIds.filter(i => !sf || ![c.temperature,c.power,c.power_solar].includes(i)).some((i) => hass.states[i] && (!BAD.includes(String(hass.states[i].state).toLowerCase()) || (noneIdle && String(hass.states[i].state).toLowerCase() === "none")));
  // LG laundry drawing: more words, more pictures (see LG_MORE)
  const lgPic = ["washer", "washer_dryer", "dryer"].includes(kind) && /^lg/i.test(String(c.model || ""));
  const lgKit = m.kit = lgKitOf(kind, c); // LG kitchen drawing (lg-kitchen.js)
  const lgAir = lgAirOf(kind, c); // LG air conditioner drawing (lg-air.js)
  const lgTv = lgTvOf(kind, c); // LG television drawing (lg-tv.js)
  const lgCare = lgCareOf(kind, c); // LG air purifier, dehumidifier, stick vacuum (lg-care.js)
  if(kind==="drawer_freezer"&&siemensFreezerModel(c,kind))return siemensFreezerReport(c,m,hass,kind);
  if (!usable && !(kind==="hob"&&nativeHob(c)) && !(kind==="range_hood"&&nativeHood(c)) && !(kind==="drawer_freezer"&&c.model===BOSCH_FREEZER_MODEL) && !(kind==="oven"&&categoryOvenModel(c)) && !(kind==="fridge"&&Object.hasOwn(BOSCH_FRIDGES,c.model)) && !(kind === "printer_3d" && main && String(main.state).toLowerCase() === "unknown" && egState(hass, c, m.progress))) { m.status = "unavailable"; if(kind==="dishwasher"&&Object.hasOwn(BOSCH_DISHWASHERS,c.model)){m.boschDwReport=true;m.boschDwRaw=String(main?.state??"unknown").toLowerCase();m.remaining=null;m.progress=null;m.program=null;} if (kind === "printer_3d") p3Extra(hass, c, m); if (lgPic || lgKit || (kind === "ceiling_fan" && lgLaundry(c, LG_CARE[kind]))) { const st = main || hass.states[mainIds[0]]; m.sy = st && String(st.state).toLowerCase() === "unknown" ? "unknown" : "nolink"; if (m.sy === "unknown") m.wmText = tr(hass, "unknown"); } if (lgAir) this._lgAir(m, S); if (lgTv) this._lgTv(m); if (lgCare) this._lgCare(m, S); return m; }
  let base = null;
  const lgA = lgPic && main && main.attributes ? main.attributes : {}, lgRun = typeof lgA.run_state === "string";
  const word = !main ? "" : !lgPic ? String(main.state).toLowerCase()
    : lgRun && /^(on|off)$/i.test(main.state) ? (lgA.error_state === "on" ? "error" : main.state === "on" ? lgWord(lgA.run_state) : lgA.run_completed === "on" ? "end" : "power_off") : lgWord(main.state);
  const lg = main && (lgPic || ["washer", "washer_dryer"].includes(kind)) ? (lgPic && kind === "dryer" && LG_DRY[word]) || (lgPic && LG_MORE[word]) || LG_WASH[word] || null : null;
  if (ref) {
    const s = main && lgPic ? word : String(ref.state).toLowerCase();
    const dom = domainOf(main ? c.entity : c.switch);
    if (lg) { base = lg.st || "running"; if (base === "error") m.alerts.push("error"); }
    // LG ThinQ dryer, dishwasher: "initial" (switched on, nothing started), "reserved" (delayed start) and "error" are not a running cycle
    else if (noneIdle && /^(none|initial|reserved|error|frozen_prevent_(initial|pause))$/.test(s)) { base = "idle"; if (s === "error") m.alerts.push("error"); }
    else if (noneIdle && WD_DONE.includes(s)) base = "finished";
    else if (noneIdle && WD_STOPPED.includes(s)) base = "idle";
    else if (noneIdle && WASH_PAUSED.includes(s)) base = "paused";
    else if (BAD.includes(s)) base = null;
    else if (DONE_STATES.includes(s)) base = "finished";
    else if (OFF_STATES.includes(s)) {
      base = ["standby", "veille", "espera", "en espera", "reposo"].includes(s) ? "standby"
        : ["idle", "inactive", "inactif", "ready", "stopped", "stop", "pause", "paused", "pausar", "parado", "pausa por retirada de cesta", "precalentamiento en pausa"].includes(s) ? "idle"
        : ["input_boolean", "binary_sensor"].includes(dom) ? "idle" : "off";
    }
    // a plug/switch being "on" only means powered: let the power sensor decide
    else if (["switch", "light", "water_heater", "climate", "fan"].includes(dom)) base = "on";
    // input_boolean / binary_sensor "on", or a descriptive sensor state, means running
    else base = "running";
  }
  const refBase = base; // état lu dans l'entité, avant toute déduction par la puissance
  /* un état explicite (binary_sensor / input_boolean) prime sur la puissance : la prise peut être coupée alors que l'appareil tourne */
  const explicitState = !!main && ["input_boolean", "binary_sensor"].includes(domainOf(c.entity)) && !BAD.includes(String(main.state).toLowerCase());
  if (base === null && !pw && !pwS && ref) base = "unavailable";
  const powered = watts !== null && watts > threshold;
  if (base === "on" || base === null) {
    if (watts !== null) base = powered ? "running" : (base === "on" ? "standby" : "idle");
    else base = base === "on" ? "running" : "idle";
  }
  if (base === "finished" && powered) base = "running";
  if (sw && String(sw.state).toLowerCase() === "off" && base !== "unavailable") base = "off";
  m.wm = lg && base === (lg.st || "running") ? lg : null;
  if (m.wm && lgRun && !m.wm.txt) m.wmText = /^-?$/.test(lgA.run_state) ? tr(hass, m.wm.st || "running") : /^@/.test(lgA.run_state) ? (word.charAt(0).toUpperCase() + word.slice(1)).replace(/_/g, " ") : lgA.run_state;

  m.solarHeat = kind === "water_heater" && wSolar !== null && wSolar > threshold;
  if (kind === "water_heater") {
    // eau chaude restante : hot_water_level (%) ou hot_water_volume (L) ; tank_volume (L, nombre ou entité) fait le lien entre les deux
    const lvl = num(S(c.hot_water_level)), vol = num(S(c.hot_water_volume));
    const cap = typeof c.tank_volume === "string" ? num(S(c.tank_volume)) : Number(c.tank_volume);
    const capOk = Number.isFinite(cap) && cap > 0;
    const pct = lvl != null ? lvl : vol != null && capOk ? (vol / cap) * 100 : null;
    m.hotPct = pct == null ? null : Math.max(0, Math.min(100, pct));
    m.hotL = vol != null ? vol : lvl != null && capOk ? (lvl * cap) / 100 : null;
    // deuxième sonde : température de l'eau chaude en sortie (outlet_temperature), à côté de la sonde de chauffe (temperature)
    m.outletVal = num(S(c.outlet_temperature));
    // détecteur de fuite à côté du ballon (#989) : alerte, flaque sous le dessin
    m.leak = isOn(S(c.leak));
    if (m.leak) m.alerts.push("water_leak");
    if (base === "off" || base === "unavailable") m.status = base;
    else if (powered || (watts === null && base === "running")) m.status = "heating";
    else m.status = "ready";
  } else if (kind === "oven") {
    // Home Connect supplies an operation report, not proof of energised heating
    // elements, fan speed, steam, microwave power or a specific cooking programme.
    // Legacy power/manual-temperature configurations retain their existing state model.
    const bosch=!categoryOvenLegacy(c)&&Object.hasOwn(ovCat_BOSCH_OVENS,c.model)&&c.view!=="side"&&Number(c.cavities)!==2;
    const raw=String(main?.state??"unknown").toLowerCase(), doorRaw=String(m.door?.state??"").toLowerCase();
    if(doorRaw==="open"&&domainOf(c.door)==="sensor") m.door={...m.door,state:"on"};
    if(ovCat_samsungBespokeOven(c)){
      const dual=ovCat_samsungBespokeOven(c).dual&&Number(c.cavities)!==1;
      m.sovJob=ovCat_samsungOvenJob(main);m.sovJob2=dual?ovCat_samsungOvenJob(S(c.status_2)):null;
      m.status=m.sovJob.status;m.dual=dual;m.active2=!!m.sovJob2?.active;
      m.tempVal=ovCat_samsungOvenTemperature(m.temp);m.temp2=dual?ovCat_samsungOvenTemperature(S(c.temperature_2)):null;
      if(m.tempVal===null)m.temp=null;
      m.targetVal=ovCat_samsungOvenTemperature(m.target,true);m.target2=dual?ovCat_samsungOvenTemperature(S(c.target_temperature_2),true):null;
      m.targetUnit=m.target?.attributes?.unit_of_measurement;
      m.temp2Unit=S(c.temperature_2)?.attributes?.unit_of_measurement;
      m.target2Unit=S(c.target_temperature_2)?.attributes?.unit_of_measurement;
      m.remaining2=dual?parseRemaining(S(c.remaining_2)):null;
      if(m.door && (domainOf(m.door.entity_id)!=="binary_sensor"||!["on","off"].includes(m.door.state)))m.door=null;
      // Program/target/remaining may be displayed as supplied, never as active heat.
      m.sw=null;
    } else if(m.eluxOven){
      m.status=m.eluxOven==="unknown"?"unavailable":m.eluxOven;if(m.status==="error")m.alerts.push("error");
    } else if(c.model===ovCat_BOSCH_DOUBLE_MODEL){
      // Home Connect's appliance operation is not a report for a particular cavity.
      // Each optional separate cavity sensor must really identify that cavity. No
      // inference from target temperature, wattage, program, other cavity or an
      // appliance-wide power switch, and no inferred heating elements/steam.
      m.boschDouble=true;m.boschReport=true;m.boschRaw=raw;
      const ownStates={inactive:"off",off:"off",ready:"idle",idle:"idle",standby:"idle",delayedstart:"idle",run:"running",running:"running",pause:"paused",paused:"paused",finished:"finished",done:"finished",actionrequired:"attention",error:"error",fault:"error",aborting:"idle",on:"powered",heating:"heating",preheating:"preheating",cooking:"running"};
      const cavityStates={run:"running",running:"running",heating:"running",preheating:"running",cooking:"running",pause:"paused",paused:"paused",finished:"finished",done:"finished",error:"error",fault:"error",actionrequired:"attention",off:"off",inactive:"off",ready:"idle",idle:"idle",standby:"idle",on:"powered",powered:"powered"};
      const separate=(id,other)=>id&&id!==c.entity&&id!==other?S(id):null;
      const a=separate(c.status_1,c.status_2),b=separate(c.status_2,c.status_1);
      const state=(st,id)=>{const v=String(st?.state??"").trim().toLowerCase();return !id?"missing":!st?"unavailable":v==="unknown"?"unknown":Object.hasOwn(cavityStates,v)?cavityStates[v]:"unavailable";};
      const ca=state(a,c.status_1),cb=state(b,c.status_2),reports=[ca,cb];
      const swInvalid=!!c.switch&&(!sw||BAD.includes(String(sw.state).toLowerCase())),swOff=sw&&String(sw.state).toLowerCase()==="off";
      const open=doorRaw==="open"||doorRaw==="on",locked=doorRaw==="locked";
      const valid=reports.some(x=>!["missing","unknown","unavailable"].includes(x));
      m.status=swInvalid?"unavailable":c.entity&&!Object.hasOwn(ownStates,raw)?"unavailable":swOff?"off":c.entity?ownStates[raw]:reports.includes("error")?"error":reports.includes("running")?"running":reports.includes("paused")?"paused":reports.includes("attention")?"attention":watts!=null&&watts>threshold||sw&&isOn(sw)?"powered":valid||open||locked||doorRaw==="closed"?"idle":watts!=null?"off":"unavailable";
      if(m.status==="error")m.alerts.push("error");if(m.status==="attention")m.alerts.push("attention");
      if(ovCat_badBoschSensor(m.temp))m.tempVal=null;if(ovCat_badBoschSensor(m.target))m.targetVal=null;
      const secondaryAllowed=m.status!=="unavailable"&&m.status!=="off"&&m.status!=="error";
      m.bdoSt1=secondaryAllowed?a:null;m.st2=secondaryAllowed?b:null;
      const canAnimate=secondaryAllowed&&!open&&["running","heating","preheating","powered"].includes(m.status);
      const present=(v)=>secondaryAllowed?v:v==="missing"?"missing":m.status==="off"&&v==="off"?"off":"unavailable";
      m.bdoCavities=[{status:present(ca),motion:canAnimate&&ca==="running"},{status:present(cb),motion:canAnimate&&cb==="running"}];
      // Primary operation is shown only as an appliance-level central symbol.
      const overallRun=!!c.entity&&["running","heating","preheating"].includes(m.status);
      m.boschCycle=overallRun&&!open;m.boschDoor=m.status!=="unavailable"&&open;m.boschLocked=m.status!=="unavailable"&&locked;
      const p=S(c.progress),u=String(p?.attributes?.unit_of_measurement||"").trim(),v=ovCat_boschDecimal(p?.state);
      m.progress=overallRun&&u==="%"&&v!==null&&v>=0&&v<=100?v:null;
      if(!overallRun){m.remaining=null;m.program=null;}
      if(!secondaryAllowed||ovCat_badBoschSensor(S(c.temperature_2))||c.temperature_2===c.temperature)m.temp2=null;
      if(!secondaryAllowed||ovCat_badBoschSensor(S(c.target_temperature_2))||c.target_temperature_2===c.target_temperature)m.target2=null;
      if(!secondaryAllowed||cb!=="running"||c.remaining_2===c.remaining)m.remaining2=null;
      if(m.status==="unavailable"){m.tempVal=null;m.targetVal=null;}
    }else if(bosch){
      if(ovCat_badBoschSensor(m.temp))m.tempVal=null;if(ovCat_badBoschSensor(m.target))m.targetVal=null;
      m.boschReport=true;
      const states={inactive:"off",off:"off",ready:"idle",idle:"idle",delayedstart:"idle",run:"running",running:"running",pause:"paused",paused:"paused",finished:"finished",actionrequired:"attention",error:"error",aborting:"idle",on:"powered",heating:"heating",preheating:"preheating"};
      m.status=Object.hasOwn(states,raw)?states[raw]:"unavailable";
      m.boschRaw=raw;
      if(m.status==="error")m.alerts.push("error");
      if(m.status==="attention")m.alerts.push("attention");
      if(m.status==="unavailable") {m.tempVal=null;m.targetVal=null;m.remaining=null;m.progress=null;m.program=null;}
      // Explicit power switch overrides when actually off; cannot run on stale data.
      if(sw&&String(sw.state).toLowerCase()==="off"&&m.status!=="unavailable")m.status="off";
      if(c.switch&&(!sw||BAD.includes(String(sw.state).toLowerCase()))) m.status="unavailable";
      const p=S(c.progress), unit=String(p?.attributes?.unit_of_measurement||"").trim(), val=ovCat_boschDecimal(p?.state);
      m.progress=m.status==="running"&&p&&!BAD.includes(String(p.state).toLowerCase())&&String(p.state).trim()&&unit==="%"&&val!==null&&val>=0&&val<=100?val:null;
      if(!["running","heating","preheating"].includes(m.status)) {m.remaining=null;m.program=null;}
      if(m.status==="unavailable") {m.tempVal=null;m.targetVal=null;}
      m.boschCycle=m.status==="running"&&doorRaw!=="open"&&doorRaw!=="on";
    } else {
      if (["off", "idle", "standby", "unavailable", "finished"].includes(base)) m.status = base === "standby" ? "off" : base;
      else if (m.tempVal != null && m.targetVal != null && m.tempVal < m.targetVal - 5) m.status = "preheating";
      else m.status = "heating";
    }
    if(!m.boschDouble){
      m.boschDoor=bosch&&m.status!=="unavailable"&&(doorRaw==="open"||doorRaw==="on");
      m.boschLocked=bosch&&m.status!=="unavailable"&&doorRaw==="locked";
    }
  } else if (kind === "pellet_stove") {
    const raw = main ? `${main.state} ${main.attributes.hvac_action || ""} ${main.attributes.status || ""}`.toLowerCase() : "";
    const ign = c.ignition_threshold ?? 250;
    const byPower = () => (watts > ign ? "ignition" : powered ? "heating" : "standby");
    if (/alarm|alarme|error|erreur|d[eé]faut|fault|bloqu|block/.test(raw)) m.status = "alarm";
    else if (/allum|ignit|d[eé]marr|start|pr[eé]chauf|preheat|charg/.test(raw)) m.status = "ignition";
    else if (/extin|shut.?down|cool|refroid|clean|nettoy/.test(raw)) m.status = "extinguishing";
    else if (base === "off" || base === "unavailable") m.status = base;
    else if (main && ["climate", "water_heater"].includes(domainOf(c.entity))) {
      const act = String(main.attributes.hvac_action || "").toLowerCase();
      m.status = act === "off" ? "off" : act === "heating" ? (watts !== null ? (watts > ign ? "ignition" : "heating") : "heating")
        : act ? "standby" : (watts !== null ? byPower() : "heating");
    }
    else if (/eco|veille|standby|attente|wait/.test(raw)) m.status = "standby";
    else if (watts !== null) m.status = base === "idle" && !powered ? "off" : byPower();
    else m.status = base === "running" ? "heating" : base === "standby" ? "standby" : "off";
    if (m.pellets != null && m.pellets < (c.pellet_alert ?? 15)) m.alerts.push("pellets_low");
  } else if (kind === "dosing_pump") {
    m.status = base === "running" ? "dosing" : base;
  } else if (kind === "projector_screen") {
    // écran de projection (cover : position 0-100 %, 100 = déroulé ; switch / input_boolean : on = déroulé) : ouvert / fermé / en mouvement
    // invert_position : écran piloté par un module de volet roulant (100 % = écran entièrement enroulé, 0 % = déployé) : tout est inversé
    const inv = c.invert_position === true, sv = main ? String(main.state).toLowerCase() : "", cp = main && main.attributes ? Number(main.attributes.current_position) : NaN;
    m.scrPos = Number.isFinite(cp) ? Math.max(0, Math.min(1, inv ? 1 - cp / 100 : cp / 100)) : /^(open|opening|on)$/.test(sv) !== inv ? 1 : 0;
    m.scrHasPos = Number.isFinite(cp);
    const sOpen = inv ? "screen_closed" : "screen_open", sClosed = inv ? "screen_open" : "screen_closed";
    m.status = !main || sv === "unavailable" ? "unavailable" : sv === "opening" ? (inv ? "screen_closing" : "screen_opening") : sv === "closing" ? (inv ? "screen_opening" : "screen_closing") : /^(open|on)$/.test(sv) ? sOpen : sClosed;
  } else if (kind === "projector_lift") {
    // ascenseur de vidéoprojecteur (#1007) : cover (position 0-100 %, 100 = descendu ; ouvrir = descendre) ou switch / input_boolean
    // (on = descendu) ; invert_position : module où 100 % = remonté. Faisceau : projecteur descendu, et allumé si l'entité projector est réglée
    const inv = c.invert_position === true, sv = main ? String(main.state).toLowerCase() : "", cp = main && main.attributes ? Number(main.attributes.current_position) : NaN;
    m.liftPos = Number.isFinite(cp) ? Math.max(0, Math.min(1, inv ? 1 - cp / 100 : cp / 100)) : /^(open|opening|on)$/.test(sv) !== inv ? 1 : 0;
    m.liftHasPos = Number.isFinite(cp);
    const lDown = inv ? "lift_up" : "lift_down", lUp = inv ? "lift_down" : "lift_up";
    m.status = !main || sv === "unavailable" ? "unavailable" : sv === "opening" ? (inv ? "lift_raising" : "lift_lowering") : sv === "closing" ? (inv ? "lift_lowering" : "lift_raising")
      : Number.isFinite(cp) ? (m.liftPos >= 0.98 ? "lift_down" : m.liftPos <= 0.02 ? "lift_up" : "lift_partial") : /^(open|on)$/.test(sv) ? lDown : lUp;
    const pj = S(c.projector), pv = pj ? String(pj.state).toLowerCase() : "";
    m.beam = m.status === "lift_down" && (!c.projector || /^(on|playing|paused|idle|buffering)$/.test(pv));
  } else if (kind === "infrared_panel") {
    m.status = base === "running" ? "heating" : base;
  } else if (FIT_KINDS.includes(kind)) {
    m.status = base === "running" ? "in_use" : base;
  } else if (kind === "pool_pump") {
    m.status = base === "running" ? "filtering" : base;
    // piscine : manque d'eau (capteur ou détecteur de porte) = alerte rouge ; présence = tuile
    if (isOn(S(c.low_water))) m.alerts.push("low_water");
    m.presence = S(c.presence);
  } else if (kind === "printer") {
    // imprimante / scanner sur prise connectée : puissance > print_threshold (100 W) = impression, > scan_threshold (45 W) = numérisation,
    // >= standby_threshold (1 W) = veille ; une entité d'état texte (IPP...) prime si elle le dit explicitement
    const raw = main && !["switch", "light", "input_boolean", "binary_sensor"].includes(domainOf(c.entity)) ? String(main.state).toLowerCase() : "";
    if (base === "unavailable" || base === "off" || (sw && !isOn(sw))) m.status = base === "unavailable" ? base : "off";
    // « stopped » (IPP) : l'imprimante attend une intervention (papier, encre, capot…)
    else if (/error|erreur|jam|bourrage|fault|d[eé]faut|^stopped$/.test(raw)) m.status = "failed";
    else if (/scan|num[eé]ris/.test(raw)) m.status = "scanning";
    else if (/print|impress|processing|busy/.test(raw)) m.status = "printing";
    else if (watts !== null) m.status = watts > (c.print_threshold ?? c.threshold ?? 100) ? "printing" : watts > (c.scan_threshold ?? 45) ? "scanning" : watts >= (c.standby_threshold ?? 1) ? "standby" : "off";
    // capteur d'état texte sans prise (Brother, IPP…) : veille / prête / en attente = veille ; sommeil profond, éteinte = éteinte
    else if (raw && /deep.?sleep|hibernat|power.?off|[eé]teint|sommeil.?prof/.test(raw)) m.status = "off";
    else if (raw && /idle|ready|wait|sleep|standby|veille|attente|pr[eê]t|warm|cool|chauff|refroid|inactive/.test(raw)) m.status = "standby";
    else m.status = base === "running" || base === "on" ? "standby" : "off";
    // niveaux d'encre (barres colorées), quel que soit le modèle : noir, cyan, magenta, jaune, ou une cartouche tri-couleur (ink_color).
    // Cyan, magenta et jaune pointant vers le même capteur (cartouche tri-couleur) donnent une seule jauge « Couleur ».
    {
      let inks = [["k", "ink_black", c.ink_black], ["c", "ink_cyan", c.ink_cyan], ["m", "ink_magenta", c.ink_magenta], ["y", "ink_yellow", c.ink_yellow], ["t", "ink_color", c.ink_color]].filter((x) => x[2]);
      const cmy = inks.filter((x) => ["c", "m", "y"].includes(x[0]));
      if (cmy.length > 1 && cmy.every((x) => x[2] === cmy[0][2]) && !inks.some((x) => x[0] === "t" && x[2] !== cmy[0][2])) {
        inks = inks.filter((x) => !["c", "m", "y", "t"].includes(x[0])).concat([["t", "ink_color", cmy[0][2]]]);
      }
      if (inks.length) {
        const low = Number(c.ink_low) > 0 ? Number(c.ink_low) : 15;
        m.ink = inks.map(([k, key, id]) => { const v = num(S(id)); return { k, key, id, v: v == null ? null : Math.max(0, Math.min(100, v)), low: v != null && v < low }; });
        if (m.ink.some((i) => i.low) && m.status !== "unavailable") m.alerts.push("ink_low");
      }
    }
    // Brother MFC-J5955DW, Epson ET-2850 : message de l'imprimante (alerte)
    if (/^brother|mfc.?j5955|^epson|ecotank|et.?285/i.test(String(c.model || ""))) {
      const msg = c.status_message ? S(c.status_message) : null, mt = msg ? String(msg.state).trim() : "";
      if (mt && !BAD.includes(mt.toLowerCase()) && !/^(ok|ready|idle|waiting|sleep|none|no error|aucun|pr[eê]te?|normal|(en )?espera|listo|lista|reposo|inactiv[oa]|ninguno|sin errores?|bereit|leerlauf|in attesa|pronto|inattiv[oa]|em espera|pronta)$/i.test(mt)) m.alerts.push(mt);
    }
  } else if (kind === "printer_3d") {
    const raw = main ? `${main.state}`.toLowerCase() : "";
    m.eg = egState(hass, c, m.progress); // Elegoo: its own table (printer_3d_elegoo.js)
    if (m.eg) m.status = m.eg.status;
    else if (/fail|error|erreur|[eé]chec|^shutdown$/.test(raw)) m.status = "failed"; // « shutdown » : Klipper arrêté sur défaut
    else if (/paus/.test(raw)) m.status = "paused";
    else if (/finish|done|complete|termin|fini/.test(raw)) m.status = "finished";
    else if (/prepar|heat|chauff|preheat|calibr|level|homing|init|^startup$|^processing$/.test(raw)) m.status = "heating";
    // Creality (ha_creality_ws) : autotest ; travail arrêté (« stopped », ou « cancelled » de Moonraker), à ne pas confondre avec prêt ou en cours
    else if (raw === "self-testing") m.status = "self_test";
    // drawn Prusa printers (PrusaLink, Prusa Connect): "busy" is not a print, "attention" waits for someone, "idle" is not yet "ready" (set on the printer for the next job); the MK4 and MK3 photos show "busy" and "attention" too
    else if ((prModel(c.model) && /^(busy|attention|idle)$/.test(raw)) || (prPhoto(c.model) && /^(busy|attention)$/.test(raw))) m.status = raw;
    else if (/^(stopped|cancell?ed)$/.test(raw)) m.status = "stopped";
    else if (/print|running|impression|en cours|busy|slicing/.test(raw)) m.status = "printing";
    else if (/offline|hors ligne/.test(raw)) m.status = "off";
    else if (/idle|ready|pr[eê]t|operational|standby/.test(raw)) m.status = powered ? "printing" : "ready";
    else if (base === "running") m.status = "printing";
    else if (base === "standby" || base === "idle") m.status = main || sw ? "ready" : "off";
    else m.status = base;
    // lampe de la tête : l'entité light si elle est configurée, sinon allumée pendant la chauffe et l'impression
    m.lights = m.light ? isOn(m.light) : ["printing", "heating", "self_test"].includes(m.status);
    p3Extra(hass, c, m);
  } else if (kind === "radiator") {
    const isClimate = main && domainOf(c.entity) === "climate";
    const act = isClimate ? String(main.attributes.hvac_action || "").toLowerCase() : "";
    m.radMode = modeOf(m, main, c);
    if (base === "unavailable") m.status = "unavailable";
    else if (m.radMode === "off" || base === "off" || act === "off" || (isClimate && main.state === "off")) m.status = "off";
    else if (act === "heating" || (watts != null && powered) || (watts == null && !isClimate && base === "running")) m.status = "heating";
    else m.status = "standby";
    m.heat = m.status !== "heating" ? 0 : watts != null ? Math.max(0.3, Math.min(1, watts / (c.max_power || 1500))) : 0.8;
    if (isOn(m.window)) m.alerts.push("window_open");
  } else if (kind === "hob") {
    if(Object.hasOwn(hobCat_BOSCH_HOBS,c.model)){
      // Native Home Connect cooktop power/local control is not a zone report.
      // Never spread overall watts or status across zones, nor infer residual heat.
      m.boschHob=true;const n=["five-round","right-flex"].includes(hobCat_BOSCH_HOBS[c.model][3])?5:4;
      const raw=String(main?.state??"").toLowerCase(),invalid=!!c.entity&&(!main||BAD.includes(raw));
      const off=["off","inactive","standby"].includes(raw),fault=raw==="error"||raw==="fault";
      const read=(st)=>{
        if(!st||BAD.includes(String(st.state).toLowerCase()))return null;
        const t=String(st.state).trim().toLowerCase(),u=String(st.attributes?.unit_of_measurement||"").trim(),v=hobCat_boschDecimal(t);
        if(["off","idle","inactive","0"].includes(t))return {on:false,text:"0",res:false};
        if(["hot","residual","residual_heat","h"].includes(t))return {on:false,text:"H",res:true};
        if(["on","running","active","cooking","heating"].includes(t))return {on:true,text:"ON",res:false};
        if(["boost","p"].includes(t))return {on:true,text:"P",res:false};
        if(v===null||v<0)return null;
        if(u==="%"&&v<=100)return {on:v>0,text:`${v}%`,res:false};
        if(["W","kW"].includes(u))return {on:v>0,text:`${v}${u}`,res:false};
        if(!u&&v<=9)return {on:v>0,text:String(v),res:false};
        return null;
      };
      const zones=Array.from({length:n},(_,i)=>{
        if(invalid||fault)return null;
        const lv=read(S(c[`zone_${i+1}`])),id=c[`zone_state_${i+1}`];
        let report=id?read(S(id)):lv;
        if(id&&report?.on&&lv?.on)report={...report,text:lv.text};
        if(off&&report?.on)return null;
        return report;
      });
      m.zones=zones.map(z=>z?.on?1:0);m.residualZones=zones.map(z=>!!z?.res);m.boschZoneText=zones.map(z=>z?.text??"—");m.activeZones=m.zones.filter(Boolean).length;
      m.status=invalid?"unavailable":fault?"error":m.activeZones?"cooking":m.residualZones.some(Boolean)?"residual":off?"off":raw==="on"||raw==="run"||raw==="running"||raw==="active"||watts>threshold?"powered":zones.some(Boolean)?"idle":main?"idle":"unavailable";
      if(fault)m.alerts.push("error");
    }else{
    const zp = c.zone_power || 1500;
    const lvlOf = (st) => {
      if (!st || BAD.includes(String(st.state).toLowerCase())) return null;
      const t = String(st.state).toLowerCase(), n = parseFloat(t), u = String(st.attributes.unit_of_measurement || "");
      if (/boost|^p$|power/.test(t)) return 9;
      if (["off", "arret", "arrêt", "0"].includes(t)) return 0;
      if (!Number.isFinite(n)) return t === "on" ? 5 : 0;
      if (u === "W") return Math.max(0, Math.min(9, Math.round(n / zp * 9)));
      if (u === "kW") return Math.max(0, Math.min(9, Math.round(n * 1000 / zp * 9)));
      if (u === "%") return Math.max(0, Math.min(9, Math.round(n / 100 * 9)));
      return Math.max(0, Math.min(9, Math.round(n)));
    };
    let zl = [1, 2, 3, 4].map((i) => lvlOf(S(c[`zone_${i}`])));
    if (zl.every((v) => v == null)) {
      // no per-zone data: spread the total power over zones (front-left, back-right, front-right, back-left)
      zl = [0, 0, 0, 0];
      if (base !== "off" && base !== "unavailable" && watts != null && watts > threshold) {
        const n = Math.max(1, Math.min(4, Math.ceil(watts / (zp * 1.4))));
        const per = watts / n;
        const lv = Math.max(1, Math.min(9, Math.round(per / zp * 9)));
        [0, 3, 1, 2].slice(0, n).forEach((z) => { zl[z] = lv; });
      } else if (watts == null && base === "running") {
        // pas de capteur de puissance : l'état de `entity` (binary_sensor, sensor d'état "run"…) suffit pour « en marche »
        zl[0] = 5;
      }
    } else zl = zl.map((v) => v ?? 0);
    const now = Date.now(), keep = (c.residual_minutes ?? 10) * 60000;
    this._hot = this._hot || [0, 0, 0, 0];
    zl.forEach((v, i) => { if (v > 0 && !lgKit) this._hot[i] = now; });
    m.zones = zl;
    m.residualZones = zl.map((v, i) => v === 0 && this._hot[i] && now - this._hot[i] < keep);
    m.activeZones = zl.filter((v) => v > 0).length;
    if (base === "unavailable") m.status = "unavailable";
    else if (m.activeZones > 0) m.status = "cooking";
    else if (m.residualZones.some(Boolean)) m.status = "residual";
    else m.status = "off";
    }
  } else if (kind === "vmc") {
    const sp = m.speed ? String(m.speed.state).toLowerCase() : "";
    const spn = num(m.speed);
    const hi = c.high_threshold ?? 35;
    // entité fan : preset_mode (texte) puis percentage, si aucun capteur `speed` n'est fourni
    const isFan = !m.speed && main && domainOf(c.entity) === "fan";
    const fPre = isFan ? String(main.attributes.preset_mode || "").toLowerCase() : "", fPct = isFan ? Number(main.attributes.percentage) : NaN;
    // VMC simple flux à deux interrupteurs (petite / grande vitesse) : grande vitesse allumée = vitesse 2, petite = vitesse 1
    const swL = c.switch_low ? hass.states[c.switch_low] : null, swH = c.switch_high ? hass.states[c.switch_high] : null;
    if (swL || swH) {
      m.status = swH && isOn(swH) ? "speed2" : swL && isOn(swL) ? "speed1" : [swL, swH].every((s) => !s || BAD.includes(String(s.state).toLowerCase())) ? "unavailable" : "off";
    } else if (base === "off" || base === "unavailable") m.status = base;
    else if (isFan && /boost|grande|high|max|rapide|fast|gv/.test(fPre)) m.status = "speed2";
    else if (isFan && /petite|low|eco|lente|slow|min|pv|auto|normal/.test(fPre)) m.status = "speed1";
    else if (isFan && Number.isFinite(fPct) && fPct > 0) m.status = fPct > 60 ? "speed2" : "speed1";
    else if (m.speed && !BAD.includes(sp) && /boost|grande|high|max|rapide|fast|gv/.test(sp)) m.status = "speed2";
    else if (m.speed && !BAD.includes(sp) && /petite|low|eco|lente|slow|min|pv|auto|normal/.test(sp)) m.status = "speed1";
    else if (spn != null && spn > 0) m.status = (String(m.speed.attributes.unit_of_measurement || "") === "%" ? spn > 60 : spn >= 2) ? "speed2" : "speed1";
    else if (spn === 0) m.status = "off";
    else if (watts != null) m.status = watts > hi ? "speed2" : powered ? "speed1" : (base === "standby" ? "standby" : "off");
    else m.status = base === "running" ? "speed1" : base;
    // Ventoxx Harmony (push-pull) : entité de sens (Befúvás = soufflage, Elszívás = extraction, Inaktív) avec attributs speed (1-3) et dstate (1 = extraction, 2 = soufflage)
    const dr = c.direction ? hass.states[c.direction] : null;
    if (dr && !BAD.includes(String(dr.state).toLowerCase())) {
      const ds = String(dr.state).toLowerCase(), at = dr.attributes || {}, dst = Number(at.dstate), spd = Number(at.speed);
      m.vxDir = /bef|supply|intake|zuluft|souffl|insuff/.test(ds) || (!/elsz|extract|exhaust|abluft|evac/.test(ds) && dst === 2) ? "supply"
        : /elsz|extract|exhaust|abluft|evac|aspir/.test(ds) || dst === 1 ? "extract" : null;
      m.vxState = m.vxDir ? tr(hass, m.vxDir === "supply" ? "vx_supply" : "vx_extract") : stateText(hass, dr);
      if (m.vxDir && Number.isFinite(spd) && spd > 0) { m.vxSpeed = Math.max(1, Math.min(3, Math.round(spd))); m.status = m.vxSpeed >= 3 ? "speed2" : "speed1"; }
      else if (!m.vxDir) m.status = "off";
    } else if (m.status === "speed1" || m.status === "speed2") { m.vxSpeed = m.status === "speed2" ? 3 : 1; }
    if (m.humidity != null && m.humidity > (c.humidity_max ?? 70)) m.alerts.push("humid");
  } else if (kind === "solar") {
    const sunSt = hass.states[c.sun_entity || "sun.sun"];
    const hr = new Date().getHours();
    const night = sunSt ? sunSt.state === "below_horizon" : (hr >= 21 || hr < 6);
    m.frac = watts != null ? Math.max(0, Math.min(1, watts / (c.max_power || 3000))) : 0;
    if (base === "unavailable") m.status = "unavailable";
    else if (watts != null && watts > threshold) m.status = m.frac < 0.15 ? "low" : "producing";
    else m.status = night ? "night" : "idle";
  } else if (kind === "chest_freezer" || kind === "drawer_freezer") {
    if (base === "off" || base === "unavailable") m.status = base;
    else m.status = powered ? "cooling" : "standby";
    m.maxZ = c.freezer_max_temperature ?? c.max_temperature ?? (m.T ? m.T.c(-12) : -12);
    m.minZ = c.freezer_min_temperature ?? c.min_temperature;
    if(kind==="drawer_freezer"&&c.model===BOSCH_FREEZER_MODEL){
      const raw=String(main?.state??"").toLowerCase(),door=String(m.door?.state??"").toLowerCase(),invalid=!!c.entity&&(!main||BAD.includes(raw));
      m.boschFreezer=true;if(badBoschFreezerSensor(m.temp))m.tempVal=null;m.bfzOpen=door==="open"||door==="on";
      if(door==="open")m.door={...m.door,state:"on"};
      if(m.temp&&(["number","input_number"].includes(domainOf(m.temp.entity_id))||/setpoint|target|set_temperature/i.test(m.temp.entity_id||""))){m.bfzTarget=m.tempVal;m.tempVal=null;}
      m.status=invalid||c.switch&&(!sw||BAD.includes(String(sw.state).toLowerCase()))?"unavailable":raw==="off"||raw==="inactive"||sw&&String(sw.state).toLowerCase()==="off"?"off":raw==="error"?"error":["cooling","compressor_on"].includes(raw)?"cooling":raw==="on"||watts>threshold?"powered":m.tempVal!=null||m.bfzTarget!=null||["on","off","open","closed","locked"].includes(door)||!!main?"idle":"unavailable";
      if(m.status==="error")m.alerts.push("error");
    }
    if (m.tempVal != null && m.tempVal > m.maxZ) m.alerts.push("too_warm");
    if (m.tempVal != null && m.minZ != null && m.tempVal < m.minZ) m.alerts.push("too_cold");
  } else if (kind === "ac_split" || kind === "heat_pump") {
    const isClim = main && domainOf(c.entity) === "climate";
    const mode = isClim ? String(main.state).toLowerCase() : null;
    const act = isClim ? String(main.attributes.hvac_action || "").toLowerCase() : "";
    const hint = String(c.hvac || "auto").toLowerCase(), mon = new Date().getMonth();
    const guess = hint === "cool" || hint === "clim" ? "cooling" : hint === "heat" || hint === "chauffage" ? "heating" : (mon >= 4 && mon <= 8 ? "cooling" : "heating");
    const fromMode = (md) => ({ cool: "cooling", heat: "heating", dry: "ac_dry", fan_only: "ac_fan" }[md]);
    if (isClim && BAD.includes(mode)) m.status = "unavailable";
    else if (mode === "off" || (!isClim && ["off", "unavailable"].includes(base))) m.status = mode === "off" ? "off" : base;
    else if (act && act !== "off") m.status = ({ cooling: "cooling", heating: "heating", preheating: "heating", drying: "ac_dry", fan: "ac_fan", idle: "at_target", defrosting: "defrost" }[act]) || fromMode(mode) || guess;
    else if (mode) m.status = (watts !== null && !powered && !["fan_only", "dry"].includes(mode)) ? "at_target" : (fromMode(mode) || guess);
    else if (watts !== null) m.status = powered ? guess : "off";
    else m.status = base === "running" || base === "on" ? guess : "off";
    // puissance sous le seuil : le groupe extérieur ne tourne pas (veille du contrôleur), on ignore hvac_action/mode
    if (watts !== null && !powered && (m.status === "cooling" || m.status === "heating")) m.status = "at_target";
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    m.acMode = mode && mode !== "off" ? mode : null;
    m.accent = m.status === "heating" ? "heat" : "cold";
  } else if (kind === "fan" || kind === "ceiling_fan") {
    const isFan = main && domainOf(c.entity) === "fan", fs = isFan ? String(main.state).toLowerCase() : "";
    let lvl = 0, st = null;
    if (isFan && !BAD.includes(fs)) {
      if (fs === "on") { const p = Number(main.attributes.percentage); lvl = Number.isFinite(p) && p > 0 ? (p <= 34 ? 1 : p <= 67 ? 2 : 3) : 2; m.pct = Number.isFinite(p) ? p : null; }
    } else if (["off", "unavailable"].includes(base)) st = base;
    else if (watts !== null) {
      lvl = watts > (c.high_threshold ?? 40) ? 3 : watts > (c.mid_threshold ?? 30) ? 2 : powered ? 1 : 0;
      if (!lvl) st = watts >= (c.standby_threshold ?? 0.3) ? "standby" : "off";
    } else lvl = ["running", "on"].includes(base) ? 2 : 0;
    m.status = st || (lvl ? `fan_${lvl}` : "off");
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    if (kind === "fan") m.osc = isFan && main.attributes.oscillating != null ? !!main.attributes.oscillating : c.oscillating !== false;
    else {
      // ventilateur de plafond : lampe intégrée (entité `light`), « lumière seule » si les pales sont à l'arrêt
      m.lights = c.show_light !== false && isOn(m.light);
      if (m.lights && m.status === "off" && base !== "unavailable") m.status = "lights";
    }
  } else if (kind === "air_purifier") {
    // vitesse : entité fan (pourcentage), sinon la puissance de la prise (FÖRNUFTIG : bouton 3 vitesses, pas d'entité)
    const isFan = main && domainOf(c.entity) === "fan", fs = isFan ? String(main.state).toLowerCase() : "";
    const fromPct = (p) => (p <= 34 ? 1 : p <= 67 ? 2 : 3);
    let lvl = 0, st = null;
    if (isFan && !BAD.includes(fs)) {
      if (fs === "on") { const p = Number(main.attributes.percentage); lvl = Number.isFinite(p) && p > 0 ? fromPct(p) : 2; m.pct = Number.isFinite(p) ? p : null; }
    } else if (["off", "unavailable"].includes(base)) st = base;
    else if (watts !== null) lvl = watts > (c.high_threshold ?? 9) ? 3 : watts > (c.mid_threshold ?? 5) ? 2 : powered ? 1 : 0;
    else lvl = ["running", "on"].includes(base) ? 2 : 0;
    // fan_speed (select 1 / 2 / 3, nuit, turbo…, nombre ou %) prime sur l'estimation par la puissance
    const sp = m.fanSpeed, spTxt = sp && !BAD.includes(String(sp.state).toLowerCase()) ? String(sp.state).toLowerCase() : "";
    if (lvl && spTxt) {
      const spDom = domainOf(c.fan_speed), spPct = spDom === "fan" ? Number(sp.attributes.percentage) : num(sp) ?? NaN;
      if (Number.isFinite(spPct)) lvl = spPct > 3 || spDom === "fan" ? fromPct(spPct) : Math.max(1, Math.min(3, Math.round(spPct)));
      else if (/silen|quiet|sleep|night|nuit|low|bas|faible|min|eco/.test(spTxt)) lvl = 1;
      else if (/high|haut|fort|max|turbo|boost/.test(spTxt)) lvl = 3;
    }
    m.status = st || (lvl ? `fan_${lvl}` : "off");
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    // qualité de l'air (PM2.5, µg/m³) et filtre (% de vie restante, ou binary_sensor « à remplacer »)
    m.pm = num(m.pm25);
    if (m.pm != null && m.pm > (c.pm25_max ?? 35)) m.alerts.push("air_poor");
    const fv = m.filterE && !BAD.includes(String(m.filterE.state).toLowerCase()) ? m.filterE : null;
    m.filterBin = !!fv && ["binary_sensor", "input_boolean"].includes(domainOf(c.filter));
    m.filterPct = fv && !m.filterBin ? num(fv) : null;
    m.filterBad = !!fv && (m.filterBin ? isOn(fv) : m.filterPct != null ? m.filterPct <= (c.filter_alert ?? 10) : /replace|remplac|wechsel|change|expired/.test(String(fv.state).toLowerCase()));
    if (m.filterBad && m.status !== "unavailable") m.alerts.push("replace_filter");
  } else if (kind === "beer_tap") {
    if (["off", "unavailable"].includes(base)) m.status = base;
    else if (isOn(m.pouring)) m.status = "pouring";
    else if (watts !== null) m.status = watts > threshold ? "cooling" : watts >= (c.standby_threshold ?? 0.3) ? "ready" : "off";
    else m.status = base === "running" ? "cooling" : "ready";
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    if (m.keg != null && !m.kit && m.keg <= (c.keg_alert ?? 10) && m.status !== "off") m.alerts.push("keg_low");
  } else if (kind === "av_receiver") {
    const isMp = main && domainOf(c.entity) === "media_player", ms = isMp ? String(main.state).toLowerCase() : "";
    const a = isMp ? (main.attributes || {}) : {};
    if (isMp && !BAD.includes(ms)) m.status = ["on", "playing", "idle", "buffering"].includes(ms) ? "playing" : ms === "paused" ? "paused" : ms === "standby" ? "standby" : "off";
    else if (["off", "unavailable"].includes(base)) m.status = base;
    else if (watts !== null) m.status = watts > threshold ? "playing" : watts >= (c.standby_threshold ?? 0.2) ? "standby" : "off";
    else m.status = base === "running" ? "playing" : "standby";
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    if (m.status === "playing" && a.is_volume_muted) m.status = "muted";
    m.vol = a.volume_level != null ? Number(a.volume_level) : null;
    m.source = a.source || null;
    const maxP = c.max_power ?? 250;
    m.amp = m.vol != null ? m.vol : (watts !== null ? Math.max(.25, Math.min(1, watts / maxP)) : .6);
  } else if (kind === "smart_speaker") {
    // media_player : lecture / pause / inactif / veille / éteint, sourdine ; sans media_player, la prise (puissance) fait foi
    const isMp = main && domainOf(c.entity) === "media_player", ms = isMp ? String(main.state).toLowerCase() : "";
    const a = isMp ? (main.attributes || {}) : {};
    if (isMp && !BAD.includes(ms)) m.status = ["playing", "buffering"].includes(ms) ? "playing" : ms === "paused" ? "paused" : ["idle", "on"].includes(ms) ? "idle" : ms === "standby" ? "standby" : "off";
    else if (["off", "unavailable"].includes(base)) m.status = base;
    else if (watts !== null) m.status = watts > threshold ? "playing" : watts >= (c.standby_threshold ?? 0.5) ? "idle" : "off";
    else m.status = base === "running" ? "playing" : "idle";
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    m.muted = !!a.is_volume_muted;
    if (m.status === "playing" && m.muted) m.status = "muted";
    m.vol = a.volume_level != null && Number.isFinite(Number(a.volume_level)) ? Number(a.volume_level) : null;
    m.app = a.app_name || a.source || null;
    m.track = [a.media_artist, a.media_title].filter(Boolean).join(" · ") || null;
    m.amp = m.vol != null ? m.vol : 0.5;
  } else if (kind === "tv") {
    const dom = main ? domainOf(c.entity) : null, ms = main ? String(main.state).toLowerCase() : "";
    if (dom === "media_player" && !BAD.includes(ms)) {
      m.status = ["on", "playing", "paused", "idle", "buffering"].includes(ms) ? "screen_on" : ms === "standby" ? "standby" : "off";
      if (watts !== null && m.status !== "screen_on" && watts > threshold) m.status = "screen_on";
    } else if (["off", "unavailable"].includes(base)) m.status = base;
    else if (watts !== null) m.status = watts > threshold ? "screen_on" : watts >= (c.standby_threshold ?? 0.2) ? "standby" : "off";
    else m.status = base === "running" ? "screen_on" : "standby";
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
  } else if (kind === "range_hood") {
    if(Object.hasOwn(hoodCat_BOSCH_HOODS,c.model)){
      // Native Home Connect venting level is a requested setting, not RPM.
      // Require actual running operation, or a separately mapped live fan report.
      const raw=String(main?.state??"").toLowerCase(),invalid=!!c.entity&&(!main||BAD.includes(raw)),swInvalid=!!c.switch&&(!sw||BAD.includes(String(sw.state).toLowerCase())),off=raw==="off"||raw==="inactive"||sw&&String(sw.state).toLowerCase()==="off";
      const t=String(m.speed?.state??"").toLowerCase(),unit=String(m.speed?.attributes?.unit_of_measurement||"").trim(),v=hoodCat_boschDecimal(t);let setting=null,zero=false;
      if(c.speed&&m.speed&&!BAD.includes(t)){
        const stage=t.match(/^(?:cooking_hood_enum_type_stage_fan_stage_0?|fan_stage_0?)([1-5])$/),intensive=t.match(/^(?:cooking_hood_enum_type_intensive_stage_intensive_stage|intensive_stage_?)([12])$/);
        if(/^(?:off|cooking_hood_enum_type_stage_fan_off|cooking_hood_enum_type_intensive_stage_intensive_stage_off|0)$/.test(t))zero=true;
        else if(stage)setting=stage[1];else if(intensive)setting=`I${intensive[1]}`;
        else if(v!==null&&unit==="%"&&v>=0&&v<=100){setting=`${v}%`;zero=v===0;}
        else if(Number.isInteger(v)&&!unit&&v>=1&&v<=5)setting=String(v);
      }
      const p=main?.attributes?.percentage,fanLive=domainOf(c.entity)==="fan"&&raw==="on"&&typeof p==="number"&&p>0&&p<=100;
      m.boschHood=true;m.boschHoodRun=!invalid&&!swInvalid&&!off&&!zero&&(["run","running"].includes(raw)||fanLive);
      m.boschHoodSetting=m.boschHoodRun?(setting??(fanLive&&!c.speed?`${p}%`:"RUN")):"—";
      m.lights=isOn(m.light)&&m.light?.attributes?.brightness!==0;
      m.status=invalid||swInvalid?"unavailable":raw==="error"?"error":m.boschHoodRun?"running":raw==="pause"?"paused":raw==="actionrequired"?"attention":raw==="finished"?"finished":m.lights?"lights":off||zero?"off":raw==="on"||watts>threshold?"powered":main||m.light?"idle":"unavailable";
      if(m.status==="error")m.alerts.push("error");if(m.status==="attention")m.alerts.push("attention");
    }else{
    const sp = m.speed ? String(m.speed.state).toLowerCase() : "", spn = num(m.speed);
    const hi = c.high_threshold ?? 130, lightT = c.light_threshold ?? 3;
    if (base === "off" || base === "unavailable") m.status = base;
    else if (m.speed && !BAD.includes(sp) && /boost|grande|high|max|rapide|fast|3|intensi/.test(sp)) m.status = "speed2";
    else if (m.speed && !BAD.includes(sp) && /petite|low|eco|lente|slow|min|1|2|moyen|medium/.test(sp)) m.status = "speed1";
    else if (spn === 0) m.status = "off";
    else if (watts !== null) m.status = watts > hi ? "speed2" : powered ? "speed1" : watts > lightT ? "lights" : "off";
    else m.status = base === "running" ? "speed1" : base === "standby" ? "off" : base;
    m.lights = m.light ? isOn(m.light) : (m.status === "lights" || ((m.status === "speed1" || m.status === "speed2") && c.light === undefined && watts !== null && watts > threshold));
    }
  } else if (kind === "towel_dryer") {
    // entité climate : hvac_action fait foi (heating / idle / off), hvac_mode seulement en repli
    const isClimate = main && domainOf(c.entity) === "climate";
    const act = isClimate ? String(main.attributes.hvac_action || "").toLowerCase() : "";
    m.radMode = modeOf(m, main, c);
    if (base === "off" || base === "unavailable") m.status = base;
    else if (m.radMode === "off" || act === "off" || (isClimate && main.state === "off")) m.status = "off";
    else if (act === "heating" || powered || (watts === null && !act && base === "running" && !m.mode)) m.status = "heating";
    else m.status = act || base === "standby" || isOn(sw) || m.radMode ? "at_target" : "off";
  } else if (kind === "server_rack") {
    if (base === "off" || base === "unavailable") m.status = base;
    else if (watts !== null) m.status = powered ? "online" : watts > 0.5 ? "standby" : "off";
    else m.status = base === "running" ? "online" : base === "standby" ? "standby" : "off";
    m.load = watts !== null ? Math.max(0, Math.min(1, watts / (c.max_power || 300))) : 0.4;
  } else if (kind === "ps5" || kind === "switch2" || kind === "xbox_one") {
    // PlayStation 5 (et PS4, model: ps4, en jeu dès 75 W) : la prise fait foi (éteinte / mode repos / allumée / en jeu au-dessus de gaming_threshold) ;
    // le media_player PlayStation Network donne « en jeu » et le titre du jeu, et sert seul s'il n'y a pas de prise
    // Nintendo Switch 2 : pas d'intégration, la prise seule suffit (veille 0,5 W, allumée 6 W, en jeu 18 W par défaut) ; « sw_sleep » = mode veille
    const sw2 = kind === "switch2", restSt = sw2 ? "sw_sleep" : "ps_rest";
    // Xbox One (S) : même lecture que la PS5 ; l'intégration Xbox laisse l'état à « on » pendant un jeu et le signale par
    // media_content_type « game » (une appli vidéo est « playing » avec le type « app »)
    const xb = kind === "xbox_one", gameW = sw2 ? (isSwitch1(c) ? 9 : 18) : xb ? (isSeriesX(c) ? 80 : 45) : isPs4(c) ? 75 : 100, restW = sw2 ? (isSwitch1(c) ? 0.3 : 0.5) : xb ? 2 : 0.8;
    const isMp = main && domainOf(c.entity) === "media_player", ms = isMp ? String(main.state).toLowerCase() : "";
    const mpOk = isMp && !BAD.includes(ms), playing = mpOk && (xb ? ["on", "playing", "paused"].includes(ms) && main.attributes.media_content_type === "game" : ms === "playing");
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    else if (watts !== null) m.status = watts > threshold ? (playing || watts > (c.gaming_threshold ?? gameW) ? "ps_gaming" : "screen_on") : watts >= (c.standby_threshold ?? restW) ? restSt : "off";
    else if (mpOk) m.status = playing ? "ps_gaming" : ["on", "idle", "playing", "paused", "buffering"].includes(ms) ? "screen_on" : "off";
    else m.status = base === "unavailable" ? "unavailable" : base === "running" ? "screen_on" : base === "standby" ? restSt : "off";
    m.game = m.status === "ps_gaming" && playing ? main.attributes.media_title || null : null;
    // the Xbox integration also says whether the game or the app is playing or paused: a mark over the controller shows it
    m.xbMedia = xb && mpOk && ["screen_on", "ps_gaming"].includes(m.status) && ["playing", "paused"].includes(ms) ? ms : "";
  } else if (kind === "desktop_pc" || kind === "laptop" || kind === "monitor") {
    if (base === "off" || base === "unavailable") m.status = base;
    else if (explicitState) m.status = base === "running" ? "screen_on" : powered ? "standby" : "off";
    else if (watts !== null) m.status = powered ? "screen_on" : watts >= (c.standby_threshold ?? (kind === "monitor" ? 0.3 : 0.5)) ? "standby" : "off";
    else m.status = base === "running" ? "screen_on" : "standby";
  } else if (kind === "dehumidifier") {
    // entité humidifier : action (drying / idle / off) fait foi, sinon la puissance, sinon humidité ≤ consigne
    const isHum = main && domainOf(c.entity) === "humidifier";
    const act = isHum ? String(main.attributes.action || "").toLowerCase() : "";
    const reached = m.humidity != null && m.targetHumVal != null && m.humidity <= m.targetHumVal;
    if (base === "off" || base === "unavailable") m.status = base;
    else if (act === "off") m.status = "off";
    else if (act === "drying") m.status = "drying";
    else if (act === "idle") m.status = "at_target";
    else if (watts !== null) m.status = powered ? "drying" : watts >= (c.standby_threshold ?? 1) || isHum ? "at_target" : "off";
    else m.status = reached ? "at_target" : "drying";
    // bac plein : binary_sensor « on » ou texte (full, plein…) ; l'appareil s'arrête
    const tk = m.tank ? String(m.tank.state).toLowerCase() : "";
    m.tankFull = isOn(m.tank) || /full|plein|voll|vol\b|pieno|lleno/.test(tk);
    if (m.tankFull && m.status !== "unavailable") { m.alerts.push("empty_tank"); if (m.status !== "off") m.status = "tank_full"; }
    if (c.humidity_max != null && m.humidity != null && m.humidity > c.humidity_max && m.status !== "off") m.alerts.push("humid");
    // vitesse du ventilateur : pourcentage, entité fan, ou texte (silence / bas / moyen / haut / turbo)
    const fs = m.fanSpeed, fsTxt = fs ? String(fs.state).toLowerCase() : "";
    const fsDom = domainOf(c.fan_speed), pct = !fs ? NaN : fsDom === "fan" ? Number(fs.attributes.percentage) : num(fs) ?? NaN;
    let lvl = 2;
    // 0 à 3 : numéro de vitesse ; au-delà : pourcentage
    if (Number.isFinite(pct)) lvl = pct > 3 || fsDom === "fan" ? (pct <= 34 ? 1 : pct <= 67 ? 2 : 3) : Math.max(1, Math.round(pct));
    else if (/silen|quiet|sleep|night|nuit|low|bas|faible|lent|min|eco/.test(fsTxt)) lvl = 1;
    else if (/high|haut|fort|[eé]lev|max|turbo|boost|rapide|fast|strong/.test(fsTxt)) lvl = 3;
    m.spd = fs ? [0, .55, 1, 1.6][lvl] : 1;
    const md = m.mode && !BAD.includes(String(m.mode.state).toLowerCase()) ? m.mode : null;
    const attrTxt = (st, k) => { try { if (hass.formatEntityAttributeValue) return hass.formatEntityAttributeValue(st, k); } catch (e) { /* ignore */ } return String(st.attributes[k]); };
    m.dhMode = md ? stateText(hass, md) : isHum && main.attributes.mode ? attrTxt(main, "mode") : null;
  } else if (kind === "smart_plug") {
    // prise allumée (interrupteur) ou qui consomme : « On » ; interrupteur allumé mais rien ne consomme : « Veille »
    // interrupteur mis dans « entity » (switch, input_boolean, light) au lieu de « switch » : son état « on » compte aussi,
    // même si une faible conso a fait passer base de « on » à « standby »
    const entOn = !sw && !!main && ["switch", "input_boolean", "light"].includes(domainOf(c.entity)) && isOn(main);
    const swOn = isOn(sw) || entOn || (!sw && base === "on");
    const draws = watts !== null ? powered : base === "running";
    m.status = base === "off" || base === "unavailable" ? base : draws ? "powered" : swOn && watts !== null ? "standby" : swOn ? "powered" : "off";
  } else if (kind === "power_strip") {
    // sous tension si la prise / l'interrupteur est allumé, si ça consomme, ou si une des prises commandées est allumée
    const outs = (Array.isArray(c.outlets) ? c.outlets : []).map((i) => hass.states[i]);
    m.outlets = outs.map((o) => isOn(o));
    const on = (watts !== null && powered) || (watts === null && base === "running") || isOn(sw) || m.outlets.some(Boolean);
    m.status = base === "off" || base === "unavailable" ? base : on ? "powered" : "off";
  } else if (kind === "piano") {
    if (base === "off" || base === "unavailable") m.status = base;
    else if (watts !== null) m.status = powered ? "powered" : watts >= (c.standby_threshold ?? 0.3) ? "standby" : "off";
    else m.status = base === "running" ? "powered" : "off";
  } else if (kind === "garland") {
    // entité light : état, couleur et luminosité ; sinon la prise
    const isLight = main && domainOf(c.entity) === "light";
    const on = isLight ? isOn(main) : (watts !== null ? powered : base === "running");
    m.status = base === "unavailable" ? "unavailable" : on ? "lit" : "off";
    const a = isLight ? main.attributes || {} : {};
    m.glColor = Array.isArray(a.rgb_color) ? `rgb(${a.rgb_color.join(",")})` : null;
    m.glBri = a.brightness != null ? Math.max(.25, Number(a.brightness) / 255) : 1;
    m.glEffect = a.effect && !/^(none|off|aucun)$/i.test(a.effect) ? String(a.effect) : null;
  } else if (kind === "wet_vacuum") {
    // statut de l'intégration (vacuum ou texte) d'abord, sinon la prise de la base : au-dessus de selfclean_threshold
    // = auto-nettoyage, au-dessus du seuil = charge, sinon chargé (batterie pleine) ou appareil hors de la base
    const raw = main ? `${main.state} ${main.attributes.status || ""}`.toLowerCase() : "";
    const full = m.batt != null && m.batt >= (c.full_level ?? 100);
    let st = null;
    if (/self.?clean|auto.?nett|autonett|selbstrein|zelfrein|rin[cç]|rinse|brush_clean|cleaning_roller/.test(raw)) st = "wv_selfclean";
    else if (/dry|s[eé]ch|trock|droog/.test(raw)) st = "wv_drying";
    else if (/charged|charg[eé]e\b|fully|complet|geladen/.test(raw)) st = "charged";
    else if (/charg|laden|docked/.test(raw)) st = full ? "charged" : "charging";
    else if (/clean|nettoy|wash|lav|mop|vacuum|aspir|working|running|in_use|reinig|schoonm/.test(raw)) st = "wv_cleaning";
    if (/error|erreur|fault|d[eé]faut|stuck|bloqu|fehler/.test(raw)) m.alerts.push("error");
    if (st) m.status = st;
    else if (base === "off" || base === "unavailable") m.status = base;
    else if (watts !== null) m.status = watts > (c.selfclean_threshold ?? 60) ? "wv_selfclean" : powered && !full ? "charging" : full || powered ? "charged" : "idle";
    else m.status = base === "running" ? "wv_cleaning" : full ? "charged" : "idle";
    // réservoirs : pourcentage, ou capteur binaire (on = vide pour l'eau propre, plein pour l'eau sale)
    const lvl = (st0) => {
      if (!st0 || BAD.includes(String(st0.state).toLowerCase())) return null;
      const n = num(st0);
      if (n != null && !["binary_sensor", "input_boolean"].includes(domainOf(st0.entity_id))) return Math.max(0, Math.min(100, n));
      const s = String(st0.state).toLowerCase();
      return { on: true, off: false, empty: true, vide: true, low: true, full: true, plein: true, ok: false, normal: false }[s] ?? null;
    };
    const cl = lvl(m.cleanW), dt = lvl(m.dirtyW);
    m.cleanPct = typeof cl === "number" ? cl : null;
    m.dirtyPct = typeof dt === "number" ? dt : null;
    m.cleanEmpty = typeof cl === "number" ? cl <= (c.clean_water_low ?? 10) : cl === true;
    m.dirtyFull = typeof dt === "number" ? dt >= (c.dirty_water_full ?? 90) : dt === true;
    m.battLow = m.batt != null && m.batt <= (c.battery_low ?? 20) && m.status !== "charging";
    if (m.status !== "unavailable") {
      if (m.cleanEmpty) m.alerts.push("clean_water_empty");
      if (m.dirtyFull) m.alerts.push("dirty_water_full");
      if (m.battLow) m.alerts.push("battery_low");
    }
  } else if (kind === "tool_charger" || kind === "phone_charger") {
    // > seuil : en charge ; petite conso résiduelle : batterie chargée (maintien) ; sinon socle vide / veille
    const full = m.batt != null && m.batt >= (c.full_level ?? 100);
    if (base === "off" || base === "unavailable") m.status = base;
    else if (watts !== null) m.status = powered && !full ? "charging" : full || watts >= (c.standby_threshold ?? (kind === "phone_charger" ? 0.3 : 1)) ? "charged" : "standby";
    else m.status = base === "running" && !full ? "charging" : full ? "charged" : "standby";
    // capteur « en charge » explicite (binary_sensor / input_boolean) sur off : l'appareil n'est pas en charge, même batterie pleine
    if (kind === "phone_charger" && main && ["binary_sensor", "input_boolean"].includes(domainOf(c.entity)) && String(main.state).toLowerCase() === "off" && watts === null) m.status = "standby";
    if (kind === "phone_charger" && main && ["sensor", "input_select", "select"].includes(domainOf(c.entity))) {
      // capteur texte d'état de la batterie (application Companion : battery_state / watch_battery_state) : Charging / Not Charging / Full / Unplugged
      const bs = String(main.state).toLowerCase().replace(/[_-]+/g, " ").trim();
      if (/^(not charging|unplugged|discharging|d[ée]branch|pas en charge|non en charge|entl[äa]dt)/.test(bs)) m.status = full ? "charged" : "standby";
      else if (/^(full|charged|plein|charg[ée]e?|voll)/.test(bs)) m.status = "charged";
      else if (/^(charging|en charge|l[äa]dt)/.test(bs)) m.status = full ? "charged" : "charging";
    }
    if (kind === "phone_charger") {
      // mode Concentration (binary_sensor on / capteur texte avec le nom du mode), activité (Stationary, Walking…), présence (person / device_tracker)
      const OFFW = /^(off|none|unknown|unavailable|no focus|aucun|ninguno|keine|nessuno|geen|false|0|)$/i;
      const fo = S(c.entity_focus), ac = S(c.entity_activity), pe = S(c.entity_presence);
      const fs = fo ? String(fo.state).trim() : "";
      m.focusOn = !!fo && !OFFW.test(fs);
      m.focusName = m.focusOn ? (/^on$/i.test(fs) ? (fo.attributes && (fo.attributes.focus_name || fo.attributes.mode || fo.attributes.name)) || "" : fs) : "";
      const as = ac ? String(ac.state).toLowerCase().trim() : "";
      m.activity = !ac || BAD.includes(as) ? "" : /^(stationary|immobile|still|parked|statique|idle|ruhig)/.test(as) ? "stationary" : /walk|marche|gehen|a pie|camina|wandel/.test(as) ? "walking" : /run|course|cour|lauf|corr/.test(as) ? "running" : /autom|vehicle|driv|voiture|conduite|auto|car/.test(as) ? "automotive" : /cycl|bike|v[ée]lo|rad|bici/.test(as) ? "cycling" : as;
      const ps = pe ? String(pe.state).toLowerCase() : "";
      m.presenceKnown = !!pe && !BAD.includes(ps);
      m.atHome = ps === "home" || ps === "on" || ps === "présent" || ps === "present";
    }
  } else if (kind === "coffee_maker") {
    if (juraCoffee(c)) {
      const s = String(main?.state || ""), link = S(c.online);
      const linked = domainOf(c.online) === "binary_sensor" && link?.state === "on" && domainOf(c.entity) === "sensor" && main?.attributes?.last_poll_success !== false;
      const cycles = ["heating_up", "coffee_rinsing", "system_filling", "system_emptying"];
      const alerts = ["fill_water","fill_system","fill_powder","insert_tray","insert_coffee_bin","empty_grounds","empty_tray","close_powder_cover","outlet_missing","rear_cover_missing","remove_water_tank","filter_alert","descale_alert","cleaning_alert","cappu_rinse_alert","ventilation_closed","press_rinse","milk_alert","milk_sensor_error","milk_sensor_no_signal","no_milk_sensor","no_beans","not_enough_powder","periphery_alert"];
      const states = { idle: "idle", coffee_ready: "ready", enjoy_product: "finished", energy_safe: "standby", welcome: "idle", goodbye: "idle", please_wait: "idle", program_mode_status: "idle", switch_off_delay_active: "idle", error_status: "error" };
      m.status = linked ? cycles.includes(s) ? "running" : alerts.includes(s) ? "attention" : Object.hasOwn(states, s) ? states[s] : "unavailable" : "unavailable";
      if (linked && m.status !== "unavailable") m.phaseText = stateText(hass, main).replace(/_/g, " ");
      // Never use a command in progress, last brew frame, power draw or smart plug to infer dispensing.
      m.remaining = null; m.progress = null; m.program = null; m.sw = null;
      return m;
    }
    if(BOSCH_COFFEE_STYLES.has(cfStyle(c))){
      // Power or chosen beverage is not dispensing; a generic run may be
      // grinding, preheating or rinsing. Show symbolic operation only.
      const raw=String(main?.state??"unknown").toLowerCase();
      const states={inactive:"off",off:"off",ready:"ready",idle:"idle",delayedstart:"idle",run:"running",running:"running",brewing:"running",pause:"paused",paused:"paused",actionrequired:"attention",finished:"finished",error:"error",aborting:"idle",on:"powered"};
      m.boschCf=true;m.boschCfRaw=raw;m.status=c.entity?(Object.hasOwn(states,raw)?states[raw]:"unavailable"):watts!==null?(watts>threshold?"powered":"off"):sw&&isOn(sw)?"powered":"unavailable";
      if(sw&&String(sw.state).toLowerCase()==="off"&&m.status!=="unavailable")m.status="off";
      if(c.switch&&(!sw||BAD.includes(String(sw.state).toLowerCase())))m.status="unavailable";
      if(m.status==="error")m.alerts.push("error");if(m.status==="attention")m.alerts.push("attention");
      const p=S(c.progress),u=String(p?.attributes?.unit_of_measurement||"").trim(),val=cfBoschDecimal(p?.state);
      m.progress=m.status==="running"&&p&&!BAD.includes(String(p.state).toLowerCase())&&String(p.state).trim()&&u==="%"&&val!==null&&val>=0&&val<=100?val:null;
      if(m.status!=="running"){m.remaining=null;m.program=null;}
    }else{
      const warmT = c.warm_threshold ?? 5;
      if (["off", "unavailable"].includes(base)) m.status = base;
      else if (base === "finished") m.status = "ready";
      else if (watts !== null) m.status = watts > threshold ? "brewing" : watts > warmT ? (cfStyle(c) === "filtre" ? "keep_warm" : "ready") : "idle";
      else m.status = base === "running" ? "brewing" : "idle";
    }
  } else if (kind === "air_fryer") {
    m.status = base === "running" ? "cooking" : base === "standby" ? "idle" : base;
    // bacs gérés séparément : l'état de la carte est celui du bac le plus « actif » ; la prise coupée l'emporte
    const list = basketList(c);
    if (list.length) {
      m.bkWhole = basketWhole(S(c.active_basket));
      m.bk = (m.bkWhole ? list.slice(0, 1) : list).map((b) => {
        const t = S(b.temperature), g = S(b.target_temperature), st = m.status === "off" && sw ? "off" : basketStatus(S(b.entity));
        const run = ["cooking", "preheating", "bk_wait", "paused", "bk_out"].includes(st), rem = run ? parseRemaining(S(b.remaining)) : null, dur = parseRemaining(S(b.duration));
        return { b, st, rem: rem > 0 ? rem : null, temp: num(t), target: run || st === "ready" ? num(g) : null, unit: (t || g)?.attributes?.unit_of_measurement || m.tempUnit,
          pct: rem > 0 && dur > 0 ? Math.max(0, Math.min(100, (1 - rem / dur) * 100)) : null };
      });
      const best = ["cooking", "preheating", "bk_out", "paused", "bk_wait", "ready", "finished", "idle"].find((s) => m.bk.some((x) => x.st === s));
      if (best) m.status = best;
      m.bkSync = !m.bkWhole && m.bk.length > 1 && isOn(S(c.sync)) && !["off", "unavailable"].includes(m.status);
      // fin de la cuisson = celle du dernier bac
      const last = m.bk.filter((x) => x.rem != null).sort((x, y) => y.rem - x.rem)[0];
      if (last && !c.remaining) m.remaining = last.rem;
    }
  } else if (kind === "thermomix") {
    // prise : éteint sous standby_threshold, veille (écran allumé) jusqu'à threshold, puis mixage / turbo / chauffe selon la puissance
    // (la résistance tire 600 à 1000 W, le moteur 20 à 80 W aux vitesses 1-4 et jusqu'à 500 W en turbo / vitesse 10)
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    else if (base === "unavailable") m.status = "unavailable";
    else if (watts !== null) {
      // chauffe = forte puissance continue (montée en température) ; cuisson = la résistance se coupe et se rallume
      // pour maintenir la température (forte / faible en alternance sur 90 s) ; mixage / turbo = moteur seul
      const heatW = c.heat_threshold ?? 650, win = 90000, now = Date.now();
      if (watts > heatW) {
        m.status = this._tmxLow && now - this._tmxLow < win ? "cooking" : "heating";
        this._tmxHeat = now;
      } else if (watts > threshold && this._tmxHeat && now - this._tmxHeat < win) {
        m.status = "cooking"; this._tmxLow = now;
      } else {
        m.status = watts > (c.turbo_threshold ?? 250) ? "turbo" : watts > threshold ? "mixing" : watts >= (c.standby_threshold ?? 0.5) ? "standby" : "off";
        if (m.status !== "turbo" && m.status !== "mixing") this._tmxHeat = this._tmxLow = 0;
      }
    }
    else m.status = base === "running" ? "mixing" : base === "off" ? "off" : "standby";
  } else if (kind === "cookeo") {
    // prise : éteint sous standby_threshold, veille (écran allumé) jusqu'à threshold ;
    // montée en température = résistance en continu (au-dessus de heat_threshold) ;
    // cuisson sous pression = la résistance se coupe et se rallume pour tenir la pression (alternance sur 2 min) ;
    // maintien au chaud = faible puissance sans chauffe récente
    if (sw && String(sw.state).toLowerCase() === "off") m.status = "off";
    else if (base === "unavailable") m.status = "unavailable";
    else if (watts !== null) {
      const heatW = c.heat_threshold ?? 600, win = 120000, now = Date.now(), stby = c.standby_threshold ?? 0.5;
      if (watts > heatW) {
        m.status = this._ckoLow && now - this._ckoLow < win ? "cooking" : "heating";
        this._ckoHeat = now;
      } else if (watts >= stby && this._ckoHeat && now - this._ckoHeat < win) {
        m.status = "cooking"; this._ckoLow = now;
      } else {
        m.status = watts > threshold ? "keep_warm" : watts >= stby ? "standby" : "off";
        this._ckoHeat = this._ckoLow = 0;
      }
    }
    else m.status = base === "running" ? "cooking" : base === "finished" ? "finished" : base === "off" ? "off" : "standby";
  } else if (kind === "kettle" || kind === "toaster") {
    // en marche au-dessus du seuil ; après la coupure : « eau chaude » / « toasts prêts » pendant quelques minutes
    // bouilloire dont l'état est un capteur texte (ESPHome : ready / heating / cooling) : « heating » = en chauffe, « cooling » = eau chaude
    // ProfiCook ESPHome : Lifted (soulevée de son socle) / Standby / Heating / Cooling / Maintaining Temp (maintien au chaud)
    // textes d'état d'autres langues (ESPHome en polonais…) ramenés aux valeurs de référence
    const KT = [[/^podniesiony|^angehoben|^soulev/, "lifted"], [/^gotowy|^bereit|^pr[eê]t/, "standby"], [/^grzanie/, "heating"], [/^ch[lł]odzenie|^abk[uü]hl|^refroid/, "cooling"], [/^utrzymanie|^warmhalt|^maintien/, "maintaining"]];
    let rawK = kind === "kettle" && main && ["sensor", "select", "input_select"].includes(domainOf(c.entity)) ? String(main.state).toLowerCase().trim() : "";
    const kf = KT.find(([rx]) => rx.test(rawK));
    if (kf) { rawK = kf[1]; m.kettleForeign = true; }
    const textOn = /^(heating|boiling)$/.test(rawK), textCool = /^(cooling|maintaining)/.test(rawK);
    m.kettleLifted = rawK === "lifted";
    const knownK = /^(lifted|standby|heating|cooling|maintaining)/.test(rawK), on = knownK ? textOn : !textCool && (powered || textOn || (watts === null && base === "running")), now = Date.now();
    const keep = (kind === "kettle" ? c.hot_minutes ?? 5 : c.ready_minutes ?? 2) * 60000;
    if (on && base !== "unavailable") this._onAt = now;
    if (base === "unavailable") m.status = "unavailable";
    else if (on) m.status = kind === "kettle" ? "boiling" : "toasting";
    else if (textCool) m.status = "hot_water";
    else if (m.kettleLifted) m.status = "off";
    // hot_temperature est dans l'unité du capteur ; le seuil par défaut (60 °C) est comparé à la température ramenée en °C
    else if (kind === "kettle" && m.tempVal != null) m.status = (c.hot_temperature != null ? m.tempVal >= c.hot_temperature : toDegC(m.tempVal, m.tempUnit) >= 60) ? "hot_water" : "off";
    else m.status = this._onAt && now - this._onAt < keep ? (kind === "kettle" ? "hot_water" : "toast_ready") : "off";
    // bouilloire ESPHome / Tuya : entité « défaut » (binary_sensor allumé, ou capteur texte autre que « ok / aucun / none… »)
    const er = kind === "kettle" ? S(c.error) : null;
    if (er && !BAD.includes(String(er.state).toLowerCase()) && (domainOf(c.error) === "sensor" ? !/^(ok|none|no.?error|aucun[e]?|normal|false|0|off|-?)$/i.test(String(er.state).trim()) : isOn(er))) m.alerts.push("kettle_error");
    if (m.alerts.includes("kettle_error") && domainOf(c.error) === "sensor") m.kettleErr = String(er.state).trim();
    // consigne affichée = celle du mode choisi (45°, 60°, 85°, 100°, « 100° and off ») ; « Custom » garde la valeur du curseur, « Off » n'en a pas
    const mo = kind === "kettle" ? S(c.mode) : null;
    if (mo && ["select", "input_select"].includes(domainOf(c.mode))) {
      const mm = String(mo.state).match(/^(\d{2,3})\s*°/);
      if (mm) m.targetVal = Number(mm[1]); else if (/^(off|arr[eê]t|aus)$/i.test(String(mo.state).trim())) m.targetVal = null;
    }
  } else if (kind === "iron" || kind === "steam_station") {
    // prise : chauffe pendant preheat_minutes (2 min fer, 4 min centrale), puis prêt, et encore ready_minutes après la coupure (le thermostat
    // coupe et rallume) ; entité steam active = vapeur ; réservoir (water_level : % ou capteur binaire « vide ») bas = alerte
    const station = kind === "steam_station", on = powered || (watts === null && base === "running"), now = Date.now();
    const pre = (c.preheat_minutes ?? (station ? 4 : 2)) * 60000, keep = (c.ready_minutes ?? 10) * 60000;
    const sE = S(c.steam), sRaw = sE ? String(sE.state).toLowerCase() : "";
    const steamOn = !!sE && !BAD.includes(sRaw) && (["sensor", "number", "input_number"].includes(domainOf(c.steam)) ? (num(sE) != null ? num(sE) > 0 : /^(on|steam|steaming|vapeur|dampf|true)/.test(sRaw)) : isOn(sE));
    m.steamE = sE && !BAD.includes(sRaw) ? sE : null;
    if (base === "unavailable") m.status = "unavailable";
    else if (on) {
      if (!this._gStart) this._gStart = now;
      this._gOn = now;
      m.status = steamOn ? "steaming" : now - this._gStart >= pre ? "iron_ready" : "iron_heating";
    } else if (this._gStart && this._gOn - this._gStart >= 120000 && now - this._gOn < keep) m.status = steamOn ? "steaming" : "iron_ready";
    else { this._gStart = 0; m.status = "off"; }
    const wE = S(c.water_level), wRaw = wE ? String(wE.state).toLowerCase() : "";
    if (wE && !BAD.includes(wRaw)) {
      const wn = ["binary_sensor", "input_boolean"].includes(domainOf(c.water_level)) ? null : num(wE);
      m.waterPct = wn != null ? Math.max(0, Math.min(100, wn)) : null;
      m.waterE = wE;
      m.waterLow = wn != null ? m.waterPct <= (c.water_low ?? 10) : { on: true, off: false, empty: true, vide: true, low: true, ok: false, normal: false }[wRaw] ?? false;
      if (m.waterLow && m.status !== "unavailable") m.alerts.push("low_water");
    }
  } else if (kind === "contact_grill" || kind === "deep_fryer") {
    // prise : voyant rouge tant qu'il chauffe (premières preheat_minutes), voyant vert ensuite et pendant ready_minutes après la coupure
    // (le thermostat coupe et rallume la résistance) ; une coupure avant 2 min de chauffe = simple arrêt
    // friteuse : même logique (voyant rouge = sous tension, vert = huile à température), mais 8 min de chauffe par défaut (bain d'huile)
    const fry = kind === "deep_fryer", sHeat = fry ? "fryer_heating" : "grilling", sReady = fry ? "fryer_ready" : "grill_ready";
    const on = powered || (watts === null && base === "running"), now = Date.now();
    const pre = (c.preheat_minutes ?? (fry ? 8 : 4)) * 60000, keep = (c.ready_minutes ?? 15) * 60000;
    if (base === "unavailable") m.status = "unavailable";
    else if (on) {
      if (!this._gStart) this._gStart = now;
      this._gOn = now;
      m.status = now - this._gStart >= pre ? sReady : sHeat;
    } else if (this._gStart && this._gOn - this._gStart >= 120000 && now - this._gOn < keep) m.status = sReady;
    else { this._gStart = 0; m.status = "off"; }
  } else if (kind === "wine_cooler") {
    if (base === "off" || base === "unavailable") m.status = base;
    else m.status = powered || (watts === null && base === "running") ? "cooling" : "standby";
    const maxW = c.max_temperature ?? (m.T ? m.T.c(18) : 18);
    if (m.tempVal != null && m.tempVal > maxW) m.alerts.push("too_warm");
    // hygrométrie de la cave : alerte seulement si humidity_max est donné
    if (c.humidity_max != null && m.humidity != null && m.humidity > c.humidity_max) m.alerts.push("humid");
    // bi-zone : seuil propre à la zone basse (vins blancs), sinon le même
    if (m.zone2 != null && m.zone2 > (c.max_temperature_2 ?? maxW)) m.alerts.push("too_warm");
  } else if (kind === "fridge") {
    if (base === "off" || (!sf && base === "unavailable")) m.status = base;
    else m.status = sf ? (isOn(m.sfCool) || isOn(m.sfFreeze) ? "cooling" : "standby") : powered ? "cooling" : "standby";
    if (sf && m.status !== "off" && m.status !== "unavailable") m.wmCls = [isOn(m.sfCool) ? "sf-cool" : "", isOn(m.sfFreeze) ? "sf-freeze" : ""].filter(Boolean).join(" ");
    const T = m.T;
    m.maxF = c.max_temperature ?? (T ? T.c(8) : 8); m.maxZ = c.freezer_max_temperature ?? (T ? T.c(-12) : -12);
    m.ftempVal = T ? T.conv(num(m.ftemp), m.ftemp) : num(m.ftemp);
    if(Object.hasOwn(BOSCH_FRIDGES,c.model)){
      // Native Home Connect may supply only target temperatures. Keep real
      // measurements and setpoints visibly distinct; never infer compressor.
      const shape=BOSCH_FRIDGES[c.model][3],raw=String(main?.state??"").toLowerCase(),invalid=!!c.entity&&(!main||BAD.includes(raw));
      m.boschFridge=true;if(badBoschFridgeSensor(m.temp))m.tempVal=null;if(badBoschFridgeSensor(m.ftemp))m.ftempVal=null;
      const isTarget=st=>st&&(["number","input_number"].includes(domainOf(st.entity_id))||/setpoint|target|set_temperature/i.test(st.entity_id||""));
      if(isTarget(m.temp)){m.brTarget=m.tempVal;m.tempVal=null;}
      if(shape==="single"){m.ftempVal=null;m.ftemp=null;m.fdoor=null;}
      else if(isTarget(m.ftemp)){m.brFTarget=m.ftempVal;m.ftempVal=null;m.ftemp=null;}
      const readDoor=st=>st&&!BAD.includes(String(st.state).toLowerCase())&&/^(open|on|closed|off|locked)$/i.test(st.state)?/^(open|on)$/i.test(st.state):null;
      const a=readDoor(m.door),z=readDoor(m.fdoor),l=readDoor(S(c.door_left)),r=readDoor(S(c.door_right));
      m.brOpenMain=shape!=="four"&&a===true;m.brOpenFree=shape!=="four"&&shape!=="single"&&z===true;
      m.brOpenLeft=shape==="four"&&l===true;m.brOpenRight=shape==="four"&&r===true;
      m.brAggregate=shape==="four"&&(a===true||z===true); // compartment open; side is unknown
      m.brDoorAny=m.brOpenMain||m.brOpenFree||m.brOpenLeft||m.brOpenRight||m.brAggregate;
      if(a===true&&String(m.door?.state).toLowerCase()==="open")m.door={...m.door,state:"on"};
      if(z===true&&String(m.fdoor?.state).toLowerCase()==="open")m.fdoor={...m.fdoor,state:"on"};
      if(m.brDoorAny&&!isOn(m.door)&&!isOn(m.fdoor))m.alerts.push("door_open");
      m.status=invalid||c.switch&&(!sw||BAD.includes(String(sw.state).toLowerCase()))?"unavailable":raw==="off"||raw==="inactive"||sw&&String(sw.state).toLowerCase()==="off"?"off":raw==="error"?"error":["cooling","compressor_on"].includes(raw)?"cooling":raw==="on"||watts>threshold?"powered":m.tempVal!=null||m.ftempVal!=null||m.brTarget!=null||m.brFTarget!=null||[a,z,l,r].some(v=>v!==null)||!!main?"idle":"unavailable";
      if(m.status==="error")m.alerts.push("error");
    }
    if (m.tempVal != null && m.tempVal > m.maxF) m.alerts.push("too_warm");
    if (m.ftempVal != null && m.ftempVal > m.maxZ) m.alerts.push("too_warm");
    // seuils min (optionnels) : alerte « trop froid » pour le frigo et le congélateur
    m.minF = c.min_temperature; m.minZ = c.freezer_min_temperature;
    if (m.tempVal != null && m.minF != null && m.tempVal < m.minF) m.alerts.push("too_cold");
    if (m.ftempVal != null && m.minZ != null && m.ftempVal < m.minZ) m.alerts.push("too_cold");
    // zone flex (3e compartiment à température réglable) : alerte seulement si un seuil est donné
    m.flexVal = m.flex && ["climate", "water_heater"].includes(domainOf(m.flex.entity_id)) ? num({ state: m.flex.attributes.current_temperature }) : num(m.flex);
    if (T && m.flexVal != null) m.flexVal = T.conv(m.flexVal, m.flex);
    if(m.boschFridge&&badBoschFridgeSensor(m.flex))m.flexVal=null;
    if(m.boschFridge&&m.flex&&(["number","input_number"].includes(domainOf(m.flex.entity_id))||/setpoint|target|set_temperature/i.test(m.flex.entity_id||"")))m.flexVal=null;
    if (m.flexVal != null && c.flex_max_temperature != null && m.flexVal > c.flex_max_temperature) m.alerts.push("too_warm");
  } else {
    m.status = base;
  }

  // For dishwashers on smart plugs: track recent cycle activity to detect the low-power drying phase
  if (kind === "dishwasher") {
    if (watts !== null && watts > threshold) {
      this._dwLastActive = Date.now();
    }
    const dryingTimeout = 20 * 60 * 1000; // 20 minutes
    const recentlyActive = this._dwLastActive && (Date.now() - this._dwLastActive < dryingTimeout);
    // 2e cas, séchage déduit d'une activité récente : sauf si l'entité dit explicitement terminé / arrêt / repos ou si la prise est coupée
    if (base === "running" && watts !== null && watts <= threshold) {
      m.status = "running";
      m.phase = "dry";
    } else if (base !== "running" && !explicitState && recentlyActive && (watts === null || watts <= threshold)
      && !["finished", "off", "idle", "standby", "paused", "unavailable"].includes(refBase) && base !== "unavailable" && (!sw || isOn(sw))) {
      m.status = "running";
      m.phase = "dry";
    }
  }

  // phase detection (washer / dryer / dishwasher) from status or program text, with smart-plug power inference fallback
  if (m.status === "running" && ["washer", "washer_dryer", "dryer", "dishwasher"].includes(kind)) {
    const txt = `${main ? word : ""} ${m.program ? m.program.state : ""}`.toLowerCase();
    if (/rin[cç]|rins[ei]/.test(txt)) m.phase = "rinse";
    else if (/essor|spin|centrif|essorage/.test(txt)) m.phase = "spin";
    else if (/refroid|cool|anti.?froiss|wrinkle/.test(txt)) m.phase = "cool";
    // en début de mot : les clés Home Connect « laundry_care_washer_program_… » contiennent « dry »
    else if (/(^|[^a-zà-ÿ])(s[eé]ch|dry)/.test(txt)) m.phase = "dry";
    else if (/(^|[^a-zà-ÿ])(heat|chauff)/.test(txt)) m.phase = "heat";
    else if (kind === "dryer") {
      m.phase = "dry";
    } else if (watts !== null && ["washer", "washer_dryer", "dishwasher"].includes(kind)) {
      // Fallback: infer phase from power draw on smart plugs when text entity gives no phase
      const heatThreshold = c.heating_power ?? this._def.heating_power ?? 1000;
      const spinThreshold = c.spin_power ?? this._def.spin_power ?? 200;
      if (heatThreshold > 0 && watts >= heatThreshold) {
        m.phase = "heat";
      } else if ((kind === "washer" || kind === "washer_dryer") && spinThreshold > 0 && watts >= spinThreshold) {
        m.phase = "spin";
      } else if (!m.phase) {
        m.phase = "wash";
      }
    } else if (!m.phase) {
      m.phase = "wash";
    }
    if (m.wm) m.phase = m.wm.ph;
    // capteur de phase (#1076) : prioritaire sur la phase déduite ; nom non reconnu : son texte s'affiche, l'animation garde la phase déduite
    const ph = c.phase ? phaseOf(hass, hass.states[c.phase], kind, c.phase_map) : lgRun && !lg ? phaseOf({ ...hass, formatEntityState: null }, { entity_id: c.entity, state: lgA.run_state, attributes: {} }, kind, c.phase_map) : null;
    if (ph) { m.phaseText = ph.text; if (ph.key) { m.phase = ph.key; m.wm = null; } }
  }
  // WashData "ending" (#1153): the power has dropped, the cycle is about to be declared over. Nothing washes or turns any more
  m.ending = noneIdle && !m.wm && m.status === "running" && word === "ending";
  if (m.ending) { m.phase = null; m.phaseText = null; }
  if(kind==="dishwasher"&&Object.hasOwn(BOSCH_DISHWASHERS,c.model)&&c.view!=="side"){
    // Appliance-level operation state is authoritative. Programme selection,
    // recent power draw and watts thresholds do not establish wash/dry phase.
    const raw=String(main?.state??"unknown").toLowerCase(), doorRaw=String(m.door?.state??"").toLowerCase();
    const states={inactive:"off",off:"off",ready:"idle",idle:"idle",delayedstart:"idle",run:"running",running:"running",pause:"paused",paused:"paused",user_paused:"paused",ending:"running",finished:"finished",actionrequired:"attention",error:"error",aborting:"idle",on:"powered"};
    m.boschDwReport=true;m.boschDwRaw=raw;
    m.status=c.entity?(Object.hasOwn(states,raw)?states[raw]:"unavailable"):watts!=null?(watts>threshold?"powered":"off"):sw&&isOn(sw)?"powered":"unavailable";
    if(sw&&String(sw.state).toLowerCase()==="off"&&m.status!=="unavailable")m.status="off";
    if(c.switch&&(!sw||BAD.includes(String(sw.state).toLowerCase())))m.status="unavailable";
    m.ending=m.status==="running"&&raw==="ending";
    if(m.status==="error"&&!m.alerts.includes("error"))m.alerts.push("error");
    if(m.status==="attention"&&!m.alerts.includes("attention"))m.alerts.push("attention");
    const open=m.status!=="unavailable"&&(doorRaw==="open"||doorRaw==="on");
    m.boschDwOpen=open;m.boschDwLocked=m.status!=="unavailable"&&doorRaw==="locked";
    if(doorRaw==="open"&&domainOf(c.door)==="sensor")m.door={...m.door,state:"on"};
    if(m.status==="unavailable")m.door=null;
    m.phase=null;m.phaseText=null;m.wm=null;
    const ph=m.status==="running"&&!m.ending&&c.phase?phaseOf(hass,S(c.phase),kind,c.phase_map):null;
    if(ph){m.phase=ph.key||null;m.phaseText=ph.text;}
    m.boschDwCycle=m.status==="running"&&!m.ending&&!open;
    const p=S(c.progress), unit=String(p?.attributes?.unit_of_measurement||"").trim(), val=categoryDecimal(p?.state);
    m.progress=m.status==="running"&&!m.ending&&p&&!BAD.includes(String(p.state).toLowerCase())&&String(p.state).trim()&&unit==="%"&&val!==null&&val>=0&&val<=100?val:null;
    if(m.status!=="running"||m.ending){m.remaining=null;m.program=null;}
  }
  if (lgKit) this._lgKitchen(m, S, lgKit);
  if (lgAir) this._lgAir(m, S);
  if (lgTv) this._lgTv(m);
  if (lgCare) this._lgCare(m, S);
  if (["washer", "washer_dryer"].includes(kind) || lgPic || lgKit) {
    const run = m.status === "running" || (!!lgKit && ["heating", "preheating", "cooking"].includes(m.status) && !!m.wm);
    // LG washer, delayed start: when the cycle will end (delayed_end)
    if (m.status === "delayed") m.delayEnd = parseRemaining(S(c.delayed_end));
    // LG washer in error: the reason comes from the "error" event entity, read only while the machine itself says error, so an old event never shows
    const er = m.status === "error" ? S(c.error) : null;
    if (er && !BAD.includes(String(er.state).toLowerCase())) {
      const ev = (er.attributes || {}).event_type;
      if (domainOf(c.error) === "sensor") m.errText = stateText(hass, er);
      else if (ev) {
        try { m.errText = hass.formatEntityAttributeValue(er, "event_type"); } catch (e) { /* older Home Assistant */ }
        if (!m.errText || m.errText === ev) m.errText = (ev.charAt(0).toUpperCase() + ev.slice(1)).replace(/_/g, " ");
      }
      m.doorErr = ev === "door_open_error";
    }
    const lgE = lgKit ? (main && main.attributes) || {} : lgA;
    if (m.status === "error" && !m.errText && lgE.error_message && lgE.error_message !== "-") m.errText = lgE.error_message;
    // paused or in error: the drawing keeps the step it stopped in (washing when the card has not seen it, nothing for an error)
    if (run) this._wmStep = { ph: m.phase, cls: m.wm && m.wm.cls, sy: (m.wm && m.wm.sy) || m.phase || "run" };
    else if (!m.wm || !["paused", "error"].includes(m.status)) this._wmStep = null;
    const step = !m.wm || m.wm.cls || m.doorErr || run ? null : this._wmStep || (m.status === "paused" ? (lgKit ? { sy: kind === "dishwasher" || kind === "beer_tap" ? "run" : "pot" } : kind === "dryer" ? { ph: "dry", sy: "dry" } : { ph: "wash", sy: "wash" }) : null);
    m.wmCls = [m.wm && m.wm.cls, step && step.ph && `ph-${step.ph}`, step && step.cls].filter(Boolean).join(" ");
    if (lgPic || lgKit) {
      const why = er && domainOf(c.error) === "event" ? String((er.attributes || {}).event_type || "") : m.errText || "", hit = (list, t) => (list.find(([re]) => re.test(String(t).toLowerCase())) || []).slice(1);
      const cause = m.status === "error" && m.wm && m.wm.sy === "warn" && why ? hit(LG_ERRORS, why) : [];
      // sy: large symbol on the glass (nothing runs), syS: small one on the ring (the step)
      m.syS = run ? this._wmStep.sy : cause[0] ? cause[1] : (m.wm && m.wm.syS) || (step ? step.sy : null);
      m.sy = run ? null : cause[0] || (m.wm && m.wm.sy) || (m.status === "finished" ? "done" : m.kit && m.status === "unavailable" ? (main && String(main.state).toLowerCase() === "unknown" ? "unknown" : "nolink") : null);
      if (lgKit && m.sy === "unknown" && !m.wmText) m.wmText = tr(hass, "unknown"); // another entity still reports
      m.lamps = lgKit ? m.kitLamps : Object.keys(LG_LAMPS).filter((k) => lgA[k] === "on").map((k) => LG_LAMPS[k]);
      if (isOn(S(c.remote_start)) && !m.lamps.some((k) => (k.sy || k) === "remote")) m.lamps.push("remote");
      if (lgE.door_open === "on" && !m.door) m.door = { state: "on" };
      if (["oven", "microwave"].includes(kind) && isOn(m.door)) m.lamps.push("door"); // no door in these drawings
      const nt = S(c.notification), ne = nt && (nt.attributes || {}).event_type, age = nt ? Date.now() - Date.parse(nt.state) : NaN;
      if (ne && age < 36e5) {
        const on = ["bell", ...hit(lgKit ? LG_KNOTES.concat(LG_NOTES) : LG_NOTES, ne)]; m.noteLamps = on.length; m.lamps.unshift(...on);
        try { m.note = hass.formatEntityAttributeValue(nt, "event_type"); } catch (e) { /* older Home Assistant */ }
        if (!m.note || m.note === ne) m.note = (ne.charAt(0).toUpperCase() + ne.slice(1)).replace(/_/g, " ");
      }
    }
  }
  // estimate : temps restant et progression d'après la durée habituelle des cycles (médiane), si aucun capteur ne les donne
  // typical_duration (minutes) : durée habituelle réglée à la main, prioritaire sur la médiane de l'historique (qui manque ou se trompe
  // quand le cycle a de longues pauses sous le seuil) ; le départ du cycle vient alors de l'état de l'entité, sans capteur de puissance
  const refMs = Number(c.typical_duration) > 0 ? Number(c.typical_duration) * 60000 : this._refDur;
  if (c.estimate && !m.boschDwReport && m.status === "running" && ["washer", "washer_dryer", "dryer", "dishwasher"].includes(kind) && refMs && this._runStart) {
    const el = Date.now() - this._runStart, left = (refMs - el) / 60000;
    if (!c.remaining) { if (left >= 1) { m.remaining = left; m.estimated = true; } else m.soon = true; }
    if (!c.progress && m.progress == null) m.progress = Math.max(0, Math.min(99, (el / refMs) * 100));
  }
  // an open door stops the movement, whatever the state says (#1085)
  m.halted = noneIdle && isOn(m.door);
  if ((isOn(m.door) && !(noneIdle && c.show_door_alert === false)) || isOn(m.fdoor)) m.alerts.unshift("door_open");
  m.alerts = [...new Set(m.alerts)];
  return m;
};

