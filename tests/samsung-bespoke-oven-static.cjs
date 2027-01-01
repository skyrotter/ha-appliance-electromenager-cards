const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const main=fs.readFileSync('dist/ha-appliance-electromenager-cards.js','utf8');
const start=main.indexOf('(() => {\n"use strict";\nconst VERSION'),end=main.indexOf('window.customCards = window.customCards || [];',start);assert(start>=0&&end>start);
const w={addEventListener(){},dispatchEvent(){},customCards:[],__acImg(){return ""}};
const ctx=vm.createContext({window:w,HTMLElement:class{},console,document:{addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout,customElements:{get(){},define(){}},navigator:{language:'en'}});
vm.runInContext(main.slice(start,end)+'\nwindow.ov={SVG,DEF,ApplianceCardBase,ovCat_samsungOvenJob,ovCat_samsungOvenTemperature,ovCat_SAMSUNG_BESPOKE_OVENS,ovCat_samsungBespokeConfig,ovCat_samsungBespokeRules,deviceRules,deviceFill};})();',ctx);
const {SVG,DEF,ApplianceCardBase,ovCat_samsungOvenJob,ovCat_samsungOvenTemperature,ovCat_SAMSUNG_BESPOKE_OVENS,ovCat_samsungBespokeConfig,ovCat_samsungBespokeRules,deviceRules,deviceFill}=w.ov;
const mk=(id,state,attributes={})=>({entity_id:id,state:String(state),attributes});
let n=0;const check=(v,m)=>{assert(v,m);n++};const ta={device_class:'temperature',unit_of_measurement:'°C'};
const cfg={entity:'sensor.job',status_2:'sensor.lower',temperature:'sensor.current',temperature_2:'sensor.current_lower',target_temperature:'number.target',power:'sensor.pow',door:'binary_sensor.door',switch:'switch.start',extra_controls:['switch.remote'],tap_action:{action:'toggle'},hold_action:{action:'toggle'}};
function compute(model,st,opts={}){return ApplianceCardBase.prototype._compute.call({_kind:'oven',_config:ovCat_samsungBespokeConfig({model,...cfg,...opts}),_hass:{states:Object.fromEntries(st.map(x=>[x.entity_id,x])),config:{},language:'en'},_def:DEF.oven});}
for(const [model,m] of Object.entries(ovCat_SAMSUNG_BESPOKE_OVENS)){
 const art=SVG.oven({model});
 check(art.includes('data-model="'+m.sku+'"')&&art.includes('data-view="front"')&&art.includes('data-finish="satin-beige"'),model+' exact view');
 check(art.includes('data-physical-height="'+m.h+'"')&&art===SVG.oven({model,view:'side',finish:'black'}),model+' exact OEM finish and orthographic fallback');
 check(art.includes('sov-job-2')===m.dual&&!art.includes('class="element')&&!art.includes('haze'),model+' no fake element or steam');
 const guarded=ovCat_samsungBespokeConfig({model,...cfg});check(!guarded.switch&&!guarded.extra_controls.length&&!guarded.tap_action&&!guarded.hold_action,model+' read-only safe');
 check(guarded.entity===cfg.entity&&guarded.status_2===cfg.status_2&&guarded.temperature===cfg.temperature,model+' preserve manual measurement mapping');
 const cases={ready:'standby',off:'off',running:'running',active:'running',preheat:'preheating',cooking:'cooking',cooling:'cooling',finish:'finished',cleaning:'running',paused:'paused',scheduled_start:'delayed',unknown:'unavailable',unavailable:'unavailable',unrecognized:'unavailable'};
 for(const [job,status] of Object.entries(cases)){
   const a=compute(model,[mk(cfg.entity,job),mk(cfg.status_2,'ready'),mk(cfg.temperature,200,ta),mk(cfg.target_temperature,250,ta),mk(cfg.power,2000,{unit_of_measurement:'W'})]);
   check(a.status===status&&a.sovJob.status===status&&!a.active2,model+' exact '+job);
 }
 const lower=compute(model,[mk(cfg.entity,'unknown'),mk(cfg.status_2,'cooking'),mk(cfg.temperature_2,100,{unit_of_measurement:'°F'}),mk(cfg.temperature,200,ta)]);
 check(lower.status==='unavailable'&&lower.active2===m.dual,model+' independent lower state');
 check(lower.temp2===(m.dual?100:null)&&(!m.dual||lower.temp2Unit==='°F'),model+' independent lower units');
 const bad=compute(model,[mk(cfg.entity,'ready'),mk(cfg.temperature,'12junk',ta),mk(cfg.temperature_2,200,ta),mk(cfg.power,2000,{unit_of_measurement:'W'}),mk(cfg.door,'unknown')]);check(bad.status==='standby'&&bad.tempVal===null&&!bad.active2&&!bad.door,model+' invalid measurements and absent lower do not infer operation');
 const valid=compute(model,[mk(cfg.entity,'ready'),mk(cfg.temperature,180,ta),mk(cfg.door,'on')]);check(valid.tempVal===180&&valid.alerts.includes('door_open'),model+' actual contact only');
}
check(!ovCat_samsungOvenJob(mk('switch.start','on')).active,'switch state not cook');
check(ovCat_samsungOvenTemperature(mk('number.setpoint','250',ta))===null,'target not measured');
check(ovCat_samsungOvenTemperature(mk('sensor.oven_probe','50',ta))===null,'probe not cavity');
check(ovCat_samsungOvenTemperature(mk('sensor.actual','1foo',ta))===null,'invalid number');
const model="samsung_nv7b6665iaa_u2",sample=[
 mk('sensor.ov_oven_job_state','ready'),mk('sensor.ov_oven_job_state_cavity_01','cooking'),mk('sensor.ov_oven_machine_state','running'),mk('sensor.ov_oven_temperature','190',ta),mk('sensor.ov_oven_temperature_cavity_01','180',ta),mk('number.ov_oven_setpoint','200',ta),mk('binary_sensor.ov_door','off',{device_class:'opening'}),mk('switch.ov_remote','on')
];
const reg=Object.fromEntries(sample.map(x=>[x.entity_id,{entity_id:x.entity_id,device_id:'oven',platform:'smartthings'}])),ha={entities:reg,devices:{oven:{name:'oven'}},states:Object.fromEntries(sample.map(x=>[x.entity_id,x]))};
const rules=ovCat_samsungBespokeRules({model},deviceRules('oven')),bound=deviceFill(rules,{model,device:'oven'},ha).cfg;
check(bound.entity==='sensor.ov_oven_job_state'&&bound.status_2==='sensor.ov_oven_job_state_cavity_01'&&bound.temperature==='sensor.ov_oven_temperature'&&bound.temperature_2==='sensor.ov_oven_temperature_cavity_01'&&bound.door==='binary_sensor.ov_door','exact device discovery '+JSON.stringify(bound));
check(deviceFill(rules,{model,device:'oven',entity:'sensor.manual_job'},ha).cfg.entity==='sensor.manual_job','manual state overrides discovery');
check(!ovCat_samsungBespokeConfig(bound).switch,'device-discovered controls blocked');
const old={model:'bosch_hbg7741b1b',switch:'switch.manual',tap_action:{action:'toggle'}};
check(ovCat_samsungBespokeConfig(old)===old&&SVG.oven(old).includes('BOSCH'),'legacy options unchanged');
console.log('Samsung Bespoke oven source/compiled checks passed: '+n);
