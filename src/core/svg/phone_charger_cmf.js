// Original front silhouettes for UK factory CMF phones. Body/display geometry follows manufacturer
// specs; button/centre camera positions and approximate visible casing/rail colours follow OEM front
// and edge photographs. The display is a symbolic Companion battery diagram, not live screen data.
const CMF_MODELS=Object.fromEntries([
  ["1","1",77,164,6.67,1080,2400,8.5,false,[["black","#303134"],["light_green","#b4c4b6"],["orange","#eb542c"]]],
  ["2_pro","2 Pro",78,164,6.77,1080,2392,8.1,true,[["black","#34353a"],["light_green","#b5caba"],["orange","#e94c29"],["white","#dbd9d3"]]]
].flatMap(([id,name,w,h,diag,sw,sh,round,essential,finishes])=>finishes.map(([finish,color])=>[
  "cmf_phone_"+id+"_"+finish,{id,name:"CMF Phone "+name,w,h,diag:diag*25.4,sw,sh,round,essential,finish,color,label:"CMF Phone "+name+" — "+finish.replace(/_/g," ").replace(/\b\w/g,x=>x.toUpperCase())}
])));
const cmfModel=c=>Object.hasOwn(CMF_MODELS,c?.model)?CMF_MODELS[c.model]:null;
const cmfFront=p=>{
 const w=p.w*.69,h=p.h*.69,x=60-w/2,y=70-h/2,r=p.round*.69;
 const d=Math.hypot(p.sw,p.sh),sw=p.diag*p.sw/d*.69,sh=p.diag*p.sh/d*.69;
 const sx=60-sw/2,sy=y+(h-sh)/2-(p.id==="1"?.65:.25),sr=Math.max(2.2,r-(w-sw)/2);
 const cy=sy+(p.id==="1"?3.35:3.1),btn=(xx,yy,hh,cls)=>`<rect class="${cls}" x="${xx}" y="${y+h*yy}" width=".85" height="${h*hh}" rx=".25" fill="${p.color}" stroke="#23262b" stroke-width=".18"/>`;
 return `<defs>
 <linearGradient id="ID-cmf-rail" x1="0" x2="1"><stop stop-color="#20232a"/><stop offset=".07" stop-color="${p.color}"/><stop offset=".21" stop-color="${p.color}"/><stop offset=".79" stop-color="${p.color}"/><stop offset=".94" stop-color="${p.color}"/><stop offset="1" stop-color="#20232a"/></linearGradient>
 <linearGradient id="ID-cmf-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#30394a"/><stop offset=".38" stop-color="#1b2534"/><stop offset="1" stop-color="#090d14"/></linearGradient>
 <linearGradient id="ID-cmf-glint" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".105"/><stop offset=".36" stop-color="#fff" stop-opacity=".018"/><stop offset=".54" stop-color="#fff" stop-opacity="0"/></linearGradient>
 </defs><g class="iph-native cmf-native" data-profile="${p.id}" data-finish="${p.finish}" data-camera="centre" data-view="front" data-body-width="${p.w}" data-body-height="${p.h}">
 ${p.essential?btn(x-.55,.342,.139,"cmf-volume"):btn(x-.55,.342,.057,"cmf-volume")+btn(x-.55,.420,.057,"cmf-volume")}
 ${btn(x+w-.15,p.essential?.371:.406,.077,"cmf-power")}${p.essential?btn(x+w-.15,.512,.062,"cmf-essential"):""}
 <rect class="cmf-body" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="${p.color}" stroke-width=".45" fill="${p.color}"/>
 <rect x="${x+.22}" y="${y+.22}" width="${w-.44}" height="${h-.44}" rx="${r-.2}" fill="url(#ID-cmf-rail)" stroke="#fff" stroke-opacity=".21" stroke-width=".18"/>
 <rect x="${x+.65}" y="${y+.65}" width="${w-1.3}" height="${h-1.3}" rx="${r-.65}" fill="#05070a"/>
 <rect class="cmf-display" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#ID-cmf-glass)" stroke="#273243" stroke-width=".18"/>
 <circle class="cmf-camera" cx="60" cy="${cy}" r="${p.id==="1"?1.35:1.43}" fill="#020407" stroke="${p.id==="1"?"#a2a2a1":"#161c26"}" stroke-width=".24"/>
 <circle cx="60" cy="${cy}" r=".55" fill="#22334a"/><circle cx="59.83" cy="${cy-.18}" r=".18" fill="#71839d"/>
 <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#ID-cmf-glint)" pointer-events="none"/>
 <g class="iph-telemetry">
 <rect x="43" y="61" width="32" height="14" rx="3" fill="#0b111a" stroke="#afbeca" stroke-width="1.3"/><rect x="76" y="65.5" width="2.5" height="5" rx="1" fill="#afbeca"/>
 <rect class="iph-meter" x="45" y="63" width="0" height="10" rx="1.6" fill="#43c07a"/>
 <path class="iph-charge" d="M61 45l-5 8h4l-1 5 6-9h-4z" fill="#65e8a0"/>
 <text class="iph-pct" x="60" y="88" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="600" fill="#e8eef3">—</text>
 </g></g>`;
};
const CMF_PREV=SVG.phone_charger;
SVG.phone_charger=c=>cmfModel(c)?cmfFront(cmfModel(c)):CMF_PREV(c);
