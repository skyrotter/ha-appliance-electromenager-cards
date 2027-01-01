const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const s=fs.readFileSync('dist/cards/trv.js','utf8'),i=s.lastIndexOf('})();'),w={customCards:[],__acImg(){return ""},applianceSize(){},applianceChanged(){return true},applianceLang(){return'en'}};const reg=new Map(),ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout,setInterval,clearInterval});vm.runInContext(s.slice(0,i)+'\nwindow.K={MODELS,SVG,nativeShellyTrv,shellyTrvConfig,shellyTrvArt};'+s.slice(i),ctx);const K=w.K,C=reg.get('appliance-trv-card');let n=0,ck=(v,m)=>{assert(v,m);n++};
ck(Object.hasOwn(K.MODELS,'shelly_blu_trv')&&!Object.hasOwn(K.MODELS,'shelly_blu_trv_v2')&&Object.hasOwn(K.MODELS,'sonoff_trvzb')&&Object.hasOwn(K.MODELS,'sonoff_trv_zbt'),'exact native alias and legacy Sonoff models');
for(const model of ['shelly','shelly_blu_trv']){
 for(const view of ['front','side'])ck(K.SVG(model,model,true,view).includes('data-view="'+view+'"'),model+' front / side');
 for(const stage of ['heat','off','unknown','unavailable']){
  const c=new C();c.setConfig({model,entity:'climate.selected',entity_valve_position:'sensor.valve'});
  const mk=(state,attributes)=>({state,attributes});c._hass={states:{'climate.selected':mk(stage,{hvac_action:'idle',current_temperature:17,temperature:22,supported_features:1,min_temp:5,max_temp:30,hvac_modes:['heat','off','cool']}),'sensor.valve':mk('18',{unit_of_measurement:'%'})}};
  const m=c._compute();ck(m.st===(stage==='heat'?'idle':stage),model+' actual stage '+stage);ck(c._shellyControl('target')===(stage==='heat'),model+' target gate '+stage);ck(c._shellyControl('mode','cool')===false,model+' no invalid advertised mode');ck(c._shellyControl('mode','off')===(model==='shelly'&&['heat','off'].includes(stage)),model+' actual off capability');
  c._dvIn={entity:'climate.different'};ck(!c._shellyControl('target'),model+' no guessed actuator');
  c._dvIn={entity:'climate.selected'};ck(Number.isNaN(c._compute().valve),model+' no guessed valve position');
 }
}
const x={model:'shelly_blu_trv_v2',entity:'climate.selected'};ck(K.shellyTrvConfig(x).model==='shelly_blu_trv'&&x.model==='shelly_blu_trv_v2','original saved alias retained');console.log('TRV native compiled selector, state and controls:',n,'checks');
