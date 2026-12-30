/* Carte « Chaudière à gaz » — custom:appliance-gas-boiler-card
 * Chaudière murale gaz : flamme bleue sur rampe de brûleur, circuit départ/retour qui
 * change de couleur avec la température, arrivée gaz, ECS, manomètre, fumées. Températures eau chaude / eau froide
 * sur les tuyaux et boucle de circulation animée quand la pompe de circulation tourne (entity_circulator).
 */
(() => {
  const TAG = 'appliance-gas-boiler-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n gas_boiler*/{};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--gb-heat:var(--appliance-heat-color,#ff8a3d);--gb-cold:var(--appliance-cold-color,#2b9af9);
  --gb-alert:var(--appliance-alert-color,#db4437);--gb-ok:var(--appliance-ok-color,#43a047);--gb-flow:#3b8fe8;--gb-ret:#3b8fe8;--mod:1}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.heating .badge{background:color-mix(in srgb,var(--gb-heat) 22%,transparent);color:var(--gb-heat)}
.dhw .badge{background:color-mix(in srgb,var(--gb-cold) 22%,transparent);color:var(--gb-cold)}
.alarm .badge{background:color-mix(in srgb,var(--gb-alert) 22%,transparent);color:var(--gb-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--gb-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(100% * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}

/* ---- illustration ---- */
.flame{transform-box:fill-box;transform-origin:50% 100%;opacity:0;transform:scaleY(.1)}
.burning .flame{opacity:1;transform:scaleY(calc(.45 + .55*var(--mod)));animation:flick .45s ease-in-out infinite alternate}
.burning .flame:nth-child(odd){animation-duration:.33s;animation-delay:-.1s}
.burning .flame:nth-child(3n){animation-duration:.52s;animation-delay:-.2s}
@keyframes flick{0%{transform:scaleY(calc(.45 + .55*var(--mod)))}100%{transform:scaleY(calc(.3 + .5*var(--mod))) scaleX(1.12)}}
.glow{opacity:0;transition:opacity .6s}
.burning .glow{opacity:calc(.35 + .45*var(--mod));animation:pulse 1.6s ease-in-out infinite alternate}
@keyframes pulse{to{opacity:calc(.2 + .35*var(--mod))}}
.puff{opacity:0;transform-box:fill-box;transform-origin:center}
.burning .puff{animation:rise 3.2s ease-out infinite}
.burning .puff:nth-child(2){animation-delay:-1.1s}.burning .puff:nth-child(3){animation-delay:-2.1s}
@keyframes rise{0%{opacity:0;transform:translate(0,8px) scale(.5)}20%{opacity:.7}100%{opacity:0;transform:translate(10px,-34px) scale(1.9)}}
.dash{stroke-dasharray:3 8;opacity:0}
.pump .dash.ch,.burning .dash.gas,.dhw .dash.dhw{opacity:.9}
.dash.down{animation:dd 1s linear infinite}
.dash.up{animation:du 1s linear infinite}
@keyframes dd{to{stroke-dashoffset:-11}}
@keyframes du{to{stroke-dashoffset:11}}
.dash.circ{stroke:#ffb74d;opacity:0}.circ .dash.circ,.circ .dash.dhw{opacity:.9}
.circloop{opacity:0;transition:opacity .4s}.circ .circloop{opacity:1}
.circ .tile[data-k="circulation"] ha-icon{color:#ffa726}
.wtxt{font:700 9px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;paint-order:stroke;stroke:var(--card-background-color,#fff);stroke-width:2.5px}
.wtxt.hot{fill:#e5392b}.wtxt.cold{fill:#2b9af9}
.noanim *{animation:none!important}
.noanim .flame{transform:scaleY(calc(.45 + .55*var(--mod)))}
.led{fill:#6b7480}
.heating .led{fill:#ff8a3d}.dhw .led{fill:#3fa3ff}.standby .led{fill:#43a047}.alarm .led{fill:#db4437;animation:blink .8s steps(2) infinite}
@keyframes blink{50%{opacity:.15}}
.dsp{fill:#7fe3ff;font:700 15px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.alarm .dsp{fill:#ffb74d}.off .dsp{fill:#3b4a5c}

/* ---- modèle photo ---- */
.photo svg{max-width:calc(100% * var(--illus-scale,.75))}
.pv-led{fill:#27e052;opacity:0}.standby .pv-led,.heating .pv-led,.dhw .pv-led{opacity:1}.standby .pv-led{opacity:.55}.alarm .pv-led{fill:#ff3b30;opacity:1;animation:blink .8s steps(2) infinite}
.pv-leaf-on{fill:#27e052;stroke:#27e052}.pv-leaf-off{fill:#2c3a30;stroke:#2c3a30}
.pv-d{stroke-dasharray:2 52;opacity:0}
.circ .pv-circ,.circ .pv-dhw{opacity:.95}.pv-loop{opacity:0;transition:opacity .4s}.circ .pv-loop{opacity:.9}
.pv-tag rect{fill:rgba(8,12,18,.85);stroke-width:4}.pv-tag text{fill:#fff;font:600 38px Roboto,system-ui,sans-serif;text-anchor:middle}
#pv-th rect{stroke:#e5392b}#pv-tc rect{stroke:#2b9af9}#pv-tr rect{stroke:#ffa726}
.heating .pv-heat,.dhw .pv-dhw{opacity:.95}
.pv-fw{animation:pvfw 1.3s linear infinite}.pv-dn{animation:pvfw 1.3s linear infinite}.pv-up{animation:pvup 1.3s linear infinite}
@keyframes pvfw{to{stroke-dashoffset:-54}}@keyframes pvup{to{stroke-dashoffset:54}}
.pv-sp{opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.burning .pv-sp{animation:pvrise 3.6s ease-out infinite}.burning .pv-sp:nth-child(2){animation-delay:-1.2s}.burning .pv-sp:nth-child(3){animation-delay:-2.4s}
@keyframes pvrise{0%{opacity:0;transform:translate(0,30px) scale(.5)}25%{opacity:.8}100%{opacity:0;transform:translate(30px,-110px) scale(1.7)}}
#pv-pbg{fill:rgba(8,12,18,.82);stroke:#43a047;stroke-width:3}.pv-plow #pv-pbg{stroke:#db4437}
#pv-pv{fill:#fff;font:600 30px Roboto,system-ui,sans-serif}.pv-plow #pv-pv{fill:#ffb4ab}
.noanim .pv-d,.noanim .pv-sp{animation:none!important}
.needle{transform-origin:172px 66px;transition:transform .8s}
.off .body-shade{opacity:.55}

/* ---- Worcester Bosch Greenstar 4000 (drawing) ---- */
.greenstar svg{max-width:calc(100% * var(--illus-scale,.68))}
.wg-scr{transition:opacity .4s}.off .wg-scr{opacity:0}.off .wg-key{opacity:.25}
.wg-burn{fill:#39424d;transition:fill .4s}.burning .wg-burn{fill:#ff9d3c}
.wg-halo,.wg-heat,.wg-tap,.wg-warn{opacity:0;transition:opacity .4s}
.burning .wg-halo{opacity:.9}
.heating .wg-heat,.dhw .wg-tap{opacity:1}.alarm .wg-warn{opacity:1;animation:blink .8s steps(2) infinite}
.alarm .wg-val{opacity:0}.standby .wg-val{opacity:.8}
.wg-glow{opacity:0;transition:opacity .8s;transform-box:fill-box;transform-origin:50% 100%}
.burning .wg-glow{opacity:calc(.45 + .55*var(--mod));transform:scaleY(calc(.6 + .4*var(--mod)))}
.wg-fl{opacity:0;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(.1);transition:opacity .6s}
.burning .wg-fl{opacity:.85;transform:scaleY(calc(.4 + .6*var(--mod)));animation:wgfl .9s ease-in-out infinite alternate}
.burning .wg-fl:nth-child(even){animation-duration:.7s;animation-delay:-.3s}.burning .wg-fl:nth-child(3n){animation-duration:1.1s;animation-delay:-.6s}
@keyframes wgfl{to{transform:scaleY(calc(.33 + .5*var(--mod))) scaleX(1.08)}}
.pump:not(.dhw) .wg-ch{opacity:.9}
.alarm .wg-rim{stroke:#ff4a3d;stroke-width:1.1}
.greenstar .puff{animation-name:wgrise}
@keyframes wgrise{0%{opacity:0;transform:translate(0,4px) scale(.5)}25%{opacity:.8}100%{opacity:0;transform:translate(6px,-20px) scale(1.5)}}
@media (prefers-reduced-motion:reduce){.greenstar svg *{animation:none!important}}
`;

  const SVG = `
<svg viewBox="0 0 240 212" role="img" aria-label="gas boiler">
 <defs>
  <linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dfe6"/></linearGradient>
  <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1239ff"/><stop offset=".5" stop-color="#3fa3ff"/><stop offset="1" stop-color="#c9f2ff"/></linearGradient>
  <radialGradient id="gl" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#4aa8ff" stop-opacity=".85"/><stop offset=".6" stop-color="#2b6cff" stop-opacity=".25"/><stop offset="1" stop-color="#2b6cff" stop-opacity="0"/></radialGradient>
  <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e59a5a"/><stop offset="1" stop-color="#a45a28"/></linearGradient>
 </defs>
 <!-- conduit de fumées -->
 <rect x="112" y="8" width="16" height="36" rx="2" fill="#cdd3da" stroke="#9aa3ad" stroke-width="1"/>
 <rect x="108" y="4" width="24" height="7" rx="2" fill="#b4bcc5" stroke="#8f98a3" stroke-width="1"/>
 <g fill="#e8eef4"><circle class="puff" cx="120" cy="6" r="5"/><circle class="puff" cx="118" cy="6" r="4"/><circle class="puff" cx="123" cy="6" r="4.5"/></g>
 <!-- caisson -->
 <rect x="48" y="42" width="144" height="116" rx="11" fill="#000" opacity=".12" transform="translate(2 3)"/>
 <rect class="body-shade" x="44" y="40" width="152" height="116" rx="11" fill="url(#body)" stroke="#aeb6c0" stroke-width="1.2"/>
 <!-- bandeau de commande -->
 <rect x="56" y="48" width="70" height="26" rx="5" fill="#0e1b2c" stroke="#27394f"/>
 <text class="dsp" x="91" y="67" id="dsp">--</text>
 <circle class="led" cx="136" cy="55" r="3.4"/>
 <circle cx="138" cy="67" r="4.5" fill="#c8cfd7" stroke="#9aa3ad"/><circle cx="152" cy="67" r="4.5" fill="#c8cfd7" stroke="#9aa3ad"/>
 <!-- manomètre -->
 <circle cx="172" cy="66" r="15" fill="#f6f8fa" stroke="#9aa3ad" stroke-width="1.4"/>
 <path d="M160.5 73 A13 13 0 0 1 183.5 73" fill="none" stroke="#e1e5ea" stroke-width="3"/>
 <path id="okarc" d="M165 63 A13 13 0 0 1 179 63" fill="none" stroke="#43a047" stroke-width="3" stroke-linecap="round"/>
 <line class="needle" id="needle" x1="172" y1="66" x2="172" y2="55" stroke="#db4437" stroke-width="1.8" stroke-linecap="round"/>
 <circle cx="172" cy="66" r="2.2" fill="#444"/>
 <!-- fenêtre de combustion -->
 <rect x="56" y="82" width="128" height="62" rx="7" fill="#0f1620" stroke="#2a3340" stroke-width="1.5"/>
 <!-- échangeur cuivre -->
 <g fill="none" stroke="url(#cu)" stroke-width="3" stroke-linecap="round" opacity=".95">
  <path d="M66 90 H174"/><path d="M66 97 H174"/><path d="M66 104 H174"/>
 </g>
 <g stroke="#e5a468" stroke-width="1" opacity=".6"><path d="M70 88 v18 M82 88 v18 M94 88 v18 M106 88 v18 M118 88 v18 M130 88 v18 M142 88 v18 M154 88 v18 M166 88 v18"/></g>
 <rect class="glow" x="56" y="82" width="128" height="62" rx="7" fill="url(#gl)"/>
 <!-- rampe de brûleur + flammes -->
 <g id="flames"></g>
 <rect x="66" y="130" width="108" height="8" rx="3" fill="#6a7480" stroke="#4a535e"/>
 <g fill="#2a323b" id="ports"></g>
 <path d="M62 86 L84 86 L62 108Z" fill="#fff" opacity=".07"/>
 <!-- platine -->
 <rect x="44" y="156" width="152" height="9" rx="3" fill="#aab3bd"/>
 <!-- boucle de circulation eau chaude (sous le gaz) -->
 <path class="circloop" d="M91 202V205Q91 210 96 210H144Q149 210 149 205V202" fill="none" stroke="#f0883e" stroke-width="5" stroke-linecap="round"/>
 <!-- tuyauteries -->
 <g stroke-linecap="round">
  <line x1="62" y1="165" x2="62" y2="202" style="stroke:var(--gb-flowc,#3b8fe8)" stroke-width="8"/>
  <line x1="91" y1="165" x2="91" y2="202" stroke="#f0883e" stroke-width="8"/>
  <line x1="120" y1="165" x2="120" y2="202" stroke="#f5c518" stroke-width="8"/>
  <line x1="149" y1="165" x2="149" y2="202" stroke="#3b8fe8" stroke-width="8"/>
  <line x1="178" y1="165" x2="178" y2="202" style="stroke:var(--gb-retc,#3b8fe8)" stroke-width="8"/>
 </g>
 <g fill="#8c95a0"><rect x="57" y="172" width="10" height="5" rx="1"/><rect x="86" y="172" width="10" height="5" rx="1"/><rect x="115" y="172" width="10" height="5" rx="1"/><rect x="144" y="172" width="10" height="5" rx="1"/><rect x="173" y="172" width="10" height="5" rx="1"/></g>
 <g stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none">
  <line class="dash ch down" x1="62" y1="167" x2="62" y2="200"/>
  <line class="dash dhw down" x1="91" y1="167" x2="91" y2="200"/>
  <line class="dash gas up" x1="120" y1="200" x2="120" y2="167"/>
  <line class="dash dhw up" x1="149" y1="200" x2="149" y2="167"/>
  <path class="dash circ" d="M91 200V205Q91 210 96 210H144Q149 210 149 205V200"/>
  <line class="dash ch up" x1="178" y1="200" x2="178" y2="167"/>
 </g>
  <text class="wtxt hot" id="wth" x="91" y="190"></text><text class="wtxt cold" id="wtc" x="149" y="190"></text>
</svg>`;


  /* ---- modèle photo : Vaillant ecoTEC plus (scène entière 1024 × 1536, coordonnées de la photo) ----
   * Calques : écran (température de départ, extérieur, heure, feuille), tuyaux animés (circuit rouge, eau chaude, eau froide, retour),
   * panache de condensation au-dessus du conduit, barre de LED du boîtier mural, pression au-dessus du vase d'expansion. */
  const VAILLANT_IMG = 'data:image/webp;base64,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';
  const VAILLANT = `
<svg viewBox="0 -130 1024 1666" role="img" aria-label="Vaillant ecoTEC plus" class="pv">
 <defs><clipPath id="pv-clip"><rect x="0" y="0" width="1024" height="1536" rx="40"/></clipPath>
  <radialGradient id="pv-puff"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <g class="pv-steam"><circle class="pv-sp" cx="490" cy="0" r="58" fill="url(#pv-puff)"/><circle class="pv-sp" cx="520" cy="0" r="50" fill="url(#pv-puff)"/><circle class="pv-sp" cx="500" cy="0" r="64" fill="url(#pv-puff)"/></g>
 <image href="${VAILLANT_IMG}" width="1024" height="1536" clip-path="url(#pv-clip)"/>
 <g clip-path="url(#pv-clip)">
  <!-- boîtier mural : barre de LED -->
  <rect x="114" y="759" width="106" height="9" rx="4.5" fill="#b9bcc4" stroke="#7b7f88" stroke-width="1.2"/>
  <rect id="pv-led" class="pv-led" x="115.5" y="760.5" width="0" height="6" rx="3"/>
  <!-- écran -->
  <g id="pv-screen">
   <rect x="446" y="770" width="132" height="26" fill="#000"/><rect x="480" y="796" width="70" height="42" fill="#02060a"/><rect x="418" y="800" width="34" height="30" fill="#02060a"/>
   <g id="pv-top" fill="#fff" font-family="Roboto,system-ui,sans-serif" font-size="15" font-weight="500">
    <g id="pv-out"><path d="M455 774v9.5a3.8 3.8 0 1 0 3.6 0V774a1.8 1.8 0 0 0-3.6 0z" fill="none" stroke="#fff" stroke-width="1.5"/><text id="pv-outv" x="463" y="788">--</text></g>
    <g id="pv-clk"><circle cx="527" cy="780.5" r="6" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M527 777v4l2.8 1.6" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><text id="pv-time" x="536" y="788">--:--</text></g>
   </g>
   <text id="pv-val" x="525" y="829" text-anchor="end" fill="#fff" font-family="Roboto,system-ui,sans-serif" font-size="40" font-weight="500">--</text>
   <text id="pv-unit" x="528" y="812" fill="#fff" font-family="Roboto,system-ui,sans-serif" font-size="17">°C</text>
   <path id="pv-leaf" d="M432.5 826c-8-8-9-15 8-19 2 11-1 17-8 19zM430 828l6-9" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"/>
  </g>
  <!-- tuyaux : flux animés -->
  <g class="pv-flow" fill="none" stroke-linecap="round">
   <path class="pv-d pv-heat pv-fw" d="M673 1010V1030Q673 1070 713 1070H833Q873 1070 873 1030V725" stroke="#ffe0c2" stroke-width="10"/>
   <path class="pv-d pv-dhw pv-dn" d="M523 1238V1495" stroke="#ffd2c4" stroke-width="10"/>
   <path class="pv-d pv-dhw pv-up" d="M623 1470V1240" stroke="#9fd2ff" stroke-width="10"/>
   <path class="pv-d pv-heat pv-up" d="M358 1450V1050" stroke="#9fd2ff" stroke-width="10"/>
   <g class="pv-loop"><path d="M523 1392H623" stroke="#7a1410" stroke-width="34"/><path d="M523 1392H623" stroke="#e5392b" stroke-width="28"/><path d="M523 1384H623" stroke="#ff7a6b" stroke-width="5" opacity=".7"/>
    <rect x="566" y="1372" width="14" height="40" rx="3" fill="#c9ccd1" stroke="#8a8f96" stroke-width="2"/></g>
   <path class="pv-d pv-circ pv-fw" d="M523 1392H623" stroke="#ffe0b2" stroke-width="10"/>
  </g>
  <!-- températures eau chaude / eau froide / retour de circulation -->
  <g id="pv-th" class="pv-tag" style="display:none"><rect x="443" y="1240" width="160" height="62" rx="31"/><text x="523" y="1284"></text></g>
  <g id="pv-tc" class="pv-tag" style="display:none"><rect x="543" y="1310" width="160" height="62" rx="31"/><text x="623" y="1354"></text></g>
  <g id="pv-tr" class="pv-tag" style="display:none"><rect x="493" y="1420" width="160" height="62" rx="31"/><text x="573" y="1464"></text></g>
  <!-- pression d'eau près du vase d'expansion -->
  <g id="pv-p" style="display:none"><rect id="pv-pbg" x="788" y="232" width="170" height="54" rx="27"/><text id="pv-pv" x="873" y="269" text-anchor="middle"></text></g>
 </g>
</svg>`.replace('__IMG__', '');

  /* ---- Worcester Bosch Greenstar 4000 ----
   * Original drawing, front view, 0.375 unit per mm (case 400 x 724 mm). The case is closed: firing is told by the flame light at the top
   * of the round panel (as on the real one) and by a soft glow showing through the case, sized by the modulation.
   * Pipes, left to right: heating flow, hot water, gas, cold water, heating return. */
  const GREENSTAR = `
<svg viewBox="0 0 190 364" role="img" aria-label="Worcester Bosch Greenstar 4000">
 <defs>
  <linearGradient id="wg-case" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f6f7f8"/><stop offset="1" stop-color="#dfe3e7"/></linearGradient>
  <linearGradient id="wg-edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b949e" stop-opacity=".3"/><stop offset=".05" stop-color="#fff" stop-opacity="0"/><stop offset=".94" stop-color="#8b949e" stop-opacity="0"/><stop offset="1" stop-color="#7a838d" stop-opacity=".4"/></linearGradient>
  <linearGradient id="wg-flue" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c0c7"/><stop offset=".3" stop-color="#fcfdfd"/><stop offset=".65" stop-color="#e6e9ec"/><stop offset="1" stop-color="#a3abb3"/></linearGradient>
  <linearGradient id="wg-tube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset=".3" stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".36"/></linearGradient>
  <linearGradient id="wg-brass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a642a"/><stop offset=".35" stop-color="#f0d08c"/><stop offset="1" stop-color="#87602a"/></linearGradient>
  <linearGradient id="wg-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfdfe"/><stop offset=".35" stop-color="#9aa2ab"/><stop offset=".6" stop-color="#eceff1"/><stop offset="1" stop-color="#7f8891"/></linearGradient>
  <radialGradient id="wg-disc" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#262c33"/><stop offset=".5" stop-color="#0c0f13"/><stop offset="1" stop-color="#040506"/></radialGradient>
  <radialGradient id="wg-lcd" cx=".5" cy=".52" r=".62"><stop offset="0" stop-color="#1f7fd0"/><stop offset=".6" stop-color="#0c3a66"/><stop offset="1" stop-color="#050b12"/></radialGradient>
  <radialGradient id="wg-glw" cx=".5" cy=".58" r=".42"><stop offset="0" stop-color="#3f9dff" stop-opacity=".62"/><stop offset=".45" stop-color="#5fb0ff" stop-opacity=".26"/><stop offset="1" stop-color="#8cc8ff" stop-opacity="0"/></radialGradient>
  <linearGradient id="wg-flm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1c5dff" stop-opacity="0"/><stop offset=".22" stop-color="#1f66ff" stop-opacity=".5"/><stop offset=".6" stop-color="#45a6ff" stop-opacity=".42"/><stop offset="1" stop-color="#9ad8ff" stop-opacity=".05"/></linearGradient>
  <radialGradient id="wg-hal"><stop offset="0" stop-color="#ff8a1f" stop-opacity=".85"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="wg-puff"><stop offset="0" stop-color="#b9c4d0" stop-opacity=".9"/><stop offset="1" stop-color="#b9c4d0" stop-opacity="0"/></radialGradient>
 </defs>
 <!-- flue: concentric, centred on top -->
 <ellipse cx="95" cy="27" rx="18.7" ry="3.4" fill="#eef1f3" stroke="#98a1aa" stroke-width=".7"/><ellipse cx="95" cy="27" rx="11.2" ry="2" fill="#3a424b"/>
 <g fill="url(#wg-puff)"><circle class="puff" cx="95" cy="22" r="8"/><circle class="puff" cx="91" cy="22" r="7"/><circle class="puff" cx="99" cy="22" r="7.5"/></g>
 <path d="M76.3 27A18.7 3.4 0 0 0 113.7 27V46H76.3Z" fill="url(#wg-flue)" stroke="#98a1aa" stroke-width=".6"/>
 <rect x="73.5" y="42" width="43" height="8.5" rx="1.6" fill="url(#wg-flue)" stroke="#8d96a0" stroke-width=".6"/><path d="M74 45.6H116" stroke="#8d96a0" stroke-width=".5" opacity=".7"/>
 <!-- pipes -->
 <g>
  <rect x="39.8" y="322" width="8.3" height="31" style="fill:var(--gb-flowc,#e5533d)"/><rect x="39.8" y="322" width="8.3" height="31" fill="url(#wg-tube)"/><rect x="38.1" y="324" width="11.7" height="6" rx="1" fill="url(#wg-brass)"/>
  <rect x="63.2" y="322" width="5.7" height="31" style="fill:#f0883e"/><rect x="63.2" y="322" width="5.7" height="31" fill="url(#wg-tube)"/><rect x="61.5" y="324" width="9.1" height="6" rx="1" fill="url(#wg-brass)"/>
  <rect x="86.9" y="322" width="8.3" height="31" style="fill:#f5c518"/><rect x="86.9" y="322" width="8.3" height="31" fill="url(#wg-tube)"/><rect x="85.1" y="324" width="11.7" height="6" rx="1" fill="url(#wg-brass)"/>
  <rect x="117.4" y="322" width="5.7" height="31" style="fill:#3b8fe8"/><rect x="117.4" y="322" width="5.7" height="31" fill="url(#wg-tube)"/><rect x="115.7" y="324" width="9.1" height="6" rx="1" fill="url(#wg-brass)"/>
  <rect x="133.9" y="322" width="8.3" height="31" style="fill:var(--gb-retc,#3b8fe8)"/><rect x="133.9" y="322" width="8.3" height="31" fill="url(#wg-tube)"/><rect x="132.2" y="324" width="11.7" height="6" rx="1" fill="url(#wg-brass)"/>
 </g>
 <g stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none">
  <path class="dash wg-ch down" d="M43.9 333V351"/><path class="dash dhw down" d="M66 333V351"/><path class="dash gas up" d="M91 333V351"/>
  <path class="dash dhw up" d="M120.2 333V351"/><path class="dash wg-ch up" d="M138 333V351"/>
 </g>
 <!-- hot water circulation: bridge between hot and cold, in front of the gas pipe -->
 <g class="circloop" fill="none"><path d="M68 341H118.2" stroke="#9a4f1c" stroke-width="5.6"/><path d="M68 341H118.2" stroke="#f0883e" stroke-width="4.6"/></g>
 <path class="dash circ down" d="M70 341H116.5" stroke-width="2.2" stroke-linecap="round" fill="none"/>
 <text class="wtxt hot" id="wth" x="66" y="362"></text><text class="wtxt cold" id="wtc" x="120.2" y="362"></text>
 <!-- case -->
 <rect x="21.5" y="53" width="150" height="271" rx="9" fill="#000" opacity=".16"/>
 <rect x="20" y="50" width="150" height="271.5" rx="9" fill="url(#wg-case)" stroke="#a9b1ba" stroke-width=".9"/>
 <rect x="20" y="50" width="150" height="271.5" rx="9" fill="url(#wg-edge)"/>
 <rect x="22.2" y="52.2" width="145.6" height="267.1" rx="7.4" fill="none" stroke="#fff" opacity=".9"/>
 <text x="95" y="101" text-anchor="middle" fill="#3b434c" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="5.4" letter-spacing=".25">WORCESTER</text>
 <!-- burner glow through the closed case -->
 <ellipse class="wg-glow" cx="95" cy="188" rx="82" ry="58" fill="url(#wg-glw)"/>
 <g fill="url(#wg-flm)"><path class="wg-fl" d="M61 216C55 216 55 203.4 60 186C62 197.4 67 201 66 209.4C65.5 214.2 64 216 61 216Z"/><path class="wg-fl" d="M74.5 216C68 216 68 198.8 73.5 175C75.5 190.6 81 195.5 80 207C79.5 213.5 77.8 216 74.5 216Z"/><path class="wg-fl" d="M88 216C81.3 216 81.3 195 87 166C89 185 94.8 191 93.8 205C93.3 213 91.4 216 88 216Z"/><path class="wg-fl" d="M102 216C95.3 216 95.3 195.8 101 168C103 186.2 108.8 192 107.8 205.4C107.3 213.1 105.4 216 102 216Z"/><path class="wg-fl" d="M115.5 216C109 216 109 199.2 114.5 176C116.5 191.2 122 196 121 207.2C120.5 213.6 118.8 216 115.5 216Z"/><path class="wg-fl" d="M129 216C123 216 123 203.8 128 187C130 198 135 201.5 134 209.6C133.5 214.3 132 216 129 216Z"/></g>
 <!-- round control panel -->
 <circle cx="95.8" cy="267.4" r="28" fill="#000" opacity=".14"/>
 <circle cx="95" cy="265.8" r="27.5" fill="url(#wg-ring)" stroke="#8a939c" stroke-width=".5"/>
 <g fill="none" stroke="#5f6872" stroke-width=".45" opacity=".7"><circle cx="95" cy="265.8" r="26.2"/><circle cx="95" cy="265.8" r="25"/><circle cx="95" cy="265.8" r="23.8"/></g>
 <circle class="wg-rim" cx="95" cy="265.8" r="22.6" fill="url(#wg-disc)" stroke="#e8ebee" stroke-width=".5"/>
 <circle class="wg-halo" cx="95" cy="249.6" r="7" fill="url(#wg-hal)"/>
 <path class="wg-burn" d="M95.3 245.6c.4 1.9 2.7 2.9 2.7 5.2a3 3 0 0 1-6 0c0-1.3.7-2.1 1.3-2.9.2.7.5 1 .9 1.2-.1-1.3.2-2.5 1.1-3.5z"/>
 <!-- touch keys: heating, hot water, up / down, menu, ok, back -->
 <g class="wg-key" fill="none" stroke="#dfe5ea" stroke-width=".65" stroke-linecap="round" stroke-linejoin="round">
  <path d="M77.1 260.4h4.8v3.4h-4.8zM78.7 260.4v3.4M80.3 260.4v3.4"/>
  <path d="M77.2 268.7h2.6q1.3 0 1.3 1.3v.6M78.7 268.7v-1.1M77.8 267.6h1.8M81.1 272v.6"/>
  <path d="M109 262.7l1.7-1.8 1.7 1.8M109 269l1.7 1.8 1.7-1.8"/>
  <path d="M86.4 278.9h3.2M86.4 280.1h3.2M86.4 281.3h3.2M93.6 280.2l1.1 1.2 2-2.5M103.6 281.2v-1.4h-3.2M101.5 278.7l-1.1 1.1 1.1 1.1"/>
 </g>
 <rect x="83.5" y="255.6" width="23" height="19.4" rx="1" fill="#020406" stroke="#1d242c" stroke-width=".4"/>
 <g class="wg-scr">
  <rect x="84" y="256.1" width="22" height="18.4" rx=".7" fill="url(#wg-lcd)"/>
  <text id="pv-time" x="105" y="259.5" text-anchor="end" fill="#e8f2fb" font-family="Roboto,Arial,sans-serif" font-size="2.9">--:--</text>
  <g class="wg-heat" fill="none" stroke="#ffb27a" stroke-width=".6" stroke-linecap="round"><path d="M85.2 257.2h3.9v2.5h-3.9zM86.5 257.2v2.5M87.8 257.2v2.5"/></g>
  <g class="wg-tap" fill="none" stroke="#8fd0ff" stroke-width=".65" stroke-linecap="round"><path d="M85.2 257.9h2q1.1 0 1.1 1M86.3 257.9v-.9M85.6 257h1.4M88.3 259.7v.3"/></g>
  <text class="wg-val" id="wg-val" x="95.4" y="269" text-anchor="middle" fill="#fff" font-family="Roboto,Arial,sans-serif" font-weight="600" font-size="9.4">--</text>
  <g class="wg-warn"><path d="M95 260.7L100 269.3H90Z" fill="#ff4a3d" stroke="#ff4a3d" stroke-linejoin="round"/><path d="M95 263.5v2.9M95 268v.1" stroke="#fff" stroke-linecap="round"/></g>
  <g id="wg-press" transform="translate(86 271.3)" style="display:none"><rect width="18" height="1.3" rx=".6" fill="#e0a32a"/><rect id="wg-ok" width="7" height="1.3" fill="#3fc25b"/><path id="wg-mark" d="M0-.3L-1-1.7H1ZM-.25-.5h.5v2h-.5z" fill="#fff"/></g>
 </g>
</svg>`;

  const TILES = [
    ['power', 'mdi:flash', 'show_power'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['gas', 'mdi:fire', 'show_gas'],
    ['cost', 'mdi:cash', 'show_cost'],
    ['flow', 'mdi:thermometer-chevron-up', 'show_temps'],
    ['ret', 'mdi:thermometer-chevron-down', 'show_temps'],
    ['pressure', 'mdi:gauge', 'show_pressure'],
    ['mod', 'mdi:percent-circle', 'show_modulation'],
    ['outdoor', 'mdi:thermometer', 'show_temps'],
    ['room', 'mdi:home-thermometer', 'show_temps'],
    ['setpoint', 'mdi:target', 'show_temps'],
    ['hot_water', 'mdi:water-thermometer', 'show_water_temps'],
    ['cold_water', 'mdi:water-thermometer-outline', 'show_water_temps'],
    ['circulation', 'mdi:pump', 'show_circulator'],
  ];

  class ApplianceGasBoilerCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity_status: 'climate;water_heater', entity_flame: 'binary_sensor:burner|boiler_burner|flame|boiler_flame|flame_active|flame_state|is_burning', entity_gas: 'sensor@gas',
        entity_flow_temp: 'sensor:supply_temperature|flow_temperature|boiler_temperature|central_heating_temperature_n|water_temperature!target|max|min|set|return|hot|dhw|tank',
        entity_return_temp: 'sensor:return_temperature|return_water_temperature', entity_pressure: 'sensor@pressure;sensor:system_pressure|water_pressure',
        entity_modulation: 'sensor:modulation|modulation_level|relative_mod_level!pump|max', entity_outdoor_temp: 'sensor:outdoor_temperature|outside_temperature',
        entity_hot_water_temp: 'sensor:dhw_temperature|hot_water_temperature|hot_water_temperature_n!target|set',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity_status: f(/chaudiere|boiler|gaz|gas/i, 'climate') || f(/chaudiere|boiler|gaz|gas/i, 'sensor'),
        entity_power: f(/(chaudiere|boiler|gaz|gas).*(power|puissance)/i, 'sensor'),
        entity_gas: f(/(gaz|gas).*(conso|consum|m3|volume|daily|jour)/i, 'sensor'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_power: true, show_energy: true, show_gas: true, show_cost: true, show_temps: true,
        show_pressure: true, show_modulation: true, show_status: true, threshold: 15, off_threshold: 0.5,
        pressure_min: 1, pressure_max: 2.5, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { return window.applianceNum(this._st(id)); }
    _watts(id) { return window.applianceWatts(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
        <div class="head"><div class="title" id="title"></div><div class="badge" id="badge"></div></div>
        ${this._photo() ? VAILLANT : this._greenstar() ? GREENSTAR : SVG}
        <div class="alert" id="alert"></div>
        <div class="tiles" id="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </div></ha-card>`;
      // flammes bleues sur la rampe : 11 becs
      const fl = root.getElementById('flames'); const ports = root.getElementById('ports');
      if (!fl) { window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity_status || c.entity_power); }); this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._tick(); clearInterval(this._tm); this._tm = setInterval(() => this._tick(), 20000); return; }
      let f = '', p = '';
      for (let i = 0; i < 11; i++) {
        const x = 72 + i * 9.6;
        f += `<path class="flame" d="M${x} 130 C${x - 4} 124 ${x - 3.5} 117 ${x} 108 C${x + 3.5} 117 ${x + 4} 124 ${x} 130Z" fill="url(#fl)"/>`;
        p += `<rect x="${x - 2}" y="132" width="4" height="3" rx="1"/>`;
      }
      fl.innerHTML = f; ports.innerHTML = p;
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity_status || c.entity_power); });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _photo() { return this._c && this._c.model === 'vaillant_ecotec_plus'; }
    _greenstar() { return !!this._c && this._c.model === 'worcester_greenstar_4000'; }
    disconnectedCallback() { clearInterval(this._tm); }
    // heure affichée sur l'écran de la chaudière (modèle photo)
    _tick() {
      const t = this._root && this._root.getElementById('pv-time'); if (!t) return;
      t.textContent = new Date().toLocaleTimeString(window.applianceLocale(this._c, this._hass), { hour: '2-digit', minute: '2-digit', hour12: false });
    }

    _compute() {
      const c = this._c;
      const pw = this._watts(c.entity_power);
      const stObj = this._st(c.entity_status);
      // état et hvac_action lus séparément : « heat » + « idle » ne doit pas donner « chauffe »
      let txt = '', act = '';
      if (stObj) {
        txt = String(stObj.state).toLowerCase();
        const a = stObj.attributes || {};
        if (a.hvac_action) act = String(a.hvac_action).toLowerCase();
      }
      const flameEnt = this._st(c.entity_flame);
      const flame = flameEnt ? flameEnt.state === 'on' : null;
      let st;
      if (/alarm|alarme|error|erreur|fault|défaut|defaut|lock|verrou/.test(txt)) st = 'alarm';
      // hvac_action présent : il prime (heating / preheating → chauffe, off → arrêt, idle et autres → veille ; flamme allumée → chauffe)
      else if (act) {
        if (/^(pre)?heating$/.test(act) || flame === true) st = /dhw|ecs|hot.?water|eau chaude|sanitaire|water_heat/.test(txt) ? 'dhw' : 'heating';
        else if (act === 'off' || /unavailable|unknown|^off$/.test(txt)) st = 'off';
        else st = 'standby';
      }
      else if (/unavailable|unknown|^off| off$|arr[eê]t|eteint|éteint/.test(txt) && flame !== true) st = 'off';
      else if (/dhw|ecs|hot.?water|eau chaude|sanitaire|water_heat/.test(txt)) st = 'dhw';
      else if (/heat|chauff|ignit|allum|burn|brûl|brul|running|^on/.test(txt) || flame === true) st = 'heating';
      else if (txt) st = 'standby';
      else if (flame === false) st = 'standby';
      else if (!isNaN(pw)) st = pw > c.threshold ? 'heating' : (pw > c.off_threshold ? 'standby' : 'off');
      else st = 'standby';
      if (flame === false && (st === 'heating' || st === 'dhw') && /standby|idle|veille/.test(txt)) st = 'standby';
      let burning = st === 'heating' || st === 'dhw';
      const pump = burning || (!isNaN(pw) && pw > c.threshold);
      // Greenstar 4000 (combi): burner on while the thermostat is not asking for heat = hot water at the tap; burner off = no flame, even if heat is asked for
      if (this._greenstar() && flameEnt) {
        if (flame && st === 'heating' && act && !/^(pre)?heating$/.test(act)) st = 'dhw';
        if (flameEnt.state === 'off') burning = false;
      }
      return { st, burning, pump, pw };
    }

    // modèle photo : écran (départ, extérieur, heure), feuille, LED du boîtier mural, pression près du vase
    _renderPhoto({ st, burning, flow, press, mod, tc }) {
      const c = this._c, r = this._root, $ = (id) => r.getElementById(id);
      const off = st === 'off', t1 = (v) => (isNaN(v) ? '--' : this._fmt(v, 1));
      $('pv-val').textContent = off ? '--' : isNaN(flow) ? '--' : String(Math.round(flow));
      $('pv-unit').textContent = tc.unit;
      const out = tc.conv(this._num(c.entity_outdoor_temp), this._st(c.entity_outdoor_temp));
      $('pv-out').style.display = c.entity_outdoor_temp && !isNaN(out) ? '' : 'none';
      $('pv-outv').textContent = `${t1(out)}${tc.unit}`;
      const leaf = $('pv-leaf'); leaf.setAttribute('class', burning ? 'pv-leaf-on' : 'pv-leaf-off');
      // barre de LED : pleine selon la modulation quand le brûleur tourne, tiers en veille, rouge clignotante en défaut
      const led = $('pv-led'); led.setAttribute('width', String(st === 'off' ? 0 : st === 'alarm' ? 103 : burning ? Math.round(103 * (0.35 + 0.65 * mod)) : 35));
      const pe = $('pv-p'); const has = c.entity_pressure && !isNaN(press) && c.show_pressure !== false;
      pe.style.display = has ? '' : 'none';
      if (has) { $('pv-pv').textContent = `${this._fmt(press, 1)} bar`; pe.setAttribute('class', press < c.pressure_min || press > c.pressure_max ? 'pv-plow' : ''); }
      this._tick();
    }

    // Greenstar 4000: round control panel (flow temperature, pressure strip 0-4 bar with its green zone)
    _renderGreenstar({ st, flow, press }) {
      const c = this._c, $ = (id) => this._root.getElementById(id);
      $('wg-val').textContent = st === 'off' || isNaN(flow) ? '--' : `${Math.round(flow)}°`;
      const has = !!c.entity_pressure && !isNaN(press) && c.show_pressure !== false, x = (p) => Math.max(0, Math.min(4, p)) / 4 * 18;
      $('wg-press').style.display = has ? '' : 'none';
      if (has) {
        const a = x(c.pressure_min), b = Math.max(a, x(c.pressure_max));
        $('wg-ok').setAttribute('x', a.toFixed(2)); $('wg-ok').setAttribute('width', (b - a).toFixed(2));
        $('wg-mark').setAttribute('transform', `translate(${x(press).toFixed(2)} 0)`);
      }
      this._tick();
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, h = this._hass, card = this._card, r = this._root;
      const { st, burning, pump, pw } = this._compute();
      // températures dans l'unité d'affichage (°C / °F) ; flow_temp_max par défaut : 80 °C
      const tc = window.applianceTemp(h, c), tv = (id) => tc.conv(this._num(id), this._st(id));
      const flow = tv(c.entity_flow_temp), ret = tv(c.entity_return_temp), flowMax = c.flow_temp_max ?? tc.c(80);
      const press = this._num(c.entity_pressure);
      // modulation indisponible : animation à 100 % mais tuile « -- »
      const modV = this._num(c.entity_modulation);
      const mod = isNaN(modV) ? 1 : Math.max(0, Math.min(100, modV)) / 100;
      // pompe de circulation eau chaude : interrupteur (on) ou capteur de puissance au-dessus de circulator_threshold (2 W par défaut)
      const cs = this._st(c.entity_circulator), cw = this._watts(c.entity_circulator);
      const circ = !!cs && (/^(on|true|running|heat|heating)$/i.test(String(cs.state)) || (!isNaN(cw) && cw > Number(c.circulator_threshold ?? 2)));
      card.className = `${st} ${burning ? 'burning' : ''} ${pump ? 'pump' : ''} ${circ ? 'circ' : ''} ${c.animations === false ? 'noanim' : ''} ${this._photo() ? 'photo' : this._greenstar() ? 'greenstar' : ''}`;
      const hotW = tv(c.entity_hot_water_temp), coldW = tv(c.entity_cold_water_temp), circT = tv(c.entity_circulation_temp);
      const deg = (v) => `${this._fmt(v, 1)} ${tc.unit}`, showW = c.show_water_temps !== false;
      const wth = r.getElementById('wth'); if (wth) { wth.textContent = showW && !isNaN(hotW) ? `${Math.round(hotW)}°` : ''; r.getElementById('wtc').textContent = showW && !isNaN(coldW) ? `${Math.round(coldW)}°` : ''; }
      [['pv-th', hotW], ['pv-tc', coldW], ['pv-tr', circ ? circT : NaN]].forEach(([id, v]) => {
        const g = r.getElementById(id); if (!g) return;
        g.style.display = showW && !isNaN(v) ? '' : 'none'; g.querySelector('text').textContent = deg(v);
      });
      card.style.setProperty('--mod', mod);
      // couleur des tuyaux : bleu à 25 °C, rouge à 75 °C
      const pipe = (t, d) => isNaN(t) ? d : `color-mix(in srgb, #e5392b ${Math.round(Math.max(0, Math.min(1, (tc.toC(t) - 25) / 50)) * 100)}%, #3b8fe8)`;
      card.style.setProperty('--gb-flowc', pipe(flow, '#e5533d'));
      card.style.setProperty('--gb-retc', pipe(ret, '#3b8fe8'));

      r.getElementById('title').textContent = c.name || this._t('name');
      const badge = r.getElementById('badge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      if (this._photo()) this._renderPhoto({ st, burning, flow, press, mod, tc });
      else if (this._greenstar()) this._renderGreenstar({ st, flow, press });
      else {
      const dsp = !isNaN(flow) && st !== 'off' ? `${Math.round(flow)}°` : (st === 'off' ? 'OFF' : st === 'alarm' ? 'Err' : st === 'dhw' ? 'ECS' : st === 'heating' ? 'CH' : '--');
      r.getElementById('dsp').textContent = dsp;

      // manomètre : 0–4 bar sur 180°, zone verte = pressure_min..pressure_max
      const ang = (p) => -90 + Math.max(0, Math.min(4, p)) / 4 * 180;
      r.getElementById('needle').style.transform = `rotate(${isNaN(press) ? -90 : ang(press)}deg)`;
      const pt = (p) => { const a = (ang(p) - 90) * Math.PI / 180; return [172 + 13 * Math.cos(a), 66 + 13 * Math.sin(a)]; };
      const [x1, y1] = pt(c.pressure_min), [x2, y2] = pt(c.pressure_max);
      r.getElementById('okarc').setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)} A13 13 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`);
      }

      // alertes
      let al = '';
      if (!isNaN(press) && press < c.pressure_min) al = `${this._t('lowp')} (${this._fmt(press, 1)} bar)`;
      else if (!isNaN(press) && press > c.pressure_max) al = `${this._t('highp')} (${this._fmt(press, 1)} bar)`;
      else if (!isNaN(flow) && flow > flowMax) al = this._t('hotf');
      const ae = r.getElementById('alert'); ae.textContent = al; ae.classList.toggle('on', !!al);

      // tuiles
      const energy = this._num(c.entity_energy), gas = this._num(c.entity_gas);
      let cost = this._num(c.entity_cost), costU = this._unit(c.entity_cost, window.applianceCurrency(c, this._hass));
      if (isNaN(cost) && c.price_per_unit && !isNaN(gas)) { cost = gas * Number(c.price_per_unit); costU = window.applianceCurrency(c, this._hass); }
      const V = {
        power: [c.entity_power, isNaN(pw) ? '--' : (pw >= 1000 ? this._fmt(pw / 1000, 2) : this._fmt(pw, 0)), isNaN(pw) ? '' : (pw >= 1000 ? 'kW' : 'W')],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh')],
        gas: [c.entity_gas, this._fmt(gas, 2), this._unit(c.entity_gas, 'm³')],
        cost: [c.entity_cost || (c.price_per_unit && c.entity_gas), this._fmt(cost, 2), costU],
        flow: [c.entity_flow_temp, this._fmt(flow, 1), tc.unit],
        ret: [c.entity_return_temp, this._fmt(ret, 1), tc.unit],
        pressure: [c.entity_pressure, this._fmt(press, 2), 'bar'],
        mod: [c.entity_modulation, this._fmt(isNaN(modV) ? NaN : mod * 100, 0), '%'],
        outdoor: [c.entity_outdoor_temp, this._fmt(tv(c.entity_outdoor_temp), 1), tc.unit],
        room: [c.entity_room_temp, this._fmt(tv(c.entity_room_temp), 1), tc.unit],
        setpoint: [c.entity_room_target, this._fmt(tv(c.entity_room_target), 1), tc.unit],
        hot_water: [c.entity_hot_water_temp, this._fmt(hotW, 1), tc.unit],
        cold_water: [c.entity_cold_water_temp, this._fmt(coldW, 1), tc.unit],
        circulation: [c.entity_circulator, !isNaN(circT) ? this._fmt(circT, 1) : this._t(circ ? 'circ_on' : 'circ_off'), !isNaN(circT) ? tc.unit : ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [ent, val, unit] = V[k];
        el.classList.toggle('hide', !ent || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(k);
        // valeur + unité en texte (l'unité vient de l'entité ou de la config)
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
        el.onclick = () => { const id = ent; if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); };
      });
    }
  }
  customElements.define(TAG, ApplianceGasBoilerCard);

  /* ---- éditeur visuel ---- */
  class ApplianceGasBoilerCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = e.detail.value;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: 'Dessin / Drawing' }, { value: 'vaillant_ecotec_plus', label: 'Vaillant ecoTEC plus (photo)' }, { value: 'worcester_greenstar_4000', label: 'Worcester Bosch Greenstar 4000 (drawing)' }] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_status'), ent('entity_flame', 'binary_sensor'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        ent('entity_gas', 'sensor'), ent('entity_cost', 'sensor'), { name: 'price_per_unit', selector: { number: { min: 0, step: 0.0001, mode: 'box' } } },
        ent('entity_flow_temp', 'sensor'), ent('entity_return_temp', 'sensor'), ent('entity_pressure', 'sensor'), ent('entity_modulation', 'sensor'),
        ent('entity_outdoor_temp', 'sensor'), ent('entity_room_temp', 'sensor'), ent('entity_room_target', 'sensor'),
        ent('entity_hot_water_temp', 'sensor'), ent('entity_cold_water_temp', 'sensor'), ent('entity_circulator'), ent('entity_circulation_temp', 'sensor'),
        { type: 'grid', name: '', schema: [
          { name: 'threshold', selector: { number: { min: 0, max: 2000, step: 1, mode: 'box', unit_of_measurement: 'W' } } },
          { name: 'off_threshold', selector: { number: { min: 0, max: 500, step: 0.1, mode: 'box', unit_of_measurement: 'W' } } },
        ] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          { name: 'show_status', selector: { boolean: {} }, default: true }, { name: 'show_power', selector: { boolean: {} }, default: true },
          { name: 'show_energy', selector: { boolean: {} }, default: true }, { name: 'show_gas', selector: { boolean: {} }, default: true },
          { name: 'show_cost', selector: { boolean: {} }, default: true }, { name: 'show_temps', selector: { boolean: {} }, default: true },
          { name: 'show_pressure', selector: { boolean: {} }, default: true }, { name: 'show_modulation', selector: { boolean: {} }, default: true },
          { name: 'show_water_temps', selector: { boolean: {} }, default: true }, { name: 'show_circulator', selector: { boolean: {} }, default: true },
          { name: 'animations', selector: { boolean: {} }, default: true },
        ] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceGasBoilerCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: 'Appliance – Chaudière gaz / Gas boiler', names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Chaudière gaz animée : flamme, départ/retour, ECS, pression, conso élec et gaz.', preview: true,
  });
})();
