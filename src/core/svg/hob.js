// Front-facing cooking surface (orthographic top view, appropriate for a
// horizontal appliance). All exact model zones and ventilation are derived
// from OEM top photographs; no visible pots or glowing induction coils.
const BOSCH_HOBS = Object.freeze({
  bosch_piv831hb1e:['PIV831HB1E',802,522,'five-round',false,false],
  bosch_pix631hc1e:['PIX631HC1E',592,522,'left-flex',false,false],
  bosch_pvq731h26e:['PVQ731H26E',710,522,'vent',false,false],
  bosch_pvq81ah26e:['PVQ81AH26E',802,522,'vent',true,false],
  bosch_pxv831hc1e:['PXV831HC1E',802,522,'right-flex',false,false],
  bosch_pxx875d67e:['PXX875D67E',816,527,'vent',false,true],
});
const hobTop = model => {
  const [sku,width,depth,profile,matte,frame]=BOSCH_HOBS[model]||['Generic hob',600,520,'generic',false,false];
  const w=108,h=w*depth/width,x=(120-w)/2,y=(140-h)/2,controls=y+h-10;
  const left=x+w*.23,right=x+w*.77,center=x+w*.5,fy=y+h*.62,ry=y+h*.27;
  const five=profile==='five-round'||profile==='right-flex', vent=profile==='vent';
  const flexLeft=profile==='left-flex'||vent,flexRight=profile==='right-flex'||vent;
  const zone=(n,cx,cy,r,flex=false)=>`<g class="zone z${n}" data-zone="${n}">${flex?`<rect x="${cx-r}" y="${cy-r*.72}" width="${r*2}" height="${r*1.44}" rx="1" fill="none" stroke="#6e7174" stroke-opacity=".63" stroke-width=".48"/><path d="M${cx-r+3} ${cy}H${cx+r-3}" stroke="#484b50" stroke-width=".4" stroke-dasharray="1.4 2"/>`:`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#686b6f" stroke-opacity=".67" stroke-width=".55"/>`}<circle class="bh-ind" cx="${cx}" cy="${cy}" r="${r-2.1}" fill="none" stroke="#ecac6f" stroke-width="1.25"/></g>`;
  const sideR=five?10:vent?14:Math.min(18,w*.16),bigR=16.8;
  return `<defs>${DEFS}<linearGradient id="ID-bh-surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${matte?'#202226':'#191a1d'}"/><stop offset=".5" stop-color="${matte?'#313338':'#232529'}"/><stop offset="1" stop-color="#101114"/></linearGradient></defs>
  <g class="hob-top${BOSCH_HOBS[model]?' bosch-hob':''}" data-model="${model||'generic'}" data-view="top" data-profile="${profile}" role="img" aria-label="${sku} front-on cooking surface">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="${frame?'#9a9da2':'#25272b'}" stroke="#45474c" stroke-width=".5"/>
  <rect x="${x+(frame?1.5:.6)}" y="${y+(frame?1.5:.6)}" width="${w-(frame?3:1.2)}" height="${h-(frame?3:1.2)}" rx=".3" fill="url(#ID-bh-surface)"/>
  ${zone(1,left,fy,sideR,flexLeft)}${zone(2,right,fy,sideR,flexRight)}${zone(3,left,ry,sideR,flexLeft)}${zone(4,right,ry,sideR,flexRight)}${five?zone(5,center,y+h*.46,bigR):''}
  ${vent?`<g class="bh-extractor" aria-label="Static central extractor grille"><rect x="${center-4.5}" y="${y+7}" width="9" height="${h-23}" rx="1.2" fill="#090a0b" stroke="#474a4d" stroke-width=".7"/>${Array.from({length:7},(_,i)=>`<path d="M${center-3} ${y+10+i*(h-29)/6}H${center+3}" stroke="#3c3f44" stroke-width=".8"/>`).join('')}<path d="M${center} ${y+9}V${y+h-18}" stroke="#5b5e61" stroke-width=".65"/></g>`:''}
  <g text-anchor="middle">${[1,2,3,4,...(five?[5]:[])].map((n,i)=>`<text class="zd zd${n}" x="${center+(i-(five?2:1.5))*9}" y="${controls+4}" style="font-size:3.2px">—</text>`).join('')}</g>
  <path d="M${center-16} ${controls+6}H${center+16}" stroke="#3c3d40" stroke-width=".5" stroke-dasharray="1.5 1.2"/><text x="${120-x-9}" y="${y+h-3.5}" font-size="2.2" font-weight="bold" fill="#a3a5a7" text-anchor="middle">${BOSCH_HOBS[model]?'BOSCH':''}</text>
  </g>`;
};
SVG.hob = (c) => Object.hasOwn(BOSCH_HOBS,c?.model)||c?.view==="top" ? hobTop(c.model) : `
<defs>${DEFS}
<clipPath id="ID-all"><rect x="0" y="0" width="120" height="140" rx="12"/></clipPath>
<linearGradient id="ID-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2d31"/><stop offset="1" stop-color="#0d0e10"/></linearGradient>
<linearGradient id="ID-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c4a3"/><stop offset="1" stop-color="#b89a73"/></linearGradient>
<radialGradient id="ID-hot"><stop offset="0" stop-color="#ffb347"/><stop offset=".45" stop-color="#ff4a1f"/><stop offset="1" stop-color="#8a1205" stop-opacity=".25"/></radialGradient>
<linearGradient id="ID-pot" x1="0" x2="1"><stop offset="0" stop-color="#8d959e"/><stop offset=".3" stop-color="#f1f3f5"/><stop offset=".6" stop-color="#c3c9cf"/><stop offset="1" stop-color="#7d858e"/></linearGradient></defs>
<ellipse cx="60" cy="125" rx="50" ry="4" fill="url(#ID-shadow)"/>
<g transform="translate(-9 -24) scale(1.15)">
<path d="M12 122L108 122L97 60L23 60Z" fill="#8d959e"/>
<path d="M14 120L106 120L96 62L24 62Z" fill="url(#ID-glass)"/>
<g class="zone z1">
  <ellipse cx="40" cy="99" rx="18" ry="9.7" fill="none" stroke="#5a6068" stroke-width=".5"/>
  <ellipse class="zglow" cx="40" cy="99" rx="16" ry="8.5" fill="url(#ID-hot)"/>
  <g class="coil" fill="none" stroke="#ff5a1f" stroke-width=".7">
    <ellipse cx="40" cy="99" rx="13.1" ry="7.0"/><ellipse cx="40" cy="99" rx="9.3" ry="4.9"/><ellipse cx="40" cy="99" rx="5.4" ry="2.9"/></g>
  <ellipse cx="40" cy="99" rx="16" ry="8.5" fill="none" stroke="#7d848c" stroke-width=".7" stroke-dasharray="2 1.4"/>
</g><g class="zone z2">
  <ellipse cx="82" cy="99" rx="14" ry="7.7" fill="none" stroke="#5a6068" stroke-width=".5"/>
  <ellipse class="zglow" cx="82" cy="99" rx="12" ry="6.5" fill="url(#ID-hot)"/>
  <g class="coil" fill="none" stroke="#ff5a1f" stroke-width=".7">
    <ellipse cx="82" cy="99" rx="9.8" ry="5.3"/><ellipse cx="82" cy="99" rx="7.0" ry="3.8"/><ellipse cx="82" cy="99" rx="4.1" ry="2.2"/></g>
  <ellipse cx="82" cy="99" rx="12" ry="6.5" fill="none" stroke="#7d848c" stroke-width=".7" stroke-dasharray="2 1.4"/>
</g><g class="zone z3">
  <ellipse cx="44" cy="73" rx="13" ry="6.4" fill="none" stroke="#5a6068" stroke-width=".5"/>
  <ellipse class="zglow" cx="44" cy="73" rx="11" ry="5.2" fill="url(#ID-hot)"/>
  <g class="coil" fill="none" stroke="#ff5a1f" stroke-width=".7">
    <ellipse cx="44" cy="73" rx="9.0" ry="4.3"/><ellipse cx="44" cy="73" rx="6.4" ry="3.0"/><ellipse cx="44" cy="73" rx="3.7" ry="1.8"/></g>
  <ellipse cx="44" cy="73" rx="11" ry="5.2" fill="none" stroke="#7d848c" stroke-width=".7" stroke-dasharray="2 1.4"/>
</g><g class="zone z4">
  <ellipse cx="78" cy="73" rx="16" ry="7.7" fill="none" stroke="#5a6068" stroke-width=".5"/>
  <ellipse class="zglow" cx="78" cy="73" rx="14" ry="6.5" fill="url(#ID-hot)"/>
  <g class="coil" fill="none" stroke="#ff5a1f" stroke-width=".7">
    <ellipse cx="78" cy="73" rx="11.5" ry="5.3"/><ellipse cx="78" cy="73" rx="8.1" ry="3.8"/><ellipse cx="78" cy="73" rx="4.8" ry="2.2"/></g>
  <ellipse cx="78" cy="73" rx="14" ry="6.5" fill="none" stroke="#7d848c" stroke-width=".7" stroke-dasharray="2 1.4"/>
</g>
<path d="M30 63L58 63L22 118L16 118Z" fill="#fff" opacity=".05"/>
<path d="M18 109H102" stroke="#3b4047" stroke-width=".5"/>
<g class="digits">
  <text class="zd zd1" x="28" y="116.5" text-anchor="middle">0</text>
  <text class="zd zd3" x="44" y="116.5" text-anchor="middle">0</text>
  <text class="zd zd4" x="76" y="116.5" text-anchor="middle">0</text>
  <text class="zd zd2" x="92" y="116.5" text-anchor="middle">0</text>
</g>
<circle cx="60" cy="114.5" r="2.4" fill="none" stroke="#5a6068" stroke-width=".6"/><path d="M60 112.6v1.6" stroke="#5a6068" stroke-width=".6"/>
<path d="M51 114.5h3M66 114.5h3M67.5 113v3" stroke="#5a6068" stroke-width=".6"/>
<g class="pan">
  <path d="M90 66L104 52" stroke="#2b2f34" stroke-width="2.6" stroke-linecap="round"/>
  <ellipse cx="78" cy="71" rx="13" ry="6.2" fill="#2b2f34"/>
  <ellipse cx="78" cy="70" rx="11.5" ry="5.2" fill="#3b4047"/>
  <ellipse cx="76" cy="70" rx="5" ry="2.6" fill="#ffffff"/><ellipse cx="76.5" cy="69.8" rx="2" ry="1.2" fill="#f2b632"/>
  <g class="sizzle"><path d="M68 64l-1-3M74 62l0-3M84 62l1-3M89 65l2-2"/></g>
</g>
<g class="pot">
  <path d="M24 86l-10-2" stroke="#2b2f34" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M25 80V96Q25 101 40 101Q55 101 55 96V80Z" fill="url(#ID-pot)" stroke="#6f7781" stroke-width=".5"/>
  <ellipse cx="40" cy="96.5" rx="15" ry="4.5" fill="none" stroke="#6f7781" stroke-width=".4" opacity=".6"/>
  <g class="lid"><ellipse cx="40" cy="80" rx="15.5" ry="4.6" fill="#d7dce1" stroke="#7d858e" stroke-width=".6"/>
  <ellipse cx="40" cy="79.4" rx="11" ry="3" fill="#eef1f4"/>
  <rect x="37.5" y="75" width="5" height="3.4" rx="1.4" fill="#2b2f34"/></g>
  <g class="steam-pot"><path d="M34 72q-3-5 0-10t0-10"/><path d="M41 70q-3-5 0-10t0-10"/><path d="M48 72q-3-5 0-10t0-10"/></g>
</g></g>`;
