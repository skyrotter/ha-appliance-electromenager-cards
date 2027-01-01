/* Verified manufacturer front elevations. Status strip is card telemetry, never
   a reproduction of the physical LCD. Nothing moving is inferred from a job. */
const P3_VERIFIED = Object.freeze({
  anycubic_kobra2pro_svg:{label:"Anycubic Kobra 2 Pro",body:"k2",w:95,h:108,finish:"black-blue-red"},
  anycubic_kobra2max_svg:{label:"Anycubic Kobra 2 Max",body:"k2max",w:104,h:111,finish:"black-blue-red"},
  anycubic_kobra3_svg:{label:"Anycubic Kobra 3",body:"k3",w:102,h:108,finish:"silver-black-orange"},
  anycubic_kobra3v2_svg:{label:"Anycubic Kobra 3 V2",body:"k3v2",w:102,h:108,finish:"silver-black-orange"},
  anycubic_kobra3max_svg:{label:"Anycubic Kobra 3 Max",body:"k3max",w:112,h:111,finish:"silver-black-orange"},
  anycubic_kobras1_svg:{label:"Anycubic Kobra S1",body:"s1",w:86,h:105,finish:"black-silver"},
  anycubic_kobras1max_svg:{label:"Anycubic Kobra S1 Max",body:"s1max",w:102,h:109,finish:"black-silver"},
  neptune4max_svg:{label:"Elegoo Neptune 4 Max",body:"n4max",w:104,h:110,finish:"charcoal-blue"},
});
const p3VerifiedModel = c => c && Object.hasOwn(P3_VERIFIED,c.model) ? P3_VERIFIED[c.model] : null;
const pvRect = (x,y,w,h,fill,r=1,stroke="#22262a") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".55"/>`;
const p3VerifiedArt = c => {
  const m=p3VerifiedModel(c); if(!m)return null;
  const left=(120-m.w)/2, top=119-m.h, scaleX=m.w/100, scaleY=m.h/110;
  const r=pvRect, black="#282c31", dark="#14191d", silver="#b5bcc1", glass="#26323c";
  const screen=(x,y,w,h)=>r(x,y,w,h,dark,1.5)+r(x+1.7,y+1.7,w-3.4,h-3.4,"#45525a",.8);
  let body="";
  if(m.body.startsWith("s1")){
    const max=m.body==="s1max";
    body=r(1,4,98,105,"#343a40",3)+r(4,7,92,17,max?"#8a9095":"#252a30",1)
      +r(6,25,88,68,silver,2)+r(8,27,84,64,glass,2)+r(14,29,72,58,"#172027",1)
      +r(20,34,58,4,"#52575b",1)+r(44,34,13,15,black,1)+r(23,81,56,3,"#54595c",.5)
      +r(6,95,88,11,black,1)+r(85,39,3,max?28:30,"#b0b6bb",1)
      +r(10,107,13,3,dark)+r(78,107,13,3,dark)
      +(max?screen(74,9,20,12):r(73,0,24,12,black,1)+screen(75,1,20,10));
  }else{
    const k3=m.body.startsWith("k3"), neptune=m.body==="n4max", large=m.body.endsWith("max"), rail=k3?silver:neptune?"#586571":"#2c3034";
    const upr=large?8:7, baseY=91, crossY=41, headX=m.body==="k3v2"?43:45;
    body=r(4,baseY,91,15,black,2)+r(5,106,14,4,dark)+r(79,106,14,4,dark)
      +r(9,7,upr,86,rail)+r(83,7,upr,86,rail)+r(9,7,82,7,rail)
      +r(11,9,78,1,k3?"#b7bec1":neptune?"#a7c3d4":"#137db5",.3)
      +r(14,crossY,72,7,k3?"#aeb7bd":"#353d44")
      +r(13,84,70,4,large?"#515961":"#4c5156",.6)+r(20,88,56,4,dark,.7)
      +r(headX,crossY-4,14,17,k3?dark:"#25303a",2)+r(headX+2,crossY-2,10,10,k3?"#363c41":"#32546d",1)
      +r(headX+4,crossY+13,6,2,"#b7a181",.5)
      +`<path d="M${k3?12:headX+7} ${k3?42:37} C12 13 36 16 ${headX+7} 37" fill="none" stroke="${k3?"#e98938":"#24282b"}" stroke-width="1.4"/>`
      +screen(84,91,15,12);
    if(neptune) body+=r(20,50,59,8,"#39434a",1)+r(43,0,14,5,black)+r(47,5,6,3,black)+r(11,16,2,13,"#a7c3d4",.3);
    if(!k3&&!neptune)body+=r(26,99,15,2,"#b43132",.5)+r(62,99,15,2,"#b43132",.5)+r(46,98,7,4,"#a62d32",1);
    if(k3)body+=r(16,94,50,5,"#202629",1)+`<text x="50" y="12" text-anchor="middle" fill="#313a42" font-size="2.2" font-family="sans-serif">${m.body==="k3v2"?"ANYCUBIC KOBRA 3 V2":""}</text>`;
  }
  return `<g data-model="${m.label}" data-view="front" data-finish="${m.finish}"><g transform="translate(${left} ${top}) scale(${scaleX} ${scaleY})">${body}</g><g class="p3v-job" data-job="unavailable"><circle class="p3v-dot" cx="14" cy="127" r="3"/><rect class="p3v-track" x="21" y="125" width="85" height="4" rx="2"/><rect class="p3v-fill" x="21" y="125" width="0" height="4" rx="2"/></g></g>`;
};
const P3_BEFORE_VERIFIED=SVG.printer_3d;
SVG.printer_3d=c=>p3VerifiedArt(c)||P3_BEFORE_VERIFIED(c);
