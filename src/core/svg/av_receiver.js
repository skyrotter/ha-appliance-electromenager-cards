// Source-backed Pioneer / Integra fronts. Onkyo reports receiver power, not audio level.
const piAvModels = {
  pioneer_vsx_lx305_black: ["Pioneer", "VSX-LX305", false, 173],
  pioneer_vsx_lx305_silver: ["Pioneer", "VSX-LX305", true, 173],
  pioneer_vsx_lx505_black: ["Pioneer", "VSX-LX505", false, 185],
  pioneer_vsx_lx505_silver: ["Pioneer", "VSX-LX505", true, 185],
  integra_drx_34: ["Integra", "DRX-3.4", false, 174],
  integra_drx_54: ["Integra", "DRX-5.4", false, 198],
  pioneer_vsx_832_black: ["Pioneer", "VSX-832", false, 173, "vsx"],
  pioneer_vsx_933_black: ["Pioneer", "VSX-933", false, 173, "vsx"],
  pioneer_vsx_933_silver: ["Pioneer", "VSX-933", true, 173, "vsx"],
  pioneer_vsx_935_black: ["Pioneer", "VSX-935", false, 173, "vsx"],
  pioneer_vsx_935_silver: ["Pioneer", "VSX-935", true, 173, "vsx"],
  pioneer_vsx_1131_black: ["Pioneer", "VSX-1131", false, 173, "vsx"],
  pioneer_vsx_1131_silver: ["Pioneer", "VSX-1131", true, 173, "vsx"],
};
const piAvModel = (c) => Object.hasOwn(piAvModels, c?.model) ? piAvModels[c.model] : null;
const piAvView = (c) => {
  const model = piAvModel(c);
  if (!model) return "";
  const [brand, name, silver, mm] = model, inte = brand === "Integra";
  const h = mm / 435 * 114 - 3.8, y = 76-h/2, b = y+h;
  const fg = silver ? "#303438" : "#c3c4c4", dial = (x, cy, r, metallic = silver) => `<circle cx="${x}" cy="${cy}" r="${r+.5}" fill="#08090a" stroke="${fg}" stroke-opacity=".5" stroke-width=".2"/><circle cx="${x}" cy="${cy}" r="${r-.3}" fill="url(#ID-${metallic ? "pi-silver" : "pi-dark"})"/><circle cx="${x}" cy="${cy}" r="${r-1.3}" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width=".25"/>`;
  const buttons = (n,x,cy,step,r=.65) => Array.from({length:n},(_,i)=>`<circle cx="${x+i*step}" cy="${cy}" r="${r}" fill="url(#ID-pi-dark)" stroke="${fg}" stroke-opacity=".45" stroke-width=".2"/>`).join("");
  const port = (x,cy,r=1.15) => `<circle cx="${x}" cy="${cy}" r="${r}" fill="#0a0a0b" stroke="#9c8c63" stroke-width=".34"/>`;
  const vsx = model[4] === "vsx", elevated = vsx && c.view === "elevated";
  const vsxPanel = () => `<g class="pi-vsx" data-view="${elevated?"elevated":"front"}">
    ${elevated ? `<path d="M3 ${y}l7 -6h100l7 6Z" fill="url(#ID-pi-body)" stroke="#555" stroke-width=".25"/>
    ${Array.from({length:22},(_,i)=>`<path d="M${14+i*4.35} ${y-.8}l${(10.5-i)*.36} -4.3" stroke="#090b0c" opacity=".64" stroke-width="1.65"/>`).join("")}` : ""}
    <path d="M29 ${y+5}v${h-5}M91 ${y+5}v${h-5}" stroke="#070809" stroke-width=".45" opacity=".7"/>
    <rect x="29" y="${y+5}" width="62" height="14.2" rx=".4" fill="#090d10" stroke="#65696b" stroke-width=".35"/>
    <path d="M30 ${y+5.5}h40l-17 13H30Z" fill="#fff" opacity=".05"/>
    <text class="lcd" x="60" y="${y+14}" text-anchor="middle" font-size="3.65"></text>
    ${dial(16,y+17,8.55)}${dial(104,y+17,8.55)}
    ${buttons(5,46,y+24,7,.95)}
    <path d="M40 ${y+21}h40" stroke="${fg}" stroke-width=".35" opacity=".5"/>
    ${dial(10,b-7.8,2.45)}${port(19,b-7.8,1.3)}${port(24,b-7.8,.8)}
    <rect x="94" y="${b-9.7}" width="18" height="4" rx=".4" fill="${silver?"#999":"#18191a"}" stroke="#75777a" stroke-width=".25"/>
    <rect x="95.4" y="${b-8.6}" width="4.3" height="1.8" fill="#08090a" stroke="#777" stroke-width=".25"/>
    ${port(102,b-7.8,.85)}
    ${name==="VSX-1131"?`<path d="M105 ${b-8.8}h5v1.2l-.8.8h-3.4l-.8-.8Z" fill="#111"/>`:""}
  </g>`;
  return `<defs>${DEFS}
    <linearGradient id="ID-pi-body" x2="0" y2="1"><stop stop-color="${silver?"#e0e1e2":"#35383a"}"/><stop offset=".12" stop-color="${silver?"#b4b5b6":"#202224"}"/><stop offset=".7" stop-color="${silver?"#d2d2d3":"#282a2b"}"/><stop offset="1" stop-color="${silver?"#95979a":"#111214"}"/></linearGradient>
    <linearGradient id="ID-pi-dark" x1="0" y1="1" x2=".85" y2="0"><stop stop-color="#0a0b0c"/><stop offset=".32" stop-color="#53575b"/><stop offset=".48" stop-color="#25282b"/><stop offset=".72" stop-color="#101315"/><stop offset="1" stop-color="#676a6d"/></linearGradient>
    <linearGradient id="ID-pi-silver" x1="0" y1="1" x2=".85" y2="0"><stop stop-color="#777c80"/><stop offset=".21" stop-color="#f0f0ef"/><stop offset=".44" stop-color="#a3a7aa"/><stop offset=".64" stop-color="#d8d9d9"/><stop offset="1" stop-color="#777a7e"/></linearGradient>
    <pattern id="ID-pi-brush" width="3" height=".6" patternUnits="userSpaceOnUse"><path d="M0 .2H3" stroke="${fg}" stroke-opacity=".12" stroke-width=".16"/></pattern>
   </defs><g class="pi-front" data-model="${c.model}">
    <ellipse cx="60" cy="${b+4.1}" rx="59" ry="3.4" fill="url(#ID-shadow)"/>
    <rect x="9" y="${b-1}" width="12" height="4" rx="1" fill="url(#ID-pi-dark)"/><rect x="99" y="${b-1}" width="12" height="4" rx="1" fill="url(#ID-pi-dark)"/>
    <rect x="3" y="${y}" width="114" height="${h}" rx="1.1" fill="url(#ID-pi-body)" stroke="#151619" stroke-width=".45"/><rect x="4" y="${y+.8}" width="112" height="${h-1.6}" fill="url(#ID-pi-brush)" rx=".5"/>
    <path d="M4 ${y+1}H116" stroke="#fff" stroke-opacity=".24" stroke-width=".4"/>
    <text x="7.5" y="${y+4.7}" font-size="2.6" font-weight="600" fill="${fg}">${brand}</text>
    <text x="112" y="${y+4.7}" font-size="1.65" fill="${fg}" text-anchor="end">${name}</text>
    ${vsx ? vsxPanel() : inte ? `<path d="M4 ${y+7}H116M4 ${b-8}H116" stroke="#0a0a0a" stroke-width=".7" opacity=".7"/><rect x="29" y="${y+7}" width="52" height="12" rx=".5" fill="#06080a"/><text class="lcd" x="53.5" y="${y+14.6}" text-anchor="middle" font-size="3.5"></text>
      ${dial(88,y+13,4.3,false)}${dial(105,y+14,7.6,true)}
      ${dial(11,y+12,2.6,true)}<circle cx="11" cy="${y+12}" r="1.6" fill="#555" class="pi-ind"/>
      ${buttons(9,27,y+23,5.2,.62)}<path d="M42 ${y+21.5}h28" stroke="${fg}" stroke-width=".6" opacity=".35"/>
      ${buttons(12,23,b-11,5.5,1.05)}${port(11,b-8,1.55)}
      <path d="M8 ${y+18}h6m-6 3h6${name==="DRX-5.4"?"m-6 5h6":""}" stroke="#07080a" stroke-width="1.3"/>
      ${name==="DRX-3.4" ? `<rect x="16" y="${b-9.7}" width="6" height="3" rx=".4" fill="#08090a" stroke="#777" stroke-width=".2"/>${port(94,b-8)}${port(98,b-8)}${port(102,b-8)}${port(107,b-8,.85)}` : `${port(18,b-8,.85)}<rect x="89" y="${b-9.7}" width="6" height="3" rx=".4" fill="#08090a" stroke="#777" stroke-width=".2"/>`}`
    : `<rect x="29" y="${y+6}" width="62" height="12.8" rx=".4" fill="#07090a"/><path d="M30 ${y+7}h60" stroke="#6c7072" stroke-opacity=".5" stroke-width=".35"/>
      <text class="lcd" x="60" y="${y+14.1}" text-anchor="middle" font-size="3.6"></text>
      ${dial(16,y+17,8.8)}${dial(103,y+17,8.8)}
      <text x="14" y="${y+28}" font-size="1.6" text-anchor="middle" fill="${fg}">INPUT</text><text x="103" y="${y+29}" font-size="1.6" text-anchor="middle" fill="${fg}">VOLUME</text>
      ${name.endsWith("505") ? `<rect x="29" y="${y+19.2}" width="62" height="${h-19.4}" rx=".3" fill="url(#ID-pi-body)" stroke="#73777a" stroke-opacity=".6" stroke-width=".32"/><path d="M29 ${y+19.8}H91" stroke="#ddd" stroke-opacity=".4" stroke-width=".4"/>` :
      `<path d="M29 ${y+19}H91v${h-20}M29 ${y+19}v${h-20}" fill="none" stroke="${fg}" stroke-opacity=".55" stroke-width=".35"/>${buttons(5,47,y+23.7,5.9,.73)}
      <rect x="96" y="${b-9}" width="17" height="3.8" rx=".4" fill="#161719" stroke="#777" stroke-width=".25"/><rect x="97" y="${b-8.3}" width="4" height="2" fill="#08090a" stroke="#777" stroke-width=".2"/>${port(104,b-7.3,.8)}<rect x="108" y="${b-8.3}" width="4" height="2" rx=".3" fill="#08090a" stroke="#777" stroke-width=".2"/>`}
      <circle cx="11" cy="${b-7}" r="2.5" fill="url(#ID-pi-dark)" stroke="#828589" stroke-width=".4"/><circle cx="11" cy="${b-7}" r="1.75" class="pi-ind" fill="#555"/>${name.endsWith("305") ? `${port(19,b-6.8,1.45)}${port(24,b-6.8,.9)}`:""}`}
    <text class="pi-cue" x="60" y="${y-(elevated?10:4)}" text-anchor="middle" font-size="3.2">●</text>
   </g>`;
};

// OEM front dimension profiles, including feet. Rear depth is deliberately not drawn.
const AV_FRONT = {
 yamaha_rx_v485: ["Yamaha RX-V485","yamaha",435,161,"yclassic"],
 yamaha_rx_v585: ["Yamaha RX-V585","yamaha",435,161,"yclassic"],
 yamaha_rx_a1080: ["Yamaha RX-A1080","yamaha",435,182,"yav","titanium"],
 yamaha_rx_a2080: ["Yamaha RX-A2080","yamaha",435,192,"yav","titanium"],
 yamaha_rx_a3080: ["Yamaha RX-A3080","yamaha",435,192,"yav","titanium"],
 onkyo_tx_nr676e: ["Onkyo TX-NR676E","onkyo",435,173.5,"nrclassic",true],
 onkyo_tx_nr696: ["Onkyo TX-NR696","onkyo",435,173.5,"nrclassic",true],
 denon_avc_x2850h: ["Denon AVC-X2850H","denon",434,167,"dxopen"],
 denon_avc_x3900h: ["Denon AVC-X3900H","denon",434.3,167.6,"dxopen"],
 denon_avc_a10h: ["Denon AVC-A10H","denon",434,195,"dflag",true],
 denon_avc_a1h: ["Denon AVC-A1H","denon",434,195,"dflag",true],
 denon_avr_x8500h: ["Denon AVR-X8500H","denon",434,195,"dflag",true],
 denon_avc_x8500ha: ["Denon AVC-X8500HA","denon",434,195,"dflag",true],
 yamaha_rx_v4a: ["Yamaha RX-V4A","yamaha",435,171,"yx"],
 yamaha_rx_v6a: ["Yamaha RX-V6A","yamaha",435,171,"yx"],
 yamaha_rx_a2a: ["Yamaha RX-A2A","yamaha",435,171,"ya"],
 yamaha_rx_a4a: ["Yamaha RX-A4A","yamaha",435,191,"ya"],
 yamaha_rx_a6a: ["Yamaha RX-A6A","yamaha",435,192,"ya"],
 yamaha_rx_a8a: ["Yamaha RX-A8A","yamaha",435,192,"ya"],
 onkyo_tx_nr5100: ["Onkyo TX-NR5100","onkyo",435,160,"nr"],
 onkyo_tx_nr6100: ["Onkyo TX-NR6100","onkyo",435,173.5,"nr",true],
 onkyo_tx_nr7100: ["Onkyo TX-NR7100","onkyo",435,173.5,"nr"],
 onkyo_tx_rz30: ["Onkyo TX-RZ30","onkyo",435,177.5,"rz30"],
 onkyo_tx_rz50: ["Onkyo TX-RZ50","onkyo",435,201.5,"rz",true],
 onkyo_tx_rz70: ["Onkyo TX-RZ70","onkyo",435,201.5,"rz"],
 denon_avr_x4800h: ["Denon AVC-X4800H","denon",434,167,"dx",true],
 denon_avr_x6800h: ["Denon AVC-X6800H","denon",434,167,"dx",true],
 denon_avr_s670h: ["Denon AVC-S670H","denon",434,151,"ds"],
 denon_avr_s770h: ["Denon AVR-S770H","denon",434,151,"ds"],
 denon_avr_s970h: ["Denon AVR-S970H","denon",434,167,"ds"],
};
const exactAvFront = c => Object.hasOwn(AV_FRONT,c?.model) ? AV_FRONT[c.model]:null;
const exactAvView = c => {
 const data=exactAvFront(c); if(!data)return "";
 const [name,brand,w,height,panel,supportsSilver]=data;
 const titanium=supportsSilver==="titanium"&&c.finish==="titanium", silver=supportsSilver===true&&c.finish==="silver", finish=titanium?"titanium":silver?"silver":"black", metallic=silver||titanium;
 const y=94-114*height/w,h=90-y,ink=metallic?"#282a2c":"#b8bec0", knob=metallic?"#dddfe0":"#282a2d";
 const dot=(x,v,r=.65)=>`<circle cx="${x}" cy="${v}" r="${r}" fill="#202225" stroke="${ink}" stroke-opacity=".6" stroke-width=".23"/>`;
 const row=(x,v,n,step)=>Array.from({length:n},(_,i)=>dot(x+i*step,v)).join("");
 const dial=(x,v,r)=>`<circle cx="${x}" cy="${v}" r="${r+.5}" fill="#090a0a"/><circle cx="${x}" cy="${v}" r="${r}" fill="${knob}" stroke="${ink}" stroke-opacity=".45" stroke-width=".3"/><circle cx="${x}" cy="${v}" r="${r-.8}" fill="url(#ID-avexactdial)" opacity=".7"/>`;
 const display=(x,v,ww,hh)=>`<rect class="avr-display" x="${x}" y="${v}" width="${ww}" height="${hh}" rx=".4" fill="#070909"/><rect class="avr-display-light" x="${x+1}" y="${v+1}" width="${ww-2}" height="${hh-2}" rx=".3" fill="#17392b"/><text class="lcd avr-reported-lcd" x="${x+ww/2}" y="${v+hh/2+1}" text-anchor="middle" font-size="2.9"></text>`;
 let face;
 if(panel==="yclassic") face=`<rect x="4" y="${y+1}" width="112" height="${h*.43}" rx=".4" fill="url(#ID-avglass)"/>${display(42,y+4,40,h*.22)}${dot(10,y+9,1.9)}${dot(18,y+9,.8)}${row(38,y+h*.39,8,5.9)}<path d="M4 ${y+h*.44}h112" stroke="#acafb1" stroke-width=".8"/>${dial(104,y+h*.72,8.5)}${row(48,y+h*.59,4,6.7)}${dot(10,y+h*.84,1.5)}${row(31,y+h*.83,3,6)}<rect x="62" y="${y+h*.79}" width="14" height="2.7" rx="1.1" fill="#141619"/><path d="M81 ${y+h*.84}h5" stroke="#797c7e" stroke-width="1.3"/>`;
 else if(panel==="yav") face=`<rect x="4" y="${y+1}" width="112" height="${h*.39}" rx=".4" fill="url(#ID-avglass)"/>${display(39,y+4,50,h*.23)}${dot(12,y+10,1.7)}${dot(108,y+10,.9)}<path d="M4 ${y+h*.41}h112" stroke="#929497" stroke-width=".7"/>${dial(15,y+h*.68,7.2)}${dial(105,y+h*.68,8.5)}<rect x="28" y="${y+h*.435}" width="64" height="${h*.51}" rx=".3" fill="url(#ID-avexactbody)" stroke="#111315" stroke-width=".65"/><path d="M29 ${y+h*.46}h62" stroke="#b3b5b6" stroke-opacity=".35" stroke-width=".55"/><path d="M55 90h10l-3 4h-4z" fill="#16191b"/>`;
 else if(panel==="nrclassic") face=`<rect x="28" y="${y+4}" width="63" height="${h*.34}" rx=".4" fill="#101415"/>${display(32,y+5,45,h*.24)}${dial(84,y+h*.21,3.1)}${dial(105,y+h*.28,8.4)}${dot(10,y+9,2.3)}${dot(10,y+16,.9)}${row(31,y+h*.43,12,5)}${dot(10,y+h*.68,.8)}${dot(21,y+h*.68,.8)}${dial(10,y+h*.83,3.1)}${dial(21,y+h*.83,3.1)}${dot(32,y+h*.83,1.3)}<rect x="96" y="${y+h*.80}" width="16" height="4" rx=".5" fill="#35393b"/>${dot(99,y+h*.85,.8)}${dot(103,y+h*.85,.8)}<path d="M107 ${y+h*.85}h4" stroke="#959a9d" stroke-width="1.1"/>`;
 else if(panel==="dflag") face=`<rect x="28" y="${y+4}" width="64" height="${h*.37}" fill="${metallic?"#bbbfc1":"#303336"}" stroke="#17191b" stroke-width=".6"/>${display(30,y+6,60,h*.25)}${dial(16,y+h*.28,7.3)}${dial(105,y+h*.28,8.8)}${dot(16,y+h*.84,1.9)}<rect x="28" y="${y+h*.405}" width="64" height="${h*.56}" rx=".2" fill="url(#ID-avexactbody)" stroke="#151719" stroke-width=".6"/><path d="M29 ${y+h*.43}h62" stroke="#b6b9ba" stroke-opacity=".45" stroke-width=".7"/>`;
 else if(panel==="dxopen") face=`${display(29,y+5,63,h*.35)}${dial(15,y+h*.29,6.7)}${dial(105,y+h*.29,8.2)}${dot(15,y+h*.84,1.9)}<path d="M29 ${y+h*.43}h63" stroke="#a3a6a8" stroke-width="1.1" stroke-dasharray="5.5 .6"/>${dot(35,y+h*.84,1.5)}${dot(42,y+h*.84,.8)}<path d="M84 ${y+h*.84}h5" stroke="#888" stroke-width="1.2"/>`;
 else if(brand==="yamaha") face=`<rect x="4" y="${y+4}" width="112" height="${h-10}" rx="1" fill="url(#ID-avglass)"/>${dial(59,y+h*.54,10)}${display(73,y+h*.38-3,26,9)}${dial(108,y+h*.38+2,4.6)}${dot(10,y+7,2.05)}${row(77,y+h*.72,7,5)}${dot(12,y+h*.8,1.15)}${dot(18,y+h*.8,1.1)}<path d="M22 ${y+h*.8}h5" stroke="${ink}" stroke-width="1.2"/>`;
 else if(brand==="onkyo") face=panel.startsWith("rz")?`${display(30,y+8,60,15)}${panel==="rz30"?`<path d="M30 ${y+20}h60" stroke="#888" stroke-width=".6"/>${dot(36,y+h*.82,1.3)}<rect x="72" y="${y+h*.82-.7}" width="4" height="1.4" rx=".2" stroke="${ink}" stroke-width=".25"/>${dot(84,y+h*.82)}`:`<rect x="30" y="${y+23}" width="60" height="${h-27}" rx=".3" fill="url(#ID-avexactbody)" stroke="#070808" stroke-width=".7"/>`}${dot(11,y+10,2.6)}${dot(11,y+17,.7)}${dial(11,y+h*.8,3.2)}${dial(21,y+h*.8,3.2)}${dial(104,y+h*.7,9.2)}${row(95,y+8,5,4)}${row(95,y+12,5,4)}${row(95,y+16,5,4)}`:`${display(24,y+7,65,12)}${dot(11,y+9,2.3)}${dial(103,y+h*.56,8.5)}${row(25,y+23,12,5.4)}${row(24,y+h*.78,9,5.9)}${dot(11,y+h*.8,1.6)}<path d="M79 ${y+h*.82}h5" stroke="${ink}" stroke-width="1.2"/>`;
 else face=`${display(30,y+7,60,12)}${dial(16,y+h*.47,7)}${dial(104,y+h*.47,8.5)}${dot(16,y+h*.84,2.2)}${panel==="dx"?`<rect x="30" y="${y+20}" width="60" height="${h-24}" rx=".3" fill="url(#ID-avexactbody)" stroke="#101113" stroke-width=".6"/><path d="M56 ${y+22}h8" stroke="${ink}" stroke-opacity=".35" stroke-width=".6"/>`:`${row(32,y+22,11,5)}${dot(34,y+h*.84,1.4)}${row(54,y+h*.84,6,5)}<path d="M84 ${y+h*.84}h4" stroke="${ink}" stroke-width="1.1"/>`}`;
 return `<defs>${DEFS}<linearGradient id="ID-avexactbody" x2="0" y2="1"><stop stop-color="${titanium?"#d3d0cb":silver?"#e7e7e9":"#343639"}"/><stop offset=".48" stop-color="${titanium?"#9f9c97":silver?"#aaaeb0":"#202225"}"/><stop offset="1" stop-color="${titanium?"#b0ada7":silver?"#bfc0c3":"#1a1b1e"}"/></linearGradient><linearGradient id="ID-avglass" x2="0" y2="1"><stop stop-color="#3c484f"/><stop offset=".35" stop-color="#11171b"/><stop offset="1" stop-color="#06090c"/></linearGradient><linearGradient id="ID-avexactdial" x2="1" y2="1"><stop stop-color="#75797d"/><stop offset=".45" stop-color="#191c20"/><stop offset=".55" stop-color="#7c8085"/><stop offset="1" stop-color="#2a2c2e"/></linearGradient></defs>
 <g class="avr-exact view-front m-${c.model} f-${finish} family-${panel}" data-oem-size="${w}x${height}"><title>${name}, straight-on schematic in ${finish}</title><ellipse cx="60" cy="95" rx="58" ry="3" fill="url(#ID-shadow)"/><rect x="9" y="89" width="12" height="5" rx="1" fill="${knob}"/><rect x="99" y="89" width="12" height="5" rx="1" fill="${knob}"/><rect class="avr-face" x="3" y="${y}" width="114" height="${h}" rx=".6" fill="url(#ID-avexactbody)" stroke="#0b0c0e" stroke-width=".5"/><path d="M4 ${y+1}h112" stroke="#fff" stroke-width=".4" opacity=".2"/>${face}<text x="7" y="${y+3.2}" font-size="2.6" font-weight="600" fill="${ink}">${brand.toUpperCase()}</text><text x="113" y="88" text-anchor="end" font-size="2.1" fill="${ink}">${name.split(" ").slice(1).join(" ")}</text>
 <g class="avr-play-cue" fill="none" stroke="#91d9b0" stroke-width=".75" stroke-linecap="round"><path d="M58 ${y-4}l5-3v6z"/><path d="M66 ${y-8}q3 4 0 8" class="avr-play-wave"/></g><g class="avr-pause-cue" fill="#91d9b0"><path d="M58 ${y-8}h1.5v7H58zM62 ${y-8}h1.5v7H62z"/></g><circle class="avr-buffer-cue" cx="60" cy="${y-4}" r="3" fill="none" stroke="#91d9b0" stroke-width=".8" stroke-dasharray="4 3"/></g>`;
};
// Vue de face. Les barres représentent l'activité audio, pas les niveaux de chaque canal.
const denonView = (model) => {
  const index = ["denon_avr_x1800h", "denon_avr_x2800h", "denon_avr_x3800h"].indexOf(model);
  if (index < 0) return "";
  const h = [35, 38, 40][index], y = 74 - h / 3, bottom = y + h;
  const dial = (x, r) => `<circle cx="${x}" cy="75" r="${r + .7}" fill="#09090a"/>
    <circle cx="${x}" cy="74" r="${r}" fill="url(#ID-dial)" stroke="#080808" stroke-width=".7"/>
    <path d="M${x} 74l${-r*.8} ${-r*.45}a${r} ${r} 0 0 1 ${r*.44} ${-r*.42}z" fill="#fff" opacity=".17"/>`;
  return `<defs>${DEFS}
    <linearGradient id="ID-avface" x2="0" y2="1"><stop stop-color="#484749"/><stop offset=".2" stop-color="#202123"/><stop offset="1" stop-color="#131417"/></linearGradient>
    <linearGradient id="ID-dial" x2=".7" y2="1"><stop stop-color="#242527"/><stop offset=".33" stop-color="#98989b"/><stop offset=".53" stop-color="#36363a"/><stop offset=".78" stop-color="#737478"/><stop offset="1" stop-color="#27282a"/></linearGradient>
    <pattern id="ID-brush" width="4" height="1" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#fff" opacity=".05" stroke-width=".45"/></pattern>
  </defs>
  <g class="denon">
    <ellipse cx="60" cy="${bottom+4}" rx="60" ry="4" fill="url(#ID-shadow)"/>
    <path d="M10 ${bottom}h14v4H10zm86 0h14v4H96z" fill="url(#ID-dial)"/>
    ${index === 1 ? `<path d="M16 ${y}v-13M104 ${y}v-13" stroke="#242426" stroke-width="1.7" stroke-linecap="round"/>` : ""}
    <rect x="3" y="${y}" width="114" height="${h}" rx=".8" fill="url(#ID-avface)" stroke="#111" stroke-width=".5"/>
    <rect x="3" y="${y}" width="114" height="${h}" fill="url(#ID-brush)"/>
    <text x="10" y="${y+3.5}" font-size="2.6" font-weight="bold" fill="#d6d2c9">DENON</text>
    <rect x="29" y="67" width="60" height="14" rx=".6" fill="#050608"/>
    <g transform="translate(59 72.8) scale(.84)"><text class="lcd av-lcd" text-anchor="middle">OFF</text></g>
    <g class="av-eq">${Array.from({length:10}, (_,i)=>`<rect x="${45+i*2.9}" y="76.8" width="2" height="3.2"/>`).join("")}</g>
    <path d="M29 82H89" stroke="#adadad" stroke-width="1"/>
    <path d="M29 83H89" stroke="#666" stroke-width="1.3" stroke-dasharray="4 1"/>
    ${dial(16, 6.1)}
    <circle class="av-ring" cx="99" cy="74" r="8.8" fill="#82d4f2"/>
    ${dial(99, 7.8)}
    <g class="av-knob"><path d="M99 67v2" stroke="#eee" stroke-width=".7"/></g>
    <circle cx="16" cy="${bottom-5}" r="2.1" stroke="#65666a" stroke-width=".5" fill="#161619"/>
    <circle class="av-pwr" cx="16" cy="${bottom-8.5}" r=".75"/>
    <circle cx="35" cy="${bottom-5}" r="1.35" stroke="#888" stroke-width=".6"/>
    <circle cx="42" cy="${bottom-5}" r=".85" stroke="#888" stroke-width=".35"/>
    <rect x="82" y="${bottom-6.3}" width="4.8" height="2" stroke="#858585" stroke-width=".35"/>
    <text x="113" y="${bottom-3}" text-anchor="end" font-size="2.1" fill="#bcafa3">AVR-X${[1800,2800,3800][index]}H</text>
  </g>`;
};

SVG.av_receiver = (c) => piAvView(c) || exactAvView(c) || denonView(c?.model) || `
<defs>${DEFS}
<linearGradient id="ID-avb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4048"/><stop offset=".15" stop-color="#1d2126"/><stop offset="1" stop-color="#0d0f12"/></linearGradient>
<radialGradient id="ID-ring" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#38d9ff" stop-opacity="0"/><stop offset=".85" stop-color="#38d9ff" stop-opacity=".9"/><stop offset="1" stop-color="#38d9ff" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="60" cy="104" rx="58" ry="4" fill="url(#ID-shadow)"/>
<g class="av-notes" fill="#9fd3f0"><path d="M30 44v-9l6-2v9"/><circle cx="29" cy="44" r="1.8"/><circle cx="35" cy="42" r="1.8"/><path d="M60 40v-8"/><circle cx="59" cy="40" r="1.8"/><path d="M60 32l4 1.5" stroke="#9fd3f0" stroke-width="1"/><path d="M88 44v-9l6-2v9"/><circle cx="87" cy="44" r="1.8"/><circle cx="93" cy="42" r="1.8"/></g>
<g class="av-waves" fill="none" stroke-linecap="round"><path d="M2 64q-4 8 0 16"/><path d="M-3 60q-6 12 0 24"/><path d="M118 64q4 8 0 16"/><path d="M123 60q6 12 0 24"/></g>
<rect x="10" y="96" width="12" height="5" rx="1.5" fill="#15181b"/><rect x="98" y="96" width="12" height="5" rx="1.5" fill="#15181b"/>
<rect x="4" y="52" width="112" height="45" rx="3.5" fill="url(#ID-avb)" stroke="#000" stroke-width=".6"/>
<path d="M6 54.5h108" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>
<path d="M6 92h108" stroke="#2c3138" stroke-width=".8"/>
<circle class="av-pwr" cx="14" cy="62" r="1.4"/>
<circle cx="16" cy="78" r="6.5" fill="url(#ID-chrome)" stroke="#2a2f35" stroke-width=".6"/>
<circle cx="16" cy="78" r="4.4" fill="#2a2f35"/><path d="M16 78l0-3.6" stroke="#cfd6dd" stroke-width="1" stroke-linecap="round"/>
<rect x="30" y="58" width="52" height="14" rx="2" fill="#071016" stroke="#2c3138" stroke-width=".6"/>
<text class="lcd av-lcd" x="56" y="67.4" text-anchor="middle">OFF</text>
<g class="av-eq">
  <rect x="33" y="76" width="3.2" height="12" rx=".6"/><rect x="38" y="76" width="3.2" height="12" rx=".6"/><rect x="43" y="76" width="3.2" height="12" rx=".6"/>
  <rect x="48" y="76" width="3.2" height="12" rx=".6"/><rect x="53" y="76" width="3.2" height="12" rx=".6"/><rect x="58" y="76" width="3.2" height="12" rx=".6"/>
  <rect x="63" y="76" width="3.2" height="12" rx=".6"/><rect x="68" y="76" width="3.2" height="12" rx=".6"/><rect x="73" y="76" width="3.2" height="12" rx=".6"/>
  <rect x="78" y="76" width="3.2" height="12" rx=".6"/>
</g>
<circle class="av-ring" cx="99" cy="74" r="16" fill="url(#ID-ring)"/>
<circle cx="99" cy="74" r="12.5" fill="url(#ID-chrome)" stroke="#2a2f35" stroke-width=".7"/>
<circle cx="99" cy="74" r="10" fill="url(#ID-steel)"/>
<g class="av-knob"><circle cx="99" cy="66.5" r="1.1" fill="#2a2f35"/></g>
<path d="M92 68a10 10 0 0 1 8-4" stroke="#fff" stroke-opacity=".7" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
