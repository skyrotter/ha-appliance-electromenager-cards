/* Chauffe-eau à cuve haute nord-américain (option model: tall_tank, #989) : cuve haute et étroite, arrivée d'eau froide (bleu) et
   départ d'eau chaude (rouge) sur le dessus, soupape de sécurité (T&P) sur le côté avec son tuyau d'évacuation, robinet de vidange
   en bas et deux trappes d'accès aux éléments chauffants (haut et bas) qui rougeoient en chauffe. */
const HW_PREV = SVG.water_heater;
SVG.water_heater = (c = {}) => {
  const k = String(c.model || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!["talltank", "tall", "tank60", "na", "northamerican"].includes(k)) return HW_PREV(c);
  const tank = "M36 30q0-11 24-11t24 11v94q0 5-24 5t-24-5z";
  return `<defs>${DEFS}
<linearGradient id="ID-cyl" x1="0" x2="1"><stop offset="0" stop-color="#bfc5cb"/><stop offset=".3" stop-color="#fbfbfc"/><stop offset=".62" stop-color="#e9ecef"/><stop offset="1" stop-color="#a7aeb5"/></linearGradient>
<linearGradient id="ID-copper" x1="0" x2="1"><stop offset="0" stop-color="#a0603a"/><stop offset=".45" stop-color="#e2a477"/><stop offset="1" stop-color="#8a4f2e"/></linearGradient>
<linearGradient id="ID-brass" x1="0" x2="1"><stop offset="0" stop-color="#8a6d1f"/><stop offset=".5" stop-color="#e3c25a"/><stop offset="1" stop-color="#8a6d1f"/></linearGradient>
<linearGradient id="ID-hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5484d"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient>
<radialGradient id="ID-el"><stop offset="0" stop-color="#ffd2b0"/><stop offset=".5" stop-color="#ff6a2a"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></radialGradient>
<clipPath id="ID-tank"><path d="${tank}"/></clipPath></defs>
<g class="hw-waves">
  <path d="M42 18q-3-3 0-6t0-6"/><path d="M60 15q-3-3 0-6t0-6"/><path d="M78 18q-3-3 0-6t0-6"/>
</g>
<ellipse cx="60" cy="133" rx="30" ry="3.6" fill="url(#ID-shadow)"/>
<rect x="48" y="0" width="5" height="22" fill="url(#ID-copper)"/><rect x="67" y="0" width="5" height="22" fill="url(#ID-copper)"/>
<rect x="47" y="9" width="7" height="3" rx="1" fill="#3e8ed0"/><rect x="66" y="9" width="7" height="3" rx="1" fill="#e5484d"/>
<path d="${tank}" fill="url(#ID-cyl)" stroke="#a7aeb5" stroke-width=".8"/>
${c.hot_water_level || c.hot_water_volume ? `<g class="hw-level" clip-path="url(#ID-tank)"><rect x="36" y="19" width="48" height="110" fill="#3e8ed0" opacity=".2"/><rect class="hw-hot" x="36" y="19" width="48" height="110" fill="url(#ID-hot)" opacity=".45"/></g>` : ""}
<path d="M36 30q0 6 24 6t24-6" fill="none" stroke="#b7bec5" stroke-width=".8"/>
<path d="M36 119q0 5 24 5t24-5v5q0 5-24 5t-24-5z" fill="#5d646c"/>
<rect x="45" y="18" width="11" height="4" rx="1.4" fill="url(#ID-brass)"/><rect x="64" y="18" width="11" height="4" rx="1.4" fill="url(#ID-brass)"/>
<rect x="82" y="33" width="7" height="6" rx="1.2" fill="url(#ID-brass)" stroke="#6d5618" stroke-width=".3"/><rect x="84" y="29" width="3" height="4" rx=".8" fill="#c9a43a"/>
<path d="M88.5 37h2.5v86" fill="none" stroke="url(#ID-copper)" stroke-width="2.6" stroke-linejoin="round"/>
<rect x="56" y="112" width="8" height="5" rx="1.2" fill="url(#ID-brass)" stroke="#6d5618" stroke-width=".3"/><rect x="58.6" y="117" width="2.8" height="3" fill="#9aa2ab"/>
<g class="hw-panel"><rect x="49" y="46" width="22" height="16" rx="2.4" fill="#eef1f4" stroke="#aeb5bc" stroke-width=".6"/>
  <ellipse class="hw-el" cx="60" cy="54" rx="9" ry="6.5" fill="url(#ID-el)"/>
  <text class="gauge-txt" x="60" y="56" text-anchor="middle">--°</text></g>
<g class="hw-panel"><rect x="49" y="90" width="22" height="16" rx="2.4" fill="#eef1f4" stroke="#aeb5bc" stroke-width=".6"/>
  <ellipse class="hw-el hw-el2" cx="60" cy="98" rx="9" ry="6.5" fill="url(#ID-el)"/><circle class="hw-led" cx="66.5" cy="102" r="1.5"/></g>
<rect x="45" y="68" width="13" height="16" rx="1" fill="#f6d84a" stroke="#c9a43a" stroke-width=".4"/>
<path d="M47 71.5h9M47 74h9M47 76.5h6M47 80h9" stroke="#3a4148" stroke-width=".7"/>
<path d="M40 38q3-5 5-1" stroke="#fff" stroke-opacity=".9" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<rect x="39" y="34" width="4.5" height="82" rx="2.2" fill="#fff" opacity=".35"/>
${typeof HW_LEAK === "function" ? HW_LEAK(c) : ""}`;
};
