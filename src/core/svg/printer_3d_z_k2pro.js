/* Creality K2 Pro (+ CFS), option model: k2pro_svg (alias k2pro). Drawn in SVG, no photo.
   As on the real printer, the head stays at the top and sweeps while the bed goes down as the part grows (--pr: 0 to 1).
   The four CFS spools reuse the P1S classes (.p1-sp), so they take the colours of `ams` (--ams1 to --ams4) and outline the active one.
   Loaded last of the printer_3d files (alphabetical order): it wraps SVG.printer_3d. */
const k2proSvg = () => {
  const spool = (i) => {
    const x = 29.5 + i * 15.6, w = 13.4;
    return `<g class="p1-sp p1-sp${i + 1}"><path d="M${x + 1.6} 8H${x + w - 1.6}V31H${x + 1.6}Z" style="fill:var(--ams${i + 1}, ${["var(--fil)", "#2fb34a", "#c04be0", "#2f6fd6"][i]})"/>
<g clip-path="url(#ID-k2s${i})"><g class="p1-wind">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${x + 1.6}" y="${4 + k * 4}" width="${w - 3.2}" height="1.1" fill="#fff" opacity=".32"/>`).join("")}</g></g>
<rect x="${x + 1.6}" y="8" width="${w - 3.2}" height="23" fill="url(#ID-k2round)"/>
<rect x="${x}" y="5.6" width="1.9" height="26" rx=".9" fill="#3b4148"/><rect x="${x + w - 1.9}" y="5.6" width="1.9" height="26" rx=".9" fill="#3b4148"/>
<rect x="${x + .4}" y="6.4" width=".5" height="24" rx=".2" fill="#fff" opacity=".22"/>
<path class="p1-act" d="M${x - .4} 5.2H${x + w + .4}V31H${x - .4}Z"/></g>`;
  };
  return `<defs>${DEFS}
<linearGradient id="ID-fil" x1="0" x2="1"><stop offset="0" style="stop-color:color-mix(in srgb, var(--fil) 65%, #000)"/><stop offset=".42" style="stop-color:var(--fil)"/><stop offset="1" style="stop-color:color-mix(in srgb, var(--fil) 60%, #000)"/></linearGradient>
<linearGradient id="ID-k2frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d3d7dc"/><stop offset=".45" stop-color="#a3a9b0"/><stop offset="1" stop-color="#7b8189"/></linearGradient>
<linearGradient id="ID-k2glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262b31"/><stop offset="1" stop-color="#0b0d10"/></linearGradient>
<linearGradient id="ID-k2round" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="ID-k2dome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd6de" stop-opacity=".34"/><stop offset=".3" stop-color="#5a626b" stop-opacity=".16"/><stop offset="1" stop-color="#14171a" stop-opacity=".3"/></linearGradient>
<linearGradient id="ID-k2rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7eb"/><stop offset="1" stop-color="#767d85"/></linearGradient>
<linearGradient id="ID-k2pei" x1="0" x2="1"><stop offset="0" stop-color="#4a4030"/><stop offset=".5" stop-color="#8a754c"/><stop offset="1" stop-color="#4a4030"/></linearGradient>
<radialGradient id="ID-k2lamp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".5" stop-color="#dfe9ff" stop-opacity=".22"/><stop offset="1" stop-color="#dfe9ff" stop-opacity="0"/></radialGradient>
<radialGradient id="ID-glow"><stop offset="0" style="stop-color:var(--p3-tip)"/><stop offset=".4" style="stop-color:var(--p3-tip)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--p3-tip)" stop-opacity="0"/></radialGradient>
<pattern id="ID-layers" width="4" height="1.3" patternUnits="userSpaceOnUse"><rect width="4" height=".5" fill="#000" opacity=".2"/></pattern>
<clipPath id="ID-k2win"><rect x="20" y="57" width="80" height="68" rx="2.6"/></clipPath>
${[0, 1, 2, 3].map((i) => `<clipPath id="ID-k2s${i}"><rect x="${31.1 + i * 15.6}" y="8" width="10.2" height="23"/></clipPath>`).join("")}
<clipPath id="ID-obj"><rect class="objclip" data-b="114" data-h="32" x="40" y="114" width="40" height="0"/></clipPath></defs>
<ellipse cx="60" cy="134.5" rx="52" ry="3.6" fill="url(#ID-shadow)"/>
<g class="p3-k2pro">
<path d="M26 32V13Q26 3 36 3H84Q94 3 94 13V32Z" fill="#1b1f23"/>
${[0, 1, 2, 3].map(spool).join("")}
<path d="M26 32V13Q26 3 36 3H84Q94 3 94 13V32Z" fill="url(#ID-k2dome)" stroke="#8b929a" stroke-opacity=".7" stroke-width=".6"/>
<path d="M33 5.4H78" stroke="#fff" stroke-opacity=".5" stroke-width=".9" stroke-linecap="round"/>
<path d="M22 29.5Q22 28 23.5 28H96.5Q98 28 98 29.5V44H22Z" fill="url(#ID-k2frame)" stroke="#6b7178" stroke-width=".5"/>
<rect x="27" y="31" width="66" height="11" rx="1.8" fill="#14171a"/><rect x="27" y="31" width="66" height=".8" rx=".4" fill="#fff" opacity=".14"/>
${[0, 1, 2, 3].map((i) => `<circle cx="${36.2 + i * 15.6}" cy="33.6" r=".7" fill="#59616a"/>`).join("")}
<rect x="54.5" y="35.4" width="11" height="4.8" rx=".8" fill="#0a1a12"/><rect class="k2-cfs" x="56" y="36.9" width="4" height="1.8" rx=".4"/><rect class="k2-cfs" x="61.4" y="36.9" width="2.6" height="1.8" rx=".4"/>
<rect x="13" y="44" width="94" height="87" rx="5" fill="url(#ID-k2frame)" stroke="#646a71" stroke-width=".6"/>
<path d="M17.5 45H102.5" stroke="#fff" stroke-opacity=".6" stroke-width=".9" stroke-linecap="round"/>
<text x="19.5" y="50" font-size="3.6" font-weight="700" letter-spacing=".35" fill="#3a4047">CREALITY</text><text x="19.5" y="54" font-size="2.9" font-weight="700" fill="#3a4047">K2 Pro</text>
<rect x="18.6" y="55.6" width="82.8" height="70.8" rx="3.6" fill="#0c0e11"/><rect x="20" y="57" width="80" height="68" rx="2.6" fill="url(#ID-k2glass)"/>
<g clip-path="url(#ID-k2win)">
<path d="M31 60V125M89 60V125" stroke="#4b525a" stroke-width="1.6"/><path d="M60 78V125" stroke="#2f353b" stroke-width="1.6"/>
<rect class="p1-lamp" x="20" y="57" width="80" height="68" fill="url(#ID-k2lamp)"/><rect class="p1-lamp" x="42" y="58" width="36" height="1.4" rx=".7" fill="#fff"/>
<g class="k2-bed">
  <rect x="28" y="116.6" width="64" height="3" rx="1" fill="#353b42"/><rect x="31" y="114" width="58" height="2.8" rx=".8" fill="url(#ID-k2pei)" stroke="#1c1a15" stroke-width=".3"/>
  <g class="bedheat"><path d="M42 112q-2-3 0-6t0-6"/><path d="M54 112q-2-3 0-6t0-6"/><path d="M66 112q-2-3 0-6t0-6"/><path d="M78 112q-2-3 0-6t0-6"/></g>
  <g clip-path="url(#ID-obj)"><g class="object"><path d="M50 114C47 106 46 100 49 93C51 88 53 85 53 82H67C67 85 69 88 71 93C74 100 73 106 70 114Z" fill="url(#ID-fil)"/><path d="M50 114C47 106 46 100 49 93C51 88 53 85 53 82H67C67 85 69 88 71 93C74 100 73 106 70 114Z" fill="url(#ID-layers)"/></g></g>
</g>
<rect x="20" y="64.6" width="80" height="2" fill="url(#ID-k2rod)"/><rect x="20" y="68.4" width="80" height="1.4" fill="url(#ID-k2rod)" opacity=".75"/>
<g class="k2-head">
  <path d="M60 62Q70 55 82 57" fill="none" stroke="#e9ecef" stroke-opacity=".55" stroke-width="1.1" stroke-linecap="round"/>
  <rect x="54" y="61" width="12" height="14.6" rx="2.4" fill="#b4bac1" stroke="#6b7178" stroke-width=".4"/><rect x="55.6" y="62.6" width="8.8" height="6.4" rx="1.4" fill="#2a2f35"/>
  <path d="M60 63.6L62 68H58Z" fill="none" stroke="#c9ced4" stroke-width=".6" stroke-linejoin="round"/>
  <path d="M56.6 71h6.8M56.6 72.8h6.8" stroke="#6b7178" stroke-width=".6"/>
  <path d="M58 75.6H62L60.8 78.6H59.2Z" fill="#c9a43a" stroke="#8a6d1f" stroke-width=".3"/><circle class="p3-tip" cx="60" cy="78.6" r="4.4" fill="url(#ID-glow)"/>
</g></g>
<path d="M27 125L45 57H55L37 125Z" fill="#fff" opacity=".05"/><path d="M58 125L76 57H79L61 125Z" fill="#fff" opacity=".04"/>
<rect x="98.6" y="82" width="3" height="19" rx="1.4" fill="#c3c8ce" stroke="#6b7178" stroke-width=".4"/>
<g><rect x="80" y="40.4" width="31" height="13.6" rx="2" fill="#15181b" stroke="#50565d" stroke-width=".5"/>
<text class="lcd k2-lcd" x="95.5" y="46" text-anchor="middle" dominant-baseline="central" fill="#7ec8e3">OFF</text>
<g class="p3-bar"><rect x="84" y="50.6" width="23" height="1.5" rx=".7" fill="#3a3f47"/><rect class="p3-bar-fill" x="84" y="50.6" width="23" height="1.5" rx=".7" fill="#3ddc84"/></g></g>
<rect x="20" y="130.6" width="11" height="3" rx="1.2" fill="#2a2e33"/><rect x="89" y="130.6" width="11" height="3" rx="1.2" fill="#2a2e33"/>
</g>`;
};
const P3D_ALIAS_K2PRO = { k2pro: 1, k2prosvg: 1, k2procombo: 1, crealityk2pro: 1, crealityk2prosvg: 1, crealityk2procombo: 1 };
const P3D_BEFORE_K2PRO = SVG.printer_3d;
SVG.printer_3d = (c) => (P3D_ALIAS_K2PRO[String((c && c.model) || "").toLowerCase().replace(/[^a-z0-9]/g, "")] ? k2proSvg() : P3D_BEFORE_K2PRO(c));
