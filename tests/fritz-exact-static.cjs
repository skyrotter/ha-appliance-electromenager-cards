'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dist=fs.readFileSync(path.join(root,'dist/cards/internet-box.js'),'utf8');
const a=dist.indexOf('const FRITZ_MODELS = Object.freeze('),b=dist.indexOf('const MODELS = {',a);assert(a>=0&&b>a);
const ctx=vm.createContext({esc:x=>String(x)});vm.runInContext(dist.slice(a,b)+'\nthis.f={FRITZ_MODELS,FRITZ_ALIAS,fritzView,fritzNumber,fritzRate,fritzLink,fritzWifi,fritzClients,fritzArt};',ctx);
const {FRITZ_MODELS:M,FRITZ_ALIAS:A,fritzView:V,fritzNumber:N,fritzRate:RATE,fritzLink:L,fritzWifi:W,fritzClients:C,fritzArt:ART}=ctx.f;
let n=0;const ok=(cond,why)=>{assert(cond,why);n++;};
ok(Object.keys(M).length===5,'five exact articles');ok(Object.keys(A).length===15,'exact article/name/raw code aliases');ok(!A['7590']&&!A['7530'],'non-AX identity not guessed');
let views=0;
for(const [k,m] of Object.entries(M)){
 for(const alias of [m.article,m.code.toLowerCase().replace(/[^a-z0-9]/g,''),('fritzbox'+m.code).toLowerCase().replace(/[^a-z0-9]/g,'')])ok(A[alias]===k,k+' alias '+alias);
 for(const v of m.views){
  views++;const svg=ART(m.label,m,{view:v});
  ok(svg.includes('data-view="'+v+'"')&&svg.includes('data-model="'+m.article+'"')&&svg.includes('data-finish="'+m.finish+'"'),k+' exact '+v);
  ok(!/NaN|Infinity|undefined|class="led|class="waves"|class="net"|class="port"|class="lcd"/.test(svg),k+' no physical telemetry/invalid art');
  ok(svg.includes('fritz-cue')&&svg.includes('fritz-rx-packet')&&svg.includes('fritz-tx-packet'),k+' separate app cue');
 }
 ok(V(m,{view:'wrong'})==='front'&&V(m,{view:'FRONT'})==='front',k+' true front default');
}
ok(views===9,'9 actual front/top/side configurations');
const bs=(state,dc='connectivity')=>({entity_id:'binary_sensor.fritz',state,attributes:{device_class:dc}});
for(const [s,w] of [[bs('on'),'online'],[bs('off'),'offline'],[bs('unknown'),'unavailable'],[bs('unavailable'),'unavailable'],[bs('on','plug'),'unavailable'],[null,'unavailable'],[{entity_id:'sensor.speed',state:'10',attributes:{device_class:'connectivity'}},'unavailable']])ok(L(s)===w,'connectivity '+JSON.stringify(s));
const rate=(state,unit='kB/s',dc='data_rate')=>({entity_id:'sensor.fritz_download',state,attributes:{device_class:dc,unit_of_measurement:unit}});
for(const [s,w] of [[rate('10'),.08],[rate('2','Mbit/s'),2],[rate('0'),0],[rate('1','MiB/s'),8.388608]])ok(Math.abs(RATE(s).mb-w)<.00000001,'rate '+JSON.stringify(s));
for(const s of [null,rate('non-numeric'),rate('1foo'),rate('-1'),rate('unknown'),rate('5','GB'),rate('5','Mbit/s','data_size'),rate('5','unknown'),{entity_id:'sensor.max_download',state:'99',attributes:{device_class:'data_rate',unit_of_measurement:'Mbit/s'}}])ok(!RATE(s),'bad rate neutral '+JSON.stringify(s));
ok(!RATE(rate('99','Mbit/s'),{platform:'fritz',translation_key:'max_kb_s_received'},'rx'),'capacity not throughput');
ok(!RATE(rate('99','Mbit/s'),{platform:'fritz',translation_key:'kb_s_sent'},'rx'),'wrong native direction rejected');
ok(RATE(rate('2','Mbit/s'),{platform:'fritz',translation_key:'kb_s_received'},'rx').mb===2,'native measured received rate');
const sw=v=>({entity_id:'switch.wifi',state:v});
for(const [master,bands,w] of [[sw('on'),[],'on'],[sw('off'),[sw('on')],'off'],[null,[sw('on')],'on'],[null,[sw('off')],null],[sw('unavailable'),[],null],[null,[],null],[{entity_id:'sensor.decoy',state:'on'},[],null]])ok(W(master,bands)===w,'only actual WiFi switch enabled/off');
ok(C({entity_id:'sensor.count',state:'0',attributes:{}})===0&&C({entity_id:'sensor.count',state:'4',attributes:{unit_of_measurement:'clients'}})===4,'actual zero/count');
ok(Number.isNaN(C({entity_id:'sensor.count',state:'1.5',attributes:{}}))&&Number.isNaN(C({entity_id:'sensor.count',state:'4',attributes:{unit_of_measurement:'W'}})),'no inferred/rounded count');
ok(dist.includes('...FRITZ_MODELS')&&dist.includes("Object.assign(ALIAS, FRITZ_ALIAS, AIR.ALIAS,")&&dist.includes("if(m.fritz)return fritzArt"),'actual production dispatch');
ok(dist.includes('fritzbox: {')&&dist.includes('...UNIFI_GW')&&dist.includes('...AIR.MODELS'),'old shared router and UniFi/airMAX retained');
ok(dist.includes("if(native.fritz||native.omada||native.asus)return;")&&dist.includes('this._c.show_controls=false'),'read-only guard');
const fixture=fs.readFileSync(path.join(root,'docs/tests.html'),'utf8');
for(const v of fixture.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(v[1].trim())new Function(v[1]);
for(const k of Object.keys(M))ok(fixture.includes("'"+k+"'"),'actual browser fixture '+k);
console.log('FRITZ exact compiled model/view/alias/telemetry/control checks passed: '+n+'; 5 exact models/9 views.');
