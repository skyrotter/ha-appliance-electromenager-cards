const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={customCards:[],__acImg(){return ''},applianceSize(){},applianceChanged(){return true},applianceEditorLabel:k=>k,applianceLang(){return'en'}};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout});
function load(file,n,v){const s=fs.readFileSync('dist/cards/'+file+'.js','utf8'),i=s.lastIndexOf('})();');vm.runInContext(s.slice(0,i)+'\nwindow.'+n+'={'+v+'};'+s.slice(i),ctx);}
load('lights','D','WAVE_DIMMERS,wvDimModel,wvDimArt,wvDimCaps,wvDimAvailable,wvDimValid');
load('simple-switch','I','WAVE_INPUTS,waveInput,waveInputBinary,waveInputEvent,waveInputArt');
load('door-sensor','DS','WAVE_DOOR,waveDoor,waveDoorBinary,waveDoorMeasure,waveDoorArt');
load('motion-sensor','MS','WAVE_MOTION,waveMotion,waveMotionBinary,waveMotionMeasure,waveMotionArt');
load('room-climate','HT','WAVE_HT,waveHT,waveHTMeasure,waveHTArt');
const {D,I,DS,MS,HT}=w;let n=0;const codes=new Set(),check=(v,m)=>{assert(v,m);n++},entity=(id,state,attrs={})=>({entity_id:id,state,attributes:attrs});
const L=reg.get('appliance-light-bulb-card'),Input=reg.get('appliance-simple-switch-card'),Room=reg.get('appliance-room-climate-card');
function aliasCheck(m,lookup){for(const code of m.codes){check(!codes.has(code)&&lookup(code)===m,'exact model-code alias '+code);codes.add(code);}}
for(const [key,m] of Object.entries(D.WAVE_DIMMERS)){
 check(D.wvDimModel('light_bulb',{model:key})===m,key+' exact selector');
 aliasCheck(m,c=>D.wvDimModel('light_bulb',{model:c}));
 const art=D.wvDimArt(m);check(art.includes('data-view="front"')&&art.includes('data-order-codes="'+m.codes.join(' ')+'"'),key+' exact front');
 check(art.includes('wvDim-level')&&!art.includes('wvDim-em'),key+' only external brightness feedback');
 const e=entity('light.test','on',{supported_color_modes:['brightness'],brightness:128});
 check(D.wvDimCaps(m,e).dim&&!D.wvDimCaps(m,e).rgb&&!D.wvDimCaps(m,e).ct,key+' brightness only');
 const c=new L(),calls=[];c._c={model:key,entity:'light.test',color_palette:true};c._hass={states:{'light.test':e},callService(...a){calls.push(a)}};c._render=()=>{};
 c._action('on');check(calls.length===1&&calls[0][1]==='turn_on',key+' explicit light on');calls.length=0;c._action('color');check(calls.length===0,key+' no color service');
 for(const st of ['unknown','unavailable','invalid']){c._hass.states['light.test']=entity('light.test',st,e.attributes);c._action('on');c._run1('toggle');check(!calls.length,key+' no action '+st);}
 c._hass.states['light.test']=e;c._dvIn={entity:'light.other'};c._action('on');check(!calls.length,key+' no inferred output');
 c._dvIn={entity:'light.test'};c._c.entity_bulb='light.unrelated';c._hass.states['light.unrelated']=e;c._action('on');check(!calls.length&&!c._wvDimControl().ok,key+' unrelated light blocked');
}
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
for(const [T,dict,model,art,binary,measure] of [[DS,DS.WAVE_DOOR,DS.waveDoor,DS.waveDoorArt,DS.waveDoorBinary,DS.waveDoorMeasure],[MS,MS.WAVE_MOTION,MS.waveMotion,MS.waveMotionArt,MS.waveMotionBinary,MS.waveMotionMeasure]]){
 for(const [key,m] of Object.entries(dict)){
  check(model({model:key})===m,key+' exact model');aliasCheck(m,c=>model({model:c}));
  check(art(m,m.label).includes('data-view="front"'),key+' exact front');
  for(const st of ['on','off'])check(binary(entity('binary_sensor.s',st))===st,key+' actual binary '+st);
  for(const st of ['unknown','unavailable','true','motion','open'])check(binary(entity('binary_sensor.s',st))===null,key+' neutral '+st);
  check(binary(entity('switch.s','on'))===null,key+' wrong entity cannot show activity');
  for(const [v,u,cls,min,max,valid] of [['80','%','battery',0,100,true],['-1','%','battery',0,100,false],['101','%','battery',0,100,false],['32','lx','illuminance',0,1e6,true],['30 VA','lx','illuminance',0,1e6,false]])check(Number.isFinite(measure(entity('sensor.s',v,{device_class:cls,unit_of_measurement:u}),cls,[u],min,max))===valid,key+' actual unit/value '+v);
 }
}
for(const [key,m] of Object.entries(HT.WAVE_HT)){
 check(HT.waveHT({variant:key})===m,key+' exact variant');aliasCheck(m,c=>HT.waveHT({model:c}));
 check(HT.waveHTArt(m).includes('data-view="front"')&&!HT.waveHTArt(m).includes('screen'),key+' physical no device screen');
 for(const [value,unit,cls,valid] of [['22','°C','temperature',true],['72','°F','temperature',true],['22','V','temperature',false],['52','%','humidity',true],['101','%','humidity',false],['80','%','battery',true],['unknown','%','battery',false]])check(Number.isFinite(HT.waveHTMeasure(entity('sensor.s',value,{device_class:cls,unit_of_measurement:unit}),cls))===valid,key+' actual measurement '+value+unit);
}
check(codes.size===31,'31 exact distinct audited codes');check(Object.keys(D.WAVE_DIMMERS).length+Object.keys(I.WAVE_INPUTS).length+Object.keys(DS.WAVE_DOOR).length+Object.keys(MS.WAVE_MOTION).length+Object.keys(HT.WAVE_HT).length===12,'12 selectors; no duplicate alias inflation');
console.log('Remaining Wave compiled static checks passed: '+n);
