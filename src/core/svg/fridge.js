// Exact OEM UK connected cooling appliance front elevations. All exterior
// panels are opaque and interiors intentionally contain no claimed groceries.
const BOSCH_FRIDGES = Object.freeze({
  bosch_kbn96nse1g:["KBN96NSE1G",1935,691,"cabinet","cabinet",false],
  bosch_kfd96apeag:["KFD96APEAG",1830,905,"four","steel",true],
  bosch_kfi96apea:["KFI96APEA",1830,905,"four","steel",true],
  bosch_kfn96apeag:["KFN96APEAG",1830,905,"four","steel",false],
  bosch_kgn36vldkg:["KGN36VLDKG",1862,595,"combi","steel",false],
  bosch_kgn36vwdkg:["KGN36VWDKG",1862,595,"combi","white",false],
  bosch_kgn39nlekg:["KGN39NLEKG",2032,595,"combi","steel",false],
  bosch_kgn39nwekg:["KGN39NWEKG",2032,595,"combi","white",false],
  bosch_kgn39vlckg:["KGN39VLCKG",2032,595,"combi","steel",false],
  bosch_kgn39vldkg:["KGN39VLDKG",2032,595,"combi","steel",false],
  bosch_kgn39vwdkg:["KGN39VWDKG",2032,595,"combi","white",false],
  bosch_ksn36vldgg:["KSN36VLDGG",1862,595,"single","steel",false],
  bosch_ksn36vwdgg:["KSN36VWDGG",1862,595,"single","white",false],
});
function boschFridgeFront(model){
 const [sku,mm,wm,shape,finish,disp]=BOSCH_FRIDGES[model],h=118,w=h*wm/mm,x=60-w/2,y=10,b=y+h,topH=shape==='single'?h:shape==='four'?h*.56:shape==='cabinet'?h*.68:h*.59,m=y+topH;
 const steel=finish==='steel',shade=steel?'url(#ID-brf-steel)':finish==='white'?'url(#ID-brf-white)':'url(#ID-brf-cabinet)',edge=steel?'#6f7378':'#a4a9ad';
 const interior=(xx,yy,ww,hh)=>`<g><rect x="${xx}" y="${yy}" width="${ww}" height="${hh}" rx="1.2" fill="#dce5ea" stroke="#89949c" stroke-width=".65"/>${[.31,.60,.84].map(z=>`<path d="M${xx+2} ${yy+hh*z}H${xx+ww-2}" stroke="#a4b2bf" stroke-width="1"/>`).join('')}</g>`;
 const panel=(cls,xx,yy,ww,hh,hinge,extra='')=>`<g class="brf-panel ${cls}" style="--brf-hinge:${hinge}px"><rect x="${xx}" y="${yy}" width="${ww}" height="${hh}" rx=".65" fill="${shade}" stroke="${edge}" stroke-width=".48"/>${extra}</g>`;
 return `<defs>${DEFS}<linearGradient id="ID-brf-steel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#95999c"/><stop offset=".42" stop-color="#d7d9d9"/><stop offset=".75" stop-color="#b8baba"/><stop offset="1" stop-color="#818589"/></linearGradient><linearGradient id="ID-brf-white" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e2e4e6"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#d7d9dc"/></linearGradient><linearGradient id="ID-brf-cabinet" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#edefee"/><stop offset="1" stop-color="#d6dadc"/></linearGradient></defs>
 <g class="bosch-fridge" data-model="${model}" data-shape="${shape}" role="img" aria-label="Bosch ${sku} straight-on front">
 <ellipse cx="60" cy="${b+2}" rx="${w*.54}" ry="3.2" fill="url(#ID-shadow)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="#565d64" stroke="${edge}" stroke-width=".7"/>
 ${shape==='four'?`${interior(x+1,y+1,w/2-2,topH-2)}${interior(61,y+1,w/2-2,topH-2)}${interior(x+1,m+1,w-2,h-topH-2)}
 ${panel('brf-upper-left',x,y,w/2-.5,topH-.5,x,`<rect x="57.9" y="${y+9}" width="1.8" height="${topH-19}" rx=".7" fill="#272a2e"/>${disp?`<rect x="${x+5}" y="${y+19}" width="${w*.2}" height="${topH*.30}" rx=".8" fill="#252a30" stroke="#646970" stroke-width=".6"/><rect x="${x+8}" y="${y+24}" width="${w*.11}" height="${topH*.17}" rx=".6" fill="#171a1f"/><path d="M${x+7} ${y+24}h${w*.13}" stroke="#c4c8cb" stroke-width=".6"/>`:''}`)}
 ${panel('brf-upper-right',60.5,y,w/2-.5,topH-.5,x+w,`<rect x="60.8" y="${y+9}" width="1.8" height="${topH-19}" rx=".7" fill="#272a2e"/>`)}
 ${panel('brf-freezer-left',x,m+.5,w/2-.5,h-topH-.5,x,`<path d="M${x+4} ${m+2.8}H59" stroke="#24272b" stroke-width="1.6"/>`)}${panel('brf-freezer-right',60.5,m+.5,w/2-.5,h-topH-.5,x+w,`<path d="M61 ${m+2.8}H${x+w-4}" stroke="#24272b" stroke-width="1.6"/>`)}`:`${interior(x+1,y+1,w-2,topH-2)}${shape!=='single'?interior(x+1,m+1,w-2,h-topH-2):''}${panel('brf-main',x,y,w,topH-(shape==='single'?0:.45),x,shape==='single'?`<rect x="${x+w-3.2}" y="${y+43}" width="1.7" height="25" rx=".7" fill="url(#ID-brf-steel)"/>`:'')}${shape==='single'?'':panel('brf-freezer',x,m+.45,w,h-topH-.45,x,`<path d="M${x+1.5} ${m+1}H${x+w-1.5}" stroke="#777b80" stroke-width=".8"/>`)}`}
 ${shape==='cabinet'?'':`<text x="${x+w-5}" y="${y+6}" text-anchor="middle" fill="${steel?'#e9e9e8':'#9a9da1'}" font-size="2.4" font-weight="bold">BOSCH</text>`}
 <g class="brf-open-symbol" aria-hidden="true"><path d="M${x+w+4} ${y+12}q7 7 0 14" fill="none" stroke="#e18f55" stroke-width="1" stroke-dasharray="2 1.4"/></g><g class="brf-cool-symbol" aria-hidden="true"><circle cx="${x+w+7}" cy="${b-12}" r="3.3" fill="none" stroke="#5ba8de" stroke-width=".9" stroke-dasharray="2 1.4"/></g>
 </g>`;
}

/* style de réfrigérateur : congélateur en haut (défaut), en bas (tiroirs ou porte), French door, 4 portes, américain, une porte (sans congélateur) */
const fridgeStyle = (c) => ({ top: "top", haut: "top", bottom: "bottom", bas: "bottom", combi: "bottom", french: "french", french_door: "french", bottom_door: "bottom_door", "bottom-door": "bottom_door", combi_door: "bottom_door", combi_porte: "bottom_door", combi_clean: "combi_clean", "combi-clean": "combi_clean", clean: "combi_clean", modern: "combi_clean", four_door: "four_door", "4_door": "four_door", "4-door": "four_door", cross_door: "four_door", american: "american", americain: "american", side_by_side: "american", us: "american", single: "single", one_door: "single", "one-door": "single", une_porte: "single", "1_door": "single", larder: "single", tall: "single" }[String(c?.style || "top").toLowerCase()] || "top");

// contenu du compartiment frigo (bouteilles, pots, fruits, bac à légumes), dessiné dans la zone x, y, w, h
const fridgeFood = (x, y, w, h) => {
  const s1 = y + h * 0.33, s2 = y + h * 0.64, cx = x + w / 2;
  return `
<path d="M${x + 2} ${s1}h${w - 4}M${x + 2} ${s2}h${w - 4}" stroke="#b9c8d6" stroke-width="1.1"/>
<rect x="${x + 7}" y="${s1 - 14}" width="6" height="14" rx="1.5" fill="#3fbf7f"/><rect x="${x + 15}" y="${s1 - 10}" width="8" height="10" rx="2" fill="#f2c94c"/>
<rect x="${cx - 3}" y="${s1 - 8}" width="12" height="8" rx="2" fill="#e5484d"/><rect x="${x + w - 15}" y="${s1 - 12}" width="5" height="12" rx="1.5" fill="#3e8ed0"/>
<rect x="${x + 9}" y="${s2 - 10}" width="14" height="10" rx="2" fill="#ffffff" stroke="#c9d3dc" stroke-width=".6"/><circle cx="${cx + 4}" cy="${s2 - 5}" r="5" fill="#ff8f3d"/><circle cx="${cx + 14}" cy="${s2 - 4}" r="4" fill="#9fd356"/>
<rect x="${x + 3}" y="${s2 + 6}" width="${w - 6}" height="${y + h - s2 - 9}" rx="2" fill="#e3eef7" stroke="#b9c8d6" stroke-width=".6"/>`;
};
// tiroir de congélateur (façade inox + poignée horizontale)
const fzDrawer = (x, y, w, h, cls) => `
<g class="${cls}">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="${x + w * 0.25}" y="${y + 3.5}" width="${w * 0.5}" height="3.2" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  <path d="M${x + 4} ${y + h - 2}h${w - 8}" stroke="#fff" stroke-opacity=".45" stroke-width="1"/>
</g>`;
// intérieur de congélateur à porte battante : clayettes givrées et bacs, dessiné dans la zone x, y, w, h
const fzInside = (x, y, w, h) => `
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#ID-frost)"/>
<path d="M${x + 2} ${y + h * 0.36}h${w - 4}M${x + 2} ${y + h * 0.68}h${w - 4}" stroke="#a9cbe2" stroke-width="1"/>
<rect x="${x + 5}" y="${y + h * 0.36 - 9}" width="${w * 0.4}" height="9" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/><rect x="${x + w * 0.55}" y="${y + h * 0.36 - 7}" width="${w * 0.33}" height="7" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/>
<rect x="${x + 5}" y="${y + h * 0.68 - 9}" width="${w * 0.5}" height="9" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/>`;
// afficheur température + flocon
const fridgeLcd = (x, y) => `
<rect x="${x}" y="${y}" width="30" height="14" rx="2" fill="#0c1720" stroke="#7d868f" stroke-width=".6"/>
<g class="flake"><path d="M${x + 5.5} ${y + 4}v6M${x + 2.9} ${y + 5.5}l5.2 3M${x + 2.9} ${y + 8.5}l5.2-3" stroke="#38d9ff" stroke-width=".8" stroke-linecap="round"/></g>
<text class="lcd fr-temp" x="${x + 19.5}" y="${y + 10.8}" text-anchor="middle" fill="#38d9ff" font-size="11.5" font-weight="800">--°</text>
<text class="fr-ftemp" x="${x + 19.5}" y="${y + 10.3}" text-anchor="middle" fill="#38d9ff" font-size="6.6" font-weight="800"></text>`;
// afficheur de la zone flex (option flex_temperature)
const flexLcd = (x, y) => `
<rect x="${x}" y="${y}" width="22" height="11" rx="2" fill="#0c1720" stroke="#7d868f" stroke-width=".6"/>
<text class="lcd3" x="${x + 11}" y="${y + 8.4}" text-anchor="middle" fill="#7cf0c4" font-size="8.5" font-weight="800">--°</text>`;
const FRIDGE_DEFS = `<defs>${DEFS}
<linearGradient id="ID-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe9f2"/></linearGradient>
<linearGradient id="ID-frost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f6ff"/><stop offset="1" stop-color="#bfe0f5"/></linearGradient>
<linearGradient id="ID-fwhite" x1="0" x2="1"><stop offset="0" stop-color="#dfe3e7"/><stop offset=".22" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3f5f7"/><stop offset=".8" stop-color="#fbfcfd"/><stop offset="1" stop-color="#d3d8dd"/></linearGradient>
<linearGradient id="ID-fblack" x1="0" x2="1"><stop offset="0" stop-color="#1c1f23"/><stop offset=".22" stop-color="#4a5058"/><stop offset=".5" stop-color="#2b2f35"/><stop offset=".75" stop-color="#40464d"/><stop offset="1" stop-color="#16181b"/></linearGradient></defs>`;
const fridgeMist = `<g class="mist"><circle cx="40" cy="132" r="1.1"/><circle cx="52" cy="133" r=".9"/><circle cx="66" cy="132" r="1.2"/><circle cx="79" cy="133" r=".9"/></g>`;

const FRIDGE = {
  // congélateur en haut (modèle d'origine)
  top: () => `
<ellipse cx="60" cy="134" rx="40" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="26" y="4" width="68" height="126" rx="6" fill="#9aa2ab"/>
<rect x="29" y="7" width="62" height="36" rx="3" fill="url(#ID-frost)"/>
<path d="M31 25h58" stroke="#a9cbe2" stroke-width="1"/>
<rect x="34" y="28" width="22" height="11" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/>
<rect x="60" y="28" width="26" height="11" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/>
<rect x="29" y="47" width="62" height="78" rx="3" fill="url(#ID-in)"/>
<path d="M31 72h58M31 96h58" stroke="#b9c8d6" stroke-width="1.1"/>
<rect x="36" y="58" width="6" height="14" rx="1.5" fill="#3fbf7f"/><rect x="44" y="62" width="8" height="10" rx="2" fill="#f2c94c"/>
<rect x="56" y="64" width="12" height="8" rx="2" fill="#e5484d"/><rect x="72" y="60" width="5" height="12" rx="1.5" fill="#3e8ed0"/>
<rect x="38" y="86" width="14" height="10" rx="2" fill="#ffffff" stroke="#c9d3dc" stroke-width=".6"/><circle cx="64" cy="91" r="5" fill="#ff8f3d"/><circle cx="74" cy="92" r="4" fill="#9fd356"/>
<rect x="32" y="104" width="56" height="18" rx="2" fill="#e3eef7" stroke="#b9c8d6" stroke-width=".6"/>
<rect class="flight" x="29" y="47" width="62" height="78" fill="#fffbe6" opacity="0"/>
<g class="fz-door">
  <rect x="26" y="4" width="68" height="40" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="84" y="12" width="3.4" height="24" rx="1.7" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
</g>
<g class="fr-door">
  <rect x="26" y="46" width="68" height="84" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="84" y="52" width="3.4" height="40" rx="1.7" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  ${fridgeLcd(35, 54)}
  <path d="M30 50v76" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>`,

  // combiné : frigo en haut, deux tiroirs de congélation en bas
  bottom: () => `
<ellipse cx="60" cy="134" rx="40" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="26" y="4" width="68" height="126" rx="6" fill="#9aa2ab"/>
<rect x="29" y="7" width="62" height="74" rx="3" fill="url(#ID-in)"/>
${fridgeFood(29, 7, 62, 74)}
<rect class="flight" x="29" y="7" width="62" height="74" fill="#fffbe6" opacity="0"/>
<rect x="29" y="86" width="62" height="41" rx="3" fill="url(#ID-frost)"/>
<path d="M31 106h58" stroke="#a9cbe2" stroke-width="1"/>
${fzDrawer(26, 108, 68, 22, "fzd")}
${fzDrawer(26, 85, 68, 22, "fzd fzd-pull")}
<g class="fr-door">
  <rect x="26" y="4" width="68" height="79" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="84" y="40" width="3.4" height="38" rx="1.7" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  ${fridgeLcd(45, 11.5)}
  <path d="M30 8v71" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>`,

  // combiné classique : porte de frigo en haut, porte battante de congélateur en bas
  bottom_door: () => `
<ellipse cx="60" cy="134" rx="40" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="26" y="4" width="68" height="126" rx="6" fill="#9aa2ab"/>
<rect x="29" y="7" width="62" height="74" rx="3" fill="url(#ID-in)"/>
${fridgeFood(29, 7, 62, 74)}
<rect class="flight" x="29" y="7" width="62" height="74" fill="#fffbe6" opacity="0"/>
${fzInside(29, 86, 62, 41)}
<g class="fz-door">
  <rect x="26" y="84" width="68" height="46" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <path d="M30 88v38" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>
<g class="fr-door">
  <rect x="26" y="4" width="68" height="79" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  ${fridgeLcd(45, 11.5)}
  <path d="M30 8v71" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>`,

  // 4 portes (cross door) : deux portes battantes en haut, deux portes battantes de congélateur en bas
    // combiné moderne (sans poignées saillantes, frigo en haut, congélateur battant en bas)
  combi_clean: () => `
<ellipse cx="60" cy="134" rx="40" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="26" y="4" width="68" height="126" rx="6" fill="#9aa2ab"/>
<rect x="29" y="7" width="62" height="74" rx="3" fill="url(#ID-in)"/>
${fridgeFood(29, 7, 62, 74)}
<rect class="flight" x="29" y="7" width="62" height="74" fill="#fffbe6" opacity="0"/>
${fzInside(29, 86, 62, 41)}
<g class="fz-door">
  <rect x="26" y="84" width="68" height="46" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <path d="M30 88v38" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>
<g class="fr-door">
  <rect x="26" y="4" width="68" height="79" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  ${fridgeLcd(45, 11.5)}
  <path d="M30 8v71" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>`,

  four_door: (flex) => `
<ellipse cx="60" cy="134" rx="50" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="16" y="4" width="88" height="126" rx="6" fill="#9aa2ab"/>
<rect x="19" y="7" width="82" height="70" rx="3" fill="url(#ID-in)"/>
${fridgeFood(19, 7, 82, 70)}
<rect class="flight" x="19" y="7" width="82" height="70" fill="#fffbe6" opacity="0"/>
${fzInside(19, 82, 40, 45)}${fzInside(61, 82, 40, 45)}
<g class="fz-door fz-l" style="transform-origin: 16px 0">
  <rect x="16" y="80" width="43.6" height="50" rx="5" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="53" y="88" width="3.2" height="30" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  <path d="M20 84v42" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>
<g class="fz-door fz-r" style="transform-origin: 104px 0">
  <rect x="60.4" y="80" width="43.6" height="50" rx="5" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="63.8" y="88" width="3.2" height="30" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  <path d="M71 84v42" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
  ${flex ? flexLcd(74, 86) : ""}
</g>
<g class="fr-door fr-l">
  <rect x="16" y="4" width="43.6" height="75" rx="5" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="53" y="16" width="3.2" height="46" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  ${fridgeLcd(22, 12)}
  <path d="M20 8v67" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>
<g class="fr-door fr-r" style="transform-origin: 104px 0">
  <rect x="60.4" y="4" width="43.6" height="75" rx="5" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="63.8" y="16" width="3.2" height="46" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  <path d="M71 8v67" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
</g>`,

  // French door : deux portes battantes en haut, deux tiroirs de congélation en bas
  french: (flex) => `
<ellipse cx="60" cy="134" rx="50" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="16" y="4" width="88" height="126" rx="6" fill="#9aa2ab"/>
<rect x="19" y="7" width="82" height="70" rx="3" fill="url(#ID-in)"/>
${fridgeFood(19, 7, 82, 70)}
<rect class="flight" x="19" y="7" width="82" height="70" fill="#fffbe6" opacity="0"/>
<rect x="19" y="82" width="82" height="45" rx="3" fill="url(#ID-frost)"/>
<path d="M21 106h78" stroke="#a9cbe2" stroke-width="1"/>
${fzDrawer(16, 106, 88, 24, "fzd")}
<g class="fzd fzd-pull">${fzDrawer(16, 81, 88, 23, "")}${flex ? flexLcd(76, 88) : ""}</g>
<g class="fr-door fr-l">
  <rect x="16" y="4" width="43.6" height="75" rx="5" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="53" y="16" width="3.2" height="46" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  ${fridgeLcd(22, 12)}
  <path d="M20 8v67" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>
<g class="fr-door fr-r" style="transform-origin: 104px 0">
  <rect x="60.4" y="4" width="43.6" height="75" rx="5" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="63.8" y="16" width="3.2" height="46" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  <path d="M71 8v67" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
</g>`,

  // une porte, sans congélateur (réfrigérateur « tout utile ») : clayettes en verre sur toute la hauteur, deux bacs à légumes
  single: () => `
<ellipse cx="60" cy="134" rx="40" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="26" y="4" width="68" height="126" rx="6" fill="#9aa2ab"/>
<rect x="29" y="7" width="62" height="120" rx="3" fill="url(#ID-in)"/>
<path d="M31 30h58M31 53h58M31 76h58M31 99h58" stroke="#b9c8d6" stroke-width="1.1"/>
<rect x="36" y="16" width="6" height="14" rx="1.5" fill="#3fbf7f"/><rect x="44" y="20" width="8" height="10" rx="2" fill="#f2c94c"/>
<rect x="58" y="22" width="12" height="8" rx="2" fill="#e5484d"/><rect x="76" y="18" width="5" height="12" rx="1.5" fill="#3e8ed0"/>
<rect x="36" y="44" width="16" height="9" rx="2" fill="#ffffff" stroke="#c9d3dc" stroke-width=".6"/><rect x="56" y="41" width="9" height="12" rx="2" fill="#f2f0e6" stroke="#c9d3dc" stroke-width=".6"/>
<rect x="69" y="46" width="14" height="7" rx="2" fill="#ffd27a"/>
<rect x="35" y="64" width="18" height="12" rx="2" fill="#9ad0ec" stroke="#7fb6d3" stroke-width=".6"/><circle cx="64" cy="71" r="5" fill="#ff8f3d"/><circle cx="74" cy="72" r="4" fill="#9fd356"/>
<rect x="37" y="88" width="10" height="11" rx="2" fill="#c78bd6"/><rect x="51" y="90" width="15" height="9" rx="2" fill="#ffffff" stroke="#c9d3dc" stroke-width=".6"/><rect x="70" y="86" width="6" height="13" rx="1.5" fill="#3fbf7f"/>
<rect x="31" y="103" width="28" height="21" rx="2" fill="#e3eef7" stroke="#b9c8d6" stroke-width=".6"/><rect x="61" y="103" width="28" height="21" rx="2" fill="#e3eef7" stroke="#b9c8d6" stroke-width=".6"/>
<circle cx="40" cy="116" r="3.4" fill="#9fd356"/><circle cx="47" cy="117" r="3" fill="#e5484d"/><rect x="68" y="113" width="13" height="5" rx="2.5" fill="#ff8f3d"/>
<rect class="flight" x="29" y="7" width="62" height="120" fill="#fffbe6" opacity="0"/>
<g class="fr-door">
  <rect x="26" y="4" width="68" height="126" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="84" y="16" width="3.4" height="48" rx="1.7" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  ${fridgeLcd(45, 11.5)}
  <path d="M30 8v118" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>`,

  // américain side-by-side : congélateur à gauche avec distributeur glaçons / eau, frigo à droite
  american: () => `
<ellipse cx="60" cy="134" rx="54" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="12" y="4" width="96" height="126" rx="6" fill="#9aa2ab"/>
<rect x="15" y="7" width="43" height="120" rx="3" fill="url(#ID-frost)"/>
<path d="M17 36h39M17 66h39M17 96h39" stroke="#a9cbe2" stroke-width="1"/>
<rect x="19" y="24" width="14" height="10" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/><rect x="36" y="27" width="17" height="7" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/>
<rect x="20" y="54" width="32" height="10" rx="2" fill="#d9eefb" stroke="#a9cbe2" stroke-width=".6"/>
<rect x="62" y="7" width="43" height="120" rx="3" fill="url(#ID-in)"/>
${fridgeFood(62, 7, 43, 120)}
<rect class="flight" x="62" y="7" width="43" height="120" fill="#fffbe6" opacity="0"/>
<g class="fz-door fz-l">
  <rect x="12" y="4" width="47.6" height="126" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="53.4" y="30" width="3.2" height="66" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  ${fridgeLcd(19, 14)}
  <rect x="19" y="32" width="28" height="36" rx="3" fill="#161b21" stroke="#5f6770" stroke-width=".6"/>
  <rect class="ib-light" x="20.5" y="33.5" width="25" height="2" rx="1" fill="#6fd8ff"/>
  <path d="M30 36v6h6v-6" fill="#2a3139" stroke="#5f6770" stroke-width=".4"/>
  <rect x="24" y="44" width="18" height="11" rx="1.5" fill="#20262d" stroke="#3b434c" stroke-width=".5"/>
  <circle class="ib-drop" cx="33" cy="43" r=".9" fill="#9fdcff"/>
  <g class="ib-ice"><rect x="27" y="45" width="3" height="3" rx=".6" fill="#e9f6ff" opacity=".8"/><rect x="36" y="46" width="3" height="3" rx=".6" fill="#e9f6ff" opacity=".8"/></g>
  <rect x="20" y="62" width="26" height="4" rx="1" fill="#2a3139"/><path d="M22 63.2h22M22 64.8h22" stroke="#3b434c" stroke-width=".4"/>
  <path d="M16 8v118" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>
<g class="fr-door fr-r">
  <rect x="60.4" y="4" width="47.6" height="126" rx="6" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".7"/>
  <rect x="63.4" y="30" width="3.2" height="66" rx="1.6" fill="url(#ID-chrome)" stroke="#6f7781" stroke-width=".4"/>
  <path d="M71 8v118" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
</g>`,
};

// Exact OEM ThinQ fridge model geometry. Door report is aggregate; no guessed leaf opening,
// compressor, measured temperature, ice dispensing or working mode.
const LG_EXACT_FRIDGE=Object.freeze({
  lg_gbv5150dpy:{label:"LG GBV5150DPY · Prime Silver",w:595,h:1860,finish:"prime_silver",body:"combi"},
  lg_gfd708bsl:{label:"LG GF-D708BSL · Black Stainless Steel",w:912,h:1797,finish:"black_stainless_steel",body:"four_door"}
});
// UK side-by-side fronts. An aggregate contact cannot identify an individual leaf.
const LG_UK_SIDE = Object.freeze({
  lg_gslv70mctf:{label:"LG GSLV70MCTF · Matte Black",finish:"matte_black",body:"dispenser",w:913,h:1790},
  lg_gslv70pztf:{label:"LG GSLV70PZTF · Shiny Steel",finish:"shiny_steel",body:"dispenser",w:913,h:1790},
  lg_gsvv80pyll:{label:"LG GSVV80PYLL · Prime Silver",finish:"prime_silver",body:"instaview",w:913,h:1790}
});
const lgUkReports=(h,c)=>{
 const ids=[c.door||c.entity,c.target_temperature,c.freezer_target_temperature].filter(Boolean);
 const devices=new Set(ids.map(id=>h.entities?.[id]?.device_id).filter(Boolean));
 return id=>{
  if(!id||devices.size>1||ids.indexOf(id)!==ids.lastIndexOf(id))return;
  const e=h.states[id],a=e?.attributes,r=h.entities?.[id];
  if(!e||a?.restored||a?.assumed_state||(e.entity_id&&e.entity_id!==id)||(r?.platform&&r.platform!=="lg_thinq"))return;
  if(domainOf(id)==="number"&&((r?.translation_key&&!["target_temperature","target_temperature_for_location"].includes(r.translation_key))||
     (a?.device_class&&a.device_class!=="temperature")||Number(e.state)<a?.min||Number(e.state)>a?.max))return;
  return e;
 };
};
const lgUkPanels=(m,x,y,w,h)=>{
 const split=w*.432,glass=m.body==="instaview",steel=m.finish==="shiny_steel";
 const color=m.finish==="matte_black"?["#29292d","#434449","#292a2e"]:steel?["#a6a6a9","#e4e4e6","#8c8e92"]:["#b6b7b8","#d7d7d8","#a0a2a4"];
 const panel=(left,width)=>`<rect class="lg-exact-leaf" x="${left}" width="${width}" height="${h}" rx=".55" fill="url(#ID-side-skin)" stroke="#535456" stroke-width=".22"/>`;
 return `<defs>
  <linearGradient id="ID-side-skin" x2=".96" y2=".26"><stop stop-color="${color[0]}"/><stop offset=".36" stop-color="${color[1]}"/><stop offset="1" stop-color="${color[2]}"/></linearGradient>
  <linearGradient id="ID-side-window" x2=".6" y2="1"><stop stop-color="#17191f"/><stop offset=".47" stop-color="#333842"/><stop offset=".48" stop-color="#262b34"/><stop offset="1" stop-color="#14171e"/></linearGradient>
 </defs><g class="lg-uk-panels" transform="translate(${x} ${y})">
 ${panel(0,split-.34)}${panel(split+.34,w-split-.34)}
 <path d="M.3 67H${w-.3}" stroke="#16171b" stroke-width="2.8"/>
 <path d="M4 67h${w-8}" stroke="#39393b" stroke-width="1.1"/>
 ${glass?`<g class="lg-uk-glass"><rect x="${split+.34}" width="${w-split-.34}" height="65.7" fill="#17181d"/>
 <rect x="${split+7}" y="10" width="${w-split-13}" height="50" fill="url(#ID-side-window)" stroke="#090b0f" stroke-width=".45"/></g>`:
 `<g class="lg-exact-dispenser" transform="translate(4.8 39)">
 <rect width="18" height="24" rx=".6" fill="#141519"/><rect x="1" y="1" width="16" height="22" fill="#343438"/>
 <path d="M1 1h16v2H1zM6 3h6v4H6zM2 21h14v1H2z" fill="#1e1f21"/>
 <path d="M7 8h4v10H7z" fill="#424246"/><path d="M8 6h2" stroke="#929496" stroke-width=".5"/></g>`}
 </g>`;
};
const lgExactFridge=c=>Object.hasOwn(LG_EXACT_FRIDGE,c?.model)?LG_EXACT_FRIDGE[c.model]:Object.hasOwn(LG_UK_SIDE,c?.model)?LG_UK_SIDE[c.model]:null;
const lgExactDoor=(id,e)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="binary_sensor"||e.attributes?.device_class!=="door"?"unknown":e.state==="on"?"open":e.state==="off"?"closed":"unknown";
const lgExactTarget=(id,e)=>{const raw=String(e?.state??"").trim(),u=e?.attributes?.unit_of_measurement;return domainOf(id)==="number"&&["°C","°F"].includes(u)&&/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Number.isFinite(Number(raw))?{id,value:Number(raw),unit:u}:null;};
const lgExactFridgeView=(c,m)=>{
 const h=126,w=h*m.w/m.h,x=60-w/2,y=4,mid=y+h*(m.body==="combi"?.572:.528),bottom=y+h,fill=m.body==="combi"?"url(#ID-lg-silver)":"url(#ID-lg-black)";
 const leaf=(n,xx,yy,ww,hh)=>`<rect class="lg-exact-leaf" data-panel="${n}" x="${xx}" y="${yy}" width="${ww}" height="${hh}" rx=".25" fill="${fill}" stroke="#555c60" stroke-width=".3"/>`;
 let front=Object.hasOwn(LG_UK_SIDE,c.model)?lgUkPanels(m,x,y,w,h):m.body==="combi"?leaf("fridge",x,y,w,mid-y-1.6)+leaf("freezer",x,mid+1.6,w,bottom-mid-1.6)+`<rect x="${x}" y="${mid-1.6}" width="${w}" height="3.2" fill="#282b2d"/><rect class="lg-exact-panel" x="58.4" y="${y+h*.108}" width="3.2" height="13" rx=".3" fill="#a5a9ab" stroke="#84888a" stroke-width=".3"/><path d="M59.1 ${y+h*.111+2}h1.8m-1.8 2.2h1.8m-1.8 2.2h1.8m-1.8 2.2h1.8" stroke="#646b70" stroke-width=".3"/>`:
 leaf("fridge-left",x,y,w/2-.44,mid-y-1.1)+leaf("fridge-right",60+.44,y,w/2-.44,mid-y-1.1)+leaf("freezer-left",x,mid+2,w/2-.44,bottom-mid-2)+leaf("freezer-right",60+.44,mid+2,w/2-.44,bottom-mid-2)+`<rect x="${x}" y="${mid-1.1}" width="${w}" height="3.1" fill="#121416"/><path d="M${x+1} ${mid+1}h${w/2-2}m2 0h${w/2-2}" stroke="#c2c2be" stroke-width=".55"/><g class="lg-exact-dispenser"><rect x="${x+w*.11}" y="${y+h*.28}" width="${w*.31}" height="${h*.214}" rx=".35" fill="#242728" stroke="#7f8383" stroke-width=".45"/><rect x="${x+w*.145}" y="${y+h*.277}" width="${w*.24}" height="${h*.062}" rx=".6" fill="#969a99"/><path d="M${x+w*.18} ${y+h*.297}h${w*.17}" stroke="#545a5b" stroke-width=".5" stroke-dasharray="1 1.2"/><rect x="${x+w*.22}" y="${y+h*.34}" width="${w*.115}" height="${h*.15}" fill="#383b3c" stroke="#17191b" stroke-width=".45"/><rect x="${x+w*.22}" y="${y+h*.35}" width="${w*.115}" height="2" fill="#a0a4a2"/></g>`;
 return `<defs>${DEFS}<linearGradient id="ID-lg-silver"><stop stop-color="#9d9fa0"/><stop offset=".58" stop-color="#d2d4d3"/><stop offset="1" stop-color="#9c9d9c"/></linearGradient><linearGradient id="ID-lg-black"><stop stop-color="#2b2d2e"/><stop offset=".59" stop-color="#696a67"/><stop offset="1" stop-color="#353637"/></linearGradient></defs><g class="lg-exact-fridge" data-model="${c.model}" data-view="front" data-finish="${m.finish}" data-body="${m.body}" data-width="${m.w}" data-height="${m.h}" data-door="unmapped"><ellipse cx="60" cy="133" rx="${w/2}" ry="3.4" fill="url(#ID-shadow)"/><rect class="lg-exact-chassis" x="${x}" y="${y}" width="${w}" height="${h}" fill="#272a2c"/>${front}<text x="${m.body==='combi'?x+3:x+w-4}" y="${y+4}" text-anchor="${m.body==='combi'?'start':'end'}" font-size="2.7" fill="${m.body==='combi'?'#858b8c':'#c7cbc9'}">LG</text><path d="M${x+2} ${bottom}v1.1m${w-4} -1.1v1.1" stroke="#252729" stroke-width="1.7"/><g class="lg-exact-door-badge" transform="translate(${x+w+6} 67)"><circle class="lg-exact-door-dot" cx="0" cy="0" r="2.2" fill="#727980"/><path class="lg-exact-door-icon" d="M5 -3v6h3v-6z" stroke="#f1be74" fill="none" stroke-width=".7" opacity="0"/></g></g>`;
};

// finition des portes (option finish) : inox (défaut), blanc ou noir
const fridgeFinish = (c) => ({ white: "fwhite", blanc: "fwhite", black: "fblack", noir: "fblack" }[String(c?.finish || "").toLowerCase()] || "");
const ELUX_FRIDGE = Object.freeze({ electrolux_ehe6899sa: "natural_stainless", electrolux_ehe6899ba: "dark_stainless" });
const eluxFridgeModel = (c) => Object.hasOwn(ELUX_FRIDGE, c?.model) ? ELUX_FRIDGE[c.model] : "";
const eluxFridgeOperation = (id, e) => {
  if (!id) return "unmapped";
  if (!e || e.state === "unavailable") return "unavailable";
  const word=String(e.state).trim().toLowerCase(), dc=e.attributes?.device_class;
  if (domainOf(id)==="binary_sensor" && dc==="running") return word==="on"?"running":word==="off"?"off":"unknown";
  if (domainOf(id)==="sensor") return ["running","off","paused","idle"].includes(word) ? word : ["error","alarm","fault"].includes(word) ? "error" : "unknown";
  return "unknown";
};
const eluxFridgeDoor = (id, e) => !id ? "unmapped" : !e || e.state === "unavailable" ? "unavailable" : domainOf(id)==="binary_sensor" && e.attributes?.device_class==="door" ? e.state==="on"?"open":e.state==="off"?"closed":"unknown" : "unknown";
const eluxFridgeTarget = (id, e, explicitUnit) => {
  if (!["number","select","sensor"].includes(domainOf(id)) || !e) return null;
  const raw=String(e.state).trim(), unit=e.attributes?.unit_of_measurement || (explicitUnit==="C" ? "°C" : explicitUnit==="F" ? "°F" : null);
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) && Number.isFinite(Number(raw)) && ["°C","°F"].includes(unit) ? { value:Number(raw),unit,id } : null;
};
const eluxFridgeView = (c, finish) => {
  const dark=finish==="dark_stainless", metal=dark?"url(#ID-eldark)":"url(#ID-ellight)";
  const badge=(z,y,lab)=>`<g class="elux-fridge-badge" data-zone="${z}" data-operation="unmapped" data-door="unmapped"><rect x="98" y="${y}" width="20" height="11" rx="1.4" fill="#15191e" stroke="#69737f" stroke-width=".5"/><circle class="elux-fridge-dot" cx="101" cy="${y+7.7}" r="1.1"/><text x="108" y="${y+3.7}" text-anchor="middle" font-size="2.9" fill="#cbd5df">${lab}</text><text class="elux-fridge-state" x="110" y="${y+8.7}" text-anchor="middle" font-size="3.3" fill="#d8e2e9">--</text><path class="elux-fridge-door" d="M114 ${y+6}v3h2v-3z" fill="none" stroke="#ffbd78" stroke-width=".5"/></g>`;
  return `<defs>${DEFS}<linearGradient id="ID-ellight" x1="0" x2="1"><stop stop-color="#a8aaa9"/><stop offset=".5" stop-color="#e0e1e0"/><stop offset="1" stop-color="#b4b8b6"/></linearGradient><linearGradient id="ID-eldark" x1="0" x2="1"><stop stop-color="#383b3d"/><stop offset=".6" stop-color="#777b7e"/><stop offset="1" stop-color="#45484b"/></linearGradient><linearGradient id="ID-elrecess" x2="1" y2="1"><stop stop-color="#26292b"/><stop offset=".5" stop-color="#66696b"/><stop offset="1" stop-color="#1d1f21"/></linearGradient></defs>
  <g class="elux-fridge" data-model="${c.model}" data-view="front" data-finish="${finish}" data-physical-width="913" data-physical-height="1782" data-compartments="3">
    <ellipse cx="60" cy="134" rx="35" ry="3.8" fill="url(#ID-shadow)"/><rect class="elux-fridge-chassis" x="27.5" y="4" width="65" height="127" rx=".55" fill="#292a2c"/>
    <rect class="elux-fridge-left" x="27.8" y="4.3" width="26.1" height="72.5" rx=".3" fill="${metal}"/><rect class="elux-fridge-right" x="54.6" y="4.3" width="37.6" height="72.5" rx=".3" fill="${metal}"/>
    <rect x="32.2" y="35" width="17.1" height="27.7" rx="1" fill="#565a5d" stroke="#55595b" stroke-width=".45"/>
    <rect class="elux-fridge-dispenser" x="33" y="43.2" width="15.5" height="18.5" rx=".6" fill="url(#ID-elrecess)"/>
    <rect x="33" y="35.7" width="15.5" height="7.3" fill="${dark?'#7b7f82':'#a3a6a6'}"/><path d="M35 38h2m1.6 0h2m1.6 0h2m1.6 0h1.2" stroke="#f3f4f5" stroke-width=".45"/>
    <rect x="38.7" y="46" width="4.5" height="13.5" rx=".7" fill="#919698" stroke="#555b60" stroke-width=".5"/><rect x="39.4" y="46.5" width="3.1" height="9.6" rx=".3" fill="#b6b9bb" stroke="#777d80" stroke-width=".4"/>
    <path d="M34 61h13" stroke="#111416" stroke-width="1"/>
    <text x="74" y="12" text-anchor="middle" fill="${dark?'#d3d5d6':'#f4f4f5'}" font-size="2.5" font-weight="600">Electrolux</text>
    <path d="M28 78.3h64" stroke="#101214" stroke-width="2.1"/><rect class="elux-fridge-flex" x="27.8" y="79.9" width="64.4" height="16.3" rx=".4" fill="${metal}"/>
    <path d="M28 97.6h64" stroke="#101214" stroke-width="2.1"/><rect class="elux-fridge-freezer" x="27.8" y="99" width="64.4" height="31.5" rx=".4" fill="${metal}"/>
    <path d="M28 79.5h64M28 98.6h64" stroke="${dark?'#b4b8bb':'#eee'}" stroke-opacity=".72" stroke-width=".7"/>
    ${badge('fridge',19,'FR')}${badge('flex',82,'FLEX')}${badge('freezer',110,'FZ')}
  </g>`;
};

// finition des portes (option finish) : inox (défaut), blanc ou noir

const HON_FRIDGE = Object.freeze({
  hoover_hoce7620dx: { w:595,h:2000,finish:"stainless_steel_look",body:"combi",split:.60,panel:"hoover_centre",brand:"Hoover" },
  candy_cce4t618ew: { w:595,h:1850,finish:"white",body:"combi",split:.56,panel:"none",brand:"Candy" },
  candy_cce4t620ewu: { w:595,h:2000,finish:"white",body:"combi",split:.60,panel:"none",brand:"Candy" },
  haier_hdpw5620anpd: { w:595,h:2050,finish:"dark_inox",body:"combi",split:.60,panel:"centre" },
  haier_hbw5519ecm: { w:540,h:1935,finish:"integrated",body:"combi",split:.67,panel:"none" },
  haier_hdw5620cnpk: { w:595,h:2000,finish:"silver",body:"combi",split:.60,panel:"centre" },
  haier_hfw7720enmb: { w:700,h:2006,finish:"black",body:"french",split:.60,panel:"right" },
  haier_hfw7819ewmp: { w:830,h:1925,finish:"platinum_inox",body:"french",split:.58,panel:"right",dispenser:"right" },
  haier_hsw59f18eipt: { w:905,h:1775,finish:"slate_black",body:"sbs",panel:"left_dispenser",dispenser:"left" },
  haier_htw5620dnmg: { w:595,h:2050,finish:"inox",body:"drawers",split:.61,panel:"centre" },
});
const honFridgeModel=c=>Object.hasOwn(HON_FRIDGE,c?.model)?HON_FRIDGE[c.model]:null;
const honFridgeReportBinary=(id,e,dc)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="binary_sensor"||e.attributes?.device_class!==dc?"unknown":e.state==="on"?"on":e.state==="off"?"off":"unknown";
const honFridgeNumber=(id,e,target=false)=>{
  const domain=domainOf(id), unit=e?.attributes?.unit_of_measurement, raw=String(e?.state??"").trim();
  if(!e||(!target&&(domain!=="sensor"||e.attributes?.device_class!=="temperature"))||(target&&domain!=="number")||!["°C","°F"].includes(unit)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(Number(raw)))return null;
  return {id,value:Number(raw),unit};
};
const honFridgeView=(c,m)=>{
  const h=126,w=h*m.w/m.h,x=60-w/2,y=4,bottom=y+h,mid=y+h*(m.split||.6),dark=["dark_inox","black","slate_black"].includes(m.finish),fill=m.finish==="integrated"?"#b5ab99":m.finish==="white"?"url(#ID-hon-white)":m.finish==="black"?"url(#ID-hon-blueblack)":m.finish==="slate_black"?"url(#ID-hon-slate)":dark?"url(#ID-hon-dark)":"url(#ID-hon-steel)";
  const leaf=(n,xx,yy,ww,hh)=>`<rect class="hon-fridge-leaf" data-panel="${n}" x="${xx}" y="${yy}" width="${ww}" height="${hh}" rx=".35" fill="${fill}" stroke="#54595c" stroke-width=".2"/>`;
  const panel=(cx,yy)=>`<g class="hon-fridge-display"><rect x="${cx-1.6}" y="${yy}" width="3.2" height="13" rx=".25" fill="${dark?'#43484e':'#959a9c'}" opacity=".83"/>${Array.from({length:5},(_,i)=>`<path d="M${cx-.8} ${yy+1.8+i*2.2}h1.6" stroke="${dark?'#bdbfc2':'#e5e7e8'}" stroke-width=".27"/>`).join('')}</g>`;
  const dispenser=(cx,yy)=>`<g class="hon-fridge-dispenser"><rect x="${cx-6.5}" y="${yy}" width="13" height="21" rx=".47" fill="#202225" stroke="#494d50" stroke-width=".5"/><rect x="${cx-5.6}" y="${yy+3.6}" width="11.2" height="16.6" rx=".25" fill="url(#ID-hon-recess)"/><rect x="${cx-2}" y="${yy+5.3}" width="4" height="10" rx=".25" fill="#94999a"/><path d="M${cx-4.8} ${yy+2}h9.6" stroke="#c5c9cc" stroke-width=".32" stroke-dasharray=".8 1.1"/></g>`;
  let body="";
  if(m.body==="sbs"){
    let s=x+w*.445;body=leaf('left',x,y,s-x-1,h)+leaf('right',s+1,y,x+w-s-1,h)+`<path d="M${s-1} ${y+2}v${h-4}m2 0v-${h-4}" stroke="#17191b" stroke-width="1.1"/>`+dispenser(x+w*.225,y+h*.315);
  }else{
    if(m.body==="french")body=leaf('fridge-left',x,y,w/2-.35,mid-y-1)+leaf('fridge-right',60+.35,y,w/2-.35,mid-y-1);
    else body=leaf('fridge',x,y,w,mid-y-1);
    body+=`<rect x="${x}" y="${mid-1}" width="${w}" height="2.4" fill="#383b3d"/>`;
    if(["drawers","french"].includes(m.body)){
      const s=mid+(bottom-mid)*.44;body+=leaf('freezer-upper',x,mid+1.4,w,s-mid-2)+`<rect x="${x}" y="${s-.8}" width="${w}" height="2" fill="#292d30"/>`+leaf('freezer-lower',x,s+1.2,w,bottom-s-1.2);
    }else body+=leaf('freezer',x,mid+1.4,w,bottom-mid-1.4);
    if(m.panel==="hoover_centre")body+=`<g class="hon-fridge-display"><rect x="58.5" y="${y+h*.08}" width="3" height="15" rx=".2" fill="#202326"/><path d="M59.2 ${y+h*.1}h1.6" stroke="#777d81" stroke-width=".3"/></g>`;else if(m.panel!=="none")body+=panel(m.panel==="right"?60+w*.055:60,y+h*.085);
    if(m.dispenser==="right")body+=dispenser(60+w*.26,y+h*.25);
  }
  const logo=m.finish==="integrated"?"":`<text x="${m.body==='combi'||m.body==='drawers'?60:x+w-8}" y="${y+h*(m.brand ? .047 : .076)}" text-anchor="middle" fill="${m.finish==='white'||m.brand==='Hoover'?'#7d8389':dark?'#c3c5c8':'#f7f8f8'}" font-size="2.6" font-weight="600">${m.brand||"Haier"}</text>`;
  const quick=(z,cy)=>`<g class="hon-fridge-badge" data-zone="${z}" data-quick="unmapped" data-door="unmapped"><circle class="hon-quick" cx="${x+w+5}" cy="${cy}" r="2.1" fill="#717980"/><path class="hon-door" d="M${x+w+9} ${cy-2.5}v5h3v-5z" fill="none" stroke="#ecc07d" stroke-width=".7" opacity="0"/></g>`;
  return `<defs>${DEFS}<linearGradient id="ID-hon-white"><stop stop-color="#e0e1df"/><stop offset=".60" stop-color="#f9f9f7"/><stop offset="1" stop-color="#d7d8d6"/></linearGradient><linearGradient id="ID-hon-steel"><stop stop-color="#a1a5a7"/><stop offset=".6" stop-color="#d1d4d3"/><stop offset="1" stop-color="#888f92"/></linearGradient><linearGradient id="ID-hon-dark"><stop stop-color="#3b3e40"/><stop offset=".65" stop-color="#858889"/><stop offset="1" stop-color="#474a4b"/></linearGradient><linearGradient id="ID-hon-blueblack"><stop stop-color="#181d27"/><stop offset=".6" stop-color="#4b515b"/><stop offset="1" stop-color="#1e232c"/></linearGradient><linearGradient id="ID-hon-slate"><stop stop-color="#262626"/><stop offset=".65" stop-color="#535453"/><stop offset="1" stop-color="#252526"/></linearGradient><linearGradient id="ID-hon-recess"><stop stop-color="#16191a"/><stop offset=".6" stop-color="#626667"/><stop offset="1" stop-color="#1a1d1e"/></linearGradient></defs><g class="hon-fridge" data-model="${c.model}" data-view="front" data-finish="${m.finish}" data-body="${m.body}" data-width="${m.w}" data-height="${m.h}" data-dispenser="${m.dispenser||'none'}"><ellipse cx="60" cy="133" rx="${w*.53}" ry="3" fill="url(#ID-shadow)"/><rect class="hon-fridge-chassis" x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="#303335"/>${body}${logo}${quick('fridge',y+h*.22)}${quick('freezer',y+h*.8)}</g>`;
};

// finition des portes (option finish) : inox (défaut), blanc ou noir

SVG.fridge = (c) => {
  if(Object.hasOwn(BOSCH_FRIDGES,c?.model))return boschFridgeFront(c.model);
  const elux=eluxFridgeModel(c);if(elux)return eluxFridgeView(c,elux);
  const hon=honFridgeModel(c);if(hon)return honFridgeView(c,hon);
  const exact=lgExactFridge(c);if(exact)return lgExactFridgeView(c,exact);
  const f = fridgeFinish(c), body = FRIDGE[fridgeStyle(c)](!!(c && c.flex_temperature));
  return `${FRIDGE_DEFS}${f ? body.replace(/url\(#ID-inox\)/g, `url(#ID-${f})`) : body}${fridgeMist}`;
};

const SIEMENS_COOLING = {
  siemens_kf96rsbea: ["KF96RSBEA","fridge","beverage","glass",1830,905],
  siemens_kf96naxeag: ["KF96NAXEAG","fridge","four","dark",1830,905],
  siemens_kf96dpxea: ["KF96DPXEA","fridge","dispenser","dark",1830,905],
  siemens_ks36nvicgg: ["KS36NVICGG","fridge","larder","inox",1862,595],
  siemens_ks36naxcg: ["KS36NAXCG","fridge","larder","dark",1862,595],
  siemens_kb96nadd1: ["KB96NADD1","fridge","combi","cabinet",1935,708],
  siemens_kb96nnse0: ["KB96NNSE0","fridge","combi","cabinet",1935,691],
  siemens_ki81fhod0: ["KI81FHOD0","fridge","integrated_fridge","cabinet",1772,558],
};
const siemensCoolingModel=(c,kind)=>Object.hasOwn(SIEMENS_COOLING,c?.model)&&(!kind||SIEMENS_COOLING[c.model][1]===kind)?SIEMENS_COOLING[c.model]:null;
const siemensCoolingFront=(c,kind)=>{
  const [sku,,shape,finish,hh,ww]=siemensCoolingModel(c,kind),h=126,w=+(h*ww/hh).toFixed(2),x=60-w/2,y=5,right=x+w,mid=60;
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
const SCI_FRIDGE_BASE=SVG.fridge;
SVG.fridge=c=>siemensCoolingModel(c,"fridge")?siemensCoolingFront(c,"fridge"):SCI_FRIDGE_BASE(c);
const SAMSUNG_RS70F = Object.freeze({
  samsung_rs70f65qefeu: ["RS70F65QEFEU", "Series 6 · Black DOI · 659 L", true, false],
  samsung_rs70f65qeteu: ["RS70F65QETEU", "Series 6 · Silver · 659 L", false, false],
  samsung_rs70f68qbfeu: ["RS70F68QBFEU", "Series 7 · Black DOI · 655 L", true, false],
  samsung_rs70f68qbteu: ["RS70F68QBTEU", "Series 7 · Silver · 655 L", false, false],
  samsung_rs70f65keteu: ["RS70F65KETEU", "Series 6 · Silver · 640 L · Ice & Water", false, true],
});
const samsungFridgeModel = (c) => Object.prototype.hasOwnProperty.call(SAMSUNG_RS70F, String(c?.model || "").toLowerCase()) ? SAMSUNG_RS70F[String(c.model).toLowerCase()] : null;
const samsungFridgeSVG = (c) => {
  const [sku, , black, dispenser] = samsungFridgeModel(c);
  const face = black ? ["#696b70", "#34353a", "#202125"] : ["#c4c6c9", "#8d9196", "#595d63"];
  const inside = (x, w, freezer) => `
    <rect x="${x}" y="7" width="${w}" height="119" rx="1.3" fill="#e4e8ed" stroke="#8c939b" stroke-width=".55"/>
    <path d="M${x+2} 12h${w-4}M${x+1.5} 30h${w-3}M${x+1.5} 48h${w-3}M${x+1.5} 66h${w-3}M${x+1.5} 84h${w-3}" fill="none" stroke="#a6afb8" stroke-width=".9"/>
    <rect x="${x+2}" y="86" width="${w-4}" height="17" rx="1.2" fill="#c7d1da" stroke="#a1aab4" stroke-width=".6"/>
    <rect x="${x+2}" y="105" width="${w-4}" height="18" rx="1.2" fill="#c7d1da" stroke="#a1aab4" stroke-width=".6"/>
    <path d="M${x+5} 89h${w-10}M${x+5} 108h${w-10}" stroke="#edf2f7" stroke-width=".9"/>
    ${freezer && dispenser ? `<rect x="${x+1}" y="15" width="${w-2}" height="30" rx="1" fill="#c1c8d1" stroke="#8f99a3" stroke-width=".6"/>` : ""}
    `;
  // Internal panel is not drawn on closed doors. The two empty bays represent the chassis, not food inventory.
  const doors = `
   <rect x="27.8" y="3.9" width="64.4" height="126.2" rx="1.7" fill="#363b42" stroke="#26282c" stroke-width=".55"/>
   ${inside(29.4,25.0,true)}${inside(58.8,31.8,false)}
   <g class="sf-freezer-door" style="transform-origin:28px 0">
    <rect x="28" y="4" width="27.0" height="125" rx="1.2" fill="url(#ID-sf-metal)" stroke="${face[2]}" stroke-width=".55"/>
    <path d="M29.2 5.4v121.7" stroke="#fff" stroke-opacity=".22" stroke-width=".64"/>
    <rect x="53.1" y="5" width="1.9" height="123" rx=".3" fill="#353940"/>
    ${dispenser ? '<rect class="sf-dispenser" x="34" y="43" width="15.5" height="19.8" rx=".8" fill="#181b1f" stroke="#73767a" stroke-width=".7"/><rect x="35.6" y="47.3" width="12.3" height="12.6" rx=".85" fill="#303238"/><path d="M38 49.4h7.4v8.1H38z" fill="#22252a" stroke="#676b70" stroke-width=".55"/><path d="M35.8 61h11.8" stroke="#888b90" stroke-width=".7"/><rect x="35.6" y="44.3" width="12.3" height="2" fill="#25272a"/>' : ""}
   </g>
   <g class="sf-fridge-door" style="transform-origin:92px 0">
    <rect x="57.7" y="4" width="34.3" height="125" rx="1.2" fill="url(#ID-sf-metal)" stroke="${face[2]}" stroke-width=".55"/>
    <rect x="57.7" y="5" width="1.8" height="123" rx=".3" fill="#353940"/>
    <path d="M90.7 5.5v121.6" stroke="#fff" stroke-opacity=".18" stroke-width=".55"/>
    <text x="88.8" y="8.5" text-anchor="end" font-size="1.8" font-weight="600" fill="${black ? "#b1b3b7" : "#56595e"}">SAMSUNG</text>
   </g>
   <rect x="28.8" y="129" width="3.7" height="2.2" rx=".4" fill="#26282c"/><rect x="87" y="129" width="3.7" height="2.2" rx=".4" fill="#26282c"/>
  `;
  const side = c.view === "side";
  // Optional oblique illustration; the door state groups retain their own transforms.
  const body = side ? `<path class="sf-side" d="M35 4L20 12V120L35 125Z" fill="${face[2]}" stroke="#373a3e" stroke-width=".7"/><g transform="translate(7 0) translate(28 4) matrix(.86 .08 0 .96 0 0) translate(-28 -4)">${doors}</g>` : doors;
  const mode = (x, cls) => `<g class="sf-mode ${cls}" transform="translate(${x} 136.3)" fill="none" stroke="#5ed4ff" stroke-width=".85" stroke-linecap="round"><path d="M-2.4 0H2.4M0 -2.4V2.4M-1.7 -1.7L1.7 1.7M-1.7 1.7L1.7 -1.7"/></g>`;
  return `<defs>${DEFS}<linearGradient id="ID-sf-metal" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="${face[0]}"/><stop offset=".39" stop-color="${face[1]}"/><stop offset="1" stop-color="${face[2]}"/></linearGradient></defs><g class="samsung-rs70f" data-model="${sku}" data-view="${side ? "side" : "front"}"><ellipse cx="60" cy="132.7" rx="37" ry="3" fill="url(#ID-shadow)"/>${body}${mode(43, "sf-freeze-mode")}${mode(77, "sf-cool-mode")}</g>`;
};
const FRIDGE_GENERIC = SVG.fridge;
SVG.fridge = (c) => samsungFridgeModel(c) ? samsungFridgeSVG(c) : FRIDGE_GENERIC(c);
