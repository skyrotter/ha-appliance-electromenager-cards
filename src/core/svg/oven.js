// Four encastré simple, de face. Les vues de côté et double conservent leur géométrie.
const ovensView = (model) => {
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
