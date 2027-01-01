const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={customCards:[],__acImg(){return ''},applianceSize(){},applianceChanged(){return true},applianceEditorLabel:k=>k};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout});
function load(file,n,v){const s=fs.readFileSync('dist/cards/'+file+'.js','utf8'),i=s.lastIndexOf('})();');vm.runInContext(s.slice(0,i)+'\nwindow.'+n+'={'+v+'};'+s.slice(i),ctx);}
load('simple-switch','relay','WAVE_RELAYS,waveRelay,waveRelayState,waveRelayMeasure,waveRelayArt,WAVE_INPUTS,waveInput,waveInputBinary,waveInputEvent,waveInputArt');
let n=0,allCodes=new Set();const check=(x,m)=>{assert(x,m);n++};
const entity=(id,state,attrs={})=>({entity_id:id,state,attributes:attrs});const power=(v,u='W')=>entity('sensor.power',v,{device_class:'power',unit_of_measurement:u});
const S=w.relay,Relay=reg.get('appliance-simple-switch-card');
for(const [key,m] of Object.entries(S.WAVE_RELAYS)){
 check(S.waveRelay({model:key})===m,key+' exact model');
 for(const code of m.codes){check(!allCodes.has(code)&&S.waveRelay({model:code})===m,key+' exact alias '+code);allCodes.add(code);}
 const art=S.waveRelayArt(m,'Demo',{});check(art.includes('data-view="front"')&&art.includes('data-order-codes="'+m.codes.join(' ')+'"'),key+' front');
 check(art.includes('wr-ind')&&!art.includes('ledg'),key+' abstract output indicator');
 const o=new Relay();o._c={model:key,entity:'switch.demo',entity_power:'sensor.power'};o._hass={states:{'switch.demo':entity('switch.demo','off'),'sensor.power':power('140')}};
 check(o._compute().st==='off'&&(m.pm?o._compute().pw===140:Number.isNaN(o._compute().pw)),key+' output independent, PM hardware only');
 o._hass.states['switch.demo']=entity('switch.demo','on');o._hass.states['sensor.power']=power('0');check(o._compute().st==='on',key+' zero actual on');
 for(const st of ['unknown','unavailable','garbage','open','true']){o._hass.states['switch.demo']=entity('switch.demo',st);check(o._compute().st==='unavailable',key+' neutral '+st);}
 o._hass.states['switch.demo']=entity('binary_sensor.demo','on');check(o._compute().st==='unavailable',key+' wrong domain blocked');
 o._hass.states['switch.demo']=entity('switch.demo','on');o._dvIn={entity:'switch.other'};check(o._compute().st==='unavailable',key+' no auto-assigned output');
 o._dvIn={entity:'switch.demo'};o._hass.states['sensor.power']=power('1.3','kW');check(Number.isNaN(o._compute().pw),key+' no inferred matching power');
 o._dvIn.entity_power='sensor.power';check(m.pm?o._compute().pw===1300:Number.isNaN(o._compute().pw),key+' actual W conversion if PM');
}

const I=w.relay,Input=Relay,codes=allCodes;
function aliasCheck(m,lookup){for(const code of m.codes){check(!codes.has(code)&&lookup(code)===m,'exact model-code alias '+code);codes.add(code);}}
for(const [key,m] of Object.entries(I.WAVE_INPUTS)){
 check(I.waveInput({model:key})===m,key+' exact input');aliasCheck(m,c=>I.waveInput({model:c}));
 const art=I.waveInputArt(m,m.label);check(art.includes('data-view="front"')&&!art.includes('role="button"'),key+' read-only actual front');
 for(const state of ['on','off'])check(I.waveInputBinary(entity('binary_sensor.i',state))===state,key+' actual binary '+state);
 for(const state of ['unknown','unavailable','true','active'])check(I.waveInputBinary(entity('binary_sensor.i',state))==='unknown',key+' neutral '+state);
 check(I.waveInputBinary(entity('switch.i','on'))==='unknown',key+' output switch not input');
 const t='2027-01-01T01:00:00+00:00';const e=I.waveInputEvent(entity('event.i',t,{event_type:'KeyPressed2x'}));check(e?.time===t&&e.event==='KeyPressed2x',key+' actual last event');
 check(!I.waveInputEvent(entity('event.i','unknown',{event_type:'KeyPressed'}))&&!I.waveInputEvent(entity('event.i',t,{})),key+' no fabricated event');
 const c=new Input();c.setConfig({model:key,entity:'switch.test',entity_power:'sensor.w',extra_controls:[{}],tap_action:'toggle',entity_input_1:'binary_sensor.i'});check(!c._c.entity&&!c._c.extra_controls&&c._c.entity_input_1==='binary_sensor.i',key+' no generic mutable output or controls');
}

console.log('Shelly Wave selected relay and input compiled checks passed:',n);
