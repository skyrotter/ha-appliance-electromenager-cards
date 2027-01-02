/* Straight-on OEM Canon elevations. Neutral screens and windows represent
   physical hardware only, not a reported display/ink/paper state. */
const CANON_OFFICE=Object.freeze({
 canon_ts5350_svg:{sku:"PIXMA TS5350",w:403,h:148,finish:"black",shell:"ts53",tri:true,manual:true},
 canon_ts5351_svg:{sku:"PIXMA TS5351",w:403,h:148,finish:"white",shell:"ts53",tri:true,manual:true},
 canon_ts5352_svg:{sku:"PIXMA TS5352",w:403,h:148,finish:"pink",shell:"ts53",tri:true,manual:true},
 canon_tr4650_svg:{sku:"PIXMA TR4650",w:435,h:189,finish:"black",shell:"tr46",tri:true,manual:true},
 canon_tr4651_svg:{sku:"PIXMA TR4651",w:435,h:189,finish:"white",shell:"tr46",tri:true,manual:true},
 canon_gx1050_svg:{sku:"MAXIFY GX1050",w:374,h:186,finish:"white",shell:"gx1",manual:true},
 canon_gx2050_svg:{sku:"MAXIFY GX2050",w:374,h:225,finish:"white",shell:"gx2",manual:true},
 canon_ts6350_svg:{sku:"PIXMA TS6350",w:376,h:141,finish:"black",shell:"ts"},
 canon_ts6351_svg:{sku:"PIXMA TS6351",w:376,h:141,finish:"white",shell:"ts"},
 canon_tr7650_svg:{sku:"PIXMA TR7650",w:438,h:190,finish:"black",shell:"tr"},
 canon_gx3050_svg:{sku:"MAXIFY GX3050",w:399,h:216,finish:"white",shell:"gx3"},
 canon_gx4050_svg:{sku:"MAXIFY GX4050",w:399,h:251,finish:"white",shell:"gx4"},
 canon_gx6050_svg:{sku:"MAXIFY GX6050",w:399,h:254,finish:"white",shell:"gx6"},
 canon_gx7050_svg:{sku:"MAXIFY GX7050",w:399,h:314,finish:"white",shell:"gx7"},
});
const canonOfficeModel=c=>c&&Object.hasOwn(CANON_OFFICE,c.model)?CANON_OFFICE[c.model]:null;
const canOfficeRect=(x,y,w,h,fill,r=.8,stroke="none")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".55"/>`;
const canonOfficeArt=c=>{
 const m=canonOfficeModel(c);if(!m)return null;
 const w=m.w*104/438,h=m.h*104/438,x=(120-w)/2,y=70-h/2,white=m.finish==="white";
 const r=canOfficeRect,body=white?"#e9ebeb":"#303235",panel=white?"#f4f5f5":"#3f4244",edge=white?"#aab0b2":"#212528",slot="#15191c",dark="#383e40",window="#738085";
 const name=(nx,ny)=>`<text x="${nx}" y="${ny}" text-anchor="middle" font-family="sans-serif" font-size="4" font-weight="600" fill="${white?"#55595a":"#bfc3c4"}">Canon</text>`;
 const screen=(sx,sy,sw,sh)=>r(sx,sy,sw,sh,slot,1.2)+r(sx+1.1,sy+1.1,sw-2.2,sh-2.2,"#738187",.7);
 const keys=(bx,by,n,cols=2,gap=4.5)=>Array.from({length:n},(_,i)=>r(bx+(i%cols)*gap,by+Math.floor(i/cols)*6,3.2,3.9,"#454c4f",.7,"#62686a")).join("");
 let a=r(0,0,100,100,body,3,edge)+r(1,1,98,98,panel,2);
 if(m.shell==="ts53"){
  // Full-width fascia, right OLED and keys, recessed lower cassette.
  const pink=m.finish==="pink",caseFill=pink?"#edabb9":body,face=pink?"#ffd7df":panel,seam=pink?"#bf788a":edge;
  a=r(0,0,100,100,caseFill,5,seam)+r(1,1,98,8,face,2,seam)+r(1,10,98,46,face,2,seam);
  a+=pink?'<text x="12" y="37" font-size="4" fill="#744454">Canon</text>':name(16,37);
  a+=screen(68,21,9,24)+keys(62,23,3,1)+keys(79,23,6,2,4.7)+r(90,21,3,6,"#d59068",1)+r(90,37,3,6,window,1);
  a+=r(16,56,60,42,slot,1)+r(17,67,58,30,caseFill,1,seam)+r(39,68,15,4,seam,1)+r(17,91,58,6,face,1,seam);
 }else if(m.shell==="tr46"){
  // Closed output door below the feeder, narrow keypad down the left.
  a+=r(1,1,98,23,body,2,edge)+r(44,2,53,14,slot,2)+r(15,1,36,21,panel,2,edge);
  a+=r(1,1,14,23,panel,1,edge)+screen(3,3,10,5)+keys(3,10,6,3,3.6);
  a+=r(1,25,98,73,body,2,edge)+r(19,26,63,71,panel,1,edge)+r(42,26,17,4,edge,1)+name(50,61);
 }else if(m.shell==="gx1"||m.shell==="gx2"){
  const feeder=m.shell==="gx2",lid=feeder?24:12;
  a+=r(1,1,98,lid,body,2,edge);
  if(feeder)a+=r(2,2,34,19,panel,2,edge)+r(37,3,60,13,edge,2)+r(40,4,56,8,panel,1);
  a+=r(1,lid,98,15,dark,1)+r(2,lid+2,96,8,slot,.7);
  a+=r(39,lid-4,36,33,"#34373b",2,slot)+screen(49,lid+1,17,21)+keys(42,lid+2,3,1)+keys(69,lid+2,3,1)+name(11,lid+25);
  a+=r(16,58,65,40,slot,2)+r(17,67,63,30,body,1,edge)+r(18,72,61,8,edge,1)+r(35,94,22,4,edge,1)+r(66,85,12,10,window,1);
  a+=r(82,70,16,28,slot,1)+[0,1,2,3].map(i=>r(83+i*3.7,73,2.6,22,window,.6)).join("");
 }else if(m.shell==="ts"){
  a+=r(1,1,98,16,body,1,edge)+r(2,19,96,42,panel,1,edge)+name(16,39);
  a+=r(1,62,77,36,slot,1)+r(13,65,64,20,body,1)+r(1,86,77,12,body,1,edge);
  a+=r(1,59,77,2,window,.1)+r(80,22,18,75,panel,1,edge)+screen(85,25,11,17)+keys(82,46,8,2,7);
 }else if(m.shell==="tr"){
  a+=r(1,1,98,27,body,2,edge)+r(2,2,48,19,panel,2)+r(51,2,47,19,slot,2)+r(2,26,96,53,panel,2,edge)+name(15,53);
  a+=screen(42,39,16,21)+keys(27,37,4,2,7)+keys(63,37,4,2,7)+r(25,80,53,17,slot,1)+r(28,91,47,5,body,1,edge);
 }else{
  const high=m.shell==="gx6"||m.shell==="gx7",dual=m.shell==="gx7",adf=m.shell!=="gx3";
  const top=adf?(dual?21:25):12;
  a+=r(1,1,98,top,body,2,edge);
  if(adf)a+=r(2,2,25,top-4,panel,2)+r(28,2,70,top-4,slot,2)+r(33,3,54,4,dark,1);
  const y0=top+2;
  if(high){
   a+=r(1,y0,35,28,dark,2,edge)+screen(11,y0+4,18,18)+keys(4,y0+4,3,1)+keys(30,y0+4,3,1)+name(53,y0+19);
   a+=r(1,y0+29,16,98-(y0+29),body,2,edge)+r(5,y0+32,8,dual?27:34,window,1,edge);
   a+=r(77,y0+20,22,98-(y0+20),body,1,edge)+[80,86,92].map(xx=>r(xx,y0+31,4.6,dual?25:34,window,1,edge)).join("");
   a+=r(18,y0+29,58,dual?27:38,slot,1)+r(20,dual?75:90,54,dual?11:7,body,1,edge)+r(40,dual?82:93,14,2,slot,.5);
   if(dual)a+=r(20,87,54,11,body,1,edge)+r(40,94,14,2,slot,.5);
  }else{
   a+=name(13,y0+12)+r(17,y0+3,65,28,dark,2,edge);
   const big=m.shell==="gx4";a+=screen(big?42:40,y0+7,big?17:10,18)+keys(23,y0+7,4,2,6)+keys(big?65:55,y0+7,big?4:8,2,6);
   a+=r(17,y0+33,65,Math.max(8,91-(y0+33)),slot,1)+r(18,92,63,6,body,1,edge);
   a+=r(7,75,4,15,window,1,edge)+[85,90,95].map(xx=>r(xx,75,3,15,window,1,edge)).join("");
  }
 }
 return `<g data-model="${m.sku}" data-view="front" data-finish="${m.finish}" data-physical-width="${m.w}" data-physical-height="${m.h}"><g transform="translate(${x} ${y}) scale(${w/100} ${h/100})">${a}</g><circle class="can-office-cue" cx="60" cy="${y+h+7}" r="2.6"/></g>`;
};
const SVG_PRINTER_BEFORE_CANON_OFFICE=SVG.printer;
SVG.printer=c=>canonOfficeArt(c)||SVG_PRINTER_BEFORE_CANON_OFFICE(c);
