// Home La Marzocco fronts: original Mini, Mini R, Micra, GS3 AV and GS3 MP.
// Finishes scoped to documented production colourways (not arbitrary custom powder-coating).
const LM_PAINT = {
  steel: ["#c6c9cb","#727980","Stainless steel"], black: ["#303236","#121316","Black"],
  white: ["#f3f3f0","#aeb1b1","White"], red: ["#c31d24","#811016","Red"],
  light_blue: ["#a5cedd","#6296ab","Light Blue"], yellow: ["#f5cf22","#b78b11","Yellow"],
  grey: ["#a5a5a4","#6c7071","Grey"], creme: ["#dfcab2","#a89b89","Crème"],
  blue: ["#24446a","#101d35","Blue (2026)"], brushed: ["#c8c5bd","#818383","Brushed Steel"]
};
const LM_PROFILES = Object.fromEntries([
  ["mini","Linea Mini",["steel","black","white","red","light_blue","yellow"]],
  ["mini_r","Linea Mini R",["steel","black","white","red","light_blue","yellow","creme","blue","brushed"]],
  ["micra","Linea Micra",["steel","black","white","red","light_blue","yellow","grey","creme","blue","brushed"]],
  ["gs3_av","GS3 AV",["steel"]], ["gs3_mp","GS3 MP",["steel"]]
].flatMap(([model,name,finishes])=>finishes.map(f=>["lm_"+model+"_"+f,{model,finish:f,label:"La Marzocco "+name+" — "+LM_PAINT[f][2]}])));
const lmModel = c => Object.hasOwn(LM_PROFILES,c.style) ? LM_PROFILES[c.style] : null;
// Explicit entity IDs only. No inferred brewery, boiler heat, cup volume, pressure,
// physical LEDs or automatic commands. A tank-empty report suppresses ambiguous brew.
const lmRead = (h,c,m) => {
  const read=(id,domain)=>typeof id==="string" && id.startsWith(domain+".") && ["on","off"].includes(h.states[id]?.state) ? h.states[id].state : null;
  const main=read(c.entity,"switch"), brew=read(c.lm_brew,"binary_sensor"), tank=read(c.lm_tank,"binary_sensor"),
    steam=read(c.lm_steam,"switch"), backflush=read(c.lm_backflush,"binary_sensor");
  m.status=main === "off" ? "off" : main !== "on" ? "unavailable" : tank==="on" ? "attention" : brew==="on" ? "brewing" : "powered";
  m.lm={brew:main==="on"?brew:null,tank:main==="on"?tank:null,steam:main==="on"?steam:null,backflush:main==="on"?backflush:null};
  m.sw=null;
  if(main==="on" && tank==="on") m.alerts.push("lm_tank_empty");
  return m;
};
const LM_PREV = SVG.coffee_maker;
SVG.coffee_maker = c => {
  const p=lmModel(c);
  if(!p) return LM_PREV(c);
  const {model,finish}=p, [paint,shade]=LM_PAINT[finish];
  const gs=model.startsWith("gs3"), mp=model==="gs3_mp", micra=model==="micra", r=model==="mini_r";
  const x=gs?16:micra?24:18, w=120-2*x, top=gs?23:15, face=gs?42:35, bottom=gs?116:121;
  const rear=gs||micra||["steel","brushed"].includes(finish)?"url(#ID-lmsteel)":"url(#ID-lmpaint)";
  const skin=finish==="steel"?"url(#ID-lmsteel)":finish==="brushed"?"url(#ID-lmbrushed)":"url(#ID-lmpaint)";
  const gauge=(cx,cy,d)=>`<g><circle cx="${cx}" cy="${cy}" r="${d+1}" fill="#14191d"/><circle cx="${cx}" cy="${cy}" r="${d}" fill="url(#ID-lmsteel)"/><circle cx="${cx}" cy="${cy}" r="${d-1.5}" fill="#e0e0d7"/>${[-120,-80,-40,0,40,80,120].map(a=>`<path d="M${cx} ${cy-d+2.1}v1" stroke="#555b5d" stroke-width=".43" transform="rotate(${a} ${cx} ${cy})"/>`).join("")}<path d="M${cx-2} ${cy+1.6}l2 -1.6" stroke="#464c51" stroke-width=".65"/><circle cx="${cx}" cy="${cy}" r=".6" fill="#424950"/></g>`;
  const knob=(cx,cy)=>`<g><circle cx="${cx}" cy="${cy}" r="6.4" fill="#25282a"/><circle cx="${cx}" cy="${cy}" r="5.6" fill="url(#ID-lmknob)" stroke="#0b0e11" stroke-width=".6"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="url(#ID-lmsteel)"/></g>`;
  return `<defs>${DEFS}<linearGradient id="ID-lmpaint" x1="0" x2="1" y1="0" y2=".8"><stop stop-color="${paint}"/><stop offset=".6" stop-color="${paint}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
  <linearGradient id="ID-lmsteel" x1="0" x2="1"><stop stop-color="#747d82"/><stop offset=".13" stop-color="#d9dcdb"/><stop offset=".42" stop-color="#f1f2f0"/><stop offset=".74" stop-color="#9ba2a3"/><stop offset="1" stop-color="#e5e8e7"/></linearGradient>
  <linearGradient id="ID-lmbrushed" x1="0" x2="1"><stop stop-color="#929797"/><stop offset=".32" stop-color="#d2d0ca"/><stop offset=".75" stop-color="#b8bab6"/><stop offset="1" stop-color="#8a9293"/></linearGradient>
  <radialGradient id="ID-lmknob"><stop stop-color="#55595b"/><stop offset="1" stop-color="#17191c"/></radialGradient>
  <linearGradient id="ID-lmglass" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#eef2f4"/><stop offset=".5" stop-color="#b8c0c4"/><stop offset="1" stop-color="#e9eded"/></linearGradient></defs>
  <g class="lm-front" data-profile="${model}" data-finish="${finish}">
    <ellipse cx="60" cy="133" rx="${w/2+4}" ry="3.4" fill="url(#ID-shadow)"/>
    <path d="M${x+4} ${top}H${120-x-4}L${120-x} ${face-6}V${bottom-4}H${x}V${face-6}Z" fill="${gs?rear:skin}" stroke="#444c51" stroke-width=".7"/>
    <path d="M${x+7} ${top+3}H${120-x-7}L${120-x-4} ${face-10}H${x+4}Z" fill="url(#ID-lmglass)" stroke="#92999a" stroke-width=".65"/>
    <path d="M${x+11} ${top+5}H${120-x-11}M${x+10} ${top+8}H${120-x-10}" stroke="#fff" opacity=".6" stroke-width=".6"/>
    ${gs?`<path d="M${x+3} ${top-4}L${x} ${face-2}M${120-x-3} ${top-4}L${120-x} ${face-2}" fill="none" stroke="#f1f3f2" stroke-width="2.5"/><path d="M${x+1} ${top-4}L${x-2} ${face-2}M${120-x-1} ${top-4}L${120-x+2} ${face-2}" fill="none" stroke="#6e7679" stroke-width=".75"/>`: ""}
    <rect x="${x}" y="${face}" width="${w}" height="${gs?19:23}" rx="${gs?2:r?2.6:1.2}" fill="${gs?"url(#ID-lmsteel)":skin}" stroke="${shade}" stroke-width=".6"/>
    <path d="M${x+2} ${face+1}H${120-x-2}" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/>
    ${gs? `${gauge(x+10,face+8,4.2)}${gauge(x+22,face+8,4.2)}
      <rect x="80" y="${face+4}" width="19" height="7" rx="3" fill="#2b343b" stroke="#ddd" stroke-width=".8"/><rect x="83" y="${face+6}" width="13" height="3" rx=".8" fill="#424d53"/>
      ${mp?`<path d="M55 ${face+5}V${top-2}h10v${face-top+7}" fill="url(#ID-lmsteel)" stroke="#484f52"/><circle cx="60" cy="${top-4}" r="5" fill="#d6dadd" stroke="#4b5358"/><path d="M59 ${top+8}h10l5 3h-14" fill="#151719"/>`:`<rect x="46" y="${face-2}" width="28" height="7" rx="3" fill="#2b2d2e" stroke="#687175"/>${[49,54,59,64,69].map(q=>`<circle cx="${q}" cy="${face+1.5}" r="1.2" fill="#d4d4d0"/>`).join("")}`}` :
      `${knob(x+10,face+12)}${knob(110-x,face+12)}<path d="M47 ${face+10}q13-6 27-1l2 7q-16 4-30 0z" fill="#141618" stroke="#474b4d" stroke-width=".55"/><path d="M51 ${face+10}h17" stroke="#4c5053" stroke-width=".7"/>${r?`<rect x="55" y="${face+2}" width="10" height="5" rx=".6" fill="#303337" stroke="#858c90" stroke-width=".5"/>`:''}
      `}
    <path d="M${x+2} ${face+25}H${120-x-2}V${bottom-10}H${x+2}Z" fill="${rear}" stroke="#8b9091" stroke-width=".55"/>
    ${!gs?`${gauge(x+12,face+31,4.6)}${gauge(108-x,face+31,4.6)}`:''}
    <rect x="48" y="${face+22}" width="24" height="7" rx="2" fill="url(#ID-lmsteel)" stroke="#3b444a" stroke-width=".75"/>
    <path d="M51 ${face+28}h18l-2 6H53Z" fill="#22272b" stroke="#676d72" stroke-width=".6"/>
    <path d="M56 ${face+32}h8v12l-2 4h-4l-2-4z" fill="url(#ID-lmknob)" stroke="#111619" stroke-width=".6"/>
    <path d="M${120-x-7} ${face+27}q8 5 4 15l-4 15" fill="none" stroke="#50585d" stroke-width="4" stroke-linecap="round"/><path d="M${120-x-7} ${face+27}q8 5 4 15l-4 15" fill="none" stroke="#d1d6d6" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M${x+7} ${face+28}l-1 10" stroke="#d9dfdf" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M${x+2} ${bottom-15}H${120-x-2}L${120-x+2} ${bottom-3}H${x-2}Z" fill="url(#ID-lmsteel)" stroke="#5f696e" stroke-width=".7"/>
    <path d="M${x+4} ${bottom-13}H${120-x-4}L${120-x-1} ${bottom-5}H${x+1}Z" fill="#343b3e"/>${Array.from({length:17},(_,i)=>`<path d="M${x+5+i*(w-10)/16} ${bottom-12}l${(i-8)*.14} 6" stroke="#91999b" stroke-width=".65"/>`).join("")}
    <rect x="${x-2}" y="${bottom-3}" width="${w+4}" height="9" rx="1" fill="${gs?'url(#ID-lmsteel)':skin}" stroke="${shade}" stroke-width=".6"/>
    <text x="${120-x-4}" y="${bottom+2.9}" text-anchor="end" font-family="sans-serif" font-size="3.3" font-weight="bold" fill="${["black","blue","red"].includes(finish)?'#e8eaea':'#af2933'}">LA MARZOCCO</text>
  </g>
  <!-- Dashboard-only state marks, intentionally distinct from real lamps and gauges. -->
  <g class="lm-overlay"><path class="lm-brew" d="M43 ${face+46}a17 17 0 1 0 34 0a17 17 0 1 0 -34 0" fill="none" stroke="#48cad0" stroke-width="1.5" stroke-dasharray="5 5"/>
  <g class="lm-tank"><rect x="4" y="94" width="13" height="13" rx="3" fill="#ac6c16"/><path d="M10.5 96v6m0 2v1" stroke="white" stroke-width="1.2"/></g>
  <g class="lm-steam"><rect x="4" y="109" width="13" height="13" rx="3" fill="#536e83"/><path d="M8 118q3-2 0-5m4 5q3-2 0-5" fill="none" stroke="white" stroke-width=".9"/></g>
  <g class="lm-backflush"><rect x="103" y="109" width="13" height="13" rx="3" fill="#6762a0"/><path d="M106 115a4 4 0 0 1 7-2l1-2v4h-4m3 1a4 4 0 0 1-7 2l-1 2v-4h4" fill="none" stroke="white" stroke-width=".8"/></g></g>`;
};
