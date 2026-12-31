/* Carte « Détecteur de fuite d'eau » — custom:appliance-leak-detector-card
 * Palet détecteur posé au sol sous un tuyau. Fuite : la flaque s'étend, des ondulations, des gouttes tombent du raccord,
 * la LED passe au rouge. entity_leak accepte une sonde ou une liste de sondes : l'alerte nomme celles qui sont mouillées.
 * Facultatifs : vanne d'arrêt (bouton Fermer / Ouvrir, gouttes arrêtées vanne fermée), sirène (bouton Couper la sirène),
 * batterie (une ou plusieurs, la plus basse est affichée), température (alerte gel sous freeze_temp), humidité.
 */
(() => {
  const TAG = 'appliance-leak-detector-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Leak detector","dry":"Dry","leak":"Leak!","leak_valve_closed":"Leak, valve closed","freeze":"Freezing risk","low_battery":"Low battery","unavailable":"Unavailable","offline":"Offline","offline_for":"Offline for {t}","leak_at":"Water detected at {t}","leak_where":"Leak: {names}","water_off":"water supply shut off","freeze_alert":"Freezing risk: protect the pipes","open_valve":"Open valve","close_valve":"Close valve","silence":"Silence siren","since":"Last change","leak_tile":"Leak","probes":"Probes","battery":"Battery","battery_min":"Lowest battery","temperature":"Temperature","humidity":"Humidity","low":"Low","ok":"OK"},"cs":{"name":"Detektor úniku vody","dry":"Sucho","leak":"Únik!","leak_valve_closed":"Únik, ventil zavřen","freeze":"Riziko zamrznutí","low_battery":"Slabá baterie","unavailable":"Nedostupné","offline":"Offline","offline_for":"Offline: {t}","leak_at":"Voda zjištěna v {t}","leak_where":"Únik: {names}","water_off":"přívod vody uzavřen","freeze_alert":"Riziko zamrznutí: chraňte potrubí","open_valve":"Otevřít ventil","close_valve":"Zavřít ventil","silence":"Ztišit sirénu","since":"Poslední změna","leak_tile":"Únik","probes":"Sondy","battery":"Baterie","battery_min":"Nejslabší baterie","temperature":"Teplota","humidity":"Vlhkost","low":"Slabá","ok":"OK"},"da":{"name":"Lækagesensor","dry":"Tør","leak":"Lækage!","leak_valve_closed":"Lækage, ventil lukket","freeze":"Frostrisiko","low_battery":"Lavt batteri","unavailable":"Utilgængelig","offline":"Offline","offline_for":"Offline i {t}","leak_at":"Vand registreret kl. {t}","leak_where":"Lækage: {names}","water_off":"vandforsyningen er lukket","freeze_alert":"Frostrisiko: beskyt rørene","open_valve":"Åbn ventil","close_valve":"Luk ventil","silence":"Slå sirene fra","since":"Seneste ændring","leak_tile":"Lækage","probes":"Sonder","battery":"Batteri","battery_min":"Laveste batteri","temperature":"Temperatur","humidity":"Luftfugtighed","low":"Lav","ok":"OK"},"de":{"name":"Wassermelder","dry":"Trocken","leak":"Leck!","leak_valve_closed":"Leck, Ventil zu","freeze":"Frostgefahr","low_battery":"Batterie schwach","unavailable":"Nicht verfügbar","offline":"Offline","offline_for":"{t} offline","leak_at":"Wasser erkannt um {t}","leak_where":"Leck: {names}","water_off":"Wasserzufuhr abgesperrt","freeze_alert":"Frostgefahr: Leitungen schützen","open_valve":"Ventil öffnen","close_valve":"Ventil schließen","silence":"Sirene stumm","since":"Letzte Änderung","leak_tile":"Leck","probes":"Sonden","battery":"Batterie","battery_min":"Niedrigste Batterie","temperature":"Temperatur","humidity":"Luftfeuchtigkeit","low":"Schwach","ok":"OK"},"es":{"name":"Detector de fugas","dry":"Seco","leak":"¡Fuga!","leak_valve_closed":"Fuga, válvula cerrada","freeze":"Riesgo de helada","low_battery":"Batería baja","unavailable":"No disponible","offline":"Sin conexión","offline_for":"Sin conexión desde hace {t}","leak_at":"Agua detectada a las {t}","leak_where":"Fuga: {names}","water_off":"suministro de agua cortado","freeze_alert":"Riesgo de helada: protege las tuberías","open_valve":"Abrir válvula","close_valve":"Cerrar válvula","silence":"Silenciar sirena","since":"Último cambio","leak_tile":"Fuga","probes":"Sondas","battery":"Batería","battery_min":"Batería más baja","temperature":"Temperatura","humidity":"Humedad","low":"Baja","ok":"OK"},"fr":{"name":"Détecteur de fuite","dry":"Sec","leak":"Fuite !","leak_valve_closed":"Fuite, vanne fermée","freeze":"Risque de gel","low_battery":"Pile faible","unavailable":"Indisponible","offline":"Hors ligne","offline_for":"Hors ligne depuis {t}","leak_at":"Eau détectée à {t}","leak_where":"Fuite : {names}","water_off":"arrivée d'eau coupée","freeze_alert":"Risque de gel : protégez les tuyaux","open_valve":"Ouvrir la vanne","close_valve":"Fermer la vanne","silence":"Couper la sirène","since":"Dernier changement","leak_tile":"Fuite","probes":"Sondes","battery":"Batterie","battery_min":"Batterie la plus basse","temperature":"Température","humidity":"Humidité","low":"Faible","ok":"OK"},"hu":{"name":"Szivárgásérzékelő","dry":"Száraz","leak":"Szivárgás!","leak_valve_closed":"Szivárgás, szelep zárva","freeze":"Fagyveszély","low_battery":"Alacsony akkuszint","unavailable":"Nem elérhető","offline":"Offline","offline_for":"Offline: {t}","leak_at":"Víz észlelve: {t}","leak_where":"Szivárgás: {names}","water_off":"vízellátás elzárva","freeze_alert":"Fagyveszély: védd a csöveket","open_valve":"Szelep nyitása","close_valve":"Szelep zárása","silence":"Sziréna némítása","since":"Utolsó változás","leak_tile":"Szivárgás","probes":"Szondák","battery":"Akkumulátor","battery_min":"Legalacsonyabb akku","temperature":"Hőmérséklet","humidity":"Páratartalom","low":"Alacsony","ok":"OK"},"it":{"name":"Rilevatore di perdite","dry":"Asciutto","leak":"Perdita!","leak_valve_closed":"Perdita, valvola chiusa","freeze":"Rischio gelo","low_battery":"Batteria scarica","unavailable":"Non disponibile","offline":"Offline","offline_for":"Offline da {t}","leak_at":"Acqua rilevata alle {t}","leak_where":"Perdita: {names}","water_off":"acqua chiusa","freeze_alert":"Rischio gelo: proteggere i tubi","open_valve":"Apri valvola","close_valve":"Chiudi valvola","silence":"Silenzia sirena","since":"Ultima modifica","leak_tile":"Perdita","probes":"Sonde","battery":"Batteria","battery_min":"Batteria più bassa","temperature":"Temperatura","humidity":"Umidità","low":"Scarica","ok":"OK"},"nb":{"name":"Lekkasjesensor","dry":"Tørr","leak":"Lekkasje!","leak_valve_closed":"Lekkasje, ventil stengt","freeze":"Frostfare","low_battery":"Lavt batteri","unavailable":"Utilgjengelig","offline":"Frakoblet","offline_for":"Frakoblet i {t}","leak_at":"Vann oppdaget kl. {t}","leak_where":"Lekkasje: {names}","water_off":"vanntilførsel stengt","freeze_alert":"Frostfare: beskytt rørene","open_valve":"Åpne ventil","close_valve":"Steng ventil","silence":"Demp sirenen","since":"Siste endring","leak_tile":"Lekkasje","probes":"Sensorer","battery":"Batteri","battery_min":"Laveste batteri","temperature":"Temperatur","humidity":"Luftfuktighet","low":"Lavt","ok":"OK"},"nl":{"name":"Lekdetector","dry":"Droog","leak":"Lek!","leak_valve_closed":"Lek, kraan dicht","freeze":"Vorstgevaar","low_battery":"Batterij bijna leeg","unavailable":"Niet beschikbaar","offline":"Offline","offline_for":"Al {t} offline","leak_at":"Water gedetecteerd om {t}","leak_where":"Lek: {names}","water_off":"watertoevoer afgesloten","freeze_alert":"Vorstgevaar: bescherm de leidingen","open_valve":"Kraan openen","close_valve":"Kraan sluiten","silence":"Sirene dempen","since":"Laatste wijziging","leak_tile":"Lek","probes":"Sensoren","battery":"Batterij","battery_min":"Laagste batterij","temperature":"Temperatuur","humidity":"Luchtvochtigheid","low":"Laag","ok":"OK"},"pl":{"name":"Czujnik wycieku","dry":"Sucho","leak":"Wyciek!","leak_valve_closed":"Wyciek, zawór zamknięty","freeze":"Ryzyko zamarznięcia","low_battery":"Niski poziom baterii","unavailable":"Niedostępny","offline":"Offline","offline_for":"Offline: {t}","leak_at":"Woda wykryta o {t}","leak_where":"Wyciek: {names}","water_off":"dopływ wody odcięty","freeze_alert":"Ryzyko zamarznięcia: zabezpiecz rury","open_valve":"Otwórz zawór","close_valve":"Zamknij zawór","silence":"Wycisz syrenę","since":"Ostatnia zmiana","leak_tile":"Wyciek","probes":"Sondy","battery":"Bateria","battery_min":"Najniższa bateria","temperature":"Temperatura","humidity":"Wilgotność","low":"Niski","ok":"OK"},"pt-BR":{"name":"Detector de vazamentos","dry":"Seco","leak":"Vazamento!","leak_valve_closed":"Vazamento, válvula fechada","freeze":"Risco de congelamento","low_battery":"Bateria fraca","unavailable":"Indisponível","offline":"Off-line","offline_for":"Off-line há {t}","leak_at":"Água detectada às {t}","leak_where":"Vazamento: {names}","water_off":"abastecimento de água cortado","freeze_alert":"Risco de congelamento: proteja os tubos","open_valve":"Abrir válvula","close_valve":"Fechar válvula","silence":"Silenciar sirene","since":"Última alteração","leak_tile":"Vazamento","probes":"Sondas","battery":"Bateria","battery_min":"Bateria mais fraca","temperature":"Temperatura","humidity":"Umidade","low":"Baixo","ok":"OK"},"pt-PT":{"name":"Detetor de fugas","dry":"Seco","leak":"Fuga!","leak_valve_closed":"Fuga, válvula fechada","freeze":"Risco de congelação","low_battery":"Bateria fraca","unavailable":"Indisponível","offline":"Offline","offline_for":"Offline há {t}","leak_at":"Água detetada às {t}","leak_where":"Fuga: {names}","water_off":"abastecimento de água cortado","freeze_alert":"Risco de congelação: proteja os tubos","open_valve":"Abrir válvula","close_valve":"Fechar válvula","silence":"Silenciar sirene","since":"Última alteração","leak_tile":"Fuga","probes":"Sondas","battery":"Bateria","battery_min":"Bateria mais fraca","temperature":"Temperatura","humidity":"Humidade","low":"Baixo","ok":"OK"},"ro":{"name":"Detector de scurgeri","dry":"Uscat","leak":"Scurgere!","leak_valve_closed":"Scurgere, robinet închis","freeze":"Risc de îngheț","low_battery":"Baterie slabă","unavailable":"Indisponibil","offline":"Offline","offline_for":"Offline de {t}","leak_at":"Apă detectată la {t}","leak_where":"Scurgere: {names}","water_off":"alimentarea cu apă oprită","freeze_alert":"Risc de îngheț: protejați țevile","open_valve":"Deschide robinetul","close_valve":"Închide robinetul","silence":"Oprește sirena","since":"Ultima modificare","leak_tile":"Scurgere","probes":"Sonde","battery":"Baterie","battery_min":"Cea mai slabă baterie","temperature":"Temperatură","humidity":"Umiditate","low":"Slabă","ok":"OK"},"ru":{"name":"Датчик протечки","dry":"Сухо","leak":"Протечка!","leak_valve_closed":"Протечка, кран закрыт","freeze":"Риск замерзания","low_battery":"Батарея разряжена","unavailable":"Недоступно","offline":"Нет связи","offline_for":"Нет связи: {t}","leak_at":"Вода обнаружена в {t}","leak_where":"Протечка: {names}","water_off":"подача воды перекрыта","freeze_alert":"Риск замерзания: защитите трубы","open_valve":"Открыть кран","close_valve":"Закрыть кран","silence":"Выключить сирену","since":"Последнее изменение","leak_tile":"Протечка","probes":"Датчики","battery":"Батарея","battery_min":"Минимальная батарея","temperature":"Температура","humidity":"Влажность","low":"Низкий","ok":"Норма"},"sr":{"name":"Детектор цурења","dry":"Суво","leak":"Цурење!","leak_valve_closed":"Цурење, вентил затворен","freeze":"Ризик од смрзавања","low_battery":"Слаба батерија","unavailable":"Недоступно","offline":"Ван мреже","offline_for":"Ван мреже већ {t}","leak_at":"Вода откривена у {t}","leak_where":"Цурење: {names}","water_off":"довод воде затворен","freeze_alert":"Ризик од смрзавања: заштитите цеви","open_valve":"Отвори вентил","close_valve":"Затвори вентил","silence":"Утишај сирену","since":"Последња промена","leak_tile":"Цурење","probes":"Сонде","battery":"Батерија","battery_min":"Најслабија батерија","temperature":"Температура","humidity":"Влажност","low":"Слабо","ok":"OK"},"sr-Latn":{"name":"Detektor curenja","dry":"Suvo","leak":"Curenje!","leak_valve_closed":"Curenje, ventil zatvoren","freeze":"Rizik od smrzavanja","low_battery":"Slaba baterija","unavailable":"Nedostupno","offline":"Van mreže","offline_for":"Van mreže već {t}","leak_at":"Voda otkrivena u {t}","leak_where":"Curenje: {names}","water_off":"dovod vode zatvoren","freeze_alert":"Rizik od smrzavanja: zaštitite cevi","open_valve":"Otvori ventil","close_valve":"Zatvori ventil","silence":"Utišaj sirenu","since":"Poslednja promena","leak_tile":"Curenje","probes":"Sonde","battery":"Baterija","battery_min":"Najslabija baterija","temperature":"Temperatura","humidity":"Vlažnost","low":"Slabo","ok":"OK"},"sv":{"name":"Läckagedetektor","dry":"Torrt","leak":"Läckage!","leak_valve_closed":"Läckage, ventilen stängd","freeze":"Risk för frost","low_battery":"Lågt batteri","unavailable":"Otillgänglig","offline":"Offline","offline_for":"Offline i {t}","leak_at":"Vatten upptäckt kl. {t}","leak_where":"Läckage: {names}","water_off":"vattentillförseln avstängd","freeze_alert":"Risk för frost: skydda rören","open_valve":"Öppna ventilen","close_valve":"Stäng ventilen","silence":"Tysta sirenen","since":"Senaste ändring","leak_tile":"Läckage","probes":"Givare","battery":"Batteri","battery_min":"Lägsta batteri","temperature":"Temperatur","humidity":"Luftfuktighet","low":"Låg","ok":"OK"},"tr":{"name":"Su kaçak dedektörü","dry":"Kuru","leak":"Kaçak!","leak_valve_closed":"Kaçak, vana kapalı","freeze":"Donma riski","low_battery":"Düşük pil","unavailable":"Kullanılamıyor","offline":"Çevrimdışı","offline_for":"{t} süredir çevrimdışı","leak_at":"{t} saatinde su algılandı","leak_where":"Kaçak: {names}","water_off":"su vanası kapatıldı","freeze_alert":"Donma riski: boruları koruyun","open_valve":"Vanayı aç","close_valve":"Vanayı kapat","silence":"Sireni sustur","since":"Son değişiklik","leak_tile":"Kaçak","probes":"Problar","battery":"Pil","battery_min":"En düşük pil","temperature":"Sıcaklık","humidity":"Nem","low":"Düşük","ok":"Tamam"},"uk":{"name":"Датчик протікання","dry":"Сухо","leak":"Протікання!","leak_valve_closed":"Протікання, кран зачинено","freeze":"Ризик замерзання","low_battery":"Низький заряд","unavailable":"Недоступно","offline":"Немає зв’язку","offline_for":"Немає зв’язку: {t}","leak_at":"Воду виявлено о {t}","leak_where":"Протікання: {names}","water_off":"подачу води перекрито","freeze_alert":"Ризик замерзання: захистіть труби","open_valve":"Відкрити кран","close_valve":"Закрити кран","silence":"Вимкнути сирену","since":"Остання зміна","leak_tile":"Протікання","probes":"Датчики","battery":"Батарея","battery_min":"Найнижчий заряд","temperature":"Температура","humidity":"Вологість","low":"Низький","ok":"ОК"}};

  // états reconnus : on / off des binary_sensor, et textes des capteurs (toutes langues des traductions)
  const WET_RE = /^(on|true|yes|1|wet|leak|leaking|detected|water|alarm|triggered)$/i;
  const DRY_RE = /^(off|false|no|0|dry|ok|normal|clear|idle|none|not_detected|no_leak)$/i;
  const WET_WORDS = ['wet', 'leak', 'water', 'mouillé', 'mouille', 'fuite', 'eau', 'nass', 'wasser', 'leck', 'bagnato', 'perdita', 'acqua', 'våt', 'lekk', 'vann', 'nat', 'lek', 'ud', 'scurgere', 'apă', 'мокро', 'протечка', 'вода', 'curenje', 'цурење', 'mokro'];
  const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);

  // card-helpers périmé (cache du navigateur) : la carte s'affiche sans le bandeau « hors ligne » au lieu de planter (#990)
  const isOffline = (hass, id) => !!window.applianceIsOffline && window.applianceIsOffline(hass, id);

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--lk-ok:var(--appliance-ok-color,#43a047);--lk-alert:var(--appliance-alert-color,#db4437);
  --lk-warn:var(--appliance-warn-color,#ffa000);--lk-cold:var(--appliance-cold-color,#2b9af9);transition:box-shadow .5s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.dry .badge{background:color-mix(in srgb,var(--lk-ok) 20%,transparent);color:var(--lk-ok)}
.leak .badge{background:color-mix(in srgb,var(--lk-alert) 22%,transparent);color:var(--lk-alert)}
.freeze .badge{background:color-mix(in srgb,var(--lk-cold) 22%,transparent);color:var(--lk-cold)}
.low_battery .badge{background:color-mix(in srgb,var(--lk-warn) 22%,transparent);color:var(--lk-warn)}
ha-card.leak{box-shadow:0 0 0 1px color-mix(in srgb,var(--lk-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--lk-alert) 30%,transparent)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--lk-alert);font-weight:500;text-align:center}
.alert.on{display:block}.freeze .alert{color:var(--lk-cold)}
svg{display:block;width:100%;max-width:calc(220px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{display:flex;align-items:center;gap:4px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.red{background:color-mix(in srgb,var(--lk-alert) 25%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--lk-alert)}.tile.warn .v{color:var(--lk-warn)}.tile.cold .v{color:var(--lk-cold)}
/* ---- illustration ---- */
.lk-water{transform-box:fill-box;transform-origin:50% 50%;transform:scale(0);transition:transform 1.2s cubic-bezier(.2,.9,.3,1)}
.leak .lk-water{transform:scale(1)}
.lk-ripple{fill:none;stroke:#bfe3ff;stroke-width:1.2;opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.leak .lk-ripple{animation:lkrip 2s ease-out infinite}.leak .lk-ripple.r2{animation-delay:1s}
.lk-drop{opacity:0}
.leak .lk-drop{animation:lkdrop 1.4s ease-in infinite}.leak .lk-drop.d2{animation-delay:.7s}
.valve_closed .lk-drop{animation:none;opacity:0}
.lk-led{fill:#2e7d32}
.lk-warn{opacity:0}.leak .lk-warn{opacity:1;animation:lkfast 1s infinite}
.dry .lk-led{animation:lkbeat 6s infinite}
.leak .lk-led{fill:#ff1744;animation:lkfast .5s infinite}
.low_battery .lk-led{fill:#ffa000;animation:lkbeat 3s infinite}
.freeze .lk-led{fill:#4fc3f7;animation:lkbeat 3s infinite}
.unavailable .lk-led{fill:#444}
.lk-wave{fill:none;stroke:#ff5252;stroke-width:2;opacity:0;transform-box:view-box;transform-origin:100px 112px}
.leak .lk-wave{animation:lkwave 1.2s ease-out infinite}.leak .lk-wave.w2{animation-delay:.6s}
.lk-valve{fill:#2b9af9;transition:transform .4s,fill .3s;transform-box:fill-box;transform-origin:50% 100%}
.valve_closed .lk-valve{fill:#db4437;transform:rotate(90deg)}
.lk-frost{opacity:0;transition:opacity .6s}.freeze .lk-frost{opacity:1}
.lk-bat{opacity:0}.low_battery .lk-bat{opacity:1;animation:lkfast 2s infinite}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important}
@keyframes lkbeat{0%,92%,100%{fill-opacity:.25}95%{fill-opacity:1}}
@keyframes lkfast{50%{opacity:.15}}
@keyframes lkwave{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
@keyframes lkrip{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(1.1)}}
@keyframes lkdrop{0%{opacity:0;transform:translateY(0)}10%{opacity:1}90%{opacity:1;transform:translateY(62px)}100%{opacity:0;transform:translateY(66px)}}
` + (window.applianceOfflineCss || '');

  // modèles photo (option model) : photos détourées (webp transparent) d'appareils Zigbee posés au sol, à la place du palet.
  // ikea = IKEA BADRING (E2202) : boîtier ajouré à plat ; sonoff = Sonoff SNZB-05P : base à deux plots dorés ; x, y, w, h = place dans le dessin (le bas de l'appareil est dans la flaque), led = position du voyant d'état
  const MODELS = {
    sonoff: { x: 62, y: 74, w: 76, h: 52, led: [131, 84], uri: window.__acImg("leak-detector",0) },
    ikea: { x: 74, y: 66, w: 48, h: 60, led: [118, 76], uri: window.__acImg("leak-detector",1) },
  };
  // palet détecteur et sondes (modèle par défaut)
  const PUCK = `    <ellipse cx="100" cy="124" rx="30" ry="7" fill="#000" opacity=".3"/>
    <path d="M72 112 Q72 124 100 124 Q128 124 128 112 Z" fill="#c4cbd3"/>
    <ellipse cx="100" cy="112" rx="28" ry="8" fill="url(#lkbody)"/>
    <circle class="lk-led" cx="112" cy="111" r="2.2"/>
    <path d="M90 110 q3 -5 6 0 q-3 3 -6 0 Z" fill="#5aa9e6"/>
    <rect x="82" y="123" width="3" height="3" fill="#c9973f"/><rect x="115" y="123" width="3" height="3" fill="#c9973f"/>`;
  // modèle photo : ombre, photo, voyant d'état (LED) et avertissement rouge qui clignote en cas de fuite
  const photo = (m) => `<ellipse cx="100" cy="${m.y + m.h - 2}" rx="${m.w * 0.5}" ry="5" fill="#000" opacity=".3"/>
    <image href="${m.uri}" x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" preserveAspectRatio="xMidYMid meet"/>
    <circle class="lk-led" cx="${m.led[0]}" cy="${m.led[1]}" r="3" stroke="#fff" stroke-width="1"/>
    <g class="lk-warn"><path d="M28 74 L46 104 H10 Z" fill="#ff1744" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M28 83 V94" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="99" r="1.8" fill="#fff"/></g>`;
  const SVG = (label, model) => `<svg viewBox="0 0 200 150" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}"><defs>
    <linearGradient id="lkpipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf1"/><stop offset=".5" stop-color="#b6bec6"/><stop offset="1" stop-color="#7f8891"/></linearGradient>
    <linearGradient id="lkbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient>
    <radialGradient id="lkwat" cx=".45" cy=".4"><stop offset="0" stop-color="#7cc4ff" stop-opacity=".9"/><stop offset="1" stop-color="#2b8be0" stop-opacity=".55"/></radialGradient></defs>
    <path d="M0 112 H200 V150 H0 Z" fill="#2a3140"/>
    <!-- tuyau, raccord laiton et vanne d'arrêt -->
    <rect x="0" y="22" width="200" height="12" fill="url(#lkpipe)"/>
    <rect x="92" y="18" width="16" height="20" rx="2" fill="#c9973f"/>
    <rect x="34" y="14" width="8" height="8" rx="1" fill="#8d959e"/><rect class="lk-valve" x="28" y="8" width="20" height="5" rx="2.5"/>
    <!-- givre sur le tuyau (gel) -->
    <g class="lk-frost" fill="#e3f4ff">${[8, 26, 56, 76, 120, 140, 162, 184].map((x, i) => `<path d="M${x} 22 l3 -${3 + (i % 3)} l3 ${3 + (i % 3)} Z"/><circle cx="${x + 5}" cy="34" r="1.4"/>`).join('')}<rect x="0" y="22" width="200" height="12" fill="#bfe6ff" opacity=".35"/></g>
    <!-- gouttes -->
    <path class="lk-drop" d="M100 40 q-4 6 0 9 q4 -3 0 -9 Z" fill="#6bb8ff"/>
    <path class="lk-drop d2" d="M100 40 q-4 6 0 9 q4 -3 0 -9 Z" fill="#6bb8ff"/>
    <!-- flaque -->
    <ellipse class="lk-water" cx="100" cy="124" rx="86" ry="15" fill="url(#lkwat)"/>
    <ellipse class="lk-ripple" cx="100" cy="124" rx="60" ry="10"/><ellipse class="lk-ripple r2" cx="100" cy="124" rx="60" ry="10"/>
    <path class="lk-wave" d="M66 112 Q56 100 64 88 M134 112 Q144 100 136 88"/><path class="lk-wave w2" d="M66 112 Q56 100 64 88 M134 112 Q144 100 136 88"/>
    ${MODELS[model] ? photo(MODELS[model]) : PUCK}
    <g class="lk-bat"><rect x="158" y="76" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="180" y="79" width="3" height="6" fill="#ffa000"/><rect x="161" y="79" width="4" height="6" fill="#ffa000"/></g>
  </svg>`;

  /* Ring Alarm Flood & Freeze Sensor: its two alarms are separate (entity_leak and entity_freeze) and can be on together: puddle, ice, or both */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const flake = (x, y, r) => `<g transform="translate(${x} ${y})"><path d="M0 ${-r}V${r}M${-r * .87} ${-r / 2}L${r * .87} ${r / 2}M${r * .87} ${-r / 2}L${-r * .87} ${r / 2}M${-r * .25} ${-r * .85}L0 ${-r * .55}L${r * .25} ${-r * .85}M${-r * .25} ${r * .85}L0 ${r * .55}L${r * .25} ${r * .85}"/></g>`;
  const RINGS = {
    // Straight on the face, as it lies on the floor: the water and the ice are seen from above too
    ring_flood_freeze: { n: 'Alarm Flood & Freeze Sensor', f: ['white'], cls: 'rkr', draw: (F, S) => `<defs><radialGradient id="rkwat"><stop offset=".55" stop-color="#1f7fd0" stop-opacity=".85"/><stop offset=".88" stop-color="#3f9fe8" stop-opacity=".78"/><stop offset="1" stop-color="#8fcbf6" stop-opacity=".9"/></radialGradient></defs>
      <path d="M30 40H210M30 158H210M58 14V186M182 14V186" stroke="#8a929a" stroke-width="1" opacity=".22"/>
      <g class="rk-pool"><path d="M26 98C20 66 40 46 64 36C88 20 112 8 142 13C172 17 198 30 209 57C221 84 217 116 205 140C191 168 160 185 128 187C92 191 60 180 43 157C32 141 29 118 26 98Z" fill="url(#rkwat)" stroke="#bfe3fb" stroke-width="1.4"/><path d="M36 86C36 62 54 50 74 40M200 122C192 146 172 164 146 172" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".6"/></g>
      <ellipse class="rk-rip" cx="120" cy="99" rx="84" ry="76"/><ellipse class="rk-rip r2" cx="120" cy="99" rx="75" ry="69"/>
      <g class="rk-ice"><path d="M34 100L42 66L66 42L96 34L128 20L166 32L192 54L206 90L198 128L178 158L142 172L104 178L64 164L44 136Z" fill="#d3f0ff" fill-opacity=".78" stroke="#f4fcff" stroke-width="1.8" stroke-linejoin="round"/><path d="M34 100L58 94L72 58L66 42M72 58L96 34M58 94L44 136L74 142L64 164M74 142L104 178M166 32L162 56L192 54M162 56L184 92L206 90M184 92L176 128L198 128M176 128L150 150L178 158M150 150L142 172" fill="none" stroke="#7fbfe2" stroke-width="1.2" stroke-linejoin="round" opacity=".9"/></g>
      ${S.puck(120, 98, 64, F)}
      <g class="rk-frost"><radialGradient id="rkfro"><stop offset=".68" stop-color="#bfe6fb" stop-opacity="0"/><stop offset=".84" stop-color="#b3e0f9" stop-opacity=".75"/><stop offset="1" stop-color="#8fd0f5"/></radialGradient><circle cx="120" cy="98" r="64" fill="url(#rkfro)"/>${[[8, 57, 5], [52, 55, 3.4], [97, 58, 4.4], [140, 55, 3.2], [188, 57, 5], [231, 56, 3.6], [270, 57, 4.4], [318, 55, 3.4]].map(([a, r, k]) => flake(120 + r * Math.cos(a / 57.3), 98 + r * Math.sin(a / 57.3), k)).join('')}</g>
      <g class="rk-drops"><circle cx="24" cy="34" r="4.6"/><circle cx="36" cy="24" r="2.6"/><circle cx="216" cy="172" r="4"/><circle cx="206" cy="182" r="2.4"/><circle cx="20" cy="146" r="3.2"/></g><g class="rk-flakes">${flake(214, 24, 9)}${flake(24, 60, 6)}${flake(30, 184, 8)}${flake(212, 150, 6)}</g>` },
  };
  const RING_CSS = RK.css + (RK.note || '') + `svg.rkv{max-width:calc(240px * var(--illus-scale,1))}.rk-lamp,.rk-lg{fill:none;stroke:#c6cdd2;stroke-width:2.3;transition:stroke .3s}.rk-lg{stroke:#1ea0ff;stroke-width:7;opacity:0}.leak .rk-lamp,.freeze .rk-lamp,.ice .rk-lamp{stroke:#0a93ff;stroke-width:2.8;animation:rkpulse .9s infinite}.leak .rk-lg,.freeze .rk-lg,.ice .rk-lg{opacity:.35;animation:rkpulse .9s infinite}.unavailable .rk-lamp,.unknown .rk-lamp{stroke:#8a929a}
.rk-pool{opacity:0;transition:opacity .8s}.leak .rk-pool{opacity:1}.rk-rip{fill:none;stroke:#e6f5ff;stroke-width:1.5;opacity:0;transform-origin:120px 99px}.leak .rk-rip{opacity:.7;animation:rkrip 2.2s ease-out infinite}.leak .rk-rip.r2{animation-delay:-1.1s}
.rk-drops{fill:#3a9be6;stroke:#bfe3fb;stroke-width:.8;opacity:0}.leak .rk-drops{opacity:.95}.rk-frost{stroke:#fff;stroke-width:1;stroke-linecap:round}.rk-frost circle{stroke:none}.rk-ice,.rk-frost,.rk-flakes{opacity:0;transition:opacity .6s}.rk-flakes{fill:none;stroke:#6fc6ef;stroke-width:2;stroke-linecap:round}.ice .rk-ice,.ice .rk-frost,.ice .rk-flakes{opacity:1}.ice .rk-flakes{animation:rkpulse 2.6s infinite}@keyframes rkrip{from{opacity:.9;transform:scale(.84)}to{opacity:0;transform:scale(1.1)}}`;

  const TILES = [['since', 'mdi:clock-outline', 'show_since'], ['probes', 'mdi:water-alert', 'show_probes'], ['battery', 'mdi:battery', 'show_battery'],
    ['temperature', 'mdi:thermometer', 'show_temperature'], ['humidity', 'mdi:water-percent', 'show_humidity']];

  class ApplianceLeakDetectorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'temperature humidity', entity_leak: 'binary_sensor@moisture+all;binary_sensor:leak|water_leak+all', entity_battery: 'sensor@battery!plus|low|type|replaced+all',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      return { entity_leak: ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'moisture') || ids.find((i) => /(leak|fuite|water_leak)/i.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { battery_low: 20, freeze_temp: 3, show_status: true, show_offline_time: true, show_since: true, show_probes: true, show_battery: true, show_temperature: true, show_humidity: true, show_buttons: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _wet(s) {
      if (!this._ok(s)) return false;
      const v = String(s.state).trim().toLowerCase();
      if (DRY_RE.test(v) || /^(no|not|pas|kein|nessun|ingen|geen|nu |нет|nema)\b/.test(v) || /^(sec|sèche|trocken|asciutto|tørr|droog|uscat|сухо|suvo|суво)$/.test(v)) return false;
      return WET_RE.test(v) || WET_WORDS.some((w) => (w.length > 3 ? v.includes(w) : v === w)); // mots courts : égalité stricte
    }
    _name(id) { const s = this._st(id); return (s && s.attributes && s.attributes.friendly_name) || id; }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
    }

    _compute() {
      const c = this._c, probes = list(c.entity_leak);
      const usable = probes.filter((i) => this._ok(this._st(i)));
      const wet = probes.filter((i) => this._wet(this._st(i)));
      // dernier changement : la sonde mouillée la plus récente, sinon la sonde changée en dernier
      const pick = (wet.length ? wet : usable).map((i) => this._st(i).last_changed).sort().pop();
      // batterie : une entité ou une liste, la plus basse compte (binary_sensor battery : on = faible)
      const bats = list(c.entity_battery).map((i) => this._st(i)).filter((s) => this._ok(s));
      const binLow = bats.some((s) => /^binary_sensor\./.test(s.entity_id) && WET_RE.test(String(s.state)));
      const pcts = bats.map((s) => this._num(s)).filter((v) => !isNaN(v));
      const bat = pcts.length ? Math.min(...pcts) : NaN;
      const low = binLow || (!isNaN(bat) && bat < Number(c.battery_low));
      const vS = this._st(c.entity_valve), valveClosed = this._ok(vS) && /^(off|closed|closing)$/i.test(String(vS.state));
      const tS = this._st(c.entity_temperature), tc = window.applianceTemp ? window.applianceTemp(this._hass, c) : null;
      const temp = tc ? tc.conv(this._num(tS), tS) : this._num(tS);
      // freeze_temp est en °C (doc) : on compare la mesure ramenée en °C, quelle que soit l'unité d'affichage
      const tempC = tc && tc.toC ? tc.toC(temp) : temp;
      const freeze = (!isNaN(temp) && c.freeze_temp !== '' && c.freeze_temp != null && tempC <= Number(c.freeze_temp)) || this._wet(this._st(c.entity_freeze)); // entity_freeze: cold alarm of a flood and freeze sensor
      // hors ligne : toutes les sondes muettes, ou une partie seulement (« Sec » ne vaudrait que pour les autres)
      const off = usable.length ? probes.filter((i) => isOffline(this._hass, i)) : probes, partial = usable.length > 0 && off.length > 0;
      const st = !usable.length ? 'unavailable' : wet.length ? 'leak' : freeze ? 'freeze' : partial ? 'unavailable' : low ? 'low_battery' : 'dry';
      return { st, freeze, probes, usable, wet, last: pick, bat, low, binLow, valveClosed, vS, temp, tc, off, partial };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const ring = RINGS[this._c.model];
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="lktitle"></div><div class="badge" id="lkbadge"></div></div>
        ${ring ? RK.svg(this._c.name || this._t('name'), ring, this._c.finish) : SVG(this._c.name || this._t('name'), this._c.model)}
        <div class="alert" id="lkalert"></div>
        <div class="ctl" id="lkctl"><button id="lkvalve"><ha-icon icon="mdi:valve"></ha-icon><span></span></button><button id="lksiren"><ha-icon icon="mdi:volume-off"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const { wet, off, probes } = this._compute(); this._more(wet[0] || off[0] || probes[0]); });
      root.getElementById('lkvalve').addEventListener('click', () => {
        const id = this._c.entity_valve; if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        const run = () => this._hass && this._hass.callService(['switch', 'valve', 'input_boolean'].includes(dom) ? dom : 'homeassistant', 'toggle', { entity_id: id });
        // ouverture / fermeture de l'arrivée d'eau : confirmation (désactivable avec confirm_actions: false)
        if (this._c.confirm_actions === false || !window.applianceConfirm) run();
        else window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run);
      });
      root.getElementById('lksiren').addEventListener('click', () => {
        const id = this._c.entity_siren; if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        const [d, s] = { button: ['button', 'press'], input_button: ['input_button', 'press'], script: ['script', 'turn_on'] }[dom] || [['siren', 'switch', 'input_boolean'].includes(dom) ? dom : 'homeassistant', 'turn_off'];
        this._hass.callService(d, s, { entity_id: id });
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c, { wet, probes } = this._compute();
        this._more({ since: wet[0] || probes[0], probes: wet[0] || probes[0], battery: list(c.entity_battery)[0], temperature: c.entity_temperature, humidity: c.entity_humidity }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, freeze, probes, usable, wet, last, bat, low, binLow, valveClosed, vS, temp, tc, off, partial } = this._compute();
      const offline = st === 'unavailable' && off.length > 0;
      card.className = `${st}${offline ? ' offline' : ''}${offline && partial ? ' partial' : ''}${valveClosed ? ' valve_closed' : ''}${freeze ? ' ice' : ''}${c.animations === false ? ' noanim' : ''}`;
      if (RINGS[c.model]) window.applianceMarks(r.querySelector('.marks'), this._hass, [[usable.length ? 'drop' : 'link', off[0] || probes[0]], ['frost', c.entity_freeze], ['battery', list(c.entity_battery)[0], RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['comm', c.entity_info]]);
      r.getElementById('lktitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('lkbadge');
      badge.textContent = st === 'leak' && valveClosed ? this._t('leak_valve_closed') : this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';

      const al = r.getElementById('lkalert');
      al.textContent = st === 'leak'
        ? (probes.length > 1 ? this._t('leak_where').replace('{names}', wet.map((i) => this._name(i)).join(', ')) : this._t('leak_at').replace('{t}', this._time(last)))
          + (valveClosed ? ` · ${this._t('water_off')}` : '')
        : st === 'freeze' ? this._t('freeze_alert') : '';
      if (offline && window.applianceOfflineAlert) window.applianceOfflineAlert(al, this._hass, off, { t: (k) => this._l(k), lang: this._lang(), names: partial, time: c.show_offline_time });
      al.classList.toggle('on', !!al.textContent);

      const bv = r.getElementById('lkvalve'), bs = r.getElementById('lksiren');
      bv.classList.toggle('hide', !c.entity_valve);
      bv.classList.toggle('red', st === 'leak' && !valveClosed);
      bv.querySelector('span').textContent = this._t(valveClosed ? 'open_valve' : 'close_valve');
      bv.disabled = !this._ok(vS);
      bs.classList.toggle('hide', !c.entity_siren || st !== 'leak');
      bs.querySelector('span').textContent = this._t('silence');
      r.getElementById('lkctl').classList.toggle('hide', c.show_buttons === false || (bv.classList.contains('hide') && bs.classList.contains('hide')));

      const hum = this._num(this._st(c.entity_humidity));
      const V = {
        since: [probes.length, last ? this._time(last) : '--', '', ''],
        probes: [probes.length > 1, `${wet.length}/${usable.length}`, '', wet.length ? 'bad' : ''],
        battery: [list(c.entity_battery).length, isNaN(bat) ? (binLow ? this._t('low') : list(c.entity_battery).length ? this._t('ok') : '--') : String(Math.round(bat)), isNaN(bat) ? '' : '%', low ? 'warn' : ''],
        temperature: [c.entity_temperature, isNaN(temp) ? '--' : (Math.round(temp * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), tc ? tc.unit : '°C', st === 'freeze' ? 'cold' : ''],
        humidity: [c.entity_humidity, isNaN(hum) ? '--' : String(Math.round(hum)), '%', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        ['bad', 'warn', 'cold'].forEach((x) => el.classList.toggle(x, cls === x));
        el.querySelector('.lbl').textContent = this._l(k === 'since' && st === 'leak' ? 'leak_tile' : k === 'battery' && list(c.entity_battery).length > 1 ? 'battery_min' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceLeakDetectorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceLeakDetectorCardEditor extends HTMLElement {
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
      const ent = (name, domain, multiple) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple: true } : {}) } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      // l'éditeur « multiple » attend une liste : une chaîne saisie en YAML est convertie pour l'affichage
      const data = { ...this._c };
      ['entity_leak', 'entity_battery'].forEach((k) => { if (data[k] != null && !Array.isArray(data[k])) data[k] = list(data[k]); });
      this._form.hass = this._hass;
      this._form.data = data;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { name: 'model', default: 'puck', selector: { select: { mode: 'dropdown', options: [{ value: 'puck', label: 'Palet / Puck' }, { value: 'ikea', label: 'IKEA BADRING (E2202)' }, { value: 'sonoff', label: 'Sonoff SNZB-05P' }, ...RK.models(RINGS)] } } },
        ent('entity_leak', ['binary_sensor', 'sensor', 'input_boolean'], true),
        ent('entity_freeze', ['binary_sensor', 'input_boolean']),
        ...(RINGS[this._c.model] ? RK.fields('tamper info') : []),
        ent('entity_valve', ['valve', 'switch', 'input_boolean']),
        ent('entity_siren', ['siren', 'switch', 'input_boolean', 'button', 'script']),
        ent('entity_battery', ['sensor', 'binary_sensor'], true),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('entity_temperature', 'sensor'),
        { name: 'freeze_temp', default: 3, selector: { number: { min: -30, max: 40, step: 0.5, mode: 'box' } } },
        window.applianceTempField,
        ent('entity_humidity', 'sensor'),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_offline_time'), bool('show_since'), bool('show_probes'), bool('show_battery'), bool('show_temperature'), bool('show_humidity'), bool('show_buttons'), bool('animations')] },
      ].filter(Boolean);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(RK.label(s.name), this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceLeakDetectorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Détecteur de fuite d'eau animé : flaque, gouttes, une ou plusieurs sondes, vanne d'arrêt, sirène, alerte gel.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/leak-detector.md',
  });
})();
