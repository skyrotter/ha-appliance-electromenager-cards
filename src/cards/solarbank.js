/* Carte « Batterie solaire Anker Solix (Solarbank 2 / 3 / 4 + Power Dock) » — custom:appliance-solarbank-card
 * Station d'accueil Power Dock et pile de modules batterie (Solarbank + batteries d'extension, 1 à 6) qui se remplissent selon la charge,
 * panneaux solaires à gauche, maison à droite. Les flux s'animent : soleil → batterie (jaune), sortie vers la maison (bleu),
 * voyant de la station selon l'état : en charge, en décharge, solaire direct, veille, défaut, hors ligne (cloud).
 * Option units : 2 à 4 Solarbank (3 Pro / 4 Pro, chacune avec ses batteries d'extension) sur un même Power Dock, total calculé.
 * Tout est facultatif ; les entités de l'intégration Anker Solix (puissance solaire, sortie, puissance batterie, niveau, capacité,
 * batteries d'extension, mode, code d'erreur, état du cloud…) se renseignent à la carte, y compris le tiers (solaire tiers, prévision).
 */
(() => {
  const TAG = 'appliance-solarbank-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n solarbank*/{};
  const BAD_RE = /^(0|0\.0|off|ok|none|normal|false|no|keine?|aucune?|sin|nenhum)$/i;
  const OFFLINE_RE = /(nicht|not|d[ée]connect|disconnect|offline|hors|getrennt|unconnect|false|^off$)/i;

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--sb-ok:var(--appliance-ok-color,#43d17a);--sb-sun:#ffc83d;--sb-out:#5fd0ff;
  --sb-warn:var(--appliance-warn-color,#ffb300);--sb-alert:var(--appliance-alert-color,#db4437);--lc:var(--sb-ok)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.charging .badge,.solar .badge{background:color-mix(in srgb,var(--sb-ok) 22%,transparent);color:var(--sb-ok)}
.discharging .badge{background:color-mix(in srgb,var(--sb-out) 22%,transparent);color:var(--sb-out)}
.fault .badge{background:color-mix(in srgb,var(--sb-alert) 22%,transparent);color:var(--sb-alert)}
.alert{display:none;margin-top:3px;font-size:11.5px;font-weight:600;color:var(--sb-alert);text-align:center}.alert.on{display:block}
svg.sb{display:block;width:calc(100% * var(--illus-scale,1));max-width:calc(380px * var(--illus-scale,1))}svg.sb.photo{max-width:calc(420px * var(--illus-scale,1));height:auto;margin:4px auto 6px;cursor:pointer;overflow:visible}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* ---- compact ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg.sb{flex:1 1 auto;min-height:0;width:100%;max-width:none;margin:2px 0}
.compact .tiles{grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:3px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
/* ---- illustration ---- */
.gnd{fill:url(#sbgnd)}.shd{fill:#000;opacity:.16}
.sunbox,.moon{transition:opacity .8s}.moon{opacity:1}.sunbox{opacity:0}.pvon .sunbox{opacity:1}.pvon .moon{opacity:0}
.sun{fill:url(#sbsun)}.halo{fill:url(#sbhalo)}.rays{stroke:#ffc83d;stroke-width:2;stroke-linecap:round;transform-box:fill-box;transform-origin:center;animation:sbspin 18s linear infinite}
.mn{fill:#c9d3e0}.star{fill:#c9d3e0;animation:sbtw 2.6s ease-in-out infinite}.star:nth-child(3){animation-delay:.9s}.star:nth-child(4){animation-delay:1.7s}
.pfr{fill:url(#sbcells);stroke:#d5dce4;stroke-width:1.6}.pjb{fill:#2a2f36}.leg{stroke:#8f99a5;stroke-width:2.2;stroke-linecap:round}
.glare{fill:url(#sbglare);opacity:.35;transform:translateX(-70px)}.pvon .glare{opacity:.9;animation:sbglare 3.6s ease-in-out infinite}
.mod{fill:url(#sbmod);stroke:#aab2bc;stroke-width:1}.mcap{fill:#fff;opacity:.55}.fill{fill:var(--lc);opacity:.9;transition:height 1s ease,y 1s ease,fill .8s}
.mrk{fill:#c3cad2}.dock{fill:url(#sbdock)}.dtop{fill:#5a606a}.strip{fill:#24272d}
.led{fill:var(--lc);filter:drop-shadow(0 0 3px var(--lc));transition:fill .8s}
.charging .led,.solar .led{animation:sbpulse 1.6s ease-in-out infinite}.discharging .led{fill:var(--sb-out);filter:drop-shadow(0 0 3px var(--sb-out));animation:sbpulse 1.2s ease-in-out infinite}
.fault .led{fill:var(--sb-alert);animation:sbblink .6s steps(2) infinite}.offline .led,.idle .led,.unknown .led,.unavailable .led{fill:#8b929b;filter:none}
.soc{fill:var(--primary-text-color);font:800 21px system-ui,sans-serif;text-anchor:middle;letter-spacing:-.5px}
.chip{fill:var(--secondary-background-color,rgba(127,127,127,.15))}.wl{fill:var(--primary-text-color);font:700 10.5px system-ui,sans-serif;text-anchor:middle}
.cab{fill:none;stroke:#2a2d33;stroke-width:4.5;stroke-linecap:round}
.flow{fill:none;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:3 8;opacity:0}
.pvon .fpv{stroke:var(--sb-sun);opacity:1;filter:drop-shadow(0 0 2px var(--sb-sun));animation:sbdash var(--fs,1.2s) linear infinite}
.outon .fout{stroke:var(--sb-out);opacity:1;filter:drop-shadow(0 0 2px var(--sb-out));animation:sbdash var(--fs,1.2s) linear infinite}
.wf{fill:url(#sbwallf)}.ws{fill:url(#sbwalls)}.roof{fill:url(#sbroof)}.barge{fill:none;stroke:#262c35;stroke-width:4;stroke-linejoin:round;stroke-linecap:round}
.chim{fill:#3a414c}.frame{fill:#f7f5f0;stroke:#bfb6a8;stroke-width:.8}.door{fill:url(#sbdoor)}.knob{fill:#e7c66a}.bush{fill:#5aa86a}.bush2{fill:#4a9459}
.win{fill:url(#sbglass);transition:fill .6s}.wglow{fill:#ffd36e;opacity:0;transition:opacity .8s}.outon .wglow{opacity:.95;filter:drop-shadow(0 0 4px #ffc94a)}
.bolt{fill:var(--sb-sun);opacity:0}.arr{fill:var(--sb-out);opacity:0}.charging .bolt,.solar .bolt{opacity:1;animation:sbblink 1.2s infinite}.discharging .arr{opacity:1;animation:sbblink 1.2s infinite}
.unavailable svg.sb,.offline svg.sb{filter:grayscale(.5);opacity:.75}
.noanim *{animation:none!important}.noanim .front *{transition:none!important}@media(prefers-reduced-motion:reduce){.front *{animation:none!important;transition:none!important}}
/* version photo : bandeau lumineux de la Solarbank = niveau de charge, voyants du Power Dock en chenillard */
.gtrack{stroke:#1d1f23;stroke-width:9;stroke-linecap:round;opacity:.9}.gauge{stroke:var(--lc);stroke-width:7;stroke-linecap:round;filter:drop-shadow(0 0 6px var(--lc));transition:x2 1s,y2 1s,stroke .8s}
.discharging .gauge{stroke:var(--sb-out);filter:drop-shadow(0 0 6px var(--sb-out))}.charging .gauge,.discharging .gauge{animation:sbpulse 2.4s ease-in-out infinite}
.fault .gauge{stroke:var(--sb-alert)}.offline .gauge,.unavailable .gauge{stroke:#8b929b;filter:none}
.mtv{font:600 8px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);fill:var(--primary-text-color);text-anchor:middle}
.front .dled{opacity:.18;animation:none!important}.outon .front .dled{opacity:.9}.fault .front .dled{fill:var(--sb-alert);opacity:.9}.idle .front .dled,.unknown .front .dled,.unavailable .front .dled,.offline .front .dled{opacity:.18;animation:none!important}
.dled{fill:#3a8dff;opacity:.25;filter:drop-shadow(0 0 4px #3a8dff)}.idle .dled,.solar .dled,.charging .dled,.discharging .dled{opacity:.9}
.outon .dled{animation:sbchase 1.5s ease-in-out infinite;animation-delay:calc(var(--i) * .18s)}.fault .dled{fill:var(--sb-alert);animation:sbblink .6s steps(2) infinite}.unavailable .dled,.offline .dled{opacity:.15;filter:none}
.flow.fbat{stroke:var(--sb-out)}.outon .fbat{opacity:1;filter:drop-shadow(0 0 2px var(--sb-out));animation:sbdash var(--fs,1.2s) linear infinite}
/* version photo épurée : halo d'état, reflet au sol, nœuds solaire / sortie */
.discharging{--lc:var(--sb-out)}.aura{transition:opacity .8s}.unavailable .aura,.offline .aura,.idle .aura{opacity:.35}.discharging .aura{fill:url(#sbaura);opacity:.9}
.refl{opacity:.22}.trk{fill:none;stroke:var(--divider-color,rgba(127,127,127,.25));stroke-width:2.2;stroke-linecap:round}
.nbg{fill:var(--card-background-color,var(--ha-card-background,#1c1c1c))}.nring{fill:none;stroke-width:2.4;stroke:#8b929b;opacity:.5;transition:stroke .6s,opacity .6s}
.nsol .nring{stroke:var(--sb-sun)}.nout .nring{stroke:var(--sb-out)}.pvon .nsol .nring,.outon .nout .nring{opacity:1}
.pvon .nsol .nring{filter:drop-shadow(0 0 4px var(--sb-sun))}.outon .nout .nring{filter:drop-shadow(0 0 4px var(--sb-out))}
.ng{fill:#8b929b}.ngs{fill:none;stroke:#8b929b;stroke-width:2.2;stroke-linecap:round}.pvon .nsol .ng{fill:var(--sb-sun)}.pvon .nsol .ngs{stroke:var(--sb-sun)}.outon .nout .ng{fill:var(--sb-out)}
.nv{fill:var(--primary-text-color);font:700 11.5px system-ui,sans-serif;text-anchor:middle}.nl{fill:var(--secondary-text-color);font:600 9.5px system-ui,sans-serif;text-anchor:middle}
.photo .soc{font-size:20px}
.lcd text{fill:#eef6fb;font-family:system-ui,sans-serif}.lcl{font-size:8px;font-weight:600;fill:#8fa6b6!important;letter-spacing:.5px}.lcv{font-size:15px;font-weight:600}
.lcs{font-size:30px;font-weight:700;fill:#fff!important;filter:drop-shadow(0 0 4px rgba(120,220,255,.6))}.unavailable .lcd,.offline .lcd{opacity:.35}
/* plusieurs Solarbank sur le Power Dock (units) : couleur, jauge et flux propres à chaque unité */
svg.sb.photo.multi{max-width:calc(560px * var(--illus-scale,1))}
.unit{--ulc:var(--sb-ok)}ha-card .unit .gauge{stroke:var(--ulc);filter:drop-shadow(0 0 5px var(--ulc));animation:none}
ha-card .unit.uchg .gauge,ha-card .unit.udis .gauge{animation:sbpulse 2.4s ease-in-out infinite}ha-card .unit.uoff .gauge{stroke:#8b929b;filter:none}
.unit.uoff image,.unit.uoff .lcd{opacity:.55}.unit .soc{font-size:15px}.un{fill:var(--secondary-text-color);font:600 9.5px system-ui,sans-serif;text-anchor:middle}
.unit .uv{fill:var(--primary-text-color);font:700 10.5px system-ui,sans-serif;text-anchor:start}
.fu{stroke:var(--sb-out)}.unit.uout .fu{opacity:1;filter:drop-shadow(0 0 2px var(--sb-out));animation:sbdash var(--fs,1.2s) linear infinite}
.unit.uchg .fu{stroke:var(--sb-ok);opacity:1;filter:drop-shadow(0 0 2px var(--sb-ok));animation:sbdash var(--fs,1.2s) linear infinite reverse}
.fus{stroke:var(--sb-sun)}.unit.upv .fus{opacity:1;filter:drop-shadow(0 0 2px var(--sb-sun));animation:sbdash var(--fs,1.2s) linear infinite}
.unit.upv .ng{fill:var(--sb-sun)}.unit.upv .ngs{stroke:var(--sb-sun)}
.acb{fill:none;stroke:#8b929b;stroke-width:1.5}.ach{fill:#8b929b}.act{fill:var(--primary-text-color);font:700 10.5px system-ui,sans-serif}
.acon .acb{stroke:var(--sb-out);filter:drop-shadow(0 0 3px var(--sb-out))}.acon .ach{fill:var(--sb-out)}
/* tableau électrique (Smart Meter) de la vue units */
.epb{fill:#e9ecef;stroke:#b9c0c8;stroke-width:1}.epi{fill:#f7f8f9;stroke:#d3d8de;stroke-width:.8}.rail{fill:#b3bac2}.brk{fill:#fff;stroke:#c3c9d0;stroke-width:.6}.brl{fill:#4a4f57}
.units{display:grid;gap:4px;margin-bottom:6px}.urow{display:grid;grid-template-columns:minmax(0,1fr) repeat(3,auto);gap:10px;align-items:center;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:4px 9px;cursor:pointer;font-size:12px}
.urow .n{font-weight:600;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.urow span{display:flex;align-items:center;gap:3px;white-space:nowrap;color:var(--primary-text-color);font-weight:600}
.urow ha-icon{--mdc-icon-size:14px;color:var(--secondary-text-color)}.urow .d{width:8px;height:8px;border-radius:50%;background:var(--ulc);flex:none;display:inline-block;margin-right:6px}.urow.uoff .d{background:#8b929b}
.compact .units{display:none}
@keyframes sbchase{0%,100%{opacity:.25}40%{opacity:1}}
@keyframes sbdash{to{stroke-dashoffset:-11}}@keyframes sbspin{to{transform:rotate(360deg)}}@keyframes sbpulse{50%{opacity:.35}}@keyframes sbblink{50%{opacity:.15}}
@keyframes sbtw{50%{opacity:.2}}@keyframes sbglare{0%{transform:translateX(-70px)}60%,100%{transform:translateX(70px)}}
`;

  const mdi = { soc: 'mdi:battery', solar: 'mdi:solar-power', out: 'mdi:home-lightning-bolt', bat: 'mdi:battery-charging', home: 'mdi:home', daily: 'mdi:solar-power-variant', total: 'mdi:counter',
    cap: 'mdi:battery-high', time: 'mdi:timer-sand', mode: 'mdi:tune', saving: 'mdi:cash', co2: 'mdi:molecule-co2', third: 'mdi:solar-panel-large', forecast: 'mdi:weather-sunny-alert' };
  // [clé, icône, option d'entité, option d'affichage]
  const TILES = [['soc', mdi.soc, 'entity_soc', 'show_soc'], ['solar', mdi.solar, 'entity_solar', 'show_solar'], ['out', mdi.out, 'entity_output', 'show_output'],
    ['bat', mdi.bat, 'entity_battery_power', 'show_battery_power'], ['home', mdi.home, 'entity_home', 'show_home'], ['third', mdi.third, 'entity_third_party', 'show_third_party'],
    ['daily', mdi.daily, 'entity_daily_yield', 'show_daily'], ['total', mdi.total, 'entity_total_yield', 'show_total'], ['forecast', mdi.forecast, 'entity_forecast', 'show_forecast'],
    ['cap', mdi.cap, 'entity_capacity', 'show_capacity'], ['time', mdi.time, '', 'show_time'], ['mode', mdi.mode, 'entity_mode', 'show_mode'],
    ['saving', mdi.saving, 'entity_savings', 'show_savings'], ['co2', mdi.co2, 'entity_co2', 'show_co2']];

  // décor commun aux deux versions : dégradés, sol et ciel (soleil / lune), maison
  const DEFS = `<defs>
      <linearGradient id="sbmod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".7" stop-color="#e4e8ec"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient>
      <linearGradient id="sbdock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#454a53"/><stop offset="1" stop-color="#17191d"/></linearGradient>
      <linearGradient id="sbgnd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b939d" stop-opacity="0"/><stop offset=".15" stop-color="#8b939d" stop-opacity=".45"/><stop offset=".85" stop-color="#8b939d" stop-opacity=".45"/><stop offset="1" stop-color="#8b939d" stop-opacity="0"/></linearGradient>
      <radialGradient id="sbsun" cx=".4" cy=".35"><stop offset="0" stop-color="#fff1b0"/><stop offset="1" stop-color="#ffb72b"/></radialGradient>
      <radialGradient id="sbhalo"><stop offset="0" stop-color="#ffd54a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd54a" stop-opacity="0"/></radialGradient>
      <linearGradient id="sbcell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5ea8"/><stop offset="1" stop-color="#14284d"/></linearGradient>
      <pattern id="sbcells" width="11.5" height="6.667" patternUnits="userSpaceOnUse"><rect width="11.5" height="6.667" fill="#8fa3bb"/><rect x=".6" y=".6" width="10.3" height="5.47" rx=".6" fill="url(#sbcell)"/><path d="M5.75 .6v5.5" stroke="#5f7da8" stroke-width=".35"/></pattern>
      <linearGradient id="sbglare" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="sbwallf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfbf7"/><stop offset="1" stop-color="#ece5d9"/></linearGradient>
      <linearGradient id="sbwalls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d2c6"/><stop offset="1" stop-color="#c5bdb0"/></linearGradient>
      <linearGradient id="sbroof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b5462"/><stop offset="1" stop-color="#2c333d"/></linearGradient>
      <linearGradient id="sbdoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b6a45"/><stop offset="1" stop-color="#7a4f31"/></linearGradient>
      <linearGradient id="sbglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb8cf"/><stop offset=".5" stop-color="#5f7790"/><stop offset="1" stop-color="#46596d"/></linearGradient></defs>`;
  const SKY = (w) => `      <rect class="gnd" x="4" y="184" width="${w}" height="1.6" rx=".8"/>
      <g class="moon"><path class="mn" d="M44 14a12 12 0 1 0 9 20 10 10 0 1 1-9-20z"/><circle class="star" cx="70" cy="16" r="1.3"/><circle class="star" cx="18" cy="40" r="1"/><circle class="star" cx="84" cy="36" r="1.1"/></g>
      <g class="sunbox"><circle class="halo" cx="38" cy="28" r="26"/><path class="rays" d="M38 6v5M38 45v5M16 28h5M55 28h5M22.4 12.4l3.5 3.5M50.1 40.1l3.5 3.5M53.6 12.4l-3.5 3.5M25.9 40.1l-3.5 3.5"/><circle class="sun" cx="38" cy="28" r="10"/></g>`;
  const HOUSE = `      <ellipse class="shd" cx="300" cy="185" rx="56" ry="3.4"/>
      <g><polygon class="ws" points="312,128 344,118 344,176 312,184"/><polygon class="wf" points="250,184 250,128 281,104 312,128 312,184"/>
      <polygon class="chim" points="324,104 332,101.5 332,88 324,90.5"/>
      <polygon class="roof" points="281,102 313,92 349,121 315,131"/><path class="barge" d="M246 131L281 102L315 131"/>
      <rect class="frame" x="257" y="138" width="26" height="24" rx="1.5"/><rect class="win" x="259" y="140" width="22" height="20"/><rect class="wglow" x="259" y="140" width="22" height="20"/>
      <path d="M270 140v20M259 150h22" stroke="#f7f5f0" stroke-width="1.6"/>
      <polygon class="win" points="321,141 336,136.4 336,154 321,158.6"/><polygon class="wglow" points="321,141 336,136.4 336,154 321,158.6"/>
      <rect class="door" x="290" y="152" width="15" height="32" rx="1.5"/><circle class="knob" cx="302" cy="169" r="1.1"/>
      <circle class="frame" cx="281" cy="119" r="4"/>
      <circle class="bush2" cx="243" cy="180" r="6"/><circle class="bush" cx="248" cy="181" r="4.5"/><circle class="bush2" cx="350" cy="178" r="6.5"/><circle class="bush" cx="344" cy="181" r="4"/></g>`;
  // panneau solaire posé au sol, incliné : cadre alu, cellules, reflet qui balaie quand il produit
  const PANEL = (x, y, i) => {
    const g = (lx) => (184 - y + 0.176 * lx).toFixed(1); // pied au sol, en coordonnées locales (inclinaison skewY)
    return `<g transform="translate(${x} ${y}) skewY(-10)">
      <path class="leg" d="M12 4L15 ${g(15)}M34 4L37 ${g(37)}"/><path class="leg" d="M8 40V${g(8)}M38 40V${g(38)}"/>
      <rect class="pfr" width="46" height="40" rx="2"/>
      <g clip-path="url(#sbpc${i})"><rect class="glare" x="-10" y="-6" width="40" height="52"/></g>
      <clipPath id="sbpc${i}"><rect width="46" height="40" rx="2"/></clipPath>
      ${i ? '<rect class="pjb" x="18" y="39" width="10" height="5" rx="1.5"/>' : ''}</g>`;
  };
  // pile de n modules (1 à 6) : la hauteur d'un module s'adapte pour que la pile reste dans le dessin
  const SVG = (label, n) => {
    const yb = 148, mh = Math.min(34, (112 - (n - 1) * 3) / n), x0 = 136, w = 80;
    const mods = Array.from({ length: n }, (_, i) => {
      const y = yb - (i + 1) * mh - i * 3;
      return `<rect class="mod" x="${x0}" y="${y.toFixed(1)}" width="${w}" height="${mh.toFixed(1)}" rx="6"/>
      <rect class="mcap" x="${x0 + 4}" y="${(y + 1).toFixed(1)}" width="${w - 8}" height="1.2" rx=".6"/>
      <rect class="fill" data-i="${i}" x="${x0 + 3}" y="${(y + mh - 3).toFixed(1)}" width="${w - 6}" height="0" rx="4" data-y="${(y + 3).toFixed(1)}" data-h="${(mh - 6).toFixed(1)}"/>
      <rect class="mrk" x="${x0 + w - 13}" y="${(y + mh / 2 - 1.5).toFixed(1)}" width="7" height="3" rx="1.5"/>`;
    }).join('');
    const top = yb - n * mh - (n - 1) * 3;
    return `<svg class="sb" viewBox="0 0 360 208" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}">${DEFS}
      ${SKY(352)}
      <ellipse class="shd" cx="62" cy="185" rx="54" ry="3"/>
      ${PANEL(10, 120, 0)}${PANEL(64, 111, 1)}
      <path class="cab" d="M87 148C90 170 106 171 122 170"/><path class="flow fpv" d="M87 148C90 170 106 171 122 170"/>
      <ellipse class="shd" cx="176" cy="185" rx="58" ry="3.2"/>
      ${mods}
      <path class="bolt" transform="translate(${x0 + 6} ${(top - 22).toFixed(1)}) scale(.62)" d="M6 0 l-14 19 h8.5 l-4.5 16 l15 -20.5 h-9 z"/>
      <path class="arr" transform="translate(${x0 + 6} ${(top - 22).toFixed(1)}) scale(.62)" d="M0 0 l-12 13 h7 v18 h10 v-18 h7 z"/>
      <text class="soc" x="${x0 + w / 2}" y="${(top - 7).toFixed(1)}" id="sbsoc"></text>
      <g><rect class="dock" x="122" y="150" width="108" height="34" rx="10"/><rect class="dtop" x="127" y="151.5" width="98" height="2.5" rx="1.25"/>
      <rect class="strip" x="140" y="164" width="72" height="8" rx="4"/><rect class="led" id="sbled" x="142" y="166" width="68" height="4" rx="2"/>
      <circle class="strip" cx="132" cy="168" r="3"/><circle class="strip" cx="220" cy="168" r="3"/></g>
      <path class="cab" d="M230 170C240 170 241 168 250 168"/><path class="flow fout" d="M230 170C240 170 241 168 250 168"/>
      ${HOUSE}
      <rect class="chip" id="sbcs" x="32" y="190" width="58" height="16" rx="8"/><text class="wl" id="sbws" x="61" y="201.5"></text>
      <rect class="chip" id="sbco" x="271" y="190" width="58" height="16" rx="8"/><text class="wl" id="sbwo" x="300" y="201.5"></text></svg>`;
  };

  /* ---- version photo (par défaut) : photos détourées Anker (Solarbank 3 Pro, batterie d'extension BP2700, Power Dock) ----
   * coordonnées des calques en pixels de la découpe d'origine : Solarbank 428 × 270, batterie 428 × 186, Power Dock 560 × 452 */
  const PH = /*@asset solarbank-photo*/{};
  /* modèles : découpes (cadre en px de la photo d'origine), pile des batteries d'extension, jauge sur le bandeau / l'écran
   * solarbank3 : Solarbank 3 Pro + BP2700 ; solarbank4 : Solarbank 4 Pro (écran redessiné avec les valeurs en direct) + BP5000 */
  /* écran des Solarbank 4 Pro / Max AC : inclinaison (skewY) de l'écran, positions des libellés et valeurs, tailles de police
   * [libellé INPUT, valeur entrée, niveau %, libellé OUTPUT, valeur sortie] en pixels de la photo */
  const LCDS = {
    sb4: { a: 10.93, k: 0.193, p: [[110, 129], [109, 145], [200, 162], [267, 156], [265, 173]], fz: [8, 15, 30] },
    max: { a: 8.77, k: 0.1543, p: [[115, 132], [114, 141], [170, 148.5], [212, 147.5], [212, 157]], fz: [4.5, 8.5, 14] },
  };
  const LCD = (L, i = '') => {
    if (!L) return '';
    const sk = ([x, y]) => `x="${x}" y="${(y - L.k * x).toFixed(1)}"`, [a, b, c] = L.fz;
    return `<g class="lcd" transform="skewY(${L.a})"><text class="lcl" style="font-size:${a}px" ${sk(L.p[0])}>INPUT</text><text class="lcv" style="font-size:${b}px" id="sblin${i}" ${sk(L.p[1])}></text>
      <text class="lcs" style="font-size:${c}px" id="sblsoc${i}" text-anchor="middle" ${sk(L.p[2])}></text><text class="lcl" style="font-size:${a}px" ${sk(L.p[3])}>OUTPUT</text><text class="lcv" style="font-size:${b}px" id="sblout${i}" ${sk(L.p[4])}></text></g>`;
  };
  const MODELS = {
    // Solarbank 2 Pro (E1600) : même boîtier biseauté à bandeau lumineux que la 3 Pro, batteries BP1600 de même forme
    solarbank2: { w: 428, sb: 'sb', bp: 'bp', sbH: 270, sbVis: 270, bpTop: 268, step: 130, bpH: 186, gauge: [68, 142.5, 260, 172], yin: 150 },
    solarbank3: { w: 428, sb: 'sb', bp: 'bp', sbH: 270, sbVis: 270, bpTop: 268, step: 130, bpH: 186, gauge: [68, 142.5, 260, 172], yin: 150 },
    solarbank4: { w: 532, sb: 'sb4', bp: 'bp4', sbH: 740, sbVis: 460, bpTop: 0, step: 276, bpH: 740, gauge: [84, 146.6, 305, 189.3], gw: [6, 4], yin: 250, lcd: LCDS.sb4 },
    // Solarbank Max AC + BP7000 : photos Anker détourées à la même échelle (440 px), écran effacé pour y afficher les valeurs en direct
    solarbank_max: { w: 440, cx: 220, pw: 180, sb: 'smax', bp: 'bp7', sbH: 296, sbVis: 296, bpTop: 198, step: 171.5, bpH: 270.5, gauge: [88.5, 140.8, 251, 166.7], gw: [3, 2], yin: 150, lcd: LCDS.max },
  };
  /* Frontal model-specific illustration: actual housing proportions; no perspective transform.
   * Existing photo assets / generic illustration remain unchanged. State overlays are schematic. */
  const FRONT_MODELS = {
    solarbank2: {key:'solarbank2',label:'Solarbank 2 Pro',front:true,w:460,sbH:249,sbVis:249,cx:230,yin:124.5,gauge:[82,124,378,124],gw:[10,6],bat:'bp1600'},
    solarbank3: {key:'solarbank3',label:'Solarbank 3',front:true,w:460,sbH:279,sbVis:279,cx:230,yin:140,gauge:[82,136,378,136],gw:[10,6],bat:'bp2700'},
    solarbank4: {key:'solarbank4',label:'Solarbank 4',front:true,w:460,sbH:355,sbVis:355,cx:230,yin:178,gauge:[90,91,370,91],gw:[9,5],bat:'bp5000',lcd:{a:0,k:0,p:[[77,42],[77,61],[230,63],[327,42],[327,61]],fz:[11,20,35]}},
    solarbank_max: {key:'solarbank_max',label:'Solarbank Max AC',front:true,w:670,sbH:356,sbVis:356,cx:335,yin:178,gauge:[126,188,544,188],gw:[10,6],bat:'bp7000',lcd:{a:0,k:0,p:[[130,136],[130,158],[335,160],[445,136],[445,158]],fz:[13,23,40]}},
  };
  // New exact families are native frontal views only. Never substitute an
  // unrelated legacy photo for a known model. Regional XE packages share base
  // hardware IDs with Max/Max AC but have a different frontal enclosure.
  const NEXT_FRONT = {
    solarbank1:{key:'solarbank1',label:'Solarbank E1600',front:true,w:420,sbH:232,sbVis:232,cx:210,yin:116,gauge:[122,190,298,190],gw:[7,4],noExpansion:true},
    solarbank2_ac:{...FRONT_MODELS.solarbank2,key:'solarbank2_ac',label:'Solarbank 2 AC',allowed:['bp1600']},
    solarbank2_plus:{...FRONT_MODELS.solarbank2,key:'solarbank2_plus',label:'Solarbank 2 Plus',allowed:['bp1600']},
    solarbank_max_dc:{...FRONT_MODELS.solarbank_max,key:'solarbank_max_dc',label:'Solarbank Max',allowed:['bp7000']},
    solarbank_xe:{key:'solarbank_xe',label:'SOLIX XE',front:true,w:670,sbH:356,sbVis:356,cx:335,yin:178,gauge:[126,85,544,85],gw:[10,6],bat:'xe_b7',allowed:['xe_b7'],lcd:{a:0,k:0,p:[[130,39],[130,61],[335,62],[445,39],[445,61]],fz:[13,23,40]}},
    solarbank_xe_ac:{key:'solarbank_xe_ac',label:'SOLIX XE AC',front:true,w:670,sbH:356,sbVis:356,cx:335,yin:178,gauge:[126,85,544,85],gw:[10,6],bat:'xe_b7',allowed:['xe_b7'],lcd:{a:0,k:0,p:[[130,39],[130,61],[335,62],[445,39],[445,61]],fz:[13,23,40]}},
  };
  const MODEL_KEYS = [...Object.keys(MODELS), ...Object.keys(NEXT_FRONT)];
  const isNext = k => Object.hasOwn(NEXT_FRONT,k);
  const frontHost = (M) => {
    const w=M.w,h=M.sbH, x=w*.13, y=M.gauge[1], large=M.key==='solarbank4', max=M.key==='solarbank_max'||M.key==='solarbank_max_dc';
    if(M.noExpansion) return `<g class="sb-front-host" data-model="${M.key}"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="7" fill="#65696d" stroke="#969b9f" stroke-width="2"/><path d="M2 2H418L352 70H68Z" fill="#b2b5b8"/><path d="M2 2 68 70 2 230Z" fill="#8e9397"/><path d="M418 2 352 70 418 230Z" fill="#4c5358"/><path d="M68 70H352L418 230H2Z" fill="#54595e"/><rect x="177" y="39" width="63" height="25" rx="12" fill="#434d54" stroke="#767e82"/><circle cx="229" cy="51.5" r="8" fill="#68747a"/><path d="M190 51h3m5 0h3m5 0h3m5 0h3" stroke="#929ba0" stroke-width="2" stroke-linecap="round"/><path d="M20 230v2h22v-2m336 0v2h22v-2" stroke="#252a2e" stroke-width="3"/><text x="210" y="123" fill="#d1d6d8" text-anchor="middle" font-size="22">ANKER</text><text x="210" y="146" fill="#d1d6d8" text-anchor="middle" font-size="15" letter-spacing="6">SOLIX</text><text x="210" y="214" fill="#bdc2c5" text-anchor="middle" font-size="10">E1600</text></g>`;
    if(M.bat==='xe_b7') return `<g class="sb-front-host" data-model="${M.key}"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="5" fill="#8b9195" stroke="#b6bbbe" stroke-width="2"/><rect x="6" y="7" width="${w-12}" height="90" rx="3" fill="#171c21" stroke="#4b5055" stroke-width="2"/><path d="M8 101H${w-8}L${w-18} 118H18Z" fill="#b4b9bc"/><path d="M8 119H${w-8}V345H8Z" fill="#777e83"/><text x="335" y="179" text-anchor="middle" fill="#e0e3e3" font-size="30">ANKER</text><text x="335" y="207" text-anchor="middle" fill="#d4d9db" font-size="20" letter-spacing="7">SOLIX</text><text x="335" y="333" text-anchor="middle" fill="#c6cbcd" font-size="14">${M.label}</text></g>`;
    const bandY=large?15:max?106:y-9, bandH=large?91:max?96:18;
    return `<g class="sb-front-host" data-model="${M.key}"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="8" fill="#606368" stroke="#a9adb0" stroke-width="2"/><path d="M2 2H${w-2}L${w-x} ${bandY}H${x}Z" fill="#b1b2b3"/><path d="M2 2 ${x} ${bandY}v${bandH}L2 ${h-2}Z" fill="#86898c"/><path d="M${w-2} 2 ${w-x} ${bandY}v${bandH}L${w-2} ${h-2}Z" fill="#777a7e"/><path d="M${x} ${bandY+bandH}H${w-x}L${w-2} ${h-2}H2Z" fill="#7a7d80"/><rect x="${x}" y="${bandY}" width="${w-2*x}" height="${bandH}" rx="3" fill="#15191c" stroke="#3c4247" stroke-width="2"/><path d="M4 ${h-4}H${w-4}" stroke="#4b5055" stroke-width="3"/><text x="${w/2}" y="${large?bandY+bandH+44:bandY-22}" fill="#ecedec" text-anchor="middle" font-size="${max?25:18}" font-family="sans-serif" letter-spacing="1.2">ANKER SOLIX</text><text x="${w/2}" y="${h-17}" text-anchor="middle" fill="#b9bdbd" font-size="${max?13:10}" font-family="sans-serif">${M.label}</text></g>`;
  };
  const frontMod = (w,h,k,y,valid) => `<g class="sb-front-module" data-battery="${valid?k:'unknown'}" transform="translate(0 ${y})"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="6" fill="#505459" stroke="${valid?'#90969b':'#d9a84b'}" stroke-width="2" ${valid?'':'stroke-dasharray="10 7"'}/><path d="M4 5H${w-4}" stroke="#b5babd" stroke-width="2"/><path d="M4 ${h-4}H${w-4}" stroke="#282c30" stroke-width="4"/><text x="${w/2}" y="${h-14}" text-anchor="middle" fill="#c5c8c8" font-size="12" font-family="sans-serif">${valid?k.toUpperCase():'?'}</text></g>`;
  const frontDock = () => `<g class="sb-front-dock"><rect x="4" y="4" width="552" height="444" rx="9" fill="#92979b" stroke="#aeb4b5" stroke-width="3"/><rect x="4" y="316" width="552" height="132" rx="4" fill="#272b2e"/><path d="M8 322H552" stroke="#555c61" stroke-width="2"/><text x="280" y="176" fill="#e9eceb" font-size="36" font-family="sans-serif" text-anchor="middle">ANKER</text><text x="280" y="216" fill="#e9eceb" font-size="26" font-family="sans-serif" letter-spacing="7" text-anchor="middle">SOLIX</text><circle cx="280" cy="351" r="9" fill="#444a50" stroke="#7c8389" stroke-width="2"/></g>`;
  const frontMeter = (sm,x,y,w,h) => `<g class="sb-front-meter" data-meter="${sm}" transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="${h}" rx="1.4" fill="#33373b" stroke="#7b8389" stroke-width=".7"/><rect x="${w*.16}" y="${h*.26}" width="${w*.68}" height="${h*.5}" rx=".7" fill="#1f2327" stroke="#4b5156" stroke-width=".5"/>${[0,1,2].map(k=>`<circle cx="${w/2}" cy="${h*.48+k*h*.075}" r="${Math.min(1,w*.11)}" fill="#51575c"/>`).join('')}</g>`;
  const frontMeterRatio = (sm) => sm==='sm2'?19/105:54/105; // Gen 1 outline approximate; Gen 2 width/height from OEM manual
  const frontLed = [[100,390],[172,390],[244,390],[316,390],[388,390],[460,390]];
  const model = (c) => c && isNext(c.model) ? NEXT_FRONT[c.model] : c && c.style==='front' ? FRONT_MODELS[c.model] || FRONT_MODELS.solarbank3 : MODELS[c && c.model] || MODELS.solarbank3;
  /* batteries d'extension : BP1600 / BP2700 ou BP5000, au choix sous n'importe quelle Solarbank (option battery).
   * Les photos de batterie de chaque famille sont prises sous le même angle que leur Solarbank : on garde donc toujours la photo de la
   * famille de la Solarbank (raccord propre) et on n'ajuste que la hauteur du module (BP5000 plus haute qu'une BP2700).
   * jin = hauteur, dans la photo de batterie, où finit la Solarbank qui la surmonte (la photo BP5000 contient le bas de la Solarbank 4) */
  const BATS = { bp: { jin: 0, ratio: 130 / 428 }, bp4: { jin: 460, ratio: 276 / 532 }, bp7: { jin: 0, ratio: 171.5 / 440 } }; // ratio = hauteur visible d'un module / largeur
  const stackGeom = (M, v) => {
    if (M.front) {
      const k = String(v || M.bat).toLowerCase(), max=M.key==='solarbank_max'||M.key==='solarbank_max_dc'||M.bat==='xe_b7';
      if(M.noExpansion)return ()=>({W:M.w,dxs:0,H:M.sbVis,bps:''});
      const valid = M.allowed ? M.allowed.includes(k) : max ? k==='bp7000' : ['bp1600','bp2700','bp5000'].includes(k);
      const bh = valid ? ({bp1600:217.5,bp2700:217.5,bp5000:332.5,bp7000:275,xe_b7:275})[k] : (max?275:217.5); // BP1600 and BP2700 share OEM 460 × 217.5 mm front geometry
      return e=>({W:M.w,dxs:0,H:M.sbVis+e*bh,bps:Array.from({length:e},(_,j)=>frontMod(M.w,bh,k,M.sbVis+j*bh,valid)).join('')});
    }
    const k = { bp1600: 'bp', bp2700: 'bp', bp5000: 'bp4', bp7000: 'bp7' }[String(v || '').toLowerCase()] || M.bp, jin = BATS[M.bp].jin;
    // famille BP2700 : on étire la photo en hauteur ; famille BP5000 (photo qui contient le bas de la Solarbank 4) : photo intacte, remontée
    // sous la Solarbank pour raccourcir le module visible, sans déformer le raccord
    const vz = BATS[k].ratio / BATS[M.bp].ratio, st = M.step * vz, bh = jin ? M.bpH : M.bpH * vz, y0 = jin ? M.bpTop - (1 - vz) * (M.bpH - jin) : M.bpTop;
    return (e) => ({ W: M.w, dxs: 0, H: e ? y0 + (e - 1) * st + bh : M.sbVis,
      bps: Array.from({ length: e }, (_, q) => e - 1 - q).map((j) => `<image href="${PH.img[M.bp]}" x="0" y="${(y0 + j * st).toFixed(1)}" width="${M.w}" height="${bh.toFixed(1)}" preserveAspectRatio="none"/>`).join('') });
  };
  // batteries d'extension proposées dans l'éditeur (global et par Solarbank)
  const BATOPTS = [['bp2700', 'BP1600 / BP2700'], ['bp5000', 'BP5000'], ['bp7000', 'BP7000'], ['xe_b7','XE-B7-H (A17E23Z1-81)']];
  const DLED = [[91.5, 356.5], [146, 366.5], [200.5, 375.5], [256, 384.5], [311, 394.5], [367.5, 403.5]]; // 6 voyants du Power Dock
  const PHOTO = (label, n, M, c = {}) => {
    // une Solarbank seule n'a pas besoin du Power Dock (il ne sert qu'à partir de deux) : affiché seulement avec show_dock: true
    const noDock = c.show_dock !== true, sm = c.smart_meter === 2 || c.smart_meter === '2' ? 'sm2' : c.smart_meter === 1 || c.smart_meter === '1' ? 'sm1' : '';
    // pile : Solarbank en haut, batteries d'extension dessous, posée sur la ligne de sol (y = 170)
    // sans Power Dock, la pile se recentre dans le dessin
    const e = n - 1, G = stackGeom(M, c.battery)(e), H = G.H, s = Math.min((M.pw || 124) / G.W, 132 / H), X = (noDock ? 196 : 158) - (G.W / 2) * s, Y = 172 - H * s, bps = G.bps;
    const sd = 0.15, dx = 248, dy = 174 - 452 * sd, ex = X + (G.dxs + (M.front?M.w:428)) * s, yin = Y + M.yin * s, f = (v) => v.toFixed(1);
    const [gx1, gy1, gx2, gy2] = M.gauge;
    const stack = `<g transform="translate(${f(X)} ${f(Y)}) scale(${s.toFixed(4)})">${bps}${M.front?frontHost(M):`<image href="${PH.img[M.sb]}" x="${G.dxs}" width="${M.w}" height="${M.sbH}"/>`}</g>`;
    const lcd = LCD(M.lcd);
    const dock = noDock ? '' : `<g transform="translate(${dx} ${f(dy)}) scale(${sd})">${M.front?frontDock():`<image href="${PH.img.dock}" width="560" height="452"/>`}</g>`;
    // compteur intelligent Anker (Smart Meter 1 ou 2) : posé au-dessus du Power Dock, relié par un petit câble, avec la puissance du réseau
    const mh = 56, mw = sm ? (M.front?Math.round(mh*frontMeterRatio(sm)):Math.round(SMS[sm][0]*mh/SMS[sm][1])) : 0, mx = 290 - mw / 2, my = 36;
    const meter = sm ? `<path class="trk" d="M290 ${my + mh - 2}V${noDock ? 150 : f(dy + 4)}"/>${M.front?frontMeter(sm,f(mx),my,mw,mh):`<image href="${PH.img[sm]}" x="${f(mx)}" y="${my}" width="${mw}" height="${mh}"/>`}<text class="mtv" id="sbmeter" x="290" y="${my - 5}"></text>` : '';
    // nœud rond : anneau coloré, valeur au centre, libellé dessous
    const node = (cx, cls, id, ic) => `<g class="node ${cls}"><circle class="nbg" cx="${cx}" cy="70" r="27"/><circle class="nring" cx="${cx}" cy="70" r="27"/>
      <g transform="translate(${cx - 6} 50) scale(.5)">${ic}</g><text class="nv" id="${id}" x="${cx}" y="81"></text><text class="nl" id="${id}l" x="${cls==='nout'?394:6}" y="113" style="text-anchor:${cls==='nout'?'end':'start'}"></text></g>`;
    const sun = '<circle cx="12" cy="12" r="5" class="ng"/><path class="ngs" d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1"/>';
    const plug = '<path class="ng" d="M8 2h2v5H8zM14 2h2v5h-2zM6 7h12v4a6 6 0 0 1-5 5.9V22h-2v-5.1A6 6 0 0 1 6 11z"/>';
    const pv = `M61 70C96 70 ${f(X - 30)} ${f(yin)} ${f(X + 6)} ${f(yin)}`, bt = noDock ? '' : `M${f(ex - 16)} 166C${f(ex + 6)} 172 ${dx - 6} 172 ${dx + 10} 162`;
    // sans station d'accueil, la sortie part directement de la Solarbank
    const out = noDock ? `M${f(ex - 4)} ${f(yin)}C${f(ex + 40)} ${f(yin)} 318 70 345 70` : `M${dx + 78} ${f(dy + 24)}C352 ${f(dy + 24)} 362 112 369 97`;
    return `<svg class="sb photo${M.front?' front':''}" viewBox="0 0 400 200" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}"><defs>
      <radialGradient id="sbaura"><stop offset="0" stop-color="var(--lc)" stop-opacity=".28"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient>
      <linearGradient id="sbfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="sbrefl" maskUnits="userSpaceOnUse" x="0" y="170" width="400" height="40"><rect x="0" y="170" width="400" height="40" fill="url(#sbfade)"/></mask>
      <linearGradient id="sbfloor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b939d" stop-opacity="0"/><stop offset=".5" stop-color="#8b939d" stop-opacity=".5"/><stop offset="1" stop-color="#8b939d" stop-opacity="0"/></linearGradient></defs>
      <ellipse class="aura" cx="200" cy="118" rx="150" ry="78" fill="url(#sbaura)"/>
      <g class="refl" mask="url(#sbrefl)"><g transform="translate(0 342) scale(1 -1)">${stack}${dock}</g></g>
      <rect x="40" y="171.5" width="320" height="1" fill="url(#sbfloor)"/>
      <path class="trk" d="${pv}"/><path class="flow fpv" d="${pv}"/>
      ${noDock ? '' : `<path class="trk" d="${bt}"/><path class="flow fbat" d="${bt}"/>`}
      <path class="trk" d="${out}"/><path class="flow fout" d="${out}"/>
      ${stack}
      <g transform="translate(${f(X + G.dxs * s)} ${f(Y)}) scale(${s.toFixed(4)})"><line class="gtrack" ${M.gw ? `style="stroke-width:${M.gw[0]}"` : ''} x1="${gx1}" y1="${gy1}" x2="${gx2}" y2="${gy2}"/><line class="gauge" id="sbgauge" ${M.gw ? `style="stroke-width:${M.gw[1]}"` : ''} x1="${gx1}" y1="${gy1}" x2="${gx1}" y2="${gy1}"/>${lcd}</g>
      ${dock}
      ${noDock ? '' : `<g transform="translate(${dx} ${f(dy)}) scale(${sd})">${(M.front?frontLed:DLED).map(([x,y],i)=>`<ellipse class="dled" style="--i:${i}" cx="${x}" cy="${y}" rx="10" ry="2.8"${M.front?'':` transform="rotate(10.3 ${x} ${y})"`}/>`).join('')}</g>`}
      ${meter}${c.entity_ac_socket ? ACS('sbac', X - 2, 166, 'end') : ''}
      <path class="bolt" transform="translate(${f(X + (G.dxs + (M.cx || 214)) * s - 46)} ${f(Y - 28)}) scale(.62)" d="M6 0 l-14 19 h8.5 l-4.5 16 l15 -20.5 h-9 z"/>
      <path class="arr" transform="translate(${f(X + (G.dxs + (M.cx || 214)) * s - 46)} ${f(Y - 28)}) scale(.62)" d="M0 0 l-12 13 h7 v18 h10 v-18 h7 z"/>
      <text class="soc" x="${f(X + (G.dxs + (M.cx || 214)) * s)}" y="${f(Y - 8)}" id="sbsoc"></text>
      ${node(34, 'nsol', 'sbws', sun)}${node(372, 'nout', 'sbwo', plug)}</svg>`;
  };

  /* ---- plusieurs Solarbank (2 à 4) branchées sur un même Power Dock : option units ----
   * comme une installation réelle : le Power Dock est fixé au mur, centré au-dessus des Solarbank, et le câble de chacune monte jusqu'à lui
   * (bleu quand elle alimente, vert quand elle se recharge) ; le Power Dock part vers le tableau électrique (Smart Meter) puis la sortie maison.
   * Sous chaque Solarbank : nom, puissance solaire et, si renseignée, la prise de secours (AC) */
  const SMS = { sm1: [174, 260], sm2: [91, 260] }; // taille des photos détourées du Smart Meter 1 / 2
  const smKey = (c) => (c.smart_meter === 2 || c.smart_meter === '2' ? 'sm2' : c.smart_meter === 1 || c.smart_meter === '1' ? 'sm1' : '');
  const SUN = '<circle cx="12" cy="12" r="5" class="ng"/><path class="ngs" d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1"/>';
  // prise de secours (AC) : pictogramme de prise + puissance, en bleu quand elle débite
  const ACS = (id, x, y, anchor = 'start') => `<g class="acg" id="${id}g"><g transform="translate(${anchor === 'end' ? x - 7 : x + 6} ${y - 3.5})"><rect class="acb" x="-6" y="-6" width="12" height="12" rx="3.5"/>
    <circle class="ach" cx="-2.2" cy="0" r="1.2"/><circle class="ach" cx="2.2" cy="0" r="1.2"/></g><text class="act" id="${id}" x="${anchor === 'end' ? x - 16 : x + 15}" y="${y}" text-anchor="${anchor}"></text></g>`;
  const UNITS = (label, U, c = {}) => {
    const n = U.length, slot = n > 3 ? 104 : 114, x0 = 10, uw = n * slot, sd = 0.16, dw = 560 * sd, dh = 452 * sd, dcx = x0 + uw / 2, dx = dcx - dw / 2, dy = 4, f = (v) => v.toFixed(1);
    const busY = dy + dh + 12, fl = 236, anyAc = U.some((u) => u.hasAc), Hv = fl + (anyAc ? 46 : 32);
    // colonne de droite : tableau électrique (avec le Smart Meter) puis nœud de sortie maison
    const sm = smKey(c), pw = 62, px = x0 + uw + 14, ncx = px + pw / 2, ncy = fl - 52, W = px + pw + 8, py = dy + 8, ph = 98;
    const front=c.style==='front'||U.some(u=>u.M.front), mh = 52, mw = sm ? (front?Math.round(mh*frontMeterRatio(sm)):Math.round(SMS[sm][0]*mh/SMS[sm][1])) : 0, dyo = dy + dh * 0.34;
    const panel = sm ? `<g class="epan"><rect class="epb" x="${px}" y="${py}" width="${pw}" height="${ph}" rx="4"/><rect class="epi" x="${px + 5}" y="${py + 5}" width="${pw - 10}" height="${ph - 10}" rx="2"/>
      <rect class="rail" x="${px + 7}" y="${py + 20 + mh / 2}" width="${pw - 14}" height="5" rx="1"/>
      ${[0, 1, 2].map((k) => `<rect class="brk" x="${px + 9 + k * 9}" y="${py + ph - 27}" width="7" height="16" rx="1"/><rect class="brl" x="${px + 11 + k * 9}" y="${py + ph - 23}" width="3" height="5" rx=".8"/>`).join('')}
      ${front?frontMeter(sm,f(px+pw-8-mw),py+12,mw,mh):`<image href="${PH.img[sm]}" x="${f(px + pw - 8 - mw)}" y="${py + 12}" width="${mw}" height="${mh}"/>`}</g>
      <text class="mtv" id="sbmeter" x="${ncx}" y="${py + ph + 11}"></text>` : '';
    const out1 = `M${f(dx + dw - 8)} ${f(dyo)}H${sm ? px + 4 : f(ncx - 6)}${sm ? '' : `Q${f(ncx)} ${f(dyo)} ${f(ncx)} ${f(dyo + 6)}V${ncy - 27}`}`;
    const out2 = sm ? `M${ncx} ${py + ph + 15}V${ncy - 27}` : ''; // sous la puissance du Smart Meter
    const units = U.map((u, i) => {
      const M = u.M, e = u.e, G = stackGeom(M, u.bat)(e), H = G.H, s = Math.min((slot - 16) / G.W, 124 / H);
      const cx = x0 + slot * i + slot / 2, X = cx - (G.W / 2) * s, Y = fl - H * s, [gx1, gy1, gx2, gy2] = M.gauge, sc = s.toFixed(4), bps = G.bps;
      const lcd = LCD(M.lcd, i);
      // câble mural : part de l'arrière de la Solarbank, monte, rejoint le dessous du Power Dock (les plus éloignées passent au-dessus)
      const d = Math.abs(i - (n - 1) / 2), by = busY - d * 5, ax = dcx + (i - (n - 1) / 2) * 9, ux = X + G.W * s * 0.8, dir = ax > ux ? 1 : -1;
      const bus = `M${f(ux)} ${f(Y + 14)}V${f(by + 4)}Q${f(ux)} ${f(by)} ${f(ux + 4 * dir)} ${f(by)}H${f(ax - 4 * dir)}Q${f(ax)} ${f(by)} ${f(ax)} ${f(by - 4)}V${f(dy + dh - 10)}`;
      return `<g class="unit" id="sbu${i}"><path class="trk" d="${bus}"/><path class="flow fu" d="${bus}"/>
        <g transform="translate(${f(X)} ${f(Y)}) scale(${sc})">${bps}<g transform="translate(${G.dxs} 0)">${M.front?frontHost(M):`<image href="${PH.img[M.sb]}" width="${M.w}" height="${M.sbH}"/>`}
        <line class="gtrack" ${M.gw ? `style="stroke-width:${M.gw[0]}"` : ''} x1="${gx1}" y1="${gy1}" x2="${gx2}" y2="${gy2}"/><line class="gauge" id="sbg${i}" ${M.gw ? `style="stroke-width:${M.gw[1]}"` : ''} x1="${gx1}" y1="${gy1}" x2="${gx1}" y2="${gy1}"/>${lcd}</g></g>
        <text class="soc" id="sbsoc${i}" x="${f(X + (G.dxs + (M.cx || 214)) * s)}" y="${f(Y - 7)}"></text>
        <text class="un" id="sbun${i}" x="${cx}" y="${fl + 13}"></text>
        <g transform="translate(${cx - 25} ${fl + 18}) scale(.5)">${SUN}</g><text class="uv" id="sbus${i}" x="${cx - 10}" y="${fl + 27.5}"></text>
        ${u.hasAc ? ACS(`sbac${i}`, cx - 25, fl + 41.5) : ''}</g>`;
    }).join('');
    return `<svg class="sb photo multi${front?' front':''}" style="max-width:calc(${Math.round(W * 1.25)}px * var(--illus-scale,1))" viewBox="0 0 ${f(W)} ${Hv}" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}"><defs>
      <radialGradient id="sbaura"><stop offset="0" stop-color="var(--lc)" stop-opacity=".22"/><stop offset="1" stop-color="var(--lc)" stop-opacity="0"/></radialGradient>
      <linearGradient id="sbfloor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b939d" stop-opacity="0"/><stop offset=".5" stop-color="#8b939d" stop-opacity=".5"/><stop offset="1" stop-color="#8b939d" stop-opacity="0"/></linearGradient></defs>
      <ellipse class="aura" cx="${f(W / 2)}" cy="150" rx="${f(W / 2.2)}" ry="95" fill="url(#sbaura)"/>
      <rect x="6" y="${fl - 0.5}" width="${f(W - 12)}" height="1" fill="url(#sbfloor)"/>
      <path class="trk" d="${out1}"/><path class="flow fout" d="${out1}"/>${out2 ? `<path class="trk" d="${out2}"/><path class="flow fout" d="${out2}"/>` : ''}
      ${units}
      <g transform="translate(${f(dx)} ${dy}) scale(${sd})">${front?frontDock():`<image href="${PH.img.dock}" width="560" height="452"/>`}
      ${(front?frontLed:DLED).map(([x,y],i)=>`<ellipse class="dled" style="--i:${i}" cx="${x}" cy="${y}" rx="10" ry="2.8"${front?'':` transform="rotate(10.3 ${x} ${y})"`}/>`).join('')}</g>
      <text class="soc" id="sbsoc" x="${f(dx - 6)}" y="${f(dy + dh / 2 + 4)}" text-anchor="end" style="text-anchor:end"></text>
      ${panel}
      <g class="node nout"><circle class="nbg" cx="${ncx}" cy="${ncy}" r="27"/><circle class="nring" cx="${ncx}" cy="${ncy}" r="27"/>
      <g transform="translate(${ncx - 6} ${ncy - 20}) scale(.5)">${'<path class="ng" d="M8 2h2v5H8zM14 2h2v5h-2zM6 7h12v4a6 6 0 0 1-5 5.9V22h-2v-5.1A6 6 0 0 1 6 11z"/>'}</g><text class="nv" id="sbwo" x="${ncx}" y="${ncy + 11}"></text><text class="nl" id="sbwol" x="${ncx+27}" y="${ncy + 43}" style="text-anchor:end"></text></g></svg>`;
  };

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceSolarbankCard extends Base {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_soc: 'sensor@battery:state_of_charge;sensor@battery:state_of_charge_total', entity_solar: 'sensor@power:input_power|solar_power_total',
        entity_output: 'sensor@power:ac_to_home_load;sensor@power:solarbank_output_power|output_power_total!dc|ac|device',
        entity_battery_power: 'sensor@power:battery_power_signed|battery_power_signed_total', entity_home: 'sensor@power:home_load_power', entity_third_party: 'sensor@power:other_solar_power',
        entity_daily_yield: 'sensor@energy:daily_solar_production', entity_total_yield: 'sensor@energy:total_output_energy', entity_forecast: 'sensor@energy:solar_forecast_today',
        entity_capacity: 'number:battery_capacity', entity_expansion: 'sensor:sub_package_num', entity_mode: 'select:preset_usage_mode', entity_savings: 'sensor:total_saved_money',
        entity_co2: 'sensor:total_co2_saving', entity_error: 'sensor:err_code', entity_cloud: 'sensor:status_desc', entity_ac_socket: 'sensor@power:ac_socket',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), find = (re) => ids.find((i) => i.startsWith('sensor.') && re.test(i)) || '';
      return { entity_soc: find(/(solarbank|solix|anker).*(soc|ladestand|battery|akku)/i), entity_solar: find(/(solarbank|solix|anker).*(solar|pv)/i), entity_output: find(/(solarbank|solix|anker).*(output|einspeis|ausgang)/i) };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { style: 'photo', model: 'solarbank3', threshold: 10, max_power: 1200, low_threshold: 15, expansion: 0, invert_power: false, show_status: true, ...Object.fromEntries(TILES.map(([, , , o]) => [o, true])), ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _loc() { return window.applianceLocale(this._c, this._hass); }
    _st(id) { return id && this._hass ? this._hass.states[id] : undefined; }
    _ok(s) { return !!s && s.state !== 'unavailable' && s.state !== 'unknown'; }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d || '').trim(); }
    _fmt(v, d = 0) { return v == null || isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // valeur numérique d'une entité, null si absente ou indisponible
    _n(id) { const s = this._st(id); if (!id || !this._ok(s)) return null; const v = parseFloat(s.state); return isFinite(v) ? v : null; }
    _w(id) { const s = this._st(id); if (!id || !this._ok(s)) return null; const v = window.applianceWatts ? window.applianceWatts(s) : parseFloat(s.state); return isFinite(v) ? v : null; }
    // Battery direction must come from mapped actual power. A finite numeric
    // state and a compatible unit are required; no partial parse or energy unit.
    _batteryW(id) {
      const e=this._st(id); if(!this._ok(e))return null;
      const u=String(e.attributes?.unit_of_measurement??'').trim(), scale={W:1,kW:1000,MW:1000000}[u];
      if(!scale||(e.attributes?.device_class&&e.attributes.device_class!=='power'))return null;
      const raw=String(e.state).trim();
      if(!/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/.test(raw))return null;
      const value=Number(raw)*scale; return Number.isFinite(value)?value:null;
    }
    // Exact fronts never coerce malformed states or silently derive an incomplete aggregate.
    _frontNumber(id, units, classes, nonnegative=true) {
      const e=this._st(id); if(!this._ok(e))return null;
      const unit=String(e.attributes?.unit_of_measurement??'').trim(), cls=e.attributes?.device_class;
      const raw=String(e.state).trim(), factor=Object.hasOwn(units,unit)?units[unit]:null;
      if(factor===null||(cls&&!classes.includes(cls))||!/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/.test(raw))return null;
      const v=Number(raw)*factor; return Number.isFinite(v)&&(!nonnegative||v>=0)?v:null;
    }
    _frontSoc(id) { const v=this._frontNumber(id,{'%':1,'':1},['battery']);return v!==null&&v<=100?v:null; }
    _frontWatts(id, signed=false) { return this._frontNumber(id,{W:1,kW:1000,MW:1000000},['power'],!signed); }
    _frontCap(o=this._c) { const n=o.entity_capacity?this._frontNumber(o.entity_capacity,{Wh:1,kWh:1000,MWh:1000000},['energy']):Number(o.capacity_wh);return Number.isFinite(n)&&n>0?n:null; }
    _batteryMapped(o) { return !!(o.entity_battery_power||o.entity_battery_charging_power||o.entity_battery_discharging_power); }
    _batteryPower(o,invert) {
      if(o.entity_battery_power){const v=this._batteryW(o.entity_battery_power);return v===null?null:invert?-v:v;}
      const ch=this._batteryW(o.entity_battery_charging_power),dis=this._batteryW(o.entity_battery_discharging_power);
      return ch===null||dis===null||ch<0||dis<0||(ch>0&&dis>0)||o.entity_battery_charging_power===o.entity_battery_discharging_power?null:ch-dis;
    }
    // énergie en kWh (capteur en Wh / kWh / MWh)
    _kwh(id) { const v = this._n(id); if (v === null) return null; const u = this._unit(id, 'kWh'); return /^wh$/i.test(u) ? v / 1000 : /^mwh$/i.test(u) ? v * 1000 : v; }
    // capacité en Wh : entité (Wh / kWh), sinon capacity_wh
    _capWh(o = this._c) { const v = this._n(o.entity_capacity); if (v !== null) return /^kwh$/i.test(this._unit(o.entity_capacity, 'Wh')) ? v * 1000 : v; return Number(o.capacity_wh) > 0 ? Number(o.capacity_wh) : null; }
    // unités branchées sur le Power Dock (1 à 4), ignorées en style illustration
    _units() { const u = this._c.units; return this._c.style !== 'illustration' && Array.isArray(u) ? u.filter((x) => x && typeof x === 'object').slice(0, 4) : []; }
    _unit1(u, i, front=false) {
      const c = this._c, soc = front?this._frontSoc(u.entity_soc):this._n(u.entity_soc), solar = front?this._frontWatts(u.entity_solar):this._w(u.entity_solar), out = front?this._frontWatts(u.entity_output):this._w(u.entity_output);
      const M=model({model:u.model,style:c.style});
      let bp=this._batteryPower(u,u.invert_power??c.invert_power);
      if (!M.front && !this._units().some(x=>isNext(x.model)) && !this._batteryMapped(u) && bp === null && solar !== null && out !== null) bp = solar - out;
      const x = this._n(u.entity_expansion), e = M.noExpansion?0:Math.max(0, Math.min(5, Math.round(x !== null ? x : Number(u.expansion) || 0)));
      const ok = front?[soc,solar,out,bp].some(v=>v!==null):[u.entity_soc, u.entity_solar, u.entity_output].filter(Boolean).some((id) => this._ok(this._st(id))) || bp!==null;
      return { soc, solar, out, bp, e, ac: front?this._frontWatts(u.entity_ac_socket):this._w(u.entity_ac_socket), hasAc: !!u.entity_ac_socket, bat: u.battery ?? c.battery, ok, cap: front?this._frontCap(u):this._capWh(u), M, model: MODEL_KEYS.includes(u.model) ? u.model : 'solarbank3', name: u.name || `Solarbank ${i + 1}`, id: u.entity_soc || u.entity_solar || u.entity_output };
    }
    // prise de secours (AC) : puissance, pictogramme allumé quand elle débite
    _ac(id, v, th) { const t = this._root.getElementById(id); if (!t) return; t.textContent = v === null ? '--' : Math.abs(v) >= 1000 ? `${this._fmt(v / 1000, 2)} kW` : `${this._fmt(v)} W`; this._root.getElementById(id + 'g').classList.toggle('acon', (v || 0) > th); }
    _fmtH(h) { if (!isFinite(h) || h <= 0) return '--'; const m = Math.round(h * 60); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; }

    _calc() {
      const c = this._c, th = Number(c.threshold) || 10;
      const units=this._units(),front=model(c).front||units.some(u=>model({model:u.model,style:c.style}).front);
      const U = units.map((u, i) => this._unit1(u, i, front));
      // Exact fronts aggregate only complete, distinct, independently mapped reports.
      const distinct = ids => ids.length>0&&ids.every(Boolean)&&new Set(ids).size===ids.length;
      const sourceIds = k => units.flatMap(u=>k==='bp'?(u.entity_battery_power?[u.entity_battery_power]:[u.entity_battery_charging_power,u.entity_battery_discharging_power]):[u[k==='solar'?'entity_solar':k==='out'?'entity_output':'entity_soc']]);
      const sum = (k) => { const v = U.map((u) => u[k]).filter((x) => x !== null); return v.length&&(!front||(v.length===U.length&&distinct(sourceIds(k)))) ? v.reduce((a, b) => a + b, 0) : null; };
      const watts=(id,signed=false)=>front?this._frontWatts(id,signed):this._w(id);
      let soc = front?this._frontSoc(c.entity_soc):this._n(c.entity_soc), solar = watts(c.entity_solar), out = watts(c.entity_output);
      const home = watts(c.entity_home), third = watts(c.entity_third_party);
      let bp=this._batteryPower(c,c.invert_power);
      const strict=model(c).front||U.some(u=>u.M.front)||this._batteryMapped(c)||this._units().some(u=>this._batteryMapped(u));
      if (U.length) {
        // sans entité du Power Dock : total des unités ; niveau moyen pondéré par la capacité (sinon par le nombre de modules)
        if (solar === null&&(!front||!c.entity_solar)) solar = sum('solar'); if (out === null&&(!front||!c.entity_output)) out = sum('out'); if (bp === null && !this._batteryMapped(c) && (!strict || U.every(u=>u.bp!==null))) bp = sum('bp');
        if (soc === null&&(!front||!c.entity_soc)) { const w = U.filter((u) => u.soc !== null), W = w.reduce((a, u) => a + (u.cap || 1 + u.e), 0); soc = W&&(!front||(w.length===U.length&&U.every(u=>u.cap)&&distinct(sourceIds('soc')))) ? Math.round(w.reduce((a, u) => a + u.soc * (u.cap || 1 + u.e), 0) / W) : null; }
      }
      // sans capteur de puissance de la batterie : solaire − sortie (positif = charge)
      if (!strict && bp === null && solar !== null && out !== null) bp = solar - out;
      const es = this._st(c.entity_error), err = c.entity_error && this._ok(es) && !BAD_RE.test(String(es.state).trim()) ? String(es.state).trim() : '';
      const cs = this._st(c.entity_cloud), offline = !!c.entity_cloud && !!cs && cs.state !== 'unavailable' ? (/^(on|true|connected|verbunden|online|connect[ée]|ok)$/i.test(String(cs.state).trim()) ? false : OFFLINE_RE.test(String(cs.state))) : false;
      const known = (front?[soc,solar,out,bp].some(v=>v!==null):[c.entity_soc, c.entity_solar, c.entity_output].filter(Boolean).some((i) => this._ok(this._st(i))) || bp!==null) || U.some((u) => u.ok);
      let st = front&&err?'fault':front&&offline?'offline':!known ? 'unavailable' : err ? 'fault' : offline ? 'offline' : bp !== null && bp > th ? 'charging' : bp !== null && bp < -th ? 'discharging' : front ? bp===null?'unknown':'idle' : (solar || 0) > th && (out || 0) > th ? 'solar' : 'idle';
      const cap = (front?this._frontCap():this._capWh()) ?? (U.length && U.every((u) => u.cap)&&(!front||!c.entity_capacity) ? U.reduce((a, u) => a + u.cap, 0) : null), exp = this._n(c.entity_expansion), n = model(c).noExpansion?1:Math.max(1, Math.min(6, 1 + Math.round(exp !== null ? exp : Number(c.expansion) || 0)));
      let hours = NaN, toFull = null;
      if (cap && soc !== null && bp !== null && Math.abs(bp) > th) { toFull = bp > 0; hours = toFull ? ((100 - soc) / 100 * cap) / bp : (soc / 100 * cap) / -bp; }
      const key = U.length ? U.map((u) => `${u.model}:${u.e}`).join() : `${c.style}:${n}`;
      return { st, front, soc, solar, out, home, third, bp, err, offline, cap, n, hours, toFull, th, U, key };
    }

    _build() {
      const c = this._c, root = this.shadowRoot || this.attachShadow({ mode: 'open' }), K = this._calc();
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="sbtitle"></div><div class="badge" id="sbbadge"></div></div>
        <div class="alert" id="sbalert"></div>
        ${K.U.length ? UNITS(c.name || this._t('name'), K.U, c) : c.style === 'illustration' ? SVG(c.name || this._t('name'), K.n) : PHOTO(c.name || this._t('name'), K.n, model(c), c)}
        ${K.U.length && c.show_units !== false ? `<div class="units">${K.U.map((u, i) => `<div class="urow" data-i="${i}"><div class="n"><i class="d"></i><span class="un-n" style="display:inline"></span></div>
          <span class="s"><ha-icon icon="mdi:battery"></ha-icon><b></b></span><span class="p"><ha-icon icon="mdi:solar-power"></ha-icon><b></b></span><span class="o"><ha-icon icon="mdi:home-lightning-bolt"></ha-icon><b></b></span></div>`).join('')}</div>` : ''}
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${window.applianceIcon(c, k, ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity_soc || c.entity_solar || c.entity_output));
      root.querySelectorAll('.urow').forEach((el) => el.addEventListener('click', () => this._more(K.U[Number(el.dataset.i)].id)));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => { const t = TILES.find((x) => x[0] === el.dataset.k); this._more(t && c[t[2]]); }));
      this._root = root; this._card = root.querySelector('ha-card'); this._nm = K.key; this._built = true;
    }

    _render() {
      const K = this._calc();
      if (!this._built || K.key !== this._nm) this._build();
      const c = this._c, r = this._root, th = K.th, big = Math.max(K.solar || 0, Math.abs(K.bp || 0), K.out || 0);
      const active=!['fault','offline','unavailable'].includes(K.st),pvOn = active&&((K.solar || 0) + (K.third || 0)) > th, outOn = active&&(K.out || 0) > th;
      this._card.className = `${K.st}${pvOn ? ' pvon' : ''}${outOn ? ' outon' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      // vitesse des flux : plus la puissance est élevée, plus ils vont vite (de 2,2 s à 0,6 s par motif)
      this._card.style.setProperty('--fs', `${(2.2 - 1.6 * Math.min(1, big / (Number(c.max_power) || 1200))).toFixed(2)}s`);
      // couleur du niveau : vert, orange sous low_threshold, rouge sous la moitié de ce seuil
      const low = Number(c.low_threshold) || 15, lc = K.soc === null ? '' : K.soc < low / 2 ? 'var(--sb-alert)' : K.soc < low ? 'var(--sb-warn)' : '';
      if (lc) this._card.style.setProperty('--lc', lc); else this._card.style.removeProperty('--lc');
      r.getElementById('sbtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('sbbadge'); badge.textContent = this._t(K.st === 'solar' ? 'st_solar' : K.st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('sbalert'); al.textContent = K.err ? `${this._t('error')} ${K.err}` : K.offline ? this._t('cloud_off') : ''; al.classList.toggle('on', !!(K.err || K.offline));

      // remplissage de la pile : de bas en haut, module après module
      const pct = K.soc === null ? 0 : Math.max(0, Math.min(100, K.soc));
      r.querySelectorAll('.fill').forEach((f) => {
        const i = Number(f.dataset.i), fr = Math.max(0, Math.min(1, (pct / 100) * K.n - i)), h = Number(f.dataset.h) * fr, y0 = Number(f.dataset.y) + Number(f.dataset.h);
        f.setAttribute('height', h.toFixed(1)); f.setAttribute('y', (y0 - h).toFixed(1));
      });
      const gg = r.getElementById('sbgauge');
      if (gg) { const [x1, y1, x2, y2] = model(c).gauge, f = pct / 100; gg.setAttribute('x2', (x1 + (x2 - x1) * f).toFixed(1)); gg.setAttribute('y2', (y1 + (y2 - y1) * f).toFixed(1)); gg.style.opacity = pct > 0 ? 1 : 0; }
      const lw = (v) => (v === null ? '--' : Math.abs(v) >= 1000 ? `${this._fmt(v / 1000, 2)} kW` : `${this._fmt(v)} W`);
      const li = r.getElementById('sblin'); if (li) { li.textContent = lw(K.solar); r.getElementById('sblout').textContent = lw(K.out); r.getElementById('sblsoc').textContent = K.soc === null ? '--' : `${this._fmt(pct)}%`; }
      r.getElementById('sbsoc').textContent = K.soc === null ? '' : `${this._fmt(pct)} %`;
      const mt = r.getElementById('sbmeter'); if (mt) { const mv = K.front?this._frontWatts(c.entity_meter,true):this._w(c.entity_meter); mt.textContent = mv === null ? '' : Math.abs(mv) >= 1000 ? `${this._fmt(mv / 1000, 2)} kW` : `${this._fmt(mv)} W`; }
      this._ac('sbac', K.front?this._frontWatts(c.entity_ac_socket):this._w(c.entity_ac_socket), th);
      const ws = r.getElementById('sbws'); if (ws) ws.textContent = K.solar !== null ? `${this._fmt(K.solar)} W` : '';
      r.getElementById('sbwo').textContent = K.out !== null ? `${this._fmt(K.out)} W` : '';
      // chaque unité : état (couleur, jauge, flux), niveau, solaire, écran de la Solarbank 4, ligne sous le dessin
      K.U.forEach((u, i) => {
        const g = r.getElementById(`sbu${i}`), up = u.soc === null ? 0 : Math.max(0, Math.min(100, u.soc));
        const us = !u.ok || !active ? 'uoff' : u.bp !== null && u.bp > th ? 'uchg' : u.bp !== null && u.bp < -th ? 'udis' : K.front&&u.bp===null?'uunknown':'uidle';
        const col = u.soc !== null && u.soc < low / 2 ? 'var(--sb-alert)' : u.soc !== null && u.soc < low ? 'var(--sb-warn)' : us === 'udis' ? 'var(--sb-out)' : 'var(--sb-ok)';
        const cls = `${us}${us!=='uoff'&&(u.solar || 0) > th ? ' upv' : ''}${us!=='uoff'&&(u.out || 0) > th && us !== 'uchg' ? ' uout' : ''}`;
        g.setAttribute('class', `unit ${cls}`); g.style.setProperty('--ulc', col);
        const gu = r.getElementById(`sbg${i}`), [x1, y1, x2, y2] = u.M.gauge;
        gu.setAttribute('x2', (x1 + (x2 - x1) * up / 100).toFixed(1)); gu.setAttribute('y2', (y1 + (y2 - y1) * up / 100).toFixed(1)); gu.style.opacity = up > 0 ? 1 : 0;
        r.getElementById(`sbsoc${i}`).textContent = u.soc === null ? '' : `${this._fmt(up)} %`;
        r.getElementById(`sbun${i}`).textContent = u.name;
        r.getElementById(`sbus${i}`).textContent = u.solar === null ? '--' : `${this._fmt(u.solar)} W`;
        this._ac(`sbac${i}`, u.ac, th);
        const ul = r.getElementById(`sblin${i}`); if (ul) { ul.textContent = lw(u.solar); r.getElementById(`sblout${i}`).textContent = lw(u.out); r.getElementById(`sblsoc${i}`).textContent = u.soc === null ? '--' : `${this._fmt(up)}%`; }
        const row = r.querySelector(`.urow[data-i="${i}"]`);
        if (row) {
          row.className = `urow ${us}`; row.style.setProperty('--ulc', col); row.querySelector('.un-n').textContent = u.name;
          row.querySelector('.s b').textContent = u.soc === null ? '--' : `${this._fmt(u.soc, u.soc % 1 ? 1 : 0)} %`;
          row.querySelector('.p b').textContent = lw(u.solar); row.querySelector('.o b').textContent = lw(u.out);
        }
      });
      const cs = r.getElementById('sbcs'), co = r.getElementById('sbco'); if (cs) cs.style.display = K.solar !== null ? '' : 'none'; if (co) co.style.display = K.out !== null ? '' : 'none';
      const ls = r.getElementById('sbwsl'), lo = r.getElementById('sbwol'); if (ls) ls.textContent = this._l('solar'); if (lo) { lo.textContent = this._l('out'); lo.removeAttribute('textLength'); lo.removeAttribute('lengthAdjust'); if(typeof lo.getComputedTextLength==='function'&&lo.getComputedTextLength()>60){lo.setAttribute('textLength','60');lo.setAttribute('lengthAdjust','spacingAndGlyphs');} }
      if (ls) r.getElementById('sbws').textContent = K.solar !== null ? this._fmt(K.solar) + ' W' : '--';
      if (lo) r.getElementById('sbwo').textContent = K.out !== null ? (Math.abs(K.out) >= 1000 ? `${this._fmt(K.out / 1000, 2)} kW` : `${this._fmt(K.out)} W`) : '--';

      const bat = K.bp === null ? '--' : this._fmt(Math.abs(K.bp));
      const kw = (v) => (v === null ? ['--', ''] : Math.abs(v) >= 1000 ? [this._fmt(v / 1000, 2), 'kW'] : [this._fmt(v), 'W']);
      const ms = this._st(c.entity_mode), tf = K.toFull, mu = K.U.length > 0;
      const V = {
        soc: [c.entity_soc || (mu && K.soc !== null), K.soc === null ? '--' : this._fmt(K.soc, K.soc % 1 ? 1 : 0), '%'],
        solar: [c.entity_solar || (mu && K.solar !== null), ...kw(K.solar)], out: [c.entity_output || (mu && K.out !== null), ...kw(K.out)], home: [c.entity_home, ...kw(K.home)], third: [c.entity_third_party, ...kw(K.third)],
        bat: [this._batteryMapped(c) || (mu && K.bp !== null), K.bp === null ? '--' : (Math.abs(K.bp) >= 1000 ? this._fmt(Math.abs(K.bp) / 1000, 2) : bat), K.bp === null ? '' : `${Math.abs(K.bp) >= 1000 ? 'kW' : 'W'} ${K.bp > K.th ? '↑' : K.bp < -K.th ? '↓' : ''}`.trim()],
        daily: [c.entity_daily_yield, this._fmt(this._kwh(c.entity_daily_yield), 2), 'kWh'], total: [c.entity_total_yield, this._fmt(this._kwh(c.entity_total_yield), 0), 'kWh'],
        forecast: [c.entity_forecast, this._fmt(this._kwh(c.entity_forecast), 2), 'kWh'],
        cap: [c.entity_capacity || c.capacity_wh || (mu && K.cap !== null), K.cap === null ? '--' : K.cap >= 1000 ? this._fmt(K.cap / 1000, 2) : this._fmt(K.cap), K.cap === null ? '' : K.cap >= 1000 ? 'kWh' : 'Wh'],
        time: [K.cap && K.soc !== null && K.bp !== null, this._fmtH(K.hours), ''],
        mode: [c.entity_mode, this._ok(ms) ? ((this._hass.formatEntityState ? this._hass.formatEntityState(ms) : ms.state)) : '--', ''],
        saving: [c.entity_savings, this._fmt(this._n(c.entity_savings), 2), this._unit(c.entity_savings, window.applianceCurrency(c, this._hass))], co2: [c.entity_co2, this._fmt(this._n(c.entity_co2), 1), this._unit(c.entity_co2, 'kg')],
      };
      TILES.forEach(([k, , , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [has, val, unit] = V[k];
        el.classList.toggle('hide', !has || c[opt] === false);
        el.querySelector('.lbl').textContent = k === 'time' ? this._l(tf ? 'time_full' : 'time_empty') : this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceSolarbankCardEditor extends HTMLElement {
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
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const tr = (k) => (T[window.applianceLang(T, this._c, this._hass)] || {})[k] ?? T.en[k] ?? k;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'style', selector: { select: { mode: 'dropdown', options: ['photo', 'front', 'illustration'].map((v) => ({ value: v, label: (T[window.applianceLang(T, this._c, this._hass)] || T.en)[`style_${v}`] || T.en[`style_${v}`] })) } } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: MODEL_KEYS.map((v) => ({ value: v, label: (T[window.applianceLang(T, this._c, this._hass)] || T.en)[`model_${v}`] || T.en[`model_${v}`] })) } } },
        // liste visuelle des Solarbank du Power Dock (HA récent : sélecteur objet à champs ; sinon repli sur l'éditeur YAML d'objet)
        { name: 'battery', selector: { select: { mode: 'dropdown', options: [{ value: '', label: tr('battery_auto') }, ...BATOPTS.map(([value, label]) => ({ value, label }))] } } },
        { name: 'units', selector: { object: { multiple: true, label_field: 'name', description_field: 'model', fields: {
          name: { label: tr('f_unit_name'), selector: { text: {} } },
          model: { label: tr('f_unit_model'), selector: { select: { mode: 'dropdown', options: MODEL_KEYS.map((v) => ({ value: v, label: tr(`model_${v}`) })) } } },
          battery: { label: tr('f_unit_battery'), selector: { select: { mode: 'dropdown', options: [{ value: '', label: tr('battery_auto') }, ...BATOPTS.map(([value, label]) => ({ value, label }))] } } },
          expansion: { label: tr('f_unit_expansion'), selector: { number: { min: 0, max: 5, step: 1, mode: 'box' } } },
          entity_expansion: { label: tr('f_unit_entity_expansion'), selector: { entity: { domain: ['sensor', 'number', 'input_number'] } } },
          entity_soc: { label: tr('f_unit_entity_soc'), selector: { entity: { domain: 'sensor' } } },
          entity_solar: { label: tr('f_unit_entity_solar'), selector: { entity: { domain: 'sensor' } } },
          entity_output: { label: tr('f_unit_entity_output'), selector: { entity: { domain: 'sensor' } } },
          entity_battery_power: { label: tr('f_unit_entity_battery_power'), selector: { entity: { domain: 'sensor' } } },
          entity_battery_charging_power: { label: tr('f_entity_battery_charging_power'), selector: { entity: { domain: 'sensor' } } },
          entity_battery_discharging_power: { label: tr('f_entity_battery_discharging_power'), selector: { entity: { domain: 'sensor' } } },
          entity_capacity: { label: tr('f_unit_entity_capacity'), selector: { entity: { domain: ['sensor', 'number', 'input_number'] } } },
          capacity_wh: { label: tr('f_unit_capacity_wh'), selector: { number: { min: 0, max: 100000, step: 10, mode: 'box', unit_of_measurement: 'Wh' } } },
          entity_ac_socket: { label: tr('f_unit_entity_ac_socket'), selector: { entity: { domain: 'sensor' } } },
          invert_power: { label: tr('f_unit_invert_power'), selector: { boolean: {} } },
        } } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_soc', 'sensor'), ent('entity_solar', 'sensor'), ent('entity_output', 'sensor'), ent('entity_battery_power', 'sensor'), ent('entity_battery_charging_power','sensor'), ent('entity_battery_discharging_power','sensor'), ent('entity_home', 'sensor'),
        ent('entity_third_party', 'sensor'), ent('entity_daily_yield', 'sensor'), ent('entity_total_yield', 'sensor'), ent('entity_forecast', 'sensor'),
        ent('entity_capacity', ['sensor', 'number', 'input_number']), ent('entity_expansion', ['sensor', 'number', 'input_number']),
        ent('entity_mode', ['sensor', 'select', 'input_select']), ent('entity_savings', 'sensor'), ent('entity_co2', 'sensor'),
        ent('entity_error', ['sensor', 'binary_sensor', 'number']), ent('entity_cloud', ['sensor', 'binary_sensor']),
        ent('entity_meter', 'sensor'), ent('entity_ac_socket', 'sensor'),
        { name: 'smart_meter', selector: { select: { mode: 'dropdown', options: [{ value: '', label: '—' }, { value: '1', label: 'Smart Meter 1' }, { value: '2', label: 'Smart Meter 2' }] } } },
        bool('show_dock', false),
        bool('invert_power', false),
        { type: 'grid', name: '', schema: [num('capacity_wh', 0, 100000, 10, 0, 'Wh'), num('expansion', 0, 5, 1, 0), num('threshold', 0, 500, 1, 10, 'W'), num('max_power', 100, 10000, 50, 1200, 'W'), num('low_threshold', 0, 50, 1, 15, '%')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_units'), ...TILES.map(([, , , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => {
        const l = window.applianceLang(T, this._c, this._hass);
        return T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
      };
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', ApplianceSolarbankCardEditor);

  window.applianceDefine(TAG, ApplianceSolarbankCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Batterie solaire Anker Solix (Solarbank 2 / 3 / 4 + Power Dock) animée : pile de modules qui se remplit, panneaux, maison, flux solaire et sortie, niveau, puissances, rendement, capacité.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solarbank.md',
  });
})();
