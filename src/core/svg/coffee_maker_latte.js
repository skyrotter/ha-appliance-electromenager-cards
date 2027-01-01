/* Machine à café automatique en photo (option style: latte = Philips EP544X série 5400 LatteGo) : photo détourée + calques animés
   (écran qui s'éclaire, filet de café sous la buse, tasse qui se remplit, vapeur). Les autres styles gardent le dessin d'origine. */
const CF_LATTE_IMG = "data:image/webp;base64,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";
const CF_DRAW = SVG.coffee_maker;
SVG.coffee_maker = (c) => {
  if (cfStyle(c) !== "latte") return CF_DRAW(c);
  return `<defs>${DEFS}
<linearGradient id="ID-cof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a24"/><stop offset=".15" stop-color="#4a2a14"/><stop offset="1" stop-color="#2a170b"/></linearGradient>
<linearGradient id="ID-mug" x1="0" x2="1"><stop offset="0" stop-color="#e9ecef"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5db"/></linearGradient>
<clipPath id="ID-cup"><path d="M53 98h15l-1.5 10q-.5 1.5-2 1.5h-8q-1.5 0-2-1.5z"/></clipPath></defs>
<g class="cf s-latte">
<ellipse cx="60" cy="133" rx="42" ry="4" fill="url(#ID-shadow)"/>
<image href="${CF_LATTE_IMG}" x="23" y="8" width="74" height="124" preserveAspectRatio="none"/>
<rect class="cf-scr" x="29.5" y="21.5" width="63" height="22" rx="3"/>
<circle class="cf-led" cx="33" cy="33.5" r="2.2"/>
<path class="cf-stream" d="M60.6 80v19"/>
<path d="M53 98h15l-1.5 10q-.5 1.5-2 1.5h-8q-1.5 0-2-1.5z" fill="url(#ID-mug)" stroke="#aab2ba" stroke-width=".5" opacity=".9"/>
<g clip-path="url(#ID-cup)"><rect class="cf-level" x="52" y="98" width="17" height="12" fill="url(#ID-cof)"/></g>
<g class="cf-steam"><path d="M57 96q-3-5 0-9t0-9"/><path d="M64 96q-3-5 0-9t0-9"/></g>
</g>`;
};

// NEFF current UK built-in connected machines plus two exact legacy models.
// The CL9 X/Y product pages use the same OEM face, verified geometry; X is
// plumbed and Y tank-fed. Neither property is a detected live water level.
const NEFF_COFFEE=Object.freeze({
 neff_c17ks61g0:["C17KS61G0","legacy","graphite",false],
 neff_cl4tt11g0:["CL4TT11G0","modern","graphite",false],
 neff_cl9tx11x0:["CL9TX11X0","modern","flex",true],
 neff_cl9tx11y0:["CL9TX11Y0","modern","flex",true],
});
const NEFF_COFFEE_TRIMS=Object.freeze({deep_black:"#27272a",anthracite_grey:"#727476",metallic_silver:"#c5c8cb",brushed_bronze:"#99705d"});
const neffCoffeeModel=c=>Object.hasOwn(NEFF_COFFEE,c?.style)?NEFF_COFFEE[c.style]:null;
const neffCoffeeFront=c=>{
 const [sku,shape,finish,flex]=neffCoffeeModel(c),old=shape==="legacy",trim=flex&&Object.hasOwn(NEFF_COFFEE_TRIMS,c.finish)?c.finish:flex?"deep_black":"graphite",trimColor=flex?NEFF_COFFEE_TRIMS[trim]:"#737779";
 const x=7,y=29,w=106,h=106*455/596,bot=y+h,controlBottom=y+17,wellY=controlBottom+6,wellBottom=bot-10,wellX=34,wellW=52;
 return `<defs>${DEFS}<linearGradient id="ID-ncf-black" x1="0" y1="0" x2="1" y2=".45"><stop stop-color="#101418"/><stop offset=".54" stop-color="#303438"/><stop offset="1" stop-color="#181b1e"/></linearGradient><linearGradient id="ID-ncf-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#24272a"/><stop offset=".45" stop-color="#121619"/><stop offset="1" stop-color="#2e3235"/></linearGradient><linearGradient id="ID-ncf-well" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#131719"/><stop offset=".6" stop-color="#262b2e"/><stop offset="1" stop-color="#41474b"/></linearGradient><linearGradient id="ID-ncf-tray" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d2d5d5"/><stop offset=".5" stop-color="#8b9094"/><stop offset="1" stop-color="#4e5358"/></linearGradient></defs>
 <g class="neff-coffee" data-model="${sku}" data-view="front" data-shape="${shape}" data-finish="${finish}" data-trim="${trim}" role="img" aria-label="NEFF ${sku}">
 <ellipse cx="60" cy="${bot+3}" rx="53" ry="3.5" fill="url(#ID-shadow)"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".35" fill="url(#ID-ncf-black)" stroke="#26292b" stroke-width=".55"/>
 <rect x="${x}" y="${y}" width="3.6" height="${h}" fill="${trimColor}"/><rect x="${x+w-3.6}" y="${y}" width="3.6" height="${h}" fill="${trimColor}"/>
 <path d="M${x+.8} ${y+.5}v${h-1}M${x+w-.8} ${y+.5}v${h-1}" stroke="#fff" stroke-opacity=".18" stroke-width=".4"/>
 <rect x="${x+3.6}" y="${y}" width="${w-7.2}" height="17" fill="url(#ID-ncf-glass)"/>
 <rect x="${old?50:45}" y="${y+2.7}" width="${old?20:30}" height="${old?7.4:11.3}" rx=".3" fill="#0f1418" stroke="#42494d" stroke-width=".34"/>
 <path d="M${old?51:46} ${y+3.4}h${old?18:28}" stroke="#586066" stroke-opacity=".35" stroke-width=".4"/>
 ${old?[-23,-15,-7,7,15,23].map(v=>`<circle cx="${60+v}" cy="${y+13}" r=".65" fill="none" stroke="#747b80" stroke-width=".35"/>`).join(""):`<circle cx="35" cy="${y+8.5}" r=".75" fill="none" stroke="#7c858a" stroke-width=".4"/><circle cx="86" cy="${y+8.5}" r=".65" fill="none" stroke="#7c858a" stroke-width=".4"/>`}
 <path d="M${x+4} ${controlBottom}h${w-8}" stroke="#121619" stroke-width=".8"/>
 <rect x="${wellX}" y="${wellY}" width="${wellW}" height="${wellBottom-wellY}" fill="url(#ID-ncf-well)" stroke="#31363b" stroke-width=".45"/>
 <rect x="${wellX}" y="${wellY}" width="${wellW}" height="4.2" fill="#25292c"/>
 <text x="60" y="${controlBottom+4.2}" font-size="2.5" font-weight="700" letter-spacing=".18" text-anchor="middle" fill="#cdd0d1">NEFF</text>
 <rect x="${old?53.2:53.8}" y="${wellY+5}" width="${old?13.6:12.4}" height="${old?17.8:15.5}" rx=".45" fill="#20262a" stroke="#646b72" stroke-width=".45"/>
 <rect x="55" y="${wellY+6.3}" width="10" height="${old?14:12}" fill="#15191d" stroke="#41484d" stroke-width=".3"/>
 <path d="M56.5 ${wellY+(old?24:21)}v2m7-2v2" stroke="#646c70" stroke-width="1.1" stroke-linecap="round"/>
 <path d="M${wellX+1.5} ${wellBottom}h${wellW-3}l5 3h-${wellW+7}Z" fill="url(#ID-ncf-tray)" stroke="#969b9d" stroke-width=".4"/>
 <rect x="${wellX-4}" y="${wellBottom+3}" width="${wellW+8}" height="${bot-(wellBottom+3)}" fill="#1c2124"/>
 <g transform="translate(60 ${bot+10})"><g class="ncf-cycle" aria-hidden="true"><circle r="3.2" fill="none" stroke="var(--ac-hi,#5b9ad9)" stroke-width="1.1" stroke-dasharray="3 2"/></g></g>
 </g>`;
};
const NCF_BASE=SVG.coffee_maker;
SVG.coffee_maker=c=>neffCoffeeModel(c)?neffCoffeeFront(c):NCF_BASE(c);

// Siemens current UK built-in range, independently verified front references.
// CT918L1D0 is plumbed; M0 and B0 have a tank, never represented as a live level.
const SIEMENS_COFFEE=Object.freeze({
 siemens_ct918l1d0:["CT918L1D0","black","dark-metal",true],
 siemens_ct918l1m0:["CT918L1M0","matte_black","black",true],
 siemens_ct718l1b0:["CT718L1B0","black","silver",false],
});
const siemensCoffeeModel=c=>Object.hasOwn(SIEMENS_COFFEE,c?.style)?SIEMENS_COFFEE[c.style]:null;
const nativeCoffeeModel=c=>neffCoffeeModel(c)||siemensCoffeeModel(c);
const siemensCoffeeFront=c=>{
 const [sku,finish,separator,studio]=siemensCoffeeModel(c),matte=finish==="matte_black";
 const x=7,y=29,w=106,h=106*455/594,bot=y+h;
 const bar={black:"#101113","dark-metal":"#626365",silver:"#c7c9cb"}[separator];
 return `<defs>${DEFS}
 <linearGradient id="ID-scf-casing" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="${matte?"#252525":"#151719"}"/><stop offset=".52" stop-color="${matte?"#303030":"#303337"}"/><stop offset="1" stop-color="${matte?"#202020":"#151719"}"/></linearGradient>
 <linearGradient id="ID-scf-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${matte?"#2d2d2d":"#17191b"}"/><stop offset=".6" stop-color="#101214"/><stop offset="1" stop-color="${matte?"#303030":"#242629"}"/></linearGradient>
 <linearGradient id="ID-scf-well" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#101112"/><stop offset=".47" stop-color="${matte?"#282828":"#494c50"}"/><stop offset="1" stop-color="#151617"/></linearGradient>
 <linearGradient id="ID-scf-nozzle" x1="0" y1="0" x2="1" y2=".3"><stop stop-color="${matte?"#292929":"#727478"}"/><stop offset="1" stop-color="${matte?"#181818":"#3d4043"}"/></linearGradient>
 </defs><g class="siemens-coffee" data-model="${sku}" data-view="front" data-finish="${finish}" data-separator="${separator}" role="img" aria-label="Siemens ${sku}">
 <ellipse cx="60" cy="${bot+3}" rx="53" ry="3" fill="url(#ID-shadow)"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".25" fill="url(#ID-scf-casing)" stroke="#353638" stroke-width=".5"/>
 <rect x="${x+.2}" y="${y+.2}" width="${w-.4}" height="15.2" fill="url(#ID-scf-glass)"/>
 <rect x="45.6" y="${y+2.35}" width="28.8" height="12.3" rx=".25" fill="#101416" stroke="#31363b" stroke-width=".3"/>
 <path d="M46.5 ${y+3.25}h27" stroke="#62666a" stroke-opacity=".23" stroke-width=".45"/>
 <circle cx="33.5" cy="${y+13.6}" r=".55" fill="none" stroke="#6f7376" stroke-width=".36"/>
 <path d="M33.5 ${y+12.6}v.65m52.1-4.9q1.2-1.05 2.4 0m-2 .58q.8-.65 1.6 0m-.9.7h.2" fill="none" stroke="#6f7376" stroke-width=".35" stroke-linecap="round"/>
 <rect class="scf-separator" x="${x+.2}" y="${y+15.45}" width="${w-.4}" height="1.8" fill="${bar}"/>
 <path d="M${x+.5} ${y+17.9}h${w-1}" stroke="#08090a" stroke-width=".55"/>
 <rect x="32.6" y="${y+26.7}" width="54.8" height="40" rx="1.25" fill="url(#ID-scf-well)" stroke="${matte?"#181818":"#515356"}" stroke-width=".5"/>
 <path d="M36.5 ${y+27}v35.1h12.3V${y+27}zm34.7 0v35.1h12.3V${y+27}z" fill="${matte?"#222222":"#44474a"}" stroke="#161719" stroke-width=".6"/>
 <rect x="53" y="${y+27}" width="14" height="18.6" rx=".25" fill="url(#ID-scf-nozzle)" stroke="#252729" stroke-width=".45"/>
 <path d="M53.2 ${y+45.4}h13.6m-6.8 0v.75" stroke="${matte?"#343434":"#9c9fa1"}" stroke-width=".55"/>
 <path d="M36.5 ${y+62.7}h47l3.4 3.3H33.1Z" fill="${matte?"#252525":"#6c7074"}" stroke="#232527" stroke-width=".35"/>
 <path d="M45 ${y+63.7}h30m-31 .55h32" stroke="#202224" stroke-width=".38"/>
 <text x="60" y="${bot-7.2}" text-anchor="middle" font-size="2.3" font-weight="700" fill="${matte?"#111111":"#dadcdd"}" letter-spacing=".25">SIEMENS</text>
 ${studio?`<text x="60" y="${bot-4.1}" text-anchor="middle" font-size="1.65" fill="${matte?"#1b1b1b":"#a9adb0"}">studioLine</text>`:""}
 <g transform="translate(60 ${bot+10})"><g class="ncf-cycle" aria-hidden="true"><circle r="3.2" fill="none" stroke="var(--ac-hi,#5b9ad9)" stroke-width="1.1" stroke-dasharray="3 2"/></g></g>
 </g>`;
};
const SCF_BASE=SVG.coffee_maker;
SVG.coffee_maker=c=>siemensCoffeeModel(c)?siemensCoffeeFront(c):SCF_BASE(c);
// Miele UK manufacturer-linked connected coffee variants. Fixed SKU finishes; no cup, milk vessel or dispense state is inferred.
const MIELE_COFFEE=Object.freeze({
 miele_cm6360_obsidian_black_cm:["CM 6360","cm6","obsidian_black_cm","champagne",251,359],
 miele_cm7550_obsidian_black:["CM 7550","cm7","obsidian_black","graphite",311,397],
 miele_cm6560_graphite_grey_pf:["CM 6560","cm6","graphite_grey_pf","graphite",251,359],
 miele_cm6560_obsidian_black_pf:["CM 6560","cm6","obsidian_black_pf","black",251,359],
 miele_cm6160_lotus_white:["CM 6160","cm6","lotus_white","white",251,359],
 miele_cm6160_obsidian_black:["CM 6160","cm6","obsidian_black","black",251,359],
 miele_cva7845_graphite_grey:["CVA 7845","cva_touch","graphite_grey","graphite",595,455],
 miele_cva7845_obsidian_black:["CVA 7845","cva_touch","obsidian_black","black",595,455],
 miele_cva7845_obsidian_black_matt:["CVA 7845","cva_touch","obsidian_black_matt","matte",595,455],
 miele_cva7845_pearl_beige:["CVA 7845","cva_touch","pearl_beige","beige",595,455],
 miele_cva7845_cleansteel:["CVA 7845","cva_touch","cleansteel","steel",595,455],
 miele_cva7445_cleansteel:["CVA 7445","cva_direct","cleansteel","steel",595,455],
 miele_cva7440_graphite_grey:["CVA 7440","cva_direct","graphite_grey","graphite",595,455],
 miele_cva7440_obsidian_black:["CVA 7440","cva_direct","obsidian_black","black",595,455],
 miele_cva7440_pearl_beige:["CVA 7440","cva_direct","pearl_beige","beige",595,455],
 miele_cva7440_cleansteel:["CVA 7440","cva_direct","cleansteel","steel",595,455],
 miele_cva7840_cleansteel:["CVA 7840","cva_touch","cleansteel","steel",595,455],
 miele_cm7750_obsidian_black_matt:["CM 7750","cm7","obsidian_black_matt","matte",311,420],
 miele_cm7750_obsidian_black:["CM 7750","cm7","obsidian_black","black",311,420],
});
const MIELE_COFFEE_FINISHES=Object.freeze({
 obsidian_black_cm:"Obsidian black CleanSteelMetallic",obsidian_black:"Obsidian black",obsidian_black_pf:"Obsidian black PearlFinish",graphite_grey_pf:"Graphite grey PearlFinish",lotus_white:"Lotus white",graphite_grey:"Graphite grey",obsidian_black_matt:"Obsidian black matt",pearl_beige:"Pearl beige",cleansteel:"Stainless steel/CleanSteel"
});
const mieleCoffeeModel=c=>Object.hasOwn(MIELE_COFFEE,c?.style)?MIELE_COFFEE[c.style]:null;
const mieleCoffeeFront=c=>{
 const [sku,shape,finish,palette,mmw,mmh]=mieleCoffeeModel(c),built=shape.startsWith("cva"),touch=shape==="cva_touch",cm7=shape==="cm7";
 const colors={graphite:["#64666a","#97969a","#4c4e51"],black:["#111518","#35383b","#14181b"],matte:["#191b1d","#292c2e","#161719"],beige:["#aaa098","#c8bfb4","#948a82"],steel:["#878a8c","#e1e1de","#96989a"],champagne:["#a99a83","#d6c6aa","#9f907c"],white:["#d8dbdc","#fbfbf9","#b6babc"]}[palette];
 const panel=(palette==="steel"||palette==="champagne")?"#151719":colors[0],mark=palette==="white"||palette==="beige"||palette==="graphite"?"#303336":"#c6cacb";
 const h=built?106*mmh/mmw:111,w=built?106:h*mmw/mmh,x=(120-w)/2,y=(140-h)/2-3,base=y+h;
 const edge="url(#ID-mcf-finish)",metal="url(#ID-mcf-metal)",screen="#10151a",recess="url(#ID-mcf-well)";
 const buttons=(positions,yy)=>positions.map(xx=>`<circle cx="${xx}" cy="${yy}" r=".62" fill="none" stroke="${mark}" stroke-width=".32" opacity=".66"/>`).join("");
 const display=(xx,yy,ww,hh)=>`<rect x="${xx}" y="${yy}" width="${ww}" height="${hh}" rx=".45" fill="${screen}" stroke="#42474a" stroke-width=".35"/><path d="M${xx+.7} ${yy+.7}h${ww-1.4}" stroke="#697279" stroke-opacity=".25" stroke-width=".3"/>`;
 const tray=(yy,ww)=>`<rect x="${(100-ww)/2}" y="${yy}" width="${ww}" height="3.2" rx=".5" fill="${metal}"/><path d="M${(100-ww)/2+3} ${yy+1.3}h${ww-6}m-${ww-6} 1.1h${ww-6}" stroke="#52565a" stroke-width=".5"/>`;
 const body=built?`
 <rect x="0" y="0" width="100" height="100" rx=".4" fill="${edge}" stroke="#242628" stroke-width=".4"/>
 <rect x=".4" y=".4" width="99.2" height="26.5" fill="${panel}"/>
 ${touch?display(37,5.8,26,12):display(43.6,9.5,12.8,6)}
 ${touch?buttons([25,75],21):buttons([20,26,32,38,62,68,74,80],12.5)+buttons([20,26,32,38,44,56,62,68,74,80],21)}
 <rect x=".4" y="26.3" width="99.2" height="12.3" fill="${edge}"/>
 <path d="M0 25.8h100" stroke="#15191c" stroke-width=".8"/>
 <rect x="10.5" y="39" width="79" height="48.5" fill="${recess}" stroke="#303336" stroke-width=".4"/>
 <rect x="10.5" y="39" width="79" height="4" fill="#202226"/>
 <rect x="42" y="39" width="16" height="11.5" rx=".25" fill="${metal}"/><path d="M47 51v2m6-2v2" stroke="#44494b" stroke-width="1.1" stroke-linecap="round"/>
 ${tray(86.6,79)}
 <rect x=".4" y="89.4" width="99.2" height="10.2" fill="${edge}"/>
 <text x="50" y="95.5" font-size="3.25" font-family="Arial,sans-serif" font-weight="700" text-anchor="middle" fill="${mark}">Miele</text>
 `:`
 <rect x="0" y="0" width="100" height="100" rx="2.2" fill="${edge}" stroke="#27292c" stroke-width=".6"/>
 <rect x="1" y=".6" width="98" height="${cm7?28:30}" rx="1.5" fill="${panel}"/>
 ${cm7?display(36,4,28,17):display(35,6,30,11)}
 ${cm7?buttons([16,84],22):buttons([19,27,73,81],11)+buttons([19,27,73,81],17)+buttons([13,26,39,46,54,61,74,87],24)}
 <path d="M2 28.8h96" stroke="#14181a" stroke-width="1"/>
 <rect x="1" y="30" width="98" height="3.6" fill="${edge}"/>
 <rect x="4" y="34" width="92" height="47" fill="${edge}"/>
 <path d="M4 57h92" stroke="#26272a" stroke-width=".4"/>
 ${cm7?"":`<rect x="14" y="35" width="5" height="10" rx=".9" fill="${metal}"/>`}
 <rect x="34.5" y="34" width="31" height="12.4" rx=".4" fill="${palette==="matte"?"#282b2d":metal}" stroke="#414448" stroke-width=".45"/>
 <path d="M42 47v2.6m16-2.6v2.6" stroke="#34383b" stroke-width="1.6" stroke-linecap="round"/>
 <text x="50" y="42.5" font-family="Arial,sans-serif" font-size="4.1" font-weight="700" text-anchor="middle" fill="${palette==="matte"?"#9fa2a4":"#515457"}">Miele</text>
 ${tray(80.4,92)}
 <rect x=".5" y="83.6" width="99" height="10" rx="1.2" fill="${edge}"/>
 <rect x="2.7" y="92" width="94.6" height="6" rx="1.1" fill="#1b1d20"/>
 <path d="M4 98.4h92" stroke="#101113" stroke-width="2"/>
 `;
 return `<defs>${DEFS}<linearGradient id="ID-mcf-finish" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="${colors[0]}"/><stop offset=".48" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/></linearGradient><linearGradient id="ID-mcf-metal"><stop stop-color="#798084"/><stop offset=".3" stop-color="#d4d7d8"/><stop offset=".55" stop-color="#b0b7b9"/><stop offset=".8" stop-color="#eef0ed"/><stop offset="1" stop-color="#929699"/></linearGradient><linearGradient id="ID-mcf-well" x2="0" y2="1"><stop stop-color="#080b0d"/><stop offset=".6" stop-color="#25272a"/><stop offset="1" stop-color="#4b4e50"/></linearGradient></defs>
 <g class="miele-coffee" data-model="${sku}" data-style="${c.style}" data-view="front" data-finish="${finish}" data-shape="${shape}" data-width="${mmw}" data-height="${mmh}" role="img" aria-label="Miele ${sku}">
 <ellipse cx="60" cy="${base+2}" rx="${w/2}" ry="2.6" fill="url(#ID-shadow)"/>
 <g transform="translate(${x} ${y})scale(${w/100} ${h/100})">${body}</g>
 <g transform="translate(60 ${base+9})"><g class="ncf-cycle" aria-hidden="true"><circle r="3.2" fill="none" stroke="var(--ac-hi,#5b9ad9)" stroke-width="1.1" stroke-dasharray="3 2"/></g></g></g>`;
};
const MCF_BASE=SVG.coffee_maker;
SVG.coffee_maker=c=>mieleCoffeeModel(c)?mieleCoffeeFront(c):MCF_BASE(c);
