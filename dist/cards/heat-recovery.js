/* Carte « VMC double flux » (récupération de chaleur) — custom:appliance-heat-recovery-card (#1098)
 * Schéma en coupe redessiné : caisson, échangeur, deux filtres, deux ventilateurs et quatre flux d'air :
 * air neuf (vert) → échangeur → air soufflé (rouge) ; air extrait (jaune) → échangeur → air rejeté (bleu).
 * Tout est facultatif : une donnée absente n'est pas affichée. Bypass ouvert : l'air neuf contourne l'échangeur et garde sa couleur.
 * Rendement : capteur, sinon (soufflé − neuf) / (extrait − neuf), quand l'écart entre extrait et neuf est suffisant.
 */
(() => {
  const TAG = 'appliance-heat-recovery-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Heat recovery ventilation","boost":"Boost","bypass":"Bypass","defrost":"Defrosting","outdoor":"Outdoor air","supply":"Supply air","extract":"Extract air","exhaust":"Exhaust air","efficiency":"Efficiency","supply_fan":"Supply fan","extract_fan":"Extract fan","filter_ok":"OK","filter_bad":"Replace","fault":"Fault","mode":"Mode","speed":"Speed","on_off":"On / off","f_entity":"Ventilation unit (fan, climate, switch, state…)","f_fan_max":"Highest fan value (in the sensor's unit)","f_labels":"Name of each airflow","f_temp":"Temperature: {v}","off":"Off","run":"Running","co2":"CO₂","f_filter_alert":"Filter alert below","unavailable":"Unavailable","humidity":"Humidity","filter":"Filter","filter_low":"Replace the filter","power":"Power","energy":"Energy","f_show":"Show: {v}"},"cs":{"name":"Rekuperace","boost":"Boost","bypass":"Bypass","defrost":"Odmrazování","outdoor":"Venkovní vzduch","supply":"Přívod","extract":"Odtah","exhaust":"Odpadní vzduch","efficiency":"Účinnost","supply_fan":"Přívodní vent.","extract_fan":"Odtahový vent.","filter_ok":"OK","filter_bad":"Vyměnit","fault":"Porucha","mode":"Režim","speed":"Rychlost","on_off":"Zapnout / vypnout","f_entity":"Jednotka (fan, climate, spínač, stav…)","f_fan_max":"Nejvyšší hodnota ventilátorů (v jednotce senzoru)","f_labels":"Název každého proudu vzduchu","f_temp":"Teplota: {v}","off":"Vypnuto","run":"Běží","co2":"CO₂","f_filter_alert":"Upozornění na filtr pod","unavailable":"Nedostupné","humidity":"Vlhkost","filter":"Filtr","filter_low":"Vyměňte filtr","power":"Výkon","energy":"Energie","f_show":"Zobrazit: {v}"},"da":{"name":"Ventilation med varmegenvinding","boost":"Boost","bypass":"Bypass","defrost":"Afrimning","outdoor":"Udeluft","supply":"Indblæsning","extract":"Udsugning","exhaust":"Afkast","efficiency":"Virkningsgrad","supply_fan":"Indblæsningsvent.","extract_fan":"Udsugningsvent.","filter_ok":"OK","filter_bad":"Skiftes","fault":"Fejl","mode":"Tilstand","speed":"Hastighed","on_off":"Tænd / sluk","f_entity":"Ventilationsanlæg (fan, climate, kontakt, tilstand…)","f_fan_max":"Højeste ventilatorværdi (i sensorens enhed)","f_labels":"Navn på hver luftstrøm","f_temp":"Temperatur: {v}","off":"Slukket","run":"Kører","co2":"CO₂","f_filter_alert":"Filteralarm under","unavailable":"Utilgængelig","humidity":"Luftfugtighed","filter":"Filter","filter_low":"Skift filteret","power":"Effekt","energy":"Energi","f_show":"Vis: {v}"},"de":{"name":"Lüftung mit Wärmerückgewinnung","boost":"Boost","bypass":"Bypass","defrost":"Abtauen","outdoor":"Außenluft","supply":"Zuluft","extract":"Abluft","exhaust":"Fortluft","efficiency":"Wirkungsgrad","supply_fan":"Zuluftventilator","extract_fan":"Abluftventilator","filter_ok":"OK","filter_bad":"Wechseln","fault":"Störung","mode":"Modus","speed":"Stufe","on_off":"Ein / aus","f_entity":"Lüftungsgerät (fan, climate, Schalter, Zustand…)","f_fan_max":"Höchstwert der Ventilatoren (in der Einheit des Sensors)","f_labels":"Name jedes Luftstroms","f_temp":"Temperatur: {v}","off":"Aus","run":"Läuft","co2":"CO₂","f_filter_alert":"Filteralarm unter","unavailable":"Nicht verfügbar","humidity":"Luftfeuchtigkeit","filter":"Filter","filter_low":"Filter wechseln","power":"Leistung","energy":"Energie","f_show":"Anzeigen: {v}"},"es":{"name":"Ventilación de doble flujo","boost":"Boost","bypass":"Bypass","defrost":"Desescarche","outdoor":"Aire exterior","supply":"Aire impulsado","extract":"Aire extraído","exhaust":"Aire expulsado","efficiency":"Rendimiento","supply_fan":"Vent. impulsión","extract_fan":"Vent. extracción","filter_ok":"OK","filter_bad":"Cambiar","fault":"Avería","mode":"Modo","speed":"Velocidad","on_off":"Encender / apagar","f_entity":"Unidad de ventilación (fan, climate, interruptor, estado…)","f_fan_max":"Valor máximo de los ventiladores (en la unidad del sensor)","f_labels":"Nombre de cada flujo de aire","f_temp":"Temperatura: {v}","off":"Apagado","run":"En marcha","co2":"CO₂","f_filter_alert":"Alerta de filtro por debajo de","unavailable":"No disponible","humidity":"Humedad","filter":"Filtro","filter_low":"Cambia el filtro","power":"Potencia","energy":"Energía","f_show":"Mostrar: {v}"},"fr":{"name":"VMC double flux","boost":"Boost","bypass":"Bypass","defrost":"Dégivrage","outdoor":"Air neuf","supply":"Air soufflé","extract":"Air extrait","exhaust":"Air rejeté","efficiency":"Rendement","supply_fan":"Ventil. soufflage","extract_fan":"Ventil. extraction","filter_ok":"OK","filter_bad":"À changer","fault":"Défaut","mode":"Mode","speed":"Vitesse","on_off":"Marche / arrêt","f_entity":"Centrale (fan, climate, interrupteur, état…)","f_fan_max":"Valeur maximale des ventilateurs (unité du capteur)","f_labels":"Nom de chaque flux d'air","f_temp":"Température : {v}","off":"Éteint","run":"En marche","co2":"CO₂","f_filter_alert":"Alerte filtre en dessous de","unavailable":"Indisponible","humidity":"Humidité","filter":"Filtre","filter_low":"Remplacer le filtre","power":"Puissance","energy":"Énergie","f_show":"Afficher : {v}"},"hu":{"name":"Hővisszanyerős szellőztető","boost":"Boost","bypass":"Bypass","defrost":"Leolvasztás","outdoor":"Külső levegő","supply":"Befújt levegő","extract":"Elszívott levegő","exhaust":"Kidobott levegő","efficiency":"Hatásfok","supply_fan":"Befúvó vent.","extract_fan":"Elszívó vent.","filter_ok":"OK","filter_bad":"Cserélendő","fault":"Hiba","mode":"Mód","speed":"Fokozat","on_off":"Be / ki","f_entity":"Szellőztető egység (fan, climate, kapcsoló, állapot…)","f_fan_max":"A ventilátorok legnagyobb értéke (az érzékelő mértékegységében)","f_labels":"Az egyes légáramok neve","f_temp":"Hőmérséklet: {v}","off":"Ki","run":"Fut","co2":"CO₂","f_filter_alert":"Szűrő riasztás alatt","unavailable":"Nem elérhető","humidity":"Páratartalom","filter":"Szűrő","filter_low":"Cseréld a szűrőt","power":"Teljesítmény","energy":"Energia","f_show":"Megjelenítés: {v}"},"it":{"name":"VMC a doppio flusso","boost":"Boost","bypass":"Bypass","defrost":"Sbrinamento","outdoor":"Aria esterna","supply":"Aria immessa","extract":"Aria estratta","exhaust":"Aria espulsa","efficiency":"Rendimento","supply_fan":"Vent. mandata","extract_fan":"Vent. estrazione","filter_ok":"OK","filter_bad":"Da cambiare","fault":"Guasto","mode":"Modalità","speed":"Velocità","on_off":"Acceso / spento","f_entity":"Unità di ventilazione (fan, climate, interruttore, stato…)","f_fan_max":"Valore massimo dei ventilatori (nell'unità del sensore)","f_labels":"Nome di ogni flusso d'aria","f_temp":"Temperatura: {v}","off":"Spento","run":"In funzione","co2":"CO₂","f_filter_alert":"Avviso filtro sotto","unavailable":"Non disponibile","humidity":"Umidità","filter":"Filtro","filter_low":"Sostituire il filtro","power":"Potenza","energy":"Energia","f_show":"Mostra: {v}"},"nb":{"name":"Balansert ventilasjon","boost":"Boost","bypass":"Bypass","defrost":"Avriming","outdoor":"Uteluft","supply":"Tilluft","extract":"Avtrekk","exhaust":"Avkast","efficiency":"Virkningsgrad","supply_fan":"Tilluftsvifte","extract_fan":"Avtrekksvifte","filter_ok":"OK","filter_bad":"Byttes","fault":"Feil","mode":"Modus","speed":"Hastighet","on_off":"På / av","f_entity":"Ventilasjonsaggregat (fan, climate, bryter, tilstand…)","f_fan_max":"Høyeste vifteverdi (i sensorens enhet)","f_labels":"Navn på hver luftstrøm","f_temp":"Temperatur: {v}","off":"Av","run":"Kjører","co2":"CO₂","f_filter_alert":"Filtervarsel under","unavailable":"Utilgjengelig","humidity":"Fuktighet","filter":"Filter","filter_low":"Bytt filteret","power":"Effekt","energy":"Energi","f_show":"Vis: {v}"},"nl":{"name":"Balansventilatie met WTW","boost":"Boost","bypass":"Bypass","defrost":"Ontdooien","outdoor":"Buitenlucht","supply":"Toevoerlucht","extract":"Retourlucht","exhaust":"Afvoerlucht","efficiency":"Rendement","supply_fan":"Toevoerventilator","extract_fan":"Afzuigventilator","filter_ok":"OK","filter_bad":"Vervangen","fault":"Storing","mode":"Modus","speed":"Snelheid","on_off":"Aan / uit","f_entity":"Ventilatie-unit (fan, climate, schakelaar, status…)","f_fan_max":"Hoogste ventilatorwaarde (in de eenheid van de sensor)","f_labels":"Naam van elke luchtstroom","f_temp":"Temperatuur: {v}","off":"Uit","run":"Actief","co2":"CO₂","f_filter_alert":"Filtermelding onder","unavailable":"Niet beschikbaar","humidity":"Vochtigheid","filter":"Filter","filter_low":"Filter vervangen","power":"Vermogen","energy":"Energie","f_show":"Tonen: {v}"},"pl":{"name":"Rekuperator","boost":"Boost","bypass":"Bypass","defrost":"Odszranianie","outdoor":"Czerpnia","supply":"Nawiew","extract":"Wywiew","exhaust":"Wyrzutnia","efficiency":"Sprawność","supply_fan":"Went. nawiewu","extract_fan":"Went. wywiewu","filter_ok":"OK","filter_bad":"Do wymiany","fault":"Usterka","mode":"Tryb","speed":"Bieg","on_off":"Włącz / wyłącz","f_entity":"Centrala (fan, climate, przełącznik, stan…)","f_fan_max":"Maksymalna wartość wentylatorów (w jednostce czujnika)","f_labels":"Nazwa każdego strumienia powietrza","f_temp":"Temperatura: {v}","off":"Wył.","run":"Pracuje","co2":"CO₂","f_filter_alert":"Alarm filtra poniżej","unavailable":"Niedostępna","humidity":"Wilgotność","filter":"Filtr","filter_low":"Wymień filtr","power":"Moc","energy":"Energia","f_show":"Pokaż: {v}"},"pt-BR":{"name":"Ventilação com recuperação de calor","boost":"Boost","bypass":"Bypass","defrost":"Degelo","outdoor":"Ar externo","supply":"Ar insuflado","extract":"Ar extraído","exhaust":"Ar expelido","efficiency":"Eficiência","supply_fan":"Vent. insuflação","extract_fan":"Vent. extração","filter_ok":"OK","filter_bad":"Trocar","fault":"Falha","mode":"Modo","speed":"Velocidade","on_off":"Ligar / desligar","f_entity":"Unidade de ventilação (fan, climate, interruptor, estado…)","f_fan_max":"Valor máximo dos ventiladores (na unidade do sensor)","f_labels":"Nome de cada fluxo de ar","f_temp":"Temperatura: {v}","off":"Desligado","run":"Em funcionamento","co2":"CO₂","f_filter_alert":"Alerta do filtro abaixo de","unavailable":"Indisponível","humidity":"Umidade","filter":"Filtro","filter_low":"Substitua o filtro","power":"Potência","energy":"Energia","f_show":"Mostrar: {v}"},"pt-PT":{"name":"Ventilação com recuperação de calor","boost":"Boost","bypass":"Bypass","defrost":"Descongelação","outdoor":"Ar exterior","supply":"Ar insuflado","extract":"Ar extraído","exhaust":"Ar rejeitado","efficiency":"Rendimento","supply_fan":"Vent. insuflação","extract_fan":"Vent. extração","filter_ok":"OK","filter_bad":"Substituir","fault":"Avaria","mode":"Modo","speed":"Velocidade","on_off":"Ligar / desligar","f_entity":"Unidade de ventilação (fan, climate, interruptor, estado…)","f_fan_max":"Valor máximo dos ventiladores (na unidade do sensor)","f_labels":"Nome de cada fluxo de ar","f_temp":"Temperatura: {v}","off":"Desligado","run":"Em funcionamento","co2":"CO₂","f_filter_alert":"Alerta do filtro abaixo de","unavailable":"Indisponível","humidity":"Humidade","filter":"Filtro","filter_low":"Substitua o filtro","power":"Potência","energy":"Energia","f_show":"Mostrar: {v}"},"ro":{"name":"Ventilație cu recuperare de căldură","boost":"Boost","bypass":"Bypass","defrost":"Dezghețare","outdoor":"Aer exterior","supply":"Aer introdus","extract":"Aer extras","exhaust":"Aer evacuat","efficiency":"Randament","supply_fan":"Vent. introducere","extract_fan":"Vent. extracție","filter_ok":"OK","filter_bad":"De schimbat","fault":"Defect","mode":"Mod","speed":"Viteză","on_off":"Pornit / oprit","f_entity":"Unitate de ventilație (fan, climate, întrerupător, stare…)","f_fan_max":"Valoarea maximă a ventilatoarelor (în unitatea senzorului)","f_labels":"Numele fiecărui flux de aer","f_temp":"Temperatură: {v}","off":"Oprit","run":"Pornit","co2":"CO₂","f_filter_alert":"Alertă filtru sub","unavailable":"Indisponibil","humidity":"Umiditate","filter":"Filtru","filter_low":"Înlocuiți filtrul","power":"Putere","energy":"Energie","f_show":"Afișează: {v}"},"ru":{"name":"Вентиляция с рекуперацией","boost":"Турбо","bypass":"Байпас","defrost":"Оттаивание","outdoor":"Наружный","supply":"Приточный","extract":"Вытяжной","exhaust":"Выбросной","efficiency":"КПД","supply_fan":"Приточный вент.","extract_fan":"Вытяжной вент.","filter_ok":"ОК","filter_bad":"Заменить","fault":"Неисправность","mode":"Режим","speed":"Скорость","on_off":"Вкл. / выкл.","f_entity":"Установка (fan, climate, выключатель, состояние…)","f_fan_max":"Максимум вентиляторов (в единицах датчика)","f_labels":"Название каждого потока воздуха","f_temp":"Температура: {v}","off":"Выключен","run":"Работает","co2":"CO₂","f_filter_alert":"Оповещение о фильтре ниже","unavailable":"Недоступно","humidity":"Влажность","filter":"Фильтр","filter_low":"Замените фильтр","power":"Мощность","energy":"Энергия","f_show":"Показывать: {v}"},"sr":{"name":"Рекуператор ваздуха","boost":"Појачано","bypass":"Бајпас","defrost":"Одмрзавање","outdoor":"Спољни ваздух","supply":"Доводни ваздух","extract":"Одводни ваздух","exhaust":"Избачени ваздух","efficiency":"Ефикасност","supply_fan":"Доводни вент.","extract_fan":"Одводни вент.","filter_ok":"ОК","filter_bad":"Заменити","fault":"Квар","mode":"Режим","speed":"Брзина","on_off":"Укључи / искључи","f_entity":"Јединица (fan, climate, прекидач, стање…)","f_fan_max":"Највећа вредност вентилатора (у јединици сензора)","f_labels":"Назив сваког тока ваздуха","f_temp":"Температура: {v}","off":"Искључено","run":"У раду","co2":"CO₂","f_filter_alert":"Упозорење за филтер испод","unavailable":"Недоступно","humidity":"Влажност","filter":"Филтер","filter_low":"Замените филтер","power":"Снага","energy":"Енергија","f_show":"Прикажи: {v}"},"sr-Latn":{"name":"Rekuperator vazduha","boost":"Pojačano","bypass":"Bajpas","defrost":"Odmrzavanje","outdoor":"Spoljni vazduh","supply":"Dovodni vazduh","extract":"Odvodni vazduh","exhaust":"Izbačeni vazduh","efficiency":"Efikasnost","supply_fan":"Dovodni vent.","extract_fan":"Odvodni vent.","filter_ok":"OK","filter_bad":"Zameniti","fault":"Kvar","mode":"Režim","speed":"Brzina","on_off":"Uključi / isključi","f_entity":"Jedinica (fan, climate, prekidač, stanje…)","f_fan_max":"Najveća vrednost ventilatora (u jedinici senzora)","f_labels":"Naziv svakog toka vazduha","f_temp":"Temperatura: {v}","off":"Isključeno","run":"U radu","co2":"CO₂","f_filter_alert":"Upozorenje za filter ispod","unavailable":"Nedostupno","humidity":"Vlažnost","filter":"Filter","filter_low":"Zamenite filter","power":"Snaga","energy":"Energija","f_show":"Prikaži: {v}"},"sv":{"name":"FTX-ventilation","boost":"Boost","bypass":"Bypass","defrost":"Avfrostning","outdoor":"Uteluft","supply":"Tilluft","extract":"Frånluft","exhaust":"Avluft","efficiency":"Verkningsgrad","supply_fan":"Tilluftsfläkt","extract_fan":"Frånluftsfläkt","filter_ok":"OK","filter_bad":"Byt","fault":"Fel","mode":"Läge","speed":"Hastighet","on_off":"På / av","f_entity":"Ventilationsaggregat (fan, climate, brytare, tillstånd…)","f_fan_max":"Högsta fläktvärde (i sensorns enhet)","f_labels":"Namn på varje luftflöde","f_temp":"Temperatur: {v}","off":"Av","run":"Körs","co2":"CO₂","f_filter_alert":"Larma för filter under","unavailable":"Otillgänglig","humidity":"Luftfuktighet","filter":"Filter","filter_low":"Byt filter","power":"Effekt","energy":"Energi","f_show":"Visa: {v}"},"tr":{"name":"Isı geri kazanımlı havalandırma","boost":"Boost","bypass":"Baypas","defrost":"Buz çözme","outdoor":"Dış hava","supply":"Üfleme havası","extract":"Emiş havası","exhaust":"Egzoz havası","efficiency":"Verim","supply_fan":"Üfleme fanı","extract_fan":"Emiş fanı","filter_ok":"Tamam","filter_bad":"Değiştirin","fault":"Arıza","mode":"Mod","speed":"Hız","on_off":"Aç / kapat","f_entity":"Havalandırma cihazı (fan, climate, anahtar, durum…)","f_fan_max":"En yüksek fan değeri (sensörün biriminde)","f_labels":"Her hava akışının adı","f_temp":"Sıcaklık: {v}","off":"Kapalı","run":"Çalışıyor","co2":"CO₂","f_filter_alert":"Filtre uyarı eşiği","unavailable":"Kullanılamıyor","humidity":"Nem","filter":"Filtre","filter_low":"Filtreyi değiştirin","power":"Güç","energy":"Enerji","f_show":"Göster: {v}"},"uk":{"name":"Вентиляція з рекуперацією","boost":"Турбо","bypass":"Байпас","defrost":"Відтавання","outdoor":"Зовнішнє","supply":"Припливне","extract":"Витяжне","exhaust":"Викидне","efficiency":"ККД","supply_fan":"Припливний вент.","extract_fan":"Витяжний вент.","filter_ok":"ОК","filter_bad":"Замінити","fault":"Несправність","mode":"Режим","speed":"Швидкість","on_off":"Увімк. / вимк.","f_entity":"Установка (fan, climate, вимикач, стан…)","f_fan_max":"Максимум вентиляторів (в одиницях датчика)","f_labels":"Назва кожного потоку повітря","f_temp":"Температура: {v}","off":"Вимк.","run":"Працює","co2":"CO₂","f_filter_alert":"Тривога фільтра нижче","unavailable":"Недоступно","humidity":"Вологість","filter":"Фільтр","filter_low":"Замініть фільтр","power":"Потужність","energy":"Енергія","f_show":"Показувати: {v}"}};
  const ON_RE = /^(on|true|1|open|opened|opening|active|running|problem)$/i;
  const BAD_RE = /^(unavailable|unknown|none|)$/i;
  const OFF_RE = /^(off|false|0|stop|stopped|arret|aus|closed|idle|standby|inactive)$/;
  const TOGGLE = ['switch', 'input_boolean', 'fan', 'climate'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // texte d'état ou de mode → état de la carte
  const BOOST_RE = /boost|party|turbo|intens|purge|\bhigh\b|\bmax/, BYPASS_RE = /bypass|free.?cool/, DEFROST_RE = /defrost|degivr|abtau|odszran|deshiel|sbrin/;

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --hr-out:#2f9e44;--hr-sup:#e5383b;--hr-ext:#f5b700;--hr-exh:#2f7fd6;--hr-warn:var(--appliance-alert-color,#db4437);--hr-line:#8b9098;--hr-s:2.4s;--hr-e:2.4s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.s-run .badge{background:color-mix(in srgb,#43a047 24%,transparent);color:var(--primary-text-color)}
.s-boost .badge{background:color-mix(in srgb,#ff8f00 30%,transparent);color:var(--primary-text-color)}
.s-bypass .badge{background:color-mix(in srgb,var(--hr-out) 30%,transparent);color:var(--primary-text-color)}
.s-defrost .badge{background:color-mix(in srgb,#4fc3f7 30%,transparent);color:var(--primary-text-color)}
.alert{display:none;margin-top:4px;font-size:11px;font-weight:600;text-align:center;color:var(--hr-warn)}.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(440px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:4px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin-top:8px}
.ctl button{display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:17px;height:34px;min-width:34px;padding:0 10px;cursor:pointer;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);font:500 12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);--mdc-icon-size:18px}
.ctl button.on{background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}
.ctl button:disabled,.ctl select:disabled{opacity:.4;cursor:default}
.pick{display:flex;align-items:center;gap:6px;height:34px;box-sizing:border-box;padding:0 10px;border-radius:17px;flex:0 1 180px;min-width:0;color:var(--primary-text-color);background:var(--secondary-background-color,rgba(127,127,127,.18));--mdc-icon-size:18px}
.pick select{border:0;background:transparent;color:var(--primary-text-color);font:500 13px var(--paper-font-body1_-_font-family,Roboto,sans-serif);flex:1;min-width:0;cursor:pointer}.pick option{color:#111;background:#fff}
.hide{display:none!important}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.bad .v{color:var(--hr-warn)}
/* tuiles à droite ou à gauche : les commandes se rangent avec elles */
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-ill,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-ill{grid-row:2/4}
:host([tiles-pos="right"]) ha-card.ac-tp>.ctl{grid-column:2;grid-row:2}:host([tiles-pos="left"]) ha-card.ac-tp>.ctl{grid-column:1;grid-row:2}
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-tl,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-tl{grid-row:3;margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(62px,1fr))}
/* ---- illustration ---- */
.box{fill:rgba(127,127,127,.12);stroke:var(--hr-line);stroke-width:4;transition:stroke .6s}
.wall{stroke:var(--hr-line);stroke-width:3;fill:none}
.hex{fill:rgba(139,144,152,.42);stroke:var(--hr-line);stroke-width:3;stroke-linejoin:round}
.fin{stroke:rgba(255,255,255,.22);stroke-width:1.2;fill:none}
.duct{fill:none;stroke-width:13;stroke-linejoin:round;transition:stroke .8s,opacity .6s}
.edge{fill:none;stroke:rgba(255,255,255,.85);stroke-width:16.5;stroke-linejoin:round;transition:opacity .6s}
.tip{transition:fill .8s}.in{stroke:rgba(255,255,255,.85);stroke-width:1.6;stroke-linejoin:round}
.air{fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-dasharray:9 25;opacity:0;transition:opacity .6s}
.act .a-s{opacity:.75;animation:hrair var(--hr-s) linear infinite}.act .a-e{opacity:.75;animation:hrair var(--hr-e) linear infinite}
@keyframes hrair{from{stroke-dashoffset:68}to{stroke-dashoffset:0}}
.nosup .a-s,.noext .a-e{opacity:0!important;animation:none!important}
/* bypass : conduit au-dessus de l'échangeur, volet fermé tant qu'il n'est pas ouvert */
.byp{opacity:0}.hasbyp .byp{opacity:1}
.byp .bd{fill:none;stroke:rgba(139,144,152,.4);stroke-width:9;stroke-linejoin:round;transition:stroke .8s}
.flap{stroke:var(--primary-text-color);stroke-width:2.6;stroke-linecap:round;transform-box:fill-box;transform-origin:center;transition:transform .8s}
.byopen .byp .bd{stroke:var(--hr-out);stroke-width:13}.byopen .flap{transform:rotate(90deg)}
.byopen .core-f{opacity:.12}.byopen .core-e{stroke:var(--hr-ext)}.byopen .c-exh{stroke:var(--hr-ext)}.byopen .t-exh{fill:var(--hr-ext)}.byopen .a-core{display:none}.a-byp{display:none}.byopen .a-byp{display:inline}
.c-exh{stroke:var(--hr-exh)}.t-exh{fill:var(--hr-exh)}.c-sup{stroke:var(--hr-sup)}.t-sup{fill:var(--hr-sup)}
.byopen .c-sup{stroke:var(--hr-out)}.byopen .t-sup{fill:var(--hr-out)}
.wheel{fill:var(--card-background-color,#1c1c1c);stroke:var(--hr-line);stroke-width:2.4}
.blade{fill:var(--primary-text-color);opacity:.8}
.rot{transform-box:view-box;animation:hrspin 1s linear infinite paused}.r-s{transform-origin:312px 132px;animation-duration:calc(var(--hr-s) * .6)}.r-e{transform-origin:88px 132px;animation-duration:calc(var(--hr-e) * .6)}
.act .rot{animation-play-state:running}.nosup .r-s,.noext .r-e{animation-play-state:paused!important}
@keyframes hrspin{to{transform:rotate(360deg)}}
.flt rect{fill:var(--card-background-color,#fff);stroke:var(--hr-line);stroke-width:1.8}.flt path{fill:none;stroke:var(--hr-line);stroke-width:1.8;stroke-linejoin:round}
.dirty .flt rect,.dirty .flt path{stroke:#ff8f00}.dirty .flt{animation:hrblink 1.6s ease-in-out infinite}
.faulty .box{stroke:var(--hr-warn);animation:hrblink 1.6s ease-in-out infinite}
@keyframes hrblink{50%{opacity:.4}}
.glow{opacity:0;transition:opacity .8s}.act .glow{opacity:.8;animation:hrglow 3s ease-in-out infinite}.byopen .glow,.s-defrost .glow{opacity:0!important;animation:none!important}
@keyframes hrglow{50%{opacity:.35}}
.ice{opacity:0;transition:opacity .8s}.ice path{fill:none;stroke:#7fd8ff;stroke-width:2;stroke-linecap:round}.s-defrost .ice{opacity:1;animation:hrblink 2.4s ease-in-out infinite}
.s-defrost .hex{fill:rgba(79,195,247,.35);stroke:#7fd8ff}
.lb{font:500 10.5px var(--paper-font-body1_-_font-family,Roboto,sans-serif);fill:var(--primary-text-color)}
.chip rect{fill:rgba(20,22,26,.92);stroke:rgba(255,255,255,.75);stroke-width:1}.chip text{font:700 12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);fill:#fff;text-anchor:middle}
.eff{font:700 14px var(--paper-font-body1_-_font-family,Roboto,sans-serif);fill:var(--primary-text-color);text-anchor:middle}
.s-off .duct,.s-off .edge,.unavailable .duct,.unavailable .edge{opacity:.45}.s-off .core,.unavailable .core{opacity:.3}
.unavailable svg{filter:grayscale(.85) opacity(.6)}
.noanim *{animation:none!important}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1,var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctl{margin-top:4px;gap:4px}.compact .ctl button,.compact .pick{height:24px;--mdc-icon-size:14px}.compact .ctl button{min-width:24px;padding:0 7px;font-size:10px}
.compact .tiles{margin-top:4px;gap:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px}
`;

  // Dessin : axes des gaines à y = 48 (haut) et y = 132 (bas) ; échangeur centré en (200, 92)
  const blades = [0, 90, 180, 270].map((a) => `<path class="blade" d="M0-2C3-7 9-12 13-8 11-3 6 0 0 0z" transform="rotate(${a})"/>`).join('');
  const fan = (x, k) => `<circle class="wheel" cx="${x}" cy="132" r="16.5"/><g class="rot ${k}"><g transform="translate(${x} 132)">${blades}<circle class="blade" r="2.6"/></g></g>`;
  const filter = (x) => `<g class="flt"><rect x="${x - 6}" y="28" width="12" height="40"/><path d="M${x - 5} 30l10 5-10 5 10 5-10 5 10 5-10 5 10 5"/></g>`;
  const flake = (x, y) => `<path transform="translate(${x} ${y})" d="M0-7V7M-6-3.5 6 3.5M-6 3.5 6-3.5"/>`;
  const SVG = (label) => `<svg viewBox="18 4 364 176" role="img" aria-label="${label}">
 <defs>
  <linearGradient id="hr-gs" gradientUnits="userSpaceOnUse" x1="160" y1="0" x2="240" y2="0"><stop offset="0" stop-color="#2f9e44"/><stop offset=".5" stop-color="#f7efe6"/><stop offset="1" stop-color="#e5383b"/></linearGradient>
  <linearGradient id="hr-ge" gradientUnits="userSpaceOnUse" x1="160" y1="0" x2="240" y2="0"><stop offset="0" stop-color="#2f7fd6"/><stop offset=".5" stop-color="#f2f3f5"/><stop offset="1" stop-color="#f5b700"/></linearGradient>
  <radialGradient id="hr-gl"><stop offset="0" stop-color="#ffb074" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
 </defs>
 <rect class="box" x="62" y="10" width="276" height="164" rx="5"/>
 <path class="wall" d="M64 92H160M240 92H336"/>
 <path class="hex" d="M158 92 178 38H222L242 92 222 146H178z"/>
 <path class="fin" d="M170 72 206 38M164 92 222 40M170 110 228 56M178 130 234 74M186 144 238 92M206 146 230 122"/>
 <ellipse class="glow" cx="200" cy="90" rx="34" ry="40" fill="url(#hr-gl)"/>
 <!-- air extrait → rejeté -->
 <path class="edge" d="M368 48H250M150 132H40"/><path class="edge core" d="M251 48H235L165 132H149"/>
 <path class="duct" style="stroke:var(--hr-ext)" d="M376 48H249"/><path class="duct core core-e" d="M250 48H235L165 132H150" stroke="url(#hr-ge)"/><path class="duct c-exh" d="M151 132H40"/>
 <path class="tip t-exh" d="M42 119V145L20 132z"/>
 <path class="air a-e" d="M376 48H235L165 132H34"/>
 <!-- air neuf → soufflé -->
 <path class="edge" d="M32 48H150M250 132H360"/><path class="edge core core-f" d="M149 48H165L235 132H251"/>
 <path class="duct" style="stroke:var(--hr-out)" d="M24 48H151"/><path class="duct core core-f" d="M150 48H165L235 132H250" stroke="url(#hr-gs)"/><path class="duct c-sup" d="M249 132H360"/>
 <path class="tip t-sup" d="M358 119V145L380 132z"/>
 <g class="byp"><path class="bd" d="M149 48H156V22H246V132H252"/><path class="flap" d="M201 17.5V26.5"/></g>
 <path class="air a-s a-core" d="M24 48H165L235 132H366"/><path class="air a-s a-byp" d="M24 48H156V22H246V132H366"/>
 <!-- entrées d'air : flèches vers l'intérieur -->
 <path class="tip in" style="fill:var(--hr-out)" d="M38 35 62 48 38 61z"/><path class="tip in" style="fill:var(--hr-ext)" d="M362 35 338 48 362 61z"/>
 ${filter(78)}${filter(322)}${fan(88, 'r-e')}${fan(312, 'r-s')}
 <g class="ice">${flake(178, 92)}${flake(222, 92)}${flake(200, 56)}</g>
 <text class="lb" data-l="outdoor" x="90" y="82"></text><text class="lb" data-l="extract" x="310" y="82" text-anchor="end"></text>
 <text class="lb" data-l="exhaust" x="70" y="166"></text><text class="lb" data-l="supply" x="330" y="166" text-anchor="end"></text>
 ${[['outdoor', 116, 48], ['extract', 284, 48], ['exhaust', 132, 132], ['supply', 268, 132]].map(([k, x, y]) => `<g class="chip hide" data-c="${k}" role="button"><rect x="${x - 24}" y="${y - 10}" width="48" height="20" rx="10"/><text x="${x}" y="${y + 4.3}"></text></g>`).join('')}
 <text class="eff" id="hreff" x="200" y="166"></text>
</svg>`;

  const AIR = ['outdoor', 'supply', 'extract', 'exhaust'];
  const TILES = [['efficiency', 'mdi:heat-wave'], ['supply_fan', 'mdi:fan-chevron-up'], ['extract_fan', 'mdi:fan-chevron-down'], ['humidity', 'mdi:water-percent'], ['co2', 'mdi:molecule-co2'],
    ['filter', 'mdi:air-filter'], ['power', 'mdi:flash'], ['energy', 'mdi:lightning-bolt-circle']];

  class ApplianceHeatRecoveryCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity: 'fan;climate',
        entity_outdoor_temp: 'sensor@temperature:outdoor_air|outside_air_temperature|outdoor_air_temperature|outside_temperature|outdoor_temperature',
        entity_supply_temp: 'sensor@temperature:supply_air|supply_air_temperature|supply_temperature!cell|target|set',
        entity_extract_temp: 'sensor@temperature:extract_air|extract_air_temperature|extract_temperature|inside_temperature',
        entity_exhaust_temp: 'sensor@temperature:exhaust_air|exhaust_air_temperature|exhaust_temperature',
        entity_supply_fan: 'sensor:supply_fan_speed|supply_air_fan_rpm|supply_airflow|supply_air_flow',
        entity_extract_fan: 'sensor:extract_fan_speed|exhaust_air_fan_rpm|exhaust_fan_speed|extract_airflow|exhaust_airflow|exhaust_air_flow',
        entity_efficiency: 'sensor:efficiency|heat_exchanger_efficiency', entity_bypass: 'binary_sensor:bypass|bypass_open|bypass_state;sensor:bypass_state|bypass_level',
        entity_defrost: 'binary_sensor:defrost|defrosting', entity_humidity: 'sensor@humidity:humidity|extract_air_humidity|inside_humidity;sensor@humidity+one', entity_co2: 'sensor@carbon_dioxide',
        entity_filter: 'sensor:remaining_time_for_filter|days_to_replace_filter|filter_remaining;binary_sensor:air_filter_polluted',
      };
    }

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const all = (hass && hass.states) || {}, ids = Object.keys(all);
      const HRV = /recuper|rekuper|\bhrv\b|\bmvhr\b|comfoair|zehnder|double_?flux|heat_recovery/, nm = (i) => norm(i.split('.')[1]).replace(/_/g, ' ');
      const temp = (re) => ids.find((i) => i.startsWith('sensor.') && (all[i].attributes || {}).device_class === 'temperature' && re.test(nm(i))) || '';
      const o = {
        entity: ids.find((i) => /^(fan|climate)\./.test(i) && HRV.test(norm(i))) || '',
        entity_outdoor_temp: temp(/outdoor air|outside air|fresh air|aussenluft|czerpni|air neuf/), entity_supply_temp: temp(/supply air|zuluft|nawiew|air souffle|insufflation/),
        entity_extract_temp: temp(/extract air|abluft|wywiew|wyciag|air extrait/), entity_exhaust_temp: temp(/exhaust air|fortluft|wyrzut|air rejete/),
      };
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, threshold: 5, filter_alert: 10, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { return window.applianceNum(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _dom(id) { return String(id || '').split('.')[0]; }
    _txt(id) { const s = this._st(id); if (!s) return ''; try { if (this._hass.formatEntityState) return this._hass.formatEntityState(s); } catch (e) { /* ancienne version */ } return String(s.state); }
    // « actif » : on / ouvert, nombre au-dessus de 0, volet ouvert
    _on(id) { const s = this._st(id); if (!s || BAD_RE.test(String(s.state))) return false; const v = this._num(id); return isNaN(v) ? ON_RE.test(norm(s.state)) || /^(ouvert|offen|otwart)/.test(norm(s.state)) : v > 0; }

    // vitesse d'un ventilateur entre 0 et 1, selon son unité (NaN : inconnue)
    _speed(id) {
      const s = this._st(id), a = (s && s.attributes) || {}; if (!s || BAD_RE.test(String(s.state))) return NaN;
      if (this._dom(id) === 'fan') return s.state === 'off' ? 0 : a.percentage != null ? Number(a.percentage) / 100 : NaN;
      const v = this._num(id), u = norm(a.unit_of_measurement), m = Number(this._c.fan_max);
      if (isNaN(v)) return NaN;
      const max = m > 0 ? m : u === '%' ? 100 : /rpm|tr|min-1|obr|u\/min/.test(u) ? 3000 : /m3|m³/.test(u) ? (/s$/.test(u) ? 0.1 : 300) : /^l\/s/.test(u) ? 85 : /^l\/h/.test(u) ? 3e5 : /cfm|ft/.test(u) ? 180 : v <= 5 ? 4 : 100;
      return Math.max(0, Math.min(1, v / max));
    }

    _compute() {
      const c = this._c, s = this._st(c.entity), a = (s && s.attributes) || {}, tc = window.applianceTemp(this._hass, c);
      const temps = Object.fromEntries(AIR.map((k) => { const id = c[`entity_${k}_temp`], v = this._num(id); return [k, isNaN(v) ? NaN : tc.conv(v, this._st(id))]; }));
      const main = this._dom(c.entity) === 'fan' ? this._speed(c.entity) : NaN;
      let sup = this._speed(c.entity_supply_fan), ext = this._speed(c.entity_extract_fan);
      const pw = window.applianceWatts(this._st(c.entity_power));
      const dead = !!c.entity && (!s || BAD_RE.test(String(s.state)));
      // rien de lisible du tout : indisponible (une carte sans aucune entité reste un simple dessin en marche)
      const ids = [c.entity, c.entity_supply_fan, c.entity_extract_fan, c.entity_power, ...AIR.map((k) => c[`entity_${k}_temp`])].filter(Boolean);
      if (ids.length && ids.every((i) => { const x = this._st(i); return !x || BAD_RE.test(String(x.state)); })) return { st: 'unavailable', temps, sup: 0, ext: 0, eff: NaN, tc };
      const nb = this._num(c.entity), word = norm(`${s ? s.state : ''} ${a.hvac_action || ''} ${a.preset_mode || ''} ${a.fan_mode || ''} ${(this._st(c.entity_mode) || {}).state || ''}`);
      let on;
      if (s && !dead) on = isNaN(nb) ? !OFF_RE.test(norm(s.state)) : nb > 0;
      else if (!isNaN(sup) || !isNaN(ext)) on = sup > 0 || ext > 0;
      else if (!isNaN(pw)) on = pw > Number(c.threshold);
      else on = true;
      const bypass = c.entity_bypass ? this._on(c.entity_bypass) : BYPASS_RE.test(word), boost = c.entity_boost ? this._on(c.entity_boost) : BOOST_RE.test(word);
      const defrost = c.entity_defrost ? this._on(c.entity_defrost) : DEFROST_RE.test(word);
      const st = !on ? 'off' : defrost ? 'defrost' : bypass ? 'bypass' : boost ? 'boost' : 'run';
      const dflt = isNaN(main) ? (boost ? 1 : 0.5) : main;
      if (isNaN(sup)) sup = dflt; if (isNaN(ext)) ext = dflt;
      // rendement : capteur, sinon les températures (pas de sens à l'arrêt, bypass ouvert, en dégivrage ou avec moins de 3 °C d'écart)
      let eff = this._num(c.entity_efficiency);
      const C = (k) => tc.toC(temps[k]), gap = C('extract') - C('outdoor');
      const calc = !c.entity_efficiency && !!(c.entity_outdoor_temp && c.entity_supply_temp && c.entity_extract_temp);
      if (calc) eff = on && !bypass && !defrost && Math.abs(gap) >= 3 ? Math.max(0, Math.min(100, ((C('supply') - C('outdoor')) / gap) * 100)) : NaN;
      return { st, on, bypass, temps, sup, ext, eff, hasEff: !!c.entity_efficiency || calc, tc, pw };
    }

    // filtre : capteur binaire (on = à changer), valeur restante (%, jours…) ou date de remplacement
    _filter() {
      const id = this._c.entity_filter, s = this._st(id); if (!s || BAD_RE.test(String(s.state))) return { val: '--', unit: '', low: false };
      if (/^\d{4}-\d\d-\d\d/.test(String(s.state))) return { val: this._txt(id), unit: '', low: Date.parse(s.state) <= Date.now() };
      const v = this._num(id);
      if (!isNaN(v) && this._dom(id) !== 'binary_sensor') return { val: this._fmt(v, 0), unit: this._unit(id, ''), low: v <= Number(this._c.filter_alert) };
      const low = ['binary_sensor', 'input_boolean', 'switch'].includes(this._dom(id)) ? s.state === 'on' : /replac|chang|dirty|clog|full|remplac|wechsel|wymian|warn|alarm/.test(norm(s.state)) && !/^(no|not)\b/.test(norm(s.state));
      return { val: this._t(low ? 'filter_bad' : 'filter_ok'), unit: '', low };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="hrtitle"></div><div class="badge" id="hrbadge"></div></div>
        ${SVG(esc(c.name || this._t('name')))}
        <div class="alert" id="hralert"></div>
        <div class="ctl" id="hrctl"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      if (window.applianceLgArt) window.applianceLgArt(this, 'heat_recovery', this._c, root.querySelector('svg')); // LG: drawing in the file of the LG models
      window.applianceBindIllus(this, root.querySelector('svg'), () => window.applianceMore(this, c.entity || c.entity_supply_temp || c.entity_power));
      // pastille de température : ouvre son capteur, pas l'action du dessin
      root.querySelectorAll('.chip').forEach((el) => {
        el.addEventListener('pointerdown', (e) => e.stopPropagation());
        el.addEventListener('click', (e) => { e.stopPropagation(); window.applianceMore(this, c[`entity_${el.dataset.c}_temp`]); });
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => window.applianceMore(this, c[`entity_${el.dataset.k}`] || c.entity_supply_temp)));
      const ctl = root.getElementById('hrctl');
      ctl.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b || b.disabled) return;
        if (b.dataset.t) window.applianceToggle(this._hass, b.dataset.t);
        else this._hass.callService('fan', 'set_percentage', { entity_id: c.entity, percentage: Number(b.dataset.p) });
      });
      ctl.addEventListener('change', (e) => {
        const p = this._picks()[e.target.dataset.i]; if (p) this._hass.callService(p.dom, p.srv, { entity_id: p.id, [p.key]: e.target.value });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._sig = null; this._built = true;
    }

    // listes de modes : préréglages et vitesses de l'entité principale, puis entity_mode
    _picks() {
      const c = this._c, out = [];
      [c.entity, c.entity_mode].forEach((id, i) => {
        const s = this._st(id), a = (s && s.attributes) || {}, d = this._dom(id); if (!s || (i && id === c.entity)) return;
        const add = (srv, key, opts, val, icon, attr) => { if (Array.isArray(opts) && opts.length) out.push({ id, dom: d, srv, key, opts: opts.map(String), val: String(val ?? ''), icon, attr, off: s.state === 'unavailable' }); };
        if (d === 'select' || d === 'input_select') add('select_option', 'option', a.options, s.state, 'mdi:tune-variant');
        if (d === 'climate') add('set_fan_mode', 'fan_mode', a.fan_modes, a.fan_mode, 'mdi:fan', 'fan_mode');
        if (d === 'climate' || d === 'fan') add('set_preset_mode', 'preset_mode', a.preset_modes, a.preset_mode, 'mdi:tune-variant', 'preset_mode');
      });
      return out;
    }
    _optName(p, o) {
      const s = this._st(p.id), h = this._hass;
      try { const x = p.attr ? h.formatEntityAttributeValue && h.formatEntityAttributeValue(s, p.attr, o) : h.formatEntityState && h.formatEntityState(s, o); return x || o; } catch (e) { return o; }
    }
    // Commandes : redessinées seulement si leur contenu change, pour ne pas fermer une liste ouverte
    _controls() {
      const c = this._c, box = this._root.getElementById('hrctl'), s = this._st(c.entity), a = (s && s.attributes) || {};
      const btn = (id, icon, label, on) => `<button type="button" data-t="${esc(id)}" class="${on ? 'on' : ''}" title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${!!on}"${this._st(id).state === 'unavailable' ? ' disabled' : ''}><ha-icon icon="${icon}"></ha-icon></button>`;
      let html = '';
      if (c.show_controls !== false) {
        if (s && TOGGLE.includes(this._dom(c.entity))) html += btn(c.entity, 'mdi:power', this._t('on_off'), !OFF_RE.test(norm(s.state)) && !BAD_RE.test(String(s.state)));
        // vitesses d'une entité fan : autant de boutons que de vitesses réelles, 4 au plus
        if (s && this._dom(c.entity) === 'fan' && a.percentage !== undefined && (Number(a.supported_features ?? 1) & 1)) {
          const n = Math.round(100 / (Number(a.percentage_step) || 25)), k = n >= 2 && n <= 4 ? n : 4, cur = s.state === 'off' ? 0 : Number(a.percentage) || 0;
          for (let i = 1; i <= k; i++) { const p = Math.round((i * 100) / k), lb = `${this._t('speed')} ${i}`; html += `<button type="button" data-p="${p}" class="${cur > ((i - 0.5) * 100) / k && cur <= ((i + 0.5) * 100) / k ? 'on' : ''}" title="${esc(lb)}" aria-label="${esc(lb)}"${s.state === 'unavailable' ? ' disabled' : ''}>${i}</button>`; }
        }
        [['boost', 'mdi:rocket-launch'], ['bypass', 'mdi:valve']].forEach(([k, ic]) => { const id = c[`entity_${k}`]; if (this._st(id) && ['switch', 'input_boolean', 'button', 'input_button'].includes(this._dom(id))) html += btn(id, ic, this._l(k), this._on(id)); });
        this._picks().forEach((p, i) => { html += `<label class="pick"><ha-icon icon="${p.icon}"></ha-icon><select data-i="${i}" aria-label="${esc(this._t('mode'))}"${p.off ? ' disabled' : ''}>${p.opts.includes(p.val) ? '' : '<option value="" selected disabled>--</option>'}${p.opts.map((o) => `<option value="${esc(o)}"${o === p.val ? ' selected' : ''}>${esc(this._optName(p, o))}</option>`).join('')}</select></label>`; });
      }
      if (html !== this._sig) { this._sig = html; box.innerHTML = html; }
      box.classList.toggle('hide', !html);
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, m = this._compute(), fl = this._filter(), no = m.st === 'unavailable';
      const fs = this._st(c.entity_fault), fault = !!fs && !BAD_RE.test(String(fs.state)) && !/^(0|ok|off|no|none|normal|no[ _]?(error|fault|alarm)s?|aucune?|brak)$/.test(norm(fs.state));
      card.className = `${no ? 'unavailable' : `s-${m.st}`}${m.on ? ' act' : ''}${m.bypass ? ' byopen' : ''}${c.entity_bypass || m.bypass ? ' hasbyp' : ''}${m.on && !(m.sup > 0) ? ' nosup' : ''}${m.on && !(m.ext > 0) ? ' noext' : ''}${fl.low ? ' dirty' : ''}${fault ? ' faulty' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${card.classList.contains('ac-tp') ? ' ac-tp' : ''}`;
      const dur = (x) => `${(3.4 - 2.6 * Math.max(0, Math.min(1, x || 0))).toFixed(2)}s`;
      card.style.setProperty('--hr-s', dur(m.sup)); card.style.setProperty('--hr-e', dur(m.ext));
      r.getElementById('hrtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('hrbadge'); badge.textContent = this._t(m.st); badge.style.display = c.show_status === false ? 'none' : '';
      if (this._lgOwn) this._lgOwn({ hass: this._hass, c, badge, m });
      const al = [fault && (this._dom(c.entity_fault) === 'binary_sensor' ? this._t('fault') : `${this._t('fault')} : ${this._txt(c.entity_fault)}`), fl.low && this._t('filter_low')].filter(Boolean), ab = r.getElementById('hralert');
      ab.textContent = al.join(' · '); ab.classList.toggle('on', al.length > 0 && !no);

      AIR.forEach((k) => {
        const g = r.querySelector(`[data-c="${k}"]`), t = g.querySelector('text'), v = m.temps[k];
        g.classList.toggle('hide', !c[`entity_${k}_temp`]); t.textContent = isNaN(v) ? '--' : `${this._fmt(v, 1)}°`;
        const lb = r.querySelector(`[data-l="${k}"]`); lb.textContent = c.show_labels === false ? '' : this._l(k); g.setAttribute('aria-label', `${this._l(k)} ${t.textContent}`);
      });
      const showEff = m.hasEff && c.show_efficiency !== false;
      r.getElementById('hreff').textContent = showEff && !isNaN(m.eff) ? `${this._fmt(m.eff, 0)} %` : '';
      this._controls();

      const fanV = (k) => { const id = c[`entity_${k}`]; if (this._dom(id) === 'fan') return [id, this._fmt(this._speed(id) * 100, 0), '%']; return [id, this._fmt(this._num(id), 0), this._unit(id, '')]; };
      const V = {
        efficiency: [m.hasEff, this._fmt(m.eff, 0), '%'], supply_fan: fanV('supply_fan'), extract_fan: fanV('extract_fan'),
        humidity: [c.entity_humidity, this._fmt(this._num(c.entity_humidity), 0), '%'], co2: [c.entity_co2, this._fmt(this._num(c.entity_co2), 0), this._unit(c.entity_co2, 'ppm')],
        filter: [c.entity_filter, fl.val, fl.unit, fl.low],
        power: [c.entity_power, this._fmt(this._num(c.entity_power), 0), this._unit(c.entity_power, 'W')], energy: [c.entity_energy, this._fmt(this._num(c.entity_energy), 2), this._unit(c.entity_energy, 'kWh')],
      };
      TILES.forEach(([k]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [has, val, unit, bad] = V[k];
        el.classList.toggle('hide', !has || c[`show_${k}`] === false); el.classList.toggle('bad', !!bad);
        // débit ou vitesse : nom court du flux d'air (« Air soufflé »), l'icône montre le ventilateur
        const own = c.labels && c.labels[k]; el.querySelector('.lbl').textContent = own ? String(own) : this._l({ supply_fan: 'supply', extract_fan: 'extract' }[k] || k);
        const small = document.createElement('small'); small.textContent = unit ?? ''; el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceHeatRecoveryCard);

  /* ---- éditeur visuel ---- */
  class ApplianceHeatRecoveryCardEditor extends HTMLElement {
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
      const num = (name, min, max, unit) => ({ name, selector: { number: { min, max, step: 1, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const ONOFF = ['binary_sensor', 'switch', 'input_boolean', 'sensor'];
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        ...(window.applianceLgForm ? window.applianceLgForm('heat_recovery') : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', ['fan', 'climate', 'switch', 'input_boolean', 'select', 'input_select', 'sensor', 'binary_sensor']), ent('entity_mode', ['select', 'input_select', 'fan', 'climate']),
        { type: 'grid', name: '', schema: AIR.map((k) => ent(`entity_${k}_temp`, 'sensor')) },
        { type: 'grid', name: '', schema: [ent('entity_supply_fan', ['sensor', 'number', 'fan']), ent('entity_extract_fan', ['sensor', 'number', 'fan'])] }, num('fan_max', 1, 100000),
        ent('entity_efficiency', 'sensor'), ent('entity_bypass', [...ONOFF, 'cover', 'valve', 'button']), ent('entity_boost', [...ONOFF, 'button']), ent('entity_defrost', ONOFF),
        ent('entity_humidity', 'sensor'), ent('entity_co2', 'sensor'), ent('entity_filter', ['sensor', 'binary_sensor']), num('filter_alert', 0, 1000), ent('entity_fault', ['binary_sensor', 'sensor']),
        ent('entity_power', 'sensor'), num('threshold', 0, 500, 'W'), ent('entity_energy', 'sensor'),
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_controls'), bool('show_labels'), ...TILES.map(([k]) => bool(`show_${k}`)), bool('animations')] },
      ];
      // libellés propres à la carte, sinon ceux de l'éditeur commun
      const L = T[window.applianceLang(T, this._c, this._hass)] || T.en, t = (k) => L[k] ?? T.en[k];
      const OWN = { entity: 'f_entity', fan_max: 'f_fan_max', filter_alert: 'f_filter_alert', show_labels: 'f_labels', entity_mode: 'mode', entity_boost: 'boost', entity_bypass: 'bypass', entity_defrost: 'defrost', entity_fault: 'fault' };
      TILES.forEach(([k]) => { OWN[`entity_${k}`] = k; });
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => {
        const a = AIR.find((k) => s.name === `entity_${k}_temp`), x = TILES.find(([k]) => s.name === `show_${k}`);
        return a ? t('f_temp').replace('{v}', t(a)) : x ? t('f_show').replace('{v}', t(x[0])) : OWN[s.name] ? t(OWN[s.name]) : window.applianceEditorLabel(s.name, this._hass);
      };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceHeatRecoveryCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'VMC double flux animée : quatre flux d\'air, échangeur, bypass, rendement, filtre (heat recovery ventilation, HRV / MVHR).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heat-recovery.md',
  });
})();
