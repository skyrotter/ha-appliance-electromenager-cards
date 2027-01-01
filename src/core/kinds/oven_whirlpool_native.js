const ovCat_WP_OVEN=Object.freeze({standby:["standby","idle"],preheating:["preheating","heating"],cooking:["cooking","heating"]});
function ovCat_whirlpoolReport(kind,c,m,hass){
 const entity=(id,d)=>typeof id==="string" && d.includes(domainOf(id))?hass.states[id]:undefined;
 const val=(s)=>String(s?.state??"").toLowerCase().trim();
 const main=entity(c.entity,["sensor"]),raw=val(main),states=ovCat_WP_OVEN;
 Object.assign(m,{main,sw:null,program:null,phase:null,door:null,remaining:null,progress:null,tempVal:null,targetVal:null,humidity:null,status:"unavailable",wp:{cue:"unknown",door:"unknown",text:"",tank:null}});
 // The Core integration marks entities unavailable according to appliance.get_online().
 if(main?.attributes?.restored===true || !Object.prototype.hasOwnProperty.call(states,raw))return m;
 [m.status,m.wp.cue]=states[raw];
  const temp=entity(c.temperature,["sensor"]),target=entity(c.target_temperature,["sensor","number"]);
  const t=(e)=>/^-?\d+(?:\.\d+)?$/.test(val(e))&&Number.isFinite(Number(e.state))?Number(e.state):null;
  const unit=(e)=>["°C","°F"].includes(e?.attributes?.unit_of_measurement)?e.attributes.unit_of_measurement:null;
  const tu=unit(temp),gu=unit(target);m.tempUnit=tu||gu||hass.config?.unit_system?.temperature||"°C";
  if(tu)m.tempVal=t(temp);
  if(gu===m.tempUnit)m.targetVal=t(target);
  // Only publish the active reported cook mode as secondary text.
  if(raw!=="standby"){
   const prog=entity(c.program,["sensor","select"]);
   if(prog&&["bake","convection_bake","broil","convection_broil","convection_roast","keep_warm","air_fry"].includes(val(prog)))m.program=prog;
  }
 return m;
}
