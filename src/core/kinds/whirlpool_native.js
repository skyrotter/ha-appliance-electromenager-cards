const WP_AC=Object.freeze({off:["off","idle"],heat:["idle","mode-heat"],cool:["idle","mode-cool"],fan_only:["idle","mode-fan"]});
function whirlpoolReport(kind,c,m,hass){
 const entity=(id,d)=>typeof id==="string" && d.includes(domainOf(id))?hass.states[id]:undefined;
 const val=(s)=>String(s?.state??"").toLowerCase().trim();
 const main=entity(c.entity,["climate"]),raw=val(main),states=WP_AC;
 Object.assign(m,{main,sw:null,program:null,phase:null,door:null,remaining:null,progress:null,tempVal:null,targetVal:null,humidity:null,status:"unavailable",wp:{cue:"unknown",text:""}});
 // The Core integration marks entities unavailable according to appliance.get_online().
 if(main?.attributes?.restored===true || !Object.prototype.hasOwnProperty.call(states,raw))return m;
 [m.status,m.wp.cue]=states[raw];
 const attr=main.attributes||{},number=(v)=>typeof v==="number"&&Number.isFinite(v)?v:null;
  // The climate platform publishes powered HVAC mode, not hvac_action.
  if(raw!=="off")m.wp.text=tr(hass,{cool:"wp_mode_cool",heat:"wp_mode_heat",fan_only:"wp_mode_fan"}[raw]);
  m.tempVal=number(attr.current_temperature); m.targetVal=number(attr.temperature);
  const rh=number(attr.current_humidity); if(rh!=null&&rh>=0&&rh<=100)m.humidity=rh;
  m.tempUnit=hass.config?.unit_system?.temperature||"°C";
 return m;
}
