const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('dist/ha-appliance-electromenager-cards.js','utf8'),start=src.indexOf('(() => {\n"use strict";\nconst VERSION'),end=src.indexOf('window.customCards = window.customCards || [];',start);
assert(start>=0&&end>start);
const w={addEventListener(){},dispatchEvent(){},customCards:[],__acImg(){return ""}};
const ctx=vm.createContext({window:w,HTMLElement:class{},console,document:{documentElement:{lang:'en'},addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout,customElements:{get(){},define(){}},navigator:{language:'en'}});
vm.runInContext(src.slice(start,end)+'\nwindow.K={SVG,DEF,buildForm,deviceRules,deviceFill,BOSCH_FRIDGES,SIEMENS_COOLING,LG_EXACT_FRIDGE,SAMSUNG_RS70F,ELUX_FRIDGE,HON_FRIDGE,ApplianceCardBase};})();',ctx);
const K=w.K;const flatten=l=>l.flatMap(x=>Array.isArray(x.schema)?[x,...flatten(x.schema)]:[x]);const opts=flatten(K.buildForm("fridge").schema).find(x=>x.name==="model").selector.select.options.map(x=>x.value);
const sets=Object.fromEntries(['BOSCH_FRIDGES','SIEMENS_COOLING','LG_EXACT_FRIDGE','SAMSUNG_RS70F','ELUX_FRIDGE','HON_FRIDGE'].map(k=>[k,Object.keys(K[k])]));
const models=Object.values(sets).flat();assert.equal(models.length,40);assert.equal(new Set(opts).size,opts.length);assert(models.every(m=>opts.includes(m)));assert(!opts.some(m=>m.includes('siemens_gs36')||m.includes('siemens_gi81')));
const legacy=opts.filter(k=>!models.includes(k));let n=0;for(const model of models){const a=K.SVG.fridge({model}),b=K.SVG.fridge({model,view:'side'});assert(a.includes('data-model')&&a.length>500&&b.length>500,model);if(!model.startsWith('samsung_'))assert.equal(a,b,model+' exact front-only');else assert(a!==b,model+' actual side view');n+=3;}
console.log('Static exact model parity '+models.length+' new, '+legacy.length+' legacy, '+opts.length+' choices, '+n+' art checks');fs.writeFileSync('../fridge-cat-evidence/model-keys.json',JSON.stringify({sets,legacy,opts},null,2));
