const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const main=fs.readFileSync('dist/ha-appliance-electromenager-cards.js','utf8');
const start=main.indexOf('(() => {\n"use strict";\nconst VERSION'),end=main.indexOf('window.customCards = window.customCards || [];',start);
assert(start>=0&&end>start);
const w={addEventListener(){},dispatchEvent(){},customCards:[],__acImg(){return ""}};
const ctx=vm.createContext({window:w,HTMLElement:class{},console,document:{documentElement:{lang:'en'},addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout,customElements:{get(){},define(){}},navigator:{language:'en'}});
vm.runInContext(main.slice(start,end)+'\nwindow.K={SVG,DEF,buildForm,deviceRules,deviceFill,dvContext,SAMSUNG_RS70F,ovCat_SAMSUNG_BESPOKE_OVENS,ovCat_samsungBespokeConfig};})();',ctx);
const K=w.K;let n=0;function ck(v,m){assert(v,m);n++}
const keys=[...Object.keys(K.SAMSUNG_RS70F),...Object.keys(K.ovCat_SAMSUNG_BESPOKE_OVENS)];
ck(keys.length===7&&new Set(keys).size===7,'exact seven new selector identities');
const flatten=l=>l.flatMap(x=>Array.isArray(x.schema)?[x,...flatten(x.schema)]:[x]);
for(const [kind,models,old] of [['fridge',Object.keys(K.SAMSUNG_RS70F),['lg_american']],['oven',Object.keys(K.ovCat_SAMSUNG_BESPOKE_OVENS),['lg_wall_oven','lg_double_oven','lg_combo_oven','bosch_hbg7741b1b','siemens_hb776g1b1b','neff_b54cr71n0b']]]){
 const modelFields=flatten(K.buildForm(kind).schema).filter(x=>x.name==='model');ck(modelFields.length===1,kind+' single model list');
 const opts=modelFields[0].selector.select.options.map(x=>x.value);
 for(const k of [...models,...old])ck(opts.includes(k),kind+' preserved '+k);
 for(const k of models)ck(K.SVG[kind]({model:k}).includes('data-view="front"'),k+' exact front');
}
const mk=(entity_id,state,attributes={})=>({entity_id,state,attributes});
const st=[mk('sensor.ov_oven_job_state','ready'),mk('sensor.ov_oven_machine_state','running'),mk('sensor.ov_oven_job_state_cavity_01','cooking')];
const ha={entities:Object.fromEntries(st.map(x=>[x.entity_id,{entity_id:x.entity_id,device_id:'ov',platform:'smartthings'}])),devices:{ov:{name:'oven'}},states:Object.fromEntries(st.map(x=>[x.entity_id,x]))};
let c={device:'ov',model:'bosch_hbg7741b1b'};
const d=K.dvContext(()=>K.deviceRules('oven',c),()=>c,()=>ha);
ck(d.pick('entity')==='sensor.ov_oven_machine_state','legacy selected device default');
c={device:'ov',model:'samsung_nv7b6665iaa_u2'};
ck(d.pick('entity')==='sensor.ov_oven_job_state','same selected device model switch revisits rule cache');
ck(d.pick('status_2')==='sensor.ov_oven_job_state_cavity_01','model-specific lower detection');
c={device:'ov',model:'bosch_hbg7741b1b'};ck(d.pick('entity')==='sensor.ov_oven_machine_state','switch back preserves legacy rule');
const exact=K.deviceRules('oven',{model:'samsung_nv7b6665iaa_u2'}),generic=K.deviceRules('oven',{model:'bosch_hbg7741b1b'}),fridge=K.deviceRules('fridge',{model:'samsung_rs70f65qeteu'});
ck(exact.entity.includes('oven_job_state')&&!generic.entity.includes('oven_job_state'),'oven scoped rules only');
ck(fridge.samsung_power_cool&&!fridge.status_2&&!exact.samsung_power_cool,'disjoint rule paths');
ck(!keys.includes('samsung_nv7b6799jak_u2'),'held candidate absent');
const tests=fs.readFileSync('docs/tests.html','utf8');
ck(tests.split('Samsung Bespoke exact European paired ovens').length===2&&tests.split('Samsung UK RS70F Bespoke AI').length===2,'both focused blocks preserved exactly once');
console.log('Samsung kitchen combined compiled cross-group checks passed: '+n);
