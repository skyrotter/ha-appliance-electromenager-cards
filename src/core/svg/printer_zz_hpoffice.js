/* OEM HP exact straight front elevations. No inferred physical paper, display,
   LED, cartridge level or motion. Detached status cue only. */
const HP_OFFICE=Object.freeze({
 hp_lj4001dn_svg:{sku:"LaserJet Pro 4001dn",w:381,h:216,finish:"white",shell:"lj40",colour:false,scanner:false,drawers:1,manual:true},
 hp_lj4001dw_svg:{sku:"LaserJet Pro 4001dw",w:381,h:216,finish:"white",shell:"lj40",colour:false,scanner:false,drawers:1,manual:true},
 hp_oj9120e_svg:{sku:"OfficeJet Pro 9120e",w:439.3,h:278,finish:"white-charcoal",shell:"oj91",colour:true,scanner:true,drawers:1},
 hp_oj9132e_svg:{sku:"OfficeJet Pro 9132e",w:437,h:318.3,finish:"white-charcoal",shell:"oj91",colour:true,scanner:true,drawers:2},
 hp_oj9730e_svg:{sku:"OfficeJet Pro 9730e",w:581,h:386,finish:"white",shell:"oj97",colour:true,scanner:true,drawers:2},
 hp_lj4002dn_svg:{sku:"LaserJet Pro 4002dn",w:381,h:216,finish:"white",shell:"lj40",colour:false,scanner:false,drawers:1},
 hp_lj4002dw_svg:{sku:"LaserJet Pro 4002dw",w:381,h:216,finish:"white",shell:"lj40",colour:false,scanner:false,drawers:1},
 hp_ljm4102fdn_svg:{sku:"LaserJet Pro MFP 4102fdn",w:420,h:323,finish:"white",shell:"lj41",colour:false,scanner:true,drawers:1},
 hp_ljm4102fdw_svg:{sku:"LaserJet Pro MFP 4102fdw",w:420,h:323,finish:"white",shell:"lj41",colour:false,scanner:true,drawers:1},
});
const hpOfficeModel=c=>c&&Object.hasOwn(HP_OFFICE,c.model)?HP_OFFICE[c.model]:null;
const hpOfficeRect=(x,y,w,h,fill,r=.8,stroke="none")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".5"/>`;
const hpOfficeArt=c=>{
 const m=hpOfficeModel(c);if(!m)return null;
 // Use true width/height ratio, with readable individual art fitted to common prism.
 const w=Math.min(107,m.w*.26),h=w*m.h/m.w,x=(120-w)/2,y=70-h/2;
 const r=hpOfficeRect,body="#e9ecec",face="#f3f5f5",edge="#a9aeaf",slate="#464c4e",dark="#2a3133",slot="#161c1f",trim="#777e80";
 const logo=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="3.7" fill="#b4babb"/><text x="${cx}" y="${cy+1.5}" text-anchor="middle" font-size="4.4" font-style="italic" font-family="sans-serif" fill="#f1f3f4">hp</text>`;
 const screen=(xx,yy,ww,hh)=>r(xx,yy,ww,hh,slot,1.3)+r(xx+1,yy+1,ww-2,hh-2,"#77868a",.65);
 const grip=(xx,yy,ww)=>r(xx,yy,ww,4,"#a1aaad",1.2,edge);
 let a=r(0,0,100,100,body,3,edge);
 if(m.shell==="lj40"){
  a+=r(1,1,98,13,face,2,edge)+r(20,1,57,8,slot,1)+r(80,1,18,12,dark,1)+screen(82,2,14,4)+r(83,8,3,2,trim,.3)+r(88,8,3,2,trim,.3)+r(93,8,3,2,trim,.3);
  a+=r(1,15,98,53,face,1,edge)+logo(50,43)+r(87,21,8,4,body,1,edge)+r(8,58,19,3,body,.3,edge);
  a+=r(1,69,98,30,body,1,edge)+grip(37,85,26)+r(21,82,2,7,trim,.4);
 }else if(m.shell==="lj41"){
  a+=r(0,1,100,22,face,2,edge)+r(33,2,62,12,slate,2)+r(1,18,98,6,body,1,edge)+r(19,24,70,25,slot,1)+r(1,24,17,25,face,1)+r(90,24,9,25,face,1)+screen(0,13,24,20)+r(5,39,2,6,slot,.5);
  a+=r(1,49,98,32,face,2,edge)+logo(51,65)+r(85,54,8,4,body,1,edge)+r(8,75,23,2.8,body,.4,edge)+r(1,82,98,17,body,1,edge)+grip(36,92,29)+r(21,89,2,5,trim,.4);
 }else{
  const wide=m.shell==="oj97",dual=m.drawers===2,top=wide?20:23,screenW=m.sku.endsWith("9120e")?20:27;
  a+=r(1,1,98,top,wide?face:dark,2,edge)+r(2,1,80,top-5,wide?face:trim,2)+r(46,2,34,9,wide?trim:slate,1);
  a+=r(1,top+1,98,dual?35:48,face,1,edge)+screen(wide?6:9,top+2,screenW,17)+logo(52,top+20);
  const yy=dual?59:73,base=wide?body:dark;
  a+=r(1,yy-2,98,100-(yy-2),base,2,edge)+r(18,yy,68,7,slot,1);
  for(let i=0;i<m.drawers;i++){const hh=(90-(yy+7))/m.drawers+3,py=yy+7+i*hh;
   a+=r(18,py,68,hh-1,wide||dual&&i===0?body:slate,1,edge)+grip(37,py+hh-6,28);
  }
  if(wide)a+=r(4,yy+4,3,2,slot,.2)+r(9,yy+4,4,2,body,.4,edge);
 }
 return `<g data-model="${m.sku}" data-view="front" data-finish="${m.finish}" data-physical-width="${m.w}" data-physical-height="${m.h}"><g transform="translate(${x} ${y}) scale(${w/100} ${h/100})">${a}</g><circle class="hp-office-cue" cx="60" cy="${y+h+7}" r="2.6"/></g>`;
};
const SVG_PRINTER_BEFORE_HP_OFFICE=SVG.printer;
SVG.printer=c=>hpOfficeArt(c)||SVG_PRINTER_BEFORE_HP_OFFICE(c);
