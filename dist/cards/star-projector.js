/* Carte « Projecteur d'étoiles / galaxie » — custom:appliance-star-projector-card (#1056)
 * Pensée pour le Govee H6095 (photo détourée) mais utilisable avec tout projecteur vu comme une entité `light`.
 * Dessin : le projecteur, son faisceau, une nébuleuse (nuages tirés d'une vraie projection, teintés et animés) et des étoiles.
 * La nébuleuse prend la couleur de la lampe et suit sa luminosité ; pendant un effet elle devient multicolore (la lampe n'indique pas ses couleurs) ;
 * mode musique (entity_music) : elle pulse et la grille du haut-parleur s'illumine (animation, pas une mesure du son).
 * Commandes : marche / arrêt, luminosité, mode musique, menu des effets (entity_scene, sinon effect_list de la lampe),
 * menu des scènes perso (entity_diy_scene).
 */
(() => {
  const TAG = 'appliance-star-projector-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Star projector","on":"On","off":"Off","unavailable":"Unavailable","offline":"Offline","turn_on":"Turn on","turn_off":"Turn off","brightness":"Brightness","effect":"Effect","none":"None","choose_effect":"Choose an effect","music":"Music mode","power":"Power","energy":"Energy","diy_scene":"DIY scene"},"cs":{"name":"Hvězdný projektor","on":"Zapnuto","off":"Vypnuto","unavailable":"Nedostupné","offline":"Offline","turn_on":"Zapnout","turn_off":"Vypnout","brightness":"Jas","effect":"Efekt","none":"Žádný","choose_effect":"Vybrat efekt","music":"Hudební režim","power":"Výkon","energy":"Energie","diy_scene":"Vlastní scéna"},"da":{"name":"Stjerneprojektor","on":"Tændt","off":"Slukket","unavailable":"Utilgængelig","offline":"Offline","turn_on":"Tænd","turn_off":"Sluk","brightness":"Lysstyrke","effect":"Effekt","none":"Ingen","choose_effect":"Vælg en effekt","music":"Musiktilstand","power":"Effekt","energy":"Energi","diy_scene":"Egen scene"},"de":{"name":"Sternenprojektor","on":"Ein","off":"Aus","unavailable":"Nicht verfügbar","offline":"Offline","turn_on":"Einschalten","turn_off":"Ausschalten","brightness":"Helligkeit","effect":"Effekt","none":"Keiner","choose_effect":"Effekt wählen","music":"Musikmodus","power":"Leistung","energy":"Energie","diy_scene":"Eigene Szene"},"es":{"name":"Proyector de estrellas","on":"Encendida","off":"Apagada","unavailable":"No disponible","offline":"Sin conexión","turn_on":"Encender","turn_off":"Apagar","brightness":"Brillo","effect":"Efecto","none":"Ninguno","choose_effect":"Elegir un efecto","music":"Modo música","power":"Potencia","energy":"Energía","diy_scene":"Escena personalizada"},"fr":{"name":"Projecteur d'étoiles","on":"Allumé","off":"Éteint","unavailable":"Indisponible","offline":"Hors ligne","turn_on":"Allumer","turn_off":"Éteindre","brightness":"Luminosité","effect":"Effet","none":"Aucun","choose_effect":"Choisir un effet","music":"Mode musique","power":"Puissance","energy":"Énergie","diy_scene":"Scène perso"},"hu":{"name":"Csillagprojektor","on":"Be","off":"Ki","unavailable":"Nem elérhető","offline":"Offline","turn_on":"Bekapcsolás","turn_off":"Kikapcsolás","brightness":"Fényerő","effect":"Effekt","none":"Nincs","choose_effect":"Effekt választása","music":"Zene mód","power":"Teljesítmény","energy":"Energia","diy_scene":"Egyéni jelenet"},"it":{"name":"Proiettore di stelle","on":"Acceso","off":"Spento","unavailable":"Non disponibile","offline":"Offline","turn_on":"Accendi","turn_off":"Spegni","brightness":"Luminosità","effect":"Effetto","none":"Nessuno","choose_effect":"Scegli un effetto","music":"Modalità musica","power":"Potenza","energy":"Energia","diy_scene":"Scena personalizzata"},"nb":{"name":"Stjerneprojektor","on":"På","off":"Av","unavailable":"Utilgjengelig","offline":"Frakoblet","turn_on":"Slå på","turn_off":"Slå av","brightness":"Lysstyrke","effect":"Effekt","none":"Ingen","choose_effect":"Velg en effekt","music":"Musikkmodus","power":"Effekt","energy":"Energi","diy_scene":"Egen scene"},"nl":{"name":"Sterrenprojector","on":"Aan","off":"Uit","unavailable":"Niet beschikbaar","offline":"Offline","turn_on":"Inschakelen","turn_off":"Uitschakelen","brightness":"Helderheid","effect":"Effect","none":"Geen","choose_effect":"Kies een effect","music":"Muziekmodus","power":"Vermogen","energy":"Energie","diy_scene":"Eigen scène"},"pl":{"name":"Projektor gwiazd","on":"Włączona","off":"Wyłączona","unavailable":"Niedostępna","offline":"Offline","turn_on":"Włącz","turn_off":"Wyłącz","brightness":"Jasność","effect":"Efekt","none":"Brak","choose_effect":"Wybierz efekt","music":"Tryb muzyczny","power":"Moc","energy":"Energia","diy_scene":"Własna scena"},"pt-BR":{"name":"Projetor de estrelas","on":"Ligada","off":"Desligado","unavailable":"Indisponível","offline":"Offline","turn_on":"Ligar","turn_off":"Desligar","brightness":"Brilho","effect":"Efeito","none":"Nenhum","choose_effect":"Escolher um efeito","music":"Modo música","power":"Potência","energy":"Energia","diy_scene":"Cena personalizada"},"pt-PT":{"name":"Projetor de estrelas","on":"Ligada","off":"Desligado","unavailable":"Indisponível","offline":"Offline","turn_on":"Ligar","turn_off":"Desligar","brightness":"Brilho","effect":"Efeito","none":"Nenhum","choose_effect":"Escolher um efeito","music":"Modo música","power":"Potência","energy":"Energia","diy_scene":"Cena personalizada"},"ro":{"name":"Proiector de stele","on":"Pornit","off":"Oprit","unavailable":"Indisponibil","offline":"Offline","turn_on":"Pornește","turn_off":"Oprește","brightness":"Luminozitate","effect":"Efect","none":"Niciunul","choose_effect":"Alege un efect","music":"Mod muzică","power":"Putere","energy":"Energie","diy_scene":"Scenă personalizată"},"ru":{"name":"Проектор звёздного неба","on":"Включена","off":"Выключена","unavailable":"Недоступно","offline":"Не в сети","turn_on":"Включить","turn_off":"Выключить","brightness":"Яркость","effect":"Эффект","none":"Нет","choose_effect":"Выбрать эффект","music":"Режим музыки","power":"Мощность","energy":"Энергия","diy_scene":"Своя сцена"},"sr":{"name":"Пројектор звезда","on":"Укључено","off":"Искључено","unavailable":"Недоступно","offline":"Ван мреже","turn_on":"Укључи","turn_off":"Искључи","brightness":"Осветљеност","effect":"Ефекат","none":"Нема","choose_effect":"Изаберите ефекат","music":"Режим музике","power":"Снага","energy":"Енергија","diy_scene":"DIY сцена"},"sr-Latn":{"name":"Projektor zvezda","on":"Uključeno","off":"Isključeno","unavailable":"Nedostupno","offline":"Van mreže","turn_on":"Uključi","turn_off":"Isključi","brightness":"Osvetljenost","effect":"Efekat","none":"Nema","choose_effect":"Izaberite efekat","music":"Režim muzike","power":"Snaga","energy":"Energija","diy_scene":"DIY scena"},"sv":{"name":"Stjärnprojektor","on":"På","off":"Av","unavailable":"Otillgänglig","offline":"Offline","turn_on":"Slå på","turn_off":"Slå av","brightness":"Ljusstyrka","effect":"Effekt","none":"Ingen","choose_effect":"Välj en effekt","music":"Musikläge","power":"Effekt","energy":"Energi","diy_scene":"Egen scen"},"tr":{"name":"Yıldız projektörü","on":"Açık","off":"Kapalı","unavailable":"Kullanılamıyor","offline":"Çevrimdışı","turn_on":"Aç","turn_off":"Kapat","brightness":"Parlaklık","effect":"Efekt","none":"Yok","choose_effect":"Efekt seç","music":"Müzik modu","power":"Güç","energy":"Enerji","diy_scene":"Özel sahne"},"uk":{"name":"Проєктор зоряного неба","on":"Увімк.","off":"Вимк.","unavailable":"Недоступно","offline":"Не в мережі","turn_on":"Увімкнути","turn_off":"Вимкнути","brightness":"Яскравість","effect":"Ефект","none":"Немає","choose_effect":"Вибрати ефект","music":"Режим музики","power":"Потужність","energy":"Енергія","diy_scene":"Власна сцена"}};
  const ON_RE = /^(on|true|1)$/i;
  const BAD_RE = /^(unavailable|unknown)$/i;
  const NOFX_RE = /^(none|off|unknown|unavailable|)$/i;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const IMG = {"img": window.__acImg("star-projector",0), "c1": window.__acImg("star-projector",1), "c2": window.__acImg("star-projector",2)};

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--sp-c:138,107,255;--sp-c2:80,170,255;--sp-c3:255,110,210;--sp-b:.8}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:rgba(var(--sp-c),.28);color:var(--primary-text-color)}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:6px}
.ctl button{display:flex;align-items:center;justify-content:center;border:0;border-radius:18px;height:34px;min-width:34px;padding:0 10px;cursor:pointer;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);--mdc-icon-size:18px}
.ctl button.on{background:rgb(var(--sp-c));color:var(--sp-ink,#1b1b1b);box-shadow:0 0 12px rgba(var(--sp-c),.55)}
.ctl button:disabled{opacity:.4;cursor:default}
.ctl input{flex:1 1 auto;min-width:50px;max-width:180px;accent-color:rgb(var(--sp-c));cursor:pointer}
.ctl output{flex:none;min-width:36px;text-align:right;font-size:12px;font-weight:600;color:var(--primary-text-color);font-variant-numeric:tabular-nums}
.fxs{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px;color:var(--secondary-text-color);--mdc-icon-size:18px}
.fxs select{flex:1 1 auto;min-width:0;max-width:260px;height:32px;border-radius:10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 18%,transparent);padding:0 8px;background:var(--secondary-background-color,#2a2a2c);color:var(--primary-text-color);font:500 12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);cursor:pointer;text-overflow:ellipsis}
.fxs select:disabled{opacity:.5;cursor:default}
.ctl.hide,.ctl .hide,.fxs.hide{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* tuiles à droite ou à gauche : les commandes se rangent avec elles, à côté du projecteur */
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-ill,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-ill{grid-row:2/6}
:host([tiles-pos="right"]) ha-card.ac-tp>.ctl,:host([tiles-pos="right"]) ha-card.ac-tp>.fxs{grid-column:2}
:host([tiles-pos="left"]) ha-card.ac-tp>.ctl,:host([tiles-pos="left"]) ha-card.ac-tp>.fxs{grid-column:1}
:host([tiles-pos="right"]) ha-card.ac-tp>.ctl,:host([tiles-pos="left"]) ha-card.ac-tp>.ctl{grid-row:2}
:host([tiles-pos="right"]) ha-card.ac-tp>.fxs,:host([tiles-pos="left"]) ha-card.ac-tp>.fxs{grid-row:3}
:host([tiles-pos="right"]) ha-card.ac-tp>.fxs.diy,:host([tiles-pos="left"]) ha-card.ac-tp>.fxs.diy{grid-row:4}
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-tl,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-tl{grid-row:5;margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(62px,1fr))}
/* carte étroite : le curseur et son pourcentage passent sous les boutons au lieu de déborder */
:host([tiles-pos="right"]) .ctl,:host([tiles-pos="left"]) .ctl{flex-wrap:wrap;gap:6px}
:host([tiles-pos="right"]) .ctl button,:host([tiles-pos="left"]) .ctl button{padding:0 8px}
:host([tiles-pos="right"]) .ctl input,:host([tiles-pos="left"]) .ctl input{order:2;flex-basis:50px}
:host([tiles-pos="right"]) .ctl output,:host([tiles-pos="left"]) .ctl output{order:3}
/* ---- illustration ---- */
.proj{opacity:0;transition:opacity 1.8s ease}
.on .proj{opacity:calc(.3 + var(--sp-b) * .7)}
.sky{fill:#070b1c}
.c1{fill:rgb(var(--sp-c))}.c2{fill:rgb(var(--sp-c2))}.c3{fill:rgb(var(--sp-c3))}
.neb{mix-blend-mode:screen}
.on .n1{animation:spdrift 26s ease-in-out infinite alternate}.on .n2{animation:spdrift 34s ease-in-out infinite alternate-reverse}.on .n3{animation:spdrift 19s ease-in-out infinite alternate-reverse}
@keyframes spdrift{from{transform:translate(-36px,-4px)}to{transform:translate(36px,5px)}}
.on.fx .hue{animation:sphue 24s linear infinite}
@keyframes sphue{to{filter:hue-rotate(360deg)}}
.stars circle{fill:#fff}.stars circle.g{fill:#9dffb8}
.on .stars{animation:spdrift 60s linear infinite alternate}
.on .stars circle{animation:sptw 3.6s ease-in-out infinite}
@keyframes sptw{50%{opacity:.15}}
.beam{opacity:0;transition:opacity 1.2s ease;fill:url(#sp-beam)}
.on .beam{opacity:calc(.3 + var(--sp-b) * .6)}
.on .b2{animation:spray 5s ease-in-out infinite}.on .b3{animation:spray 7s ease-in-out -2s infinite}
@keyframes spray{50%{opacity:.12}}
.lens,.halo{opacity:0;transition:opacity .8s ease}
.on .lens{opacity:calc(.55 + var(--sp-b) * .45)}.on .halo{opacity:calc(.25 + var(--sp-b) * .5)}
.spk{opacity:0;transition:opacity .5s}
.on.music .spk{opacity:.9;animation:spbeat .55s ease-in-out infinite}
.on.music .pulse{animation:sppulse .55s ease-in-out infinite;transform-origin:150px 52px}
@keyframes spbeat{50%{opacity:.25}}
@keyframes sppulse{50%{transform:scale(1.045);opacity:.78}}
.photo{transition:filter .6s}.off .photo{filter:brightness(.82)}
.unavailable svg{filter:grayscale(.85) opacity(.6)}
.noanim *{animation:none!important}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1,var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctl{margin-top:4px}.compact .ctl button{height:24px;font-size:10px;--mdc-icon-size:14px}
.compact .tiles{margin-top:4px;gap:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px}
.compact .ctl output{font-size:10px;min-width:30px}.compact .fxs{margin-top:4px}.compact .fxs select{height:24px;font-size:11px}
`;

  // Dessin : repères 300 × 200. Étoiles : [x, y, rayon, retard, laser vert]
  const STARS = [[101,20,0.6,0.3],[113,11,0.7,0.1],[129,82,0.6,3.4],[173,12,1.1,0.2,1],[166,18,1.1,0.5,1],[97,81,0.7,0.4],[209,58,0.7,1.8],[227,49,1.1,1.3,1],[62,78,0.6,2.1],[254,73,0.9,2.2,1],[153,21,0.9,0.5],[223,59,0.9,1.2],[149,79,0.6,3.0],[143,67,0.6,2.6],[172,69,1.1,1.0],[139,21,0.6,1.8,1],[91,74,1.1,1.4],[34,47,0.9,3.2],[250,32,1.1,3.6],[117,27,0.6,0.6,1],[76,51,0.7,0.9,1],[128,40,0.9,3.4],[154,63,0.6,1.6],[166,43,1.1,0.4],[70,21,0.9,2.2,1],[168,55,0.9,2.2,1],[69,41,0.9,3.4],[143,17,1.1,3.6],[146,14,0.6,2.7],[144,70,0.6,0.7],[112,69,0.6,2.7,1],[189,14,0.9,1.9],[110,26,0.9,2.3],[230,76,0.7,2.9]];
  const SVG = (label) => `<svg viewBox="0 0 300 200" role="img" aria-label="${label}">
 <defs>
  <radialGradient id="sp-soft"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <mask id="sp-edge" maskUnits="userSpaceOnUse" x="-10" y="-10" width="320" height="130"><ellipse cx="150" cy="52" rx="152" ry="56" fill="url(#sp-soft)"/></mask>
  <mask id="sp-m1" maskUnits="userSpaceOnUse" x="-50" y="-20" width="400" height="150"><image href="${IMG.c1}" x="-50" y="-20" width="400" height="150" preserveAspectRatio="none"/></mask>
  <mask id="sp-m2" maskUnits="userSpaceOnUse" x="-50" y="-20" width="400" height="150"><image href="${IMG.c2}" x="-50" y="-20" width="400" height="150" preserveAspectRatio="none"/></mask>
  <linearGradient id="sp-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color:rgb(var(--sp-c))" stop-opacity=".95"/><stop offset=".3" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="sp-lens"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".95"/><stop offset="1" style="stop-color:rgb(var(--sp-c))"/></radialGradient>
  <radialGradient id="sp-halo"><stop offset="0" style="stop-color:rgb(var(--sp-c))" stop-opacity=".9"/><stop offset="1" style="stop-color:rgb(var(--sp-c))" stop-opacity="0"/></radialGradient>
 </defs>
 <g class="proj"><g class="pulse"><g mask="url(#sp-edge)">
  <rect class="sky" x="-10" y="-10" width="320" height="130"/>
  <g class="hue"><g class="neb n1"><rect class="c1" x="-50" y="-20" width="400" height="150" mask="url(#sp-m1)"/></g>
  <g class="neb n2"><rect class="c2" x="-50" y="-20" width="400" height="150" mask="url(#sp-m2)"/></g>
  <g class="neb n3" opacity=".6"><rect class="c3" x="-50" y="-20" width="400" height="150" mask="url(#sp-m1)" transform="translate(300 105) scale(-1 -1)"/></g></g>
  <g class="neb n2" opacity=".42"><rect fill="#fff" x="-50" y="-20" width="400" height="150" mask="url(#sp-m1)"/></g>
  <g class="stars">${STARS.map(([x, y, r, d, g]) => `<circle${g ? ' class="g"' : ''} cx="${x}" cy="${y}" r="${r}" style="animation-delay:-${d}s"/>`).join('')}</g>
 </g></g></g>
 <path class="beam b1" d="M137 85 L64 34 L246 34 L160 92 Z"/>
 <path class="beam b2" d="M140 85 L96 26 L142 20 L150 88 Z"/><path class="beam b3" d="M150 88 L176 20 L226 28 L159 92 Z"/>
 <image class="photo" href="${IMG.img}" x="106" y="75" width="81" height="124"/>
 <ellipse class="halo" cx="148.5" cy="87.8" rx="25" ry="14" transform="rotate(17 148.5 87.8)" fill="url(#sp-halo)"/>
 <ellipse class="lens" cx="148.5" cy="87.8" rx="12.3" ry="5.3" transform="rotate(17 148.5 87.8)" fill="url(#sp-lens)"/>
 <ellipse class="spk" cx="164.7" cy="106.8" rx="9.6" ry="4.8" transform="rotate(20 164.7 106.8)" fill="url(#sp-halo)"/>
</svg>`;

  const TILES = [['brightness', 'mdi:brightness-6', 'show_brightness'], ['effect', 'mdi:palette-swatch-variant', 'show_effect'],
    ['power', 'mdi:flash', 'show_power'], ['energy', 'mdi:lightning-bolt-circle', 'show_energy']];

  // température de couleur (kelvins) → RGB approximatif (formule de Tanner Helland)
  const kelvinRgb = (k) => {
    const t = Math.max(1000, Math.min(40000, k)) / 100, cl = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
    const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
    return [cl(r), cl(g), cl(b)];
  };
  const hsRgb = (h, s) => { // teinte 0-360, saturation 0-100 → RGB (luminosité maximale)
    s /= 100; const f = (n) => { const k = (n + h / 60) % 6; return Math.round(255 * (1 - s * Math.max(0, Math.min(k, 4 - k, 1)))); };
    return [f(5), f(3), f(1)];
  };

  // teinte décalée : RGB → HSL, +deg, retour RGB (couleurs secondaires de la nébuleuse)
  const shiftHue = ([r, g, b], deg) => {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sa = 0;
    if (d) { sa = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    const k = (n) => { const q = (n + (h + deg) / 30) % 12; return Math.round(255 * (l - sa * Math.min(l, 1 - l) * Math.max(-1, Math.min(q - 3, 9 - q, 1)))); };
    return [k(0), k(8), k(4)];
  };

  class ApplianceStarProjectorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity: 'light+one',
      };
    }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const entity = ids.find((i) => /^light\./.test(i) && /(star|galax|nebula|etoile|sternen|aurora).*(proj|light|lamp)|(proj|lamp).*(star|galax|nebula|etoile|sternen)|h609[0-9]/i.test(i)) || '';
      if (!entity) return { entity: ids.find((i) => /^light\./.test(i)) || '' };
      const base = entity.split('.')[1], has = (id) => (ids.includes(id) ? id : '');
      const o = { entity, entity_scene: has(`select.${base}_scene`), entity_diy_scene: has(`select.${base}_diy_scene`), entity_music: has(`switch.${base}_music_mode`), entity_connectivity: has(`binary_sensor.${base}_connectivity`) };
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_effects: true, show_brightness: true, show_effect: true, show_power: true, show_energy: true, ...c };
      this._built = false; this._pend = {};
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch && !this._dragging) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dom(id) { return String(id || '').split('.')[0]; }
    _toggle(id) { const d = this._dom(id); this._hass.callService(['light', 'switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: id }); }

    // menus : effets (entity_scene, sinon effect_list de la lampe) et scènes perso (entity_diy_scene)
    _menu(kind) {
      const c = this._c, id = kind === 'diy' ? c.entity_diy_scene : c.entity_scene, s = this._st(id || (kind === 'diy' ? '' : c.entity)), a = (s && s.attributes) || {};
      const list = id ? a.options : a.effect_list, cur = id ? s && s.state : a.effect;
      return { list: Array.isArray(list) ? list.map(String) : [], cur: NOFX_RE.test(String(cur ?? '')) ? '' : String(cur) };
    }
    _choose(kind, v) {
      const c = this._c, id = kind === 'diy' ? c.entity_diy_scene : c.entity_scene; if (!v) return;
      if (id) this._hass.callService(this._dom(id), 'select_option', { entity_id: id, option: v });
      else this._hass.callService('light', 'turn_on', { entity_id: c.entity, effect: v });
      this._pend[kind] = { v, t: Date.now() }; // choix affiché en attendant que Home Assistant suive
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="sptitle"></div><div class="badge" id="spbadge"></div></div>
        ${SVG(esc(c.name || this._t('name')))}
        <div class="ctl" id="spctl"><button id="sppw" type="button"><ha-icon icon="mdi:power"></ha-icon></button><input id="spbr" class="hide" type="range" min="1" max="100" step="1" aria-label="${esc(this._t('brightness'))}"><output id="sppc" class="hide"></output><button id="spmu" class="hide" type="button"><ha-icon icon="mdi:music"></ha-icon></button></div>
        <label class="fxs hide" id="spfx"><ha-icon icon="mdi:creation"></ha-icon><select id="spsel" aria-label="${esc(this._t('effect'))}"></select></label>
        <label class="fxs diy hide" id="spdiy"><ha-icon icon="mdi:palette"></ha-icon><select id="spdsel" aria-label="${esc(this._l('diy_scene'))}"></select></label>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity));
      root.getElementById('sppw').addEventListener('click', () => this._toggle(c.entity));
      root.getElementById('spmu').addEventListener('click', () => this._toggle(c.entity_music));
      const br = root.getElementById('spbr');
      br.addEventListener('input', () => { this._dragging = true; root.getElementById('sppc').textContent = `${br.value} %`; });
      br.addEventListener('change', () => { this._dragging = false; this._hass.callService('light', 'turn_on', { entity_id: c.entity, brightness_pct: Number(br.value) }); });
      root.getElementById('spsel').addEventListener('change', (e) => this._choose('fx', e.target.value));
      root.getElementById('spdsel').addEventListener('change', (e) => this._choose('diy', e.target.value));
      const tgt = { brightness: c.entity, effect: c.entity_scene || c.entity, power: c.entity_power, energy: c.entity_energy };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(tgt[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // couleur imposée : #rrggbb, rgb(…) ou nom CSS, résolue par le navigateur (null si absente ou invalide)
    _css(v) {
      if (!v) return null;
      const el = document.createElement('canvas').getContext('2d'); el.fillStyle = '#8a6bff'; el.fillStyle = String(v);
      const m = /^#([0-9a-f]{6})$/i.exec(el.fillStyle); return m ? [0, 2, 4].map((i) => parseInt(m[1].substr(i, 2), 16)) : null;
    }
    _color(a) {
      const forced = this._css(this._c.color);
      if (forced) return forced;
      if (Array.isArray(a.rgb_color) && a.rgb_color.length >= 3 && a.rgb_color.some((v) => Number(v) > 0)) return a.rgb_color.slice(0, 3).map((v) => Math.max(0, Math.min(255, Math.round(Number(v) || 0))));
      if (Array.isArray(a.hs_color) && a.hs_color.length >= 2) return hsRgb(Number(a.hs_color[0]) || 0, Number(a.hs_color[1]) || 0);
      const k = Number(a.color_temp_kelvin) || (Number(a.color_temp) > 0 ? 1e6 / Number(a.color_temp) : NaN);
      return isNaN(k) ? [138, 107, 255] : kelvinRgb(k);
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity);
      const raw = s ? String(s.state) : '', a = (s && s.attributes) || {}, link = this._st(c.entity_connectivity);
      const offline = !!link && /^(off|false|0|disconnected|not_home)$/i.test(String(link.state));
      const st = !s || BAD_RE.test(raw) || offline ? 'unavailable' : ON_RE.test(raw) ? 'on' : 'off';
      const isLight = this._dom(c.entity) === 'light';
      const dimmable = isLight && (Array.isArray(a.supported_color_modes) ? a.supported_color_modes.some((m) => m !== 'onoff') : a.brightness != null);
      const bri = a.brightness != null ? Math.max(0, Math.min(1, Number(a.brightness) / 255)) : 1;
      const { list, cur } = this._menu('fx'), diy = this._menu('diy'), mu = this._st(c.entity_music), music = !!mu && ON_RE.test(String(mu.state));
      const fx = st === 'on' && !!(cur || diy.cur) && !c.color;
      card.className = `${st}${fx ? ' fx' : ''}${st === 'on' && music ? ' music' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${card.classList.contains('ac-tp') ? ' ac-tp' : ''}`;
      // sans effet : trois nuances proches de la couleur de la lampe ; avec effet : trois teintes éloignées
      const col = st === 'on' || !this._last ? this._color(a) : this._last, base = fx && Math.max(...col) - Math.min(...col) < 40 ? [138, 107, 255] : col;
      if (st === 'on') this._last = col; // éteinte, la lampe n'indique plus sa couleur : le fondu garde la dernière
      card.style.setProperty('--sp-c', base.join(','));
      card.style.setProperty('--sp-c2', shiftHue(base, fx ? 100 : 26).join(','));
      card.style.setProperty('--sp-c3', shiftHue(base, fx ? -80 : -24).join(','));
      card.style.setProperty('--sp-ink', base[0] * 0.3 + base[1] * 0.59 + base[2] * 0.11 > 120 ? '#1b1b1b' : '#fff');
      card.style.setProperty('--sp-b', (st === 'on' ? Math.max(0.1, bri) : 0).toFixed(2));
      r.getElementById('sptitle').textContent = c.name || a.friendly_name || this._t('name');
      const badge = r.getElementById('spbadge'); badge.textContent = this._t(offline ? 'offline' : st); badge.style.display = c.show_status === false ? 'none' : '';

      // commandes
      const pw = r.getElementById('sppw'), br = r.getElementById('spbr'), mb = r.getElementById('spmu'), no = st === 'unavailable';
      r.getElementById('spctl').classList.toggle('hide', c.show_controls === false || !s);
      pw.classList.toggle('on', st === 'on'); pw.setAttribute('aria-pressed', String(st === 'on')); pw.disabled = no;
      pw.title = this._t(st === 'on' ? 'turn_off' : 'turn_on'); pw.setAttribute('aria-label', pw.title);
      br.classList.toggle('hide', !dimmable); br.disabled = st !== 'on';
      const pc = r.getElementById('sppc'); pc.classList.toggle('hide', !dimmable || st !== 'on');
      if (!this._dragging) { br.value = String(Math.round(bri * 100)); pc.textContent = `${br.value} %`; }
      mb.classList.toggle('hide', !mu); mb.classList.toggle('on', music); mb.setAttribute('aria-pressed', String(music)); mb.disabled = no || (!!mu && BAD_RE.test(String(mu.state)));
      mb.title = this._l('music'); mb.setAttribute('aria-label', mb.title);
      [['fx', 'spfx', 'spsel', list, cur, this._t('choose_effect'), c.show_effects], ['diy', 'spdiy', 'spdsel', diy.list, diy.cur, this._l('diy_scene')]].forEach(([kind, box, id, all, now, hint, show]) => {
        const p = this._pend[kind], shown = p && p.t > Date.now() - 5000 && p.v !== now ? p.v : now;
        if (p && shown === now) this._pend[kind] = null;
        const sel = r.getElementById(id), opts = shown && !all.includes(shown) ? [shown, ...all] : all, sig = JSON.stringify(opts);
        r.getElementById(box).classList.toggle('hide', c.show_controls === false || show === false || !opts.length);
        if (sel.dataset.sig !== sig) {
          sel.dataset.sig = sig;
          sel.innerHTML = `<option value="" disabled>${esc(hint)}</option>` + opts.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('');
        }
        sel.value = shown; sel.disabled = no;
      });

      // tuiles
      const V = {
        brightness: [dimmable && st === 'on', this._fmt(bri * 100, 0), '%'],
        effect: [list.length > 0 || !!cur, cur || this._t('none'), ''],
        power: [c.entity_power, this._fmt(this._num(c.entity_power), 1), this._unit(c.entity_power, 'W')],
        energy: [c.entity_energy, this._fmt(this._num(c.entity_energy), 2), this._unit(c.entity_energy, 'kWh')],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceStarProjectorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceStarProjectorCardEditor extends HTMLElement {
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
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', ['light', 'switch', 'input_boolean']), ent('entity_scene', ['select', 'input_select']), ent('entity_diy_scene', ['select', 'input_select']), ent('entity_music', ['switch', 'input_boolean']), ent('entity_connectivity', ['binary_sensor', 'device_tracker']),
        { name: 'color', selector: { text: {} } },
        ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_controls'), bool('show_effects'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceStarProjectorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Projecteur d’étoiles et de nébuleuse animé (Govee H6095 et autres) : couleur, luminosité, effets, mode musique.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/star-projector.md',
  });
})();
