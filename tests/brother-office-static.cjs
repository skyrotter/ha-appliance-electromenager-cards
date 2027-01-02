const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('dist/ha-appliance-electromenager-cards.js','utf8'),start=src.indexOf('(() => {\n"use strict";\nconst VERSION'),end=src.indexOf('window.customCards = window.customCards || [];',start);
assert(start>=0&&end>start);
const w={addEventListener(){},dispatchEvent(){},customCards:[],__acImg(){return ""}};
const ctx=vm.createContext({window:w,HTMLElement:class{},console,document:{documentElement:{lang:'en'},addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout,customElements:{get(){},define(){}},navigator:{language:'en'}});
vm.runInContext(src.slice(start,end)+'\nwindow.K={SVG,DEF,buildForm,deviceRules,deviceFill,BROTHER_OFFICE,brotherOfficeConfig,brotherOfficeCompute,ApplianceCardBase};})();',ctx);
const K=w.K;let n=0;const ck=(a,b)=>{assert(a,b);n++};
const flatten=l=>l.flatMap(x=>Array.isArray(x.schema)?[x,...flatten(x.schema)]:[x]);const options=flatten(K.buildForm("printer").schema).find(x=>x.name==="model").selector.select.options.map(x=>x.value);
const keys=Object.keys(K.BROTHER_OFFICE);
const led = ["brother_dcpl3515cdw_svg", "brother_dcpl3520cdw_svg", "brother_dcpl3520cdwe_svg", "brother_dcpl3527cdw_svg", "brother_dcpl3555cdw_svg", "brother_mfcl3740cdw_svg", "brother_mfcl3740cdwe_svg", "brother_mfcl8340cdw_svg", "brother_mfcl8390cdw_svg"];
assert.deepEqual([...keys].sort(),[...led,"brother_dcpl2620dw_svg", "brother_dcpl2627dw_svg", "brother_dcpl2660dw_svg", "brother_dcpl3560cdw_svg", "brother_hll2400dw_svg", "brother_hll2400dwe_svg", "brother_hll2445dw_svg", "brother_hll2447dw_svg", "brother_hll2460dw_svg", "brother_hll2865dw_svg", "brother_hll3215cw_svg", "brother_hll3220cw_svg", "brother_hll3220cwe_svg", "brother_hll3240cdw_svg", "brother_hll8230cdw_svg", "brother_hll8240cdw_svg", "brother_mfcl2860dw_svg", "brother_mfcl3760cdw_svg"].sort(),"exact selector list");
const manual=[...led,"brother_hll3215cw_svg", "brother_hll3220cw_svg", "brother_hll3220cwe_svg", "brother_hll3240cdw_svg", "brother_hll8230cdw_svg", "brother_hll8240cdw_svg", "brother_hll2460dw_svg", "brother_hll2400dwe_svg", "brother_hll2445dw_svg", "brother_hll2447dw_svg"];
assert.deepEqual([...options.slice(57)],led,"LED models append after all 57 prior options");
assert.deepEqual([...options.slice(54,57)],["brother_hll2400dwe_svg", "brother_hll2445dw_svg", "brother_hll2447dw_svg"],"append after all previous choices");
assert.deepEqual(keys.filter(k=>K.BROTHER_OFFICE[k].manual).sort(),manual.slice().sort());
ck(keys.filter(k=>!manual.includes(k)).length===8,"eight models");
const st=(entity_id,state,unit)=>({entity_id,state:String(state),attributes:unit?{unit_of_measurement:unit}:{}});
for(const model of keys){
 const def=K.BROTHER_OFFICE[model],c=K.brotherOfficeConfig("printer",{model,entity:"sensor.job",power:"sensor.power",ink_black:"sensor.black",ink_cyan:"sensor.cyan",ink_magenta:"sensor.magenta",ink_yellow:"sensor.yellow",counter:"sensor.pages",switch:"switch.printer",extra_controls:[{entity:"switch.printer"}],status_message:"sensor.message"});
 const a=K.SVG.printer(c);
 ck(options.includes(model)&&a.includes(def.sku)&&a.includes('data-view="front"'),model+" actual front and editor");
 ck(a.includes('data-finish="'+def.finish+'"')&&a.includes('data-physical-width="'+def.w+'"')&&!a.includes('pr-sheet')&&!a.includes('pr-led'),model+" true geometry/no physical motion");
 ck(c.switch===null&&c.extra_controls.length===0,"no commands");
 ck(!!c.ink_cyan===!!def.colour,"colour channel validity");
 if(manual.includes(model))ck(Object.keys(K.deviceRules("printer",c)).length===0,"explicit mapping only");
 else ck(!!K.deviceRules("printer",c).ink_cyan===!!def.colour,"discovery colour validity");
 for(const [raw,expected] of [["idle","standby"],["printing","printing"],["processing","running"],["warmup","running"],["scanning","scanning"],["stopped","failed"],["offline","unavailable"],["unknown","unavailable"],["unavailable","unavailable"],["other","unavailable"],["weird","unavailable"]]){
  const data=[st("sensor.job",raw),st("sensor.power",2000,"W"),st("sensor.black",42,"%"),st("sensor.cyan",99,"%"),st("sensor.magenta",70,"%"),st("sensor.yellow",0,"%"),st("sensor.pages",1234),st("sensor.message","ready")],h={states:Object.fromEntries(data.map(x=>[x.entity_id,x]))};
  const m=K.ApplianceCardBase.prototype._compute.call({_hass:h,_config:c,_def:K.DEF.printer,_kind:"printer"});
  ck(m.status===(raw==="scanning"&&def.shape==="single"?"unavailable":expected),model+raw+" "+m.status);ck(m.offline===(raw==="offline"),"explicit connectivity status");ck(m.ink?.length===(def.colour?4:1),"reported channel count");
  ck(m.ink[0].v===42&&m.broOfficePages===1234&&m.watts===2000,"actual measurements");ck(!m.sw&&!m.lights&&m.progress===null,"no invented controls/status");
 }
 let h={states:{"sensor.job":st("sensor.job","idle"),"sensor.black":st("sensor.black",101,"%"),"sensor.cyan":st("sensor.cyan",-1,"%"),"sensor.magenta":st("sensor.magenta",7,"ppm"),"sensor.yellow":st("sensor.yellow","unknown","%"),"sensor.pages":st("sensor.pages",12.5),"sensor.power":st("sensor.power",2000,"A"),"sensor.message":st("sensor.message","paper jam")}};
 let m=K.brotherOfficeCompute(h,c,{main:h.states["sensor.job"],pw:h.states["sensor.power"],alerts:[]});
 ck(m.ink.every(x=>x.v===null)&&m.broOfficePages===null&&m.watts===null,"invalid data neutral");
 ck(m.status==="failed"&&m.alerts.includes("paper jam"),"actual jam");
}
for(const old of ["samsung_c480","brother_mfcj5955dw","brother_hl3270cdw","epson_et2850","hp_3202dw","hp_3201dw"])ck(options.includes(old),"retained "+old);
console.log("Brother office compiled checks passed: "+n);
