// Real generated chunks, evaluated without a shared Chromium/browser slot.
// Scope: model identity/geometry, current capability/state mapping, actual class command guard;
// browser layout/animation, compact and reduced-motion CSS need the separate runtime gate.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map();
const w={__acImg(){return ''},applianceEditorLabel(k){return k},applianceLang(){return'en'},applianceLocale(){return'en'},applianceSize(){},applianceChanged(){return true},customCards:[]};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console});
function load(name,ex){const s=fs.readFileSync('dist/cards/'+name+'.js','utf8'),i=s.lastIndexOf('})();');assert(i>0);vm.runInContext(s.slice(0,i)+'\nwindow.'+ex.name+'={'+ex.values+'};'+s.slice(i),ctx);}
load('lights',{name:'bulbs',values:'SONOFF_LIGHTS,sfModel,sfArt,sfCaps,sfColor,sfAvailable,sfValid,sfOptions'});
load('led-strip',{name:'strips',values:'SONOFF_STRIPS,sfStrip,sfStripArt,sfStripCaps,sfStripColor,sfStripState,sfStripValid'});
const B=w.bulbs,S=w.strips,light=(state,attrs={})=>({entity_id:'light.demo',state,attributes:attrs}),check=(v,m)=>{assert(v,m);n++};let n=0;
const rgb={supported_color_modes:['rgb','color_temp'],color_mode:'rgb',rgb_color:[5,160,225],brightness:128,color_temp_kelvin:3000},ct={supported_color_modes:['color_temp'],color_mode:'color_temp',color_temp_kelvin:3100,brightness:80,rgb_color:[255,80,0]},dim={supported_color_modes:['brightness'],brightness:64};
for(const [model,m] of Object.entries(B.SONOFF_LIGHTS)){
 check(B.sfModel(m.kind,{model})===m,model+' exact model');
 check(B.sfModel('ceiling_globe',{model})===null,model+' no other card overlap');
 const art=B.sfArt(m);
 check(art.includes('data-view="front"')&&art.includes('data-model="'+m.label+'"'),model+' exact default front');
 check(!art.includes('side')&&!art.includes('ib-drop'),model+' no profile/false hardware state');
 check(B.sfOptions(m.kind).some(x=>x.value===model),model+' editor option');
 check(!m.tint||art.includes('data-finish="'+m.tint+'"'),model+' verified physical glass finish');
 check(!!art.includes('data-cap="'+m.cap+'"')===(m.mode!=='dim'),model+' cap/physical dimmer correctly distinguished');
 const real=B.sfCaps(m,light('on',rgb));
 check(real.rgb===(m.mode==='rgb')&&real.ct===(m.mode!=='dim')&&real.dim,model+' capability constrained');
 check(B.sfCaps(m,light('off',dim)).dim&&!B.sfCaps(m,light('off',dim)).rgb&&!B.sfCaps(m,light('off',dim)).ct,model+' brightness-only real cap');
 for(const state of ['unavailable','unknown','bogus',''])check(!B.sfCaps(m,light(state,rgb)).ok&&B.sfColor(m,light(state,rgb))==='#d4d8dd',model+' neutral '+state);
 check(B.sfColor(m,light('on',rgb))===(m.mode==='rgb'?'rgb(5,160,225)':'#d4d8dd'),model+' actual RGB never used for CCT/dim');
 check(B.sfColor(m,light('on',ct))===(m.mode==='dim'?'#d4d8dd':B.sfColor(m,light('on',{...ct,rgb_color:[0,255,0]}))),model+' CCT ignores stale RGB');
 check(B.sfColor(m,light('on',{supported_color_modes:['hs'],color_mode:'hs',hs_color:[120,100]}))===(m.mode==='rgb'?'rgb(0,255,0)':'#d4d8dd'),model+' actual HS reporting');
 check(B.sfColor(m,light('on',{supported_color_modes:['rgb'],color_mode:'rgb',rgb_color:[1,2,'bad']}))==='#d4d8dd',model+' malformed colour neutral');
 check(B.sfColor(m,light('on',{supported_color_modes:['color_temp'],color_temp_kelvin:9000}))==='#d4d8dd',model+' physical CCT limits');
 check(B.sfColor(m,light('on',{supported_color_modes:['color_temp'],color_temp_kelvin:null}))==='#d4d8dd',model+' missing temp neutral');
 // Actual registered card _action service handler: no RGB service for CCT or dimmer,
 // no control when unavailable, RGB model permits actual reported RGB capability.
 const C=reg.get('appliance-'+m.kind.replaceAll('_','-')+'-card'),o=new C(),calls=[];
 o._c={model,entity:'light.demo',color_palette:false};o._hass={states:{'light.demo':light('on',rgb)},callService(...a){calls.push(a)}};
 o._action('color');check((calls.length===1)===(m.mode==='rgb'),model+' RGB action gated');
 calls.length=0;o._hass.states['light.demo']=light('on',ct);o._action('color');check(calls.length===0,model+' CCT-only metadata disallows RGB action');
 calls.length=0;o._hass.states['light.demo']=light('unavailable',rgb);o._action('on');o._action('color');check(calls.length===0,model+' stale/unavailable action blocked');
}
for(const [model,m] of Object.entries(S.SONOFF_STRIPS)){
 check(S.sfStrip({model})===m,model+' exact model');
 const art=S.sfStripArt(m);
 check(art.includes('data-model="'+m.label+'"')&&art.includes('data-view="front"'),model+' exact front');
 check(!!art.includes('sfstrip-coating')===m.coating,model+' coating');
 check((art.match(/class="sfstrip-chip-lit"/g)||[]).length===m.n,model+' PCB section density');
 check(!art.includes('linearGradient')&&!art.includes('lsmove'),model+' no invented RGBIC gradient or effect');
 check(JSON.stringify(S.sfStripColor(light('on',rgb)))==='[5,160,225]',model+' actual single RGB');
 check(JSON.stringify(S.sfStripColor(light('on',{supported_color_modes:['hs'],color_mode:'hs',hs_color:[0,100]})))==='[255,0,0]',model+' actual HS conversion');
 check(JSON.stringify(S.sfStripColor(light('on',{...rgb,rgb_color:[0,300,3]})))==='[180,185,194]',model+' invalid RGB neutral');
 check(JSON.stringify(S.sfStripColor(light('off',rgb)))==='[180,185,194]',model+' off neutral');
 for(const state of ['unavailable','unknown','bogus'])check(S.sfStripState(light(state,rgb))==='unavailable'&&!S.sfStripCaps(light(state,rgb)).dim&&!S.sfStripCaps(light(state,rgb)).rgb,model+' unavailable capability guard');
 check(S.sfStripCaps(light('on',{supported_color_modes:['brightness']})).dim&&!S.sfStripCaps(light('on',{supported_color_modes:['brightness']})).rgb,model+' actual brightness-only');
}
check(B.sfModel('color_bulb',{model:'constructor'})===null&&S.sfStrip({model:'constructor'})===null,'prototype model fallback');
check(B.sfOptions('filament_bulb').length===3&&B.sfOptions('light_bulb').length===8&&B.sfOptions('color_bulb').length===3,'complete light editor option counts');
console.log('SONOFF lighting compiled static checks passed: '+n);
