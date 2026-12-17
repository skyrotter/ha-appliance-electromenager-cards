/* Xbox One (One S blanche) : console posée à plat vue de face, un peu plongeante (dessus ajouré à droite, fente du disque,
   façade perforée, socle noir), et manette posée devant. Silhouette seulement : aucun logo. */
const xbDots = (x0, x1, y0, y1, step, r) => {
  let d = "";
  for (let y = y0, i = 0; y <= y1; y += step, i++) for (let x = x0 + (i % 2 ? step / 2 : 0); x <= x1; x += step) d += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
  return `<path d="${d}" stroke="#7f8890" stroke-width="${r}" stroke-linecap="round" fill="none"/>`;
};
SVG.xbox_one = () => `
<defs>${DEFS}
<linearGradient id="ID-xbtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3d8dd"/><stop offset="1" stop-color="#f3f5f7"/></linearGradient>
<linearGradient id="ID-xbfront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dde2e6"/></linearGradient>
<linearGradient id="ID-xbpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5da"/></linearGradient>
<radialGradient id="ID-xbamb"><stop offset="0" stop-color="#3fc23f" stop-opacity=".55"/><stop offset="1" stop-color="#3fc23f" stop-opacity="0"/></radialGradient></defs>
<ellipse class="xb-amb" cx="60" cy="62" rx="64" ry="42" fill="url(#ID-xbamb)"/>
<ellipse cx="60" cy="72.6" rx="57" ry="3.2" fill="url(#ID-shadow)"/>
<g class="xb-air" fill="none" stroke-width="1.3" stroke-linecap="round">
  <path d="M74 34q-2.5-3 0-6t0-6"/><path d="M86 34q-2.5-3 0-6t0-6"/><path d="M98 34q-2.5-3 0-6t0-6"/>
</g>
<g class="xb-body">
  <path d="M13 36.5H107L114 46H6Z" fill="url(#ID-xbtop)" stroke="#9aa3ac" stroke-width=".4" stroke-linejoin="round"/>
  ${xbDots(66, 104, 38.4, 44.4, 2, 0.8)}
  <rect x="7.4" y="65" width="105.2" height="6.2" rx=".8" fill="url(#ID-dark)" stroke="#4a525b" stroke-width=".3"/>
  <rect x="6" y="46" width="108" height="19.6" rx=".9" fill="url(#ID-xbfront)" stroke="#9aa3ac" stroke-width=".4"/>
  <path d="M60 46.2V65.4" stroke="#b4bcc3" stroke-width=".4"/>
  <rect x="11" y="51.4" width="43" height="1.5" rx=".7" fill="#1b2026"/>
  <circle cx="56.9" cy="52.1" r=".8" fill="#c3cad0" stroke="#8d969f" stroke-width=".25"/>
  ${xbDots(63, 101, 49, 63, 2, 0.85)}
  <circle cx="107.6" cy="52.6" r="3.1" fill="#eef1f4" stroke="#8d969f" stroke-width=".4"/>
  <circle class="xb-pwr" cx="107.6" cy="52.6" r="1.9"/>
  <rect x="11" y="67.2" width="4.6" height="1.7" rx=".3" fill="#05070a" stroke="#4a525b" stroke-width=".3"/>
  <circle cx="19" cy="68" r=".7" fill="#4a525b"/>
</g>
<path class="xb-cable" d="M13.3 68.9C13 84 40 92 60 77" fill="none" stroke="#6b747d" stroke-width="1.1" stroke-linecap="round"/>
<ellipse cx="60" cy="102" rx="25" ry="2.2" fill="url(#ID-shadow)"/>
<g class="xb-pad">
  <path d="M46 76C50 74 70 74 74 76C79 78 84 91 82.6 98C81.6 102.6 76.6 102.6 73.6 98.4C71.6 95.6 70 94 67.6 94H52.4C50 94 48.4 95.6 46.4 98.4C43.4 102.6 38.4 102.6 37.4 98C36 91 41 78 46 76Z" fill="url(#ID-xbpad)" stroke="#8d969f" stroke-width=".5"/>
  <path d="M44.6 76.8C46 74.2 51 73.6 54 74L54.4 75.4C51 75 47.6 75.4 44.6 76.8ZM75.4 76.8C74 74.2 69 73.6 66 74L65.6 75.4C69 75 72.4 75.4 75.4 76.8Z" fill="#2a2f35"/>
  <circle class="xb-guide" cx="60" cy="78.4" r="2"/>
  <circle cx="56.8" cy="83" r=".8" fill="#2a2f35"/><circle cx="63.2" cy="83" r=".8" fill="#2a2f35"/>
  <circle cx="48.4" cy="82.4" r="3.4" fill="#2a2f35"/><circle cx="48.4" cy="82.4" r="2.1" fill="#4a525b"/>
  <circle cx="66" cy="89" r="3.4" fill="#2a2f35"/><circle cx="66" cy="89" r="2.1" fill="#4a525b"/>
  <path d="M51.4 89h5.2M54 86.4v5.2" stroke="#2a2f35" stroke-width="1.7" stroke-linecap="round"/>
  <circle cx="71.6" cy="79.2" r="1.45" fill="#2a2f35"/><circle cx="74.8" cy="82.4" r="1.45" fill="#2a2f35"/><circle cx="71.6" cy="85.6" r="1.45" fill="#2a2f35"/><circle cx="68.4" cy="82.4" r="1.45" fill="#2a2f35"/>
  <g class="xb-btn"><circle cx="71.6" cy="79.2" r=".85" fill="#f2c94c"/><circle cx="74.8" cy="82.4" r=".85" fill="#e5484d"/><circle cx="71.6" cy="85.6" r=".85" fill="#4cc94c"/><circle cx="68.4" cy="82.4" r=".85" fill="#3e8ed0"/></g>
</g>`;
