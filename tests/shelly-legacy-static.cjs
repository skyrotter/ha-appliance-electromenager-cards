const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const reg=new Map(),w={customCards:[],__acImg(){return ''},applianceEditorLabel:k=>k,applianceLang(){return'en'}};
const cx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console});
const s=fs.readFileSync('dist/cards/lights.js','utf8'),i=s.lastIndexOf('})();');
vm.runInContext(s.slice(0,i)+'\nwindow.B={SHELLY_LIGHTS,shLitModel,shLitCaps,shLitArt,shLitColor,kelvin};'+s.slice(i),cx);
const B=w.B,N='#d4d8dd',entity=(state,attributes)=>({entity_id:'light.demo',state,attributes});let n=0;
function ck(v,m){assert(v,m);n++}
for(const k of ['shelly_duo_gu10','shelly_duo_rgbw_gu10','shelly_bulb_gen1']){
 const m=B.SHELLY_LIGHTS[k],g=B.shLitArt(m),gu=k.endsWith('gu10'),rgb=m.mode==='rgbct',a={supported_color_modes:['rgb','color_temp'],color_mode:'color_temp',color_temp_kelvin:3100,brightness:128};
 ck(B.shLitModel(m.kind,{model:k})===m,k+' key');
 ck(g.includes('data-view="front"')&&g.includes('data-cap="'+(gu?'GU10':'E27')+'"'),k+' precise cap');
 ck(gu===g.includes('data-projection="face-and-elevation"'),k+' projection');
 ck(!g.includes('animation:')&&g.includes('shLit-em'),k+' actual emission only');
 ck(B.shLitCaps(m,entity('on',a)).ct&&B.shLitCaps(m,entity('on',a)).rgb===rgb,k+' actual caps');
 ck(B.shLitColor(m,entity('on',a))===B.kelvin(3100),k+' actual CCT');
 ck(B.shLitColor(m,entity('on',{...a,color_temp_kelvin:2800}))===(rgb?N:B.kelvin(2800)),k+' correct physical range');
 ck(B.shLitColor(m,entity('on',{...a,color_mode:'rgb',rgb_color:[10,20,30]}))===(rgb?'rgb(10,20,30)':N),k+' actual supported RGB');
 ck(B.shLitColor(m,entity('on',{...a,supported_color_modes:['brightness']}))===N,k+' unsupported reported color neutral');
 for(const st of ['off','unknown','unavailable'])ck(B.shLitColor(m,entity(st,a))===N,k+' '+st+' neutral');
}
for(const code of ['SHCB-1','SHBDUO-1'])for(const kind of ['light_bulb','color_bulb'])ck(B.shLitModel(kind,{model:code})===null,code+' ambiguous base not automatically inferred');
console.log('Historical Shelly compiled static checks passed: '+n);
