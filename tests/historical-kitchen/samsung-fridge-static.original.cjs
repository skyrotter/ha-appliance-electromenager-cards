// Evaluate the built core IIFE without a browser. This checks the actual compiled SVG,
// model compute and entity lookup code, not DOM/CSS layout or physical hardware.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const main=fs.readFileSync('dist/ha-appliance-electromenager-cards.js','utf8');
const start=main.indexOf('(() => {\n"use strict";\nconst VERSION');
const end=main.indexOf('window.customCards = window.customCards || [];', start);
assert(start>=0&&end>start);
const w={addEventListener(){},dispatchEvent(){},customCards:[],__acImg(){return ""}};
const ctx=vm.createContext({window:w,HTMLElement:class{},console,document:{addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout,customElements:{get(){},define(){}},navigator:{language:'en'}});
vm.runInContext(main.slice(start,end)+'\nwindow.sfTest={SVG, DEF, ApplianceCardBase, SAMSUNG_RS70F, samsungFridgeModel, deviceRules, deviceFill};})();',ctx);
const helpers=fs.readFileSync("dist/cards/card-helpers.js","utf8");
const a=helpers.indexOf("  const tu = (u) => {"),b=helpers.indexOf("  window.applianceTempField",a);
assert(a>=0&&b>a);vm.runInContext(helpers.slice(a,b),ctx);
const {SVG,DEF,ApplianceCardBase,SAMSUNG_RS70F:s,deviceRules,deviceFill,samsungFridgeModel}=w.sfTest;
const states={};const mk=(entity_id,state,attributes={})=>({entity_id,state:String(state),attributes});
const attrs={device_class:'temperature',unit_of_measurement:'°C'};
const conf={door:'binary_sensor.cooler_door',freezer_door:'binary_sensor.freezer_door',temperature:'sensor.cooler_temperature',freezer_temperature:'sensor.freezer_temperature',samsung_power_cool:'switch.power_cool',samsung_power_freeze:'switch.power_freeze',power:'sensor.power'};
const defaultStates=[mk(conf.door,'off',{device_class:'door'}),mk(conf.freezer_door,'off',{device_class:'door'}),mk(conf.temperature,4,attrs),mk(conf.freezer_temperature,-18,attrs),mk(conf.samsung_power_cool,'off'),mk(conf.samsung_power_freeze,'off'),mk(conf.power,90,{device_class:'power',unit_of_measurement:'W'})];
let count=0;const check=(v,msg)=>{assert(v,msg);count++};
const compute=(model,st,over={})=>ApplianceCardBase.prototype._compute.call({_kind:'fridge',_config:{model,...conf,...over},_hass:{states:Object.fromEntries(st.map(x=>[x.entity_id,x])),config:{},language:'en'},_def:DEF.fridge});
for(const model of Object.keys(s)){
 const [sku,,dark,disp]=s[model], f=SVG.fridge({model}), side=SVG.fridge({model,view:'side'});
 check(f.includes('data-model="'+sku+'"')&&f.includes('data-view="front"')&&!f.includes('sf-side'),model+' true front');
 check(f===SVG.fridge({model,view:'front'})&&f===SVG.fridge({model,view:'invalid'})&&f===SVG.fridge({model,finish:'pink'}),model+' default and finish fixed');
 check(side.includes('data-view="side"')&&side.includes('sf-side')&&side!==f,model+' optional side');
 check(f.includes('sf-dispenser')===disp&&!f.includes('ib-drop')&&!f.includes('fridgeLcd')&&!f.includes('fr-temp'),model+' no fictitious exterior LCD/dispensing');
 check(f.includes(dark?'#696b70':'#c4c6c9'),model+' verified finish');
 const a=compute(model,defaultStates);
 check(a.status==='standby'&&!a.wmCls&&a.tempVal===4&&a.ftempVal===-18,model+' measured consumption does not prove active cooling');
 for(const [idx,cl] of [[0,'door'],[1,'fdoor'],[4,'sf-cool'],[5,'sf-freeze']]){
   const st=defaultStates.map((x,i)=>i===idx?{...x,state:'on'}:x),m=compute(model,st);
   if(idx<2) check(m[cl].state==='on'&&m.alerts.includes('door_open')&&m[idx?'door':'fdoor'].state==='off',model+' independent contact');
   else check(m.status==='cooling'&&m.wmCls===cl,model+' exact rapid mode');
 }
 check(compute(model,[mk(conf.door,'on')]).alerts.includes('door_open'),model+' door-only');
 check(compute(model,[mk(conf.freezer_door,'on')]).alerts.includes('door_open'),model+' freezer-door-only');
 check(compute(model,[mk(conf.samsung_power_cool,'unknown'),mk(conf.door,'unavailable')]).status==='unavailable',model+' unavailable neutral');
 check(compute(model,[mk(conf.temperature,'4junk',attrs)]).status==='unavailable',model+' malformed temperature');
 check(compute(model,[mk('number.temp','4',attrs)],{temperature:'number.temp'}).status==='unavailable',model+' setpoint is not measured temperature');
 check(compute(model,[mk(conf.temperature,'4',{device_class:'temperature',unit_of_measurement:'W'})]).status==='unavailable',model+' invalid unit');
 check(compute(model,[mk(conf.power,'45oops',{device_class:'power',unit_of_measurement:'W'})]).status==='unavailable',model+' malformed power');
 check(compute(model,[mk(conf.freezer_temperature,'-17',attrs)]).ftempVal===-17,model+' freezer measurement only');
 check(compute(model,[mk(conf.freezer_temperature,'0',{...attrs,unit_of_measurement:'°F'})],{temperature_unit:'C'}).ftempVal===(-32/1.8),model+' measured Fahrenheit converted to Celsius');
 const rules=deviceRules('fridge',{model}), reg={};for(const x of defaultStates)reg[x.entity_id]={entity_id:x.entity_id,device_id:'fr',platform:'smartthings'};
 const extra='number.cooler_temperature';reg[extra]={entity_id:extra,device_id:'fr',platform:'smartthings'};
 const result=deviceFill(rules,{device:'fr',model},{entities:reg,devices:{fr:{name:'Kitchen'}},states:Object.fromEntries([...defaultStates,mk(extra,'5',attrs)].map(x=>[x.entity_id,x]))}).cfg;
 check(result.temperature===conf.temperature&&result.freezer_temperature===conf.freezer_temperature&&result.door===conf.door&&result.freezer_door===conf.freezer_door&&result.samsung_power_cool===conf.samsung_power_cool&&result.samsung_power_freeze===conf.samsung_power_freeze&&!result.switch,model+' device discovery without inferred master switch '+JSON.stringify(result));
 check(deviceFill(rules,{device:'fr',model,door:'binary_sensor.manual'},{entities:reg,devices:{},states:{}}).cfg.door==='binary_sensor.manual',model+' manual override');
}
check(!samsungFridgeModel({model:'constructor'})&&!SVG.fridge({style:'american'}).includes('samsung-rs70f'),'generic and unknown model fallback untouched');
console.log('Samsung built core static checks passed: '+count);
