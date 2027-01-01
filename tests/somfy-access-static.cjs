'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..'),dist=fs.readFileSync(path.join(root,'dist/cards/access.js'),'utf8'),a=dist.indexOf('const SOMFY_MODELS ='),b=dist.indexOf('const TILES =',a);
assert(a>=0&&b>a);const ctx=vm.createContext({esc:x=>String(x)});vm.runInContext(dist.slice(a,b)+'\nthis.f={SOMFY_MODELS,somfyKey,somfyCoverState,somfyArt};',ctx);const {SOMFY_MODELS:M,somfyKey:K,somfyCoverState:S,somfyArt:A}=ctx.f;let n=0;const ok=(c,l)=>{assert(c,l);n++;};const id='cover.x';
ok(Object.keys(M).length===9,'nine exact IO models');
const profiles=new Set();
for(const [key,[kind,label,profile,finish,ref]] of Object.entries(M)){
 profiles.add(profile);for(const alias of [key,label,'Somfy '+label,...(ref?[ref]:[])])ok(K(kind,alias.toUpperCase())===key,key+' alias '+alias);
 ok(!K(kind==='garage_door'?'sliding_gate':'garage_door',label),'wrong kind');
 const art=A(key);ok(art.includes('data-model="'+key+'"')&&art.includes('data-finish="'+finish+'"')&&art.includes('data-profile="'+profile+'"'),'exact front identity');
 ok(!/NaN|Infinity|undefined|class="lamp|class="led|class="wheel|<image/.test(art),'no synthetic LED or image');
 const st=(state,attrs={},entity_id=id)=>({entity_id,state,attributes:{device_class:kind==='garage_door'?'garage':'gate',...attrs}});
 for(const v of ['open','closed','opening','closing']){
  for(const p of [0,23,100]){const r=S(kind,st(v,{current_position:p}),{platform:'overkiz'},id);ok(r.st===v&&r.pos===p,'actual state/position '+v);}
  for(const p of [null,'40','',false,-1,101,NaN,Infinity]){const r=S(kind,st(v,{current_position:p}),undefined,id);ok(r.st===v&&r.pos===null,'invalid position '+String(p));}
  ok(S(kind,st(v),undefined,id).pos===null,'no inferred position');ok(S(kind,st(v,{assumed_state:true,current_position:50}),undefined,id).st==='unknown','assumed neutral');
 }
 for(const v of ['unavailable','unknown','stop','on','open ']){const r=S(kind,st(v,{current_position:50}),undefined,id);ok(r.st===(v==='unavailable'?'unavailable':'unknown')&&r.pos===null&&!r.s,'stale position denied');}
 ok(S(kind,st('open'),{platform:'template'},id).st==='unknown','wrong registry');ok(S(kind,st('open',{device_class:'window'}),undefined,id).st==='unknown','wrong device class');ok(S(kind,st('open',{},'cover.other'),undefined,id).st==='unknown','wrong entity identity');ok(S(kind,null,undefined,id).st==='unknown','missing');
}
ok(profiles.size===5,'five distinct manufacturer profile/finish groups');ok(!K('sliding_gate','Elixo 500 RTS')&&!K('garage_door','Dexxo Compact 1000 io')&&!K('swing_gate','Exavia Star RTS'),'held variants not invented');
for(const str of ['if (this._somfy) return;', 'if (this._somfy) { this._renderSomfy(); return; }','this._c.show_controls = false','delete this._c[k]','@media(prefers-reduced-motion:reduce)','SVG_GARAGE','SVG_SLIDING','garage_car_image'])ok(dist.includes(str),str);
const fixture=fs.readFileSync(path.join(root,'docs/tests.html'),'utf8');for(const v of fixture.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(v[1].trim())new Function(v[1]);for(const k of Object.keys(M))ok(fixture.includes("'"+k+"'"),'fixture '+k);
console.log('Somfy exact compiled checks passed: '+n+'; 9 selectors, 5 enclosure profile/finish groups, real HA state only.');
