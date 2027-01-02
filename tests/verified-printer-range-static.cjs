const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const main=fs.readFileSync('dist/ha-appliance-electromenager-cards.js','utf8');
const start=main.indexOf('(() => {\n"use strict";\nconst VERSION'),end=main.indexOf('window.customCards = window.customCards || [];',start);
assert(start>=0&&end>start);
const w={addEventListener(){},dispatchEvent(){},customCards:[],__acImg(){return ""}};
const ctx=vm.createContext({window:w,HTMLElement:class{},console,document:{documentElement:{lang:'en'},addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout,customElements:{get(){},define(){}},navigator:{language:'en'}});
vm.runInContext(main.slice(start,end)+'\nwindow.K={SVG,DEF,buildForm,deviceRules,deviceFill,P3_VERIFIED,p3VerifiedState,p3VerifiedConfig,QIDI_MODELS,SVV_MODELS,p3MoonCompute,p3MoonConfig,p3NativeModel,ApplianceCardBase};})();',ctx);
const K=w.K;let n=0;const ck=(v,m)=>{assert(v,m);n++};
const flatten=l=>l.flatMap(x=>Array.isArray(x.schema)?[x,...flatten(x.schema)]:[x]);
const field=flatten(K.buildForm("printer_3d").schema).find(x=>x.name==="model");const options=field.selector.select.options.map(x=>x.value);
const keys=Object.keys(K.P3_VERIFIED);ck(keys.length===23,"verified range");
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
 ck(!/(^|;)sensor:[^;]*printer_state/.test(K.deviceRules("printer_3d",c).entity),"no firmware ready discovery");
}
for(const k of ["k2pro_svg","neptune4plus_svg","centauricarbon_svg","kobrax"])ck(options.includes(k),"old "+k);
ck(K.deviceRules("printer_3d").entity.includes("sensor:printer_state"),"legacy rule intact");
console.log("Verified printer compiled static checks passed: "+n);

const combined=[...Object.keys(K.P3_VERIFIED),...Object.keys(K.QIDI_MODELS),...Object.keys(K.SVV_MODELS)];
ck(combined.length===37&&new Set(combined).size===37&&options.length===109&&new Set(options).size===109,"combined exact category inventory");
const legacy=[
  "",
  "neptune4pro",
  "kobrax",
  "a1",
  "p1s",
  "x1c",
  "x1c_svg",
  "h2d",
  "h2d_svg",
  "a1_front_svg",
  "p1s_front_svg",
  "x1c_front_svg",
  "h2d_front_svg",
  "a1mini_svg",
  "a2l_svg",
  "p1p_svg",
  "p2s_svg",
  "x1e_svg",
  "x2d_svg",
  "h2s_svg",
  "h2c_svg",
  "h2dpro_svg",
  "p3c_svg",
  "h3c_svg",
  "k2_svg",
  "k2_solo_svg",
  "k2pro_svg",
  "k2pro_solo_svg",
  "k2plus_svg",
  "k2plus_solo_svg",
  "ender3v3_svg",
  "ender3v3plus_svg",
  "ender3v3ke_svg",
  "centauricarbon_svg",
  "centauricarbon_canvas_svg",
  "centauricarbon2_svg",
  "centauricarbon2_combo_svg",
  "neptune4_svg",
  "neptune4pro_svg",
  "neptune4plus_svg",
  "mars5_svg",
  "mars5ultra_svg",
  "saturn4_svg",
  "saturn4ultra_svg",
  "saturn4ultra16k_svg",
  "mars3_svg",
  "mars4ultra_svg",
  "saturn2_svg",
  "saturn3ultra_svg",
  "jupiter_svg",
  "jupiterse_svg",
  "jupiter2_svg",
  "mk4",
  "mk3",
  "mk4s_svg",
  "mk39s_svg",
  "mk39_svg",
  "mk35s_svg",
  "mini_svg",
  "coreone_svg",
  "coreoneplus_svg",
  "coreoneplus_indx_svg",
  "coreoneplus_indx4_svg",
  "coreonelplus_svg",
  "coreonelplus_indx_svg",
  "coreonelplus_indx4_svg",
  "xl_svg",
  "xl2_svg",
  "xl5_svg",
  "xlplus_svg",
  "xlplus2_svg",
  "xlplus5_svg"
];
for(const model of legacy)ck(options.includes(model),"preserve exact upstream key "+model);
for(const model of combined){const m=K.p3NativeModel({model}),c=K.p3MoonConfig("printer_3d",{model,entity:"sensor.job"});ck(!!m&&options.includes(model),"verified native registry "+model);ck(!!K.SVG.printer_3d(c),"verified physical front "+model)}
console.log("Combined printer exact inventory static checks passed: "+n);

// The donor offered 24 SVG selectors. Two lack confirmed HA job reporting.
const baseKobras = ["2pro","2max","3","3v2","3max","s1","s1max"].map(x=>"kobra"+x+"_svg");
const recovered = [
  "kobra4_svg","kobrax_svg","kobras1_combo_svg","kobras1max_combo_svg",
  "kobra3_combo_svg","kobra3v2_combo_svg","kobra3max_combo_svg","kobra4_combo_svg",
  "photonp1_svg","photonmonom7pro_svg","photonmonom5s_svg","photonmonox_svg",
  "photonmonox6k_svg","photonmonose_svg","photonm3premium_svg"
];
for(const model of [...baseKobras,...recovered]){
  const profile=K.p3NativeModel({model});
  ck(profile && profile===K.p3NativeModel({model:"anycubic_"+model}),"native alias "+model);
  ck(options.includes(model)!==options.includes("anycubic_"+model),"single picker entry "+model);
  const svg=K.SVG.printer_3d({model});
  ck(svg.includes('class="ac-front"') && !/NaN|undefined|class="pd-gantry"/.test(svg),"isolated donor art "+model);
  ck(svg.includes('front-ac-ace')===model.includes('_combo_'),"correct ACE layout "+model);
}
for (const model of ["kobra2plus_svg","photonp1max_svg","kobrax","k2pro_svg","constructor","__proto__"]) {
  ck(!K.p3NativeModel({model}),"no native interception "+model);
}
ck(K.p3NativeModel({model:"photonmonom3premium_svg"})===K.P3_VERIFIED.photonm3premium_svg,"M3 alias");
const ace=K.p3VerifiedConfig("printer_3d",{model:"kobra4_combo_svg",entity:"sensor.job",stage:"sensor.phase",
  ams:["sensor.a","sensor.b","sensor.c","sensor.d","sensor.e"],ams_active:["sensor.first","sensor.second"]});
const reported=(raw,phase)=>{
  const data=[state("sensor.job",raw),state("sensor.phase",phase),state("sensor.first",1),state("sensor.second",1),
    state("sensor.a","PLA"),state("sensor.b","Empty"),state("sensor.c","Unknown"),state("sensor.d","unavailable"),state("sensor.e","PETG")];
  data[4].attributes.color_hex="aabbccff";
  data[6].attributes.color="#110022";
  data[7].attributes.color="red";
  return K.p3VerifiedState({states:Object.fromEntries(data.map(s=>[s.entity_id,s]))},ace,{main:data[0],alerts:[]});
};
for (const [raw,phase,status] of [["busy","finished","busy"],["busy","printing","printing"],["online","paused","paused"],
  ["idle","downloading","busy"],["offline","printing","off"],["unavailable","printing","unavailable"],
  ["error","printing","failed"],["monitoring","","busy"],["print","","printing"],["stoped","","stopped"],
  ["pause","","paused"],["finish","","finished"],["checking","","busy"],["levelling","","busy"]]){
  const m=reported(raw,phase);
  ck(m.status===status,raw+" + "+phase);
  ck(m.progress===null,"no invented progress");
  ck(m.ams[0].color==="#aabbcc" && m.ams[1].empty && m.ams[2].type==="?" && m.ams[2].color==="#110022" && !m.ams[3].color,"ACE material states");
  ck(m.ams.filter(s=>s.active).length===(["off","unavailable"].includes(status)?0:2),"independent ACE units");
}
const form=K.buildForm("printer_3d"), unit=flatten(form.schema).find(x=>x.name==="ams_model");
form.assertConfig(ace);
ck(unit.selector.select.options[0].label==="ACE 2 Pro","ACE editor");
form.schemaFor({model:"x1c_svg"});
ck(unit.selector.select.options.some(o=>o.label==="AMS"),"restore Bambu editor");
console.log("Printer range including donor compatibility: "+n+" checks passed");
