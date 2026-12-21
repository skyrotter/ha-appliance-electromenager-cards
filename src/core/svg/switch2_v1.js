/* Première Nintendo Switch (carte switch2, option model: switch) : dessin de la console sur son dock, Joy-Con bleu et rouge néon.
   Switch OLED (model: switch_oled) : même dessin en blanc (Joy-Con et dock blancs, coins du dock arrondis, écran plus grand).
   Mêmes classes animées que la photo de la Switch 2 (écran, voyant du dock, boutons, air chaud, halo) ; pas d'anneaux lumineux
   autour des sticks, la console n'en a pas. Aucun logo. */
const SW2_PHOTO = SVG.switch2;
SVG.switch2 = (c = {}) => {
  if (!isSwitch1(c)) return SW2_PHOTO(c);
  const btn = (x, y) => [[0, -3.6], [3.6, 0], [0, 3.6], [-3.6, 0]].map(([a, b]) => `<circle cx="${(x + a).toFixed(1)}" cy="${(y + b).toFixed(1)}" r="1.35"/>`).join("");
  const oled = isSwitchOled(c);
  // couleurs : Joy-Con gauche / droit (dégradé + contour), dock (dégradé, contour, liseré), boutons
  const K = oled
    ? { l: ["#e9ecef", "#ffffff", "#dde1e5", "#aab2ba"], r: ["#dde1e5", "#ffffff", "#e3e7ea", "#aab2ba"], d: ["#ffffff", "#f1f3f5", "#d5dade", "#9aa3ac", "#ffffff"], b: "#3a424b" }
    : { l: ["#00a3c7", "#12c3e8", "#00abd0", "#007f9c"], r: ["#f2483c", "#ff6256", "#d93a2f", "#a82a21"], d: ["#3a4047", "#2b3036", "#1b1f24", "#0c0e11", "#596169"], b: "#23282e" };
  const stick = (x, y) => `<circle cx="${x}" cy="${y}" r="4.1" fill="#15181c"/><circle cx="${x}" cy="${y}" r="2.9" fill="#3a424b" stroke="#565f69" stroke-width=".4"/>`;
  return `
<defs>${DEFS}
<linearGradient id="ID-swscr" x1="0" x2="1"><stop offset="0" stop-color="#5fb4ff"/><stop offset=".5" stop-color="#b9e0ff"/><stop offset="1" stop-color="#ff9a6b"/></linearGradient>
<linearGradient id="ID-sw1b" x1="0" x2="1"><stop offset="0" stop-color="${K.l[0]}"/><stop offset=".35" stop-color="${K.l[1]}"/><stop offset="1" stop-color="${K.l[2]}"/></linearGradient>
<linearGradient id="ID-sw1r" x1="0" x2="1"><stop offset="0" stop-color="${K.r[0]}"/><stop offset=".65" stop-color="${K.r[1]}"/><stop offset="1" stop-color="${K.r[2]}"/></linearGradient>
<linearGradient id="ID-sw1d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.d[0]}"/><stop offset=".12" stop-color="${K.d[1]}"/><stop offset="1" stop-color="${K.d[2]}"/></linearGradient>
<radialGradient id="ID-swamb"><stop offset="0" stop-color="#4aa8ff" stop-opacity=".55"/><stop offset="1" stop-color="#4aa8ff" stop-opacity="0"/></radialGradient></defs>
<ellipse class="sw-amb" cx="60" cy="64" rx="62" ry="40" fill="url(#ID-swamb)"/>
<ellipse cx="60" cy="93" rx="50" ry="3.4" fill="url(#ID-shadow)"/>
<g class="sw-air" fill="none" stroke-width="1.3" stroke-linecap="round">
  <path d="M42 32q-2.5-3 0-6t0-6"/><path d="M60 30q-2.5-3 0-6t0-6"/><path d="M78 32q-2.5-3 0-6t0-6"/>
</g>
<g class="sw1${oled ? " sw-oled" : ""}">
  <path d="M17.6 36H11A9 9 0 0 0 2 45V76A9 9 0 0 0 11 85H17.6Z" fill="url(#ID-sw1b)" stroke="${K.l[3]}" stroke-width=".4"/>
  <path d="M102.4 36H109A9 9 0 0 1 118 45V76A9 9 0 0 1 109 85H102.4Z" fill="url(#ID-sw1r)" stroke="${K.r[3]}" stroke-width=".4"/>
  <rect x="17.6" y="36" width="84.8" height="49" fill="#15181c"/>
  <rect x="${oled ? 19.2 : 21}" y="${oled ? 37.2 : 38}" width="${oled ? 81.6 : 78}" height="10" fill="#05070a"/>
  <rect class="sw-scr" x="${oled ? 19.2 : 21}" y="${oled ? 37.2 : 38}" width="${oled ? 81.6 : 78}" height="${oled ? 8.8 : 8}" fill="url(#ID-swscr)"/>
  <path d="${oled ? "M18.6 44.6H101.4V87.2A5 5 0 0 1 96.4 92.2H23.6A5 5 0 0 1 18.6 87.2Z" : "M18.6 44.6H101.4V90.6A1.6 1.6 0 0 1 99.8 92.2H20.2A1.6 1.6 0 0 1 18.6 90.6Z"}" fill="url(#ID-sw1d)" stroke="${K.d[3]}" stroke-width=".4"/>
  <path d="M19 45.2H101" stroke="${K.d[4]}" stroke-width=".5"/>
  <rect class="sw-led" x="${oled ? 24 : 22}" y="87.4" width="3" height="1.1" rx=".4"/>
  ${stick(9.8, 48)}${stick(110.2, 62)}
  <g fill="${K.b}">${btn(9.8, 62)}${btn(110.2, 48)}</g>
  <path d="M12.8 40.4h3" stroke="${oled ? K.b : "#15181c"}" stroke-width="1.1"/><path d="M104.2 40.4h3M105.7 38.9v3" stroke="${oled ? K.b : "#15181c"}" stroke-width="1.1"/>
  <rect x="12" y="70.4" width="2.8" height="2.8" rx=".5" fill="${K.b}"/><circle cx="106.6" cy="71.8" r="1.5" fill="${K.b}"/>
  <g class="sw-btn">${btn(9.8, 62)}${btn(110.2, 48)}</g>
</g>`;
};
