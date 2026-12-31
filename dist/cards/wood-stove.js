/* Carte « Poêle à bois » — custom:appliance-wood-stove-card
 * Poêle à bois sur pied qui chauffe la pièce par l'air (sans circuit d'eau) : corps en acier, porte vitrée avec bûches
 * et flammes, conduit de fumée. Pensée pour HWAM Smart Control (IHS) mais générique : tout est facultatif.
 * États : off (froid), ignition (allumage), burning (combustion), embers (braises), refill (recharger), overheat (surchauffe).
 * La phase vient de entity_stove_phase (correspondance automatique, phase_map pour la personnaliser), sinon de la température
 * du foyer. La taille des flammes suit le niveau de combustion (entity_burn_level), sinon la température du foyer.
 * Porte ouverte (entity_stove_door) : la porte s'entrouvre et une alerte s'affiche. Boutons : niveau − / + et allumage.
 */
(() => {
  const TAG = 'appliance-wood-stove-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Wood stove","off":"Off","ignition":"Ignition","burning":"Burning","embers":"Embers","refill":"Add wood","overheat":"Overheat","unavailable":"Unavailable","stove_temp":"Stove","room":"Room","burn":"Burn level","phase":"Phase","night":"Night setback","on":"On","off_v":"Off","start":"Light","start_confirm":"Start the stove?","overheat_alert":"Stove overheating","refill_alert":"Time to add wood","door_open":"Door open"},"cs":{"name":"Kamna na dřevo","off":"Vypnuto","ignition":"Zapalování","burning":"Hoří","embers":"Žhavé uhlíky","refill":"Přidejte dřevo","overheat":"Přehřátí","unavailable":"Nedostupné","stove_temp":"Kamna","room":"Místnost","burn":"Úroveň hoření","phase":"Fáze","night":"Noční útlum","on":"Zapnuto","off_v":"Vypnuto","start":"Zatopit","start_confirm":"Spustit kamna?","overheat_alert":"Kamna se přehřívají","refill_alert":"Čas přidat dřevo","door_open":"Dvířka otevřena"},"da":{"name":"Brændeovn","off":"Slukket","ignition":"Optænding","burning":"Brænder","embers":"Gløder","refill":"Læg brænde på","overheat":"Overophedning","unavailable":"Utilgængelig","stove_temp":"Ovn","room":"Rum","burn":"Forbrændingsniveau","phase":"Fase","night":"Natsænkning","on":"Tændt","off_v":"Slukket","start":"Tænd op","start_confirm":"Starte ovnen?","overheat_alert":"Ovnen overophedes","refill_alert":"Tid til at lægge brænde på","door_open":"Dør åben"},"de":{"name":"Kaminofen","off":"Aus","ignition":"Zündung","burning":"Brennt","embers":"Glut","refill":"Nachlegen","overheat":"Überhitzung","unavailable":"Nicht verfügbar","stove_temp":"Ofen","room":"Raum","burn":"Brennstufe","phase":"Phase","night":"Nachtabsenkung","on":"An","off_v":"Aus","start":"Anzünden","start_confirm":"Ofen jetzt anzünden?","overheat_alert":"Ofen überhitzt","refill_alert":"Holz nachlegen","door_open":"Tür offen"},"es":{"name":"Estufa de leña","off":"Apagada","ignition":"Encendido","burning":"Combustión","embers":"Brasas","refill":"Añadir leña","overheat":"Sobrecalentamiento","unavailable":"No disponible","stove_temp":"Estufa","room":"Estancia","burn":"Nivel","phase":"Fase","night":"Reducción nocturna","on":"Activa","off_v":"Inactiva","start":"Encender","start_confirm":"¿Encender la estufa?","overheat_alert":"Estufa sobrecalentada","refill_alert":"Hay que añadir leña","door_open":"Puerta abierta"},"fr":{"name":"Poêle à bois","off":"Arrêt","ignition":"Allumage","burning":"Combustion","embers":"Braises","refill":"Recharger","overheat":"Surchauffe","unavailable":"Indisponible","stove_temp":"Poêle","room":"Pièce","burn":"Niveau","phase":"Phase","night":"Réduit de nuit","on":"Actif","off_v":"Inactif","start":"Allumer","start_confirm":"Lancer l'allumage du poêle ?","overheat_alert":"Surchauffe du poêle","refill_alert":"Il faut recharger du bois","door_open":"Porte ouverte"},"hu":{"name":"Fatüzelésű kályha","off":"Ki","ignition":"Gyújtás","burning":"Ég","embers":"Parázs","refill":"Tegyél rá fát","overheat":"Túlmelegedés","unavailable":"Nem elérhető","stove_temp":"Kályha","room":"Szoba","burn":"Égési szint","phase":"Fázis","night":"Éjszakai csökkentés","on":"Be","off_v":"Ki","start":"Begyújtás","start_confirm":"Begyújtod a kályhát?","overheat_alert":"A kályha túlmelegszik","refill_alert":"Ideje fát rakni","door_open":"Nyitott ajtó"},"it":{"name":"Stufa a legna","off":"Spenta","ignition":"Accensione","burning":"Combustione","embers":"Brace","refill":"Aggiungi legna","overheat":"Surriscaldamento","unavailable":"Non disponibile","stove_temp":"Stufa","room":"Stanza","burn":"Livello","phase":"Fase","night":"Riduzione notturna","on":"Attiva","off_v":"Inattiva","start":"Accendi","start_confirm":"Accendere la stufa?","overheat_alert":"Stufa surriscaldata","refill_alert":"Aggiungere legna","door_open":"Sportello aperto"},"nb":{"name":"Vedovn","off":"Av","ignition":"Tenning","burning":"Brenner","embers":"Glør","refill":"Legg på ved","overheat":"Overoppheting","unavailable":"Utilgjengelig","stove_temp":"Ovn","room":"Rom","burn":"Brennnivå","phase":"Fase","night":"Nattsenking","on":"På","off_v":"Av","start":"Tenn","start_confirm":"Starte ovnen?","overheat_alert":"Ovnen overopphetes","refill_alert":"På tide å legge på ved","door_open":"Døren er åpen"},"nl":{"name":"Houtkachel","off":"Uit","ignition":"Ontsteking","burning":"Brandt","embers":"Gloed","refill":"Hout bijvullen","overheat":"Oververhit","unavailable":"Niet beschikbaar","stove_temp":"Kachel","room":"Kamer","burn":"Brandniveau","phase":"Fase","night":"Nachtverlaging","on":"Aan","off_v":"Uit","start":"Aansteken","start_confirm":"Kachel nu aansteken?","overheat_alert":"Kachel oververhit","refill_alert":"Tijd om hout bij te vullen","door_open":"Deur open"},"pl":{"name":"Piec na drewno","off":"Wyłączony","ignition":"Rozpałka","burning":"Pali się","embers":"Żar","refill":"Dołóż drewna","overheat":"Przegrzanie","unavailable":"Niedostępny","stove_temp":"Piec","room":"Pokój","burn":"Poziom spalania","phase":"Faza","night":"Obniżenie nocne","on":"Włączony","off_v":"Wyłączony","start":"Rozpal","start_confirm":"Rozpalić piec?","overheat_alert":"Piec się przegrzewa","refill_alert":"Czas dołożyć drewna","door_open":"Drzwiczki otwarte"},"pt-BR":{"name":"Fogão a lenha","off":"Desligado","ignition":"Ignição","burning":"Queimando","embers":"Brasas","refill":"Pôr lenha","overheat":"Superaquecimento","unavailable":"Indisponível","stove_temp":"Fogão","room":"Ambiente","burn":"Nível","phase":"Fase","night":"Redução noturna","on":"Ativa","off_v":"Inativa","start":"Acender","start_confirm":"Acender o fogão?","overheat_alert":"Fogão superaquecido","refill_alert":"Hora de pôr lenha","door_open":"Porta aberta"},"pt-PT":{"name":"Salamandra a lenha","off":"Desligada","ignition":"Ignição","burning":"A queimar","embers":"Brasas","refill":"Pôr lenha","overheat":"Sobreaquecimento","unavailable":"Indisponível","stove_temp":"Salamandra","room":"Divisão","burn":"Nível","phase":"Fase","night":"Redução noturna","on":"Ativa","off_v":"Inativa","start":"Acender","start_confirm":"Acender a salamandra?","overheat_alert":"Salamandra sobreaquecida","refill_alert":"Está na hora de pôr lenha","door_open":"Porta aberta"},"ro":{"name":"Sobă pe lemne","off":"Oprit","ignition":"Aprindere","burning":"Arde","embers":"Jar","refill":"Pune lemne","overheat":"Supraîncălzire","unavailable":"Indisponibil","stove_temp":"Sobă","room":"Cameră","burn":"Nivel de ardere","phase":"Fază","night":"Reducere de noapte","on":"Pornit","off_v":"Oprit","start":"Aprinde","start_confirm":"Pornești soba?","overheat_alert":"Soba se supraîncălzește","refill_alert":"E timpul să pui lemne","door_open":"Ușă deschisă"},"ru":{"name":"Дровяная печь","off":"Выкл","ignition":"Розжиг","burning":"Горит","embers":"Угли","refill":"Добавьте дров","overheat":"Перегрев","unavailable":"Недоступно","stove_temp":"Печь","room":"Комната","burn":"Интенсивность горения","phase":"Фаза","night":"Ночное снижение","on":"Вкл","off_v":"Выкл","start":"Растопить","start_confirm":"Запустить печь?","overheat_alert":"Печь перегревается","refill_alert":"Пора добавить дров","door_open":"Дверца открыта"},"sr":{"name":"Пећ на дрва","off":"Искључено","ignition":"Паљење","burning":"Гори","embers":"Жар","refill":"Додајте дрва","overheat":"Прегревање","unavailable":"Недоступно","stove_temp":"Пећ","room":"Просторија","burn":"Ниво горења","phase":"Фаза","night":"Ноћно снижење","on":"Укључено","off_v":"Искључено","start":"Упали","start_confirm":"Запалити пећ?","overheat_alert":"Прегревање пећи","refill_alert":"Време је да додате дрва","door_open":"Врата отворена"},"sr-Latn":{"name":"Peć na drva","off":"Isključeno","ignition":"Paljenje","burning":"Gori","embers":"Žar","refill":"Dodajte drva","overheat":"Pregrevanje","unavailable":"Nedostupno","stove_temp":"Peć","room":"Prostorija","burn":"Nivo gorenja","phase":"Faza","night":"Noćno sniženje","on":"Uključeno","off_v":"Isključeno","start":"Upali","start_confirm":"Zapaliti peć?","overheat_alert":"Pregrevanje peći","refill_alert":"Vreme je da dodate drva","door_open":"Vrata otvorena"},"sv":{"name":"Braskamin","off":"Av","ignition":"Tändning","burning":"Brinner","embers":"Glöd","refill":"Lägg in ved","overheat":"Överhettning","unavailable":"Ej tillgänglig","stove_temp":"Kamin","room":"Rum","burn":"Förbränningsnivå","phase":"Fas","night":"Nattsänkning","on":"På","off_v":"Av","start":"Tänd","start_confirm":"Tänd kaminen nu?","overheat_alert":"Kaminen överhettad","refill_alert":"Dags att lägga in ved","door_open":"Lucka öppen"},"tr":{"name":"Odun sobası","off":"Kapalı","ignition":"Ateşleniyor","burning":"Yanıyor","embers":"Köz","refill":"Odun ekleyin","overheat":"Aşırı ısınma","unavailable":"Kullanılamıyor","stove_temp":"Soba","room":"Oda","burn":"Yanma seviyesi","phase":"Aşama","night":"Gece düşüşü","on":"Açık","off_v":"Kapalı","start":"Yak","start_confirm":"Soba yakılsın mı?","overheat_alert":"Soba aşırı ısınıyor","refill_alert":"Odun ekleme zamanı","door_open":"Kapak açık"},"uk":{"name":"Дров’яна піч","off":"Вимк","ignition":"Розпалювання","burning":"Горить","embers":"Жар","refill":"Додайте дров","overheat":"Перегрів","unavailable":"Недоступно","stove_temp":"Піч","room":"Кімната","burn":"Інтенсивність горіння","phase":"Фаза","night":"Нічне зниження","on":"Увімк","off_v":"Вимк","start":"Розпалити","start_confirm":"Запустити піч?","overheat_alert":"Піч перегрівається","refill_alert":"Час додати дров","door_open":"Дверцята відчинені"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
  const ON = /^(on|true|open|opened|problem|detected|1|yes|active)$/i;

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--ws-heat:var(--appliance-heat-color,#ff8a3d);--ws-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.burning .badge,.ignition .badge{background:color-mix(in srgb,var(--ws-heat) 22%,transparent);color:var(--ws-heat)}
.embers .badge{background:color-mix(in srgb,#c0602a 22%,transparent);color:#c0602a}
.refill .badge{background:color-mix(in srgb,#e0a100 22%,transparent);color:#c98f00}
.overheat .badge{background:color-mix(in srgb,var(--ws-alert) 22%,transparent);color:var(--ws-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--ws-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(200px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;justify-content:center;align-items:center;gap:6px;margin-top:6px;flex-wrap:wrap}.ctl.hide,.ctl .hide{display:none}
.ctl button{display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:16px;min-width:30px;height:28px;padding:0 10px;font:600 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif);cursor:pointer;
  background:var(--ac-tile-bg,rgba(127,127,127,.12));color:var(--primary-text-color)}.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button:disabled{opacity:.4;cursor:default}
.ctl .lvl{min-width:62px;text-align:center;font-size:13px;font-weight:600;color:var(--primary-text-color)}
.ctl .start{background:color-mix(in srgb,var(--ws-heat) 22%,transparent);color:var(--ws-heat)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--ws-alert)}

/* ---- illustration ---- */
.flames{opacity:0;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(.1);transition:opacity .6s,transform .8s}
.burning .flames,.ignition .flames,.overheat .flames{opacity:1;transform:scale(calc(.75 + var(--fs,1) * .25),var(--fs,1))}
.fl{transform-box:fill-box;transform-origin:50% 100%}
.burning .fl,.ignition .fl,.overheat .fl{animation:wsflick .55s ease-in-out infinite alternate}
.ignition .fl{animation-duration:.3s!important}
.fl.f2{animation-duration:.4s;animation-delay:-.15s}.fl.f3{animation-duration:.32s;animation-delay:-.22s}.fl.f4{animation-duration:.47s;animation-delay:-.3s}
@keyframes wsflick{0%{transform:scale(1,1)}100%{transform:scale(.9,.84) translate(1px,0)}}
.glow{opacity:0;transition:opacity .6s}
.burning .glow,.overheat .glow{opacity:calc(.4 + var(--fs,1) * .5);animation:wspulse 1.7s ease-in-out infinite alternate}
.ignition .glow{opacity:.35}
@keyframes wspulse{to{opacity:.45}}
.embersg{opacity:0}
.embers .embersg,.refill .embersg{animation:wsember 3.6s ease-in-out infinite alternate}
@keyframes wsember{0%{opacity:.9}100%{opacity:.3}}
.log{fill:url(#wslog)}
.burning .log,.ignition .log,.overheat .log,.embers .log,.refill .log{fill:url(#wslogh)}
.refill .log2{opacity:0}
.puff{opacity:0;transform-box:fill-box;transform-origin:center;filter:blur(1.2px)}
.burning .puff,.overheat .puff{animation:wsrise 3.6s ease-out infinite}
.ignition .puff{animation:wsrise 2.4s ease-out infinite;fill:#9aa1a8}
.embers .puff,.refill .puff{animation:wsrise 6s ease-out infinite}
.puff:nth-child(2){animation-delay:-1.2s!important}.puff:nth-child(3){animation-delay:-2.4s!important}
@keyframes wsrise{0%{opacity:0;transform:translate(0,6px) scale(.4)}25%{opacity:.5}100%{opacity:0;transform:translate(9px,-16px) scale(1.6)}}
.shim{fill:none;stroke:#ffb36b;stroke-width:1.3;stroke-linecap:round;opacity:0}
.burning .shim,.overheat .shim{animation:wsshim 2.6s ease-in-out infinite}
.shim:nth-child(2){animation-delay:-.9s!important}.shim:nth-child(3){animation-delay:-1.7s!important}.shim:nth-child(4){animation-delay:-.4s!important}
@keyframes wsshim{0%{opacity:0;transform:translateY(4px)}40%{opacity:.75}100%{opacity:0;transform:translateY(-8px)}}
.hot{opacity:0;transition:opacity .6s}
.overheat .hot{opacity:.55;animation:wsblink .9s ease-in-out infinite alternate}
@keyframes wsblink{to{opacity:.15}}
.door{transform-box:fill-box;transform-origin:0 50%;transition:transform .7s ease}
.dooropen .door{transform:scaleX(.32) skewY(-10deg)}
.wood{opacity:0}
.refill .wood{opacity:1;animation:wsblink 1s ease-in-out infinite alternate}
.noanim *{animation:none!important}
.noanim .fl{transform:none}
`;

  const SVG = (label) => `
<svg viewBox="0 0 200 210" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="wsbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c1f23"/><stop offset=".25" stop-color="#3a4047"/><stop offset=".6" stop-color="#2b3036"/><stop offset="1" stop-color="#16181b"/></linearGradient>
  <linearGradient id="wssteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b3036"/><stop offset=".35" stop-color="#5b636c"/><stop offset=".6" stop-color="#3b4249"/><stop offset="1" stop-color="#22262b"/></linearGradient>
  <linearGradient id="wstop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525b"/><stop offset="1" stop-color="#262a2f"/></linearGradient>
  <linearGradient id="wslog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5232"/><stop offset="1" stop-color="#4a2f1b"/></linearGradient>
  <linearGradient id="wslogh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2e16"/><stop offset=".7" stop-color="#2a150b"/><stop offset="1" stop-color="#ff6a1f"/></linearGradient>
  <linearGradient id="wso" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4d14"/><stop offset=".6" stop-color="#ff8f2e"/><stop offset="1" stop-color="#ffc061" stop-opacity=".9"/></linearGradient>
  <linearGradient id="wsm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9a24"/><stop offset=".7" stop-color="#ffd24a"/><stop offset="1" stop-color="#fff0a0"/></linearGradient>
  <linearGradient id="wsi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2b5"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
  <radialGradient id="wsgl" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ffb04a" stop-opacity=".95"/><stop offset=".55" stop-color="#ff6a1f" stop-opacity=".35"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="wsem" cx=".5" cy="1" r=".7"><stop offset="0" stop-color="#ff4a1a" stop-opacity=".95"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient>
  <radialGradient id="wshot" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ff3b1f" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b1f" stop-opacity="0"/></radialGradient>
  <clipPath id="wsglass"><rect x="66" y="74" width="68" height="70" rx="3"/></clipPath>
 </defs>
 <ellipse cx="100" cy="204" rx="62" ry="5" fill="#000" opacity=".18"/>
 <ellipse class="hot" cx="100" cy="112" rx="70" ry="80" fill="url(#wshot)"/>
 <!-- conduit de fumée et fumée -->
 <rect x="89" y="8" width="22" height="46" fill="url(#wssteel)"/>
 <rect x="86" y="26" width="28" height="5" rx="2" fill="url(#wssteel)"/>
 <ellipse cx="100" cy="8" rx="11" ry="3.2" fill="#15181b"/>
 <g fill="#c9ced4"><circle class="puff" cx="100" cy="5" r="4"/><circle class="puff" cx="97" cy="5" r="3.4"/><circle class="puff" cx="104" cy="5" r="3.7"/></g>
 <!-- air chaud sur les côtés -->
 <g><path class="shim" d="M42 96 q3 -4 0 -8 q-3 -4 0 -8"/><path class="shim" d="M36 120 q3 -4 0 -8 q-3 -4 0 -8"/><path class="shim" d="M160 96 q3 -4 0 -8 q-3 -4 0 -8"/><path class="shim" d="M166 120 q3 -4 0 -8 q-3 -4 0 -8"/></g>
 <!-- plaque du dessus et corps -->
 <rect x="44" y="50" width="112" height="10" rx="3" fill="url(#wstop)" stroke="#111417" stroke-width="1"/>
 <rect x="50" y="58" width="100" height="120" rx="6" fill="url(#wsbody)" stroke="#0e1013" stroke-width="1.2"/>
 <!-- foyer : intérieur, bûches, flammes -->
 <rect x="62" y="70" width="76" height="78" rx="4" fill="#15181b" stroke="#454c54" stroke-width="1.2"/>
 <rect x="66" y="74" width="68" height="70" rx="3" fill="#0b0d10"/>
 <g clip-path="url(#wsglass)">
  <rect class="glow" x="66" y="74" width="68" height="70" fill="url(#wsgl)"/>
  <rect class="embersg" x="66" y="112" width="68" height="32" fill="url(#wsem)"/>
  <path d="M66 132 L134 132 L134 144 L66 144Z" fill="#1d1410"/>
  <rect class="log" x="72" y="128" width="46" height="8" rx="4" transform="rotate(-8 95 132)"/>
  <rect class="log log2" x="84" y="129" width="44" height="8" rx="4" transform="rotate(9 106 133)"/>
  <ellipse cx="72.5" cy="134" rx="3" ry="4" fill="#a77a4c"/>
  <g class="flames" id="wsflames">
   <path class="fl f1" d="M80 136 C69 136 70 124 75 119 C75 124 78 123 80 108 C84 122 87 124 87 119 C92 126 92 136 80 136Z" fill="url(#wso)"/>
   <path class="fl f2" d="M99 136 C86 136 87 120 94 113 C94 120 97 118 99 98 C103 118 106 120 106 114 C113 122 113 136 99 136Z" fill="url(#wso)"/>
   <path class="fl f3" d="M118 136 C108 136 109 125 113 120 C113 124 116 123 118 110 C121 123 123 124 123 120 C128 126 128 136 118 136Z" fill="url(#wso)"/>
   <path class="fl f3" d="M99 136 C92 136 93 128 96 125 C96 128 98 127 99 116 C101 127 103 128 103 125 C106 129 106 136 99 136Z" fill="url(#wsm)"/>
   <path class="fl f2" d="M82 136 C77 136 78 130 80 128 C80 130 81 129 82 122 C84 129 85 130 85 128 C87 131 87 136 82 136Z" fill="url(#wsm)"/>
   <path class="fl f4" d="M99 136 C96 136 96 132 97.5 130 C97.5 132 98.5 131 99 126 C100 131 101 132 101 130 C102.5 132 102.5 136 99 136Z" fill="url(#wsi)"/>
  </g>
 </g>
 <!-- porte vitrée (s'entrouvre quand la porte est ouverte) -->
 <g class="door">
  <rect x="62" y="70" width="76" height="78" rx="4" fill="none" stroke="#5a626b" stroke-width="3"/>
  <path d="M66 74 L92 74 L66 104Z" fill="#fff" opacity=".08"/>
  <rect x="133" y="98" width="4" height="20" rx="2" fill="#8a929b"/>
 </g>
 <!-- registre d'air et bas du poêle -->
 <rect x="64" y="156" width="72" height="12" rx="2.5" fill="#23272c" stroke="#3b4249" stroke-width=".8"/>
 <g stroke="#0d0f12" stroke-width="2" stroke-linecap="round"><path d="M70 162 H92 M108 162 H130"/></g>
 <rect x="94" y="159.5" width="12" height="5" rx="2" fill="#6b737c"/>
 <!-- socle -->
 <rect x="62" y="178" width="76" height="6" rx="2" fill="#1f2327"/>
 <path d="M66 184 H134 L130 200 H70Z" fill="#2a2e33" stroke="#15181b" stroke-width="1"/>
 <!-- bûche à recharger -->
 <g class="wood" transform="translate(154 150)"><rect x="-1" y="0" width="30" height="9" rx="4.5" fill="#8a5a33"/><ellipse cx="0" cy="4.5" rx="3.6" ry="4.5" fill="#c9965f"/><circle cx="0" cy="4.5" r="1.6" fill="#8a5a33"/></g>
</svg>`;

  const TILES = [
    ['stove_temp', 'mdi:thermometer-high', 'show_stove_temp', 'entity_stove_temp'],
    ['room', 'mdi:home-thermometer-outline', 'show_room', 'entity_room_temp'],
    ['burn', 'mdi:fire', 'show_burn_level', 'entity_burn_level'],
    ['phase', 'mdi:state-machine', 'show_phase', 'entity_stove_phase'],
    ['night', 'mdi:weather-night', 'show_night', 'entity_night_setback'],
  ];
  const STATES = ['off', 'ignition', 'burning', 'embers', 'refill', 'overheat'];
  // phases HWAM (standby, ignition, start, burn, glow…) et termes courants dans plusieurs langues → état de la carte
  const PHASE_RE = [
    ['overheat', /overheat|surchauf|[üu]berhitz|oververhit|sobrecalent|sobreaquec|alarm|fault|error|erreur|st[öo]rung|storing/],
    ['refill', /refill|recharg|nachleg|bijvull|navul|reposi|add.?wood/],
    ['embers', /glow|ember|braise|glut|gloed|smoulder|smold|brasa|brace/],
    ['ignition', /ignit|start|allum|z[üu]nd|aansteek|ontsteek|ontsteking|encend|acend|light/],
    ['burning', /burn|combust|brenn|brand|feu|fire|fuego|fogo|heat|chauff|heiz|verbrand/],
    ['off', /standby|stand.?by|off|idle|stop|aus|arr[êe]t|uit|apagad|desligad|ready|bereit|klaar|cold|froid/],
  ];

  class ApplianceWoodStoveCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_stove_phase: 'sensor:phase', entity_stove_temp: 'sensor:combustion_chamber_temperature|wood_combustion_temperature;hase_iq.sensor@temperature', entity_burn_level: 'sensor:performance',
        entity_stove_door: 'binary_sensor@door',
      };
    }
    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const stove = /stove|hwam|kachel|po[eê]le|ofen|wood|haard|estufa|salamandra|stufa/i;
      const f = (dom, re, not) => ids.find((i) => i.startsWith(dom + '.') && stove.test(i) && re.test(i) && !(not && not.test(i))) || '';
      const o = {
        entity_stove_phase: f('sensor', /phase|fase|status|state|etat|zustand/),
        entity_stove_temp: f('sensor', /stove_temp|firebox|foyer|_temp/, /room|kamer|raum|piece|pièce/),
        entity_room_temp: f('sensor', /room|kamer|raum|piece|pièce/),
        entity_burn_level: f('number', /burn|level|niveau|stufe|brand/),
        entity_refill_needed: f('binary_sensor', /refill|bijvul|navul|nachleg|recharg/),
        entity_stove_door: f('binary_sensor', /door|deur|t[üu]r|porte/),
        entity_overheating: f('binary_sensor', /overheat|oververhit|[üu]berhitz|surchauf/),
        entity_night_setback: f('sensor', /night|nacht|nuit/) || f('binary_sensor', /night|nacht|nuit/) || f('switch', /night|nacht|nuit/),
        entity_start_button: f('button', /start|ignit|aansteek|allum|z[üu]nd/),
      };
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), show_status: true, show_controls: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { return window.applianceNum(this._st(id)); }
    _on(id) { const s = this._st(id); return this._ok(s) && ON.test(String(s.state).trim()); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // texte lisible d'un état brut : « night_setback » → « Night setback »
    _human(v) { const s = String(v ?? '').replace(/_/g, ' ').trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : '--'; }

    // phase brute → état de la carte : phase_map (exact, insensible à la casse) puis reconnaissance automatique
    _phase() {
      const s = this._st(this._c.entity_stove_phase);
      if (!this._ok(s)) return { raw: '', st: null };
      const raw = String(s.state).trim(), low = raw.toLowerCase(), map = this._c.phase_map;
      if (map && typeof map === 'object') {
        const hit = Object.entries(map).find(([k]) => String(k).toLowerCase() === low);
        if (hit && STATES.includes(String(hit[1]))) return { raw, st: String(hit[1]) };
      }
      const m = PHASE_RE.find(([, re]) => re.test(low));
      return { raw, st: m ? m[0] : null };
    }
    // niveau de combustion : valeur, min, max (attributs min / max de l'entité number, sinon 0-5 comme HWAM)
    _level() {
      const c = this._c, s = this._st(c.entity_burn_level), v = this._num(c.entity_burn_level), a = (s && s.attributes) || {};
      const min = Number(c.burn_min ?? a.min ?? 0), max = Number(c.burn_max ?? a.max ?? 5), step = Number(a.step ?? 1) || 1;
      return { v, min: isFinite(min) ? min : 0, max: isFinite(max) && max > min ? max : (min + 5), step };
    }

    _compute() {
      const c = this._c, tc = window.applianceTemp(this._hass, c);
      const temp = tc.conv(this._num(c.entity_stove_temp), this._st(c.entity_stove_temp));
      const room = tc.conv(this._num(c.entity_room_temp), this._st(c.entity_room_temp));
      // seuils du foyer (sans phase) : flammes au-dessus de burning_temp (120 °C), braises au-dessus de embers_temp (50 °C)
      const act = Number(c.burning_temp ?? tc.c(120)), cool = Number(c.embers_temp ?? tc.c(50));
      const over = c.overheat_temp !== '' && c.overheat_temp != null && isFinite(Number(c.overheat_temp)) ? Number(c.overheat_temp) : Infinity;
      const ph = this._phase(), lvl = this._level();
      const known = [c.entity_stove_phase, c.entity_stove_temp, c.entity_burn_level].some((i) => this._ok(this._st(i)));
      let st = ph.st;
      if (!st) st = !isNaN(temp) ? (temp >= act ? 'burning' : temp >= cool ? 'embers' : 'off') : (known ? 'off' : 'unavailable');
      // capteurs binaires prioritaires : surchauffe, puis recharge (seulement si le poêle est en route)
      if (this._on(c.entity_overheating) || temp > over) st = 'overheat';
      else if (this._on(c.entity_refill_needed) && st !== 'off' && st !== 'unavailable') st = 'refill';
      const door = this._on(c.entity_stove_door);
      // taille des flammes 0,35 → 1 : niveau de combustion, sinon température du foyer (100 → 500 °C)
      let fs = 1;
      if (!isNaN(lvl.v)) fs = .35 + .65 * Math.max(0, Math.min(1, (lvl.v - lvl.min) / (lvl.max - lvl.min)));
      else if (!isNaN(temp)) fs = .35 + .65 * Math.max(0, Math.min(1, (tc.toC(temp) - 100) / 400));
      if (st === 'ignition') fs = Math.min(fs, .5);
      return { st, temp, room, tc, ph, lvl, door, fs, over };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
        <div class="head"><div class="title" id="wstitle">${esc(c.name || this._t('name'))}</div><div class="badge" id="wsbadge"></div></div>
        ${SVG(c.name || this._t('name'))}
        <div class="alert" id="wsalert"></div>
        <div class="ctl" id="wsctl">
          <button type="button" id="wsdn" aria-label="−"><ha-icon icon="mdi:minus"></ha-icon></button>
          <div class="lvl" id="wslvl"></div>
          <button type="button" id="wsup" aria-label="+"><ha-icon icon="mdi:plus"></ha-icon></button>
          <button type="button" class="start" id="wsstart"><ha-icon icon="mdi:fire"></ha-icon><span></span></button>
        </div>
        <div class="tiles" id="wstiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity_stove_phase || c.entity_stove_temp || c.entity_burn_level); });
      root.getElementById('wsdn').addEventListener('click', () => this._step(-1));
      root.getElementById('wsup').addEventListener('click', () => this._step(1));
      root.getElementById('wsstart').addEventListener('click', () => this._start());
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const row = TILES.find(([k]) => k === el.dataset.k), id = row && this._c[row[3]];
        if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // niveau de combustion − / + : number.set_value (ou input_number), borné par min / max
    _step(d) {
      const c = this._c, id = c.entity_burn_level, l = this._level();
      if (!id || isNaN(l.v)) return;
      const v = Math.max(l.min, Math.min(l.max, l.v + d * l.step));
      if (v === l.v) return;
      const dom = id.split('.')[0];
      this._hass.callService(dom === 'input_number' ? 'input_number' : 'number', 'set_value', { entity_id: id, value: v });
    }
    // allumage : bouton (button / input_button) ou script, avec confirmation
    _start() {
      const c = this._c, id = c.entity_start_button;
      if (!id) return;
      window.applianceConfirm(this, { action: 'toggle', confirmation: c.start_confirmation === false ? false : { text: this._t('start_confirm') } }, () => {
        const dom = id.split('.')[0];
        if (dom === 'script') this._hass.callService('script', 'turn_on', { entity_id: id });
        else this._hass.callService(dom === 'input_button' ? 'input_button' : 'button', 'press', { entity_id: id });
      });
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, card = this._card, r = this._root;
      const { st, temp, room, tc, ph, lvl, door, fs } = this._compute();
      card.className = `${st}${door ? ' dooropen' : ''}${c.animations === false ? ' noanim' : ''}`;
      card.style.setProperty('--fs', fs.toFixed(2));

      r.getElementById('wstitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('wsbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      // alertes : surchauffe, recharge, porte ouverte
      const al = [];
      if (st === 'overheat') al.push(this._t('overheat_alert') + (!isNaN(temp) ? ` (${this._fmt(temp, 0)} ${tc.unit})` : ''));
      if (st === 'refill') al.push(this._t('refill_alert'));
      if (door) al.push(this._t('door_open'));
      const ae = r.getElementById('wsalert'); ae.textContent = al.join(' · '); ae.classList.toggle('on', al.length > 0);

      // boutons : niveau − / + (entité number) et allumage (quand le poêle est éteint)
      const hasLvl = !!c.entity_burn_level && !isNaN(lvl.v), sbs = this._st(c.entity_start_button), hasStart = !!sbs && sbs.state !== 'unavailable'; // un bouton jamais pressé vaut « unknown »
      const ctl = r.getElementById('wsctl');
      ctl.classList.toggle('hide', c.show_controls === false || (!hasLvl && !hasStart));
      ['wsdn', 'wslvl', 'wsup'].forEach((id) => r.getElementById(id).classList.toggle('hide', !hasLvl));
      r.getElementById('wslvl').textContent = hasLvl ? `${this._l('burn')} ${this._fmt(lvl.v, 1)}` : '';
      r.getElementById('wsdn').disabled = !hasLvl || lvl.v <= lvl.min;
      r.getElementById('wsup').disabled = !hasLvl || lvl.v >= lvl.max;
      const sb = r.getElementById('wsstart');
      sb.classList.toggle('hide', !hasStart || !(st === 'off' || st === 'unavailable'));
      sb.querySelector('span').textContent = this._t('start');

      // tuiles
      const ns = this._st(c.entity_night_setback);
      const nightV = !ns ? '--' : ON.test(String(ns.state)) ? this._t('on') : /^(off|false|0|no|inactive)$/i.test(String(ns.state)) ? this._t('off_v') : this._human(ns.state);
      const V = {
        stove_temp: [c.entity_stove_temp, this._fmt(temp, 0), tc.unit],
        room: [c.entity_room_temp, this._fmt(room, 1), tc.unit],
        burn: [c.entity_burn_level, this._fmt(lvl.v, 1), isNaN(lvl.v) ? '' : `/ ${this._fmt(lvl.max, 0)}`],
        phase: [c.entity_stove_phase, ph.raw ? this._human(ph.raw) : '--', ''],
        night: [c.entity_night_setback, nightV, ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [ent, val, unit] = V[k];
        el.classList.toggle('hide', !ent || c[opt] === false);
        el.classList.toggle('bad', k === 'stove_temp' && st === 'overheat');
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceWoodStoveCard);

  /* ---- éditeur visuel ---- */
  class ApplianceWoodStoveCardEditor extends HTMLElement {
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
      const num = (name, min, max, step) => ({ name, selector: { number: { min, max, step, mode: 'box' } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_stove_phase', ['sensor', 'select', 'input_select', 'climate']),
        ent('entity_stove_temp', 'sensor'), ent('entity_room_temp', ['sensor', 'climate']),
        ent('entity_burn_level', ['number', 'input_number', 'sensor']),
        ent('entity_refill_needed', ['binary_sensor', 'sensor', 'input_boolean']), ent('entity_stove_door', ['binary_sensor', 'sensor']),
        ent('entity_overheating', ['binary_sensor', 'sensor']), ent('entity_night_setback', ['sensor', 'binary_sensor', 'switch', 'input_boolean']),
        ent('entity_start_button', ['button', 'input_button', 'script']),
        { type: 'grid', name: '', schema: [num('burning_temp', 0, 1000, 1), num('embers_temp', 0, 1000, 1), num('overheat_temp', 0, 1500, 1)] },
        { name: 'phase_map', selector: { object: {} } },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_controls'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceWoodStoveCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Poêle à bois sur pied animé (sans circuit d\'eau) : flammes selon le niveau, braises, recharge, porte ouverte, surchauffe ; HWAM Smart Control.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wood-stove.md',
  });
})();
