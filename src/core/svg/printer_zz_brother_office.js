/* Stock OEM front elevations, proportioned by the exact model W/H.
   The detached status dot is card telemetry, not a printer LED. No invented
   paper output, physical LCD, scanner light or internal movement. */
const BROTHER_OFFICE=Object.freeze({
  brother_hll2460dw_svg:{sku:"HL-L2460DW",w:356,h:183,finish:"charcoal",shape:"single",recessedGrip:true,manual:true},
  brother_hll2400dw_svg:{sku:"HL-L2400DW",w:356,h:183,finish:"charcoal",shape:"single"},
  brother_hll2865dw_svg:{sku:"HL-L2865DW",w:356,h:183,finish:"white",shape:"single"},
  brother_dcpl2620dw_svg:{sku:"DCP-L2620DW",w:410,h:272,finish:"charcoal",shape:"flat"},
  brother_dcpl2627dw_svg:{sku:"DCP-L2627DW",w:410,h:272,finish:"charcoal",shape:"flat"},
  brother_dcpl2660dw_svg:{sku:"DCP-L2660DW",w:410,h:319,finish:"charcoal",shape:"adf"},
  brother_mfcl2860dw_svg:{sku:"MFC-L2860DW",w:410,h:319,finish:"charcoal",shape:"adf"},
  brother_dcpl3560cdw_svg:{sku:"DCP-L3560CDW",w:410,h:401,finish:"white-black",shape:"colour",colour:true},
  brother_mfcl3760cdw_svg:{sku:"MFC-L3760CDW",w:410,h:401,finish:"white-black",shape:"colour",colour:true,usb:true},
});
const brotherOfficeModel=c=>c&&Object.hasOwn(BROTHER_OFFICE,c.model)?BROTHER_OFFICE[c.model]:null;
const broOfficeRect=(x,y,w,h,fill,r=.8,stroke="none")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".65"/>`;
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
  return `<g data-model="${m.sku}" data-view="front" data-finish="${m.finish}" data-physical-width="${m.w}" data-physical-height="${m.h}"><g transform="translate(${x} ${y}) scale(${w/100} ${h/100})">${shell}${drawer}${top}</g><circle class="bro-office-cue" cx="60" cy="${y+h+7}" r="2.6"/></g>`;
};
const SVG_PRINTER_BEFORE_BROTHER_OFFICE=SVG.printer;
SVG.printer=c=>brotherOfficeArt(c)||SVG_PRINTER_BEFORE_BROTHER_OFFICE(c);
