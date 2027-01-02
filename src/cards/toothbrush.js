/* Carte « Brosse à dents électrique » — custom:appliance-toothbrush-card
 * Brosse dessinée (SVG) posée sur son socle de charge. L'écran de la brosse montre la batterie (au repos, en charge)
 * ou les secteurs de la bouche (pendant le brossage) ; la bague lumineuse prend la couleur de la pression (vert : bonne, rouge : trop
 * forte, blanc : trop faible) ; le socle s'éclaire en charge.
 * Intégration Oral-B de Home Assistant : il suffit de choisir l'appareil (ou l'entité d'état), les autres entités du même appareil
 * sont trouvées par leur translation_key (batterie et signal par leur device_class). Chaque entité reste réglable à la main.
 */
(() => {
  const TAG = 'appliance-toothbrush-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n toothbrush*/{};
  const PLATFORM = 'oralb';
  // option de la carte → translation_key de l'intégration Oral-B (batterie et signal : device_class)
  const KEYS = { entity_state: 'toothbrush_state', entity_time: 'time', entity_sector: 'sector', entity_sectors: 'number_of_sectors', entity_mode: 'mode', entity_pressure: 'pressure' };
  const CLASSES = { entity_battery: 'battery', entity_signal: 'signal_strength' };
  // sans registre d'entités : suffixes des entity_id anglais (sensor.<brosse>_time…)
  const SUFFIX = { entity_time: 'time', entity_sector: 'sector', entity_sectors: 'number_of_sectors', entity_mode: 'mode', entity_pressure: 'pressure', entity_battery: 'battery', entity_signal: 'signal_strength' };
  const ENT = ['entity_state', 'entity_battery', 'entity_time', 'entity_sector', 'entity_sectors', 'entity_mode', 'entity_pressure', 'entity_signal'];
  const TILES = [['battery', 'mdi:battery', 'entity_battery', 'show_battery'], ['time', 'mdi:timer-outline', 'entity_time', 'show_time'], ['mode', 'mdi:tooth-outline', 'entity_mode', 'show_mode'],
    ['pressure', 'mdi:gauge', 'entity_pressure', 'show_pressure'], ['sector', 'mdi:chart-pie', 'entity_sector', 'show_sector'], ['signal', 'mdi:bluetooth', 'entity_signal', 'show_signal']];

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--tb-ok:var(--appliance-ok-color,#43d17a);--tb-charge:var(--appliance-cold-color,#4aa8ff);
  --tb-warn:var(--appliance-warn-color,#ffb02e);--tb-err:var(--appliance-error-color,#ff4d3f)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.brushing .badge{background:color-mix(in srgb,var(--tb-ok) 22%,transparent);color:var(--tb-ok)}
.charging .badge{background:color-mix(in srgb,var(--tb-charge) 22%,transparent);color:var(--tb-charge)}
.body{display:flex;align-items:center;gap:8px 16px;margin-top:4px}
svg.tb{display:block;flex:none;height:calc(210px * var(--illus-scale,1));width:auto;max-width:40%;cursor:pointer;overflow:visible}
.side{flex:1 1 0;min-width:0}
.big{font-size:30px;line-height:34px;font-weight:700;color:var(--primary-text-color);font-variant-numeric:tabular-nums}
.big small{font-size:15px;font-weight:500;margin-left:2px;color:var(--secondary-text-color)}
.brushing .big{color:var(--tb-ok)}.charging .big{color:var(--tb-charge)}
.lbl0{font-size:11px;color:var(--secondary-text-color)}
.bar{position:relative;height:6px;margin:6px 0 4px;border-radius:3px;background:var(--secondary-background-color,rgba(127,127,127,.2));overflow:hidden}
.bar i{display:block;height:100%;width:0;border-radius:3px;background:var(--tb-ok);transition:width .9s linear}
.bar.low i{background:var(--tb-warn)}.bar.crit i{background:var(--tb-err)}.charging .bar i{background:var(--tb-charge)}
.bar b{position:absolute;top:0;bottom:0;width:2px;background:var(--card-background-color,var(--ha-card-background,#1c1c1e))}
.sub{font-size:12px;line-height:16px;color:var(--secondary-text-color);min-height:16px;margin-bottom:8px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.alert .v{color:var(--tb-err)}
/* ---- illustration ---- */
.scr{fill:#07080a}.scr-c{opacity:0;transition:opacity .3s}
.st-idle .scr-bat,.charging .scr-bat,.brushing .scr-sec{opacity:1}
.bt-o{fill:none;stroke:#c9ced6;stroke-width:3}.bt-f{fill:var(--tb-ok);transition:height .6s,y .6s}
.bt-f.low{fill:var(--tb-warn)}.bt-f.crit{fill:var(--tb-err)}.charging .bt-f{fill:var(--tb-charge)}
.bolt{fill:#fff;opacity:0}.charging .bolt{opacity:1;animation:tbblink 1.8s ease-in-out infinite}
.sec{fill:none;stroke:#30343c;stroke-width:9}.sec.done{stroke:var(--tb-ok)}.sec.cur{stroke:#fff;animation:tbblink 1s ease-in-out infinite}
.prog{fill:#30343c}.prog-f{fill:var(--tb-ok)}
.ring{fill:none;stroke:transparent;stroke-width:7;transition:stroke .3s}
.brushing .ring{stroke:var(--tb-ok);filter:drop-shadow(0 0 5px var(--tb-ok))}
.brushing.p-high .ring{stroke:var(--tb-err);filter:drop-shadow(0 0 6px var(--tb-err))}
.brushing.p-low .ring{stroke:#f4f6ff;filter:drop-shadow(0 0 5px #fff)}
.glow{fill:url(#tbglow);opacity:0;transition:opacity .6s}.charging .glow{opacity:.95;animation:tbglow 2.6s ease-in-out infinite alternate}
.wave{fill:none;stroke:var(--tb-ok);stroke-width:4;stroke-linecap:round;opacity:0}
.brushing .wave{animation:tbwave .5s ease-out infinite}.brushing .wave.w2{animation-delay:-.25s}
.out svg.tb .brush{opacity:.55;filter:grayscale(.6)}
.noanim *{animation:none!important}
.d-ch{fill:url(#tbch);stroke:#9aa1ad;stroke-width:2}.d-ch2{fill:#f4f5f8;stroke:#b5bbc6;stroke-width:2}
.d-h{fill:url(#tbh);stroke:#a3a9b4;stroke-width:2}.d-chr{fill:url(#tbchr)}
.d-hd{fill:#fbfbfd;stroke:#a3a9b4;stroke-width:2}.d-br{fill:#7fc8ea}.d-br2{fill:#e9f6fc}.d-br3{fill:#2d9bd2}
@keyframes tbblink{50%{opacity:.35}}
@keyframes tbglow{to{opacity:.55}}
@keyframes tbwave{0%{opacity:.9;transform:scale(.85)}100%{opacity:0;transform:scale(1.25)}}
`;

  // Explicit cosmetic choices: BLE reports a family identifier, never the finish.
  // Fronts are original vector renderings of OEM product photography (see docs).
  const NATIVE = Object.freeze(Object.assign(Object.create(null), Object.fromEntries([
    ['io4','iO Series 4',[
      ['matte_black','Matte Black','#343a40','#777e84','#161a20','dark'],
      ['matte_white','Matte White','#f0f1f0','#fff','#aeb5b9','light'],
      ['light_blue','Light Blue','#adbfd0','#e8eff9','#6a859e','light'],
      ['lavender','Lavender','#c4b6d5','#f4ebff','#9687aa','light']]],
    ['io5','iO Series 5',[
      ['matte_black','Matte Black','#303337','#6e7379','#171b20','dark'],
      ['white','White','#f1f1ef','#fff','#aeb5b9','light'],
      ['grayish_blue','Grayish Blue','#849ab2','#c7d8ea','#536e89','dark'],
      ['pink','Pink','#e1b7c1','#ffe6ee','#b78095','dark']]],
    ['io6','iO Series 6',[
      ['black_lava','Black Lava','#25292d','#71787c','#121519','dark'],
      ['grey_opal','Grey Opal','#c1c3c5','#f0f1f1','#88919a','light'],
      ['pink_sand','Pink Sand','#d5b7b4','#fbe5e1','#a98587','light']]],
    ['io7','iO Series 7',[
      ['black_onyx','Black Onyx','#24282c','#70767c','#101215','dark'],
      ['white_alabaster','White Alabaster','#e6e7e4','#fff','#adb2b3','light']]],
    ['io8','iO Series 8',[
      ['black_onyx','Black Onyx','#24282c','#6b727a','#101215','dark'],
      ['white_alabaster','White Alabaster','#e6e7e4','#fff','#adb2b3','light'],
      ['violet_ametrine','Violet Ametrine','#80708d','#c9b5d4','#51425f','dark']]],
    ['io9','iO Series 9',[
      ['black_onyx','Black Onyx','#24282c','#6b737a','#101215','dark'],
      ['white_alabaster','White Alabaster','#e6e7e4','#fff','#adb2b3','light'],
      ['rose_quartz','Rose Quartz','#b77e87','#eec1c7','#81525e','light'],
      ['aqua_marine','Aqua Marine','#409b9f','#9bd5d7','#28696f','dark'],
      ['sapphire_blue','Sapphire Blue','#314b73','#7895bc','#192d4d','dark']]],
    ['io10','iO Series 10',[
      ['cosmic_black','Cosmic Black','#292e33','#747c84','#11151a','dark','speckle'],
      ['stardust_white','Stardust White','#eceeea','#fff','#afb5b6','light','speckle'],
      ['lunar_gold','Lunar Gold','#c4ad89','#f6e4bd','#88734f','dark','metal'],
      ['eclipse_gold','Eclipse Gold','#c1ac86','#ffeece','#8c7555','light','metal']]],
    ['genius_8000','Genius 8000',[
      ['white','White','#ebefed','#fff','#a7b0b0','light']]],
    ['genius_9000','Genius 9000',[
      ['black','Black','#252a2f','#72777e','#11151a','dark'],
      ['white','White','#ebefed','#fff','#a7b0b0','light'],
      ['rose_gold','Rose Gold','#ebefed','#fff','#a7b0b0','light','rose-panel']]],
    ['genius_x','Genius X',[
      ['black','Black','#252a2f','#72777e','#11151a','dark'],
      ['white','White','#ebefed','#fff','#a7b0b0','light']]],
  ].flatMap(([series, label, finishes]) => finishes.map(([finish, colour, body, light, edge, head, texture]) => [
    'oralb_' + series + '_' + finish, { series, label: 'Oral-B ' + label + ' · ' + colour, finish, colour, body, light, edge, head, texture }
  ])))));
  const NENT = ['entity_state','entity_battery','entity_time'];
  const NTILES = TILES.slice(0,2);
  const NATIVE_CSS = `
ha-card.tb-native{container-type:inline-size;padding:12px;--tb-status:var(--secondary-text-color,#82929f)}
.tb-native.brushing{--tb-status:var(--appliance-ok-color,#27a75d)}
.tb-native.charging{--tb-status:var(--appliance-cold-color,#238edf)}
.tb-native .badge{background:color-mix(in srgb,var(--tb-status) 13%,transparent);color:var(--tb-status);max-width:100%;white-space:normal;overflow-wrap:anywhere}
.tb-native .title{font-size:13px;min-width:min(100%,8em);-webkit-line-clamp:3}
.tb-native .body{display:grid;grid-template-columns:minmax(66px,37%) minmax(0,1fr);gap:4px 10px;margin-top:8px;align-items:center}
.tb-native svg.tb{height:calc(228px * var(--illus-scale,1));width:100%;max-width:100%;overflow:visible;cursor:default}
.tb-native .native-metrics{display:grid;gap:8px;min-width:0}
.tb-native .native-tile{background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:11px;padding:9px 8px;min-width:0;cursor:pointer}
.tb-native .native-label{font-size:11px;color:var(--secondary-text-color);white-space:normal;overflow-wrap:anywhere}
.tb-native .native-value{font-size:22px;font-weight:650;line-height:1.4;color:var(--primary-text-color);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.tb-native .native-track{height:5px;border-radius:4px;background:var(--secondary-background-color,rgba(127,127,127,.2));overflow:hidden;margin-top:5px}
.tb-native .native-track i{display:block;height:100%;border-radius:4px;background:var(--tb-status)}
.tb-native .native-mark{fill:var(--tb-status);stroke:var(--tb-status)}
.tb-native .native-pulse{fill:none;stroke:var(--tb-status);stroke-width:1.5;opacity:.25;transform-box:fill-box;transform-origin:center}
.tb-native.brushing .native-pulse,.tb-native.charging .native-pulse{animation:tbNativePulse 1.8s ease-in-out infinite}
.tb-native .native-detail{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--secondary-text-color);min-width:0}
.tb-native .native-detail span{overflow-wrap:anywhere}
.tb-native [hidden]{display:none!important}
@container(max-width:170px){.tb-native .body{grid-template-columns:1fr;gap:6px}.tb-native svg.tb{height:calc(180px * var(--illus-scale,1))}.tb-native .native-metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.tb-native .native-tile{padding:6px 4px}.tb-native .native-value{font-size:16px}.tb-native .native-label{font-size:10px}}
@keyframes tbNativePulse{0%,100%{transform:scale(.85);opacity:.2}50%{transform:scale(1.55);opacity:.7}}
@media(prefers-reduced-motion:reduce){.tb-native *{animation:none!important;transition:none!important}}
`;
  // OEM handle geometry: iO4 elongated pale control insert; iO5 isolated mode indicator
  // stack; iO6–10 screen capsule (kept dark, since HA does not report screen contents).
  // Genius X has a broader handle, physical two-button insert and vertical LEDs.
  const nativeSVG = (key, m) => {
    const esc = window.applianceEsc, isG = m.series.startsWith('genius_'), is4 = m.series === 'io4', is5 = m.series === 'io5', bright = m.head === 'light';
    const headBase = bright ? '#e9efed' : '#333b40', headEdge = bright ? '#a9b5ba' : '#192029';
    const bodyPath = isG ? 'M38 108 Q35 114 34 134 L33 266 Q33 282 45 285 H65 Q77 282 77 266 L76 134 Q75 114 72 108 Z' : 'M43 111 Q37 118 36 139 L37 263 Q37 283 47 287 Q55 290 65 286 Q74 282 74 263 L75 139 Q74 119 67 111 Z';
    const speckles = m.texture === 'speckle' ? Array.from({length:44},(_,i)=>`<circle cx="${42+(i*17)%29}" cy="${126+(i*41)%151}" r="${.18+(i%4)*.18}" fill="${bright?'#87939b':'#c1c9cf'}" opacity="${.13+(i%3)*.10}"/>`).join('') : '';
    const panel = isG ? `${m.texture==='rose-panel'?'<rect x="41" y="120" width="28" height="142" rx="14" fill="#c18575" stroke="#9f6156" stroke-width=".65"/>':`<rect x="39.5" y="118" width="31" height="147" rx="15" fill="${bright?'#e0e5e5':'#292d32'}" stroke="${m.edge}" stroke-width=".65"/>`}<rect x="43" y="121" width="24" height="74" rx="12" fill="${bright?'#d1d6d8':'#161b21'}" stroke="${m.edge}" stroke-width=".6"/><circle cx="55" cy="142" r="8" fill="none" stroke="${bright?'#869398':'#6a737c'}" stroke-width="1"/><circle cx="55" cy="176" r="7" fill="none" stroke="${bright?'#869398':'#6a737c'}" stroke-width="1"/>` :
      is4 ? '<rect x="48" y="130" width="14" height="61" rx="7" fill="#e5e8e8" stroke="#9ca4a7" stroke-width=".5"/><circle cx="55" cy="143" r="4.2" fill="#f9fbfb" stroke="#9fa7a9" stroke-width=".45"/><circle cx="55" cy="178" r="3.5" fill="#cfd6d8"/>' :
      is5 ? `<rect x="48" y="130" width="14" height="83" rx="7" fill="#22272c" stroke="${m.edge}" stroke-width=".5"/><circle cx="55" cy="141" r="5.5" fill="none" stroke="#a3a9af" stroke-width="1"/><circle cx="55" cy="202" r="4" fill="none" stroke="#a3a9af" stroke-width=".8"/>` :
      '<rect x="46" y="127" width="18" height="83" rx="9" fill="#11151a" stroke="#49515b" stroke-width=".65"/><rect x="49" y="156" width="12" height="27" rx="4" fill="#161c24"/><circle cx="55" cy="140" r="5.5" fill="none" stroke="#626c75" stroke-width="1"/><circle cx="55" cy="197" r="4" fill="none" stroke="#626c75" stroke-width=".8"/>';
    const icons = isG ? [205,216,227,238,249] : is5 ? [157,165,173,181,189] : [];
    const powerY = isG?142:is4?143: is5?141:140;
    const bristles = Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<ellipse cx="${(55+7.8*Math.cos(a)).toFixed(2)}" cy="${(23+8.3*Math.sin(a)).toFixed(2)}" rx="2.35" ry="2.9" transform="rotate(${i*30} ${(55+7.8*Math.cos(a)).toFixed(2)} ${(23+8.3*Math.sin(a)).toFixed(2)})" fill="${i%3===0?'#4ba8a2':i%3===1?'#dce9ee':'#3974a5'}"/>`;}).join('');
    return `<svg class="tb" data-model="${esc(key)}" data-view="front" data-finish="${esc(m.finish)}" viewBox="0 0 110 310" role="img" aria-label="${esc(m.label)}">
      <defs><linearGradient id="tbn-body"><stop stop-color="${m.edge}"/><stop offset=".20" stop-color="${m.body}"/><stop offset=".48" stop-color="${m.light}"/><stop offset=".69" stop-color="${m.body}"/><stop offset="1" stop-color="${m.edge}"/></linearGradient>
      <linearGradient id="tbn-neck"><stop stop-color="${headEdge}"/><stop offset=".46" stop-color="${headBase}"/><stop offset="1" stop-color="${headEdge}"/></linearGradient>
      <radialGradient id="tbn-shadow"><stop stop-color="#1f2937" stop-opacity=".24"/><stop offset="1" stop-color="#1f2937" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="55" cy="293" rx="30" ry="6" fill="url(#tbn-shadow)"/>
      <path d="M48 30 Q49 52 48 69 L44 101 Q43 107 40 112 L70 112 Q67 107 66 101 L62 69 Q61 52 62 30 Z" fill="url(#tbn-neck)" stroke="${headEdge}" stroke-width=".6"/>
      <path d="M50 42 L50 70 L47 98" stroke="#ffffff" stroke-opacity=".2" stroke-width="1.5" fill="none"/>
      <ellipse cx="55" cy="23" rx="11.7" ry="12.3" fill="${headBase}" stroke="${headEdge}" stroke-width=".7"/><ellipse cx="55" cy="23" rx="10.1" ry="10.8" fill="#a9d0d9"/>${bristles}<ellipse cx="55" cy="23" rx="3.1" ry="4" fill="#e7f0ec"/><circle cx="55" cy="23" r="1.9" fill="#417eab"/>
      <path d="${bodyPath}" fill="url(#tbn-body)" stroke="${m.edge}" stroke-width=".8"/><path d="M41 141 L42 258 Q42 277 47 281" fill="none" stroke="#ffffff" stroke-opacity=".20" stroke-width=".8"/>
      ${speckles}<rect x="40.5" y="108" width="29" height="5" rx="2.1" fill="${m.texture==='metal'?'#b9a478':'#c8cdcd'}" stroke="${m.edge}" stroke-width=".45"/>
      ${panel}<path d="M55 ${powerY-3} V${powerY} M52.7 ${powerY-1.8} A3 3 0 1 0 57.3 ${powerY-1.8}" stroke="${is4?'#838e91':'#a4afb5'}" fill="none" stroke-width=".65" stroke-linecap="round"/>
      ${icons.map((y,i)=>`<circle cx="55" cy="${y}" r="1.7" fill="none" stroke="#8a999f" stroke-opacity=".7" stroke-width=".7"/><path d="M53.2 ${y}h3.6" stroke="#a1adb2" stroke-width=".5"/>`).join('')}
      <ellipse cx="55" cy="263" rx="7.1" ry="2.8" fill="none" stroke="${bright?'#869397':'#c3c7c9'}" stroke-width=".6"/><text x="55" y="264.2" font-size="3.2" text-anchor="middle" fill="${bright?'#68777c':'#c3c7c9'}">Oral-B</text>
      ${isG?'':`<text x="55" y="274" font-size="6" font-weight="600" text-anchor="middle" fill="${bright?'#788589':'#c0c7cc'}">iO</text>`}
      <path d="M45 284 Q55 286 65 284" fill="none" stroke="${m.edge}" stroke-width=".6"/>
      <g aria-hidden="true"><circle class="native-pulse" cx="55" cy="303" r="4.1"/><circle class="native-mark" cx="55" cy="303" r="2.3"/></g>
    </svg>`;
  };

  // dessin de la brosse et du socle (viewBox 230 × 1054)
  const DRAW = `<ellipse class="d-ch" cx="115" cy="1018" rx="106" ry="32"/><rect class="d-ch" x="9" y="980" width="212" height="40" stroke="none"/>
    <ellipse class="d-ch2" cx="115" cy="980" rx="106" ry="26"/>
    <path class="d-h" d="M60 925Q60 958 88 958L142 958Q170 958 170 925L170 470Q170 405 152 352L134 120Q133 72 127 62L103 62Q97 72 96 120L78 352Q60 405 60 470Z"/>
    <rect class="d-chr" x="72" y="925" width="86" height="34" rx="14"/><rect class="d-chr" x="78" y="333" width="74" height="16" rx="6"/>
    <ellipse class="d-hd" cx="115" cy="38" rx="28" ry="29"/><circle class="d-br" cx="115" cy="38" r="21"/><circle class="d-br2" cx="115" cy="38" r="13"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<circle class="d-br3" cx="${(115 + 17 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(38 + 17 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.4"/>`).join('')}
    <circle class="d-br3" cx="115" cy="38" r="5"/>
    <rect class="scr" x="84" y="401" width="65" height="211" rx="28"/>`;
  // arc d'un secteur (i sur n) autour du centre de l'écran
  const arc = (i, n, cx = 116.5, cy = 470, r = 22) => {
    const g = n > 1 ? 0.16 : 0, a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + g, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - g;
    const p = (a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    return n <= 1 ? `M${cx} ${cy - r}a${r} ${r} 0 1 1 -0.01 0` : `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`;
  };
  const SVG = (label, n) => `<svg class="tb" viewBox="0 0 230 1054" role="img" aria-label="${window.applianceEsc(label)}"><defs>
    <radialGradient id="tbglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4aa8ff" stop-opacity=".95"/><stop offset=".55" stop-color="#2f7dff" stop-opacity=".45"/><stop offset="1" stop-color="#2f7dff" stop-opacity="0"/></radialGradient>
    <linearGradient id="tbh" x1="0" x2="1"><stop offset="0" stop-color="#dfe2e8"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#c8ccd4"/></linearGradient>
    <linearGradient id="tbch" x1="0" x2="1"><stop offset="0" stop-color="#d7dbe2"/><stop offset=".4" stop-color="#fafbfc"/><stop offset="1" stop-color="#c3c8d0"/></linearGradient>
    <linearGradient id="tbchr" x1="0" x2="1"><stop offset="0" stop-color="#8b9099"/><stop offset=".4" stop-color="#f2f3f5"/><stop offset="1" stop-color="#7d838d"/></linearGradient></defs>
    <ellipse class="glow" cx="115" cy="1026" rx="140" ry="48"/>
    <g class="brush">${DRAW}</g>
    <g class="scr-c scr-bat"><rect class="bt-o" x="102" y="432" width="29" height="138" rx="6"/><rect class="bt-o" x="110" y="424" width="13" height="8" rx="2"/>
      <rect class="bt-f" id="tbbf" x="106" y="566" width="21" height="0" rx="3"/><path class="bolt" d="M120 470l-14 33h10l-4 27 15-36h-10z"/></g>
    <g class="scr-c scr-sec">${Array.from({ length: n }, (_, i) => `<path class="sec" data-s="${i + 1}" d="${arc(i, n)}"/>`).join('')}
      <rect class="prog" x="96" y="530" width="41" height="7" rx="3.5"/><rect class="prog-f" id="tbpf" x="96" y="530" width="0" height="7" rx="3.5"/></g>
    <ellipse class="ring" cx="115" cy="341" rx="38" ry="6"/>
    <path class="wave" d="M78 20q-10 18 0 36" style="transform-origin:86px 38px"/><path class="wave" d="M152 20q10 18 0 36" style="transform-origin:144px 38px"/>
    <path class="wave w2" d="M70 14q-14 24 0 48" style="transform-origin:80px 38px"/><path class="wave w2" d="M160 14q14 24 0 48" style="transform-origin:150px 38px"/></svg>`;

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceToothbrushCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const e = Object.values((hass && hass.entities) || {}).find((x) => x.platform === PLATFORM && x.translation_key === 'toothbrush_state' && x.device_id);
      return e ? { device: e.device_id } : {};
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (window.applianceSize) window.applianceSize(this, c);
      this._c = { target_seconds: 120, show_status: true, ...Object.fromEntries(TILES.map(([k, , , o]) => [o, k !== 'signal'])), ...c };
      if (NATIVE[this._c.model]) {
        // The model-specific cards are read-only. Legacy generic configuration is preserved.
        this._c = {...this._c, extra_controls: [], extra_tiles: [], tap_action: undefined, hold_action: undefined, double_tap_action: undefined};
      }
      this._built = false; this._reg = null; this._ids = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      this._hass = h; if (!this._c) return;
      this._resolve();
      if (window.applianceChanged(this, h, this._watch)) this._render();
    }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d }); }
    _clock(s) { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

    /* Entités : celles de la config, complétées par celles du même appareil Oral-B */
    _resolve() {
      if (NATIVE[this._c.model]) return this._resolveNative();
      const h = this._hass, reg = h.entities || {};
      if (this._ids && this._reg === reg) return;
      this._reg = reg;
      const c = this._c, list = Object.values(reg).filter((e) => e.platform === PLATFORM && e.device_id);
      let dev = c.device;
      const manual = ENT.map((k) => c[k]).filter(Boolean);
      if (!dev && manual.length) dev = manual.map((id) => list.find((e) => e.entity_id === id)).find(Boolean)?.device_id;
      if (!dev && !manual.length) dev = list.find((e) => e.translation_key === 'toothbrush_state')?.device_id;
      const mine = dev ? list.filter((e) => e.device_id === dev) : [];
      const ids = {};
      for (const k of ENT) {
        ids[k] = c[k] || (KEYS[k] && mine.find((e) => e.translation_key === KEYS[k] && e.entity_id.startsWith('sensor.'))
          || CLASSES[k] && mine.find((e) => ((h.states[e.entity_id] || {}).attributes || {}).device_class === CLASSES[k]))?.entity_id;
      }
      // sans registre (ou entités hors registre) : voisines de l'entité d'état par leur suffixe
      const base = ids.entity_state && ids.entity_state.startsWith('sensor.') ? ids.entity_state : '';
      if (base) for (const [k, s] of Object.entries(SUFFIX)) if (!ids[k] && h.states[`${base}_${s}`]) ids[k] = `${base}_${s}`;
      this._ids = ids;
      this._watch = { ...ids };
    }
    _resolveNative() {
      const h = this._hass, c = this._c, reg = h.entities || {};
      const all = Object.values(reg).filter(e=>e.platform === PLATFORM && e.device_id && e.entity_id?.startsWith('sensor.'));
      const explicit = NENT.filter(k=>typeof c[k]==='string' && c[k].startsWith('sensor.')).map(k=>c[k]);
      const devices = new Set(explicit.map(id=>all.find(e=>e.entity_id===id)?.device_id).filter(Boolean));
      let dev = c.device || (devices.size===1 ? [...devices][0] : undefined);
      if (!dev && !explicit.length && !NENT.some(k=>Object.prototype.hasOwnProperty.call(c,k))) {
        const candidates = [...new Set(all.filter(e=>e.translation_key===KEYS.entity_state).map(e=>e.device_id))];
        if (candidates.length===1) dev=candidates[0];
      }
      const scoped = all.filter(e=>e.device_id===dev);
      const findUnique = f=>{const matches=scoped.filter(f);return matches.length===1?matches[0].entity_id:undefined;};
      const ids = {};
      for (const k of NENT) {
        if (Object.prototype.hasOwnProperty.call(c,k)) { ids[k] = typeof c[k]==='string' && c[k].startsWith('sensor.') ? c[k] : undefined; continue; }
        if (k==='entity_state') ids[k]=findUnique(e=>e.translation_key===KEYS.entity_state);
        if (k==='entity_battery') ids[k]=findUnique(e=>h.states[e.entity_id]?.attributes?.device_class==='battery');
        if (k==='entity_time') ids[k]=findUnique(e=>e.translation_key==='time') || findUnique(e=>h.states[e.entity_id]?.attributes?.device_class==='duration');
      }
      if (!this._ids || NENT.some(k=>this._ids[k]!==ids[k])) {this._ids=ids;this._watch={...ids};}
      this._reg=reg;
    }
    _nativeStatus() {
      const s=this._s('entity_state'), v=this._v('entity_state').toLowerCase();
      if (s?.attributes?.assumed_state === true || !s || !v || v==='unknown') {
        return ['unknown',v==='unavailable' || s?.state==='unavailable' ? this._t('mode_unavailable') : this._t('mode_unknown')];
      }
      if (v==='running') return ['brushing', this._l('brushing')];
      if (v==='charging') return ['charging', this._l('charging')];
      if (v==='idle') return ['idle',this._l('idle')];
      if (v==='off') return ['off',this._l('off')];
      if (v==='sleeping' || v==='transport') return ['standby',this._l('standby')];
      return ['other',this._txt('entity_state') || this._t('mode_unknown')];
    }
    _nativeValue(k) {
      const s=this._s(k), v=this._v(k);
      if (!s || s.attributes?.assumed_state===true || !/^-?[0-9]+(?:[.][0-9]+)?$/.test(v)) return NaN;
      const n=Number(v), unit=s.attributes?.unit_of_measurement;
      if (!Number.isFinite(n) || n<0) return NaN;
      if (k==='entity_battery') return n<=100 && unit==='%' ? n : NaN;
      const factor={s:1,min:60,h:3600}[unit];
      const seconds=factor*n;
      return Number.isSafeInteger(Math.round(seconds))?seconds:NaN;
    }
    _buildNative(m) {
      const c=this._c, root=this.shadowRoot || this.attachShadow({mode:'open'});
      root.innerHTML=`<style>${CSS}${NATIVE_CSS}</style><ha-card class="tb-native">
        <div class="head"><div class="title" id="tbtitle"></div><div id="tbbadge" class="badge"></div></div>
        <div class="body">${nativeSVG(c.model,m)}<div class="native-metrics">
          ${NTILES.map(([k,ic,e])=>`<div class="native-tile" data-k="${k}" data-e="${e}" role="button" tabindex="0"><div class="native-label" id="tbn-${k}-label"></div><div class="native-value" id="tbn-${k}-value"></div>${k==='battery'?'<div class="native-track"><i id="tbn-battery-bar"></i></div>':''}</div>`).join('')}
        </div></div></ha-card>`;
      root.querySelectorAll('.native-tile').forEach(el=>{
        const more=()=>{const id=this._ids[el.dataset.e];if(id)this._more(id);};
        el.addEventListener('click',more);
        el.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();more();}});
      });
      this._root=root; this._card=root.querySelector('ha-card');this._built=true;this._lng=this._lang(T);
    }
    _renderNative(m) {
      if (!this._built || this._lng!==this._lang(T)) this._buildNative(m);
      const c=this._c,r=this._root,[status,label]=this._nativeStatus(),bat=this._nativeValue('entity_battery'),time=this._nativeValue('entity_time');
      this._card.className=`tb-native ${status}${c.animations===false || c.show_status===false?' noanim':''}`;
      r.getElementById('tbtitle').textContent=c.name || m.label;
      const badge=r.getElementById('tbbadge');badge.textContent=label;badge.hidden=c.show_status===false;
      r.querySelector('.native-mark').parentElement.style.display=c.show_status===false?'none':'';
      for (const [key,,,opt] of NTILES) {
        const el=r.querySelector(`.native-tile[data-k="${key}"]`), val=key==='battery'?bat:time, id=this._ids[el.dataset.e];
        el.hidden=c[opt]===false;
        el.setAttribute('aria-disabled',id?'false':'true');el.tabIndex=id?0:-1;
        r.getElementById(`tbn-${key}-label`).textContent=this._l(key==='battery'?'battery':'brushing_time');
        r.getElementById(`tbn-${key}-value`).textContent=Number.isFinite(val)?(key==='battery'?`${this._fmt(val,1)}%`:this._clock(val)):'--';
      }
      r.getElementById('tbn-battery-bar').style.width=Number.isFinite(bat)?bat+'%':'0%';
    }

    _s(k) { const id = this._ids[k]; return id ? this._st(id) : undefined; }
    _v(k) { const s = this._s(k); return this._ok(s) ? String(s.state).trim() : ''; }
    _n(k) { const v = parseFloat(this._v(k).replace(',', '.')); return isFinite(v) ? v : NaN; }
    // texte d'une valeur (mode, pression…) : traduction de Home Assistant, sinon la valeur mise en forme
    _txt(k) {
      const s = this._s(k), v = this._v(k); if (!v) return '';
      if (this._hass.formatEntityState) { try { const f = this._hass.formatEntityState(s); if (f && f !== v) return f; } catch (e) { /* ancienne version */ } }
      const p = v.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
      return p.charAt(0).toUpperCase() + p.slice(1);
    }
    _state() {
      const s = this._s('entity_state'), v = this._v('entity_state').toLowerCase().replace(/[_-]+/g, ' ');
      if (!this._ids.entity_state) return isNaN(this._n('entity_battery')) ? 'out' : 'idle';
      if (!s || !v) return 'out';
      if (/^(running|brushing)$/.test(v)) return 'brushing';
      if (v === 'charging') return 'charging';
      if (/^(sleeping|sleep|transport|standby)$/.test(v)) return 'standby';
      if (/^(off|power off)$/.test(v)) return 'off';
      return 'idle';
    }
    _sector() { const m = this._v('entity_sector').match(/(\d+)/); return m ? +m[1] : 0; }
    _sectors() { const n = Math.round(this._n('entity_sectors')); return n >= 1 && n <= 8 ? n : 4; }
    _press() { const v = this._v('entity_pressure').toLowerCase(); return /high|hoch|haut|fort/.test(v) ? 'high' : /low|niedrig|faible|bas/.test(v) ? 'low' : v ? 'normal' : ''; }

    _build() {
      const c = this._c, root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      this._n0 = this._sectors();
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="tbtitle"></div><div class="badge" id="tbbadge"></div></div>
        <div class="body">${SVG(c.name || this._t('name'), this._n0)}
          <div class="side"><div class="big" id="tbbig"></div><div class="lbl0" id="tbbl"></div><div class="bar" id="tbbar"><i id="tbbi"></i></div><div class="sub" id="tbsub"></div>
            <div class="tiles">${TILES.map(([k, ic, e]) => `<div class="tile hide" data-k="${k}" data-e="${e}"><div class="l"><ha-icon icon="${window.applianceIcon(c, k, ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></div>
        </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._ids.entity_state || this._ids.entity_battery));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._ids[el.dataset.e])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._lng = this._lang(T);
    }

    _render() {
      this._resolve();
      const native=NATIVE[this._c.model];
      if(native)return this._renderNative(native);
      if (!this._built || this._lng !== this._lang(T) || this._n0 !== this._sectors()) this._build();
      const c = this._c, r = this._root, st = this._state(), pr = this._press();
      const bat = this._n('entity_battery'), time = this._n('entity_time'), sec = this._sector(), n = this._n0, goal = Math.max(10, Number(c.target_seconds) || 120);
      const lv = isNaN(bat) ? '' : bat <= 10 ? 'crit' : bat <= 25 ? 'low' : '';
      this._card.className = `${st}${st === 'idle' || st === 'standby' || st === 'off' ? ' st-idle' : ''}${pr ? ` p-${pr}` : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('tbtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('tbbadge'); badge.textContent = this._l(st); badge.style.display = c.show_status === false ? 'none' : '';

      // écran de la brosse : batterie, ou secteurs et progression du brossage
      const bf = r.getElementById('tbbf'), hgt = isNaN(bat) ? 0 : Math.max(0, Math.min(100, bat)) * 1.3;
      bf.setAttribute('height', hgt.toFixed(1)); bf.setAttribute('y', (566 - hgt).toFixed(1)); bf.setAttribute('class', `bt-f ${lv}`);
      r.querySelectorAll('.sec').forEach((p) => { const i = +p.dataset.s; p.setAttribute('class', `sec${sec && i < sec ? ' done' : ''}${i === sec ? ' cur' : ''}`); });
      r.getElementById('tbpf').setAttribute('width', isNaN(time) ? 0 : (41 * Math.min(1, time / goal)).toFixed(1));

      // grande valeur : temps de brossage pendant le brossage, sinon batterie
      const big = r.getElementById('tbbig'), bar = r.getElementById('tbbar'), sub = r.getElementById('tbsub');
      const brushing = st === 'brushing', small = (t) => { const e = document.createElement('small'); e.textContent = t; return e; };
      bar.querySelectorAll('b').forEach((e) => e.remove());
      if (brushing) {
        big.replaceChildren(isNaN(time) ? '--' : this._clock(time), small(`/ ${this._clock(goal)}`));
        r.getElementById('tbbl').textContent = this._l('brushing_time');
        r.getElementById('tbbi').style.width = `${isNaN(time) ? 0 : Math.min(100, (time / goal) * 100).toFixed(1)}%`;
        bar.className = 'bar';
        for (let i = 1; i < n; i++) { const b = document.createElement('b'); b.style.left = `${(i / n) * 100}%`; bar.appendChild(b); }
        sub.textContent = [sec ? `${this._l('sector')} ${sec} / ${n}` : '', pr === 'high' ? this._l('pressure_high') : ''].filter(Boolean).join(' · ');
      } else {
        big.replaceChildren(isNaN(bat) ? '--' : this._fmt(bat), small('%'));
        r.getElementById('tbbl').textContent = this._l('battery');
        r.getElementById('tbbi').style.width = `${isNaN(bat) ? 0 : Math.max(0, Math.min(100, bat))}%`;
        bar.className = `bar ${lv}`;
        sub.textContent = !isNaN(time) && time > 0 ? `${this._l('last')}${/^fr/.test(this._lang(T)) ? ' : ' : ': '}${this._clock(time)}` : '';
      }

      // tuiles
      const VAL = {
        battery: [isNaN(bat) ? '--' : this._fmt(bat), '%'], time: [isNaN(time) ? '--' : this._clock(time), ''],
        mode: [this._txt('entity_mode') || '--', ''], pressure: [this._txt('entity_pressure') || '--', ''],
        sector: [sec ? `${sec} / ${n}` : '--', ''], signal: [this._fmt(this._n('entity_signal')), (this._s('entity_signal')?.attributes || {}).unit_of_measurement || 'dBm'],
      };
      TILES.forEach(([k, , e, opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = VAL[k];
        el.classList.toggle('hide', !this._ids[e] || c[opt] === false);
        el.classList.toggle('alert', k === 'pressure' && pr === 'high' && brushing);
        el.querySelector('.lbl').textContent = this._l(k === 'time' ? (brushing ? 'brushing_time' : 'last') : k);
        el.querySelector('.v').replaceChildren(String(val), small(unit));
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceToothbrushCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const before=this._c?.model; this._c = e.detail.value;
          if (before!==this._c.model) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const l = window.applianceLang(T, this._c, this._hass);
      const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const native=!!NATIVE[this._c?.model];
      const modelSelect={name:'model',selector:{select:{mode:'dropdown',options:[{value:'',label:T[l]?.name ?? T.en.name},...Object.entries(NATIVE).map(([value,m])=>({value,label:m.label}))]}}};
      this._form.schema = native ? [
        modelSelect,
        { name:'device', selector:{device:{filter:[{integration:PLATFORM}]}} },
        { name:'name', selector:{text:{}} }, {name:'labels',selector:{object:{}}},
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {name:'transparent',selector:{boolean:{}}},
        ...NENT.map(k=>ent(k,'sensor')), window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('show_battery'),bool('show_time'),bool('animations')]}
      ] : [
        modelSelect,
        { name: 'device' , selector: { device: { filter: [{ integration: PLATFORM }] } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...ENT.map((k) => ent(k, 'sensor')),
        { name: 'target_seconds', default: 120, selector: { number: { min: 10, max: 600, step: 10, mode: 'box', unit_of_measurement: 's' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...TILES.map(([k, , , o]) => bool(o, k !== 'signal')), bool('animations')] },
      ];
      this._form.computeLabel = (s) => T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', ApplianceToothbrushCardEditor);

  window.applianceDefine(TAG, ApplianceToothbrushCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Brosse à dents électrique (Oral-B) : batterie, charge, temps de brossage, secteurs, mode et pression.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/toothbrush.md',
  });
})();
