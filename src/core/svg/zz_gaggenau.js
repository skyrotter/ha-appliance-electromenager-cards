/* Original, source-verified Gaggenau UK Home Connect fronts. The small stroke below the
   portrait represents reported operation/local-control state only, not a real status lamp.
   Physical glass/control panel stays neutral; no implied fan, heat, steam or coffee flow. */
const cfGagDefs = m => {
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
const cfGagPanel=(top=14)=>`<g transform="translate(0 ${top})">
  <rect x="46" y="0" width="28" height="26" rx=".3" fill="#252a2f" stroke="#5f666a" stroke-width=".65"/>
  <rect x="50" y="3.5" width="20" height="10.5" rx=".5" fill="#14191e" stroke="#515a5e" stroke-width=".5"/>
  <path d="M52 5.1h16" stroke="#6e777a" opacity=".35" stroke-width=".45"/>
  <circle cx="52" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  <circle cx="68" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  </g>`;
const cfGagPortrait = m => {
  const compact = m.size === "compact", wide = m.size === "wide", w=wide ? 112 : 102, h=compact ? 78 : wide ? 100 : 104;
  const x=(120-w)/2, y=(136-h)/2, bottom=y+h, panelY=y+1, cx=60;
  const isCoffee=m.kind==="coffee_maker", isSteam=m.layout==="steam", frame=m.series===400 && m.finish==="steel";
  const wx=frame ? x+13 : x+22, ww=120-2*wx, wy=panelY+30, wh=isCoffee?25:compact?30:53;
  const hx=m.hinge==="left"?x+w-4.2:x+4.2;
  const logo=m.finish==="anthracite"?"#90999f":"#50595e";
  return `${cfGagDefs(m)}<g class="gaggenau-front" data-gg-sku="${m.sku}" data-gg-finish="${m.finish}" data-gg-hinge="${m.hinge}" data-gg-size="${m.size}">
  <ellipse cx="60" cy="${bottom+2}" rx="${w*.47}" ry="2.7" fill="#11171c" opacity=".22"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".5" fill="url(#ID-gg-sur)" stroke="#555d62" stroke-width=".7"/>
  <path d="M${x+1} ${y+1}h${w-2} M${x+1} ${bottom-1}h${w-2}" stroke="#f3f4f4" opacity=".35" stroke-width=".45"/>
  ${m.series===200&&!isCoffee?`<rect x="${x}" y="${bottom-3}" width="${w}" height="2.7" fill="#242a2d"/><path d="M${x+3} ${bottom-2}h${w-6}" stroke="#697177" stroke-width=".4" stroke-dasharray="3 2"/>`:""}
  ${cfGagPanel(panelY)}
  ${isCoffee ? `
   <rect x="${x+10}" y="${wy-1}" width="${w-20}" height="${wh+13}" rx="1.1" fill="${frame?"url(#ID-gg-steel)":"#10161b"}" stroke="#4b555c" stroke-width=".6"/>
   <path d="M${x+14} ${wy+1}h${w-28}v${wh+8}h-${w-28}z" fill="${frame?"url(#ID-gg-sur)":"url(#ID-gg-dark)"}"/>
   <path d="M${x+15} ${wy+1}v${wh+8}m${w-30} -${wh+8}v${wh+8}" stroke="#80898d" opacity=".4"/>
   <rect x="47" y="${wy+1}" width="26" height="16.5" rx="1.6" fill="${frame?"url(#ID-gg-steel)":"#2e353a"}" stroke="#171b1e" stroke-width=".55"/>
   <rect x="51" y="${wy+15}" width="18" height="3.5" rx="1" fill="#acb1b5"/><circle cx="55" cy="${wy+18.5}" r=".8" fill="#1b2024"/><circle cx="65" cy="${wy+18.5}" r=".8" fill="#1b2024"/>
   <rect x="57.5" y="${wy+18}" width="5" height="13" rx="1.1" fill="${frame?"#aab3b7":"#333b40"}" stroke="#585f62" stroke-width=".5"/>
   <path d="M${x+14} ${wy+wh+5}h${w-28}l5 5h-${w-38}z" fill="url(#ID-gg-steel)"/>
   ${Array.from({length:12},(_,i)=>`<path d="M${x+20+i*(w-40)/11} ${wy+wh+6}v3" stroke="#22282c" stroke-width=".5"/>`).join("")}
  ` : `
   ${frame?`<rect x="${wx}" y="${wy-1}" width="${ww}" height="${wh+2}" fill="url(#ID-gg-steel)" stroke="#737a7e" stroke-width=".6"/>`:""}
   <rect x="${frame?wx+7:wx}" y="${wy}" width="${frame?ww-14:ww}" height="${wh}" fill="${isSteam?"url(#ID-gg-steam)":"url(#ID-gg-glass)"}" stroke="#171c21" stroke-width=".6"/>
   ${!isSteam?`<circle cx="60" cy="${wy+wh*.49}" r="10.3" fill="#151a1e" stroke="#586168" stroke-width=".5" opacity=".67"/>
   ${Array.from({length:12},(_,i)=>`<path d="M60 ${wy+wh*.49-1}v-8q2.5 2.5 2.6 6.5z" fill="#626c74" opacity=".3" transform="rotate(${i*30} 60 ${wy+wh*.49})"/>`).join("")}`:""}
   ${Array.from({length:3},(_,i)=>`<path d="M${(frame?wx+9:wx+2)} ${wy+wh-6-i*4}h${(frame?ww-18:ww-4)}" stroke="#858f92" stroke-opacity=".32" stroke-width=".45"/>`).join("")}
   <path d="M${frame?wx+8:wx+1} ${wy+1}h${frame?ww-16:ww-2}" stroke="#bac4c8" stroke-opacity=".25" stroke-width=".5"/>
   ${m.series===200?`<rect x="${hx-1}" y="${wy+1}" width="2.6" height="${wh}" rx="1.2" fill="url(#ID-gg-steel)" stroke="#6e7479" stroke-width=".45"/>`:""}
  `}
  <text x="${cx}" y="${bottom-7}" font-size="2.5" font-family="Arial,sans-serif" text-anchor="middle" font-weight="600" fill="${logo}">GAGGENAU</text>
  <path class="gg-phase" d="M25 ${Math.min(137,bottom+7)}h70"/>
  </g>`;
};
const GAG_COFFEE_PRIOR=SVG.coffee_maker;
SVG.coffee_maker=c=>{const m=cfGagModel("coffee_maker",c);return m?cfGagPortrait(m):GAG_COFFEE_PRIOR(c);};
