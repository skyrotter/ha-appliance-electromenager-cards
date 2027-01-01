// Straight-on extractor fronts, OEM widths / fascia. Hidden rotor is not
// shown; the external state pulse and actual functional-light strip are symbolic.
const BOSCH_HOODS=Object.freeze({bosch_dbb67dp60b:['DBB67DP60B',598,'built','Matt black'],bosch_dbb97dp60b:['DBB97DP60B',898,'built','Matt black'],bosch_dwb67dn60b:['DWB67DN60B',598,'chimney','Matt black'],bosch_dwb97dn60b:['DWB97DN60B',898,'chimney','Matt black'],bosch_dwk67pn61b:['DWK67PN61B',590,'angled','Black'],bosch_dwk87pn61b:['DWK87PN61B',790,'angled','Black'],bosch_dwk91lt60b:['DWK91LT60B',890,'angled-tall','Black']});
function hoodFront(model){
 const [sku,width,shape,finish]=BOSCH_HOODS[model]||['Generic hood',600,'chimney','Generic finish'];const w=width>=850?112:width>=750?100:83,x=60-w/2,m=shape==='built'||shape==='chimney',base=shape==='built'?79:shape==='chimney'?91:106,bodyH=shape==='built'?10:shape==='chimney'?9:shape==='angled-tall'?53:40,top=base-bodyH;
 const chimneyW=shape==='built'?w*.62:width>=850?36:33,chimneyTop=shape==='built'?35:18;
 return `<defs>${DEFS}<linearGradient id="ID-bh-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#16181b"/><stop offset=".45" stop-color="#37383b"/><stop offset="1" stop-color="#111316"/></linearGradient><linearGradient id="ID-bh-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#15171a"/><stop offset=".52" stop-color="#303237"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="ID-bh-light" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff0b8" stop-opacity=".48"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></linearGradient></defs>
 <g class="hood-front${BOSCH_HOODS[model]?' bosch-hood':''}" data-model="${model||'generic'}" data-view="front" data-shape="${shape}" role="img" aria-label="${sku} straight-on front">
 <rect x="${60-chimneyW/2}" y="${chimneyTop}" width="${chimneyW}" height="${top-chimneyTop+5}" rx=".4" fill="url(#ID-bh-body)" stroke="#424348" stroke-width=".5"/><path d="M${60-chimneyW/2+2} ${chimneyTop+9}H${60+chimneyW/2-2}" stroke="#25272b" stroke-width=".48"/>
 ${m?`<rect x="${x}" y="${top}" width="${w}" height="${bodyH}" rx=".65" fill="url(#ID-bh-body)" stroke="#4b4e53" stroke-width=".6"/><path d="M${x+1} ${base-2}H${x+w-1}" stroke="#1a1b1e" stroke-width="1.6"/>`:`<rect x="${x}" y="${top}" width="${w}" height="${bodyH-4}" rx="1" fill="url(#ID-bh-glass)" stroke="#55575c" stroke-width=".6"/><path d="M${x+3} ${top+2}H${x+w-3}" stroke="#85868a" stroke-opacity=".25" stroke-width=".55"/><rect x="${x+w*.095}" y="${base-6}" width="${w*.81}" height="5" rx="1" fill="#111316" stroke="#505359" stroke-width=".4"/>`}
 <g fill="#787a81">${[0,1,2,3].map(i=>`<circle cx="${55+i*3.8}" cy="${m?base-5:top+bodyH*.42}" r=".5"/>`).join('')}</g><text class="bh-setting" x="${m?40:60}" y="${m?base-4:top+bodyH*.42+1}" text-anchor="middle" font-size="2.8" fill="#9fb5c2">--</text>
 <text x="${x+w-8}" y="${m?base-3:top+bodyH*.42+1}" font-size="2" font-weight="bold" fill="#888b8f" text-anchor="middle">${BOSCH_HOODS[model]?'BOSCH':''}</text>
 <g class="bh-light"><rect x="${x+w*.20}" y="${base}" width="${w*.13}" height="2" rx=".7" fill="#fff2c8"/><rect x="${x+w*.67}" y="${base}" width="${w*.13}" height="2" rx=".7" fill="#fff2c8"/><path d="M${x+w*.20} ${base+1}l-7 18h${w*.13+14}l-7-18zM${x+w*.67} ${base+1}l-7 18h${w*.13+14}l-7-18z" fill="url(#ID-bh-light)"/></g>
 <g class="bh-extract" aria-hidden="true"><path d="M${centerX(w,0)} ${base+13}v-9m8 9v-9m-16 9v-9" fill="none" stroke="#8abde1" stroke-width="1.1" stroke-dasharray="2 2" stroke-linecap="round"/></g>
 </g>`;
}
const centerX=(w,ofs)=>60+ofs;
SVG.range_hood = (c) => Object.hasOwn(BOSCH_HOODS,c?.model)||c?.view==="front"?hoodFront(c.model):`
<defs>${DEFS}
<linearGradient id="ID-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4c9" stop-opacity=".55"/><stop offset="1" stop-color="#fff4c9" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3138"/><stop offset="1" stop-color="#0d1013"/></linearGradient></defs>
<ellipse cx="60" cy="133" rx="52" ry="4" fill="url(#ID-shadow)"/>
<g class="hd-beam"><path d="M24 80l-12 40h32z" fill="url(#ID-beam)"/><path d="M96 80l-12 40h32z" fill="url(#ID-beam)"/></g>
<g class="hd-air"><path d="M38 118q-4-18 10-36"/><path d="M60 116v-34"/><path d="M82 118q4-18-10-36"/><path d="M28 112q2-16 18-30"/><path d="M92 112q-2-16-18-30"/></g>
<g class="hd-steam"><path d="M54 96q-3-5 0-9t0-9"/><path d="M60 95q-3-5 0-9t0-9"/><path d="M66 96q-3-5 0-9t0-9"/></g>
<rect x="46" y="4" width="28" height="46" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".6"/>
<path d="M48 4v46" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/>
<path d="M50 40h20M50 43h20M50 46h20" stroke="#6f7780" stroke-width=".7"/>
<path d="M16 50h88l10 20h-108z" fill="url(#ID-inox)" stroke="#7d858e" stroke-width=".6"/>
<path d="M20 52h40l-6 16h-44z" fill="#fff" opacity=".18"/>
<rect x="6" y="70" width="108" height="8" rx="1.5" fill="url(#ID-chrome)" stroke="#6f7780" stroke-width=".5"/>
<circle cx="60" cy="60" r="7.5" fill="#22272d" stroke="#6f7780" stroke-width=".6"/>
<g class="hd-fan"><path d="M60 60l0-6.2M60 60l5.4 3.1M60 60l-5.4 3.1" stroke="#a9b1ba" stroke-width="2.4" stroke-linecap="round"/></g>
<circle cx="60" cy="60" r="1.6" fill="#d7dce1"/>
<circle cx="60" cy="60" r="7.5" fill="url(#ID-holes)" opacity=".6"/>
<circle class="hd-led s1" cx="86" cy="74" r="1.4"/><circle class="hd-led s2" cx="93" cy="74" r="1.4"/><circle class="hd-led s3" cx="100" cy="74" r="1.4"/>
<circle class="hd-led lt" cx="20" cy="74" r="1.4"/>
<path d="M17 74h-3M27 74h-3" stroke="#59616b" stroke-width=".8"/>
<rect x="9" y="78" width="102" height="3" rx="1" fill="#2a2f35"/><rect x="12" y="78" width="96" height="3" fill="url(#ID-mesh)"/>
<rect class="hd-lamp" x="20" y="79.6" width="8" height="1.8" rx=".9"/><rect class="hd-lamp" x="92" y="79.6" width="8" height="1.8" rx=".9"/>
<path d="M45 98h30v16q0 4-4 4h-22q-4 0-4-4z" fill="url(#ID-inox)" stroke="#7d858e" stroke-width=".6"/>
<rect x="44" y="96" width="32" height="3" rx="1.5" fill="url(#ID-chrome)"/><rect x="57" y="93.5" width="6" height="3" rx="1.2" fill="#2a2f35"/>
<path d="M45 102h-5M75 102h5" stroke="#2a2f35" stroke-width="2.2" stroke-linecap="round"/>
<rect x="10" y="118" width="100" height="7" rx="1.5" fill="url(#ID-glass)" stroke="#05070a" stroke-width=".5"/>
<ellipse class="hd-zone" cx="60" cy="119.5" rx="17" ry="1.3"/>
<ellipse cx="88" cy="121" rx="10" ry="1.2" fill="none" stroke="#3a424b" stroke-width=".6"/>`;
