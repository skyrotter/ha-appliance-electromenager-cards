const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const main=fs.readFileSync('dist/ha-appliance-electromenager-cards.js','utf8');
const start=main.indexOf('(() => {\n"use strict";\nconst VERSION'),end=main.indexOf('window.customCards = window.customCards || [];',start);
assert(start>=0&&end>start);
const w={addEventListener(){},dispatchEvent(){},customCards:[],__acImg(){return ""}};
const ctx=vm.createContext({window:w,HTMLElement:class{},console,document:{documentElement:{lang:'en'},addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout,customElements:{get(){},define(){}},navigator:{language:'en'}});
vm.runInContext(main.slice(start,end)+'\nwindow.K={SVG,DEF,buildForm,deviceRules,deviceFill,P3_VERIFIED,p3VerifiedState,p3VerifiedConfig,ApplianceCardBase};})();',ctx);
const K=w.K;let n=0;const ck=(v,m)=>{assert(v,m);n++};
const flatten=l=>l.flatMap(x=>Array.isArray(x.schema)?[x,...flatten(x.schema)]:[x]);
const field=flatten(K.buildForm("printer_3d").schema).find(x=>x.name==="model");const options=field.selector.select.options.map(x=>x.value);
const keys=Object.keys(K.P3_VERIFIED);ck(keys.length===8,"eight");
const state=(id,s,u)=>({entity_id:id,state:String(s),attributes:u?{unit_of_measurement:u}:{}});
for(const model of keys){
 const c=K.p3VerifiedConfig("printer_3d",{model,entity:"sensor.job",progress:"sensor.progress",temperature:"sensor.nozzle",bed_temperature:"sensor.bed",power:"sensor.power",switch:"switch.power",extra_controls:[{entity:"switch.power"}]});
 ck(options.includes(model),"option "+model);ck(c.switch===null&&c.extra_controls.length===0,"no controls "+model);
 const svg=K.SVG.printer_3d(c);ck(svg.includes('data-view="front"')&&svg.includes(K.P3_VERIFIED[model].label)&&!svg.includes('objclip'),"front "+model);
 for(const [raw,expected,show] of [["ready","ready",false],["printing","printing",true],["paused","paused",true],["finished","finished",true],["failed","failed",false],["busy","busy",false],["preheating","heating",false],["stopped","stopped",false],["offline","off",false],["unknown","unavailable",false],["unavailable","unavailable",false],["whatever","unavailable",false]]){
  const ids=[state("sensor.job",raw),state("sensor.progress",42,"%"),state("sensor.nozzle",215,"°C"),state("sensor.bed",140,"°F"),state("sensor.power",2000,"W")];const h={states:Object.fromEntries(ids.map(s=>[s.entity_id,s]))};
  const m=K.ApplianceCardBase.prototype._compute.call({_hass:h,_config:c,_def:K.DEF.printer_3d,_kind:"printer_3d",_nozzles:()=>[],_amsIds:()=>[]});
  ck(m.status===expected,model+raw+" "+m.status);ck(m.progress===(show?42:null),model+" progress"+raw);ck(m.tempVal===215&&m.bedTemp===140&&m.bedUnit==="°F","actual units");ck(!m.hotNozzle&&!m.hotBed&&!m.lights&&!m.sw,"no heat/movement inference");
 }
 const conf={...c,temperature:"sensor.target_nozzle"};
 const h={states:{"sensor.job":state("sensor.job","finished"),"sensor.progress":state("sensor.progress",101,"%"),"sensor.target_nozzle":state("sensor.target_nozzle",220,"°C"),"sensor.bed":state("sensor.bed","nope","°C")}};
 const m=K.p3VerifiedState(h,conf,{main:h.states["sensor.job"],alerts:[]});
 ck(m.progress===null&&m.tempVal===null&&m.bedTemp===null,"invalid measurement");
 ck(!K.deviceRules("printer_3d",c).entity.includes("sensor:printer_state"),"no firmware ready discovery");
}
for(const k of ["k2pro_svg","neptune4plus_svg","centauricarbon_svg","kobrax"])ck(options.includes(k),"old "+k);
ck(K.deviceRules("printer_3d").entity.includes("sensor:printer_state"),"legacy rule intact");
console.log("Verified printer compiled static checks passed: "+n);
