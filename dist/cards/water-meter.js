/* Carte « Compteur d'eau » — custom:appliance-water-meter-card
 * Compteur laiton à cadran bleu : totalisateur m³ (noir) + litres (rouge), étoile de débit qui tourne
 * selon le débit, eau qui circule dans les tuyaux. Tous les capteurs sont optionnels :
 * index (m³, L, gal, ft³), débit (L/min, L/h, m³/h, gal/min…), consommation du jour, coût,
 * détecteur(s) de fuite, vanne d'arrêt, température et pression de l'eau. Sans capteur de débit, le débit est
 * déduit des variations de l'index.
 * entity_leak accepte une entité OU une liste de sondes : le bandeau nomme celles qui sont mouillées.
 * entity_temperature / entity_pressure : tuiles informatives (pression sans conversion ni seuil) ; sous
 * freeze_threshold (°C, 3 par défaut, 0 = désactivé) → état « Risque de gel » (le seuil reste en °C même si
 * le capteur est en °F ou K).
 * Sans détecteur de fuite : « fuite possible » si l'eau coule sans interruption plus de leak_minutes.
 */
(() => {
  const TAG = 'appliance-water-meter-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Water meter","idle":"No flow","flowing":"Flowing","leak":"Possible leak","valve_closed":"Valve closed","unavailable":"Unavailable","leak_detected":"Leak detected by the sensor","leak_continuous":"Water has been running non-stop for more than {n} min","open_valve":"Open valve","close_valve":"Close valve","flow":"Flow","today":"Today","index":"Index","cost":"Cost","temperature":"Temperature","pressure":"Pressure","freeze":"Freezing risk","freeze_risk":"Freezing risk: {t}","leak_detected_by":"Leak detected by: {n}","unit_m3":"m³","unit_l":"L","open":"Open","closed":"Closed","opening":"Opening","closing":"Closing","water_valve":"Water valve","battery_voltage":"Battery · Voltage"},"cs":{"name":"Vodoměr","idle":"Bez průtoku","flowing":"Teče","leak":"Možný únik","valve_closed":"Ventil zavřen","unavailable":"Nedostupné","leak_detected":"Únik zjištěn senzorem","leak_continuous":"Voda teče nepřetržitě déle než {n} min","open_valve":"Otevřít ventil","close_valve":"Zavřít ventil","flow":"Průtok","today":"Dnes","index":"Stav","cost":"Cena","temperature":"Teplota","pressure":"Tlak","freeze":"Riziko zamrznutí","freeze_risk":"Riziko zamrznutí: {t}","leak_detected_by":"Únik zjištěn: {n}","unit_m3":"m³","unit_l":"L","open":"Otevřeno","closed":"Zavřeno","opening":"Otevírá se","closing":"Zavírá se","water_valve":"Vodní ventil","battery_voltage":"Baterie · Napětí"},"da":{"name":"Vandmåler","idle":"Intet flow","flowing":"Vand løber","leak":"Mulig lækage","valve_closed":"Ventil lukket","unavailable":"Utilgængelig","leak_detected":"Lækage registreret af sensoren","leak_continuous":"Vandet har løbet uafbrudt i mere end {n} min","open_valve":"Åbn ventil","close_valve":"Luk ventil","flow":"Flow","today":"I dag","index":"Indeks","cost":"Pris","temperature":"Temperatur","pressure":"Tryk","freeze":"Frostrisiko","freeze_risk":"Frostrisiko: {t}","leak_detected_by":"Lækage registreret af: {n}","unit_m3":"m³","unit_l":"L","open":"Åben","closed":"Lukket","opening":"Åbner","closing":"Lukker","water_valve":"Vandventil","battery_voltage":"Batteri · Spænding"},"de":{"name":"Wasserzähler","idle":"Kein Verbrauch","flowing":"Wasser läuft","leak":"Mögliches Leck","valve_closed":"Ventil geschlossen","unavailable":"Nicht verfügbar","leak_detected":"Leck vom Sensor erkannt","leak_continuous":"Wasser läuft seit über {n} min ununterbrochen","open_valve":"Ventil öffnen","close_valve":"Ventil schließen","flow":"Durchfluss","today":"Heute","index":"Zählerstand","cost":"Kosten","temperature":"Temperatur","pressure":"Druck","freeze":"Frostgefahr","freeze_risk":"Frostgefahr: {t}","leak_detected_by":"Leck erkannt durch: {n}","unit_m3":"m³","unit_l":"L","open":"Offen","closed":"Geschlossen","opening":"Öffnet","closing":"Schließt","water_valve":"Motorventil","battery_voltage":"Batterie · Spannung"},"es":{"name":"Contador de agua","idle":"Sin caudal","flowing":"Circulando","leak":"Posible fuga","valve_closed":"Válvula cerrada","unavailable":"No disponible","leak_detected":"Fuga detectada por el sensor","leak_continuous":"El agua lleva corriendo sin parar más de {n} min","open_valve":"Abrir válvula","close_valve":"Cerrar válvula","flow":"Caudal","today":"Hoy","index":"Índice","cost":"Coste","temperature":"Temperatura","pressure":"Presión","freeze":"Riesgo de helada","freeze_risk":"Riesgo de helada: {t}","leak_detected_by":"Fuga detectada por: {n}","unit_m3":"m³","unit_l":"L","open":"Abierta","closed":"Cerrada","opening":"Abriendo","closing":"Cerrando","water_valve":"Válvula de agua","battery_voltage":"Batería · Tensión"},"fr":{"name":"Compteur d'eau","idle":"Pas de consommation","flowing":"Eau qui coule","leak":"Fuite possible","valve_closed":"Vanne fermée","unavailable":"Indisponible","leak_detected":"Fuite détectée par le capteur","leak_continuous":"L'eau coule sans interruption depuis plus de {n} min","open_valve":"Ouvrir la vanne","close_valve":"Fermer la vanne","flow":"Débit","today":"Aujourd'hui","index":"Index","cost":"Coût","temperature":"Température","pressure":"Pression","freeze":"Risque de gel","freeze_risk":"Risque de gel : {t}","leak_detected_by":"Fuite détectée par : {n}","unit_m3":"m³","unit_l":"L","open":"Ouverte","closed":"Fermée","opening":"Ouverture","closing":"Fermeture","water_valve":"Vanne motorisée","battery_voltage":"Pile · Tension"},"hu":{"name":"Vízóra","idle":"Nincs áramlás","flowing":"Áramlik","leak":"Lehetséges szivárgás","valve_closed":"Szelep zárva","unavailable":"Nem elérhető","leak_detected":"Szivárgást észlelt a szenzor","leak_continuous":"A víz megszakítás nélkül folyik több mint {n} perce","open_valve":"Szelep nyitása","close_valve":"Szelep zárása","flow":"Áramlás","today":"Ma","index":"Index","cost":"Költség","temperature":"Hőmérséklet","pressure":"Nyomás","freeze":"Fagyveszély","freeze_risk":"Fagyveszély: {t}","leak_detected_by":"Szivárgás észlelve: {n}","unit_m3":"m³","unit_l":"L","open":"Nyitva","closed":"Zárva","opening":"Nyitás","closing":"Zárás","water_valve":"Vízszelep","battery_voltage":"Akkumulátor · Feszültség"},"it":{"name":"Contatore dell'acqua","idle":"Nessun consumo","flowing":"Acqua in uso","leak":"Possibile perdita","valve_closed":"Valvola chiusa","unavailable":"Non disponibile","leak_detected":"Perdita rilevata dal sensore","leak_continuous":"L'acqua scorre senza interruzione da più di {n} min","open_valve":"Apri la valvola","close_valve":"Chiudi la valvola","flow":"Portata","today":"Oggi","index":"Indice","cost":"Costo","temperature":"Temperatura","pressure":"Pressione","freeze":"Rischio di gelo","freeze_risk":"Rischio di gelo: {t}","leak_detected_by":"Perdita rilevata da: {n}","unit_m3":"m³","unit_l":"L","open":"Aperta","closed":"Chiusa","opening":"Apertura","closing":"Chiusura","water_valve":"Valvola motorizzata","battery_voltage":"Batteria · Tensione"},"nb":{"name":"Vannmåler","idle":"Ikke noe forbruk","flowing":"Vannet renner","leak":"Mulig lekkasje","valve_closed":"Ventil stengt","unavailable":"Utilgjengelig","leak_detected":"Lekkasje oppdaget av sensoren","leak_continuous":"Vannet har rent uten stopp i over {n} min","open_valve":"Åpne ventil","close_valve":"Steng ventil","flow":"Strømning","today":"I dag","index":"Målerstand","cost":"Kostnad","temperature":"Temperatur","pressure":"Trykk","freeze":"Frostfare","freeze_risk":"Frostfare: {t}","leak_detected_by":"Lekkasje oppdaget av: {n}","unit_m3":"m³","unit_l":"L","open":"Åpen","closed":"Lukket","opening":"Åpner","closing":"Lukker","water_valve":"Motorventil","battery_voltage":"Batteri · Spenning"},"nl":{"name":"Watermeter","idle":"Geen verbruik","flowing":"Water stroomt","leak":"Mogelijk lek","valve_closed":"Kraan dicht","unavailable":"Niet beschikbaar","leak_detected":"Lek gedetecteerd door de sensor","leak_continuous":"Water stroomt al meer dan {n} min onafgebroken","open_valve":"Kraan openen","close_valve":"Kraan sluiten","flow":"Debiet","today":"Vandaag","index":"Meterstand","cost":"Kosten","temperature":"Temperatuur","pressure":"Druk","freeze":"Vorstgevaar","freeze_risk":"Vorstgevaar: {t}","leak_detected_by":"Lek gedetecteerd door: {n}","unit_m3":"m³","unit_l":"L","open":"Open","closed":"Dicht","opening":"Opent","closing":"Sluit","water_valve":"Motorafsluiter","battery_voltage":"Batterij · Spanning"},"pl":{"name":"Wodomierz","idle":"Brak przepływu","flowing":"Płynie","leak":"Możliwy wyciek","valve_closed":"Zawór zamknięty","unavailable":"Niedostępny","leak_detected":"Czujnik wykrył wyciek","leak_continuous":"Woda płynie bez przerwy od ponad {n} min","open_valve":"Otwórz zawór","close_valve":"Zamknij zawór","flow":"Zasilanie","today":"Dzisiaj","index":"Indeks","cost":"Koszt","temperature":"Temperatura","pressure":"Ciśnienie","freeze":"Ryzyko zamarznięcia","freeze_risk":"Ryzyko zamarznięcia: {t}","leak_detected_by":"Wyciek wykryty przez: {n}","unit_m3":"m³","unit_l":"L","open":"Otwarty","closed":"Zamknięty","opening":"Otwieranie","closing":"Zamykanie","water_valve":"Zawór wody","battery_voltage":"Bateria · Napięcie"},"pt-BR":{"unit_m3":"m³","unit_l":"L","name":"Medidor de água","idle":"Sem vazão","flowing":"Com vazão","leak":"Possível vazamento","valve_closed":"Válvula fechada","unavailable":"Indisponível","leak_detected":"Vazamento detectado pelo sensor","leak_continuous":"A água está correndo sem parar há mais de {n} min","open_valve":"Abrir válvula","close_valve":"Fechar válvula","flow":"Vazão","today":"Hoje","index":"Leitura","cost":"Custo","temperature":"Temperatura","pressure":"Pressão","freeze":"Risco de congelamento","freeze_risk":"Risco de congelamento: {t}","leak_detected_by":"Vazamento detectado por: {n}","open":"Aberta","closed":"Fechada","opening":"Abrindo","closing":"Fechando","water_valve":"Válvula de água","battery_voltage":"Bateria · Tensão"},"pt-PT":{"unit_m3":"m³","unit_l":"L","name":"Contador de água","idle":"Sem caudal","flowing":"Com caudal","leak":"Possível fuga","valve_closed":"Válvula fechada","unavailable":"Indisponível","leak_detected":"Fuga detetada pelo sensor","leak_continuous":"A água corre sem interrupção há mais de {n} min","open_valve":"Abrir válvula","close_valve":"Fechar válvula","flow":"Caudal","today":"Hoje","index":"Índice","cost":"Custo","temperature":"Temperatura","pressure":"Pressão","freeze":"Risco de congelação","freeze_risk":"Risco de congelação: {t}","leak_detected_by":"Fuga detetada por: {n}","open":"Aberta","closed":"Fechada","opening":"A abrir","closing":"A fechar","water_valve":"Válvula de água","battery_voltage":"Bateria · Tensão"},"ro":{"name":"Contor de apă","idle":"Fără consum","flowing":"Curge apa","leak":"Posibilă scurgere","valve_closed":"Robinet închis","unavailable":"Indisponibil","leak_detected":"Scurgere detectată de senzor","leak_continuous":"Apa curge neîntrerupt de peste {n} min","open_valve":"Deschide robinetul","close_valve":"Închide robinetul","flow":"Debit","today":"Azi","index":"Index","cost":"Cost","temperature":"Temperatură","pressure":"Presiune","freeze":"Risc de îngheț","freeze_risk":"Risc de îngheț: {t}","leak_detected_by":"Scurgere detectată de: {n}","unit_m3":"m³","unit_l":"L","open":"Deschisă","closed":"Închisă","opening":"Se deschide","closing":"Se închide","water_valve":"Vană de apă","battery_voltage":"Baterie · Tensiune"},"ru":{"name":"Счётчик воды","idle":"Нет расхода","flowing":"Вода течёт","leak":"Возможна утечка","valve_closed":"Кран закрыт","unavailable":"Недоступно","leak_detected":"Датчик обнаружил утечку","leak_continuous":"Вода течёт без перерыва более {n} мин","open_valve":"Открыть кран","close_valve":"Закрыть кран","flow":"Расход","today":"Сегодня","index":"Показания","cost":"Стоимость","temperature":"Температура","pressure":"Давление","freeze":"Риск замерзания","freeze_risk":"Риск замерзания: {t}","leak_detected_by":"Утечка обнаружена датчиком: {n}","unit_m3":"м³","unit_l":"л","open":"Открыт","closed":"Закрыт","opening":"Открывается","closing":"Закрывается","water_valve":"Шаровой кран воды","battery_voltage":"Батарея · Напряжение"},"sr":{"name":"Водомер","idle":"Нема протока","flowing":"Тече","leak":"Могуће цурење","valve_closed":"Вентил затворен","unavailable":"Недоступно","leak_detected":"Сензор је открио цурење","leak_continuous":"Вода непрекидно тече дуже од {n} мин","open_valve":"Отвори вентил","close_valve":"Затвори вентил","flow":"Проток","today":"Данас","index":"Стање бројила","cost":"Трошак","temperature":"Температура","pressure":"Притисак","freeze":"Ризик од смрзавања","freeze_risk":"Ризик од смрзавања: {t}","leak_detected_by":"Цурење открио: {n}","unit_m3":"m³","unit_l":"L","open":"Отворено","closed":"Затворено","opening":"Отвара се","closing":"Затвара се","water_valve":"Вентил за воду","battery_voltage":"Батерија · Напон"},"sr-Latn":{"name":"Vodomer","idle":"Nema protoka","flowing":"Teče","leak":"Moguće curenje","valve_closed":"Ventil zatvoren","unavailable":"Nedostupno","leak_detected":"Senzor je otkrio curenje","leak_continuous":"Voda neprekidno teče duže od {n} min","open_valve":"Otvori ventil","close_valve":"Zatvori ventil","flow":"Protok","today":"Danas","index":"Stanje brojila","cost":"Trošak","temperature":"Temperatura","pressure":"Pritisak","freeze":"Rizik od smrzavanja","freeze_risk":"Rizik od smrzavanja: {t}","leak_detected_by":"Curenje otkrio: {n}","unit_m3":"m³","unit_l":"L","open":"Otvoreno","closed":"Zatvoreno","opening":"Otvara se","closing":"Zatvara se","water_valve":"Ventil za vodu","battery_voltage":"Baterija · Napon"},"sv":{"name":"Vattenmätare","idle":"Inget flöde","flowing":"Flödar","leak":"Möjligt läckage","valve_closed":"Ventilen stängd","unavailable":"Otillgänglig","leak_detected":"Läckage upptäckt av sensorn","leak_continuous":"Vatten har runnit utan avbrott i mer än {n} min","open_valve":"Öppna ventilen","close_valve":"Stäng ventilen","flow":"Flöde","today":"Idag","index":"Index","cost":"Kostnad","temperature":"Temperatur","pressure":"Tryck","freeze":"Risk för frost","freeze_risk":"Risk för frost: {t}","leak_detected_by":"Läckage upptäckt av: {n}","unit_m3":"m³","unit_l":"L","open":"Öppen","closed":"Stängd","opening":"Öppnar","closing":"Stänger","water_valve":"Vattenventil","battery_voltage":"Batteri · Spänning"},"tr":{"name":"Su sayacı","idle":"Akış yok","flowing":"Akıyor","leak":"Olası kaçak","valve_closed":"Vana kapalı","unavailable":"Kullanılamıyor","leak_detected":"Sensör tarafından kaçak algılandı","leak_continuous":"Su {n} dk'dan uzun süredir kesintisiz akıyor","open_valve":"Vanayı aç","close_valve":"Vanayı kapat","flow":"Debi","today":"Bugün","index":"Endeks","cost":"Maliyet","temperature":"Sıcaklık","pressure":"Basınç","freeze":"Donma riski","freeze_risk":"Donma riski: {t}","leak_detected_by":"Kaçak algılayan: {n}","unit_m3":"m³","unit_l":"L","open":"Açık","closed":"Kapalı","opening":"Açılıyor","closing":"Kapanıyor","water_valve":"Su vanası","battery_voltage":"Pil · Gerilim"},"uk":{"name":"Лічильник води","idle":"Немає потоку","flowing":"Тече","leak":"Можливий витік","valve_closed":"Кран зачинено","unavailable":"Недоступно","leak_detected":"Датчик виявив витік","leak_continuous":"Вода тече без перерви понад {n} хв","open_valve":"Відкрити кран","close_valve":"Закрити кран","flow":"Витрата","today":"Сьогодні","index":"Показання","cost":"Вартість","temperature":"Температура","pressure":"Тиск","freeze":"Ризик замерзання","freeze_risk":"Ризик замерзання: {t}","leak_detected_by":"Витік виявлено: {n}","unit_m3":"м³","unit_l":"л","open":"Відчинено","closed":"Зачинено","opening":"Відчиняється","closing":"Зачиняється","water_valve":"Водяний клапан","battery_voltage":"Батарея · Напруга"}};
  const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []); // entity_leak : string ou array → array
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  // conversion en litres (volume) et en L/min (débit) selon l'unité du capteur
  const VOL = { 'm³': 1000, m3: 1000, 'l': 1, 'litre': 1, 'liter': 1, 'litres': 1, 'liters': 1, 'gal': 3.78541, 'ft³': 28.3168, ft3: 28.3168, 'ccf': 2831.68, 'dm³': 1 };
  const FLOW = { 'l/min': 1, 'l/h': 1 / 60, 'l/s': 60, 'm³/h': 1000 / 60, 'm3/h': 1000 / 60, 'm³/min': 1000, 'gal/min': 3.78541, 'gpm': 3.78541, 'gal/h': 3.78541 / 60, 'ft³/min': 28.3168 };

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--wm-ok:var(--appliance-ok-color,#43a047);--wm-cold:var(--appliance-cold-color,#2b9af9);
  --wm-alert:var(--appliance-alert-color,#db4437);--wm-hot:var(--appliance-hot-color,#e53935);--spd:1s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.flowing .badge{background:color-mix(in srgb,var(--wm-cold) 22%,transparent);color:var(--wm-cold)}
.leak .badge{background:color-mix(in srgb,var(--wm-alert) 22%,transparent);color:var(--wm-alert)}
.freeze .badge{background:color-mix(in srgb,var(--wm-cold) 22%,transparent);color:var(--wm-cold)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--wm-alert);font-weight:500;text-align:center}
.alert.on{display:block}.alert.frost{color:var(--wm-cold)}
svg{display:block;width:100%;max-width:calc(230px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer}
.ctl{display:flex;justify-content:center;margin-top:6px}.ctl.hide{display:none}
.ctl button{display:flex;align-items:center;gap:4px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.closed{background:color-mix(in srgb,var(--wm-alert) 20%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--wm-alert)}.tile.cold .v{color:var(--wm-cold)}
/* ---- illustration ---- */
.wm-star{transform-box:fill-box;transform-origin:50% 50%}
.flowing .wm-star,.leak.moving .wm-star{animation:wmrot var(--spd) linear infinite}
.wm-flow{fill:none;stroke:var(--wm-flowc,#3ba7ff);stroke-width:3;stroke-dasharray:4 5;opacity:0;transition:opacity .4s}
.flowing .wm-flow,.leak.moving .wm-flow{opacity:1;animation:wmflow calc(var(--spd) * .8) linear infinite}
.wm-alert{opacity:0}.leak .wm-alert{opacity:1;animation:wmblink 1s ease-in-out infinite}
.wm-ring{fill:#1f6fbf}.wm-unit{fill:#1f6fbf}
.hot .wm-ring{fill:#c62828}.hot .wm-unit{fill:#c62828}.hot{--wm-flowc:#ff6a4d}
.hot.flowing .badge{background:color-mix(in srgb,var(--wm-hot) 22%,transparent);color:var(--wm-hot)}
.hot .wm-valve{fill:#ff7043}
.wm-valve{fill:#2b9af9;transition:transform .4s,fill .3s;transform-box:fill-box;transform-origin:50% 100%}
.valve_closed .wm-valve{fill:#db4437;transform:rotate(90deg)}
.unavailable svg{filter:grayscale(.7) opacity(.7)}
.noanim .wm-star,.noanim .wm-flow,.noanim .wm-alert{animation:none}
@keyframes wmrot{to{transform:rotate(360deg)}}
@keyframes wmflow{to{stroke-dashoffset:-9}}
@keyframes wmblink{50%{opacity:.3}}
`;

  // roues des litres : 3 chiffres, plus d décimales (0 à 2) séparées par un point ; plus d décimales = roues plus étroites
  const LITRES = (d) => {
    const n = 3 + d, p = d ? 5.6 : 7, w = d ? 5 : 6, total = n * p + (d ? 2.4 : 0) + 1, x0 = 63 - total / 2, fs = d ? 5.2 : 6.4;
    const xs = (k) => x0 + 0.5 + k * p + (k >= 3 ? 2.4 : 0);
    return `<rect x="${x0.toFixed(1)}" y="72" width="${total.toFixed(1)}" height="9" rx="1.5" fill="#20252b"/>`
      + Array.from({ length: n }, (_, k) => `<rect x="${xs(k).toFixed(2)}" y="73" width="${w}" height="7" fill="${k < 3 ? '#b71c1c' : '#7a1212'}"/><text class="wm-l" x="${(xs(k) + w / 2).toFixed(2)}" y="${d ? 78.8 : 79}" text-anchor="middle" font-size="${fs}" fill="#fff" font-family="monospace" font-weight="700">0</text>`).join('')
      + (d ? `<circle cx="${(xs(3) - 1.2).toFixed(2)}" cy="79" r=".8" fill="#fff"/>` : '')
      + `<text class="wm-ul" x="${(x0 + total + 2).toFixed(1)}" y="79" font-size="4" fill="#b71c1c" font-family="sans-serif">L</text>`;
  };
  const SVG = (label, d = 0) => `<svg viewBox="0 22 120 104" role="img" aria-label="${esc(label)}"><defs>
    <radialGradient id="wmsh"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <linearGradient id="wmbrass" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#f3d68b"/><stop offset=".45" stop-color="#c9973f"/><stop offset="1" stop-color="#8a6324"/></linearGradient>
    <linearGradient id="wmpipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf1"/><stop offset=".5" stop-color="#b6bec6"/><stop offset="1" stop-color="#7f8891"/></linearGradient>
    <radialGradient id="wmglass" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="60" cy="120" rx="52" ry="5" fill="url(#wmsh)"/>
    <rect x="0" y="80" width="30" height="14" fill="url(#wmpipe)"/><rect x="90" y="80" width="30" height="14" fill="url(#wmpipe)"/>
    <path class="wm-flow" d="M0 87h30M90 87h30"/>
    <!-- vanne d'arrêt sur le tuyau d'arrivée -->
    <rect x="8" y="76" width="8" height="6" rx="1" fill="#8d959e"/><rect class="wm-valve" x="4" y="70" width="16" height="5" rx="2.5"/>
    <rect x="24" y="76" width="10" height="22" rx="2" fill="url(#wmbrass)"/><rect x="86" y="76" width="10" height="22" rx="2" fill="url(#wmbrass)"/>
    <circle cx="60" cy="72" r="38" fill="url(#wmbrass)" stroke="#7a5520" stroke-width="1"/>
    <circle class="wm-ring" cx="60" cy="72" r="32" fill="#1f6fbf"/><circle cx="60" cy="72" r="29" fill="#f4f7fb"/>
    <text class="wm-unit wm-um" x="60" y="56" text-anchor="middle" font-size="5" fill="#1f6fbf" font-family="sans-serif" font-weight="700">m³</text>
    <rect x="36" y="60" width="48" height="10" rx="1.5" fill="#20252b"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${37 + i * 6.6}" y="61" width="5.8" height="8" fill="#111"/><text class="wm-d" x="${(39.9 + i * 6.6).toFixed(1)}" y="67.6" text-anchor="middle" font-size="7" fill="#fff" font-family="monospace" font-weight="700">0</text>`).join('')}
    ${LITRES(d)}
    <g class="wm-star"><circle cx="46" cy="86" r="5" fill="#fff" stroke="#b71c1c" stroke-width=".6"/>${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M46 86l${(4.4 * Math.cos(k * Math.PI / 3)).toFixed(2)} ${(4.4 * Math.sin(k * Math.PI / 3)).toFixed(2)}" stroke="#b71c1c" stroke-width="1.6"/>`).join('')}</g>
    <circle cx="70" cy="90" r="4.6" fill="#fff" stroke="#9aa2ab" stroke-width=".5"/><path class="wm-star" d="M70 90v-3.6" stroke="#b71c1c" stroke-width="1"/>
    <circle cx="60" cy="72" r="29" fill="url(#wmglass)"/>
    <g class="wm-alert"><circle cx="96" cy="40" r="9" fill="#e53935"/><path d="M96 34v7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="96" cy="45" r="1.3" fill="#fff"/></g>
  </svg>`;

  // Watergate Sonic Valve 2.0 (UK-HDW-SON-2.0 / WA01A A-01).
  // Front drawing: static manual handle and LED. HA does not report their physical positions/colour.
  const wgModel=c=>c?.model==='watergate_sonic_2';
  const WG_CSS=`
    :host{display:block;height:100%;container-type:inline-size}
    ha-card{height:100%;box-sizing:border-box;padding:12px;display:flex;flex-direction:column;gap:7px;min-width:0;overflow:hidden}
    .wg-title{font-size:14px;font-weight:600;line-height:1.25;overflow-wrap:anywhere;color:var(--primary-text-color,#ddd)}
    .wg-art{width:min(100%,calc(160px * var(--illus-scale,1)));margin:auto;max-width:100%}
    .wg-art svg{display:block;width:100%;height:auto}
    .wg-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
    .wg-tile{background:var(--ac-tile-bg,rgba(127,127,127,.09));padding:6px 7px;border-radius:8px;min-width:0;overflow-wrap:anywhere}
    .wg-l{font-size:11px;color:var(--secondary-text-color,#a7afb7)}.wg-v{font-size:14px;font-weight:600;color:var(--primary-text-color,#ddd)}
    .wg-tile[data-state="flowing"] .wg-v{color:#56c4ed}
    .wg-tile[data-state="closed"] .wg-v{color:#e5ae63}
    .wg-hardware{transition:opacity .25s}
    .wg-svg.unavailable .wg-hardware{opacity:.55}
    .wg-flow{opacity:0;stroke:#64c8ed;stroke-width:2.6;fill:none;stroke-linecap:round;stroke-linejoin:round}
    .wg-svg.flowing .wg-flow{opacity:1;animation:wg-flow 2s ease-in-out infinite}
    .wg-svg.flowing .wg-flow:nth-child(2){animation-delay:.25s}
    .wg-svg.flowing .wg-flow:nth-child(3){animation-delay:.5s}
    .wg-svg.reverse .wg-direction{transform:rotate(180deg);transform-origin:174px 79px}
    .wg-noanim .wg-svg *{transition:none!important;animation:none!important}
    @keyframes wg-flow{50%{opacity:.32}}
    @media(prefers-reduced-motion:reduce){.wg-svg *{transition:none!important;animation:none!important}}
    @container(max-width:200px){ha-card{padding:7px;gap:5px}.wg-title{font-size:12px}.wg-list{grid-template-columns:minmax(0,1fr)}.wg-tile{padding:4px 5px}.wg-v{font-size:12px}}
  `;
  // HA identifies a Flume sensor by device ID, but supplies the same model string for both generations.
  const MONITORS = {flume_1_f1100:'Flume 1 · F1100',flume_2:'Flume 2',homewizard_hwe_wtr:'HomeWizard Watermeter · HWE-WTR'};
  const monitorModel=c=>Object.hasOwn(MONITORS,c?.model);
  const homeWizard=c=>c?.model==='homewizard_hwe_wtr';
  const monitorConfig=c=>Object.fromEntries(Object.entries(c).filter(([k])=>[
    'type','model','device','name','layout','title_layout','grid_options','compact','language','labels',
    'illustration_size','entity_flow',homeWizard(c)?'entity_index':'entity_today','show_flow',homeWizard(c)?'show_index':'show_today','animations'
  ].includes(k)));
  const FLUME_FIELDS=[
    ['flow','current_interval','volume_flow_rate','measurement',['gal/min','L/min','L/h','L/s','m³/h','m³/min','ft³/min']],
    ['today','today','water','total_increasing',['gal','L','m³','ft³']]
  ];
  const HOMEWIZARD_FIELDS=[
    ['flow','active_liter_lpm',...FLUME_FIELDS[0].slice(2)],
    ['index','total_liter_m3',...FLUME_FIELDS[1].slice(2)]
  ];
  function meterReports(c,h){
    const devices=asList(c.device);
    const hw=homeWizard(c),fields=(hw?HOMEWIZARD_FIELDS:FLUME_FIELDS).filter(([k])=>c['entity_'+k]&&c['show_'+k]!==false);
    const ids=fields.map(([k])=>c['entity_'+k]);
    const owners=new Set(ids.map(id=>h.entities?.[id]?.device_id).filter(Boolean));
    const conflict=devices.length>1||owners.size>1||new Set(ids).size!==ids.length;
    return fields.map(([key,role,dc,sc,units])=>{
      const id=c['entity_'+key],s=h.states?.[id],a=s?.attributes,r=h.entities?.[id],d=h.devices?.[r?.device_id];
      const valid=!conflict&&typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
        r?.platform===(hw?'homewizard':'flume')&&r.translation_key===role&&!!r.device_id&&(!devices.length||devices[0]===r.device_id)&&
        (hw?d?.model_id==='HWE-WTR':(!d?.model||d.model==='Flume Smart Water Monitor')&&!/^Flume Bridge\b/i.test(d?.name||''))&&
        !s.assumed_state&&!s.restored&&!a?.assumed_state&&!a?.restored&&a?.device_class===dc&&a.state_class===sc&&
        units.includes(a.unit_of_measurement)&&typeof s.state==='string'&&/^\d+(?:\.\d+)?$/.test(s.state)&&Number.isFinite(Number(s.state));
      return {key,value:valid?s.state+' '+a.unit_of_measurement:null};
    });
  }
  const meterArt=model=>model==='homewizard_hwe_wtr'?`<svg class="hw-front" viewBox="0 0 240 154" role="img" aria-label="HomeWizard HWE-WTR" data-model="${model}">
    <defs><linearGradient id="hw-shell" x2="0" y2="1">
      <stop stop-color="#fff"/><stop offset=".58" stop-color="#f4f5f7"/><stop offset=".89" stop-color="#e3e5e9"/><stop offset="1" stop-color="#c0c3c9"/>
    </linearGradient></defs>
    <ellipse cx="120" cy="124" rx="89" ry="5" opacity=".13"/>
    <rect x="14" y="30" width="212" height="94" rx="47" fill="url(#hw-shell)" stroke="#b9bec6"/>
    <path d="M132 31q-7 46 0 92" stroke="#c7cad0" fill="none"/>
    <path d="M117 61q-3 16 0 32" stroke="#d5d9df" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M116 60q-3 16 0 32" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="173" cy="77" r="34" fill="#f7f8fa" stroke="#e1e4e8"/>
    <circle cx="173" cy="77" r="30" fill="url(#hw-shell)" stroke="#878d96" stroke-width="1.2" stroke-dasharray="161 28" transform="rotate(116 173 77)"/>
  </svg>`:`<svg class="flume-front" viewBox="0 0 240 154" role="img" aria-label="${MONITORS[model]}" data-model="${model}">
    <defs>
      <linearGradient id="flume-case" x2="0" y2="1"><stop stop-color="#d6d6d4"/><stop offset=".2" stop-color="#c2c2c0"/><stop offset=".85" stop-color="#aaa9a8"/><stop offset="1" stop-color="#939392"/></linearGradient>
      <linearGradient id="flume-black"><stop stop-color="#141619"/><stop offset=".48" stop-color="#343538"/><stop offset="1" stop-color="#17181b"/></linearGradient>
    </defs>
    <ellipse cx="120" cy="144" rx="95" ry="4" fill="#10151d" opacity=".15"/>
    ${model==='flume_1_f1100'?`
      <rect x="10" y="58" width="220" height="39" rx="8" fill="#1c1e22"/>
      <path d="M19 65v25m202-25v25" stroke="#55565a" stroke-width="5"/>
      <rect x="34" y="7" width="172" height="136" rx="7" fill="url(#flume-black)" stroke="#08090a" stroke-width="2"/>
      <rect x="49" y="23" width="142" height="104" rx="4" fill="#403b3c" stroke="#161619"/>
      ${[15,135].map(y=>[43,77,120,163,197].map(x=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#090a0c" stroke="#424347"/>`).join('')).join('')}
      ${[42,198].map(x=>[52,88].map(y=>`<circle cx="${x}" cy="${y}" r="5" fill="#0b0b0c"/>`).join('')).join('')}
      <g fill="#e3dedb" font-family="sans-serif"><text x="58" y="41" font-size="14">flume</text>
        <text x="58" y="54" font-size="6">Flume Sensor</text><text x="106" y="71" font-size="8">Model F1100</text></g>
      <path d="M106 79h55m-55 6h43m-43 6h49" stroke="#b7b2ae" stroke-width="1.5"/>
    `:`
      <rect x="41" y="130" width="158" height="13" rx="4" fill="#656569"/>
      <rect x="85" y="130" width="70" height="13" rx="3" fill="#afafad"/>
      <rect x="15" y="10" width="210" height="126" rx="13" fill="url(#flume-case)" stroke="#939391"/>
      <path d="M23 21L63 39H177L217 21V124L177 107H63L23 124Z" fill="#bdbdbb" opacity=".6"/>
      <rect x="63" y="39" width="114" height="68" rx="4" fill="#b9b9b7"/>
      <path d="M40 12v7h39v-7m82 0v7h39v-7" fill="#a6a6a4" stroke="#8b8c8a"/>
      <path d="M79 78q1-13 10-13h10l-3 6H86l-2 7Z" fill="#eeeeef"/>
      <path d="M79 79q0-6 7-6l-2 7q-4 4-5-1" fill="#25a4c4"/>
      <text x="105" y="80" fill="#efeff1" font-size="20" font-family="sans-serif">flume</text>
    `}
  </svg>`;
  const MONITOR_CSS=WG_CSS+`
    .flume-front,.hw-front{width:100%;max-width:225px;max-height:158px;margin:auto}
    .compact .flume-front,.compact .hw-front{max-height:108px}
    .meter-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,108px),1fr));gap:6px}
    .meter-list .wg-tile{border-bottom:2px solid transparent}
    .meter-list .reported{border-bottom-color:#449fc4}
    @keyframes meter-update{from{background:#49b9e338}}
    @media(prefers-reduced-motion:no-preference){:host(:not([meter-offscreen])) .changed{animation:meter-update .65s ease-out}}
  `;
  const WG_ART=()=>`<svg class="wg-svg" viewBox="65 0 125 176" role="img" aria-label="Watergate Sonic Valve 2.0, front view">
      <defs><linearGradient id="wg-body"><stop offset="0" stop-color="#4a4b4e"/><stop offset=".07" stop-color="#303135"/><stop offset=".18" stop-color="#26272a"/><stop offset=".88" stop-color="#2b2c2f"/><stop offset="1" stop-color="#454649"/></linearGradient>
      <linearGradient id="wg-handle" x2=".5" y2="1"><stop offset="0" stop-color="#414246"/><stop offset=".42" stop-color="#303135"/><stop offset="1" stop-color="#232428"/></linearGradient>
      <linearGradient id="wg-thread"><stop offset="0" stop-color="#202124"/><stop offset=".27" stop-color="#353638"/><stop offset=".64" stop-color="#1c1d20"/><stop offset="1" stop-color="#404144"/></linearGradient></defs>
      <g class="wg-hardware" data-model="WA01A A-01" data-finish="graphite">
      <ellipse cx="115" cy="167" rx="30" ry="3" fill="#101418" opacity=".25"/>
      <rect x="101" y="5" width="28" height="16" rx="2" fill="url(#wg-thread)"/>
      <rect x="101" y="151" width="28" height="16" rx="2" fill="url(#wg-thread)"/>
      ${[8,11,14,17,154,157,160,163].map(y=>`<path d="M102 ${y}h26" stroke="#101114" stroke-width="1"/><path d="M104 ${y+.8}h22" stroke="#494a4b" stroke-width=".5"/>`).join('')}
      <path d="M100 20h30l4 5v7H96v-7Z M96 145h38v7l-4 4h-30l-4-4Z" fill="#292a2e" stroke="#18191c" stroke-width=".8"/>
      <rect x="95" y="29" width="40" height="123" rx="2" fill="url(#wg-body)" stroke="#17181b" stroke-width=".8"/>
      <path d="M97 31h36M97 150h36" stroke="#55565a" stroke-width=".7" opacity=".6"/>
      <path d="M95 69h40v82H95Z" fill="#1b1c20" opacity=".6"/>
      <path d="M115 70C103 70 96 79 96 90v57h23c9 0 15-7 15-17V91c0-12-7-21-19-21Z" fill="url(#wg-handle)" stroke="#252629" stroke-width=".9"/>
      <path d="M131 130c0 8-5 13-12 14" fill="none" stroke="#55565a" stroke-width=".8" opacity=".7"/>
      <circle cx="115" cy="91" r="10.8" fill="#242528" stroke="#525b61" stroke-width="1.35"/>
      <circle cx="115" cy="91" r="9" fill="#2d2f32" stroke="#181a1b" stroke-width=".5"/>
      <text x="115" y="112" fill="#535458" text-anchor="middle" font-size="5.5" letter-spacing=".4" transform="rotate(90 115 112)">SONIC</text>
      <path d="M99 73h4 M128 143h4" stroke="#55565a" stroke-width=".75"/>
      </g>
      <!-- Off-device abstract, measured signed flow; no claim of physical indicator/handle movement. -->
      <g class="wg-direction"><path class="wg-flow" d="M169 65l5 5 5-5"/><path class="wg-flow" d="M169 76l5 5 5-5"/><path class="wg-flow" d="M169 87l5 5 5-5"/></g>
    </svg>`;
  const wgConfig=c=>{
    if(!wgModel(c))return c;
    const out={...c};
    for(const k of ['entity_today','entity_cost','entity_leak','extra_tiles','extra_controls','tap_action','hold_action','double_tap_action','title_tap_action','title_hold_action','title_double_tap_action','status_tap_action','status_hold_action','status_double_tap_action','image','hot_water','leak_minutes','freeze_threshold','flow_threshold'])delete out[k];
    return out;
  };
  const WG_FIELDS=[
    ['entity_flow','flow','volume_flow_rate',['l/min','l/h','l/s','m³/h','m3/h','m³/min','gal/min','gpm','gal/h','ft³/min'],1],
    ['entity_index','index','water',['l','m³','m3','gal','ft³'],2],
    ['entity_temperature','temperature','temperature',['°c','°f','k'],1],
    ['entity_pressure','pressure','pressure',['mbar','hpa','bar','kpa','pa','psi'],1],
    ['entity_voltage','battery_voltage','voltage',['v','mv'],2],
  ];
  const TILES = [['flow', 'mdi:water-pump', 'show_flow'], ['today', 'mdi:water', 'show_today'], ['index', 'mdi:counter', 'show_index'], ['cost', 'mdi:cash', 'show_cost'],
    ['temperature', 'mdi:thermometer', 'show_temperature'], ['pressure', 'mdi:gauge', 'show_pressure']];

  class ApplianceWaterMeterCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if(monitorModel(c))return {};
      if(wgModel(c)) {
        if(Array.isArray(c.device)&&c.device.length!==1)return {};
        return {entity_flow:'watergate.sensor@volume_flow_rate+one',entity_index:'watergate.sensor@water:water_meter_volume!negative+one',entity_temperature:'watergate.sensor@temperature:water_temperature+one',entity_pressure:'watergate.sensor@pressure:water_pressure+one',entity_voltage:'watergate.sensor@voltage:battery_voltage+one'};
      }
      return {
        _: 'cost temperature',
        entity_index: 'sensor@water:total_liter_m3|total_water|water_meter_volume|water_total|flow_statistics_overall|consumption_total;sensor@water!available|remaining|capacity|today|daily|day|month|year|week|average|once|reset+one',
        entity_flow: 'sensor@volume_flow_rate:active_liter_lpm|current_flow_rate|water_flow_rate|flow_statistics_current|water_flow!peak|max;sensor@volume_flow_rate+one',
        entity_today: 'sensor@water:today|water_used_today|daily_consumption|daily_usage|daily_total_water_use|consumption_day|water_usage_day', entity_pressure: 'sensor@pressure!high|low|max|min',
        entity_leak: 'binary_sensor@moisture+all;binary_sensor:leak|water_leak+all',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), st = (i) => hass.states[i].attributes || {};
      const water = (i) => /(eau|water|wasser|compteur|meter)/i.test(i);
      return {
        entity_index: ids.find((i) => i.startsWith('sensor.') && st(i).device_class === 'water' && st(i).state_class === 'total_increasing') || ids.find((i) => i.startsWith('sensor.') && st(i).device_class === 'water') || '',
        entity_flow: ids.find((i) => i.startsWith('sensor.') && water(i) && /(flow|debit|débit|rate)/i.test(i)) || '',
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_flow: true, show_today: true, show_index: true, show_cost: true, show_temperature: true, show_pressure: true, leak_minutes: 60, flow_threshold: 0.05, freeze_threshold: 3, ...wgConfig(c) };
      if(wgModel(c))this._c=wgConfig(this._c);
      if(monitorModel(c))this._c=monitorConfig(c);
      this._watchMeter();
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch || wgModel(this._c) || monitorModel(this._c)) this._render(); }
    connectedCallback() { this._watchMeter();this._tick = setInterval(() => { if (this._hass && this._c) this._render(); }, 20000); }
    disconnectedCallback() { this._meterObserver?.disconnect();clearInterval(this._tick); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    // volume en litres et débit en L/min, quelle que soit l'unité du capteur
    _liters(id, d = 'm³') { const v = this._num(id); return isNaN(v) ? NaN : v * (VOL[this._unit(id, d).toLowerCase()] ?? 1); }
    _lpm(id) { const v = this._num(id); return isNaN(v) ? NaN : v * (FLOW[this._unit(id, 'L/min').toLowerCase().replace('litre', 'l').replace('liter', 'l')] ?? 1); }
    // décimales des roues des litres (0 à 2)
    _dec() { const n = Math.round(Number(this._c && this._c.dial_decimals)); return n >= 1 ? Math.min(2, n) : 0; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _vol(l) { return isNaN(l) ? ['--', 'L'] : l >= 10000 ? [this._fmt(l / 1000, 1), 'm³'] : [this._fmt(l, 0), 'L']; }
    // température ramenée en °C quel que soit l'unité du capteur (°F, K)
    _celsius(id) {
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = this._unit(id, '°C').toLowerCase().replace(/[°\s]/g, '');
      return u === 'f' ? (v - 32) / 1.8 : u === 'k' ? v - 273.15 : v;
    }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="wmtitle"></div><div class="badge" id="wmbadge"></div></div>
        ${SVG(this._c.name || this._t('name'), this._dec())}
        <div class="alert" id="wmalert"></div>
        <div class="ctl" id="wmctl"><button><ha-icon icon="mdi:valve"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_index || this._c.entity_flow));
      root.querySelector('#wmctl button').addEventListener('click', () => {
        const id = this._c.entity_valve; if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        const run = () => this._hass.callService(['switch', 'valve', 'input_boolean'].includes(dom) ? dom : 'homeassistant', 'toggle', { entity_id: id });
        // vanne d'arrivée d'eau : confirmation « Annuler / OK », sauf confirm_actions: false
        if (this._c.confirm_actions !== false) window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run); else run();
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ flow: c.entity_flow || c.entity_index, today: c.entity_today, index: c.entity_index, cost: c.entity_cost, temperature: c.entity_temperature, pressure: c.entity_pressure }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c, now = Date.now();
      const idx = this._liters(c.entity_index);
      // débit : capteur dédié, sinon déduit de l'index (litres écoulés depuis le dernier changement)
      let flow = this._lpm(c.entity_flow);
      if (!c.entity_flow && !isNaN(idx)) {
        if (this._lastIdx == null) { this._lastIdx = idx; this._lastAt = now; this._dflow = 0; }
        else if (idx !== this._lastIdx) {
          const min = Math.max(.1, (now - this._lastAt) / 60000);
          this._dflow = idx > this._lastIdx ? (idx - this._lastIdx) / min : 0;
          this._lastIdx = idx; this._lastAt = now;
        } else if (now - this._lastAt > 3 * 60000) this._dflow = 0;
        flow = this._dflow;
      }
      const thr = Number(c.flow_threshold) || 0;
      const moving = !isNaN(flow) && flow > thr;
      // écoulement continu : depuis quand l'eau coule sans interruption
      if (moving) { if (!this._flowSince) this._flowSince = now; } else this._flowSince = 0;
      // sondes de fuite : une ou plusieurs ; « fuite » dès qu'au moins une est mouillée
      const leakIds = asList(c.entity_leak), leakS = leakIds.some((i) => this._st(i));
      const wet = leakIds.filter((i) => { const s = this._st(i); return !!s && /^(on|wet|leak|detected|true)$/i.test(String(s.state)); });
      const leakSensor = wet.length > 0;
      // alerte gel : seuil en °C, 0 / vide = désactivée
      const fthr = Number(c.freeze_threshold), temp = this._celsius(c.entity_temperature);
      const freeze = !!fthr && !isNaN(temp) && temp < fthr;
      const leakLong = moving && this._flowSince && now - this._flowSince > Number(c.leak_minutes) * 60000 && Number(c.leak_minutes) > 0;
      const valveS = this._st(c.entity_valve), valveClosed = !!valveS && /^(off|closed|closing)$/i.test(String(valveS.state));
      const anyId = [c.entity_index, c.entity_flow, c.entity_today].filter(Boolean);
      const usable = anyId.some((i) => { const s = this._st(i); return s && !/^(unavailable|unknown)$/i.test(String(s.state)); });
      let st = !usable && !leakS ? 'unavailable' : leakSensor || leakLong ? 'leak' : freeze ? 'freeze' : valveClosed ? 'valve_closed' : moving ? 'flowing' : 'idle';
      return { st, idx, flow, moving, leakSensor, leakLong, valveS, valveClosed, wet, freeze };
    }

    _renderWG() {
      const c=this._c,h=this._hass||{};
      if(!this._built) {
        const root=this.shadowRoot||this.attachShadow({mode:'open'});
        root.innerHTML=`<style>${WG_CSS}</style><ha-card class="${c.animations===false?'wg-noanim':''}">
        <div class="wg-title">${esc(c.name||'Watergate Sonic 2.0')}</div>
        <div class="wg-art">${WG_ART()}</div><div class="wg-list" id="wg-fields"></div></ha-card>`;
        this._root=root;this._card=root.querySelector('ha-card');this._built=true;
      }
      const valid=(id,dom,dc)=>{
        if(typeof id!=='string'||!id.startsWith(dom+'.'))return null;
        const reg=h.entities?.[id],s=h.states?.[id];
        if(reg && reg.platform!=='watergate')return null;
        if(dc==="water"&&dom==="sensor"&&reg?.translation_key&&reg.translation_key!=="water_meter_volume")return null;
        if(!s||s.attributes?.device_class!==dc)return null;
        // When selected device is available in registry, never mix another device's readings.
        const devices=Array.isArray(c.device)?c.device:c.device?[c.device]:[];
        if(reg&&devices.length&&!devices.includes(reg.device_id))return null;
        return s;
      };
      const rows=WG_FIELDS.filter(([key])=>c[key]&&c['show_'+key.slice(7)]!==false).map(([key,label,dc,units,dec])=>{
        const s=valid(c[key],'sensor',dc),u=String(s?.attributes?.unit_of_measurement??''),num=typeof s?.state==='string'&&/^[-+]?(?:[0-9]+(?:[.][0-9]*)?|[.][0-9]+)$/.test(s.state)?Number(s.state):NaN;
        const n=Number.isFinite(num)&&units.includes(u.toLowerCase())?num:null;
        return {key,label,n,u:n===null?'':u,dec};
      });
      const f=rows.find(r=>r.key==='entity_flow'),n=f?.n,flowState=n==null?'unavailable':n===0?'idle':'flowing';
      const valveS=valid(c.entity_valve,'valve','water'),v=valveS?.state,valve=['open','closed','opening','closing'].includes(v)?v:'unavailable';
      const available=rows.some(r=>r.n!==null)||valve!=='unavailable';
      const svg=this._root.querySelector('.wg-svg');
      svg.setAttribute('class','wg-svg '+(available?flowState==='unavailable'?'unknown':flowState:'unavailable')+(n<0?' reverse':''));
      this._card.dataset.state=flowState;this._card.dataset.valve=valve;
      const row=(label,value,state='')=>`<div class="wg-tile" data-state="${esc(state)}"><div class="wg-l">${esc(label)}</div><div class="wg-v">${esc(value)}</div></div>`;
      const values=rows.map(r=>row(this._t(r.label),r.n==null?'—':this._fmt(r.n,r===f?6:r.dec)+' '+r.u,r===f?flowState:''));
      if(c.entity_valve)values.push(row(this._t('water_valve'),this._t(valve),valve));
      if(!values.length)values.push(row(this._t('flow'),'—','unavailable'));
      this._root.getElementById('wg-fields').innerHTML=values.join('');
    }

    _watchMeter(){
      this._meterObserver?.disconnect();
      if(!this.isConnected||!monitorModel(this._c)||typeof IntersectionObserver==='undefined')return;
      this._meterObserver??=new IntersectionObserver(entries=>this.toggleAttribute('meter-offscreen',!entries.at(-1).isIntersecting));
      this._meterObserver.observe(this);
    }
    _renderMonitor(){
      const c=this._c;
      if(!this._built){
        const root=this.shadowRoot||this.attachShadow({mode:'open'});
        root.innerHTML=`<style>${MONITOR_CSS}</style><ha-card class="${c.compact||c.layout==='compact'?'compact':''}">
          <div class="wg-title">${esc(c.name||MONITORS[c.model])}</div>${meterArt(c.model)}<div class="meter-list"></div></ha-card>`;
        this._root=root;this._card=root.querySelector('ha-card');this._built=true;
      }
      const list=this._root.querySelector('.meter-list'),rows=meterReports(c,this._hass);
      if(!rows.length)list.textContent=this._t('unavailable');
      for(const {key,value} of rows){
        let tile=list.querySelector('[data-key="'+key+'"]');
        if(!tile){
          tile=document.createElement('div');tile.dataset.key=key;tile.className='wg-tile';
          tile.innerHTML='<div class="wg-l"></div><div class="wg-v"></div>';list.append(tile);
          tile.addEventListener('animationend',()=>tile.classList.remove('changed'));
        }
        tile.querySelector('.wg-l').textContent=this._l(key)+(key==='flow'&&!homeWizard(c)?' · 1 min':'');
        const v=tile.querySelector('.wg-v');
        if(v.textContent!==(value||'—')){
          tile.classList.toggle('changed',!!value&&tile.classList.contains('reported')&&c.animations!==false&&!this.hasAttribute('meter-offscreen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
          v.textContent=value||'—';
        }
        tile.classList.toggle('reported',!!value);
      }
    }

    _render() {
      if(monitorModel(this._c))return this._renderMonitor();
      if(wgModel(this._c))return this._renderWG();
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, idx, flow, moving, leakSensor, leakLong, valveS, valveClosed, wet, freeze } = this._compute();
      card.className = `${st}${c.hot_water === true ? ' hot' : ''}${moving ? ' moving' : ''}${c.animations === false ? ' noanim' : ''}`;
      // vitesse de l'étoile : un tour par seconde à 6 L/min, bornée
      card.style.setProperty('--spd', `${Math.max(.15, Math.min(4, 6 / Math.max(.1, flow || 0))).toFixed(2)}s`);
      // totalisateur : 5 chiffres de m³ et 3 chiffres de litres
      const dd = this._dec(), f = 10 ** dd, tot = isNaN(idx) ? 0 : Math.max(0, Math.floor(idx * f + 1e-6)), L = Math.floor(tot / f);
      const m3 = String(Math.floor(L / 1000) % 100000).padStart(5, '0'), li = String(L % 1000).padStart(3, '0') + (dd ? String(tot % f).padStart(dd, '0') : '');
      r.querySelectorAll('.wm-d').forEach((el, i) => { el.textContent = m3[i]; });
      r.querySelectorAll('.wm-l').forEach((el, i) => { el.textContent = li[i]; });
      // textes du cadran modifiables avec labels (unit_m3, unit_l) ; police réduite si le texte est long
      const um = r.querySelector('.wm-um'), ul = r.querySelector('.wm-ul'), tm = this._l('unit_m3'), tl = this._l('unit_l');
      um.textContent = tm; um.setAttribute('font-size', tm.length > 8 ? 3.2 : tm.length > 4 ? 4 : 5);
      ul.textContent = tl; ul.setAttribute('font-size', tl.length > 6 ? 2.6 : tl.length > 3 ? 3.2 : 4);

      r.getElementById('wmtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('wmbadge');
      badge.textContent = st === 'flowing' ? `${this._fmt(flow, 1)} L/min` : this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('wmalert');
      const tempRaw = this._num(c.entity_temperature), tempTxt = `${this._fmt(tempRaw, 1)} ${this._unit(c.entity_temperature, '°C')}`;
      const names = wet.map((i) => this._st(i)?.attributes?.friendly_name || i).join(', ');
      const frostOnly = freeze && !leakSensor && !leakLong;
      al.textContent = leakSensor ? (names ? this._t('leak_detected_by').replace('{n}', names) : this._t('leak_detected'))
        : leakLong ? this._t('leak_continuous').replace('{n}', String(c.leak_minutes))
        : freeze ? this._t('freeze_risk').replace('{t}', tempTxt) : '';
      al.classList.toggle('on', !!al.textContent);
      al.classList.toggle('frost', frostOnly);

      const ctl = r.getElementById('wmctl'), btn = ctl.querySelector('button');
      ctl.classList.toggle('hide', !c.entity_valve);
      btn.classList.toggle('closed', valveClosed);
      btn.querySelector('span').textContent = this._t(valveClosed ? 'open_valve' : 'close_valve');
      btn.disabled = !valveS;

      const today = this._liters(c.entity_today, 'L'), cost = this._num(c.entity_cost);
      const [tv0, tu] = this._vol(today), td = c.today_decimals === '' || c.today_decimals == null ? NaN : Number(c.today_decimals);
      const tv = isNaN(td) || isNaN(today) ? tv0 : this._fmt(tu === 'm³' ? today / 1000 : today, td);
      // tuile Index : unité du capteur (auto : litres si le capteur est en litres, sinon m³), ou index_unit: L / m³
      const iu = String(c.index_unit || 'auto').toLowerCase(), srcU = this._unit(c.entity_index, 'm³').toLowerCase();
      const useL = iu === 'l' || (iu === 'auto' && /^(l|litre|litres|liter|liters)$/.test(srcU));
      const idd = c.index_decimals === '' || c.index_decimals == null ? (useL ? 0 : 3) : Number(c.index_decimals);
      // pression : unité du capteur, sans conversion ; 0 décimale pour psi/kPa/hPa/mbar/mmHg/Pa, sinon 2
      const pU = this._unit(c.entity_pressure, 'bar'), pD = /^(psi|kpa|hpa|mbar|mmhg|pa)$/i.test(pU) ? 0 : 2;
      const V = {
        flow: [c.entity_flow || c.entity_index, isNaN(flow) ? '--' : this._fmt(flow, 1), 'L/min'],
        today: [c.entity_today, tv, tu],
        index: [c.entity_index, this._fmt(useL ? idx : idx / 1000, idd), useL ? 'L' : 'm³'],
        cost: [c.entity_cost, this._fmt(cost, 2), this._unit(c.entity_cost, window.applianceCurrency(c, this._hass))],
        temperature: [c.entity_temperature, this._fmt(tempRaw, 1), this._unit(c.entity_temperature, '°C')],
        pressure: [c.entity_pressure, this._fmt(this._num(c.entity_pressure), pD), pU],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', k === 'flow' && st === 'leak');
        el.classList.toggle('cold', k === 'temperature' && freeze);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceWaterMeterCard);

  /* ---- éditeur visuel ---- */
  class ApplianceWaterMeterCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const previous=this._c.model;
          this._c=monitorModel(e.detail.value)?monitorConfig(e.detail.value):e.detail.value;
          if(previous!==this._c.model)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain, extra) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(extra || {}) } } });
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = monitorModel(this._c)?monitorConfig(this._c):{ ...this._c, entity_leak: asList(this._c && this._c.entity_leak) }; // le form attend un array
      const model={name:'model',selector:{select:{mode:'dropdown',options:[
        {value:'',label:window.applianceEditorLabel('model_drawing',this._hass)},
        {value:'watergate_sonic_2',label:'Watergate Sonic 2.0 (WA01A A-01)'},
        ...Object.entries(MONITORS).map(([value,label])=>({value,label}))
      ]}}};
      this._form.schema = monitorModel(this._c)?[
        {name:'name',selector:{text:{}}},model,
        ent('entity_flow','sensor',{device_class:'volume_flow_rate',integration:homeWizard(this._c)?'homewizard':'flume'}),
        ent(homeWizard(this._c)?'entity_index':'entity_today','sensor',{device_class:'water',integration:homeWizard(this._c)?'homewizard':'flume'}),
        {name:'compact',selector:{boolean:{}}},bool('animations'),window.applianceLanguageField(T)
      ]:wgModel(this._c)?[
        {name:'device',selector:{device:{multiple:false}}},{name:'name',selector:{text:{}}},
        model,
        ent('entity_flow','sensor',{device_class:'volume_flow_rate'}),ent('entity_index','sensor',{device_class:'water'}),
        ent('entity_temperature','sensor',{device_class:'temperature'}),ent('entity_pressure','sensor',{device_class:'pressure'}),ent('entity_voltage','sensor',{device_class:'voltage'}),ent('entity_valve','valve',{device_class:'water'}),
        bool('animations'),window.applianceLanguageField(T),
      ]:[
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        model,
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_index', 'sensor'), ent('entity_flow', 'sensor'), ent('entity_today', 'sensor'), ent('entity_cost', ['sensor', 'input_number']),
        ent('entity_temperature', 'sensor', { device_class: 'temperature' }), ent('entity_pressure', 'sensor', { device_class: 'pressure' }),
        ent('entity_leak', ['binary_sensor', 'input_boolean'], { multiple: true }), ent('entity_valve', ['valve', 'switch', 'input_boolean']),
        { name: 'hot_water', selector: { boolean: {} }, default: false },
        { name: 'index_unit', default: 'auto', selector: { select: { mode: 'dropdown', options: [{ value: 'auto', label: 'Auto' }, { value: 'L', label: 'L' }, { value: 'm³', label: 'm³' }] } } },
        { name: 'dial_decimals', selector: { number: { min: 0, max: 2, step: 1, mode: 'box' } } },
        { type: 'grid', name: '', schema: [{ name: 'today_decimals', selector: { number: { min: 0, max: 3, step: 1, mode: 'box' } } }, { name: 'index_decimals', selector: { number: { min: 0, max: 3, step: 1, mode: 'box' } } }] },
        { type: 'grid', name: '', schema: [num('leak_minutes', 0, 1440, 5, 60, 'min'), num('flow_threshold', 0, 5, 0.01, 0.05, 'L/min'), num('freeze_threshold', -10, 15, 0.5, 3, '°C')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_flow'), bool('show_today'), bool('show_index'), bool('show_cost'), bool('show_temperature'), bool('show_pressure'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => wgModel(this._c)&&s.name==='entity_valve' ? (T[window.applianceLang(T,this._c,this._hass)]?.water_valve || T.en.water_valve) : window.applianceEditorLabel(s.name==='model'?'model_drawing':s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceWaterMeterCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Compteur d'eau animé : totalisateur, débit, consommation du jour, coût, alerte fuite et vanne d'arrêt.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
