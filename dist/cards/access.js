/* Cartes « Accès » — barrière levante, portail coulissant, portail battant, porte de garage
 * custom:appliance-barrier-card, appliance-sliding-gate-card, appliance-swing-gate-card,
 * appliance-garage-door-card. Une entité cover (ou binary_sensor / switch / input_boolean / sensor
 * texte) donne l'état ; current_position pilote l'illustration quand elle existe.
 * La position est une propriété CSS enregistrée (--acc-p, 0 fermé → 100 ouvert) : sa transition
 * dure le temps de course réel du moteur, et lisse les mises à jour de current_position.
 * États : open, closed, opening, closing, partial, unavailable. Gyrophare pendant le mouvement,
 * boutons ouvrir / stop / fermer (ou impulsion), puissance, énergie et coût du moteur.
 */
(() => {
  if ((window.__acHasReal||customElements.get.bind(customElements))('appliance-barrier-card')) return;

  const T = {"en":{"barrier":"Barrier","sliding_gate":"Sliding gate","swing_gate":"Swing gate","garage_door":"Garage door","open":"Open","closed":"Closed","opening":"Opening","closing":"Closing","partial":"Partly open","unavailable":"Unavailable","unknown":"Unknown","position":"Position","power":"Motor","energy":"Energy","cost":"Cost","since":"Last change","btn_open":"Open","btn_stop":"Stop","btn_close":"Close","btn_command":"Command","btn_pedestrian":"Pedestrian"},"cs":{"barrier":"Závora","sliding_gate":"Posuvná brána","swing_gate":"Křídlová brána","garage_door":"Garážová vrata","open":"Otevřeno","closed":"Zavřeno","opening":"Otevírá se","closing":"Zavírá se","partial":"Částečně otevřeno","unavailable":"Nedostupné","unknown":"Neznámé","position":"Poloha","power":"Motor","energy":"Energie","cost":"Cena","since":"Poslední změna","btn_open":"Otevřít","btn_stop":"Stop","btn_close":"Zavřít","btn_command":"Povel","btn_pedestrian":"Pro pěší"},"da":{"barrier":"Bom","sliding_gate":"Skydeport","swing_gate":"Fløjport","garage_door":"Garageport","open":"Åben","closed":"Lukket","opening":"Åbner","closing":"Lukker","partial":"Delvist åben","unavailable":"Utilgængelig","unknown":"Ukendt","position":"Position","power":"Motor","energy":"Energi","cost":"Pris","since":"Seneste ændring","btn_open":"Åbn","btn_stop":"Stop","btn_close":"Luk","btn_command":"Kommando","btn_pedestrian":"Gående"},"de":{"barrier":"Schranke","sliding_gate":"Schiebetor","swing_gate":"Flügeltor","garage_door":"Garagentor","open":"Offen","closed":"Geschlossen","opening":"Öffnet","closing":"Schließt","partial":"Teilweise offen","unavailable":"Nicht verfügbar","unknown":"Unbekannt","position":"Position","power":"Motor","energy":"Energie","cost":"Kosten","since":"Letzte Änderung","btn_open":"Öffnen","btn_stop":"Stopp","btn_close":"Schließen","btn_command":"Befehl","btn_pedestrian":"Fußgänger"},"es":{"barrier":"Barrera","sliding_gate":"Puerta corredera","swing_gate":"Puerta batiente","garage_door":"Puerta de garaje","open":"Abierta","closed":"Cerrada","opening":"Abriendo","closing":"Cerrando","partial":"Parcialmente abierta","unavailable":"No disponible","unknown":"Desconocido","position":"Posición","power":"Motor","energy":"Energía","cost":"Coste","since":"Último cambio","btn_open":"Abrir","btn_stop":"Parar","btn_close":"Cerrar","btn_command":"Mando","btn_pedestrian":"Peatonal"},"fr":{"barrier":"Barrière","sliding_gate":"Portail coulissant","swing_gate":"Portail battant","garage_door":"Porte de garage","open":"Ouvert","closed":"Fermé","opening":"Ouverture","closing":"Fermeture","partial":"Entrouvert","unavailable":"Indisponible","unknown":"Inconnu","position":"Position","power":"Moteur","energy":"Énergie","cost":"Coût","since":"Dernier mouvement","btn_open":"Ouvrir","btn_stop":"Stop","btn_close":"Fermer","btn_command":"Commande","btn_pedestrian":"Piéton"},"hu":{"barrier":"Sorompó","sliding_gate":"Tolókapu","swing_gate":"Nyílókapu","garage_door":"Garázskapu","open":"Nyitva","closed":"Zárva","opening":"Nyitás","closing":"Zárás","partial":"Részben nyitva","unavailable":"Nem elérhető","unknown":"Ismeretlen","position":"Pozíció","power":"Motor","energy":"Energia","cost":"Költség","since":"Utolsó változás","btn_open":"Nyitás","btn_stop":"Stop","btn_close":"Zárás","btn_command":"Parancs","btn_pedestrian":"Gyalogos"},"it":{"barrier":"Sbarra","sliding_gate":"Cancello scorrevole","swing_gate":"Cancello a battente","garage_door":"Porta del garage","open":"Aperto","closed":"Chiuso","opening":"In apertura","closing":"In chiusura","partial":"Socchiuso","unavailable":"Non disponibile","unknown":"Sconosciuto","position":"Posizione","power":"Motore","energy":"Energia","cost":"Costo","since":"Ultimo movimento","btn_open":"Apri","btn_stop":"Stop","btn_close":"Chiudi","btn_command":"Comando","btn_pedestrian":"Pedonale"},"nb":{"barrier":"Bom","sliding_gate":"Skyveport","swing_gate":"Slagport","garage_door":"Garasjeport","open":"Åpen","closed":"Lukket","opening":"Åpner","closing":"Lukker","partial":"Delvis åpen","unavailable":"Utilgjengelig","unknown":"Ukjent","position":"Posisjon","power":"Motor","energy":"Energi","cost":"Kostnad","since":"Sist endret","btn_open":"Åpne","btn_stop":"Stopp","btn_close":"Lukk","btn_command":"Kommando","btn_pedestrian":"Gangport"},"nl":{"barrier":"Slagboom","sliding_gate":"Schuifpoort","swing_gate":"Draaipoort","garage_door":"Garagedeur","open":"Open","closed":"Gesloten","opening":"Gaat open","closing":"Gaat dicht","partial":"Half open","unavailable":"Niet beschikbaar","unknown":"Onbekend","position":"Positie","power":"Motor","energy":"Energie","cost":"Kosten","since":"Laatste wijziging","btn_open":"Openen","btn_stop":"Stop","btn_close":"Sluiten","btn_command":"Bediening","btn_pedestrian":"Voetganger"},"pl":{"barrier":"Szlaban","sliding_gate":"Brama przesuwna","swing_gate":"Brama skrzydłowa","garage_door":"Brama garażowa","open":"Otwarta","closed":"Zamknięta","opening":"Otwieranie","closing":"Zamykanie","partial":"Częściowo otwarta","unavailable":"Niedostępny","unknown":"Nieznany","position":"Pozycja","power":"Silnik","energy":"Energia","cost":"Koszt","since":"Ostatnia zmiana","btn_open":"Otwarta","btn_stop":"Stop","btn_close":"Zamknij","btn_command":"Polecenie","btn_pedestrian":"Furtka"},"pt-BR":{"barrier":"Cancela","sliding_gate":"Portão de correr","swing_gate":"Portão de batente","garage_door":"Porta de garagem","open":"Aberto","closed":"Fechado","opening":"Abrindo","closing":"Fechando","partial":"Parcialmente aberto","unavailable":"Indisponível","position":"Posição","power":"Motor","energy":"Energia","cost":"Custo","since":"Última alteração","btn_open":"Abrir","btn_stop":"Parar","btn_close":"Fechar","btn_command":"Comando","btn_pedestrian":"Pedestre","unknown":"Desconhecido"},"pt-PT":{"barrier":"Barreira","sliding_gate":"Portão de correr","swing_gate":"Portão de batente","garage_door":"Porta de garagem","open":"Aberto","closed":"Fechado","opening":"A abrir","closing":"A fechar","partial":"Parcialmente aberto","unavailable":"Indisponível","position":"Posição","power":"Motor","energy":"Energia","cost":"Custo","since":"Última alteração","btn_open":"Abrir","btn_stop":"Parar","btn_close":"Fechar","btn_command":"Comando","btn_pedestrian":"Pedonal","unknown":"Desconhecido"},"ro":{"barrier":"Barieră","sliding_gate":"Poartă culisantă","swing_gate":"Poartă batantă","garage_door":"Ușă de garaj","open":"Deschis","closed":"Închis","opening":"Se deschide","closing":"Se închide","partial":"Parțial deschis","unavailable":"Indisponibil","unknown":"Necunoscut","position":"Poziție","power":"Motor","energy":"Energie","cost":"Cost","since":"Ultima schimbare","btn_open":"Deschide","btn_stop":"Stop","btn_close":"Închide","btn_command":"Comandă","btn_pedestrian":"Pietonal"},"ru":{"barrier":"Шлагбаум","sliding_gate":"Сдвижные ворота","swing_gate":"Распашные ворота","garage_door":"Гаражные ворота","open":"Открыто","closed":"Закрыто","opening":"Открывание","closing":"Закрывание","partial":"Частично открыто","unavailable":"Недоступно","unknown":"Неизвестно","position":"Позиция","power":"Мотор","energy":"Энергия","cost":"Стоимость","since":"Последнее изменение","btn_open":"Открыть","btn_stop":"Стоп","btn_close":"Закрыть","btn_command":"Команда","btn_pedestrian":"Калитка"},"sr":{"barrier":"Рампа","sliding_gate":"Клизна капија","swing_gate":"Крилна капија","garage_door":"Гаражна врата","open":"Отворено","closed":"Затворено","opening":"Отвара се","closing":"Затвара се","partial":"Делимично отворено","unavailable":"Недоступно","unknown":"Непознато","position":"Положај","power":"Мотор","energy":"Енергија","cost":"Трошак","since":"Последња промена","btn_open":"Отвори","btn_stop":"Заустави","btn_close":"Затвори","btn_command":"Команда","btn_pedestrian":"Пешачки пролаз"},"sr-Latn":{"barrier":"Rampa","sliding_gate":"Klizna kapija","swing_gate":"Krilna kapija","garage_door":"Garažna vrata","open":"Otvoreno","closed":"Zatvoreno","opening":"Otvara se","closing":"Zatvara se","partial":"Delimično otvoreno","unavailable":"Nedostupno","unknown":"Nepoznato","position":"Položaj","power":"Motor","energy":"Energija","cost":"Trošak","since":"Poslednja promena","btn_open":"Otvori","btn_stop":"Zaustavi","btn_close":"Zatvori","btn_command":"Komanda","btn_pedestrian":"Pešački prolaz"},"sv":{"barrier":"Bom","sliding_gate":"Skjutport","swing_gate":"Svängport","garage_door":"Garageport","open":"Öppen","closed":"Stängd","opening":"Öppnar","closing":"Stänger","partial":"Delvis öppen","unavailable":"Otillgänglig","unknown":"Okänd","position":"Position","power":"Motor","energy":"Energi","cost":"Kostnad","since":"Senaste ändring","btn_open":"Öppna","btn_stop":"Stopp","btn_close":"Stäng","btn_command":"Kommando","btn_pedestrian":"Gångpassage"},"tr":{"barrier":"Bariyer","sliding_gate":"Sürgülü kapı","swing_gate":"Kanatlı kapı","garage_door":"Garaj kapısı","open":"Açık","closed":"Kapalı","opening":"Açılıyor","closing":"Kapanıyor","partial":"Yarı açık","unavailable":"Kullanılamıyor","unknown":"Bilinmiyor","position":"Konum","power":"Motor","energy":"Enerji","cost":"Maliyet","since":"Son değişiklik","btn_open":"Aç","btn_stop":"Durdur","btn_close":"Kapat","btn_command":"Komut","btn_pedestrian":"Yaya"},"uk":{"barrier":"Шлагбаум","sliding_gate":"Відкатні ворота","swing_gate":"Розпашні ворота","garage_door":"Гаражні ворота","open":"Відчинено","closed":"Зачинено","opening":"Відчиняється","closing":"Зачиняється","partial":"Частково відчинено","unavailable":"Недоступно","unknown":"Невідомо","position":"Положення","power":"Двигун","energy":"Енергія","cost":"Вартість","since":"Остання зміна","btn_open":"Відчинити","btn_stop":"Стоп","btn_close":"Зачинити","btn_command":"Команда","btn_pedestrian":"Хвіртка"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  // --acc-p animable seulement si enregistrée comme <number> ; sinon repli sur une transition de transform
  let typed = false;
  try { CSS.registerProperty({ name: '--acc-p', syntax: '<number>', inherits: true, initialValue: '0' }); typed = true; }
  catch (e) { typed = !!e && e.name === 'InvalidModificationError'; } // déjà enregistrée par une autre copie

  const CSS_TXT = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--acc-move:var(--appliance-heat-color,#ff8a3d);--acc-ok:var(--appliance-ok-color,#43a047);
  --acc-cold:var(--appliance-cold-color,#2b9af9);--acc-beacon:#ffa31a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.open .badge{background:color-mix(in srgb,var(--acc-ok) 22%,transparent);color:var(--acc-ok)}
.opening .badge,.closing .badge{background:color-mix(in srgb,var(--acc-move) 22%,transparent);color:var(--acc-move)}
.partial .badge{background:color-mix(in srgb,var(--acc-cold) 22%,transparent);color:var(--acc-cold)}
.scene{position:relative;width:100%;max-width:calc(260px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:4px auto 0;cursor:pointer;
  --acc-p:0;transition:--acc-p var(--acc-t,0s) linear}
.scene>svg,.scene>.leaf{position:absolute}
.scene>svg{inset:0;width:100%;height:100%;overflow:visible}
.notyped .mv{transition:transform var(--acc-t,0s) linear}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:6px}
.ctl.hide{display:none}
.ctl button{flex:1 1 0;max-width:110px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 4px;cursor:pointer;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button:hover{filter:brightness(1.12)}
.ctl button:disabled{opacity:.4;cursor:default;filter:none}
.ctl button.hide{display:none}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}

/* ---- éléments communs ---- */
/* gyrophare orange : clignote pendant le mouvement */
.lamp{fill:#8a6a3a}
.halo{opacity:0;transform-box:fill-box;transform-origin:center}
.moving .lamp{fill:var(--acc-beacon);animation:accblink .7s steps(2) infinite}
.moving .halo{animation:accflash .7s ease-out infinite}
@keyframes accblink{50%{fill:#8a6a3a}}
@keyframes accflash{0%{opacity:.85;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
.led{fill:#5b6570}
.closed .led{fill:#db4437}.open .led,.partial .led{fill:#43a047}.moving .led{fill:var(--acc-beacon);animation:accblinkled .5s steps(2) infinite}
@keyframes accblinkled{50%{opacity:.25}}
.unavailable .scene{filter:grayscale(.7) opacity(.7)}
/* roues du portail coulissant */
.wheel{transform-box:fill-box;transform-origin:center}
.opening .wheel{animation:accspin .9s linear infinite}.closing .wheel{animation:accspin .9s linear infinite reverse}
@keyframes accspin{to{transform:rotate(360deg)}}

/* ---- barrière : le bras pivote de 0 à 90° ---- */
.arm{transform-box:view-box;transform-origin:49px 150px;transform:rotate(calc(var(--acc-p) * -0.9deg))}
.armled{fill:#ff4b3e}
.open .armled,.partial .armled{fill:#58e06a}
.moving .armled{fill:var(--acc-beacon);animation:accblinkled .5s steps(2) infinite}
/* ---- portail coulissant : le vantail glisse derrière le pilier ---- */
.slide{transform:translateX(calc(var(--acc-p) * 1.06px))}
/* ---- portail battant : vantaux en 3D, pivot sur les piliers, ouverture vers l'intérieur ---- */
.leaf{top:33.5%;height:52%;transform-style:preserve-3d}
.leaf svg{display:block;width:100%;height:100%;overflow:visible}
.swing{perspective:520px;perspective-origin:50% 35%}
.leaf.l{transform-origin:0 50%;transform:rotateY(calc(var(--acc-p) * 0.82deg))}
.leaf.r{transform-origin:100% 50%;transform:rotateY(calc(var(--acc-p) * -0.82deg))}
.leaf .shade{opacity:calc(var(--acc-p) * .005)}
/* ---- porte de garage : les sections remontent sous le linteau ---- */
.door{transform:translateY(calc(var(--acc-p) * -1.02px))}
.bulb{opacity:0;transition:opacity .6s}
.open .bulb,.partial .bulb,.opening .bulb,.closing .bulb{opacity:1}
.somfy-exact .ac-xc,.somfy-exact .extra{display:none!important}
.somfy-exact .somfy-art{transition:none;filter:none}
.somfy-exact .somfy-status{fill:none;stroke:#87929b;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.somfy-exact.open .somfy-status{stroke:var(--acc-ok)}
.somfy-exact.opening .somfy-status,.somfy-exact.closing .somfy-status{stroke:var(--acc-move)}
.somfy-exact .somfy-motion{display:none}
.somfy-exact.opening .somfy-motion,.somfy-exact.closing .somfy-motion{display:inline;stroke-dasharray:5 7;animation:somfy-reported 1.1s linear infinite}
.somfy-exact.closing .somfy-motion{animation-direction:reverse}
@keyframes somfy-reported{to{stroke-dashoffset:-24}}
.somfy-exact.compact{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);align-items:center;column-gap:5px;padding:7px 8px}
.somfy-exact.compact .head{grid-column:1/-1}
.somfy-exact.compact .scene{grid-column:1;grid-row:2;max-width:155px;margin:0 auto}
.somfy-exact.compact .tiles{grid-column:2;grid-row:2;display:flex;flex-direction:column;gap:3px;margin:0;min-width:0}
.somfy-exact.compact .tile{padding:2px 4px;border-radius:6px}
.somfy-exact.compact .tile .l{font-size:9px;line-height:12px}
.somfy-exact.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.somfy-exact.compact .tile.hide{display:none}
@media(prefers-reduced-motion:reduce){.somfy-exact .somfy-motion{animation:none}}
.noanim *{animation:none!important}
`;

  const GROUND = (w, y) => `<ellipse cx="${w / 2}" cy="${y + 6}" rx="${w / 2 - 8}" ry="5" fill="#000" opacity=".16"/>`;
  const BEACON = (x, y) => `
 <circle class="halo" cx="${x}" cy="${y - 3}" r="11" fill="#ffb84d"/>
 <rect x="${x - 6}" y="${y + 1}" width="12" height="4" rx="1" fill="#30363d"/>
 <path class="lamp" d="M${x - 5} ${y + 1} V${y - 3} A5 5 0 0 1 ${x + 5} ${y - 3} V${y + 1} Z"/>
 <path d="M${x - 2.5} ${y - 4} A2.5 2.5 0 0 1 ${x} ${y - 6.5}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".55"/>`;
  const DEFS = `
  <linearGradient id="accstone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".6" stop-color="#dfe4e8"/><stop offset="1" stop-color="#b9c1c9"/></linearGradient>
  <linearGradient id="accmetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6670"/><stop offset="1" stop-color="#2d333a"/></linearGradient>
  <linearGradient id="accroad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5059"/><stop offset="1" stop-color="#363b42"/></linearGradient>
  <radialGradient id="accchrome" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#bfc8d0"/><stop offset="1" stop-color="#6c7782"/></radialGradient>`;
  const PILLAR = (x, w, top, bot) => `
 <rect x="${x}" y="${top}" width="${w}" height="${bot - top}" fill="url(#accstone)" stroke="#9aa5ae" stroke-width=".8"/>
 <rect x="${x - 3}" y="${top - 6}" width="${w + 6}" height="7" rx="1.5" fill="#cfd6dc" stroke="#9aa5ae" stroke-width=".8"/>
 <rect x="${x - 2}" y="${bot - 6}" width="${w + 4}" height="6" fill="#c3cad0"/>`;

  // barrière levante : armoire à gauche, bras rayé rouge et blanc, fourche d'appui à droite
  const SVG_BARRIER = () => `
<svg viewBox="0 0 260 200" aria-hidden="true">
 <defs>${DEFS}
  <linearGradient id="acccab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd54a"/><stop offset=".55" stop-color="#f2b705"/><stop offset="1" stop-color="#c98f00"/></linearGradient>
 </defs>
 ${GROUND(260, 186)}
 <rect x="0" y="176" width="260" height="14" rx="3" fill="url(#accroad)"/>
 <path d="M10 183 H250" stroke="#f5f5f5" stroke-width="1.6" stroke-dasharray="14 10" opacity=".7"/>
 <!-- fourche d'appui -->
 <rect x="203" y="152" width="7" height="26" fill="url(#accmetal)"/>
 <path d="M200 142 V155 H213 V142" fill="none" stroke="#3a4148" stroke-width="3" stroke-linejoin="round"/>
 <rect x="199" y="175" width="15" height="4" rx="1" fill="#2d333a"/>
 <!-- bras (pivote autour du moyeu) -->
 <g class="arm mv">
  <rect x="44" y="145" width="160" height="10" rx="5" fill="#fafafa" stroke="#aab2ba" stroke-width=".8"/>
  <g fill="#d8322b"><rect x="66" y="145" width="14" height="10"/><rect x="94" y="145" width="14" height="10"/><rect x="122" y="145" width="14" height="10"/><rect x="150" y="145" width="14" height="10"/><path d="M178 145 H192 V155 H178 Z"/></g>
  <g class="armled"><circle cx="73" cy="150" r="1.4"/><circle cx="115" cy="150" r="1.4"/><circle cx="157" cy="150" r="1.4"/><circle cx="198" cy="150" r="1.4"/></g>
  <path d="M50 147 H200" stroke="#fff" stroke-width="1.2" opacity=".6"/>
 </g>
 <!-- armoire -->
 <rect x="30" y="124" width="38" height="54" rx="3" fill="url(#acccab)" stroke="#9c7200" stroke-width=".8"/>
 <rect x="26" y="118" width="46" height="8" rx="2" fill="#3a4148"/>
 <rect x="35" y="160" width="28" height="14" rx="2" fill="none" stroke="#9c7200" stroke-width=".8" opacity=".7"/>
 <circle cx="58" cy="167" r="1.5" fill="#5a4400"/>
 <rect x="26" y="176" width="46" height="5" rx="1" fill="#2d333a"/>
 <circle cx="49" cy="150" r="8.5" fill="url(#accchrome)" stroke="#555e68" stroke-width=".8"/>
 <circle cx="49" cy="150" r="2.4" fill="#3a4148"/>
 <circle class="led" cx="38" cy="131" r="2"/>
 ${BEACON(49, 112)}
</svg>`;

  // portail coulissant : vantail à barreaux sur rail, devant un muret, moteur au sol
  const SVG_SLIDING = () => {
    let bars = '';
    for (let x = 42; x <= 140; x += 7) bars += `<rect x="${x}" y="70" width="3" height="72" rx="1"/>`;
    let spikes = '';
    for (let x = 43.5; x <= 141.5; x += 7) spikes += `<path d="M${x - 2.4} 70 L${x} 64 L${x + 2.4} 70 Z"/>`;
    const wheel = (cx) => `<g class="wheel"><circle cx="${cx}" cy="145" r="4.5" fill="#2d333a"/><path d="M${cx - 3} 145 H${cx + 3} M${cx} 142 V148" stroke="#9aa3ab" stroke-width="1"/></g>`;
    return `
<svg viewBox="0 0 260 170" aria-hidden="true">
 <defs>${DEFS}
  <linearGradient id="accwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3dccf"/><stop offset="1" stop-color="#c9c0b0"/></linearGradient>
 </defs>
 ${GROUND(260, 150)}
 <rect x="0" y="148" width="260" height="12" rx="2" fill="url(#accroad)"/>
 <path d="M20 149 H252" stroke="#a9b1b8" stroke-width="2"/>
 <!-- muret le long duquel le vantail glisse -->
 <rect x="160" y="104" width="94" height="44" fill="url(#accwall)" stroke="#a89f8f" stroke-width=".8"/>
 <rect x="157" y="99" width="100" height="6" rx="1.5" fill="#d7d0c3" stroke="#a89f8f" stroke-width=".8"/>
 <g stroke="#b3a996" stroke-width=".7" opacity=".7"><path d="M160 118 H254 M160 133 H254 M190 104 V118 M226 104 V118 M174 118 V133 M210 118 V133 M244 118 V133 M190 133 V148 M226 133 V148"/></g>
 <!-- vantail -->
 <g class="slide mv">
  <g fill="#2f353c">${bars}${spikes}</g>
  <rect x="36" y="68" width="110" height="5" rx="1.5" fill="#3a4148"/>
  <rect x="36" y="104" width="110" height="4" rx="1.5" fill="#3a4148"/>
  <rect x="36" y="138" width="110" height="5" rx="1.5" fill="#3a4148"/>
  <rect x="36" y="68" width="4" height="75" fill="#3a4148"/><rect x="142" y="68" width="4" height="75" fill="#3a4148"/>
  <path d="M38 70 H144" stroke="#fff" stroke-width=".8" opacity=".25"/>
  ${wheel(52)}${wheel(130)}
 </g>
 <!-- moteur -->
 <rect x="168" y="130" width="24" height="18" rx="3" fill="url(#accmetal)"/>
 <rect x="171" y="133" width="18" height="3" rx="1" fill="#8b949c" opacity=".6"/>
 <circle class="led" cx="186" cy="141" r="1.8"/>
 <!-- piliers -->
 ${PILLAR(146, 16, 56, 150)}
 ${PILLAR(16, 18, 56, 150)}
 <rect x="20" y="90" width="9" height="14" rx="1.5" fill="#2d333a"/><circle cx="24.5" cy="95" r="1.6" fill="#7fe3ff"/><rect x="22" y="99" width="5" height="2.5" rx=".8" fill="#8b949c"/>
 ${BEACON(25, 44)}
</svg>`;
  };

  // portail battant : décor (allée, haie) / deux vantaux HTML en 3D / piliers devant
  const SVG_SWING_BACK = () => `
<svg viewBox="0 0 260 170" aria-hidden="true">
 <defs>${DEFS}</defs>
 ${GROUND(260, 150)}
 <path d="M0 94 H260 V150 H0 Z" fill="#5f8f4e" opacity=".55"/>
 <path d="M0 86 Q40 78 80 86 T160 84 T260 86 V98 H0 Z" fill="#3f6b38" opacity=".8"/>
 <path d="M100 96 H160 L232 150 H28 Z" fill="#9aa1a8" opacity=".85"/>
 <g stroke="#7f878f" stroke-width=".7" opacity=".7"><path d="M90 104 H170 M78 114 H182 M62 126 H198 M44 139 H216"/></g>
 <rect x="0" y="148" width="260" height="12" rx="2" fill="url(#accroad)"/>
</svg>`;
  // un vantail : viewBox w×88, barreaux sous une crête courbe qui monte vers le milieu
  const LEAF = (w, mirror) => {
    const top = (x) => { const u = mirror ? 1 - x / w : x / w; return 16 - 11 * u * u; };
    let bars = '', spikes = '';
    for (let x = 7; x <= w - 6; x += 7) {
      const y = top(x);
      bars += `<rect x="${x - 1.5}" y="${y.toFixed(1)}" width="3" height="${(82 - y).toFixed(1)}" rx="1"/>`;
      spikes += `<circle cx="${x}" cy="${(y - 2).toFixed(1)}" r="2.2"/>`;
    }
    let rail = `M0 ${top(0).toFixed(1)}`;
    for (let x = 4; x <= w; x += 4) rail += ` L${x} ${top(x).toFixed(1)}`;
    const lockX = mirror ? 3 : w - 11;
    return `<svg viewBox="0 0 ${w} 88" preserveAspectRatio="none">
  <g fill="#2f353c">${bars}${spikes}</g>
  <path d="${rail}" fill="none" stroke="#3a4148" stroke-width="5" stroke-linejoin="round"/>
  <rect x="0" y="44" width="${w}" height="4" rx="1.5" fill="#3a4148"/>
  <rect x="0" y="78" width="${w}" height="6" rx="1.5" fill="#3a4148"/>
  <rect x="0" y="${top(0) - 2}" width="4" height="${86 - top(0)}" fill="#3a4148"/><rect x="${w - 4}" y="${top(w) - 2}" width="4" height="${86 - top(w)}" fill="#3a4148"/>
  <rect x="${lockX}" y="50" width="8" height="12" rx="1.5" fill="#1f2429" stroke="#555e68" stroke-width=".6"/><rect x="${lockX + 2.5}" y="54" width="3" height="1.6" fill="url(#accchrome)"/>
  <rect class="shade" x="0" y="0" width="${w}" height="88" fill="#000"/>
 </svg>`;
  };
  const SVG_SWING_FRONT = () => `
<svg viewBox="0 0 260 170" aria-hidden="true" style="pointer-events:none">
 <defs>${DEFS}</defs>
 ${PILLAR(14, 22, 48, 150)}
 ${PILLAR(224, 22, 48, 150)}
 <g fill="#3a4148"><rect x="35" y="66" width="4" height="7" rx="1"/><rect x="35" y="124" width="4" height="7" rx="1"/><rect x="221" y="66" width="4" height="7" rx="1"/><rect x="221" y="124" width="4" height="7" rx="1"/></g>
 <rect x="19" y="88" width="11" height="16" rx="1.5" fill="#2d333a"/><circle cx="24.5" cy="93" r="1.8" fill="#7fe3ff"/><rect x="21.5" y="98" width="6" height="2.5" rx=".8" fill="#8b949c"/>
 <circle class="led" cx="235" cy="96" r="1.8"/>
 ${BEACON(235, 36)}
</svg>`;

  // porte de garage sectionnelle : façade, intérieur avec voiture et plafonnier, sections qui remontent
  // voiture dans le garage : dessin d'origine (bleue, vue de dos) ou, avec car_model: puma / garage_car_image, une photo de face détourée
  const PUMA_FRONT = window.__acImg("access",0);
  const SVG_GARAGE = (c = {}) => {
    let panels = '';
    for (let i = 0; i < 4; i++) {
      const y = 46 + i * 26;
      panels += `<rect x="42" y="${y}" width="176" height="26" fill="url(#accpanel)" stroke="#9aa5ae" stroke-width=".8"/>
   <path d="M44 ${y + 9} H216 M44 ${y + 17} H216" stroke="#b7c0c8" stroke-width=".8"/>
   <path d="M44 ${y + 1.5} H216" stroke="#fff" stroke-width=".8" opacity=".7"/>`;
    }
    let wins = '';
    for (let i = 0; i < 5; i++) wins += `<rect x="${56 + i * 31}" y="50" width="24" height="10" rx="1.5" fill="#2b3640" stroke="#8d969e" stroke-width=".8"/><path d="M${58 + i * 31} 52 L${64 + i * 31} 52" stroke="#9fd3ff" stroke-width="1" opacity=".55"/>`;
    return `
<svg viewBox="0 0 260 170" aria-hidden="true">
 <defs>${DEFS}
  <linearGradient id="accpanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f4f6"/><stop offset="1" stop-color="#cdd4da"/></linearGradient>
  <linearGradient id="accfacade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2ddd5"/><stop offset="1" stop-color="#cfc8bd"/></linearGradient>
  <linearGradient id="accinside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1f25"/><stop offset="1" stop-color="#2b3138"/></linearGradient>
  <radialGradient id="acclight" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".75"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
  <clipPath id="accgap"><rect x="42" y="46" width="176" height="104"/></clipPath>
 </defs>
 ${GROUND(260, 152)}
 <rect x="8" y="22" width="244" height="130" fill="url(#accfacade)" stroke="#b3ab9e" stroke-width=".8"/>
 <rect x="2" y="14" width="256" height="10" rx="2" fill="#4a5058"/>
 <rect x="0" y="150" width="260" height="12" rx="2" fill="url(#accroad)"/>
 <!-- intérieur visible quand la porte remonte -->
 <rect x="42" y="46" width="176" height="104" fill="url(#accinside)"/>
 <g class="bulb"><path d="M130 50 L60 150 H200 Z" fill="url(#acclight)"/><circle cx="130" cy="50" r="3" fill="#fff6d0"/></g>
 ${c.garage_car_image || c.car_model === 'puma' ? `<g><ellipse cx="130" cy="150" rx="52" ry="4" fill="#000" opacity=".35"/><image href="${esc(c.garage_car_image || PUMA_FRONT)}" x="76" y="${c.garage_car_image ? 82 : 75}" width="108" height="${c.garage_car_image ? 70 : 76}" preserveAspectRatio="xMidYMax meet"/></g>` : ` <g>
  <path d="M84 146 V112 Q86 98 100 96 H160 Q174 98 176 112 V146 Z" fill="#2f6db5"/>
  <path d="M96 99 Q100 88 110 86 H150 Q160 88 164 99 Z" fill="#1d4a80"/>
  <path d="M100 98 Q104 90 112 89 H148 Q156 90 160 98 Z" fill="#9cc6ea" opacity=".55"/>
  <rect x="88" y="114" width="16" height="6" rx="2" fill="#e53935"/><rect x="156" y="114" width="16" height="6" rx="2" fill="#e53935"/>
  <rect x="116" y="124" width="28" height="8" rx="1" fill="#f2f2f2"/>
  <rect x="84" y="136" width="92" height="8" rx="2" fill="#1f3f66"/>
  <rect x="88" y="142" width="14" height="8" rx="2" fill="#15191d"/><rect x="158" y="142" width="14" height="8" rx="2" fill="#15191d"/>
 </g>
`}
 <!-- porte -->
 <g clip-path="url(#accgap)"><g class="door mv">
  ${panels}${wins}
  <rect x="122" y="136" width="16" height="3" rx="1.5" fill="url(#accchrome)"/>
  <rect x="42" y="146" width="176" height="4" fill="#2d333a"/>
 </g></g>
 <!-- encadrement et linteau -->
 <rect x="38" y="42" width="184" height="108" fill="none" stroke="#9aa1a8" stroke-width="5"/>
 <rect x="34" y="38" width="192" height="6" rx="1" fill="#8d949b"/>
 <!-- applique et voyant -->
 <rect x="230" y="60" width="10" height="16" rx="2" fill="#2d333a"/><circle class="led" cx="235" cy="70" r="2"/>
 ${BEACON(235, 54)}
</svg>`;
  };

  const KINDS = {
    barrier: { travel: 4, vb: [260, 200], re: /barri|boom|schranke|slagboom/i, ico: ['mdi:boom-gate-up-outline', 'mdi:boom-gate-outline'], svg: SVG_BARRIER },
    sliding_gate: { travel: 15, vb: [260, 170], re: /portail|gate|tor\b|poort/i, ico: ['mdi:gate-open', 'mdi:gate'], svg: SVG_SLIDING },
    swing_gate: { travel: 14, vb: [260, 170], re: /portail|gate|tor\b|poort/i, ico: ['mdi:gate-open', 'mdi:gate'], svg: null },
    garage_door: { travel: 14, vb: [260, 170], re: /garage/i, ico: ['mdi:garage-open-variant', 'mdi:garage-variant'], svg: SVG_GARAGE },
  };
  // Exact manufacturer motor artwork is separate from generic door/gate scenes.
  // Motion is an external HA state cue, never simulated physical travel or hardware LEDs.
  const SOMFY_MODELS = Object.freeze({
    somfy_dexxo_smart_800_io: ['garage_door', 'Dexxo Smart 800 io', 'smart', 'silver', '1216540'],
    somfy_dexxo_smart_1000_io: ['garage_door', 'Dexxo Smart 1000 io', 'smart', 'silver', '1241570'],
    somfy_dexxo_pro_800_io: ['garage_door', 'Dexxo Pro 800 io', 'pro', 'dark grey'],
    somfy_dexxo_pro_1000_io: ['garage_door', 'Dexxo Pro 1000 io', 'pro', 'dark grey', '1216325'],
    somfy_dexxo_compact_600_io: ['garage_door', 'Dexxo Compact 600 io', 'compact', 'silver/white'],
    somfy_dexxo_compact_750_io: ['garage_door', 'Dexxo Compact 750 io', 'compact', 'silver/white'],
    somfy_elixo_500_3s_io: ['sliding_gate', 'Elixo 500 3S io', 'elixo3s', 'dark grey', '1216365'],
    somfy_elixo_500_3s_m_io: ['sliding_gate', 'Elixo 500 3S M io', 'elixo3s', 'dark grey', '1241520'],
    somfy_elixo_smart_io: ['sliding_gate', 'Elixo Smart io', 'elixosmart', 'silver', '1216601'],
  });
  const somfyKey = (kind, model) => {
    const v = String(model ?? '').trim().toLowerCase();
    return Object.keys(SOMFY_MODELS).find((key) => {
      const [k, label, , , ref] = SOMFY_MODELS[key];
      return kind === k && (v === key || v === label.toLowerCase() || v === 'somfy ' + label.toLowerCase() || (ref && v === ref));
    }) || '';
  };
  const somfyCoverState = (kind, s, registry, id) => {
    const neutral = { st: 'unknown', pos: null, s: null };
    if (!id || !id.startsWith('cover.') || !s || (s.entity_id && s.entity_id !== id)) return neutral;
    const a = s.attributes || {};
    if (registry && registry.platform && registry.platform !== 'overkiz') return neutral;
    if (a.device_class !== (kind === 'garage_door' ? 'garage' : 'gate')) return neutral;
    if (s.state === 'unavailable') return { ...neutral, st: 'unavailable' };
    if (a.assumed_state === true || !['open', 'closed', 'opening', 'closing'].includes(s.state)) return neutral;
    const pos = a.current_position;
    return { st: s.state, pos: typeof pos === 'number' && Number.isFinite(pos) && pos >= 0 && pos <= 100 ? pos : null, s };
  };
  const somfyArt = (key) => {
    const [, label, profile, finish] = SOMFY_MODELS[key];
    const isGarage = ['smart', 'pro', 'compact'].includes(profile);
    const dark = profile === 'pro' || profile === 'elixo3s';
    const shell = dark ? '#606267' : '#c6c8c9', edge = dark ? '#373a3d' : '#92979b';
    const decal = '#70777c';
    const gradient = `<defs><linearGradient id="somfy-shell"><stop stop-color="${edge}"/><stop offset=".17" stop-color="${shell}"/><stop offset=".58" stop-color="${dark ? '#77797c' : '#e4e5e6'}"/><stop offset="1" stop-color="${edge}"/></linearGradient><radialGradient id="somfy-lens"><stop stop-color="#f2f3f0"/><stop offset=".82" stop-color="#ccd0cd"/><stop offset="1" stop-color="#a9afad"/></radialGradient></defs>`;
    let art;
    if (isGarage) {
      // User-facing underside of installed overhead motor, with a short rail stub.
      const compact = profile === 'compact';
      art = `<rect x="9" y="64" width="78" height="20" rx="2" fill="#939b9f" stroke="#4e5559"/><rect x="9" y="69" width="80" height="9" fill="#303539"/>` +
        (compact ? `<path d="M66 74 Q66 28 106 26 H190 Q206 26 208 40 V106 Q206 122 190 122 H106 Q66 122 66 74Z" fill="url(#somfy-shell)" stroke="${edge}" stroke-width="2"/><path d="M71 74 Q71 31 110 32 H190 Q201 32 202 44 V104 Q201 116 190 116 H110 Q71 116 71 74Z" fill="#edeef0" stroke="#c9cccd"/><path d="M189 35 Q203 41 202 74 Q203 107 189 113 H184 Q193 95 193 74 Q193 53 184 35Z" fill="#2a2d30"/>` :
        `<rect x="67" y="26" width="176" height="96" rx="45" fill="url(#somfy-shell)" stroke="${edge}" stroke-width="2"/><rect x="71" y="31" width="168" height="86" rx="40" fill="${dark ? '#aeb0b1' : '#d7d9da'}" stroke="${edge}" stroke-width=".8"/><circle cx="191" cy="74" r="33" fill="url(#somfy-lens)" stroke="#a8adaa" stroke-width="1.5"/><circle cx="191" cy="74" r="29" fill="none" stroke="#e3e5e2" stroke-width=".8"/>`) +
        `<text x="115" y="78" fill="${decal}" font-size="10" font-weight="600" text-anchor="middle">somfy</text>`;
    } else {
      art = `<path d="M84 123 Q69 123 66 110 L66 29 Q66 18 79 16 H179 Q192 18 193 29 V111 Q192 124 178 124Z" fill="url(#somfy-shell)" stroke="${edge}" stroke-width="2"/><path d="M73 121 H186 L191 126 H68Z" fill="#9c9fa1" stroke="${edge}"/>` +
        (profile === 'elixo3s' ? `<path d="M104 16 H155 Q159 17 160 24 V50 Q159 57 153 59 H106 Q99 57 99 50 V24 Q100 17 104 16Z" fill="#47494c" stroke="#353638"/><text x="129" y="42" fill="#d1d3d4" font-size="9" text-anchor="middle">somfy</text>` :
        `<text x="131" y="53" fill="#7b8184" font-size="10" text-anchor="middle">somfy</text>`) +
        `<rect x="106" y="86" width="50" height="30" rx="11" fill="#494e50" stroke="#393d40"/><rect x="110" y="89" width="42" height="24" rx="8" fill="#b7babc" stroke="#8b9092"/><circle cx="119" cy="101" r="5" fill="#919699" stroke="#656b6e"/><path d="M129 96 H144 V106 H129Z" fill="#a0a4a6" stroke="#777d80" stroke-width=".8"/>`;
    }
    return `<svg class="somfy-art" viewBox="0 0 260 170" role="presentation" data-model="${esc(key)}" data-profile="${esc(profile)}" data-finish="${esc(finish)}">${gradient}${isGarage ? art : `<g transform="translate(19 0) scale(.85 1)">${art}</g>`}<g class="somfy-status" aria-hidden="true"><path class="somfy-symbol" d="M117 145 H143"/><path class="somfy-motion" d="M97 156 H163"/></g><text x="130" y="137" font-size="10" fill="var(--secondary-text-color,#899299)" text-anchor="middle">${esc(label)}</text></svg>`;
  };
  const TILES = [
    ['position', 'mdi:arrow-expand-horizontal', 'show_position'],
    ['power', 'mdi:flash', 'show_power'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['cost', 'mdi:cash', 'show_cost'],
    ['since', 'mdi:history', 'show_since'],
  ];

  class ApplianceAccessCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy cost', entity: 'cover+own;binary_sensor@garage_door',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_position: true, show_power: true, show_energy: true, show_cost: true, show_since: true,
        travel_time: KINDS[this.kind].travel, moving_threshold: 15, invert: false, leaves: 2, pedestrian_position: 30, ...c };
      this._somfy = somfyKey(this.kind, c.model);
      if (this._somfy) {
        clearTimeout(this._acTimer); clearTimeout(this._optTimer);
        for (const k of ['entity_control', 'entity_open', 'entity_close', 'entity_stop', 'entity_pedestrian', 'entity_power', 'entity_energy', 'entity_cost', 'extra_controls', 'tap_action', 'hold_action', 'double_tap_action', 'extra_tiles', 'auto_close']) delete this._c[k];
        this._c.show_controls = false;
      }
      this._built = false; this._pos = null; this._anim = null; this._opt = null;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    disconnectedCallback() { clearTimeout(this._acTimer); clearTimeout(this._optTimer); }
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
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    _scene() {
      if (this._somfy) return `<div class="scene somfy-exact-scene" style="aspect-ratio:260/170">${somfyArt(this._somfy)}</div>`;
      const K = KINDS[this.kind], [w, h] = K.vb;
      if (this.kind !== 'swing_gate') return `<div class="scene" style="aspect-ratio:${w}/${h}">${K.svg(this._c)}</div>`;
      // vantaux entre les piliers (x 36 → 224) : un seul vantail pleine largeur ou deux demi-vantaux
      const one = Number(this._c.leaves) === 1, lw = one ? 188 : 94;
      return `<div class="scene swing" style="aspect-ratio:${w}/${h}">${SVG_SWING_BACK()}
        <div class="leaf l mv" style="left:${(36 / w * 100).toFixed(3)}%;width:${(lw / w * 100).toFixed(3)}%">${LEAF(lw, false)}</div>
        ${one ? '' : `<div class="leaf r mv" style="left:${(130 / w * 100).toFixed(3)}%;width:${(lw / w * 100).toFixed(3)}%">${LEAF(lw, true)}</div>`}
        ${SVG_SWING_FRONT()}</div>`;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const K = KINDS[this.kind];
      root.innerHTML = `<style>${CSS_TXT}</style><ha-card class="${typed ? '' : 'notyped'}">
        <div class="head"><div class="title" id="acctitle"></div><div class="badge" id="accbadge"></div></div>
        ${this._scene()}
        <div class="ctl" id="accctl">
          <button data-a="open"><ha-icon icon="${esc(K.ico[0])}"></ha-icon><span></span></button>
          <button data-a="stop"><ha-icon icon="mdi:stop"></ha-icon><span></span></button>
          <button data-a="close"><ha-icon icon="${esc(K.ico[1])}"></ha-icon><span></span></button>
          <button data-a="command"><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span></span></button>
          <button data-a="pedestrian"><ha-icon icon="mdi:walk"></ha-icon><span></span></button>
        </div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('.scene'), () => this._more(this._c.entity));
      root.querySelectorAll('.ctl button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this._action(b.dataset.a); }));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k, cc = this._c;
        this._more({ power: cc.entity_power, energy: cc.entity_energy, cost: cc.entity_cost || cc.entity_energy }[k] || cc.entity);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._sceneEl = root.querySelector('.scene'); this._built = true;
    }

    // déclenche une entité de commande : bouton, script, scène, interrupteur, cover…
    // a = commande demandée (open / close / stop) : pour une entité cover, close → close_cover, stop → stop_cover (sinon open_cover)
    _fire(id, a) {
      if (this._somfy) return;
      const h = this._hass, d = id.split('.')[0];
      if (d === 'button' || d === 'input_button') h.callService(d, 'press', { entity_id: id });
      else if (d === 'cover') h.callService('cover', a === 'close' ? 'close_cover' : a === 'stop' ? 'stop_cover' : 'open_cover', { entity_id: id });
      else h.callService(['script', 'scene', 'switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'turn_on', { entity_id: id });
    }

    // position affichée à cet instant (0..100) : la transition CSS est linéaire, on la recalcule pour figer le dessin au bon endroit
    _cur() {
      const a = this._anim; if (!a) return this._pos == null ? 0 : this._pos;
      const k = a.dur > 0 ? Math.min(1, (Date.now() - a.t0) / 1000 / a.dur) : 1;
      return a.from + (a.to - a.from) * k;
    }
    // commande immédiate : le dessin réagit tout de suite, sans attendre le retour d'état du portail (qui n'arrive qu'à la fin du mouvement
    // pour beaucoup d'équipements). L'état réel reprend la main dès qu'il change (voir _compute).
    _action(a) {
      if (this._somfy) return;
      const c = this._c; if (!this._hass) return;
      if (['open', 'close', 'stop', 'pedestrian'].includes(a)) {
        const s = this._st(c.entity), cur = this._cur();
        this._opt = { a, t: Date.now(), from: cur, pos: cur, lu0: s && s.last_updated, lc0: s && s.last_changed };
      }
      this._send(a);
      if (this._opt) this._render();
    }

    _send(a) {
      if (this._somfy) return;
      const c = this._c, h = this._hass;
      if (a === 'pedestrian') { this._fire(c.entity_pedestrian); return; } // ouverture partielle : entité dédiée
      // contact sec double : une entité par commande (entity_open / entity_close / entity_stop)
      const own = { open: c.entity_open, close: c.entity_close, stop: c.entity_stop }[a];
      if (own) { this._fire(own, a); if (a === 'open') { this._pressAt = Date.now(); this._render(); } return; }
      if (a === 'command') {
        this._pressAt = Date.now(); // départ du compte à rebours auto_close
        this._render();
        const id = c.entity_control || c.entity, d = id.split('.')[0];
        if (d === 'button' || d === 'input_button') h.callService(d, 'press', { entity_id: id });
        else if (d === 'script') h.callService('script', 'turn_on', { entity_id: id });
        else h.callService('homeassistant', 'toggle', { entity_id: id });
        return;
      }
      h.callService('cover', `${a}_cover`, { entity_id: c.entity });
    }

    _compute() {
      const c = this._c, s = this._st(c.entity);
      let st = 'unavailable', pos = NaN;
      // unknown : l'état est inconnu (cover sans retour de position, ou commandes séparées sans entité d'état) mais les commandes restent utilisables ;
      // unavailable : équipement indisponible, commandes désactivées
      if (s && /^unknown$/i.test(String(s.state))) {
        st = 'unknown';
      } else if (!c.entity && (c.entity_open || c.entity_close || c.entity_stop)) {
        st = 'unknown';
      } else if (s && !/^(unavailable|unknown)$/i.test(String(s.state))) {
        const d = c.entity.split('.')[0], v = String(s.state).toLowerCase(), a = s.attributes || {};
        if (d === 'cover') {
          st = ['open', 'closed', 'opening', 'closing'].includes(v) ? v : 'closed';
          const p = Number(a.current_position);
          if (a.current_position != null && isFinite(p)) pos = Math.max(0, Math.min(100, p));
        } else if (/clos(ing)|fermeture|schlie(ß|ss)t|sluit|lukker|închide/.test(v)) st = 'closing';
        else if (/opening|ouverture|öffnet|gaat open|åpner|deschide/.test(v)) st = 'opening';
        else {
          const on = /^(on|open|opened|ouvert|ouverte|offen|true|1|unlocked)$/.test(v);
          st = on !== !!c.invert ? 'open' : 'closed';
        }
      }
      // auto_close : portail sans retour de position (bouton poussoir…). Après une ouverture (appui sur le bouton de la carte, impulsion de
      // l'entité bouton, ou état « ouvert »), la carte passe par « ouverture » (travel_time) puis « ouvert », et revient sur « fermé » au bout de N secondes
      const ac = Number(c.auto_close) || 0;
      clearTimeout(this._acTimer);
      if (ac > 0 && st !== 'unavailable' && isNaN(pos)) {
        const now = Date.now(), T = Math.max(0, Number(c.travel_time) || 0), dom = c.entity.split('.')[0];
        // entité bouton : son état (horodatage du dernier appui) change à chaque impulsion, même depuis ailleurs
        if (s && ['button', 'input_button'].includes(dom)) { if (this._btn !== undefined && this._btn !== s.state) this._pressAt = now; this._btn = s.state; }
        let t0 = this._pressAt || 0;
        if ((st === 'open' || st === 'opening') && s) { const lc = Date.parse(s.last_changed); if (lc > t0) t0 = lc; }
        if (t0) {
          const el = (now - t0) / 1000;
          st = el < T ? 'opening' : el < ac ? 'open' : el < ac + T ? 'closing' : 'closed';
          const next = [T, ac, ac + T].find((b) => b > el);
          if (next != null) this._acTimer = setTimeout(() => { if (this._hass && this._c) this._render(); }, (next - el) * 1000 + 60);
        }
      }
      const known = !isNaN(pos); // position réelle fournie par la cover
      if (!known) pos = st === 'open' || st === 'opening' ? 100 : 0;
      else if (st === 'open' && pos > 0 && pos < 100) st = 'partial';
      const pw = this._watts(c.entity_power);
      let moving = st === 'opening' || st === 'closing' || (!isNaN(pw) && pw > Number(c.moving_threshold));
      // commande envoyée depuis la carte (this._opt) : mouvement simulé tout de suite
      //  - ouvrir / fermer : « ouverture » / « fermeture » pendant le temps de course, puis ouvert / fermé ; l'état réel reprend dès qu'il change
      //  - stop : le dessin se fige à la position atteinte (partiel) ; pour un portail sans position, il y reste jusqu'au prochain mouvement
      //  - piéton : ouverture jusqu'à pedestrian_position (30 %) en pedestrian_time, puis arrêt entrouvert
      let tfull = Math.max(0, Number(c.travel_time) || 0);
      clearTimeout(this._optTimer);
      const o = this._opt;
      if (o) {
        const T = tfull, el = (Date.now() - o.t) / 1000, mvNow = st === 'opening' || st === 'closing';
        const P = Math.max(1, Math.min(99, Number(c.pedestrian_position) || 30)), Tp = Number(c.pedestrian_time) > 0 ? Number(c.pedestrian_time) : T * P / 100;
        let drop = st === 'unavailable', next = null;
        if (o.a === 'open' || o.a === 'close') {
          const tgt = o.a === 'open' ? 100 : 0, Tm = Math.abs(tgt - o.from) / 100 * T;
          if (s && (s.last_updated !== o.lu0 || el > T + 3)) drop = true;
          else if (!drop) { st = el < Tm ? (tgt ? 'opening' : 'closing') : (tgt ? 'open' : 'closed'); pos = tgt; next = el < Tm ? Tm : s ? T + 3 : null; }
        } else {
          if (known || (mvNow && s && s.last_changed !== o.lc0)) drop = true;
          else if (!drop && o.a === 'stop') { st = o.pos >= 99.5 ? 'open' : o.pos <= 0.5 ? 'closed' : 'partial'; pos = o.pos; }
          else if (!drop) { st = el < Tp ? 'opening' : 'partial'; pos = P; next = el < Tp ? Tp : null; if (Tp > 0) tfull = Tp * 100 / P; }
        }
        if (drop) this._opt = null;
        else {
          moving = st === 'opening' || st === 'closing';
          if (next != null) this._optTimer = setTimeout(() => { if (this._hass && this._c) this._render(); }, Math.max(0, next - el) * 1000 + 60);
        }
      }
      return { st, pos, known, pw, moving, s, tfull };
    }

    _since(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      // moins de 45 s : « maintenant » (numeric auto) ; style short car narrow donne « -1 s » en français
      const [n, u] = sec < 45 ? [0, 'second'] : sec < 3600 ? [Math.max(1, sec / 60), 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return new Intl.RelativeTimeFormat(this._lang(), { numeric: 'auto', style: 'short' }).format(n ? -Math.floor(n) : 0, u); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }

    _renderSomfy() {
      const c = this._c, r = this._root;
      const { st, pos, s } = somfyCoverState(this.kind, this._st(c.entity), this._hass.entities?.[c.entity], c.entity);
      this._card.className = `somfy-exact ${st} ${c.compact ? 'compact' : ''} ${c.animations === false ? 'noanim' : ''}`;
      const name = c.name || 'Somfy ' + SOMFY_MODELS[this._somfy][1];
      r.getElementById('acctitle').textContent = name;
      this._sceneEl.setAttribute('role', 'img');
      this._sceneEl.setAttribute('aria-label', `${name} – ${this._t(st)}`);
      const badge = r.getElementById('accbadge');
      badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('accctl').classList.add('hide');
      r.querySelectorAll('.ctl button').forEach((b) => { b.disabled = true; b.classList.add('hide'); });
      const icons = { open: 'M114 151 V141 H126 M146 151 V141 H134', closed: 'M116 141 H144 V151 H116Z M123 141 V151 M137 141 V151', opening: 'M113 151 L130 141 L147 151', closing: 'M113 141 L130 151 L147 141', unavailable: 'M122 141 L138 151 M122 151 L138 141', unknown: 'M125 142 Q130 137 135 142 Q138 147 130 148 M130 152 V153' };
      this._sceneEl.querySelector('.somfy-symbol').setAttribute('d', icons[st] || icons.unknown);
      const V = { position: [pos !== null, pos === null ? '' : this._fmt(pos, 0), '%'], since: [!!s, this._since(s), ''] };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit] = V[k] || [false, '', ''];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(String(val), small);
      });
    }

    _render() {
      if (!this._built) this._build();
      if (this._somfy) { this._renderSomfy(); return; }
      const c = this._c, r = this._root, K = KINDS[this.kind];
      const { st, pos, known, pw, moving, s, tfull } = this._compute();
      this._card.className = `${typed ? '' : 'notyped'} ${st} ${moving ? 'moving' : ''} ${c.animations === false ? 'noanim' : ''}`;

      // course : la transition dure le temps que met le moteur à parcourir l'écart
      if (pos !== this._pos) {
        const from = this._cur(), dur = this._pos == null || c.animations === false ? 0 : Math.abs(pos - from) / 100 * tfull;
        this._anim = { from, to: pos, t0: Date.now(), dur };
        this._sceneEl.style.setProperty('--acc-t', `${dur.toFixed(2)}s`);
        this._sceneEl.style.setProperty('--acc-p', String(pos));
        this._pos = pos;
      }

      const name = c.name || this._t(this.kind);
      r.getElementById('acctitle').textContent = name;
      this._sceneEl.setAttribute('role', 'img'); this._sceneEl.setAttribute('aria-label', `${name} – ${this._t(st)}`);
      const badge = r.getElementById('accbadge');
      badge.textContent = st === 'partial' ? `${this._t('partial')} ${Math.round(pos)} %` : this._t(st);
      badge.style.display = c.show_status === false || st === 'unknown' ? 'none' : '';

      // commandes : ouvrir / stop / fermer pour une cover, sinon un bouton d'impulsion
      const d = (c.entity || '').split('.')[0], dual = !!(c.entity_open || c.entity_close || c.entity_stop), isCover = (d === 'cover' && !c.entity_control) || dual;
      const canCmd = !dual && (!!c.entity_control || ['switch', 'input_boolean', 'button', 'input_button', 'script'].includes(d));
      const sf = s && s.attributes && Number(s.attributes.supported_features);
      const ctl = r.getElementById('accctl');
      ctl.classList.toggle('hide', c.show_controls === false || (!isCover && !canCmd && !c.entity_pedestrian));
      ctl.querySelectorAll('button').forEach((b) => {
        const a = b.dataset.a;
        b.querySelector('span').textContent = this._t(`btn_${a}`);
        b.classList.toggle('hide', a === 'pedestrian' ? !c.entity_pedestrian : a === 'command' ? isCover || !canCmd : dual ? !c[`entity_${a}`] : !isCover || (a === 'stop' && isFinite(sf) && sf > 0 && !(sf & 8)));
        b.disabled = st === 'unavailable' || (a === 'open' && (st === 'open' || st === 'opening')) || (a === 'close' && (st === 'closed' || st === 'closing'));
      });
      if (K.ico) ctl.querySelector('[data-a="command"] ha-icon').setAttribute('icon', st === 'closed' ? K.ico[0] : K.ico[1]);

      // tuiles : position, consommation du moteur, coût, dernier mouvement
      const energy = this._num(c.entity_energy);
      let cost = this._num(c.entity_cost), costU = this._unit(c.entity_cost, window.applianceCurrency(c, this._hass));
      if (isNaN(cost) && c.price_per_kwh && !isNaN(energy) && Number.isFinite(window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_energy))) { cost = energy * window.appliancePrice(this._hass, c.price_per_kwh, this, c.entity_energy); costU = window.applianceCurrency(c, this._hass); }
      const V = {
        position: [known && st !== 'unavailable', this._fmt(pos, 0), '%'],
        power: [c.entity_power, isNaN(pw) ? '--' : (pw >= 1000 ? this._fmt(pw / 1000, 2) : this._fmt(pw, 0)), isNaN(pw) ? '' : (pw >= 1000 ? 'kW' : 'W')],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh')],
        cost: [c.entity_cost || (c.price_per_kwh && c.entity_energy), this._fmt(cost, 2), costU],
        since: [s, this._since(s), ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceAccessCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const was = somfyKey(this.kind, this._c.model);
          this._c = e.detail.value;
          if (was !== somfyKey(this.kind, this._c.model)) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const num = (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      const choices = Object.entries(SOMFY_MODELS).filter(([, v]) => v[0] === this.kind);
      const modelField = choices.length ? [{ name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'default', label: window.applianceEditorLabel('model_drawing', this._hass) }, ...choices.map(([value, v]) => ({ value, label: 'Somfy ' + v[1] }))] } } }] : [];
      if (somfyKey(this.kind, this._c.model)) {
        this._form.schema = [
          { name: 'device', selector: { device: { multiple: true } } },
          { name: 'name', selector: { text: {} } }, ...modelField, ent('entity', 'cover'),
          { name: 'labels', selector: { object: {} } },
          { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'transparent', selector: { boolean: {} } }, { name: 'compact', selector: { boolean: {} } }, window.applianceLanguageField(T),
          { type: 'grid', name: '', schema: [bool('show_status'), bool('show_position'), bool('show_since'), bool('animations')] },
        ];
      } else this._form.schema = [
        ...modelField,
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity'), ent('entity_control'), ent('entity_open'), ent('entity_close'), ent('entity_stop'), ent('entity_pedestrian'),
        ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'), ent('entity_cost', 'sensor'),
        { name: 'price_per_kwh', selector: { text: {} } },
        { type: 'grid', name: '', schema: [
          num('travel_time', 0, 120, 0.5, 's'), num('pedestrian_time', 0, 120, 0.5, 's'), num('pedestrian_position', 5, 95, 1, '%'), num('auto_close', 0, 600, 1, 's'), num('moving_threshold', 0, 2000, 1, 'W'),
          ...(this.kind === 'swing_gate' ? [{ name: 'leaves', selector: { select: { options: [{ value: 1, label: '1' }, { value: 2, label: '2' }] } } }] : []),
          { name: 'invert', selector: { boolean: {} } },
        ] },
        ...(this.kind === 'garage_door' ? [{ name: 'car_model', selector: { select: { mode: 'dropdown', options: [{ value: 'default', label: 'Voiture dessinée (bleue) / Drawn car' }, { value: 'puma', label: 'Ford Puma Gen-E jaune (photo de face)' }] } } }, { name: 'garage_car_image', selector: { text: {} } }] : []),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('show_controls'), bool('show_position'), bool('show_power'),
          bool('show_energy'), bool('show_cost'), bool('show_since'), bool('animations'),
        ] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'door_model' : s.name, this._hass);
    }
  }

  window.customCards = window.customCards || [];
  const DESC = {
    barrier: 'Barrière levante animée : le bras se lève et s\'abaisse, gyrophare, position, consommation du moteur.',
    sliding_gate: 'Portail coulissant animé : le vantail glisse sur son rail, gyrophare, position, consommation du moteur.',
    swing_gate: 'Portail battant animé en 3D : les vantaux pivotent vers l\'intérieur, gyrophare, consommation du moteur.',
    garage_door: 'Porte de garage sectionnelle animée : la porte remonte et dévoile le garage éclairé, consommation du moteur.',
  };
  for (const kind of Object.keys(KINDS)) {
    const tag = `appliance-${kind.replace('_', '-')}-card`;
    const K = KINDS[kind];
    (window.__acDefine||customElements.define.bind(customElements))(tag, class extends ApplianceAccessCard {
      get kind() { return kind; }
      static getConfigElement() { return document.createElement(tag + '-editor'); }
      static getStubConfig(hass) {
        const ids = Object.keys((hass && hass.states) || {});
        const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
        const src = K.re.source;
        return {
          entity: f(K.re, 'cover') || f(K.re, 'binary_sensor'),
          entity_power: f(new RegExp(`(${src}).*(power|puissance)`, 'i'), 'sensor'),
          entity_energy: f(new RegExp(`(${src}).*(energy|energie|énergie)`, 'i'), 'sensor'),
        };
      }
    });
    (window.__acDefine||customElements.define.bind(customElements))(tag + '-editor', class extends ApplianceAccessCardEditor { get kind() { return kind; } });
    window.customCards.push({ type: tag, name: `Appliance – ${T.en[kind]} / ${T.fr[kind]}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l][kind]])), description: DESC[kind], preview: true,
      documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards' });
  }
})();
