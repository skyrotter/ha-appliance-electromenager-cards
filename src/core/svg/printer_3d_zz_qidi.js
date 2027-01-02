// Original front-on drawings, proportional to official QIDI chassis dimensions.
// Toolhead, bed, doors and decorative surfaces remain still because Moonraker print state does not report their positions.
const qdDefs = `<defs>
 <linearGradient id="ID-qd-metal" x1="0" x2="1"><stop stop-color="#b2b6b9"/><stop offset=".10" stop-color="#e1e3e4"/><stop offset=".35" stop-color="#999da1"/><stop offset=".72" stop-color="#777d81"/><stop offset="1" stop-color="#cfd1d3"/></linearGradient>
 <linearGradient id="ID-qd-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b8bbbf"/><stop offset=".5" stop-color="#777c7f"/><stop offset="1" stop-color="#b8bdc0"/></linearGradient>
 <linearGradient id="ID-qd-graphite" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#626568"/><stop offset=".18" stop-color="#3e4143"/><stop offset=".68" stop-color="#303335"/><stop offset="1" stop-color="#171a1c"/></linearGradient>
 <linearGradient id="ID-qd-dark" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2e3235"/><stop offset=".35" stop-color="#16191c"/><stop offset="1" stop-color="#101214"/></linearGradient>
 <linearGradient id="ID-qd-rod" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5d6369"/><stop offset=".25" stop-color="#d7dadd"/><stop offset=".55" stop-color="#879096"/><stop offset="1" stop-color="#30373d"/></linearGradient>
 <linearGradient id="ID-qd-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c4d2d7" stop-opacity=".11"/><stop offset=".42" stop-color="#82909a" stop-opacity=".02"/><stop offset=".55" stop-color="#e0e6e9" stop-opacity=".10"/><stop offset=".58" stop-color="#cbd7dc" stop-opacity=".03"/><stop offset="1" stop-color="#1c2731" stop-opacity=".12"/></linearGradient>
 <linearGradient id="ID-qd-scr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#25333e"/><stop offset="1" stop-color="#080e12"/></linearGradient>
 <pattern id="ID-qd-vent" width="1.4" height="1.4" patternUnits="userSpaceOnUse"><circle cx=".7" cy=".7" r=".37" fill="#0d1011"/><circle cx=".75" cy=".92" r=".37" fill="#aab1b5" opacity=".13"/></pattern>
 </defs>`;
const qdScreen = (x,y,w,h,portrait=false) => `<g class="qd-screen">
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.2" fill="#1d2227" stroke="#879095" stroke-width=".6"/>
 <rect x="${x+.8}" y="${y+.8}" width="${w-1.6}" height="${h-1.6}" rx=".45" fill="url(#ID-qd-scr)" stroke="#0b1014" stroke-width=".6"/>
 <path d="M${x+1.1} ${y+1.2}H${x+w-1.2}" stroke="#d2d8dc" opacity=".25" stroke-width=".35"/>
 <text class="qd-lcd" x="${x+w/2}" y="${y+h*(portrait?.46:.48)}" fill="#c3d2dc" font-size="${portrait?2.2:3.3}" font-weight="700" text-anchor="middle">—</text>
 <rect x="${x+w*.12}" y="${y+h*.68}" width="${w*.76}" height="${Math.max(.6,h*.09)}" rx=".4" fill="#404b53"/>
 <rect class="qd-screen-progress qd-progress" x="${x+w*.12}" y="${y+h*.68}" width="${w*.76}" height="${Math.max(.6,h*.09)}" rx=".4" fill="#45c987"/>
 </g>`;
const qdScrews = (x,y,w,h) => [[x+2,y+3],[x+w-2,y+3],[x+2,y+h-3],[x+w-2,y+h-3]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r=".7" fill="#939a9e" stroke="#101415" stroke-width=".25"/><path d="M${a-.3} ${b}h.6" stroke="#30363a" stroke-width=".22"/>`).join("");
const qdInterior = (x,y,w,h,kind) => {
 const q1=kind==="q1", max=kind==="max4", plus=kind==="plus4", xx=x+w*.06,ww=w*.88,
  ry=y+h*.13, bed=y+h*(max?.82:.78), hx=q1?x+w*.81:x+w*.5, hw=w*(q1?.15:plus?.17:.14), hy=y+h*.035, hh=h*(q1?.18:plus?.17:max?.155:.23);
 const zRod=(a)=>`<rect x="${a}" y="${ry+5}" width="1.2" height="${h*.77}" rx=".45" fill="url(#ID-qd-rod)"/><path d="M${a+.15} ${ry+6}v${h*.73}" stroke="#222" stroke-width=".4" stroke-dasharray="1 .5"/>`;
 const vents=(a,b,ww,hh)=>`<rect x="${a}" y="${b}" width="${ww}" height="${hh}" rx=".7" fill="#282c2e" stroke="#121516" stroke-width=".4"/><rect x="${a+.8}" y="${b+.8}" width="${ww-1.6}" height="${hh-1.6}" fill="url(#ID-qd-vent)"/>`;
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="url(#ID-qd-dark)" stroke="#0a0d0e" stroke-width="1"/>
 <path d="M${x+3} ${y+3}H${x+w-3}V${y+h-3}H${x+3}Z" fill="#23272a"/>
 <path d="M${x+2} ${y+h-2}L${x+8} ${y+h*.74}H${x+w-8}L${x+w-2} ${y+h-2}Z" fill="#101314"/>
 ${q1?`<rect x="${x+w*.33}" y="${y+h*.31}" width="${w*.30}" height="${h*.29}" rx="1" fill="#282c2f" stroke="#3b4043" stroke-width=".65"/>`:plus?`<rect x="${x+5}" y="${y+5}" width="${w-10}" height="${h*.25}" fill="#767b7d" opacity=".56"/>`:`<path d="M${x+w*.33} ${y+h*.13}V${y+h*.38}q0 2 2 2h${w*.34}q2 0 2-2V${y+h*.15}" fill="none" stroke="#4d5358" stroke-width=".8"/>${vents(x+w*.60,y+h*.38,w*.21,h*.30)}${max?vents(x+w*.17,y+h*.50,w*.17,h*.23):""}`}
 ${zRod(xx)}${zRod(x+w*.94-1.2)}
 <rect x="${xx}" y="${ry-3}" width="${ww}" height="3.8" rx=".5" fill="url(#ID-qd-rod)"/>
 <path d="M${xx+1} ${ry-1.2}H${xx+ww-1}" stroke="#252a2f" stroke-width=".6" stroke-dasharray=".8 2"/>
 <rect x="${xx}" y="${ry+2.3}" width="${ww}" height=".8" fill="#7b8287"/>
 <rect x="${hx-hw/2}" y="${hy}" width="${hw}" height="${hh}" rx="1" fill="url(#ID-qd-metal)" stroke="#53585b" stroke-width=".5"/>
 ${q1?`<circle cx="${hx}" cy="${hy+hh*.40}" r="${hw*.32}" fill="#62696d" stroke="#8b9195" stroke-width=".4"/><circle cx="${hx}" cy="${hy+hh*.40}" r="${hw*.23}" fill="#3b4145"/>`:plus?`<text x="${hx}" y="${hy+hh*.37}" font-size="2.5" fill="#414649" font-weight="bold" text-anchor="middle">PLUS4</text><text x="${hx}" y="${hy+hh*.80}" font-size="1.8" fill="#414649" font-weight="bold" text-anchor="middle">QIDI</text>`:`<text x="${hx}" y="${hy+hh*.27}" font-size="2.1" fill="#313537" font-weight="bold" text-anchor="middle">QIDI</text>${Array.from({length:8},(_,i)=>`<rect x="${hx-hw*.28+i*hw*.08}" y="${hy+hh*.55}" width=".42" height="${hh*.28}" rx=".16" fill="#313538"/>`).join("")}`}
 <path d="M${hx-1.6} ${hy+hh}h3.2l-1.1 2h-1Z" fill="#555b5e" stroke="#2d3336" stroke-width=".4"/>
 <path d="M${x+w*.10} ${bed}L${x+w*.16} ${bed-4}H${x+w*.84}L${x+w*.90} ${bed}Z" fill="${q1?"#77704d":"#3c4143"}" stroke="#202424" stroke-width=".5"/>
 <rect x="${x+w*.07}" y="${bed}" width="${w*.86}" height="3.5" rx=".35" fill="url(#ID-qd-metal)" stroke="#575c60" stroke-width=".5"/>
 ${max?`<rect x="${x+w*.07}" y="${bed+3.5}" width="${w*.86}" height="1.1" fill="#98a9b5"/>`:""}
 ${qdScrews(x,y,w,h)}`;
};
// X 3 series. Front proportions from QIDI Studio, not print volume.
// The status strip is outside the machine. Glass, screen and mechanics stay fixed.
const qdX3Front = m => {
 const smart=m.front==="smart3", max=m.front==="max3";
 const W=max?110*m.w/m.h:smart?95:99, x=60-W/2;
 const y=smart?10:max?11:22, H=120-y;
 const left=x+(smart?6:max?4:3), top=y+(smart?22:max?24:17);
 const w=W-(smart?21:max?12:6), h=120-top-(smart?10:max?12:17);
 const screenX=smart?x+W*.40:max?x+W*.22:x+W*.365;
 const shell=smart?"#eef0f1":"url(#ID-qd-graphite)";
 return qdDefs+`<g class="qd-front qd-x3" data-model="${m.front}" data-finish="${m.finish}"${max?` data-width="${m.w}" data-height="${m.h}"`:""}>
   <ellipse cx="60" cy="122" rx="${W/2}" ry="2.2" fill="#000" opacity=".22"/>
   <g class="qd-shell">
    ${!smart&&!max?`<path d="M${x+12} 24l5-12 Q60 7 ${x+W-17} 12l5 12Z" fill="#dde3e6" stroke="#9fa7ac"/>
      <path d="M${x+20} 18Q60 11 ${x+W-20} 18" fill="none" stroke="#b3bcc2"/>`:""}
    <rect x="${x}" y="${y}" width="${W}" height="${H}" rx="${smart?7:5}" fill="${shell}" stroke="#8c9296" stroke-width=".65"/>
    ${smart?`<path d="M${x+W-8} 11q7 0 7 7v94q0 7-7 7Z" fill="#17191e"/>
      <rect x="${x+9}" y="18" width="22" height="7" rx="3.5" fill="#d0d3d5"/>`:
      max?`<path d="M${x+6} 15H${x+W-6}l-7 17H${x+13}Z" fill="#202327"/>
      <path d="M${x+3} 32l8 8-8 6ZM${x+W-3} 32l-8 8 8 6ZM${x+4} 118l8-9H${x+W-12}l8 9Z" fill="url(#ID-qd-metal)"/>`:
      `<path d="M${x+5} 26l17 5 4 5H${x+8}ZM${x+W-5} 26l-17 5-4 5h18Z" fill="#181b20"/>
       <path d="M${x+5} 104h${W-10}l-4 15H${x+9}Z" fill="#212428"/>`}
    <rect x="${screenX}" y="${y+2}" width="${smart?30:26}" height="${smart?17:13}" rx="1.5" fill="#111721"/>
    <rect x="${screenX+2}" y="${y+3}" width="${smart?26:22}" height="${smart?15:11}" rx=".7" fill="url(#ID-qd-scr)"/>
    <text x="${smart?x+20:max?x+W*.66:60}" y="${smart?23:max?23:115}" text-anchor="middle" fill="${smart?'#626971':'#e5e9eb'}" font-weight="700" font-size="${smart?3.2:5}">${smart?"QIDI":max?"QIDI TECH":"X-Plus 3"}</text>
    ${qdInterior(left,top,w,h,m.front)}
    <rect x="${left}" y="${top}" width="${w}" height="${h}" rx="${smart?1:max?4:6}" fill="url(#ID-qd-glass)" stroke="${smart?'#b1b5bc':'#14171b'}" stroke-width="${smart?1:2}"/>
    ${!smart&&!max?`<rect x="${left+3}" y="${top+3}" width="${w-6}" height="${h-6}" rx="8" fill="#17191e" opacity=".53" stroke="#101216" stroke-width="5"/>`:""}
    <path d="M${left+2} ${top+2}h${w*.59}l-${w*.46} ${h-4}H${left+2}Z" fill="#eaf7ff" opacity=".10"/>
    <rect x="${left+w-(smart?0:5)}" y="${top+h*.35}" width="${smart?6:3}" height="${h*.3}" rx="1.4" fill="${smart?'url(#ID-qd-metal)':'#2c3036'}" stroke="#92989b" stroke-width=".5"/>
    ${[.2,.8].map(n=>`<rect x="${left-1}" y="${top+h*n-3}" width="2" height="6" fill="url(#ID-qd-rod)"/>`).join("")}
   </g>
   <g class="qd-telemetry" aria-hidden="true">
    <rect x="9" y="125" width="102" height="12" rx="4" stroke="#798690" fill="#1b2530" stroke-width="1.4"/>
    <text class="qd-lcd" x="26" y="133" font-size="5.4" text-anchor="middle" font-weight="700" fill="#ebf3fa">—</text>
    <rect x="42" y="129" width="40" height="4" rx="2" fill="#49535f"/>
    <rect class="qd-progress" x="42" y="129" width="40" height="4" rx="2" fill="#50cba0"/>
    <text class="qd-progress-value" x="96" y="133" font-size="5.4" text-anchor="middle" font-weight="600" fill="#ebf3fa">—</text>
   </g>
 </g>`;
};

const qdFront = m => {
 if(m.x3)return qdX3Front(m);
 const q1=m.front==="q1",plus=m.front==="plus4",q2=m.front==="q2"||m.front==="q2c",dark=m.front==="q2c",max=m.front==="max4",
   H=110,W=H*m.w/m.h,x=60-W/2,yt=10,bodyY=yt+(plus||q2?5:0),bodyH=H-(bodyY-yt),bottom=yt+H,
   left=x+(q1?2:W*.10),right=x+W*(q1?.79:.90),top=bodyY+bodyH*(q1?.07:max?.155:.13),bot=bottom-bodyH*(q1?.15:.10),cw=right-left,ch=bot-top;
 const shell=q1?`<rect x="${x}" y="${bodyY}" width="${W}" height="${bodyH}" rx="6" fill="url(#ID-qd-graphite)" stroke="#656a6e" stroke-width=".65"/>
 <path d="M${x+.6} ${bottom-12}Q${x+2} ${bottom-1} ${x+7} ${bottom}H${x+W-7}Q${x+W-2} ${bottom-1} ${x+W-.6} ${bottom-12}Z" fill="#202426"/>
 <path d="M${x+W*.20} ${bottom-2}q2 -7 7 -7H${x+W*.80-7}q7 0 7 7" fill="#151819" stroke="#33383b" stroke-width="1.1"/>
 <rect x="${right+.8}" y="${bodyY+3}" width="${x+W-right-3}" height="${bodyH-20}" rx="4" fill="#272b2e" stroke="#4f5355" stroke-width=".5"/>
 <rect x="${left}" y="${top}" width="${cw}" height="${ch}" rx="5.4" fill="#1a1e21" stroke="#aeb5b7" stroke-width=".7"/> `:`<rect x="${x}" y="${bodyY}" width="${W}" height="${bodyH}" rx=".5" fill="url(#ID-qd-${dark?"graphite":"metal"})" stroke="${dark?"#5b5e60":"#aaaeb0"}" stroke-width=".7"/>
 <path d="M${x} ${bodyY}H${x+W}L${right} ${top}H${left}Z" fill="url(#ID-qd-${dark?"graphite":"top"})"/>
 <path d="M${x} ${bottom}H${x+W}L${right} ${bot}H${left}Z" fill="${dark?"#333638":"#6f767a"}"/>
 <path d="M${x} ${bodyY}L${left} ${top}V${bot}L${x} ${bottom}Z" fill="${dark?"#45494b":"#d1d4d6"}" opacity=".62"/>
 <path d="M${x+W} ${bodyY}L${right} ${top}V${bot}L${x+W} ${bottom}Z" fill="${dark?"#303537":"#9ca2a6"}" opacity=".60"/>
 <path d="M${x+.65} ${bodyY+1}H${x+W-.65}" stroke="${dark?"#6d7275":"#eceff0"}" stroke-width=".65"/>
 <rect x="${left}" y="${top}" width="${cw}" height="${ch}" rx=".8" fill="#111516" stroke="#222728" stroke-width="2"/> `;
 const body=qdInterior(left+1.7,top+1.9,cw-3.4,ch-3.8,m.front);
 const feet=q1||plus?`<rect x="${x+W*.10}" y="${bottom}" width="5" height="1.5" rx=".5" fill="#171b1d"/><rect x="${x+W*.86}" y="${bottom}" width="5" height="1.5" rx=".5" fill="#171b1d"/>`:"";
 const glass=`<rect x="${left+.2}" y="${top+.2}" width="${cw-.4}" height="${ch-.4}" rx="${q1?4.8:1}" fill="url(#ID-qd-glass)" stroke="#adb6ba" stroke-opacity=".32" stroke-width=".6"/>
 ${q1?`<path d="M${left+2} ${top+1}H${right-5}L${right-13} ${top+12}H${left+2}Z" fill="#b8c1c4" opacity=".20"/><path d="M${right-.5} ${top+2}L${right-7} ${top+14}L${right-1} ${bot-3}Z" fill="#c4d0d5" opacity=".11"/>`:""}
 ${[.20,.80].map(p=>`<rect x="${left-1.2}" y="${top+ch*p-3}" width="${q1?1.9:1.4}" height="6" rx=".3" fill="url(#ID-qd-rod)" stroke="#343b3f" stroke-width=".3"/>`).join("")}
 ${q2?`<path d="M${right-4} ${top+ch*.47}l3 1.8v3.6l-3 1.8-3-1.8v-3.6z" fill="#343b40" stroke="#99a1a6" stroke-width=".65"/>`:`<rect x="${right-2.7}" y="${top+ch*.36}" width="1.5" height="${ch*.19}" rx=".55" fill="#92989a" stroke="#34383b" stroke-width=".25"/>`}`;
 const screen=q1?qdScreen(right+3.2,bodyY+bodyH*.23,x+W-right-7,bodyH*.23,true):max?qdScreen(x+W*.15,bodyY+1.1,W*.24,bodyH*.136):qdScreen(60-W*.14,yt-1,W*.28,bodyH*.15);
 const brand=q1?`<text x="${right+(x+W-right)/2}" y="${bodyY+bodyH*.11}" font-size="2.0" text-anchor="middle" font-weight="bold" fill="#bfc6c9">QIDI TECH</text><text x="${right+(x+W-right)/2}" y="${bodyY+bodyH*.17}" font-size="4.1" text-anchor="middle" font-weight="bold" fill="#d7dcdf">Q1 Pro</text>`:max?`<text x="${x+W*.74}" y="${bodyY+bodyH*.09}" font-size="3.8" text-anchor="middle" font-weight="bold" fill="#222628">QIDI MAX4</text>`:`<text x="${q2?60:right-cw*.16}" y="${bot-ch*.035-1}" font-size="${q2?3.8:2.8}" text-anchor="middle" font-weight="bold" fill="${q2?"#d4d8d9":"#72787a"}">QIDI ${q2?(dark?"Q2C":"Q2"):"PLUS4"}</text>`;
 return qdDefs+`<g class="qd-front" data-model="${m.front}" data-finish="${m.finish}" data-width="${m.w}" data-height="${m.h}">
 <ellipse cx="60" cy="${bottom+2}" rx="${W*.50}" ry="2" fill="#000" opacity=".25"/>
 <g class="qd-shell">${feet}${shell}${body}${glass}${screen}${brand}</g>
 <g class="qd-telemetry" aria-hidden="true"><rect x="28" y="126" width="64" height="10" rx="3" fill="#202932" stroke="#535f68" stroke-width=".5"/>
 <rect x="31" y="130" width="36" height="2.7" rx="1.3" fill="#515b64"/>
 <rect class="qd-progress" x="31" y="130" width="36" height="2.7" rx="1.3" fill="#50cba0"/>
 <text class="qd-progress-value" x="79" y="133" font-size="5.3" text-anchor="middle" font-weight="600" fill="#dce7ef">—</text>
 </g></g>`;
};
const QIDI_PREV=SVG.printer_3d;
SVG.printer_3d=c=>qidiModel(c?.model)?qdFront(qidiModel(c.model)):QIDI_PREV(c);
