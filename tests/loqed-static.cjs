const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={__acImg(){return ''},customCards:[],applianceEditorLabel:k=>k,applianceSize(){},applianceChanged(){return true}};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout});
const s=fs.readFileSync('dist/cards/smart-lock.js','utf8'),i=s.lastIndexOf('})();');
vm.runInContext(s.slice(0,i)+'\nwindow.test={SVG,DRAWN,loqedReady,loqedOpen,isLoqed};'+s.slice(i),ctx);
const T=w.test,C=reg.get('appliance-smart-lock-card');let n=0;const check=(v,m)=>{assert(v,m);n++};
const states=(state,feature=1)=>({entity_id:'lock.demo',state,attributes:{supported_features:feature}});
for(const model of ['loqed_touch','loqed_pure'])for(const finish of ['silver','black']){
 let side=model==='loqed_touch'?'inside':undefined;const art=T.SVG(model,'Demo',finish,side);
 check(art.includes('data-view="front"')&&art.includes('data-finish="'+finish+'"')&&art.includes('data-model="'+model+'"'),model+' exact finish front');
 check(T.DRAWN[model].fin.length===2,model+' exactly two finish options');
 check(!art.includes('slv-turn')&&!art.includes('PIN')&&!art.includes('slv-led'),model+' no fake physical motion or display telemetry');
 if(model==='loqed_touch')check(T.SVG(model,'Demo',finish,'outside').includes('data-view="front"'),model+' optional front of exterior display');
 check(T.SVG(model,'Demo','invalid',side).includes('data-finish="silver"'),model+' invalid finish safe fallback');
 let o=new C(),calls=[];o._c={model,confirm_open:true,entity:'lock.demo',entity_unlatch:'button.fake',entity_lock_n_go:'button.fake',entity_battery:'sensor.bat',battery_low:20};o._hass={states:{'lock.demo':states('locked'),'sensor.bat':{state:'unavailable'}},callService(...a){calls.push(a)}};o._render=()=>{};
 const state=(a,f)=>{o._hass.states['lock.demo']=states(a,f);o._confirmUntil=0;clearTimeout(o._confirmTimer);calls.length=0;};
 for(const st of ['unknown','unavailable','jammed','locking','unlocking','opening','garbage']){state(st,1);for(const a of ['lock','unlock','open','lock_n_go'])o._action(a);check(calls.length===0&&!T.loqedReady(o._hass.states['lock.demo']),model+' blocked '+st);}
 state('locked',1);o._action('unlock');check(calls.length===1&&calls[0][0]==='lock'&&calls[0][1]==='unlock',model+' explicit unlock');
 state('unlocked',1);o._action('lock');check(calls.length===1&&calls[0][1]==='lock',model+' explicit lock');
 state('locked',0);o._action('open');o._action('open');check(calls.length===0,model+' no unsupported latch service');
 state('locked',1);o._action('open');check(calls.length===0,model+' first explicit open only confirmation');o._action('open');check(calls.length===1&&calls[0][1]==='open'&&calls[0][2].entity_id==='lock.demo',model+' confirmed supported latch opens selected entity');
 state('locked',1);o._action('lock');o._action('lock_n_go');o._action('lock_n_go_unlatch');check(calls.length===0,model+' no redundant command or invented Go');
 check(Number.isNaN(o._compute().bat),model+' absent battery neutral');
 o._hass.states['sensor.bat']={state:'-1'};check(Number.isNaN(o._compute().bat),model+' invalid battery neutral');
 o._hass.states['sensor.bat']={state:'84'};check(o._compute().bat===84,model+' actual battery');
 o._hass.states['lock.demo']={entity_id:'switch.demo',state:'locked',attributes:{supported_features:1}};calls.length=0;o._action('unlock');check(calls.length===0,model+' wrong domain blocked');
}
check(!T.isLoqed('loqed_touch_2s')&&!T.isLoqed('constructor'),'held 2S and prototype not selected');
console.log('LOQED compiled static checks passed: '+n);
