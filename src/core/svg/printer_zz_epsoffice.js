/* OEM EcoTank enclosure elevations. 4 neutral windows preserve physical
   placement without implying visible ink fill; actual reported percentages
   stay in independent labelled HA telemetry bars. Status dot is not a LED. */
const EPSON_OFFICE=Object.freeze({
  epson_et2876_svg:{sku:"ET-2876",w:375,h:179,finish:"white",shell:"smalllcd",manual:true},
  epson_et2860_svg:{sku:"ET-2860",w:375,h:179,finish:"black",shell:"smallkeys"},
  epson_et2870_svg:{sku:"ET-2870",w:375,h:179,finish:"black",shell:"smalllcd"},
  epson_et3850_svg:{sku:"ET-3850",w:375,h:231,finish:"black",shell:"adfkeys"},
  epson_et4800_svg:{sku:"ET-4800",w:375,h:237,finish:"black",shell:"adffax"},
  epson_et4850_svg:{sku:"ET-4850",w:375,h:231,finish:"black",shell:"adftouch"},
  epson_et4856_svg:{sku:"ET-4856",w:375,h:231,finish:"white",shell:"adftouch"},
  epson_et5800_svg:{sku:"ET-5800",w:425,h:350,finish:"black",shell:"wide"},
  epson_et5850_svg:{sku:"ET-5850",w:425,h:350,finish:"black",shell:"wide"},
});
const epsonOfficeModel=c=>c&&Object.hasOwn(EPSON_OFFICE,c.model)?EPSON_OFFICE[c.model]:null;
const epsOfficeRect=(x,y,w,h,fill,r=.8,stroke="none")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".55"/>`;
const epsonOfficeArt=c=>{
 const m=epsonOfficeModel(c);if(!m)return null;
 const w=m.w*103/425,h=m.h*103/425,x=(120-w)/2,y=70-h/2,white=m.finish==="white";
 const r=epsOfficeRect,body=white?"#e6e8e8":"#303435",panel=white?"#f6f7f7":"#414647",edge=white?"#afb4b6":"#1f2427",slot="#14191c",window=white?"#909b9f":"#5a6568",wide=m.shell==="wide",small=m.shell.startsWith("small"),fax=m.shell==="adffax",keys=m.shell==="adfkeys"||fax||m.shell==="smalllcd";
 const name=(nx,ny)=>`<text x="${nx}" y="${ny}" text-anchor="middle" font-family="sans-serif" font-size="3.6" font-weight="600" fill="${white?"#777d80":"#cbd2d4"}">EPSON</text>`;
 const screen=(sx,sy,sw,sh)=>r(sx,sy,sw,sh,slot,1.2)+r(sx+1.1,sy+1.1,sw-2.2,sh-2.2,"#68767c",.7);
 const buttons=(bx,by,n,cols=4)=>Array.from({length:n},(_,i)=>`<circle cx="${bx+(i%cols)*4.5}" cy="${by+Math.floor(i/cols)*5.3}" r="1.2" fill="${panel}" stroke="${white?"#8f999c":"#646d70"}" stroke-width=".5"/>`).join("");
 const tank=(tx,ty,tw,th,largeBlack)=>r(tx,ty,tw,th,body,1.4,edge)+r(tx+1,ty+th*.31,tw-2,th*.07,panel,.4)+
   Array.from({length:4},(_,i)=>{const cell=(tw-5)/(largeBlack?5:4),wx=tx+2.5+(largeBlack?(i===0?0:i+1):i)*cell,ww=cell*(largeBlack&&i===0?1.65:.76);return r(wx,ty+th*.62,ww,th*.33,window,.8,edge);}).join("");
 let art=r(0,0,100,100,body,3,edge)+r(1,1,98,98,panel,2);
 if(wide){
   art+=r(1,1,98,22,body,2,edge)+r(20,17,61,5,slot,2)+name(50,12);
   art+=tank(1,35,21,63,true)+r(22,24,61,29,panel,3,edge)+screen(34,28,37,21)+buttons(27,30,1)+r(22,53,61,16,slot,1)+r(23,67,59,4,body,.8);
   for(let i=0;i<2;i++){const yy=71+i*13;art+=r(22,yy,61,12,body,1,edge)+r(42,yy+8,18,3,slot,.7)+`<text x="79" y="${yy+7}" fill="#a5adb0" font-size="3" font-family="sans-serif">${i+1}</text>`;}
   art+=r(8,89,7,2,slot,.5,edge)+r(84,24,14,74,body,1,edge);
 }else{
   const upper=small?13:24,px=14,py=upper+3,pw=62,ph=m.shell==="smallkeys"?35:26;
   art+=r(1,1,98,upper,body,2,edge);
   if(!small)art+=r(2,3,96,17,body,2,edge)+r(25,14,52,4,slot,1)+name(50,11);
   art+=r(1,upper+1,13,98-upper,body,2,edge)+tank(77,upper+1,22,98-upper,!small&&!fax)+r(px,py,pw,ph,panel,2,edge)
     +r(px+1,py+ph,pw-2,Math.max(6,99-(py+ph)),slot,1)+r(px+4,95,pw-8,3,body,.7,edge);
   if(m.shell==="smallkeys"){
      art+=name(45,py+22)+buttons(8,5,6,6);
   }else if(m.shell==="smalllcd"){
      art+=name(45,py+6)+screen(39,py+10,14,12)+buttons(60,py+12,6,3)+buttons(23,py+15,2,2);
   }else{
      art+=screen(fax?23:37,py+4,fax?12:18,17)+buttons(20,py+9,1);
      if(keys) art+=buttons(fax?40:60,py+5,fax?12:6,fax?6:3);
      else art+=buttons(60,py+11,1);
   }
 }
 return `<g data-model="${m.sku}" data-view="front" data-finish="${m.finish}" data-physical-width="${m.w}" data-physical-height="${m.h}"><g transform="translate(${x} ${y}) scale(${w/100} ${h/100})">${art}</g><circle class="eps-office-cue" cx="60" cy="${y+h+7}" r="2.6"/></g>`;
};
const SVG_PRINTER_BEFORE_EPSON_OFFICE=SVG.printer;
SVG.printer=c=>epsonOfficeArt(c)||SVG_PRINTER_BEFORE_EPSON_OFFICE(c);
