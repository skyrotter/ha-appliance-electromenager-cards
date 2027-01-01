// Siemens iQ500/iQ700: exact current UK catalogue SKUs (OEM front photos).
// [SKU, compact, finish, display, wide studioLine handle, studioLine badge, extra steam/combi touch mark]
const SIEMENS_OVENS = Object.freeze({
  siemens_hb578gbs7b:['HB578GBS7B',false,'steel','dial',false,false,false],
  siemens_hb736g1b1b:['HB736G1B1B',false,'black','tft',false,false,false],
  siemens_hb976gmb1b:['HB976GMB1B',false,'black','tft',true,true,false],
  siemens_hb978gnb1b:['HB978GNB1B',false,'black','pro',true,true,false],
  siemens_hn778gmb1b:['HN778GMB1B',false,'black','pro',false,false,true],
  siemens_hn978gqm1:['HN978GQM1',false,'matt','pro',true,true,true],
  siemens_hr776g1b1b:['HR776G1B1B',false,'black','tft',false,false,true],
  siemens_hr976gmb1b:['HR976GMB1B',false,'black','tft',true,true,true],
  siemens_hs736g1b1b:['HS736G1B1B',false,'black','tft',false,false,true],
  siemens_hs738g3b2:['HS738G3B2',false,'black','pro',false,false,true],
  siemens_hs938gdm1:['HS938GDM1',false,'matt','pro',true,true,true],
  siemens_hs936gcb1:['HS936GCB1',false,'black','tft',true,true,true],
  siemens_hs938ged2:['HS938GED2',false,'black','pro',true,true,true],
  siemens_hs958kdb1:['HS958KDB1',false,'black','pro',true,true,true],
  siemens_hm776g1b1b:['HM776G1B1B',false,'black','tft',false,false,true],
  siemens_hm976gmb1b:['HM976GMB1B',false,'black','tft',true,true,true],
  siemens_hm778gmb1b:['HM778GMB1B',false,'black','pro',false,false,true],
  siemens_cm778gnb1b:['CM778GNB1B',true,'black','pro',false,false,true],
  siemens_cm776g1b1b:['CM776G1B1B',true,'black','tft',false,false,true],
  siemens_cm736g1b1:['CM736G1B1',true,'black','tft',false,false,true],
  siemens_cm936g1b1:['CM936G1B1',true,'black','tft',true,true,true],
  siemens_cm976gmb1b:['CM976GMB1B',true,'black','tft',true,true,true],
  siemens_cm978gmm1:['CM978GMM1',true,'matt','pro',true,true,true],
  siemens_cm978gnb1b:['CM978GNB1B',true,'black','pro',true,true,true],
  siemens_cs736g1b1:['CS736G1B1',true,'black','tft',false,false,true],
  siemens_cs936gcb1:['CS936GCB1',true,'black','tft',true,true,true],
  siemens_cs938gcm1:['CS938GCM1',true,'matt','pro',true,true,true],
  siemens_cs958gdd1:['CS958GDD1',true,'black','pro',true,true,true],
});
const siemensOvenModel = c => !!c && Number(c.cavities)!==2 && Object.hasOwn(SIEMENS_OVENS,c.model);
const siemensOvenFront = model => {
  const [sku,compact,finish,panel,wide,studio,extra] = SIEMENS_OVENS[model];
  const matt=finish==='matt', steel=finish==='steel', dial=panel==='dial', pro=panel==='pro';
  const x=7,w=106,h=compact?81.2:106.2,top=(140-h)/2-1,bottom=top+h;
  const barY=top+15.9,doorTop=barY+2,gripY=top+(dial?24.6:23),gripX=dial?18:wide?11.5:15,gripW=120-gripX*2,gripH=wide?7.2:dial?3.6:2.9;
  const wx=steel?22:23.1,ww=120-2*wx,wy=top+(compact?36.0:36.5),wh=compact?23:46.3,mid=wy+wh*.55;
  const sw=pro?29.4:dial?20.4:18.8,sh=pro?12.1:dial?5.3:8,sy=top+(pro?2:dial?3.4:3.0),sx=60-sw/2;
  const brand=matt?'#191b1e':'#b9bab9';
  const fanR=compact?8.2:13.6;
  return `<defs>${DEFS}
    <linearGradient id="ID-so-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${matt?'#343638':'#17191c'}"/><stop offset=".36" stop-color="${matt?'#3d3e40':'#303235'}"/><stop offset=".78" stop-color="${matt?'#252628':'#17181a'}"/><stop offset="1" stop-color="${matt?'#202123':'#08090b'}"/></linearGradient>
    <linearGradient id="ID-so-door" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${matt?'#3c3e40':'#252728'}"/><stop offset=".55" stop-color="${matt?'#2b2c2e':'#191b1d'}"/><stop offset="1" stop-color="${matt?'#202123':'#07090a'}"/></linearGradient>
    <linearGradient id="ID-so-silver" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#34363a"/><stop offset=".12" stop-color="#b9bdbf"/><stop offset=".34" stop-color="#edeff0"/><stop offset=".55" stop-color="#acafb1"/><stop offset=".84" stop-color="#73777b"/><stop offset="1" stop-color="#353638"/></linearGradient>
    <linearGradient id="ID-so-handle" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${matt?'#505254':'#4b4d4f'}"/><stop offset=".18" stop-color="${matt?'#414345':'#292b2d'}"/><stop offset=".90" stop-color="${matt?'#353638':'#1c1e20'}"/><stop offset="1" stop-color="#101113"/></linearGradient>
    <linearGradient id="ID-so-window" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17191a"/><stop offset="1" stop-color="#090b0d"/></linearGradient>
    <radialGradient id="ID-so-cavity"><stop stop-color="#333536"/><stop offset="1" stop-color="#101213"/></radialGradient>
    <linearGradient id="ID-so-display" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#192a34"/><stop offset="1" stop-color="#0c151b"/></linearGradient>
    <pattern id="ID-so-mesh" width="1.12" height="1.12" patternUnits="userSpaceOnUse"><circle cx=".56" cy=".56" r=".19" fill="#090b0d" opacity=".55"/></pattern>
    <clipPath id="ID-so-window-clip"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></clipPath>
  </defs><g class="built-in siemens-oven" data-model="${model}" data-view="front" data-housing="${compact?'compact':'full'}" data-finish="${finish}" data-panel="${panel}" data-handle="${steel?'silver':wide?'wide':'slim'}" data-studioline="${studio}" role="img" aria-label="Siemens ${sku}">
    <ellipse cx="60" cy="${bottom+1.6}" rx="53" ry="3.3" fill="url(#ID-shadow)"/>
    <rect class="so-body" x="${x}" y="${top}" width="${w}" height="${h}" rx=".6" fill="url(#ID-so-body)" stroke="#08090a" stroke-width=".55"/>
    <rect x="${x+1}" y="${doorTop}" width="${w-2}" height="${bottom-doorTop-1}" rx=".35" fill="#121415"/>
    <rect x="${wx-1}" y="${wy-1}" width="${ww+2}" height="${wh+2}" fill="url(#ID-so-cavity)" stroke="#292b2d" stroke-width=".65"/>
    <g class="so-cavity" clip-path="url(#ID-so-window-clip)">
      <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#ID-so-cavity)"/>
      <g stroke="#424547" fill="none" stroke-width=".72" opacity=".68">
        ${[fanR,fanR*.76,fanR*.47].map(r=>`<circle cx="60" cy="${mid}" r="${r}"/>`).join('')}
        ${Array.from({length:12},(_,i)=>`<path d="M60 ${mid-fanR+1.2}q${fanR*.5} ${fanR*.26} ${fanR*.7} ${fanR*.64}" transform="rotate(${i*30} 60 ${mid})"/>`).join('')}
      </g>
      <g stroke="#606263" stroke-width=".8" opacity=".67" fill="none"><path d="M${wx+3} ${wy+wh*.73}H${wx+ww-3}m-1 1.8H${wx+4}M${wx+4} ${wy+wh*.45}h5M${wx+ww-9} ${wy+wh*.45}h5"/><path d="M${wx+3} ${wy+wh*.82}H${wx+ww-3}" stroke-width=".4"/></g>
    </g>
    <g class="so-door" style="--so-hinge:${bottom}px">
      <path d="M${x} ${doorTop}H${x+w}V${bottom}H${x}ZM${wx} ${wy}H${wx+ww}V${wy+wh}H${wx}Z" fill-rule="evenodd" fill="url(#ID-so-door)"/>
      <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#ID-so-window)" opacity=".28"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#ID-so-mesh)"/>
      ${matt?'':`<path d="M${wx} ${wy}h${ww*.48}L${wx} ${wy+wh*.72}Z" fill="#fff" opacity=".027"/>`}
      <rect x="${gripX-.8}" y="${gripY+1.2}" width="${gripW+1.6}" height="${gripH+1.3}" rx=".7" fill="#08090a"/>
      <rect class="so-handle" x="${gripX}" y="${gripY}" width="${gripW}" height="${gripH}" rx=".35" fill="url(#ID-so-${steel?'silver':'handle'})" stroke="#505154" stroke-width=".25"/>
      <text x="60" y="${bottom-(compact?7.6:12.4)}" text-anchor="middle" font-size="3.1" font-family="Arial" font-weight="700" letter-spacing=".12" fill="${brand}">SIEMENS</text>
      ${studio?`<text x="60" y="${bottom-(compact?4.8:8.7)}" text-anchor="middle" font-family="Arial" font-size="1.65" fill="${brand}" opacity=".85">studioLine</text>`:''}
    </g>
    <rect x="${x}" y="${top}" width="${w}" height="${doorTop-top}" rx=".3" fill="url(#ID-so-body)"/>
    ${matt?`<rect x="${x+15.8}" y="${top+1.9}" width="${w-31.6}" height="14.9" rx=".25" fill="#080a0c"/>`:''}
    ${steel?`<rect x="${x+.5}" y="${barY-3.4}" width="${w-1}" height="4.6" fill="url(#ID-so-silver)"/>`:matt?'':`<rect x="${x+.4}" y="${barY-.3}" width="${w-.8}" height="1.6" fill="url(#ID-so-silver)" opacity=".68"/>`}
    <rect x="${wide?x+16:x+17}" y="${doorTop-.6}" width="${wide?w-32:w-34}" height="1.05" rx=".5" fill="#070809"/>
    <rect class="so-screen" x="${sx-.25}" y="${sy-.25}" width="${sw+.5}" height="${sh+.5}" rx=".55" fill="#0d1114" stroke="#4b5054" stroke-width=".42"/>
    <rect class="so-screen-glow" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx=".3" fill="url(#ID-so-display)"/>
    <text class="lcd so-lcd" x="60" y="${sy+sh*.46}" text-anchor="middle" dominant-baseline="central" style="font-size:${pro?4.2:dial?3.2:3.65}px">--</text>
    <path class="so-cycle" d="M${sx+.75} ${sy+sh-.75}H${sx+sw-.75}" stroke="#65bafa" stroke-width=".72" stroke-dasharray="2 1.5" stroke-linecap="round" fill="none"/>
    ${dial?`<g class="so-dials">${[30,90].map((a,i)=>`<circle cx="${a}" cy="${top+11.9}" r="4.6" fill="url(#ID-so-silver)" stroke="#0d0e10" stroke-width=".45"/><circle cx="${a}" cy="${top+11.9}" r="3.95" fill="#08090b" stroke="#394147" stroke-width=".55"/><path d="M${a-2.1} ${top+8.9}q2.1 -1.3 4.2 0" stroke="#425d82" fill="none" stroke-width=".33"/>${i===0?`<path d="M${a} ${top+11.9}v-2.55" stroke="#646b75" stroke-width=".55"/>`:''}`).join('')}</g><g fill="none" stroke="#8c929a" stroke-width=".45" stroke-linecap="round"><path d="M48 ${top+10.2}h3m4 0h3m6 -1.15v2.2m-1.1 -1.1h2.2m4 -1.2h2"/><circle cx="54" cy="${top+10.2}" r=".8"/></g>`:
      `<g class="so-touch" fill="none" stroke="#8d959b" stroke-width=".42" stroke-linecap="round"><circle cx="${x+26}" cy="${top+13.55}" r=".75"/>${extra?`<path d="M${x+29.6} ${top+12.9}h1.35v1.35h-1.35z"/>`:''}<path d="M66 ${top+13.2}l1.3 .7-1.3 .7zM69.1 ${top+13.0}v1.8m.9 -1.8v1.8M82 ${top+13.6}h2.1m-1.1 -1v2M88 ${top+13.2}h1.8m.7 0h1.4"/></g>`}
    <g class="so-locked" fill="none" stroke="#d0b681" stroke-width=".7"><rect x="${sx+sw-4}" y="${sy+1}" width="2.4" height="2.25" rx=".25"/><path d="M${sx+sw-3.55} ${sy+1}v-.95a.8 .8 0 0 1 1.6 0V${sy+1}"/></g>
  </g>`;
};

// Four encastré simple, de face. Les vues de côté et double conservent leur géométrie.
const ovensView = (model) => {
  if (Object.hasOwn(SIEMENS_OVENS,model)) return siemensOvenFront(model);
  const brand = new Map([["bosch_hbg7741b1b", "BOSCH"], ["siemens_hb776g1b1b", "SIEMENS"], ["neff_b54cr71n0b", "NEFF"]]).get(model);
  if (!brand) return "";
  const bosch = brand === "BOSCH", neff = brand === "NEFF", siemens = brand === "SIEMENS";
  const edge = neff ? 14 : 9, handle = neff ? 17 : 13;
  return `<defs>${DEFS}
    <linearGradient id="ID-glass" x2=".6" y2="1"><stop stop-color="#313239"/><stop offset=".45" stop-color="#15161b"/><stop offset="1" stop-color="#050609"/></linearGradient>
    <pattern id="ID-mesh" width="1.5" height="1.5" patternUnits="userSpaceOnUse"><circle cx=".7" cy=".7" r=".35" fill="#111214" opacity=".32"/></pattern>
  </defs>
  <g class="built-in">
    <ellipse cx="60" cy="124" rx="56" ry="4" fill="url(#ID-shadow)"/>
    <rect x="6" y="16" width="108" height="108" rx=".8" fill="${neff ? 'url(#ID-inox)' : '#050607'}"/>
    <rect x="${edge-2}" y="16" width="${124-2*edge}" height="108" fill="url(#ID-glass)"/>
    <rect x="${edge}" y="34" width="${120-2*edge}" height="1.8" fill="${siemens ? 'url(#ID-chrome)' : '#070708'}"/>
    <path d="M24 36h72" stroke="#000" stroke-width="1.3"/>
    ${bosch ? '<circle cx="60" cy="25" r="8.1" fill="#101014" stroke="#58575c" stroke-width="1.4"/><circle cx="60" cy="25" r="6.9" fill="none" stroke="#e14451"/>' :
      `<rect x="45" y="19" width="30" height="11.5" rx="1" fill="#08090c"/>
       <path d="M46 30h28" stroke="${neff ? '#c24638' : '#35c5da'}" stroke-width=".7"/>`}
    <g transform="translate(60 25) scale(${bosch ? '.31' : '.62'})"><text class="lcd" text-anchor="middle" dominant-baseline="central">OFF</text></g>
    <circle class="led l1" cx="32" cy="25" r="1.1"/>
    <path d="M37 25h6m34 0h12" stroke="#aaa" stroke-width=".9" stroke-dasharray="1.5 3"/>
    <rect x="${handle}" y="41" width="${120-handle*2}" height="4" rx=".6" fill="#07080a"/>
    <rect x="${handle}" y="40" width="${120-handle*2}" height="3.2" rx=".6" fill="${siemens ? '#26272b' : 'url(#ID-chrome)'}"/>
    <rect x="21" y="51" width="78" height="53" rx=".8" fill="#141313"/>
    <rect class="ilight" x="21" y="51" width="78" height="53" fill="url(#ID-warm)"/>
    <g stroke="#555" fill="none"><circle cx="60" cy="77" r="13"/><circle cx="60" cy="77" r="10"/>
      ${Array.from({length:8},(_,i)=>`<path d="M60 76q5-3 3-8" transform="rotate(${i*45} 60 77)"/>`).join("")}</g>
    <path class="element" d="M26 57h6l4-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 4 3h5"/>
    <path d="M24 92h72M24 94h72M24 82h6m60 0h6M24 72h6m60 0h6" stroke="#909098"/>
    <g class="haze"><path d="M42 87q-4-5 0-10t0-10M78 87q-4-5 0-10t0-10"/></g>
    <rect x="21" y="51" width="78" height="53" fill="url(#ID-mesh)"/>
    <path d="M21 51h49l-49 39z" fill="white" opacity=".045"/>
    <text x="60" y="${siemens ? 114 : 42.45}" font-weight="bold" font-size="${siemens ? 3.2 : 2.4}" text-anchor="middle" fill="${siemens ? '#bbb' : '#333'}">${brand}</text>
  </g>`;
};

SVG.oven = (c) => ovensView(c?.model) || `
<defs>${DEFS}<clipPath id="ID-win"><rect x="22" y="56" width="76" height="56" rx="4"/></clipPath>
<linearGradient id="ID-cavity" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3330"/><stop offset="1" stop-color="#181412"/></linearGradient></defs>
<ellipse cx="60" cy="133" rx="52" ry="5" fill="url(#ID-shadow)"/>
<rect x="10" y="10" width="100" height="120" rx="5" fill="url(#ID-inox)" stroke="#949ca5" stroke-width=".8"/>
<rect x="10" y="10" width="100" height="22" rx="5" fill="url(#ID-dark)"/>
<rect x="10" y="26" width="100" height="6" fill="url(#ID-dark)"/>
<circle cx="24" cy="21" r="7" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<circle cx="24" cy="21" r="4.6" fill="#2a3036"/><g class="knob"><line x1="24" y1="21" x2="24" y2="17.2" stroke="#e7eaed" stroke-width="1.3" stroke-linecap="round"/></g>
<circle cx="96" cy="21" r="7" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<circle cx="96" cy="21" r="4.6" fill="#2a3036"/><line x1="96" y1="21" x2="99" y2="18.5" stroke="#e7eaed" stroke-width="1.3" stroke-linecap="round"/>
${lcd(43, 15, 34, 12)}
<circle class="led l1" cx="38" cy="21" r="1.3"/>
<rect x="14" y="36" width="92" height="90" rx="3" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".6"/>
<rect x="20" y="40.5" width="80" height="4.5" rx="2.25" fill="url(#ID-chrome)" stroke="#7d858e" stroke-width=".5"/>
<rect x="24" y="44.5" width="3" height="4" fill="#8f979f"/><rect x="93" y="44.5" width="3" height="4" fill="#8f979f"/>
<rect x="22" y="56" width="76" height="56" rx="4" fill="url(#ID-cavity)"/>
<g clip-path="url(#ID-win)">
  <rect class="ilight" x="22" y="56" width="76" height="56" fill="url(#ID-warm)"/>
  <path class="element" d="M26 61h8l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3h8"/>
  <path d="M24 97h72M24 99.5h72" stroke="#8d8680" stroke-width=".9"/>
  <path d="M36 97l3-10h42l3 10z" fill="#b5442f"/>
  <path d="M39 87q21-8 42 0z" fill="#d06a3c"/>
  <ellipse cx="60" cy="86.5" rx="5" ry="1.4" fill="#5b2a1a"/>
  <path d="M42 90h36" stroke="#e48a5c" stroke-width=".8"/>
  <g class="haze"><path d="M44 82q-3-5 0-10t0-10M60 80q-3-5 0-10t0-10M76 82q-3-5 0-10t0-10"/></g>
</g>
<path d="M22 70L44 56h16L22 82z" fill="#fff" opacity=".08"/>
<rect x="22" y="56" width="76" height="56" rx="4" fill="none" stroke="#5d656d" stroke-width="1.2"/>
<rect x="14" y="118" width="92" height="8" rx="1.5" fill="#000" opacity=".12"/>`;
