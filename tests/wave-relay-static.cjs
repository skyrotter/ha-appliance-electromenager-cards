const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={customCards:[],__acImg(){return ''},applianceSize(){},applianceChanged(){return true},applianceEditorLabel:k=>k};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout});
function load(file,n,v){const s=fs.readFileSync('dist/cards/'+file+'.js','utf8'),i=s.lastIndexOf('})();');vm.runInContext(s.slice(0,i)+'\nwindow.'+n+'={'+v+'};'+s.slice(i),ctx);}
load('simple-switch','relay','WAVE_RELAYS,waveRelay,waveRelayState,waveRelayMeasure,waveRelayArt');
load('electric-meter','meter','WAVE_METERS,waveMeter,waveMeterVal,waveMeterArt');
load('shutters','cover','WAVE_COVERS,waveCover,waveCoverKnown,waveCoverCap,wavePct,waveCoverArt,waveCoverMeasure');
let n=0,allCodes=new Set();const check=(x,m)=>{assert(x,m);n++};
const entity=(id,state,attrs={})=>({entity_id:id,state,attributes:attrs});const power=(v,u='W')=>entity('sensor.power',v,{device_class:'power',unit_of_measurement:u});
const S=w.relay,M=w.meter,C=w.cover,Relay=reg.get('appliance-simple-switch-card'),Meter=reg.get('appliance-electric-meter-card'),Cover=reg.get('appliance-roller-shutter-card');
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
for(const [key,m] of Object.entries(M.WAVE_METERS)){
 check(M.waveMeter({model:key})===m,key+' exact model');
 for(const code of m.codes){check(!allCodes.has(code)&&M.waveMeter({model:code})===m,key+' alias '+code);allCodes.add(code);}
 const art=M.waveMeterArt(m,'Demo');check(art.includes('data-view="front"')&&art.includes('wave-meter-active')&&!art.includes('em-d'),key+' front and no fake physical LCD');
 const o=new Meter();o._c={model:key,entity_power:'sensor.power',entity_index:'sensor.energy'};o._hass={states:{'sensor.energy':entity('sensor.energy','1234',{device_class:'energy',unit_of_measurement:'Wh'}),'sensor.power':power('0')}};
 check(o._compute().st==='idle'&&o._compute().idx===1.234,key+' actual meter reading');
 o._hass.states['sensor.power']=power('2','kW');check(o._compute().power===2000&&o._compute().st==='consuming',key+' actual active');
 o._hass.states['sensor.power']=power('unknown');check(o._compute().st==='unavailable'&&Number.isNaN(o._compute().power),key+' no power from cumulative reading');
 o._c.entity_power='';check(Number.isNaN(o._compute().power),key+' no estimated load');
 check(Number.isNaN(M.waveMeterVal(power('12','VA'),'power',{'W':1,'kW':1000})),key+' reject unsupported unit');
}
for(const [key,m] of Object.entries(C.WAVE_COVERS)){
 check(C.waveCover({model:key})===m,key+' exact model');
 for(const code of m.codes){check(!allCodes.has(code)&&C.waveCover({model:code})===m,key+' alias '+code);allCodes.add(code);}
 const art=C.waveCoverArt(m);check(art.includes('data-view="front"')&&art.includes('wave-cover-pos'),key+' exact front');
 const o=new Cover(),calls=[];o._c={model:key,entity:'cover.demo',half_position:55};o._hass={states:{'cover.demo':entity('cover.demo','open',{current_position:28,current_tilt_position:40,supported_features:15|128})},callService(...a){calls.push(a)}};
 let v=o._compute();check(v.known&&v.pos===28&&v.st==='partial'&&v.tilt===40,key+' actual position/tilt, not physical travel');
 check(o._waveCoverTarget(4)&&o._waveCoverTarget(8)&&o._waveCoverTarget(128),key+' supported feature guard');
 o._half();check(calls.length===1&&calls[0][1]==='set_cover_position'&&calls[0][2].position===55,key+' actual selected cover service');
 calls.length=0;o._setTilt(60);check(calls.length===1&&calls[0][1]==='set_cover_tilt_position',key+' actual tilt supported');
 for(const st of ['unavailable','unknown','invalid']){o._hass.states['cover.demo']=entity('cover.demo',st,{current_position:80,supported_features:15|128});calls.length=0;o._half();o._setTilt(30);check(!o._compute().known&&!o._waveCoverTarget(4)&&!calls.length,key+' stale '+st+' denied');}
 for(const bad of [null,'',false,'70',-1,101,NaN]){o._hass.states['cover.demo']=entity('cover.demo','open',{current_position:bad,supported_features:15});calls.length=0;o._half();check(!o._compute().known&&!calls.length,key+' unknown/malformed position '+bad);}
 o._hass.states['cover.demo']=entity('cover.demo','opening',{current_position:34,supported_features:1});check(o._compute().st==='opening'&&o._compute().pos===34&&o._waveCoverTarget(1)&&!o._waveCoverTarget(4),key+' direction only actual, missing capability blocked');
 o._hass.states['cover.demo']=entity('cover.demo','closed',{current_position:0,supported_features:15,assumed_state:true});check(!o._compute().known&&!o._waveCoverTarget(1),key+' assumed state blocked');
 o._hass.states['cover.demo']=entity('cover.demo','closed',{current_position:0,supported_features:15});o._dvIn={entity:'cover.other'};check(!o._compute().known&&!o._waveCoverTarget(1),key+' auto mapping denied');
}
check(allCodes.size===59,'59 exact codes without duplicate aliases');
check(Object.keys(S.WAVE_RELAYS).length===23&&Object.keys(C.WAVE_COVERS).length===4&&Object.keys(M.WAVE_METERS).length===2,'29 selectors');
for(const x of ['QPSH-0A1P10EU','QPSH-0A1P10US','QPSH-0A1P10AU','constructor'])check(!S.waveRelay({model:x})&&!C.waveCover({model:x})&&!M.waveMeter({model:x}),'held/invalid never silently represented '+x);
console.log('Wave relay/cover/meter compiled static checks passed: '+n);
