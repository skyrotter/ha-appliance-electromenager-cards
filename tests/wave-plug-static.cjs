const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={customCards:[],applianceSize(){},applianceChanged(){return true},applianceToggle(h,id){h.callService('switch','toggle',{entity_id:id})},applianceRing:{css:'',models(){return []},finish(){return []},fields(){return []},label:n=>n}};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console});
const s=fs.readFileSync('dist/cards/simple-switch.js','utf8'),i=s.lastIndexOf('})();');
vm.runInContext(s.slice(0,i)+'\nwindow.test={WAVE_PLUGS,wavePlug,wavePlugState,wavePlugPower,wavePlugFinish,wavePlugArt};'+s.slice(i),ctx);
const T=w.test,C=reg.get('appliance-simple-switch-card');let n=0;const check=(v,m)=>{assert(v,m);n++};
const switchState=state=>({entity_id:'switch.demo',state,attributes:{}}),power=(state,unit='W')=>({entity_id:'sensor.power',state,attributes:{unit_of_measurement:unit}});
for(const [model,m] of Object.entries(T.WAVE_PLUGS))for(const finish of m.fin){
 const art=T.wavePlugArt(m,'Demo',finish);
 check(T.wavePlug({model})===m,model+' exact model');
 check(art.includes('data-view="front"')&&art.includes('data-variant="'+m.code+'"')&&art.includes('data-finish="'+finish+'"'),model+' exact front and variant');
 check(art.includes('wave-output')&&!art.includes('ledg')&&!art.includes('animation'),model+' abstract state only');
 check(!T.wavePlugArt(m,'Demo',finish,false).includes('wave-output'),model+' optional indicator hidden');
 check(T.wavePlugFinish(m,'unsupported')===m.fin[0],model+' invalid finish fallback');
 const o=new C();o._hass={states:{'switch.demo':switchState('off'),'sensor.power':power('142.25')}};
 o._c={model,entity:'switch.demo',entity_power:'sensor.power'};
 check(o._compute().st==='off'&&o._compute().pw===142.25,model+' actual off independent of measured W');
 o._hass.states['switch.demo']=switchState('on');o._hass.states['sensor.power']=power('0');
 check(o._compute().st==='on'&&o._compute().pw===0,model+' actual zero on');
 for(const st of ['unknown','unavailable','garbage','open','true','active']){o._hass.states['switch.demo']=switchState(st);check(o._compute().st==='unavailable',model+' no inferred relay '+st);}
 o._c.entity='';check(o._compute().st==='unavailable',model+' no power fallback');
 o._c.entity='switch.demo';o._hass.states['switch.demo']=switchState('on');
 for(const a of [power('unknown'),power('bad'),power('41 W'),power('43','VA'),power('-2')]){o._hass.states['sensor.power']=a;check(Number.isNaN(o._compute().pw),model+' invalid/cross-unit power hidden');}
 o._hass.states['sensor.power']=power('1.2','kW');check(o._compute().pw===1200,model+' actual kW conversion');
}
check(Object.keys(T.WAVE_PLUGS).length===7&&Object.values(T.WAVE_PLUGS).flatMap(m=>m.fin).length===8,'seven exact radio SKUs + eight model/finish combinations, not unique housing count');
check(T.wavePlug({model:'constructor'})===null,'prototype lookup secure');console.log('Wave plug compiled static checks passed: '+n);
