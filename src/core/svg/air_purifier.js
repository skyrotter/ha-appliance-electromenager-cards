/* purificateur d'air colonne (type IKEA FÖRNUFTIG) : façade textile, grille de sortie en haut, bouton rotatif 0-1-2-3 */
SVG.air_purifier = () => `
<defs>${DEFS}
<linearGradient id="ID-apbody" x1="0" x2="1"><stop offset="0" stop-color="#d9dee3"/><stop offset=".45" stop-color="#f7f8f9"/><stop offset="1" stop-color="#c3cad1"/></linearGradient>
<linearGradient id="ID-apfab" x1="0" x2="1"><stop offset="0" stop-color="#4a5159"/><stop offset=".5" stop-color="#5d656e"/><stop offset="1" stop-color="#434a52"/></linearGradient>
<pattern id="ID-apweave" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 1.2h2.4M1.2 0v2.4" stroke="#fff" stroke-opacity=".07" stroke-width=".5"/></pattern>
<radialGradient id="ID-apknob" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#d4d9de"/><stop offset="1" stop-color="#9aa3ac"/></radialGradient>
<clipPath id="ID-apfront"><rect x="37" y="34" width="46" height="86" rx="3"/></clipPath></defs>
<ellipse cx="60" cy="133" rx="34" ry="3.5" fill="url(#ID-shadow)"/>
<g class="ap-out" fill="none" stroke-linecap="round"><path d="M44 12q-3-5 0-10"/><path d="M53 12q3-5 0-10"/><path d="M67 12q-3-5 0-10"/><path d="M76 12q3-5 0-10"/></g>
<g class="ap-dust"><circle cx="10" cy="50" r="1.3"/><circle cx="16" cy="72" r="1.1"/><circle cx="8" cy="92" r="1.4"/><circle cx="18" cy="108" r="1"/><circle cx="12" cy="62" r=".9"/><circle cx="14" cy="84" r="1.2"/></g>
<rect x="32" y="14" width="56" height="114" rx="6" fill="url(#ID-apbody)" stroke="#9aa3ac" stroke-width=".6"/>
<rect x="35" y="16.5" width="50" height="9" rx="2" fill="#d1d7dc"/>
<g stroke="#69727c" stroke-width="1" stroke-linecap="round"><path d="M38 19h44M38 21h44M38 23h44"/></g>
<rect x="37" y="34" width="46" height="86" rx="3" fill="url(#ID-apfab)"/>
<rect x="37" y="34" width="46" height="86" rx="3" fill="url(#ID-apweave)"/>
<g clip-path="url(#ID-apfront)"><g class="ap-flow" fill="none" stroke-linecap="round">
  <path d="M42 112q6 -24 0 -48t0 -26"/><path d="M52 116q-6 -26 0 -52t0 -26"/><path d="M68 116q6 -26 0 -52t0 -26"/><path d="M78 112q-6 -24 0 -48t0 -26"/></g></g>
<path d="M39 37v80" stroke="#fff" stroke-opacity=".12" stroke-width="1.2"/>
<circle cx="74" cy="30" r="5" fill="#b8c0c7"/>
<g class="ap-knob"><circle cx="74" cy="30" r="4.2" fill="url(#ID-apknob)" stroke="#8b949d" stroke-width=".4"/>
  <path d="M74 30v-3.4" stroke="#3a424b" stroke-width="1.1" stroke-linecap="round"/></g>
<g class="ap-ticks" fill="#6c757e"><circle cx="68.8" cy="32" r=".55"/><circle cx="69.6" cy="27" r=".55"/><circle cx="74" cy="24.4" r=".55"/><circle cx="78.4" cy="27" r=".55"/></g>
${lcd(45, 102, 30, 11)}
<rect x="34" y="124" width="52" height="5" rx="2" fill="#3a3f45"/>`;

const CC_PURIFIERS = {
  switchbot_air_purifier: ['SwitchBot Air Purifier', ''],
  switchbot_air_purifier_table_white: ['SwitchBot Air Purifier Table White', '#f5f6f7'],
  switchbot_air_purifier_table_walnut: ['SwitchBot Air Purifier Table Walnut', '#594139'],
  switchbot_air_purifier_table_wood: ['SwitchBot Air Purifier Table Natural Wood', '#cba778'],
};
const ccPurifierOriginal = SVG.air_purifier;
SVG.air_purifier = c => {
  const model = c && CC_PURIFIERS[c.model]; if (!model || !Object.hasOwn(CC_PURIFIERS,c.model)) return ccPurifierOriginal(c);
  const [label, table] = model, wood = !!table, walnut = table === '#594139', timber = walnut || table === '#cba778';
  // Project the inlet ribs around a cylinder. Their spacing contracts at each edge.
  const ribs = Array.from({length: 35}, (_, i) => {
    const a = (i - 17) * Math.PI / 36;
    const z = Math.cos(a), x = 60 + 29 * Math.sin(a);
    return `<path d="M${x} ${49+z*6}v73" stroke-width="${.35+z*1.42}" stroke="${walnut?'url(#ID-ap-case)':timber?'#bd946b':'url(#ID-ap-rib)'}"/>`;
  }).join('');
  const vanes = Array.from({length: 22}, (_, i) => `<path d="M-8 0Q-14-4-23 0" transform="rotate(${i*360/22})"/>`).join('');
  const grain = wood ? Array.from({length: 16}, (_,i) => {
    const y = 4+i*1.3;
    return `<path d="M2 ${y}q30-3 48-1t68-2" stroke="${walnut?(i%3?'#24140d':'#c0a48d'):i%3?'#915327':'#fff4cf'}" stroke-width="${.24+.12*(i%4)}"/>`;
  }).join('') : '';
  return `<defs>${DEFS}
    <pattern id="ID-oak" width="3.8" height="32" patternUnits="userSpaceOnUse">
      <path d="M.5 0Q1 18 .5 32M2 0L2.3 22M3 11V32" stroke="#693814" opacity=".22" stroke-width=".3" fill="none"/>
    </pattern>
    <linearGradient id="ID-ap-case" gradientUnits="userSpaceOnUse" x1="31" x2="89">
      ${walnut?`<stop stop-color="#392720"/><stop offset=".22" stop-color="#856d60"/><stop offset=".39" stop-color="#59463e"/><stop offset=".88" stop-color="#241916"/><stop offset="1" stop-color="#50382e"/>`:timber?`<stop stop-color="#8b6442"/><stop offset=".12" stop-color="#c3966b"/><stop offset=".27" stop-color="#e5c298"/><stop offset=".55" stop-color="#b68b62"/><stop offset=".87" stop-color="#876044"/><stop offset="1" stop-color="#ac8561"/>`: `
      <stop stop-color="#c0c6cb"/><stop offset=".08" stop-color="#e6eaee"/><stop offset=".25" stop-color="#fff"/>
      <stop offset=".5" stop-color="#f7f8fa"/><stop offset=".89" stop-color="#b8bdc2"/><stop offset="1" stop-color="#dadfe3"/>`}
    </linearGradient>
    <linearGradient id="ID-ap-intake"><stop stop-color="#b0b6bd"/><stop offset=".2" stop-color="#9ea4a9"/><stop offset=".7" stop-color="#49494a"/><stop offset="1" stop-color="#a9afb3"/></linearGradient>
    <linearGradient id="ID-ap-rib" gradientUnits="userSpaceOnUse" x1="0" y1="47" x2="0" y2="127"><stop stop-color="#fafafa"/><stop offset=".65" stop-color="#eef0f2"/><stop offset="1" stop-color="#cbd0d5"/></linearGradient>
    <linearGradient id="ID-ap-lid" x2=".92" y2=".38">
      <stop stop-color="${walnut?'#50392f':wood?'#fbd198':'#eeeef1'}"/><stop offset=".42" stop-color="${walnut?'#8b7162':wood?'#f9dcaf':'#fff'}"/><stop offset="1" stop-color="${walnut?'#38241b':wood?'#c08e60':'#d3d8dc'}"/>
    </linearGradient>
    <clipPath id="ID-ap-board"><ellipse cx="60" cy="13" rx="52" ry="10.8"/></clipPath>
    <clipPath id="ID-ap-screen"><path d="M31 49Q60 61 89 49V121Q60 134 31 121Z"/></clipPath>
    <filter id="ID-ap-diffuse" x="-40%" y="-65%" width="180%" height="230%"><feGaussianBlur stdDeviation="2.3"/></filter>
  </defs>
  <g class="sb-purifier sb-detail" role="img" data-model="${c.model}" data-view="angled" aria-label="${label}">
    <ellipse cx="61" cy="132" rx="42" ry="6" fill="url(#ID-shadow)"/>
    <path d="M31 28H89V124C89 135 31 135 31 124Z" fill="url(#ID-ap-case)" stroke="#aeb7bf" stroke-width=".45"/>
    <path d="M31 124C31 134 89 134 89 124" stroke="#9fa5aa" stroke-width=".6" fill="none"/>
    <g clip-path="url(#ID-ap-screen)">
      <path d="M30 48h60v83H30z" fill="${walnut?'#100d0e':timber?'#362219':'url(#ID-ap-intake)'}"/>
      <path d="M30 48h60v11Q60 71 30 59ZM30 129h60v-14Q60 127 30 115Z" fill="url(#ID-ap-case)"/>
      <g stroke="#d2d6da" stroke-width=".6" fill="none"><path d="M30 73Q60 84 90 73M30 87Q60 98 90 87M30 101Q60 112 90 101"/></g>
      ${ribs}
      <path d="M30 48h60v83H30z" fill="url(#ID-ap-case)" opacity=".11"/>
    </g>
    ${timber?'<path d="M31 28H89V124C89 135 31 135 31 124Z" fill="url(#ID-oak)"/>':''}
    <path d="M32 127Q60 137 88 127" stroke="#fff" fill="none" stroke-width=".6"/>
    <path d="M34 32V120" stroke="white" stroke-width="2" opacity=".18"/>
    <text x="60" y="43" fill="#b3b5b6" font-size="3.4" font-family="sans-serif" text-anchor="middle">SwitchBot</text>
    <ellipse cx="60" cy="28" rx="29" ry="7" fill="#e9edf0" stroke="#c7cccf" stroke-width=".45"/>
    <g transform="translate(60 28) scale(1 .26)">
      <circle r="25" fill="#8d979c"/><g fill="none" stroke="${walnut?'#b8824e':'#edf0f2'}" stroke-width="2.1">${vanes}</g>
    </g>
    <path d="M31 13Q43 31 60 26T89 13Z" fill="url(#ID-ap-case)"/>
    <ellipse class="cc-ap-light" cx="60" cy="24" rx="27" ry="7" filter="url(#ID-ap-diffuse)"/>
    <path class="cc-ap-light" d="M34 18Q60 25 86 18Q60 40 34 18Z"/>
    ${table ? `<path d="M8 13A52 10.8 0 0 0 112 13v3A52 10.8 0 0 1 8 16Z" fill="${walnut?'#33211b':wood?'#b28256':'#bfc4ca'}"/>
    <ellipse cx="60" cy="13" rx="52" ry="10.8" fill="url(#ID-ap-lid)" stroke="#b2906c" stroke-width=".6"/>
    <g clip-path="url(#ID-ap-board)" fill="none" opacity=".48" transform="rotate(-2 60 13)">${grain}</g>
    <ellipse cx="85" cy="11" rx="11" ry="2.6" fill="none" stroke="#67543e" stroke-opacity=".35" stroke-width=".38"/>`
    : '<ellipse cx="60" cy="13" rx="29" ry="5" fill="url(#ID-ap-case)"/><ellipse cx="60" cy="11" rx="29" ry="5" fill="url(#ID-ap-lid)" stroke="#c5cacf" stroke-width=".45"/><ellipse cx="60" cy="10" rx="27" ry="4.2" fill="#fbfbfc" opacity=".55"/>'}
    <g class="ap-dust" opacity=".35">${[61,72,84,95,109].map((y,i)=>`<circle cx="${7+i%3*5}" cy="${y}" r="1.2"/>`).join('')}</g>
    <g class="ap-flow" fill="none"><path d="M14 70q7-7 20-5"/><path d="M10 101q11-10 24-11"/><path d="M111 80q-14-8-25-8"/><path d="M106 112q-7-10-20-12"/></g>
    <g class="ap-out" fill="none"><path d="M36 27Q20 23 9 33"/><path d="M43 31Q22 30 15 46"/><path d="M77 31Q98 30 105 46"/><path d="M84 27Q100 23 111 33"/></g>
  </g>`;
};

// True front projection, with no view of the top charging pad or top grille.
const ccPurifierAngled=SVG.air_purifier;
SVG.air_purifier=c=>{
 if(!c||!Object.hasOwn(CC_PURIFIERS,c.model)||c.view==='angled')return ccPurifierAngled(c);
 const [label,table]=CC_PURIFIERS[c.model],walnut=table==='#594139',timber=walnut||table==='#cba778';
 const colors=walnut?['#35241e','#7a6155','#503a31','#34221e']:timber?['#876044','#ddbb8d','#b58b61','#8b6442']:['#b7bec4','#f9fafb','#e6e8ea','#bbc1c7'];
 const caseFill=`<linearGradient id="ID-frontcase">${colors.map((x,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
 const ribs=Array.from({length:35},(_,i)=>{const a=(i-17)*Math.PI/36,z=Math.cos(a),x=60+29*Math.sin(a);return `<path d="M${x} 55V125" stroke="${timber?(walnut?'#806858':'#ba936b'):'#f0f2f3'}" stroke-width="${.35+1.42*z}"/>`;}).join('');
 return `<defs>${DEFS}${caseFill}<clipPath id="ID-frontscreen"><rect x="31" y="53" width="58" height="74" rx="1.5"/></clipPath><filter id="ID-frontglow" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="2.3"/></filter></defs><g class="sb-purifier sb-detail" role="img" data-model="${c.model}" data-view="front" aria-label="${label}"><ellipse cx="60" cy="133" rx="40" ry="4" fill="url(#ID-shadow)"/><rect x="31" y="30" width="58" height="99" rx="3" fill="url(#ID-frontcase)" stroke="#aeb7bf" stroke-width=".4"/><rect x="31" y="53" width="58" height="74" rx="1.5" fill="${timber?(walnut?'#251a16':'#64452d'):'#7c8085'}"/><g clip-path="url(#ID-frontscreen)">${[72,88,104,120].map(y=>`<path d="M31 ${y}H89" stroke="#ccc" opacity=".35" stroke-width=".5"/>`).join('')}${ribs}</g><text x="60" y="44" fill="#a7a7a7" font-size="3.4" text-anchor="middle" font-family="sans-serif">SwitchBot</text><path d="M31 23Q34 28 37 29H83Q86 28 89 23" fill="url(#ID-frontcase)" stroke="#aeb7bf" stroke-width=".45"/><path class="cc-ap-light" d="M34 25H86V29H34Z" filter="url(#ID-frontglow)"/><rect class="cc-ap-light" x="35" y="25" width="50" height="3" rx="1"/><rect x="${table?8:31}" y="16" width="${table?104:58}" height="${table?7:5}" rx="${table?2:1.5}" fill="${table?(walnut?'#594139':'#cba778'):'#e8eaed'}" stroke="${table?'#ad8962':'#bdc4c7'}" stroke-width=".5"/><path d="M${table?10:33} 17H${table?110:87}" stroke="#fff" opacity=".45" stroke-width=".7"/><g class="ap-dust" opacity=".35">${[61,72,84,95,109].map((y,i)=>`<circle cx="${7+i%3*5}" cy="${y}" r="1.2"/>`).join('')}</g><g class="ap-flow" fill="none"><path d="M14 70q7-7 20-5"/><path d="M10 101q11-10 24-11"/><path d="M111 80q-14-8-25-8"/><path d="M106 112q-7-10-20-12"/></g><g class="ap-out" fill="none"><path d="M36 27Q20 23 9 33"/><path d="M43 31Q22 30 15 46"/><path d="M77 31Q98 30 105 46"/><path d="M84 27Q100 23 111 33"/></g></g>`;
};
