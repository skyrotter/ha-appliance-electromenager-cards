// Real generated chunks, evaluated without a shared Chromium/browser slot.
// Scope: model identity/geometry, current capability/state mapping, actual class command guard;
// browser layout/animation, compact and reduced-motion CSS need the separate runtime gate.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map();
const w={__acImg(){return ''},applianceEditorLabel(k){return k},applianceLang(){return'en'},applianceLocale(){return'en'},applianceSize(){},applianceChanged(){return true},customCards:[]};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console});
function load(name,ex){const s=fs.readFileSync('dist/cards/'+name+'.js','utf8'),i=s.lastIndexOf('})();');assert(i>0);vm.runInContext(s.slice(0,i)+'\nwindow.'+ex.name+'={'+ex.values+'};'+s.slice(i),ctx);}
load('lights',{name:'bulbs',values:'SHELLY_LIGHTS,shLitModel,shLitArt,shLitCaps,shLitColor,shLitAvailable,shLitValid,shLitOptions,kelvin'});
load('led-strip',{name:'strips',values:'SHELLY_NOLU,shNoluStrip,shNoluStripArt,shNoluStripCaps,shNoluStripColor,shNoluStripState,shNoluStripValid'});
const B=w.bulbs,S=w.strips,light=(state,attrs={})=>({entity_id:'light.demo',state,attributes:attrs}),check=(v,m)=>{assert(v,m);n++};let n=0;
const rgb={supported_color_modes:['rgb','color_temp'],color_mode:'rgb',rgb_color:[5,160,225],brightness:128,color_temp_kelvin:3000},ct={supported_color_modes:['color_temp'],color_mode:'color_temp',color_temp_kelvin:3100,brightness:80,rgb_color:[255,80,0]},dim={supported_color_modes:['brightness'],brightness:64};
for(const [model,m] of Object.entries(B.SHELLY_LIGHTS)){
 const art=B.shLitArt(m),canRgb=['rgb','rgbct'].includes(m.mode),canCT=['ct','rgbct'].includes(m.mode),isController=['wall','compact','pro'].includes(m.body);
 check(B.shLitModel(m.kind,{model})===m,model+' exact selector');
 check(B.shLitModel('ceiling_globe',{model})===null,model+' correct card category');
 check(art.includes('data-view="front"')&&art.includes('data-model="'+m.label+'"'),model+' actual front');
 check(art.includes('shLit-level')===isController,model+' external level overlay only on controller');
 check(B.shLitOptions(m.kind).some(x=>x.value===model),model+' editor option');
 check(B.shLitCaps(m,light('on',rgb)).rgb===canRgb&&B.shLitCaps(m,light('on',rgb)).ct===canCT,model+' constrained capability');
 check(B.shLitCaps(m,light('off',dim)).dim&&!B.shLitCaps(m,light('off',dim)).rgb&&!B.shLitCaps(m,light('off',dim)).ct,model+' brightness only');
 for(const state of ['off','unknown','unavailable','invalid'])check(B.shLitColor(m,light(state,rgb))==='#d4d8dd',model+' neutral '+state);
 check(B.shLitColor(m,light('on',rgb))===(m.mode==='fixed'?B.kelvin(2700):canRgb?'rgb(5,160,225)':'#d4d8dd'),model+' real active RGB only');
 check(B.shLitColor(m,light('on',ct))===(m.mode==='fixed'?B.kelvin(2700):canCT?B.kelvin(3100):'#d4d8dd'),model+' real active CCT only');
 check(B.shLitColor(m,light('on',{...rgb,rgb_color:[0,300,2]}))===(m.mode==='fixed'?B.kelvin(2700):'#d4d8dd'),model+' invalid RGB neutral');
 const C=reg.get('appliance-'+m.kind.replaceAll('_','-')+'-card'),o=new C(),calls=[];
 o._c={model,entity:'light.demo',color_palette:false};o._hass={states:{'light.demo':light('on',rgb)},callService(...a){calls.push(a)}};
 o._action('color');check((calls.length===1)===canRgb,model+' real color service');
 calls.length=0;o._hass.states['light.demo']=light('unknown',rgb);o._action('color');o._action('on');o._run1('toggle');check(calls.length===0,model+' unknown service blocked');
 calls.length=0;o._hass.states['light.demo']=light('on',ct);o._action('color');check(calls.length===0,model+' CCT-only RGB blocked');
 o._c.entity_bulb='light.secondary';o._hass.states['light.secondary']=light('unavailable',rgb);o._action('on');check(calls.length===0,model+' unavailable secondary guard');
}
for(const [model,m] of Object.entries(S.SHELLY_NOLU)){
 const art=S.shNoluStripArt(m);
 check(S.shNoluStrip({model})===m,model+' exact model');
 check(art.includes('data-model="'+m.label+'"')&&art.includes('data-view="front"'),model+' actual front');
 check(!art.includes('linearGradient')&&!art.includes('lsmove'),model+' no invented RGBIC effect');
 check((art.match(/class="shNolustrip-chip-lit"/g)||[]).length===(m.n||1),model+' verified kit quantity');
 check(JSON.stringify(S.shNoluStripColor(light('on',rgb)))==='[5,160,225]',model+' actual RGB');
 for(const val of [null,[0,300,3],[0,1,'3']]){
 const a={...rgb,rgb_color:val,effect:'reported effect',effect_list:['reported effect','second']};
 check(!S.shNoluStripCaps(light('on',a)).rgb,model+' no color control without reported RGB');
 check(JSON.stringify(S.shNoluStripColor(light('on',a)))==='[180,185,194]',model+' neutral unreported effect color');
 check(S.shNoluStripCaps(light('on',a)).effects.length===2,model+' actual effect list remains');}
 for(const state of ['unknown','unavailable','invalid'])check(S.shNoluStripState(light(state,rgb))==='unavailable'&&!S.shNoluStripCaps(light(state,rgb)).rgb&&!S.shNoluStripCaps(light(state,rgb)).dim,model+' unavailable controls off');
 check(JSON.stringify(S.shNoluStripColor(light('off',rgb)))==='[180,185,194]',model+' off neutral');
}
check(Object.keys(B.SHELLY_LIGHTS).length===25&&Object.keys(S.SHELLY_NOLU).length===7,'exact 32');
check(B.shLitModel('color_bulb',{model:'constructor'})===null&&S.shNoluStrip({model:'constructor'})===null,'prototype model fallback');
console.log('Shelly lighting compiled static checks passed: '+n);
