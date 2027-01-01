const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={customCards:[],__acImg(){return ''},applianceSize(){},applianceChanged(){return true},applianceEditorLabel:k=>k,applianceLang(){return'en'}};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout});
function load(file,n,v){const s=fs.readFileSync('dist/cards/'+file+'.js','utf8'),i=s.lastIndexOf('})();');vm.runInContext(s.slice(0,i)+'\nwindow.'+n+'={'+v+'};'+s.slice(i),ctx);}
load('lights','lights','SHELLY_LIGHTS,WAVE_DIMMERS,shLitModel,wvDimModel,shLitOptions,wvDimOptions');
load('led-strip','nolu','SHELLY_NOLU,shNoluStrip');
load('smart-lock','locks','DRAWN,isLoqed,SVG');
load('simple-switch','sw','WAVE_PLUGS,WAVE_RELAYS,WAVE_INPUTS,wavePlug,waveRelay,waveInput');
load('electric-meter','meter','WAVE_METERS,waveMeter');
load('shutters','cover','WAVE_COVERS,waveCover');
load('door-sensor','door','WAVE_DOOR,waveDoor');
load('motion-sensor','motion','WAVE_MOTION,waveMotion');
load('room-climate','ht','WAVE_HT,waveHT');
const check=(x,m)=>{assert(x,m);n++};let n=0;
const all=new Set(),waveCodes=new Set(),groups=[w.lights.SHELLY_LIGHTS,w.nolu.SHELLY_NOLU,{loqed_touch:w.locks.DRAWN.loqed_touch,loqed_pure:w.locks.DRAWN.loqed_pure},w.lights.WAVE_DIMMERS,w.sw.WAVE_PLUGS,w.sw.WAVE_RELAYS,w.sw.WAVE_INPUTS,w.meter.WAVE_METERS,w.cover.WAVE_COVERS,w.door.WAVE_DOOR,w.motion.WAVE_MOTION,w.ht.WAVE_HT];
for(const group of groups)for(const [key,m] of Object.entries(group)){
 check(!all.has(key),'unique selector '+key);all.add(key);
 for(const code of m.codes|| (m.code?[m.code]:[])){if(/^Q[A-Z]{3}-/.test(code)){check(!waveCodes.has(code),'unique Wave exact order code '+code);waveCodes.add(code);}}
}
check(all.size===82,'82 exact selector groups, no source alias inflation');
check(waveCodes.size===97,'97 driver-matched exact Wave codes including two historic plugs');
for(const [key,m] of Object.entries(w.lights.SHELLY_LIGHTS)){
 check(w.lights.shLitModel(m.kind,{model:key})===m&&w.lights.wvDimModel(m.kind,{model:key})===null,'native lights resolve without accidentally entering Wave '+key);
}
for(const [key,m] of Object.entries(w.lights.WAVE_DIMMERS)){
 check(w.lights.wvDimModel('light_bulb',{model:key})===m&&w.lights.shLitModel('light_bulb',{model:key})===null,'Wave dimmer without accidentally entering native '+key);
}
for(const [type,dict,lookup] of [['plug',w.sw.WAVE_PLUGS,w.sw.wavePlug],['relay',w.sw.WAVE_RELAYS,w.sw.waveRelay],['input',w.sw.WAVE_INPUTS,w.sw.waveInput]]){
 for(const [key,m] of Object.entries(dict)){check(lookup({model:key})===m,'correct switch dispatch '+key);const count=[w.sw.wavePlug,w.sw.waveRelay,w.sw.waveInput].filter(x=>!!x({model:key})).length;check(count===1,type+' branch is exclusive '+key);}
}
for(const id of ['QPSH-0A1P10EU','QPSH-0A1P10US','QPSH-0A1P10AU'])check(!w.cover.waveCover({model:id})&&!w.sw.waveRelay({model:id}),'held unsupported exact driver '+id);
for(const key of ['shelly_dimmer_1','loqed_touch_2s'])check(!all.has(key),'explicitly held, not inferred '+key);
const s=fs.readFileSync('docs/tests.html','utf8');
for(const label of ['Shelly lighting: actual native light state','LOQED original Touch/Pure exact front','Exact Wave plug Z-Wave radio variants','Exact 29 Wave relay/meter/cover selector examples','Remaining exact Wave dimmer, scene-input and sensor models'])check(s.split(label).length===2,'original browser focused block exactly once '+label);
console.log('Shelly auxiliary integrated cross-group checks passed: '+n+'; 82 selectors, 97 distinct Wave codes, 5 exact focused blocks');
