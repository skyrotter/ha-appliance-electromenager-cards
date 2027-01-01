/* Carte « Qualité de l'air » — custom:appliance-air-quality-card
 * Moniteur de qualité de l'air : CO₂, particules (PM0.3 à PM10), COV / TVOC, NOx, formaldéhyde, gaz (CO, NO₂, O₃, propane, O₂), radon, humidité, température,
 * pression, bruit, luminosité (tout est facultatif).
 *   - Indicateur central : un visage dans un anneau qui passe de « Bon » à « Mauvais » selon le pire polluant (CO₂, PM, COV, NOx, gaz, radon…) ;
 *     l'humidité, la température, la pression, le bruit, la luminosité et l'O₂ ne comptent pas dans l'indicateur. Particules en suspension qui s'agitent quand l'air se dégrade,
 *     étincelles quand il est bon.
 *   - Une tuile par mesure : valeur colorée selon des seuils, mini-courbe 24 h.
 *   - Courbe 24 h de la mesure choisie (un clic sur une tuile), avec les bandes de seuils colorées et une infobulle au survol.
 * L'historique vient du recorder de Home Assistant (history/history_during_period), complété par les valeurs vues en direct.
 */
(() => {
  const TAG = 'appliance-air-quality-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"unknown":"Unknown","v_front":"Front","v_side":"Side","name":"Air quality","good":"Good","moderate":"Moderate","poor":"Poor","bad":"Bad","unavailable":"Unavailable","all_good":"All indicators are good","main":"Main pollutant","last24":"last 24 h","now":"now","loading":"Loading history…","no_history":"No history available","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyde","humidity":"Humidity","temperature":"Temperature","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (long term)","propane":"Propane","o2":"Oxygen (O₂)","pressure":"Pressure","noise":"Noise","illuminance":"Illuminance","more_sensors":"Additional sensors","model_face":"Animated face (default)"},"cs":{"unknown":"Neznámé","v_front":"Zepředu","v_side":"Z boku","name":"Kvalita vzduchu","good":"Dobrá","moderate":"Střední","poor":"Špatná","bad":"Velmi špatná","unavailable":"Nedostupné","all_good":"Všechny ukazatele jsou dobré","main":"Hlavní znečišťující látka","last24":"posledních 24 h","now":"nyní","loading":"Načítání historie…","no_history":"Historie není k dispozici","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyd","humidity":"Vlhkost","temperature":"Teplota","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (dlouhodobý)","propane":"Propan","o2":"Kyslík (O₂)","pressure":"Tlak","noise":"Hluk","illuminance":"Osvětlení","more_sensors":"Další senzory","model_face":"Animovaný obličej (výchozí)"},"da":{"unknown":"Ukendt","v_front":"Forfra","v_side":"Fra siden","name":"Luftkvalitet","good":"God","moderate":"Moderat","poor":"Dårlig","bad":"Meget dårlig","unavailable":"Utilgængelig","all_good":"Alle indikatorer er gode","main":"Hovedforurening","last24":"seneste 24 t","now":"nu","loading":"Indlæser historik…","no_history":"Ingen historik tilgængelig","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyd","humidity":"Luftfugtighed","temperature":"Temperatur","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (langtids)","propane":"Propan","o2":"Ilt (O₂)","pressure":"Tryk","noise":"Støj","illuminance":"Belysningsstyrke","more_sensors":"Yderligere sensorer","model_face":"Animeret ansigt (standard)"},"de":{"unknown":"Unbekannt","v_front":"Vorne","v_side":"Seite","name":"Luftqualität","good":"Gut","moderate":"Mäßig","poor":"Schlecht","bad":"Sehr schlecht","unavailable":"Nicht verfügbar","all_good":"Alle Werte sind gut","main":"Hauptschadstoff","last24":"letzte 24 h","now":"jetzt","loading":"Verlauf wird geladen …","no_history":"Kein Verlauf verfügbar","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyd","humidity":"Luftfeuchtigkeit","temperature":"Temperatur","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (Langzeit)","propane":"Propan","o2":"Sauerstoff (O₂)","pressure":"Druck","noise":"Lärm","illuminance":"Helligkeit","more_sensors":"Weitere Sensoren","model_face":"Animiertes Gesicht (Standard)"},"es":{"unknown":"Desconocido","v_front":"Frente","v_side":"Lateral","name":"Calidad del aire","good":"Buena","moderate":"Moderada","poor":"Mala","bad":"Muy mala","unavailable":"No disponible","all_good":"Todos los indicadores están bien","main":"Contaminante principal","last24":"últimas 24 h","now":"ahora","loading":"Cargando el historial…","no_history":"No hay historial disponible","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"COV","hcho":"Formaldehído","humidity":"Humedad","temperature":"Temperatura","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radón","radon_long_term":"Radón (largo plazo)","propane":"Propano","o2":"O₂","pressure":"Presión","noise":"Ruido","illuminance":"Iluminancia","more_sensors":"Sensores adicionales","model_face":"Cara animada (predeterminada)"},"fr":{"unknown":"Inconnu","v_front":"Face","v_side":"Côté","name":"Qualité de l'air","good":"Bon","moderate":"Moyen","poor":"Médiocre","bad":"Mauvais","unavailable":"Indisponible","all_good":"Tous les indicateurs sont bons","main":"Polluant principal","last24":"24 dernières heures","now":"maintenant","loading":"Chargement de l'historique…","no_history":"Aucun historique disponible","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"COV","hcho":"Formaldéhyde","humidity":"Humidité","temperature":"Température","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (long terme)","propane":"Propane","o2":"Oxygène (O₂)","pressure":"Pression","noise":"Bruit","illuminance":"Luminosité","more_sensors":"Capteurs supplémentaires","model_face":"Visage animé (par défaut)"},"hu":{"unknown":"Ismeretlen","v_front":"Elölről","v_side":"Oldalról","name":"Levegőminőség","good":"Jó","moderate":"Közepes","poor":"Gyenge","bad":"Rossz","unavailable":"Nem elérhető","all_good":"Minden mutató jó","main":"Fő szennyező","last24":"utolsó 24 óra","now":"most","loading":"Előzmények betöltése…","no_history":"Nincs elérhető előzmény","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehid","humidity":"Páratartalom","temperature":"Hőmérséklet","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (hosszú távú)","propane":"Propán","o2":"Oxigén (O₂)","pressure":"Nyomás","noise":"Zaj","illuminance":"Megvilágítás","more_sensors":"További érzékelők","model_face":"Animált arc (alapértelmezett)"},"it":{"unknown":"Sconosciuto","v_front":"Fronte","v_side":"Lato","name":"Qualità dell'aria","good":"Buona","moderate":"Moderata","poor":"Scadente","bad":"Cattiva","unavailable":"Non disponibile","all_good":"Tutti gli indicatori sono buoni","main":"Inquinante principale","last24":"ultime 24 h","now":"ora","loading":"Caricamento dello storico…","no_history":"Nessuno storico disponibile","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldeide","humidity":"Umidità","temperature":"Temperatura","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (lungo termine)","propane":"Propano","o2":"Ossigeno (O₂)","pressure":"Pressione","noise":"Rumore","illuminance":"Illuminamento","more_sensors":"Sensori aggiuntivi","model_face":"Faccina animata (predefinita)"},"nb":{"unknown":"Ukjent","v_front":"Forfra","v_side":"Fra siden","name":"Luftkvalitet","good":"God","moderate":"Moderat","poor":"Dårlig","bad":"Svært dårlig","unavailable":"Utilgjengelig","all_good":"Alle indikatorer er gode","main":"Hovedforurensning","last24":"siste 24 t","now":"nå","loading":"Laster historikk …","no_history":"Ingen historikk tilgjengelig","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyd","humidity":"Fuktighet","temperature":"Temperatur","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (langtid)","propane":"Propan","o2":"Oksygen (O₂)","pressure":"Trykk","noise":"Støy","illuminance":"Belysningsstyrke","more_sensors":"Flere sensorer","model_face":"Animert ansikt (standard)"},"nl":{"unknown":"Onbekend","v_front":"Voorkant","v_side":"Zijkant","name":"Luchtkwaliteit","good":"Goed","moderate":"Matig","poor":"Slecht","bad":"Zeer slecht","unavailable":"Niet beschikbaar","all_good":"Alle indicatoren zijn goed","main":"Hoofdvervuiler","last24":"laatste 24 u","now":"nu","loading":"Geschiedenis laden…","no_history":"Geen geschiedenis beschikbaar","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyde","humidity":"Vochtigheid","temperature":"Temperatuur","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (lange termijn)","propane":"Propaan","o2":"Zuurstof (O₂)","pressure":"Druk","noise":"Geluid","illuminance":"Verlichtingssterkte","more_sensors":"Extra sensoren","model_face":"Geanimeerd gezicht (standaard)"},"pl":{"unknown":"Nieznany","v_front":"Przód","v_side":"Bok","name":"Jakość powietrza","good":"Dobra","moderate":"Umiarkowana","poor":"Słaba","bad":"Zła","unavailable":"Niedostępna","all_good":"Wszystkie wskaźniki w normie","main":"Główny zanieczyszczacz","last24":"ostatnie 24 h","now":"teraz","loading":"Ładowanie historii…","no_history":"Brak dostępnej historii","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyd","humidity":"Wilgotność","temperature":"Temperatura","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (długoterminowy)","propane":"Propan","o2":"Tlen (O₂)","pressure":"Ciśnienie","noise":"Hałas","illuminance":"Natężenie światła","more_sensors":"Dodatkowe czujniki","model_face":"Animowana buźka (domyślnie)"},"pt-BR":{"unknown":"Desconhecido","v_front":"Frente","v_side":"Lateral","name":"Qualidade do ar","good":"Boa","moderate":"Moderada","poor":"Ruim","bad":"Péssima","unavailable":"Indisponível","all_good":"Todos os indicadores estão bons","main":"Poluente principal","last24":"últimas 24 h","now":"agora","loading":"Carregando o histórico…","no_history":"Sem histórico disponível","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"COV","hcho":"Formaldeído","humidity":"Umidade","temperature":"Temperatura","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radônio","radon_long_term":"Radônio (longo prazo)","propane":"Propano","o2":"O₂","pressure":"Pressão","noise":"Ruído","illuminance":"Luminosidade","more_sensors":"Sensores adicionais","model_face":"Rosto animado (padrão)"},"pt-PT":{"unknown":"Desconhecido","v_front":"Frente","v_side":"Lado","name":"Qualidade do ar","good":"Boa","moderate":"Moderada","poor":"Fraca","bad":"Má","unavailable":"Indisponível","all_good":"Todos os indicadores são bons","main":"Poluente principal","last24":"últimas 24 h","now":"agora","loading":"A carregar o histórico…","no_history":"Sem histórico disponível","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"COV","hcho":"Formaldeído","humidity":"Humidade","temperature":"Temperatura","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radão","radon_long_term":"Radão (longo prazo)","propane":"Propano","o2":"O₂","pressure":"Pressão","noise":"Ruído","illuminance":"Luminosidade","more_sensors":"Sensores adicionais","model_face":"Rosto animado (predefinido)"},"ro":{"unknown":"Necunoscut","v_front":"Față","v_side":"Lateral","name":"Calitatea aerului","good":"Bună","moderate":"Moderată","poor":"Slabă","bad":"Proastă","unavailable":"Indisponibil","all_good":"Toți indicatorii sunt buni","main":"Poluant principal","last24":"ultimele 24 h","now":"acum","loading":"Se încarcă istoricul…","no_history":"Niciun istoric disponibil","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"COV","hcho":"Formaldehidă","humidity":"Umiditate","temperature":"Temperatură","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (pe termen lung)","propane":"Propan","o2":"Oxigen (O₂)","pressure":"Presiune","noise":"Zgomot","illuminance":"Iluminare","more_sensors":"Senzori suplimentari","model_face":"Față animată (implicit)"},"ru":{"unknown":"Неизвестно","v_front":"Спереди","v_side":"Сбоку","name":"Качество воздуха","good":"Хорошее","moderate":"Умеренное","poor":"Плохое","bad":"Очень плохое","unavailable":"Недоступно","all_good":"Все показатели в норме","main":"Главный загрязнитель","last24":"за 24 ч","now":"сейчас","loading":"Загрузка истории…","no_history":"История недоступна","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Формальдегид","humidity":"Влажность","temperature":"Температура","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Радон","radon_long_term":"Радон (долгосрочный)","propane":"Пропан","o2":"Кислород (O₂)","pressure":"Давление","noise":"Шум","illuminance":"Освещённость","more_sensors":"Дополнительные датчики","model_face":"Анимированное лицо (по умолчанию)"},"sr":{"unknown":"Непознато","v_front":"Спреда","v_side":"Са стране","name":"Квалитет ваздуха","good":"Добар","moderate":"Умерен","poor":"Лош","bad":"Веома лош","unavailable":"Недоступно","all_good":"Сви показатељи су добри","main":"Главни загађивач","last24":"последња 24 h","now":"сада","loading":"Учитавање историје…","no_history":"Историја није доступна","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Формалдехид","humidity":"Влажност","temperature":"Температура","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Радон","radon_long_term":"Радон (дугорочно)","propane":"Пропан","o2":"Кисеоник (O₂)","pressure":"Притисак","noise":"Бука","illuminance":"Осветљеност","more_sensors":"Додатни сензори","model_face":"Анимирано лице (подразумевано)"},"sr-Latn":{"unknown":"Nepoznato","v_front":"Spreda","v_side":"Sa strane","name":"Kvalitet vazduha","good":"Dobar","moderate":"Umeren","poor":"Loš","bad":"Veoma loš","unavailable":"Nedostupno","all_good":"Svi pokazatelji su dobri","main":"Glavni zagađivač","last24":"poslednja 24 h","now":"sada","loading":"Učitavanje istorije…","no_history":"Istorija nije dostupna","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehid","humidity":"Vlažnost","temperature":"Temperatura","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (dugoročno)","propane":"Propan","o2":"Kiseonik (O₂)","pressure":"Pritisak","noise":"Buka","illuminance":"Osvetljenost","more_sensors":"Dodatni senzori","model_face":"Animirano lice (podrazumevano)"},"sv":{"unknown":"Okänd","v_front":"Framifrån","v_side":"Från sidan","name":"Luftkvalitet","good":"Bra","moderate":"Måttlig","poor":"Dålig","bad":"Mycket dålig","unavailable":"Otillgänglig","all_good":"Alla indikatorer är bra","main":"Främsta förorening","last24":"senaste 24 h","now":"nu","loading":"Laddar historik…","no_history":"Ingen historik tillgänglig","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehyd","humidity":"Luftfuktighet","temperature":"Temperatur","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (långtid)","propane":"Propan","o2":"Syre (O₂)","pressure":"Tryck","noise":"Buller","illuminance":"Belysning","more_sensors":"Ytterligare sensorer","model_face":"Animerat ansikte (standard)"},"tr":{"unknown":"Bilinmiyor","v_front":"Önden","v_side":"Yandan","name":"Hava kalitesi","good":"İyi","moderate":"Orta","poor":"Zayıf","bad":"Kötü","unavailable":"Kullanılamıyor","all_good":"Tüm göstergeler iyi","main":"Ana kirletici","last24":"son 24 sa","now":"şimdi","loading":"Geçmiş yükleniyor…","no_history":"Geçmiş veri yok","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"VOC","hcho":"Formaldehit","humidity":"Nem","temperature":"Sıcaklık","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Radon","radon_long_term":"Radon (uzun vadeli)","propane":"Propan","o2":"Oksijen (O₂)","pressure":"Basınç","noise":"Gürültü","illuminance":"Aydınlık seviyesi","more_sensors":"Ek sensörler","model_face":"Hareketli yüz (varsayılan)"},"uk":{"unknown":"Невідомо","v_front":"Спереду","v_side":"Збоку","name":"Якість повітря","good":"Добра","moderate":"Помірна","poor":"Погана","bad":"Дуже погана","unavailable":"Недоступно","all_good":"Усі показники в нормі","main":"Головний забруднювач","last24":"останні 24 год","now":"зараз","loading":"Завантаження історії…","no_history":"Історія недоступна","co2":"CO₂","pm25":"PM2.5","pm10":"PM10","voc":"ЛОС","hcho":"Формальдегід","humidity":"Вологість","temperature":"Температура","pm03":"PM0.3","pm1":"PM1","pm4":"PM4","nox":"NOx","co":"CO","no2":"NO₂","o3":"O₃","radon":"Радон","radon_long_term":"Радон (довгостр.)","propane":"Пропан","o2":"O₂","pressure":"Тиск","noise":"Шум","illuminance":"Освітленість","more_sensors":"Додаткові датчики","model_face":"Анімоване обличчя (типово)"}};

  /* UniFi Protect sensors, floodlight, siren and chime: drawings and state marks shared by door-sensor, motion-sensor, leak-detector,
   * smoke-detector, air-quality, garden-spotlight (lights.js) and siren; alarm-device brings its own devices with USP.add.
   * build.js pastes this file where a card writes « /*@part unifi-sense*\/ », so it lives in the card's own scope.
   * One picture (260 x 170) for every model: the device in the middle, never moved or resized by a state; what the entities say is drawn
   * on it and around it. Which entity says what comes from its translation key, then its device class. Original drawings, no logo. */
  const USP = (() => {
    const ON = /^(on|true|1|yes|active|alarm|sounding|playing|triggered)$/i, lost = (v) => v === 'unavailable' || v === 'unknown';
    const at = (x, y, s, k = 1, c = '') => `<g${c ? ` class="${c}"` : ''} transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${+k.toFixed(3)})`}">${s}</g>`;
    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
    // icons, 24 x 24 around 0,0; stroke and fill come from the class of the group
    const drop = 'M0 -9 Q7 0 7 4 A7 7 0 0 1 -7 4 Q-7 0 0 -9Z', house = 'M-9 9 V-3 L0 -10 L9 -3 V9Z';
    const I = {
      motion: '<circle class="fl" cx="1.4" cy="-8" r="2.4" stroke="none"/><path d="M.6 -3.6 L-.4 2.2 M.6 -3.6 L-4.6 -1.6 L-5.6 2 M.6 -3.6 L4 -.4 L7 -.6 M-.4 2.2 L-2.6 6 L-6.4 9.8 M-.4 2.2 L3.4 5.4 L4.4 10" stroke-width="2.6"/>',
      contact: '<rect x="-8" y="-9" width="7" height="18" rx="1.5"/><rect class="fl" x="4" y="-3" width="4.5" height="12" rx="1"/>',
      leak: `<path class="fl" d="${drop}"/>`,
      glass: '<rect x="-8" y="-10" width="16" height="20" rx="1.5"/>',
      alarm: '<path class="fl" d="M-9 -3 H-5.5 L0 -7.5 V7.5 L-5.5 3 H-9Z"/><path d="M3.5 -4 Q6 0 3.5 4 M6.5 -7 Q11 0 6.5 7"/>',
      smoke: '<path class="fl" d="M0 10 C-8 10 -8 2 -3.6 -2 C-3 0 -2 .6 -1 0 C-2.6 -5 .6 -8 3 -9.4 C2.4 -5 8 -2 6.6 4.4 C6 8 3.6 10 0 10Z"/>',
      co: '<circle cx="-5" cy="0" r="5"/><circle cx="6" cy="1" r="4"/>',
      tamper: '<path d="M0 -10 L8.5 -6.6 V0 Q8.5 7 0 10.4 Q-8.5 7 -8.5 0 V-6.6Z"/>',
      lowbat: '<rect x="-10" y="-6" width="18" height="12" rx="2"/><path d="M10.4 -2.4 V2.4"/>',
      led: '<circle class="fl" cx="0" cy="0" r="4.4"/><path d="M0 -7.4 V-10 M0 7.4 V10 M-7.4 0 H-10 M7.4 0 H10 M-5.2 -5.2 L-7 -7 M5.2 -5.2 L7 -7 M-5.2 5.2 L-7 7 M5.2 5.2 L7 7"/>',
      conn: '<path d="M-10 -3 Q0 -12 10 -3 M-6.4 1.6 Q0 -4 6.4 1.6"/><circle class="fl" cx="0" cy="6" r="2.4"/>',
      camera: '<rect x="-10" y="-5" width="13" height="10" rx="2"/><path class="fl" d="M4.6 -1.6 L10 -5 V5 L4.6 1.6Z"/>',
      temp: '<path d="M-2.6 -7.4 A2.6 2.6 0 0 1 2.6 -7.4 V2 A5 5 0 1 1 -2.6 2Z"/><path d="M0 -4 V5"/>',
      hum: `<path d="${drop}"/><path d="M-3.4 5 Q-1 7.4 2 7"/>`,
      lux: '<circle cx="0" cy="0" r="4.2"/><path d="M0 -7.4 V-10 M0 7.4 V10 M-7.4 0 H-10 M7.4 0 H10 M-5.2 -5.2 L-7 -7 M5.2 -5.2 L7 -7 M-5.2 5.2 L-7 7 M5.2 5.2 L7 7"/>',
      bell: '<path class="fl" d="M-7 5 V-1 A7 7 0 0 1 7 -1 V5 L9 7 H-9Z"/><path d="M-2 9.6 H2"/>',
      sens: '<path d="M-10 9 L10 9 L10 -8Z"/>',
      clock: '<circle cx="0" cy="0" r="9"/><path d="M0 -5 V0 L4 2.4"/>',
      night: '<path class="fl" d="M4 -9 A9.4 9.4 0 1 0 9 5 A8 8 0 0 1 4 -9Z"/>',
      vape: '<rect x="-10" y="3" width="20" height="5" rx="1.5"/><path d="M5 0 Q9 -4 5 -7 M0 0 Q4 -5 0 -9"/>',
      ring: '<circle cx="0" cy="0" r="8.4" stroke-width="3.6"/>',
      touch: '<path d="M0 -10 V.6 M-4 -3.4 L0 .6 L4 -3.4 M-9 0 V9 H9 V0"/>',
      dark: '<path class="fl" d="M4 -9 A9.4 9.4 0 1 0 9 5 A8 8 0 0 1 4 -9Z"/><path d="M6 -7.4 H10 M8 -9.4 V-5.4"/>',
      note: '<path d="M-3.4 6.6 V-8 L7 -10 V4.6"/><ellipse class="fl" cx="-6" cy="7" rx="3.4" ry="2.6"/><ellipse class="fl" cx="4.4" cy="5" rx="3.4" ry="2.6"/>',
      buzz: '<path d="M-10 0 L-7 -8 L-3 8 L1 -8 L5 8 L8 -2 L10 0"/>',
      lamp: '<path class="fl" d="M-5 -9 H5 V-4 H-5Z"/><path d="M-5 0 L-9 9 M0 0 V9 M5 0 L9 9"/>',
      hand: '<path d="M-10 9 H10 V3 H-10Z"/><path d="M0 3 L5 -8"/><circle class="fl" cx="5.4" cy="-8" r="2.4"/>',
      term: '<rect x="-10" y="-8" width="20" height="16" rx="2"/><path d="M-6 -3.4 L-2.4 0 L-6 3.4 M1 4 H6"/>',
      siren: '<path class="fl" d="M-6 8 V-1 A6 6 0 0 1 6 -1 V8Z"/><path d="M-9 8.6 H9 M0 -9 V-11 M-7 -6 L-9 -8 M7 -6 L9 -8"/>',
      gear: '<circle cx="0" cy="0" r="3"/><path d="M0 -9.6 V-6 M0 6 V9.6 M-9.6 0 H-6 M6 0 H9.6 M-6.8 -6.8 L-4.2 -4.2 M4.2 4.2 L6.8 6.8 M-6.8 6.8 L-4.2 4.2 M4.2 -4.2 L6.8 -6.8" stroke-width="3"/>',
    };
    const MOUNT = {
      none: '<path d="M-9 -9 H9 V9 H-9Z" stroke-dasharray="3 3"/>', leak: `<path d="M-10 9.6 H10"/><path class="fl" d="M0 -10 Q6 -2 6 1.4 A6 6 0 0 1 -6 1.4 Q-6 -2 0 -10Z"/>`,
      door: '<path d="M-6.5 9.6 V-9.6 H6.5 V9.6 M-10 9.6 H10"/><circle class="fl" cx="3" cy="1" r="1.4"/>', window: '<path d="M-9 -9 H9 V9 H-9Z M0 -9 V9 M-9 0 H9"/>', garage: `<path d="${house}"/><path d="M-5.5 9 V0 H5.5 V9 M-5.5 3 H5.5 M-5.5 6 H5.5"/>`,
    };
    const MAINT = { // messages of a smoke and CO alarm
      self_test: '<path d="M8.6 -3.4 A9.2 9.2 0 1 0 9.2 1.6 M9.4 -8 V-3 H4.4 M-4 .4 L-1 3.4 L4 -2.6"/>', battery_low: `${I.lowbat}<path class="fl" d="M-7.6 -3.6 H-4.6 V3.6 H-7.6Z"/><path d="M1.6 -3 V.6 M1.6 3 V3.2"/>`,
      needs_cleaning: '<path d="M8 -10 L1.6 -1"/><path class="fl" d="M-4 -3 L5 3 L1 9.6 L-9.6 6Z"/><path d="M-5 7.4 L-2.6 2.6 M-1.6 8.6 L.6 4"/>', smoke_fault: `<g transform="translate(-3 0)">${I.smoke}</g><path d="M8.4 -8 V1 M8.4 5.4 V5.6"/>`,
      co_fault: `<g transform="translate(-3 0) scale(.86)">${I.co}</g><path d="M9.4 -8 V1 M9.4 5.4 V5.6"/>`, end_of_life: '<path d="M-7 -9.6 H7 M-7 9.6 H7 M-5 -9.6 C-5 -3 5 3 5 9.6 M5 -9.6 C5 -3 -5 3 -5 9.6"/><path class="fl" d="M-4 9 Q0 3 4 9Z"/>',
    };
    const MODE = { // when a floodlight lights up
      motion: `<g transform="translate(-4.6 1) scale(.86)">${I.motion}</g><g transform="translate(6.6 -1) scale(.62)">${I.lamp}</g>`, motion_dark: `<g transform="translate(-4.6 1) scale(.86)">${I.motion}</g><g transform="translate(6 -3) scale(.62)">${I.night}</g>`,
      when_dark: `<g transform="translate(-4 -3) scale(.72)">${I.night}</g><g transform="translate(5 3) scale(.7)">${I.lamp}</g>`, manual: I.hand,
    };
    const METRIC = { aqi: 'AQI', co2: 'CO₂', humidity: 'RH', temperature: 'T°', pm1: 'PM1', pm25: 'PM2.5', pm4: 'PM4', pm10: 'PM10', tvoc: 'TVOC', voc: 'VOC', nox: 'NOx', vape: 'VAPE', pm1p0: 'PM1', pm2p5: 'PM2.5', pm4p0: 'PM4', pm10p0: 'PM10' };
    const word = (t, y = 4, w = 22) => `<text class="tx" x="0" y="${y}"${String(t).length > 3 ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(t)}</text>`;
    const ico = (i, k = .66, y = -4) => `<g transform="translate(0 ${y}) scale(${k})" stroke-width="${(1.8 / k).toFixed(2)}">${i}</g>`;
    const toggle = (i) => (v) => `${ico(i)}<rect class="tg" x="-8" y="5" width="16" height="7" rx="3.5"/><circle class="fl kn" cx="${v === 'on' ? 4.5 : -4.5}" cy="8.5" r="2.4"/>`;
    const value = (i) => (v, a) => `${ico(i)}${word(num(v) + (a.unit || ''), 11.4)}`;
    const num = (v) => { const n = parseFloat(v); return isFinite(n) ? String(Math.round(n * (Math.abs(n) < 100 ? 10 : 1)) / (Math.abs(n) < 100 ? 10 : 1)) : String(v).slice(0, 7); };
    // marks around the device: kind → [icon when there is no value, drawing for a value, class for a value]
    const sw = (v) => (v === 'on' ? 'good' : 'dim'), warn = (v) => (v === 'on' ? 'bad' : 'calm'), plain = () => 'plain';
    const M = {
      tamper: [I.tamper, (v) => I.tamper + (v === 'on' ? '<path d="M2 -9 L-2.4 -2 L2.4 1 L-1.4 10"/>' : '<path d="M-4 0 L-1 3 L4.4 -3"/>'), warn],
      lowbat: [I.lowbat, (v) => I.lowbat + (v === 'on' ? '<path class="fl" d="M-7.6 -3.6 H-4.6 V3.6 H-7.6Z"/><path d="M1.6 -3 V.6 M1.6 3 V3.2"/>' : '<path class="fl" d="M-7.6 -3.6 H5.6 V3.6 H-7.6Z"/>'), (v) => (v === 'on' ? 'warn' : 'calm')],
      battery: [I.lowbat, (v, a) => `<g transform="translate(0 -4)">${I.lowbat}<rect class="fl" x="-7.8" y="-3.8" width="${(13.6 * Math.max(0, Math.min(100, parseFloat(v) || 0)) / 100).toFixed(1)}" height="7.6"/></g>${word(`${num(v)}%`, 12)}`, (v, a) => (parseFloat(v) < (a.low || 20) ? 'warn' : 'calm')],
      led: [I.led, (v) => I.led + (v === 'on' ? '' : '<path class="cut" d="M-9 9 L9 -9"/>'), (v) => (v === 'on' ? 'blue' : 'dim')],
      conn: [I.conn, (v) => I.conn + (v === 'on' ? '' : '<path class="cut" d="M-9 9 L9 -9"/>'), (v) => (v === 'on' ? 'calm' : 'bad')],
      mounted: [I.tamper, (v) => `<path d="M-10 9 H10"/><rect class="fl" x="-4" y="-9" width="8" height="15" rx="2"${v === 'on' ? ' transform="rotate(28 0 6)"' : ''}/>`, warn],
      mount: [MOUNT.door, (v) => MOUNT[v] || `${ico(I.gear)}${word(v, 11.4)}`, (v) => (v === 'none' ? 'dim' : 'plain')],
      camera: [I.camera, (v) => (/^(none|not_paired|)$/i.test(v) ? `${I.camera}<path class="cut" d="M-9 9 L9 -9"/>` : `${ico(I.camera, .8)}${word(v, 11.4)}`), (v) => (/^(none|not_paired|)$/i.test(v) ? 'dim' : 'plain')],
      sens: [I.sens, (v) => `<g transform="translate(0 -4) scale(.8)">${I.sens}<path class="fl" d="M-10 9 L${(-10 + 20 * Math.max(0, Math.min(100, parseFloat(v) || 0)) / 100).toFixed(1)} 9 V${(9 - 17 * Math.max(0, Math.min(100, parseFloat(v) || 0)) / 100).toFixed(1)}Z"/></g>${word(num(v), 12)}`, plain],
      temp: [I.temp, value(I.temp), plain], hum: [I.hum, value(I.hum), plain], lux: [I.lux, value(I.lux), plain], signal: [I.conn, value(I.conn), plain],
      w_motion: [I.motion, toggle(I.motion), sw], w_temp: [I.temp, toggle(I.temp), sw], w_hum: [I.hum, toggle(I.hum), sw], w_lux: [I.lux, toggle(I.lux), sw], w_alarm: [I.alarm, toggle(I.alarm), sw],
      w_ring: [I.ring, toggle(I.ring), sw], w_touch: [I.touch, toggle(I.touch), sw], w_night: [I.night, toggle(I.night), sw], w_vape: [I.vape, toggle(I.vape), sw],
      isdark: [I.dark, (v) => (v === 'on' ? I.dark : `${I.lux}`), (v) => (v === 'on' ? 'blue' : 'plain')], flood: [I.lamp, (v) => I.lamp + (v === 'on' ? '' : '<path class="cut" d="M-9 9 L9 -9"/>'), (v) => (v === 'on' ? 'warm' : 'dim')],
      mode: [I.lamp, (v) => MODE[v] || `${ico(I.gear)}${word(v, 11.4)}`, plain], ssh: [I.term, toggle(I.term), sw], dur: [I.clock, value(I.clock), plain],
      vol: [I.alarm, (v) => (parseFloat(v) > 0 ? value(I.alarm)(v, {}) : `${I.alarm}<path class="cut" d="M-9 9 L9 -9"/>`), (v) => (parseFloat(v) > 0 ? 'plain' : 'dim')], bellvol: [I.bell, (v) => (parseFloat(v) > 0 ? value(I.bell)(v, {}) : `${I.bell}<path class="cut" d="M-9 9 L9 -9"/>`), (v) => (parseFloat(v) > 0 ? 'plain' : 'dim')],
      maint: [I.gear, (v, a) => MAINT[a.last] || I.clock, (v, a) => (!a.last ? 'dim' : a.fresh ? 'warn' : 'dim')],
      aevent: [I.bell, (v, a) => { const [, m, t] = /^(.*)_alarm_(started|ended)$/.exec(a.last || '') || []; return `${ico(I.bell, .66, -5)}${m ? word(METRIC[m] || m, 11.4) : ''}${t === 'ended' ? '<path class="cut" d="M-8 2 L8 -11"/>' : ''}`; }, (v, a) => (!a.fresh ? 'dim' : /ended$/.test(a.last) ? 'calm' : 'bad')],
      press: [I.touch, () => I.touch, (v, a) => (a.fresh ? 'good' : 'dim')],
      metric: [I.ring, (v, a) => `${ico(v === 'air_quality' ? I.ring : I.co, .6)}${word(v === 'air_quality' ? 'AQI' : v === 'carbon_dioxide' ? 'CO₂' : a.text, 11.4)}`, plain],
      other: [I.gear, (v, a) => (/^(on|off)$/.test(v) ? toggle(I.gear)(v) : `${ico(I.gear)}${word(num(v) + (a.unit || ''), 11.4)}`), (v) => (/^(on|off)$/.test(v) ? sw(v) : 'plain')],
    };
    for (const [k, t] of Object.entries(METRIC)) { // UP-AirQuality: one alarm and one alert switch per measurement
      M[`a_${k}`] = [word(t), (v) => (v === 'on' ? `<path class="tri" d="M0 -11 L12 9 H-12Z"/>${word(t, 7, 14)}` : `<circle cx="0" cy="0" r="10.6"/>${word(t, 4, 16)}`), warn];
      M[`v_${k}`] = [word(t), (v) => `${word(t, -2, 18)}${word(num(v), 9)}`, plain];
      M[`s_${k}`] = [I.bell, (v) => `${ico(I.bell, .6, -5)}${word(t, 11.4)}${v === 'on' ? '' : '<path class="cut" d="M-8 2 L8 -11"/>'}`, sw];
    }
    // translation keys and device classes → kind. Kinds without a mark above are drawn on the device itself
    const KEYS = { contact: 'contact', motion: 'motion', leak: 'leak', tampering: 'tamper', tamper: 'tamper', battery_low: 'lowbat', status_light: 'led', ssh_enabled: 'ssh', is_dark: 'isdark', flood_light: 'flood', light_mode: 'mode', auto_shutoff_duration: 'dur', volume: 'vol', chime_ring_volume: 'bellvol', last_ring: 'ring', play_chime: 'tone', play_buzzer: 'buzz', alarm_sound_detected: 'alarm', detections_motion: 'w_motion', temperature_sensor: 'w_temp', humidity_sensor: 'w_hum', light_sensor: 'w_lux', alarm_sound_detection: 'w_alarm',
      mount_type: 'mount', paired_camera: 'camera', motion_sensitivity: 'sens', vape_sensitivity: 'sens', alarm: 'alarm', maintenance: 'maint', clear_tamper: 'press', signal_strength: 'signal', ring_led: 'w_ring', activity_feedback: 'w_touch', night_mode: 'w_night', vape_detection: 'w_vape', air_quality_alarm: 'aevent', ring_led_metric: 'metric',
      sensor_motion: 'motion', sensor_door: 'contact', sensor_tamper: 'tamper', sensor_leak: 'leak', sensor_leak_external: 'leak2', sensor_mounted_incorrectly: 'mounted', glass_break: 'glass' };
    const CLASSES = { motion: 'motion', occupancy: 'motion', door: 'contact', window: 'contact', opening: 'contact', garage_door: 'contact', moisture: 'leak', tamper: 'tamper', smoke: 'smoke', carbon_monoxide: 'co', sound: 'alarm', connectivity: 'conn', temperature: 'temp', humidity: 'hum', illuminance: 'lux', signal_strength: 'signal' };
    const kindOf = (h, id, s, def) => {
      const a = s.attributes || {}, k = String(((h.entities || {})[id] || {}).translation_key || ''), bin = /^binary_sensor\./.test(id), m = /^(\w+?)_(alarm|alerts)$/.exec(k);
      if (Object.hasOwn(KEYS, k)) return KEYS[k];
      if (m && METRIC[m[1]]) return `${m[2] === 'alarm' ? 'a' : 's'}_${m[1]}`;
      if (/^sensor\./.test(id) && METRIC[k.replace('_index', '')]) return `v_${k.replace('_index', '')}`;
      if (a.device_class === 'battery') return bin ? 'lowbat' : 'battery';
      if (/glass_?break/.test(id)) return 'glass';
      if (/^light\./.test(id)) return 'light';
      return def || CLASSES[a.device_class] || (/^button\./.test(id) ? 'press' : 'other');
    };

    /* ---- the devices ---- */
    const SH = (m) => (/^unifi_/.test(m) ? '' : '<ellipse cx="130" cy="152" rx="62" ry="6" fill="#000" fill-opacity=".28"/>'), EDGE = 'stroke="#aab2ba" stroke-width="1"';
    const SOUND = { siren: [130, 80], ring: [66, 40], tone: [194, 40], buzz: [68, 130], alarm: [66, 40], motion: [66, 124], glass: [194, 124], leak: [66, 124], lens: [130, 84], wave: [130, 30] };
    const stp = (l) => l.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('');
    // Air Quality (⌀93 x 40.5 mm), straight from the front; units: .1 mm, x from the middle; the ring that shows the air quality shines in the gap above the base
    const AIR = () => {
      const k = .172, X = (v) => +(130 + v * k).toFixed(2), Y = (v) => +(53 + v * k).toFixed(2), R = (v) => +(v * k).toFixed(2);
      const slots = [[], []], A = [[47, 0], [75, 5], [113, 16], [165, 28], [213, 16], [255, 5], [286, 0]], B = [[60, 0], [91, 12], [139, 24], [191, 24], [237, 10], [273, 0]];
      [0, 37, 74, 110, 146, 180, 213, 245, 276].forEach((q, i) => { for (const x of i ? [-q, q] : [0]) for (const [y, h] of i % 2 ? B : A) slots.forEach((l, n) => { const w = 14 * (1 - i * .025); l.push(`<rect x="${X(x - w / 2)}" y="${Y(y - h / 2 - 7 + (n ? 0 : 4))}" width="${R(w)}" height="${R(h + 14)}" rx="${R(w / 2)}"/>`); }); });
      const lid = `M${X(-465)} ${Y(8)} Q${X(-465)} ${Y(0)} ${X(-455)} ${Y(0)} H${X(455)} Q${X(465)} ${Y(0)} ${X(465)} ${Y(8)} V${Y(292)} Q${X(465)} ${Y(335)} ${X(424)} ${Y(335)} H${X(-424)} Q${X(-465)} ${Y(335)} ${X(-465)} ${Y(292)}Z`, base = `M${X(-432)} ${Y(325)} H${X(432)} V${Y(393)} Q${X(432)} ${Y(405)} ${X(418)} ${Y(405)} H${X(-418)} Q${X(-432)} ${Y(405)} ${X(-432)} ${Y(393)}Z`;
      return `<defs><linearGradient id="usa1">${stp([[0, '#adb4ba'], [.04, '#cbd0d4'], [.17, '#e3e6e8'], [.5, '#f3f5f6'], [.83, '#e6e9eb'], [.96, '#ced3d7'], [1, '#b0b7bd']])}</linearGradient><linearGradient id="usa3" x2="0" y2="1">${stp([[0, '#fff', .7], [.05, '#fff', 0], [.7, '#8f979e', 0], [1, '#838b92', .5]])}</linearGradient><linearGradient id="usa6" x2="0" y2="1">${stp([[0, '#4d545a', .75], [.35, '#6c747b', .15], [1, '#8f979e', .45]])}</linearGradient><linearGradient id="usa4" x2=".5" y2="1">${stp([[0, '#8b9298'], [1, '#d7dbde']])}</linearGradient><linearGradient id="usa7">${stp([[0, '#fff', 0], [.15, '#fff', 1], [.85, '#fff', 1], [1, '#fff', 0]])}</linearGradient><radialGradient id="usa5">${stp([[0, '#000', .55], [.6, '#000', .28], [1, '#000', 0]])}</radialGradient></defs>
<ellipse cx="130" cy="${Y(407)}" rx="${R(500)}" ry="${R(26)}" fill="url(#usa5)"/><path d="${base}" fill="url(#usa1)"/><path d="${base}" fill="url(#usa6)"/><path class="band" d="M${X(-420)} ${Y(345)} H${X(420)}"/>
<circle cx="130" cy="${Y(376)}" r="${R(11)}" fill="#767d83"/><circle cx="130" cy="${Y(376)}" r="${R(8.6)}" fill="url(#usa4)"/>
<path d="${lid}" fill="url(#usa1)"/><path d="${lid}" fill="url(#usa3)"/><path d="M${X(-450)} ${Y(3)} H${X(450)}" stroke="url(#usa7)" stroke-width=".9"/><path d="M${X(-424)} ${Y(333)} H${X(424)}" stroke="#8d959c" stroke-opacity=".8" stroke-width=".8"/>
<g fill="#fff">${slots[0].join('')}</g><g fill="#0c0d0f">${slots[1].join('')}</g><circle class="uled rest" cx="130" cy="${Y(312)}" r="1.5"/>`;
    };
    /* The ten devices below are drawn straight from the front in tenths of a millimetre (x from the middle, y from the top), sizes from the data sheets,
     * places of the parts measured on the maker's photos. What a state changes is drawn outside the scaled group, so its glow keeps its size. */
    const U = (k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`, lg = (id, l, d = '') => `<linearGradient id="${id}" ${d}>${stp(l)}</linearGradient>`, DOWN = 'x2="0" y2="1"';
    const floor = (x, y, rx, ry = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#uso)"/>`, both = (l) => l.flatMap((v) => [-v, v]);
    // white stick with a bowed top and bottom: half width, height, height of the bow, corner
    const STICK = (w, h, b, c) => `M${-w} ${b + c} Q${-w} ${b} ${-w + c * 1.4} ${b * .62} C${-w * .5} 0 ${-w * .25} 0 0 0 C${w * .25} 0 ${w * .5} 0 ${w - c * 1.4} ${b * .62} Q${w} ${b} ${w} ${b + c} V${h - b - c} Q${w} ${h - b} ${w - c * 1.4} ${h - b * .62} C${w * .5} ${h} ${w * .25} ${h} 0 ${h} C${-w * .25} ${h} ${-w * .5} ${h} ${-w + c * 1.4} ${h - b * .62} Q${-w} ${h - b} ${-w} ${h - b - c}Z`;
    const stick = (d) => `<path d="${d}" fill="url(#usx)"/><path d="${d}" fill="url(#usy)"/>`;
    const under = (x, y, rx) => `<ellipse class="uled under" cx="${x}" cy="${y}" rx="${rx}" ry="1.2"/>`; // the lights sit in the bottom end: from the front only their glow shows
    // All-In-One: ⌀24 x 83.5 mm; its ring is the status light
    const SENSE = () => {
      const k = .16, body = 'M-120 120 A120 120 0 0 1 120 120 V715 A120 120 0 0 1 -120 715Z', x = 130, y = 15, p = (a, b) => `${(x + a * k).toFixed(2)} ${(y + b * k).toFixed(2)}`, r = (v) => (v * k).toFixed(2);
      return `<defs>${lg('uss1', [[0, '#b9c0c6'], [.05, '#cfd5d9'], [.22, '#eceff1'], [.5, '#fbfcfc'], [.78, '#e9ecee'], [.95, '#c9cfd4'], [1, '#aab1b8']])}${lg('uss2', [[0, '#fff', .9], [.12, '#fff', 0], [.86, '#8d969e', 0], [1, '#8d969e', .45]], DOWN)}<radialGradient id="uss3" cx=".45" cy=".3" r=".8">${stp([[0, '#fff'], [.6, '#f0f2f4'], [1, '#c6ccd2']])}</radialGradient></defs>${floor(130, 149, 24)}
${U(k, x, y, `<path d="${body}" fill="url(#uss1)"/><path d="${body}" fill="url(#uss2)"/><circle cx="0" cy="575" r="8" fill="#33373c"/><circle cx="0" cy="618" r="8" fill="#33373c"/><circle cx="0" cy="679" r="7" fill="#b4bac0"/><ellipse cx="0" cy="779" rx="88" ry="58" fill="#c4cbd1"/>`)}
<path class="uled rest" d="M${p(-80, 806)} A${r(88)} ${r(60)} 0 1 1 ${p(80, 806)} L${p(80, 783)} A${r(80)} ${r(50)} 0 0 0 ${p(-80, 783)}Z"/>${U(k, x, y, '<ellipse cx="0" cy="783" rx="80" ry="50" fill="url(#uss3)"/>')}`;
    };
    const pill = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="url(#usx)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="url(#usy)"/>`;
    // Entry Sensor: 75.5 x 23.5 mm, magnet 39 x 12.9 mm, feet level
    const ENTRY = () => `${floor(119, 149, 25)}${U(.165, 119, 23.4, stick(STICK(117.5, 755, 3, 8)))}${under(119, 148.6, 9)}`;
    const ENTRYM = (x, y, w) => U(.165, x + w / 2, y, stick(STICK(64.5, 390, 1.5, 7)));
    // Recessed Entry Sensor: the plate you see in the door frame is 44 x 22 mm, the cap with the coin slot ⌀19 mm; the magnet beside it ⌀22 mm
    const RECESS = () => {
      const half = 'M0 -220 C31 -220 56 -196 57 -164 C59 -128 70 -100 88 -68 C103 -44 110 -22 110 0 C110 22 103 44 88 68 C70 100 59 128 57 164 C56 196 31 220 0 220', plate = `${half} C-31 220 -56 196 -57 164 C-59 128 -70 100 -88 68 C-103 44 -110 22 -110 0 C-110 -22 -103 -44 -88 -68 C-70 -100 -59 -128 -57 -164 C-56 -196 -31 -220 0 -220Z`;
      const hole = (y) => `<rect x="-31" y="${y - 47}" width="62" height="94" rx="31" fill="url(#usr3)"/><rect x="-18.7" y="${y - 34}" width="37.4" height="67" rx="18.7" fill="#20262d"/><path d="M-18.7 ${y + 14} A18.7 18.7 0 0 0 18.7 ${y + 14}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>`;
      return `<defs>${lg('usr1', [[0, '#fff'], [.5, '#f2f4f5'], [1, '#d2d8dd']], 'x2=".5" y2="1"')}${lg('usr2', [[0, '#eceff1'], [.4, '#fafbfb'], [1, '#e3e7ea']], 'x2=".4" y2="1"')}${lg('usr3', [[0, '#aeb6bd'], [.35, '#dfe3e6'], [1, '#fff']], DOWN)}${lg('usr4', [[0, '#8f979e'], [.5, '#c9cfd4'], [1, '#eef0f2']], DOWN)}</defs>${floor(96, 135, 20)}
${U(.235, 96, 82, `<path d="${plate}" fill="url(#usr1)" stroke="#b3bbc2" stroke-width="3"/>${hole(-159)}${hole(160)}<circle r="94.5" fill="url(#usr2)" stroke="#70777e" stroke-width="3.4"/><path d="M-90 28 A94.5 94.5 0 0 0 90 28" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" transform="translate(0 4)"/><rect x="-60" y="-9" width="119" height="18.5" rx="8" fill="url(#usr4)"/><path d="M-53 -8 H52" stroke="#7d858d" stroke-width="2.6"/>`)}`;
    };
    const RECESSM = (x, y, w) => U(.235, x + w / 2, y + w / 2, '<circle r="110" fill="url(#usr1)" stroke="#b3bbc2" stroke-width="3"/><circle r="100" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="5"/><circle r="97" fill="none" stroke="#c9cfd5" stroke-width="1.6"/>');
    // Motion Sensor: 93.5 x 22.5 mm, one plain window between two fine seams; Glass Break Sensor: 134.5 x 22.5 mm, a slit for its microphone near the foot
    const MOTION = () => `${floor(130, 148.8, 21)}${U(.137, 130, 20, `${stick(STICK(112.5, 935, 11, 9))}<path d="M-90 24 Q-88 17 -76 16.4 Q0 13.6 76 16.4 Q88 17 90 24 M-90 911 Q-88 918 -76 918.6 Q0 921.4 76 918.6 Q88 918 90 911" fill="none" stroke="#7f878e" stroke-width="3"/><path d="M-92 26 V909 M92 26 V909" stroke="#9aa2a9" stroke-opacity=".35" stroke-width="2"/>`)}${under(130, 148.6, 8)}`;
    const GLASS = () => `${floor(130, 150, 17)}${U(.1015, 130, 13, `${stick(STICK(112.5, 1345, 11, 9))}<path d="M-83 19 Q0 15 83 19 M-83 1326 Q0 1330 83 1326" fill="none" stroke="#8f979e" stroke-opacity=".6" stroke-width="3"/><rect x="-23" y="1272" width="46" height="13" rx="6.5" fill="#5b6268"/><path d="M-18 1283 H18" stroke="#c9cfd4" stroke-width="3" stroke-linecap="round"/>`)}${under(130, 150, 6)}`;
    // Environmental Sensor: 53 x 49 mm, three ribs on each side of the middle, two lights, two contacts, microphone, button, release slot
    const ENVIR = () => {
      const k = .208, y0 = 25, rib = (y, d) => [98, 128, 158].map((x) => `H${x - 9.5} L${x - 3} ${y - d} H${x + 3} L${x + 9.5} ${y}`).join(' '), back = (y, d) => [158, 128, 98, -98, -128, -158].map((x) => `H${x + 9.5} L${x + 3} ${y + d} H${x - 3} L${x - 9.5} ${y}`);
      const lft = [-158, -128, -98].map((x) => `H${x - 9.5} L${x - 3} 0 H${x + 3} L${x + 9.5} 12.8`).join(' '), bot = back(468, 12.8);
      const d = `M-184 3 L-177 12.8 ${lft} H-79 L-73 3 H73 L79 12.8 ${rib(12.8, 12.8)} H177 L184 3 C216 14 236 25 253 36.4 L265 57 V423 L253 445 C236 456 216 467 184 477 L177 468 ${bot.slice(0, 3).join(' ')} H79 L73 477 H-73 L-79 468 ${bot.slice(3).join(' ')} H-177 L-184 477 C-216 467 -236 456 -253 445 L-265 423 V57 L-253 36.4 C-236 25 -216 14 -184 3Z`;
      return `<defs>${lg('use1', [[0, '#eceef0'], [.12, '#f8f9f9'], [.45, '#f3f5f6'], [.75, '#e9ecee'], [1, '#d6dbdf']], 'x2=".35" y2="1"')}<radialGradient id="use2" cx=".4" cy=".3">${stp([[0, '#fff'], [.5, '#b9bfc5'], [1, '#71787f']])}</radialGradient>${lg('use3', [[0, '#0e0f11'], [.55, '#1b1d20'], [1, '#4a4f55']], DOWN)}</defs>${floor(130, 127, 62, 4)}
${U(k, 130, y0, `<path d="M-46 474 H46 L40 489 H-40Z" fill="#8f979e"/><path d="${d}" fill="url(#use1)" stroke="#b4bcc3" stroke-width="2.4" stroke-linejoin="round"/><path d="M-250 40 C-234 29 -214 19 -186 16 H186 C214 19 234 29 250 40" fill="none" stroke="#fff" stroke-width="4"/><path d="M-250 442 C-234 452 -214 460 -186 464 H186 C214 460 234 452 250 442" fill="none" stroke="#aab2b9" stroke-opacity=".55" stroke-width="3"/><path d="M-261 60 V420" stroke="#fff" stroke-width="4"/><path d="M261 60 V420" stroke="#b9c0c7" stroke-opacity=".7" stroke-width="4"/>
<g fill="none" stroke="#a9b0b7" stroke-width="3.6" stroke-linecap="round"><path d="M-112 265 A11.6 11.6 0 1 0 -96 265 M-104 260 V275"/><circle cx="104" cy="275" r="4.6"/><path d="M95 268 Q91 275 95 282 M113 268 Q117 275 113 282 M89 263 Q82 275 89 287 M119 263 Q126 275 119 287"/></g>
${both([52]).map((x) => `<ellipse cx="${x + 2}" cy="246" rx="10" ry="10" fill="#8d959c" fill-opacity=".45"/><circle cx="${x}" cy="240" r="8.2" fill="url(#use2)" stroke="#50565c" stroke-width="2"/>`).join('')}<circle cx="0" cy="240" r="4.4" fill="#16181a"/><circle cx="0" cy="337" r="30" fill="#f7f8f9" stroke="#6d747b" stroke-width="2.4"/><path d="M-22 362 A33 33 0 0 0 22 362" fill="none" stroke="#fff" stroke-width="3"/><rect x="-23" y="403" width="46" height="30" rx="15" fill="url(#use3)" stroke="#c9cfd4" stroke-width="2"/>`)}
<circle class="uled rest" cx="${130 - 104 * k}" cy="${y0 + 240 * k}" r="1.6"/><circle class="uled rest" cx="${130 + 104 * k}" cy="${y0 + 240 * k}" r="1.6"/>`;
    };
    // Smoke and CO Alarm: ⌀120 mm, seven rings of fifty holes around the button, the window of the light below
    const SMOKE = () => {
      const k = .1035, holes = [282, 294.8, 307.6, 320.4, 333.2, 346, 358.8].map((r, i) => `<circle cy="-7" r="${r}" stroke-dasharray="0 ${(Math.PI * 2 * r / 50).toFixed(4)}" stroke-dashoffset="${i % 2 ? 0 : (Math.PI * r / 50).toFixed(3)}"/>`).join('');
      const bar = (u) => { const r = 399 * u, a = .145; return `M${(-r * Math.sin(a)).toFixed(2)} ${(r * Math.cos(a)).toFixed(2)} A${r.toFixed(2)} ${r.toFixed(2)} 0 0 0 ${(r * Math.sin(a)).toFixed(2)} ${(r * Math.cos(a)).toFixed(2)}`; };
      return `<defs><radialGradient id="usm1" cx=".46" cy=".42" r=".56">${stp([[0, '#fafbfb'], [.8, '#f3f5f6'], [.95, '#e1e5e8'], [1, '#bcc4ca']])}</radialGradient><radialGradient id="usm2">${stp([[.8, '#565d64', .75], [.9, '#6c737a', .4], [1, '#7c848b', 0]])}</radialGradient>${lg('usm3', [[0, '#fff'], [.6, '#f6f7f8'], [1, '#e6e9ec']], 'x2=".4" y2="1"')}</defs>${floor(130, 145, 40, 4)}
${U(k, 130, 82, `<circle r="600" fill="url(#usm1)"/><path d="M-520 -285 A593 593 0 0 1 520 -285" fill="none" stroke="#fff" stroke-width="9"/><g fill="none" stroke="#131518" stroke-width="12.4" stroke-linecap="round">${holes}</g><circle cx="8" cy="9" r="296" fill="url(#usm2)"/><circle cy="-7" r="266" fill="url(#usm3)"/><path d="M-228 -138 A263 263 0 0 1 228 -138" fill="none" stroke="#fff" stroke-width="7"/><path d="${bar(1)}" fill="none" stroke="#0d0e11" stroke-width="37" stroke-linecap="round"/><path d="${bar(1)}" fill="none" stroke="#45484f" stroke-width="27" stroke-linecap="round"/>`)}<path class="uled bar" transform="translate(130 82)" d="${bar(k)}"/>`;
    };
    // Floodlight: 135 x 65 mm: dark housing, glass panel with 27 light chips, motion lens at the foot
    const CHIPS = [[-31, 281, 18], [31, 281, -18], [-80, 317, -38], [81, 317, 38], ...[375, 431, 546, 602].flatMap((y) => [-100, -37, 35, 98].map((x) => [x, y, 0])), [-78, 489, 0], [0, 489, 0], [78, 489, 0], [-81, 660, 38], [80, 660, -38], [-31, 696, -18], [30, 696, 18]];
    const FLOOD = () => {
      const k = .101, y0 = 16, std = (r, a, b) => `M${-r} ${a + r} A${r} ${r} 0 0 1 ${r} ${a + r} V${b - r} A${r} ${r} 0 0 1 ${-r} ${b - r}Z`, chip = (w, h, c) => CHIPS.map(([x, y, a]) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${c}"${a ? ` transform="rotate(${-a} ${x} ${y})"` : ''}/>`).join(''), lens = 'M-221 1204 C-221 1125 -125 1066 0 1066 C125 1066 221 1125 221 1204 C221 1282 125 1345 0 1345 C-125 1345 -221 1282 -221 1204Z';
      return `<defs>${lg('usf1', [[0, '#aab2b7'], [.035, '#8f989d'], [.12, '#5f676c'], [.24, '#33383c'], [.45, '#25282b'], [.62, '#2c2f33'], [.82, '#5a5e63'], [.95, '#6f7479'], [1, '#484c51']])}${lg('usf2', [[0, '#c9d0d5', .75], [.07, '#8d959b', .35], [.2, '#000', 0], [.8, '#000', .1], [1, '#000', .5]], DOWN)}${lg('usf3', [[0, '#6a7075'], [.12, '#474c51'], [.2, '#1d1f22'], [.6, '#0f1012'], [1, '#17191b']], DOWN)}${lg('usf7', [[0, '#7d8489', .6], [.55, '#6b7277', .5], [1, '#6b7277', 0]], DOWN)}${lg('usf4', [[0, '#3a3e42', 0], [.1, '#43474b', .8], [.35, '#5d6267'], [.7, '#4b4f54'], [1, '#2a2d30']], DOWN)}<radialGradient id="usf5" cx=".5" cy=".2" r=".85">${stp([[0, '#2a2d30'], [.55, '#17191b'], [.85, '#2a2e31'], [1, '#6a7177']])}</radialGradient><clipPath id="usf6"><path d="${std(270, 43, 943)}"/></clipPath></defs>${floor(130, 153, 26)}
${U(k, 130, y0, `<path d="${std(325, 0, 1350)}" fill="url(#usf1)"/><path d="${std(325, 0, 1350)}" fill="url(#usf2)"/><path d="${std(273, 40, 946)}" fill="url(#usf3)" stroke="#0b0c0d" stroke-width="9"/><g clip-path="url(#usf6)"><path d="M116 236 C190 250 240 250 280 236 V960 H116Z" fill="url(#usf4)"/><path d="M-280 230 L-238 262 V800 L-280 760Z" fill="#7b8388" fill-opacity=".55"/><path d="M-225 256 C-170 178 -90 144 0 144 C90 144 170 178 225 256 L280 200 V30 H-280 V200Z" fill="url(#usf7)"/></g><path d="M-268 640 V313 A268 268 0 0 1 268 313 V640" fill="none" stroke="#dfe5e9" stroke-opacity=".7" stroke-width="5"/>
<path d="${std(147, 204, 767)}" fill="#1c1d1f" stroke="#050506" stroke-width="9"/><path d="M-138 640 V351 A138 138 0 0 1 60 226" fill="none" stroke="#5b6166" stroke-width="4"/><circle cx="0" cy="985" r="6" fill="#08090a" stroke="#8b9297" stroke-width="2"/>`)}
<g class="lamps" transform="translate(130 ${y0}) scale(${k})">${chip(39, 31, 4)}</g><g class="shine" transform="translate(130 ${y0}) scale(${k})" fill="#e3b365">${CHIPS.map(([x, y, a]) => `<rect x="${x - 17}" y="${y - 14}" width="34" height="7" rx="3"${a ? ` transform="rotate(${-a} ${x} ${y})"` : ''}/>`).join('')}</g>
<circle class="uled" cx="130" cy="${(y0 + 115 * k).toFixed(2)}" r="1.1"/><path class="pir" fill="url(#usf5)" stroke="#060708" stroke-width="9" transform="translate(130 ${y0}) scale(${k})" d="${lens}"/>${U(k, 130, y0, `<path d="M-205 1170 C-180 1112 -98 1080 0 1080 C98 1080 180 1112 205 1170" fill="none" stroke="#7b8287" stroke-opacity=".7" stroke-width="6"/><path d="M-150 1290 C-60 1340 60 1340 150 1290" fill="none" stroke="#c3cace" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>`)}`;
    };
    // Siren: 139.9 x 139.9 mm, a perforated plate in a rounded frame that lights up; the driver shows through the holes
    const SIREN = () => {
      const k = .0829, oct = (r, f, c) => { const s = [[1, 1], [1, -1], [-1, -1], [-1, 1]], q = f + c; return `M${-f} ${-r} H${f} C${q} ${-r} ${r} ${-q} ${r} ${-f} V${f} C${r} ${q} ${q} ${r} ${f} ${r} H${-f} C${-q} ${r} ${-r} ${q} ${-r} ${f} V${-f} C${-r} ${-q} ${-q} ${-r} ${-f} ${-r}Z`; };
      const lite = (r, f, c) => oct(r * k, f * k, c * k).replace(/-?\d+\.\d+/g, (v) => (+v).toFixed(2));
      return `<defs>${lg('usq1', [[0, '#e9ecee'], [.5, '#d3d8dc'], [1, '#b3bbc1']], DOWN)}${lg('usq2', [[0, '#fbfcfc'], [.5, '#f0f2f4'], [1, '#dde1e5']], 'x2=".5" y2="1"')}<pattern id="usq3" width="43.2" height="42.4" x="-21.6" y="-10.6" patternUnits="userSpaceOnUse"><circle cx="21.6" cy="10.6" r="6.6" fill="#fff"/><circle cx="0" cy="31.8" r="6.6" fill="#fff"/><circle cx="43.2" cy="31.8" r="6.6" fill="#fff"/></pattern><pattern id="usq7" width="43.2" height="42.4" x="-21.6" y="-10.6" patternUnits="userSpaceOnUse"><circle cx="21.6" cy="10.6" r="8.6" fill="#fff"/><circle cx="0" cy="31.8" r="8.6" fill="#fff"/><circle cx="43.2" cy="31.8" r="8.6" fill="#fff"/></pattern><mask id="usq4" maskUnits="userSpaceOnUse" x="-640" y="-640" width="1280" height="1280"><path d="M-300 -592 H300 C440 -592 592 -440 592 -300 V300 C592 430 450 583 310 583 H205 L140 520 H-140 L-205 583 H-310 C-450 583 -592 430 -592 300 V-300 C-592 -440 -440 -592 -300 -592Z" fill="url(#usq3)"/><circle r="285" fill="url(#usq7)"/></mask><radialGradient id="usq5" cy=".55">${stp([[0, '#9da3a8'], [.6, '#6c7277'], [1, '#4c5156']])}</radialGradient></defs>${floor(130, 141, 44, 3.4)}
${U(k, 130, 82, `<path d="${oct(699.5, 250, 200)}" fill="url(#usq1)" stroke="#a9b1b8" stroke-width="7"/><path d="${oct(686, 250, 193)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="9"/><path d="${oct(640, 248, 169)}" fill="#9ea6ad"/><path d="${oct(634, 248, 166)}" fill="url(#usq2)"/><path d="${oct(624, 248, 161)}" fill="none" stroke="#fff" stroke-width="9"/><g mask="url(#usq4)"><rect x="-640" y="-640" width="1280" height="1280" fill="#43484d"/><circle r="272" fill="url(#usq5)" stroke="#050607" stroke-width="22"/></g>`)}<path class="lring" transform="translate(130 82)" d="${lite(668, 249, 184)}"/>`;
    };
    const CHIME = () => `<ellipse cx="130" cy="142" rx="36" ry="4" fill="url(#uso)"/><circle cx="130" cy="90" r="52" fill="#d5dadd"/><circle cx="130" cy="90" r="51.4" fill="url(#usf)"/><circle cx="130" cy="90" r="51.4" fill="url(#usg)" stroke="#83898e" stroke-width=".7"/><g class="vols">${[-2, -1, 0, 1, 2].map((i) => `<circle cx="${(130 + 60 * Math.sin(i * .17)).toFixed(1)}" cy="${(90 - 60 * Math.cos(i * .17)).toFixed(1)}" r="2.2"/>`).join('')}</g>`;
    const DEV = {
      // [title, body, places of what is detected, magnet: x, y, w, h, travel, gap line y, drawing]
      unifi_sense: ['UniFi All-In-One Sensor', SENSE, { motion: [86, 128], alarm: [86, 38], glass: [178, 38], leak: [86, 82], lens: [130, 132], wave: [130, 22] }, [151.6, 99.6, 16, 48, 18, 123.6, pill]],
      unifi_entry: ['UniFi Entry Sensor', ENTRY, { motion: [80, 118], alarm: [80, 44], glass: [178, 38], leak: [80, 134], lens: [119, 60], wave: [119, 26] }, [140.4, 83.6, 21.3, 64.4, 20, 116, ENTRYM]],
      unifi_entry_recessed: ['UniFi Recessed Entry Sensor', RECESS, { motion: [160, 138], alarm: [160, 32], glass: [160, 32], leak: [160, 138], lens: [96, 82], wave: [96, 34] }, [124.3, 56.1, 51.7, 51.7, 17, 82, RECESSM]],
      unifi_motion: ['UniFi Motion Sensor', MOTION, { motion: [78, 116], alarm: [84, 44], glass: [178, 44], leak: [178, 134], lens: [130, 84], wave: [130, 20] }],
      unifi_glass_break: ['UniFi Glass Break Sensor', GLASS, { motion: [78, 116], alarm: [84, 44], glass: [176, 62], leak: [178, 134], lens: [130, 102], wave: [130, 14] }],
      unifi_environmental: ['UniFi Environmental Sensor', ENVIR, { motion: [58, 118], alarm: [204, 44], glass: [204, 44], leak: [96, 149], leak2: [196, 148], probe: 170, lens: [130, 88], wave: [130, 30] }],
      unifi_smoke_co: ['UniFi Smoke and CO Alarm', SMOKE, { alarm: [130, 82], motion: [58, 118], glass: [204, 44], leak: [204, 134], lens: [130, 82], wave: [130, 22] }],
      unifi_air_quality: ['UniFi Air Quality Sensor', AIR, { alarm: [130, 30], motion: [58, 140], glass: [204, 40], leak: [204, 140], lens: [130, 56], wave: [130, 38] }],
      unifi_floodlight: ['UniFi Floodlight', FLOOD, { light: [130, 65], motion: [76, 128], alarm: [80, 44], glass: [178, 38], leak: [178, 134], lens: [130, 137], wave: [130, 18] }],
      unifi_siren: ['UniFi Siren', SIREN, SOUND],
      siren: ['', () => `<rect x="86" y="70" width="88" height="66" rx="10" fill="url(#usw)" ${EDGE}/><path d="M104 84 H156 M104 92 H156 M104 100 H156 M104 108 H156 M104 116 H156 M104 124 H156" stroke="#8b949c" stroke-width="2.6" stroke-linecap="round"/><path class="lens2" d="M98 70 V52 A32 24 0 0 1 162 52 V70Z"/><path d="M106 64 V52 A24 18 0 0 1 122 36" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><rect x="92" y="66" width="76" height="7" rx="2" fill="#c9d0d6" ${EDGE}/>`, SOUND],
      unifi_chime: ['UniFi Smart Chime', CHIME, SOUND],
      chime: ['', () => `<rect x="90" y="30" width="80" height="106" rx="16" fill="url(#usw)" ${EDGE}/><g class="vols">${[-2, -1, 0, 1, 2].map((i) => `<circle cx="${130 + i * 10}" cy="46" r="2.6"/>`).join('')}</g><g fill="#8b949c">${Array.from({ length: 5 }, (_, i) => `<rect x="106" y="${84 + i * 8}" width="48" height="3.4" rx="1.7"/>`).join('')}</g><circle cx="130" cy="66" r="9" fill="url(#usd)" stroke="#c3cad1"/>`, SOUND],
    };
    const DEFS = `<defs><linearGradient id="usp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4854"/><stop offset="1" stop-color="#262e37"/></linearGradient><linearGradient id="usw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f1f4f6"/><stop offset="1" stop-color="#d3d9df"/></linearGradient>
      <radialGradient id="usd" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dfe4"/></radialGradient>
      ${lg('usx', [[0, '#b0b7bd'], [.05, '#d9dde1'], [.16, '#f0f2f3'], [.5, '#fbfcfc'], [.84, '#eef0f2'], [.95, '#cfd5d9'], [1, '#a3abb2']])}${lg('usy', [[0, '#fff', .8], [.035, '#fff', 0], [.3, '#8d969e', 0], [.6, '#8d969e', .07], [.85, '#8d969e', .22], [1, '#8d969e', .36]], DOWN)}<radialGradient id="uso">${stp([[0, '#000', .55], [.55, '#000', .28], [1, '#000', 0]])}</radialGradient>
      <radialGradient id="usl"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fdf3d6" stop-opacity=".75"/><stop offset="1" stop-color="#fdf3d6" stop-opacity="0"/></radialGradient><radialGradient id="ush"><stop offset="0" stop-color="#8c9aa8" stop-opacity=".6"/><stop offset="1" stop-color="#8c9aa8" stop-opacity="0"/></radialGradient>
      <pattern id="usf" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#979ca0"/>${Array.from({ length: 35 }, (_, n) => [n % 5, (n / 5 | 0) - 1]).map(([i, j]) => { const x = i * 1.8, y = j * 1.8 + [0, .9, .3, 1.2, .6][i], q = (i * 7 + ((j + 5) % 5) * 3) % 5; return `<path d="M${(x + .1).toFixed(2)} ${(y + 1.5).toFixed(2)} L${(x + .8).toFixed(2)} ${(y + .15).toFixed(2)} L${(x + 1.5).toFixed(2)} ${(y + 1.3).toFixed(2)}" stroke="${['#fff', '#e3e6e8', '#f3f4f5', '#d3d7da', '#eceeef'][q]}" stroke-width=".85" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${(x + (q % 2 ? 1.1 : .7)).toFixed(2)} ${(y + 1).toFixed(2)} l${q % 2 ? .45 : -.3} .8" stroke="${['#3f4448', '#63696e', '#4c5156', '#7c8287', '#565c61'][q]}" stroke-width=".85" stroke-linecap="round"/>`; }).join('')}</pattern><radialGradient id="usg" cx=".42" cy=".36" r=".68"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient></defs>`;
    // places around the device: the size depends on how many entities are set, never on a state
    const place = (i, n, wide, H = 170) => {
      const F = H - 12;
      if (wide) { const c = n > 8 ? 4 : 2, r = Math.ceil(n / c); return [(c === 2 ? [28, 232] : [13, 247, 37, 223])[i % c], 6 + (i / c | 0) * (F / r) + F / 2 / r, Math.min(c === 2 ? 1.35 : .92, F / r / 27)]; } // beside the wide white drum, never on it
      if (n <= 8) { const r = Math.ceil(n / 2), k = [0, 1.7, 1.6, 1.5, 1.35][r], y = r === 1 ? H / 2 : 6 + (i / 2 | 0) * (F / r) + F / 2 / r; return [i % 2 ? 226 : 34, y, k]; }
      const r = Math.ceil(n / 4), k = Math.min(1.3, F / r / 25), y = 6 + (i / 4 | 0) * (F / r) + F / 2 / r; return [[19, 241, 52, 208][i % 4], y, k];
    };
    // no value: the icon small and grey in a dashed box with a cross (unavailable) or yellow in a dotted box with « ? » (unknown)
    const Q = 'M-2.2 -2 Q-2.2 -4.6 0 -4.6 Q2.4 -4.6 2.4 -2.4 Q2.4 -.8 0 .4 V1.6 M0 4.4 V4.6';
    const miss = (i, v) => (v === 'unavailable' ? `<rect class="bx" x="-10.6" y="-10.6" width="21.2" height="21.2" rx="3" stroke-dasharray="4 2.8"/>${ico(i, .56, 0)}<path class="x" d="M4 4 L10 10 M10 4 L4 10"/>` : `<rect class="bx" x="-10.6" y="-10.6" width="21.2" height="21.2" rx="4" stroke-dasharray=".2 3.2"/>${ico(i, .5, 2)}<g transform="translate(6 -5.6)"><path class="x" d="${Q}"/></g>`);
    // what is detected, drawn 34 units wide next to (or on) the device: value → figure
    const FIG = {
      motion: (v) => [I.motion, v === 'on' ? 'orange' : 'ghost'], smoke: (v) => [I.smoke, v === 'on' ? 'red' : 'ghost'], co: (v) => [I.co, v === 'on' ? 'pink' : 'ghost'],
      glass: (v) => [I.glass + (v === 'on' ? '<path d="M-1 -1 L-8 -6 M-1 -1 L2 -10 M-1 -1 L8 -3 M-1 -1 L5 10 M-1 -1 L-5 10 M-4 -3 L1 -5 L4 -2 L3 4 L-3 4Z" stroke-width="1.3"/>' : '<path d="M-4 -2 L1 -7 M-4 4 L4 -4" stroke-width="1"/>'), v === 'on' ? 'cyan' : 'ghost'],
      alarm: (v) => (v === 'smoke' ? [I.smoke, 'red'] : v === 'co' ? [I.co, 'pink'] : /^(none|off|)$/.test(v) ? [I.alarm, 'ghost'] : [I.alarm, 'red']),
      light: () => ['', 'ghost'], siren: () => ['', 'ghost'],
      ring: (v) => [I.bell + (v === 'none' ? '' : '<path d="M-10 -8 Q-13 -3 -11 2 M10 -8 Q13 -3 11 2"/>'), v === 'none' ? 'ghost' : 'orange'], tone: (v) => [I.note, v === 'none' ? 'ghost' : 'cyan'], buzz: (v) => [I.buzz, v === 'none' ? 'ghost' : 'red'],
      leak: (v) => [I.leak, v === 'on' ? 'water' : 'ghost'], leak2: (v) => [I.leak, v === 'on' ? 'water' : 'ghost'],
    };
    const RANK = (v) => (v === 'off' || v === 'none' ? 0 : v === 'unknown' ? 1 : v === 'unavailable' ? 2 : 3);
    // o: { on: {kind: value} drawn on the device, marks: [{kind, v, id, label, a}], band: air quality level }
    const scene = (model, o) => {
      const [, body, P, G, X = {}] = DEV[model], on = o.on, act = (k) => on[k] !== undefined && RANK(on[k]) === 3, hot = act('alarm') || act('smoke') || act('co'), one = model === 'unifi_smoke_co', lit = act('light') && on.light === 'on', loud = act('siren'), rung = ['ring', 'tone', 'buzz'].find(act);
      let back = '', front = '';
      const [lx, ly] = P.lens, [wx, wy] = P.wave;
      if (act('motion')) back += `<g class="arcs">${[23, 30, 37].map((r, i) => `<path style="animation-delay:${i * .25}s" d="M${lx - r} ${ly - r * .62} A${r * 1.18} ${r * 1.18} 0 0 0 ${lx - r} ${ly + r * .62} M${lx + r} ${ly - r * .62} A${r * 1.18} ${r * 1.18} 0 0 1 ${lx + r} ${ly + r * .62}"/>`).join('')}</g>`;
      if (hot) back += one ? `<circle class="hot" cx="${lx}" cy="${ly}" r="66"/><g class="waves">${[66.5, 71.5].map((r) => `<path d="M${lx - r * .94} ${ly - r * .34} A${r} ${r} 0 0 0 ${lx - r * .94} ${ly + r * .34} M${lx + r * .94} ${ly - r * .34} A${r} ${r} 0 0 1 ${lx + r * .94} ${ly + r * .34}"/>`).join('')}</g>`
        : `<g class="waves">${[12, 20, 28].map((r, i) => `<path style="animation-delay:${i * .2}s" d="M${wx - r} ${wy - 2} A${r} ${r} 0 0 1 ${wx + r} ${wy - 2}"/>`).join('')}</g>`;
      if (model === 'unifi_floodlight') back += '<ellipse cx="130" cy="86" rx="78" ry="84" fill="url(#ush)"/>';
      if (lit) back += `<ellipse class="ubeam" cx="130" cy="74" rx="125" ry="92" fill="url(#usl)" style="opacity:${(.25 + .75 * (o.level ?? 1)).toFixed(2)}"/>`;
      if (loud || rung) back += `<g class="waves w-${loud ? 'siren' : rung}">${(loud ? [66, 77, 88] : [62, 71]).map((r, i) => `<path style="animation-delay:${i * .2}s" d="M${130 - r * .9} ${84 - r * .44} A${r} ${r} 0 0 0 ${130 - r * .9} ${84 + r * .44} M${130 + r * .9} ${84 - r * .44} A${r} ${r} 0 0 1 ${130 + r * .9} ${84 + r * .44}"/>`).join('')}</g>`;
      if (act('leak')) back += `<ellipse class="pud" cx="${model === 'unifi_environmental' ? 130 : 136}" cy="152" rx="${model === 'unifi_environmental' ? 66 : 58}" ry="11"/><ellipse class="rip" cx="130" cy="152" rx="34" ry="5"/>`;
      if (on.leak2 !== undefined) front += `<path d="M130 126 C130 150 ${P.probe || 178} 122 ${P.probe || 178} 139" fill="none" stroke="#9aa3ab" stroke-width="3.4"/><path d="M130 126 C130 150 ${P.probe || 178} 122 ${P.probe || 178} 139" fill="none" stroke="#f1f4f6" stroke-width="2.2"/><rect x="${(P.probe || 178) - 9}" y="138" width="18" height="9" rx="2" fill="#f4f6f8" ${EDGE}/>`;
      if (G && (on.contact !== undefined || /entry/.test(model))) {
        const v = on.contact === undefined ? 'off' : on.contact, open = v === 'on', [x, y, w, h, dx, gy] = G, edge = dx > 0 ? x : x + w;
        front += `<g class="mg ${lost(v) ? v : open ? 'open' : 'shut'}"><g class="mag" style="--dx:${open ? dx : 0}px">${G[6](x, y, w, h)}</g><path class="gap" d="${open ? `M${edge} ${gy - 13} V${gy + 13} M${edge + dx - Math.sign(dx) * 1.5} ${gy - 13} V${gy + 13} M${edge + dx * .1} ${gy} H${edge + dx * .84}` : `M${edge - 2} ${gy} H${edge + 2}`}"/>${lost(v) ? `<rect class="bx" x="${x - 2.5}" y="${y - 2.5}" width="${w + 5}" height="${h + 5}" rx="4" stroke-dasharray="${v === 'unavailable' ? '5 3.4' : '.2 4'}"/>${at(x + w / 2, gy, `<path class="x" d="${v === 'unavailable' ? 'M-3.4 -3.4 L3.4 3.4 M3.4 -3.4 L-3.4 3.4' : Q}"/>`, 1.2)}` : ''}</g>`;
      }
      if (hot && one) front += `<circle cx="${lx}" cy="${ly}" r="25" fill="#20262c"/>`;
      for (const k of Object.keys(FIG)) {
        const v = on[k]; if (v === undefined) continue;
        const duo = one && /^(smoke|co)$/.test(k) && on.smoke !== undefined && on.co !== undefined, [x, y] = duo ? [k === 'co' ? 141.5 : 118.5, 82] : P[k] || P.alarm, s = lost(v) ? null : FIG[k](v), big = one ? 1.5 : k === 'glass' && model === 'unifi_glass_break' ? 1.9 : /^(motion|ring|tone|buzz)$/.test(k) ? 1.6 : 1.35;
        if (/^(light|siren)$/.test(k)) { if (!s) front += `<circle cx="${x}" cy="${y}" r="${k === 'light' ? 14 : 21}" fill="#20262c"/>`; else continue; }
        front += at(x, y, s ? s[0] : miss(k === 'alarm' ? I.alarm : k === 'light' ? I.lamp : k === 'siren' ? I.siren : k === 'ring' ? I.bell : FIG[k]('on')[0], v), duo ? .95 : big, `fg f-${k} ${s ? s[1] + (one && s[1] === 'ghost' ? ' etch' : '') : `mk ${v === 'unavailable' ? 'na' : 'unk'}`}`);
        if (s && k.startsWith('leak') && v === 'on') front += `<path class="dr" d="M${x - 14} ${y - 16} q-2.6 4 0 6 q2.6 -2 0 -6 M${x + 14} ${y - 20} q-2.6 4 0 6 q2.6 -2 0 -6"/>`;
      }
      if (X.back) back += X.back(o); if (X.front) front += X.front(o); // devices of a card of its own
      const vals = Object.values(on), dead = o.dead !== undefined ? o.dead : vals.length ? vals.every((v) => v === 'unavailable') : o.band === -1, led1 = (o.marks.find((m) => m.kind === 'led') || {}).v, n = o.marks.length, volm = o.marks.find((m) => m.kind === 'vol'), vol = volm && (lost(volm.v) ? volm.v : parseFloat(volm.v));
      // more than ten marks: those in their normal state step back (smaller inside the same place), what is switched off or wrong stands out
      const marks = o.marks.map((m, i) => { const wide = model === 'unifi_air_quality' || X.wide, [x, y, k] = place(i, n, wide, X.h), [ic, f, c] = M[m.kind], v = m.v, gone = lost(v) && !(v === 'unknown' && m.a.event), cl = gone ? (v === 'unavailable' ? 'na' : 'unk') : c(v, m.a), calm = n > 10 && (/^(calm|good|blue)$/.test(cl) || (m.kind === 'press' && cl === 'dim')) && !m.a.fresh, d = gone ? miss(ic, v) : f(v, m.a);
        return at(+x.toFixed(1), +y.toFixed(1), `<title>${esc(m.label)}</title><rect x="-13" y="-13" width="26" height="26" fill="transparent" stroke="none"/>${calm ? `<g class="qt"${wide ? '' : ' transform="scale(.74)"'}>${d}</g>` : d}`, k, `mk ${cl}${n > 10 && cl === 'dim' && !calm ? ' odd' : ''}" data-eid="${esc(m.id)}`); }).join('');
      return `<rect width="260" height="${X.h || 170}" rx="12" fill="url(#usp)"/>${SH(model)}${back}<g class="dev l-${led1 === undefined ? 'no' : led1}${dead ? ' dead' : ''}${lit ? ' lampon' : ''}${act('motion') ? ' seen' : ''}${loud ? ' loud' : ''}${hot ? ' al' : ''}${vol === undefined ? '' : ` v-${lost(vol) ? vol : vol > 0 ? Math.max(1, Math.min(5, Math.ceil(vol / 20))) : 0}`}${o.band === undefined ? '' : ` b${o.band}`}${o.marks.some((m) => m.kind === 'w_ring' && m.v === 'off') ? ' dark' : ''}">${body()}</g>${front}${marks}`;
    };

    const CSS_USP = `
.usp-on .head{flex-wrap:nowrap}.usp-on .title{display:block;min-width:0;white-space:nowrap;text-overflow:ellipsis}.usp-on .badge{flex:none;max-width:58%;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}
/* the line of text under the drawing keeps its place when there is nothing to say: the card has the same height in every state */
svg.usp~:is(.alert:not(#dsalert),.line,.sub):not([hidden]){display:block!important;box-sizing:border-box;height:22px;margin:4px 0 0!important;padding:0 8px!important;font-size:12px;line-height:22px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}svg.usp~.alert:not(.on,#dsalert){visibility:hidden}svg.usp~.alert ha-icon{--mdc-icon-size:16px;vertical-align:-2px;margin-inline-end:6px}svg.usp~[hidden]{display:none}
.compact svg.usp{height:calc(100% * min(1,var(--illus-scale,1)));max-width:none;margin:0}svg.usp~.ctl.keep{display:flex;min-height:28px}.usp-chart .msg{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:var(--uh,115px);padding:0 4px}
svg.usp{display:block;width:100%;max-width:calc(320px * var(--illus-scale,1));height:auto;margin:6px auto 0;overflow:hidden;filter:none!important;opacity:1!important;cursor:pointer;border-radius:10px;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.usp .dead{filter:brightness(.5)}
.usp .uled{fill:#c3cad1}.usp .l-no .uled.rest{fill:#2f9bff}.usp .l-no.dead .uled.rest{fill:#1c2126}.usp .l-on .uled{fill:#2f7bff;filter:drop-shadow(0 0 3px #2f7bff)}.usp .l-off .uled{fill:#1c2126}.usp .l-unavailable .uled,.usp .l-unknown .uled{fill:none;stroke:#7b848c;stroke-width:1;stroke-dasharray:1.4 1}.usp .l-unknown .uled{stroke:#c79200}
.usp .l-no .uled.under{fill:none}.usp .uled.bar{fill:none!important;stroke:none;stroke-width:2.8;stroke-linecap:round}.usp .l-on .uled.bar{stroke:#2f7bff}.usp .l-off .uled.bar{stroke:#0b0d0f}.usp .l-unavailable .uled.bar{stroke:#98a1aa;stroke-width:2;stroke-dasharray:3 3.6}.usp .l-unknown .uled.bar{stroke:#ffd54f;stroke-width:2;stroke-dasharray:.1 4}.usp .al .uled.bar{stroke:#ff3b2d;stroke-width:3.2;stroke-dasharray:none;filter:drop-shadow(0 0 4px #ff3b2d)}
.usp .band{fill:none;stroke:#aab2ba;stroke-width:3.4;stroke-linecap:round}.usp .b-2 .band{stroke:#ffd54f;stroke-dasharray:.2 7}.usp .b0 .band{stroke:#2fd36b;filter:drop-shadow(0 0 4px #2fd36b)}.usp .b1 .band{stroke:#ffd23d;filter:drop-shadow(0 0 4px #ffd23d)}.usp .b2 .band{stroke:#ff4b3e;filter:drop-shadow(0 0 4px #ff4b3e)}.usp .b3 .band{stroke:#b04bff;filter:drop-shadow(0 0 6px #b04bff);animation:usblink 1.4s ease-in-out infinite}.usp .dark .band{stroke-width:1.6;filter:none;animation:none}
.usp .mk,.usp .fg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;color:#eef3f7}.usp .fl{fill:currentColor}.usp .mk{pointer-events:auto;cursor:pointer}
.usp .tx{fill:currentColor;stroke:none;font-size:9px;font-weight:700;text-anchor:middle}
.usp .qt{opacity:.62}.usp .good{color:#4fd07a}.usp .calm{color:#9fb4a8}.usp .dim{color:#7d8790}.usp .bad{color:#ff5a4f}.usp .warn{color:#ffb02e}.usp .blue{color:#5b9bff}.usp .cut{stroke:#ff6b60}.usp .odd{color:#dfe5ea}

.usp .warm{color:#ffe08a}.usp .lamps{fill:#c08a3c}.usp .lampon .lamps{fill:#fff;stroke:#fff;stroke-width:12;stroke-linejoin:round;filter:drop-shadow(0 0 22px #fff3cf)}.usp .lampon .shine{display:none}.usp .seen .pir{fill:#7a4a10;stroke:#ffa726;stroke-width:14}
.usp .lring{fill:none;stroke:none;stroke-width:5.4}.usp .loud .lring{stroke:#ff2d20;filter:drop-shadow(0 0 5px #ff2d20);animation:usblink .5s steps(2,jump-none) infinite}.usp .lens2{fill:#8f2a24;stroke:#5e1a16;stroke-width:1}.usp .loud .lens2{fill:#ff3b2d;filter:drop-shadow(0 0 8px #ff2d20);animation:usblink .5s steps(2,jump-none) infinite}
.usp .vols circle{fill:#aeb6bd;stroke:#8b949c;stroke-width:.6}.usp .w-ring.waves path{stroke:#ffa726}.usp .w-tone.waves path{stroke:#5fe0f2}.usp .v-unavailable .vols circle,.usp .v-unknown .vols circle{fill:none;stroke-dasharray:1.4 1}.usp .v-unknown .vols circle{stroke:#c79200}
.usp .v-1 .vols circle:nth-child(-n+1),.usp .v-2 .vols circle:nth-child(-n+2),.usp .v-3 .vols circle:nth-child(-n+3),.usp .v-4 .vols circle:nth-child(-n+4),.usp .v-5 .vols circle{fill:#fff;stroke:#5b9bff;filter:drop-shadow(0 0 2px #7fb1ff)}
.usp .bad .tri{fill:currentColor;fill-opacity:.25}.usp .na{color:#98a1aa}.usp .unk{color:#ffd54f}.usp .x{stroke-width:2.2}.usp .na .x{stroke:#dfe4e8}
.usp .ghost{color:#6c7781;opacity:.75}.usp .etch{color:#c3cad0;opacity:1}.usp .orange{color:#ffa726}.usp .red{color:#ff4a3d}.usp .pink{color:#ff4f9a}.usp .cyan{color:#5fe0f2}.usp .water{color:#58b4ff}
.usp .orange,.usp .red,.usp .pink,.usp .cyan{animation:usblink 1.1s ease-in-out infinite}
.usp .f-alarm,.usp .f-smoke,.usp .f-co{stroke-width:2}
.usp .arcs path{fill:none;stroke:#ffa726;stroke-width:2.6;stroke-linecap:round;animation:usblink 1.2s ease-in-out infinite}.usp .waves path{fill:none;stroke:#ff4a3d;stroke-width:3;stroke-linecap:round;animation:usblink .8s ease-in-out infinite}.usp .hot{fill:#ff4a3d;fill-opacity:.3}
.usp .pud{fill:#3f9be8;fill-opacity:.8;stroke:#a9d9ff;stroke-width:1.2}.usp .rip{fill:none;stroke:#d7eeff;stroke-width:1.2;animation:usblink 1.6s ease-in-out infinite}.usp .dr{fill:#7cc7ff;animation:usdrop 1.3s ease-in infinite}
.usp .mag{transform:translateX(var(--dx))}.usp .gap{fill:none;stroke-width:2.4;stroke-linecap:round;stroke:#4fd07a}.usp .open .gap{stroke:#ffb02e}.left_open .usp .open .gap{stroke:#ff4a3d;stroke-width:3.4;animation:usblink .8s infinite}
.usp .mg.unavailable .mag,.usp .mg.unknown .mag{opacity:.35}.usp .mg .bx,.usp .mg .x{fill:none;stroke:#dfe4e8;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.usp .mg.unknown .bx,.usp .mg.unknown .x{stroke:#ffd54f}.usp .mg.unavailable .gap,.usp .mg.unknown .gap{display:none}
@keyframes usblink{50%{opacity:.35}}@keyframes usdrop{0%{transform:translateY(-6px);opacity:0}30%{opacity:1}100%{transform:translateY(16px);opacity:0}}
.noanim .usp *{animation:none!important;transition:none!important}@media (prefers-reduced-motion:reduce){.usp *{animation:none!important;transition:none!important}}
`;
    // how long an event stays « now »: an event has a start and no end
    const HOLD = { alarm: 300, maint: 3600, aevent: 300, press: 30, ring: 10, tone: 10, buzz: 10 };
    const eventOf = (s, sec) => { const t = Date.parse(String(s && s.state)), age = (Date.now() - t) / 1000; return age > -60 && age < sec ? sec - age : 0; };
    return {
      has: (m) => Object.hasOwn(DEV, m || ''), title: (m) => DEV[m][0], css: CSS_USP, scene,
      // a card with devices of its own: { model: [title, drawing, places, , { h: height of the stage, wide, back, front }] }, marks and translation keys
      add: (dev, marks, keys) => { Object.assign(DEV, dev); Object.assign(M, marks); Object.assign(KEYS, keys); },
      kit: { at, esc, lost, stp, lg, U, DOWN, floor, both, num, word, ico, toggle, value, sw, plain, I, EDGE },
      eventOf,
      options: (...ms) => ms.map((m) => ({ value: m, label: DEV[m][0] })),
      svg: (label, m) => `<svg class="usp" viewBox="0 0 260 ${((DEV[m] || [])[4] || {}).h || 170}" role="img" text-rendering="geometricPrecision" aria-label="${esc(label)}">${DEFS}<g class="usg"></g></svg>`,
      // an event entity as an on / off state: its type while it is recent, else off; unknown = it never fired
      calm: (s, id, sec = HOLD.alarm) => (!s || !/^event\./.test(id || '') || s.state === 'unavailable' ? s : { ...s, state: eventOf(s, sec) ? String((s.attributes || {}).event_type || 'on') : 'off' }),
      // ids: [entity id, kind if the entity does not tell]; band: air quality level
      draw(card, ids, band, level, own) {
        const h = card._hass, on = {}, marks = [], seen = new Set(), now = []; let leaks = 0;
        for (const [id, def] of ids) {
          if (!id || seen.has(id)) continue; seen.add(id);
          const s = h.states[id] || { state: 'unavailable', attributes: {} }, ev = /^event\./.test(id), a = s.attributes || {};
          let kind = kindOf(h, id, s, def), v = String(s.state);
          if (kind === 'leak' && leaks++) kind = 'leak2';
          const once = ev || /^(press|ring|tone|buzz)$/.test(kind), left = once ? eventOf(s, (kind === 'ring' && Number(card._c.ring_seconds)) || (/^e_/.test(kind) && Number(card._c.event_seconds)) || HOLD[kind] || 30) : 0; if (left) now.push(left);
          if (Object.hasOwn(M, kind)) {
            let txt = v; try { txt = (h.formatEntityState && h.formatEntityState(s)) || v; } catch (e) { /* raw state */ }
            marks.push({ kind, v, id, label: `${a.friendly_name || id}: ${ev && a.event_type ? a.event_type : txt}`, a: { fresh: left > 0, last: lost(v) ? '' : a.event_type || '', event: ev || kind === 'press', text: txt, low: Number(card._c.battery_low) || 20, unit: { '°C': '°', '°F': '°', '%': '%', lx: '', lux: '' }[a.unit_of_measurement] || '' } });
          } else {
            if (/^(siren|light)$/.test(kind) && !lost(v)) v = ON.test(v) ? 'on' : 'off';
            else if (kind === 'ring' && /^(on|off)$/.test(v)) v = v === 'on' ? 'on' : 'none';
            else if (once && v !== 'unavailable' && !(kind === 'ring' && v === 'unknown' && !ev)) v = left ? (kind === 'ring' ? 'on' : String(a.event_type || 'on')) : 'none';
            if (on[kind] === undefined || RANK(v) > RANK(on[kind])) on[kind] = v;
          }
        }
        clearTimeout(card._uspT); card._uspT = now.length ? setTimeout(() => card.isConnected && card._render(), Math.min(...now) * 1000 + 200) : 0;
        const svg = card._root.querySelector('svg.usp'), g = svg.querySelector('.usg'), html = scene(card._c.model, { on, marks, band, level, ...own });
        card._card.classList.add('usp-on');
        if (card._usp !== html || !g.firstChild) { card._usp = html; g.innerHTML = html; }
        if (!svg._bound) { svg._bound = true; svg.addEventListener('click', (e) => { const m = e.target.closest && e.target.closest('[data-eid]'); if (m) { e.stopPropagation(); e.stopImmediatePropagation(); card._more(m.dataset.eid); } }, true); }
        return on;
      },
    };
  })();
  // INKBIRD front views: native HA Bluetooth sensor entities only. Source ledger in docs/cards/inkbird.md.
  const INK_T = {"en":{"temperature":"Temperature","humidity":"Humidity","battery":"Battery","pressure":"Pressure","co2":"CO₂","probe":"Probe"},"cs":{"temperature":"Teplota","humidity":"Vlhkost","battery":"Baterie","pressure":"Tlak","co2":"CO₂","probe":"Sonda"},"da":{"temperature":"Temperatur","humidity":"Luftfugtighed","battery":"Batteri","pressure":"Tryk","co2":"CO₂","probe":"Probe"},"de":{"temperature":"Temperatur","humidity":"Luftfeuchtigkeit","battery":"Akku","pressure":"Druck","co2":"CO₂","probe":"Sonde"},"es":{"temperature":"Temperatura","humidity":"Humedad","battery":"Batería","pressure":"Presión","co2":"CO₂","probe":"Sonda"},"fr":{"temperature":"Température","humidity":"Humidité","battery":"Batterie","pressure":"Pression","co2":"CO₂","probe":"Sonde"},"hu":{"temperature":"Hőmérséklet","humidity":"Páratartalom","battery":"Akkumulátor","pressure":"Nyomás","co2":"CO₂","probe":"Szonda"},"it":{"temperature":"Temperatura","humidity":"Umidità","battery":"Batteria","pressure":"Pressione","co2":"CO₂","probe":"Sonda"},"nb":{"temperature":"Temperatur","humidity":"Fuktighet","battery":"Batteri","pressure":"Trykk","co2":"CO₂","probe":"Sonde"},"nl":{"temperature":"Temperatuur","humidity":"Vochtigheid","battery":"Accu","pressure":"Druk","co2":"CO₂","probe":"Sonde"},"pl":{"temperature":"Temperatura","humidity":"Wilgotność","battery":"Bateria","pressure":"Ciśnienie","co2":"CO₂","probe":"Sonda"},"pt-BR":{"temperature":"Temperatura","humidity":"Umidade","battery":"Bateria","pressure":"Pressão","co2":"CO₂","probe":"Sonda"},"pt-PT":{"temperature":"Temperatura","humidity":"Humidade","battery":"Bateria","pressure":"Pressão","co2":"CO₂","probe":"Sonda"},"ro":{"temperature":"Temperatură","humidity":"Umiditate","battery":"Baterie","pressure":"Presiune","co2":"CO₂","probe":"Sondă"},"ru":{"temperature":"Температура","humidity":"Влажность","battery":"Батарея","pressure":"Давление","co2":"CO₂","probe":"Щуп"},"sr":{"temperature":"Температура","humidity":"Влажност","battery":"Батерија","pressure":"Притисак","co2":"CO₂","probe":"Сонда"},"sr-Latn":{"temperature":"Temperatura","humidity":"Vlažnost","battery":"Baterija","pressure":"Pritisak","co2":"CO₂","probe":"Sonda"},"sv":{"temperature":"Temperatur","humidity":"Luftfuktighet","battery":"Batteri","pressure":"Tryck","co2":"CO₂","probe":"Givare"},"tr":{"temperature":"Sıcaklık","humidity":"Nem","battery":"Pil","pressure":"Basınç","co2":"CO₂","probe":"Prob"},"uk":{"temperature":"Температура","humidity":"Вологість","battery":"Батарея","pressure":"Тиск","co2":"CO₂","probe":"Щуп"}};
  const INKBIRD = Object.freeze({
    inkbird_ibs_th1: {group:'room',label:'IBS-TH1',finish:'White', shape:'disc', keys:['temperature','humidity','battery']},
    inkbird_ibs_th2: {group:'room',label:'IBS-TH2',finish:'White',shape:'square',keys:['temperature','humidity','battery']},
    inkbird_ibs_p01b: {group:'room',label:'IBS-P01B',finish:'White',shape:'pool',keys:['temperature','battery']},
    inkbird_ith_12s: {group:'room',label:'ITH-12S',finish:'White',shape:'slim',keys:['temperature','humidity','battery']},
    inkbird_ith_11_b: {group:'room',label:'ITH-11-B',finish:'White',shape:'pill',keys:['temperature','humidity','battery']},
    inkbird_ith_13_b: {group:'room',label:'ITH-13-B',finish:'White',shape:'lcd13',keys:['temperature','humidity','battery']},
    inkbird_ith_21_b: {group:'room',label:'ITH-21-B',finish:'White',shape:'lcd21',keys:['temperature','humidity','battery']},
    inkbird_iam_t1: {group:'air',label:'IAM-T1',finish:'White / Grey',shape:'eink',keys:['co2','temperature','humidity','pressure']},
    inkbird_iam_t2: {group:'air',label:'IAM-T2',finish:'White',shape:'circle',keys:['co2','temperature','humidity']},
    inkbird_ibt_2x: {group:'bbq',label:'IBT-2X',finish:'Black',shape:'bbq2',ports:2},
    inkbird_ibt_4xs: {group:'bbq',label:'IBT-4XS',finish:'Black / Orange',shape:'bbq4',ports:4},
    inkbird_ibt_6xs_black: {group:'bbq',label:'IBT-6XS',finish:'Black',shape:'bbq6',ports:6},
    inkbird_ibt_6xs_red: {group:'bbq',label:'IBT-6XS',finish:'Black / Red',shape:'bbq6',ports:6},
  });
  const inkModel = (key,group) => Object.prototype.hasOwnProperty.call(INKBIRD,key) && INKBIRD[key].group===group ? INKBIRD[key] : null;
  const inkOptions = group => Object.entries(INKBIRD).filter(([,m])=>m.group===group).map(([value,m])=>({value,label:'INKBIRD '+m.label+' — '+m.finish}));
  // Explicit sensor domain and reported units; no unit defaults or inferred alarm/occupancy.
  const INK_METRICS = {temperature:{dc:['temperature'],unit:['°C','°F','K']},humidity:{dc:['humidity'],unit:['%']},battery:{dc:['battery'],unit:['%']},co2:{dc:['carbon_dioxide'],unit:['ppm']},pressure:{dc:['pressure','atmospheric_pressure'],unit:['hPa','mbar','Pa','kPa','bar','inHg','mmHg','psi']}};
  const inkRead = (h,id,k) => {
    const s=typeof id==='string' && id.startsWith('sensor.') && h?.states?.[id], a=s?.attributes||{}, raw=String(s?.state??'').trim(), metric=INK_METRICS[k], unit=a.unit_of_measurement;
    if(!s || a.assumed_state || !metric || !metric.unit.includes(unit) || (a.device_class&&!metric.dc.includes(a.device_class)) || !/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw))return null;
    const v=Number(raw);if(!Number.isFinite(v)||(k==='battery'||k==='humidity')&&(v<0||v>100)||(k==='co2'||k==='pressure')&&v<0)return null;
    return {v,unit};
  };
  const inkSafeConfig=(c,m)=>{
    if(!m)return c;const wh=['device','model','variant','style','name','language','locale','animations','compact','transparent','illustration_size','show_status','entity_temperature','entity_humidity','entity_battery','entity_co2','entity_pressure','entity','probes'];
    return Object.fromEntries(Object.entries(c).filter(([k])=>wh.includes(k)));
  };
  const inkCSS=`
    :host{display:block;min-width:0}
    ha-card.inkbird{display:block;height:auto;padding:12px;box-sizing:border-box;min-width:0;overflow:hidden;font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif);container-type:inline-size}
    .ink-head{font-size:14px;font-weight:600;line-height:1.3;overflow-wrap:anywhere;margin-bottom:5px;color:var(--primary-text-color)}
    .ink-front{width:min(100%,calc(218px * var(--illus-scale,1)));height:auto;display:block;margin:0 auto 6px;overflow:visible}
    .ink-readings{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,84px),1fr));gap:6px}
    .ink-row{appearance:none;border:0;border-radius:10px;text-align:left;background:var(--secondary-background-color,rgba(127,127,127,.12));color:var(--primary-text-color);padding:7px;min-width:0;font:inherit;cursor:pointer}
    .ink-row:disabled{cursor:default;opacity:.7}
    .ink-row span{display:block;overflow-wrap:anywhere;font-size:10px;line-height:1.2;color:var(--secondary-text-color)}
    .ink-row b{font-size:13px;line-height:1.4;overflow-wrap:anywhere}
    .ink-row[data-known="false"] b{color:var(--secondary-text-color)}
    .ink-live{opacity:.9}.inkbird[data-known="false"] .ink-live{opacity:.38}
    .ink-progress{background:rgba(127,127,127,.22);height:3px;border-radius:2px;margin-top:4px;overflow:hidden}
    .ink-progress i{display:block;background:#3299c1;width:0%;height:100%;transition:width .45s ease-out}
    .ink-row[data-known="false"] .ink-progress i{transition:none!important;visibility:hidden}
    .ink-change{animation:inkbird-sample .68s ease-out}
    @keyframes inkbird-sample{0%{opacity:.4}100%{opacity:1}}
    .inkbird.noanim .ink-change{animation:none}.inkbird.noanim .ink-progress i{transition:none}
    .inkbird.transparent{background:transparent!important;box-shadow:none!important;}
    @container(max-width:180px){.ink-head{font-size:12px}.ink-row{padding:5px}.ink-row b{font-size:11px}.ink-readings{gap:4px}.ink-front{width:100%}}
    @media(prefers-reduced-motion:reduce){.ink-change{animation:none}.ink-progress i{transition:none}}
  `;
  const inkSVG=m=>{
    const sh=m.shape, label=m.label, finish=m.finish;
    const r=(x,y,w,h,rx,fill,stroke='#aeb4b7')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width=".55"/>`;
    const widthMap={pool:{temperature:43},slim:{temperature:43,humidity:41},lcd13:{temperature:67,humidity:67},lcd21:{temperature:75,humidity:75},eink:{co2:50,temperature:29,humidity:29},circle:{co2:55,humidity:29,temperature:29},bbq2:{probe1:65,'probe-index':18},bbq4:{probe1:65,'probe-index':18},bbq6:{probe1:69,'probe-index':18}};
    const t=(x,y,sz,key,fill='#202d30',extra='')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="600" text-anchor="middle" fill="${fill}" ${key?'data-ink="'+key+'" data-ink-max="'+(widthMap[sh]?.[key]||60)+'" class="ink-live"':''} ${extra}>${key?'—':label}</text>`;
    const brand=(x,y,fill='#4e6a78',sz=5.5)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${fill}">INKBIRD</text>`;
    const lcd=(x,y,w,h,rx=3)=>r(x,y,w,h,rx,'url(#ink-lcd)','#b7c1bb');
    const body=(x,y,w,h,rx)=>r(x,y,w,h,rx,'url(#ink-white)');
    const bevel=(x,y,w,h,rx)=>r(x,y,w,h,rx,'none','#fff');
    const display=(x,y,w,h)=>r(x,y,w,h,3,'url(#ink-glass)','#303740');
    let a='';
    if(sh==='disc'){
      a=`<ellipse cx="120" cy="118" rx="56" ry="5" fill="#20323c" opacity=".16"/><circle cx="120" cy="65" r="53" fill="url(#ink-white)" stroke="#bfc6ca" stroke-width=".65"/><circle cx="120" cy="65" r="30" fill="url(#ink-dish)" stroke="#e4e7e9" stroke-width=".55"/>${brand(120,68,'#505962',8)}<path d="M109 112h22m-19 3h16" stroke="#bac2c7" stroke-width="1.4" stroke-linecap="round"/>`;
    }else if(sh==='square'){
      a=body(68,12,104,104,18)+bevel(70,14,100,100,16)+`<circle cx="151" cy="28" r="6.5" fill="#c8cdd0"/><circle cx="85" cy="45" r="2.4" fill="#252b31"/>`+brand(120,89,'#20a4d3',8);
    }else if(sh==='pill'){
      a=body(87,9,66,112,13)+bevel(89,11,62,108,11)+r(93,17,54,94,10,'#f1f2f2','#d4d8da')+brand(120,67,'#a2a9ac',7)+`<path d="M112 115h16" stroke="#c2c8cb" stroke-width="2" stroke-linecap="round"/>`;
    }else if(sh==='pool'){
      a=`<path d="M88 62 L91 108 Q120 125 149 108 L152 62Z" fill="url(#ink-white)" stroke="#c6cbcf" stroke-width=".8"/><ellipse cx="120" cy="54" rx="55" ry="28" fill="url(#ink-white)" stroke="#c5cbd0" stroke-width=".75"/><ellipse cx="120" cy="50" rx="48" ry="20" fill="#e5e9e9" stroke="#fff" stroke-width=".65"/><ellipse cx="120" cy="50" rx="25" ry="13.5" fill="url(#ink-lcd)" stroke="#9facaa" stroke-width=".65"/><path d="M163 35v-11q2-8 7 0v12" fill="#e5e9e9" stroke="#d0d6d8" stroke-width=".6"/><circle cx="99" cy="64" r="2" fill="#29353d"/>`+t(120,54,11,'temperature')+brand(120,74,'#79818a',4.8);
    }else if(sh==='slim'){
      a=body(24,40,192,67,9)+bevel(26,42,188,63,8)+lcd(49,48,92,47,4)+t(73,77,14,'temperature')+t(117,77,14,'humidity')+r(151,50,17,9,5,'#e0e3e4')+r(151,82,17,9,5,'#e0e3e4')+`<circle cx="38" cy="71" r="3.2" fill="#283137"/><path d="M176 50l4 4-4 4v-8" fill="none" stroke="#647178" stroke-width=".7"/><text x="189" y="90" font-size="4.5" text-anchor="middle" fill="#677176">MIN/MAX</text>`+brand(180,74,'#20a4d3',8);
    }else if(sh==='lcd13'||sh==='lcd21'){
      const large=sh==='lcd21',x=large?30:50,w=large?180:140,y=14,h=105;
      a=body(x,y,w,h,8)+bevel(x+2,y+2,w-4,h-4,7)+lcd(x+9,y+8,w-18,h-32,3);
      a+=large?t(80,79,23,'temperature')+t(157,79,23,'humidity')+`<path d="M${x+17} 38h${w-34}" stroke="#75857c" stroke-opacity=".25"/><text x="120" y="35" font-size="9" text-anchor="middle" fill="#61736c">— : —</text>`:t(91,52,20,'temperature')+t(91,84,20,'humidity')+`<path d="M61 61h118M133 26v65" stroke="#63716a" stroke-opacity=".33"/><text x="155" y="43" font-size="7" text-anchor="middle" fill="#5a6761">MAX —</text><text x="155" y="54" font-size="7" text-anchor="middle" fill="#5a6761">MIN —</text><text x="155" y="75" font-size="7" text-anchor="middle" fill="#5a6761">MAX —</text><text x="155" y="86" font-size="7" text-anchor="middle" fill="#5a6761">MIN —</text>`;
      a+=brand(120,110,'#849197',7);
    }else if(sh==='eink'){
      a=body(67,9,106,112,7)+bevel(69,11,102,108,6)+r(77,23,86,65,1,'#e3e7e7','#ccd1d0')+t(111,59,24,'co2')+t(148,46,10,'temperature')+t(148,71,10,'humidity')+`<path d="M83 75H158" stroke="#a3aaad" stroke-dasharray="2 1.7" stroke-width="4"/>`+r(67,93,106,28,4,'url(#ink-fabric)','#777b7e')+brand(120,111,'#f0f2f2',7);
    }else if(sh==='circle'){
      a=body(75,6,90,120,13)+bevel(77,8,86,116,11)+`<circle cx="120" cy="49" r="35" fill="#c7e7f2" stroke="#b9d6e3" stroke-width=".7"/><circle cx="120" cy="49" r="31.5" fill="url(#ink-lcd)" stroke="#eef9ff" stroke-width=".85"/>`+t(120,47,20,'co2')+t(105,64,10,'humidity')+t(138,64,10,'temperature')+brand(120,75,'#6e838a',4.5)+r(118,91,4,19,2,'#a0aeb2','#8f9ea4');
    }else{
      const hex=sh==='bbq6',two=sh==='bbq2',accent=m.finish.includes('Red')?'#bd3e3b':sh==='bbq4'?'#f48014':'#555d62';
      if(hex){
        a=`<path d="M83 7H157L190 66L157 125H83L50 66Z" fill="url(#ink-black)" stroke="#15191c" stroke-width="1.4"/><path d="M85 17H155L182 66L155 115H85L58 66Z" fill="${accent}" stroke="#34393d" stroke-width=".8"/><path d="M87 21H153L178 66L153 111H87L62 66Z" fill="url(#ink-glass)" stroke="#151a1e" stroke-width=".75"/>`;
      }else{
        a=r(61,13,118,106,28,accent,'#30363b')+r(63,15,114,102,26,'url(#ink-black)','#21272a')+r(72,26,96,80,14,'url(#ink-glass)','#3a4145')+(sh==='bbq4'?r(99,110,42,8,2,accent,'#af641b'):'');
      }
      a+=brand(120,37,'#7a8083',7)+t(128,72,25,'probe1','#e04235')+r(72,61,13,16,3,'#2a2f32','#596066')+t(78.5,72,10,'probe-index','#f46b5f')+r(112,85,16,11,5,'#343a40','#373c40');
      // Physical port count is static; separate numbered readouts are dashboard telemetry, not the physical screen multiplex state.
      const ports=Array.from({length:m.ports},(_,i)=>{if(hex){const [px,py]=[[59,83],[68,97],[181,83],[172,97],[110,13],[130,13]][i];return `<text x="${px}" y="${py}" font-size="4.5" fill="#c3c7c9" text-anchor="middle">${i+1}</text>`;}const px=two?(i===0?70:170):80+i*27;return `<circle cx="${px}" cy="20" r="2.6" fill="#080b0d" stroke="#697074" stroke-width=".7"/>`;}).join('');a+=ports;
    }
    return `<svg class="ink-front" data-model="${label}" data-finish="${finish}" data-view="front" viewBox="0 0 240 130" role="img" aria-label="INKBIRD ${label} front">
      <defs>
      <linearGradient id="ink-white" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#e9edf0"/><stop offset=".8" stop-color="#ced5d9"/><stop offset="1" stop-color="#adb7be"/></linearGradient>
      <radialGradient id="ink-dish"><stop stop-color="#d4dbe0"/><stop offset=".62" stop-color="#e9edef"/><stop offset="1" stop-color="#fdfefe"/></radialGradient>
      <linearGradient id="ink-lcd" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e3e9df"/><stop offset=".5" stop-color="#c8d4c8"/><stop offset="1" stop-color="#aab8ae"/></linearGradient>
      <linearGradient id="ink-black" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#686e72"/><stop offset=".5" stop-color="#30353a"/><stop offset="1" stop-color="#171c21"/></linearGradient>
      <linearGradient id="ink-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#555c62"/><stop offset=".28" stop-color="#23282c"/><stop offset=".52" stop-color="#111519"/><stop offset="1" stop-color="#05080a"/></linearGradient>
      <pattern id="ink-fabric" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#757b7d"/><path d="M0 0h1v1H0zM1 1h1v1H1z" fill="#a7afb0" opacity=".38"/></pattern>
      </defs><g font-family="system-ui,sans-serif">${a}</g></svg>`;
  };
  const inkFields = (c,m)=>{
    if(m.ports){
      const raw=Array.isArray(c.probes)?c.probes:[c.entity];
      return Array.from({length:m.ports},(_,i)=>({key:'probe'+(i+1),metric:'temperature',id:typeof raw[i]==='string'?raw[i]:raw[i]?.entity,index:i+1}));
    }
    return m.keys.map(key=>({key,metric:key,id:c['entity_'+key]}));
  };
  const inkRender=(el,m)=>{
    const c=el._c,h=el._hass,root=el.shadowRoot||el.attachShadow({mode:'open'}),fields=inkFields(c,m);
    const signature=m.label+'|'+m.finish+'|'+fields.map(x=>x.id||'').join('|');
    if(!el._built||el._inkSignature!==signature||!root.querySelector('.inkbird')){
      root.innerHTML='<style>'+inkCSS+'</style><ha-card class="inkbird"><div class="ink-head"></div>'+inkSVG(m)+'<div class="ink-readings"></div></ha-card>';
      const grid=root.querySelector('.ink-readings');fields.forEach(f=>{
        const button=document.createElement('button');button.className='ink-row';button.type='button';button.dataset.key=f.key;button.disabled=typeof f.id!=='string'||!f.id.startsWith('sensor.');
        button.innerHTML='<span></span><b>—</b>'+(['humidity','battery'].includes(f.key)?'<div class="ink-progress"><i></i></div>':'');
        if(!button.disabled)button.addEventListener('click',()=>el._more(f.id));
        grid.appendChild(button);
      });el._built=true;el._inkSignature=signature;el._root=root;el._card=root.querySelector('ha-card');
    }
    const card=el._card,locale=window.applianceLocale(c,h),fmt=(r,short=false)=>r?r.v.toLocaleString(locale,{maximumFractionDigits:1})+(short?'':' ')+r.unit:'—';
    card.className='inkbird'+(c.animations===false?' noanim':'')+(c.transparent?' transparent':'');card.dataset.known='false';root.querySelector('.ink-head').textContent=c.name||'INKBIRD '+m.label;
    let first=null;
    fields.forEach(f=>{
      const rd=inkRead(h,f.id,f.metric),row=root.querySelector('.ink-row[data-key="'+f.key+'"]');
      const labels=INK_T[window.applianceLang(INK_T,c,h)]||INK_T.en;const cap=f.index?labels.probe+' '+f.index:labels[f.key];
      row.querySelector('span').textContent=cap;row.dataset.known=String(!!rd);if(rd){card.dataset.known='true';if(!first&&f.index)first={rd,index:f.index};}
      const value=fmt(rd);const b=row.querySelector('b');if(!rd)b.classList.remove('ink-change');
      if(b.textContent!==value){b.textContent=value;if(c.animations!==false&&rd){b.classList.remove('ink-change');void b.offsetWidth;b.classList.add('ink-change');}}
      const p=row.querySelector('.ink-progress i');if(p)p.style.width=rd?rd.v+'%':'0%';
      const dt=!m.ports&&root.querySelector('[data-ink="'+f.key+'"]');if(dt&&!rd)dt.classList.remove('ink-change');if(dt&&dt.textContent!==fmt(rd,true)){dt.textContent=fmt(rd,true);if(rd&&c.animations!==false){dt.classList.remove('ink-change');void dt.getBoundingClientRect();dt.classList.add('ink-change');}}
    });
    // Physical BBQ display is a symbolic first available mapped probe; not the device's
    // own rotation programme or alarm. All hardware slots remain visible as dashboard readings.
    if(m.ports){const a=root.querySelector('[data-ink="probe1"]'),b=root.querySelector('[data-ink="probe-index"]');const val=first?fmt(first.rd,true):'—';if(a.textContent!==val){a.textContent=val;if(first&&c.animations!==false){a.classList.remove('ink-change');void a.getBoundingClientRect();a.classList.add('ink-change');}}b.textContent=first?String(first.index):'—';}
    root.querySelectorAll('[data-ink-max]').forEach(t=>{t.removeAttribute('textLength');const max=+t.dataset.inkMax;if(t.getComputedTextLength()>max){t.setAttribute('textLength',max);t.setAttribute('lengthAdjust','spacingAndGlyphs');}});
  };
  const NF_CACHE = new Map();
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // mesures : clé de config, icône, seuils [bon → moyen, moyen → médiocre, médiocre → mauvais] ; comfort = plages de confort [bon min, bon max, moyen min, moyen max]
  // d = décimales affichées ; cm = marge (hors plage de confort) au-delà de laquelle le niveau passe à « mauvais »
  const METRICS = {
    co2: { opt: 'entity_co2', icon: 'mdi:molecule-co2', unit: 'ppm', th: [800, 1000, 1500], poll: true, d: 0 },
    pm03: { opt: 'entity_pm03', icon: 'mdi:dots-hexagon', unit: '#/cm³', th: [500, 1500, 3000], poll: true, d: 0 },
    pm1: { opt: 'entity_pm1', icon: 'mdi:blur-linear', unit: 'µg/m³', th: [10, 25, 40], poll: true },
    pm25: { opt: 'entity_pm25', icon: 'mdi:blur', unit: 'µg/m³', th: [12, 35, 55], poll: true },
    pm4: { opt: 'entity_pm4', icon: 'mdi:grain', unit: 'µg/m³', th: [15, 40, 75], poll: true },
    pm10: { opt: 'entity_pm10', icon: 'mdi:grain', unit: 'µg/m³', th: [20, 50, 100], poll: true },
    voc: { opt: 'entity_voc', icon: 'mdi:air-filter', unit: 'ppb', th: [220, 660, 2200], poll: true, d: 0 },
    nox: { opt: 'entity_nox', icon: 'mdi:molecule', unit: 'index', th: [20, 150, 300], poll: true, d: 0 },
    hcho: { opt: 'entity_hcho', icon: 'mdi:flask-outline', unit: 'µg/m³', th: [30, 60, 100], poll: true },
    co: { opt: 'entity_co', icon: 'mdi:molecule-co', unit: 'ppm', th: [9, 25, 50], poll: true },
    no2: { opt: 'entity_no2', icon: 'mdi:smog', unit: 'µg/m³', th: [40, 100, 200], poll: true },
    o3: { opt: 'entity_o3', icon: 'mdi:weather-hazy', unit: 'µg/m³', th: [60, 100, 180], poll: true },
    radon: { opt: 'entity_radon', icon: 'mdi:radioactive', unit: 'Bq/m³', th: [100, 150, 300], poll: true, d: 0 },
    radon_long_term: { opt: 'entity_radon_long_term', icon: 'mdi:radioactive', unit: 'Bq/m³', th: [100, 150, 300], poll: true, d: 0 },
    propane: { opt: 'entity_propane', icon: 'mdi:gas-cylinder', unit: '%LEL', th: [5, 10, 20], poll: true },
    o2: { opt: 'entity_o2', icon: 'mdi:gas-mask', unit: '%', comfort: [19.5, 23.5, 18, 25], cm: 2 },
    humidity: { opt: 'entity_humidity', icon: 'mdi:water-percent', unit: '%', comfort: [40, 60, 30, 70] },
    temperature: { opt: 'entity_temperature', icon: 'mdi:thermometer', unit: '°C', comfort: [19, 24, 17, 26] },
    pressure: { opt: 'entity_pressure', icon: 'mdi:gauge', unit: 'hPa', comfort: [1000, 1026, 985, 1040], cm: 30, d: 0 },
    noise: { opt: 'entity_noise', icon: 'mdi:volume-high', unit: 'dB', th: [45, 65, 80], d: 0 },
    illuminance: { opt: 'entity_illuminance', icon: 'mdi:brightness-6', unit: 'lx', d: 0 },
  };
  const ORDER = ['co2', 'pm03', 'pm1', 'pm25', 'pm4', 'pm10', 'voc', 'nox', 'hcho', 'co', 'no2', 'o3', 'radon', 'radon_long_term', 'propane', 'o2', 'humidity', 'temperature', 'pressure', 'noise', 'illuminance'];
  // seuils exprimés dans l'unité par défaut ci-dessus : facteur à appliquer quand l'entité utilise une autre unité (début de l'unité, en minuscules)
  const UCONV = { co: { ppb: 1000 }, no2: { ppb: 1 / 1.88 }, o3: { ppb: 1 / 1.96 }, radon: { 'pci': 1 / 37 }, radon_long_term: { 'pci': 1 / 37 }, propane: { ppm: 210 } };
  // pression : facteur vers l'hPa selon l'unité de l'entité
  const PFAC = { hpa: 1, mbar: 1, kpa: 10, pa: 0.01, inhg: 33.8639, mmhg: 1.33322 };
  const dec = (k, v) => (k === 'pressure' && v < 200 ? 2 : (METRICS[k] && METRICS[k].d) ?? 1); // pression en inHg : 2 décimales
  const AIR = {
    snzb_02ul:'SNZB-02UL', snzb_02m:'SNZB-02M', snzb_02b:'SNZB-02B', snzb_02dr2:'SNZB-02DR2',
    snzb_02ld:'SNZB-02LD', snzb_02p:'SNZB-02P', snzb_02d:'SNZB-02D', snzb_02wd:'SNZB-02WD',
    sawf_07p:'SAWF-07P', sawf_08p:'SAWF-08P'
  };
  const airModel = m => Object.hasOwn(AIR,m);
  const airMetrics = m => ['temperature', ...(m==='snzb_02ld'?[]:['humidity']),
    ...(m==='snzb_02m'?['pressure']:m==='sawf_07p'?['pm25','pm10']:m==='sawf_08p'?['co2']:[])];
  function reading(k,id,s) {
    if(s?.attributes?.assumed_state)return NaN;
    const raw=String(s?.state??'').trim(), u=s?.attributes?.unit_of_measurement, dc=s?.attributes?.device_class;
    const units={temperature:['°C','°F'],humidity:['%'],pressure:['Pa','kPa','hPa','mbar','inHg'],co2:['ppm'],pm25:['µg/m³','μg/m³'],pm10:['µg/m³','μg/m³']};
    const classes={pressure:['pressure','atmospheric_pressure'],co2:['carbon_dioxide']};
    if (!/^sensor\.[a-z0-9_]+$/.test(id) || !units[k]?.includes(u) || (dc && !(classes[k]||[k]).includes(dc))
        || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)) return NaN;
    const v=Number(raw);
    return Number.isFinite(v) && (k==='temperature' || v>=0) && (k!=='humidity'||v<=100) ? v : NaN;
  }
  function airFace(m,view) {
    const side=view==='side', probe=m==='snzb_02ld', waterproof=m==='snzb_02wd', wide=m==='snzb_02ul';
    const pm=m==='sawf_07p', monitor=pm||m==='sawf_08p', disc=m==='snzb_02m'||m==='snzb_02p', slim=m==='snzb_02b';
    const tall=m==='snzb_02dr2', x=probe?82:100, y=waterproof?89:probe?70:77;
    const [w,h,r]=wide?[184,91,29]:monitor?[96,144,6]:slim?[58,133,10]:disc?[132,132,66]:tall?[101,140,7]:probe||waterproof?[104,104,23]:[126,133,25];
    const box=(dx,dy,fill,stroke)=>`<rect x="${-w/2+dx}" y="${-h/2+dy}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".7"/>`;
    const lcd=(a,b,c)=>`<rect x="${-a/2-1.5}" y="${-b/2-1.5}" width="${a+3}" height="${b+3}" rx="${c+1}" fill="url(#snRim)"/>
      <rect x="${-a/2}" y="${-b/2}" width="${a}" height="${b}" rx="${c}" fill="${wide?'#e1e1df':'url(#snLCD)'}" stroke="#acaead" stroke-width=".7"/>`;
    const num=(k,a,b,size)=>`<text data-reading="${k}" x="${a}" y="${b}" font-size="${size}">—</text>`;
    const therm=`<path d="M-2 -8a2 2 0 0 1 4 0V2a5 5 0 1 1-4 0ZM0 -5V6M5 -6h3M5 -3h2" fill="none" stroke="#929499" stroke-width="1.1"/>`;
    const strap=slim?'<path d="M24 -64C55 -90 36 61 55 57S30 -72 34 -65" fill="none" stroke="#df7134" stroke-width="5"/>':
      waterproof?'<path d="M-6 -88L0 -62L6 -88M0 -62v10" fill="none" stroke="#de6534" stroke-width="4"/>':
      probe?'<path d="M0 48v14Q0 76 24 76H62Q83 76 83 52V4" fill="none" stroke="#bdbdc2" stroke-width="4"/><rect x="78" y="-49" width="10" height="72" rx="3" fill="url(#snMetal)"/><rect x="77" y="15" width="12" height="26" rx="3" fill="#e5e6ea"/>':'';
    let body;
    if(disc) body=(m==='snzb_02m'?'<circle r="54" fill="url(#snRim)"/><circle cy="2" r="52" fill="#eeeef0"/>':'<circle r="65" fill="url(#snDome)"/>')+therm;
    else if(slim) body='<rect x="-24" y="-54" width="48" height="106" rx="8" fill="none" stroke="#dedde0"/><g transform="translate(0 33)" opacity=".38">'+therm+'</g>';
    else if(monitor) body=lcd(75,109,2)+`<text y="-60" fill="#888" font-size="6">Sonoff</text><rect x="22" y="-64" width="4" height="2" fill="#888"/>
      <text y="-35" font-size="10" data-pollutant></text>${num(pm?'pm25':'co2',0,-12,20)}
      <text y="2" font-size="8" data-unit></text><path d="M-36 12H36" stroke="#767972"/>
      ${num('temperature',-17,39,9)}${num('humidity',19,39,9)}
      <text y="64" font-size="5.2" fill="#818185">${pm?'PM Air Quality Monitor':'CO₂ Air Quality Monitor'}</text>`;
    else if(wide) body=lcd(127,51,13)+num('temperature',-28,8,16)+num('humidity',32,8,16);
    else if(probe||waterproof) body=lcd(76,73,12)+num('temperature',0,probe?7:0,19)+(probe?'':num('humidity',0,21,14));
    else body=lcd(tall?72:107,tall?110:115,tall?3:17)+num('temperature',0,-11,tall?17:24)+'<path d="M-31 0H31" stroke="#767772"/>'+num('humidity',0,36,tall?19:25);
    return `<svg class="sn-air" data-view="${side?'side':'front'}" role="img" aria-label="SONOFF ${AIR[m]}" viewBox="0 0 200 154" text-anchor="middle" font-family="monospace" fill="#292d29">
      <defs>
        <linearGradient id="snBody" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset=".62" stop-color="#f3f3f5"/><stop offset="1" stop-color="#dcdde1"/></linearGradient>
        <linearGradient id="snRim" x2="0" y2="1"><stop stop-color="#bfbfc2"/><stop offset=".95" stop-color="#fafafa"/></linearGradient>
        <linearGradient id="snMetal"><stop stop-color="#85878e"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#818287"/></linearGradient>
        <linearGradient id="snLCD" x2=".9" y2="1"><stop stop-color="#989b95"/><stop offset=".14" stop-color="#bcbfb6"/><stop offset="1" stop-color="#d1d2c9"/></linearGradient>
        <radialGradient id="snDome" cx=".29" cy=".19" r=".89"><stop stop-color="#fff"/><stop offset=".92" stop-color="#dddde0"/><stop offset="1" stop-color="#ececef"/></radialGradient>
      </defs>
      <g transform="translate(${x-(side?8:0)} ${y}) ${side?'matrix(.88 .045 0 .94 0 0)':''}">${strap}
        ${side?Array.from({length:12},(_,i)=>box(17-i*1.4,(i-12)*.24,i===4?'#a3a4aa':'#d5d6db','none')).join(''):''}
        ${box(0,1,'#cbcdd0','#bdbfc5')}${box(0,0,'url(#snBody)','#d6d6d9')}${body}
      </g></svg>`;
  }
  function airUpdate(card,rows) {
    const root=card._root, svg=root.querySelector('.sn-air');
    const get=k=>rows.find(x=>x.k===k && Number.isFinite(x.v));
    const pm=get('pm25')||get('pm10'), main=pm||get('co2');
    svg.querySelectorAll('[data-reading]').forEach(el=>{
      const k=el.dataset.reading, x=k==='pm25'?pm:get(k);
      const text=x?card._fmt(x.v,1)+(['humidity','temperature'].includes(k)?x.unit:''):'—';
      if(el.textContent!==text) el.textContent=text;
    });
    if(svg.querySelector('[data-unit]')){
      svg.querySelector('[data-unit]').textContent=main?.unit||'';
      svg.querySelector('[data-pollutant]').textContent=main?({pm25:'PM2.5',pm10:'PM10',co2:'CO₂'})[main.k]:'';
    }
    svg.setAttribute('aria-label','SONOFF '+AIR[card._c.model]+' '+rows.filter(x=>Number.isFinite(x.v)).map(x=>card._l(x.k)+' '+x.v+' '+x.unit).join(', '));
    const missing=rows.filter(x=>!Number.isFinite(x.v));
    const badge=root.getElementById('aqbadge');
    if(missing.length) {
      badge.textContent=card._t(missing.every(x=>x.s?.state==='unknown')?'unknown':'unavailable');
      badge.style.setProperty('--aq-c','#83888e');
    } else badge.style.removeProperty('--aq-c');
    if(!missing.length && rows.length && !main) badge.style.display='none';
    root.getElementById('aqsub').textContent='';
  }


  const LEVELS = ['good', 'moderate', 'poor', 'bad'];

  const Q_AIR = Object.assign(Object.create(null), {
    qingping_air_monitor_lite_cgdn1_white: { label: 'Qingping Air Monitor Lite (CGDN1)', pm: true },
    qingping_co2_temp_rh_cgp22c_white: { label: 'Qingping CO₂ Temp & RH Monitor (CGP22C)', pm: false },
    qingping_baro_pro_s_cgp23w_white: { label: 'Qingping Temp & RH Barometer Pro S (CGP23W)', pm: false, pressure: true },
  });
  const QB = {"en":{"name":"Cat flap","mode_unlocked":"Open","mode_locked_all":"Locked","mode_locked_in":"In only","mode_locked_out":"Out only","mode_curfew":"Curfew","mode_unknown":"Unknown","mode_unavailable":"Unavailable","curfew":"Curfew","inside":"Inside","outside":"Outside","unknown":"Unknown","went_in":"{n} came in","went_out":"{n} went out","intruder_detail":"Unknown animal at the flap","battery_low":"Low battery: replace the batteries","battery":"Battery","since":"Last pass","on":"On","off":"Off","low":"Low","ok":"OK"},"cs":{"name":"Kočičí dvířka","mode_unlocked":"Otevřeno","mode_locked_all":"Zamčeno","mode_locked_in":"Pouze dovnitř","mode_locked_out":"Pouze ven","mode_curfew":"Zákaz vycházení","mode_unknown":"Neznámé","mode_unavailable":"Nedostupné","curfew":"Zákaz vycházení","inside":"Uvnitř","outside":"Venku","unknown":"Neznámé","went_in":"{n} vstoupil(a)","went_out":"{n} vyšel(a)","intruder_detail":"Neznámé zvíře u dvířek","battery_low":"Slabá baterie: vyměňte baterie","battery":"Baterie","since":"Poslední průchod","on":"Zapnuto","off":"Vypnuto","low":"Slabá","ok":"OK"},"da":{"name":"Kattelem","mode_unlocked":"Åben","mode_locked_all":"Låst","mode_locked_in":"Kun ind","mode_locked_out":"Kun ud","mode_curfew":"Udgangsforbud","mode_unknown":"Ukendt","mode_unavailable":"Utilgængelig","curfew":"Udgangsforbud","inside":"Inde","outside":"Ude","unknown":"Ukendt","went_in":"{n} kom ind","went_out":"{n} gik ud","intruder_detail":"Ukendt dyr ved lemmen","battery_low":"Lavt batteri: skift batterierne","battery":"Batteri","since":"Seneste passage","on":"Til","off":"Fra","low":"Lav","ok":"OK"},"de":{"name":"Katzenklappe","mode_unlocked":"Offen","mode_locked_all":"Gesperrt","mode_locked_in":"Nur rein","mode_locked_out":"Nur raus","mode_curfew":"Ausgangssperre","mode_unknown":"Unbekannt","mode_unavailable":"Nicht verfügbar","curfew":"Ausgangssperre","inside":"Drinnen","outside":"Draußen","unknown":"Unbekannt","went_in":"{n} ist reingekommen","went_out":"{n} ist rausgegangen","intruder_detail":"Fremdes Tier an der Klappe","battery_low":"Batterie schwach: bitte wechseln","battery":"Batterie","since":"Letzter Durchgang","on":"An","off":"Aus","low":"Schwach","ok":"OK"},"es":{"name":"Gatera","mode_unlocked":"Abierta","mode_locked_all":"Bloqueada","mode_locked_in":"Solo entrada","mode_locked_out":"Solo salida","mode_curfew":"Toque de queda","mode_unknown":"Desconocido","mode_unavailable":"No disponible","curfew":"Toque de queda","inside":"Dentro","outside":"Fuera","unknown":"Desconocido","went_in":"{n} ha entrado","went_out":"{n} ha salido","intruder_detail":"Animal desconocido en la gatera","battery_low":"Batería baja: cambia las pilas","battery":"Batería","since":"Último paso","on":"Activado","off":"Desactivado","low":"Baja","ok":"OK"},"fr":{"name":"Chatière","mode_unlocked":"Ouverte","mode_locked_all":"Verrouillée","mode_locked_in":"Entrée seule","mode_locked_out":"Sortie seule","mode_curfew":"Couvre-feu","mode_unknown":"Inconnu","mode_unavailable":"Indisponible","curfew":"Couvre-feu","inside":"Dedans","outside":"Dehors","unknown":"Inconnu","went_in":"{n} est rentré","went_out":"{n} est sorti","intruder_detail":"Animal inconnu devant la chatière","battery_low":"Piles faibles : à remplacer","battery":"Piles","since":"Dernier passage","on":"Actif","off":"Inactif","low":"Faible","ok":"OK"},"hu":{"name":"Macskaajtó","mode_unlocked":"Nyitva","mode_locked_all":"Zárva","mode_locked_in":"Csak be","mode_locked_out":"Csak ki","mode_curfew":"Éjszakai zárás","mode_unknown":"Ismeretlen","mode_unavailable":"Nem elérhető","curfew":"Éjszakai zárás","inside":"Bent","outside":"Kint","unknown":"Ismeretlen","went_in":"{n} bejött","went_out":"{n} kiment","intruder_detail":"Ismeretlen állat az ajtónál","battery_low":"Alacsony akkuszint: cseréld az elemeket","battery":"Akkumulátor","since":"Utolsó átjárás","on":"Be","off":"Ki","low":"Alacsony","ok":"OK"},"it":{"name":"Gattaiola","mode_unlocked":"Aperta","mode_locked_all":"Bloccata","mode_locked_in":"Solo entrata","mode_locked_out":"Solo uscita","mode_curfew":"Coprifuoco","mode_unknown":"Sconosciuto","mode_unavailable":"Non disponibile","curfew":"Coprifuoco","inside":"Dentro","outside":"Fuori","unknown":"Sconosciuto","went_in":"{n} è rientrato","went_out":"{n} è uscito","intruder_detail":"Animale sconosciuto alla gattaiola","battery_low":"Batterie scariche: sostituirle","battery":"Batterie","since":"Ultimo passaggio","on":"Attivo","off":"Spento","low":"Scarica","ok":"OK"},"nb":{"name":"Katteluke","mode_unlocked":"Åpen","mode_locked_all":"Låst","mode_locked_in":"Bare inn","mode_locked_out":"Bare ut","mode_curfew":"Portforbud","mode_unknown":"Ukjent","mode_unavailable":"Utilgjengelig","curfew":"Portforbud","inside":"Inne","outside":"Ute","unknown":"Ukjent","went_in":"{n} kom inn","went_out":"{n} gikk ut","intruder_detail":"Ukjent dyr ved luken","battery_low":"Lavt batteri: bytt batteriene","battery":"Batteri","since":"Siste passering","on":"På","off":"Av","low":"Lav","ok":"OK"},"nl":{"name":"Kattenluik","mode_unlocked":"Open","mode_locked_all":"Vergrendeld","mode_locked_in":"Alleen in","mode_locked_out":"Alleen uit","mode_curfew":"Avondklok","mode_unknown":"Onbekend","mode_unavailable":"Niet beschikbaar","curfew":"Avondklok","inside":"Binnen","outside":"Buiten","unknown":"Onbekend","went_in":"{n} is binnengekomen","went_out":"{n} is naar buiten gegaan","intruder_detail":"Onbekend dier bij het luik","battery_low":"Batterij bijna leeg: vervangen","battery":"Batterij","since":"Laatste doorgang","on":"Aan","off":"Uit","low":"Laag","ok":"OK"},"pl":{"name":"Klapka dla kota","mode_unlocked":"Otwarta","mode_locked_all":"Zamknięty","mode_locked_in":"Tylko wejście","mode_locked_out":"Tylko wyjście","mode_curfew":"Godzina policyjna","mode_unknown":"Nieznany","mode_unavailable":"Niedostępny","curfew":"Godzina policyjna","inside":"W środku","outside":"Na zewnątrz","unknown":"Nieznany","went_in":"{n} wszedł","went_out":"{n} wyszedł","intruder_detail":"Nieznane zwierzę przy klapce","battery_low":"Niski poziom baterii: wymień baterie","battery":"Bateria","since":"Ostatnie przejście","on":"Wł.","off":"Wył.","low":"Niski","ok":"OK"},"pt-BR":{"name":"Portinhola para gatos","mode_unlocked":"Aberta","mode_locked_all":"Trancada","mode_locked_in":"Só entrada","mode_locked_out":"Só saída","mode_curfew":"Horário de recolher","mode_unknown":"Desconhecido","mode_unavailable":"Indisponível","curfew":"Horário de recolher","inside":"Dentro de casa","outside":"Fora de casa","unknown":"Desconhecido","went_in":"{n} entrou","went_out":"{n} saiu","intruder_detail":"Animal desconhecido na portinhola","battery_low":"Bateria fraca: substitua as pilhas","battery":"Bateria","since":"Última passagem","on":"Ligado","off":"Desligado","low":"Baixo","ok":"OK"},"pt-PT":{"name":"Portinhola para gatos","mode_unlocked":"Aberta","mode_locked_all":"Trancada","mode_locked_in":"Só entrada","mode_locked_out":"Só saída","mode_curfew":"Horário de recolher","mode_unknown":"Desconhecido","mode_unavailable":"Indisponível","curfew":"Horário de recolher","inside":"No interior","outside":"Exterior","unknown":"Desconhecido","went_in":"{n} entrou","went_out":"{n} saiu","intruder_detail":"Animal desconhecido na portinhola","battery_low":"Bateria fraca: substitua as pilhas","battery":"Bateria","since":"Última passagem","on":"Ligado","off":"Desligado","low":"Baixo","ok":"OK"},"ro":{"name":"Ușiță pentru pisici","mode_unlocked":"Deschis","mode_locked_all":"Blocat","mode_locked_in":"Doar intrare","mode_locked_out":"Doar ieșire","mode_curfew":"Restricție orară","mode_unknown":"Necunoscut","mode_unavailable":"Indisponibil","curfew":"Restricție orară","inside":"Înăuntru","outside":"Afară","unknown":"Necunoscut","went_in":"{n} a intrat","went_out":"{n} a ieșit","intruder_detail":"Animal necunoscut la ușiță","battery_low":"Baterie descărcată: schimbă bateriile","battery":"Baterie","since":"Ultima trecere","on":"Pornit","off":"Oprit","low":"Scăzută","ok":"OK"},"ru":{"name":"Дверца для кошки","mode_unlocked":"Открыта","mode_locked_all":"Заблокирована","mode_locked_in":"Только вход","mode_locked_out":"Только выход","mode_curfew":"Ночной режим","mode_unknown":"Неизвестно","mode_unavailable":"Недоступно","curfew":"Ночной режим","inside":"Внутри","outside":"Снаружи","unknown":"Неизвестно","went_in":"{n} вошёл","went_out":"{n} вышел","intruder_detail":"Чужое животное у дверцы","battery_low":"Батарея разряжена: замените батарейки","battery":"Батарея","since":"Последний проход","on":"Вкл","off":"Выкл","low":"Низкий","ok":"ОК"},"sr":{"name":"Вратанца за мачке","mode_unlocked":"Отворено","mode_locked_all":"Закључано","mode_locked_in":"Само улаз","mode_locked_out":"Само излаз","mode_curfew":"Забрана изласка","mode_unknown":"Непознато","mode_unavailable":"Недоступно","curfew":"Забрана изласка","inside":"Унутра","outside":"Напољу","unknown":"Непознато","went_in":"{n}: улазак","went_out":"{n}: излазак","intruder_detail":"Непозната животиња код вратанаца","battery_low":"Слаба батерија: замените батерије","battery":"Батерија","since":"Последњи пролазак","on":"Укључено","off":"Искључено","low":"Слабо","ok":"OK"},"sr-Latn":{"name":"Vratanca za mačke","mode_unlocked":"Otvoreno","mode_locked_all":"Zaključano","mode_locked_in":"Samo ulaz","mode_locked_out":"Samo izlaz","mode_curfew":"Zabrana izlaska","mode_unknown":"Nepoznato","mode_unavailable":"Nedostupno","curfew":"Zabrana izlaska","inside":"Unutra","outside":"Napolju","unknown":"Nepoznato","went_in":"{n}: ulazak","went_out":"{n}: izlazak","intruder_detail":"Nepoznata životinja kod vratanaca","battery_low":"Slaba baterija: zamenite baterije","battery":"Baterija","since":"Poslednji prolazak","on":"Uključeno","off":"Isključeno","low":"Slabo","ok":"OK"},"sv":{"name":"Kattlucka","mode_unlocked":"Öppen","mode_locked_all":"Låst","mode_locked_in":"Endast in","mode_locked_out":"Endast ut","mode_curfew":"Utegångsförbud","mode_unknown":"Okänd","mode_unavailable":"Otillgänglig","curfew":"Utegångsförbud","inside":"Inne","outside":"Ute","unknown":"Okänd","went_in":"{n} kom in","went_out":"{n} gick ut","intruder_detail":"Okänt djur vid luckan","battery_low":"Lågt batteri: byt batterierna","battery":"Batteri","since":"Senaste passage","on":"På","off":"Av","low":"Låg","ok":"OK"},"tr":{"name":"Kedi kapısı","mode_unlocked":"Açık","mode_locked_all":"Kilitli","mode_locked_in":"Sadece içeri","mode_locked_out":"Sadece dışarı","mode_curfew":"Gece sınırı","mode_unknown":"Bilinmiyor","mode_unavailable":"Kullanılamıyor","curfew":"Gece sınırı","inside":"İçeride","outside":"Dışarıda","unknown":"Bilinmiyor","went_in":"{n} içeri girdi","went_out":"{n} dışarı çıktı","intruder_detail":"Kapıda bilinmeyen hayvan","battery_low":"Düşük pil: pilleri değiştirin","battery":"Pil","since":"Son geçiş","on":"Açık","off":"Kapalı","low":"Düşük","ok":"Tamam"},"uk":{"name":"Котячий лаз","mode_unlocked":"Відчинено","mode_locked_all":"Зачинено","mode_locked_in":"Лише всередину","mode_locked_out":"Лише назовні","mode_curfew":"Комендантська година","mode_unknown":"Невідомо","mode_unavailable":"Недоступно","curfew":"Комендантська година","inside":"Всередині","outside":"Надворі","unknown":"Невідомо","went_in":"{n} зайшов","went_out":"{n} вийшов","intruder_detail":"Невідома тварина біля лазу","battery_low":"Низький заряд: замініть батарейки","battery":"Батарея","since":"Останній прохід","on":"Увімк.","off":"Вимк.","low":"Низький","ok":"ОК"}};
  const QACSS = `
ha-card.q-air{padding:10px;display:flex;flex-direction:column;container-type:inline-size;gap:5px}
.q-air .qtitle{display:grid;place-items:center;min-height:2.5em;text-align:center;font-size:13px;line-height:1.25;font-weight:600;color:var(--primary-text-color);overflow-wrap:anywhere}
.q-air .qair-front{width:calc(220px * var(--illus-scale,1));max-width:100%;display:block;margin:0 auto;cursor:pointer;height:auto}
.q-air .qa-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(75px,1fr));gap:5px}
.q-air .qa-value{display:grid;gap:3px;padding:5px 3px;text-align:center;border-radius:9px;background:var(--ac-tile-bg,rgba(127,127,127,.09));cursor:pointer;min-width:0;overflow:hidden}
.q-air .qa-value[hidden]{display:none}.q-air .qa-label{font-size:10px;color:var(--secondary-text-color);overflow-wrap:anywhere}.q-air .qa-num{font-size:13px;color:var(--primary-text-color);font-weight:600;white-space:nowrap}
.q-air .qa-num small{font-size:9px;font-weight:500}.q-air .qa-low .qa-num{color:var(--appliance-alert-color,#db4437)}
.q-air .qa-change{opacity:.25;fill:#9aa3ad}.q-air .qa-change.on{fill:#3593cc;opacity:1}
.q-air .qa-batt{opacity:0}.q-air.qa-low .qa-batt{opacity:1;animation:qairbat 1.6s ease-in-out infinite}
@keyframes qairbat{0%,100%{opacity:1}50%{opacity:.35}}
.q-air.noanim *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.q-air *{animation:none!important;transition:none!important}}
@container(max-width:170px){.q-air .qtitle{font-size:12px}.q-air .qa-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.q-air .qa-num{font-size:11px}}
`;
  const qairSVG = (key) => {
    const m=Q_AIR[key],lite=m.pm;
    // Exact original front. Reported HA measurements are represented on a fixed dashboard
    // view; actual physical display selection, brightness, alarm LED and charging aren't reported.
    const w=lite?164:144,h=lite?164*54.6/63.6:144, x=(240-w)/2,y=9+(144-h)/2,
      sw=lite?w*59.9/63.6:m.pressure?w*61.21/77.2:w*61/77,sh=lite?h*49.9/54.6:m.pressure?h*48.72/77.2:h*49/77,sx=(240-sw)/2,sy=y+(h-sh)/2;
    return `<svg class="qair-front" data-model="${key}" data-view="front" viewBox="0 0 240 184" role="img" aria-label="${esc(m.label)}">
      <defs><linearGradient id="qa-body" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#f2f4f5"/><stop offset="1" stop-color="#bbc6cb"/></linearGradient>
        <linearGradient id="qa-screen" x2=".8" y2="1"><stop stop-color="${lite?'#20252a':'#d8dfd9'}"/><stop offset="1" stop-color="${lite?'#07090a':'#b2c0b7'}"/></linearGradient></defs>
      <ellipse cx="120" cy="${y+h+3}" rx="${w*.43}" ry="4" fill="#000" opacity=".18"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="17" stroke="#b7c3c8" fill="url(#qa-body)"/>
      <rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="14" fill="none" stroke="#fff"/>
      <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${lite?13:7}" fill="url(#qa-screen)" stroke="${lite?'#5e696d':'#aab9b1'}"/>
      ${lite?`<rect x="106" y="${sy+10}" width="28" height="2.6" rx="1.3" fill="#3b454a"/>`:`<rect x="${sx+sw-5}" y="${sy+9}" width="2.5" height="${sh*.63}" rx="1.2" fill="#96a39a"/>`}
      <text id="qaco2" x="120" y="${sy+sh*.51}" fill="${lite?'#e4eef0':'#2a3730'}" text-anchor="middle" font-size="${lite?34:31}" font-weight="600" font-family="ui-monospace,monospace">--</text>
      <text id="qaco2unit" x="120" y="${sy+sh*.66}" fill="${lite?'#bccacf':'#465b50'}" text-anchor="middle" font-size="9" font-family="system-ui">${m.pressure?'°C':'CO₂'}</text>
      ${lite?'':`<path d="M${sx+8} ${sy+sh*.72}H${sx+sw-8}" stroke="#8e9f95" stroke-width=".7"/>
        <text id="qahum" x="${sx+sw*.27}" y="${sy+sh*.9}" fill="#34443a" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11">--</text>
        <text id="${m.pressure?'qapressure':'qatemp'}" x="${m.pressure?sx+sw-5:sx+sw*.73}" y="${sy+sh*.9}" fill="#34443a" text-anchor="${m.pressure?'end':'middle'}" font-family="ui-monospace,monospace" font-size="${m.pressure?8.5:11}">--</text>`}
      <path d="M${sx+6} ${sy+5} h${sw*.12} l${-sw*.09} ${sh*.27}Z" fill="#fff" opacity=".13"/>
      <rect id="qachange" class="qa-change" x="109" y="166" width="22" height="3" rx="1.5"/>
      <g class="qa-batt" aria-hidden="true" transform="translate(153 160)" stroke="#db4437" stroke-width="1.8" fill="none"><rect width="19" height="11" rx="2"/><rect x="19" y="3" width="3" height="5" fill="#db4437" stroke="none"/><rect x="3" y="3" width="4" height="5" fill="#db4437" stroke="none"/></g>
    </svg>`;
  };
  const CSS = `
svg.sn-air{display:block;max-width:210px;width:100%;height:auto;cursor:pointer}
ha-card:has(.sn-air) .tile{background-color:color-mix(in srgb,var(--tc) 9%,transparent);transition:background-color .28s ease,border-color .28s ease}
ha-card:has(.sn-air) .tile .v{color:var(--tc)}
ha-card.noanim:has(.sn-air) .tile,ha-card.noanim:has(.sn-air) .tile .v{transition:none}
@media(prefers-reduced-motion:reduce){ha-card:has(.sn-air) .tile,ha-card:has(.sn-air) .tile .v{transition:none}}
ha-card.sn-small{padding:5px 7px;height:auto;min-height:100%}
.sn-small svg.sn-air{height:91px}
.sn-small .tiles{margin-top:3px;grid-template-columns:repeat(auto-fit,minmax(min(100%,95px),1fr));gap:2px}
.sn-small .tile{padding:2px 5px}
.sn-small .tile .v{font-size:14px;line-height:16px}
.sn-small .tile .l{font-size:10px;line-height:12px}
.sn-small .title{font-size:12px}
.sn-small .badge{font-size:10px}

:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box;container-type:inline-size}
ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--aq-c0:var(--appliance-ok-color,#43a047);--aq-c1:#f9a825;--aq-c2:#f4511e;--aq-c3:var(--appliance-alert-color,#d32f2f);--aq-c:var(--aq-c0)}
ha-card.lv1{--aq-c:var(--aq-c1)}ha-card.lv2{--aq-c:var(--aq-c2)}ha-card.lv3{--aq-c:var(--aq-c3)}ha-card.unavailable{--aq-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--aq-c) 22%,transparent);color:var(--aq-c)}
.hero{display:flex;flex-direction:column;align-items:center;margin-top:4px}
svg.face{display:block;width:100%;max-width:calc(190px * var(--illus-scale,1));height:auto;cursor:pointer;overflow:visible}
.sub{margin-top:2px;text-align:center;font-size:12px;font-weight:600;color:var(--aq-c)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:6px;margin-top:10px}
.tile{position:relative;overflow:hidden;box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:6px 8px 4px;min-width:0;cursor:pointer;border:1.5px solid transparent;transition:border-color .2s}
.tile.sel{border-color:color-mix(in srgb,var(--tc) 70%,transparent)}
.tile:focus-visible{outline:2px solid var(--tc);outline-offset:1px}
:host([tile-order="value"]) .tile .v{order:-1}
.tile .l{display:flex;align-items:center;gap:4px;font-size:10.5px;line-height:14px;color:var(--secondary-text-color)}.tile .l ha-icon{--mdc-icon-size:14px;flex:none;color:var(--tc)}
.tile .v{font-size:17px;line-height:22px;font-weight:700;color:var(--tc);white-space:nowrap}.tile .v small{font-size:10px;font-weight:500;color:var(--secondary-text-color);margin-left:3px}
.tile svg{display:block;width:100%;height:22px;margin-top:2px}
.tile.hide{display:none}
.hero-extra{width:100%;max-width:146px;box-sizing:border-box}
.hero-extra .tile{margin-top:8px}
:host([no-tiles]) .hero-extra{display:none!important}
.chart{margin-top:10px;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:12px;padding:8px 8px 4px;position:relative}
.chart .ct{display:flex;justify-content:space-between;align-items:baseline;font-size:11px;color:var(--secondary-text-color);padding:0 2px}.chart .ct b{font-size:12px;color:var(--primary-text-color);font-weight:600}
.chart .cv{color:var(--tc);font-weight:700}
.chart svg{display:block;width:100%;height:auto;touch-action:none}
.chart .msg{padding:14px 4px;text-align:center;font-size:12px;color:var(--secondary-text-color)}
.chart.hide{display:none}
.unavailable .face{filter:grayscale(1) opacity(.6)}
/* ---- visage animé ---- */
.ring{fill:none;stroke:var(--aq-c);stroke-width:5;stroke-linecap:round;transition:stroke .4s}
.ringbg{fill:none;stroke:rgba(127,127,127,.18);stroke-width:5}
.facebg{fill:color-mix(in srgb,var(--aq-c) 22%,#fff);transition:fill .4s}
.glow{fill:var(--aq-c);opacity:.18;animation:aqglow 3s ease-in-out infinite}.lv2 .glow,.lv3 .glow{animation-duration:1.4s}
.eye{transform-box:fill-box;transform-origin:center;animation:aqblink 4.5s infinite}
.mouth{fill:none;stroke:#2b2f36;stroke-width:3.2;stroke-linecap:round}
.dust circle{fill:#9a8b78;opacity:0;animation:aqdust var(--d,6s) linear var(--w,0s) infinite}
.lv0 .dust,.lv1 .dust .hi,.lv1 .dust .mid,.lv2 .dust .hi{display:none}
.dust .lo{display:none}.lv1 .dust .lo{display:inline}
.spark{fill:#fff;opacity:0;animation:aqspark 2.6s ease-in-out var(--w,0s) infinite;transform-box:fill-box;transform-origin:center}
.lv1 .spark,.lv2 .spark,.lv3 .spark{display:none}
.lv3 .face-all{animation:aqshake 1.1s ease-in-out infinite}
.noanim *{animation:none!important;transition:none!important}
.noanim .dust circle{opacity:.5}.noanim .spark{opacity:.8}
@container (min-width:440px){
  :host(:not([tiles-pos])) .aq-wrap{display:grid;grid-template-columns:clamp(120px,24%,164px) minmax(0,1fr);column-gap:12px;align-items:center}
  :host(:not([tiles-pos])) .head,:host(:not([tiles-pos])) .chart{grid-column:1/-1}
  :host(:not([tiles-pos])) .hero{margin-top:0}
  :host(:not([tiles-pos])) svg.face{max-width:calc(146px * var(--illus-scale,1))}
  :host(:not([tiles-pos])) .tiles{margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));align-self:stretch;align-content:center}
}
@keyframes aqglow{50%{opacity:.34}}
@keyframes aqblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes aqdust{0%{opacity:0;transform:translate(0,0)}15%{opacity:.7}85%{opacity:.55}100%{opacity:0;transform:translate(var(--dx,12px),var(--dy,-30px))}}
@keyframes aqspark{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.95;transform:scale(1)}}
@keyframes aqshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.2px)}75%{transform:translateX(1.2px)}}
.airthings-front .at-cue{opacity:0}
.airthings-front[data-at-report="ready"] .at-cue{opacity:1;stroke-dasharray:10 30;animation:at-data-sweep 1.6s linear infinite}
.airthings-front[data-at-report="partial"] .at-cue{opacity:.7;stroke:#889aa4;stroke-dasharray:7 33;animation:at-data-sweep 1.6s linear infinite}
.noanim .airthings-front .at-cue{animation:none!important}
@media(prefers-reduced-motion:reduce){.airthings-front .at-cue{animation:none!important}}
@keyframes at-data-sweep{from{stroke-dashoffset:0}to{stroke-dashoffset:-40}}
ha-card.airthings{--aq-c:#617a8b!important}
.airgradient-front .ag-cue{opacity:0}
.airgradient-front[data-ag-report="ready"] .ag-cue{opacity:1;stroke-dasharray:10 30;animation:ag-data-sweep 1.6s linear infinite}
.airgradient-front[data-ag-report="partial"] .ag-cue{opacity:.7;stroke:#889aa4;stroke-dasharray:7 33;animation:ag-data-sweep 1.6s linear infinite}
@keyframes ag-data-sweep{from{stroke-dashoffset:0}to{stroke-dashoffset:-40}}
@media(prefers-reduced-motion:reduce){.airgradient-front .ag-cue{animation:none!important}}
ha-card.airgradient{--aq-c:#617a8b!important}
.noanim *{animation:none!important;transition:none!important}
.noanim .dust circle{opacity:.5}.noanim .spark{opacity:.8}
@container (min-width:440px){
  :host(:not([tiles-pos])) .aq-wrap{display:grid;grid-template-columns:clamp(120px,24%,164px) minmax(0,1fr);column-gap:12px;align-items:center}
  :host(:not([tiles-pos])) .head,:host(:not([tiles-pos])) .chart{grid-column:1/-1}
  :host(:not([tiles-pos])) .hero{margin-top:0}
  :host(:not([tiles-pos])) svg.face{max-width:calc(146px * var(--illus-scale,1))}
  :host(:not([tiles-pos])) .tiles{margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));align-self:stretch;align-content:center}
}
@keyframes aqglow{50%{opacity:.34}}
@keyframes aqblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes aqdust{0%{opacity:0;transform:translate(0,0)}15%{opacity:.7}85%{opacity:.55}100%{opacity:0;transform:translate(var(--dx,12px),var(--dy,-30px))}}
@keyframes aqspark{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.95;transform:scale(1)}}
@keyframes aqshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.2px)}75%{transform:translateX(1.2px)}}
.awair-uhoo-front .au-cue{opacity:0}
.awair-uhoo-front[data-au-report="ready"] .au-cue{opacity:1;stroke-dasharray:10 30;animation:au-data-sweep 1.6s linear infinite}
.awair-uhoo-front[data-au-report="partial"] .au-cue{opacity:.7;stroke:#889aa4;stroke-dasharray:7 33;animation:au-data-sweep 1.6s linear infinite}
@keyframes au-data-sweep{from{stroke-dashoffset:0}to{stroke-dashoffset:-40}}
@media(prefers-reduced-motion:reduce){.awair-uhoo-front .au-cue{animation:none!important}}
ha-card.awair-uhoo{--aq-c:#617a8b!important}
.noanim *{animation:none!important;transition:none!important}
.noanim .dust circle{opacity:.5}.noanim .spark{opacity:.8}
@container (min-width:440px){
  :host(:not([tiles-pos])) .aq-wrap{display:grid;grid-template-columns:clamp(120px,24%,164px) minmax(0,1fr);column-gap:12px;align-items:center}
  :host(:not([tiles-pos])) .head,:host(:not([tiles-pos])) .chart{grid-column:1/-1}
  :host(:not([tiles-pos])) .hero{margin-top:0}
  :host(:not([tiles-pos])) svg.face{max-width:calc(146px * var(--illus-scale,1))}
  :host(:not([tiles-pos])) .tiles{margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));align-self:stretch;align-content:center}
}
@keyframes aqglow{50%{opacity:.34}}
@keyframes aqblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes aqdust{0%{opacity:0;transform:translate(0,0)}15%{opacity:.7}85%{opacity:.55}100%{opacity:0;transform:translate(var(--dx,12px),var(--dy,-30px))}}
@keyframes aqspark{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.95;transform:scale(1)}}
@keyframes aqshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.2px)}75%{transform:translateX(1.2px)}}
` + USP.css;

  // The exact named model is a read-only view of explicitly mapped supported
  // measurements, not a representation of the physical LED/display or a safety alarm.
  const AIRTHINGS = Object.freeze({
    airthings_wave_gen1: { name:'Wave Gen 1 · 2900', code:'2900', finish:'white', shape:'gen1', metrics:['radon','radon_long_term','humidity','temperature'] },
    airthings_wave_radon: { name:'Wave Radon · 2950', code:'2950', finish:'white', shape:'radon', metrics:['radon','radon_long_term','humidity','temperature'] },
    airthings_wave_mini: { name:'Wave Mini · 2920', code:'2920', finish:'white', shape:'mini', metrics:['voc','humidity','temperature'] },
    airthings_wave_plus_white: { name:'Wave Plus · 2930 White', code:'2930', finish:'white', shape:'plus', metrics:['radon','radon_long_term','co2','voc','humidity','temperature','pressure'] },
    airthings_wave_plus_black: { name:'Wave Plus · 2930 Black', code:'2930', finish:'black', shape:'plus', metrics:['radon','radon_long_term','co2','voc','humidity','temperature','pressure'] },
    airthings_wave_enhance_eu: { name:'Wave Enhance · 3210 EU', code:'3210', finish:'white', shape:'enhance', metrics:['co2','voc','humidity','temperature','pressure','noise','illuminance'] },
    airthings_wave_enhance_us: { name:'Wave Enhance · 3220 NA', code:'3220', finish:'white', shape:'enhance', metrics:['co2','voc','humidity','temperature','pressure','noise','illuminance'] },
    airthings_corentium_home2: { name:'Corentium Home 2 · 325', code:'325', finish:'grey_black', shape:'home2', metrics:['radon','radon_long_term','humidity','temperature'] },
    airthings_view_plus: { name:'View Plus · 2960', code:'2960', finish:'white', shape:'view', metrics:['radon','co2','voc','pm1','pm25','humidity','temperature','pressure'] },
    airthings_view_radon: { name:'View Radon · 2989', code:'2989', finish:'white', shape:'view', metrics:['radon','humidity','temperature'] },
    airthings_view_pollution: { name:'View Pollution · 2980', code:'2980', finish:'white', shape:'view', metrics:['pm25','humidity','temperature'] },
  });
  const airthingsProfile = c => Object.prototype.hasOwnProperty.call(AIRTHINGS,String(c?.model||'')) ? AIRTHINGS[c.model] : null;
  const airthingsOptions = () => Object.entries(AIRTHINGS).map(([value,p])=>({value,label:'Airthings '+p.name}));
  const AIR_UNITS = {
    radon:/^(bq\/m[³3]|pci\/l)$/i,radon_long_term:/^(bq\/m[³3]|pci\/l)$/i,co2:/^(ppm|%)$/i,
    voc:/^(ppb|ppm|[µμu]g\/m[³3]|mg\/m[³3])$/i,pm1:/^[µμu]g\/m[³3]$/i,pm25:/^[µμu]g\/m[³3]$/i,
    humidity:/^%$/,temperature:/^(°[cf]|c|f)$/i,pressure:/^(hpa|mbar|kpa|pa|inhg|mmhg)$/i,
    noise:/^(db|dba|db\(a\))$/i,illuminance:/^(lx|lux)$/i
  };
  const AIR_CLASSES = { radon:['radon'],radon_long_term:['radon'],co2:['carbon_dioxide'],voc:['volatile_organic_compounds','volatile_organic_compounds_parts'],pm1:['pm1'],pm25:['pm25'],humidity:['humidity'],temperature:['temperature'],pressure:['atmospheric_pressure','pressure'],noise:['sound_pressure'],illuminance:['illuminance'] };
  const strictAir = v => /^-?\d+(?:[.,]\d+)?(?:e[+-]?\d+)?$/i.test(String(v).trim()) ? Number(String(v).replace(',','.')) : NaN;
  const airthingsMeasurement = (k,id,s,registry) => {
    if (!String(id||'').startsWith('sensor.') || !s || !AIR_UNITS[k]?.test(String(s.attributes?.unit_of_measurement||'').replace(/\s/g,''))) return NaN;
    const dc=s.attributes?.device_class; if(dc&&!AIR_CLASSES[k]?.includes(dc)) return NaN;
    const tk=registry?.[id]?.translation_key||'';
    if(/(?:^|[_.])(?:raw|dew_point|absolute_humidity)(?:[_.]|$)/i.test(id)||/^(raw_|dew_point$|absolute_humidity$)/i.test(tk))return NaN;
    const n=strictAir(s.state);
    if (!Number.isFinite(n) || (k!=='temperature'&&n<0) || (k==='humidity'&&n>100) || (k==='pressure'&&n<=0)) return NaN;
    return n;
  };
  const airthingsFront=(p,name)=>{
    const black=p.finish==='black',faceHi=black?'#424548':'#fff',faceLo=black?'#25282c':'#d5d9dc',edge=black?'#15191d':'#a9b0b5';
    const dots=(r,inner,step)=>{let a=[];for(let y=-r;y<=r;y+=step)for(let x=-r;x<=r;x+=step){let xx=x+((Math.round(y/step)&1)*step/2);const d=Math.hypot(xx,y); if(d<=r&&d>=inner&&!(Math.abs(xx)<8&&y>r-8))a.push(`<circle cx="${xx}" cy="${y}" r=".75" fill="${black?'#121517':'#9ba4a9'}" opacity="${black?.66:.53}"/>`)}return a.join('')};
    let body='';
    if(['gen1','radon','plus'].includes(p.shape)){
      body=`<circle r="56" cy="2" fill="#000" opacity=".13"/><circle r="55" fill="${edge}"/><circle r="53.6" fill="url(#at-shell)" stroke="${black?'#55595b':'#e7e9e9'}" stroke-width=".65"/>
      ${dots(48,17,4.3)}<circle r="15.2" fill="${black?'#383a3b':'#eef0f1'}" stroke="${edge}" stroke-width=".65"/><circle r="11.9" fill="none" stroke="${black?'#626466':'#c5cbd0'}" stroke-width="2.9"/><g fill="none" stroke="${black?'#777a7b':'#b7bfc2'}" stroke-width="1.05"><circle r="6.7"/><path d="M-3.1 3L0 -3.8 3.1 3M-1.5 .5h3"/></g>
      <circle cx="-14" cy="46" r="1.1" fill="${black?'#191c20':'#788287'}"/><circle cx="14" cy="46" r="1.1" fill="${black?'#191c20':'#788287'}"/>
      ${p.shape==='gen1'?'<circle r="1" cy="-9" fill="#879095"/>':''}`;
    }else if(p.shape==='mini'||p.shape==='enhance'){
      body=`<circle r="38" cy="1.7" fill="#000" opacity=".12"/><circle r="37.8" fill="#b7bdc1"/><circle r="36.3" fill="url(#at-shell)" stroke="#e9ebeb" stroke-width=".7"/>
      ${p.shape==='mini'?'<circle cx="0" cy="-3" r="2.3" fill="#d7dddf" stroke="#c2c9cd" stroke-width=".4"/><circle cx="-9" cy="24" r=".85" fill="#a9b0b4"/><circle cx="9" cy="24" r=".85" fill="#a9b0b4"/>':'<g fill="none" stroke="#c1c7c9" stroke-width=".7"><circle r="4.6" cy="18"/><path d="M-2 20 0 15.7 2 20M-1 18.3h2"/></g><circle cx="0" cy="-13" r="1.3" fill="#c7cdcf"/><path d="M-8 29h16" stroke="#c0c6c7" stroke-width=".6" stroke-dasharray="1 2"/>'}`;
    }else if(p.shape==='view'){
      body=`<rect x="-75" y="-39" width="150" height="79" rx="39.2" fill="#000" opacity=".13" transform="translate(0 2)"/><rect x="-75" y="-39" width="150" height="79" rx="39.2" fill="url(#at-shell)" stroke="#b7bfc4" stroke-width=".75"/>
      <rect x="-30.2" y="-13.1" width="60.4" height="25.2" rx="12.4" fill="#cbd0cc" stroke="#b6bcb8" stroke-width=".65"/><rect x="-28.6" y="-11.5" width="57.2" height="22.1" rx="10.8" fill="#e2e4dd"/>
      <circle cx="-7.2" cy="-21" r="1" fill="#747e82"/><circle cx="0" cy="-21" r="2" fill="#c7cdcf"/><circle cx="7.2" cy="-21" r="1" fill="#747e82"/>
      <g fill="none" stroke="#939b9e" stroke-width=".9"><circle r="5.2" cy="23.1"/><path d="M-2.5 25.4 0 20.2 2.5 25.4M-1.2 23.4h2.4"/></g>`;
    }else{
      body=`<rect x="-28.5" y="-52.7" width="57" height="105.4" rx="8.9" fill="#171b21" stroke="#555b63" stroke-width=".8"/><rect x="-27.4" y="-51.5" width="54.8" height="103" rx="8" fill="url(#at-home)" stroke="#8b939b" stroke-width=".5"/>
      <rect x="-25.6" y="-49.6" width="51.2" height="54.3" rx="9" fill="#14191f" stroke="#555d63" stroke-width=".9"/><rect x="-21.2" y="-38.6" width="42.4" height="38" rx="4.1" fill="#b9c4b0" stroke="#687363" stroke-width=".75"/>
      <text x="0" y="-43.5" fill="#c9ced0" text-anchor="middle" font-size="3.2" font-weight="600">AIRTHINGS</text><path d="M-14 -41.6h6m4 0h6m4 0h6" stroke="#555b60" stroke-width="1.4" stroke-linecap="round"/>
      <text x="0" y="2.1" fill="#aab2b5" text-anchor="middle" font-size="2.5">CORENTIUM HOME 2</text><g fill="none" stroke="#c4c8cb" stroke-width=".85"><circle r="6" cy="24"/><path d="M-3 26.2 0 20.9 3 26.2M-1.4 24h2.8"/></g>`;
    }
    return `<svg class="face airthings-front" viewBox="-90 -80 180 160" role="img" aria-label="${esc(name)}" data-at-code="${p.code}" data-at-finish="${p.finish}" data-at-shape="${p.shape}" data-at-view="front" data-at-report="missing">
    <defs><radialGradient id="at-shell" cx=".28" cy=".18" r=".88"><stop stop-color="${faceHi}"/><stop offset=".72" stop-color="${black?'#303337':'#ecedef'}"/><stop offset="1" stop-color="${faceLo}"/></radialGradient><linearGradient id="at-home" x2="1" y2="1"><stop stop-color="#9da1a8"/><stop offset="1" stop-color="#686e77"/></linearGradient></defs>
    <g class="at-body">${body}</g>
    <!-- Separate symbolic HA data cue; not a physical lamp or hazard indicator. -->
    <g class="at-ui" transform="translate(0 68)"><path d="M-20 0h40" stroke="#8b949d" stroke-width="1.6" opacity=".4"/><path class="at-cue" d="M-20 0h40" stroke="#37a5bf" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    </svg>`;
  };

  // visage : bouche selon le niveau (0 bon … 3 mauvais)
  const MOUTH = ['M-15 8 Q0 24 15 8', 'M-13 11 Q0 18 13 11', 'M-12 15 H12', 'M-14 19 Q0 4 14 19'];
  const face = (name) => {
    // particules : 14 grains placés autour du visage, plus ou moins visibles selon le niveau (classes hi / mid / lo)
    const P = [[-70, -20, 'hi'], [-62, 30, 'hi'], [-50, -52, 'lo'], [-30, 62, 'mid'], [-8, -68, 'hi'], [18, 64, 'lo'], [40, -58, 'mid'], [58, 40, 'hi'], [68, -14, 'lo'], [72, 12, 'hi'], [-76, 6, 'mid'], [28, -70, 'hi'], [-42, 54, 'lo'], [52, -36, 'mid']];
    const dust = P.map(([x, y, k], i) => `<circle class="${k}" cx="${x}" cy="${y}" r="${(2.2 + (i % 3) * .9).toFixed(1)}" style="--d:${(5 + (i % 5) * 1.2).toFixed(1)}s;--w:${(-i * .7).toFixed(1)}s;--dx:${(i % 2 ? 14 : -14)}px;--dy:${-26 - (i % 4) * 6}px"/>`).join('');
    const spk = [[-62, -34], [60, -42], [-48, 48], [66, 30], [4, -72], [-72, 8]].map(([x, y], i) => `<path class="spark" d="M${x} ${y - 5}L${x + 1.6} ${y - 1.6}L${x + 5} ${y}L${x + 1.6} ${y + 1.6}L${x} ${y + 5}L${x - 1.6} ${y + 1.6}L${x - 5} ${y}L${x - 1.6} ${y - 1.6}Z" style="--w:${(-i * .45).toFixed(2)}s"/>`).join('');
    return `<svg class="face" viewBox="-90 -90 180 180" role="img" aria-label="${esc(name)}">
      <circle class="glow" r="82"/><circle class="ringbg" r="66"/><circle class="ring" id="aqring" r="66" transform="rotate(-90)" stroke-dasharray="0 415"/>
      <g class="face-all"><circle class="facebg" r="50"/>
        <ellipse class="eye" cx="-17" cy="-9" rx="4.4" ry="6" fill="#2b2f36"/><ellipse class="eye" cx="17" cy="-9" rx="4.4" ry="6" fill="#2b2f36" style="animation-delay:.05s"/>
        <path class="mouth" id="aqmouth" d="${MOUTH[0]}"/>
        <g id="aqextra"></g></g>
      <g class="dust">${dust}</g>${spk}</svg>`;
  };

  // AirGradient fronts use explicitly mapped native Home Assistant measurements.
  // The data cue is outside the hardware and is not its display, LED or alarm.
  const AG_METRICS = ['co2','pm1','pm25','pm10','voc','nox','humidity','temperature'];
  const AIRGRADIENT = Object.freeze({
    airgradient_one_i9psl_de:{name:'ONE · I-9PSL-DE',code:'I-9PSL-DE',shape:'one',finish:'white',metrics:AG_METRICS},
    airgradient_open_air_o1pst:{name:'Open Air · O-1PST',code:'O-1PST',shape:'open',finish:'white_blue',metrics:AG_METRICS},
    airgradient_open_air_o1ppt:{name:'Open Air · O-1PPT',code:'O-1PPT',shape:'open',finish:'white_blue',metrics:AG_METRICS.filter(k=>k!=='co2')},
    airgradient_go_p1psg:{name:'Go · P-1PSG',code:'P-1PSG',shape:'go',finish:'translucent_blue',metrics:AG_METRICS}
  });
  const airgradientOptions = () => Object.entries(AIRGRADIENT).map(([value,p])=>({value,label:'AirGradient '+p.name}));
  const AG_UNITS = {co2:/^ppm$/i,pm1:/^[µμu]g\/m[³3]$/i,pm25:/^[µμu]g\/m[³3]$/i,pm10:/^[µμu]g\/m[³3]$/i,voc:/^(index)?$/i,nox:/^(index)?$/i,humidity:/^%$/,temperature:/^(°[cf]|c|f)$/i};
  const AG_CLASSES = {co2:['carbon_dioxide'],pm1:['pm1'],pm25:['pm25'],pm10:['pm10'],voc:[],nox:[],humidity:['humidity'],temperature:['temperature']};
  const agMeasurement=(k,id,s,registry)=>{
    if(!String(id||'').startsWith('sensor.')||!s||!AG_UNITS[k]?.test(String(s.attributes?.unit_of_measurement||'').replace(/\s/g,'')))return NaN;
    const dc=s.attributes?.device_class; if(dc&&!AG_CLASSES[k]?.includes(dc))return NaN;
    // Reject explicitly encoded raw PM/gas signals; unsupported count/tick units never qualify.
    if(/(?:^|[_.])raw(?:[_.]|$)/i.test(id)||/^raw_/i.test(registry?.[id]?.translation_key||''))return NaN;
    const n=strictAir(s.state);if(!Number.isFinite(n)||(k!=='temperature'&&n<0)||(k==='humidity'&&n>100)||(['voc','nox'].includes(k)&&n>500))return NaN;
    return n;
  };
  const agFront=(p,name)=>{
    const brand=(x,y,fill='#7b8389')=>`<g transform="translate(${x} ${y})" fill="${fill}"><circle r="5.2" fill="none" stroke="${fill}" stroke-width=".6" stroke-dasharray="20 10"/><text x="-3" y="1.8" font-size="3.6" font-family="sans-serif" font-weight="600">airgradient</text></g>`;
    let b='';
    if(p.shape==='one'){
      const leds=Array.from({length:11},(_,i)=>`<ellipse cx="${-37+i*7.4}" cy="-42" rx="2.5" ry="1.5" fill="#aab3b6" stroke="#929ba0" stroke-width=".25"/>`).join('');
      b=`<rect x="-56" y="-54" width="112" height="112" rx="10" fill="#000" opacity=".11"/><rect x="-56" y="-56" width="112" height="112" rx="10" fill="#b3bbbf"/><rect x="-54.7" y="-55.2" width="109.4" height="108.5" rx="9" fill="url(#ag-white)" stroke="#e4e8e9" stroke-width=".65"/>${leds}
        <rect x="5" y="19" width="34" height="18" rx=".8" fill="#171c20" stroke="#a6afb4" stroke-width=".6"/><rect x="7" y="20.5" width="30" height="14.9" fill="#242c2f"/><path d="M-45 52h90" stroke="#b5bec1" stroke-width=".9"/>${brand(-37,29)}`;
    }else if(p.shape==='open'){
      b=`<path d="M-51 54L-44-39Q-42-53-27-56Q0-60 27-56Q42-53 44-39L51 54Z" fill="#000" opacity=".12" transform="translate(0 2)"/>
      <path d="M-51 49L-44-39Q-42-53-27-56Q0-60 27-56Q42-53 44-39L51 49Q48 56 0 56Q-48 56-51 49Z" fill="url(#ag-blue)" stroke="#6595b3" stroke-width=".7"/>
      <path d="M-51 47L-44-39Q-42-53-27-56Q0-60 27-56Q42-53 44-39L51 47Q33 41 14 41Q9 33 0 33Q-9 33-14 41Q-33 41-51 47Z" fill="url(#ag-white)" stroke="#c4cbce" stroke-width=".6"/>
      <path d="M-49 48Q-30 42-13 42Q-8 34 0 34Q8 34 13 42Q30 42 49 48" fill="none" stroke="#ecf1f2" stroke-width="1.1"/><ellipse cy="52" rx="3" ry=".75" fill="#477997"/>${brand(-9,16)}`;
    }else{
      b=`<rect x="-38" y="-59" width="76" height="116" rx="3.5" fill="#000" opacity=".13" transform="translate(0 2)"/>
      <rect x="-38" y="-59" width="76" height="103" rx="3.5" fill="#c7d8d9" fill-opacity=".88" stroke="#9caeb2" stroke-width=".7"/>
      <rect x="-34.7" y="-55" width="69.4" height="90" rx="1.8" fill="#a0c3ba" opacity=".7"/><rect x="-19" y="-50" width="38" height="71" rx="1" fill="#dedacc" stroke="#929d98" stroke-width=".45"/><rect x="-15.6" y="-43" width="31.2" height="58.5" rx=".4" fill="#e3e2d9" stroke="#bfc5bd" stroke-width=".6"/>
      <circle cx="-23" cy="-27" r="1.8" fill="#e3e8e1"/><circle cx="23" cy="-27" r="1.8" fill="#e3e8e1"/><circle cx="-23" cy="-12" r="1.8" fill="#e3e8e1"/><path d="M-29 27h12v8h-12z" fill="#d2ddda" opacity=".65"/>
      <path d="M-38 38h10l3-5h50l3 5h10v19H15q-4 0-4-4v-2q0-3-3-3H-8q-3 0-3 3v2q0 4-4 4h-23z" fill="url(#ag-go-blue)" stroke="#7685b0" stroke-width=".6"/>
      <circle cx="-19" cy="52" r="2.5" fill="#526ea1"/><circle cx="19" cy="52" r="2.5" fill="#526ea1"/>${brand(-5,9,'#79817f')}<rect x="-37" y="-58" width="74" height="97" rx="2.7" fill="url(#ag-glass)" opacity=".27"/>`;
    }
    return `<svg class="face airgradient-front" viewBox="-90 -80 180 160" role="img" aria-label="${esc(name)}" data-ag-code="${p.code}" data-ag-finish="${p.finish}" data-ag-shape="${p.shape}" data-ag-view="front" data-ag-report="missing"><defs>
      <linearGradient id="ag-white" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".62" stop-color="#e9ecec"/><stop offset="1" stop-color="#cdd3d5"/></linearGradient>
      <linearGradient id="ag-blue" x2="0" y2="1"><stop stop-color="#9bd5f6"/><stop offset="1" stop-color="#408fc2"/></linearGradient>
      <linearGradient id="ag-go-blue" x2="0" y2="1"><stop stop-color="#748bd4"/><stop offset="1" stop-color="#465db8"/></linearGradient>
      <linearGradient id="ag-glass" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
      </defs><g class="ag-body">${b}</g><g transform="translate(0 68)"><path d="M-20 0h40" stroke="#8b949d" stroke-width="1.6" opacity=".4"/><path class="ag-cue" d="M-20 0h40" stroke="#37a5bf" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>`;
  };

  // Named fronts, manually mapped native Awair/uHoo sensor entities only.
  // The separate availability cue is not the physical display/LED or alarm.
  const AWAIR_METRICS=['co2','pm25','voc','humidity','temperature'];
  const UHOO_METRICS=[...AWAIR_METRICS,'co','no2','o3','pressure'];
  const AWAIR_UHOO=Object.freeze({
    awair_2nd_edition:{name:'Awair 2nd Edition',code:'Awair Rev2',shape:'awair',finish:'walnut_white',metrics:AWAIR_METRICS},
    awair_element:{name:'Awair Element',code:'Awair Element',shape:'awair',finish:'white',metrics:AWAIR_METRICS},
    uhoo_smart_air_monitor:{name:'uHoo Smart Air Monitor',code:'Smart Air Monitor',shape:'cylinder',finish:'white',metrics:UHOO_METRICS},
    uhoo_caeli:{name:'uHoo Caeli',code:'Caeli',shape:'caeli',finish:'white_grey',metrics:UHOO_METRICS}
  });
  const auOptions=()=>Object.entries(AWAIR_UHOO).map(([value,p])=>({value,label:p.name}));
  const AU_UNITS={co2:/^ppm$/i,co:/^ppm$/i,pm25:/^[µμu]g\/m[³3]$/i,voc:/^ppb$/i,no2:/^ppb$/i,o3:/^ppb$/i,humidity:/^%$/,temperature:/^(°[cf]|c|f)$/i,pressure:/^(hpa|mbar|kpa|pa|inhg|mmhg)$/i};
  const AU_CLASSES={co2:['carbon_dioxide'],co:['carbon_monoxide'],pm25:['pm25'],voc:['volatile_organic_compounds_parts'],no2:['nitrogen_dioxide'],o3:['ozone'],humidity:['humidity'],temperature:['temperature'],pressure:['atmospheric_pressure','pressure']};
  const auMeasurement=(k,id,s,registry)=>{
    if(!String(id||'').startsWith('sensor.')||!s||!AU_UNITS[k]?.test(String(s.attributes?.unit_of_measurement||'').replace(/\s/g,'')))return NaN;
    const dc=s.attributes?.device_class;if(dc&&!AU_CLASSES[k]?.includes(dc))return NaN;
    const tk=registry?.[id]?.translation_key||'';
    if(/(?:^|[_.])(?:raw|dew_point|absolute_humidity)(?:[_.]|$)/i.test(id)||/^(raw_|dew_point$|absolute_humidity$)/i.test(tk))return NaN;
    const n=strictAir(s.state);if(!Number.isFinite(n)||(k!=='temperature'&&n<0)||(k==='humidity'&&n>100)||(k==='pressure'&&n<=0))return NaN;
    return n;
  };
  const auFront=(p,name)=>{
    const emblem=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" fill="#aeb5ba"><path d="M-1.6-6Q-10 0-7 4Q-4 7-1.6 6Z"/><path d="M1.6-6Q10 0 7 4Q4 7 1.6 6Z"/></g>`;
    let b='';
    if(p.shape==='awair'){
      const wood=p.finish==='walnut_white';const perforation=[];
      for(let y=-30;y<=30;y+=2.3)for(let x=-20;x<62;x+=2.5){const xx=x+((Math.round((y+30)/2.3)&1)*1.25);if(xx<63)perforation.push(`<circle cx="${xx.toFixed(2)}" cy="${y.toFixed(2)}" r=".46" fill="#787f83" opacity=".77"/>`);}
      const grain=wood?Array.from({length:12},(_,i)=>`<path d="M-77 ${-36+i*.62}Q-35 ${-38+i*.75} 0 ${-36+i*.62}T77 ${-36+i*.62}M-77 ${34+i*.6}Q-24 ${32+i*.7} 12 ${34+i*.6}T77 ${34+i*.6}" stroke="#352219" stroke-width=".26" opacity=".36" fill="none"/>`).join(''):'';
      b=`<rect x="-80" y="-38" width="160" height="80" rx="${wood?1:13}" fill="#000" opacity=".12" transform="translate(0 2)"/><rect x="-80" y="-40" width="160" height="80" rx="${wood?1:13}" fill="${wood?'url(#au-wood)':'url(#au-frame)'}" stroke="${wood?'#6b4531':'#bbc2c5'}" stroke-width=".7"/>${grain}<rect x="-70" y="-32.5" width="140" height="65" rx="${wood?.5:7}" fill="url(#au-white)" stroke="${wood?'#5b4237':'#c3c9cb'}" stroke-width=".7"/>${perforation.join('')}<circle cx="-47" cy="0" r="4.4" fill="#2b3031" stroke="#8f9598" stroke-width=".5"/><rect x="-49.4" y="-.6" width="4.8" height="1.2" rx=".6" fill="#15181a"/><circle cx="59.5" cy="-24.8" r="1.65" fill="#aeb6b8" stroke="#848b8e" stroke-width=".3"/>`;
    }else if(p.shape==='cylinder'){
      b=`<ellipse cy="55" rx="30" ry="3" fill="#000" opacity=".12"/>
        <path d="M-30-49Q0-53 30-49L25-42Q0-40-25-42Z" fill="#bac1c4"/><ellipse cy="-49" rx="30" ry="3.7" fill="#eceded" stroke="#d8dedf" stroke-width=".6"/>
        <path d="M-29-40Q-21-7-24 20L-27 51Q0 56 27 51L24 20Q21-7 29-40Z" fill="url(#au-white)" stroke="#c1c6c9" stroke-width=".6"/>
        <path d="M-27 50Q0 54 27 50L27 53Q0 57-27 53Z" fill="#a3aaaf" stroke="#a8b0b3" stroke-width=".4"/>
        <path d="M-20 46Q0 48 20 46" fill="none" stroke="#7d8689" stroke-width="4" stroke-linecap="round"/><path d="M-20 46Q0 48 20 46" stroke="#252c30" stroke-width="2.4" stroke-linecap="round" fill="none"/>${emblem(0,33,.8)}`;
    }else{
      b=`<ellipse cy="56" rx="28" ry="3" fill="#000" opacity=".13"/><path d="M-30-56Q-27-52-27-45V49Q-27 53-31 55Q0 59 31 55Q27 53 27 49V-45Q27-52 30-56Z" fill="#aeb6bd" stroke="#9da6ab" stroke-width=".7"/>
        <path d="M-27-55Q-24-51-24-44V49Q-24 53-28 55Q0 57 28 55Q24 53 24 49V-44Q24-51 27-55Z" fill="url(#au-white)" stroke="#dce0e1" stroke-width=".6"/><path d="M-28-55Q0-57 28-55" stroke="#fff" stroke-width="1" fill="none"/>
        ${emblem(0,39,.8)}<rect x="-13" y="48" width="26" height="3.5" rx="1.6" fill="#2b3034" stroke="#a0a7aa" stroke-width=".55"/><path d="M-28 55Q0 58 28 55" stroke="#9ba3a8" stroke-width="1" fill="none"/>`;
    }
    return `<svg class="face awair-uhoo-front" viewBox="-90 -80 180 160" role="img" aria-label="${esc(name)}" data-au-code="${p.code}" data-au-finish="${p.finish}" data-au-shape="${p.shape}" data-au-view="front" data-au-report="missing"><defs>
      <linearGradient id="au-wood" x2="1" y2="1"><stop stop-color="#8c6750"/><stop offset=".45" stop-color="#5a3e2f"/><stop offset="1" stop-color="#825a42"/></linearGradient>
      <linearGradient id="au-frame" x2="0" y2="1"><stop stop-color="#f3f4f4"/><stop offset="1" stop-color="#bcc4c8"/></linearGradient>
      <linearGradient id="au-white" x2="1" y2="0"><stop stop-color="#d1d8da"/><stop offset=".15" stop-color="#f2f4f4"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#cdd3d5"/></linearGradient>
      </defs><g class="au-body">${b}</g><g transform="translate(0 68)"><path d="M-20 0h40" stroke="#8b949d" stroke-width="1.6" opacity=".4"/><path class="au-cue" d="M-20 0h40" stroke="#37a5bf" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>`;
  };


  // Shared chart-capable registry. Preserve exact brand-specific fronts and unit gates.
  const nativeGroups = [
    {models:AIRTHINGS, options:airthingsOptions, prefix:'at', cls:'airthings', title:p=>'Airthings '+p.name, front:airthingsFront, read:airthingsMeasurement},
    {models:AIRGRADIENT, options:airgradientOptions, prefix:'ag', cls:'airgradient', title:p=>'AirGradient '+p.name, front:agFront, read:agMeasurement},
    {models:AWAIR_UHOO, options:auOptions, prefix:'au', cls:'awair-uhoo', title:p=>p.name, front:auFront, read:auMeasurement},
  ];
  const categoryRegistry = new Map([
    ...Object.entries(AIR).map(([key,label])=>[key,{kind:"chart",cls:"sonoff",prefix:"sn",p:{model:key,name:label,metrics:airMetrics(key)},label:"SONOFF "+label,title:p=>"SONOFF "+p.name,read:reading}]),
    ...nativeGroups.flatMap(g=>g.options().map(o=>[o.value,{...g,p:g.models[o.value],kind:'chart',label:o.label}])),
    ...inkOptions('air').map(o=>[o.value,{kind:'ink',p:inkModel(o.value,'air'),label:o.label}]),
    ...Object.entries(Q_AIR).map(([key,p])=>[key,{kind:'qingping',p,label:p.label}]),
  ]);
  const categoryProfile = c => categoryRegistry.get(c?.model);
  const nativeProfile = c => {const p=categoryProfile(c);return p?.kind==='chart'?p:null;};
  const namedOptions = () => [...categoryRegistry].map(([value,p])=>({value,label:p.label}));
  const namedModel = c => !!categoryProfile(c);
  // Never auto-combine two selected hardware devices into a single named front.
  // Explicit manual overrides, including false, retain precedence.
  const namedConfig = (c,input,keys) => {
    const one=[].concat(input.device||[]).filter(Boolean).length===1;
    const out={...c,tap_action:null,hold_action:null,double_tap_action:null,extra_controls:[],extra_tiles:[]};
    for(const k of Object.keys(out))if(k.startsWith('entity_')&&!keys.includes(k))out[k]=false;
    for(const k of keys)out[k]=Object.prototype.hasOwnProperty.call(input,k)?input[k]:(one?c[k]:undefined);
    return out;
  };
  class ApplianceAirQualityCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if (Q_AIR[c?.model]) return { _: 'humidity battery', entity_temperature: '$temperature', ...(Q_AIR[c.model].pressure?{entity_pressure:'sensor@atmospheric_pressure;sensor@pressure'}:{entity_co2:'sensor@carbon_dioxide'}),
        ...(Q_AIR[c.model].pm ? { entity_pm25: 'sensor@pm25', entity_pm10: 'sensor@pm10' } : {}) };

      if(nativeProfile(c)?.cls==='airgradient')return {_: 'humidity',entity_temperature:'$temperature',entity_co2:'sensor@carbon_dioxide',entity_pm1:'sensor@pm1!raw',entity_pm25:'sensor@pm25!raw',entity_pm10:'sensor@pm10!raw',entity_voc:'sensor:voc_index',entity_nox:'sensor:nox_index'};
      return {
        _: 'humidity', entity_co2: 'sensor@carbon_dioxide', entity_pm1: 'sensor@pm1', entity_pm25: 'sensor@pm25', entity_pm4: 'sensor@pm4', entity_pm10: 'sensor@pm10',
        entity_voc: 'sensor@volatile_organic_compounds_parts;sensor@volatile_organic_compounds!formaldehyde|hcho', entity_temperature: '$temperature', entity_nox: 'sensor:nox_index',
        entity_co: 'sensor@carbon_monoxide', entity_no2: 'sensor@nitrogen_dioxide', entity_o3: 'sensor@ozone', entity_radon: 'sensor@radon!longterm|long',
        entity_radon_long_term: 'sensor:radon_longterm_avg', entity_pressure: 'sensor@atmospheric_pressure;sensor@pressure', entity_noise: 'sensor@sound_pressure',
        entity_illuminance: 'sensor@illuminance',
      };
    }
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const f = (...cls) => ids.find((i) => i.startsWith('sensor.') && cls.includes(dc(i))) || '';
      const cfg = { entity_co2: f('carbon_dioxide'), entity_pm25: f('pm25'), entity_pm10: f('pm10'), entity_voc: f('volatile_organic_compounds', 'volatile_organic_compounds_parts'), entity_humidity: f('humidity'), entity_temperature: f('temperature') };
      const opt = { entity_pm1: f('pm1'), entity_nox: f('nitrogen_oxide'), entity_no2: f('nitrogen_dioxide'), entity_o3: f('ozone'), entity_co: f('carbon_monoxide'), entity_pressure: f('atmospheric_pressure', 'pressure'), entity_noise: f('sound_pressure'), entity_illuminance: f('illuminance') };
      for (const [k, v] of Object.entries(opt)) if (v) cfg[k] = v;
      return cfg;
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      const model=nativeProfile(c), profile=categoryProfile(c), ink=profile?.kind==='ink'?profile.p:null, qm=profile?.kind==='qingping'?profile.p:null;
      const keys= model?model.p.metrics.map(k=>METRICS[k].opt):ink?ink.keys.map(k=>'entity_'+k):qm?[qm.pressure?'entity_pressure':'entity_co2','entity_temperature','entity_humidity','entity_battery',...(qm.pm?['entity_pm25','entity_pm10']:[])]:[];
      if(namedModel(c))c=namedConfig(c,this._dvIn||c,keys);
      if(airModel(c.model))c={show_chart:false,show_sparklines:false,view:"front",...c};
      if(qm)c={...c,show_status:false,show_chart:false,show_sparklines:false};
      if(ink)c=inkSafeConfig(c,ink);
      if (window.applianceSize) window.applianceSize(this, c);
      if (!namedModel(c) && !(c.device && c.device.length) && !ORDER.some((k) => c[METRICS[k].opt])) throw new Error('At least one sensor is required (entity_co2, entity_pm25, entity_pm10, entity_voc, entity_nox, entity_co, ...)');
      this._c = { show_status: true, show_chart: true, show_sparklines: true, ...c };
      const ap=nativeProfile(c); this._airMapped=ap?ap.p.metrics.filter(k=>typeof c[METRICS[k].opt]==="string"&&c[METRICS[k].opt]):null;
      if(this._ro){this._ro.disconnect();this._ro=null;}
      this._built = false; this._qaCue?.cancel(); this._qaLast=null; this._qaCue=null; this._hist = null; this._histAt = 0; this._live = {}; this._spkCache = {};
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c, this._c.show_chart === false && this._c.show_sparklines === false ? 0 : 60000); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _locale(dates) { return window.applianceLocale ? window.applianceLocale(this._c, this._hass, dates) : this._lang(); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _metricKeys() { return this._airMapped || ORDER; }
    _sample(id,raw) {const k=airModel(this._c.model)&&airMetrics(this._c.model).find(key=>this._c[METRICS[key].opt]===id);return k?reading(k,id,{state:raw,attributes:this._st(id)?.attributes}):NaN;}
    _airValue(k,id,s) { const p=nativeProfile(this._c); return p?p.read(k,id,s,this._hass?.entities):this._num(s); }
    _dec(k,v,unit) { return airthingsProfile(this._c)&&["radon","radon_long_term"].includes(k)&&/^pci/i.test(String(unit))?2:dec(k,v); }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); else if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _fmt(v, d) {
      const loc = this._locale(), key = `${loc}|${d}`;
      let nf = NF_CACHE.get(key);
      if (nf === undefined) {
        try { nf = new Intl.NumberFormat(loc, { maximumFractionDigits: d }); } catch (e) { nf = null; }
        NF_CACHE.set(key, nf);
      }
      return nf ? nf.format(v) : String(Math.round(v * 10 ** d) / 10 ** d);
    }
    _isF(s) {
      const u = String((s && s.attributes && s.attributes.unit_of_measurement) || (this._hass && this._hass.config && this._hass.config.unit_system && this._hass.config.unit_system.temperature) || '');
      return /f/i.test(u);
    }

    // seuils : option thresholds {co2: [a, b, c], …} sinon seuils par défaut (COV : adaptés à l'unité de l'entité)
    _th(k, s) {
      const o = this._c.thresholds && this._c.thresholds[k];
      if (Array.isArray(o) && o.length === 3 && o.every((x) => isFinite(Number(x)))) return o.map(Number);
      if (!METRICS[k].th) return null;
      const rawUnit = String((s && s.attributes && s.attributes.unit_of_measurement) || '').toLowerCase();
      const u=nativeProfile(this._c)?rawUnit.replace(/μ/g,'µ').replace(/\s/g,''):rawUnit;
      if (k === 'voc') return u.includes('µg') || u.includes('ug') || u.includes('mg') ? (u.includes('mg') ? [.3, 1, 3] : [300, 1000, 3000]) : u === 'ppm' ? [.22, .66, 2.2] : u === '' || u.includes('index') ? [100, 200, 300] : METRICS.voc.th;
      // formaldéhyde : seuils en µg/m³ convertis (mg/m³ ÷ 1000 ; 1 ppb ≈ 1,23 µg/m³)
      if (k === 'hcho') return u.includes('mg') ? [.03, .06, .1] : u === 'ppb' ? [24, 49, 81] : u === 'ppm' ? [.024, .049, .081] : METRICS.hcho.th;
      if (k === 'co2' && u === '%') return [.08, .1, .15];
      const cv = UCONV[k];
      if (cv) { const f = Object.keys(cv).find((p) => u.startsWith(p)); if (f) return METRICS[k].th.map((t) => +(t * cv[f]).toPrecision(3)); }
      return METRICS[k].th;
    }
    // plage de confort dans l'unité de l'entité (température en °F, pression convertie depuis l'hPa)
    _cmf(k, s) {
      const M = METRICS[k].comfort;
      if (k === 'temperature') return this._isF(s) ? M.map((v) => +(v * 1.8 + 32).toFixed(1)) : M;
      if (k !== 'pressure') return M;
      const f = PFAC[String((s && s.attributes && s.attributes.unit_of_measurement) || '').toLowerCase().replace(/\s/g, '')] || 1;
      return M.map((v) => v / f);
    }
    // niveau 0 (bon) … 3 (mauvais) d'une valeur
    _level(k, v, s) {
      if (!isFinite(v)) return -1;
      const M = METRICS[k];
      if (M.comfort) {
        const u = String((s && s.attributes && s.attributes.unit_of_measurement) || '');
        const x = k === 'temperature' && this._isF(s) ? (v - 32) / 1.8 : v, [a, b, c, d] = k === 'pressure' ? this._cmf(k, s) : M.comfort, m = (M.cm || 8) / (k === 'pressure' ? (PFAC[u.toLowerCase().replace(/\s/g, '')] || 1) : 1);
        return x >= a && x <= b ? 0 : x >= c && x <= d ? 1 : (x < c - m || x > d + m) ? 3 : 2;
      }
      const th = this._th(k, s);
      return th ? th.filter((t) => v >= t).length : 0;
    }

    // historique 24 h du recorder (toutes les entités en un appel, rafraîchi toutes les 10 min) + valeurs vues en direct
    _loadHist() {
      const h = this._hass, ids = this._metricKeys().map((k) => this._c[METRICS[k].opt]).filter(Boolean);
      if (!ids.length || this._histBusy || Date.now() - this._histAt < 10 * 60000 || !h || typeof h.callWS !== 'function') return;
      this._histBusy = true; this._histAt = Date.now();
      const end = Date.now(), start = end - 24 * 3600e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((r) => {
          const out = {};
          ids.forEach((id) => { out[id] = ((r && r[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: nativeProfile(this._c)?this._airValue(this._metricKeys().find(k=>this._c[METRICS[k].opt]===id),id,{...this._st(id),state:p.s}):parseFloat(p.s) })).filter((p) => isFinite(p.v) && isFinite(p.t)); });
          this._hist = out;
        }).catch(() => { this._hist = null; })
        // l'historique vient d'arriver : les courbes des tuiles, dessinées vides en attendant, sont à refaire (#1051)
        .finally(() => { this._histBusy = false; this._spkCache = {}; if (this._hass) this._render(); });
    }
    _series(id) {
      const now = Date.now(), k=this._metricKeys().find(k=>this._c[METRICS[k].opt]===id),cur = this._airValue(k,id,this._st(id)), L = (this._live[id] = this._live[id] || []);
      if (isFinite(cur) && (!L.length || now - L[L.length - 1].t > 60000)) L.push({ t: now, v: cur });
      while (L.length && L[0].t < now - 24 * 3600e3) L.shift();
      if(nativeProfile(this._c)&&!Number.isFinite(cur))return [];
      const H = ((this._hist && this._hist[id]) || []).filter((p) => p.t >= now - 24 * 3600e3);
      const lastH = H.length ? H[H.length - 1].t : 0;
      const pts = [...H, ...L.filter((p) => p.t > lastH)];
      if (isFinite(cur)) pts.push({ t: now, v: cur });
      return pts;
    }
    // regroupe en n cases (moyenne), une case vide reprend la dernière valeur
    _bucket(pts, n) {
      const end = Date.now(), start = end - 24 * 3600e3, step = (end - start) / n, out = [];
      let i = 0, last = null;
      while (i < pts.length && pts[i].t < start) { last = pts[i].v; i++; }
      for (let k = 0; k < n; k++) {
        const b1 = start + (k + 1) * step; let s = 0, c = 0;
        while (i < pts.length && pts[i].t < b1) { s += pts[i].v; c++; last = pts[i].v; i++; }
        out.push(c ? s / c : last);
      }
      return out;
    }

    connectedCallback() {
      if (this._built && this._card && !this._ro && typeof ResizeObserver !== 'undefined') this._observeResize();
    }
    disconnectedCallback() {
      if (this._ro) { this._ro.disconnect(); this._ro = null; }
    }
    _observeResize() {
      if (typeof ResizeObserver === 'undefined' || !this._card) return;
      this.disconnectedCallback();
      this._ro = new ResizeObserver(() => {
        const w = Math.round(this._card.clientWidth || 0);
        if (w && w !== this._lastW && this._lastRow) { this._lastW = w; this._drawChart(this._lastRow); }
      });
      this._ro.observe(this._card);
    }

    _title() { const ap=nativeProfile(this._c); return this._c.name || (ap?ap.title(ap.p):USP.has(this._c.model) ? USP.title(this._c.model) : this._t('name')); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const tileHtml = (k) => `<div class="tile hide" data-k="${k}" role="button" tabindex="0"><div class="l"><ha-icon icon="${METRICS[k].icon}"></ha-icon><span></span></div><div class="v"></div><svg viewBox="0 0 100 22" preserveAspectRatio="none"></svg></div>`;
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="aq-wrap">
        <div class="head"><div class="title" id="aqtitle"></div><div class="badge" id="aqbadge"></div></div>
        <div class="hero">${airModel(this._c.model)?airFace(this._c.model,this._c.view):nativeProfile(this._c)?nativeProfile(this._c).front(nativeProfile(this._c).p,this._title()):USP.has(this._c.model) ? USP.svg(this._title()) : face(this._title())}<div class="sub" id="aqsub"></div><div class="hero-extra">${tileHtml('illuminance')}</div></div>
        <div class="tiles">${ORDER.filter((k) => k !== 'illuminance').map(tileHtml).join('')}</div>
        <div class="chart hide" id="aqchart"><div class="ct"><b id="aqct"></b><span class="cv" id="aqcv"></span></div><div id="aqcc"></div></div>
      </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg.face,svg.usp,svg.sn-air'), () => this._more(this._sel && this._c[METRICS[this._sel].opt]));
      const selectTile = (el) => { this._sel = el.dataset.k; this._userSel = true; this._render(); };
      root.querySelectorAll('.tile').forEach((el) => {
        el.addEventListener('click', () => selectTile(el));
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectTile(el); } });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
      // la courbe est dessinee a la largeur du conteneur : la redessiner quand la carte est redimensionnee
      this._observeResize();
    }

    _qaRead(id,k) {
      const s=/^sensor[.]/.test(id||'')?this._st(id):null,a=s?.attributes||{},raw=s?.state;
      const cls={co2:'carbon_dioxide',pm25:'pm25',pm10:'pm10',temperature:'temperature',humidity:'humidity',battery:'battery',pressure:'atmospheric_pressure'}[k],
        units={co2:['ppm'],pm25:['µg/m³','μg/m³','ug/m³'],pm10:['µg/m³','μg/m³','ug/m³'],temperature:['°C','°F'],humidity:['%'],battery:['%'],pressure:['hPa','mbar','kPa','Pa','bar','inHg','mmHg']}[k];
      if(!s||(a.device_class&&a.device_class!==cls&&!(k==='pressure'&&a.device_class==='pressure'))||!units.includes(a.unit_of_measurement)||!/^-?[0-9]+(?:[.][0-9]+)?$/.test(String(raw)))return {v:NaN,unit:''};
      let v=Number(raw),u=a.unit_of_measurement;
      if(!Number.isFinite(v)||(k!=='temperature'&&v<0)||(['humidity','battery'].includes(k)&&v>100))return {v:NaN,unit:''};
      if(k==='temperature'&&window.applianceTemp){const tmp=window.applianceTemp(this._hass,this._c);v=tmp.conv(v,s);u=tmp.unit;}
      return {v,unit:u};
    }
    _qaBuild() {
      const r=this.shadowRoot||this.attachShadow({mode:'open'}),c=this._c,m=Q_AIR[c.model],
        keys=[m.pressure?'pressure':'co2',...(m.pm?['pm25','pm10']:[]),'temperature','humidity','battery'];
      r.innerHTML=`<style>${CSS}${QACSS}</style><ha-card class="q-air"><div class="qtitle" id="qatitle"></div>${qairSVG(c.model)}
      <div class="qa-grid">${keys.map(k=>`<div class="qa-value" data-k="${k}" role="button" tabindex="0"><span class="qa-label"></span><span class="qa-num"></span></div>`).join('')}</div></ha-card>`;
      const front=r.querySelector('.qair-front'),moreFront=()=>this._more(this._c.entity_co2||this._c.entity_pressure||this._c.entity_temperature||this._c.entity_humidity);
      front.setAttribute('tabindex','0');front.setAttribute('role','button');front.addEventListener('click',moreFront);front.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();moreFront();}});
      for(const el of r.querySelectorAll('.qa-value')){const more=()=>this._more(this._c['entity_'+el.dataset.k]);el.addEventListener('click',more);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();more()}})}
      this._root=r;this._card=r.querySelector('ha-card');this._built=true;
    }
    _qaRender() {
      if(!this._built)this._qaBuild();
      const c=this._c,r=this._root,$=id=>r.getElementById(id),m=Q_AIR[c.model],
        keys=[m.pressure?'pressure':'co2',...(m.pm?['pm25','pm10']:[]),'temperature','humidity','battery'], values=Object.fromEntries(keys.map(k=>[k,this._qaRead(c['entity_'+k],k)])),
        low=Number.isFinite(values.battery.v)&&values.battery.v<(Number(c.battery_low)>=0?Number(c.battery_low):20);
      this._card.className=`q-air${low?' qa-low':''}${c.animations===false?' noanim':''}`;
      $('qatitle').textContent=c.name||m.label;
      const format=(k)=>{const {v,unit}=values[k];return Number.isFinite(v)?this._fmt(v,k==='temperature'||k==='pressure'?1:0)+(unit?' '+unit:''):'--'};
      const main=values[m.pressure?'temperature':'co2'];
      $('qaco2').textContent=Number.isFinite(main.v)?this._fmt(main.v,m.pressure?1:0):'--';
      $('qaco2unit').textContent=m.pressure?(Number.isFinite(main.v)?main.unit:''):Number.isFinite(main.v)?'CO₂ · ppm':'CO₂';
      if($('qapressure')){
        const p=values.pressure,fac={hPa:.1,mbar:.1,kPa:1,Pa:.001,bar:100,inHg:3.386389,mmHg:.133322}[p.unit];
        $('qapressure').textContent=Number.isFinite(p.v)&&fac?this._fmt(p.v*fac,2)+' kPa':'--';
      }
      if($('qatemp'))$('qatemp').textContent=format('temperature');
      if($('qahum'))$('qahum').textContent=format('humidity');
      for(const el of r.querySelectorAll('.qa-value')){const k=el.dataset.k,{v,unit}=values[k];el.hidden=!c['entity_'+k];el.classList.toggle('qa-low',k==='battery'&&low);
        el.querySelector('.qa-label').textContent=k==='battery'?QB[this._lang()]?.battery||QB.en.battery:this._l(k);
        const val=el.querySelector('.qa-num');val.replaceChildren(Number.isFinite(v)?this._fmt(v,k==='temperature'||k==='pressure'?1:0):'--');if(Number.isFinite(v)&&unit){const sm=document.createElement('small');sm.textContent=' '+unit;val.append(sm)}}
      r.querySelector('.qair-front').setAttribute('aria-label',[c.name||m.label,...keys.filter(k=>k!=='battery'&&c['entity_'+k]).map(k=>this._l(k)+' '+format(k))].join(' · '));
      const next=keys.filter(k=>k!=='battery').map(k=>Number.isFinite(values[k].v)?values[k].v:null),
        changed=!!this._qaLast&&next.some((v,i)=>v!==null&&v!==this._qaLast[i]),lost=!!this._qaLast&&next.some((v,i)=>v===null&&this._qaLast[i]!==null),cue=$('qachange'),reduced=c.animations===false||matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(this._qaCue&&(lost||reduced)){this._qaCue.cancel();this._qaCue=null;cue.classList.remove('on')}
      if(changed&&!reduced){if(this._qaCue)this._qaCue.cancel();cue.classList.add('on');const a=cue.animate([{opacity:1},{opacity:.25}],{duration:550,easing:'ease-out'});this._qaCue=a;a.onfinish=()=>{if(this._qaCue===a){cue.classList.remove('on');this._qaCue=null;}}}
      this._qaLast=next;
    }

    _render() {
      const profile=categoryProfile(this._c);
      if(profile?.kind==='qingping')return this._qaRender();
      if(profile?.kind==='ink')return inkRender(this,profile.p);
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      if (c.show_chart !== false || c.show_sparklines !== false) this._loadHist();
      const ap=nativeProfile(c);
      const rows = this._metricKeys().filter((k) => c[METRICS[k].opt]).map((k) => {
        const id = c[METRICS[k].opt], s = this._st(id), v = this._airValue(k,id,s), lv = this._level(k, v, s);
        const u = s && s.attributes && s.attributes.unit_of_measurement;
        return { k, id, s, v, lv, M: METRICS[k], unit: u || (k === 'voc' && s ? 'index' : METRICS[k].unit) };
      });
      const live = rows.filter((x) => x.lv >= 0);
      // pire polluant (humidité et température exclues de l'indicateur)
      const pol = live.filter((x) => x.M.poll);
      const worst = pol.reduce((a, x) => (!a || x.lv > a.lv ? x : a), null);
      const level = !live.length ? -1 : worst ? worst.lv : Math.max(...live.map((x) => x.lv));
      const lvC = Math.max(0, level);
      card.className = `${level < 0 ? 'unavailable' : 'lv' + lvC}${c.animations === false ? ' noanim' : ''}${ap?' '+ap.cls:''}`;
      r.getElementById('aqtitle').textContent = this._title();
      const badge = r.getElementById('aqbadge'); badge.textContent = ap ? (live.length ? `${live.length}/${rows.length}` : this._t('unavailable')) : level < 0 ? this._t('unavailable') : this._t(LEVELS[lvC]); badge.style.display = c.show_status === false ? 'none' : '';
      // anneau : remplissage = niveau (¼ → plein), visage et bouche
      if (airModel(c.model)) airUpdate(this,rows);
      else if (ap) r.querySelector("."+ap.cls+"-front").setAttribute("data-"+ap.prefix+"-report",live.length===0?"missing":live.length<rows.length?"partial":"ready");
      else if (USP.has(c.model)) USP.draw(this, (Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id]), level < 0 && rows.some((x) => x.s && x.s.state === 'unknown') && !rows.some((x) => !x.s || x.s.state === 'unavailable') ? -2 : level);
      else r.getElementById('aqring').setAttribute('stroke-dasharray', `${(level < 0 ? 0 : (lvC + 1) / 4 * 414.7).toFixed(1)} 415`), r.getElementById('aqmouth').setAttribute('d', MOUTH[lvC]);
      if (!ap && !USP.has(c.model)) r.getElementById('aqextra').innerHTML = lvC === 3 ? '<path d="M-26 -22 L-10 -17M26 -22 L10 -17" stroke="#2b2f36" stroke-width="3" stroke-linecap="round"/>' : lvC === 2 ? '<path d="M30 -2 q4 7 0 11 q-4 -4 0 -11Z" fill="#6ab7ff"/>' : '';
      card.classList.toggle('sn-small',airModel(c.model)&&!!c.compact);
      r.getElementById('aqsub').textContent = ap ? '' : level < 0 ? '' : lvC === 0 || !worst ? this._t('all_good') : `${this._t('main')} : ${this._l(worst.k)} ${this._fmt(worst.v, dec(worst.k, worst.v))} ${worst.unit}`;

      // choix de la mesure du graphique : celle cliquée, sinon la pire, sinon la première
      if (!this._sel || !rows.find((x) => x.k === this._sel) || !this._userSel) this._sel = (worst || rows[0] || {}).k;
      const COL = ['var(--aq-c0)', 'var(--aq-c1)', 'var(--aq-c2)', 'var(--aq-c3)'];
      ORDER.forEach((k) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), x = rows.find((y) => y.k === k);
        el.classList.toggle('hide', !x);
        if (!x) return;
        el.style.setProperty('--tc', x.lv < 0 ? '#8a929a' : ap&&k==='illuminance'&&!this._th(k,x.s)?'#617a8b':COL[x.lv]);
        el.classList.toggle('sel', this._sel === k && c.show_chart !== false);
        const ic = window.applianceIcon ? window.applianceIcon(c, k, METRICS[k].icon) : METRICS[k].icon;
        const ico = el.querySelector('.l ha-icon'); if (ico && ico.getAttribute('icon') !== ic) ico.setAttribute('icon', ic);
        el.querySelector('.l span').textContent = this._l(k);
        const d = this._dec(k, x.v, x.unit), small = document.createElement('small'); small.textContent = isFinite(x.v) ? x.unit : '';
        el.querySelector('.v').replaceChildren(isFinite(x.v) ? this._fmt(x.v, d) : '--', small);
        const sv = el.querySelector('svg'); sv.style.display = c.show_sparklines === false ? 'none' : '';
        if (c.show_sparklines !== false) {
          const spkKey = `${x.id}|${this._histAt}|${Math.floor(Date.now() / 60000)}|${isFinite(x.v) ? x.v : ''}`;
          if (this._spkCache[k] !== spkKey) {
            this._spkCache[k] = spkKey;
            const b = this._bucket(this._series(x.id), 36).map((v) => (v == null ? NaN : v)), f = b.filter(isFinite);
            if (f.length > 1) {
              const mn = Math.min(...f), mx = Math.max(...f), rg = mx - mn || 1;
              const P = b.map((v, i) => (isFinite(v) ? [i / (b.length - 1) * 100, 19 - (v - mn) / rg * 16] : null)).filter(Boolean);
              sv.innerHTML = `<polyline points="${P.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--tc)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".85"/>`;
            } else sv.replaceChildren();
          }
        }
      });
      this._lastRow = rows.find((x) => x.k === this._sel);
      this._drawChart(this._lastRow);
    }

    // courbe 24 h de la mesure choisie, avec bandes de seuils colorées et infobulle
    _drawChart(x) {
      const r = this._root, box = r.getElementById('aqchart'), c = this._c;
      box.classList.toggle('hide', !x || c.show_chart === false);
      if (!x || c.show_chart === false) return;
      const COL = ['var(--aq-c0)', 'var(--aq-c1)', 'var(--aq-c2)', 'var(--aq-c3)'];
      r.getElementById('aqct').textContent = `${this._l(x.k)} · ${this._t('last24')}`;
      const cv = r.getElementById('aqcv'); cv.textContent = isFinite(x.v) ? `${this._fmt(x.v, this._dec(x.k, x.v, x.unit))} ${x.unit}` : ''; box.style.setProperty('--tc', x.lv < 0 ? '#8a929a' : airthingsProfile(c)&&x.k==='illuminance'&&!this._th(x.k,x.s)?'#617a8b':COL[x.lv]);
      const cc = r.getElementById('aqcc'), pts = this._series(x.id).filter((p) => isFinite(p.v));
      this._lastW = Math.round((this._card && this._card.clientWidth) || 0);
      if (USP.has(c.model)) { const w = cc.clientWidth || 320; box.classList.add('usp-chart'); box.style.setProperty('--uh', `${Math.round(115 * Math.min(1, w / 320))}px`); }
      if (pts.length < 2) { cc.innerHTML = `<div class="msg">${esc(this._t(this._hist === null && this._histAt ? 'no_history' : 'loading'))}</div>`; return; }
      const cw = Math.round(cc.clientWidth || (this._card && this._card.clientWidth - 40) || 0);
      const now = Date.now(), t0 = now - 24 * 3600e3, W = Math.max(320, cw || 320), H = 115, L = 34, R = 6, Tp = 8, B = 20, iw = W - L - R, ih = H - Tp - B;
      const vals = pts.map((p) => p.v), th = this._th(x.k, x.s) || null;
      let lo = Math.min(...vals), hi = Math.max(...vals);
      if (th) { lo = Math.min(lo, 0); hi = Math.max(hi, th[0] * 1.15); } else { const m = (hi - lo) * .15 || 1; lo -= m; hi += m; }
      const X = (t) => L + (t - t0) / (now - t0) * iw, Y = (v) => Tp + (1 - (v - lo) / (hi - lo)) * ih;
      let g = '';
      // bandes de seuils (polluants) ou plage de confort (humidité, température)
      if (th) {
        const e = [lo, ...th, Math.max(hi, th[2] * 1.2)], bandsHi = e[4];
        for (let i = 0; i < 4; i++) { const a = Math.min(e[i + 1], hi), b = Math.max(e[i], lo); if (a > b) g += `<rect x="${L}" y="${Y(a).toFixed(1)}" width="${iw}" height="${(Y(b) - Y(a)).toFixed(1)}" fill="${COL[i]}" opacity=".13"/>`; }
        let lastY = -99;
        th.forEach((t) => { if (t > lo && t < hi) { const yy = Y(t), show = Math.abs(yy - lastY) > 10; if (show) lastY = yy; g += `<line x1="${L}" x2="${W - R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" stroke="rgba(127,127,127,.35)" stroke-dasharray="3 3"/>${show ? `<text x="${L - 4}" y="${(yy + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--secondary-text-color)">${this._fmt(t, t < 10 ? 1 : 0)}</text>` : ''}`; } });
        void bandsHi;
      } else if (x.M.comfort) {
        const [a, b] = this._cmf(x.k, x.s); g += `<rect x="${L}" y="${Y(Math.min(b, hi)).toFixed(1)}" width="${iw}" height="${Math.max(0, Y(Math.max(a, lo)) - Y(Math.min(b, hi))).toFixed(1)}" fill="var(--aq-c0)" opacity=".13"/>`;
      }
      // axe du bas : -24 h, -12 h, maintenant
      [[0, '-24 h'], [.5, '-12 h'], [1, this._t('now')]].forEach(([f, lab]) => { g += `<text x="${(L + f * iw).toFixed(1)}" y="${H - 5}" text-anchor="${f === 0 ? 'start' : f === 1 ? 'end' : 'middle'}" font-size="9" fill="var(--secondary-text-color)">${esc(lab)}</text>`; });
      [lo, hi].forEach((v) => { if (!th) g += `<text x="${L - 4}" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--secondary-text-color)">${this._fmt(v, hi - lo < 5 ? Math.max(1, this._dec(x.k, v, x.unit)) : this._dec(x.k, v, x.unit))}</text>`; });
      const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('');
      const col = x.lv < 0 ? '#8a929a' : COL[x.lv];
      g += `<path d="${path}L${X(pts[pts.length - 1].t).toFixed(1)} ${Y(lo).toFixed(1)}L${X(pts[0].t).toFixed(1)} ${Y(lo).toFixed(1)}Z" fill="${col}" opacity=".16"/><path d="${path}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      const lp = pts[pts.length - 1]; g += `<circle cx="${X(lp.t).toFixed(1)}" cy="${Y(lp.v).toFixed(1)}" r="3.4" fill="${col}"/>`;
      g += '<g id="aqcur" style="display:none"><line y1="' + Tp + '" y2="' + (Tp + ih) + '" stroke="var(--secondary-text-color)" stroke-width="1" opacity=".6"/><circle r="3.6" fill="var(--primary-text-color)"/></g>';
      cc.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(this._l(x.k))}">${g}<rect x="${L}" y="${Tp}" width="${iw}" height="${ih}" fill="transparent" id="aqhit"/></svg>`;
      // infobulle : valeur et heure du point le plus proche
      const svg = cc.querySelector('svg'), cur = svg.querySelector('#aqcur'), hit = svg.querySelector('#aqhit'), vEl = r.getElementById('aqcv'), base = vEl.textContent;
      const move = (ev) => {
        const rc = svg.getBoundingClientRect(), px = (ev.clientX - rc.left) / rc.width * W, t = t0 + Math.min(1, Math.max(0, (px - L) / iw)) * (now - t0);
        let best = pts[0]; for (const p of pts) if (Math.abs(p.t - t) < Math.abs(best.t - t)) best = p;
        cur.style.display = ''; cur.setAttribute('transform', `translate(${X(best.t).toFixed(1)} 0)`); cur.querySelector('circle').setAttribute('cy', Y(best.v).toFixed(1));
        const hhmm = window.applianceClock(this._hass, new Date(best.t), this._locale(true));
        vEl.textContent = `${this._fmt(best.v, this._dec(x.k, best.v, x.unit))} ${x.unit} · ${hhmm}`;
      };
      const leave = () => { cur.style.display = 'none'; vEl.textContent = base; };
      hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); hit.addEventListener('pointerleave', leave);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceAirQualityCard);

  /* ---- éditeur visuel ---- */
  const PRIMARY_ED = ['co2', 'pm1', 'pm25', 'pm10', 'voc', 'humidity', 'temperature'];
  const EXTRA_ED = ORDER.filter((k) => !PRIMARY_ED.includes(k));
  class ApplianceAirQualityCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const changed=this._c.model!==e.detail.value.model;this._c = e.detail.value;if(changed||airModel(this._c.model))this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name) => ({ name, selector: { entity: { domain: 'sensor' } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const lang = window.applianceLang(T, this._c, this._hass);
      const tr = { ...T.en, ...T[lang] }, moreTitle = (T[lang] || T.en).more_sensors || T.en.more_sensors || 'Additional sensors';
      this._form.hass = this._hass;
      this._form.data = airModel(this._c.model)?{view:"front",show_chart:false,show_sparklines:false,...this._c}:this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: tr.model_face }, ...USP.options('unifi_air_quality'), ...namedOptions()] } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        ...PRIMARY_ED.map((k) => ent(METRICS[k].opt)),
        { type: 'expandable', name: '', title: moreTitle, flatten: true, schema: EXTRA_ED.map((k) => ent(METRICS[k].opt)) },
        { name: 'thresholds', selector: { object: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_sparklines'), bool('show_chart'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      const ap=nativeProfile(this._c), ink=inkModel(this._c.model,'air');
      const basic=this._form.schema.filter(f=>['device','name','model','illustration_size','transparent'].includes(f.name));
      if(ap||ink){
        basic[0]={name:'device',selector:{device:{multiple:false}}};
        this._form.schema=[...basic,...(ap?ap.p.metrics:ink.keys).map(k=>ent('entity_'+k)),
          ...(airModel(this._c.model)?[{name:"view",selector:{select:{options:["front","side"].map(value=>({value,label:tr["v_"+value]}))}}}, {name:"compact",selector:{boolean:{}}}]:[]),
          ...(ap?this._form.schema.filter(f=>['thresholds','labels'].includes(f.name)):[]),
          ...(ap?[bool('show_status'),bool('show_sparklines'),bool('show_chart')]:[]),bool('animations'),window.applianceLanguageField(T)];
      }
      if (Q_AIR[this._c.model]) this._form.schema = [
        { name:'device',selector:{device:{multiple:false}} }, {name:'name',selector:{text:{}}},
        { name:'model',selector:{select:{mode:'dropdown',options:[{value:'',label:tr.model_face},...USP.options('unifi_air_quality'),...namedOptions()]}} },
        ...[Q_AIR[this._c.model].pressure?'entity_pressure':'entity_co2',...(Q_AIR[this._c.model].pm?['entity_pm25','entity_pm10']:[]),'entity_temperature','entity_humidity','entity_battery'].map(ent),
        {name:'battery_low',selector:{number:{min:1,max:100,step:1,mode:'box',unit_of_measurement:'%'}}}, window.applianceTempField,window.applianceLanguageField(T),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {type:'grid',name:'',schema:[bool('animations'),{name:'transparent',selector:{boolean:{}}}]}
      ];
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceAirQualityCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Qualité de l\'air : visage animé selon le pire polluant, CO₂, particules, COV, NOx, formaldéhyde, gaz, radon, humidité, température, pression, bruit, luminosité, courbes 24 h.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-quality.md',
  });
})();
