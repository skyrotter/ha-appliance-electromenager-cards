const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('dist/cards/wall-tablet.js','utf8'),end=source.lastIndexOf('})();');
const reg=new Map(),w={customCards:[],applianceSize(){},applianceLang(){return'en'}};
const ctx=vm.createContext({window:w,HTMLElement:class{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},document:{},console,setTimeout,clearTimeout,setInterval,clearInterval});
vm.runInContext(source.slice(0,end)+'\nwindow.K={SHELLY_DISPLAYS,reportedModels,shellyDisplayArt,SVG};'+source.slice(end),ctx);
const {SHELLY_DISPLAYS:S,reportedModels:O,shellyDisplayArt}=w.K;const cls=reg.get('appliance-wall-tablet-card');let n=0;const ck=(v,m)=>{assert(v,m);n++};
ck(Object.keys(S).length===10&&Object.keys(O).length===6,'exact OEM scope');
for(const [key,[label,shape,finish]] of Object.entries(S))for(const view of ['front','side']){
 const art=shellyDisplayArt(key,view);ck(art.includes('data-view="'+view+'"')&&art.includes('data-finish="'+finish+'"')&&art.includes('class="wd-setting"'),key+' exact native front/side');
 ck(!art.includes('class="ui"')&&!art.includes('class="slides"')&&!art.includes('class="clock"'),key+' no simulated screen');
}
for(const [key,metadata] of Object.entries({...S,...O})){
 const c=new cls();c.setConfig({model:key,entity_brightness:'number.brightness',entity_reboot:'button.reboot',entity_screen:'switch.screen',extra_controls:[{entity:'switch.screen'}],tap_action:{action:'toggle'}});
 ck(c._config.model===key&&c._config.entity_brightness==='number.brightness'&&c._config.show_controls===false,key+' genuine manual setting retained');
 ck(!c._config.extra_controls&&!c._config.tap_action&&!c._config.entity_reboot,key+' native no command configuration');
 c._hass={states:{'switch.screen':{state:'on'}},callService(){throw Error('native command')}};c._cmd('screen');c._cmd('reboot');ck(true,key+' direct command blocked');
}
const g=new cls();g.setConfig({entity_screen:'switch.screen',entity_reboot:'button.reboot',tap_action:{action:'toggle'},show_controls:true});ck(g._config.entity_reboot==='button.reboot'&&g._config.show_controls===true&&g._config.tap_action.action==='toggle','legacy control config unchanged');
console.log('Wall tablet compiled native metadata, artwork and controls:',n,'checks')
