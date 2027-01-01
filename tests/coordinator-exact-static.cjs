'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),R=path.resolve(__dirname,'..'),z=fs.readFileSync(path.join(R,'dist/cards/zigbee-coordinator.js'),'utf8'),g=fs.readFileSync(path.join(R,'dist/cards/gateway.js'),'utf8');
function extract(s,a,b,ex){const st=s.indexOf(a),en=s.indexOf(b,st);assert(st>=0&&en>st);const c=vm.createContext({esc:x=>String(x)});vm.runInContext(s.slice(st,en)+'\nthis.f={'+ex+'};',c);return c.f}
const {EXACT_COORD:M,exactCoordKey:K,exactCoordStatus:S,exactCoordMetric:P,exactCoordUptime:U,exactCoordArt:A}=extract(z,'const EXACT_COORD =','const MODELS =','EXACT_COORD,exactCoordKey,exactCoordStatus,exactCoordMetric,exactCoordUptime,exactCoordArt'), {ZWA2:W,zwa2Key:G,zwa2State:GS,zwa2Art:GA}=extract(g,'const ZWA2 =','const MODELS =','ZWA2,zwa2Key,zwa2State,zwa2Art');
let n=0;const ok=(v,msg)=>{assert(v,msg);n++};
const mk=(id,state,attrs={})=>({entity_id:id,state:String(state),attributes:attrs}),id='binary_sensor.bridge',e='binary_sensor.ethernet',w='binary_sensor.wifi',t='sensor.temp',ram='sensor.ram',up='sensor.up',ctrl='sensor.controller',state=(id,v)=>mk(id,v,{device_class:'connectivity'});
function H(model,states){return{states:Object.fromEntries(states.map(s=>[s.entity_id,s])),entities:{[id]:{platform:'mqtt',device_id:'bridge'},[e]:{platform:'smlight',device_id:'sm',translation_key:'ethernet'},[w]:{platform:'smlight',device_id:'sm',translation_key:'wifi'},[t]:{platform:'smlight',device_id:'sm',translation_key:'core_temperature'},[ram]:{platform:'smlight',device_id:'sm',translation_key:'ram_usage'},[up]:{platform:'smlight',device_id:'sm',translation_key:'core_uptime'},[ctrl]:{platform:'zwave_js',translation_key:'controller_status',device_id:'zwa'}},devices:{bridge:{manufacturer:'Zigbee2MQTT',model:'Bridge'},sm:{manufacturer:'SMLIGHT',model:model.label||model},zwa:{model:'Connect ZWA-2'}}}}
ok(Object.keys(M).length===5,'five Zigbee exact models');for(const [key,m] of Object.entries(M)){
 for(const alias of [key,...m.aliases])ok(K(alias.toUpperCase())===key,'alias '+alias);
 const art=A(key,m);ok(art.includes('data-model="'+key+'"')&&art.includes('data-profile="'+m.profile+'"')&&art.includes('data-finish="'+m.finish+'"'),'exact art '+key);ok(!/class="(?:led|wave|halo|photo)|NaN|Infinity|undefined/.test(art),'no invented physical LEDs/traffic');
 for(const v of ['on','off','unknown','unavailable','yes','1','online','offline']){const h=H(m,[state(id,v),state(e,'on')]);const result=S(m,{entity_connection:id,entity_ethernet:e},h);ok(result.source==='bridge'&&result.st===({on:'online',off:'offline',unavailable:'unavailable'}[v]||'unknown'),'actual explicitly mapped bridge, no fallback '+v);}
 const h=H(m,[state(id,'on'),state(e,'off'),state(w,'on')]);
 h.devices.bridge.model='Sensor';ok(S(m,{entity_connection:id},h).st==='unknown','wrong MQTT device');
 h.entities[id].platform='template';ok(S(m,{entity_connection:id},h).st==='unknown','wrong registry platform');
 ok(S(m,{entity_ethernet:e},h).st===(m.native?'offline':'unknown'),'native link only exact supported');
 ok(S(m,{entity_wifi:w},h).st===(m.native?'online':'unknown'),'native WiFi only exact supported');
 h.devices.sm.model='SLZB-06U';ok(S(m,{entity_ethernet:e},h).st==='unknown','wrong exact native hardware');
 ok(S(m,{entity_connection:'switch.other'},H(m,[state('switch.other','on')])).st==='unknown','wrong domain');
 ok(S(m,{entity_connection:id},{states:{[id]:mk(id,'on',{device_class:'power'})}}).st==='unknown','wrong device class');
 ok(S(m,{entity_connection:id},{states:{[id]:state(id,'on')}}).st==='online','explicit user mapping when registry absent');
}
const m=M.smlight_slzb06m;
const v=H(m,[mk(t,'42.5',{device_class:'temperature',unit_of_measurement:'°C'}),mk(ram,'1024',{device_class:'data_size',unit_of_measurement:'kB'}),mk(up,new Date(Date.now()-3600000).toISOString(),{device_class:'timestamp'})]);
ok(P(v,t,'core_temperature','temperature',['°C','°F'],'sm',m.label)?.n===42.5,'actual core temp');ok(P(v,ram,'ram_usage','data_size',['kB'],'sm',m.label)?.n===1024,'actual size kB, not percent');ok(U(v,up,'sm',m.label)?.n>=3600,'actual core timestamp uptime');
for(const value of ['junk','12w','unavailable','unknown','Infinity','NaN','']){v.states[t]=mk(t,value,{device_class:'temperature',unit_of_measurement:'°C'});ok(!P(v,t,'core_temperature','temperature',['°C','°F'],'sm',m.label),'invalid metric '+value)}
v.states[t]=mk(t,42,{device_class:'temperature',unit_of_measurement:'W'});ok(!P(v,t,'core_temperature','temperature',['°C','°F'],'sm',m.label),'wrong unit');v.states[t]=mk(t,42,{device_class:'temperature',unit_of_measurement:'°C'});ok(!P(v,t,'zigbee_temperature','temperature',['°C'],'sm',m.label),'wrong role');ok(!P(v,t,'core_temperature','temperature',['°C'],'other',m.label),'wrong native device');ok(!P(v,t,'core_temperature','temperature',['°C'],'sm','SLZB-06P7'),'wrong native model');
v.states[ram]=mk(ram,-1,{device_class:'data_size',unit_of_measurement:'kB'});ok(!P(v,ram,'ram_usage','data_size',['kB'],'sm',m.label),'negative ram');v.states[up]=mk(up,'100',{device_class:'timestamp'});ok(!U(v,up,'sm',m.label),'no synthetic timestamp');
for(const x of ['ha_zwa2','ZWA-2','Home Assistant Connect ZWA-2'])ok(G(x.toUpperCase()),'ZWA alias');
const a=GA(W);ok(a.includes('data-model="ha_zwa2"')&&a.includes('data-finish="white"')&&!/class="(?:wave|led|halo|photo)/.test(a),'actual ZWA front no inferred RF');
for(const v of ['ready','jammed','unresponsive','unknown','unavailable','alive','on','offline','dead']){const h=H(m,[mk(ctrl,v)]),st=GS(h,ctrl).st;ok(st===(['ready','jammed','unresponsive','unknown','unavailable'].includes(v)?v:'unknown'),'native controller status '+v)}
const q=H(m,[mk(ctrl,'ready')]);q.entities[ctrl].translation_key='node_status';ok(GS(q,ctrl).st==='unknown','not Z-Wave node status');q.entities[ctrl].platform='mqtt';ok(GS(q,ctrl).st==='unknown','wrong platform');ok(GS(H(m,[mk('switch.foo','ready')]),'switch.foo').st==='unknown','not switch');
ok(!K('sonoff_zbdongle_e')&&!K('SLZB-06P7U')&&!K('SkyConnect'),'no duplicate/unsupported alias');
for(const [s,keys] of [[z,['if (this._exactKey) { this._renderExact(); return; }','if (this._exactKey) return;','slzb06:', 'delete this._c[k]','prefers-reduced-motion']],[g,['if(this._zwa2){this._renderZwa2();return;}','if (this._zwa2 || !c.entity_restart','zwave_stick:','ring_extender_2:','prefers-reduced-motion']]])for(const k of keys)ok(s.includes(k),'actual dispatch and prior '+k);
const fixture=fs.readFileSync(path.join(R,'docs/tests.html'),'utf8');for(const v of fixture.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(v[1].trim())new Function(v[1]);for(const k of [...Object.keys(M),'ha_zwa2'])ok(fixture.includes("'"+k+"'"),'browser fixture '+k);
console.log('Exact coordinator compiled checks passed: '+n+'; five Zigbee physical profiles and one native Z-Wave gateway.');
