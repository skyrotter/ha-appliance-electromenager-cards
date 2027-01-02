// Four encastré simple, de face. Les vues de côté et double conservent leur géométrie.
// Bosch Series 8 UK, OEM-confirmed Home Connect models. Compact vs full size and
// TFT / Plus / Pro geometry follow the manufacturer front photographs. Shared
// physical fronts intentionally share geometry, not a guessed extra control.
const ovCat_BOSCH_OVENS = Object.freeze({
  bosch_hbg7341b1b:['HBG7341B1B',false,'tft'], bosch_hbg7741b1b:['HBG7741B1B',false,'tft'],
  bosch_hbg7764b1b:['HBG7764B1B',false,'plus'], bosch_hbg7784b1:['HBG7784B1',false,'pro'],
  bosch_hmg7764b1b:['HMG7764B1B',false,'plus'], bosch_hrg7764b1b:['HRG7764B1B',false,'plus'],
  bosch_hsg7364b1b:['HSG7364B1B',false,'plus'], bosch_hsg7584b1:['HSG7584B1',false,'pro'],
  bosch_cmg7241b1b:['CMG7241B1B',true,'tft'], bosch_cmg7361b1b:['CMG7361B1B',true,'plus'],
  bosch_cmg7761b1b:['CMG7761B1B',true,'plus'], bosch_cmg778nb1:['CMG778NB1',true,'pro'],
  bosch_csg7361b1:['CSG7361B1',true,'plus'], bosch_csg7584b1:['CSG7584B1',true,'pro'],
});
// MBA578BS7B: exact OEM 888 x 594 mm stainless Series 6 double oven.
const ovCat_BOSCH_DOUBLE_MODEL = "bosch_mba578bs7b";
const ovCat_boschDoubleFront = () => `
<defs>${DEFS}
  <linearGradient id="ID-bdo-steel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d1d3d3"/><stop offset=".36" stop-color="#afb4b6"/><stop offset=".68" stop-color="#eeeef0"/><stop offset="1" stop-color="#8b9296"/></linearGradient>
  <linearGradient id="ID-bdo-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#25282b"/><stop offset=".4" stop-color="#101214"/><stop offset="1" stop-color="#08090b"/></linearGradient>
  <radialGradient id="ID-bdo-knob"><stop stop-color="#edf0f0"/><stop offset=".5" stop-color="#9da3a5"/><stop offset=".84" stop-color="#d5d9d9"/><stop offset="1" stop-color="#62696b"/></radialGradient>
  <pattern id="ID-bdo-mesh" width=".7" height=".7" patternUnits="userSpaceOnUse"><path d="M0 .3h.7" stroke="#66686a" opacity=".28" stroke-width=".12"/></pattern>
</defs><g class="bosch-oven bosch-double" data-model="${ovCat_BOSCH_DOUBLE_MODEL}" data-housing="double" data-panel="knob-lcd" data-view="front" role="img" aria-label="Bosch MBA578BS7B straight-on double oven front">
  <ellipse cx="60" cy="133.7" rx="43" ry="3.3" fill="url(#ID-shadow)"/>
  <rect x="18" y="6" width="84" height="126" rx=".3" fill="#17191b" stroke="#737779" stroke-width=".55"/>
  <rect x="18.1" y="6.2" width="83.8" height="13.8" fill="url(#ID-bdo-steel)"/>
  <g stroke="#707476" fill="none" stroke-width=".28">${[28.5,44.5,75.5,91.5].map((x,i)=>`<path d="M${x-5} 10.3q5-4.3 10 0" stroke-dasharray=".9 .9"/><path d="M${x-4.8} 15h1m7.6 0h1"/><circle cx="${x}" cy="14" r="3.05" fill="url(#ID-bdo-knob)" stroke="#707779" stroke-width=".45"/><path d="M${x} 12.2v1.3" stroke="#e5e6e6" stroke-width=".55"/>`).join('')}</g>
  <rect x="50.6" y="8.5" width="18.8" height="9.6" rx=".35" fill="#232426" stroke="#747879" stroke-width=".4"/>
  <text class="lcd bdo-lcd" x="60" y="12.5" text-anchor="middle" dominant-baseline="middle">--</text>
  <path d="M54 15.5h12" stroke="#7a8589" stroke-width=".28" stroke-dasharray="1 .8"/>
  <path class="bo-cycle" d="M52 17.1h16" fill="none" stroke="#79cdf1" stroke-width=".65" stroke-dasharray="1.6 1.2" stroke-linecap="round"/>
  <path d="M18.5 20.6h83" stroke="#050608" stroke-width="1"/>
  ${[[1,21,57,24.4,33,15],[2,63.2,131.8,67,76.5,36]].map(([n,top,bottom,grip,wy,wh])=>`
    <g class="bdo-door bdo-door-${n}">
      <rect x="18.3" y="${top}" width="83.4" height="${bottom-top}" rx=".25" fill="url(#ID-bdo-glass)" stroke="#45494b" stroke-width=".4"/>
      <rect x="30.1" y="${wy}" width="59.8" height="${wh}" rx=".3" fill="#0c0d0e" stroke="#303234" stroke-width=".3"/>
      <rect x="30.1" y="${wy}" width="59.8" height="${wh}" fill="url(#ID-bdo-mesh)"/>
      <path d="M30.5 ${wy+wh*.62}H89.5" stroke="#45484a" opacity=".4" stroke-width=".7"/>
      <path d="M26.2 ${grip+1.5}h67.6" stroke="#030405" stroke-width="3.9"/>
      <rect x="26.2" y="${grip}" width="67.6" height="2.6" rx=".4" fill="url(#ID-bdo-steel)" stroke="#85898c" stroke-width=".25"/>
      <g class="bdo-cavity bdo-cavity-${n}" data-state="missing" data-motion="false" aria-label="Optional mapped cavity ${n} report">
        <circle cx="35.2" cy="${wy+wh-4}" r="2.5" fill="#14191e" stroke="#a2a6ab" stroke-width=".35"/>
        <circle class="bdo-motion" cx="35.2" cy="${wy+wh-4}" r="2" fill="none" stroke-width=".62" stroke-dasharray="2 1.1"/>
        <text class="bdo-cavity-label" x="39.2" y="${wy+wh-3.7}" font-size="3" text-anchor="start" dominant-baseline="middle">—</text>
      </g>
    </g>`).join('')}
  <rect x="18.2" y="57" width="83.6" height="6.2" fill="#16181a"/><path d="M18.3 58.2h83.4m-83.4 3.4h83.4" stroke="#55585b" stroke-width=".35"/>
  <g class="bdo-door-report" role="img" aria-label="Reported door open, cavity unspecified"><rect x="74" y="58.4" width="5.5" height="3" rx=".4" fill="#252b30" stroke="#ecba6f" stroke-width=".55"/><path d="M75 59.1h3.3l.7 1.6h-4" fill="none" stroke="#ecba6f" stroke-width=".45"/></g>
  <g class="bo-lock" fill="none" stroke="#d2d7d8" stroke-width=".6"><rect x="82" y="58.5" width="3.5" height="2.8" rx=".45"/><path d="M82.7 58.6v-1.2a1 1 0 0 1 2.1 0v1.2"/></g>
</g>`;
const ovCat_boschOvenFront = model => {
  const [sku,compact,panel] = ovCat_BOSCH_OVENS[model], top=compact?32:19, bottom=compact?113:123;
  const h=bottom-top, doorTop=top+20, grip=top+24, winTop=top+33,winH=compact?29:48, mid=winTop+winH/2;
  const screenW=panel==='pro'?31:panel==='plus'?16:11, screenH=panel==='pro'?11:screenW;
  return `<defs>
    ${DEFS}
    <linearGradient id="ID-bo-frame" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#111215"/><stop offset=".35" stop-color="#343539"/><stop offset=".65" stop-color="#202124"/><stop offset="1" stop-color="#0c0d10"/></linearGradient>
    <linearGradient id="ID-bo-glass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#08090b"/><stop offset=".3" stop-color="#212226"/><stop offset=".72" stop-color="#1b1c20"/><stop offset="1" stop-color="#08090a"/></linearGradient>
    <linearGradient id="ID-bo-handle" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#55565a"/><stop offset=".25" stop-color="#e0e0d9"/><stop offset=".55" stop-color="#b7b6ad"/><stop offset="1" stop-color="#333438"/></linearGradient>
    <pattern id="ID-bo-mesh" width="1.4" height="1.4" patternUnits="userSpaceOnUse"><circle cx=".7" cy=".7" r=".26" fill="#050607" opacity=".44"/></pattern>
  </defs><g class="built-in bosch-oven" data-model="${model}" data-panel="${panel}" data-housing="${compact?'compact':'full'}" role="img" aria-label="Bosch ${sku}">
    <ellipse cx="60" cy="${bottom+2}" rx="52" ry="4" fill="url(#ID-shadow)"/>
    <rect x="8" y="${top}" width="104" height="${h}" rx=".55" fill="url(#ID-bo-frame)" stroke="#050607" stroke-width=".65"/>
    <rect x="10" y="${doorTop}" width="100" height="${h-20}" fill="#111214"/>
    <rect x="21" y="${winTop-2}" width="78" height="${winH+7}" rx="1" fill="#171b21" stroke="#595b60" stroke-width=".7"/>
    <g class="bo-cavity" stroke="#55595f" fill="none"><circle cx="60" cy="${mid}" r="${compact?8:12}"/><circle cx="60" cy="${mid}" r="${compact?5:9}"/>${Array.from({length:8},(_,i)=>`<path d="M60 ${mid}q4 -3 2 -6" transform="rotate(${i*45} 60 ${mid})"/>`).join('')}<path d="M25 ${winTop+winH-5}H95M25 ${winTop+winH-3}H95M24 ${mid+4}h9m54 0h9"/></g>
    <rect class="ilight" x="22" y="${winTop}" width="76" height="${winH}" fill="url(#ID-warm)" opacity="0"/>
    <path class="element" d="M26 ${winTop+4}h6l4-2 5 2 5-2 5 2 5-2 5 2 5-2 5 2 5-2 5 2 5-2 4 2h5"/>
    <g class="haze"><path d="M42 ${mid+12}q-4-5 0-10t0-10M78 ${mid+12}q-4-5 0-10t0-10"/></g>
    <g class="bo-door" style="--bo-hinge:${bottom}px">
      <path d="M8 ${doorTop}H112V${bottom}H8ZM21 ${winTop}H99V${winTop+winH}H21Z" fill-rule="evenodd" fill="url(#ID-bo-glass)"/>
      <rect x="21" y="${winTop}" width="78" height="${winH}" fill="url(#ID-bo-mesh)"/><path d="M21 ${winTop}H60L21 ${winTop+winH-4}Z" fill="#fff" opacity=".035"/>
      <path d="M12 ${grip+1}h96" stroke="#020305" stroke-width="3.6"/><rect x="12" y="${grip}" width="96" height="2.8" rx="1" fill="url(#ID-bo-handle)"/>
      <text x="60" y="${grip+1.9}" font-size="2" text-anchor="middle" font-family="Arial" font-weight="bold" fill="#59595c">BOSCH</text>
    </g>
    <rect x="8" y="${top}" width="104" height="20" fill="url(#ID-bo-frame)"/><path d="M19 ${doorTop-1}H101" stroke="#050607" stroke-width="1.5"/>
    ${panel==='pro'?`<rect x="${60-screenW/2}" y="${top+3}" width="${screenW}" height="${screenH}" rx=".9" fill="#08090b" stroke="#43444a" stroke-width=".55"/><circle cx="49" cy="${top+8.5}" r="4.2" fill="#17191f" stroke="#4b596f" stroke-width=".45"/>`:`<circle cx="60" cy="${top+9}" r="${screenW/2}" fill="#0e1015" stroke="#82838a" stroke-width=".8"/><circle class="bo-ring" cx="60" cy="${top+9}" r="${screenW/2-1.2}" fill="#11151b" stroke="#6c6d77" stroke-width=".6"/>`}
    <text x="${panel==='pro'?64:60}" y="${top+9.35}" class="lcd bo-lcd" style="font-size:${panel==='pro'?3.8:panel==='plus'?3.4:2.9}px" text-anchor="middle" dominant-baseline="middle">--</text>
    <g stroke="#a0a0a2" fill="none" stroke-width=".42">${[36,41,79,84].map(x=>`<circle cx="${x}" cy="${top+9}" r=".85"/>`).join('')}<path d="M31 ${top+8}v2m58 -2v2M45 ${top+8}h2m26 0h2"/></g>
    <path class="bo-cycle" d="M${60-screenW/2+1} ${top+16.5}H${60+screenW/2-1}" stroke="#6fc4fb" stroke-width=".8" stroke-linecap="round" stroke-dasharray="2 1.5" fill="none"/>
    <g class="bo-lock" fill="none" stroke="#b6bbc5" stroke-width=".7"><rect x="90" y="${top+9}" width="3.6" height="3" rx=".5"/><path d="M90.8 ${top+9}v-1.5a1 1 0 0 1 2 0V${top+9}"/></g>
  </g>`;
};
// Siemens iQ500/iQ700: exact current UK catalogue SKUs (OEM front photos).
// [SKU, compact, finish, display, wide studioLine handle, studioLine badge, extra steam/combi touch mark]
const ovCat_SIEMENS_OVENS = Object.freeze({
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
const ovCat_siemensOvenModel = c => !!c && Number(c.cavities)!==2 && Object.hasOwn(ovCat_SIEMENS_OVENS,c.model);
const ovCat_siemensOvenFront = model => {
  const [sku,compact,finish,panel,wide,studio,extra] = ovCat_SIEMENS_OVENS[model];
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

// Exact front portraits of connected AEG/Electrolux single ovens. See docs/cards/aeg-electrolux-ovens.md.
// This is an illustration of reported operation, not heater/fan/steam telemetry.
const ovCat_ELUX_OVENS = Object.freeze({
  aeg_bpe558370m: { brand: "AEG", finish: "stainless_frame", panel: "knobs", handle: "silver" },
  aeg_bbs6402b: { brand: "AEG", finish: "black", panel: "knobs", water: "round", handle: "black" },
  aeg_bpk748380b: { brand: "AEG", finish: "black", panel: "excite", handle: "black" },
  aeg_tp9sb83fab: { brand: "AEG", finish: "black", panel: "touch8", water: "square", handle: "black", upperTrim: true },
  aeg_po7000pt: { brand: "AEG", finish: "matt_black", panel: "touch4", handle: "black" },
  aeg_po8000st: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "square", handle: "black" },
  aeg_nbe7p731at: { brand: "AEG", finish: "matt_black", panel: "touch4", handle: "black" },
  aeg_nbt9p831ab: { brand: "AEG", finish: "black", panel: "touch8", handle: "black" },
  aeg_nbp9s831ab: { brand: "AEG", finish: "black", panel: "touch8", water: "square", handle: "black" },
  aeg_po9000st: { brand: "AEG", finish: "matt_black", panel: "touch8", water: "square", handle: "black" },
  aeg_tr7pb731sb: { brand: "AEG", finish: "black", panel: "touch4", water: "round", handle: "black", upperTrim: true },
  aeg_tr7pb731st: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "round", handle: "silver", upperTrim: true },
  aeg_nbr7p731sb: { brand: "AEG", finish: "black", panel: "touch4", water: "round", handle: "black" },
  aeg_tt9pb831ab: { brand: "AEG", finish: "black", panel: "touch8", handle: "black", upperTrim: true },
  aeg_po9000pt: { brand: "AEG", finish: "matt_black", panel: "touch8", handle: "black" },
  aeg_nbr7p731st: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "round", handle: "black" },
  aeg_tt9pb831at: { brand: "AEG", finish: "matt_black", panel: "touch8", handle: "silver", upperTrim: true },
  aeg_nbe7p731ab: { brand: "AEG", finish: "black", panel: "touch4", handle: "black" },
  aeg_te7pb731at: { brand: "AEG", finish: "matt_black", panel: "touch4", handle: "silver", upperTrim: true },
  aeg_te7pb731ab: { brand: "AEG", finish: "black", panel: "touch4", handle: "black", upperTrim: true },
  aeg_po7001spt: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "round", handle: "black" },
  aeg_bse999330m: { brand: "AEG", finish: "stainless_frame", panel: "rotary", water: "square", handle: "silver", diagnostic: true },
  aeg_bse788380m: { brand: "AEG", finish: "stainless_frame", panel: "excite", water: "small_square", handle: "silver", diagnostic: true },
  aeg_kmk965090t: { brand: "AEG", finish: "matt_black", panel: "rotary", handle: "black", diagnostic: true, compact: true, mesh: true },
  aeg_oe7p621ab: { brand: "AEG", finish: "black", panel: "four_knobs", handle: "silver", upperTrim: true, diagnostic: true },
  aeg_bs7800b: { brand: "AEG", finish: "black", panel: "cooksmart", water: "small_square", handle: "black", diagnostic: true },
  aeg_cm7600b: { brand: "AEG", finish: "black", panel: "cooksmart", handle: "black", diagnostic: true, compact: true, mesh: true },
  aeg_ksk998230t: { brand: "AEG", finish: "matt_black", panel: "rotary", water: "square", handle: "black", diagnostic: true, compact: true },
  electrolux_eod6p77wz: { brand: "Electrolux", finish: "black", panel: "explore", handle: "black" },
  electrolux_koddp77wx: { brand: "Electrolux", finish: "stainless_top_bottom", panel: "knobs", handle: "silver" },
  electrolux_eod6p77wx: { brand: "Electrolux", finish: "stainless_trim", panel: "explore", handle: "silver" },
});
const ovCat_eluxOvenModel = (c) => Object.hasOwn(ovCat_ELUX_OVENS, c?.model) ? ovCat_ELUX_OVENS[c.model] : null;
const ovCat_eluxOvenState = (c, entity) => {
  const word = String(entity?.state ?? "").trim().toLowerCase();
  if (!entity || word === "unavailable") return "unavailable";
  const domain = domainOf(c.entity);
  if (domain === "binary_sensor" && entity.attributes?.device_class === "running") return word === "on" ? "running" : word === "off" ? "idle" : "unknown";
  if (domain !== "sensor") return "unknown";
  // Strictly meaningful actual operation-state words, not the selected program or power.
  if (/^(running|run|cooking)$/.test(word)) return "running";
  if (/^(heating)$/.test(word)) return "heating";
  if (/^(preheat|preheating)$/.test(word)) return "preheating";
  if (/^(off|power_off)$/.test(word)) return "off";
  if (/^(ready|ready_to_start|idle|standby|on|power_on|paused|pause|delayed|delayed_start|scheduled|finished|complete|completed|end|end_of_cycle|error|alarm|fault)$/.test(word)) return ({ on: "idle", power_on: "idle", ready_to_start: "ready", pause: "paused", delayed_start: "delayed", scheduled: "delayed", complete: "finished", completed: "finished", end: "finished", end_of_cycle: "finished", alarm: "error", fault: "error" })[word] || word;
  return "unknown";
};
const ovCat_eluxOvenNumeric = (entity) => {
  const raw = String(entity?.state ?? "").trim();
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) && Number.isFinite(Number(raw)) ? Number(raw) : null;
};
// Diagnostic-backed physical variants. Actual narrow 45 cm fronts preserve the
// control fascia height; only the single glass-door section is proportioned shorter.
const ovCat_eluxDiagnosticOvenView = (c, m) => {
  const y = m.compact ? 40.4 : 15, h = 123-y, top = 21.5, split = y+top, steel = m.finish === "stainless_frame", matt = m.finish === "matt_black";
  const face = matt ? "#242527" : "url(#ID-eluxdiagglass)", rotary = m.panel === "rotary", four = m.panel === "four_knobs", cooksmart = m.panel === "cooksmart", screenW = rotary || cooksmart ? 38 : four ? 25 : 38;
  const frameX = steel ? 11 : 6, frameW = 120-2*frameX, doorY=split+2, handleY=doorY+5, windowY=handleY+6, windowH=123-windowY-18;
  const knob = (x,cy,r,metal) => `<circle class="elux-panel-knob" cx="${x}" cy="${cy}" r="${r}" fill="${metal ? 'url(#ID-chrome)' : 'url(#ID-eluxdiaghandle)'}" stroke="#58595b" stroke-width=".4"/><path d="M${x} ${cy-r+1}v1.7" stroke="#c5c5c7" stroke-width=".5"/>`;
  return `<defs>${DEFS}<linearGradient id="ID-eluxdiagglass" x2=".9" y2="1"><stop stop-color="#1a1b1e"/><stop offset=".55" stop-color="#07080a"/><stop offset=".7" stop-color="#202124"/><stop offset="1" stop-color="#050608"/></linearGradient><linearGradient id="ID-eluxdiaghandle"><stop stop-color="#292a2c"/><stop offset=".5" stop-color="#565759"/><stop offset="1" stop-color="#1c1d20"/></linearGradient><pattern id="ID-eluxdiagmesh" width="1.1" height="1.1" patternUnits="userSpaceOnUse"><circle cx=".55" cy=".55" r=".2" fill="#969699" opacity=".36"/></pattern></defs>
  <g class="built-in elux-oven" data-model="${c.model}" data-view="front" data-finish="${m.finish}" data-panel="${m.panel}" data-water="${m.water || 'none'}" data-handle="${m.handle}" data-upper-trim="${m.upperTrim === true}" data-cavities="1" data-chassis="${m.compact ? 'compact45' : 'full60'}" data-physical-height="${m.compact ? 455 : 594}">
    <ellipse cx="60" cy="124" rx="56" ry="4" fill="url(#ID-shadow)"/><rect class="elux-physical-face" x="6" y="${y}" width="108" height="${h}" rx=".6" fill="${steel ? 'url(#ID-inox)' : face}"/>
    ${steel ? `<rect x="${frameX}" y="${y+12}" width="${frameW}" height="${top-12}" fill="${face}"/>` : `<rect x="6" y="${y}" width="108" height="${top}" fill="${face}"/>`}
    <rect x="${60-screenW/2}" y="${y+3}" width="${screenW}" height="${rotary ? 8.6 : 12.5}" rx=".25" fill="#06080a"/>
    <g transform="translate(60 ${y+(rotary ? 7.3 : 9)}) scale(${four ? .4 : .5})"><text class="lcd" x="0" y="0" text-anchor="middle" dominant-baseline="central" fill="#e2e4e8"></text></g>
    <path class="elux-cycle" d="M${60-screenW*.34} ${y+(rotary ? 10.5 : 14)}h${screenW*.68}" stroke="#ee614f" stroke-width=".6" opacity="0"/>
    ${rotary ? knob(60,y+16.1,4.4,steel) : four ? [18,30,90,102].map(x=>knob(x,y+11.5,3.6,true)).join('') : ''}
    ${cooksmart ? `<text x="14" y="${y+9}" fill="#858589" font-size="3" font-weight="bold">AEG</text><path d="M25 ${y+8}h6" stroke="#737478" stroke-dasharray=".5 1" stroke-width=".4"/>` : ''}
    ${m.water ? `<rect class="elux-water" x="${m.water==='small_square'?96:92}" y="${y+(m.water==='small_square'?7:4)}" width="${m.water==='small_square'?10:14}" height="${m.water==='small_square'?6:13}" rx=".5" fill="${steel ? 'url(#ID-inox)' : '#111216'}" stroke="#66676a" stroke-width=".5"/>` : ''}
    ${m.upperTrim ? `<rect x="6" y="${split-1}" width="108" height="1.2" fill="url(#ID-chrome)"/>` : ''}<path d="M6 ${split}h108" stroke="#65666b" stroke-width=".45"/>
    <rect x="${frameX}" y="${doorY}" width="${frameW}" height="${120-doorY}" fill="${face}"/>
    <rect x="13" y="${handleY}" width="94" height="3.5" rx=".6" fill="${m.handle==='silver'?'url(#ID-chrome)':'url(#ID-eluxdiaghandle)'}"/>
    <rect x="18" y="${windowY}" width="84" height="${windowH}" rx=".7" fill="#0a0b0d" stroke="#25262a" stroke-width=".5"/>
    <g opacity=".18" fill="none" stroke="#858589" stroke-width=".5"><circle cx="60" cy="${windowY+windowH*.48}" r="${m.compact?8:13}"/><path d="M22 ${windowY+windowH*.64}h76M22 ${windowY+windowH*.86}h76"/></g>
    ${m.mesh ? `<rect x="18" y="${windowY}" width="84" height="${windowH}" fill="url(#ID-eluxdiagmesh)"/>` : ''}
    <path d="M19 ${windowY+1}h32L19 ${windowY+windowH*.69}z" fill="#fff" opacity="${matt?.02:.04}"/>
    ${cooksmart ? '' : '<text x="60" y="116" text-anchor="middle" fill="#a5a5a7" font-size="3.8" font-weight="600">AEG</text>'}
    <g class="elux-symbol-door" opacity="0" fill="none" stroke="#e8ac62" stroke-width=".65"><rect x="109" y="${y+2}" width="3.5" height="5.4"/><path d="M109 ${y+2}l-2 1v5l2-.6"/></g>
    <text class="elux-symbol-error" opacity="0" x="110" y="${split-2}" text-anchor="middle" font-size="4" fill="#f16d63">!</text>
  </g>`;
};
const ovCat_eluxOvenView = (c) => {
  const m = ovCat_eluxOvenModel(c); if (!m) return "";
  if (m.diagnostic) return ovCat_eluxDiagnosticOvenView(c, m);
  const steel = m.finish.startsWith("stainless"), frame = m.finish === "stainless_frame", trim = m.finish === "stainless_trim" || m.finish === "stainless_top_bottom", narrowTrim = m.finish === "stainless_top_bottom";
  const matt = m.finish === "matt_black", fascia = matt ? "#252525" : "url(#ID-eluxglass)", screenW = m.panel === "touch8" ? 44 : m.panel === "touch4" ? 32 : m.panel === "excite" ? 19 : 21;
  const knobs = m.panel === "knobs" || m.panel === "explore", kfill = steel ? "url(#ID-chrome)" : "#1e2023";
  const dial = (x) => `<circle cx="${x}" cy="28" r="3.8" fill="${kfill}" stroke="#55575b" stroke-width=".5"/><path d="M${x} 24.8v1.2" stroke="#b0b0b0" stroke-width=".4"/>`;
  const logo = m.brand === "AEG" ? "AEG" : "Electrolux";
  return `<defs>${DEFS}<linearGradient id="ID-eluxglass" x2=".9" y2="1"><stop stop-color="#1c1d20"/><stop offset=".52" stop-color="#090a0c"/><stop offset=".68" stop-color="#1b1c20"/><stop offset="1" stop-color="#030405"/></linearGradient><linearGradient id="ID-eluxhandle"><stop stop-color="#27292c"/><stop offset=".45" stop-color="#525357"/><stop offset="1" stop-color="#1b1c1f"/></linearGradient></defs>
  <g class="built-in elux-oven" data-model="${c.model}" data-view="front" data-finish="${m.finish}" data-panel="${m.panel}" data-water="${m.water || 'none'}" data-handle="${m.handle}" data-upper-trim="${m.upperTrim === true}" data-cavities="1">
  <ellipse cx="60" cy="124" rx="56" ry="4" fill="url(#ID-shadow)"/><rect x="6" y="15" width="108" height="108" rx=".8" fill="${frame ? 'url(#ID-inox)' : fascia}"/>
  <rect x="${frame ? 11 : 6}" y="${trim ? 17 : 15}" width="${frame ? 98 : 108}" height="20" fill="${frame ? 'url(#ID-inox)' : fascia}"/>
  ${frame ? '<rect x="11" y="27" width="98" height="8" fill="#0e0f11"/>' : ''}${trim ? '<rect x="6" y="15" width="108" height="2" fill="url(#ID-inox)"/>' : ''}${trim && !narrowTrim ? '<rect x="6" y="34" width="108" height="2" fill="url(#ID-inox)"/>' : ''}${narrowTrim ? '<rect x="35" y="17" width="50" height="10" fill="#353537"/>' : ''}
  ${m.upperTrim ? '<rect x="6" y="35" width="108" height="1.4" fill="url(#ID-chrome)"/>' : ''}
  ${knobs ? dial(narrowTrim ? 44 : 30) + dial(narrowTrim ? 76 : 90) : ''}${m.panel === "explore" ? '<g fill="none" stroke="#8d8d90" stroke-width=".3"><path d="M23 24h3m-3 4h3m-3 4h3m8-8h3m-3 4h3m-3 4h3"/></g>' : ''}
  ${m.water === "round" ? '<circle class="elux-water" cx="101" cy="26" r="${knobs ? 4 : 4.7}" fill="#17181a" stroke="#515255" stroke-width=".45"/>' : m.water === "square" ? '<rect class="elux-water" x="91" y="18" width="13" height="14" rx=".5" fill="#17181a" stroke="#505054" stroke-width=".5"/>' : ''}
  <rect x="${60-screenW/2}" y="19.3" width="${screenW}" height="${knobs ? 9 : 11}" rx=".2" fill="#07090b"/>
  <g transform="translate(60 ${knobs ? 23.6 : 24.5}) scale(${m.panel === 'touch8' ? .59 : m.panel === 'touch4' ? .44 : .33})"><text class="lcd" x="0" y="0" text-anchor="middle" dominant-baseline="central" fill="#e2e4e8"></text></g>
  <path class="elux-cycle" d="M${60-screenW*.34} ${knobs ? 27 : 28}h${screenW*.68}" stroke="#ee614f" stroke-width=".6" opacity="0"/>
  ${knobs || m.panel === "excite" ? '<path d="M49 31h22" stroke="#777" stroke-width=".5" stroke-dasharray=".8 2.9"/>' : '<text x="15" y="25" fill="#888" font-size="2.7">AEG</text>'}
  <rect x="${frame ? 11 : 6}" y="37" width="${frame ? 98 : 108}" height="${trim ? 78 : 86}" fill="${fascia}"/>
  <rect x="17" y="44" width="86" height="3.5" rx=".6" fill="${m.handle === "silver" ? 'url(#ID-chrome)' : 'url(#ID-eluxhandle)'}"/>
  <rect x="18" y="51" width="84" height="55" rx=".7" fill="#0b0c0e" stroke="#27282c" stroke-width=".5"/>
  <g opacity=".22" fill="none" stroke="#7b7d80" stroke-width=".55"><circle cx="60" cy="77" r="13"/><circle cx="60" cy="77" r="10"/>${Array.from({length:12},(_,i)=>`<path d="M60 76q5-3 3-8" transform="rotate(${i*30} 60 77)"/>`).join('')}<path d="M22 68h76M22 87h76M22 97h76"/></g>
  <path d="M18 51h84v55H18z" fill="none" stroke="#29292a" stroke-width=".7"/><path d="M19 52h35L19 89z" fill="#fff" opacity="${matt ? .018 : .045}"/>
  ${trim ? `<rect x="6" y="${narrowTrim ? 119 : 115}" width="108" height="${narrowTrim ? 4 : 8}" fill="url(#ID-inox)"/>` : ''}<text x="60" y="${narrowTrim ? 113 : 119}" text-anchor="middle" fill="${trim && !narrowTrim ? '#1b1c1e' : '#a5a5a7'}" font-size="${m.brand === 'AEG' ? 3.8 : 2.6}" font-weight="600">${logo}</text>
  <g class="elux-symbol-door" opacity="0" fill="none" stroke="#e8ac62" stroke-width=".65"><rect x="102" y="20" width="4.5" height="5.4"/><path d="M102 20l-2 1v5l2-.6"/></g>
  <text class="elux-symbol-error" opacity="0" x="106" y="32" text-anchor="middle" font-size="4" fill="#f16d63">!</text>
  </g>`;
};

// Exact OEM satin-beige European Bespoke pair. The lower annotation is a card status cue, never a physical display.
const ovCat_SAMSUNG_BESPOKE_OVENS = Object.freeze({
  samsung_nv7b6665iaa_u2: {sku:"NV7B6665IAA/U2", w:595,h:596,dual:true},
  samsung_nq5b6753caa_u2: {sku:"NQ5B6753CAA/U2", w:595,h:456,dual:false}
});
const ovCat_samsungBespokeOven = c => Object.hasOwn(ovCat_SAMSUNG_BESPOKE_OVENS,c?.model) ? ovCat_SAMSUNG_BESPOKE_OVENS[c.model] : null;
// Exact device-picker candidates. Manual entity bindings remain authoritative. Do not use a generic oven state, power, or broad single sensor fallback.
const ovCat_samsungBespokeRules = (c,rules) => !ovCat_samsungBespokeOven(c)?rules:{...rules,
  entity:"sensor:oven_job_state!cavity|lower;sensor:oven_machine_state!cavity|lower;sensor:machine_state~upper;sensor:oven_state~upper",
  status_2:"sensor:oven_job_state_cavity_01|oven_machine_state_cavity_01|oven_job_state_lower|oven_state_lower;sensor:machine_state~lower",
  temperature:"sensor:oven_current_temperature|oven_current_cavity_temperature|oven_temperature|upperoven_display_temperature!target|setpoint|probe|lower|cavity_01;sensor@temperature:current_temperature~upper",
  temperature_2:"sensor:oven_temperature_cavity_01|oven_current_temperature_lower|oven_lower_current_temperature;sensor@temperature:current_temperature~lower",
  door:"binary_sensor@opening:door;binary_sensor@door:door",
  switch:""
};
const ovCat_samsungBespokeConfig = c => {
  const m=ovCat_samsungBespokeOven(c); if(!m)return c;
  // The model monitors appliance state. Generic device discovery must not wire a start, lock or lamp switch as power.
  return {...c,cavities:m.dual && Number(c.cavities)!==1?2:1,switch:undefined,extra_controls:[],tap_action:undefined,hold_action:undefined};
};
const ovCat_samsungBespokeOvenArt = c => {
  const m=ovCat_samsungBespokeOven(c);if(!m)return "";
  const w=108,h=w*m.h/m.w,x=6,y=17+(108-h)/2, fx=x+15,fy=y+29,fw=w-30,fh=h-44;
  const dual=m.dual&&Number(c.cavities)!==1;
  const cue=(n,cx)=> `<g class="sov-job sov-job-${n}" data-job="unavailable"><rect x="${cx-24}" y="128" width="48" height="8" rx="2" fill="#171d24"/><circle class="sov-dot" cx="${cx-19}" cy="132" r="1.6"/><text class="sov-text" x="${cx+2}" y="133.8" font-size="4" text-anchor="middle" fill="#d1d5db">—</text></g>`;
  return `<defs>${DEFS}<linearGradient id="ID-sov-beige" x2="0" y2="1"><stop stop-color="#d9d3c8"/><stop offset="1" stop-color="#c9c4ba"/></linearGradient><linearGradient id="ID-sov-glass" x2="0" y2="1"><stop stop-color="#303134"/><stop offset="1" stop-color="#111316"/></linearGradient></defs>
    <g class="samsung-bespoke-oven" data-model="${m.sku}" data-finish="satin-beige" data-view="front" data-physical-width="${m.w}" data-physical-height="${m.h}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ID-sov-beige)" stroke="#a9a59d" stroke-width=".4"/>
      <rect x="35" y="${y+3}" width="50" height="11" fill="#151719" rx=".3"/>
      <rect x="38" y="${y+5}" width="28" height="7" fill="#101315"/><circle cx="79" cy="${y+8.5}" r="2.8" fill="#181b1c" stroke="#43474a" stroke-width=".5"/>
      <path d="M7 ${y+17}h106" stroke="#282728" stroke-width="1.4"/>
      <rect x="11" y="${y+19}" width="98" height="3.1" rx=".6" fill="#1b1c1d" stroke="#494745" stroke-width=".4"/>
      <rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="url(#ID-sov-glass)" stroke="#5b5b59" stroke-width=".6"/>
      <path d="M${fx+3} ${fy+fh*.64}h${fw-6}m-${fw-6} 2h${fw-6}" stroke="#676a6e" opacity=".55" stroke-width=".6"/>
      <path d="M${fx+1} ${fy+1}h${fw-2}l-${fw*.5} ${fh*.62}z" fill="#fff" opacity=".045"/>
      <text x="60" y="${y+h-6}" font-size="2.6" fill="#77736f" font-weight="500" text-anchor="middle">SAMSUNG</text>
    </g>${dual?cue(1,33)+cue(2,87):cue(1,60)}`;
};
// Exact Haier HWO60SM2F3XH 595 mm stainless facade; on/off report is not physical heat.
const ovCat_honOvenModel=c=>["haier_hwo60sm2f3xh","hoover_hsot3161wg_wifi"].includes(c?.model);
const ovCat_honHooverOven=c=>c?.model==="hoover_hsot3161wg_wifi"?`<defs>${DEFS}<linearGradient id="ID-honovwhite"><stop stop-color="#d6d8d9"/><stop offset=".55" stop-color="#f4f5f5"/><stop offset="1" stop-color="#dedfe0"/></linearGradient><linearGradient id="ID-honovdark"><stop stop-color="#5c5e60"/><stop offset="1" stop-color="#2c2e30"/></linearGradient></defs><g class="hon-oven" data-view="front" data-model="${c.model}" data-finish="white" data-cavities="1" data-operation="unmapped"><ellipse cx="60" cy="125" rx="52" ry="3" fill="url(#ID-shadow)"/><rect x="6" y="15" width="108" height="108" rx=".4" fill="url(#ID-honovwhite)" stroke="#a0a5a7" stroke-width=".55"/><rect x="38" y="19" width="44" height="14" fill="#343739"/><g transform="translate(60 26) scale(.6)"><text class="lcd" text-anchor="middle" dominant-baseline="central" fill="#dce5e9">--</text></g><circle class="hon-oven-dial" cx="26" cy="26" r="4.15" fill="#7ba5a6" stroke="#a3a7a8" stroke-width=".4"/><circle class="hon-oven-dial" cx="94" cy="26" r="4.15" fill="#7ba5a6" stroke="#a3a7a8" stroke-width=".4"/><g fill="#7f8588">${[26,94].flatMap(x=>[0,45,90,135,180,225,270,315].map(a=>`<circle cx="${x+6*Math.cos(a*Math.PI/180)}" cy="${26+6*Math.sin(a*Math.PI/180)}" r=".35"/>`)).join("")}</g><path class="hon-oven-status" d="M40 20h8" stroke="#6fd5c8" stroke-width=".8" opacity="0"/><rect x="6" y="35" width="108" height="2" fill="#111315"/><rect x="10" y="40" width="100" height="78" fill="none" stroke="#afb1b3" stroke-width=".6"/><rect x="21" y="43" width="78" height="7" rx=".5" fill="url(#ID-inox)" stroke="#85898b" stroke-width=".4"/><rect x="21" y="52" width="78" height="52" fill="url(#ID-honovdark)"/><g fill="none" stroke="#8b8e90" stroke-width=".55" opacity=".5"><circle cx="60" cy="75" r="14"/><circle cx="60" cy="75" r="11"/><path d="M22 64h76M22 74h76M22 95h76"/></g><text x="60" y="111" text-anchor="middle" font-weight="700" font-size="3.2" fill="#60666a">Hoover</text></g>`:"";
const ovCat_honOvenView=c=>ovCat_honHooverOven(c)||(c?.model==="haier_hwo60sm2f3xh"?`<defs>${DEFS}<linearGradient id="ID-honovglass" x2=".8" y2="1"><stop stop-color="#202225"/><stop offset=".5" stop-color="#060708"/><stop offset="1" stop-color="#242629"/></linearGradient></defs><g class="hon-oven" data-model="${c.model}" data-view="front" data-finish="stainless" data-cavities="1" data-operation="unmapped"><ellipse cx="60" cy="124" rx="55" ry="4" fill="url(#ID-shadow)"/><rect x="6" y="15" width="108" height="108" fill="url(#ID-inox)" rx=".4"/><rect x="6" y="35" width="108" height="80" fill="url(#ID-honovglass)"/><rect x="33" y="15" width="54" height="17.2" rx=".4" fill="#111214"/><rect x="44" y="19" width="32" height="8.3" fill="#060709"/><g transform="translate(60 23.3) scale(.45)"><text class="lcd" text-anchor="middle" dominant-baseline="central" fill="#dce5e9">--</text></g><circle class="hon-oven-dial" cx="60" cy="30" r="4.1" fill="#24272a" stroke="#585b5d" stroke-width=".55"/><circle cx="38" cy="24" r="1" fill="none" stroke="#a5a5a5" stroke-width=".4"/><circle cx="82" cy="24" r="1" fill="none" stroke="#a5a5a5" stroke-width=".4"/><path class="hon-oven-status" d="M39 18h11" stroke="#6fd5c8" stroke-width=".8" opacity="0"/><rect x="8" y="41" width="104" height="4" rx=".25" fill="url(#ID-inox)"/><text x="60" y="44.1" text-anchor="middle" font-size="2.7" fill="#242628" font-weight="700">Haier</text><rect x="20" y="51" width="80" height="56" fill="#090b0c"/><g fill="none" stroke="#63676b" opacity=".20" stroke-width=".55"><circle cx="60" cy="78" r="14"/><circle cx="60" cy="78" r="11"/>${Array.from({length:10},(_,i)=>`<path d="M60 77q5-2 3-8" transform="rotate(${i*36} 60 78)"/>`).join("")}<path d="M22 97h76M22 69h76"/></g><path d="M20 51h39L20 100z" fill="#fff" opacity=".045"/></g>`:"");
const ovCat_honFridgeBinary=(id,e,dc)=>!id?"unmapped":!e||e.state==="unavailable"?"unavailable":domainOf(id)!=="binary_sensor"||e.attributes?.device_class!==dc?"unknown":e.state==="on"?"on":e.state==="off"?"off":"unknown";
const ovCat_honFridgeNumber=(id,e,target=false)=>{
  const domain=domainOf(id), unit=e?.attributes?.unit_of_measurement, raw=String(e?.state??"").trim();
  if(!e||(!target&&(domain!=="sensor"||e.attributes?.device_class!=="temperature"))||(target&&domain!=="number")||!["°C","°F"].includes(unit)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(Number(raw)))return null;
  return {id,value:Number(raw),unit};
};
// Exact Gaggenau UK Home Connect SKUs, each verified against its model-specific en-GB OEM specification.
// The finish is attached to the SKU, not a free colour that might never exist. Shared fronts are deliberate
// only where the specification photos have the same visible geometry.
const ovCat_GAG_MODELS = Object.fromEntries([
  ["BO420102", "oven", 400, "square", "anthracite", "right", "oven"],
  ["BO420112", "oven", 400, "square", "steel", "right", "oven"],
  ["BO421102", "oven", 400, "square", "anthracite", "left", "oven"],
  ["BO421112", "oven", 400, "square", "steel", "left", "oven"],
  ["BO450112", "oven", 400, "square", "steel", "right", "oven"],
  ["BO451112", "oven", 400, "square", "steel", "left", "oven"],
  ["BO470102", "oven", 400, "square", "anthracite", "right", "oven"],
  ["BO470112", "oven", 400, "square", "steel", "right", "oven"],
  ["BO471102", "oven", 400, "square", "anthracite", "left", "oven"],
  ["BO471112", "oven", 400, "square", "steel", "left", "oven"],
  ["BO480112", "oven", 400, "wide", "steel", "right", "oven"],
  ["BO481112", "oven", 400, "wide", "steel", "left", "oven"],
  ["BOP210102", "oven", 200, "square", "anthracite", "right", "oven"],
  ["BOP210112", "oven", 200, "square", "metallic", "right", "oven"],
  ["BOP210132", "oven", 200, "square", "silver", "right", "oven"],
  ["BOP211102", "oven", 200, "square", "anthracite", "left", "oven"],
  ["BOP211112", "oven", 200, "square", "metallic", "left", "oven"],
  ["BOP211132", "oven", 200, "square", "silver", "left", "oven"],
  ["BOP220102", "oven", 200, "square", "anthracite", "right", "oven"],
  ["BOP220112", "oven", 200, "square", "metallic", "right", "oven"],
  ["BOP220132", "oven", 200, "square", "silver", "right", "oven"],
  ["BOP221102", "oven", 200, "square", "anthracite", "left", "oven"],
  ["BOP221112", "oven", 200, "square", "metallic", "left", "oven"],
  ["BOP221132", "oven", 200, "square", "silver", "left", "oven"],
  ["BOP250102", "oven", 200, "square", "anthracite", "right", "oven"],
  ["BOP250112", "oven", 200, "square", "metallic", "right", "oven"],
  ["BOP250132", "oven", 200, "square", "silver", "right", "oven"],
  ["BOP251102", "oven", 200, "square", "anthracite", "left", "oven"],
  ["BOP251112", "oven", 200, "square", "metallic", "left", "oven"],
  ["BOP251132", "oven", 200, "square", "silver", "left", "oven"],
  ["BSP220101", "oven", 200, "compact", "anthracite", "right", "steam"],
  ["BSP220111", "oven", 200, "compact", "metallic", "right", "steam"],
  ["BSP220131", "oven", 200, "compact", "silver", "right", "steam"],
  ["BSP221101", "oven", 200, "compact", "anthracite", "left", "steam"],
  ["BSP221111", "oven", 200, "compact", "metallic", "left", "steam"],
  ["BSP221131", "oven", 200, "compact", "silver", "left", "steam"],
  ["BSP270101", "oven", 200, "compact", "anthracite", "right", "steam"],
  ["BSP270111", "oven", 200, "compact", "metallic", "right", "steam"],
  ["BSP270131", "oven", 200, "compact", "silver", "right", "steam"],
  ["BSP271101", "oven", 200, "compact", "anthracite", "left", "steam"],
  ["BSP271111", "oven", 200, "compact", "metallic", "left", "steam"],
  ["BSP271131", "oven", 200, "compact", "silver", "left", "steam"],
 ].map(([sku, kind, series, size, finish, hinge, layout]) =>
  ["gaggenau_" + sku.toLowerCase(), { sku, kind, series, size, finish, hinge, layout }]));
const ovCat_gagModel = (kind, c) => {
  const key = String(kind === "coffee_maker" ? c?.style : c?.model).toLowerCase();
  return Object.hasOwn(ovCat_GAG_MODELS, key) && ovCat_GAG_MODELS[key].kind === kind ? ovCat_GAG_MODELS[key] : null;
};
const ovCat_GAG_FIELDS = ["gaggenau_connectivity", "gaggenau_local_control", "gaggenau_door", "gaggenau_progress", "gaggenau_finish_time", "gaggenau_temperature", "gaggenau_target"];
const ovCat_gagFields = kind => ovCat_GAG_FIELDS.filter(k => k === "gaggenau_connectivity" ||
  (kind === "hob" ? k === "gaggenau_local_control" : ["gaggenau_progress", "gaggenau_finish_time"].includes(k) ||
  (["oven","dishwasher"].includes(kind) && k === "gaggenau_door") ||
  (kind === "oven" && ["gaggenau_temperature","gaggenau_target"].includes(k))));
const ovCat_gagDomains = k => ["gaggenau_connectivity","gaggenau_local_control"].includes(k) ? ["binary_sensor"] :
  k === "gaggenau_target" ? ["number","sensor"] : ["sensor"];
const ovCat_gagOptions = kind => Object.entries(ovCat_GAG_MODELS).filter(([, m]) => m.kind === kind).map(([value, m]) => ({
  value, label: "Gaggenau " + m.sku + " · " + m.series + " · " +
    ({anthracite:"Anthracite",metallic:"Metallic",silver:"Silver",steel:"Stainless steel-backed glass",steel_frame:"Stainless frame",black_glass:"Black glass",panel:"Integrated (cabinet panel)"})[m.finish] +
    (m.hinge ? " · " + m.hinge + " hinge" : kind === "hob" ? " · " + m.size + " cm" : "")
}));
const ovCat_gagConfig = (kind, c) => {
  const fields = ovCat_gagFields(kind);
  const keep = ["type","model","style","name","labels","state_labels","icons","language","entity",...fields,
    "layout","transparent","illustration_size","illustration_only","illustration_background","illustration_transparent","illustration_position","tiles_position",
    "tile_background","tile_color","tile_transparent","tile_order","tile_sort","tile_size","title_size","title_bold","title_layout",
    "text_color","label_color","show_tiles","show_state","animations","color","vertical_align","grid_options"];
  const cfg = Object.fromEntries(keep.filter(k => k in c).map(k => [k,c[k]]));
  if (kind === "hob") delete cfg.entity;
  for (const k of ["entity",...fields]) {
    const id = cfg[k];
    if (typeof id !== "string" || !ovCat_gagDomains(k).some(d=>new RegExp("^"+d+"\\.[a-z0-9_]+$").test(id))) delete cfg[k];
  }
  return cfg;
};

const ovCat_gagDefs = m => {
  const pal = ({
    anthracite: ["#11161a","#4e565d","#20272c"], metallic:["#5b6368","#c2c6c8","#737b7f"],
    silver:["#abb0b3","#f1f3f3","#b8bec1"], steel:["#70777d","#e9ecec","#9ca3a6"],
    black_glass:["#191e24","#393d43","#080d13"], steel_frame:["#191e24","#373d43","#070b12"],
    panel:["#a1a6a9","#e1e2de","#aab0b3"],
  })[m.finish];
  return `<defs>${DEFS}
  <linearGradient id="ID-gg-sur" x2="1" y2=".12"><stop stop-color="${pal[0]}"/><stop offset=".16" stop-color="${pal[1]}"/><stop offset=".67" stop-color="${pal[1]}"/><stop offset="1" stop-color="${pal[2]}"/></linearGradient>
  <linearGradient id="ID-gg-steel"><stop stop-color="#5b6268"/><stop offset=".12" stop-color="#eef0ee"/><stop offset=".45" stop-color="#a9b0b4"/><stop offset=".78" stop-color="#edf0f0"/><stop offset="1" stop-color="#60686d"/></linearGradient>
  <linearGradient id="ID-gg-glass" x2=".9" y2="1"><stop stop-color="#13171c"/><stop offset=".5" stop-color="#262d34"/><stop offset=".51" stop-color="#393f45"/><stop offset="1" stop-color="#11181c"/></linearGradient>
  <linearGradient id="ID-gg-steam" x2="1" y2=".2"><stop stop-color="#636d72"/><stop offset=".45" stop-color="#aeb6ba"/><stop offset="1" stop-color="#515c65"/></linearGradient>
  <linearGradient id="ID-gg-dark" x2="0" y2="1"><stop stop-color="#343a3f"/><stop offset="1" stop-color="#14171a"/></linearGradient>
  <radialGradient id="ID-gg-knob"><stop stop-color="#f3f5f5"/><stop offset=".7" stop-color="#b4b9bc"/><stop offset=".84" stop-color="#f0f1ef"/><stop offset="1" stop-color="#62686d"/></radialGradient>
  </defs>`;
};
const ovCat_gagPanel=(top=14)=>`<g transform="translate(0 ${top})">
  <rect x="46" y="0" width="28" height="26" rx=".3" fill="#252a2f" stroke="#5f666a" stroke-width=".65"/>
  <rect x="50" y="3.5" width="20" height="10.5" rx=".5" fill="#14191e" stroke="#515a5e" stroke-width=".5"/>
  <path d="M52 5.1h16" stroke="#6e777a" opacity=".35" stroke-width=".45"/>
  <circle cx="52" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  <circle cx="68" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  </g>`;
const ovCat_gagPortrait = m => {
  const compact = m.size === "compact", wide = m.size === "wide", w=wide ? 112 : 102, h=compact ? 78 : wide ? 100 : 104;
  const x=(120-w)/2, y=(136-h)/2, bottom=y+h, panelY=y+1, cx=60;
  const isSteam=m.layout==="steam", frame=m.series===400 && m.finish==="steel";
  const wx=frame ? x+13 : x+22, ww=120-2*wx, wy=panelY+30, wh=compact?30:53;
  const hx=m.hinge==="left"?x+w-4.2:x+4.2;
  const logo=m.finish==="anthracite"?"#90999f":"#50595e";
  return `${ovCat_gagDefs(m)}<g class="gaggenau-front" data-gg-sku="${m.sku}" data-gg-finish="${m.finish}" data-gg-hinge="${m.hinge}" data-gg-size="${m.size}">
  <ellipse cx="60" cy="${bottom+2}" rx="${w*.47}" ry="2.7" fill="#11171c" opacity=".22"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".5" fill="url(#ID-gg-sur)" stroke="#555d62" stroke-width=".7"/>
  <path d="M${x+1} ${y+1}h${w-2} M${x+1} ${bottom-1}h${w-2}" stroke="#f3f4f4" opacity=".35" stroke-width=".45"/>
  ${m.series===200?`<rect x="${x}" y="${bottom-3}" width="${w}" height="2.7" fill="#242a2d"/><path d="M${x+3} ${bottom-2}h${w-6}" stroke="#697177" stroke-width=".4" stroke-dasharray="3 2"/>`:""}
  ${ovCat_gagPanel(panelY)}
   ${frame?`<rect x="${wx}" y="${wy-1}" width="${ww}" height="${wh+2}" fill="url(#ID-gg-steel)" stroke="#737a7e" stroke-width=".6"/>`:""}
   <rect x="${frame?wx+7:wx}" y="${wy}" width="${frame?ww-14:ww}" height="${wh}" fill="${isSteam?"url(#ID-gg-steam)":"url(#ID-gg-glass)"}" stroke="#171c21" stroke-width=".6"/>
   ${!isSteam?`<circle cx="60" cy="${wy+wh*.49}" r="10.3" fill="#151a1e" stroke="#586168" stroke-width=".5" opacity=".67"/>
   ${Array.from({length:12},(_,i)=>`<path d="M60 ${wy+wh*.49-1}v-8q2.5 2.5 2.6 6.5z" fill="#626c74" opacity=".3" transform="rotate(${i*30} 60 ${wy+wh*.49})"/>`).join("")}`:""}
   ${Array.from({length:3},(_,i)=>`<path d="M${(frame?wx+9:wx+2)} ${wy+wh-6-i*4}h${(frame?ww-18:ww-4)}" stroke="#858f92" stroke-opacity=".32" stroke-width=".45"/>`).join("")}
   <path d="M${frame?wx+8:wx+1} ${wy+1}h${frame?ww-16:ww-2}" stroke="#bac4c8" stroke-opacity=".25" stroke-width=".5"/>
   ${m.series===200?`<rect x="${hx-1}" y="${wy+1}" width="2.6" height="${wh}" rx="1.2" fill="url(#ID-gg-steel)" stroke="#6e7479" stroke-width=".45"/>`:""}
  <text x="${cx}" y="${bottom-7}" font-size="2.5" font-family="Arial,sans-serif" text-anchor="middle" font-weight="600" fill="${logo}">GAGGENAU</text>
  <path class="gg-phase" d="M25 ${Math.min(137,bottom+7)}h70"/>
  </g>`;
};
/* Regional, verified Whirlpool fronts. No simulated laundry/heat, airflow,
 * flap position or physical panel readings. External cue = HA status only. */
const ovCat_WP_MODELS=Object.freeze({
 whirlpool_wos72ec0hs01:["oven","WOS72EC0HS01","Stainless steel • US","oven"],
});
const ovCat_whirlpoolModel=(kind,c)=>{
 const m=Object.prototype.hasOwnProperty.call(ovCat_WP_MODELS,c?.model)?ovCat_WP_MODELS[c.model]:null;
 return m?.[0]===kind?m:null;
};
const ovCat_whirlpoolOptions=(kind)=>Object.entries(ovCat_WP_MODELS).filter(([,m])=>m[0]===kind).map(([value,m])=>({value,label:`Whirlpool ${m[1]} (${m[2]})`}));
function ovCat_whirlpoolSvg(kind,c){
 const [,sku,region]=ovCat_whirlpoolModel(kind,c);
 const defs=`<defs>${DEFS}
 <linearGradient id="ID-wp-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#555a5d"/><stop offset=".3" stop-color="#31383b"/><stop offset=".68" stop-color="#121719"/><stop offset="1" stop-color="#090d0f"/></linearGradient>
 <linearGradient id="ID-wp-steel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#848b8d"/><stop offset=".25" stop-color="#e9eceb"/><stop offset=".5" stop-color="#a7adae"/><stop offset=".8" stop-color="#d5d9d9"/><stop offset="1" stop-color="#646c70"/></linearGradient>
 </defs>`;
 const logo=(x,y,size=3.2)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" font-weight="bold" text-anchor="middle" fill="#33383a">Whirlpool</text><path d="M${x-4} ${y+1}q-1-3 4-4t4 2q0 2-3 3" fill="none" stroke="#ac8b4e" stroke-width=".35" opacity=".75"/>`;
 const indicator=(x,y)=>`<g class="wp-indicator" transform="translate(${x} ${y})"><circle r="6.4" fill="#182229" stroke="#65777e" stroke-width=".6"/><circle r="4.5" fill="none" stroke="#a5b2b8" stroke-width="1.2" opacity=".4"/><circle class="wp-arc" r="4.5" fill="none" stroke="#67d7c7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="10 18.27" transform="rotate(-90)"/><circle class="wp-point" r="1.9" fill="#a6b5bb"/></g>`;
 const art=`<ellipse cx="60" cy="130" rx="48" ry="3" fill="url(#ID-shadow)"/>
   <rect x="9" y="16" width="102" height="107" rx="1.1" fill="url(#ID-wp-steel)" stroke="#626a6e" stroke-width=".7"/>
   <rect x="13" y="20" width="94" height="16" rx=".5" fill="url(#ID-wp-glass)" stroke="#a2abad" stroke-width=".6"/>
   <rect x="53" y="23" width="14" height="9" rx="1" fill="#1c2327" stroke="#556066" stroke-width=".65"/>
   <path d="M43 25h3m-2 4h2m27-4h3m-2 4h2" stroke="#737f84" stroke-width=".8"/>
   <rect x="13" y="41" width="94" height="62" rx="1.4" fill="url(#ID-wp-glass)" stroke="#22292d" stroke-width=".8"/>
   <path d="M14 44h92l-2 5H16z" fill="url(#ID-wp-steel)" stroke="#626b70" stroke-width=".65"/>
   <path d="M16 45h88" stroke="#e4e7e6" stroke-width=".6"/>
   <path d="M16 51h90v46H16z" fill="#101315" opacity=".35"/>
   ${logo(60,113,3.5)}<path d="M10 120h100v3H10z" fill="#282e30"/>${indicator(114,9)}`;
 return `${defs}<g class="whirlpool-native" data-model="${c.model}" aria-label="Whirlpool ${sku} ${region}">${art}</g>`;
}

const categoryOvenLegacy=c=>c?.model==="bosch_hbg7741b1b"&&!c.entity&&!c.device;
const categoryOvenModel=c=>reportedOvenModel(c?.model)||!categoryOvenLegacy(c)&&!!(Object.hasOwn(ovCat_BOSCH_OVENS,c?.model)||c?.model===ovCat_BOSCH_DOUBLE_MODEL||Object.hasOwn(ovCat_SIEMENS_OVENS,c?.model)||ovCat_eluxOvenModel(c)||ovCat_samsungBespokeOven(c)||ovCat_honOvenModel(c)||ovCat_gagModel("oven",c)||ovCat_whirlpoolModel("oven",c));
const categoryOvenConfig=c=>{
 if(!categoryOvenModel(c))return c;
 if(reportedOvenModel(c.model)){
   const fields=["type","entity","model","name","temperature","progress","door","online","show_door_alert",
     "language","labels","layout","animations","transparent","illustration_size","illustration_only",
     "illustration_background","illustration_position","title_layout","title_size","show_state","show_tiles","grid_options"];
   c=Object.fromEntries(fields.filter(k=>Object.hasOwn(c,k)).map(k=>[k,c[k]]));
 }
 let n=ovCat_samsungBespokeOven(c)?ovCat_samsungBespokeConfig(c):ovCat_gagModel("oven",c)?ovCat_gagConfig("oven",c):{...c};
 // This category is read-only. Retain manually bound switch only as status.
 if(!["bosch_hbg7741b1b","siemens_hb776g1b1b"].includes(c?.model)){n.view="front";n.cavities=c.model===ovCat_BOSCH_DOUBLE_MODEL?2:Object.hasOwn(ovCat_SIEMENS_OVENS,c.model)&&Number(c.cavities)===2?2:ovCat_samsungBespokeOven(c)?.dual&&Number(c.cavities)!==1?2:1;}
 n.extra_tiles=Array.isArray(n.extra_tiles)?n.extra_tiles.map(t=>typeof t==="string"?{entity:t,dropdown:false}:{...t,dropdown:false}):n.extra_tiles;
 n.tap_action={action:"none"};n.hold_action={action:"none"};n.double_tap_action={action:"none"};n.extra_controls=[];n.last_cycle=false;n.estimate=false;
 return n;
};
const categoryOvenBase=SVG.oven;
SVG.oven=c=>categoryOvenLegacy(c)?categoryOvenBase(c):["bosch_hbg7741b1b","siemens_hb776g1b1b"].includes(c?.model)&&(c.view==="side"||Number(c.cavities)===2)?categoryOvenBase(c):c?.model===ovCat_BOSCH_DOUBLE_MODEL?ovCat_boschDoubleFront():Object.hasOwn(ovCat_BOSCH_OVENS,c?.model)?ovCat_boschOvenFront(c.model):ovCat_siemensOvenModel(c)?ovCat_siemensOvenFront(c.model):ovCat_eluxOvenView(c)||ovCat_honOvenView(c)||ovCat_samsungBespokeOvenArt(c)||(ovCat_gagModel("oven",c)?ovCat_gagPortrait(ovCat_gagModel("oven",c)):ovCat_whirlpoolModel("oven",c)?ovCat_whirlpoolSvg("oven",c):categoryOvenBase(c));
