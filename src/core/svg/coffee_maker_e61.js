/* Machine expresso à porte-filtre, groupe E61 (option style: e61) : dessin vectoriel inspiré des machines inox type Isomac.
   Calques animés : voyants rouges, manomètre, deux filets de café sous les becs, tasse qui se remplit, vapeur. */
const CF_E61_PREV = SVG.coffee_maker;
SVG.coffee_maker = (c) => {
  if (cfStyle(c) !== "e61") return CF_E61_PREV(c);
  const toggle = (x) => `<path d="M${x} 24l2.6-7" stroke="url(#ID-chrome)" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x}" cy="25" r="3" fill="url(#ID-chrome)" stroke="#6f7780" stroke-width=".5"/>
<circle class="cf-led" cx="${x + 10}" cy="23" r="3.3"/><circle cx="${x + 10}" cy="23" r="3.3" fill="none" stroke="#c9ced4" stroke-width=".9"/>`;
  return `<defs>${DEFS}
<linearGradient id="ID-cof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a24"/><stop offset=".15" stop-color="#4a2a14"/><stop offset="1" stop-color="#2a170b"/></linearGradient>
<linearGradient id="ID-mug" x1="0" x2="1"><stop offset="0" stop-color="#e9ecef"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5db"/></linearGradient>
<clipPath id="ID-cup"><path d="M52 90h18l-1.6 13q-.6 2.4-3 2.4h-8.8q-2.4 0-3-2.4z"/></clipPath></defs>
<g class="cf s-e61">
<ellipse cx="60" cy="134" rx="52" ry="4.5" fill="url(#ID-shadow)"/>
<rect x="36" y="8" width="62" height="3" rx="1.5" fill="url(#ID-chrome)"/>
<path d="M36 12h62l8 6v88h-8H36z" fill="url(#ID-inox)" stroke="#7d858e" stroke-width=".6"/>
<path d="M98 12l8 6v88h-8z" fill="#aeb5bc" stroke="#7d858e" stroke-width=".5"/>
<path d="M102 36h2M102 41h2M102 46h2M102 51h2" stroke="#4f5760" stroke-width="1.4" stroke-linecap="round"/>
<path d="M39 14v90" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
${toggle(46)}${toggle(65)}${toggle(84)}
<path d="M30 36q-1-6 5-6l7 .5v7l-7 .5q-5 0-5-2z" fill="#15181b"/><circle cx="29" cy="33" r="4.4" fill="#15181b" stroke="#3d444c" stroke-width=".5"/>
<path d="M36 36q-14 1-14 16v30" fill="none" stroke="url(#ID-chrome)" stroke-width="2.6" stroke-linecap="round"/><path d="M22 82v4" stroke="#9aa2ab" stroke-width="2.6" stroke-linecap="round"/>
<rect x="44" y="50" width="42" height="14" rx="4" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<rect x="50" y="42" width="11" height="10" rx="3" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/><rect x="66" y="42" width="11" height="10" rx="3" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<path d="M86 55h9" stroke="#15181b" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="55" r="2.6" fill="#15181b"/>
<circle cx="86" cy="40" r="7.4" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".6"/><circle cx="86" cy="40" r="5.6" fill="#f4f6f8"/>
<path d="M86 40l-3.4-3.8" class="cf-needle" stroke="#c0392b" stroke-width="1" stroke-linecap="round"/><circle cx="86" cy="40" r=".9" fill="#3a424b"/>
<rect x="50" y="64" width="30" height="5" rx="2" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<path d="M50 66.5L24 72q-6 1.5-6 5t6 3.2l26-5z" fill="#15181b" stroke="#2a2f35" stroke-width=".5"/>
<rect x="55" y="69" width="4" height="10" rx="1.4" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".4"/><rect x="66" y="69" width="4" height="10" rx="1.4" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".4"/>
<path class="cf-stream" d="M57 80v14"/><path class="cf-stream" d="M68 80v14"/>
<path d="M52 90h18l-1.6 13q-.6 2.4-3 2.4h-8.8q-2.4 0-3-2.4z" fill="url(#ID-mug)" stroke="#aab2ba" stroke-width=".5"/>
<g clip-path="url(#ID-cup)"><rect class="cf-level" x="51" y="90" width="20" height="16" fill="url(#ID-cof)"/></g>
<ellipse cx="61" cy="90" rx="9" ry="1.3" fill="#9aa2ab" opacity=".5"/>
<rect x="40" y="94" width="10" height="5" rx="1" fill="#0c0e10"/><path d="M42 98.5v-3M44 98.5v-3M46 98.5v-3M48 98.5v-3" stroke="#e8eaed" stroke-width=".7"/>
<path d="M36 106h70" stroke="#6f7780" stroke-width=".6"/>
<rect x="14" y="106" width="88" height="15" rx="2" fill="url(#ID-inox)" stroke="#7d858e" stroke-width=".6"/>
<rect x="18" y="106" width="70" height="3.5" fill="#15181b"/><rect x="18" y="106" width="70" height="3.5" fill="url(#ID-holes)"/>
<rect x="20" y="121" width="5" height="4" rx="1" fill="url(#ID-chrome)"/><rect x="90" y="121" width="5" height="4" rx="1" fill="url(#ID-chrome)"/>
<g class="cf-steam"><path d="M57 86q-3-5 0-9t0-9"/><path d="M66 86q-3-5 0-9t0-9"/></g>
</g>`;
};
