// Original illustrated front elevation. Geometry follows the OEM and reference-build photos.
// No depicted machine motion: Moonraker print_stats does not carry live axis coordinates.
const svvDefs = `<defs>
<linearGradient id="ID-svv-silver"><stop stop-color="#6d747b"/><stop offset=".17" stop-color="#d1d4d8"/><stop offset=".37" stop-color="#929aa3"/><stop offset=".77" stop-color="#c9ccd1"/><stop offset="1" stop-color="#656c75"/></linearGradient>
<linearGradient id="ID-svv-black" x2="0" y2="1"><stop stop-color="#51565c"/><stop offset=".35" stop-color="#20252b"/><stop offset="1" stop-color="#101419"/></linearGradient>
<linearGradient id="ID-svv-bed" x2="0" y2="1"><stop stop-color="#55595c"/><stop offset=".15" stop-color="#282d33"/><stop offset=".85" stop-color="#161a20"/><stop offset="1" stop-color="#484e55"/></linearGradient>
<linearGradient id="ID-svv-blue" x2="1" y2="1"><stop stop-color="#91dced"/><stop offset=".4" stop-color="#45a8d2"/><stop offset="1" stop-color="#1d607d"/></linearGradient>
<linearGradient id="ID-svv-red" x2="1" y2="1"><stop stop-color="#fc7770"/><stop offset=".45" stop-color="#b52d2b"/><stop offset="1" stop-color="#651b1c"/></linearGradient>
<linearGradient id="ID-svv-glass" x2="1" y2="1"><stop stop-color="#d0e2ee" stop-opacity=".17"/><stop offset=".36" stop-color="#93a5b4" stop-opacity=".025"/><stop offset=".48" stop-color="#c1d4dd" stop-opacity=".15"/><stop offset=".51" stop-color="#b3ccd8" stop-opacity=".045"/><stop offset="1" stop-color="#637080" stop-opacity=".14"/></linearGradient>
<linearGradient id="ID-svv-darkpanel" x2="1" y2="1"><stop stop-color="#333840"/><stop offset=".7" stop-color="#151b21"/><stop offset="1" stop-color="#20252a"/></linearGradient>
<pattern id="ID-svv-mesh" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".54" fill="#070a0e"/></pattern>
</defs>`;
const svvRect=(x,y,w,h,mat,rx=.7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#ID-svv-${mat})" stroke="#11161a" stroke-width=".4"/>`;
const svvRail=(x,y,w,h,silver)=>svvRect(x,y,w,h,silver?"silver":"black",.25)+`<path d="M${x+w*.47} ${y+1}v${h-2}" stroke="#151a20" stroke-width=".48"/><path d="M${x+w*.60} ${y+1}v${h-2}" stroke="#eee" stroke-opacity=".23" stroke-width=".27"/>`;
const svvBeam=(x,y,w,h,silver)=>svvRect(x,y,w,h,silver?"silver":"black",.25)+`<path d="M${x+1} ${y+h*.47}H${x+w-1}" stroke="#14191f" stroke-width=".5"/><path d="M${x+1} ${y+h*.7}H${x+w-1}" stroke="#eee" stroke-opacity=".22" stroke-width=".3"/>`;
const svvScrew=(x,y)=>`<circle cx="${x}" cy="${y}" r=".67" fill="#b0b8bc" stroke="#171c22" stroke-width=".23"/><path d="M${x-.31} ${y}h.62" stroke="#323940" stroke-width=".2"/>`;
const svvScreen=(x,y,w,h,red=false)=>`<g class="svv-screen">${svvRect(x,y,w,h,red?"red":"black",1)}<rect x="${x+1.2}" y="${y+1.3}" width="${w-2.4}" height="${h-2.6}" rx=".6" fill="#0b1219" stroke="#75818a" stroke-width=".3"/><text class="svv-lcd" x="${x+w/2}" y="${y+h*.53}" font-size="${Math.min(3.1,w*.15)}" fill="#c2d5e1" font-weight="bold" text-anchor="middle">—</text><rect x="${x+w*.16}" y="${y+h*.68}" width="${w*.68}" height=".9" rx=".44" fill="#39444e"/><rect class="svv-progress" x="${x+w*.16}" y="${y+h*.68}" width="${w*.68}" height=".9" rx=".44" fill="#5ac99e"/></g>`;
const svvHead=(x,y,w,h,voron,small)=>`<g>${svvRect(x-w/2,y,w,h,voron?"red":"black",1.2)}
${voron?`<path d="M${x-w*.41} ${y+1}h${w*.26}v${h*.72}l-${w*.18} 2Z M${x+w*.15} ${y+1}h${w*.26}v${h*.72}l-${w*.17} 2Z" fill="#ec4c45" opacity=".65"/>`:`<rect x="${x-w*.37}" y="${y+1}" width="${w*.74}" height="${h*.70}" rx="1.2" fill="url(#ID-svv-blue)"/>`}
<circle cx="${x}" cy="${y+h*.36}" r="${w*.27}" fill="#151b20" stroke="#67737e" stroke-width=".4"/>
${Array.from({length:5},(_,i)=>`<path d="M${x} ${y+h*.36}q-${w*.15} -${w*.13} 0 -${w*.21}" transform="rotate(${i*72} ${x} ${y+h*.36})" stroke="#7d8790" stroke-width=".7" fill="none"/>`).join("")}
<circle cx="${x}" cy="${y+h*.36}" r="1" fill="#515b61"/>
${voron&&!small?`<circle cx="${x}" cy="${y+h*.75}" r="${w*.19}" fill="#15191d" stroke="#332f30" stroke-width=".7"/>`:""}
<path d="M${x-1.7} ${y+h}h3.4l-1.1 2h-1.2Z" fill="#888b8c"/></g>`;
const svvFront=m=>{
 const f=m.front,ace=f==="ace"||f==="plus",plus=f==="plus",v=f.startsWith("v"),small=f==="v0",vt=f==="vt",max=f.startsWith("max"),glass=v||f.endsWith("glass"),
 H=ace?100:small?104:108,W=ace?(plus?83:76):Math.min(106,H*m.w/m.h),x=60-W/2,y=ace?18:10,b=y+H,frame=ace?4.6:small?3.8:max?6:5,base=ace?12:small?13:max?13:v?15:12,top=v&&small?y+14:y,bot=b-base,
 l=x+frame,r=x+W-frame,iw=r-l,gy=ace?top+(plus?24:29):v?(small?top+12:vt?top+22:bot-38):max?bot-23:top+37,
 headX=ace?60:v?60:60+W*.20,headW=ace?13:small?12:max?12:14,bedY=ace?bot-4:vt?top+43:small?bot-19:bot-6,
 screenW=ace?18:small?16:max?22:v?18:20,screenX=ace?Math.min(102-screenW/2,x+W+screenW*.28):60,
 silver=!ace&&!v,accent=v?"red":"blue";
 const baseBody=svvRect(x,bot,W,base,"black",ace?1.4:.6)
  +(ace?`<path d="M${x+1} ${bot+1}L${x+W-1} ${bot+1}l-4 4H${x+5}Z" fill="#4b5158"/><circle cx="60" cy="${bot+7}" r="4.1" fill="url(#ID-svv-blue)" stroke="#111a20" stroke-width=".6"/><path d="M58 ${bot+7}l2 -2 2 2 -2 2Z" fill="#235e72"/>`:max?`<rect x="${x+2}" y="${bot+1}" width="${W-4}" height="${base-2}" fill="url(#ID-svv-silver)" opacity=".65"/>`:`${Array.from({length:Math.floor(W/8)},(_,i)=>`<path d="M${x+2+i*8} ${bot+2}l6 ${base-4}m0 -${base-4}l-6 ${base-4}" stroke="${v?"#692e2f":"#696f76"}" stroke-width="1.05"/>`).join("")}`);
 const voronSkirt=v?`<rect x="${x+1}" y="${bot+1}" width="${W-2}" height="${base-2}" rx="1" fill="#1b2025"/>${Array.from({length:Math.floor(W/6)},(_,i)=>`<path d="M${x+3+i*6} ${bot+3}l2.2 -1.3 2.2 1.3v3l-2.2 1.3-2.2 -1.3Z" fill="#0b0e11" stroke="#704342" stroke-width=".42"/>`).join("")}<rect x="${x+3}" y="${b-2}" width="5" height="1" rx=".5" fill="#8d3130"/><rect x="${x+W-8}" y="${b-2}" width="5" height="1" rx=".5" fill="#8d3130"/>`:"";
 const bed=`<path d="M${l+2} ${bedY}l5 -4H${r-7}l5 4Z" fill="${v?"#8d774d":"#4d5153"}" stroke="#6c7071" stroke-width=".45"/>${svvRect(l+2,bedY,iw-4,2.4,"bed",.3)}`;
 const interior=glass?`<rect x="${l}" y="${top+frame}" width="${iw}" height="${bot-top-frame}" fill="url(#ID-svv-darkpanel)"/>`:"";
 const rear=ace?"":`<g opacity=".78">${svvRail(l+7,top+frame+2,1.75,bot-top-frame-3,silver)}${svvRail(r-8.75,top+frame+2,1.75,bot-top-frame-3,silver)}${svvBeam(l+7,top+frame+2,iw-14,2.8,silver)}</g>`;
 const support=ace?`${svvRail(l+2,top+frame,1.75,bot-top-frame,true)}${svvRail(r-3.75,top+frame,1.75,bot-top-frame,true)}${svvRect(r-11,top+35,8,bot-top-38,"black",.5)}`:vt||small?`<rect x="59.35" y="${top+frame+10}" width="1.3" height="${bot-top-frame-12}" fill="url(#ID-svv-silver)"/>`:"";
 const beam=svvBeam(l,gy,iw,4.3,false)+`<path d="M${l+1} ${gy+3.4}H${r-1}" stroke="#92999e" stroke-width=".5" stroke-dasharray=".5 1.2"/>`
  +svvRect(l-1,gy-2,6,8,accent,.7)+svvRect(r-5,gy-2,6,8,accent,.7)
  +svvHead(headX,gy-3,headW,13,v,small)+`<path d="M${headX} ${gy-3}Q${headX+9} ${gy-17} ${r-8} ${gy-12}L${r-3} ${top+frame+3}" stroke="#171b21" stroke-width="1.1" fill="none"/>`;
 const glassPane=glass?`<rect x="${l+.4}" y="${top+frame+.6}" width="${iw-.8}" height="${bot-top-frame-1.2}" fill="url(#ID-svv-glass)" stroke="#9faeb8" stroke-width=".46" stroke-opacity=".52"/>
 ${small?`<rect x="${r-4}" y="${top+35}" width="1.8" height="8" rx=".7" fill="#7d8589"/>`:`<path d="M60 ${top+frame+1}V${bot-1}" stroke="#8595a0" stroke-opacity=".6" stroke-width=".5"/><rect x="57.8" y="${top+(bot-top)*.53}" width="1" height="6" rx=".5" fill="#a2abb1"/><rect x="61.3" y="${top+(bot-top)*.53}" width="1" height="6" rx=".5" fill="#a2abb1"/>`}
 ${[[l+.1,top+frame+4],[l+.1,bot-5],[r-1.4,top+frame+4],[r-1.4,bot-5]].map(([a,b])=>`<rect x="${a}" y="${b}" width="1.3" height="4.2" rx=".3" fill="#9299a0" opacity=".7"/>`).join("")}
 <path d="M${l+2} ${top+frame+2}l12 0 -12 19Z" fill="#c0d2db" opacity=".12"/>`:"";
 const aceHolder=ace?`<path d="M61 ${top}l3 -8 8 -5" stroke="#232a31" stroke-width="2.4" fill="none"/><circle cx="72" cy="${top-13}" r="2" fill="#313943" stroke="#77818a" stroke-width=".6"/>`:"";
 const outer=aceHolder+svvRail(x,top,frame,bot-top,silver)+svvRail(r,top,frame,bot-top,silver)+svvBeam(x,top,W,frame,silver)
  +(small?`<rect x="${x}" y="${y}" width="${W}" height="14" rx="1" fill="url(#ID-svv-darkpanel)" stroke="#474e54" stroke-width=".8"/>${svvBeam(x,y,W,frame,false)}${svvRail(x,y,frame,14,false)}${svvRail(r,y,frame,14,false)}`:"")
  +(ace?`${svvRect(x-1,top-1,8,3,"blue")}${svvRect(r-2,top-1,8,3,"blue")}`:"")
  +svvScrew(x+frame/2,top+frame/2)+svvScrew(r+frame/2,top+frame/2);
 const brace=max?`<path d="M${l} ${top+frame}l9 0 -9 9Z M${r} ${top+frame}l-9 0 9 9Z M${l} ${bot}l9 0 -9 -9Z M${r} ${bot}l-9 0 9 -9Z" fill="url(#ID-svv-silver)" stroke="#525962" stroke-width=".4"/>`:"";
 const label=v?(small?"VORON 0.2":vt?"VORON TRIDENT":"VORON 2.4"):ace?"SOVOL":max?"SOVOL SV08 MAX":"SOVOL SV08";
 return svvDefs+`<g class="svv-front" data-model="${f}" data-finish="${m.finish}" data-width="${m.w}" data-height="${m.h}"><ellipse cx="60" cy="${b+2}" rx="${W*.51}" ry="1.8" fill="#000" opacity=".25"/>
 <g class="svv-shell">${interior}${rear}${support}${bed}${beam}${outer}${brace}${glassPane}${baseBody}${voronSkirt}
 <rect x="${x+2}" y="${b}" width="5" height="1.7" rx=".4" fill="#14191f"/><rect x="${x+W-7}" y="${b}" width="5" height="1.7" rx=".4" fill="#14191f"/>
 <text x="60" y="${top+frame*.72}" font-size="${ace?3.3:2.8}" fill="${silver?"#2d353a":"#c1c8cc"}" font-weight="bold" text-anchor="middle">${label}</text>
 ${svvScreen(screenX-screenW/2,ace?bot+1:bot+2,screenW,ace?9:base-3,small)}
 </g><g class="svv-telemetry" aria-hidden="true"><rect x="28" y="126" width="64" height="10" rx="3" fill="#202932" stroke="#535f68" stroke-width=".5"/><rect x="31" y="130" width="36" height="2.7" rx="1.3" fill="#515b64"/><rect class="svv-progress" x="31" y="130" width="36" height="2.7" rx="1.3" fill="#50cba0"/><text class="svv-progress-value" x="79" y="133" font-size="5.3" text-anchor="middle" font-weight="600" fill="#dce7ef">—</text></g></g>`;
};
const SVV_PREV=SVG.printer_3d;
SVG.printer_3d=c=>svvModel(c?.model)?svvFront(svvModel(c.model)):SVV_PREV(c);
