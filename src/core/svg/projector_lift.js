/* Ascenseur de vidéoprojecteur (#1007) : vue en coupe du faux plafond. Le moteur reste dans le plénum, le vidéoprojecteur descend
   sur un bras en ciseaux avec la trappe du plafond sous lui (au ras du plafond quand il est remonté).
   --lp (posé par la carte) = part de la descente, 0 (remonté) à 1 (descendu), animée en douceur ; le voyant est rouge remonté,
   vert descendu, orange clignotant pendant le mouvement ; faisceau (classe beam-on) quand le projecteur est descendu et allumé. */
SVG.projector_lift = () => `
<defs>${DEFS}
<linearGradient id="ID-plaster" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f4"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient>
<linearGradient id="ID-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
<pattern id="ID-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#9aa3ad" stroke-width="0.6"/></pattern></defs>
<rect x="8" y="0" width="70" height="24" fill="#1c2026"/>
<rect x="8" y="0" width="70" height="24" fill="url(#ID-hatch)" opacity=".25"/>
<g class="pl-motor">
  <rect x="23" y="1" width="40" height="5" rx="1.5" fill="url(#ID-chrome)" stroke="#68707a" stroke-width="0.5"/>
  <circle class="sc-led" cx="59" cy="3.5" r="1.1"/>
</g>
<g class="pl-arm">
  <path d="M29 6 L57 8 L29 10 L57 12 M57 6 L29 8 L57 10 L29 12 M29 6 L29 12 M57 6 L57 12" fill="none" stroke="#8b939c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
</g>
<g class="pl-move"><g transform="translate(0 2)">
  <polygon class="pl-beam" points="73,14.5 122,-6 122,38" fill="url(#ID-beam)"/>
  <rect x="17" y="10" width="54" height="10" rx="2.5" fill="url(#ID-dark)" stroke="#59616b" stroke-width="0.5"/>
  <line x1="20" y1="11.8" x2="68" y2="11.8" stroke="#ffffff" stroke-opacity=".22" stroke-width="0.8" stroke-linecap="round"/>
  <g stroke="#0d0f12" stroke-width="0.7"><line x1="23" y1="14" x2="23" y2="18"/><line x1="26" y1="14" x2="26" y2="18"/><line x1="29" y1="14" x2="29" y2="18"/></g>
  <rect x="69" y="11.5" width="4" height="6" rx="1" fill="#2a2f36"/>
  <circle class="pl-lens" cx="72.5" cy="14.5" r="2.6" fill="#3a4350" stroke="#7d8794" stroke-width="0.6"/>
  <rect x="10" y="20" width="66" height="4" fill="url(#ID-plaster)" stroke="#aab2bc" stroke-width="0.4"/>
</g></g>
<rect x="0" y="18" width="10" height="8" fill="url(#ID-plaster)"/>
<rect x="76" y="18" width="44" height="8" fill="url(#ID-plaster)"/>
<line x1="0" y1="26" x2="10" y2="26" stroke="#aab2bc" stroke-width="0.6"/>
<line x1="76" y1="26" x2="120" y2="26" stroke="#aab2bc" stroke-width="0.6"/>`;
