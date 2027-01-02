/* Stock OEM front elevations, proportioned by the exact model W/H.
   The detached status dot is card telemetry, not a printer LED. No invented
   paper output, physical LCD, scanner light or internal movement. */
const BROTHER_HL_MONO = Object.freeze({
  brother_hll2400dwe_svg:{sku:"HL-L2400DWE",w:356,h:183,finish:"charcoal",shape:"single",manual:true,monoFront:true},
  brother_hll2445dw_svg:{sku:"HL-L2445DW",w:356,h:183,finish:"charcoal",shape:"single",manual:true,monoFront:true},
  brother_hll2447dw_svg:{sku:"HL-L2447DW",w:356,h:183,finish:"charcoal",shape:"single",manual:true,monoFront:true},
});
// Brother UK colour LED multifunction group. The physical screen is unlit.
// Identical factory cabinets share a projection, including the two E editions.
const BROTHER_LED_MFP = Object.freeze(Object.fromEntries([
  ["DCP-L3515CDW","flat"],["DCP-L3520CDW","flat"],["DCP-L3520CDWE","flat"],["DCP-L3527CDW","flat"],
  ["DCP-L3555CDW","adf"],["MFC-L3740CDW","adf"],["MFC-L3740CDWE","adf"],
  ["MFC-L8340CDW","business"],["MFC-L8390CDW","business"],
].map(([sku,shape])=>["brother_"+sku.toLowerCase().replace("-","")+"_svg",{
  sku, w:410, h:shape==="flat"?355:401, depth:shape==="business"?462:444,
  shape, finish:shape==="business"?"white-grey":"white-black", manual:true, colour:true, ledMfp:true
}])));
const brotherLedMfp = (m,r) => {
  const feeder=m.shape!=="flat", grey=m.shape==="business", y=feeder?18:7;
  const front=grey?"#a3a5a7":"#2e3033", panel=grey?"#929496":"#393b3e";
  const rim="#a9aaad", white="#e7e7e8", dark="#25272b";
  return `<g class="bro-led-cabinet" data-depth="${m.depth}">
    <defs>
      <linearGradient id="ID-led-shell"><stop stop-color="#bbbcbf"/><stop offset=".055" stop-color="#e5e5e6"/><stop offset=".5" stop-color="#f8f8f9"/><stop offset=".95" stop-color="#e4e5e6"/><stop offset="1" stop-color="#b7b8ba"/></linearGradient>
      <linearGradient id="ID-led-tray" x2="0" y2="1"><stop stop-color="#121416"/><stop offset="1" stop-color="${grey?"#a5a6a7":"#555659"}"/></linearGradient>
    </defs>
    ${feeder?`<path d="M3 15V9Q4 4 11 3H29L37 9H94L98 15Z" fill="url(#ID-led-shell)" stroke="${rim}" stroke-width=".45"/>
      <path d="M22 8L29 1H38L42 5L83 1L87 4L64 10H35Z" fill="#ededef" stroke="${rim}" stroke-width=".45"/>
      <path d="M32 3l4 5h22l20-5-36 4-5-4Z" fill="#a1a2a5"/>`:""}
    ${r(0,y-6,100,105-y,"url(#ID-led-shell)",3,rim)}
    ${r(.6,y-6,98.8,5.6,white,2)}
    ${r(3,y,94,27,front,1.5)}
    ${r(24,y+9,70,16,"url(#ID-led-tray)",1)}
    <path d="M35 ${y+24}h46l-5-3H41Z" fill="${grey?"#c8c9cc":"#35383a"}"/>
    ${r(3,y+1,35,14,panel,1.2)}
    ${feeder?r(9,y+3,20,9,"#191f24",.8):r(10,y+4,16,3.4,"#191f24",.45)}
    ${!feeder?[0,1,2,3,4,5].map(i=>r(10+i*2.8,y+10,1.9,1.3,"#777c81",.3)).join(""):""}
    ${[0,1,2].map(i=>r(31,y+3+i*3.1,2,1.8,"#696c70",.5)).join("")}
    ${r(3,y+28,94,68-y,"url(#ID-led-shell)",1,rim)}
    ${r(34,y+29,32,6,"#b2b4b8",1)}
    ${r(35,y+31,30,4,"#d5d6d8",.7)}
    ${grey?r(4,y+34,2,4,dark,.3):""}
    <text x="50" y="${y+43}" font-size="4" font-weight="700" text-anchor="middle" fill="#67686c">brother</text>
    ${["#38a0c6","#d15e8a","#e0b946"].map((c,i)=>`<circle cx="${88+i}" cy="70" r="1" fill="${c}"/>`).join("")}
    <path d="M3 74H97M33 99v-5h34v5" fill="none" stroke="${rim}" stroke-width=".75"/>
    ${r(34,94,32,5,"#aaaeb3",.5)}
    ${r(36,97,28,2,"#65696c",.5)}
  </g>`;
};

const BROTHER_OFFICE=Object.freeze({
  ...BROTHER_LED_MFP,
  brother_hll3215cw_svg:{sku:"HL-L3215CW",w:399,h:239,finish:"white-grey",shape:"single",colour:true,manual:true},
  brother_hll3220cw_svg:{sku:"HL-L3220CW",w:399,h:239,finish:"white-grey",shape:"single",colour:true,manual:true},
  brother_hll3220cwe_svg:{sku:"HL-L3220CWE",w:399,h:239,finish:"white-grey",shape:"single",colour:true,manual:true},
  brother_hll3240cdw_svg:{sku:"HL-L3240CDW",w:399,h:239,finish:"white-grey",shape:"single",colour:true,manual:true},
  brother_hll8230cdw_svg:{sku:"HL-L8230CDW",w:399,h:274,finish:"white-grey",shape:"single",colour:true,manual:true},
  brother_hll8240cdw_svg:{sku:"HL-L8240CDW",w:399,h:274,finish:"white-grey",shape:"single",colour:true,manual:true,usb:true},
  brother_hll2460dw_svg:{sku:"HL-L2460DW",w:356,h:183,finish:"charcoal",shape:"single",recessedGrip:true,manual:true},
  brother_hll2400dw_svg:{sku:"HL-L2400DW",w:356,h:183,finish:"charcoal",shape:"single"},
  brother_hll2865dw_svg:{sku:"HL-L2865DW",w:356,h:183,finish:"white",shape:"single"},
  brother_dcpl2620dw_svg:{sku:"DCP-L2620DW",w:410,h:272,finish:"charcoal",shape:"flat"},
  brother_dcpl2627dw_svg:{sku:"DCP-L2627DW",w:410,h:272,finish:"charcoal",shape:"flat"},
  brother_dcpl2660dw_svg:{sku:"DCP-L2660DW",w:410,h:319,finish:"charcoal",shape:"adf"},
  brother_mfcl2860dw_svg:{sku:"MFC-L2860DW",w:410,h:319,finish:"charcoal",shape:"adf"},
  brother_dcpl3560cdw_svg:{sku:"DCP-L3560CDW",w:410,h:401,finish:"white-black",shape:"colour",colour:true},
  brother_mfcl3760cdw_svg:{sku:"MFC-L3760CDW",w:410,h:401,finish:"white-black",shape:"colour",colour:true,usb:true},
  ...BROTHER_HL_MONO
});
const brotherOfficeModel=c=>c&&Object.hasOwn(BROTHER_OFFICE,c.model)?BROTHER_OFFICE[c.model]:null;
const broOfficeRect=(x,y,w,h,fill,r=.8,stroke="none")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".65"/>`;
// UK/EU colour HL series. The taller pair use an angled touchscreen.
// The rendered panel, top output recess and drawer never imply a job or toner level.
const brotherColourHL=(m,r)=>{
 const touch=m.h===274,face=touch?19:13;
 const rim="#adb1b4",body="#e3e4e4",recess="#838688";
 return `<g class="bro-hl-front">
   <defs><linearGradient id="ID-hl-panel"><stop stop-color="#c5c8c9"/><stop offset=".1" stop-color="#efefee"/><stop offset=".86" stop-color="#e4e5e4"/><stop offset="1" stop-color="#c8cbcc"/></linearGradient></defs>
   ${r(0,2,100,97,"url(#ID-hl-panel)",3,rim)}
   ${r(2,1,96,face,body,2,rim)}
   ${touch?r(31,2,61,5,"#bcbdbe",1)+r(4,1,22,15,"#818588",1.4)+r(5,2,20,12,"#34373a",1)+r(7,3,13,9,"#646d72",.6)+r(22,5,1.2,4,"#888",.3):
     r(5,1,90,5,"#373b3e",1)+r(7,2,18,3,"#23272a",.7)+r(35,4,30,2,"#515456",.4)}
   ${r(6,face,88,52,body,.8,rim)}
   <path d="M34 ${face}h32v8H34Z" fill="#c6c8c9"/><path d="M35 ${face+1}h30v2H35Z" fill="${recess}"/>
   <text x="50" y="${face+27}" font-size="6.5" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle" fill="#5c6064">brother</text>
   ${m.usb?r(1.4,face+11,3,10,"#b6b9bb",.4)+r(2.1,face+12,1.6,7,"#25292b",.2):""}
   <g transform="translate(87 59) rotate(45)"><path d="M-2-2h4v4h-4Z" fill="#3296bd"/><path d="M0-2h2v2H0Z" fill="#d64a81"/><path d="M0 0h2v2H0Z" fill="#f4c348"/></g>
   ${r(6,65,88,34,"#d8dadb",.8,rim)}
   <path d="M33 99L35 91H65L67 99Z" fill="#b8bbbd"/><path d="M35 92H65" stroke="${recess}" stroke-width="1.5"/>
 </g>`;
};
// The three UK models share the same Brother cabinet photograph.
const brotherMonoHL = r => `<g class="bro-mono-front">
  <defs>
    <linearGradient id="ID-mono-shell">
      <stop stop-color="#363739"/><stop offset=".08" stop-color="#525356"/>
      <stop offset=".88" stop-color="#444548"/><stop offset="1" stop-color="#2f3033"/>
    </linearGradient>
    <linearGradient id="ID-mono-grip" x2="0" y2="1">
      <stop stop-color="#121316"/><stop offset="1" stop-color="#343539"/>
    </linearGradient>
  </defs>
  ${r(0,1,100,98,"url(#ID-mono-shell)",3,"#292a2c")}
  ${r(3,2,94,6,"#606164",1)}
  ${r(23,2,54,4,"#25262a",1)}
  ${r(5,3,12,2.6,"#393a3c",.6)}
  ${r(6,16,88,31,"#48494c",1.6,"#222326")}
  ${r(36,16,28,5,"url(#ID-mono-grip)",.8)}
  <text x="50" y="37" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="5.7" fill="#f1f2f2">brother</text>
  <path d="M1 53H99" stroke="#1a1b1d" stroke-width="1.6"/>
  <path d="M35 99V88Q35 84 38 84H62Q65 84 65 88V99" fill="url(#ID-mono-grip)"/>
  ${r(38,85,24,5,"#111214",1)}
</g>`;
const brotherOfficeArt=c=>{
  const m=brotherOfficeModel(c);if(!m)return null;
  const w=m.w*(103/410),h=m.h*(103/410), x=(120-w)/2,y=70-h/2;
  const white=m.finish!=="charcoal",body=white?"#d5d7d8":"#55595b",edge=white?"#a9adb0":"#303438",panel=white?"#e5e6e7":"#45494c",black="#262b2e",r=broOfficeRect;
  const baseH=m.shape==="single"?49:m.colour?51:46,adf=m.shape==="adf"||m.colour;
  // Geometry projected front-only; top sloping tray silhouette is on the ADF itself.
  const shell=r(0,0,100,100,body,3,edge)+r(1,2,98,96,panel,2)+r(2,100-baseH,96,baseH-2,body,2);
  const baseY=100-baseH;
  const drawer=m.shape==="single"?r(2,53,96,45,body,2,edge)+r(36,95,28,5,edge,1.4):r(2,baseY,96,baseH*.47,panel,2,edge)+r(35,baseY-.4,30,3,edge,.7)
    +r(2,baseY+baseH*.49,96,baseH*.49,body,2,edge)+r(36,96,28,4,edge,1.4)
    +`<text x="50" y="${baseY+baseH*.27}" font-size="3.8" text-anchor="middle" font-weight="600" font-family="sans-serif" fill="${white?"#72777a":"#c8c9ca"}">brother</text>`;
  let top="";
  if(m.shape==="single"){
    top=r(1,1,98,baseY-2,body,2)+r(6,10,88,baseY-14,panel,2,edge)+r(36,9.7,28,3,edge,.8)+`<text x="50" y="35" font-size="4.2" text-anchor="middle" font-weight="600" font-family="sans-serif" fill="${white?"#72777a":"#c8c9ca"}">brother</text>`;
  }else{
    const upper=adf?22:12,panelY=upper+1;
    const cover=adf?`<path d="M1 22V5Q1 1 7 1H42Q49 1 54 9L63 17H96Q99 17 99 21V22Z" fill="${m.colour?"#f4f4f3":black}" stroke="${edge}" stroke-width=".6"/><path d="M51 9L70 4H78L83 9L65 16Z" fill="${m.colour?"#d4d7d8":"#4d5255"}" stroke="${edge}" stroke-width=".5"/>`:r(1,1,98,11,black,2);
    const screen=m.shape==="flat"?r(7,panelY+2,16,4,"#52616a",.5):r(7,panelY+1,18,7,"#52616a",.8);
    const keys=m.shape==="flat"?Array.from({length:6},(_,i)=>r(29+i*6,panelY+2,3.2,2.4,"#53585c",.5)).join(""):r(27,panelY+3,2,2,"#697174",.3);
    top=cover+r(1,panelY,98,13,black,1.4)+r(2,panelY,64,13,"#373c40",2)+screen+keys+`<text x="15" y="${panelY+10.5}" font-size="2.2" text-anchor="middle" fill="#c1c6c9" font-family="sans-serif">${m.sku.startsWith("MFC")?"MFC":"DCP"}</text>`
      +r(12,panelY+14,76,Math.max(3,baseY-panelY-15),black,1)+r(2,baseY-2,96,2,edge,.5);
    if(m.colour)top+=r(5,baseY+6,m.usb?2:0,m.usb?4:0,black,.3)+`<g transform="translate(88 ${baseY+baseH*.34})"><path d="M-3 0L0 -3 3 0 0 3Z" fill="#3282ad"/><path d="M0 -2L2 0 0 2Z" fill="#d43b79"/></g>`;
  }
  if(m.recessedGrip)top+=r(36,10,28,5,black,.5)+r(1,50,98,1.4,black,0)
    +'<path d="M36 100L37 87H63L64 100Z" fill="#242628"/>'+r(38,89,24,4,"#18191a",.5);
  const cue=m.monoFront||m.ledMfp
    ? `<g class="bro-office-cue bro-mono-status" transform="translate(60 ${y+h+9})">
        <circle cx="-7" r="2.25"/><circle r="2.25"/><circle cx="7" r="2.25"/>
      </g>`
    : `<circle class="bro-office-cue" cx="60" cy="${y+h+7}" r="2.6"/>`;
  return `<g data-model="${m.sku}" data-view="front" data-finish="${m.finish}" data-physical-width="${m.w}" data-physical-height="${m.h}"><g transform="translate(${x} ${y}) scale(${w/100} ${h/100})">${m.ledMfp?brotherLedMfp(m,r):m.monoFront?brotherMonoHL(r):m.shape==="single"&&m.colour?brotherColourHL(m,r):shell+drawer+top}</g>${cue}</g>`;
};
const SVG_PRINTER_BEFORE_BROTHER_OFFICE=SVG.printer;
SVG.printer=c=>brotherOfficeArt(c)||SVG_PRINTER_BEFORE_BROTHER_OFFICE(c);
