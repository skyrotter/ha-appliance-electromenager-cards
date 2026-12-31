/* Carte « Interrupteur simple » — custom:appliance-simple-switch-card
 * Interrupteur mural à bascule (style interrupteur de lumière) pour tout appareil qu'on allume / éteint sans se soucier de ce
 * qu'il commande (ballon d'eau chaude sur prise Zigbee, VMC, pompe…). Appui sur la bascule = marche / arrêt.
 * Tout est facultatif sauf l'interrupteur (entity) : puissance, programmation (état marche / arrêt), temps depuis le dernier
 * changement (last_changed de l'entité). Variantes : bascule seule ou avec voyant lumineux.
 */
(() => {
  const TAG = 'appliance-simple-switch-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Simple switch","on":"On","off":"Off","unavailable":"Unavailable","power":"Power","since":"Since","on_since":"On for","off_since":"Off for","schedule":"Schedule","schedule_on":"Active","schedule_off":"Paused","next":"Next change","btn_on":"Turn on","btn_off":"Turn off"},"cs":{"name":"Jednoduchý spínač","on":"Zapnuto","off":"Vypnuto","unavailable":"Nedostupné","power":"Výkon","since":"Od","on_since":"Zapnuto již","off_since":"Vypnuto již","schedule":"Plán","schedule_on":"Aktivní","schedule_off":"Pozastaveno","next":"Další změna","btn_on":"Zapnout","btn_off":"Vypnout"},"da":{"name":"Simpel switch","on":"Tændt","off":"Slukket","unavailable":"Utilgængelig","power":"Effekt","since":"Siden","on_since":"Tændt i","off_since":"Slukket i","schedule":"Tidsplan","schedule_on":"Aktiv","schedule_off":"På pause","next":"Næste skift","btn_on":"Tænd","btn_off":"Sluk"},"de":{"name":"Einfacher Schalter","on":"An","off":"Aus","unavailable":"Nicht verfügbar","power":"Leistung","since":"Seit","on_since":"An seit","off_since":"Aus seit","schedule":"Zeitplan","schedule_on":"Aktiv","schedule_off":"Pausiert","next":"Nächster Wechsel","btn_on":"Einschalten","btn_off":"Ausschalten"},"es":{"name":"Interruptor simple","on":"Encendido","off":"Apagado","unavailable":"No disponible","power":"Potencia","since":"Desde","on_since":"Encendido desde","off_since":"Apagado desde","schedule":"Programación","schedule_on":"Activa","schedule_off":"En pausa","next":"Próximo cambio","btn_on":"Encender","btn_off":"Apagar"},"fr":{"name":"Interrupteur simple","on":"Marche","off":"Arrêt","unavailable":"Indisponible","power":"Puissance","since":"Depuis","on_since":"Allumé depuis","off_since":"Éteint depuis","schedule":"Programmation","schedule_on":"Active","schedule_off":"En pause","next":"Prochain changement","btn_on":"Allumer","btn_off":"Éteindre"},"hu":{"name":"Egyszerű kapcsoló","on":"Be","off":"Ki","unavailable":"Nem elérhető","power":"Teljesítmény","since":"Mióta","on_since":"Bekapcsolva","off_since":"Kikapcsolva","schedule":"Ütemezés","schedule_on":"Aktív","schedule_off":"Szüneteltetve","next":"Következő váltás","btn_on":"Bekapcsolás","btn_off":"Kikapcsolás"},"it":{"name":"Interruttore semplice","on":"Acceso","off":"Spento","unavailable":"Non disponibile","power":"Potenza","since":"Da","on_since":"Acceso da","off_since":"Spento da","schedule":"Programmazione","schedule_on":"Attiva","schedule_off":"In pausa","next":"Prossimo cambio","btn_on":"Accendi","btn_off":"Spegni"},"nb":{"name":"Enkel bryter","on":"På","off":"Av","unavailable":"Utilgjengelig","power":"Effekt","since":"Siden","on_since":"På i","off_since":"Av i","schedule":"Tidsplan","schedule_on":"Aktiv","schedule_off":"På pause","next":"Neste endring","btn_on":"Slå på","btn_off":"Slå av"},"nl":{"name":"Eenvoudige schakelaar","on":"Aan","off":"Uit","unavailable":"Niet beschikbaar","power":"Vermogen","since":"Sinds","on_since":"Aan sinds","off_since":"Uit sinds","schedule":"Schema","schedule_on":"Actief","schedule_off":"Gepauzeerd","next":"Volgende wijziging","btn_on":"Inschakelen","btn_off":"Uitschakelen"},"pl":{"name":"Prosty przełącznik","on":"Włączony","off":"Wyłączony","unavailable":"Niedostępny","power":"Moc","since":"Od","on_since":"Włączony od","off_since":"Wyłączony od","schedule":"Harmonogram","schedule_on":"Aktywny","schedule_off":"Wstrzymany","next":"Następna zmiana","btn_on":"Włącz","btn_off":"Wyłącz"},"pt-BR":{"name":"Interruptor simples","on":"Ligado","off":"Desligado","unavailable":"Indisponível","power":"Potência","since":"Desde","on_since":"Ligado há","off_since":"Desligado há","schedule":"Programação","schedule_on":"Ativa","schedule_off":"Em pausa","next":"Próxima alteração","btn_on":"Ligar","btn_off":"Desligar"},"pt-PT":{"name":"Interruptor simples","on":"Ligado","off":"Desligado","unavailable":"Indisponível","power":"Potência","since":"Desde","on_since":"Ligado há","off_since":"Desligado há","schedule":"Programação","schedule_on":"Ativa","schedule_off":"Em pausa","next":"Próxima alteração","btn_on":"Ligar","btn_off":"Desligar"},"ro":{"name":"Comutator simplu","on":"Pornit","off":"Oprit","unavailable":"Indisponibil","power":"Putere","since":"Din","on_since":"Pornit de","off_since":"Oprit de","schedule":"Program","schedule_on":"Activ","schedule_off":"Pauză","next":"Următoarea schimbare","btn_on":"Pornește","btn_off":"Oprește"},"ru":{"name":"Простой выключатель","on":"Вкл","off":"Выкл","unavailable":"Недоступно","power":"Мощность","since":"С","on_since":"Включён","off_since":"Выключен","schedule":"Расписание","schedule_on":"Активно","schedule_off":"Приостановлено","next":"Следующее изменение","btn_on":"Включить","btn_off":"Выключить"},"sr":{"name":"Једноставан прекидач","on":"Укључено","off":"Искључено","unavailable":"Недоступно","power":"Снага","since":"Од","on_since":"Укључено већ","off_since":"Искључено већ","schedule":"Распоред","schedule_on":"Активно","schedule_off":"Паузирано","next":"Следећа промена","btn_on":"Укључи","btn_off":"Искључи"},"sr-Latn":{"name":"Jednostavan prekidač","on":"Uključeno","off":"Isključeno","unavailable":"Nedostupno","power":"Snaga","since":"Od","on_since":"Uključeno već","off_since":"Isključeno već","schedule":"Raspored","schedule_on":"Aktivno","schedule_off":"Pauzirano","next":"Sledeća promena","btn_on":"Uključi","btn_off":"Isključi"},"sv":{"name":"Enkel strömbrytare","on":"På","off":"Av","unavailable":"Otillgänglig","power":"Effekt","since":"Sedan","on_since":"På i","off_since":"Av i","schedule":"Schema","schedule_on":"Aktiv","schedule_off":"Pausad","next":"Nästa ändring","btn_on":"Slå på","btn_off":"Slå av"},"tr":{"name":"Basit anahtar","on":"Açık","off":"Kapalı","unavailable":"Kullanılamıyor","power":"Güç","since":"Başlangıç","on_since":"Açık kalma","off_since":"Kapalı kalma","schedule":"Zamanlama","schedule_on":"Etkin","schedule_off":"Duraklatıldı","next":"Sonraki değişiklik","btn_on":"Aç","btn_off":"Kapat"},"uk":{"name":"Простий вимикач","on":"Увімк","off":"Вимк","unavailable":"Недоступно","power":"Потужність","since":"З","on_since":"Увімкнено","off_since":"Вимкнено","schedule":"Розклад","schedule_on":"Активний","schedule_off":"Призупинено","next":"Наступна зміна","btn_on":"Увімкнути","btn_off":"Вимкнути"}};
  const ON_RE = /^(on|true|open|opening|heat|cool|auto|heat_cool|fan_only|playing|home|active)$/i;

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--ss-on:var(--appliance-ok-color,#43a047);--ss-glow:#ffd45a;--ss-plate:#f3f1ec}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.on .badge{background:color-mix(in srgb,var(--ss-on) 22%,transparent);color:var(--ss-on)}
.body{display:flex;flex-direction:column;align-items:stretch;gap:8px;margin-top:4px}
svg.sw{display:block;flex:0 1 calc(120px * var(--illus-scale,1));width:calc(120px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;overflow:visible}
svg.sw .rk{cursor:pointer}
.side{flex:none;min-width:0}
.ctl{display:flex;justify-content:center;margin-bottom:6px}.ctl.hide{display:none}
.ctl button{display:flex;align-items:center;gap:5px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,inherit)}
.ctl button ha-icon{--mdc-icon-size:16px}.ctl button:disabled{opacity:.5;cursor:default}
.on .ctl button{background:color-mix(in srgb,var(--ss-on) 28%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
/* ---- compact : petits emplacements fixes ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-direction:row;gap:6px;margin-top:3px;align-items:stretch}
.compact svg.sw{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .side{flex:0 0 46%;display:flex;flex-direction:column;justify-content:center}
.compact .ctl{margin-bottom:3px}.compact .ctl button{padding:3px 10px}.compact .tiles{grid-template-columns:1fr;gap:3px}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
/* ---- illustration : plaque, bascule (haut enfoncé = marche), voyant et halo ---- */
.plate{fill:var(--ss-plate);stroke:#cfcac0;stroke-width:1.4}.plate2{fill:none;stroke:#fff;stroke-opacity:.8;stroke-width:1}
.well{fill:#dedad1;stroke:#c7c2b7;stroke-width:1}
.rk .face{transition:fill .25s}.rk .top{fill:#fbfaf7}.rk .bot{fill:#e7e3da}
.rk .shade{fill:#000;opacity:0;transition:opacity .25s}
.rk .top,.rk .bot{transition:fill .25s}
.on .rk .top{fill:#e7e3da}.on .rk .bot{fill:#fbfaf7}
.on .rk .shade.t{opacity:.12}.off .rk .shade.b,.unavailable .rk .shade.b{opacity:.12}
.rk .mark{fill:none;stroke:#8a857a;stroke-width:2;stroke-linecap:round;transition:stroke .25s}
.on .rk .mark.i{stroke:var(--ss-on)}
.led{fill:#bdb8ad;transition:fill .3s}.on .led{fill:var(--ss-on)}
.ledg{fill:var(--ss-on);opacity:0;transition:opacity .3s}.on .ledg{opacity:.55;animation:sspulse 2.4s ease-in-out infinite alternate}
.halo{fill:url(#sshalo);opacity:0;transition:opacity .5s}.on .halo{opacity:.9}
.off svg.sw .plate,.unavailable svg.sw .plate{filter:brightness(.98)}.unavailable svg.sw{opacity:.55}
.noanim *{animation:none!important}
@keyframes sspulse{to{opacity:.25}}
`;

  /* Ring Outdoor Smart Plug (two sockets: entity and entity_2) and low-voltage transformer of Ring Smart Lighting (model: ring_…) */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const g = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  // both straight from the front, 1 unit = 1 mm of the data sheets: Smart Lighting Transformer (20 x 15.2 x 7.1 cm), Outdoor Smart Plug (8 x 12.5 x 5 cm)
  const TRAFO = (F, S) => `<defs>${g('rkfr', -100, 0, 100, 0, [0, '#39393b'], [.05, '#29292a'], [.5, '#2b2b2c'], [.57, '#1f1f20'], [.61, '#0f0f10'], [.645, '#171718'], [.668, '#505052'], [.7, '#1d1d1e'], [.73, '#111112'], [.765, '#343436'], [.8, '#29292a'], [.96, '#2b2b2c'], [1, '#19191a'])}${g('rkvt', 0, -76, 0, 76, [0, '#ffffff'], [.16, '#808080'], [1, '#000000'])}<filter id="rks1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter><filter id="rks2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter><clipPath id="rkfc"><rect x="-98.4" y="-74.4" width="196.8" height="148.8" rx="15.6"/></clipPath></defs>
      <g transform="translate(121 98) scale(.985)"><rect x="-96" y="-68" width="192" height="152" rx="16" fill="#000" opacity=".4" filter="url(#rks1)"/><rect x="-100" y="-76" width="200" height="152" rx="17" fill="#101011" stroke="#4a4a4c" stroke-width=".7"/><g clip-path="url(#rkfc)"><rect x="-100" y="-76" width="200" height="152" fill="url(#rkfr)"/><rect x="-100" y="-76" width="200" height="152" fill="url(#rkvt)" opacity=".09"/><path d="M34 80V28H102V80Z" fill="#2e2e2f" opacity=".5"/><path d="M34 80V30Q34 28 36 28H102" fill="none" stroke="#000" stroke-width="1.6"/><path d="M35.7 80V31.4Q35.7 29.8 37.3 29.8H102" fill="none" stroke="#6e6e70" stroke-width=".8"/></g><rect x="-98" y="-74" width="196" height="148" rx="15.4" fill="none" stroke="#77777a" stroke-width=".9" opacity=".8"/>${S.logo('#adadaf', 'translate(-86 -50) scale(1.24)', 1.25)}
      <g class="rk" role="button" tabindex="0" transform="translate(76 -49)"><circle r="19" fill="transparent"/><circle class="rk-aura" r="12.4" filter="url(#rks2)"/><circle r="12.4" fill="none" stroke="#0b0b0c" stroke-width="5"/><circle class="rk-rim" r="12.4"/></g></g>`;
  const PLUG = (F, S) => `<defs>${g('rkbd', -40, 0, 40, 0, [0, '#1b1b1c'], [.035, '#5b5b5d'], [.075, '#343436'], [.12, '#262627'], [.125, '#303031'], [.5, '#343435'], [.875, '#2e2e2f'], [.88, '#252526'], [.93, '#39393b'], [.965, '#58585a'], [1, '#161617'])}${g('rkcb', -4.6, 0, 4.6, 0, [0, '#161617'], [.25, '#4a4a4c'], [.5, '#2a2a2b'], [1, '#0d0d0e'])}${g('rkcf', 0, -100, 0, -84, [0, '#000'], [1, '#fff'])}<filter id="rks1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4.4"/></filter><filter id="rks2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2"/></filter><mask id="rkcm" maskUnits="userSpaceOnUse" x="-20" y="-100" width="40" height="50"><rect x="-20" y="-100" width="40" height="50" fill="url(#rkcf)"/></mask></defs>
      <g transform="translate(120 118) scale(1.18)"><rect x="-37" y="-56" width="74" height="124" rx="6" fill="#000" opacity=".42" filter="url(#rks1)"/><g mask="url(#rkcm)"><rect x="-4.6" y="-100" width="9.2" height="24" fill="url(#rkcb)"/></g>
      <path d="M-15 -62V-64.4A5.4 5.4 0 0 1 -9.6 -69.8H9.6A5.4 5.4 0 0 1 15 -64.4V-62Z" fill="#202021" stroke="#5a5a5d" stroke-width=".6"/>${[-9.6, 9.6].map((x) => `<circle cx="${x}" cy="-64.4" r="2.5" fill="var(--ha-card-background,var(--card-background-color,#1c1c1c))" stroke="#0a0a0a" stroke-width="1"/>`).join('')}<path d="M-6.8 -62L-5.6 -69H5.6L6.8 -62Z" fill="url(#rkcb)"/><rect x="-6" y="-78" width="12" height="9.4" fill="#141415"/>${[-83.6, -80.4, -77.2, -74, -70.8].map((y) => `<rect x="-6.6" y="${y}" width="13.2" height="2.2" rx="1" fill="url(#rkcb)" stroke="#0b0b0c" stroke-width=".4"/>`).join('')}
      <rect x="-40" y="-62.5" width="80" height="125" rx="3.4" fill="url(#rkbd)" stroke="#4c4c4e" stroke-width=".6"/><path d="M-30.6 -62V56.6M30.6 -62V56.6" stroke="#1a1a1b" stroke-width=".5"/><path d="M-36.6 -61.6H36.6" stroke="#78787b" stroke-width=".7"/>${S.logo('#c9c9cb', 'translate(-33.1 -52.6) rotate(90) scale(.44)', 1.7)}
      <path d="M-39.7 56.6H39.7M0 56.6V62.2" stroke="#000" stroke-width="1"/><path d="M-39.7 57.5H-.8M.8 57.5H39.7" stroke="#67676a" stroke-width=".6"/>${[1, 2].map((i) => `<g class="rk-live o${i}"><path d="M${i === 1 ? -36 : 4} 60.4h32" stroke="#ffb52e" stroke-width="5" filter="url(#rks2)"/><path d="M${i === 1 ? -35 : 5} 60.2h30" stroke="#ffd271" stroke-width="1.8" stroke-linecap="round"/></g>`).join('')}
      <g class="rk" role="button" tabindex="0" transform="translate(0 -2.5)"><circle r="17.2" fill="#2f2f31" stroke="#000" stroke-width="1"/><path d="M-12 12.9A17.6 17.6 0 0 0 12 12.9" fill="none" stroke="#66666a" stroke-width=".8"/><circle class="rk-aura" r="5.4" filter="url(#rks2)"/><circle class="rk-rim" r="5.4" style="stroke-width:1.9"/></g>${[1, 2].map((i) => `<circle class="rk-live o${i}" cx="${i === 1 ? -12 : 12}" cy="-2.5" r="3.6" fill="#fff" filter="url(#rks2)"/><circle class="rk-dot o${i}" cx="${i === 1 ? -12 : 12}" cy="-2.5" r="1.5"/>`).join('')}</g>`;
  const RINGS = {
    ring_outdoor_plug: { n: 'Outdoor Smart Plug', f: ['black'], two: 1, cls: 'rkr', draw: PLUG },
    ring_transformer: { n: 'Smart Lighting Transformer', f: ['black'], cls: 'rkr', draw: TRAFO },
  };
  const RING_CSS = RK.css + `svg.rkv{max-width:calc(240px * var(--illus-scale,1));width:100%}.unavailable svg.rkv{opacity:1}.rkv .rk{cursor:pointer;outline:none}.rk-rim{fill:none;stroke:#454548;stroke-width:3;transition:stroke .3s}.on .rk-rim{stroke:#38b6f5}.unknown .rk-rim{stroke-dasharray:4 5}.rk-aura{fill:none;stroke:#1fb0ff;stroke-width:6;opacity:0;transition:opacity .3s}.on .rk-aura{opacity:.85}.unavailable .rk-aura{opacity:0}.rk-dot{fill:#4d4d50;transition:fill .3s}.rk-live{opacity:0;transition:opacity .3s}
.a1 .rk-dot.o1,.a2 .rk-dot.o2{fill:#fff}.a1 .rk-live.o1,.a2 .rk-live.o2{opacity:1;animation:rkpulse 2.6s infinite}`;
  const SVG = (label, led) => `<svg class="sw" viewBox="0 0 120 160" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}"><defs>
      <radialGradient id="sshalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a" stop-opacity=".9"/><stop offset=".6" stop-color="#ffd45a" stop-opacity=".25"/><stop offset="1" stop-color="#ffd45a" stop-opacity="0"/></radialGradient>
      <linearGradient id="ssface" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>
      <clipPath id="ssclip"><rect x="30" y="30" width="60" height="100" rx="7"/></clipPath></defs>
      <ellipse class="halo" cx="60" cy="80" rx="58" ry="76"/>
      <rect class="plate" x="14" y="12" width="92" height="136" rx="12"/><rect class="plate2" x="17" y="15" width="86" height="130" rx="10"/>
      <circle cx="60" cy="22" r="2.2" fill="#b8b3a8"/><circle cx="60" cy="138" r="2.2" fill="#b8b3a8"/>
      <rect class="well" x="26" y="26" width="68" height="108" rx="9"/>
      <g class="rk" role="button" tabindex="0">
        <g clip-path="url(#ssclip)">
          <rect class="top" x="30" y="30" width="60" height="50"/><rect class="bot" x="30" y="80" width="60" height="50"/>
          <rect class="shade t" x="30" y="30" width="60" height="50"/><rect class="shade b" x="30" y="80" width="60" height="50"/>
          <rect x="30" y="30" width="60" height="100" fill="url(#ssface)"/><path d="M30 80h60" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>
        </g>
        <rect x="30" y="30" width="60" height="100" rx="7" fill="none" stroke="#bdb8ad" stroke-width="1.2"/>
        <path class="mark i" d="M60 46v14"/><circle class="mark o" cx="60" cy="108" r="6"/>
      </g>
      ${led ? '<circle class="ledg" cx="60" cy="140" r="5" style="filter:blur(2.5px)"/><circle class="led" cx="60" cy="140" r="2.6"/>' : ''}
    </svg>`;

  const TILES = [['power', 'mdi:flash', 'show_power'], ['since', 'mdi:clock-outline', 'show_since'], ['schedule', 'mdi:calendar-clock', 'show_schedule'], ['next', 'mdi:calendar-arrow-right', 'show_next']];
  const ENT = { power: 'entity_power', since: 'entity', schedule: 'entity_schedule', next: 'entity_next' };

  class ApplianceSimpleSwitchCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power', entity: '$relay',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => /^(switch|input_boolean)\./.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { off_threshold: 0.5, show_status: true, show_buttons: true, show_led: true, ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 3; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { return window.applianceNum(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // durée écoulée depuis le dernier changement d'état de l'entité (« 3 h », « 12 min »…)
    _dur(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 60 ? [sec, 'second'] : sec < 3600 ? [sec / 60, 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return new Intl.NumberFormat(window.applianceLocale(this._c, this._hass, true), { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 0 }).format(Math.floor(n)); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }
    // prochain changement : horodatage (date / heure) ou texte tel quel
    _when(id) {
      const s = this._st(id); if (!this._ok(s)) return '--';
      const d = new Date(s.state);
      if (isNaN(d) || !/\d{4}-\d\d-\d\d|T\d\d:/.test(String(s.state))) return String(s.state);
      const loc = window.applianceLocale(this._c, this._hass, true), same = d.toDateString() === new Date().toDateString();
      try { return d.toLocaleString(loc, same ? { hour: '2-digit', minute: '2-digit' } : { weekday: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return String(s.state); }
    }
    _isOn(id) { const s = this._st(id); return this._ok(s) ? ON_RE.test(String(s.state)) : null; }

    _compute() {
      const c = this._c, s = this._st(c.entity), pw = this._num(c.entity_power) * (/^kw$/i.test(this._unit(c.entity_power, 'W')) ? 1000 : 1);
      if (this._ok(s)) return { st: ON_RE.test(String(s.state)) ? 'on' : 'off', pw };
      // entité absente ou indisponible : sans entité, l'état suit la puissance (au-dessus du seuil = en marche)
      if (!c.entity && isFinite(pw)) return { st: pw > Number(c.off_threshold) ? 'on' : 'off', pw };
      return { st: 'unavailable', pw };
    }

    _build() {
      const c = this._c, root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const ring = RINGS[c.model];
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="sstitle"></div><div class="badge" id="ssbadge"></div></div>
        <div class="body">${ring ? RK.svg(c.name || this._t('name'), ring, c.finish, ' sw') : SVG(c.name || this._t('name'), c.show_led !== false)}
          <div class="side"><div class="ctl" id="ssctl"><button type="button" class="pw"><ha-icon icon="mdi:power"></ha-icon><span></span></button></div>
            <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></div>
        </div></ha-card>`;
      const toggle = () => { if (this._hass && c.entity) window.applianceToggle(this._hass, c.entity); };
      // la bascule bascule ; le reste de l'illustration ouvre la fenêtre d'info (ou tap_action / hold_action)
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity || c.entity_power));
      const rk = root.querySelector('.rk');
      rk.addEventListener('click', (ev) => { if (c.tap_action) return; ev.stopPropagation(); toggle(); });
      rk.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(); } });
      root.querySelector('.pw').addEventListener('click', toggle);
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(c[ENT[el.dataset.k]] || c.entity)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, { st, pw } = this._compute();
      card.className = `${st}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      const ring = RINGS[c.model];
      if (ring) {
        const id2 = ring.two && c.entity_2, on2 = this._isOn(id2), raw = String((this._st(c.entity) || {}).state);
        card.classList.toggle('a1', st === 'on'); card.classList.toggle('a2', on2); card.classList.toggle('unknown', raw === 'unknown');
        if (on2 && st !== 'on') card.classList.replace(st, 'on'); // one of the two sockets is on
        window.applianceMarks(r.querySelector('.marks'), this._hass, [['link', c.entity], ['link', id2], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['comm', c.entity_info]]);
      }
      r.getElementById('sstitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('ssbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const rk = r.querySelector('.rk'); rk.setAttribute('aria-label', this._t(st === 'on' ? 'btn_off' : 'btn_on')); rk.setAttribute('aria-pressed', String(st === 'on'));

      const sch = this._st(c.entity_schedule), schOn = this._isOn(c.entity_schedule);
      const V = {
        power: [c.entity_power, isNaN(pw) ? '--' : (pw >= 1000 ? this._fmt(pw / 1000, 2) : this._fmt(pw, pw < 10 ? 1 : 0)), isNaN(pw) ? '' : (pw >= 1000 ? 'kW' : 'W')],
        since: [c.entity && (ring || this._ok(this._st(c.entity))), this._ok(this._st(c.entity)) ? this._dur(this._st(c.entity)) : '--', ''],
        schedule: [c.entity_schedule, !this._ok(sch) ? '--' : this._t(schOn ? 'schedule_on' : 'schedule_off'), ''],
        next: [c.entity_next, this._when(c.entity_next), ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        // « depuis » : allumé / éteint depuis…
        el.querySelector('.lbl').textContent = k === 'since' ? this._l(st === 'on' ? 'on_since' : 'off_since') : this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });

      const id = c.entity, b = r.querySelector('.pw'), vis = !!id && c.show_buttons !== false;
      r.getElementById('ssctl').classList.toggle('hide', !vis);
      b.disabled = !this._ok(this._st(id));
      b.querySelector('span').textContent = this._t(st === 'on' ? 'btn_off' : 'btn_on');
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceSimpleSwitchCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSimpleSwitchCardEditor extends HTMLElement {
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
      const num = (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: (T[window.applianceLang(T, null, this._hass)] || T.en).name || T.en.name }, ...RK.models(RINGS)] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', ['switch', 'input_boolean', 'light', 'fan', 'climate', 'binary_sensor']),
        ...(RINGS[this._c.model] ? [...(RINGS[this._c.model].two ? RK.fields('2') : []), { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } }, ...RK.fields('tamper info')] : []),
        ent('entity_power', 'sensor'),
        ent('entity_schedule', ['schedule', 'switch', 'input_boolean', 'binary_sensor']),
        ent('entity_next', 'sensor'),
        num('off_threshold', 0, 50, 0.1, 'W'),
        window.applianceLanguageField(T),
        ...window.applianceActionFields,
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_buttons'), bool('show_led'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeLabel = (s) => window.applianceEditorLabel(RK.label(s.name, 1), this._hass);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceSimpleSwitchCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Interrupteur mural à bascule pour tout appareil sans détail : marche / arrêt, temps depuis le dernier changement, programmation, puissance.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/simple-switch.md',
  });
})();
