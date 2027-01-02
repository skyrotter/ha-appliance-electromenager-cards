// Bosch GSN36VWDGG exact UK connected upright white freezer, right-hinged
// reversible door and five empty illustrated internal drawers (OEM specs).
const BOSCH_FREEZER_MODEL="bosch_gsn36vwdgg";
const boschFreezerFront=()=>`<defs>${DEFS}<linearGradient id="ID-bfz-white" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dadde1"/><stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#d3d6d8"/></linearGradient></defs>
<g class="bosch-freezer" data-model="${BOSCH_FREEZER_MODEL}" data-view="front" role="img" aria-label="Bosch GSN36VWDGG straight-on front"><ellipse cx="60" cy="131" rx="24" ry="3" fill="url(#ID-shadow)"/><rect x="41" y="10" width="38" height="119" rx=".9" fill="#a9b2b9" stroke="#959ba0" stroke-width=".7"/><rect x="43" y="12" width="34" height="115" rx="1.1" fill="#d8e5ed"/>
<g fill="#e7eef3" stroke="#a4b1bd" stroke-width=".55">${Array.from({length:5},(_,i)=>`<rect x="44.5" y="${23+i*19.5}" width="31" height="17.5" rx="1"/><path d="M50 ${26+i*19.5}H70" stroke="#a5afb9" stroke-width="1.2"/>`).join('')}</g>
<g class="bfz-door"><rect x="41" y="10" width="38" height="119" rx=".8" fill="url(#ID-bfz-white)" stroke="#a4a9ad" stroke-width=".55"/><rect x="42.8" y="54" width="1.65" height="25" rx=".7" fill="url(#ID-inox)"/><text x="73.6" y="17" fill="#8d9195" font-size="2.4" font-weight="bold" text-anchor="middle">BOSCH</text></g>
<g class="bfz-cool" aria-hidden="true"><circle cx="86" cy="117" r="3.4" fill="none" stroke="#58a4dd" stroke-width=".95" stroke-dasharray="2 1.4"/></g></g>`;
SVG.drawer_freezer = (c) => c?.model===BOSCH_FREEZER_MODEL?boschFreezerFront():`
<defs>${DEFS}
<linearGradient id="ID-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfeaf3"/></linearGradient></defs>
<ellipse cx="60" cy="134" rx="40" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="26" y="4" width="68" height="126" rx="6" fill="#9aa2ab"/>
<rect x="29" y="7" width="62" height="118" rx="3" fill="url(#ID-in)"/>
<rect class="flight" x="29" y="7" width="62" height="118" fill="#fffbe6" opacity="0"/>
<path d="M33 12h54" stroke="#b9c8d6" stroke-width="1.2"/><path d="M37 9.5h46" stroke="#cfdbe5" stroke-width="2" stroke-dasharray="2 1.5"/>
<g class="drawer d1"><rect x="31" y="16" width="58" height="24" rx="2.5" fill="#e9f5ff" opacity=".9" stroke="#9fc3db" stroke-width=".6"/>
  <rect x="35" y="23" width="12" height="13" rx="2" fill="#e5484d"/><rect x="49" y="26" width="14" height="10" rx="2" fill="#3e8ed0"/><rect x="65" y="22" width="18" height="14" rx="3" fill="#f2c94c"/>
  <rect x="31" y="16" width="58" height="5" rx="2" fill="#cfe6f5" opacity=".9"/><rect x="50" y="17.3" width="20" height="2" rx="1" fill="#9fc3db"/></g>
<g class="drawer d2 pull"><rect x="31" y="43" width="58" height="26" rx="2.5" fill="#e9f5ff" opacity=".92" stroke="#9fc3db" stroke-width=".6"/>
  <path d="M35 66l3-14h12l3 14z" fill="#9fd356"/><rect x="55" y="54" width="14" height="12" rx="2" fill="#ffffff" stroke="#c9d3dc" stroke-width=".5"/><circle cx="77" cy="61" r="5" fill="#ff8f3d"/>
  <rect x="31" y="43" width="58" height="5" rx="2" fill="#cfe6f5" opacity=".95"/><rect x="50" y="44.3" width="20" height="2" rx="1" fill="#9fc3db"/></g>
<g class="drawer d3"><rect x="31" y="72" width="58" height="24" rx="2.5" fill="#e9f5ff" opacity=".9" stroke="#9fc3db" stroke-width=".6"/>
  <rect x="35" y="80" width="20" height="12" rx="2" fill="#c4c9cf"/><rect x="58" y="78" width="10" height="14" rx="2" fill="#e5484d" opacity=".85"/><rect x="71" y="81" width="14" height="11" rx="2" fill="#8a5a2b" opacity=".8"/>
  <rect x="31" y="72" width="58" height="5" rx="2" fill="#cfe6f5" opacity=".9"/><rect x="50" y="73.3" width="20" height="2" rx="1" fill="#9fc3db"/></g>
<g class="drawer d4"><rect x="31" y="99" width="58" height="23" rx="2.5" fill="#e9f5ff" opacity=".9" stroke="#9fc3db" stroke-width=".6"/>
  <rect x="35" y="107" width="16" height="11" rx="2" fill="#3e8ed0" opacity=".85"/><rect x="54" y="105" width="30" height="13" rx="3" fill="#f6f7f9" stroke="#c9d3dc" stroke-width=".5"/>
  <rect x="31" y="99" width="58" height="5" rx="2" fill="#cfe6f5" opacity=".9"/><rect x="50" y="100.3" width="20" height="2" rx="1" fill="#9fc3db"/></g>
<g class="drawer-mist"><circle cx="44" cy="74" r="2"/><circle cx="60" cy="76" r="2.4"/><circle cx="76" cy="74" r="1.8"/></g>
<g class="dz-door">
  <rect x="26" y="4" width="68" height="126" rx="6" fill="url(#ID-body)" stroke="#bfc6ce" stroke-width=".7"/>
  <rect x="84" y="20" width="3.4" height="46" rx="1.7" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  <rect x="35" y="12" width="28" height="12" rx="2" fill="#0c1720" stroke="#7d868f" stroke-width=".5"/>
  <text class="lcd fr-temp" x="51.5" y="20.8" text-anchor="middle">--°</text>
  <g class="flake"><path d="M39.5 15v6M36.9 16.5l5.2 3M36.9 19.5l5.2-3" stroke-width=".8" stroke-linecap="round"/></g>
  <circle class="led l1" cx="38" cy="28" r="1.2"/><circle class="led l2" cx="43" cy="28" r="1.2"/>
  <rect x="26" y="122" width="68" height="8" rx="3" fill="#e2e6ea"/><path d="M34 125h52M34 127h52" stroke="#aab1b9" stroke-width=".6"/>
  <path d="M30 8v112" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>
</g>
<g class="mist"><circle cx="40" cy="132" r="1.1"/><circle cx="52" cy="133" r=".9"/><circle cx="66" cy="132" r="1.2"/><circle cx="79" cy="133" r=".9"/></g>`;

const SIEMENS_FREEZERS = {
  siemens_gs36nvicgg: ["GS36NVICGG","drawer_freezer","upright","inox",1862,595],
  siemens_gs36naxcg: ["GS36NAXCG","drawer_freezer","upright","dark",1862,595],
  siemens_gi81nhne0g: ["GI81NHNE0G","drawer_freezer","integrated_freezer","cabinet",1772,558],
};
const siemensFreezerModel=(c,kind)=>Object.hasOwn(SIEMENS_FREEZERS,c?.model)&&(!kind||SIEMENS_FREEZERS[c.model][1]===kind)?SIEMENS_FREEZERS[c.model]:null;
const siemensFreezerFront=(c,kind)=>{
  const [sku,,shape,finish,hh,ww]=siemensFreezerModel(c,kind),h=126,w=+(h*ww/hh).toFixed(2),x=60-w/2,y=5,right=x+w,mid=60;
  const cabin=finish==="cabinet",multi=["four","dispenser","beverage"].includes(shape),freezer=kind==="drawer_freezer",combi=shape==="combi";
  const surface=cabin?({white:"cabinet",black:"dark",inox:"inox"}[c.finish]||"cabinet"):finish;
  const panel=(xx,yy,pw,ph)=>`<rect x="${xx}" y="${yy}" width="${pw}" height="${ph}" rx="${cabin?.5:.8}" fill="url(#ID-sc-${surface})" stroke="#33383d" stroke-width=".32"/><path d="M${xx+.7} ${yy+1}v${ph-2}" stroke="#fff" stroke-opacity=".13" stroke-width=".45"/>`;
  const recess=(xx,yy,pw,ph)=>`<rect x="${xx}" y="${yy}" width="${pw}" height="${ph}" rx=".7" fill="#15191d"/>`;
  const brand=(xx,yy)=>`<text x="${xx}" y="${yy}" font-size="2.2" font-weight="700" letter-spacing=".09" fill="${surface==="inox"?"#f8fafb":"#d0d3d5"}" text-anchor="middle">SIEMENS</text>`;
  const handle=(xx,yy,ph)=>`<rect x="${xx}" y="${yy}" width="1.9" height="${ph}" rx=".6" fill="url(#ID-sc-inox)" stroke="#7c8187" stroke-width=".25"/><path d="M${xx+.4} ${yy+.5}v${ph-1}" stroke="#fff" stroke-opacity=".55" stroke-width=".4"/>`;
  const interior=(xx,yy,pw,ph,fz,rows)=>`<rect x="${xx}" y="${yy}" width="${pw}" height="${ph}" rx="1" fill="url(#ID-sc-internal)" stroke="#b1b7bc" stroke-width=".55"/>`+Array.from({length:rows},(_,i)=>{
    const step=(ph-5)/rows,top=yy+3+i*step;
    return fz||i>=rows-2?`<rect x="${xx+2}" y="${top}" width="${pw-4}" height="${step-1}" rx=".6" fill="#c9d4dd" fill-opacity=".8" stroke="#9eaeb9" stroke-width=".5"/><path d="M${xx+3} ${top+2}h${pw-6}" stroke="#e8edf0" stroke-width=".6"/>`:`<path d="M${xx+2} ${top+step-1}h${pw-4}" stroke="#9eafb9" stroke-width=".7"/>`;
  }).join("");
  const door=(cls,xx,yy,pw,ph,left,mark,bar)=>`<g class="sc-door ${cls}" style="transform-origin:${left?xx:xx+pw}px 0">${panel(xx,yy,pw,ph)}${mark?brand(xx+pw/2,yy+15):""}${bar?handle(left?xx+pw-3.3:xx+1.3,yy+ph*.31,ph*.35):""}</g>`;
  let body="";
  if(multi){
    const half=w/2-.7,cut=shape==="beverage"?61:71;
    body+=panel(x,y,half,cut)+panel(mid+.7,y,half,cut)+recess(mid-2,y,4,cut*.8);
    if(shape==="beverage"){
      body+=recess(mid+.7,y+8,2.7,38)+`<path d="M${mid+1.5} ${y+40}h1" stroke="#626b71" stroke-width=".2"/>`;
      body+=panel(x,y+cut+1,w,18)+recess(x+6,y+cut+7,w-12,7)+`<rect x="${x+7}" y="${y+cut+7.5}" width="${w-14}" height="6" rx=".5" fill="#41474b"/><path d="M${x+7} ${y+cut+3}h${w-14}" stroke="#b5c0c6" stroke-width="1.3"/>`+panel(x,y+cut+20,w,h-cut-20)+recess(x+1,y+cut+20,w-2,1.8);
    }else{
      body+=panel(x,y+cut+1,half,h-cut-1)+panel(mid+.7,y+cut+1,half,h-cut-1);
      body+=brand(right-w/4,y+9);
      if(shape==="dispenser")body+=`<rect x="${x+6}" y="${y+24}" width="${w*.22}" height="27" rx=".6" fill="#34393c"/><rect x="${x+7}" y="${y+28}" width="${w*.22-2}" height="21" rx=".4" fill="#181b1d"/><rect x="${x+9}" y="${y+30}" width="${w*.22-6}" height="4" fill="#41464a"/>`;
    }
    // Aggregate compartment reports never imply which physical door opened.
    body+=`<rect class="sc-aggregate sc-aggregate-main" x="${x-1}" y="${y-1}" width="${w+2}" height="${cut+2}" rx="1.8" fill="none"/><rect class="sc-aggregate sc-aggregate-free" x="${x-1}" y="${y+cut+(shape==="beverage"?19:0)}" width="${w+2}" height="${h-cut-(shape==="beverage"?18:0)+1}" rx="1.8" fill="none"/>`;
  }else if(combi){
    const cut=88;
    body+=interior(x+1,y+1,w-2,cut-2,false,6)+interior(x+1,y+cut+2,w-2,h-cut-3,true,3)+door("sc-main",x,y,w,cut,false,false,false)+door("sc-free",x,y+cut+1,w,h-cut-1,false,false,false);
  }else{
    const hingeLeft=shape==="larder"||shape==="integrated_freezer";
    body+=interior(x+1,y+1,w-2,h-2,freezer,freezer?7:6)+door("sc-main",x,y,w,h,hingeLeft,!cabin,!cabin);
  }
  return `<defs>${DEFS}<linearGradient id="ID-sc-inox" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#969da3"/><stop offset=".23" stop-color="#d1d4d6"/><stop offset=".66" stop-color="#b9bec1"/><stop offset="1" stop-color="#8f959a"/></linearGradient><linearGradient id="ID-sc-dark" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#34383b"/><stop offset=".45" stop-color="#535659"/><stop offset="1" stop-color="#3b3e40"/></linearGradient><linearGradient id="ID-sc-glass" x1="0" y1="0" x2="1" y2=".2"><stop stop-color="#11171d"/><stop offset=".55" stop-color="#151d22"/><stop offset=".62" stop-color="#374047"/><stop offset=".72" stop-color="#161b20"/><stop offset="1" stop-color="#090e13"/></linearGradient><linearGradient id="ID-sc-cabinet" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#e1e0dc"/><stop offset=".52" stop-color="#f1f0ed"/><stop offset="1" stop-color="#dbdad5"/></linearGradient><linearGradient id="ID-sc-internal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f6f8f9"/><stop offset="1" stop-color="#d9e1e7"/></linearGradient></defs><g class="sc-portrait" data-model="${sku}" data-view="front" data-shape="${shape}" data-finish="${finish}" data-panel="${surface}"><ellipse cx="60" cy="135" rx="${w*.68}" ry="3.5" fill="url(#ID-shadow)"/><rect x="${x-.5}" y="${y}" width="${w+1}" height="${h}" rx=".7" fill="#34393c"/>${body}<rect x="${x+1}" y="${y+h-.25}" width="${w-2}" height="1.5" rx=".4" fill="#23272a"/><g class="sc-cooling-cue" transform="translate(${right+7} 17)"><path d="M0 -3v6M-2.6 -1.5l5.2 3M-2.6 1.5l5.2 -3" stroke="var(--ac-cold)" stroke-width="1.1" stroke-linecap="round"/></g></g>`;
};
