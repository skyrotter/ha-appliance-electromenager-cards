// Front-facing cooking surface (orthographic top view, appropriate for a
// horizontal appliance). All exact model zones and ventilation are derived
// from OEM top photographs; no visible pots or glowing induction coils.
const hobCat_BOSCH_HOBS = Object.freeze({
  bosch_piv831hb1e:['PIV831HB1E',802,522,'five-round',false,false],
  bosch_pix631hc1e:['PIX631HC1E',592,522,'left-flex',false,false],
  bosch_pvq731h26e:['PVQ731H26E',710,522,'vent',false,false],
  bosch_pvq81ah26e:['PVQ81AH26E',802,522,'vent',true,false],
  bosch_pxv831hc1e:['PXV831HC1E',802,522,'right-flex',false,false],
  bosch_pxx875d67e:['PXX875D67E',816,527,'vent',false,true],
});
const hobCat_hobTop = model => {
  const [sku,width,depth,profile,matte,frame]=hobCat_BOSCH_HOBS[model]||['Generic hob',600,520,'generic',false,false];
  const w=108,h=w*depth/width,x=(120-w)/2,y=(140-h)/2,controls=y+h-10;
  const left=x+w*.23,right=x+w*.77,center=x+w*.5,fy=y+h*.62,ry=y+h*.27;
  const five=profile==='five-round'||profile==='right-flex', vent=profile==='vent';
  const flexLeft=profile==='left-flex'||vent,flexRight=profile==='right-flex'||vent;
  const zone=(n,cx,cy,r,flex=false)=>`<g class="zone z${n}" data-zone="${n}">${flex?`<rect x="${cx-r}" y="${cy-r*.72}" width="${r*2}" height="${r*1.44}" rx="1" fill="none" stroke="#6e7174" stroke-opacity=".63" stroke-width=".48"/><path d="M${cx-r+3} ${cy}H${cx+r-3}" stroke="#484b50" stroke-width=".4" stroke-dasharray="1.4 2"/>`:`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#686b6f" stroke-opacity=".67" stroke-width=".55"/>`}<circle class="bh-ind" cx="${cx}" cy="${cy}" r="${r-2.1}" fill="none" stroke="#ecac6f" stroke-width="1.25"/></g>`;
  const sideR=five?10:vent?14:Math.min(18,w*.16),bigR=16.8;
  return `<defs>${DEFS}<linearGradient id="ID-bh-surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${matte?'#202226':'#191a1d'}"/><stop offset=".5" stop-color="${matte?'#313338':'#232529'}"/><stop offset="1" stop-color="#101114"/></linearGradient></defs>
  <g class="hob-top${hobCat_BOSCH_HOBS[model]?' bosch-hob':''}" data-model="${model||'generic'}" data-view="top" data-profile="${profile}" role="img" aria-label="${sku} front-on cooking surface">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="${frame?'#9a9da2':'#25272b'}" stroke="#45474c" stroke-width=".5"/>
  <rect x="${x+(frame?1.5:.6)}" y="${y+(frame?1.5:.6)}" width="${w-(frame?3:1.2)}" height="${h-(frame?3:1.2)}" rx=".3" fill="url(#ID-bh-surface)"/>
  ${zone(1,left,fy,sideR,flexLeft)}${zone(2,right,fy,sideR,flexRight)}${zone(3,left,ry,sideR,flexLeft)}${zone(4,right,ry,sideR,flexRight)}${five?zone(5,center,y+h*.46,bigR):''}
  ${vent?`<g class="bh-extractor" aria-label="Static central extractor grille"><rect x="${center-4.5}" y="${y+7}" width="9" height="${h-23}" rx="1.2" fill="#090a0b" stroke="#474a4d" stroke-width=".7"/>${Array.from({length:7},(_,i)=>`<path d="M${center-3} ${y+10+i*(h-29)/6}H${center+3}" stroke="#3c3f44" stroke-width=".8"/>`).join('')}<path d="M${center} ${y+9}V${y+h-18}" stroke="#5b5e61" stroke-width=".65"/></g>`:''}
  <g text-anchor="middle">${[1,2,3,4,...(five?[5]:[])].map((n,i)=>`<text class="zd zd${n}" x="${center+(i-(five?2:1.5))*9}" y="${controls+4}" style="font-size:3.2px">—</text>`).join('')}</g>
  <path d="M${center-16} ${controls+6}H${center+16}" stroke="#3c3d40" stroke-width=".5" stroke-dasharray="1.5 1.2"/><text x="${120-x-9}" y="${y+h-3.5}" font-size="2.2" font-weight="bold" fill="#a3a5a7" text-anchor="middle">${hobCat_BOSCH_HOBS[model]?'BOSCH':''}</text>
  </g>`;
};
// Exact Haier hOn black glass surfaces. The published integration reports aggregate status, not zones.
const hobCat_HON_HOB=Object.freeze({haier_ha2mtsj68mc:"flex",haier_haidsj63mc:"three",candy_cis633scttwifi:"three_round"});
const hobCat_honHobModel=c=>Object.hasOwn(hobCat_HON_HOB,c?.model)?hobCat_HON_HOB[c.model]:null;
const hobCat_honHobView=c=>{const model=hobCat_honHobModel(c);if(!model)return "";return `<defs>${DEFS}<linearGradient id="ID-honhob" x2="1" y2="1"><stop stop-color="#363a3d"/><stop offset=".5" stop-color="#0b0e15"/><stop offset="1" stop-color="#242a30"/></linearGradient></defs><g class="hon-hob" data-model="${c.model}" data-layout="${model}" data-view="front" data-finish="black_glass" data-operation="unmapped" data-hot="unmapped"><rect x="4" y="19" width="112" height="99" rx="1" fill="url(#ID-honhob)"/><text x="60" y="24" fill="#a6acb3" font-size="3.4" text-anchor="middle">${model==="three_round"?"":"Haier"}</text><g stroke="#777e86" fill="none" stroke-width=".38" opacity=".65">${model==="flex"?`<path d="M15 27h39M66 27h39M15 98h39M66 98h39M25 36h4M76 36h4M25 54h4M76 54h4M25 72h4M76 72h4M25 90h4M76 90h4"/>`:model==="three_round"?`<circle cx="33" cy="44" r="16"/><circle cx="33" cy="84" r="16"/><circle cx="83" cy="65" r="25"/><path d="M33 44h1M33 84h1M83 65h1"/><text x="16" y="112" font-size="3" fill="#8b9197" stroke="none">Candy</text>`:`<path d="M14 42h14m1 0h4m1 0h14M14 83h14m1 0h4m1 0h14M56 64h23m1 0h4m1 0h23"/>`}${model==="three_round"?`<path d="M45 110h31" stroke-dasharray="2 1"/><path d="M60 103h1m6 0h1M37 110h1m4 0h1m36 0h1m4 0h1m4 0h1"/><circle cx="96" cy="110" r="1.2"/>`:`<path d="M25 106h18M25 110h18M72 106h18M72 110h18"/><circle cx="100" cy="110" r="1.4"/>`}</g><circle class="hon-kitchen-dot" cx="60" cy="126" r="2" fill="#787e84"/><text class="hon-hot" x="60" y="110" font-size="3" text-anchor="middle" fill="#ffb566" opacity="0">H</text></g>`;};
const hobCat_honFridgeBinary=(id,e,dc)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="binary_sensor"||e.attributes?.device_class!==dc?"unknown":e.state==="on"?"on":e.state==="off"?"off":"unknown";
// Exact Gaggenau UK Home Connect SKUs, each verified against its model-specific en-GB OEM specification.
// The finish is attached to the SKU, not a free colour that might never exist. Shared fronts are deliberate
// only where the specification photos have the same visible geometry.
const hobCat_GAG_MODELS = Object.fromEntries([
  ["CI262105", "hob", 200, "60", "black_glass", "", "flex"],
  ["CI262115", "hob", 200, "60", "steel_frame", "", "flex"],
  ["CI272103", "hob", 200, "70", "black_glass", "", "flex"],
  ["CI272113", "hob", 200, "70", "steel_frame", "", "flex"],
  ["CI282101", "hob", 200, "80", "black_glass", "", "circle"],
  ["CI283113", "hob", 200, "80", "steel_frame", "", "circle"],
  ["CI292102", "hob", 200, "90", "black_glass", "", "circle"],
  ["CI292112", "hob", 200, "90", "steel_frame", "", "circle"],
  ["CX482101", "hob", 400, "80", "black_glass", "", "full"],
  ["CX492101", "hob", 400, "90", "black_glass", "", "full"],
 ].map(([sku, kind, series, size, finish, hinge, layout]) =>
  ["gaggenau_" + sku.toLowerCase(), { sku, kind, series, size, finish, hinge, layout }]));
const hobCat_gagModel = (kind, c) => {
  const key = String(kind === "coffee_maker" ? c?.style : c?.model).toLowerCase();
  return Object.hasOwn(hobCat_GAG_MODELS, key) && hobCat_GAG_MODELS[key].kind === kind ? hobCat_GAG_MODELS[key] : null;
};
const hobCat_GAG_FIELDS = ["gaggenau_connectivity", "gaggenau_local_control", "gaggenau_door", "gaggenau_progress", "gaggenau_finish_time", "gaggenau_temperature", "gaggenau_target"];
const hobCat_gagFields = kind => hobCat_GAG_FIELDS.filter(k => k === "gaggenau_connectivity" ||
  (kind === "hob" ? k === "gaggenau_local_control" : ["gaggenau_progress", "gaggenau_finish_time"].includes(k) ||
  (["oven","dishwasher"].includes(kind) && k === "gaggenau_door") ||
  (kind === "oven" && ["gaggenau_temperature","gaggenau_target"].includes(k))));
const hobCat_gagDomains = k => ["gaggenau_connectivity","gaggenau_local_control"].includes(k) ? ["binary_sensor"] :
  k === "gaggenau_target" ? ["number","sensor"] : ["sensor"];
const hobCat_gagOptions = kind => Object.entries(hobCat_GAG_MODELS).filter(([, m]) => m.kind === kind).map(([value, m]) => ({
  value, label: "Gaggenau " + m.sku + " · " + m.series + " · " +
    ({anthracite:"Anthracite",metallic:"Metallic",silver:"Silver",steel:"Stainless steel-backed glass",steel_frame:"Stainless frame",black_glass:"Black glass",panel:"Integrated (cabinet panel)"})[m.finish] +
    (m.hinge ? " · " + m.hinge + " hinge" : kind === "hob" ? " · " + m.size + " cm" : "")
}));
const hobCat_gagConfig = (kind, c) => {
  const fields = hobCat_gagFields(kind);
  const keep = ["type","model","style","name","labels","state_labels","icons","language","entity",...fields,
    "layout","transparent","illustration_size","illustration_only","illustration_background","illustration_transparent","illustration_position","tiles_position",
    "tile_background","tile_color","tile_transparent","tile_order","tile_sort","tile_size","title_size","title_bold","title_layout",
    "text_color","label_color","show_tiles","show_state","animations","color","vertical_align","grid_options"];
  const cfg = Object.fromEntries(keep.filter(k => k in c).map(k => [k,c[k]]));
  if (kind === "hob") delete cfg.entity;
  for (const k of ["entity",...fields]) {
    const id = cfg[k];
    if (typeof id !== "string" || !hobCat_gagDomains(k).some(d=>new RegExp("^"+d+"\\.[a-z0-9_]+$").test(id))) delete cfg[k];
  }
  return cfg;
};

const hobCat_gagDefs = m => {
  const pal = ({
    anthracite: ["#11161a","#4e565d","#20272c"], metallic:["#5b6368","#c2c6c8","#737b7f"],
    silver:["#abb0b3","#f1f3f3","#b8bec1"], steel:["#70777d","#e9ecec","#9ca3a6"],
    black_glass:["#191e24","#393d43","#080d13"], steel_frame:["#191e24","#373d43","#070b12"],
    panel:["#a1a6a9","#e1e2de","#aab0b3"],
  })[m.finish];
  return `<defs>${DEFS}
  <linearGradient id="ID-gg-sur" x2="1" y2=".12"><stop stop-color="${pal[0]}"/><stop offset=".16" stop-color="${pal[1]}"/><stop offset=".67" stop-color="${pal[1]}"/><stop offset="1" stop-color="${pal[2]}"/></linearGradient>
  <linearGradient id="ID-gg-steel"><stop stop-color="#5b6268"/><stop offset=".12" stop-color="#eef0ee"/><stop offset=".45" stop-color="#a9b0b4"/><stop offset=".78" stop-color="#edf0f0"/><stop offset="1" stop-color="#60686d"/></linearGradient>
  <linearGradient id="ID-gg-glass" x2=".9" y2="1"><stop stop-color="#13171c"/><stop offset=".5" stop-color="#262d34"/><stop offset=".51" stop-color="#393f45"/><stop offset="1" stop-color="#11181c"/></linearGradient>
  <linearGradient id="ID-gg-steam" x2="1" y2=".2"><stop stop-color="#636d72"/><stop offset=".45" stop-color="#aeb6ba"/><stop offset="1" stop-color="#515c65"/></linearGradient>
  <linearGradient id="ID-gg-dark" x2="0" y2="1"><stop stop-color="#343a3f"/><stop offset="1" stop-color="#14171a"/></linearGradient>
  <radialGradient id="ID-gg-knob"><stop stop-color="#f3f5f5"/><stop offset=".7" stop-color="#b4b9bc"/><stop offset=".84" stop-color="#f0f1ef"/><stop offset="1" stop-color="#62686d"/></radialGradient>
  </defs>`;
};
const hobCat_gagHob = m => {
  const w=110, h=Number(m.size)===60?88:Number(m.size)===70?78:Number(m.size)===80?68:62, x=5, y=(126-h)/2, frame=m.finish==="steel_frame", bottom=y+h, full=m.layout==="full";
  // Near-front plan shows the glass layout and a separate thin front edge; no live zone highlights.
  const zones = full ? `<path d="M17 ${y+13}h86M17 ${bottom-13}h86" stroke="#383e43" opacity=".65" fill="none" stroke-width=".6"/>` :
  m.layout==="circle" ? (m.size==="90" ? `<circle cx="60" cy="${y+h*.43}" r="${h*.31}" fill="none" stroke="#626b70" stroke-opacity=".36" stroke-width=".55"/><path d="M15 ${y+12}h18m-18 ${h-30}h18M87 ${y+12}h18m-18 ${h-30}h18" stroke="#596068" stroke-opacity=".5" stroke-width=".65"/>` :
      m.sku==="CI282101" ? `<path d="M15 ${y+12}h30v${h-24}H15" stroke="#596268" fill="none" stroke-width=".6"/><circle cx="75" cy="${y+22}" r="19" fill="none" stroke="#697078" stroke-width=".55"/><circle cx="98" cy="${bottom-19}" r="9" fill="none" stroke="#697078" stroke-width=".55"/>` :
      `<circle cx="29" cy="${y+17}" r="12" fill="none" stroke="#596068" stroke-width=".55"/><circle cx="29" cy="${bottom-18}" r="14" fill="none" stroke="#596068" stroke-width=".55"/><circle cx="64" cy="${y+30}" r="20" fill="none" stroke="#596068" stroke-width=".55"/>`) :
  `<path d="M13 ${y+12}h34m-34 ${h-24}h34M73 ${y+12}h34m-34 ${h-24}h34M13 ${y+h/2}h34m26 0h34" stroke="#5b626b" stroke-opacity=".5" stroke-width=".6"/>`;
  return `${hobCat_gagDefs(m)}<g class="gaggenau-front gg-hob" data-gg-sku="${m.sku}" data-gg-finish="${m.finish}" data-gg-size="${m.size}">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4" fill="${frame?"url(#ID-gg-steel)":"#11161b"}" stroke="#747d82" stroke-width=".55"/>
    <rect x="${x+(frame?3:1)}" y="${y+(frame?3:1)}" width="${w-(frame?6:2)}" height="${h-(frame?6:2)}" rx=".7" fill="url(#ID-gg-glass)"/>
    ${zones}
    ${full?`<rect x="46" y="${bottom-13}" width="28" height="10" rx="1" fill="#11171b" stroke="#545b60" stroke-width=".5"/>`:`<circle cx="60" cy="${bottom-9.4}" r="4.5" fill="url(#ID-gg-knob)" stroke="#525c64" stroke-width=".55"/><path d="M22 ${bottom-7}h26m24 0h26" stroke="#737d83" stroke-width=".5" stroke-dasharray="1 2"/>`}
    <path d="M${x+2} ${bottom}h${w-4}v3H${x+2}z" fill="${frame?"url(#ID-gg-steel)":"#20262b"}" stroke="#49545d" stroke-width=".4"/>
    <path class="gg-phase" d="M25 ${bottom+9}h70"/>
  </g>`;
};
const nativeHob=c=>!!(localControlHob(c?.model)||Object.hasOwn(hobCat_BOSCH_HOBS,c?.model)||hobCat_honHobModel(c)||hobCat_gagModel("hob",c));
const nativeHobConfig=c=>{if(!nativeHob(c))return c;const n=hobCat_gagModel("hob",c)?hobCat_gagConfig("hob",c):{...c};n.tap_action={action:"none"};n.hold_action={action:"none"};n.double_tap_action={action:"none"};n.extra_controls=[];n.extra_tiles=Array.isArray(n.extra_tiles)?n.extra_tiles.map(x=>typeof x==="string"?{entity:x,dropdown:false}:{...x,dropdown:false}):n.extra_tiles;n.view="top";return n;};
const categoryHobBase=SVG.hob;
SVG.hob=c=>Object.hasOwn(hobCat_BOSCH_HOBS,c?.model)||c?.view==="top"&&!nativeHob(c)?hobCat_hobTop(c.model):hobCat_honHobView(c)||(hobCat_gagModel("hob",c)?hobCat_gagHob(hobCat_gagModel("hob",c)):categoryHobBase(c));
