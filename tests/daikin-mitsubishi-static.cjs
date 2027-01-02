'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const R=path.resolve(__dirname,'..'),dist=fs.readFileSync(path.join(R,'dist/ha-appliance-electromenager-cards.js'),'utf8');
const a=dist.indexOf('const CLIMATE_MODELS = Object.freeze('),b=dist.indexOf('SVG.ac_split =',a);assert(a>0&&b>a);
const ctx=vm.createContext({});vm.runInContext(dist.slice(a,b)+'\nthis.dm={CLIMATE_MODELS,climateModelOf,climateModelsFor,climateModelState,climateMeasured,climateArt};',ctx);
const {CLIMATE_MODELS:models,climateModelOf:lookup,climateModelsFor:opts,climateModelState:state,climateMeasured:measure,climateArt:art}=ctx.dm;
let checks=0;const ok=(value,msg)=>{assert(value,msg);checks++},entries=Object.entries(models),all=new Set();
ok(entries.length===103,'verified exact SKU count');ok(opts('ac_split').length===93&&opts('heat_pump').length===10,'kind split exact');
ok(entries.filter(([,m])=>!m.modeOnly&&m.profile!=='shorai_edge').length===92,'retain prior range');
for(const code of ['RAS-B18G3KVSG-E','RAS-B22G3KVSG-E','RAS-B07G3KVSG-BE','RAS-M05G3KVSG-E'])
 ok(!lookup('ac_split',{model:code}),code+' not verified');
ok(entries.filter(([,m])=>!m.modeOnly).length===97,'original range including Toshiba');
for(const [key,m] of entries){
 ok(lookup(m.kind,{model:key})===m,key+' selector');ok(lookup(m.kind,{model:key,finish:'wrong'})===m,key+' no imaginary finish override');ok(lookup(m.kind,{model:m.code.toLowerCase()})===m,key+' case insensitive raw alias');ok(lookup(m.kind,{model:m.code.toUpperCase()})===m,key+' uppercase alias');ok(!lookup(m.kind==='ac_split'?'heat_pump':'ac_split',{model:key}),key+' incompatible type rejected');
 const html=art(m);
 ok(html.includes('data-view="front"')&&html.includes('data-model="'+m.code+'"')&&html.includes('data-finish="'+m.finish+'"')&&html.includes('data-profile="'+m.profile+'"'),key+' true front identity');
 ok(!/NaN|undefined|Infinity|class="lcd"|hp-fan|ac-flap/.test(html),key+' no invalid data or fake physical display/fan/flap');
 ok(html.includes('class="dm-cue"')&&html.includes('class="dm-pulse"')&&html.includes('class="dm-flow"')===(m.kind==='ac_split'&&!m.modeOnly),key+' external cue and only indoor symbolic airflow');
 ok(!all.has(html),key+' distinct exact front selector artwork');all.add(html);
 const st=(mode,action,domain='climate')=>state(m.kind,{model:key},{entity_id:domain+'.actual',state:mode,attributes:action===undefined?{}:{hvac_action:action}});
 for(const [mode,action,want] of [['off','heating','off'],['heat','heating','heating'],['cool','cooling','cooling'],['auto','idle','idle'],['heat','preheating','preheating'],['dry','drying','ac_dry'],['fan_only','fan','ac_fan'],['heat','defrosting','defrost'],['cool',undefined,'on'],['heat_cool',undefined,'on'],['auto','bad','on'],['unavailable','heating','unavailable'],['unknown','heating','unavailable'],['garbage','heating','unavailable']]){
  ok(st(mode,action).status===(m.modeOnly&&!["unavailable","off"].includes(want)?"on":want),key+' '+mode+'/'+action);
 }
 ok(st('heat','heating','sensor').status==='unavailable',key+' unrelated sensor cannot imply climate');ok(st('unknown','heating').dmUnknown,key+' unknown distinct');
 ok(state(m.kind,{model:key},null).status==='unavailable',key+' missing climate neutral');
}
ok(lookup('heat_pump',{model:'PUZ-WM85VAA-BS'})===models.mitsubishi_puz_wm85vaa,'exact documented coating alias');
ok(!lookup('ac_split',{model:'lg_dualcool_ai'})&&!lookup('ac_split',{model:'generic'})&&!lookup('heat_pump',{model:'unknown'}),'existing generic/LG/unsupported dispatch unchanged');
ok(dist.includes('...climateModelsFor("ac_split")')&&dist.includes('...climateModelsFor("heat_pump")'),'picker union');
ok(dist.includes('const namedClimate=climateModelState(kind,c,main)')&&dist.includes('Object.assign(m,namedClimate)'),'actual production compute calls conservative state path');
for(const [status,conf,states,m0,expect] of [
 ["unavailable",{}, {}, {tempVal:21,targetVal:23,humidity:42},[null,null,null]],
 ["unavailable",{temperature:"sensor.good"},{ "sensor.good":{state:"21"}},{tempVal:21,targetVal:23,humidity:42},[21,null,null]],
 ["on",{temperature:"sensor.bad"},{ "sensor.bad":{state:"unavailable"}},{tempVal:21,targetVal:23,humidity:101},[null,23,null]],
 ["on",{},{},{tempVal:"NaN",targetVal:"",humidity:"54"},[null,null,54]]
]){const m={status,...m0};measure(m,conf,id=>states[id]);ok(JSON.stringify([m.tempVal,m.targetVal,m.humidity])===JSON.stringify(expect),"measured stale/malformed guard");}
const fixture=fs.readFileSync(path.join(R,'docs/tests.html'),'utf8');
for(const s of fixture.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(s[1].trim())new Function(s[1]);
for(const [k] of entries)ok(fixture.includes(JSON.stringify(k)),'complete browser fixture '+k);
console.log('HVAC exact compiled SVG, alias, state and fixture checks passed: '+checks+'; '+entries.length+' exact model selectors.');
