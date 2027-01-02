// Read-only native shades. The motor is concealed; Eve style is an honest
// representative window covering with user-selected size/fabric, not a fabric SKU.
const NATIVE_SHADE_MODELS = Object.fromEntries([
 ...['CM-03-E','CM-05-E','CM-06-E-R','CM-07-E-R','CM-45-E','CM-50-E-R'].map(id=>['eve_'+id.toLowerCase().replaceAll('-','_'),{label:'Eve Motionblinds '+id+' · Roller',type:'roller',eve:true}]),
 ...['CM-06-E-V','CM-07-E-V','CM-50-E-V'].map(id=>['eve_'+id.toLowerCase().replaceAll('-','_'),{label:'Eve Motionblinds '+id+' · Venetian',type:'venetian',eve:true}]),
 ['eve_cm_08_e',{label:'Eve Motionblinds CM-08-E · Honeycomb',type:'cellular',eve:true}],
 ['eve_cm_08_e_tdbu',{label:'Eve Motionblinds CM-08-E ×2 · Top-down bottom-up',type:'tdbu',eve:true}],
 ...[['fyrtur','FYRTUR','roller','#929397',false],['kadrilj','KADRILJ','roller','#77787a',true],['praktlysing','PRAKTLYSING','cellular','#f1eee8',true],['tredansen','TREDANSEN','cellular','#eeece8',false]].flatMap(([id,name,type,color,filter])=>[
   ...[60,80,100,120,140].map(w=>['ikea_'+id+'_'+w+'cm',{label:'IKEA '+name+' · '+w+' × 195 cm · '+(type==='roller'?'Grey':'White'),type,ikea:true,color,filter,w,h:195}]),
   ...(id==='kadrilj'?[]:[23,27,30,32,34,36,38,48].map(w=>['ikea_'+id+'_'+w+'in',{label:'IKEA '+name+' · '+w+' × 76¾ in · '+(type==='roller'?'Light grey':'White'),type,ikea:true,color,filter,w:w*2.54,h:76.75*2.54}]))
 ])
]);
const nativeShade=(c,kind,strict=false)=>{
 const m=c&&Object.hasOwn(NATIVE_SHADE_MODELS,c.model)&&NATIVE_SHADE_MODELS[c.model];
 return m&&(!strict||kind==='roller_shutter'&&m.type!=='venetian'||kind==='venetian_blind'&&m.type==='venetian')?m:null;
};
const shadePct=v=>{
 if(typeof v!=='number'&&typeof v!=='string'||!/^\d+(?:\.\d+)?$/.test(String(v)))return null;
 const n=Number(v);return isFinite(n)&&n>=0&&n<=100?n:null;
};
const shadeEntity=(h,id)=>typeof id==='string'&&/^cover\.[a-z0-9_]+$/.test(id)&&['open','closed','opening','closing'].includes(h?.states?.[id]?.state)&&h.states[id].attributes?.assumed_state!==true?h.states[id]:null;
const shadeDimension=(v,defaultValue)=>{
 const n=typeof v==='number'||typeof v==='string'&&/^\d+(?:\.\d+)?$/.test(v)?Number(v):NaN;
 return isFinite(n)&&n>=20&&n<=1000?n:defaultValue;
};
const shadeGeometry=(m,c)=>{
 const w=m.w||shadeDimension(c.shade_width_cm,120),h=m.h||shadeDimension(c.shade_height_cm,150),s=Math.min(206/w,222/h);
 return {w,h,x:(240-w*s)/2,y:37+(222-h*s)/2,W:w*s,H:h*s};
};
const shadeRead=(m,c,h)=>{
 if(m.type==='tdbu'){
  const t=shadeEntity(h,c.entity_top_rail),b=shadeEntity(h,c.entity_bottom_rail);
  // A regular cover's position may be relative to the other bar. Never use
  // it unless the installer explicitly confirms absolute full-window calibration.
  const distinct=!!c.entity_top_rail&&!!c.entity_bottom_rail&&c.entity_top_rail!==c.entity_bottom_rail,
    top=distinct&&c.shade_rails_absolute===true?shadePct(t?.attributes?.current_position):null,
    bottom=distinct&&c.shade_rails_absolute===true?shadePct(b?.attributes?.current_position):null;
  return {top,bottom,known:top!==null&&bottom!==null&&top>=bottom,st:(!t||!b||!distinct)?'unavailable':null,states:[t?.state,b?.state]};
 }
 const e=shadeEntity(h,c.entity),pos=shadePct(e?.attributes?.current_position),tilt=m.type==='venetian'?shadePct(e?.attributes?.current_tilt_position):null;
 return {pos,tilt,known:pos!==null&&(m.type!=='venetian'||tilt!==null),st:e?.state||'unavailable'};
};
const shadeFront=(m,c)=>{
 const g=shadeGeometry(m,c),{x,y,W,H}=g,roller=m.type==='roller',ven=m.type==='venetian',tdbu=m.type==='tdbu',rail=m.ikea&&roller?'#a4a6a8':'#deded9',
  fabric=m.eve&&typeof c.color==='string'&&/^#[0-9a-f]{6}$/i.test(c.color)?c.color:m.color|| (ven?'#b6a088':'#c9bfae'),
  trans=m.ikea&&m.filter?'.80':'.98',
  safeW=W.toFixed(3), safeH=H.toFixed(3),sx=x.toFixed(3),sy=y.toFixed(3);
 const folds=Array.from({length:40},(_,i)=>`<path d="M${sx} ${(y+(i+.5)*H/40).toFixed(3)}H${(x+W).toFixed(3)}" stroke="#74726e" stroke-opacity=".28" stroke-width=".65"/><path d="M${sx} ${(y+(i+.7)*H/40).toFixed(3)}H${(x+W).toFixed(3)}" stroke="#fff" stroke-opacity=".42" stroke-width=".6"/>`).join('');
 return `<svg viewBox="0 0 240 295" class="native-shade-art" data-type="${m.type}" data-width="${g.w}" data-height="${g.h}" role="img" aria-label="${esc(m.label)}">
 <defs><linearGradient id="ns-window" x2="0" y2="1"><stop stop-color="#dae8ec"/><stop offset="1" stop-color="#99b2ba"/></linearGradient>
 <linearGradient id="ns-rail" x2="0" y2="1"><stop stop-color="#fbfbfa"/><stop offset=".48" stop-color="${rail}"/><stop offset="1" stop-color="#7c7e7f"/></linearGradient>
 <linearGradient id="ns-fabric" x2="1" y2="0"><stop stop-color="${fabric}"/><stop offset=".48" stop-color="${fabric}"/><stop offset="1" stop-color="${fabric}"/></linearGradient>
 <pattern id="ns-weave" patternUnits="userSpaceOnUse" width="2.5" height="2.5"><path d="M0 0H2.5M0 0V2.5" stroke="#fff" stroke-opacity=".085" stroke-width=".55"/></pattern>
 <linearGradient id="ns-shade" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".13"/><stop offset=".12" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".09"/></linearGradient>
 <clipPath id="ns-aperture"><rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}"/></clipPath>
 <pattern id="ns-unknown" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#e5e7e9"/><path d="M0 0V8" stroke="#9fa4a9" stroke-opacity=".28" stroke-width="1"/></pattern></defs>
 <!-- Neutral schematic frame, not the user's actual room or sunlight. -->
 <rect x="${x-5}" y="${y-4}" width="${W+10}" height="${H+9}" rx="3" fill="#e7e6e2" stroke="#abaeaf" stroke-width="1"/>
 <rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-window)" stroke="#869ba2" stroke-opacity=".42"/>
 <g clip-path="url(#ns-aperture)" class="ns-known" hidden>
 <g class="ns-covering" style="transform-origin:${sx}px ${sy}px">
 ${ven?`<g>${Array.from({length:24},(_,i)=>{let yy=y+i*H/24,hh=H/24;return `<g class="ns-slat" style="transform-origin:${sx}px ${(yy+hh/2).toFixed(3)}px"><rect x="${sx}" y="${yy.toFixed(3)}" width="${safeW}" height="${(hh*.95).toFixed(3)}" rx=".65" fill="${fabric}" stroke="#6f6558" stroke-opacity=".53" stroke-width=".4"/><path d="M${sx} ${(yy+.6).toFixed(3)}H${x+W}" stroke="#fff" stroke-opacity=".5" stroke-width=".55"/></g>`}).join('')}</g><path d="M${x+W*.23} ${sy}V${y+H}M${x+W*.77} ${sy}V${y+H}" stroke="#827c71" stroke-width=".7" opacity=".65"/>`:
 `<rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-fabric)" opacity="${trans}"/><rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-shade)"/>${roller?`<rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-weave)"/>`:folds}`}
 </g>
 </g>
 <g class="ns-unknown"><rect x="${sx}" y="${sy}" width="${safeW}" height="${safeH}" fill="url(#ns-unknown)"/><text x="120" y="${y+H/2}" text-anchor="middle" font-size="18" font-family="system-ui" fill="#65707a">—</text></g>
 <g class="ns-rails" hidden>
 ${tdbu?`<rect class="ns-top-rail" x="${x-1}" y="${y-2}" width="${W+2}" height="4" rx="1.2" fill="url(#ns-rail)" stroke="#999a98" stroke-width=".4"/>`:''}
 <rect class="ns-bottom-rail" x="${x-1}" y="${y-2}" width="${W+2}" height="${roller?3.6:4.8}" rx="1.1" fill="url(#ns-rail)" stroke="#878a8a" stroke-width=".5"/>
 </g>
 <g><rect x="${x-3}" y="${y-10}" width="${W+6}" height="${roller?10:8}" rx="${roller?2:1}" fill="url(#ns-rail)" stroke="#a2a3a4" stroke-width=".7"/>
 ${m.ikea&&roller?`<rect x="${x-4}" y="${y-9}" width="5.5" height="8.5" rx="1.4" fill="#777a7d"/><path d="M${x-2.4} ${y-6.5}h2M${x-2.4} ${y-4}h2" stroke="#d7d7d8" stroke-width=".6"/><path d="M${x+3} ${y-1.8}H${x+W-2}" stroke="#494c4e" stroke-width="1.3"/>`:''}
 ${m.ikea&&!roller?`<path d="M${x+1} ${y-6.2}h3m-3 2.4h3" stroke="#b5b8b8" stroke-width=".8"/>`:''}</g>
 </svg>`;
};
const nativeShadeCSS=`
.native-shade-card .scene{cursor:default;max-width:calc(250px * var(--illus-scale,1))}
.native-shade-card [hidden]{display:none!important}
.native-shade-card .ns-covering,.native-shade-card .ns-slat,.native-shade-card .ns-top-rail,.native-shade-card .ns-bottom-rail{transition:transform .65s ease-in-out}
.native-shade-card .ns-slat{transform:scaleY(var(--ns-slat,1))}
.native-shade-card .badge{white-space:normal;overflow-wrap:anywhere}
.native-shade-card .tile{cursor:default}
.native-shade-card .tile .v{white-space:normal;overflow-wrap:anywhere}
.native-shade-card.noanim .ns-covering,.native-shade-card.noanim .ns-slat,.native-shade-card.noanim .ns-top-rail,.native-shade-card.noanim .ns-bottom-rail{transition:none!important}
.native-shade-card[data-known="false"] .ns-covering,.native-shade-card[data-known="false"] .ns-slat,.native-shade-card[data-known="false"] .ns-top-rail,.native-shade-card[data-known="false"] .ns-bottom-rail{transition:none!important}
@media(prefers-reduced-motion:reduce){.native-shade-card .ns-covering,.native-shade-card .ns-slat,.native-shade-card .ns-top-rail,.native-shade-card .ns-bottom-rail{transition:none!important}}
`;
