/* Carte « Serrure connectée » — custom:appliance-smart-lock-card
 * Serrure motorisée posée sur le cylindre, côté intérieur de la porte. Trois modèles en photo (option model) :
 * nuki_3_pro, nuki_pro_5 (5e génération) ou yale_linus, photos détourées, sur un halo de la couleur de l'état.
 * et des modèles dessinés en SVG, vus de face (DRAWN : Yale, August, Tedee, Schlage, SwitchBot, Salto, Aqara, eufy), avec l'option finish.
 * Entité lock : verrouillée / déverrouillée / ouverte (pêne tiré) / en cours / bloquée. Les reflets du bouton tournent,
 * l'anneau LED prend la couleur de l'état, des ondes partent du bouton à l'ouverture, l'anse du cadenas se lève ;
 * blocage : la serrure tremble.
 * Boutons Verrouiller / Déverrouiller / Ouvrir (2e clic de confirmation) et, facultatifs, boutons Lock 'n' Go.
 * Tuiles : batterie (%, en charge, critique), capteur de porte, dernier changement.
 */
(() => {
  const TAG = 'appliance-smart-lock-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n smart_lock*/{};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
ha-card.shelly-lock-compact .shelly-layout-controls .tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:2px}ha-card.shelly-lock-compact .shelly-layout-controls .tile .v{font-size:12px;line-height:14px;margin-top:0}
ha-card.shelly-compact,ha-card.wave-cover-compact,ha-card.shelly-lock-compact{display:grid;grid-template-columns:minmax(0,43%) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:3px;padding:6px}ha-card.shelly-compact>.head,ha-card.wave-cover-compact>.head,ha-card.shelly-lock-compact>.head{grid-column:1/-1;grid-row:1;min-width:0}ha-card.shelly-compact>.scene,ha-card.wave-cover-compact>.scene,ha-card.shelly-compact>svg,ha-card.shelly-lock-compact>svg{grid-column:1;grid-row:2;min-height:0;height:100%;max-height:100%;width:100%;margin:0;align-self:center}ha-card.shelly-compact>.scene>svg,ha-card.wave-cover-compact>.scene>svg{width:100%;height:100%;max-height:100%}.shelly-layout-controls{display:contents}ha-card.shelly-compact>.shelly-layout-controls,ha-card.wave-cover-compact>.shelly-layout-controls,ha-card.shelly-lock-compact>.shelly-layout-controls{grid-row:2;grid-column:2;display:flex;flex-direction:column;gap:2px;min-height:0;min-width:0;overflow:auto;scrollbar-width:thin}ha-card.shelly-compact>.shelly-layout-controls>*,ha-card.wave-cover-compact>.shelly-layout-controls>*,ha-card.shelly-lock-compact>.shelly-layout-controls>*{flex:none;min-width:0;margin:0}ha-card.shelly-compact .shelly-layout-controls .ctl:not(.hide),ha-card.wave-cover-compact .shelly-layout-controls .ctl:not(.hide),ha-card.shelly-lock-compact .shelly-layout-controls .ctl:not(.hide){display:flex;flex-wrap:wrap;gap:2px}ha-card.shelly-compact .shelly-layout-controls .ctl button,ha-card.wave-cover-compact .shelly-layout-controls .ctl button,ha-card.shelly-lock-compact .shelly-layout-controls .ctl button{padding:3px 2px;min-width:0;font-size:10px;flex:1 1 43%}ha-card.shelly-compact .shelly-layout-controls .tile,ha-card.wave-cover-compact .shelly-layout-controls .tile,ha-card.shelly-lock-compact .shelly-layout-controls .tile{padding:2px 3px}

:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
/* Keep exact LOQED faces readable in genuinely narrow auto-height compact cards. */
:host([loqed-native-compact]){container-type:inline-size}
@container(max-width:200px){
 ha-card.shelly-lock-compact{display:flex;flex-direction:column;gap:4px}
 ha-card.shelly-lock-compact>svg{width:100%;height:auto;min-height:64px;max-height:none;max-width:170px;flex:0 1 auto;margin:0 auto}
 ha-card.shelly-lock-compact>.shelly-layout-controls{overflow:visible;flex:none}
}

ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--sl-ok:var(--appliance-ok-color,#43a047);--sl-alert:var(--appliance-alert-color,#db4437);
  --sl-warn:var(--appliance-warn-color,#ffa000);--sl-cold:var(--appliance-cold-color,#2b9af9);--sl-c:#9aa3ad}
/* repère couleur (option color) : barre sur le bord gauche + point devant le titre, pour distinguer plusieurs serrures */
.idbar{display:none;position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--sl-id)}
.iddot{display:none;flex:none;width:9px;height:9px;border-radius:50%;background:var(--sl-id);margin-right:6px}
ha-card.hasid .idbar{display:block}ha-card.hasid .iddot{display:inline-block}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
ha-card.locked{--sl-c:var(--sl-ok)}
ha-card.unlocked{--sl-c:var(--sl-warn)}
ha-card.open,ha-card.opening{--sl-c:var(--sl-cold)}
ha-card.locking{--sl-c:var(--sl-ok)}
ha-card.unlocking{--sl-c:var(--sl-warn)}
ha-card.jammed{--sl-c:var(--sl-alert)}
.locked .badge,.unlocked .badge,.open .badge,.opening .badge,.locking .badge,.unlocking .badge,.jammed .badge{background:color-mix(in srgb,var(--sl-c) 22%,transparent);color:var(--sl-c)}
ha-card.jammed{box-shadow:0 0 0 1px color-mix(in srgb,var(--sl-c) 60%,transparent),0 0 22px color-mix(in srgb,var(--sl-c) 30%,transparent)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--sl-c);font-weight:500;text-align:center}
.alert.on{display:block}.alert.warn{color:var(--sl-warn)}
svg{display:block;width:100%;max-width:calc(230px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.ctl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{flex:1 1 74px;max-width:130px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button:hover{filter:brightness(1.12)}
.ctl button:disabled{opacity:.4;cursor:default;filter:none}
.ctl button.on{background:color-mix(in srgb,var(--sl-c) 28%,var(--secondary-background-color))}
.ctl button.confirm{background:color-mix(in srgb,var(--sl-cold) 35%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--sl-alert)}.tile.warn .v{color:var(--sl-warn)}
/* ---- illustration ---- */
/* reflet du bouton : tourne avec l'état (verrouillé 0, déverrouillé 2 tours, ouvert 2,5 tours), en continu pendant le mouvement */
.sl-sheen{transition:transform 1.6s cubic-bezier(.45,0,.25,1);transform:rotate(var(--sl-turn,0deg))}
.unlocked{--sl-turn:-720deg}.open{--sl-turn:-900deg}
.locking .sl-spin,.unlocking .sl-spin,.opening .sl-spin{animation:slturn 1.1s linear infinite}
.unlocking .sl-spin,.opening .sl-spin{animation-direction:reverse}
/* anneau LED : couleur de l'état, pulsation verrouillée, segments qui tournent en mouvement, clignote si bloquée */
.sl-ring{fill:none;stroke:var(--sl-c);stroke-width:2.4;filter:drop-shadow(0 0 2.5px var(--sl-c));transition:stroke .4s}
.sl-halo{fill:none;stroke:var(--sl-c);stroke-width:7;opacity:.18;transition:stroke .4s}
.locked .sl-ring,.locked .sl-halo{animation:slbeat 4s ease-in-out infinite}
.locking .sl-ring,.unlocking .sl-ring,.opening .sl-ring{stroke-dasharray:10 7;animation:slspin .9s linear infinite}
.unlocking .sl-ring,.opening .sl-ring{animation-direction:reverse}
.jammed .sl-ring,.jammed .sl-halo{animation:slblink .5s infinite}
.unavailable .sl-ring,.unknown .sl-ring{stroke:#5d646b;filter:none}.unavailable .sl-halo,.unknown .sl-halo{opacity:0}
/* flèches de rotation autour du bouton pendant le mouvement */
.sl-arrows{opacity:0;transition:opacity .3s}.locking .sl-arrows,.unlocking .sl-arrows,.opening .sl-arrows{opacity:1}
.sl-arrows path{fill:none;stroke:var(--sl-c);stroke-width:2;stroke-linecap:round}
.unlocking .sl-arrows,.opening .sl-arrows{transform:scaleX(-1)}
/* halo de la couleur de l'état derrière la serrure (respire quand verrouillée), ombre portée */
.sl-aura{opacity:.55;transition:opacity .6s}.locked .sl-aura{animation:slaura 4s ease-in-out infinite}
.unavailable .sl-aura,.unknown .sl-aura{opacity:0}
.sl-auras{stop-color:var(--sl-c);transition:stop-color .4s}
/* ouverture (pêne tiré) : ondes qui partent du bouton */
.sl-wave{fill:none;stroke:var(--sl-c);stroke-width:2;opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.open .sl-wave,.opening .sl-wave{animation:slwave 1.8s ease-out infinite}.sl-wave.w2{animation-delay:.6s}.sl-wave.w3{animation-delay:1.2s}
/* porte ouverte (capteur) : petite porte entrouverte à côté du cadenas */
.sl-doorpic{opacity:0;transition:opacity .5s}.door .sl-doorpic{opacity:1}
/* cadenas : l'anse se lève et pivote au déverrouillage */
.sl-shackle{transform-box:view-box;transform-origin:28px 22px;transition:transform .8s cubic-bezier(.45,0,.25,1)}
.unlocked .sl-shackle,.open .sl-shackle,.opening .sl-shackle{transform:translateY(-3px) rotate(-28deg)}
.unlocking .sl-shackle,.locking .sl-shackle{transform:translateY(-2px)}
.sl-pad{fill:var(--sl-c);transition:fill .4s}.sl-padbg{fill:color-mix(in srgb,var(--sl-c) 18%,#fff);transition:fill .4s}
/* blocage : la serrure tremble ; pile faible / critique : pictogramme qui clignote */
.jammed .sl-dev{animation:slshake .35s ease-in-out 3,slshake .35s ease-in-out 4s infinite}
.sl-warn,.sl-bat{opacity:0}.jammed .sl-warn{opacity:1;animation:slblink 1s infinite}
.lowbat .sl-bat{opacity:1;animation:slblink 1.6s infinite}.critbat .sl-bat path{fill:var(--sl-alert)}
.sl-dev{transform-box:view-box;transform-origin:120px 100px}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important;transition:none!important}
@keyframes slbeat{0%,100%{stroke-opacity:.45}50%{stroke-opacity:1}}
@keyframes slspin{to{stroke-dashoffset:-34}}
@keyframes slturn{to{transform:rotate(-360deg)}}
@keyframes slblink{50%{opacity:.15}}
@keyframes slaura{50%{opacity:.85}}
@keyframes slwave{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(1.9)}}
@keyframes slshake{0%,100%{transform:rotate(0)}25%{transform:rotate(-2deg)}75%{transform:rotate(2deg)}}
`;

  const CSS_DRAWN = `
/* ---- locks drawn as SVG ---- part that turns (--slv-k: 0 locked, 1 unlocked), light in the maker's colour (--slv-l) */
.slv{--slv-k:.5;--slv-l:transparent;--slv-o:1;--slv-lift:0deg}
.locked .slv{--slv-k:0}.locking .slv{--slv-k:.3}.unlocking .slv{--slv-k:.7}.unlocked .slv{--slv-k:1}.opening .slv{--slv-k:1.25}.open .slv{--slv-k:1.5}
.slv-turn{transform:rotate(calc(var(--slv-a) + var(--slv-k)*var(--slv-b)));transition:transform 1.2s cubic-bezier(.45,0,.25,1)}
.locking .slv-turn{animation:slvlock 1.8s cubic-bezier(.45,0,.25,1) infinite}.unlocking .slv-turn{animation:slvunlock 1.8s cubic-bezier(.45,0,.25,1) infinite}.opening .slv-turn{animation:slvopen 1.8s cubic-bezier(.45,0,.25,1) infinite}
/* Show motor activity on the status icon, including locks without a visible thumb turn. */
@media (prefers-reduced-motion:no-preference){
  ha-card:is(.locking,.unlocking,.opening):not(.noanim) .slv-stage .sl-padbg{
    stroke:var(--sl-c);stroke-width:1.6;stroke-dasharray:10 7;animation:slspin 1.35s linear infinite
  }
  ha-card.unlocked:not(.noanim) .slv-stage .sl-padg{animation:slv-released .32s ease-out}
}
@keyframes slv-released{from{opacity:.45}to{opacity:1}}
.slv-led{fill:var(--slv-l);opacity:var(--slv-o);transition:opacity .4s,fill .4s}.slv-glow{opacity:.35}
/* red locks and jams, green unlocks (Yale, August, Tedee); bright while it moves; August and Yale: faint afterwards */
.slv.rg{--slv-o:.6}.locked .slv.rg,.locking .slv.rg,.jammed .slv.rg{--slv-l:#f5352c}.unlocked .slv.rg,.unlocking .slv.rg,.open .slv.rg,.opening .slv.rg{--slv-l:#2fce54}
.slv.rg .slv-glow{opacity:0}.locking .slv.rg,.unlocking .slv.rg,.opening .slv.rg,.jammed .slv.rg{--slv-o:1}
.locking .slv.rg .slv-glow,.unlocking .slv.rg .slv-glow,.opening .slv.rg .slv-glow,.jammed .slv.rg .slv-glow{opacity:.4}
/* Tedee: the light is off at rest, and shows a low battery in red */
.locked .slv.off,.unlocked .slv.off,.open .slv.off{--slv-l:transparent}.locked.lowbat .slv.td,.unlocked.lowbat .slv.td,.open.lowbat .slv.td{--slv-l:#f5352c}
.locked .slv.cx,.unlocked .slv.cx,.open .slv.cx{--slv-o:.85}
/* sal: the lever only opens, it does not lock (Salto, Aqara U300, eufy C33); low: a long lever that turns less, to stay in the picture; na: a side without a moving part. Both have no arrow */
.locking .slv.sal{--slv-lift:0deg}.open .slv.sal{--slv-lift:33deg}.open .slv.low{--slv-lift:20deg}.locking .slv.sal .slv-lever{animation:none}.opening .slv.sal .slv-lever{animation-name:slvpull}
.slv.sal{--slv-end:33deg}.slv.low{--slv-end:20deg}.slv.sal~.slv-arr,.slv.na~.slv-arr{display:none}
@keyframes slvpull{from{transform:none}70%,to{transform:rotate(var(--slv-end))}}
/* SwitchBot: green once locked or unlocked, red for a jam or a low battery */
.locked .slv.sb,.unlocked .slv.sb,.open .slv.sb{--slv-l:#2fce54}.locked.lowbat .slv.sb,.unlocked.lowbat .slv.sb,.open.lowbat .slv.sb,.jammed .slv.sb{--slv-l:#f5352c}
.slv-ringled{fill:none;stroke:var(--slv-l);transition:stroke .4s}
.locked .slv.sbu,.unlocked .slv.sbu,.open .slv.sbu,.locking .slv.sbu,.unlocking .slv.sbu,.opening .slv.sbu{--slv-l:#fff}.locked.lowbat .slv.sbu,.unlocked.lowbat .slv.sbu,.open.lowbat .slv.sbu,.jammed .slv.sbu{--slv-l:#f5352c}
.locking .slv-ringled,.unlocking .slv-ringled,.opening .slv-ringled{animation:slblink 1.2s ease-in-out infinite}
.jammed .slv-led,.jammed .slv-ringled{animation:slblink .5s infinite}
/* Schlage: keys lit while it moves, blue tick, red cross for a jam, red battery */
.slv-key,.slv-ok,.slv-no,.slv-low{opacity:0;transition:opacity .3s}.slv-kw text,.slv-kw path{fill:none;stroke:#fff;stroke-width:.7}
.slv-ok{fill:none;stroke:#1a9be6;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}.slv-no{fill:none;stroke:#f0322b;stroke-width:1.3;stroke-linecap:round}.slv-low{fill:#f0322b;fill-rule:evenodd}
.locking .slv-key,.unlocking .slv-key,.opening .slv-key{opacity:1}.unlocked .slv-ok,.unlocking .slv-ok,.open .slv-ok,.opening .slv-ok,.jammed .slv-no,.lowbat .slv-low{opacity:1}
.unlocking .slv-ok,.opening .slv-ok,.jammed .slv-no{animation:slblink .8s infinite}
/* Yale Keyless Connected: digits bright while it moves, blinking for a jam */
.jammed .slv-kc{opacity:1;animation:slblink .5s infinite}
/* Yale Conexis: the handle goes up to lock and down to open the door */
.slv-lever{transform:rotate(var(--slv-lift));transition:transform .8s cubic-bezier(.45,0,.25,1)}.locking .slv{--slv-lift:-16deg}.opening .slv{--slv-lift:14deg}.open .slv{--slv-lift:26deg}
.locking .slv-lever{animation:slvlift 1.8s ease-in-out infinite}.opening .slv-lever{animation:slvpress 1.8s ease-in-out infinite}
.slv-arr{opacity:0;fill:none;stroke:var(--sl-c);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:opacity .3s}.locking .slv-arr,.unlocking .slv-arr,.opening .slv-arr{opacity:1}
.locking .slv-up,.unlocking .slv-dn,.opening .slv-dn{opacity:0}
@keyframes slvlift{from,85%,to{transform:none}30%,55%{transform:rotate(-16deg)}}
@keyframes slvpress{from{transform:none}70%,to{transform:rotate(26deg)}}
@keyframes slvlock{from{transform:rotate(calc(var(--slv-a) + var(--slv-b)))}70%,to{transform:rotate(var(--slv-a))}}
@keyframes slvunlock{from{transform:rotate(var(--slv-a))}70%,to{transform:rotate(calc(var(--slv-a) + var(--slv-b)))}}
@keyframes slvopen{from{transform:rotate(calc(var(--slv-a) + var(--slv-b)))}70%,to{transform:rotate(calc(var(--slv-a) + 1.5*var(--slv-b)))}}
@media (prefers-reduced-motion:reduce){.slv-turn,.slv-lever,.slv *,.slv-stage *{animation:none!important;transition:none!important}}
`;

  // Photos détourées (coordonnées en pixels de la photo) et dessins ; chaque modèle donne la place de l'anneau LED
  // et du disque tournant (cx, cy, rx, ry) dans la scène 240 × 180.
  const PRO3 = 'data:image/webp;base64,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';
  const YALE = 'data:image/webp;base64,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';
  const PRO5 = 'data:image/webp;base64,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';
  const MODELS = {
    // Nuki Smart Lock 3.0 Pro : photo détourée, 192 × 300, posée à (72, 16) sur 96 × 150
    nuki_3_pro: {
      ring: [102.6, 51.5, 17.3, 17.7], disc: [103.5, 50.1, 30.3, 30.8], shadow: 120,
      art: `<image href="${PRO3}" x="72" y="16" width="96.1" height="150"/>`,
    },
    // Nuki Smart Lock Pro (5e génération) : photo détourée, 205 × 159, posée à (40, 24) à l'échelle 0,78
    nuki_pro_5: {
      ring: [92.8, 86.1, 26.8, 28.6], disc: [95.4, 86, 53.1, 59.3],
      art: `<image href="${PRO5}" x="40" y="24" width="160" height="124.1"/>`,
    },
    // Yale Linus : photo détourée, 188 × 409, posée à (86, 16) sur 69 × 150. Le disque du haut porte le levier (reflets, flèches de rotation),
    // l'anneau LED et les ondes partent du cercle du bas (logo Yale)
    yale_linus: {
      ring: [127.4, 134.1, 20.9, 21.3], disc: [127.1, 45.3, 21.3, 23.8], shadow: 120,
      art: `<image href="${YALE}" x="86" y="16" width="69" height="150"/>`,
    },
  };
  // décor commun : halo de l'état, ombre, ondes d'ouverture, cadenas, pictogrammes (porte, blocage, pile)
  const DEFS = `<radialGradient id="slaurag"><stop offset="0" class="sl-auras" stop-opacity=".55"/><stop offset=".6" class="sl-auras" stop-opacity=".12"/><stop offset="1" class="sl-auras" stop-opacity="0"/></radialGradient>
    <radialGradient id="slglint" cx="0" cy="0" r="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".7" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  const SIGNS = `      <g class="sl-doorpic" transform="translate(50 15)"><rect x="0" y="0" width="13" height="20" rx="1.5" fill="none" stroke="var(--sl-c)" stroke-width="1.8"/><path d="M0 0 L9 3 V23 L0 20Z" fill="var(--sl-c)"/></g>
      <g class="sl-padg"><circle class="sl-padbg" cx="28" cy="28" r="15"/>
        <path class="sl-shackle" d="M22 26 V21 A6 6 0 0 1 34 21 V26" fill="none" stroke="var(--sl-c)" stroke-width="2.6" stroke-linecap="round"/>
        <rect class="sl-pad" x="19.5" y="25" width="17" height="12" rx="2.5"/><circle cx="28" cy="30.5" r="1.8" fill="#fff"/></g>
      <g class="sl-warn"><path d="M212 18 L226 42 H198 Z" fill="#db4437"/><path d="M212 26 V34" stroke="#fff" stroke-width="2.4"/><circle cx="212" cy="38" r="1.4" fill="#fff"/></g>
      <g class="sl-bat"><rect x="14" y="152" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="36" y="155" width="3" height="6" fill="#ffa000"/><path d="M17 155 h4 v6 h-4z" fill="#ffa000"/></g>`;
  /* ---- locks drawn as SVG (no photo), seen straight from the front, sizes in proportion to the maker's data ----
   * The light of each lock follows what the maker documents or shows (CSS .slv.*); a lock without a light has none here. */
  // finishes: h highlight, a light, b body, c shade, d gap / dark edge, t lettering
  const FIN = {
    black: { h: '#6a6c70', a: '#3c3d40', b: '#2a2b2d', c: '#18191a', d: '#08090a', t: '#7f8286' },
    silver: { h: '#f4f5f6', a: '#d9dbdd', b: '#c2c4c7', c: '#96999d', d: '#5c5f63', t: '#6f7276' },
    white: { h: '#ffffff', a: '#fafafa', b: '#eeeeee', c: '#cfd1d3', d: '#8f9295', t: '#6d7074' },
    gray: { h: '#8d8a8b', a: '#575455', b: '#454243', c: '#2e2c2d', d: '#131213', t: '#2b2829' },
    chrome: { h: '#ffffff', a: '#f1f2f2', b: '#d3d5d7', c: '#8b8f94', d: '#3d4043', t: '#6f7276' },
    brass: { h: '#fff3c4', a: '#ecd48c', b: '#d6b45e', c: '#9b7626', d: '#4f390d', t: '#7a5c1c' },
    nickel: { h: '#dedad4', a: '#b9b4ad', b: '#9d9891', c: '#6f6b65', d: '#3a3734', t: '#57534e' },
  };
  FIN.steel = { h: '#eceded', a: '#c9cbcc', b: '#b1b3b5', c: '#85888b', d: '#3f4245', t: '#6f7276' };
  FIN.bronze = { h: '#8a7460', a: '#5f4d3f', b: '#4a3b30', c: '#2f251e', d: '#120d0a', t: '#8a7460' };
  FIN.champagne = { h: '#ece8dc', a: '#cbc6b8', b: '#b3ae9f', c: '#87826f', d: '#3f3c33', t: '#69655a' }; // nickel as eufy sells it
  const FONT = `font-family="'Helvetica Neue',Arial,sans-serif" text-rendering="geometricPrecision"`;
  const stops = (l) => l.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('');
  const lin = (id, l, v = 'x1="0" y1="0" x2="1" y2="0"') => `<linearGradient id="slv-${id}" ${v}>${stops(l)}</linearGradient>`;
  const rad = (id, l, v = '') => `<radialGradient id="slv-${id}" ${v}>${stops(l)}</radialGradient>`;
  const DOWN = 'x1="0" y1="0" x2="0" y2="1"', DIAG = 'x1="0" y1="0" x2="1" y2="1"';
  const at = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
  const turn = (s) => `<g class="slv-turn">${s}</g>`;
  // light: a soft glow under the lit part, both take the colour of the state
  const led = (shape, glow) => `<g class="slv-led"><g class="slv-glow">${glow}</g>${shape}</g>`;
  const rrect = (x, y, w, h, r, more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${more}/>`;

  // Yale Linus L2: 51.7 x 146.2 mm. Knob in the round top, recessed cover, ring with the Yale name. No light on the lock.
  const linusL2 = (f) => `${lin('b', [[0, f.c], [.06, f.a], [.5, f.b], [.94, f.a], [1, f.c]])}${lin('p', [[0, f.c], [.1, f.b], [.55, f.a], [.92, f.b], [1, f.h]])}
    ${lin('ps', [[0, f.d, .55], [.14, f.d, .1], [.8, f.h, 0], [1, f.h, .35]], DOWN)}${rad('k', [[0, f.a], [.7, f.b], [1, f.c]], 'cx=".4" cy=".35" r=".75"')}
    ${lin('g', [[0, f.h], [.07, f.a], [.2, f.c], [.34, f.b], [.72, f.a], [.88, f.h], [.95, f.c], [1, f.d]])}${lin('s1', [[0, f.b], [.6, f.b], [1, f.d]])}${lin('s2', [[0, f.d], [.4, f.c], [1, f.a]])}
    <clipPath id="slv-kc"><circle r="22.6"/></clipPath></defs>
    ${rrect(93.1, 14, 53.8, 152, 26.9, `fill="url(#slv-b)" stroke="${f.d}" stroke-width=".7"`)}
    <path d="M95.9 56.6 H97 C100.5 56.6 102 58.6 104.4 60.4 A26.4 26.4 0 0 0 135.6 60.4 C138 58.6 139.5 56.6 143 56.6 H144.1 V139.2 A24.1 24.1 0 0 1 95.9 139.2Z" fill="url(#slv-p)"/>
    <path d="M95.9 56.6 H97 C100.5 56.6 102 58.6 104.4 60.4 A26.4 26.4 0 0 0 135.6 60.4 C138 58.6 139.5 56.6 143 56.6 H144.1 V139.2 A24.1 24.1 0 0 1 95.9 139.2Z" fill="url(#slv-ps)" stroke="${f.d}" stroke-opacity=".45" stroke-width=".5"/>
    <path d="M93.4 56.1 H97.4 C100.6 56.1 102.4 58.2 104.8 59.9 M146.6 56.1 H142.6 C139.4 56.1 137.6 58.2 135.2 59.9" fill="none" stroke="${f.d}" stroke-width=".7"/>
    <path d="M94.6 57 V139 A25.4 25.4 0 0 0 145.4 139 V57" fill="none" stroke="${f.h}" stroke-opacity=".55" stroke-width=".6"/>
    <circle cx="120" cy="39.6" r="24.6" fill="${f.d}" fill-opacity=".6"/><circle cx="120" cy="39.6" r="23.7" fill="${f.b}" stroke="${f.d}" stroke-width=".6"/>
    ${at(120, 39.6, turn(`<circle r="22.8" fill="url(#slv-k)"/><g clip-path="url(#slv-kc)"><rect x="-19" y="-24" width="10" height="48" fill="url(#slv-s1)" opacity=".75"/><rect x="9" y="-24" width="10" height="48" fill="url(#slv-s2)" opacity=".75"/>
      <rect x="-9.4" y="-23.4" width="18.8" height="46.8" rx="3.6" fill="url(#slv-g)"/><path d="M-9 -19 V19 M9 -19 V19" stroke="${f.d}" stroke-opacity=".5" stroke-width=".5"/></g>`))}
    <circle cx="120" cy="139.8" r="9.9" fill="${f.b}" fill-opacity=".45" stroke="${f.d}" stroke-width="1.1" stroke-opacity=".85"/><circle cx="120" cy="139.8" r="9" fill="none" stroke="${f.h}" stroke-opacity=".35" stroke-width=".4"/>
    <text x="120" y="142.5" text-anchor="middle" ${FONT} font-size="6" font-weight="700" fill="${f.d}" fill-opacity=".8">Yale</text><text x="120.25" y="142.75" text-anchor="middle" aria-hidden="true" ${FONT} font-size="6" font-weight="700" fill="${f.h}" fill-opacity=".28">Yale</text>`;

  // Yale Conexis L1 / L2: outside plate 270 x 35 mm with a lever of 120 mm, inside plate 368 mm. Drawn in units of the outside plate (20.4 x 156)
  const conexis = (f, side) => {
    const shine = f === FIN.chrome || f === FIN.brass, W = 20.4;
    const plate = (y0, y1, fill, more = '') => `<path d="M0 ${y0 + 4} Q0 ${y0 + 2.6} 1.6 ${y0 + 1.9} Q10.2 ${y0 - 1.9} 18.8 ${y0 + 1.9} Q20.4 ${y0 + 2.6} 20.4 ${y0 + 4} V${y1 - 4} Q20.4 ${y1 - 2.6} 18.8 ${y1 - 1.9} Q10.2 ${y1 + 1.9} 1.6 ${y1 - 1.9} Q0 ${y1 - 2.6} 0 ${y1 - 4}Z" fill="${fill}" ${more}/>`;
    // black cover at the top with the Yale badge and the light
    const cap = (h) => `<path d="M.7 4.2 Q.7 3 2 2.4 Q10.2 -1 18.4 2.4 Q19.7 3 19.7 4.2 V${h - 2.6} Q19.7 ${h - 1.5} 18.6 ${h - 1.1} Q10.2 ${h + 1.1} 1.8 ${h - 1.1} Q.7 ${h - 1.5} .7 ${h - 2.6}Z" fill="url(#slv-cap)" stroke="#000" stroke-width=".4"/>
      <circle cx="10.2" cy="9.4" r="4" fill="url(#slv-bd)"/><text transform="translate(10.2 10.25) scale(.235)" text-anchor="middle" ${FONT} font-size="10" font-weight="700" fill="#2b2c2f">Yale</text>
      <circle cx="10.2" cy="${h - 5.6}" r="1.6" fill="#08090a"/>${led(`<circle cx="10.2" cy="${h - 5.6}" r="1.6"/>`, `<circle cx="10.2" cy="${h - 5.6}" r="4.8"/>`)}`;
    // round base and straight lever with a rounded end; they turn together around the base
    const lever = `<ellipse cx="-1.4" cy="1.8" rx="7.6" ry="7.4" fill="#000" fill-opacity=".28"/><g class="slv-lever"><path d="M2 -7.2 H-1 A7.2 7.2 0 0 0 -1 7.2 H2Z" fill="url(#slv-bs)" stroke="${f.d}" stroke-opacity=".7" stroke-width=".4"/>
      <path d="M1.4 -7.1 H60.4 Q67.4 -7.1 67.4 -.6 V1 Q67.4 7.3 60.4 7.3 H1.4 Q-1.8 7.3 -1.8 3.8 V-3.4 Q-1.8 -7.1 1.4 -7.1Z" fill="url(#slv-lv)" stroke="${f.d}" stroke-width=".45"/>
      <path d="M46 -7 H60.4 Q67.2 -7 67.2 -.6 V1 Q67.2 7.1 60.4 7.1 H46Z" fill="url(#slv-le)"/><path d="M1.6 -5.6 Q-.5 -5.4 -.5 -3 V3.4 Q-.5 5.7 1.6 5.9" fill="none" stroke="${f.d}" stroke-opacity="${shine ? .85 : .35}" stroke-width="${shine ? 1 : .8}" stroke-linecap="round"/>
      ${shine ? `<path d="M1.4 -6.2 H20 L34 -5.6 H1.8Z M1.6 6.7 H36 L22 6 H1.8Z" fill="${f.d}" fill-opacity=".75"/>` : ""}<path d="M3 -5.2 H60 Q65 -5.2 65.4 -.8" fill="none" stroke="${f.h}" stroke-opacity=".8" stroke-width=".8" stroke-linecap="round"/></g>`;
    const outside = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M5.6 156 h2.6 v1.6 h-2.6z M12.2 156 h2.6 v1.6 h-2.6z" fill="${f.c}" stroke="${f.d}" stroke-width=".3"/>${plate(0, 156, "url(#slv-pl)", `stroke="${f.d}" stroke-width=".5"`)}${plate(0, 156, "url(#slv-ps)")}
      ${cap(38.4)}<path d="M1.4 40 Q10.2 42.2 19 40" fill="none" stroke="${f.h}" stroke-opacity=".8" stroke-width=".6"/>${at(10.2, 66, lever)}</g>`;
    // inside: 368 mm on the same scale is 212.6 units high
    const inside = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${plate(0, 212.6, "url(#slv-pl)", `stroke="${f.d}" stroke-width=".5"`)}
      <path d="M4.4 76 H16 C16 88 13.8 92 13.8 100 V108 H6.6 V100 C6.6 92 4.4 88 4.4 76Z" fill="url(#slv-rc)" stroke="${f.d}" stroke-opacity=".4" stroke-width=".4"/>
      <path d="M.7 138.4 Q10.2 131.6 19.7 138.4 V208.4 Q19.7 209.8 18.4 210.4 Q10.2 213.8 2 210.4 Q.7 209.8 .7 208.4Z" fill="url(#slv-cap)" stroke="#000" stroke-width=".4"/><path d="M6.6 141.4 h7.2 M6.6 143.6 h7.2" stroke="#000" stroke-opacity=".8" stroke-width=".9"/><path d="M1.6 138.2 Q10.2 132.6 18.8 138.2" fill="none" stroke="#6d7074" stroke-width=".5" stroke-opacity=".8"/>
      <circle cx="10.6" cy="122.4" r="8.8" fill="#000" fill-opacity=".25"/>${at(10.2, 121.4, turn(`<circle r="8.4" fill="url(#slv-th)" stroke="${f.d}" stroke-width=".6"/><circle r="6.9" fill="none" stroke="${f.d}" stroke-opacity=".3" stroke-width=".5"/>${rrect(-2, -7.6, 4, 15.2, 2, `fill="url(#slv-tb)" stroke="${f.d}" stroke-width=".5"`)}<circle cy="-5.4" r=".9" fill="${f.d}"/>`))}
      ${cap(46.2)}<path d="M1.4 47.8 Q10.2 50 19 47.8" fill="none" stroke="${f.h}" stroke-opacity=".8" stroke-width=".6"/>${at(10.2, 68, `<g transform="scale(-1 1)">${lever}</g>`)}</g>`;
    return `${lin("pl", shine ? [[0, f.d], [.03, f.a], [.09, f.h], [.13, f.c], [.17, f.a], [.5, f.a], [.8, f.b], [.88, f.h], [.93, f.a], [.96, f.c], [1, f.d]] : [[0, f.c], [.05, f.h], [.14, f.a], [.6, f.b], [.9, f.a], [.95, f.h], [1, f.c]])}
    ${lin("ps", [[0, f.d, 0], [.36, f.d, 0], [.47, f.d, .16], [.56, f.d, 0], [.8, f.h, .22], [1, f.d, .14]], DOWN)}${lin("lv", shine ? [[0, f.d], [.07, f.h], [.16, f.a], [.6, f.a], [.84, f.b], [.94, f.h], [1, f.d]] : [[0, f.b], [.12, f.h], [.32, f.a], [.75, f.b], [1, f.c]], DOWN)}
    ${lin("le", [[0, f.c, 0], [.55, f.c, .1], [.85, f.c, .5], [1, f.h, .25]])}${lin("bs", [[0, f.c], [.3, f.b], [.7, f.a], [1, f.d]])}${lin("rc", [[0, f.d, .55], [.35, f.c, .5], [1, f.h, .35]], DOWN)}${lin("tb", [[0, f.h], [.5, f.a], [1, f.c]])}
    ${lin("cap", [[0, "#1b1c1e"], [.07, "#55575b"], [.16, "#333438"], [.55, "#2a2b2e"], [.9, "#232427"], [.95, "#3c3e42"], [1, "#121315"]])}${rad("bd", [[0, "#b4b6b9"], [1, "#8c8f93"]])}${rad("th", [[0, f.h], [.5, f.a], [1, f.c]], 'cx=".38" cy=".32" r=".8"')}</defs>
    ${side === "inside" ? inside(140, 9, .738) : side === "both" ? inside(102 - 6, 9, .738) + outside(131, 9, .738) : outside(81.2, 9, 1)}`;
  };

  // Yale Keyless Connected: front 64 x 153 mm. Black touch keypad with card reader, large round turn below with a wide grip
  const keyless = (f) => {
    const shine = f === FIN.chrome || f === FIN.brass, dk = f === FIN.black, rows = ['123', '456', '789', '*0#'], cols = [103.6, 120, 136.4];
    const keys = (fill) => rows.map((l, y) => [...l].map((n, x) => `<text x="${cols[x]}" y="${(n === '*' ? 52.6 : 49.8) + y * 12.5}" text-anchor="middle" ${FONT} font-size="${n === '*' ? 9 : 6.8}" fill="${fill}">${n}</text>`).join('')).join('') + `<rect x="116.4" y="63.5" width="7.2" height="4.2" rx=".7" fill="none" stroke="${fill}" stroke-width=".5"/><path d="M117.6 65 h4.8 M117.6 66.2 h3" stroke="${fill}" stroke-width=".5"/>`;
    return `${lin('o', shine ? [[0, f.d], [.04, f.b], [.09, f.h], [.13, f.b], [.18, f.a], [.8, f.a], [.88, f.h], [.93, f.c], [.97, f.b], [1, f.d]] : [[0, f.d], [.05, f.b], [.1, f.h], [.18, f.a], [.6, f.b], [.9, f.a], [.95, f.h], [1, f.d]])}${lin('os', [[0, f.d, .6], [.05, f.h, .5], [.1, f.d, shine ? .55 : .25], [.16, f.d, 0], [.86, f.d, 0], [.95, f.d, shine ? .45 : .25], [1, f.h, .3]], DOWN)}
    ${lin('kp', [[0, '#1d1f24'], [.4, '#0c0d10'], [1, '#050507']], DIAG)}${rad('bd', [[0, '#c4c6c9'], [1, '#9a9da1']])}${lin('r1', shine ? [[0, f.h], [.2, f.d], [.34, f.a], [.55, f.h], [.72, f.c], [.86, f.h], [1, f.d]] : [[0, f.h], [.4, f.b], [1, f.d]], DIAG)}
    ${lin('r2', shine ? [[0, f.c], [.14, f.h], [.24, f.d], [.3, f.a], [.7, f.a], [.76, f.d], [.86, f.h], [1, f.c]] : [[0, f.c], [.2, f.h], [.45, f.b], [.8, f.a], [1, f.c]])}${lin('gp', [[0, f.d], [.08, f.h], [.2, f.a], [.7, f.b], [.92, f.c], [1, f.d]])}${lin('ge', [[0, f.h, .7], [.2, f.h, 0], [.75, f.d, 0], [1, f.d, .4]], DOWN)}<clipPath id="slv-kk"><circle r="22.2"/></clipPath></defs>
    ${rrect(87.6, 11, 64.8, 153, 18.4, 'fill="#0d0e10"')}${rrect(89, 12.6, 62, 150.6, 17.4, `fill="url(#slv-o)" stroke="${f.d}" stroke-width=".5"`)}${rrect(89, 12.6, 62, 150.6, 17.4, 'fill="url(#slv-os)"')}
    ${rrect(94.2, 24, 51.6, 77.8, 13, `fill="${f.d}" fill-opacity=".55"`)}${rrect(94.6, 24.4, 50.8, 77, 12.6, `fill="none" stroke="${f.h}" stroke-opacity="${dk ? .45 : .9}" stroke-width=".9"`)}${rrect(95.6, 25.6, 48.8, 74.6, 11.8, 'fill="url(#slv-kp)" stroke="#000" stroke-width=".5"')}
    <path d="M97 60 V37 Q97 27 107 27 H122 Q104 34 97 60Z" fill="#fff" fill-opacity=".05"/><circle cx="120" cy="35.6" r="6" fill="url(#slv-bd)"/><text transform="translate(120 36.95) scale(.38)" text-anchor="middle" ${FONT} font-size="10" font-weight="700" fill="#17181a">Yale</text>
    ${keys('#8790de')}<g class="slv-key slv-kc">${keys('#dfe4ff')}</g>
    <path d="M93.6 122 Q99 106 120 105.2 Q141 106 146.4 122" fill="none" stroke="${f.h}" stroke-opacity="${dk ? .4 : .85}" stroke-width="1.5"/><path d="M94.4 124.4 Q100 108.2 120 107.4 Q140 108.2 145.6 124.4" fill="none" stroke="${f.d}" stroke-opacity=".45" stroke-width="1.1"/>
    <circle cx="121" cy="132.4" r="25.6" fill="#000" fill-opacity=".28"/>${at(120, 130.4, `<circle r="24.8" fill="url(#slv-r1)" stroke="${f.d}" stroke-width=".6"/><circle r="22.6" fill="${f.d}"/>${turn(`<circle r="22.2" fill="url(#slv-r2)"/><g clip-path="url(#slv-kk)"><path d="M-8.6 -23 Q-12.4 0 -8.6 23 H-13.6 Q-17 0 -13.6 -23Z M8.6 -23 Q12.4 0 8.6 23 H13.6 Q17 0 13.6 -23Z" fill="${f.d}" fill-opacity="${shine ? .3 : .22}"/>
      <path d="M-6.8 -19.6 Q0 -21.4 6.8 -19.6 Q10.6 0 7.4 19.4 Q0 22.2 -7.4 19.4 Q-10.6 0 -6.8 -19.6Z" fill="url(#slv-gp)" stroke="${f.d}" stroke-width=".6"/><path d="M-6.8 -19.6 Q0 -21.4 6.8 -19.6 Q10.6 0 7.4 19.4 Q0 22.2 -7.4 19.4 Q-10.6 0 -6.8 -19.6Z" fill="url(#slv-ge)"/></g>`)}`)}`;
  };

  // August Wi-Fi Smart Lock, 4th generation: diameter 72 mm. The grip with its peak turns, the face keeps its lit badge
  const augustWifi = (f0) => {
    // the silver of this lock is a blue-grey, its black a deep matt one
    const f = f0 === FIN.silver ? { h: '#c3c7cf', a: '#8d929c', b: '#7b808a', c: '#5a5f68', d: '#33363c' } : { h: '#5d5f63', a: '#2a2b2d', b: '#1e1f21', c: '#121314', d: '#040405' };
    const R = 65.6, n = 40, pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`, rad1 = Math.PI / 180;
    // fluted edge from one side of the peak to the other
    const edge = Array.from({ length: n + 1 }, (_, i) => { const a = (-64 + i * 308 / n) * rad1, m = (-64 + (i - .5) * 308 / n) * rad1; return i ? `Q${pt(R + .9, m)} ${pt(R, a)}` : `M${pt(R, a)}`; }).join(' ');
    return `${lin('o', [[0, f.d], [.12, f.c], [.5, f.b], [.85, f.c], [1, f.d]], DIAG)}${lin('f', [[0, f.c], [.16, f.b], [.6, f.a], [.88, f.h], [.97, f.b], [1, f.c]], 'x1="0" y1=".7" x2="1" y2=".3"')}
    ${rad('fs', [[0, f.d, 0], [.86, f.d, 0], [1, f.d, .5]], 'cx=".5" cy=".5" r=".5"')}</defs>
    ${at(120, 95, `${turn(`<path d="${edge} C-22 -63 -13 -71.6 -6 -72.4 Q0 -73.4 6 -72.4 C13 -71.6 22 -63 ${pt(R, -64 * rad1)}Z" fill="${f.c}" stroke="${f.d}" stroke-width=".6"/><path d="M-20 -63.4 C-12 -69 -8 -71 0 -71.2 C8 -71 12 -69 20 -63.4 A66 66 0 0 0 -20 -63.4Z" fill="${f.a}"/>`)}
      <circle r="63.8" fill="${f.d}"/><circle r="62.8" fill="url(#slv-f)"/><circle r="62.8" fill="url(#slv-fs)"/><path d="M8 -61.6 A62 62 0 0 1 58 22" fill="none" stroke="${f.h}" stroke-opacity=".7" stroke-width="1.1" stroke-linecap="round"/>
      <circle cy="42.6" r="9.4" fill="${f.d}" fill-opacity=".45"/><circle cy="42.6" r="8.8" fill="#d6d6d2"/>${led('<circle cy="42.6" r="8.8"/>', '<circle cy="42.6" r="15"/>')}`)}`;
  };
  // August Smart Lock Pro, 3rd generation: 3.4 in. Bevelled metal rim with a small tab, eight lights in a circle
  const augustPro = (f) => {
    const rim = f === FIN.gray ? { h: '#a7a5a8', a: '#6b686b', c: '#3a3739', d: '#161516' } : { h: '#ffffff', a: '#c9ccd0', c: '#7c8085', d: '#45484c' };
    const dots = (r) => Array.from({ length: 8 }, (_, i) => `<circle cx="${(13.8 * Math.sin(i * Math.PI / 4)).toFixed(2)}" cy="${(-13.8 * Math.cos(i * Math.PI / 4)).toFixed(2)}" r="${r}"/>`).join('');
    return `${lin('r', [[0, rim.a], [.2, rim.h], [.42, rim.c], [.6, rim.a], [.78, rim.c], [.92, rim.h], [1, rim.c]], DIAG)}${lin('f', [[0, f.a], [.35, f.a], [.75, f.b], [1, f.c]], DIAG)}
    <pattern id="slv-n" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><path d="M.4 .5h.5M1.7 1.2h.4M.9 2h.5M2.2 2.3h.3" stroke="${f.h}" stroke-width=".3" stroke-opacity=".5"/><path d="M1.2 .3h.4M.2 1.5h.5M1.8 1.9h.4" stroke="${f.d}" stroke-width=".3" stroke-opacity=".28"/></pattern></defs>
    ${at(120, 93, `${turn(`<path d="M-6.6 -72.4 L-4.8 -76.6 Q-4.4 -77.6 -3 -77.6 H3 Q4.4 -77.6 4.8 -76.6 L6.6 -72.4Z" fill="${rim.a}" stroke="${rim.d}" stroke-width=".5"/><circle r="73.6" fill="url(#slv-r)" stroke="${rim.d}" stroke-width=".7"/><circle r="70.4" fill="none" stroke="${rim.h}" stroke-opacity=".35" stroke-width=".6"/>`)}
      <circle r="67" fill="${rim.d}"/><circle r="66" fill="url(#slv-f)"/><circle r="66" fill="url(#slv-n)"/><path d="M-61.5 -22 A65.3 65.3 0 0 1 40 -51.6" fill="none" stroke="${f.h}" stroke-opacity=".6" stroke-width=".9" stroke-linecap="round"/>
      <g fill="${f.d}" fill-opacity=".22">${dots(2.7)}</g>${led(dots(2.7), dots(5))}
      <circle cy="48.2" r="9.6" fill="${f.d}" fill-opacity=".2"/><path d="M-9.6 48.2 A9.6 9.6 0 0 1 9.6 48.2" fill="none" stroke="${f.d}" stroke-opacity=".5" stroke-width=".6"/><path d="M-9.6 48.2 A9.6 9.6 0 0 0 9.6 48.2" fill="none" stroke="${f.h}" stroke-opacity=".5" stroke-width=".6"/>`)}`;
  };

  // Tedee GO (57 mm) and PRO (45 mm), drawn to the same scale: the whole knob turns, name and light with it
  const tedee = (R, w) => (f) => {
    const dark = f === FIN.black, rim = dark ? { h: '#77797c', a: '#4a4b4d', c: '#1d1e1f', d: '#050506' } : { h: '#ffffff', a: '#c3c5c7', c: '#85888b', d: '#5a5d60' };
    const face = dark ? ['#3a3b3d', '#262729', '#1b1c1d'] : ['#ffffff', '#f6f6f6', '#dfe1e2'], fs = R * .235, r = R - 4.4;
    return `${lin('r', [[0, rim.h], [.3, rim.a], [.62, rim.c], [.85, rim.a], [1, rim.c]], DIAG)}${lin('f', [[0, face[0]], [.5, face[1]], [1, face[2]]], DIAG)}<clipPath id="slv-tc"><circle r="${R - 1}"/></clipPath></defs>
    ${at(120, 92, `<circle r="${R}" fill="url(#slv-r)" stroke="${rim.d}" stroke-width=".6"/><circle r="${r + .7}" fill="${rim.d}" fill-opacity=".55"/><circle r="${r}" fill="url(#slv-f)"/><path d="M${-r * .9} ${-r * .36} A${r * .97} ${r * .97} 0 0 1 ${r * .3} ${-r * .92}" fill="none" stroke="${rim.h}" stroke-opacity="${dark ? .45 : 0}" stroke-width=".9" stroke-linecap="round"/>
      ${turn(`<text x="${R * .8 - w - 2}" y="${fs * .34}" text-anchor="end" ${FONT} font-size="${fs}" font-weight="700" fill="${dark ? '#77797c' : '#55585b'}">tedee</text>
        <g clip-path="url(#slv-tc)"><rect x="${R * .82 - w}" y="${-R * .055}" width="${R}" height="${R * .11}" rx="${R * .055}" fill="${dark ? '#66686b' : '#a9acaf'}"/>${led(rrect(R * .82 - w, -R * .055, R, R * .11, R * .055, ''), rrect(R * .82 - w - 3, -R * .11, R, R * .22, R * .11, ''))}</g>`)}`)}`;
  };

  // Schlage Encode and Encode Plus, Camelot trim: the inside with its thumb turn on the left, the touchscreen outside on the right
  const schlage = (plus) => (f) => {
    const cam = (x, y, w, h, k = 0) => { const s = 8 - k, e = 5 - k * .3; return `M${x} ${y + s + e} H${x + 8} Q${x + 13} ${y + s + e - .6} ${x + 15.5} ${y + s} Q${x + w / 2} ${y - 8 + k} ${x + w - 15.5} ${y + s} Q${x + w - 13} ${y + s + e - .6} ${x + w - 8} ${y + s + e} H${x + w} V${y + h - s - e} H${x + w - 8} Q${x + w - 13} ${y + h - s - e + .6} ${x + w - 15.5} ${y + h - s} Q${x + w / 2} ${y + h + 8 - k} ${x + 15.5} ${y + h - s} Q${x + 13} ${y + h - s - e + .6} ${x + 8} ${y + h - s - e} H${x}Z`; };
    const scr = plus ? { a: '#2c2e31', b: '#141517', k: '#777b80', n: '#5c6064' } : { a: '#d6d2c6', b: '#b9b5a8', k: '#8d897d', n: '#8d897d' };
    const sx = 130, col = [142.6, 156, 169.4], row = [68.6, 78, 87.4, 97];
    const num = (n, x, y) => `<text x="${x}" y="${y + 2.5}" text-anchor="middle" ${FONT} font-size="7" fill="none" stroke="${scr.k}" stroke-width=".55">${n}</text>`;
    const house = `M${col[0] - 4.4} ${row[3] - 1} L${col[0]} ${row[3] - 4.6} L${col[0] + 4.4} ${row[3] - 1} V${row[3] + 4} H${col[0] - 4.4}Z`, lock = `M${col[2] - 4.4} ${row[3] - .8} H${col[2] + 4.4} V${row[3] + 4} H${col[2] - 4.4}Z M${col[2] - 2.8} ${row[3] - .8} V${row[3] - 2.2} A2.8 2.8 0 0 1 ${col[2] + 2.8} ${row[3] - 2.2} V${row[3] - .8}`;
    return `${lin('i', [[0, f.c], [.05, f.h], [.16, f.b], [.55, f.a], [.9, f.b], [.96, f.h], [1, f.c]])}${lin('cv', [[0, '#050505'], [.08, '#3f4144'], [.24, '#17181a'], [.6, '#2b2d2f'], [.86, '#121315'], [1, '#050505']])}
    ${lin('e', [[0, f.a], [.4, f.b], [1, f.c]], DOWN)}${lin('eb', [[0, f.h], [.5, f.a], [1, f.c]], DIAG)}${lin('sc', [[0, scr.a], [1, scr.b]], DIAG)}${lin('tt', [[0, f.c], [.18, f.h], [.45, f.a], [.8, f.b], [1, f.d]])}<clipPath id="slv-in"><path d="${cam(46, 44, 66, 120)}"/></clipPath></defs>
    <path d="${cam(46, 44, 66, 120)}" fill="url(#slv-i)" stroke="${f.d}" stroke-width=".7"/><g clip-path="url(#slv-in)"><path d="M44 36 H114 V120 Q79 127.6 44 120Z" fill="url(#slv-cv)"/><path d="M44 120.3 Q79 127.9 114 120.3" fill="none" stroke="#000" stroke-width=".8"/><path d="M44 121.2 Q79 128.8 114 121.2" fill="none" stroke="${f.h}" stroke-opacity=".6" stroke-width=".5"/></g>
    <path d="M62.5 50.6 Q79 38.6 95.5 50.6" fill="none" stroke="#6d7074" stroke-width=".8" stroke-opacity=".7"/>
    <circle cx="79" cy="129" r="9.6" fill="#000" fill-opacity=".22"/>
    ${at(79, 129, turn(`<path d="M-4.4 -22.4 Q-4 -24.6 0 -24.6 Q4 -24.6 4.4 -22.4 L7.8 10.4 Q8 13.6 0 13.6 Q-8 13.6 -7.8 10.4Z" fill="url(#slv-tt)" stroke="${f.d}" stroke-width=".7"/><path d="M-2.4 -21.6 L-4.4 10.6" stroke="${f.h}" stroke-opacity=".75" stroke-width=".8" stroke-linecap="round"/>`))}
    <path d="${cam(123, 49, 66, 110)}" fill="url(#slv-eb)" stroke="${f.d}" stroke-width=".7"/><path d="${cam(126.4, 52, 59.2, 104, 1.6)}" fill="url(#slv-e)" stroke="${f.c}" stroke-width=".6"/>
    <path d="M${sx} 65.4 H136.4 Q139.8 65 142 62.4 Q156 48.6 170 62.4 Q172.2 65 175.6 65.4 H182 V102.4 Q181.8 105.6 178.4 106 Q156 109.6 133.6 106 Q130.2 105.6 ${sx} 102.4Z" fill="url(#slv-sc)" stroke="${f.d}" stroke-width=".8"/>
    <path d="M130.6 109.6 Q156 114.6 181.4 109.6" fill="none" stroke="${f.h}" stroke-width="1.6" stroke-opacity=".75"/>
    <text x="156" y="63.3" text-anchor="middle" ${FONT} font-size="3" font-weight="700" fill="${scr.n}">SCHLAGE</text>
    ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => num(n, col[i % 3], row[Math.floor(i / 3)])).join('')}${num(0, col[1], row[3])}
    ${plus ? `<path d="M151.4 75.2 q-1.8 2.8 0 5.6 M149.4 74.2 q-2.6 3.8 0 7.6 M160.6 75.2 q1.8 2.8 0 5.6 M162.6 74.2 q2.6 3.8 0 7.6" fill="none" stroke="${scr.k}" stroke-width=".5"/>` : ''}
    <path d="${house}" fill="${plus ? 'none' : scr.k}" fill-opacity=".5" stroke="${scr.k}" stroke-width=".55"/><path d="${lock}" fill="${plus ? 'none' : scr.k}" fill-opacity=".5" stroke="${scr.k}" stroke-width=".55"/>
    <g class="slv-key"><g class="slv-kw">${[...'123456789'].map((n, i) => num(n, col[i % 3], row[Math.floor(i / 3)])).join('')}${num(0, col[1], row[3])}<path d="${house} ${lock}"/></g></g>
    <path class="slv-ok" d="M${col[0] - 2.2} ${row[3] + .8} l1.7 1.9 l2.9 -4"/><path class="slv-no" d="M${col[2] - 1.7} ${row[3] - .1} l3.4 3.4 m0 -3.4 l-3.4 3.4"/>
    <path class="slv-low" d="M152.8 55.6 h5.6 v2.6 h-5.6z m5.6 .8 h.8 v1 h-.8z m-4.8 0 v1 h1.2 v-1z"/>
    <circle cx="156" cy="130" r="8.6" fill="${f.c}" stroke="${f.d}" stroke-width=".7"/><circle cx="156" cy="130" r="6.9" fill="url(#slv-eb)" stroke="${f.c}" stroke-width=".5"/><path d="M155.1 126 h1.7 v3 l-.7 1 l1 1.2 v3.4 h-1.6 v-3 l-.9 -1.2z" fill="${f.d}"/>`;
  };

  // SwitchBot Lock: 111.6 x 59 mm, bar across a round thumb turn, small light in the middle
  const sbLock = (f) => `${lin('b', [[0, f.c], [.05, f.h], [.13, f.a], [.6, f.b], [.95, f.c], [1, f.d]])}${lin('bs', [[0, f.h, .4], [.3, f.h, 0], [1, f.d, .4]], DOWN)}${rad('w', [[0, f.d], [.8, f.c], [.94, f.c], [1, f.h]], 'cx=".5" cy=".5" r=".5"')}
    ${rad('k', [[0, f.a], [.75, f.b], [1, f.c]], 'cx=".4" cy=".3" r=".8"')}${lin('g', [[0, f.h], [.14, f.a], [.6, f.b], [.86, f.c], [1, f.d]])}</defs>
    ${rrect(80.5, 13, 79, 150, 8.6, `fill="url(#slv-b)" stroke="${f.d}" stroke-width=".7"`)}${rrect(80.5, 13, 79, 150, 8.6, 'fill="url(#slv-bs)"')}
    <path d="M83 21 Q83 15.6 89 15.4 H151 Q157 15.6 157 21" fill="none" stroke="${f.h}" stroke-opacity=".6" stroke-width=".7"/>
    <circle cx="120" cy="55.2" r="1.7" fill="${f.d}" fill-opacity=".7"/>${led('<circle cx="120" cy="55.2" r="2"/>', '<circle cx="120" cy="55.2" r="4.4"/>')}
    <circle cx="120" cy="123.6" r="33.4" fill="url(#slv-w)"/>
    ${at(120, 123.6, `<circle r="31" fill="url(#slv-k)" stroke="${f.d}" stroke-width=".8"/>${turn(`${rrect(-4.8, -29.6, 12, 60, 5, 'fill="#000" fill-opacity=".28"')}${rrect(-5.4, -29.8, 10.8, 59.6, 4.6, `fill="url(#slv-g)" stroke="${f.d}" stroke-width=".6"`)}`)}`)}`;
  // round knob with a milled edge and the orange mark (Lock Pro, Lock Ultra)
  const mill = (r, c) => `<circle r="${r}" fill="none" stroke="${c}" stroke-opacity=".8" stroke-width="2.2" stroke-dasharray=".7 ${(2 * Math.PI * r / 96 - .7).toFixed(4)}"/>`;
  // SwitchBot Lock Pro: 120 x 59 mm, battery cover at the top, large round knob
  const sbPro = (f) => `${lin('b', [[0, f.c], [.04, f.h], [.1, f.a], [.55, f.b], [.95, f.a], [1, f.c]])}${lin('bs', [[0, f.h, .5], [.4, f.h, 0], [1, f.d, .28]], DOWN)}${lin('r', [[0, f.h], [.4, f.b], [1, f.d]], DIAG)}${lin('k', f === FIN.silver ? [[0, '#84878b'], [.45, '#b3b6b9'], [.8, '#e4e6e8'], [1, '#c6c8cb']] : [[0, '#1b1c1d'], [.5, '#2b2c2e'], [1, '#3b3c3f']], DIAG)}</defs>
    ${rrect(82.2, 11, 75.6, 154, 11, `fill="url(#slv-b)" stroke="${f.d}" stroke-width=".7"`)}${rrect(85.4, 14.2, 69.2, 147.6, 8.4, `fill="url(#slv-bs)" stroke="${f.d}" stroke-opacity=".55" stroke-width=".6"`)}
    ${rrect(86.4, 15.2, 67.2, 145.6, 7.6, `fill="none" stroke="${f.h}" stroke-opacity=".4" stroke-width=".5"`)}<path d="M85.4 63.4 H154.6" stroke="${f.d}" stroke-width=".9"/><path d="M85.6 64.3 H154.4" stroke="${f.h}" stroke-opacity=".6" stroke-width=".5"/>
    <circle cx="120" cy="75.8" r="1.1" fill="${f.d}" fill-opacity=".6"/>${led('<circle cx="120" cy="75.8" r="1.8"/>', '<circle cx="120" cy="75.8" r="4.2"/>')}
    <circle cx="120.8" cy="127.4" r="30.6" fill="#000" fill-opacity=".22"/>
    ${at(120, 125.6, `<circle r="30" fill="url(#slv-r)" stroke="${f.d}" stroke-width=".6"/>${turn(mill(28.6, f.d))}<circle r="26.6" fill="${f.d}"/><circle r="25.8" fill="url(#slv-k)"/>${turn('<circle cy="-20.4" r="2.1" fill="#f39a2e"/>')}`)}`;
  // SwitchBot Lock Ultra: 122 x 62.6 mm, round at both ends, ring of light around the button in the knob
  const sbUltra = (f) => `${lin('b', [[0, f.c], [.04, f.h], [.12, f.a], [.55, f.b], [.94, f.a], [1, f.c]])}${lin('bs', [[0, f.h, .45], [.4, f.h, 0], [1, f.d, .4]], DOWN)}${rad('r', [[0, f.a], [.8, f.b], [1, f.c]], 'cx=".4" cy=".3" r=".8"')}${lin('k', [[0, f.a], [.6, f.b], [1, f.c]], DIAG)}</defs>
    ${rrect(80.6, 11, 78.8, 154, 39.4, `fill="url(#slv-b)" stroke="${f.d}" stroke-width=".7"`)}${rrect(83.4, 13.8, 73.2, 148.4, 36.6, `fill="url(#slv-bs)" stroke="${f.d}" stroke-opacity=".5" stroke-width=".6"`)}
    <path d="M85 60 V50.4 A35 35 0 0 1 120 15.4 A35 35 0 0 1 155 50.4" fill="none" stroke="${f.h}" stroke-opacity=".5" stroke-width=".8"/>
    <circle cx="121" cy="127.6" r="34.6" fill="#000" fill-opacity=".26"/>
    ${at(120, 125.6, `<circle r="34" fill="url(#slv-r)" stroke="${f.d}" stroke-width=".6"/>${turn(mill(32.4, f.d))}<circle r="28.4" fill="none" stroke="${f.d}" stroke-width="2.4"/><circle r="28.4" fill="none" stroke="#9a9da0" stroke-opacity=".55" stroke-width="1.3"/><circle r="27.2" fill="url(#slv-k)"/>
      <g class="slv-ringled"><circle class="slv-glow" r="28.4" stroke-width="6"/><circle r="28.4" stroke-width="1.7"/></g>${turn('<circle cy="-21.4" r="2" fill="#ee8a5a"/>')}`)}`;

  // shared by the locks with keys: rows of keys, drawn once dim and once lit (class slv-key)
  const keypad = (rows, xs, ys, size, dim, lit, extra = () => '') => {
    const all = (fill) => rows.map((l, y) => l.map((n, x) => (n ? `<text x="${xs[x]}" y="${(ys[y] + size * .36).toFixed(2)}" text-anchor="middle" ${FONT} font-size="${size}" fill="${fill}">${n}</text>` : '')).join('')).join('') + extra(fill);
    return `${all(dim)}<g class="slv-key slv-kc">${all(lit)}</g>`;
  };
  const N3 = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']];
  // small signs on keys, around 0 0
  const I = {
    lock: (c) => `<path d="M-1.4 -.5 V-1.5 A1.4 1.4 0 0 1 1.4 -1.5 V-.5" fill="none" stroke="${c}" stroke-width=".6"/><rect x="-2.1" y="-.5" width="4.2" height="3" rx=".5" fill="${c}"/>`,
    open: (c) => `<path d="M-1.9 -.5 V-1.7 A1.3 1.3 0 0 1 .7 -1.7" fill="none" stroke="${c}" stroke-width=".5"/><rect x="-1.6" y="-.5" width="4.2" height="3.2" rx=".5" fill="none" stroke="${c}" stroke-width=".5"/><circle cx=".5" cy="1.1" r=".45" fill="${c}"/>`,
    shield: (c) => `<path d="M0 -2.7 L2.3 -1.9 V.4 Q2.2 2 0 2.8 Q-2.2 2 -2.3 .4 V-1.9Z M-1.1 0 L-.2 .9 L1.3 -.9" fill="${c}" fill-opacity=".85" stroke="#0b0c0e" stroke-width=".45"/>`,
    del: (c) => `<path d="M-2.8 0 L-1.2 -1.9 H2.6 V1.9 H-1.2Z" fill="${c}" fill-opacity=".85"/><path d="M-.2 -.8 L1.4 .8 M1.4 -.8 L-.2 .8" stroke="#0b0c0e" stroke-width=".5"/>`,
    home: (c) => `<path d="M-2.4 0 L0 -2.3 L2.4 0 M-1.6 -.6 V2.2 H1.6 V-.6" fill="none" stroke="${c}" stroke-width=".55" stroke-linejoin="round"/>`,
    tick: (c) => `<path d="M-1.9 .1 L-.5 1.6 L2 -1.5" fill="none" stroke="${c}" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"/>`,
    back: (c) => `<path d="M1.1 -1.8 L-1.1 0 L1.1 1.8" fill="none" stroke="${c}" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/>`,
    wave: (c) => `<circle r=".8" fill="${c}"/><path d="M-1.7 -1.5 A2.3 2.3 0 0 0 -1.7 1.5 M1.7 -1.5 A2.3 2.3 0 0 1 1.7 1.5 M-3 -2.6 A4 4 0 0 0 -3 2.6 M3 -2.6 A4 4 0 0 1 3 2.6" fill="none" stroke="${c}" stroke-width=".65" stroke-linecap="round"/>`,
    // lines of a fingerprint in a circle of radius 5
    print: (c) => `<path d="M-3.6 1.6 A3.9 3.9 0 1 1 3.7 1.2 M-2.6 2.8 Q-3 .8 -2.5 -.4 A2.6 2.6 0 0 1 2.6 .1 Q2.7 1.8 2.2 3 M-1.3 3.6 Q-1.7 1.6 -1.3 .2 A1.35 1.35 0 0 1 1.3 .3 Q1.5 2.2 .8 3.9 M0 .2 V3.4" fill="none" stroke="${c}" stroke-width=".5" stroke-linecap="round"/>`,
  };

  // Salto XS4 Original+ (282 x 40 mm, round ends) and XS4 One (285 x 42 mm, square): black reader at the top, tubular lever on a round rose
  const salto = (one) => (f) => {
    const W = one ? 22.9 : 22, X = one ? 77.4 : 78, c = X + W / 2, Y = 10.5, ry = Y + (one ? 68 : 66.5), dk = f === FIN.black || f === FIN.bronze;
    const wave = at(c, Y + (one ? 19.5 : 24.6), I.wave('#d5d7d9'));
    const name = (y) => `<text transform="translate(${c} ${Y + y}) scale(.29)" text-anchor="middle" ${FONT} font-size="10" font-weight="700" fill="#e3e5e6">SALTO</text><path d="M${c - 2.4} ${Y + y + 5} h.01 M${c} ${Y + y + 5} h.01 M${c + 2.4} ${Y + y + 5} h.01" stroke="#000" stroke-width="1" stroke-linecap="round"/>`;
    const reader = one
      ? `<path d="M${X} ${Y + 39.2} V${Y + 3} A3 3 0 0 1 ${X + 3} ${Y} H${X + W - 3} A3 3 0 0 1 ${X + W} ${Y + 3} V${Y + 39.2}Z" fill="url(#slv-cp)" stroke="#000" stroke-width=".4"/><path d="M${X + 2.6} ${Y + 38.6} V${Y + 4.4} Q${X + 2.6} ${Y + 2.6} ${X + 4.4} ${Y + 2.6} H${X + W - 4.4} Q${X + W - 2.6} ${Y + 2.6} ${X + W - 2.6} ${Y + 4.4} V${Y + 38.6}" fill="#1d1e20" fill-opacity=".75" stroke="#55585c" stroke-opacity=".45" stroke-width=".35"/>
        <path d="M${X + .9} ${Y + 7.4} V${Y + 3.4} A2.5 2.5 0 0 1 ${X + 3.4} ${Y + .9} H${X + W - 3.4} A2.5 2.5 0 0 1 ${X + W - .9} ${Y + 3.4} V${Y + 7.4} H${X + W - 2.7} V${Y + 4.4} Q${X + W - 2.7} ${Y + 2.7} ${X + W - 4.4} ${Y + 2.7} H${X + 4.4} Q${X + 2.7} ${Y + 2.7} ${X + 2.7} ${Y + 4.4} V${Y + 7.4}Z" fill="#33363a"/>
        ${led(`<path d="M${X + .9} ${Y + 7.4} V${Y + 3.4} A2.5 2.5 0 0 1 ${X + 3.4} ${Y + .9} H${X + W - 3.4} A2.5 2.5 0 0 1 ${X + W - .9} ${Y + 3.4} V${Y + 7.4} H${X + W - 2.7} V${Y + 4.4} Q${X + W - 2.7} ${Y + 2.7} ${X + W - 4.4} ${Y + 2.7} H${X + 4.4} Q${X + 2.7} ${Y + 2.7} ${X + 2.7} ${Y + 4.4} V${Y + 7.4}Z"/>`, `<rect x="${X - 1.6}" y="${Y - 1.6}" width="${W + 3.2}" height="6.4" rx="3.2"/>`)}${wave}${name(31.6)}`
      : `${rrect(X + 1.9, Y + 1.7, W - 3.8, 49.6, 9.1, `fill="${f.d}" fill-opacity=".7"`)}${rrect(X + 2.4, Y + 2.1, W - 4.8, 48.6, 8.6, 'fill="url(#slv-cp)" stroke="#000" stroke-width=".4"')}${rrect(X + 3.9, Y + 3.8, W - 7.8, 45.2, 7.1, 'fill="#1d1e20" fill-opacity=".7" stroke="#5a5d61" stroke-opacity=".4" stroke-width=".35"')}
        <rect x="${c - .65}" y="${Y + 6.6}" width="1.3" height="6" rx=".5" fill="#060707"/>${led(`<rect x="${c - .65}" y="${Y + 6.6}" width="1.3" height="6" rx=".5"/>`, `<rect x="${c - 2.6}" y="${Y + 4.8}" width="5.2" height="9.6" rx="2.6"/>`)}${wave}${name(39)}`;
    const L = one ? 69 : 73;
    return `${lin('pl', [[0, f.d], [.04, f.c], [.1, f.h], [.2, f.a], [.62, f.b], [.9, f.a], [.96, f.c], [1, f.d]])}${lin('ps', [[0, f.h, .18], [.4, f.d, .12], [.55, f.h, .1], [.85, f.d, .06], [1, f.d, .2]], DOWN)}
    ${lin('cp', [[0, '#121314'], [.1, '#4a4c50'], [.22, '#2b2c2f'], [.8, '#222326'], [.93, '#3a3c40'], [1, '#0d0e0f']])}${rad('rs', [[0, f.b], [.62, f.a], [.8, f.h], [1, f.c]])}
    ${lin('lv', [[0, f.c], [.1, f.a], [.26, f.h], [.42, f.a], [.62, f.b], [.78, f.c], [.9, dk ? f.c : f.d, dk ? 1 : .75], [1, f.b]], DOWN)}${lin('le', [[0, f.d, 0], [.7, f.d, 0], [.9, f.d, .22], [1, f.d, .5]])}</defs>
    ${rrect(X, Y, W, 155, one ? 2.6 : 11, `fill="url(#slv-pl)" stroke="${f.d}" stroke-width=".5"`)}${rrect(X, Y, W, 155, one ? 2.6 : 11, 'fill="url(#slv-ps)"')}${rrect(X + .8, Y + .8, W - 1.6, 153.4, one ? 2 : 10.2, `fill="none" stroke="${f.h}" stroke-opacity=".5" stroke-width=".5"`)}
    ${reader}<ellipse cx="${c + .8}" cy="${ry + 1.8}" rx="9.3" ry="9.2" fill="#000" fill-opacity=".26"/>
    ${at(c, ry, `<circle r="8.7" fill="url(#slv-rs)" stroke="${f.d}" stroke-width=".5"/><circle r="6.7" fill="${f.c}" stroke="${f.d}" stroke-opacity=".6" stroke-width=".5"/><g class="slv-lever"><path d="M${L - 6} -5.6 Q${L - 2} -7 ${L} -4.6" fill="${f.b}" stroke="${f.d}" stroke-width=".4"/>
      <path d="M0 -5.7 H${L - 5.9} A5.9 5.7 0 0 1 ${L - 5.9} 5.7 H0 A5.7 5.7 0 0 1 0 -5.7Z" fill="url(#slv-lv)" stroke="${f.d}" stroke-width=".45"/><path d="M0 -5.7 H${L - 5.9} A5.9 5.7 0 0 1 ${L - 5.9} 5.7 H0 A5.7 5.7 0 0 1 0 -5.7Z" fill="url(#slv-le)"/><path d="M-3.2 -3.2 A4.6 4.6 0 0 0 -3.2 3.4" fill="none" stroke="${f.d}" stroke-opacity=".45" stroke-width=".6"/></g>`)}`;
  };

  // Aqara U200: lock 62.3 x 152.5 mm for the inside, keypad 42.7 x 146 mm for the outside
  const aqaraU200 = (f, side) => {
    const wh = f === FIN.white, shell = wh ? '#c9cbcd' : '#141517', knob = wh ? FIN.white : FIN.black, ink = wh ? '#8a8d91' : f === FIN.black ? '#7b7e82' : '#5d6064';
    const body = (x) => at(x, 12.5, `${rrect(-31, 0, 62, 152, 31, `fill="${shell}" stroke="${wh ? '#8f9295' : '#000'}" stroke-width=".5"`)}${rrect(-29.4, 1.6, 58.8, 148.8, 29.4, `fill="url(#slv-fp)" stroke="${f.d}" stroke-opacity=".7" stroke-width=".4"`)}${rrect(-28.7, 2.3, 57.4, 147.4, 28.7, `fill="none" stroke="${f.h}" stroke-opacity=".5" stroke-width=".5"`)}
      <circle cy="31" r="25.4" fill="${wh ? '#a9acaf' : '#060707'}" fill-opacity=".85"/>${at(0, 30.4, turn(`<circle r="24.6" fill="url(#slv-kn)" stroke="${knob.d}" stroke-width=".5"/><g clip-path="url(#slv-kk)"><path d="M-9.6 -26 V26 H-26 V-26Z" fill="url(#slv-k1)"/><path d="M9.6 -26 V26 H26 V-26Z" fill="url(#slv-k2)"/>
        <path d="M-9.6 -23 Q-7.4 0 -9.6 23 L9.6 23 Q7.4 0 9.6 -23Z" fill="url(#slv-gr)" stroke="${knob.d}" stroke-width=".5"/></g><circle r="24.2" fill="none" stroke="${knob.h}" stroke-opacity=".35" stroke-width=".5"/>`))}
      <circle cy="136" r="1.3" fill="${f.c}"/>${led('<circle cy="136" r="1.3"/>', '<circle cy="136" r="4.4"/>')}`);
    const num = (c) => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((n, i) => `<text x="${i % 2 ? 8.4 : -8.4}" y="${(18.6 + (i >> 1) * 15.3 + 2.9).toFixed(1)}" text-anchor="middle" ${FONT} font-size="8.2" fill="${c}">${n}</text>`).join('') + at(-8.4, 95.1, `<g transform="scale(1.25)">${I.lock(c)}</g>`) + at(8.4, 95.1, `<g transform="scale(1.35)">${I.tick(c)}</g>`);
    const pad = (x) => at(x, 15.5, `${rrect(-21.3, 0, 42.6, 146, 21.3, 'fill="url(#slv-sh)" stroke="#000" stroke-width=".5"')}${rrect(-19.7, 1.7, 39.4, 111, 19.7, `fill="url(#slv-fq)" stroke="${f.d}" stroke-opacity=".7" stroke-width=".4"`)}
      <circle cy="7.6" r="1" fill="${f.c}"/>${led('<circle cy="7.6" r="1"/>', '<circle cy="7.6" r="3.4"/>')}${[0, 1, 2, 3, 4, 5].map((r) => [-8.4, 8.4].map((k) => `<circle cx="${k + .3}" cy="${(19.3 + r * 15.3).toFixed(1)}" r="6.7" fill="#000" fill-opacity=".45"/><circle cx="${k}" cy="${(18.6 + r * 15.3).toFixed(1)}" r="6.3" fill="url(#slv-bt)" stroke="#060707" stroke-width=".4"/>`).join('')).join('')}
      ${num('#b9bcbf')}<g class="slv-key slv-kc">${num('#fff')}</g><text transform="translate(0 107.6) scale(.52)" text-anchor="middle" ${FONT} font-size="10" fill="${ink}">Aqara</text>
      <circle cy="129" r="7.4" fill="#0a0b0c"/><circle cy="129" r="6.6" fill="url(#slv-bt)" stroke="#4d5054" stroke-width=".5"/>`);
    return `${lin('fp', [[0, f.h], [.18, f.a], [.6, f.b], [1, f.c]], 'x1=".2" y1="0" x2=".9" y2="1"')}${lin('fq', [[0, f.a], [.5, f.h], [1, f.b]], DIAG)}${lin('sh', [[0, '#0c0d0e'], [.12, '#3b3d40'], [.5, '#292a2c'], [.9, '#36383b'], [1, '#0a0b0c']])}
    ${rad('kn', [[0, knob.a], [.8, knob.b], [1, knob.c]], 'cx=".4" cy=".35" r=".75"')}${lin('k1', [[0, knob.a], [.6, knob.b], [1, knob.c]])}${lin('k2', [[0, knob.d, .8], [.35, knob.c], [1, knob.a]])}${lin('gr', [[0, knob.h], [.12, knob.a], [.55, knob.b], [.88, knob.c], [1, knob.h, .6]])}
    ${rad('bt', [[0, '#3c3e42'], [.75, '#232427'], [1, '#141516']], 'cx=".4" cy=".3" r=".8"')}<clipPath id="slv-kk"><circle r="24.4"/></clipPath></defs>
    ${side === 'outside' ? pad(120) : side === 'inside' ? body(120) : body(97) + pad(165)}`;
  };

  // eufy deadbolts. Seen from outside: C220 (fingerprint reader) and C210 with a key cylinder below the keypad; inside: battery cover above the thumb turn
  const eufyIn = (f, x, y, k) => at(x, y, `<g transform="scale(${k})">${rrect(-34, 0, 68, 155, 2.6, `fill="url(#slv-ib)" stroke="${f.d}" stroke-width=".6"`)}${rrect(-33.2, .8, 66.4, 153.4, 2, `fill="none" stroke="${f.h}" stroke-opacity=".45" stroke-width=".5"`)}
      <path d="M-31 1.2 H31.6 Q32.6 1.2 32.6 2.4 V82.4 H-26.4 Q-31 82.4 -31 77.8Z" fill="url(#slv-gl)" stroke="#000" stroke-width=".5"/><path d="M4 1.6 H32.2 V82 H22Z" fill="#fff" fill-opacity=".045"/>
      <text transform="translate(0 15.4) scale(.82)" text-anchor="middle" ${FONT} font-size="10" fill="#c9cbcd">eufy</text><text transform="translate(0 20.4) scale(.3)" text-anchor="middle" ${FONT} font-size="10" fill="#a9acaf" letter-spacing=".6">SECURITY</text>
      ${at(0, 89, `<g transform="scale(1.1)">${I.open(f.t)}</g>`)}<circle cx=".8" cy="112.4" r="18.4" fill="#000" fill-opacity=".3"/>${at(0, 111, turn(`<circle r="17.8" fill="url(#slv-tk)" stroke="${f.d}" stroke-width=".6"/><path d="M-5.6 -11.6 Q-5.6 -16 0 -16 Q5.6 -16 5.6 -11.6 V11.6 Q5.6 16 0 16 Q-5.6 16 -5.6 11.6Z" fill="url(#slv-tg)" stroke="${f.d}" stroke-width=".6"/><path d="M1.4 -14.6 Q1.9 0 1.4 14.6" fill="none" stroke="${f.d}" stroke-opacity=".6" stroke-width=".6"/>`))}
      <circle cy="143.6" r="4.6" fill="${f.c}" stroke="${f.d}" stroke-opacity=".6" stroke-width=".5"/></g>`);
  const eufyDefs = (f) => `${lin('ib', [[0, f.c], [.06, f.a], [.5, f.b], [.95, f.a], [1, f.c]])}${lin('gl', [[0, '#1e1f21'], [.5, '#101112'], [1, '#050506']], DIAG)}${rad('tk', [[0, f.a], [.7, f.b], [1, f.c]], 'cx=".4" cy=".32" r=".8"')}${lin('tg', [[0, f.h], [.14, f.a], [.6, f.b], [1, f.c]])}`;
  const eufyC2 = (finger) => (f, side) => {
    const w = 33, p = finger ? [29, 38, 47.2, 56.4] : [22.5, 34, 45.6, 57.2], xs = [-15.4, 0, 15.4], ys = p.map((v) => v * 1.55), size = finger ? 7 : 7.8, y4 = ys[3];
    const out = (x, y, k) => at(x, y, `<g transform="scale(${k})"><path d="M-31.2 4 Q-31.2 0 -27.2 0 H27.2 Q31.2 0 31.2 4 V92 Q31.4 100 32.4 103.4 Q33 105.4 33 107.6 V151 Q33 155 29 155 H-29 Q-33 155 -33 151 V107.6 Q-33 105.4 -32.4 103.4 Q-31.4 100 -31.2 92Z" fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".6"/>
      <path d="M-30.6 96 Q0 100 30.6 96 Q31 100.4 32.2 104.2 Q0 109.4 -32.2 104.2 Q-31 100.4 -30.6 96Z" fill="url(#slv-lg)"/><path d="M-32.4 107.4 Q0 111.6 32.4 107.4" fill="none" stroke="${f.h}" stroke-opacity=".8" stroke-width=".9"/><path d="M-30.2 3.6 V92 M30.2 3.6 V92" stroke="${f.h}" stroke-opacity=".4" stroke-width=".5"/>
      ${rrect(-28.4, 3, 56.8, 92.4, 2.4, 'fill="url(#slv-gl)" stroke="#000" stroke-width=".6"')}<path d="M6 3.4 H28 V95 H18Z" fill="#fff" fill-opacity=".035"/>
      ${finger ? `<circle cy="15.6" r="8.2" fill="#050506" stroke="#45484c" stroke-width="1.1"/><circle cy="15.6" r="6.2" fill="#15527c"/>${at(0, 15.8, `<g transform="scale(1.16)">${I.print('#4db4ee')}</g>`)}` : ''}
      <text transform="translate(0 ${finger ? 33.2 : 16.4}) scale(${finger ? .72 : .86})" text-anchor="middle" ${FONT} font-size="10" fill="#e3e5e6">eufy</text><text transform="translate(0 ${finger ? 37.6 : 21.6}) scale(.27)" text-anchor="middle" ${FONT} font-size="10" fill="#c3c6c9" letter-spacing=".6">SECURITY</text>
      <circle cx="16.6" cy="15.2" r="1.9" fill="none" stroke="#2b2d30" stroke-width="1"/>${led('<path d="M16.6 12.8 A2.4 2.4 0 1 1 16.59 12.8Z M16.6 13.9 A1.3 1.3 0 1 0 16.61 13.9Z" fill-rule="evenodd"/>', '<circle cx="16.6" cy="15.2" r="5"/>')}
      ${keypad([...N3, ['', '0', '']], xs, ys, size, '#7d8186', '#fff', (c) => at(xs[0], y4, I.del(c)) + at(xs[2], y4, I.shield(c)))}
      <circle cx=".5" cy="131.4" r="8.4" fill="#000" fill-opacity=".3"/><circle cy="130.6" r="7.8" fill="url(#slv-cy)" stroke="${f.d}" stroke-width=".6"/><circle cy="130.6" r="5.4" fill="none" stroke="${f.d}" stroke-opacity=".6" stroke-width=".5"/><path d="M-1.2 125.4 h2.4 v4.6 l-.8 1 .8 4 h-2.4 l.8 -4 -.8 -1Z" fill="#050506"/></g>`);
    return `${eufyDefs(f)}${lin('ob', [[0, f.c], [.05, f.a], [.5, f.b], [.95, f.a], [1, f.c]])}${lin('lg', [[0, f.d, .75], [.35, f.b], [.75, f.h], [1, f.a]], DOWN)}${rad('cy', [[0, f.h], [.6, f.a], [1, f.c]], 'cx=".38" cy=".3" r=".85"')}</defs>
    ${side === 'inside' ? eufyIn(f, 120, 11, 1) : side === 'both' ? out(84, 32, .86) + eufyIn(f, 156, 11, 1) : out(120, 11, 1)}`;
  };

  // light in the shape of a small padlock: the lock sign on the keypad shows the state
  const lockLed = (x, y, k) => at(x, y, `<g transform="scale(${k})">${led('<path d="M-1.9 -.6 V-1.6 A1.9 1.9 0 0 1 1.9 -1.6 V-.6 H2.2 V2.6 H-2.2 V-.6Z M-1.1 -.6 H1.1 V-1.6 A1.1 1.1 0 0 0 -1.1 -1.6Z" fill-rule="evenodd"/>', '<circle r="4.6"/>')}</g>`);
  const ringLed = (r, w, glow) => led(`<path d="M0 ${-r - w} A${r + w} ${r + w} 0 1 1 -.01 ${-r - w}Z M0 ${-r} A${r} ${r} 0 1 0 .01 ${-r}Z" fill-rule="evenodd"/>`, `<path d="M0 ${-glow} A${glow} ${glow} 0 1 1 -.01 ${-glow}Z M0 ${-r * .8} A${r * .8} ${r * .8} 0 1 0 .01 ${-r * .8}Z" fill-rule="evenodd"/>`);

  // Aqara U100 (fingerprint reader on the keypad) and U50, 135.8 x 74.8 mm: keypad above a plain field with the name; inside of the U100 with its thumb turn
  const aqaraU1 = (u100) => (f, side) => {
    const xs = [-23.6, 0, 23.6], ys = [18.6, 38.2, 57.6, 77];
    const out = (x) => at(x, 13, `${rrect(-41.5, 0, 83, 151, 4, `fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".7"`)}${rrect(-40.4, 1.1, 80.8, 148.8, 3.2, `fill="url(#slv-lo)" stroke="${f.h}" stroke-opacity=".45" stroke-width=".5"`)}
      <path d="M-40.4 92.6 V4.4 A3.3 3.3 0 0 1 -37.1 1.1 H37.1 A3.3 3.3 0 0 1 40.4 4.4 V92.6Z" fill="url(#slv-gl)"/><path d="M-40.4 92.8 H40.4" stroke="#000" stroke-opacity=".7" stroke-width=".6"/><path d="M-40.4 93.4 H40.4" stroke="${f.h}" stroke-opacity=".6" stroke-width=".5"/>
      ${keypad([...N3, ['0', '', '']], xs, ys, 9.6, '#b4b7ba', '#fff', (c) => (u100 ? '' : at(0, 77.4, `<g transform="scale(1.3)">${I.home(c)}</g>`)) + at(23.6, 77.2, `<g transform="scale(1.3)">${I.lock(c)}</g>`))}${lockLed(23.6, 77.2, 1.3)}
      ${u100 ? '<circle cy="77" r="8.4" fill="#0a0b0c"/><circle cy="77" r="7.6" fill="url(#slv-gl)" stroke="#5a5d61" stroke-width=".5"/>' : ''}<text transform="translate(0 139) scale(.8)" text-anchor="middle" ${FONT} font-size="10" fill="${f.t}">Aqara</text>`);
    const inn = (x) => at(x, 13, `${rrect(-41.5, 0, 83, 151, 3, `fill="url(#slv-lo)" stroke="${f.d}" stroke-width=".7"`)}${rrect(-40.4, 1.1, 80.8, 148.8, 2.4, `fill="none" stroke="${f.h}" stroke-opacity=".7" stroke-width=".6"`)}
      <path d="M-32 114 A32 32 0 0 1 32 114" fill="none" stroke="${f.d}" stroke-opacity=".7" stroke-width=".7" stroke-dasharray=".1 2.3" stroke-linecap="round"/>${at(0, 80.4, I.open(f.d))}${at(-32.6, 118.4, I.lock(f.d))}${at(32.6, 118.4, I.lock(f.d))}
      <circle cx="1" cy="116" r="27" fill="#000" fill-opacity=".25"/>${at(0, 114.4, `<circle r="26.4" fill="url(#slv-tr)" stroke="${f.d}" stroke-width=".7"/>${turn(`<circle r="25" fill="url(#slv-tk)"/><path d="M-6 -24.2 Q-12 0 -6 24.2 L-14 20.6 Q-20 0 -14 -20.6Z" fill="${f.d}" fill-opacity=".22"/><path d="M6 -24.2 Q12 0 6 24.2 L14 20.6 Q20 0 14 -20.6Z" fill="${f.d}" fill-opacity=".34"/>
        <path d="M-5.6 -23.4 Q0 -25.6 5.6 -23.4 Q8.6 0 5.6 23.4 Q0 25.6 -5.6 23.4 Q-8.6 0 -5.6 -23.4Z" fill="url(#slv-tg)" stroke="${f.d}" stroke-width=".6"/>`)}`)}`);
    return `${eufyDefs(f)}${lin('ob', [[0, f.c], [.03, f.a], [.97, f.a], [1, f.c]])}${lin('lo', [[0, f.h], [.3, f.a], [.75, f.b], [1, f.c]], DIAG)}${lin('tr', [[0, f.h], [.5, f.b], [1, f.c]], DIAG)}</defs>
    ${side === 'inside' ? inn(120) : out(120)}`;
  };

  // Aqara U400: outside 167 x 76 mm. Keypad, fingerprint ring and a status sign beside it, name on the lower field
  const aqaraU400 = (f) => `${eufyDefs(f)}${lin('ob', [[0, f.d], [.04, f.a], [.5, f.b], [.96, f.a], [1, f.d]])}</defs>${at(120, 11, `${rrect(-35.6, 0, 71.2, 155, 9, `fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".7"`)}
    <path d="M-34.4 106.6 V9.2 A8 8 0 0 1 -26.4 1.2 H26.4 A8 8 0 0 1 34.4 9.2 V106.6Z" fill="url(#slv-gl)"/>${rrect(-34.4, 1.2, 68.8, 152.6, 8, `fill="none" stroke="${f.h}" stroke-opacity=".5" stroke-width=".5"`)}<path d="M-34.4 107 H34.4" stroke="#000" stroke-width=".7"/><path d="M-34.4 107.7 H34.4" stroke="${f.h}" stroke-opacity=".4" stroke-width=".5"/>
    ${keypad([...N3, ['', '0', '']], [-18.4, 0, 18.4], [33, 47.4, 61.6, 75.8], 7.8, '#b4b7ba', '#fff', (c) => at(-18.4, 75.8, `<g transform="scale(1.3)">${I.back(c)}</g>`) + at(18.4, 75.8, `<g transform="scale(1.15)">${I.lock(c)}</g>`))}
    <circle cy="93.6" r="7.4" fill="#0b0c0d" stroke="#8b8e92" stroke-width=".9"/><circle cx="-18.4" cy="93.6" r="1" fill="#2c2e31"/>${lockLed(-18.4, 93.4, 1.25)}
    <text transform="translate(0 131.6) scale(.76)" text-anchor="middle" ${FONT} font-size="10" fill="${f.t}">Aqara</text>`)}`;

  // Aqara U300: outside 140 x 76 mm with a lever that has the fingerprint reader in its hub
  const aqaraU300 = (f) => `${eufyDefs(f)}${lin('ob', [[0, f.c], [.1, f.a], [.6, f.b], [1, f.c]])}${rad('ro', [[0, f.c], [.7, f.b], [.94, f.a], [1, f.c]])}${lin('lv', [[0, f.h], [.1, f.a], [.55, f.b], [.9, f.c], [1, f.d]], DOWN)}</defs>
    ${at(86, 24, `${rrect(-36.6, 0, 73.2, 135, 36.6, `fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".7"`)}${rrect(-35.4, 1.2, 70.8, 132.6, 35.4, `fill="none" stroke="${f.h}" stroke-opacity=".45" stroke-width=".6"`)}<circle cy="36" r="32.6" fill="url(#slv-gl)" stroke="#000" stroke-width=".6"/><path d="M-26 20 A30.6 30.6 0 0 1 14 9" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1.2"/>
    <text transform="translate(0 15.8) scale(.68)" text-anchor="middle" ${FONT} font-size="10" fill="#d9dbdd">Aqara</text>${keypad([...N3, ['', '0', '']], [-14.4, 0, 14.4], [23.4, 33.8, 44.2, 54.6], 7.4, '#a5a8ac', '#fff', (c) => at(-14.4, 54.6, `<g transform="scale(1.2)">${I.back(c)}</g>`) + at(14.4, 54.6, `<g transform="scale(1.1)">${I.tick(c)}</g>`))}
    <circle cx="1" cy="101.6" r="27" fill="#000" fill-opacity=".3"/><circle cy="100" r="26.6" fill="url(#slv-ro)" stroke="${f.d}" stroke-width=".5"/>${at(0, 100, `<g class="slv-lever"><path d="M0 -13 H106 A13 13 0 0 1 106 13 H0 A13 13 0 0 1 0 -13Z" fill="url(#slv-lv)" stroke="${f.d}" stroke-width=".6"/><path d="M12 -13 Q25 -10 25 0 Q25 10 12 13" fill="none" stroke="${f.d}" stroke-width=".7"/><path d="M4 -11.4 H105 Q114 -11 116.6 -3" fill="none" stroke="${f.h}" stroke-opacity=".6" stroke-width=".7"/>
      <circle r="7.6" fill="#060707" stroke="${f.h}" stroke-opacity=".5" stroke-width=".5"/><circle r="5.4" fill="#1b1d20"/>${ringLed(6, 1.1, 10)}</g>`)}`)}`;

  // eufy Smart Lock Touch and Touch & Wi-Fi, S230, S231: one look. Glass front with fingerprint reader, keys and a turned cap over the key hole
  const eufyTouch = (f, side) => {
    const out = (x, y, k) => at(x, y, `<g transform="scale(${k})">${rrect(-34, 0, 68, 155, 3.4, `fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".6"`)}${rrect(-29.4, 1.8, 58.8, 151.4, 2, `fill="url(#slv-gl)" stroke="${f.h}" stroke-opacity=".55" stroke-width=".6"`)}<path d="M8 2.4 H28.8 V152.4 H-12Z" fill="#fff" fill-opacity=".035"/>
      <circle cy="18" r="9.4" fill="#0a1626"/><circle cy="18" r="8.4" fill="none" stroke="#2f7de8" stroke-width="1.5"/>${at(0, 18.2, `<g transform="scale(1.3)">${I.print('#4e86c4')}</g>`)}
      <circle cx="18.4" cy="18" r="2" fill="none" stroke="#5b5e62" stroke-width=".7"/>${at(18.4, 18, ringLed(1.5, 1, 5.4))}<text transform="translate(0 38) scale(.8)" text-anchor="middle" ${FONT} font-size="10" fill="#a9acb0">eufy</text><text transform="translate(0 42.8) scale(.28)" text-anchor="middle" ${FONT} font-size="10" fill="#94979b" letter-spacing=".6">SECURITY</text>
      ${keypad([...N3, ['', '0', '']], [-17, 0, 17], [52.6, 66.4, 80.2, 93.8], 8.4, '#8b8e93', '#fff', (c) => at(-17, 93.8, `<g transform="scale(1.3)">${I.lock(c)}</g>`) + at(17, 93.8, `<g transform="scale(1.3)">${I.home(c)}</g>`))}
      <circle cx=".8" cy="127" r="19.4" fill="#000" fill-opacity=".6"/><circle cy="126" r="19" fill="url(#slv-cd)" stroke="#000" stroke-width=".6"/><path d="M0 126 L-9 109.4 A18.8 18.8 0 0 1 3 107.4Z M0 126 L9 142.6 A18.8 18.8 0 0 1 -3 144.6Z" fill="#fff" fill-opacity=".13"/><path d="M0 126 L18.4 122 A18.8 18.8 0 0 1 17 134Z M0 126 L-18.4 130 A18.8 18.8 0 0 1 -17 118Z" fill="#000" fill-opacity=".25"/><circle cy="126" r="18" fill="none" stroke="#85888c" stroke-opacity=".5" stroke-width=".5"/></g>`);
    return `${eufyDefs(f)}${lin('ob', [[0, f.d], [.02, f.h], [.05, f.b], [.95, f.a], [.98, f.h], [1, f.d]])}${rad('cd', [[0, '#5b5e62'], [.5, '#37393c'], [1, '#232427']])}</defs>
    ${side === 'inside' ? eufyIn(f, 120, 11, 1) : side === 'both' ? out(84, 32, .86) + eufyIn(f, 156, 11, 1) : out(120, 11, 1)}`;
  };

  // eufy S330: camera at the top, keys, bell button with a ring of light
  const bell = (c, k) => `<g transform="scale(${k})"><path d="M-2.6 1.7 Q-1.8 1 -1.8 -.4 A1.8 1.9 0 0 1 1.8 -.4 Q1.8 1 2.6 1.7Z M-.8 2.3 H.8 Q.6 3.1 0 3.1 Q-.6 3.1 -.8 2.3Z" fill="${c}"/></g>`;
  const lens = (r) => { const c = (k, more) => `<circle r="${(r * k).toFixed(1)}" ${more}/>`; return `${c(1, 'fill="#08090a" stroke="#4a4c50" stroke-width=".7"')}${c(.72, 'fill="#15171a" stroke="#2c2e32" stroke-width=".8"')}${c(.46, 'fill="#0a0d14" stroke="#3a3d42" stroke-width=".7"')}${c(.2, 'fill="#1e3f72"')}<circle cx="-1.8" cy="-2" r="1.1" fill="#b9d2f4"/>`; };
  const eufyS330 = (f, side) => {
    const out = (x, y, k) => at(x, y, `<g transform="scale(${k})">${rrect(-31, 0, 62, 155, 3, `fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".6"`)}<path d="M-30.6 43 V4 Q-30.6 .4 -27 .4 H27 Q30.6 .4 30.6 4 V43Z" fill="url(#slv-tp)"/><path d="M-30.6 43.2 H30.6" stroke="#000" stroke-width=".7"/><path d="M-30.6 137.4 H30.6 V152 Q30.6 154.6 28 154.6 H-28 Q-30.6 154.6 -30.6 152Z" fill="#000" fill-opacity=".4"/>
      ${at(0, 25.4, lens(14.4))}<circle cy="14.8" r="1.4" fill="none" stroke="#3aa5e6" stroke-width=".7"/><text transform="translate(0 53.6) scale(.86)" text-anchor="middle" ${FONT} font-size="10" fill="#d9dbdd">eufy</text><text transform="translate(0 58.6) scale(.29)" text-anchor="middle" ${FONT} font-size="10" fill="#c3c6c9" letter-spacing=".6">SECURITY</text>
      ${keypad([...N3, ['', '0', '']], [-14, 0, 14], [67.4, 78.4, 89.4, 100.4], 7.6, '#a5a8ac', '#fff', (c) => at(-14, 100.4, I.del(c)) + at(14, 100.4, I.shield(c)))}<circle cy="121" r="14.6" fill="#0b0c0d"/><circle cy="121" r="12.8" fill="url(#slv-gl)"/><circle cy="121" r="13.6" fill="none" stroke="#33363a" stroke-width="1.5"/>${at(0, 121, ringLed(12.8, 1.6, 17) + bell('#d9dbdd', 1.05))}</g>`);
    return `${eufyDefs(f)}${lin('ob', [[0, f.d], [.05, f.a], [.5, f.b], [.95, f.a], [1, f.d]])}${lin('tp', [[0, '#3f4145'], [.08, '#7d8084'], [.4, '#5b5e62'], [.92, '#6e7175'], [1, '#3a3c40']])}</defs>
    ${side === 'inside' ? eufyIn(f, 120, 11, 1) : side === 'both' ? out(84, 25, .9) + eufyIn(f, 156, 11, 1) : out(120, 11, 1)}`;
  };

  // eufy FamiLock S3 and E34: the same outside, with the strip of light of the palm reader at the top
  const eufyFami = (f) => `${eufyDefs(f)}${lin('ob', [[0, f.d], [.05, f.b], [.5, f.c], [.95, f.b], [1, f.d]])}</defs>${at(120, 11, `${rrect(-31, 0, 62, 155, 2.6, `fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".6"`)}<path d="M-28.6 11.6 L-26.4 1.6 H26.4 L28.6 11.6Z" fill="#0a0a10" stroke="#d6d0ff" stroke-width="1.1" stroke-linejoin="round"/>
    ${at(0, 26.6, lens(11))}<circle cx="-18" cy="26.6" r=".9" fill="#4d5054"/><circle cx="18" cy="26.6" r=".6" fill="#000"/><path d="M-31 42 H31 M-31 58.4 H31" stroke="#000" stroke-width=".7"/><path d="M-31 42.7 H31 M-31 59.1 H31" stroke="${f.h}" stroke-opacity=".35" stroke-width=".5"/>
    ${keypad([...N3, ['0', '', '']], [-15.4, 0, 15.4], [68.6, 82.6, 96.6, 110.6], 8.4, '#a5a8ac', '#fff', (c) => `<text transform="translate(0 112.6) scale(.64)" text-anchor="middle" ${FONT} font-size="10" fill="${c}">eufy</text>`)}${at(15.4, 110.6, `<g transform="scale(1.2)">${I.shield('#2f9ae0')}</g>`)}
    <circle cy="134.6" r="14.4" fill="#0b0c0d"/><circle cy="134.6" r="13.7" fill="none" stroke="#2a2d31" stroke-width="1.4"/>${at(0, 134.6, ringLed(13, 1.4, 17) + bell('#7f8286', 1.2))}`)}`;

  // eufy C30: round keys and a large ring around the key cylinder
  const eufyC30 = (f, side) => {
    const xs = [-20.6, 0, 20.6], ys = [14, 31.4, 48.8, 66.2], t = (c) => [...N3, ['0', '', '']].map((l, y) => l.map((n, x) => (n ? `<text x="${xs[x]}" y="${(ys[y] + 2.9).toFixed(1)}" text-anchor="middle" ${FONT} font-size="8.2" fill="${c}">${n}</text>` : '')).join('')).join('') + `<text transform="translate(0 68.4) scale(.6)" text-anchor="middle" ${FONT} font-size="10" fill="${c}">eufy</text>`;
    const out = (x, y, k) => at(x, y, `<g transform="scale(${k})">${rrect(-42, 0, 84, 155, 2.6, `fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".6"`)}${rrect(-41, 1, 82, 153, 2, `fill="none" stroke="${f.h}" stroke-opacity=".4" stroke-width=".5"`)}
      ${ys.map((v, y) => xs.map((u, x) => (y === 3 && x === 1 ? '' : `<circle cx="${u}" cy="${v + .5}" r="8.1" fill="#000" fill-opacity=".5"/><circle cx="${u}" cy="${v}" r="7.6" fill="url(#slv-bt)" stroke="#000" stroke-width=".5"/>`)).join('')).join('')}
      ${t('#c3c6c9')}<g class="slv-key slv-kc">${t('#fff')}</g>${at(20.6, 66.2, `<g transform="scale(1.25)">${I.shield('#c3c6c9')}</g>${ringLed(6.2, 1.1, 10)}`)}
      <circle cx="1" cy="115.6" r="34" fill="#000" fill-opacity=".4"/><circle cy="114" r="33.6" fill="url(#slv-r1)" stroke="#000" stroke-width=".6"/><circle cy="114" r="29.6" fill="none" stroke="${f.h}" stroke-opacity=".4" stroke-width=".7"/><circle cy="114" r="12.4" fill="url(#slv-r1)" stroke="#000" stroke-width=".6"/><circle cy="114" r="8.4" fill="url(#slv-cy)" stroke="#1b1c1e" stroke-width=".6"/><path d="M-1.3 108.6 h2.6 v4.8 l-.9 1.1 .9 4.2 h-2.6 l.9 -4.2 -.9 -1.1Z" fill="#050506"/></g>`);
    return `${eufyDefs(f)}${lin('ob', [[0, f.d], [.05, f.a], [.5, f.b], [.95, f.a], [1, f.d]])}${rad('bt', [[0, '#34363a'], [.75, '#1c1d1f'], [1, '#101113']], 'cx=".4" cy=".3" r=".8"')}${lin('r1', [[0, f.a], [.5, f.c], [1, f.b]], DIAG)}${rad('cy', [[0, '#9a9da1'], [.6, '#6a6d71'], [1, '#3a3c40']], 'cx=".38" cy=".3" r=".85"')}</defs>
    ${side === 'inside' ? eufyIn(f, 120, 11, 1) : side === 'both' ? out(82, 43, .79) + eufyIn(f, 157, 11, 1) : out(120, 11, 1)}`;
  };

  // eufy C33: keypad above a lever that has the fingerprint reader in its hub
  const eufyC33 = (f) => `${eufyDefs(f)}${lin('ob', [[0, f.c], [.05, f.a], [.5, f.b], [.95, f.a], [1, f.c]])}${lin('lg', [[0, f.d, .75], [.35, f.b], [.75, f.h], [1, f.a]], DOWN)}${lin('lv', [[0, f.h], [.1, f.a], [.55, f.b], [.9, f.c], [1, f.d]], DOWN)}${rad('ro', [[0, f.c], [.7, f.b], [1, f.c]])}</defs>${at(158, 17, `<path d="M-31.4 4 Q-31.4 0 -27.4 0 H27.4 Q31.4 0 31.4 4 V72 Q31.6 80 32.8 84 Q33.4 86 33.4 88 V143 Q33.4 147 29.4 147 H-29.4 Q-33.4 147 -33.4 143 V88 Q-33.4 86 -32.8 84 Q-31.6 80 -31.4 72Z" fill="url(#slv-ob)" stroke="${f.d}" stroke-width=".6"/>
    <path d="M-30.8 76 Q0 79.6 30.8 76 Q31.4 80.4 32.6 84.4 Q0 89 -32.6 84.4 Q-31.4 80.4 -30.8 76Z" fill="url(#slv-lg)"/>${rrect(-27.6, 4, 55.2, 70, 3, 'fill="url(#slv-gl)" stroke="#000" stroke-width=".6"')}
    ${keypad([...N3, ['0', '', '']], [-14.6, 0, 14.6], [16, 31.6, 47.2, 62.8], 8, '#9a9da2', '#fff', (c) => `<text transform="translate(0 65) scale(.62)" text-anchor="middle" ${FONT} font-size="10" fill="${c}">eufy</text>` + at(14.6, 62.8, I.shield(c)))}
    <circle cx="1" cy="115.4" r="19" fill="#000" fill-opacity=".3"/><circle cy="114" r="18.6" fill="url(#slv-ro)" stroke="${f.d}" stroke-width=".5"/>${at(0, 114, `<g transform="scale(-1 1)"><g class="slv-lever"><path d="M0 -12 H17 Q22 -12 26 -10.6 H94 A10.8 10.8 0 0 1 94 11 H26 Q22 12 17 12 H0 A12 12 0 0 1 0 -12Z" fill="url(#slv-lv)" stroke="${f.d}" stroke-width=".6"/><path d="M4 -10.4 H16 Q22 -10.4 26 -9.2 H93 Q100 -9 102 -3" fill="none" stroke="${f.h}" stroke-opacity=".6" stroke-width=".7"/>
      <circle r="7.6" fill="#0a1626" stroke="${f.d}" stroke-width=".5"/><circle r="5.8" fill="#15527c"/><g transform="scale(1.05)">${I.print('#4db4ee')}</g>${ringLed(6.2, 1.2, 10.4)}</g></g>`)}`)}`;

  // eufy Retrofit E110 and E130: body with thumb turn for the inside, small keypad for the outside
  const eufyRetro = (e130) => (f, side) => {
    const g = e130 ? { ...FIN.silver, b: '#aeb1b5', a: '#c3c6c9' } : FIN.black, ink = e130 ? '#7b7e83' : '#c9cbcd';
    const words = (y, k, c) => `<text transform="translate(0 ${y}) scale(${k})" text-anchor="middle" ${FONT} font-size="10" fill="${c}">eufy</text><text transform="translate(0 ${(y + k * 5.8).toFixed(1)}) scale(${(k * .35).toFixed(2)})" text-anchor="middle" ${FONT} font-size="10" fill="${c}" letter-spacing=".6">SECURITY</text>`;
    const body = (x) => at(x, 11, `${rrect(-31.5, 0, 63, 155, 4.4, `fill="url(#slv-ib)" stroke="${f.d}" stroke-width=".6"`)}<path d="M-30.6 86.4 V5 Q-30.6 .9 -26.5 .9 H26.5 Q30.6 .9 30.6 5 V86.4Z" fill="url(#slv-${e130 ? 'cv' : 'gl'})" stroke="${f.d}" stroke-width=".5"/>
      ${words(14.6, .76, ink)}<circle cy="25.8" r="1.7" fill="none" stroke="${f.c}" stroke-width=".8"/>${at(0, 25.8, ringLed(1.3, 1, 5))}${at(0, 93.4, I.open(f.t))}
      <circle cx=".8" cy="123.4" r="24" fill="#000" fill-opacity=".3"/>${at(0, 122, turn(`<circle r="23.4" fill="url(#slv-tk)" stroke="${f.d}" stroke-width=".7"/><path d="M-7 -21 Q0 -23.2 7 -21 V21 Q0 23.2 -7 21Z" fill="url(#slv-tg)" stroke="${f.d}" stroke-width=".6"/><path d="M1.8 -21.6 V21.6" stroke="${f.d}" stroke-opacity=".55" stroke-width=".6"/>`))}`);
    const H = e130 ? 104 : 84, ys = e130 ? [48, 62.4, 76.8, 91.2] : [29, 43, 57, 71], xs = [-13.6, 0, 13.6];
    const t = (c) => [...N3, ['', '0', '']].map((l, y) => l.map((n, i) => (n ? `<text x="${xs[i]}" y="${(ys[y] + 2.4).toFixed(1)}" text-anchor="middle" ${FONT} font-size="6.8" fill="${c}">${n}</text>` : '')).join('')).join('') + at(xs[0], ys[3], I.lock(c)) + at(xs[2], ys[3], I.open(c));
    const pad = (x, y, k) => at(x, y, `<g transform="scale(${k})">${rrect(-24, 0, 48, H, 3.4, `fill="url(#slv-kb)" stroke="${f.d}" stroke-width=".6"`)}${rrect(-23.1, .9, 46.2, H - 1.8, 2.8, `fill="none" stroke="${f.h}" stroke-opacity=".5" stroke-width=".5"`)}
      ${e130 ? `<circle cy="17" r="9.6" fill="#a9cdf0" stroke="#4d9be6" stroke-width="1.2"/>${at(0, 17.2, `<g transform="scale(1.45)">${I.print('#2f78c4')}</g>`)}<circle cx="16" cy="17" r="1.4" fill="none" stroke="${g.d}" stroke-width=".5"/>${at(16, 17, ringLed(1, .9, 4))}` : `<circle cy="18.6" r="1.4" fill="none" stroke="#4d5054" stroke-width=".6"/>${at(0, 18.6, ringLed(1, .9, 4))}`}
      ${e130 ? words(35.6, .62, '#6a6d72') : words(10.4, .62, '#c9cbcd')}
      ${ys.map((v) => xs.map((u) => `<circle cx="${u}" cy="${v + .4}" r="5.7" fill="#000" fill-opacity=".35"/><circle cx="${u}" cy="${v}" r="5.4" fill="url(#slv-bt)" stroke="${g.d}" stroke-opacity=".7" stroke-width=".4"/>`).join('')).join('')}${t(e130 ? '#f1f2f3' : '#c3c6c9')}<g class="slv-key slv-kc">${t(e130 ? '#1668c4' : '#fff')}</g></g>`);
    return `${eufyDefs(f)}${lin('cv', [[0, '#e4e5e7'], [.5, '#d2d4d6'], [1, '#bdc0c3']], DIAG)}${lin('kb', [[0, g.c], [.06, g.a], [.5, g.b], [1, g.c]])}${rad('bt', e130 ? [[0, '#9da1a6'], [1, '#83878c']] : [[0, '#3c3e42'], [.75, '#232427'], [1, '#141516']], 'cx=".4" cy=".3" r=".8"')}</defs>
    ${side === 'outside' ? pad(120, e130 ? 13 : 11, e130 ? 1.46 : 1.8) : side === 'inside' ? body(120) : body(97) + pad(166, 166 - H, 1)}`;
  };

  // turn: turning part [cx, cy, r]; a: its angles [locked, unlocked]; fin: finishes really sold, the first is the default

  // LOQED verified original Touch and Pure: front elevations, static exterior display (no PIN or data).
  const loqedArt=(pure)=>(f,side)=>{
    const dark=f===FIN.black,shade=dark?'#222427':'#b9bdc0',edge=dark?'#101113':'#7b8187',hi=dark?'#47494c':'#eff0f1';
    const face=lin('loq-face',[[0,edge],[.12,shade],[.38,hi],[.65,shade],[1,edge]]);
    const knob=rad('loq-knob',[[0,shade],[.2,hi],[.75,shade],[1,edge]],'cx=".38" cy=".3" r=".8"');
    const outside='<rect x="96" y="55" width="48" height="74.2" rx="24" fill="#151719" stroke="#34373b"/><rect x="101" y="61" width="38" height="62" rx="19" fill="#111315"/><circle cx="115" cy="116" r="1" fill="#74777b"/><circle cx="125" cy="116" r="1" fill="#74777b"/>';
    if(side==='outside')return face+knob+'</defs><g data-view="front" data-model="loqed_touch" data-finish="'+(dark?'black':'silver')+'">'+outside+'</g>';
    const H=154,W=H*(pure?63/165:60/284),X=120-W/2,Y=10,cy=pure?40:113;
    const inset=pure?'<rect x="'+(X+5)+'" y="16" width="'+(W-10)+'" height="104" rx="'+(W-10)/2+'" fill="#17191b" stroke="#26282b"/>':'<rect x="'+(X+3)+'" y="94" width="'+(W-6)+'" height="49" rx="'+(W-6)/2+'" fill="#27292b"/>';
    const lever=pure?'':'<rect x="120" y="58" width="66" height="11" rx="5.5" fill="url(#slv-loq-face)" stroke="'+edge+'" stroke-width=".65"/><circle cx="120" cy="63.5" r="6.4" fill="url(#slv-loq-knob)" stroke="'+edge+'" stroke-width=".55"/>';
    const r=pure?(W-15)/2:(W-10)/2;
    return face+knob+'</defs><g data-view="front" data-model="'+(pure?'loqed_pure':'loqed_touch')+'" data-finish="'+(dark?'black':'silver')+'"><rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'" rx="1.5" fill="url(#slv-loq-face)" stroke="'+edge+'" stroke-width=".8"/><rect x="'+(X+1.5)+'" y="'+(Y+1.5)+'" width="'+(W-3)+'" height="'+(H-3)+'" rx="1" fill="none" stroke="'+hi+'" stroke-opacity=".38"/>'+inset+lever+'<circle cx="120" cy="'+cy+'" r="'+(r+.9)+'" fill="#141618" stroke="'+edge+'" stroke-width=".5"/><circle cx="120" cy="'+cy+'" r="'+r+'" fill="url(#slv-loq-knob)"/><text x="120" y="'+(pure?145:24)+'" text-anchor="middle" fill="'+(dark?'#999da3':'#787d83')+'" font-size="'+(pure?8:5.5)+'" letter-spacing=".4">LOQED</text></g>';
  };
  const isLoqed=m=>m==='loqed_touch'||m==='loqed_pure';
  const loqedReady=s=>!!s&&String(s.entity_id||'').startsWith('lock.')&&['locked','unlocked','open'].includes(s.state);
  const loqedOpen=s=>loqedReady(s)&&Number.isInteger(s.attributes?.supported_features)&&(s.attributes.supported_features&1)===1;

  const DRAWN = {
    loqed_touch:{name:'Shelly LOQED Touch Smart Lock',fin:['silver','black'],a:[0,0],led:'loqed',art:loqedArt(false),sides:{inside:{turn:[120,113,13],w:35},outside:{turn:[120,92,33],w:28}}},
    loqed_pure:{name:'Shelly LOQED Pure',fin:['silver','black'],a:[0,0],led:'loqed',art:loqedArt(true),turn:[120,40,23],w:34},
    yale_linus_l2: { name: 'Yale Linus L2', fin: ['black', 'silver'], turn: [120, 39.6, 26], a: [0, -90], led: 'none', w: 27, art: linusL2 },
    // sides: what can be shown, the first is the default; arc: half the angle of the arrow, up: the arrow points up to lock
    yale_conexis: { name: 'Yale Conexis L1 / L2', fin: ['chrome', 'brass', 'nickel', 'black', 'white'], a: [0, -90], led: 'rg cx', art: conexis, sides: {
      outside: { turn: [91.4, 75, 70], w: 14, sx: 91.4, arc: 20, up: true, wave: 26 }, inside: { turn: [147.5, 98.6, 9], w: 12, sx: 147.5 }, both: { turn: [103.5, 98.6, 9], w: 44 } } },
    yale_keyless_connected: { name: 'Yale Keyless Connected', fin: ['chrome', 'brass', 'nickel', 'black'], turn: [120, 130.4, 26], a: [0, -90], led: 'kc', w: 32, art: keyless },
    august_wifi: { name: 'August Wi-Fi Smart Lock (4th gen.)', fin: ['silver', 'black'], turn: [120, 95, 66], a: [90, 0], led: 'rg', w: 40, art: augustWifi },
    august_pro: { name: 'August Smart Lock Pro (3rd gen.)', fin: ['silver', 'gray'], turn: [120, 93, 74], a: [90, 0], led: 'rg', w: 40, art: augustPro },
    tedee_go: { name: 'Tedee GO', fin: ['silver', 'black'], turn: [120, 92, 70], a: [0, -90], led: 'rg off td', w: 40, art: tedee(70, 11) },
    tedee_pro: { name: 'Tedee PRO', fin: ['silver', 'black'], turn: [120, 92, 55.3], a: [0, -90], led: 'rg off td', w: 34, art: tedee(55.3, 5) },
    schlage_encode: { name: 'Schlage Encode', fin: ['nickel', 'black'], turn: [79, 129, 26], a: [90, 0], led: 'key', w: 72, art: schlage(false) },
    schlage_encode_plus: { name: 'Schlage Encode Plus', fin: ['nickel', 'black'], turn: [79, 129, 26], a: [90, 0], led: 'key', w: 72, art: schlage(true) },
    switchbot_lock: { name: 'SwitchBot Lock', fin: ['black', 'silver'], turn: [120, 123.6, 34], a: [0, -90], led: 'sb', w: 40, art: sbLock },
    switchbot_lock_pro: { name: 'SwitchBot Lock Pro', fin: ['black', 'silver'], turn: [120, 125.6, 31], a: [0, -90], led: 'sb', w: 38, art: sbPro },
    switchbot_lock_ultra: { name: 'SwitchBot Lock Ultra', fin: ['black', 'silver'], turn: [120, 125.6, 35], a: [0, -90], led: 'sbu', w: 40, art: sbUltra },
    salto_xs4_original: { name: 'Salto XS4 Original+', fin: ['steel', 'brass', 'bronze', 'black'], turn: [89, 77, 70], a: [0, 0], led: 'rg cx sal', w: 15, sx: 89, wave: 26, art: salto(false) },
    salto_xs4_one: { name: 'Salto XS4 One', fin: ['steel', 'brass', 'bronze', 'black'], turn: [88.9, 78.5, 70], a: [0, 0], led: 'rg cx sal', w: 15, sx: 88.9, wave: 26, art: salto(true) },
    aqara_u50: { name: 'Aqara Smart Lock U50', fin: ['black'], turn: [120, 88, 44], a: [0, 0], led: 'rg cx na', w: 43, art: aqaraU1(false) },
    aqara_u100: { name: 'Aqara Smart Lock U100', fin: ['silver'], a: [0, -90], led: 'rg cx', art: aqaraU1(true), sides: { outside: { turn: [120, 88, 44], w: 43, led: 'rg cx na' }, inside: { turn: [120, 127.4, 28], w: 43 } } },
    aqara_u200: { name: 'Aqara Smart Lock U200', fin: ['silver', 'black'], a: [0, -90], led: 'rg cx', art: aqaraU200, sides: {
      both: { turn: [97, 42.9, 26], w: 58 }, outside: { turn: [120, 88, 40], w: 23, led: 'rg cx na' }, inside: { turn: [120, 42.9, 26], w: 32 } } },
    aqara_u200_lite: { name: 'Aqara Smart Lock U200 Lite', fin: ['white'], turn: [120, 42.9, 26], a: [0, -90], led: 'rg cx', w: 32, art: (f) => aqaraU200(f, 'inside') },
    aqara_u300: { name: 'Aqara Smart Lock U300', fin: ['black'], turn: [86, 124, 70], a: [0, 0], led: 'rg cx sal low', w: 34, sx: 86, wave: 30, art: aqaraU300 },
    aqara_u400: { name: 'Aqara Smart Lock U400', fin: ['black'], turn: [120, 88, 44], a: [0, 0], led: 'rg cx na', w: 37, art: aqaraU400 },
    eufy_c210: { name: 'eufy Smart Lock C210', fin: ['black'], a: [0, -90], led: 'rg cx', art: eufyC2(false), sides: {
      outside: { turn: [120, 90, 44], w: 34, led: 'rg cx na' }, inside: { turn: [120, 122, 19], w: 35 }, both: { turn: [156, 122, 19], w: 70 } } },
    eufy_c220: { name: 'eufy Smart Lock C220', fin: ['black', 'nickel'], tone: { nickel: 'champagne' }, a: [0, -90], led: 'rg cx', art: eufyC2(true), sides: {
      outside: { turn: [120, 90, 44], w: 34, led: 'rg cx na' }, inside: { turn: [120, 122, 19], w: 35 }, both: { turn: [156, 122, 19], w: 70 } } },
    eufy_c30: { name: 'eufy Smart Lock C30', fin: ['black'], a: [0, -90], led: 'rg cx', art: eufyC30, sides: {
      outside: { turn: [120, 90, 44], w: 43, led: 'rg cx na' }, inside: { turn: [120, 122, 19], w: 35 }, both: { turn: [157, 122, 19], w: 70 } } },
    eufy_c33: { name: 'eufy Smart Lock C33', fin: ['black', 'nickel'], tone: { nickel: 'champagne' }, turn: [158, 131, 70], a: [0, 0], led: 'rg cx sal low', w: 34, sx: 158, wave: 26, art: eufyC33 },
    eufy_touch: { name: 'eufy Smart Lock Touch / S230 / S231', fin: ['black'], a: [0, -90], led: 'rg cx', art: eufyTouch, sides: {
      outside: { turn: [120, 90, 44], w: 35, led: 'rg cx na' }, inside: { turn: [120, 122, 19], w: 35 }, both: { turn: [156, 122, 19], w: 70 } } },
    eufy_s330: { name: 'eufy Video Smart Lock S330', fin: ['black'], a: [0, -90], led: 'rg cx', art: eufyS330, sides: {
      outside: { turn: [120, 90, 44], w: 32, led: 'rg cx na' }, inside: { turn: [120, 122, 19], w: 35 }, both: { turn: [156, 122, 19], w: 70 } } },
    eufy_familock: { name: 'eufy FamiLock S3 / E34', fin: ['black'], turn: [120, 90, 44], a: [0, 0], led: 'rg cx na', w: 32, art: eufyFami },
    eufy_e110: { name: 'eufy Retrofit Smart Lock E110', fin: ['black'], a: [0, -90], led: 'rg cx', art: eufyRetro(false), sides: {
      both: { turn: [97, 133, 24], w: 60 }, outside: { turn: [120, 88, 44], w: 38, led: 'rg cx na' }, inside: { turn: [120, 133, 24], w: 33 } } },
    eufy_e130: { name: 'eufy Retrofit Smart Lock E130', fin: ['silver'], a: [0, -90], led: 'rg cx', art: eufyRetro(true), sides: {
      both: { turn: [97, 133, 24], w: 60 }, outside: { turn: [120, 88, 44], w: 38, led: 'rg cx na' }, inside: { turn: [120, 133, 24], w: 33 } } },
  };
  const isDrawn = (m) => Object.prototype.hasOwnProperty.call(DRAWN, m);
  // around the lock: the halo, the waves and the signs (padlock, door, jam, battery) are those of the photo models
  const drawnSVG = (M, label, finish, side) => {
    const show = M.sides && (Object.prototype.hasOwnProperty.call(M.sides, side) ? side : Object.keys(M.sides)[0]), D = show ? { ...M, ...M.sides[show] } : M;
    const fin = D.fin.includes(finish) ? finish : D.fin[0], f = FIN[(D.tone && D.tone[fin]) || fin], [cx, cy, r] = D.turn, q = r + 7, arc = (D.arc || 45) * Math.PI / 180, n = (v) => v.toFixed(1), p = (a, l = 0, t = 0) => `${n(cx + q * Math.cos(a) + l * Math.cos(t))} ${n(cy + q * Math.sin(a) + l * Math.sin(t))}`;
    // arrow head at the end a of the arc, e: 1 at the bottom, -1 at the top
    const head = (cls, e) => { const a = e * arc, back = a - e * Math.PI / 2; return `<path class="${cls}" d="M${p(a, 6.4, back - Math.PI / 4)} L${p(a)} L${p(a, 6.4, back + Math.PI / 4)}"/>`; };
    return `<svg class="slv-stage" viewBox="0 0 240 180" role="img" aria-label="${esc(label)}"><defs>${DEFS}</defs>
      <ellipse class="sl-aura" cx="120" cy="94" rx="${D.sx ? 86 : D.w + 60}" ry="98" fill="url(#slaurag)"/>
      <ellipse cx="${D.sx || 120}" cy="170" rx="${D.w}" ry="4" fill="#000" fill-opacity=".16"/>
      ${['', ' w2', ' w3'].map((w) => `<circle class="sl-wave${w}" cx="${cx}" cy="${cy}" r="${D.wave || Math.min(r, 44)}"/>`).join('')}
      <g class="sl-dev"><g class="slv ${D.led}" style="--slv-a:${D.a[0]}deg;--slv-b:${D.a[1] - D.a[0]}deg"><defs>${D.art(f, show)}</g>
        <g class="slv-arr"><path d="M${p(-arc)} A${q} ${q} 0 0 1 ${p(arc)}"/>${head(D.up ? 'slv-dn' : 'slv-up', -1)}${head(D.up ? 'slv-up' : 'slv-dn', 1)}</g>
      </g>
${SIGNS}
    </svg>`;
  };
  const SVG = (model0, label, finish, side) => {
    if (isDrawn(model0)) return drawnSVG(DRAWN[model0], label, finish, side);
    // modèle limité aux modèles connus (sinon défaut) et identifiant réduit à [a-z0-9_-] : il sert dans les id / url(#…) du SVG
    const model = Object.prototype.hasOwnProperty.call(MODELS, model0) ? String(model0).toLowerCase().replace(/[^a-z0-9_-]/g, '_') : 'nuki_3_pro';
    const M = MODELS[model] || MODELS.nuki_3_pro, [rx0, ry0, rrx, rry] = M.ring, [dx, dy, drx, dry] = M.disc;
    // reflets du disque : secteurs clairs dessinés autour de (0, 0), étirés en ellipse, qui tournent
    const wedges = [0, 180].map((a) => `<path d="M0 0 L${Math.cos((a - 22) * Math.PI / 180) * 80} ${Math.sin((a - 22) * Math.PI / 180) * 80} A80 80 0 0 1 ${Math.cos((a + 22) * Math.PI / 180) * 80} ${Math.sin((a + 22) * Math.PI / 180) * 80}Z" fill="url(#slglint)"/>`).join('');
    return `<svg viewBox="0 0 240 180" role="img" aria-label="${esc(label)}"><defs>${DEFS}
      <clipPath id="sldisc-${model}"><ellipse cx="${dx}" cy="${dy}" rx="${drx}" ry="${dry}"/></clipPath>
      <clipPath id="slbtnc-${model}"><ellipse cx="${rx0}" cy="${ry0}" rx="${rrx - 1.5}" ry="${rry - 1.5}"/></clipPath></defs>
      <ellipse class="sl-aura" cx="${dx}" cy="${dy + 6}" rx="${drx + 46}" ry="${dry + 34}" fill="url(#slaurag)"/>
      <ellipse cx="${M.shadow || dx + 6}" cy="170" rx="${Math.max(drx + 8, 46)}" ry="5" fill="#000" fill-opacity=".16"/>
      ${['', ' w2', ' w3'].map((w) => `<ellipse class="sl-wave${w}" cx="${rx0}" cy="${ry0}" rx="${rrx + 4}" ry="${rry + 4}"/>`).join('')}
      <g class="sl-dev">${M.art}
          <g clip-path="url(#sldisc-${model})"><g transform="translate(${dx} ${dy}) scale(${(drx / dry).toFixed(3)} 1)"><g class="sl-spin"><g class="sl-sheen">${wedges}</g></g></g></g>
          <g clip-path="url(#slbtnc-${model})"><g transform="translate(${rx0} ${ry0}) scale(${(rrx / rry).toFixed(3)} 1)"><g class="sl-spin"><g class="sl-sheen">${wedges.replace(/80/g, '40')}</g></g></g></g>
          <ellipse class="sl-halo" cx="${rx0}" cy="${ry0}" rx="${rrx}" ry="${rry}"/>
          <ellipse class="sl-ring" cx="${rx0}" cy="${ry0}" rx="${rrx}" ry="${rry}"/>
          <g class="sl-arrows" style="transform-box:view-box;transform-origin:${dx}px ${dy}px">
            <path d="M${dx - drx - 6} ${dy - 10} A${drx + 6} ${dry + 6} 0 0 1 ${dx - 10} ${dy - dry - 6}"/><path d="M${dx - 16} ${dy - dry - 10} L${dx - 10} ${dy - dry - 6} L${dx - 16} ${dy - dry - 1}"/>
          </g>
        </g>
${SIGNS}
    </svg>`;
  };

  const TILES = [['battery', 'mdi:battery', 'show_battery'], ['door', 'mdi:door', 'show_door'], ['since', 'mdi:clock-outline', 'show_since']];
  const STATES = ['locked', 'unlocked', 'locking', 'unlocking', 'open', 'opening', 'jammed'];

  // Verified Nuki retrofit models not already in the legacy photo picker. Some
  // generations intentionally share the same physical shell; the choice is cosmetic.
  // Z-Wave JS identifies a device family, not its trim or finish. These are
  // original cosmetic exteriors, explicitly selected by the user.
  const ZWAVE_FINISHES={
    black:{label:'Black',edge:'#12171c',base:'#30343a',light:'#656a6e',dark:'#202328',key:'#262a2e'},
    satin_nickel:{label:'Satin Nickel',edge:'#8b847e',base:'#c6beb5',light:'#f2ede5',dark:'#aca398',key:'#d6d9da'},
    venetian_bronze:{label:'Venetian Bronze',edge:'#1c1717',base:'#332b2a',light:'#69534c',dark:'#1e1819',key:'#d6d8d7'},
    lifetime_polished_brass:{label:'Lifetime Polished Brass',edge:'#806125',base:'#d1ab4f',light:'#fff0ac',dark:'#9e7a2b',key:'#d9dbd9'},
    polished_chrome:{label:'Polished Chrome',edge:'#6d777e',base:'#c8d1d7',light:'#ffffff',dark:'#67727c',key:'#e2e5e7'},
    satin_chrome:{label:'Satin Chrome',edge:'#838c91',base:'#b9c2c6',light:'#eef2f4',dark:'#919ca2',key:'#dfe5e7'},
    matte_black:{label:'Matte Black',edge:'#16191b',base:'#2e3134',light:'#51565a',dark:'#1d2022',key:'#dce0e1'}
  };
  const ZWAVE_MODELS=Object.fromEntries([
    ['ultraloq_u_bolt_zwave','ULTRALOQ U-Bolt Z-Wave','ubolt',['black','satin_nickel']],
    ['ultraloq_u_bolt_pro_zwave','ULTRALOQ U-Bolt Pro Z-Wave','ubolt_pro',['black']],
    ['kwikset_910_traditional','Kwikset SmartCode 910 Traditional Z-Wave','910trl',['satin_nickel','venetian_bronze','lifetime_polished_brass']],
    ['kwikset_910_contemporary','Kwikset SmartCode 910 Contemporary Z-Wave','910cnt',['satin_nickel','venetian_bronze','lifetime_polished_brass','polished_chrome','satin_chrome']],
    ['kwikset_914_traditional','Kwikset SmartCode 914 Traditional Z-Wave','914trl',['satin_nickel','venetian_bronze','lifetime_polished_brass']],
    ['kwikset_914_contemporary','Kwikset SmartCode 914 Contemporary Z-Wave','914cnt',['satin_nickel','venetian_bronze','polished_chrome','matte_black']],
    ['kwikset_916_traditional','Kwikset SmartCode 916 Traditional Z-Wave','916trl',['satin_nickel','venetian_bronze','lifetime_polished_brass']],
    ['kwikset_916_contemporary','Kwikset SmartCode 916 Contemporary Z-Wave','916cnt',['satin_nickel','venetian_bronze','polished_chrome','matte_black']],
    ['kwikset_620_traditional','Kwikset Home Connect 620 Traditional Z-Wave','620trl',['satin_nickel','venetian_bronze','lifetime_polished_brass']],
    ['kwikset_620_contemporary','Kwikset Home Connect 620 Contemporary Z-Wave','620cnt',['satin_nickel','venetian_bronze','polished_chrome','matte_black']]
  ].flatMap(([key,name,shape,finishes])=>finishes.map(finish=>[
    key+'_'+finish,{name:name+' · '+ZWAVE_FINISHES[finish].label,shape,finish,family:'zwave'}
  ])));

  const NATIVE = Object.freeze(Object.assign(Object.create(null),Object.fromEntries([
    ['nuki_1_black','Nuki Smart Lock 1st Gen · Black','silver','black','aa'],
    ['nuki_2_black','Nuki Smart Lock 2.0 · Black','silver','black','aa'],
    ['nuki_2_white','Nuki Smart Lock 2.0 · Limited White','silver','white','aa'],
    ['nuki_3_white','Nuki Smart Lock 3.0 · White','white','white','aa'],
    ['nuki_3_pro_black','Nuki Smart Lock 3.0 Pro · Black','silver','black','pack'],
    ['nuki_4_white','Nuki Smart Lock 4th Gen · White','white','white','aa'],
    ['nuki_4_pro_black','Nuki Smart Lock Pro 4th Gen · Black','silver','black','pack'],
    ['nuki_4_pro_white','Nuki Smart Lock Pro 4th Gen · White','silver','white','pack'],
    ['nuki_go_white','Nuki Smart Lock Go · White','white','white','aa'],
    ['nuki_ultra_black_ring','Nuki Smart Lock Ultra · Black Base Ring','silver','black','ultra'],
    ['nuki_ultra_white_ring','Nuki Smart Lock Ultra · White Base Ring','silver','white','ultra']
  ].map(([key,name,knob,finish,shape])=>[key,{name,knob,finish,shape}])),ZWAVE_MODELS));
  const NATIVE_KEYS=['entity','entity_battery','entity_battery_critical','entity_battery_charging'];
  const NATIVE_CSS=`
ha-card.sl-native{container-type:inline-size;padding:12px;--sl-native-state:var(--secondary-text-color,#81909c)}
.sl-native.locked,.sl-native.locking{--sl-native-state:var(--appliance-ok-color,#38995d)}
.sl-native.unlocked,.sl-native.unlocking{--sl-native-state:var(--appliance-warn-color,#c58824)}
.sl-native.open,.sl-native.opening{--sl-native-state:var(--appliance-cold-color,#3386c9)}
.sl-native.jammed{--sl-native-state:var(--appliance-error-color,#d64d41)}
.sl-native .title{font-size:13px;min-width:min(100%,8em);-webkit-line-clamp:3}
.sl-native.zwave-native .title{display:block;-webkit-line-clamp:unset;overflow:visible;overflow-wrap:anywhere}
.sl-native .badge{background:color-mix(in srgb,var(--sl-native-state) 15%,transparent);color:var(--sl-native-state);max-width:100%;white-space:normal;overflow-wrap:anywhere}
.sl-native .native-stage{display:grid;grid-template-columns:minmax(70px,54%) minmax(0,1fr);gap:8px;align-items:center;margin-top:8px}
.sl-native svg.native-front{height:calc(190px * var(--illus-scale,1));width:100%;display:block;overflow:visible;cursor:pointer}
.sl-native .native-info{display:grid;gap:7px;min-width:0}
.sl-native .native-state{display:flex;justify-content:center;align-items:center}
.sl-native .native-symbol{width:48px;height:48px;overflow:visible;display:block}
.sl-native .native-symbol .native-frame{stroke:var(--sl-native-state);stroke-width:2;fill:none;opacity:.3}
.sl-native .native-symbol .native-motion{stroke:var(--sl-native-state);stroke-width:2;stroke-dasharray:18 8;fill:none;opacity:0;transform-origin:24px 24px}
.sl-native.locking .native-motion,.sl-native.unlocking .native-motion,.sl-native.opening .native-motion{opacity:1;animation:nukiStateMotion 1.8s linear infinite}
.sl-native.unlocking .native-motion{animation-direction:reverse}
.sl-native .native-symbol .native-glyph{stroke:var(--sl-native-state);stroke-width:1.9;fill:none;stroke-linecap:round;stroke-linejoin:round}
.sl-native .native-symbol .native-glyph text{stroke:none;fill:var(--sl-native-state);font:600 20px sans-serif}
.sl-native .native-tile{background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:8px 7px;min-width:0;cursor:pointer}
.sl-native .native-tile[aria-disabled=true]{cursor:default}
.sl-native .native-label{font-size:10px;color:var(--secondary-text-color);overflow-wrap:anywhere}
.sl-native .native-value{font-size:19px;font-weight:650;line-height:1.25;color:var(--primary-text-color);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.sl-native .native-detail{font-size:11px;line-height:1.3;color:var(--secondary-text-color);overflow-wrap:anywhere}
.sl-native .native-alert{color:var(--appliance-warn-color,#b27d28)}
.sl-native [hidden]{display:none!important}
@container(max-width:170px){.sl-native .native-stage{grid-template-columns:1fr;gap:4px;margin-top:5px}.sl-native svg.native-front{height:calc(155px * var(--illus-scale,1))}.sl-native .native-info{grid-template-columns:minmax(40px,.7fr) minmax(0,1fr);gap:4px;align-items:center}.sl-native .native-symbol{width:39px;height:39px}.sl-native .native-tile{padding:6px 5px}.sl-native .native-value{font-size:16px}}
@keyframes nukiStateMotion{to{transform:rotate(360deg)}}
.sl-native.zwave-report-change .native-frame{animation:zwaveReportMotion .8s ease-out 1}
@keyframes zwaveReportMotion{0%{stroke-width:4;opacity:.9}100%{stroke-width:2;opacity:.3}}
@media(prefers-reduced-motion:reduce){.sl-native *{animation:none!important;transition:none!important}}
`;
  const zwaveFront=(key,m)=>{
    const isU=m.shape.startsWith('ubolt'),f=isU&&m.finish==='satin_nickel'?{...ZWAVE_FINISHES[m.finish],edge:'#838e94',base:'#c8ced1',light:'#f1f3f4',dark:'#a0a9ad'}:ZWAVE_FINISHES[m.finish],pro=m.shape==='ubolt_pro',
      traditional=m.shape.endsWith('trl'),k910=m.shape.startsWith('910'),k914=m.shape.startsWith('914'),
      k916=m.shape.startsWith('916'),k620=m.shape.startsWith('620'),
      dark=m.finish==='black'||m.finish==='venetian_bronze'||m.finish==='matte_black',
      high=f.light,mid=f.base,edge=f.edge,bodyDark=f.dark;
    const surfaceDefs=`<linearGradient id="zwl-surface" x1="0" y1=".05" x2=".98" y2=".96"><stop stop-color="${edge}"/><stop offset=".16" stop-color="${high}"/><stop offset=".45" stop-color="${mid}"/><stop offset=".8" stop-color="${bodyDark}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
      <linearGradient id="zwl-bevel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${high}"/><stop offset=".28" stop-color="${mid}"/><stop offset=".56" stop-color="${edge}"/><stop offset="1" stop-color="${high}"/></linearGradient>
      <linearGradient id="zwl-disc" x1="0" y1=".04" x2=".93" y2=".95"><stop stop-color="${edge}"/><stop offset=".25" stop-color="${high}"/><stop offset=".5" stop-color="${mid}"/><stop offset=".65" stop-color="${bodyDark}"/><stop offset=".82" stop-color="${high}"/><stop offset="1" stop-color="${edge}"/></linearGradient>
      <linearGradient id="zwl-key" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#eef2f2"/><stop offset="1" stop-color="#b8c1c5"/></linearGradient>
      <linearGradient id="zwl-darkkey" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#42474b"/><stop offset=".4" stop-color="#30343a"/><stop offset="1" stop-color="#1d2024"/></linearGradient>
      <linearGradient id="zwl-touch" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#292f35"/><stop offset=".28" stop-color="#0c1117"/><stop offset="1" stop-color="#171b21"/></linearGradient>
      <radialGradient id="zwl-shadow"><stop stop-color="#263341" stop-opacity=".3"/><stop offset="1" stop-color="#263341" stop-opacity="0"/></radialGradient>`;
    const keyhole=(cx,cy,r,darkMetal=false)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${darkMetal?'#34363a':'#a4aaac'}" stroke="${darkMetal?'#15181b':'#70797d'}" stroke-width=".65"/>
      <path d="M${cx-1.2} ${cy-r*.64} H${cx+1.4} V${cy+r*.60} H${cx-1.4}Z" fill="#171c20"/><circle cx="${cx-2.8}" cy="${cy+r*.14}" r=".75" fill="#292e31"/>`;
    const cylinder=(cy,r)=>`<circle cx="70" cy="${cy}" r="${r+1.5}" fill="${edge}" opacity=".6"/><circle cx="70" cy="${cy}" r="${r}" fill="url(#zwl-disc)" stroke="${edge}" stroke-width=".75"/>
      <circle cx="70" cy="${cy+1}" r="${r*.75}" fill="url(#zwl-surface)" stroke="${edge}" stroke-width=".65"/>
      ${k620?'':`<text x="70" y="${cy-r*.28}" text-anchor="middle" font-size="5.1" font-style="italic" font-weight="700" fill="${dark?'#7d7976':'#68675f'}">Kwikset</text>`}
      ${keyhole(70,cy+r*.18,r*.30,dark)}<path d="M${70-r*.72} ${cy-r*.63}A${r*.96} ${r*.96} 0 0 1 ${70+r*.72} ${cy-r*.63}" stroke="#fff" opacity=".45" stroke-width=".7" fill="none"/>`;
    const padlock=(x,y,c)=>`<rect x="${x-2.1}" y="${y-1}" width="4.2" height="3.8" rx=".55" fill="${c}"/><path d="M${x-1.5} ${y-1}V${y-2.2}a1.5 1.5 0 0 1 3 0v1.2" fill="none" stroke="${c}" stroke-width=".8"/>`;
    const button=(x,y,w,h,label,shape='rect',darkKey=false,brand=false)=>{
      const ct=darkKey?'#d6dcde':'#202327',fill=darkKey?'url(#zwl-darkkey)':'url(#zwl-key)',rx=shape==='oval'?w/2:shape==='round'?w/2:Math.min(3,h*.22);
      return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${darkKey?'#171b1f':edge}" stroke-width=".8"/>
      ${label==='lock'?padlock(x,y,ct):`<text x="${x}" y="${y+(brand?1.65:2.1)}" font-size="${brand?4.4:6.8}" font-weight="700" font-style="${brand?'italic':'normal'}" text-anchor="middle" fill="${ct}">${label}</text>`}`;
    };
    let art='',view='0 0 140 170';
    if(isU){
      view='0 0 140 150';
      // 75 mm square exterior, numeric buttons placed exactly as the OEM front;
      // the non-Pro key cylinder is visible, the Pro fingerprint disc is dormant.
      const silver=m.finish==='satin_nickel',kk=silver?'#d4d9dc':'#41464b',positions=[[39,106,'1'],[27,87,'2'],[27,65,'3'],[39,46,'4'],[57,33,'5'],[83,33,'6'],[101,46,'7'],[113,65,'8'],[113,87,'9'],[101,106,'0']];
      art=`<ellipse cx="70" cy="137" rx="53" ry="5.5" fill="url(#zwl-shadow)"/>
        <rect x="16" y="21" width="108" height="108" rx="19" fill="${edge}" opacity=".85"/>
        <rect x="16" y="18" width="108" height="108" rx="18" fill="url(#zwl-surface)" stroke="${edge}" stroke-width=".85"/>
        <path d="M19 35Q19 21 34 21H107" fill="none" stroke="#fff" stroke-width=".85" opacity=".38"/>
        ${positions.map(([x,y,n])=>button(x,y,12.2,12.2,n,'round',true)).join('')}
        <circle cx="70" cy="76" r="34" fill="${silver?'#8d9498':'#20252a'}" stroke="${edge}" stroke-width=".8"/>
        <circle cx="70" cy="76" r="29.5" fill="${pro?'#3b4146':kk}" stroke="${silver?'#c7cccf':'#11171b'}" stroke-width=".9"/>
        ${pro?`<circle cx="70" cy="76" r="25" fill="none" stroke="#565c63" stroke-width="1.4"/><circle cx="70" cy="76" r="14" fill="#333a40" stroke="#c4cdd1" stroke-width="1.1"/><circle cx="70" cy="76" r="11.3" fill="#363b40" stroke="#2a3035" stroke-width=".5"/>`:
          `<text x="70" y="66" text-anchor="middle" font-size="6.4" font-weight="700" font-style="italic" fill="${silver?'#a0a9ad':'#262a2d'}">ULTRALOQ</text>${keyhole(70,86,11,!silver)}`}
        <rect x="51" y="112" width="38" height="10" rx="5" fill="url(#zwl-darkkey)" stroke="#171c20" stroke-width=".65"/>
        <text x="70" y="119" text-anchor="middle" font-size="5.3" font-style="italic" font-weight="700" fill="#dce0e2">ULTRALOQ</text>`;
    }else{
      const x=k916?35:k910?32:29,w=140-2*x,top=k916?5:k910?14:7,bottom=k916?164:k910?156:162,
        shell=traditional?(k910?`M${x} ${top+23}Q${x+10} ${top+18} ${x+15} ${top+10}Q70 ${top-8} ${140-x-15} ${top+10}Q${140-x-10} ${top+18} ${140-x} ${top+23}V${bottom-23}Q${140-x-10} ${bottom-18} ${140-x-15} ${bottom-10}Q70 ${bottom+8} ${x+15} ${bottom-10}Q${x+10} ${bottom-18} ${x} ${bottom-23}Z`:
          `M${x} ${top+13}Q${x+16} ${top+12} 55 ${top+3}Q70 ${top-4} 85 ${top+3}Q${140-x-16} ${top+12} ${140-x} ${top+13}V${bottom-13}Q${140-x-16} ${bottom-12} 85 ${bottom-3}Q70 ${bottom+4} 55 ${bottom-3}Q${x+16} ${bottom-12} ${x} ${bottom-13}Z`):
        `M${x+2} ${top}H${140-x-2}Q${140-x} ${top} ${140-x} ${top+2}V${bottom-2}Q${140-x} ${bottom} ${140-x-2} ${bottom}H${x+2}Q${x} ${bottom} ${x} ${bottom-2}V${top+2}Q${x} ${top} ${x+2} ${top}Z`;
      const inset=k914&&traditional?1.8:0;
      const kC=k916?132:k910?116:128,rad=k910?29:k916?26:29,
        face=`<path d="${shell}" fill="url(#zwl-bevel)" stroke="${edge}" stroke-width="1.25"/><path d="${shell}" transform="translate(70 ${(top+bottom)/2}) scale(.94 .95) translate(-70 -${(top+bottom)/2})" fill="url(#zwl-surface)" stroke="${high}" stroke-opacity=".43" stroke-width=".7"/>${inset?`<path d="${shell}" transform="translate(70 ${(top+bottom)/2}) scale(.90 .91) translate(-70 -${(top+bottom)/2})" fill="none" stroke="${edge}" stroke-width=".65"/>`:''}`;
      let keys='';
      if(k910&&traditional){
        keys=[[70,36,'5 6'],[55,48,'3 4'],[85,48,'7 8'],[70,57,'lock'],[51,68,'1 2'],[89,68,'9 0']].map(([a,b,n])=>button(a,b,15.4,15.4,n,'round')).join('');
      }else if(k910){
        keys=['1 2','3 4','5 6','7 8','lock','9 0'].map((n,i)=>button(46+(i%3)*24,38+Math.floor(i/3)*20,20,16,n)).join('');
      }else if(k916){
        // The touchscreen is dark; HA lock state does not describe numbers lit,
        // user PINs, a backlight, keypad activity, or a physical display mode.
        const p=traditional?`M${x+7} ${top+19}Q70 ${top-3} ${140-x-7} ${top+19}V111L${140-x-13} 115Q70 94 ${x+13} 115L${x+7} 111Z`:
          `M${x+8} ${top+9}H${140-x-8}V112H${x+8}Z`;
        keys=`<path d="${p}" fill="url(#zwl-touch)" stroke="#171b20" stroke-width=".85"/><path d="M${x+11} ${top+20}L${x+30} ${top+11}L${x+11} 69Z" fill="#fff" opacity=".028"/>`;
      }else{
        const darkKey=k914&&!traditional;
        keys=button(70,36,k620?31:27,14,k620?'Kwikset':'lock',traditional&&k914?'oval':'rect',darkKey,k620)+
          Array.from({length:10},(_,i)=>button(42+(i%5)*14,56+Math.floor(i/5)*18,traditional&&k914?11:10.5,14.5,String((i+1)%10),traditional&&k914?'oval':'rect',darkKey)).join('');
      }
      art=`<ellipse cx="70" cy="${bottom+3}" rx="${w*.52}" ry="4.5" fill="url(#zwl-shadow)"/><path d="${shell}" transform="translate(0 1.5)" fill="${bodyDark}" stroke="${edge}" stroke-width=".65"/>${face}${keys}${cylinder(kC,rad)}`;
    }
    return `<svg class="native-front" viewBox="${view}" data-model="${window.applianceEsc(key)}" data-finish="${window.applianceEsc(m.finish)}" data-view="front" role="img" aria-label="${window.applianceEsc(m.name)}">
      <defs>${surfaceDefs}</defs>${art}</svg>`;
  };

  const nativeFront=(key,m)=>{
    if(m.family==='zwave')return zwaveFront(key,m);
    const white=m.finish==='white',ultra=m.shape==='ultra',silver=m.knob==='silver',pack=m.shape==='pack',
      bodyEdge=white?'#a5b1b7':'#15181c',bodyHigh=white?'#f7f8f8':'#45484b',bodyLow=white?'#d1d6d8':'#24272b',
      buttonEdge=silver?'#777f85':'#aab3b7';
    const brush=(cx,cy,r)=>Array.from({length:32},(_,i)=>{
      const angle=(i/32)*Math.PI*2,other=angle+Math.PI/16;
      return `<path d="M${cx} ${cy} L${(cx+r*Math.cos(angle)).toFixed(2)} ${(cy+r*Math.sin(angle)).toFixed(2)} A${r} ${r} 0 0 1 ${(cx+r*Math.cos(other)).toFixed(2)} ${(cy+r*Math.sin(other)).toFixed(2)}Z" fill="${i%2?'#000':'#fff'}" opacity="${i%2?.017:.025}"/>`;
    }).join('');
    const disc=(cx,cy,r,metal)=>
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#nuki-${metal?'metal':'white'})" stroke="${metal?'#7c898e':'#b4bdc0'}" stroke-width=".7"/>
      ${metal?brush(cx,cy,r-.6):''}
      <circle cx="${cx}" cy="${cy}" r="${r*.51}" fill="#353c40" stroke="${buttonEdge}" stroke-width=".6"/>
      <circle cx="${cx}" cy="${cy}" r="${r*.465}" fill="url(#nuki-${metal?'inner':'white'})" stroke="${metal?'#687378':'#d9dddf'}" stroke-width=".4"/>
      ${metal?brush(cx,cy,r*.45):''}
      <path d="M${cx-r*.72} ${cy-r*.67} A${r*.97} ${r*.97} 0 0 1 ${cx+r*.72} ${cy-r*.67}" stroke="#fff" stroke-width=".7" opacity=".56" fill="none"/>`;
    return `<svg class="native-front" viewBox="0 0 140 170" data-model="${window.applianceEsc(key)}" data-finish="${window.applianceEsc(m.finish)}" data-view="front" role="img" aria-label="${window.applianceEsc(m.name)}">
      <defs><linearGradient id="nuki-body" x1="0" y1="0" x2="1" y2=".9"><stop stop-color="${bodyHigh}"/><stop offset=".35" stop-color="${white?'#edf0f1':'#33373b'}"/><stop offset="1" stop-color="${bodyLow}"/></linearGradient>
      <linearGradient id="nuki-metal" x1="0" y1=".05" x2="1" y2=".78"><stop stop-color="#666e73"/><stop offset=".22" stop-color="#b9c2c6"/><stop offset=".42" stop-color="#f0f3f4"/><stop offset=".61" stop-color="#9ca7ad"/><stop offset=".81" stop-color="#4c555e"/><stop offset="1" stop-color="#bbc5ca"/></linearGradient>
      <linearGradient id="nuki-inner" x1=".16" y1="0" x2=".92" y2="1"><stop stop-color="#667279"/><stop offset=".33" stop-color="#d7dfe1"/><stop offset=".54" stop-color="#a1aeb4"/><stop offset=".76" stop-color="#59646c"/><stop offset="1" stop-color="#c6cdd0"/></linearGradient>
      <linearGradient id="nuki-white" x1=".06" y1="0" x2=".95" y2="1"><stop stop-color="#fff"/><stop offset=".52" stop-color="#e8ecec"/><stop offset="1" stop-color="#c2cbd0"/></linearGradient>
      <linearGradient id="nuki-side" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#dce2e5"/><stop offset=".35" stop-color="#f3f5f6"/><stop offset=".6" stop-color="#a4afb5"/><stop offset="1" stop-color="#64737c"/></linearGradient>
      <radialGradient id="nuki-shadow"><stop stop-color="#253545" stop-opacity=".28"/><stop offset="1" stop-color="#253545" stop-opacity="0"/></radialGradient></defs>
      ${ultra?`<ellipse cx="70" cy="105" rx="43" ry="6" fill="url(#nuki-shadow)"/>
        <circle cx="70" cy="58" r="45" fill="#8a959a" stroke="#66747a" stroke-width=".7"/>
        ${disc(70,58,44,true)}
        <g data-view="side" aria-hidden="true"><ellipse cx="70" cy="161" rx="24" ry="4.5" fill="url(#nuki-shadow)"/>
          <rect x="49" y="119" width="42" height="41" rx="5" fill="url(#nuki-side)" stroke="#7b878e" stroke-width=".7"/>
          <path d="M85 119Q91 119 91 124V155Q91 160 85 160H84V119Z" fill="${white?'#ebeff0':'#282c32'}" stroke="${bodyEdge}" stroke-width=".6"/>
          <path d="M51 124V155" stroke="#535f64" stroke-width=".8" opacity=".75"/>
        </g>`:`<ellipse cx="70" cy="${pack?164:155}" rx="40" ry="5.5" fill="url(#nuki-shadow)"/>
        ${pack?`<rect x="38" y="143" width="64" height="16" rx="4" fill="${bodyLow}" stroke="${bodyEdge}" stroke-width=".7"/>`:''}
        <rect x="32" y="39" width="76" height="115" rx="7" fill="url(#nuki-body)" stroke="${bodyEdge}" stroke-width=".85"/>
        <path d="M34 84V146Q34 152 40 152H101" stroke="#fff" opacity=".22" fill="none" stroke-width=".7"/>
        <path d="M38 150H102" stroke="${bodyEdge}" stroke-width=".7" opacity=".45"/>
        <ellipse cx="70" cy="52" rx="38.2" ry="38.8" fill="${silver?'#929da3':'#d6dddf'}" stroke="${buttonEdge}" stroke-width=".7"/>
        ${disc(70,48,38,silver)}
        <text x="70" y="141" text-anchor="middle" font-size="8.4" font-weight="600" letter-spacing="1.4" fill="${white?'#8c9ba2':'#a2a9ae'}">NUKI</text>`}
    </svg>`;
  };
  const NATIVE_SIGNS={
    locked:'<rect x="16" y="22" width="16" height="13" rx="3"/><path d="M19 22v-5a5 5 0 0 1 10 0v5 M24 28v3"/>',
    unlocked:'<rect x="16" y="22" width="16" height="13" rx="3"/><path d="M19 22v-5a5 5 0 0 1 10 0 M24 28v3"/>',
    locking:'<path d="M14 24a10 10 0 1 1 9 10 M14 24l-1 -6 M14 24l6 -1"/><rect x="21" y="23" width="9" height="8" rx="2"/><path d="M23 23v-3a2.5 2.5 0 0 1 5 0v3"/>',
    unlocking:'<path d="M34 24a10 10 0 1 0 -9 10 M34 24l1 -6 M34 24l-6 -1"/><rect x="18" y="23" width="9" height="8" rx="2"/><path d="M20 23v-3a2.5 2.5 0 0 1 5 0"/>',
    opening:'<path d="M14 24h20 M29 19l5 5 -5 5 M18 16v16"/>',
    open:'<path d="M14 24h19 M28 19l5 5 -5 5 M16 16v16 M19 21v6"/>',
    jammed:'<path d="M24 13 L36 35 H12Z M24 21v6 M24 31h.01"/>',
    unknown:'<text x="24" y="31" text-anchor="middle">?</text>',
    unavailable:'<path d="M16 24h16"/>'
  };

  class ApplianceSmartLockCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if(NATIVE[c?.model])return {};
      return {
        _: 'battery', entity: 'lock+own', entity_battery_charging: 'binary_sensor@battery_charging', entity_battery_critical: 'binary_sensor@battery', entity_door: 'binary_sensor@door',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const lock = ids.find((i) => i.startsWith('lock.') && /nuki|serrure|lock|porte|door/i.test(i)) || ids.find((i) => i.startsWith('lock.')) || '';
      const dev = lock.split('.')[1] || '\u0000';
      return {
        entity: lock,
        entity_battery: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'battery' && i.includes(dev)) || '',
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'nuki_3_pro', battery_low: 20, confirm_open: true, show_status: true, show_buttons: true, show_battery: true, show_door: true, show_since: true, ...c };
      this.toggleAttribute("loqed-native-compact",isLoqed(this._c.model)&&this._c.compact===true);
      if(NATIVE[this._c.model]){
        this._c={...this._c,show_since:c.show_since===true,show_buttons:false,extra_controls:[],extra_tiles:[],tap_action:undefined,hold_action:undefined,double_tap_action:undefined};
        clearTimeout(this._confirmTimer);this._confirmUntil=0;
      }
      this._nativeIds=null;this._watch=null;this._zwaveLast=null;
      this._built = false;
      if(isLoqed(this._c.model)){this._confirmUntil=0;clearTimeout(this._confirmTimer);}
      if (this._hass) this._render();
    }
    set hass(h) {
      if(this._c&&NATIVE[this._c.model]){this._hass=h;this._resolveNative();if(window.applianceChanged(this,h,this._watch))this._render();return;}
      const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render();
    }
    disconnectedCallback(){this._zwaveLast=null;}
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _on(s) { return this._ok(s) && /^(on|true|open|opened|1|yes|low|charging)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _since(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 45 ? [0, 'second'] : sec < 3600 ? [Math.max(1, sec / 60), 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return n ? new Intl.NumberFormat(this._lang(), { style: 'unit', unit: u, unitDisplay: 'short' }).format(Math.floor(n)) : new Intl.RelativeTimeFormat(this._lang(), { numeric: 'auto' }).format(0, 'second'); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }
    // bouton : entité button / script, sinon service lock
    _press(id) {
      if (NATIVE[this._c?.model] || !this._hass || !id) return;
      const d = id.split('.')[0];
      const [dom, svc] = { button: ['button', 'press'], input_button: ['input_button', 'press'], script: ['script', 'turn_on'] }[d] || ['homeassistant', 'turn_on'];
      this._hass.callService(dom, svc, { entity_id: id });
    }
    _lock(svc) { if (!NATIVE[this._c?.model] && this._hass && this._c.entity) this._hass.callService('lock', svc, { entity_id: this._c.entity }); }

    _compute() {
      const c = this._c, s = this._st(c.entity);
      const raw = s ? String(s.state).toLowerCase() : 'unavailable';
      const st = STATES.includes(raw) ? raw : raw === 'unknown' ? 'unknown' : this._ok(s) ? 'unknown' : 'unavailable';
      // batterie : % (sensor), ou binary_sensor « critique » ; en charge : binary_sensor
      const bS = this._st(c.entity_battery), rawBat = this._num(bS), batBinary = !!bS && /^binary_sensor\./.test(c.entity_battery);
      const bat=isLoqed(c.model)&&(!this._ok(bS)||!/^\d+(?:\.\d+)?$/.test(String(bS?.state))||rawBat<0||rawBat>100)?NaN:rawBat;
      const crit = this._on(this._st(c.entity_battery_critical)) || (batBinary && this._on(bS));
      const low = crit || (!isNaN(bat) && bat < Number(c.battery_low));
      const charging = this._on(this._st(c.entity_battery_charging));
      const dS = this._st(c.entity_door), door = isLoqed(c.model)?!!dS&&String(c.entity_door).startsWith('binary_sensor.')&&dS.state==='on':this._on(dS);
      return { st, s, bS, bat, batBinary, crit, low, charging, dS, door };
    }

    _resolveNative(){
      const c=this._c,h=this._hass,reg=Object.values(h.entities||{}).filter(e=>e.entity_id&&e.device_id);
      const manual=key=>Object.prototype.hasOwnProperty.call(c,key),accept=(key,id)=>typeof id==='string'&&(
        key==='entity'?id.startsWith('lock.'):key==='entity_battery'?id.startsWith('sensor.')||id.startsWith('binary_sensor.'):id.startsWith('binary_sensor.'))?id:undefined;
      const selected=Array.isArray(c.device)?c.device.filter(Boolean):c.device?[c.device]:[];
      let dev=selected.length===1?selected[0]:undefined;
      if(!selected.length&&manual('entity')){
        const lock=accept('entity',c.entity);
        dev=reg.find(e=>e.entity_id===lock)?.device_id;
      }
      const mine=dev?reg.filter(e=>e.device_id===dev):[];
      const pickUnique=fn=>{const a=mine.filter(fn);return a.length===1?a[0].entity_id:undefined;};
      const cls=id=>h.states[id]?.attributes?.device_class;
      let ids={entity:manual('entity')?accept('entity',c.entity):pickUnique(e=>e.entity_id.startsWith('lock.'))};
      // No diagnostics are guessed from another device when a mapped lock points elsewhere.
      const actual=reg.find(e=>e.entity_id===ids.entity)?.device_id;
      const allow=!!dev&&(!ids.entity||actual===dev)&&mine.filter(e=>e.entity_id.startsWith('lock.')).length===1;
      for(const key of NATIVE_KEYS.slice(1)){
        if(NATIVE[c.model]?.family==='zwave'&&key==='entity_battery_charging')continue; // AA lock, no physical charging telemetry
        if(manual(key)){ids[key]=accept(key,c[key]);continue;}
        if(!allow)continue;
        ids[key]=key==='entity_battery'?pickUnique(e=>e.entity_id.startsWith('sensor.')&&cls(e.entity_id)==='battery'):
          key==='entity_battery_critical'?pickUnique(e=>e.entity_id.startsWith('binary_sensor.')&&cls(e.entity_id)==='battery'):
          pickUnique(e=>e.entity_id.startsWith('binary_sensor.')&&cls(e.entity_id)==='battery_charging');
      }
      if(!this._nativeIds||NATIVE_KEYS.some(k=>ids[k]!==this._nativeIds[k])){this._nativeIds=ids;this._watch={...ids};}
    }
    _nativeStatus(){
      const s=this._st(this._nativeIds.entity),raw=String(s?.state??'').toLowerCase();
      if(s?.attributes?.assumed_state===true)return 'unknown';
      if(!s||raw==='unavailable')return 'unavailable';
      return Object.prototype.hasOwnProperty.call(NATIVE_SIGNS,raw)?raw:'unknown';
    }
    _nativeBinary(id){
      const s=this._st(id);
      if(!s||s.attributes?.assumed_state===true||!id?.startsWith('binary_sensor.'))return null;
      return s.state==='on'?true:s.state==='off'?false:null;
    }
    _nativeBattery(){
      const ids=this._nativeIds,id=ids.entity_battery,s=this._st(id),v=String(s?.state??'').trim();
      const n=id?.startsWith('sensor.')&&s?.attributes?.unit_of_measurement==='%'&&s.attributes.assumed_state!==true&&/^[0-9]+(?:[.][0-9]+)?$/.test(v)?Number(v):NaN;
      const percent=Number.isFinite(n)&&n<=100?n:null;
      const flags=[this._nativeBinary(ids.entity_battery_critical),this._nativeBinary(id)];
      const alert=flags.includes(true)?true:flags.includes(false)?false:null;
      return {percent,alert,charging:this._nativeBinary(ids.entity_battery_charging)};
    }
    _buildNative(m){
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      root.innerHTML=`<style>${CSS}${NATIVE_CSS}</style><ha-card class="sl-native">
        <div class="head"><div class="title" id="sltitle"></div><div class="badge" id="slbadge"></div></div>
        <div class="native-stage">${nativeFront(c.model,m)}<div class="native-info">
          <div class="native-state" id="sln-state"><svg class="native-symbol" viewBox="0 0 48 48" aria-hidden="true"><circle class="native-frame" cx="24" cy="24" r="19"/><circle class="native-motion" cx="24" cy="24" r="19"/><g id="sln-glyph" class="native-glyph"></g></svg></div>
          <div class="native-tile" id="sln-battery" role="button" tabindex="0"><div class="native-label" id="sln-battery-label"></div><div class="native-value" id="sln-battery-value"></div><div class="native-detail native-alert" id="sln-battery-alert"></div><div class="native-detail" id="sln-charging"></div></div>
          <div class="native-tile" id="sln-since" role="button" tabindex="0"><div class="native-label" id="sln-since-label"></div><div class="native-value" id="sln-since-value"></div></div>
        </div></div></ha-card>`;
      const bind=(el,id)=>{
        el.addEventListener('click',()=>{const value=id();if(value)this._more(value);});
        el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const value=id();if(value)this._more(value);}});
      };
      const art=root.querySelector('.native-front');art.setAttribute('tabindex','0');bind(art,()=>this._nativeIds.entity);
      bind(root.getElementById('sln-battery'),()=>this._nativeIds.entity_battery||this._nativeIds.entity_battery_critical||this._nativeIds.entity_battery_charging);
      bind(root.getElementById('sln-since'),()=>this._nativeIds.entity);
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;
    }
    _renderNative(m){
      this._resolveNative();
      if(!this._built)this._buildNative(m);
      const c=this._c,r=this._root,card=this._card,st=this._nativeStatus(),s=this._st(this._nativeIds.entity),battery=this._nativeBattery();
      const previous=this._zwaveLast;this._zwaveLast=m.family==='zwave'&&['locked','unlocked'].includes(st)?st:null;
      card.className=`sl-native ${st}${m.family==='zwave'?' zwave-native':''}${c.animations===false||c.show_status===false?' noanim':''}`;
      // Stock Z-Wave JS lock states normally change directly. Animate the outside
      // report cue once on a known-state value change, never the actual mechanism.
      if(m.family==='zwave'&&previous&&this._zwaveLast&&previous!==st&&c.animations!==false&&c.show_status!==false){void card.offsetWidth;card.classList.add('zwave-report-change');}
      const v=c['color_'+st],custom=Array.isArray(v)&&v.length>=3?`rgb(${v.slice(0,3).map(n=>Math.max(0,Math.min(255,Math.round(Number(n)||0)))).join(',')})`:
        typeof v==='string'&&/^[#a-z0-9(),.%\s-]+$/i.test(v.trim())?v.trim():'';
      if(custom)card.style.setProperty('--sl-native-state',custom);else card.style.removeProperty('--sl-native-state');
      r.getElementById('sltitle').textContent=c.name||m.name;
      const badge=r.getElementById('slbadge');badge.textContent=this._l(st);badge.hidden=c.show_status===false;
      r.getElementById('sln-state').hidden=c.show_status===false;
      const glyph=r.getElementById('sln-glyph');
      if(glyph.dataset.state!==st){glyph.innerHTML=NATIVE_SIGNS[st];glyph.dataset.state=st;}
      const batTile=r.getElementById('sln-battery'),mapped=NATIVE_KEYS.slice(1).some(k=>this._nativeIds[k]);
      batTile.hidden=c.show_battery===false||!mapped;
      r.getElementById('sln-battery-label').textContent=this._l('battery');
      r.getElementById('sln-battery-value').textContent=battery.percent===null?'--':`${battery.percent.toLocaleString(window.applianceLocale(c,this._hass),{maximumFractionDigits:1})}%`;
      const low=r.getElementById('sln-battery-alert');const lowLabel=window.applianceEditorLabel('entity_battery_low',this._hass);
      low.textContent=battery.alert===true?lowLabel:battery.alert===false&&battery.percent===null?lowLabel+': off':'';
      low.hidden=!(battery.alert===true||battery.alert===false&&battery.percent===null);
      const charging=r.getElementById('sln-charging');charging.textContent=this._l('charging');charging.hidden=battery.charging!==true;
      const since=r.getElementById('sln-since');since.hidden=c.show_since!==true||!this._nativeIds.entity;
      r.getElementById('sln-since-label').textContent=this._l('since');
      r.getElementById('sln-since-value').textContent=st==='unknown'||st==='unavailable'?'--':this._since(s);
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}${isDrawn(this._c.model) ? CSS_DRAWN : ''}</style><ha-card><div class="idbar"></div>
        <div class="head"><div class="title"><span class="iddot"></span><span id="sltitle"></span></div><div class="badge" id="slbadge"></div></div>
        ${SVG(this._c.model, this._c.name || this._t('name'), this._c.finish, this._c.side)}
        ${isLoqed(this._c.model)?'<div class="shelly-layout-controls">':''}<div class="alert" id="slalert"></div>
        <div class="ctl" id="slctl">
          <button data-a="lock"><ha-icon icon="mdi:lock"></ha-icon><span></span></button>
          <button data-a="unlock"><ha-icon icon="mdi:lock-open-variant"></ha-icon><span></span></button>
          <button data-a="open"><ha-icon icon="mdi:door-open"></ha-icon><span></span></button>
        </div>
        <div class="ctl" id="slgo">
          <button data-a="lock_n_go"><ha-icon icon="mdi:lock-clock"></ha-icon><span></span></button>
          <button data-a="lock_n_go_unlatch"><ha-icon icon="mdi:door-open"></ha-icon><span></span></button>
        </div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      ${isLoqed(this._c.model)?'</div>':''}</ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.ctl button').forEach((b) => b.addEventListener('click', () => this._action(b.dataset.a)));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ battery: c.entity_battery || c.entity_battery_critical, door: c.entity_door, since: c.entity }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _action(a) {
      const c = this._c;
      if(isLoqed(c.model)){
        const s=this._st(c.entity);
        if(!loqedReady(s)||!['lock','unlock','open'].includes(a)||(a==='open'&&!loqedOpen(s))||(a==='lock'&&s.state==='locked')||(a==='unlock'&&s.state==='unlocked'))return;
      }
      if(NATIVE[c.model])return;
      if (a === 'lock') return this._lock('lock');
      if (a === 'unlock') return this._lock('unlock');
      if (a === 'lock_n_go') return this._press(c.entity_lock_n_go);
      if (a === 'lock_n_go_unlatch') return this._press(c.entity_lock_n_go_unlatch);
      if (a === 'open') {
        // ouvrir = tirer le pêne : 2e clic dans les 4 s (confirm_open: false pour un seul clic)
        if (c.confirm_open !== false && !(this._confirmUntil && Date.now() < this._confirmUntil)) {
          this._confirmUntil = Date.now() + 4000;
          clearTimeout(this._confirmTimer);
          this._confirmTimer = setTimeout(() => { this._confirmUntil = 0; this._render(); }, 4000);
          this._render();
          return;
        }
        this._confirmUntil = 0; clearTimeout(this._confirmTimer);
        if (!isLoqed(c.model)&&c.entity_unlatch) this._press(c.entity_unlatch); else this._lock('open');
        this._render();
      }
    }

    _render() {
      const native=NATIVE[this._c.model];
      if(native)return this._renderNative(native);
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, s, bS, bat, batBinary, crit, low, charging, dS, door } = this._compute();
      if(isLoqed(c.model)&&!loqedReady(s)){this._confirmUntil=0;clearTimeout(this._confirmTimer);}
      // color : [r,g,b] (éditeur) ou texte CSS (#hex, rgb(), nom)
      const col = Array.isArray(c.color) && c.color.length >= 3 ? `rgb(${c.color.slice(0, 3).map((x) => Math.round(Number(x) || 0)).join(',')})`
        : typeof c.color === 'string' && /^[#a-z0-9(),.%\s-]+$/i.test(c.color.trim()) ? c.color.trim() : '';
      if (col) card.style.setProperty('--sl-id', col); else card.style.removeProperty('--sl-id');
      // color_<état> : couleur du halo, de l'anneau LED et du badge pour cet état (même format que color) ; prend le pas sur le thème
      const stCol = (v) => (Array.isArray(v) && v.length >= 3 ? `rgb(${v.slice(0, 3).map((x) => Math.round(Number(x) || 0)).join(',')})`
        : typeof v === 'string' && /^[#a-z0-9(),.%\s-]+$/i.test(v.trim()) ? v.trim() : '');
      const sc = stCol(c['color_' + st]);
      if (sc) card.style.setProperty('--sl-c', sc); else card.style.removeProperty('--sl-c');
      card.className = `${isLoqed(c.model)&&c.compact?'shelly-lock-compact ':''}${col ? 'hasid ' : ''}${st}${door ? ' door' : ''}${low ? ' lowbat' : ''}${crit ? ' critbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('sltitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('slbadge');
      badge.textContent = this._t(st) + (door ? ` · ${this._t('door_open')}` : '');
      badge.style.display = c.show_status === false ? 'none' : '';

      const al = r.getElementById('slalert');
      al.textContent = st === 'jammed' ? this._t('jammed_detail') : crit ? this._t('battery_critical') : '';
      al.classList.toggle('on', !!al.textContent);
      al.classList.toggle('warn', st !== 'jammed');

      // commandes : Ouvrir seulement si la serrure sait tirer le pêne (LockEntityFeature.OPEN = 1) ou avec un bouton dédié
      const sf = Number(s && s.attributes && s.attributes.supported_features);
      const canOpen = isLoqed(c.model)?loqedOpen(s):!!c.entity_unlatch || (isFinite(sf) && (sf & 1) === 1);
      const busy = /ing$/.test(st), dead = isLoqed(c.model)?!loqedReady(s):st === 'unavailable';
      const confirm = this._confirmUntil && Date.now() < this._confirmUntil;
      const ctl = r.getElementById('slctl');
      ctl.classList.toggle('hide', c.show_buttons === false || !c.entity);
      ctl.querySelectorAll('button').forEach((b) => {
        const a = b.dataset.a;
        b.querySelector('span').textContent = a === 'open' && confirm ? this._t('btn_confirm') : this._t(`btn_${a}`);
        b.classList.toggle('hide', a === 'open' && !canOpen);
        b.classList.toggle('on', (a === 'lock' && st === 'locked') || (a === 'unlock' && st === 'unlocked') || (a === 'open' && st === 'open'));
        b.classList.toggle('confirm', a === 'open' && !!confirm);
        b.disabled = dead || busy || (a === 'lock' && st === 'locked') || (a === 'unlock' && st === 'unlocked');
      });
      const go = r.getElementById('slgo');
      go.querySelectorAll('button').forEach((b) => {
        b.querySelector('span').textContent = this._t(`btn_${b.dataset.a}`);
        b.classList.toggle('hide', isLoqed(c.model)||!c[`entity_${b.dataset.a}`]);
        b.disabled = dead || busy;
      });
      go.classList.toggle('hide', isLoqed(c.model)||c.show_buttons === false || (!c.entity_lock_n_go && !c.entity_lock_n_go_unlatch));

      const batIcon = charging ? 'mdi:battery-charging' : low ? 'mdi:battery-alert' : 'mdi:battery';
      r.querySelector('.tile[data-k="battery"] ha-icon').setAttribute('icon', batIcon);
      const V = {
        battery: [c.entity_battery || c.entity_battery_critical, isLoqed(c.model)&&(!this._ok(bS)||(!batBinary&&(!Number.isFinite(bat)||bat<0||bat>100)))&&!crit?'--':!isNaN(bat) && !batBinary ? String(Math.round(bat)) : this._t(crit ? 'critical' : 'ok'),
          !isNaN(bat) && !batBinary && (!isLoqed(c.model)||(bat>=0&&bat<=100)) ? '%' : '', crit ? 'bad' : low ? 'warn' : ''],
        door: [c.entity_door, (isLoqed(c.model)?!!dS&&String(c.entity_door).startsWith('binary_sensor.')&&['on','off'].includes(dS.state):this._ok(dS)) ? this._t(door ? 'door_opened' : 'door_closed') : '--', '', door ? 'warn' : ''],
        since: [s, this._since(s), '', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', cls === 'bad'); el.classList.toggle('warn', cls === 'warn');
        el.querySelector('.lbl').textContent = this._l(k === 'battery' && charging ? 'charging' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  customElements.define(TAG, ApplianceSmartLockCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSmartLockCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const previous=this._c?.model; this._c=e.detail.value;
          if(previous!==this._c.model)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      this._form.data = this._c;
      const modelSelect={name:'model',selector:{select:{mode:'dropdown',options:[{value:'nuki_3_pro',label:tr.model_nuki_3_pro},{value:'nuki_pro_5',label:tr.model_nuki_pro_5},{value:'yale_linus',label:tr.model_yale_linus},...Object.entries(DRAWN).map(([value,D])=>({value,label:D.name})),...Object.entries(NATIVE).map(([value,D])=>({value,label:D.name}))]}}};
      const native=NATIVE[this._c?.model];
      this._form.schema = native?[
        {name:'device',selector:{device:{multiple:false}}},{name:'name',selector:{text:{}}},modelSelect,
        ...['locked','unlocked','jammed','locking','unlocking','open'].map(st=>({name:'color_'+st,selector:{color_rgb:{}}})),
        {name:'labels',selector:{object:{}}},
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {name:'transparent',selector:{boolean:{}}},
        ent('entity','lock'),ent('entity_battery',['sensor','binary_sensor']),ent('entity_battery_critical','binary_sensor'),...(native.family==='zwave'?[]:[ent('entity_battery_charging','binary_sensor')]),
        window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('show_battery'),{name:'show_since',selector:{boolean:{}},default:false},bool('animations')]}
      ]:[
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        modelSelect, // brand and model names: not translated
        ...(isDrawn(this._c.model) ? [{ name: 'finish', selector: { select: { mode: 'dropdown', options: DRAWN[this._c.model].fin.map((v) => ({ value: v, label: window.applianceEditorLabel(`finish_${v}`, this._hass) })) } } }] : []),
        ...(isDrawn(this._c.model) && DRAWN[this._c.model].sides ? [{ name: 'side', selector: { select: { mode: 'dropdown', options: Object.keys(DRAWN[this._c.model].sides).map((v) => ({ value: v, label: window.applianceEditorLabel(`lock_side_${v}`, this._hass) })) } } }] : []),
        { name: 'color', selector: { color_rgb: {} } },
        { name: 'color_locked', selector: { color_rgb: {} } },
        { name: 'color_unlocked', selector: { color_rgb: {} } },
        { name: 'color_jammed', selector: { color_rgb: {} } },
        { name: 'color_locking', selector: { color_rgb: {} } },
        { name: 'color_unlocking', selector: { color_rgb: {} } },
        { name: 'color_open', selector: { color_rgb: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...(isLoqed(this._c.model)?[bool('compact',false)]:[]),
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', 'lock'),
        ent('entity_unlatch', ['button', 'input_button', 'script']),
        ent('entity_lock_n_go', ['button', 'input_button', 'script']),
        ent('entity_lock_n_go_unlatch', ['button', 'input_button', 'script']),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        ent('entity_battery_charging', 'binary_sensor'),
        ent('entity_battery_critical', 'binary_sensor'),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('entity_door', ['binary_sensor', 'sensor']),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('confirm_open'), bool('show_status'), bool('show_buttons'), bool('show_battery'), bool('show_door'), bool('show_since'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'lock_model' : s.name === 'finish' ? 'lock_finish' : s.name === 'side' ? 'lock_side' : s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceSmartLockCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Serrure connectée animée (Nuki, Yale, August, Tedee, Schlage, SwitchBot, Salto, Aqara, eufy) : verrouiller, déverrouiller, ouvrir, Lock \'n\' Go, batterie, porte.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smart-lock.md',
  });
})();
