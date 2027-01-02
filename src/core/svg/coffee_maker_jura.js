/* Front views of hardware-tested Jura Connect Wi-Fi profiles.
   Original vector artwork; no copy of the appliance UI or invented sensor readings. */
const CF_JURA_DRAW = SVG.coffee_maker;
SVG.coffee_maker = (c) => {
  if (!juraCoffee(c)) return CF_JURA_DRAW(c);
  const s8 = c.style === "jura_s8_eb_piano_black", g6 = c.style === "jura_giga6_ea_aluminium";
  const zWhite = c.style === "jura_z10_inta_aluminium_white", zBlack = c.style === "jura_z10_inta_diamond_black";
  const z10 = zWhite || zBlack;
  const finish = zWhite ? "aluminium-white" : zBlack ? "diamond-black" : s8 ? "piano-black" : g6 ? "aluminium" : "diamond-black";
  const y = s8 ? 12 : 26, bottom = 124, left = s8 ? 16 : 12, right = 120-left;
  const metal = (x, y, w, h, r=1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#ID-jura-metal)" stroke="#727b83" stroke-width=".55"/>`;
  const outlet = (x, y, w=6, h=17) => `<g>${metal(x,y,w,h,1.6)}<rect x="${x+1.4}" y="${y+h-1}" width="${w-2.8}" height="2" rx=".7" fill="#16191c"/></g>`;
  const hopper = (x) => `<g><path d="M${x} 9 h43 l-5 11 q-1 5 -7 6 h-19 q-7-1-8-6z" fill="url(#ID-jura-hopper)" stroke="#5b6268" stroke-width=".6"/><rect x="${x-1}" y="7" width="45" height="4" rx="2" fill="url(#ID-jura-dark)"/><path d="M${x+2} 9 h38" stroke="#b6babd" stroke-width=".8" opacity=".6"/></g>`;
  // Z10 INTA: faceted left reservoir, curved fascia and a single central dual spout.
  const zFront = () => `
    <defs>
      <linearGradient id="ID-z-face" x1="0" x2=".14" y2="1">
        ${(zWhite ? ["#fafbfc","#bdc2c7","#f4f5f6","#959ca1","#edeff1","#b1b6bc"] :
          ["#60676b","#15181b","#06080a","#32373b","#090b0d","#1c1f21"]).map((color,i)=>`<stop offset="${i/5}" stop-color="${color}"/>`).join("")}
      </linearGradient>
      <linearGradient id="ID-z-glass">
        <stop stop-color="#566168"/><stop offset=".2" stop-color="#eff6fa"/><stop offset=".6" stop-color="#9baebd"/><stop offset="1" stop-color="#38414a"/>
      </linearGradient>
      <pattern id="ID-z-prism" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 0L2.5 2.5 5 0M0 5L2.5 2.5 5 5" fill="none" stroke="#fff" stroke-opacity=".68" stroke-width=".65"/>
        <path d="M0 0V5L2.5 2.5Z" fill="#273744" opacity=".35"/>
      </pattern>
    </defs>
    <g class="z10-tank">
      <rect x="10" y="18" width="16" height="96" rx="2" fill="url(#ID-z-glass)" stroke="#596169" stroke-width=".6"/>
      <rect x="10" y="21" width="15" height="89" fill="url(#ID-z-prism)"/>
      <path d="M11 18H25M11 111H25" stroke="#25292f" stroke-width="2"/>
    </g>
    <path d="M25 10Q23 47 25 82V116H106V82Q108 47 106 10Z" fill="url(#ID-z-face)" stroke="#747b80" stroke-width=".6"/>
    <rect x="46" y="10" width="39" height="71" rx="1.5" fill="#101316"/>
    <rect x="49" y="13" width="33" height="19" rx=".9" fill="url(#ID-jura-screen)" stroke="#4a5259" stroke-width=".5"/>
    <path d="M50 14H73L56 30H50Z" fill="white" opacity=".055"/>
    <circle cx="65.5" cy="35" r=".9" fill="#747d81"/>
    <rect x="50" y="38" width="31" height="43" fill="url(#ID-z-face)"/>
    <g class="z10-spout">
      ${outlet(49,64,4,13)}${outlet(59,64,5,15)}${outlet(67,64,5,15)}
      <path d="M47 51Q65.5 49 84 51V71Q65.5 73 47 71Z" fill="url(#ID-jura-metal)" stroke="#6b7174" stroke-width=".55"/>
      <circle cx="65.5" cy="61" r="6.5" fill="#191c20" stroke="#edf1f4" stroke-width="1"/>
      <text x="65.5" y="62.4" text-anchor="middle" fill="#fff" font-size="4.5" font-style="italic">jura</text>
      <path d="M77 72V78" stroke="#3b4044" stroke-width="3"/>
    </g>
    <path d="M25 82H106M25 107H106" stroke="#15191d" stroke-width=".7"/>
    ${metal(24,108,83,10,1)}
    <path d="M31 118H100L98 123H33Z" fill="#14191d"/>
    <path d="M47 108H84L87 111H44Z" fill="#454b50"/>
    ${Array.from({length:16},(_,i)=>`<path d="M${47+i*2.45} 108v2.5" stroke="#c3c8cc" stroke-width=".8"/>`).join("")}`;
  return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" class="jura-machine" data-view="front" data-finish="${finish}" data-model="${c.style}">
    <defs>
      <linearGradient id="ID-jura-dark" x1="0" x2="1" y2=".15"><stop stop-color="#15191c"/><stop offset=".2" stop-color="#42484c"/><stop offset=".58" stop-color="#272b2e"/><stop offset="1" stop-color="#111416"/></linearGradient>
      <linearGradient id="ID-jura-piano" x1="0" x2="1" y2=".1"><stop stop-color="#171a1c"/><stop offset=".16" stop-color="#42484c"/><stop offset=".35" stop-color="#23272a"/><stop offset=".82" stop-color="#141719"/><stop offset=".96" stop-color="#45494d"/><stop offset="1" stop-color="#0e1113"/></linearGradient>
      <linearGradient id="ID-jura-metal" x1="0" x2="1" y2=".1"><stop stop-color="#80868c"/><stop offset=".15" stop-color="#f0f1f2"/><stop offset=".42" stop-color="#adb3b8"/><stop offset=".66" stop-color="#fafbfb"/><stop offset=".9" stop-color="#a1a7ac"/><stop offset="1" stop-color="#747b81"/></linearGradient>
      <linearGradient id="ID-jura-screen" x1="0" x2=".7" y2="1"><stop stop-color="#394248"/><stop offset=".4" stop-color="#151c21"/><stop offset="1" stop-color="#0b1114"/></linearGradient>
      <linearGradient id="ID-jura-hopper" x1="0" x2="1"><stop stop-color="#858181"/><stop offset=".35" stop-color="#333034"/><stop offset=".7" stop-color="#514748"/><stop offset="1" stop-color="#19191c"/></linearGradient>
    </defs>
    <ellipse cx="60" cy="130" rx="48" ry="4" fill="#000" opacity=".15"/>
    ${z10 ? zFront() : `
    ${s8 ? `<path d="M38 12 v-3 q0-2 3-2 h38 q3 0 3 2 v3" fill="url(#ID-jura-dark)" stroke="#54595d" stroke-width=".6"/>` : hopper(14)+hopper(63)}
    <rect x="${left}" y="${y}" width="${right-left}" height="${bottom-y}" rx="${s8?7:3}" fill="${s8?'url(#ID-jura-piano)':g6?'url(#ID-jura-metal)':'url(#ID-jura-dark)'}" stroke="#24292c" stroke-width=".8"/>
    <path d="M${left+2} ${y+5} v${bottom-y-11} M${right-2} ${y+5} v${bottom-y-11}" stroke="#c1c6c9" stroke-opacity=".22" fill="none"/>
    ${s8 ? `<rect x="30" y="18" width="60" height="31" rx="2.8" fill="#13171a" stroke="#64696c"/><rect x="34" y="21" width="52" height="24" rx="1.4" fill="url(#ID-jura-screen)"/><path d="M36 22 h48" stroke="#c7d5dd" opacity=".2"/>
      <path d="M31 105V58q0-5 5-5h48q5 0 5 5v47" fill="#14181a" stroke="#666d71" stroke-width=".65"/><rect x="39" y="57" width="42" height="16" rx="3" fill="url(#ID-jura-metal)" stroke="#555a5e"/><circle cx="60" cy="64" r="5.8" fill="#313639" stroke="#f0f2f3" stroke-width=".6"/><text x="60" y="65.4" font-size="3.7" text-anchor="middle" fill="#fff" font-family="sans-serif" font-style="italic">jura</text>${outlet(52,72,6,10)}${outlet(62,72,6,10)}${outlet(83,61,8,24)}` : g6 ? `<rect x="38" y="26" width="44" height="96" fill="#14181a"/><rect x="39" y="27" width="42" height="28" fill="#202427" stroke="#52575a" stroke-width=".7"/><rect x="43" y="31" width="34" height="19" rx=".8" fill="url(#ID-jura-screen)"/><path d="M46 32 h27" opacity=".28" stroke="#b8bfc4"/><rect x="42" y="55" width="36" height="61" fill="url(#ID-jura-metal)"/><circle cx="60" cy="77" r="5.8" fill="#1e2224" stroke="#fff" stroke-width=".7"/><text x="60" y="78.5" font-size="4" text-anchor="middle" font-style="italic" fill="#fff">jura</text>${outlet(36,66,5,23)}<rect x="71" y="73" width="20" height="10" rx="2" fill="url(#ID-jura-metal)" stroke="#71777b" stroke-width=".6"/>${outlet(73,82,7,16)}${outlet(84,82,7,16)}` : `<rect x="28" y="24" width="64" height="28" rx="2.5" fill="#13181c" stroke="#51595e"/><rect x="32" y="28" width="56" height="20" rx="1.1" fill="url(#ID-jura-screen)"/><path d="M50 29v18m20-18v18" stroke="#444e55" stroke-width=".6"/><path d="M33 29 h53" stroke="#97a5af" opacity=".25"/>
      <path d="M35 105V52 h50 v53" fill="#0b1012" stroke="#454f55" stroke-width=".7"/><path d="M37 65q23-6 46 0v22q-23 4-46 0z" fill="url(#ID-jura-metal)" stroke="#696f74" stroke-width=".6"/><circle cx="60" cy="72" r="6.1" fill="#24292c" stroke="#fafbfc" stroke-width=".8"/><text x="60" y="73.5" font-size="4" text-anchor="middle" fill="#fff" font-style="italic">jura</text>${outlet(50,86,7,9)}${outlet(62,86,7,9)}${outlet(83,56,4,29)}`}
    <rect x="${left}" y="112" width="${right-left}" height="11" rx="${s8?4:1.7}" fill="url(#ID-jura-metal)" stroke="#737d83" stroke-width=".55"/>
    <rect x="${left+6}" y="113" width="${right-left-12}" height="6" rx="1.3" fill="#454d52"/>
    ${Array.from({length:12},(_,i)=>`<path d="M${left+9+i*(right-left-18)/11} 114 v4" stroke="#c8ccce" stroke-width=".8" stroke-linecap="round"/>`).join("")}
    <path d="M${left+7} 123 l4 5 h${right-left-22} l4-5" fill="#171c1f"/>
    `}
    <g class="jura-report" transform="translate(60 133.5)" aria-hidden="true">
      <circle r="4.6" fill="#27313a" stroke="#8a969e" stroke-width=".8"/><circle class="jura-signal" r="3" fill="#8a969e"/>
      <circle class="jura-cycle" r="5.1" fill="none" stroke="#49caff" stroke-width="1.1" stroke-dasharray="11 21" stroke-linecap="round"/>
    </g>
  </svg>`;
};
