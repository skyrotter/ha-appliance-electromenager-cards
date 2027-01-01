/* Native Home Connect status is deliberately separate from approximate smart-
 * plug cycle detection. Operation State doesn't report individual drum phases. */
const SL_STATES = Object.freeze({
 inactive:["idle","idle"], ready:["ready","ready"], delayedstart:["idle","delayed"],
 run:["running","run"], pause:["paused","pause"], actionrequired:["attention","alert"],
 finished:["finished","finished"], error:["error","error"], aborting:["idle","aborting"]
});
function siemensLaundryReport(c,m,hass) {
 const entity=(id,dom)=>typeof id==="string" && dom.includes(domainOf(id)) ? hass.states[id] : undefined;
 const val=(e)=>String(e?.state??"").toLowerCase().trim();
 const main=entity(c.entity,["sensor"]),conn=entity(c.sl_connection,["binary_sensor"]);
 Object.assign(m,{main,sw:null,program:null,phase:null,door:null,remaining:null,progress:null,status:"unavailable",sl:{cue:"unknown",door:"unknown",text:""}});
 const raw=val(main);
 if(val(conn)!=="on" || !Object.prototype.hasOwnProperty.call(SL_STATES,raw))return m;
 [m.status,m.sl.cue]=SL_STATES[raw];
 if(raw==="delayedstart") m.sl.text=tr(hass,"sl_delayed");
 if(raw==="aborting") m.sl.text=tr(hass,"sl_aborting");
 if(raw==="error")m.alerts.push("error");
 if(raw==="actionrequired")m.alerts.push("attention");
 const door=val(entity(c.door,["sensor"]));
 if(["open","closed","locked"].includes(door))m.sl.door=door;
 if(door==="open") {if(c.show_door_alert!==false)m.alerts.push("door_open"); m.doorErr=true; if(raw==="run")m.sl.cue="alert";}
 // Active program is read only. Never select, start, pause, or open a door.
 if(raw==="run"){
  const prog=entity(c.program,["select","sensor"]);
  if(prog&&!BAD.includes(val(prog)))m.program=prog;
  const progress=entity(c.progress,["sensor"]), pct=val(progress);
  if(progress?.attributes?.unit_of_measurement==="%" && /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(pct) && Number(pct)>=0 && Number(pct)<=100)m.progress=Number(pct);
  const rem=entity(c.remaining,["sensor"]);
  if(rem?.attributes?.device_class==="timestamp" && /^\d{4}-\d\d-\d\dT/.test(String(rem.state)))m.remaining=parseRemaining(rem);
 }
 return m;
}
