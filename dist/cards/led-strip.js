/* Carte « Ruban LED » — custom:appliance-led-strip-card
 * Ruban LED piloté par une entité `light` (couleur, luminosité, effet) ou un simple `switch` / `input_boolean` (module on / off).
 * `shape: bars` : deux barres verticales (type Govee DreamView) de part et d'autre d'un téléviseur, même entité.
 * Dessin : le ruban seul (pastilles LED sur une bande souple) avec sa lueur, sans décor.
 * La lueur prend la couleur réelle de l'ampoule (rgb_color, hs_color, color_temp_kelvin), à défaut un blanc chaud, et suit la luminosité.
 * Commandes : marche / arrêt, curseur de luminosité (si l'entité sait varier), effet suivant (si l'entité a des effets).
 */
(() => {
  const TAG = 'appliance-led-strip-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"unknown":"Unknown","color":"Colour","white_warm":"Warm white","white_neutral":"Neutral white","white_cold":"Cold white","name":"LED strip","on":"On","off":"Off","unavailable":"Unavailable","turn_on":"Turn on","turn_off":"Turn off","brightness":"Brightness","effect":"Effect","none":"None","next_effect":"Next effect","power":"Power","energy":"Energy"},"cs":{"unknown":"Neznámé","color":"Barva","white_warm":"Teplá bílá","white_neutral":"Neutrální bílá","white_cold":"Studená bílá","name":"LED pásek","on":"Zapnuto","off":"Vypnuto","unavailable":"Nedostupné","turn_on":"Zapnout","turn_off":"Vypnout","brightness":"Jas","effect":"Efekt","none":"Žádný","next_effect":"Další efekt","power":"Výkon","energy":"Energie"},"da":{"unknown":"Ukendt","color":"Farve","white_warm":"Varm hvid","white_neutral":"Neutral hvid","white_cold":"Kold hvid","name":"LED-strip","on":"Tændt","off":"Slukket","unavailable":"Utilgængelig","turn_on":"Tænd","turn_off":"Sluk","brightness":"Lysstyrke","effect":"Effekt","none":"Ingen","next_effect":"Næste effekt","power":"Effekt","energy":"Energi"},"de":{"unknown":"Unbekannt","color":"Farbe","white_warm":"Warmweiß","white_neutral":"Neutralweiß","white_cold":"Kaltweiß","name":"LED-Streifen","on":"Ein","off":"Aus","unavailable":"Nicht verfügbar","turn_on":"Einschalten","turn_off":"Ausschalten","brightness":"Helligkeit","effect":"Effekt","none":"Keiner","next_effect":"Nächster Effekt","power":"Leistung","energy":"Energie"},"es":{"unknown":"Desconocido","color":"Color","white_warm":"Blanco cálido","white_neutral":"Blanco neutro","white_cold":"Blanco frío","name":"Tira LED","on":"Encendida","off":"Apagada","unavailable":"No disponible","turn_on":"Encender","turn_off":"Apagar","brightness":"Brillo","effect":"Efecto","none":"Ninguno","next_effect":"Efecto siguiente","power":"Potencia","energy":"Energía"},"fr":{"unknown":"Inconnu","color":"Couleur","white_warm":"Blanc chaud","white_neutral":"Blanc neutre","white_cold":"Blanc froid","name":"Ruban LED","on":"Allumé","off":"Éteint","unavailable":"Indisponible","turn_on":"Allumer","turn_off":"Éteindre","brightness":"Luminosité","effect":"Effet","none":"Aucun","next_effect":"Effet suivant","power":"Puissance","energy":"Énergie"},"hu":{"unknown":"Ismeretlen","color":"Szín","white_warm":"Melegfehér","white_neutral":"Semleges fehér","white_cold":"Hidegfehér","name":"LED szalag","on":"Be","off":"Ki","unavailable":"Nem elérhető","turn_on":"Bekapcsolás","turn_off":"Kikapcsolás","brightness":"Fényerő","effect":"Effekt","none":"Nincs","next_effect":"Következő effekt","power":"Teljesítmény","energy":"Energia"},"it":{"unknown":"Sconosciuto","color":"Colore","white_warm":"Bianco caldo","white_neutral":"Bianco neutro","white_cold":"Bianco freddo","name":"Striscia LED","on":"Acceso","off":"Spento","unavailable":"Non disponibile","turn_on":"Accendi","turn_off":"Spegni","brightness":"Luminosità","effect":"Effetto","none":"Nessuno","next_effect":"Effetto successivo","power":"Potenza","energy":"Energia"},"nb":{"unknown":"Ukjent","color":"Farge","white_warm":"Varmhvit","white_neutral":"Nøytralhvit","white_cold":"Kaldhvit","name":"LED-stripe","on":"På","off":"Av","unavailable":"Utilgjengelig","turn_on":"Slå på","turn_off":"Slå av","brightness":"Lysstyrke","effect":"Effekt","none":"Ingen","next_effect":"Neste effekt","power":"Effekt","energy":"Energi"},"nl":{"unknown":"Onbekend","color":"Kleur","white_warm":"Warmwit","white_neutral":"Neutraalwit","white_cold":"Koudwit","name":"Ledstrip","on":"Aan","off":"Uit","unavailable":"Niet beschikbaar","turn_on":"Inschakelen","turn_off":"Uitschakelen","brightness":"Helderheid","effect":"Effect","none":"Geen","next_effect":"Volgend effect","power":"Vermogen","energy":"Energie"},"pl":{"unknown":"Nieznany","color":"Kolor","white_warm":"Biały ciepły","white_neutral":"Biały neutralny","white_cold":"Biały zimny","name":"Taśma LED","on":"Włączona","off":"Wyłączona","unavailable":"Niedostępna","turn_on":"Włącz","turn_off":"Wyłącz","brightness":"Jasność","effect":"Efekt","none":"Brak","next_effect":"Następny efekt","power":"Moc","energy":"Energia"},"pt-BR":{"unknown":"Desconhecido","color":"Cor","white_warm":"Branco quente","white_neutral":"Branco neutro","white_cold":"Branco frio","name":"Fita LED","on":"Ligada","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligar","turn_off":"Desligar","brightness":"Brilho","effect":"Efeito","none":"Nenhum","next_effect":"Efeito seguinte","power":"Potência","energy":"Energia"},"pt-PT":{"unknown":"Desconhecido","color":"Cor","white_warm":"Branco quente","white_neutral":"Branco neutro","white_cold":"Branco frio","name":"Fita LED","on":"Ligada","off":"Desligado","unavailable":"Indisponível","turn_on":"Ligar","turn_off":"Desligar","brightness":"Brilho","effect":"Efeito","none":"Nenhum","next_effect":"Efeito seguinte","power":"Potência","energy":"Energia"},"ro":{"unknown":"Necunoscut","color":"Culoare","white_warm":"Alb cald","white_neutral":"Alb neutru","white_cold":"Alb rece","name":"Bandă LED","on":"Pornit","off":"Oprit","unavailable":"Indisponibil","turn_on":"Pornește","turn_off":"Oprește","brightness":"Luminozitate","effect":"Efect","none":"Niciunul","next_effect":"Efectul următor","power":"Putere","energy":"Energie"},"ru":{"unknown":"Неизвестно","color":"Цвет","white_warm":"Тёплый белый","white_neutral":"Нейтральный белый","white_cold":"Холодный белый","name":"Светодиодная лента","on":"Включена","off":"Выключена","unavailable":"Недоступно","turn_on":"Включить","turn_off":"Выключить","brightness":"Яркость","effect":"Эффект","none":"Нет","next_effect":"Следующий эффект","power":"Мощность","energy":"Энергия"},"sr":{"unknown":"Непознато","color":"Боја","white_warm":"Топла бела","white_neutral":"Неутрална бела","white_cold":"Хладна бела","name":"LED трака","on":"Укључено","off":"Искључено","unavailable":"Недоступно","turn_on":"Укључи","turn_off":"Искључи","brightness":"Осветљеност","effect":"Ефекат","none":"Нема","next_effect":"Следећи ефекат","power":"Снага","energy":"Енергија"},"sr-Latn":{"unknown":"Nepoznato","color":"Boja","white_warm":"Topla bela","white_neutral":"Neutralna bela","white_cold":"Hladna bela","name":"LED traka","on":"Uključeno","off":"Isključeno","unavailable":"Nedostupno","turn_on":"Uključi","turn_off":"Isključi","brightness":"Osvetljenost","effect":"Efekat","none":"Nema","next_effect":"Sledeći efekat","power":"Snaga","energy":"Energija"},"sv":{"unknown":"Okänd","color":"Färg","white_warm":"Varmvit","white_neutral":"Neutralvit","white_cold":"Kallvit","name":"LED-list","on":"På","off":"Av","unavailable":"Otillgänglig","turn_on":"Slå på","turn_off":"Slå av","brightness":"Ljusstyrka","effect":"Effekt","none":"Ingen","next_effect":"Nästa effekt","power":"Effekt","energy":"Energi"},"tr":{"unknown":"Bilinmiyor","color":"Renk","white_warm":"Sıcak beyaz","white_neutral":"Nötr beyaz","white_cold":"Soğuk beyaz","name":"LED şerit","on":"Açık","off":"Kapalı","unavailable":"Kullanılamıyor","turn_on":"Aç","turn_off":"Kapat","brightness":"Parlaklık","effect":"Efekt","none":"Yok","next_effect":"Sonraki efekt","power":"Güç","energy":"Enerji"},"uk":{"unknown":"Невідомо","color":"Колір","white_warm":"Теплий білий","white_neutral":"Нейтральний білий","white_cold":"Холодний білий","name":"LED-стрічка","on":"Увімк.","off":"Вимк.","unavailable":"Недоступно","turn_on":"Увімкнути","turn_off":"Вимкнути","brightness":"Яскравість","effect":"Ефект","none":"Немає","next_effect":"Наступний ефект","power":"Потужність","energy":"Енергія"}};
  const ON_RE = /^(on|true|1)$/i;
  const BAD_RE = /^(unavailable|unknown)$/i;

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--ls-c:255,214,153;--ls-c2:255,214,153;--ls-b:.8;--ls-ok:var(--appliance-ok-color,#43a047)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:rgba(var(--ls-c),.28);color:var(--primary-text-color)}
svg{display:block;width:100%;max-width:calc(270px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:6px}
ha-card:has(svg.samples) .ctl{flex-wrap:wrap}
.ctl.hide{display:none}
.ctl button{display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:18px;height:34px;min-width:34px;padding:0 10px;cursor:pointer;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);font:600 12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);--mdc-icon-size:18px}
.ctl button.on{background:rgb(var(--ls-c));color:#1b1b1b;box-shadow:0 0 12px rgba(var(--ls-c),.55)}
.ctl button.hide{display:none}.ctl button:disabled{opacity:.4;cursor:default}
.ctl input[type=range]{flex:1 1 auto;min-width:60px;max-width:160px;accent-color:rgb(var(--ls-c));cursor:pointer}
.ctl input.hide{display:none}
/* palette de couleurs (option color_palette) : blancs chaud / neutre / froid et teintes RVB, un clic = allume avec cette couleur puis referme */
.pal{display:none;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:8px}.pal.on{display:flex}
.pal button{width:24px;height:24px;padding:0;border-radius:50%;border:2px solid color-mix(in srgb,var(--primary-text-color) 22%,transparent);cursor:pointer;background:var(--sw);transition:transform .15s}
.pal button:hover{transform:scale(1.15)}
.pal .sep{width:1px;background:color-mix(in srgb,var(--primary-text-color) 22%,transparent);margin:2px 0}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* ---- illustration : la lueur suit la couleur (--ls-c) et la luminosité (--ls-b) ---- */
.sbase{fill:none;stroke:#d9dee3;stroke-width:12;stroke-linecap:round}
.sglow{fill:none;stroke:rgb(var(--ls-c));stroke-width:34;stroke-linecap:round;filter:blur(9px);opacity:0;transition:opacity .6s}
.on .sglow{opacity:calc(.25 + var(--ls-b) * .65)}
.sled{fill:none;stroke:#aab2ba;stroke-width:6;stroke-dasharray:2.4 8.6;transition:stroke .5s}
.on .sled{stroke:#fff;filter:drop-shadow(0 0 2px rgb(var(--ls-c)))}
.on .sbase{stroke:rgb(var(--ls-c));stroke-opacity:.55}
.on.fx .sled{animation:lsmove 1s linear infinite}
@keyframes lsmove{to{stroke-dashoffset:-22}}
.wall{fill:#171a22}.on .wall{fill:#10121a}
.wl,.wr{filter:blur(16px);opacity:0;transition:opacity .6s}.wl{fill:rgb(var(--ls-c))}.wr{fill:rgb(var(--ls-c2))}
.on .wl,.on .wr{opacity:calc(.2 + var(--ls-b) * .6)}
.tvscr{fill:#242831;stroke:#07080b;stroke-width:1.5}
.tvpic{opacity:0;transition:opacity .6s}.on .tvpic{opacity:calc(.35 + var(--ls-b) * .6)}
.cam{fill:#1b1d22}
.board{fill:#2c303a}.boardl{stroke:#171a22;stroke-width:1}
.table{fill:#3a3f4b}.tleg{fill:#1b1d22}.spk{fill:#8b93a1}
.bbase{fill:none;stroke:#3b414d;stroke-width:5;stroke-linecap:round}
.bfoot{fill:#3b414d}
.bglow{fill:none;stroke-width:26;stroke-linecap:round;filter:blur(8px);opacity:0;transition:opacity .6s}
.bgl{stroke:rgb(var(--ls-c))}.bgr{stroke:rgb(var(--ls-c2))}
.on .bglow{opacity:calc(.25 + var(--ls-b) * .65)}
.bled{fill:none;stroke:#59606d;stroke-width:3;stroke-dasharray:2 4;stroke-linecap:round;transition:stroke .5s}
.on .bledl{stroke:#fff;filter:drop-shadow(0 0 2px rgb(var(--ls-c)))}.on .bledr{stroke:#fff;filter:drop-shadow(0 0 2px rgb(var(--ls-c2)))}
.on.fx .bled{animation:lsmove 1s linear infinite}
.unavailable svg{filter:grayscale(.85) opacity(.65)}
.noanim *{animation:none!important}
.shNolustrip-chip-lit,.shNolustrip-glow{fill:rgb(var(--ls-c));opacity:0;transition:opacity .35s}
.on .shNolustrip-chip-lit{opacity:var(--ls-b)}
.shNolustrip-glow{filter:blur(7px)}
.on .shNolustrip-glow{opacity:calc(var(--ls-b) * .7)}
.noanim .shelly-strip *,.unavailable .shelly-strip *{transition:none!important}
@media(prefers-reduced-motion:reduce){.shelly-strip *{transition:none!important}}
.sfstrip-chip-lit,.sfstrip-glow{fill:rgb(var(--ls-c));opacity:0;transition:opacity .35s}
.on .sfstrip-chip-lit{opacity:var(--ls-b)}
.sfstrip-glow{filter:blur(7px)}
.on .sfstrip-glow{opacity:calc(var(--ls-b) * .7)}
.noanim .sonoff-strip *,.unavailable .sonoff-strip *{transition:none!important}
@media(prefers-reduced-motion:reduce){.sonoff-strip *{transition:none!important}}

.govee-bars .gv-light{fill:rgb(var(--ls-c));opacity:var(--gv-level,0)}
.govee-bars .gv-halo{opacity:calc(.65 * var(--gv-level,0))}
.gv .ctl{flex-wrap:wrap}
.gv .tile .v{white-space:normal;overflow-wrap:anywhere}
.compact svg.samples,.compact svg.govee-bars{flex:1 1 auto;height:auto}
@media(prefers-reduced-motion:no-preference){.gv.on:not(.noanim) .gv-light{transition:opacity .3s,fill .3s}}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1,var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
/* Exact native strips need their intrinsic viewBox height in auto-height compact cards. */
.compact svg:is(.shelly-strip,.sonoff-strip){flex:1 1 auto;height:auto;min-height:40px}
/* Compact native controls must wrap instead of clipping at narrow dashboard widths. */
.compact:has(svg:is(.shelly-strip,.sonoff-strip)) .ctl{flex-wrap:wrap;gap:4px}
.compact:has(svg:is(.shelly-strip,.sonoff-strip)) .ctl button{min-width:28px;padding-inline:6px}
.compact:has(svg:is(.shelly-strip,.sonoff-strip)) .ctl input[type=range]{flex:1 1 45px;min-width:45px}
.compact .ctl{margin-top:4px}.compact .ctl button{height:24px;font-size:10px;--mdc-icon-size:14px}
.compact .tiles{margin-top:4px;gap:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px}
`;

  // Dessin : repères 270 × 100, bande souple ondulée ; la lueur est le même tracé flouté, teinté de la couleur de l'ampoule.
  const STRIP = 'M16 62 C58 22 100 22 135 50 S212 78 254 38';
  const SVG_STRIP = (label) => `<svg viewBox="0 0 270 100" role="img" aria-label="${label}"><path class="sglow" d="${STRIP}"/><path class="sbase" d="${STRIP}"/><path class="sled" d="${STRIP}"/></svg>`;
  // Barres TV (d'après la photo des Govee DreamView) : salon de nuit, mur éclairé de deux couleurs (gauche / droite), téléviseur
  // avec caméra, meuble bas, deux barres posées de chaque côté, table basse. Barre gauche = couleur de l'ampoule, droite = couleur 2.
  const BARL = 'M32 112 L32 150', BARR = 'M238 112 L238 150';
  const SVG_BARS = (label) => `<svg viewBox="0 0 270 200" role="img" aria-label="${label}"><defs><linearGradient id="lspic" x1="0" x2="1" y1="0.2" y2="0.8"><stop offset="0" style="stop-color:rgb(var(--ls-c))"/><stop offset="1" style="stop-color:rgb(var(--ls-c2))"/></linearGradient></defs><rect class="wall" width="270" height="168" rx="8"/><rect class="wl" x="6" y="14" width="140" height="140"/><rect class="wr" x="124" y="14" width="140" height="140"/><path class="bglow bgl" d="${BARL}"/><path class="bglow bgr" d="${BARR}"/><rect class="tvscr" x="58" y="30" width="154" height="90" rx="2"/><rect class="tvpic" x="60" y="32" width="150" height="86" fill="url(#lspic)"/><rect class="cam" x="130" y="24" width="10" height="6" rx="3"/><rect class="board" x="10" y="150" width="250" height="20" rx="2"/><path class="boardl" d="M95 150V170M175 150V170"/><path class="bbase" d="${BARL}"/><path class="bled bledl" d="${BARL}"/><path class="bbase" d="${BARR}"/><path class="bled bledr" d="${BARR}"/><rect class="bfoot" x="26" y="148" width="12" height="3" rx="1.5"/><rect class="bfoot" x="232" y="148" width="12" height="3" rx="1.5"/><ellipse class="table" cx="135" cy="182" rx="56" ry="7"/><rect class="tleg" x="125" y="184" width="20" height="14" rx="2"/><ellipse class="spk" cx="118" cy="180" rx="6" ry="2.5"/></svg>`;
  const SVG = (label, shape) => (shape === 'bars' ? SVG_BARS : SVG_STRIP)(label);

  // Shelly Nolu Gen4 RGBIC fixtures. No per-pixel or segment data in HA native Shelly integration.
  const SHELLY_NOLU=Object.freeze({
    shelly_nolu_neonix:{label:'Nolu Neonix Gen4 (5 m)',code:'S4IC-0A1PWWMIC',body:'neonix'},
    shelly_nolu_ropix:{label:'Nolu Ropix Gen4 (5 m)',code:'S4IC-0A1PWW',body:'ropix'},
    shelly_nolu_floor:{label:'Nolu Floor Gen4',code:'S4NL-0A12EUF',body:'floor'},
    shelly_nolu_trigon:{label:'Nolu Trigon Gen4 (6 panels)',code:'S4NL-0A11EUT',body:'tri',n:6},
    shelly_nolu_hexo:{label:'Nolu Hexo Gen4 (9 panels)',code:'S4NL-0A11EUH',body:'hex',n:9},
    shelly_nolu_mosaic:{label:'Nolu Mosaic Gen4 (10 panels)',code:'S4NL-0A11EUM',body:'hex',n:10},
    shelly_nolu_bars:{label:'Nolu Bars Gen4 (9 bars)',code:'S4NL-0A11EUB',body:'bars',n:9},
  });
  const shNoluStrip=c=>{const k=String(c?.model||'').toLowerCase();return Object.hasOwn(SHELLY_NOLU,k)?SHELLY_NOLU[k]:null;};
  const shNoluStripValid=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
  const shNoluStripRGB=v=>Array.isArray(v)&&v.length===3&&v.every(x=>shNoluStripValid(x,0,255))?v.map(Math.round):null;
  const shNoluStripState=s=>s&&/^(on|off)$/.test(s.state)?s.state:'unavailable';
  const shNoluStripCaps=s=>{
    const a=s?.attributes||{},ok=shNoluStripState(s)!=='unavailable'&&String(s.entity_id||'').startsWith('light.'),modes=ok&&Array.isArray(a.supported_color_modes)?a.supported_color_modes:[];
    // Native RPC RGB is None for effects that have no controllable foreground; don't offer a rejected color service.
    return {ok,dim:modes.some(x=>['brightness','rgb','hs','xy'].includes(x)),rgb:modes.some(x=>['rgb','hs','xy'].includes(x))&&shNoluStripRGB(a.rgb_color)!==null&&['rgb','hs','xy'].includes(a.color_mode),effects:ok&&Array.isArray(a.effect_list)?a.effect_list.filter(x=>typeof x==='string'):[]};
  };
  const shNoluStripColor=s=>shNoluStripState(s)==='on'&&shNoluStripCaps(s).rgb?shNoluStripRGB(s.attributes.rgb_color):[180,185,194];
  const shNoluStripArt=m=>{
    // Orthographic example wall layout, not the user's installation or a claimed per-pixel colour map.
    const emit='class="shNolustrip-chip-lit"';
    const path=(d,w,substrate='#d9dce0')=>'<path d="'+d+'" fill="none" stroke="'+substrate+'" stroke-width="'+(w+2)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="#f0f1f2" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/><path '+emit+' d="'+d+'" fill="none" style="fill:none;stroke:rgb(var(--ls-c))" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
    const poly=p=>'<polygon points="'+p+'" fill="#edf0f2" stroke="#b6bcc4" stroke-width="1"/><polygon '+emit+' points="'+p+'" stroke="#b6bcc4" stroke-opacity=".3"/>';
    let art='',view='0 0 270 100';
    if(m.body==='neonix'||m.body==='ropix'){
      art=path(m.body==='neonix'?'M25 67C53 14 79 14 104 30S124 80 148 67S186 14 246 37':'M21 45C69 39 102 19 144 23C190 28 175 67 128 65C95 65 67 48 105 39C137 31 190 45 248 56',m.body==='neonix'?3.5:7.5);
    }else if(m.body==='floor'){
      view='0 0 270 125';art='<ellipse cx="135" cy="111" rx="16" ry="3.3" fill="#25282d"/><rect x="132.6" y="7" width="4.8" height="102" rx="1.6" fill="#e5e6e7" stroke="#b9bec5" stroke-width=".55"/><rect '+emit+' x="133.5" y="8" width="3" height="99" rx="1" />';
    }else if(m.body==='tri'){
      // Six connected equilateral panels, display rotated as in the example merchandising layout.
      const xy=[[79,70,0],[100,70,1],[121,70,0],[142,33.6,1],[121,33.6,0],[163,33.6,0]];
      art=xy.map(([x,y,up])=>poly(up?[x-21,y-18.2,x+21,y-18.2,x,y+18.2].join(' '):[x-21,y+18.2,x+21,y+18.2,x,y-18.2].join(' '))).join('');
    }else if(m.body==='hex'){
      const n=m.n===9?14:10, dx=n*1.5, dy=n*Math.sqrt(3), origin=m.n===9?73:68, cells=m.n===9?[[0,1],[1,0.5],[1,1.5],[2,0],[2,1],[3,0.5],[4,0],[4,1],[5,0.5]]:[[0,1],[1,0.5],[2,1],[2,2],[3,0.5],[4,1],[5,1.5],[6,1],[6,0],[7,1.5]],xy=cells.map(([q,r])=>[origin+dx*q,18+dy*r]);
      art=xy.map(([x,y])=>poly(Array.from({length:6},(_,i)=>[x+n*Math.cos(i*Math.PI/3),y+n*Math.sin(i*Math.PI/3)]).map(a=>a.map(z=>z.toFixed(1)).join(',')).join(' '))).join('');
    }else{
      const edges=[[42,35,62,48],[62,48,82,27],[62,48,84,64],[84,64,107,43],[107,43,130,22],[130,22,153,40],[153,40,138,62],[153,40,176,57],[176,57,199,33]];
      art=edges.map(([x,y,u,v])=>path('M'+x+' '+y+'L'+u+' '+v,4)).join('');
    }
    return '<svg viewBox="'+view+'" role="img" aria-label="Shelly '+m.label+'" class="shelly-strip" data-model="'+m.label+'" data-view="front" data-code="'+m.code+'">'+art+'</svg>';
  };
  // Exact documented SONOFF strips. Region on Lite changes the supplied adapter, not the strip.
  const SONOFF_STRIPS = Object.freeze({
    sonoff_l1_2m:{label:'L1-2M',family:1,length:2,coating:true,n:12},
    sonoff_l1_5m:{label:'L1-5M',family:1,length:5,coating:true,n:12},
    sonoff_l1_lite_5m_eu:{label:'L1 Lite-5M-EU',family:1,length:5,coating:false,n:12},
    sonoff_l1_lite_5m_us:{label:'L1 Lite-5M-US',family:1,length:5,coating:false,n:12},
    sonoff_l2_2m:{label:'L2-2M',family:2,length:2,coating:true,n:12},
    sonoff_l2_5m:{label:'L2-5M',family:2,length:5,coating:true,n:12},
    sonoff_l2_lite_5m_eu:{label:'L2 Lite-5M-EU',family:2,length:5,coating:false,n:12},
    sonoff_l2_lite_5m_us:{label:'L2 Lite-5M-US',family:2,length:5,coating:false,n:12},
    sonoff_l3_5m:{label:'L3-5M',family:3,length:5,coating:false,n:6},
    sonoff_l3_5m_p:{label:'L3-5M-P (Pro RGBIC)',family:3,length:5,coating:true,n:10,ic:true},
  });
  const sfStrip = (c) => {const k=String(c?.model||'').toLowerCase();return Object.hasOwn(SONOFF_STRIPS,k)?SONOFF_STRIPS[k]:null;};
  const sfStripValid = (v,min,max) => typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
  const sfStripRGB = v => Array.isArray(v)&&v.length===3&&v.every(x=>sfStripValid(x,0,255))?v.map(Math.round):null;
  const sfStripState = s=>s&&/^(on|off)$/.test(s.state)?s.state:'unavailable';
  const sfStripCaps = s=>{
    const a=s?.attributes||{},ok=sfStripState(s)!=='unavailable'&&String(s.entity_id||'').startsWith('light.'),modes=ok&&Array.isArray(a.supported_color_modes)?a.supported_color_modes:[];
    return {ok,dim:modes.some(x=>['brightness','hs','xy','rgb','rgbw','rgbww'].includes(x)),rgb:modes.some(x=>['hs','xy','rgb','rgbw','rgbww'].includes(x)),effects:ok&&Array.isArray(a.effect_list)?a.effect_list.filter(x=>typeof x==='string'):[]};
  };
  const sfStripColor = (s)=> {
    const a=s?.attributes||{},c=sfStripCaps(s),mode=a.color_mode;
    if(sfStripState(s)==='on'&&c.rgb&&(!mode||['hs','xy','rgb','rgbw','rgbww'].includes(mode))){
      const rgb=sfStripRGB(a.rgb_color);if(rgb)return rgb;
      if(Array.isArray(a.hs_color)&&a.hs_color.length===2&&sfStripValid(a.hs_color[0],0,360)&&sfStripValid(a.hs_color[1],0,100))return hsRgb(a.hs_color[0],a.hs_color[1]);
    }
    return [180,185,194]; // neutral annotation, not a claimed white point
  };
  const sfStripArt = m=>{
    // Installed straight-on section, not a schematic of the full reel or literal LED count.
    // L1/L2 black PCB and 3-chip cut sections; L3 white flexible PCB with one-button USB-C controller.
    // L3 Pro has a denser strip than L3; no fabricated per-pixel current colours.
    const x=m.family===3?89:20, end=252, y=39, span=end-x, dark=m.family!==3,
      ctrl=m.family===3?`<rect x="8" y="32" width="13" height="10" rx="1.3" fill="#c3c8ce"/><rect x="21" y="29" width="65" height="28" rx="5" fill="#eef0f2" stroke="#a8afb8" stroke-width=".9"/><path d="M74 29V57" stroke="#aab0b8"/><circle cx="59" cy="43" r="5.2" fill="#d9dce1" stroke="#9aa0a9" stroke-width=".65"/><text x="27" y="45" fill="#858a92" font-size="6.5">SONOFF</text>`:'',
      led=Array.from({length:m.n},(_,i)=>{
        const cx=x+(i+.5)*span/m.n,pad=m.family===3||i%3===0;
        return `${pad?`<g fill="#b88442" stroke="#d2aa66" stroke-width=".25">${[0,1,2,3].slice(0,m.ic?3:4).map(j=>`<rect x="${cx-8.5}" y="${y+1.6+j*2.8}" width="2.5" height="2" rx=".3"/>`).join('')}</g>`:''}<rect x="${cx-3.3}" y="${y+3.3}" width="6.6" height="6.4" rx=".7" fill="#f2f0e8" stroke="#8e8d84" stroke-width=".55"/><rect x="${cx-2.2}" y="${y+4.4}" width="4.4" height="4.2" rx=".35" fill="#c6b998"/><rect class="sfstrip-chip-lit" x="${cx-2.4}" y="${y+4.1}" width="4.8" height="4.8" rx=".4"/>`;
      }).join('');
    return `<svg viewBox="0 0 270 100" role="img" aria-label="SONOFF ${m.label}" class="sonoff-strip" data-model="${m.label}" data-view="front"><rect class="sfstrip-glow" x="${x}" y="${y-2}" width="${span}" height="18" rx="4"/>${ctrl}<rect x="${x}" y="${y}" width="${span}" height="13" rx="1.5" fill="${dark?'#33363d':'#ededec'}" stroke="${dark?'#575c63':'#a8aeb8'}" stroke-width=".65"/><path d="M${x+1} ${y+2}H${end-1}M${x+1} ${y+11}H${end-1}" stroke="${dark?'#656d78':'#a8b1bb'}" stroke-width=".45"/>${led}${m.coating?`<rect class="sfstrip-coating" x="${x}" y="${y}" width="${span}" height="13" rx="2" fill="#dce5ef" fill-opacity=".14" stroke="#c6d4e0" stroke-opacity=".45" stroke-width=".7"/>`:''}<text x="135" y="72" text-anchor="middle" fill="var(--secondary-text-color)" font-size="8.3">${m.label}</text></svg>`;
  };
  // Finish is selected manually. HA's Govee device model_id identifies the family only.
  const GOVEE_BARS = {
    govee_h6046_white:{id:'H6046',finish:'White',sku:'H6046102'},
    govee_h6046_black:{id:'H6046',finish:'Black',sku:'H6046112'},
    govee_h6047_standard:{id:'H6047',finish:'Standard',sku:'H6047181-ZY-US-T'},
    govee_h6056_silver:{id:'H6056',finish:'Silver',sku:'H6056181'},
    govee_h6056_black:{id:'H6056',finish:'Black',sku:'H6056111'}
  };
  const govee=c=>Object.hasOwn(GOVEE_BARS,c.model)?GOVEE_BARS[c.model]:null;
  const goveeName=m=>'Govee '+m.id+' '+m.finish;
  function goveeArt(m){
    const gaming=m.id==='H6047',flow=m.id==='H6056',dark=gaming||m.finish==='Black';
    const w=flow?33:gaming?13:19,y=flow?32:12,h=flow?103:125,r=flow?6:2;
    const bar=x=>`<g transform="translate(${x} 0)">
      <ellipse cy="151" rx="35" ry="4" fill="#111" opacity=".2"/>
      <rect class="gv-light gv-halo" x="${-w/2-9}" y="${y}" width="${w+18}" height="${h}" rx="12" filter="url(#gv-blur)"/>
      <ellipse cy="146" rx="${flow?31:26}" ry="6" fill="url(#gv-shell)" stroke="#888" stroke-width=".6"/>
      <path d="M-21 146 Q-10 142 -9 118 H9 Q10 142 21 146 Q0 151 -21 146" fill="url(#gv-shell)"/>
      <rect x="${-w/2}" y="${y}" width="${w}" height="${h+6}" rx="${r}" fill="url(#gv-shell)" stroke="#878b93" stroke-width=".65"/>
      <rect x="${2-w/2}" y="${y+2}" width="${w-4}" height="${h-3}" rx="${r*.72}" fill="#c4c9ce"/>
      <rect class="gv-light" x="${2-w/2}" y="${y+2}" width="${w-4}" height="${h-3}" rx="${r*.72}"/>
      ${gaming?'<path d="M-13 145L-6 113 6 129 13 145Z" fill="#272b38"/><path d="M-8 139L-5 122 3 131" stroke="#678292" fill="none"/>':''}
    </g>`;
    return `<svg class="govee-bars" viewBox="0 0 270 166" data-view="front" data-sku="${m.sku}" role="img" aria-label="${goveeName(m)}">
      <defs><linearGradient id="gv-shell"><stop stop-color="${dark?'#171820':'#b6bcc3'}"/><stop offset=".43" stop-color="${dark?'#454953':flow?'#e2e4eb':'#fff'}"/><stop offset="1" stop-color="${dark?'#090b12':'#afb5ba'}"/></linearGradient>
      <filter id="gv-blur" x="-150%" width="400%" y="-50%" height="200%"><feGaussianBlur stdDeviation="11"/></filter></defs>
      ${bar(76)}${bar(194)}
      ${gaming?'<path d="M111 152L116 135H154L159 152Z" fill="#1e222c" stroke="#606673"/><ellipse cx="135" cy="133" rx="15" ry="7" fill="#363947" stroke="#7a8790"/><ellipse cx="135" cy="130" rx="15" ry="6" fill="#535d6a"/>':''}
    </svg>`;
  }
  // One HA light supplies a single current colour. A scene name carries no pixel data.
  // One manually mapped Hue Bridge luminaire. The finish is never inferred from the bridge.
  const HUE_PLAY={
    hue_play_7820130p7:{sku:'7820130P7',finish:'Black'},
    hue_play_7820131p7:{sku:'7820131P7',finish:'White'},
    hue_tube_915005987901:{sku:'915005987901',finish:'White',tube:'Compact'},
    hue_tube_915005988001:{sku:'915005988001',finish:'Black',tube:'Compact'},
    hue_tube_915005988101:{sku:'915005988101',finish:'White',tube:'Large'},
    hue_tube_915005988201:{sku:'915005988201',finish:'Black',tube:'Large'},
    hue_play_strip_929002422801:{sku:'929002422801',finish:'Black',tv:65,bridge:'LCX002'},
    hue_play_strip_929002422901:{sku:'929002422901',finish:'Black',tv:75,bridge:'LCX003'},
    hue_play_pc_929003498501:{sku:'929003498501',finish:'Black',pc:1,bridge:'LCX005'},
    hue_play_pc_929003498701:{sku:'929003498701',finish:'Black',pc:3,bridge:'LCX007'}
  };
  const huePlay=c=>Object.hasOwn(HUE_PLAY,c?.model)?HUE_PLAY[c.model]:null;
  const playStrip=m=>!!(m?.tv||m?.pc);
  const pointFixture=m=>!!m?.tube||playStrip(m);
  const playName=m=>'Hue Play · '+(m.pc?'PC · '+m.pc+' × 24–27″ · ':m.tv?'Gradient strip · '+m.tv+'″ · ':m.tube?'Gradient tube · '+m.tube+' · ':'')+m.finish;
  // Diffuser facing forwards between the two fixed end supports.
  function tubeFront(m){
    const large=m.tube==='Large',width=large?254:212,x=(270-width)/2,cap=large?11:15;
    const white=m.finish==='White',edge=white?'#9da7b3':'#565c66';
    return `<g class="tube" data-size="${m.tube}" transform="translate(${x} 54) scale(1 ${large ? .82 : 1})">
      <rect y="-6" width="${width}" height="12" rx="3" fill="url(#play-shell)" stroke="${edge}" stroke-width=".7"/>
      <rect x="${cap}" y="-3.7" width="${width-cap*2}" height="7.4" fill="#bbc2c9"/>
      <g class="tube-light" transform="translate(${cap} -3.7)"></g>
      ${[0,width-cap].map(left=>`<g transform="translate(${left} 0)">
        <rect y="-8" width="${cap}" height="17" rx="1.4" fill="url(#play-shell)" stroke="${edge}" stroke-width=".7"/>
        <path d="M1 7.7H${cap-1}" stroke="${white?'#989ea7':'#050608'}" stroke-width="1"/>
      </g>`).join('')}
    </g>`;
  }
  // Straight-on view of the diffuser, with an illustrative layout of the supplied mounts.
  function pcMounts(triple){
    const x=triple?16:58,y=triple?47:23,r=17;
    const corners=[x,270-x].map((cx,i)=>`<path transform="translate(${cx} ${y}) scale(${i?-1:1} 1)"
      d="M0 19V${r}Q0 0 ${r} 0H19" stroke="#242732" stroke-width="19"/>`);
    const clips=[[x,triple?87:94,90],[270-x,triple?87:94,90]];
    if(triple)for(const cx of [66,105,165,204])clips.push([cx,y,0]);
    return `<g class="pc-mounts">${corners.join('')}${clips.map(([cx,cy,angle])=>
      `<rect transform="translate(${cx} ${cy}) rotate(${angle})" x="-7" y="-9" width="14" height="18" rx="2" stroke="#52545d" fill="#21242b"/>`).join('')}</g>`;
  }
  function playStripFront(m){
    const path=m.pc===1?'M58 112V40Q58 23 75 23H195Q212 23 212 40V112':
      m.pc===3?'M16 98V64Q16 47 33 47H237Q254 47 254 64V98':
      m.tv===65?'M44 107V34Q44 15 63 15H207Q226 15 226 34V107':
      'M26 125V34Q26 15 45 15H225Q244 15 244 34V125';
    return `<g class="${m.pc?'pc':'tv'}-strip" data-size="${m.pc||m.tv}" fill="none" stroke-linejoin="round">
      ${m.pc?pcMounts(m.pc===3):''}
      <path d="${path}" stroke="#50545b" stroke-width="13" stroke-linecap="round"/>
      <path d="${path}" stroke="#111318" stroke-width="11" stroke-linecap="round"/>
      <path d="${path}" stroke="#c9cbd0" stroke-width="7" pathLength="1"/>
      <g class="strip-reports" stroke-width="7"></g>
    </g>`;
  }
  function drawStripReports(track,samples){
    const face=track.previousElementSibling;
    track.replaceChildren(...samples.map(({color,level},i)=>{
      const band=face.cloneNode(false);
      band.style.color='rgb('+color.join(',')+')';
      band.setAttribute('stroke','currentColor');
      band.setAttribute('opacity',level);
      band.setAttribute('stroke-dasharray',(1/samples.length)+' 1');
      band.setAttribute('stroke-dashoffset',-i/samples.length);
      return band;
    }));
  }
  function buildPlay(root,m){
    const white=m.finish==='White';
    root.innerHTML=`<style>${CSS}
      .play .title{display:block;white-space:normal;overflow-wrap:anywhere}
      ha-card.play svg{flex:1 1 auto;cursor:default;height:auto;min-height:52px}
      .play [hidden]{display:none}
      .play .tube-light rect,.play .strip-reports path{filter:drop-shadow(0 0 4px currentColor)}
      .play output{font-size:12px;text-align:center}
      @keyframes play-report{50%{box-shadow:0 0 0 3px rgba(var(--ls-c),.25)}}
      @media(prefers-reduced-motion:no-preference){.play.on:not(.noanim) .badge{animation:play-report 2.4s ease-in-out infinite}}
      </style><ha-card>
      <div class="head"><div class="title"></div><div class="badge"></div></div>
      <svg class="play-front" viewBox="0 0 270 ${playStrip(m)?142:108}" data-view="front" data-sku="${m.sku}" role="img" aria-label="${playName(m)}">
        <defs><linearGradient id="play-shell" x2="0" y2="1">
          <stop stop-color="${white?'#fff':'#51525b'}"/><stop offset=".44" stop-color="${white?'#eceef2':'#1e2026'}"/>
          <stop offset="1" stop-color="${white?'#b6bcc5':'#090a0c'}"/>
        </linearGradient></defs>
        ${playStrip(m)?playStripFront(m):m.tube?tubeFront(m):`<rect x="14" y="33" width="242" height="42" rx="21" fill="url(#play-shell)" stroke="${white?'#b4b9c2':'#646870'}"/>
        <rect x="17" y="36" width="236" height="36" rx="18" fill="#c6cbd1"/>
        <rect class="play-emitter" x="17" y="36" width="236" height="36" rx="18" fill="rgb(var(--ls-c))"/>`}
      </svg><output></output></ha-card>`;
  }
  function renderPlay(self,m){
    const c=self._c,h=self._hass,id=c.entity,s=h.states[id],a=s?.attributes||{},reg=h.entities?.[id];
    // Hue v2 groups share the same resource ID format as physical lights.
    const device=h.devices?.[reg?.device_id];
    const grouped=a.is_hue_group||Array.isArray(a.entity_id)||Array.isArray(a.lights)||
      ['room','zone','service_group'].includes(a.hue_type)||reg?.translation_key==='hue_grouped_light'||
      device?.entry_type==='service'||['Room','Zone','Service Group'].includes(device?.model);
    const segment=reg?.translation_key==='gradient_segment'||/_segment_\d+$/.test(reg?.unique_id||'');
    const fixtureOK=!pointFixture(m)||(reg?.platform==='hue'&&reg.device_id&&(!device?.model_id||device.model_id===m.sku||device.model_id===m.bridge));
    const valid=fixtureOK&&/^light\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&(!reg?.platform||reg.platform==='hue')&&
      !a.assumed_state&&!a.restored&&!s.restored&&!grouped&&!segment;
    const state=valid&&['on','off','unknown'].includes(s.state)?s.state:'unavailable';
    const level=state==='on'&&sfStripValid(a.brightness,0,255)?a.brightness:null;
    const ct=a.color_mode==='color_temp';
    const color=level!==null&&level>0&&!a.gradient&&(!a.dynamics||a.dynamics==='none')&&(!a.effect||/^(none|off|no_effect)$/i.test(a.effect))&&
      (!ct||sfStripValid(a.color_temp_kelvin,2000,6500))?goveeColor(s):null;
    // Hue point lights can mirror parent XY. Reuse the conservative read-only sample gate.
    const points=pointFixture(m)&&c.segment_entities!=null&&(!Array.isArray(c.segment_entities)||c.segment_entities.length>0);
    const safe=color&&!a.segments&&(!a.mode||a.mode==='normal')&&(ct||a.color_mode==='xy');
    const samples=!pointFixture(m)||!safe?[]:points&&!ct?segmentSamples(c,h):[{color,level:level/255}];
    const tint=pointFixture(m)?(samples.length===1?samples[0].color:null):color;
    const card=self._card,badge=card.querySelector('.badge'),output=card.querySelector('output');
    card.className='play '+state+(c.compact||c.layout==='compact'?' compact':'')+(c.animations===false?' noanim':'');
    card.style.setProperty('--ls-c',(tint||[155,163,177]).join(','));
    if(playStrip(m))drawStripReports(card.querySelector('.strip-reports'),samples);
    else if(m.tube){
      const track=card.querySelector('.tube-light');
      const width=Number(track.previousElementSibling.getAttribute('width'))/(samples.length||1);
      track.replaceChildren(...samples.map(({color,level},i)=>{
        const cell=document.createElementNS('http://www.w3.org/2000/svg','rect');
        cell.setAttribute('x',i*width);
        cell.setAttribute('width',width);
        cell.setAttribute('height',7.4);
        cell.style.color='rgb('+color.join(',')+')';
        cell.setAttribute('fill','currentColor');
        cell.setAttribute('opacity',level);
        return cell;
      }));
    }else card.querySelector('.play-emitter').style.opacity=color?String(level/255):'0';
    card.querySelector('.title').textContent=c.name||playName(m);
    badge.textContent=self._t(state);badge.hidden=c.show_status===false;
    output.textContent=[level!==null&&c.show_brightness!==false?self._fmt(level*100/255)+' %':'',ct&&tint?a.color_temp_kelvin+' K':''].filter(Boolean).join(' · ');
    output.hidden=c.show_tiles===false||!output.textContent;
  }
  function goveeColor(s){
    const a=s?.attributes||{},mode=a.color_mode;
    if(s?.state!=='on'||!Array.isArray(a.supported_color_modes)||!a.supported_color_modes.includes(mode))return null;
    if(mode==='color_temp'){
      const k=a.color_temp_kelvin;
      return sfStripValid(k,a.min_color_temp_kelvin??1000,a.max_color_temp_kelvin??40000)&&sfStripValid(k,1000,40000)?kelvinRgb(k):null;
    }
    if(mode==='rgb')return sfStripRGB(a.rgb_color);
    if(mode==='hs'){
      const v=a.hs_color;
      return Array.isArray(v)&&v.length===2&&sfStripValid(v[0],0,360)&&sfStripValid(v[1],0,100)?hsRgb(...v):null;
    }
    if(mode!=='xy'||!Array.isArray(a.xy_color)||a.xy_color.length!==2)return null;
    const [x,y]=a.xy_color;
    if(!sfStripValid(x,0,1)||!sfStripValid(y,0,1)||!y||x+y>1)return null;
    // CIE xy to display RGB, normalised separately from the reported brightness.
    const z=1-x-y;
    const linear=[1.656492*x-.354851*y-.255038*z,-.707196*x+1.655397*y+.036152*z,.051713*x-.121364*y+1.01153*z];
    const peak=Math.max(...linear);
    return linear.map(v=>Math.max(0,v/peak)).map(v=>Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)));
  }
  // Explicit, read-only colour samples. The existing controls still target c.entity alone.
  const mapped=c=>!c?.model&&c?.segment_entities!=null&&(!Array.isArray(c.segment_entities)||c.segment_entities.length>0);
  const sampleArt='<svg class="samples" viewBox="0 0 270 88" role="img"><rect x="6" y="27" width="258" height="34" rx="10" fill="#242a34" stroke="#919aaa"/><g/></svg>';
  function segmentSamples(c,h){
    const ids=c.segment_entities,id=c.entity,reg=h.entities?.[id],parent=h.states[id],a=parent?.attributes;
    const hue=reg?.platform==='hue',wled=reg?.platform==='wled';
    const valid=(key,s,b=s?.attributes)=>typeof key==='string'&&/^light\.[a-z0-9_]+$/.test(key)&&
      s?.entity_id===key&&s.state==='on'&&!s.restored&&b&&!b.assumed_state&&!b.restored&&
      sfStripValid(b.brightness,1,255)&&!b.gradient&&!b.segments&&(!b.dynamics||b.dynamics==='none');
    if(!Array.isArray(ids)||ids.length<2||ids.length>8||!ids.every(k=>typeof k==='string'))return [];
    if(!valid(id,parent)||!reg?.device_id||(!hue&&!wled)||h.devices?.[reg.device_id]?.entry_type==='service'||
       (a.effect!=null&&!(hue&&a.effect==='off'))||new Set(ids).size!==ids.length||ids.includes(id))return [];
    if(wled&&(a.color_mode!=='brightness'||(reg.translation_key&&reg.translation_key!=='main')))return [];
    if(hue&&(a.color_mode!=='xy'||a.entity_id||a.lights||a.is_hue_group||
       ['room','zone','service_group'].includes(a.hue_type)||['hue_grouped_light','gradient_segment'].includes(reg.translation_key)||
       /_segment_\d+$/.test(reg.unique_id||'')||!goveeColor(parent)))return [];
    const samples=[],seen=new Set();
    let resource=reg.unique_id;
    for(const key of ids){
      const r=h.entities[key],s=h.states[key],b=s?.attributes;
      if(!valid(key,s)||r?.device_id!==reg.device_id||r.platform!==reg.platform||b.entity_id||b.lights)return [];
      const uid=r.unique_id;
      if(uid){
        if(typeof uid!=='string'||seen.has(uid))return [];
        seen.add(uid);
        const suffix=hue?/_segment_[1-9]\d*$/:/_\d+$/;
        const base=uid.replace(suffix,'');
        if(!base||base===uid||(resource&&resource!==base))return [];
        resource=base;
      }
      if(hue){
        if(b.color_mode!=='xy'||b.is_hue_group||b.effect||b.brightness!==a.brightness||
           (r.translation_key&&r.translation_key!=='gradient_segment')||
           (!uid&&r.translation_key!=='gradient_segment'))return [];
      }else if(b.color_mode!=='rgb'||b.effect!=='Solid'||(r.translation_key&&r.translation_key!=='segment'))return [];
      const color=goveeColor(s);
      if(!color)return [];
      samples.push({color,level:b.brightness/255,xy:b.xy_color});
    }
    // HA supplies the parent's xy for absent points. Suppress ambiguous mixed sets.
    if(hue&&samples.some(p=>p.xy.every((v,i)=>v===a.xy_color[i])))
      return [{color:goveeColor(parent),level:a.brightness/255}];
    return samples.every(p=>p.level===samples[0].level&&String(p.color)===String(samples[0].color))?[samples[0]]:samples;
  }
  function drawSamples(svg,samples){
    const width=248/(samples.length||1);
    const cells=samples.map(({color,level},i)=>{
      const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
      for(const [key,value] of Object.entries({x:12+i*width,y:32,width:width-2,height:24,rx:5,fill:'rgb('+color.join(',')+')',opacity:level}))
        rect.setAttribute(key,value);
      return rect;
    });
    svg.querySelector('g').replaceChildren(...cells);
  }
  const nativeStrip=c=>shNoluStrip(c)||sfStrip(c)||govee(c);
  const nativeStripCaps=(c,s)=>shNoluStrip(c)?shNoluStripCaps(s):sfStripCaps(s);
  const nativeStripColor=(c,s)=>shNoluStrip(c)?shNoluStripColor(s):sfStripColor(s);

  const PRESETS = [[255, 122, 217], [64, 156, 255], [52, 211, 153], [255, 196, 70], [255, 82, 82], [167, 114, 255]];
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

  // teinte décalée : RGB → HSL, +deg, retour RGB (pour la 2e couleur du mur par défaut)
  const shiftHue = ([r, g, b], deg) => {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sa = 0;
    if (d) { sa = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    const k = (n) => { const q = (n + (h + deg) / 30) % 12; return Math.round(255 * (l - sa * Math.min(l, 1 - l) * Math.max(-1, Math.min(q - 3, 9 - q, 1)))); };
    return [k(0), k(8), k(4)];
  };

  // UK nine-panel kits. The selector describes the physical kit, never the installed layout.
  const SHAPES={
    nanoleaf_nl59_k_0002lw_9pk_uk:{sku:'NL59-K-0002LW-9PK-UK',finish:'White',bars:9},
    nanoleaf_nl59_k_6002lw_15pk_uk:{sku:'NL59-K-6002LW-15PK-UK',finish:'White',bars:15},
    nanoleaf_nl42_0002hx_9pk:{sku:'NL42-0002HX-9PK',finish:'White'},
    nanoleaf_nl42_0102hx_9pk:{sku:'NL42-0102HX-9PK',finish:'Black'},
    nanoleaf_nl47_0002tw_9pk:{sku:'NL47-0002TW-9PK',finish:'White',shape:'Triangles'},
    nanoleaf_nl47_0102tw_9pk_n:{sku:'NL47-0102TW-9PK-N',finish:'Black',shape:'Triangles'},
    nanoleaf_nl48_0002tw_9pk_uk:{sku:'NL48-0002TW-9PK-UK',finish:'White',shape:'Mini Triangles'}
  };
  const shapes=c=>Object.hasOwn(SHAPES,c?.model)?SHAPES[c.model]:null;
  // Product IDs identify the Neon family, not a retail length or installed path.
  const NEON_KITS={
    lifx_neon_65:{sku:'LFXNEON6.5',length:'6.5 ft',path:'M50 103C90 103 65 34 116 34S146 103 190 103'},
    lifx_neon_16:{sku:'LFXNEON16',length:'16 ft',path:'M22 96C61 96 28 30 69 30S89 108 126 108S144 30 181 30Q203 30 218 72'},
    lifx_neon_16_wp:{sku:'LFXNEON16/WP',length:'16 ft',outdoor:true,path:'M20 108H56Q68 108 68 96V79Q68 67 80 67H125Q137 67 137 55V40Q137 28 149 28H220'}
  };
  const neon=c=>Object.hasOwn(NEON_KITS,c?.model)?NEON_KITS[c.model]:null;
  const neonName=m=>'LIFX Neon '+m.length+(m.outdoor?' Outdoor':'');
  function neonFront(m){
    return `<g fill="none" stroke-linecap="round" stroke-width="9">
      <path d="${m.path}" stroke="#929ca7" stroke-width="11"/>
      <path d="${m.path}" stroke="#e4e8ea"/>
      <g class="neon-report" stroke="rgb(var(--ls-c))">
        <path d="${m.path}" stroke-width="18" opacity=".65" style="filter:blur(7px)"/>
        <path d="${m.path}"/>
        <path d="${m.path}" stroke="white" stroke-width="3" opacity=".32"/>
      </g>
    </g>`;
  }
  function renderNeon(self,m){
    const h=self._hass,id=self._c.entity,s=h.states[id],a=s?.attributes||{};
    const reg=h.entities?.[id],device=h.devices?.[reg?.device_id];
    const ids=m.outdoor?['151','152','161','162']:['141','142','205','206'];
    const valid=typeof id==='string'&&/^light\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
      reg?.platform==='lifx'&&reg.device_id&&ids.includes(device?.model_id)&&device.entry_type!=='service'&&
      !a.assumed_state&&!a.restored&&!s.restored&&!a.entity_id&&!a.lights;
    const mode=a.color_mode==='color_temp'
      ?sfStripValid(a.min_color_temp_kelvin,1000,10000)&&sfStripValid(a.max_color_temp_kelvin,a.min_color_temp_kelvin,10000)
      :a.color_mode==='hs'&&a.hs_color?.[1]>0;
    paintReport(self,s,valid,mode,a.effect==null&&!a.zones&&!a.zone_colors,'neon',neonName(m));
  }
  const FLOOR_LAMPS={
    govee_h6076_black:{sku:'H6076213',finish:'Black',rim:'#11151b',metal:'#414953'},
    govee_h6076_silver:{sku:'H6076283',finish:'Silver',rim:'#89939e',metal:'#e7ebee'},
    govee_h6076_champagne:{sku:'H6076293',finish:'Champagne',rim:'#a38569',metal:'#ebd4b9'}
  };
  const floorLamp=c=>Object.hasOwn(FLOOR_LAMPS,c?.model)?FLOOR_LAMPS[c.model]:null;
  const floorName=m=>'Govee H6076 · '+m.finish;
  function floorFront(m){
    return `<defs>
      <linearGradient id="metal"><stop stop-color="${m.rim}"/><stop offset=".35" stop-color="${m.metal}"/><stop offset="1" stop-color="${m.rim}"/></linearGradient>
      <radialGradient id="wash" color="rgb(var(--ls-c))"><stop stop-color="currentColor" stop-opacity=".7"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
    </defs>
    <g class="floor-report" color="rgb(var(--ls-c))">
      <ellipse cx="120" cy="68" rx="72" ry="67" fill="url(#wash)"/>
      <rect x="113" y="8" width="14" height="110" rx="7" fill="currentColor" style="filter:blur(6px)"/>
    </g>
    <ellipse cx="120" cy="130" rx="23" ry="3" fill="#10151d" opacity=".23"/>
    <path d="M109 126v2a11 2 0 0 0 22 0v-2" fill="${m.rim}" stroke="${m.metal}" stroke-width=".35"/>
    <ellipse cx="120" cy="126" rx="11" ry="2" fill="url(#metal)" stroke="${m.metal}" stroke-width=".5"/>
    <rect x="118.4" y="116" width="3.2" height="10" fill="url(#metal)"/>
    <rect x="118.7" y="7" width="2.6" height="111" rx="1" fill="url(#metal)" stroke="${m.metal}" stroke-width=".45"/>
    <rect x="119.25" y="8" width="1.5" height="109" rx=".7" fill="#ccd1d5"/>
    <rect class="floor-report" x="119.25" y="8" width="1.5" height="109" rx=".7" fill="rgb(var(--ls-c))"/>`;
  }
  function renderFloor(self,m){
    const h=self._hass,id=self._c.entity,s=h.states[id],a=s?.attributes||{};
    const reg=h.entities?.[id],device=h.devices?.[reg?.device_id];
    const valid=typeof id==='string'&&/^light\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
      reg?.platform==='govee_light_local'&&reg.device_id&&device?.model_id==='H6076'&&
      device.entry_type!=='service'&&!a.assumed_state&&!a.restored&&!s.restored&&!a.entity_id&&!a.lights;
    const ct=a.color_mode==='color_temp';
    const mode=ct?sfStripValid(a.color_temp_kelvin,2700,6500):a.color_mode==='rgb';
    paintReport(self,s,valid,mode,a.effect==null||a.effect==='none','floor',floorName(m));
  }
  const TAPO_STRIPS={
    tapo_l900_5:{sku:'L900-5'},
    tapo_l900_10:{sku:'L900-10',pair:true},
    tapo_l920_5:{sku:'L920-5',coated:true},
    tapo_l930_5:{sku:'L930-5',coated:true,white:true}
  };
  const tapoStrip=c=>Object.hasOwn(TAPO_STRIPS,c?.model)?TAPO_STRIPS[c.model]:null;
  const tapoName=m=>'Tapo '+m.sku+(m.pair?' · 2 × 5 m':' · 5 m');
  // Illustrative runs of the tape. All emitters use a single foreground report.
  function tapoFront(m){
    const runs=m.pair?['M14 42C67 3 165 88 226 42','M14 94C67 55 165 140 226 94']:
      ['M14 93C49 93 45 36 87 36S135 99 174 99Q207 99 226 42'];
    return runs.map(d=>`<g class="tapo-tape" fill="none" stroke-width="14">
      <path d="${d}" stroke="#a8b1bb" stroke-width="${m.coated?20:17}"/>
      <path d="${d}" stroke="#eef1f3"/>
      <path d="${d}" stroke="#b6a68d" stroke-dasharray="1 39" stroke-width="11"/>
      <path d="${d}" stroke="#82919d" stroke-dasharray="7 13" stroke-dashoffset="-6" stroke-width="7"/>
      ${m.white?`<path d="${d}" stroke="#eed7a2" stroke-width="4" stroke-dasharray="3 17" stroke-dashoffset="-14"/>`:''}
      <g class="tapo-report" stroke="rgb(var(--ls-c))">
        <path d="${d}" stroke-width="19" style="filter:blur(5px)" opacity=".55"/>
        <path d="${d}" stroke-width="6" stroke-dasharray="6 14" stroke-dashoffset="-6.5"/>
      </g>
    </g>`).join('');
  }
  function renderTapo(self,m){
    const c=self._c,h=self._hass,id=c.entity,s=h.states[id],a=s?.attributes||{};
    const reg=h.entities?.[id],device=h.devices?.[reg?.device_id];
    // Some registry entries contain the family only, so length is selected manually.
    const matches=v=>!v||[m.sku,m.sku.split('-')[0]].includes(String(v).replace(/\([A-Z]{2}\)$/,''));
    const valid=typeof id==='string'&&/^light\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
      reg?.platform==='tplink'&&reg.device_id&&device?.entry_type!=='service'&&
      matches(device?.model)&&matches(device?.model_id)&&!a.assumed_state&&!a.restored&&!s.restored&&
      !a.entity_id&&!a.lights;
    const ct=a.color_mode==='color_temp',mode=ct?m.white&&sfStripValid(a.color_temp_kelvin,2500,6500):a.color_mode==='hs';
    paintReport(self,s,valid,mode,a.effect==null||a.effect==='off','tapo',tapoName(m));
  }
  function paintReport(self,s,valid,mode,inactive,kind,title){
    const c=self._c,a=s?.attributes||{},ct=a.color_mode==='color_temp';
    const state=valid&&['on','off','unknown'].includes(s.state)?s.state:'unavailable';
    const level=state==='on'&&sfStripValid(a.brightness,0,255)?a.brightness:null;
    const effect=state==='on'&&!inactive&&typeof a.effect==='string'?a.effect.trim():'';
    const color=level>0&&mode&&inactive&&!a.gradient&&!a.segments&&!a.lighting_effect?goveeColor(s):null;
    const card=self._card,badge=card.querySelector('.badge'),output=card.querySelector('output');
    card.className='nl '+kind+' '+state+(color?' lit':'')+(c.compact||c.layout==='compact'?' compact':'')+(c.animations===false?' noanim':'');
    card.style.setProperty('--ls-c',(color||[155,163,177]).join(','));
    card.style.setProperty('--'+kind+'-level',String(color?level/255:0));
    card.querySelector('.title').textContent=c.name||title;
    badge.textContent=self._t(state);badge.hidden=c.show_status===false;
    output.textContent=[level!==null&&c.show_brightness!==false?self._fmt(level*100/255)+' %':'',ct&&color?a.color_temp_kelvin+' K':'',effect].filter(Boolean).join(' · ');
    output.hidden=c.show_tiles===false||!output.textContent;
  }
  const manualLight=c=>huePlay(c)||shapes(c)||tapoStrip(c)||floorLamp(c)||neon(c);
  const shapesName=m=>m.bars?'Nanoleaf Lines · 60° · '+m.bars+' × '+m.finish:'Nanoleaf Shapes · '+(m.shape||'Hexagons')+' · '+m.finish;
  // Fixed nine-panel examples, one controller tint. Mini faces have broader rounded corners.
  function triangleFront(m){
    const mini=m.shape==='Mini Triangles',dark=m.finish==='Black';
    const face=mini?'M-6-10Q0-20 6-10L16 7Q21 15 11 15H-11Q-21 15-16 7Z':
      'M-4-15Q0-22 4-15L19 11Q23 18 15 18H-15Q-23 18-19 11Z';
    // Coordinates in half-widths and rows. Only edge-adjacent triangles share a link.
    const layout=mini?
      [[-1,0,0],[0,0,1],[1,0,0],[-2,1,0],[-1,1,1],[1,1,1],[2,1,0],[-2,2,1],[2,2,1]]:
      [[0,0,0],[-1,1,0],[0,1,1],[1,1,0],[-2,2,0],[-1,2,1],[0,2,0],[1,2,1],[2,2,0]];
    return layout.map(([x,y,flip])=>`<g class="nl-panel nl-triangle" transform="translate(${120+26*x} ${24+45*y}) scale(1 ${flip?-1:1})">
      <path d="M0-21.5L25 21.5H-25Z" stroke-linejoin="round" stroke-width=".8" stroke="${dark?'#606471':'#a3aebd'}" fill="${dark?'#111218':'#f5f7fc'}"/>
      <path d="${face}" fill="var(--nl-face)"/>
    </g>`).join('');
  }
  // Static 60° starter-kit arrangements. Only the wall wash samples the controller.
  function linesFront(m){
    const nine=m.bars===9;
    const points=nine?[[0,1],[1,0],[2,1],[1,2],[3,0],[4,1],[3,2]]:
      [[0,0],[4,0],[1,1],[3,1],[0,2],[2,2],[4,2],[1,3],[3,3],[0,4],[2,4],[4,4]];
    const edges=nine?['01','12','23','30','24','45','56','62','25']:
      ['02','13','23','25','35','36','45','56','47','57','58','78','79','8a','8b'];
    const nodes=points.map(([x,y])=>nine?[120+(x-2)*26,69+(y-1)*45.03]:[120+(y-2)*43.3,69+(2-x)*25]);
    const bars=edges.map(([a,b])=>'M'+nodes[parseInt(a,16)]+'L'+nodes[parseInt(b,16)]);
    return `<path class="nl-wash" d="${bars.join('')}" fill="none" stroke="var(--nl-face)" stroke-width="14" stroke-linecap="round"/>
      <g fill="none" stroke="#aab1bc" stroke-width="4.2"><path d="${bars.join('')}"/></g>
      ${bars.map(d=>`<path class="nl-bar" d="${d}" fill="none" stroke="#fafafa" stroke-width="3.4"/>`).join('')}
      ${nodes.map(([x,y])=>`<path transform="translate(${x} ${y}) rotate(${nine?0:30})" d="M0 -3.8L3.3 -1.9V1.9L0 3.8L-3.3 1.9V-1.9Z" fill="#e3e6eb" stroke="#adb4bf" stroke-width=".45"/>`).join('')}`;
  }
  function buildShapes(root,m){
    const dark=m.finish==='Black';
    // Flat sides, clipped rims and rounded diffusers. One illustrative, edge-connected layout.
    const panels=[];
    if(m.bars)panels.push(linesFront(m));
    else if(m.shape)panels.push(triangleFront(m));
    else for(let col=-2;col<=2;col++){
      const count=3-Math.abs(col);
      for(let row=0;row<count;row++){
        const x=120+col*35.4,y=69+(row-(count-1)/2)*40.9;
        panels.push(`<g class="nl-panel" transform="translate(${x} ${y})">
          <path d="M-23 0 -11.5 -20H11.5L23 0 11.5 20H-11.5Z" fill="${dark?'#090a0c':'#f5f7fc'}" stroke="${dark?'#565861':'#aeb7c4'}" stroke-width=".7"/>
          <path d="M-21 3Q-22.7 0-21-3L-13.5-16Q-11.5-19.5-7-19.5H7Q11.5-19.5 13.5-16L21-3Q22.7 0 21 3L13.5 16Q11.5 19.5 7 19.5H-7Q-11.5 19.5-13.5 16Z" fill="var(--nl-face)"/>
        </g>`);
      }
    }
    buildReportedLight(root,m,shapesName(m),panels.join(''));
  }
  function buildReportedLight(root,m,name,art){
    const dark=m.finish==='Black';
    root.innerHTML=`<style>${CSS}
      .neon-report{opacity:var(--neon-level,0)}
      .floor-report{opacity:var(--floor-level,0)}
      .tapo-report{opacity:var(--tapo-level,0)}
      ha-card.nl{display:flex;flex-direction:column;gap:5px;--nl-face:${dark?'#25262c':'#cdd3dc'}}
      .nl .title{display:block;overflow-wrap:anywhere}
      .nl .badge{white-space:normal;overflow-wrap:anywhere}
      .nl svg{height:auto;flex:1 1 auto;min-height:45px;cursor:default}
      .nl.lit .nl-panel{filter:drop-shadow(0 0 3px rgba(var(--ls-c),.25))}
      .nl .nl-wash{opacity:0;filter:blur(4px)}
      .nl.lit .nl-wash{opacity:var(--nl-level)}
      .nl.lit svg{--nl-face:rgb(var(--ls-c))}
      .nl output{text-align:center;font-size:12px;overflow-wrap:anywhere}
      .nl [hidden]{display:none}
      .nl.on .badge::before{content:'';display:inline-block;width:6px;height:6px;margin-inline-end:5px;border-radius:50%;background:currentColor}
      @keyframes nl-report{50%{opacity:.4;box-shadow:0 0 0 3px currentColor}}
      @media(prefers-reduced-motion:no-preference){.nl.on:not(.noanim) .badge::before{animation:nl-report 2.4s ease-in-out infinite}}
      </style><ha-card><div class="head"><div class="title"></div><div class="badge"></div></div>
      <svg viewBox="0 0 240 138" data-view="front" data-sku="${m.sku}" role="img" aria-label="${name}">
        ${art}
      </svg><output></output></ha-card>`;
  }
  function renderShapes(self,m){
    const c=self._c,h=self._hass,id=c.entity,s=h.states[id],a=s?.attributes||{};
    const reg=h.entities?.[id],device=h.devices?.[reg?.device_id];
    const valid=typeof id==='string'&&/^light\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
      (!reg?.platform||reg.platform==='nanoleaf')&&device?.entry_type!=='service'&&
      (!device?.model||!/^NL\d/i.test(device.model)||(m.bars?["NL59",m.sku].includes(device.model.toUpperCase()):
        /^NL42(?:-|$)/i.test(device.model)||
        (m.shape&&[m.sku.slice(0,4),m.sku].includes(device.model.toUpperCase()))))&&
      !a.assumed_state&&!a.restored&&!s.restored&&!Array.isArray(a.entity_id)&&!Array.isArray(a.lights);
    const state=valid&&['on','off','unknown'].includes(s.state)?s.state:'unavailable';
    const level=state==='on'&&sfStripValid(a.brightness,0,255)?a.brightness:null;
    // HA also exposes Nanoleaf effect mode as HS. Never reconstruct a scene from that HS pair.
    const ct=a.color_mode==='color_temp',effect=state==='on'&&typeof a.effect==='string'?a.effect.trim():'';
    const modeOK=ct?sfStripValid(a.color_temp_kelvin,1200,6500):a.color_mode==='hs';
    const color=level>0&&modeOK&&a.effect==null&&!a.gradient&&!a.segments?goveeColor(s):null;
    const card=self._card,badge=card.querySelector('.badge'),output=card.querySelector('output');
    card.className='nl '+state+(color?' lit':'')+(c.compact||c.layout==='compact'?' compact':'')+(c.animations===false?' noanim':'');
    card.style.setProperty('--ls-c',(color||[155,163,177]).join(','));
    if(m.bars)card.style.setProperty('--nl-level',String(level/255));
    else card.querySelector('svg').style.opacity=color?String(level/255):'1';
    card.querySelector('.title').textContent=c.name||shapesName(m);
    badge.textContent=self._t(state);badge.hidden=c.show_status===false;
    output.textContent=[level!==null&&c.show_brightness!==false?self._fmt(level*100/255)+' %':'',ct&&color?a.color_temp_kelvin+' K':'',effect].filter(Boolean).join(' · ');
    output.hidden=c.show_tiles===false||!output.textContent;
  }

  class ApplianceLedStripCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c={}) {
      if(manualLight(c))return {};
      return {
        _: 'power energy', entity: 'light:main|light+one;light+one',
      };
    }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => /^light\./.test(i) && /(ruban|strip|led)/i.test(i)) || ids.find((i) => /^light\./.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_brightness: true, show_effect: true, show_power: true, show_energy: true, ...c };
      if(manualLight(c))this._c=Object.fromEntries(Object.entries(c).filter(([key])=>
        ['type','model','entity','name','compact','language','locale','animations','show_status','show_brightness',
          'layout','grid_options','view_layout','illustration_size','transparent','title_layout','show_tiles',
          ...(pointFixture(huePlay(c))?['segment_entities']:[]),
          'labels','tile_background','tile_color','text_color','label_color','card_mod','visibility'].includes(key)));
      this._built = false; // reconstruit aussi le dessin quand `shape` change
      if (this._hass) this._render();
    }
    set hass(h) {
      const changed=this._c&&window.applianceChanged(this,h,this._c);
      const metadata=((floorLamp(this._c)||neon(this._c))&&this._hass?.entities!==h.entities)||(manualLight(this._c)||mapped(this._c))&&this._hass?.devices!==h.devices;
      this._hass=h;
      if((changed||metadata)&&!this._dragging)this._render();
    }
    getCardSize() { return 4; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) {
      const h=this._hass,s=id&&h.states[id],m=govee(this._c);
      if(m&&id===this._c.entity){
        const reg=h.entities?.[id],model=h.devices?.[reg?.device_id]?.model_id;
        if(!/^light\.[a-z0-9_]+$/.test(id)||s?.entity_id!==id||(reg?.platform&&reg.platform!=='govee_light_local')||(model&&model!==m.id))return undefined;
      }
      return s;
    }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dom() { return String(this._c.entity || '').split('.')[0]; }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), c = this._c;
      if(manualLight(c)){
        const strip=tapoStrip(c),lamp=floorLamp(c),rope=neon(c);
        if(rope)buildReportedLight(root,rope,neonName(rope),neonFront(rope));
        else if(lamp)buildReportedLight(root,lamp,floorName(lamp),floorFront(lamp));
        else if(strip)buildReportedLight(root,strip,tapoName(strip),tapoFront(strip));
        else if(shapes(c))buildShapes(root,shapes(c));
        else buildPlay(root,huePlay(c));
        this._root=root;this._card=root.querySelector('ha-card');this._built=true;
        return;
      }
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="lstitle"></div><div class="badge" id="lsbadge"></div></div>
        ${mapped(c)?sampleArt:govee(c)?goveeArt(govee(c)):shNoluStrip(c)?shNoluStripArt(shNoluStrip(c)):sfStrip(c)?sfStripArt(sfStrip(c)):SVG((c.name || this._t('name')).replace(/"/g, ''), c.shape)}
        <div class="ctl" id="lsctl"><button id="lspw" aria-pressed="false"><ha-icon icon="mdi:power"></ha-icon></button><input id="lsbr" class="hide" type="range" min="1" max="100" step="1" aria-label="${this._t('brightness')}"><button id="lsfx" class="hide"><ha-icon icon="mdi:palette-swatch-variant"></ha-icon></button><button id="lscol" class="hide"><ha-icon icon="mdi:palette"></ha-icon></button></div>
        <div class="pal" id="lspal"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity));
      root.getElementById('lspw').addEventListener('click', () => {
        const d = this._dom(); if(nativeStrip(c)&&(shNoluStripState(this._st(c.entity))==='unavailable'||!['light','switch','input_boolean'].includes(d)))return; this._hass.callService(['light', 'switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: c.entity });
      });
      const br = root.getElementById('lsbr');
      br.addEventListener('input', () => { this._dragging = true; });
      br.addEventListener('change', () => { this._dragging = false; if(nativeStrip(c)&&(!nativeStripCaps(c,this._st(c.entity)).dim||!shNoluStripValid(Number(br.value),1,100)))return; this._hass.callService('light', 'turn_on', { entity_id: c.entity, brightness_pct: Number(br.value) }); });
      root.getElementById('lsfx').addEventListener('click', () => {
        const s = this._st(c.entity), list = nativeStrip(c)?nativeStripCaps(c,s).effects:(s && s.attributes && s.attributes.effect_list) || [];
        if (list.length) this._hass.callService('light', 'turn_on', { entity_id: c.entity, effect: list[(list.indexOf(s.attributes.effect) + 1) % list.length] });
      });
      root.getElementById('lscol').addEventListener('click', () => { if(nativeStrip(c)&&!nativeStripCaps(c,this._st(c.entity)).rgb)return;this._palOpen = !this._palOpen; this._render(); });
      root.getElementById('lspal').addEventListener('click', (e) => {
        const b = e.target.closest('button[data-sw]'); if (!b || !this._hass) return;
        const [kind, v] = b.dataset.sw.split(':'), data = { entity_id: c.entity };
        if(nativeStrip(c)&&(!nativeStripCaps(c,this._st(c.entity)).rgb||kind!=='c'||!sfStripRGB(v.split(',').map(Number))))return;
        if (kind === 'k') data.color_temp_kelvin = Number(v); else data.rgb_color = v.split(',').map(Number);
        this._hass.callService('light', 'turn_on', data);
        this._palOpen = false; this._render();
      });
      const tgt = { brightness: c.entity, effect: c.entity, power: c.entity_power, energy: c.entity_energy };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(tgt[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // couleur imposée : #rrggbb, rgb(…) ou nom CSS, résolue par le navigateur (null si absente ou invalide)
    _css(v) {
      if (!v) return null;
      const el = document.createElement('canvas').getContext('2d'); el.fillStyle = '#ffd699'; el.fillStyle = String(v);
      const m = /^#([0-9a-f]{6})$/i.exec(el.fillStyle); return m ? [0, 2, 4].map((i) => parseInt(m[1].substr(i, 2), 16)) : null;
    }
    _color(a) {
      const c = this._c, forced = this._css(c.color);
      if (forced) return forced;
      if (Array.isArray(a.rgb_color) && a.rgb_color.length >= 3) return a.rgb_color.slice(0, 3);
      if (Array.isArray(a.hs_color) && a.hs_color.length >= 2 && Number(a.hs_color[1]) > 4) return hsRgb(Number(a.hs_color[0]), Number(a.hs_color[1]));
      const k = Number(a.color_temp_kelvin) || (Number(a.color_temp) > 0 ? 1e6 / Number(a.color_temp) : NaN);
      return isNaN(k) ? [255, 214, 153] : kelvinRgb(k);
    }

    _render() {
      if (!this._built) this._build();
      if(neon(this._c))return renderNeon(this,neon(this._c));
      if(floorLamp(this._c))return renderFloor(this,floorLamp(this._c));
      if(tapoStrip(this._c))return renderTapo(this,tapoStrip(this._c));
      if(shapes(this._c))return renderShapes(this,shapes(this._c));
      if(huePlay(this._c))return renderPlay(this,huePlay(this._c));
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity);
      const raw = s ? String(s.state) : '', a = (s && s.attributes) || {};
      const shNolu=nativeStrip(c), shNoluC=shNolu?nativeStripCaps(c,s):null, shNoluB=shNolu&&shNoluC?.ok&&shNoluStripValid(a.brightness,0,255)?a.brightness/255:null;
      const st = shNolu?(['light','switch','input_boolean'].includes(this._dom())?shNoluStripState(s):'unavailable'):!s || BAD_RE.test(raw) ? 'unavailable' : ON_RE.test(raw) ? 'on' : 'off';
      const dimmable = shNoluC?(shNoluC.dim&&(st==='off'||shNoluB!==null)):this._dom() === 'light' && Array.isArray(a.supported_color_modes) ? a.supported_color_modes.some((m) => m !== 'onoff') : this._dom() === 'light' && a.brightness != null;
      const bri = shNolu?(shNoluB??0):a.brightness != null ? Math.max(0, Math.min(1, Number(a.brightness) / 255)) : 1;
      const fx = st === 'on' && !!a.effect && !/^(none|off)$/i.test(String(a.effect));
      card.className = `${st}${!shNolu&&fx ? ' fx' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      const gv=govee(c),reported=gv?goveeColor(s):null;
      if(gv){
        card.classList.add('gv');
        card.style.setProperty('--gv-level',String(reported?bri:0));
      }
      const samples=mapped(c)?segmentSamples(c,this._hass):null;
      if(samples){
        const svg=r.querySelector('.samples');
        svg.setAttribute('aria-label',window.applianceEditorLabel('segment_entities',this._hass));
        drawSamples(svg,samples);
        card.classList.remove('fx');
      }
      const col = samples?(samples.length===1?samples[0].color:[155,163,177]):gv?(reported||[180,185,194]):shNolu?nativeStripColor(c,s):this._color(a);
      card.style.setProperty('--ls-c', col.join(','));
      card.style.setProperty('--ls-c2', (shNolu||samples?col:(this._css(c.color2) || shiftHue(col, 150))).join(',')); // barres TV : 2e couleur du mur
      card.style.setProperty('--ls-b', (st === 'on' ? (shNolu?bri:Math.max(0.15, bri)) : 0).toFixed(2));
      r.getElementById('lstitle').textContent = c.name || (s && s.attributes && s.attributes.friendly_name) || (gv?goveeName(gv):this._t('name'));
      const badge = r.getElementById('lsbadge'); badge.textContent = this._t(shNolu && s?.state==='unknown'?'unknown':st); badge.style.display = c.show_status === false ? 'none' : '';

      // commandes
      const ctl = r.getElementById('lsctl'), pw = r.getElementById('lspw'), br = r.getElementById('lsbr'), fxb = r.getElementById('lsfx');
      ctl.classList.toggle('hide', c.show_controls === false || !s || (shNolu&&!['light','switch','input_boolean'].includes(this._dom())));
      pw.classList.toggle('on', st === 'on'); pw.setAttribute('aria-pressed', String(st === 'on')); pw.disabled = st === 'unavailable'; pw.title = this._t(st === 'on' ? 'turn_off' : 'turn_on');
      br.classList.toggle('hide', !dimmable || st === 'unavailable'); br.disabled = st !== 'on';
      if (!this._dragging) br.value = String(Math.round(bri * 100));
      const hasFx = shNoluC?shNoluC.effects.length>1:Array.isArray(a.effect_list) && a.effect_list.length > 1;
      fxb.classList.toggle('hide', !hasFx || st === 'unavailable'); fxb.title = this._t('next_effect');
      // palette de couleurs (option color_palette) : entité light qui gère la couleur ou le blanc réglable
      const modes = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [];
      const rgbOk = shNoluC?shNoluC.rgb:modes.some((m) => ['hs', 'xy', 'rgb', 'rgbw', 'rgbww'].includes(m)), ctOk = shNoluC?false:modes.some((m) => ['color_temp', 'rgbw', 'rgbww'].includes(m)) || a.min_color_temp_kelvin != null;
      const palCan = c.color_palette === true && this._dom() === 'light' && st !== 'unavailable' && (rgbOk || ctOk);
      const colb = r.getElementById('lscol'), pal = r.getElementById('lspal');
      colb.classList.toggle('hide', !palCan); colb.classList.toggle('on', !!(palCan && this._palOpen)); colb.title = this._t('color');
      pal.classList.toggle('on', !!(palCan && this._palOpen));
      if (palCan) {
        // presets : [r, g, b] ou chaîne hexa (#rgb / #rrggbb) ; entrées invalides ignorées (que des nombres 0-255 dans le HTML)
        const toRgb = (p) => {
          if (Array.isArray(p) && p.length >= 3 && p.slice(0, 3).every((v) => Number.isFinite(Number(v)))) return p.slice(0, 3).map((v) => Math.max(0, Math.min(255, Math.round(Number(v)))));
          const m = typeof p === 'string' && /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(p.trim());
          if (!m) return null;
          const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
          return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
        };
        const own = Array.isArray(c.presets) ? c.presets.map(toRgb).filter(Boolean) : [];
        const list = own.length ? own : PRESETS;
        const lo = Number(a.min_color_temp_kelvin) || 2000, hi = Number(a.max_color_temp_kelvin) || 6500;
        const WHITES = [[Math.max(lo, 2700), 'warm', 'rgb(255,167,87)'], [Math.min(Math.max(lo, 4000), hi), 'neutral', 'rgb(255,228,206)'], [Math.min(hi, 6500), 'cold', 'rgb(206,224,255)']];
        const html = (ctOk ? WHITES.map(([k, n, col]) => `<button type="button" style="--sw:${col}" data-sw="k:${k}" title="${this._t('white_' + n)}" aria-label="${this._t('white_' + n)}"></button>`).join('') : '')
          + (ctOk && rgbOk ? '<span class="sep"></span>' : '')
          + (rgbOk ? list.map((rgb) => `<button type="button" style="--sw:rgb(${rgb.join(',')})" data-sw="c:${rgb.join(',')}" aria-label="rgb(${rgb.join(',')})"></button>`).join('') : '');
        if (pal.dataset.h !== html) { pal.innerHTML = html; pal.dataset.h = html; }
      }

      // tuiles
      const V = {
        brightness: [dimmable && st === 'on'&&(!shNolu||shNoluB!==null), this._fmt(bri * 100, 0), '%'],
        effect: [shNolu?st==='on'&&!!a.effect:hasFx || fx, a.effect ? String(a.effect) : this._t('none'), ''],
        power: [c.entity_power, this._fmt(this._num(c.entity_power), 0), this._unit(c.entity_power, 'W')],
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
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceLedStripCard);

  /* ---- éditeur visuel ---- */
  class ApplianceLedStripCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const next=e.detail.value,previous=this._c;
          const switching=Object.hasOwn(next,'model')&&next.model!==previous.model;
          const manual=manualLight(previous)||manualLight(next);
          // HA forms may return only their visible fields. Keep the surrounding Lovelace config.
          const mapping=Object.hasOwn(next,'segment_entities')&&Object.keys(next).length===1;
          this._c=manual||switching||mapping?{...previous,...next,type:previous.type||next.type||'custom:'+TAG}:next;
          if(switching)this._draw();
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
        { name:'model',selector:{select:{mode:'dropdown',options:[{value:'',label:window.applianceEditorLabel('bulb_model_drawing',this._hass)},...Object.entries(SHELLY_NOLU).map(([value,m])=>({value,label:'Shelly '+m.label})),...Object.entries(SONOFF_STRIPS).map(([value,m])=>({value,label:'SONOFF '+m.label})),...Object.entries(GOVEE_BARS).map(([value,m])=>({value,label:goveeName(m)})),...Object.entries(HUE_PLAY).map(([value,m])=>({value,label:playName(m)})),...Object.entries(SHAPES).map(([value,m])=>({value,label:shapesName(m)})),...Object.entries(NEON_KITS).map(([value,m])=>({value,label:neonName(m)})),...Object.entries(FLOOR_LAMPS).map(([value,m])=>({value,label:floorName(m)})),...Object.entries(TAPO_STRIPS).map(([value,m])=>({value,label:tapoName(m)}))]}}},
        { name: 'shape', selector: { select: { mode: 'dropdown', options: [{ value: 'strip', label: window.applianceEditorLabel('shape_strip', this._hass) }, { value: 'bars', label: window.applianceEditorLabel('shape_bars', this._hass) }] } } },
        ent('entity', ['light', 'switch', 'input_boolean']), { name: 'color', selector: { text: {} } }, { name: 'color2', selector: { text: {} } },
        ...(!this._c.model?[{name:'segment_entities',selector:{entity:{domain:'light',multiple:true}}}]:[]),
        ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
        { name: 'presets', selector: { object: {} } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_controls'), bool('color_palette', false), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      if(manualLight(this._c))this._form.schema=[
        this._form.schema.find(f=>f.name==='model'),{...ent('entity','light'),required:true},
        ...(pointFixture(huePlay(this._c))?[{name:'segment_entities',selector:{entity:{domain:'light',multiple:true}}}]:[]),
        ...this._form.schema.filter(f=>['name','illustration_size','transparent'].includes(f.name)),
        window.applianceLanguageField(T),bool('compact',false),bool('show_status'),bool('show_brightness'),bool('animations')
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceLedStripCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Ruban LED animé ou barres lumineuses TV : plafond, toiture ou terrasse, couleur et luminosité réelles, marche / arrêt, effet.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/led-strip.md',
  });
})();
