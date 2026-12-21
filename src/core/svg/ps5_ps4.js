/* PlayStation 4 (carte ps5, option model: ps4) : console noire posée à plat, vue de trois quarts (dessus en deux panneaux,
   mat à gauche et brillant à droite, séparés par la barre lumineuse qui descend sur la façade), fente du lecteur, et
   manette DualShock 4 au pied, sa barre lumineuse sur la tranche, reliée par un câble en mode repos.
   Mêmes classes animées que la PS5 (ps-led, ps-pwr, ps-air, ps-amb, ps-bar, ps-cable, ps-pad, ps-btn). Aucun logo. */
const PS5_DRAW = SVG.ps5;
SVG.ps5 = (c = {}) => {
  if (!isPs4(c)) return PS5_DRAW(c);
  return `
<defs>${DEFS}
<linearGradient id="ID-p4m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3038"/><stop offset="1" stop-color="#15191e"/></linearGradient>
<linearGradient id="ID-p4g" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#1a1f25"/><stop offset=".35" stop-color="#3c444e"/><stop offset=".5" stop-color="#15191e"/><stop offset="1" stop-color="#0b0d10"/></linearGradient>
<linearGradient id="ID-p4f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2127"/><stop offset="1" stop-color="#07090b"/></linearGradient>
<linearGradient id="ID-p4s" x1="0" x2="1"><stop offset="0" stop-color="#20252b"/><stop offset="1" stop-color="#0d1013"/></linearGradient>
<linearGradient id="ID-p4pad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414a"/><stop offset="1" stop-color="#15191e"/></linearGradient>
<radialGradient id="ID-psamb"><stop offset="0" stop-color="#3b8cff" stop-opacity=".55"/><stop offset="1" stop-color="#3b8cff" stop-opacity="0"/></radialGradient></defs>
<ellipse class="ps-amb" cx="60" cy="66" rx="60" ry="36" fill="url(#ID-psamb)"/>
<ellipse cx="58" cy="88" rx="52" ry="3.6" fill="url(#ID-shadow)"/>
<g class="ps-air" fill="none" stroke-width="1.3" stroke-linecap="round">
  <path d="M56 44q-2.5-3 0-6t0-6"/><path d="M72 42q-2.5-3 0-6t0-6"/><path d="M88 40q-2.5-3 0-6t0-6"/>
</g>
<g class="ps-body">
  <path d="M100 64L106 50L108.4 56L101.6 74Z" fill="url(#ID-p4s)" stroke="#05070a" stroke-width=".4"/>
  <path d="M12 70L100 64L101.6 74L17 84Z" fill="url(#ID-p4f)" stroke="#05070a" stroke-width=".4"/>
  <path d="M20 54L44.4 52.4L39 68.4L12 70Z" fill="url(#ID-p4m)" stroke="#05070a" stroke-width=".4"/>
  <path d="M46.6 52.2L106 50L100 64L41.4 68.2Z" fill="url(#ID-p4g)" stroke="#05070a" stroke-width=".4"/>
  <path d="M49 54.6L100.6 52.6" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/>
  <path d="M14.6 71.6L99.4 65.8" stroke="#fff" stroke-opacity=".08" stroke-width=".6"/>
  <path d="M50 72.6L96 69.4" stroke="#000" stroke-width="1.2" stroke-linecap="round"/>
  <path class="ps-led" pathLength="100" d="M45.5 52.3L40.2 68.3L41.4 80.2" fill="none" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="34" y="73.6" width="3.6" height="1.2" rx=".5" fill="#2e353d"/>
  <circle class="ps-pwr" cx="36" cy="77.4" r=".7"/>
</g>
<path class="ps-cable" d="M24 81.6C26 92 40 100 52 103" fill="none" stroke="#1d2228" stroke-width="1.1" stroke-linecap="round"/>
<g transform="translate(-16 -12)"><g class="ps-pad">
  <path d="M70 116C76 112 100 112 106 116C110 120 113 129 110 134.5C108 137.5 104 137 102 134L98 129H78L74 134C72 137 68 137.5 66 134.5C63 129 66 120 70 116Z" fill="url(#ID-p4pad)" stroke="#05070a" stroke-width=".5"/>
  <rect x="80.5" y="115" width="15" height="7" rx="1.6" fill="#1d2228" stroke="#3a414a" stroke-width=".4"/>
  <path class="ps-bar" d="M78 113.4H98" fill="none" stroke-width="1.3" stroke-linecap="round"/>
  <circle cx="83" cy="125.4" r="2.5" fill="#0b0d10"/><circle cx="83" cy="125.4" r="1.5" fill="#2a3038"/>
  <circle cx="93" cy="125.4" r="2.5" fill="#0b0d10"/><circle cx="93" cy="125.4" r="1.5" fill="#2a3038"/>
  <path d="M72 119.6h4M74 117.6v4" stroke="#6f7780" stroke-width="1.3" stroke-linecap="round"/>
  <g class="ps-btn"><circle cx="104" cy="117.6" r=".9"/><circle cx="106" cy="119.6" r=".9"/><circle cx="104" cy="121.6" r=".9"/><circle cx="102" cy="119.6" r=".9"/></g>
</g></g>`;
};
