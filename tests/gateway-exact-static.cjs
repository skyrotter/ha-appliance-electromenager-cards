'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),R=path.resolve(__dirname,'..'),g=fs.readFileSync(path.join(R,'dist/cards/gateway.js'),'utf8');
function extract(s,a,b,ex){const st=s.indexOf(a),en=s.indexOf(b,st);assert(st>=0&&en>st);const c=vm.createContext({esc:x=>String(x)});vm.runInContext(s.slice(st,en)+'\nthis.f={'+ex+'};',c);return c.f}
const {ZWA2:W,zwa2Key:G,zwa2State:GS,zwa2Art:GA}=extract(g,'const ZWA2 =','const MODELS =','ZWA2,zwa2Key,zwa2State,zwa2Art');
let n=0;const ok=(v,msg)=>{assert(v,msg);n++};
const mk=(id,state,attrs={})=>({entity_id:id,state:String(state),attributes:attrs}),id='binary_sensor.bridge',e='binary_sensor.ethernet',w='binary_sensor.wifi',t='sensor.temp',ram='sensor.ram',up='sensor.up',ctrl='sensor.controller',state=(id,v)=>mk(id,v,{device_class:'connectivity'});
function H(model,states){return{states:Object.fromEntries(states.map(s=>[s.entity_id,s])),entities:{[id]:{platform:'mqtt',device_id:'bridge'},[e]:{platform:'smlight',device_id:'sm',translation_key:'ethernet'},[w]:{platform:'smlight',device_id:'sm',translation_key:'wifi'},[t]:{platform:'smlight',device_id:'sm',translation_key:'core_temperature'},[ram]:{platform:'smlight',device_id:'sm',translation_key:'ram_usage'},[up]:{platform:'smlight',device_id:'sm',translation_key:'core_uptime'},[ctrl]:{platform:'zwave_js',translation_key:'controller_status',device_id:'zwa'}},devices:{bridge:{manufacturer:'Zigbee2MQTT',model:'Bridge'},sm:{manufacturer:'SMLIGHT',model:model.label||model},zwa:{model:'Connect ZWA-2'}}}}
const m={label:"Connect ZWA-2"};
for(const x of ['ha_zwa2','ZWA-2','Home Assistant Connect ZWA-2'])ok(G(x.toUpperCase()),'ZWA alias');
const a=GA(W);ok(a.includes('data-model="ha_zwa2"')&&a.includes('data-finish="white"')&&!/class="(?:wave|led|halo|photo)/.test(a),'actual ZWA front no inferred RF');
for(const v of ['ready','jammed','unresponsive','unknown','unavailable','alive','on','offline','dead']){const h=H(m,[mk(ctrl,v)]),st=GS(h,ctrl).st;ok(st===(['ready','jammed','unresponsive','unknown','unavailable'].includes(v)?v:'unknown'),'native controller status '+v)}
const q=H(m,[mk(ctrl,'ready')]);q.entities[ctrl].translation_key='node_status';ok(GS(q,ctrl).st==='unknown','not Z-Wave node status');q.entities[ctrl].platform='mqtt';ok(GS(q,ctrl).st==='unknown','wrong platform');ok(GS(H(m,[mk('switch.foo','ready')]),'switch.foo').st==='unknown','not switch');

for(const k of ['if(this._zwa2){this._renderZwa2();return;}','if (this._model().native || this._zwa2 || Object.hasOwn(SHELLY_GATEWAYS,this._mk)|| !c.entity_restart || !this._hass) return;','zwave_stick:','ring_extender_2:','prefers-reduced-motion'])ok(g.includes(k),'actual dispatch '+k);
console.log('Gateway exact compiled checks passed: '+n);
