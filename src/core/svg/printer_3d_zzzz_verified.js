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
  kobras1_combo_svg:{label:"Anycubic Kobra S1 Combo, ACE Pro",finish:"black-silver"},
  kobras1max_combo_svg:{label:"Anycubic Kobra S1 Max Combo, ACE 2 Pro",finish:"black-silver"},
  kobra3_combo_svg:{label:"Anycubic Kobra 3 Combo, ACE Pro",finish:"silver-black-orange"},
  kobra3v2_combo_svg:{label:"Anycubic Kobra 3 V2 Combo, ACE Pro",finish:"silver-black-orange"},
  kobra3max_combo_svg:{label:"Anycubic Kobra 3 Max Combo, ACE Pro",finish:"silver-black-orange"},
  kobra4_svg:{label:"Anycubic Kobra 4",finish:"silver-black-orange"},
  kobra4_combo_svg:{label:"Anycubic Kobra 4 Combo, ACE 2 Pro",finish:"silver-black-orange"},
  kobrax_svg:{label:"Anycubic Kobra X",finish:"silver-black-orange"},
  photonp1_svg:{label:"Anycubic Photon P1",finish:"brown-white"},
  photonmonom7pro_svg:{label:"Anycubic Photon Mono M7 Pro",finish:"smoke-grey"},
  photonmonom5s_svg:{label:"Anycubic Photon Mono M5s",finish:"amber-graphite"},
  photonmonox_svg:{label:"Anycubic Photon Mono X",finish:"yellow-black-silver"},
  photonmonose_svg:{label:"Anycubic Photon Mono SE",finish:"navy-yellow"},
  photonmonox6k_svg:{label:"Anycubic Photon Mono X 6K",finish:"yellow-black-silver"},
  photonm3premium_svg:{label:"Anycubic Photon M3 Premium",finish:"amber-black-silver"},
  neptune4max_svg:{label:"Elegoo Neptune 4 Max",body:"n4max",w:104,h:110,finish:"charcoal-blue"},
});
// The short Kobra X key belongs to the photo. Only explicit SVG keys are aliases.
const acKey = model => String(model || "").toLowerCase().replace(/^anycubic_/, "").replace(/^photonmonom3premium_svg$/, "photonm3premium_svg");
const p3VerifiedModel = c => {
  const key = acKey(c?.model);
  if (!/^(kobra|photon)/.test(key)) return c?.model === "neptune4max_svg" ? P3_VERIFIED.neptune4max_svg : null;
  return P3_VERIFIED[key] || P3_VERIFIED["anycubic_" + key] || null;
};
// Isolate the original elevation from legacy print, light, heater and movement styles.
const acFront = key => {
  const draw = AC_MODELS[key.replace(/_svg$/, "").replaceAll("_", "")];
  const art = draw({}).replace(PD_LOST, "").replace(/class="([^"]*)"/g, (_, names) => {
    const slot = names.match(/\bp1-sp([1-4])\b/);
    if (slot) return 'data-ace-slot="' + slot[1] + '"';
    if (/\b(pd-err|pd-fx|pd-dry|pd-hum|pd-lvl|p1-lamp|bedheat|p3-tip|pd-air|rs-drip|rs-heat|rs-warm|rs-uv|rs-film|eg-lost|p1-act|bf-ui|ac-run|ac-n|ac-tick|object|objclip|p3-bar)\b/.test(names)) return 'display="none"';
    return 'class="' + names.split(" ").map(n => "front-" + n).join(" ") + '"';
  });
  // Side-by-side units need horizontal space. Center the complete pair above the strip.
  const transform=/^kobra(?:3|3v2|3max|4)_combo_svg$/.test(key)
    ? "translate(4 -30) scale(.93333)" : "translate(8 0) scale(.86667)";
  return '<g class="ac-front" transform="' + transform + '">' + art + '</g>';
};
const pvRect = (x,y,w,h,fill,r=1,stroke="#22262a") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".55"/>`;
const p3VerifiedArt = c => {
  const m=p3VerifiedModel(c); if(!m)return null;
  const key=acKey(c.model);
  if(!m.body || (key.startsWith("kobra") && key===c.model)) return pvFront(m,acFront(key));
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
  return pvFront(m,`<g transform="translate(${left} ${top}) scale(${scaleX} ${scaleY})">${body}</g>`);
};
const pvFront = (m,art) => {
  return `<g data-model="${m.label}" data-view="front" data-finish="${m.finish}">${art}<g class="p3v-job" data-job="unavailable"><circle class="p3v-dot" cx="14" cy="127" r="3"/><rect class="p3v-track" x="21" y="125" width="85" height="4" rx="2"/><rect class="p3v-fill" x="21" y="125" width="0" height="4" rx="2"/></g></g>`;
};
const P3_BEFORE_VERIFIED=SVG.printer_3d;
SVG.printer_3d=c=>p3VerifiedArt(c)||P3_BEFORE_VERIFIED(c);
