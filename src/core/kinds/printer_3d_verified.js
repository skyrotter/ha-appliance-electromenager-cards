/* Explicitly mapped print jobs only; no power/temperature fallback and no
   synthetic 100%, toolhead movement, filament, lighting or heater telemetry. */
const p3VerifiedConfig = (kind,c) => {
  if(kind!=="printer_3d"||!p3VerifiedModel(c))return c;
  const ace=acProfile(c) && acKey(c.model).startsWith("kobra");
  return {...c, switch:null, extra_controls:[], extra_tiles:[], light:null, bed_light:null,
    ams:ace ? c.ams : [], ams_active:ace ? c.ams_active : [], nozzle_temperatures:[], stage:acProfile(c) ? c.stage : null, program:null, filament_status:null,
    fans:[], ams_humidity:[], ams_temperature:[], ams_drying:[], ams_drying_time:[],
    release_film:null, release_film_max:null, vat_target:null, vat_heating:null,
    door:null, top_cover:null, hms:null, ams_connected:null,
    tap_action:{action:"more-info"}, hold_action:{action:"none"}, double_tap_action:{action:"none"}, title_tap_action:{action:"none"}, status_tap_action:{action:"none"}};
};
const p3VerifiedNumeric=(s,rx)=>s && domainOf(s.entity_id)==="sensor" &&
  !/target|setpoint|desired/.test(s.entity_id) && rx.test(s.attributes?.unit_of_measurement||"") &&
  /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(s.state).trim()) && Number.isFinite(Number(s.state)) ? Number(s.state):null;
const p3VerifiedState=(hass,c,m)=>{
  const S=i=>hass.states[i], main=m.main;
  const raw=main&&domainOf(main.entity_id)==="sensor" ?String(main.state).toLowerCase().trim().replace(/[ -]+/g,"_"):"";
  const states={idle:"idle",ready:"ready",standby:"idle",printing:"printing",paused:"paused",pausing:"paused",
    complete:"finished",completed:"finished",finished:"finished",done:"finished",
    stopped:"stopped",stoped:"stopped",stopping:"stopped",cancelled:"stopped",canceled:"stopped",
    error:"failed",failed:"failed",shutdown:"failed",offline:"off",off:"off",
    busy:"busy",preparing:"busy",auto_leveling:"busy",vibrating:"busy",flow_calibrating:"busy",
    homing:"busy",resuming:"busy",resumed:"busy",preheating:"heating",heating:"heating"};
  const job=acProfile(c) ? acJob(hass,c,raw) : raw;
  m.status=Object.hasOwn(states,job)?states[job]:"unavailable";
  if(c.online && domainOf(c.online)==="binary_sensor" && S(c.online)?.state==="off")m.status="off";
  if(!["off","unavailable"].includes(m.status)&&c.print_error&&domainOf(c.print_error)==="binary_sensor"&&S(c.print_error)?.state==="on")m.status="failed";
  const progress=p3VerifiedNumeric(S(c.progress),/^%$/);
  m.progress=["printing","paused","finished"].includes(m.status)&&progress!==null&&progress>=0&&progress<=100?progress:null;
  m.tempVal=p3VerifiedNumeric(S(c.temperature),/^(°?[CF])$/);m.bedTemp=p3VerifiedNumeric(S(c.bed_temperature),/^(°?[CF])$/);
  m.tempUnit=m.tempVal===null?"":S(c.temperature).attributes.unit_of_measurement;
  m.bedUnit=m.bedTemp===null?"":S(c.bed_temperature).attributes.unit_of_measurement;
  if(m.status==="failed")m.alerts.push("print_error");
  m.p3v={job:raw};m.fans=[];m.amsHum=[];m.ams=acProfile(c) ? acReportedSlots(hass,c,m.status) : [];m.nozzles=[];m.lights=false;m.hotNozzle=false;m.hotBed=false;m.sw=null;
  m.program=null;m.stage=null;m.remaining=null;m.offline=raw==="offline"||(c.online&&S(c.online)?.state==="off");m.vatHeat=false;m.targetVal=null;
  return m;
};

const p3NativeModel = c=>p3VerifiedModel(c)||p3MoonModel(c?.model);
const p3NativeConfig = (kind,c)=>kind==="printer_3d"&&p3MoonModel(c?.model)?p3MoonConfig(kind,c):p3VerifiedConfig(kind,c);
