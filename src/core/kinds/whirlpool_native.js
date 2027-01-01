/* Whirlpool Core 2026.12.4: explicit native entity state and device
 * availability. Do not estimate phase from power, infer compressor activity,
 * or expose a switch/remote heat/start control. */
const WP_LAUNDRY=Object.freeze({
 standby:["standby","idle"],setting:["ready","ready"],delay_countdown:["idle","delay"],
 delay_paused:["paused","paused"],smart_delay:["idle","delay"],smart_grid_pause:["paused","paused"],
 pause:["paused","paused"],running_maincycle:["running","running"],running_postcycle:["running","running"],
 exception:["attention","alert"],complete:["finished","finished"],power_failure:["error","error"],
 service_diagnostic_mode:["idle","diagnostic"],factory_diagnostic_mode:["idle","diagnostic"],life_test:["idle","diagnostic"],
 customer_focus_mode:["idle","diagnostic"],demo_mode:["idle","diagnostic"],hard_stop_or_error:["error","error"],
 system_initialize:["idle","diagnostic"],cancelled:["idle","cancelled"],cycle_sensing:["running","running"],
 cycle_filling:["running","running"],cycle_rinsing:["running","running"],cycle_soaking:["running","running"],
 cycle_spinning:["running","running"],cycle_washing:["running","running"]
});
function whirlpoolReport(kind,c,m,hass){
 const entity=(id,d)=>typeof id==="string" && d.includes(domainOf(id))?hass.states[id]:undefined;
 const val=(s)=>String(s?.state??"").toLowerCase().trim();
 const main=entity(c.entity,["sensor"]),raw=val(main),states=WP_LAUNDRY;
 Object.assign(m,{main,sw:null,program:null,phase:null,door:null,remaining:null,progress:null,tempVal:null,targetVal:null,humidity:null,status:"unavailable",wp:{cue:"unknown",door:"unknown",text:"",tank:null}});
 // The Core integration marks entities unavailable according to appliance.get_online().
 if(main?.attributes?.restored===true || !Object.prototype.hasOwnProperty.call(states,raw))return m;
 // Only the washer exports individual wash phases; only dryers export cancelled.
 if((kind==="dryer"&&raw.startsWith("cycle_")&&raw!=="cycle_sensing")||(kind==="washer"&&raw==="cancelled"))return m;
 [m.status,m.wp.cue]=states[raw];


  if(!["standby","setting","pause","complete","hard_stop_or_error"].includes(raw))m.wp.text=stateText(hass,main).replace(/_/g," ");
  if(raw==="exception")m.alerts.push("attention");
  if(raw==="power_failure"||raw==="hard_stop_or_error")m.alerts.push("error");
  const door=val(entity(c.door,["binary_sensor"]));
  if(door==="on"){m.wp.door="open";m.doorErr=true;if(c.show_door_alert!==false)m.alerts.push("door_open");if(m.wp.cue==="running")m.wp.cue="alert";}
  else if(door==="off")m.wp.door="closed";
  if(m.status==="running"){
   const rem=entity(c.remaining,["sensor"]);
   if(rem?.attributes?.device_class==="timestamp"&&/^\d{4}-\d\d-\d\dT/.test(String(rem.state)))m.remaining=parseRemaining(rem);
  }
  // Exact discrete dispenser-level enum; disabled by default in Core.
  if(kind==="washer"){
   const tank=entity(c.wp_tank,["sensor"]);
   if(["empty","25","50","100","active"].includes(val(tank)))m.wp.tank=tank;
  }
 return m;
}
