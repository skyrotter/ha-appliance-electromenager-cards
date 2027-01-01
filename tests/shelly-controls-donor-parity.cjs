// Scope-preserving extraction of #1176 shelly-auxiliary-static.cjs.
// Exact original archived in docs/donor-archive/1176; remaining categories
// retain their own verified source and runtime tests.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={customCards:[],__acImg(){return ''},applianceSize(){},applianceChanged(){return true},applianceEditorLabel:k=>k,applianceLang(){return'en'}};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout});
function load(file,n,v){const s=fs.readFileSync('dist/cards/'+file+'.js','utf8'),i=s.lastIndexOf('})();');vm.runInContext(s.slice(0,i)+'\nwindow.'+n+'={'+v+'};'+s.slice(i),ctx);}
load('simple-switch','sw','WAVE_PLUGS,WAVE_RELAYS,WAVE_INPUTS,wavePlug,waveRelay,waveInput');
load('electric-meter','meter','WAVE_METERS,waveMeter');
load('shutters','cover','WAVE_COVERS,waveCover');
let n=0;const check=(x,m)=>{assert(x,m);n++},all=new Set(),waveCodes=new Set();
const groups=[w.sw.WAVE_PLUGS,w.sw.WAVE_RELAYS,w.sw.WAVE_INPUTS,w.meter.WAVE_METERS,w.cover.WAVE_COVERS];
for(const group of groups)for(const [key,m] of Object.entries(group)){
 check(!all.has(key),'unique selector '+key);all.add(key);
 for(const code of m.codes|| (m.code?[m.code]:[])){if(/^Q[A-Z]{3}-/.test(code)){check(!waveCodes.has(code),'unique Wave exact order code '+code);waveCodes.add(code);}}
}
check(all.size===40,'40 exact controls selector groups, no source alias inflation');
check(waveCodes.size===76,'76 driver-matched exact Wave controls order codes');
for(const [type,dict,lookup] of [['plug',w.sw.WAVE_PLUGS,w.sw.wavePlug],['relay',w.sw.WAVE_RELAYS,w.sw.waveRelay],['input',w.sw.WAVE_INPUTS,w.sw.waveInput]]){
 for(const [key,m] of Object.entries(dict)){check(lookup({model:key})===m,'correct switch dispatch '+key);const count=[w.sw.wavePlug,w.sw.waveRelay,w.sw.waveInput].filter(x=>!!x({model:key})).length;check(count===1,type+' branch is exclusive '+key);}
}
for(const id of ['QPSH-0A1P10EU','QPSH-0A1P10US','QPSH-0A1P10AU'])check(!w.cover.waveCover({model:id})&&!w.sw.waveRelay({model:id}),'held unsupported exact driver '+id);
for(const key of ['shelly_dimmer_1','loqed_touch_2s'])check(!all.has(key),'explicitly held, not inferred '+key);
console.log('Shelly controls donor parity static checks passed: '+n+'; 40 selectors, 76 exact Wave codes');
