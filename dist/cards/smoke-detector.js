(()=>{
 const {collect, register} = window.applianceModelFamilies();
 let hiddenCards=[];
/* Carte « Détecteur de fumée » — custom:appliance-smoke-detector-card
 * Détecteur fixé au plafond, deux modèles (option model) : cylinder (cylindre compact, bouton-LED carré, bande grillagée)
 * ou round (rond plat classique). Alarme : la fumée monte, la LED rouge clignote, des ondes sonores partent du détecteur.
 * CO (facultatif, entity_co : binary_sensor ou sensor en ppm) : nappe de gaz et ondes orange. Test : le bouton s'enfonce,
 * ondes bleues. Mode gaz (detector: gas, ou model: gas) : même dessin, textes « Gaz », nuage de gaz, entity_level / entity_valve /
 * entity_siren facultatifs. Pile faible / défaut : LED orange et pictogramme. Boutons « Tester » et « Couper l'alarme » facultatifs.
 */
(() => {
  const TAG = 'appliance-smoke-detector-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Smoke detector","ok":"OK","alarm":"Smoke!","co":"Carbon monoxide","test":"Test","fault":"Fault","low_battery":"Low battery","unavailable":"Unavailable","offline":"Offline","offline_for":"Offline for {t}","alarm_at":"Smoke detected at {t}","co_ppm":"Carbon monoxide: {n} ppm, ventilate!","co_detected":"Carbon monoxide detected, ventilate!","co_detected_short":"Detected","fault_detail":"The detector reports a fault","mild":"Pre-alarm","mild_detail":"Gas concentration rising, ventilate!","mild_ppm":"Gas: {n} ppm, ventilate!","warmup":"Warming up","warmup_detail":"Sensor warming up, readings not valid yet","test_button":"Test","silence":"Silence alarm","since":"Last change","alarm_tile":"Alarm","co_level":"CO","battery":"Battery","temperature":"Temperature","low":"Low","model_cylinder":"Compact cylinder","model_round":"Round","model_plug":"Wall plug (Shelly Gas)","gas_name":"Gas detector","gas_alarm":"Gas!","gas_alarm_at":"Gas detected at {t}","level":"Gas level","open_valve":"Open valve","close_valve":"Close valve"},"cs":{"name":"Hlásič kouře","ok":"OK","alarm":"Kouř!","co":"Oxid uhelnatý","test":"Test","fault":"Porucha","low_battery":"Slabá baterie","unavailable":"Nedostupné","offline":"Offline","offline_for":"Offline: {t}","alarm_at":"Kouř zjištěn v {t}","co_ppm":"Oxid uhelnatý: {n} ppm, vyvětrejte!","co_detected":"Zjištěn oxid uhelnatý, vyvětrejte!","co_detected_short":"Zjištěn","fault_detail":"Detektor hlásí poruchu","mild":"Předpoplach","mild_detail":"Koncentrace plynu stoupá, vyvětrejte!","mild_ppm":"Plyn: {n} ppm, vyvětrejte!","warmup":"Zahřívání","warmup_detail":"Senzor se zahřívá, hodnoty zatím neplatné","test_button":"Test","silence":"Ztišit alarm","since":"Poslední změna","alarm_tile":"Alarm","co_level":"CO","battery":"Baterie","temperature":"Teplota","low":"Slabá","model_cylinder":"Kompaktní válec","model_round":"Kulatý","model_plug":"Do zásuvky (Shelly Gas)","gas_name":"Detektor plynu","gas_alarm":"Plyn!","gas_alarm_at":"Plyn zjištěn v {t}","level":"Koncentrace plynu","open_valve":"Otevřít ventil","close_valve":"Zavřít ventil"},"da":{"name":"Røgalarm","ok":"OK","alarm":"Røg!","co":"Kulilte","test":"Test","fault":"Fejl","low_battery":"Lavt batteri","unavailable":"Utilgængelig","offline":"Offline","offline_for":"Offline i {t}","alarm_at":"Røg registreret kl. {t}","co_ppm":"Kulilte: {n} ppm, luft ud!","co_detected":"Kulilte registreret, luft ud!","co_detected_short":"Registreret","fault_detail":"Detektoren melder fejl","mild":"Forvarsel","mild_detail":"Gaskoncentrationen stiger, luft ud!","mild_ppm":"Gas: {n} ppm, luft ud!","warmup":"Opvarmning","warmup_detail":"Sensoren varmer op, målinger endnu ikke gyldige","test_button":"Test","silence":"Slå alarm fra","since":"Seneste ændring","alarm_tile":"Alarm","co_level":"CO","battery":"Batteri","temperature":"Temperatur","low":"Lav","model_cylinder":"Kompakt cylinder","model_round":"Rund","model_plug":"I stikkontakt (Shelly Gas)","gas_name":"Gasalarm","gas_alarm":"Gas!","gas_alarm_at":"Gas registreret kl. {t}","level":"Gasniveau","open_valve":"Åbn ventil","close_valve":"Luk ventil"},"de":{"name":"Rauchmelder","ok":"OK","alarm":"Rauch!","co":"Kohlenmonoxid","test":"Test","fault":"Störung","low_battery":"Batterie schwach","unavailable":"Nicht verfügbar","offline":"Offline","offline_for":"{t} offline","alarm_at":"Rauch erkannt um {t}","co_ppm":"Kohlenmonoxid: {n} ppm, lüften!","co_detected":"Kohlenmonoxid erkannt, lüften!","co_detected_short":"Erkannt","fault_detail":"Der Melder meldet eine Störung","mild":"Voralarm","mild_detail":"Gaskonzentration steigt, lüften!","mild_ppm":"Gas: {n} ppm, lüften!","warmup":"Aufwärmen","warmup_detail":"Sensor wärmt auf, Messwerte noch ungültig","test_button":"Testen","silence":"Alarm stumm","since":"Letzte Änderung","alarm_tile":"Alarm","co_level":"CO","battery":"Batterie","temperature":"Temperatur","low":"Schwach","model_cylinder":"Kompakter Zylinder","model_round":"Rund","model_plug":"Steckdose (Shelly Gas)","gas_name":"Gasmelder","gas_alarm":"Gas!","gas_alarm_at":"Gas erkannt um {t}","level":"Gaskonzentration","open_valve":"Ventil öffnen","close_valve":"Ventil schließen"},"es":{"name":"Detector de humo","ok":"OK","alarm":"¡Humo!","co":"Monóxido de carbono","test":"Prueba","fault":"Avería","low_battery":"Batería baja","unavailable":"No disponible","offline":"Sin conexión","offline_for":"Sin conexión desde hace {t}","alarm_at":"Humo detectado a las {t}","co_ppm":"Monóxido de carbono: {n} ppm, ¡ventila!","co_detected":"Monóxido de carbono detectado, ¡ventila!","co_detected_short":"Detectado","fault_detail":"El detector informa de una avería","mild":"Prealarma","mild_detail":"La concentración de gas sube, ¡ventila!","mild_ppm":"Gas: {n} ppm, ¡ventila!","warmup":"Calentando","warmup_detail":"Sensor calentando, lecturas aún no válidas","test_button":"Prueba","silence":"Silenciar alarma","since":"Último cambio","alarm_tile":"Alarma","co_level":"CO","battery":"Batería","temperature":"Temperatura","low":"Baja","model_cylinder":"Cilindro compacto","model_round":"Redondo","model_plug":"En enchufe (Shelly Gas)","gas_name":"Detector de gas","gas_alarm":"¡Gas!","gas_alarm_at":"Gas detectado a las {t}","level":"Nivel de gas","open_valve":"Abrir válvula","close_valve":"Cerrar válvula"},"fr":{"name":"Détecteur de fumée","ok":"OK","alarm":"Fumée !","co":"Monoxyde de carbone","test":"Test","fault":"Défaut","low_battery":"Pile faible","unavailable":"Indisponible","offline":"Hors ligne","offline_for":"Hors ligne depuis {t}","alarm_at":"Fumée détectée à {t}","co_ppm":"Monoxyde de carbone : {n} ppm, aérez !","co_detected":"Monoxyde de carbone détecté, aérez !","co_detected_short":"Détecté","fault_detail":"Le détecteur signale un défaut","mild":"Pré-alarme","mild_detail":"Concentration de gaz en hausse, aérez !","mild_ppm":"Gaz : {n} ppm, aérez !","warmup":"Préchauffage","warmup_detail":"Capteur en préchauffage, mesures pas encore fiables","test_button":"Tester","silence":"Couper l'alarme","since":"Dernier changement","alarm_tile":"Alarme","co_level":"CO","battery":"Batterie","temperature":"Température","low":"Faible","model_cylinder":"Cylindre compact","model_round":"Rond","model_plug":"Sur prise (Shelly Gas)","gas_name":"Détecteur de gaz","gas_alarm":"Gaz !","gas_alarm_at":"Gaz détecté à {t}","level":"Niveau de gaz","open_valve":"Ouvrir la vanne","close_valve":"Fermer la vanne"},"hu":{"name":"Füstérzékelő","ok":"OK","alarm":"Füst!","co":"Szén-monoxid","test":"Teszt","fault":"Hiba","low_battery":"Alacsony akkuszint","unavailable":"Nem elérhető","offline":"Offline","offline_for":"Offline: {t}","alarm_at":"Füst észlelve: {t}","co_ppm":"Szén-monoxid: {n} ppm, szellőztess!","co_detected":"Szén-monoxid észlelve, szellőztess!","co_detected_short":"Észlelve","fault_detail":"Az érzékelő hibát jelez","mild":"Előriasztás","mild_detail":"Nő a gázkoncentráció, szellőztess!","mild_ppm":"Gáz: {n} ppm, szellőztess!","warmup":"Bemelegedés","warmup_detail":"Az érzékelő bemelegszik, a mért értékek még nem érvényesek","test_button":"Teszt","silence":"Riasztás némítása","since":"Utolsó változás","alarm_tile":"Riasztás","co_level":"CO","battery":"Akkumulátor","temperature":"Hőmérséklet","low":"Alacsony","model_cylinder":"Kompakt henger","model_round":"Kerek","model_plug":"Konnektorba (Shelly Gas)","gas_name":"Gázérzékelő","gas_alarm":"Gáz!","gas_alarm_at":"Gáz észlelve: {t}","level":"Gázszint","open_valve":"Szelep nyitása","close_valve":"Szelep zárása"},"it":{"name":"Rilevatore di fumo","ok":"OK","alarm":"Fumo!","co":"Monossido di carbonio","test":"Test","fault":"Guasto","low_battery":"Batteria scarica","unavailable":"Non disponibile","offline":"Offline","offline_for":"Offline da {t}","alarm_at":"Fumo rilevato alle {t}","co_ppm":"Monossido di carbonio: {n} ppm, arieggiare!","co_detected":"Monossido di carbonio rilevato, arieggiare!","co_detected_short":"Rilevato","fault_detail":"Il rilevatore segnala un guasto","mild":"Preallarme","mild_detail":"Concentrazione di gas in aumento, arieggia!","mild_ppm":"Gas: {n} ppm, arieggia!","warmup":"Riscaldamento","warmup_detail":"Sensore in riscaldamento, letture non ancora valide","test_button":"Prova","silence":"Silenzia allarme","since":"Ultima modifica","alarm_tile":"Allarme","co_level":"CO","battery":"Batteria","temperature":"Temperatura","low":"Scarica","model_cylinder":"Cilindro compatto","model_round":"Rotondo","model_plug":"Su presa (Shelly Gas)","gas_name":"Rilevatore di gas","gas_alarm":"Gas!","gas_alarm_at":"Gas rilevato alle {t}","level":"Livello di gas","open_valve":"Apri valvola","close_valve":"Chiudi valvola"},"nb":{"name":"Røykvarsler","ok":"OK","alarm":"Røyk!","co":"Karbonmonoksid","test":"Test","fault":"Feil","low_battery":"Lavt batteri","unavailable":"Utilgjengelig","offline":"Frakoblet","offline_for":"Frakoblet i {t}","alarm_at":"Røyk oppdaget kl. {t}","co_ppm":"Karbonmonoksid: {n} ppm, luft ut!","co_detected":"Karbonmonoksid oppdaget, luft ut!","co_detected_short":"Oppdaget","fault_detail":"Varsleren melder feil","mild":"Forvarsel","mild_detail":"Gasskonsentrasjonen stiger, luft ut!","mild_ppm":"Gass: {n} ppm, luft ut!","warmup":"Oppvarming","warmup_detail":"Sensoren varmes opp, målinger ikke gyldige ennå","test_button":"Test","silence":"Demp alarmen","since":"Siste endring","alarm_tile":"Alarm","co_level":"CO","battery":"Batteri","temperature":"Temperatur","low":"Lavt","model_cylinder":"Kompakt sylinder","model_round":"Rund","model_plug":"I stikkontakt (Shelly Gas)","gas_name":"Gassdetektor","gas_alarm":"Gass!","gas_alarm_at":"Gass oppdaget kl. {t}","level":"Gassnivå","open_valve":"Åpne ventil","close_valve":"Lukk ventil"},"nl":{"name":"Rookmelder","ok":"OK","alarm":"Rook!","co":"Koolmonoxide","test":"Test","fault":"Storing","low_battery":"Batterij bijna leeg","unavailable":"Niet beschikbaar","offline":"Offline","offline_for":"Al {t} offline","alarm_at":"Rook gedetecteerd om {t}","co_ppm":"Koolmonoxide: {n} ppm, ventileer!","co_detected":"Koolmonoxide gedetecteerd, ventileer!","co_detected_short":"Gedetecteerd","fault_detail":"De melder meldt een storing","mild":"Vooralarm","mild_detail":"Gasconcentratie stijgt, ventileer!","mild_ppm":"Gas: {n} ppm, ventileer!","warmup":"Opwarmen","warmup_detail":"Sensor warmt op, metingen nog niet geldig","test_button":"Testen","silence":"Alarm dempen","since":"Laatste wijziging","alarm_tile":"Alarm","co_level":"CO","battery":"Batterij","temperature":"Temperatuur","low":"Laag","model_cylinder":"Compacte cilinder","model_round":"Rond","model_plug":"In stopcontact (Shelly Gas)","gas_name":"Gasmelder","gas_alarm":"Gas!","gas_alarm_at":"Gas gedetecteerd om {t}","level":"Gasniveau","open_valve":"Klep openen","close_valve":"Klep sluiten"},"pl":{"name":"Czujnik dymu","ok":"OK","alarm":"Dym!","co":"Tlenek węgla","test":"Test","fault":"Usterka","low_battery":"Niski poziom baterii","unavailable":"Niedostępny","offline":"Offline","offline_for":"Offline: {t}","alarm_at":"Dym wykryty o {t}","co_ppm":"Tlenek węgla: {n} ppm, przewietrz!","co_detected":"Wykryto tlenek węgla, przewietrz!","co_detected_short":"Wykryto","fault_detail":"Czujnik zgłasza usterkę","mild":"Wstępny alarm","mild_detail":"Stężenie gazu rośnie, przewietrz!","mild_ppm":"Gaz: {n} ppm, przewietrz!","warmup":"Nagrzewanie","warmup_detail":"Czujnik się nagrzewa, odczyty jeszcze nieważne","test_button":"Test","silence":"Wycisz alarm","since":"Ostatnia zmiana","alarm_tile":"Alarm","co_level":"CO","battery":"Bateria","temperature":"Temperatura","low":"Niski","model_cylinder":"Kompaktowy walec","model_round":"Okrągły","model_plug":"Do gniazdka (Shelly Gas)","gas_name":"Czujnik gazu","gas_alarm":"Gaz!","gas_alarm_at":"Gaz wykryty o {t}","level":"Poziom gazu","open_valve":"Otwórz zawór","close_valve":"Zamknij zawór"},"pt-BR":{"name":"Detector de fumaça","ok":"OK","alarm":"Fumaça!","co":"Monóxido de carbono","test":"Teste","fault":"Falha","low_battery":"Bateria fraca","unavailable":"Indisponível","offline":"Off-line","offline_for":"Off-line há {t}","alarm_at":"Fumaça detectada às {t}","co_ppm":"Monóxido de carbono: {n} ppm, ventile!","co_detected":"Monóxido de carbono detectado, ventile!","co_detected_short":"Detectado","fault_detail":"O detector indica uma falha","mild":"Pré-alarme","mild_detail":"Concentração de gás subindo, ventile!","mild_ppm":"Gás: {n} ppm, ventile!","warmup":"Aquecendo","warmup_detail":"Sensor aquecendo, leituras ainda não válidas","test_button":"Teste","silence":"Silenciar alarme","since":"Última alteração","alarm_tile":"Alarme","co_level":"CO","battery":"Bateria","temperature":"Temperatura","low":"Baixo","model_cylinder":"Cilindro compacto","model_round":"Redondo","model_plug":"Na tomada (Shelly Gas)","gas_name":"Detector de gás","gas_alarm":"Gás!","gas_alarm_at":"Gás detectado às {t}","level":"Nível de gás","open_valve":"Abrir válvula","close_valve":"Fechar válvula"},"pt-PT":{"name":"Detetor de fumo","ok":"OK","alarm":"Fumo!","co":"Monóxido de carbono","test":"Teste","fault":"Avaria","low_battery":"Bateria fraca","unavailable":"Indisponível","offline":"Offline","offline_for":"Offline há {t}","alarm_at":"Fumo detetado às {t}","co_ppm":"Monóxido de carbono: {n} ppm, ventile!","co_detected":"Monóxido de carbono detetado, ventile!","co_detected_short":"Detetado","fault_detail":"O detetor indica uma avaria","mild":"Pré-alarme","mild_detail":"Concentração de gás a subir, areje!","mild_ppm":"Gás: {n} ppm, areje!","warmup":"A aquecer","warmup_detail":"Sensor a aquecer, leituras ainda não válidas","test_button":"Teste","silence":"Silenciar alarme","since":"Última alteração","alarm_tile":"Alarme","co_level":"CO","battery":"Bateria","temperature":"Temperatura","low":"Baixo","model_cylinder":"Cilindro compacto","model_round":"Redondo","model_plug":"Na tomada (Shelly Gas)","gas_name":"Detetor de gás","gas_alarm":"Gás!","gas_alarm_at":"Gás detetado às {t}","level":"Nível de gás","open_valve":"Abrir válvula","close_valve":"Fechar válvula"},"ro":{"name":"Detector de fum","ok":"OK","alarm":"Fum!","co":"Monoxid de carbon","test":"Test","fault":"Defect","low_battery":"Baterie slabă","unavailable":"Indisponibil","offline":"Offline","offline_for":"Offline de {t}","alarm_at":"Fum detectat la {t}","co_ppm":"Monoxid de carbon: {n} ppm, aerisiți!","co_detected":"Monoxid de carbon detectat, aerisiți!","co_detected_short":"Detectat","fault_detail":"Detectorul semnalează un defect","mild":"Prealarmă","mild_detail":"Concentrația de gaz crește, aerisește!","mild_ppm":"Gaz: {n} ppm, aerisește!","warmup":"Încălzire","warmup_detail":"Senzorul se încălzește, citiri încă nevalide","test_button":"Testează","silence":"Oprește alarma","since":"Ultima modificare","alarm_tile":"Alarmă","co_level":"CO","battery":"Baterie","temperature":"Temperatură","low":"Slabă","model_cylinder":"Cilindru compact","model_round":"Rotund","model_plug":"În priză (Shelly Gas)","gas_name":"Detector de gaz","gas_alarm":"Gaz!","gas_alarm_at":"Gaz detectat la {t}","level":"Nivel de gaz","open_valve":"Deschide robinetul","close_valve":"Închide robinetul"},"ru":{"name":"Датчик дыма","ok":"Норма","alarm":"Дым!","co":"Угарный газ","test":"Тест","fault":"Неисправность","low_battery":"Батарея разряжена","unavailable":"Недоступно","offline":"Нет связи","offline_for":"Нет связи: {t}","alarm_at":"Дым обнаружен в {t}","co_ppm":"Угарный газ: {n} ppm, проветрите!","co_detected":"Обнаружен угарный газ, проветрите!","co_detected_short":"Обнаружен","fault_detail":"Датчик сообщает о неисправности","mild":"Предтревога","mild_detail":"Концентрация газа растёт, проветрите!","mild_ppm":"Газ: {n} ppm, проветрите!","warmup":"Прогрев","warmup_detail":"Датчик прогревается, показания пока недостоверны","test_button":"Тест","silence":"Выключить сигнал","since":"Последнее изменение","alarm_tile":"Тревога","co_level":"CO","battery":"Батарея","temperature":"Температура","low":"Низкий","model_cylinder":"Компактный цилиндр","model_round":"Круглый","model_plug":"В розетку (Shelly Gas)","gas_name":"Датчик газа","gas_alarm":"Газ!","gas_alarm_at":"Газ обнаружен в {t}","level":"Уровень газа","open_valve":"Открыть клапан","close_valve":"Закрыть клапан"},"sr":{"name":"Детектор дима","ok":"OK","alarm":"Дим!","co":"Угљен-моноксид","test":"Тест","fault":"Квар","low_battery":"Слаба батерија","unavailable":"Недоступно","offline":"Ван мреже","offline_for":"Ван мреже већ {t}","alarm_at":"Дим откривен у {t}","co_ppm":"Угљен-моноксид: {n} ppm, проветрите!","co_detected":"Откривен угљен-моноксид, проветрите!","co_detected_short":"Откривено","fault_detail":"Детектор пријављује квар","mild":"Предаларм","mild_detail":"Концентрација гаса расте, проветрите!","mild_ppm":"Гас: {n} ppm, проветрите!","warmup":"Загревање","warmup_detail":"Сензор се загрева, очитавања још нису важећа","test_button":"Тест","silence":"Утишај аларм","since":"Последња промена","alarm_tile":"Аларм","co_level":"CO","battery":"Батерија","temperature":"Температура","low":"Слабо","model_cylinder":"Компактни цилиндар","model_round":"Округло","model_plug":"Зидна утичница (Shelly Gas)","gas_name":"Детектор гаса","gas_alarm":"Гас!","gas_alarm_at":"Гас откривен у {t}","level":"Ниво гаса","open_valve":"Отвори вентил","close_valve":"Затвори вентил"},"sr-Latn":{"name":"Detektor dima","ok":"OK","alarm":"Dim!","co":"Ugljen-monoksid","test":"Test","fault":"Kvar","low_battery":"Slaba baterija","unavailable":"Nedostupno","offline":"Van mreže","offline_for":"Van mreže već {t}","alarm_at":"Dim otkriven u {t}","co_ppm":"Ugljen-monoksid: {n} ppm, provetrite!","co_detected":"Otkriven ugljen-monoksid, provetrite!","co_detected_short":"Otkriveno","fault_detail":"Detektor prijavljuje kvar","mild":"Predalarm","mild_detail":"Koncentracija gasa raste, provetrite!","mild_ppm":"Gas: {n} ppm, provetrite!","warmup":"Zagrevanje","warmup_detail":"Senzor se zagreva, očitavanja još nisu važeća","test_button":"Test","silence":"Utišaj alarm","since":"Poslednja promena","alarm_tile":"Alarm","co_level":"CO","battery":"Baterija","temperature":"Temperatura","low":"Slabo","model_cylinder":"Kompaktni cilindar","model_round":"Okruglo","model_plug":"Zidna utičnica (Shelly Gas)","gas_name":"Detektor gasa","gas_alarm":"Gas!","gas_alarm_at":"Gas otkriven u {t}","level":"Nivo gasa","open_valve":"Otvori ventil","close_valve":"Zatvori ventil"},"sv":{"name":"Rökdetektor","ok":"OK","alarm":"Rök!","co":"Kolmonoxid","test":"Test","fault":"Fel","low_battery":"Lågt batteri","unavailable":"Otillgänglig","offline":"Offline","offline_for":"Offline i {t}","alarm_at":"Rök upptäckt kl. {t}","co_ppm":"Kolmonoxid: {n} ppm, vädra!","co_detected":"Kolmonoxid upptäckt, vädra!","co_detected_short":"Upptäckt","fault_detail":"Detektorn rapporterar ett fel","mild":"Förlarm","mild_detail":"Gaskoncentrationen stiger, vädra!","mild_ppm":"Gas: {n} ppm, vädra!","warmup":"Uppvärmning","warmup_detail":"Sensorn värms upp, mätvärden ännu inte giltiga","test_button":"Test","silence":"Tysta larmet","since":"Senaste ändring","alarm_tile":"Larm","co_level":"CO","battery":"Batteri","temperature":"Temperatur","low":"Låg","model_cylinder":"Kompakt cylinder","model_round":"Rund","model_plug":"I uttag (Shelly Gas)","gas_name":"Gasdetektor","gas_alarm":"Gas!","gas_alarm_at":"Gas upptäckt kl. {t}","level":"Gasnivå","open_valve":"Öppna ventilen","close_valve":"Stäng ventilen"},"tr":{"name":"Duman dedektörü","ok":"Tamam","alarm":"Duman!","co":"Karbonmonoksit","test":"Test","fault":"Arıza","low_battery":"Düşük pil","unavailable":"Kullanılamıyor","offline":"Çevrimdışı","offline_for":"{t} süredir çevrimdışı","alarm_at":"{t} saatinde duman algılandı","co_ppm":"Karbonmonoksit: {n} ppm, havalandırın!","co_detected":"Karbonmonoksit algılandı, havalandırın!","co_detected_short":"Algılandı","fault_detail":"Dedektör bir arıza bildiriyor","mild":"Ön alarm","mild_detail":"Gaz yoğunluğu artıyor, havalandırın!","mild_ppm":"Gaz: {n} ppm, havalandırın!","warmup":"Isınıyor","warmup_detail":"Sensör ısınıyor, ölçümler henüz geçerli değil","test_button":"Test","silence":"Alarmı sustur","since":"Son değişiklik","alarm_tile":"Alarm","co_level":"CO","battery":"Pil","temperature":"Sıcaklık","low":"Düşük","model_cylinder":"Kompakt silindir","model_round":"Yuvarlak","model_plug":"Priz tipi (Shelly Gas)","gas_name":"Gaz dedektörü","gas_alarm":"Gaz!","gas_alarm_at":"{t} saatinde gaz algılandı","level":"Gaz seviyesi","open_valve":"Vanayı aç","close_valve":"Vanayı kapat"},"uk":{"name":"Димовий датчик","ok":"ОК","alarm":"Дим!","co":"Чадний газ","test":"Тест","fault":"Несправність","low_battery":"Низький заряд","unavailable":"Недоступно","offline":"Немає зв’язку","offline_for":"Немає зв’язку: {t}","alarm_at":"Дим виявлено о {t}","co_ppm":"Чадний газ: {n} ppm, провітріть!","co_detected":"Виявлено чадний газ, провітріть!","co_detected_short":"Виявлено","fault_detail":"Датчик повідомляє про несправність","mild":"Попередня тривога","mild_detail":"Концентрація газу зростає, провітріть!","mild_ppm":"Газ: {n} ppm, провітріть!","warmup":"Прогрів","warmup_detail":"Датчик прогрівається, показання ще недостовірні","test_button":"Тест","silence":"Вимкнути сигнал","since":"Остання зміна","alarm_tile":"Тривога","co_level":"CO","battery":"Батарея","temperature":"Температура","low":"Низький","model_cylinder":"Компактний циліндр","model_round":"Круглий","model_plug":"У розетку (Shelly Gas)","gas_name":"Датчик газу","gas_alarm":"Газ!","gas_alarm_at":"Газ виявлено о {t}","level":"Рівень газу","open_valve":"Відкрити кран","close_valve":"Закрити кран"}};

  // états reconnus : on / off des binary_sensor, et textes des capteurs (toutes langues des traductions)
  const ON_RE = /^(on|true|yes|1|detected|alarm|alarming|triggered|fire|smoke|emergency|active|gas|leak)$/i;
  const OFF_RE = /^(off|false|no|0|clear|idle|ok|normal|none|safe|not_detected|no_smoke|inactive|standby)$/i;
  const SMOKE_WORDS = ['smoke', 'alarm', 'fire', 'fumée', 'fumee', 'feu', 'rauch', 'feuer', 'fumo', 'incendio', 'røyk', 'brann', 'rook', 'brand', 'fum', 'incendiu', 'дым', 'пожар', 'dim', 'požar', 'дим', 'gas', 'gaz', 'methane', 'méthane', 'metan', 'lpg'];

  // card-helpers périmé (cache du navigateur) : la carte s'affiche sans le bandeau « hors ligne » au lieu de planter (#990)
  const isOffline = (hass, id) => !!window.applianceIsOffline && window.applianceIsOffline(hass, id);

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--sd-ok:var(--appliance-ok-color,#43a047);--sd-alert:var(--appliance-alert-color,#db4437);
  --sd-warn:var(--appliance-warn-color,#ffa000);--sd-cold:var(--appliance-cold-color,#2b9af9);transition:box-shadow .5s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok .badge{background:color-mix(in srgb,var(--sd-ok) 20%,transparent);color:var(--sd-ok)}
.alarm .badge{background:color-mix(in srgb,var(--sd-alert) 22%,transparent);color:var(--sd-alert)}
.co .badge,.mild .badge,.low_battery .badge,.fault .badge{background:color-mix(in srgb,var(--sd-warn) 22%,transparent);color:var(--sd-warn)}
.test .badge,.warmup .badge{background:color-mix(in srgb,var(--sd-cold) 22%,transparent);color:var(--sd-cold)}
ha-card.alarm{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-alert) 30%,transparent)}
ha-card.co,ha-card.mild{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-warn) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-warn) 25%,transparent)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--sd-alert);font-weight:500;text-align:center}
.alert.on{display:block}.co .alert,.mild .alert,.fault .alert{color:var(--sd-warn)}.warmup .alert{color:var(--sd-cold)}
svg{display:block;width:100%;max-width:calc(200px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{display:flex;align-items:center;gap:4px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.red{background:color-mix(in srgb,var(--sd-alert) 25%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--sd-alert)}.tile.warn .v{color:var(--sd-warn)}
/* ---- illustration ---- */
.sd-led{fill:#2e7d32}
.ok .sd-led{animation:sdbeat 6s infinite}
.alarm .sd-led,.co .sd-led,.test .sd-led{fill:#ff1744;animation:sdfast .5s infinite}
.low_battery .sd-led,.fault .sd-led{fill:#ffa000;animation:sdbeat 3s infinite}
.mild .sd-led{fill:#ffa000;animation:sdfast .8s infinite}.warmup .sd-led{fill:#29b6f6;animation:sdfast 1.6s infinite}
.mild .sd-wave{animation:sdwave 1.8s ease-out infinite;stroke:var(--sd-warn)}.mild .sd-gas{animation:sdgas 3s ease-in-out infinite}
.unavailable .sd-led{fill:#444}
.sd-glow{opacity:0}.alarm .sd-glow,.co .sd-glow,.test .sd-glow{opacity:1;animation:sdfast .5s infinite}
.sd-wave{fill:none;stroke:#ff5252;stroke-width:2.5;opacity:0;transform-box:view-box;transform-origin:100px 54px}
.alarm .sd-wave,.test .sd-wave,.co .sd-wave{animation:sdwave 1.2s ease-out infinite}
.test .sd-wave{stroke:var(--sd-cold)}.co .sd-wave{stroke:var(--sd-warn)}
.sd-wave.w2{animation-delay:.4s}.sd-wave.w3{animation-delay:.8s}
.sd-smoke{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.alarm .sd-smoke{animation:sdsmoke 4s ease-in infinite}
.alarm .sd-smoke.s2{animation-delay:1.3s}.alarm .sd-smoke.s3{animation-delay:2.6s}
.sd-gas{opacity:0}.co .sd-gas{animation:sdgas 3s ease-in-out infinite}
.sd-gc{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.gas .sd-smoke{display:none}
.gas.alarm .sd-gc{animation:sdsmoke 4s ease-in infinite}
.gas.alarm .sd-gc.g2{animation-delay:1.3s}.gas.alarm .sd-gc.g3{animation-delay:2.6s}
.sd-co{opacity:0}.co .sd-co{opacity:1}
.sd-btn{transform-box:fill-box;transform-origin:50% 50%}.test .sd-btn{animation:sdpress 1.2s infinite}
.sd-bat,.sd-fault{opacity:0}.low_battery .sd-bat{opacity:1;animation:sdbeat 2s infinite}.fault .sd-fault{opacity:1}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important}
@keyframes sdbeat{0%,92%,100%{fill-opacity:.25}95%{fill-opacity:1}}
@keyframes sdfast{50%{opacity:.15}}
@keyframes sdwave{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
@keyframes sdsmoke{0%{opacity:0;transform:translate(0,40px) scale(.6)}25%{opacity:.85}100%{opacity:0;transform:translate(0,-8px) scale(1.4)}}
@keyframes sdpress{0%,100%{transform:scale(1)}30%{transform:scale(.85)}}
@keyframes sdgas{0%,100%{opacity:0;transform:translateY(20px)}50%{opacity:.6;transform:translateY(0)}}
` + (window.applianceOfflineCss || '');

  /* éléments communs aux deux modèles : plafond, fumée, gaz, ondes, pictogrammes pile / défaut */
  const DEFS = `<linearGradient id="sdceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"/><stop offset="1" stop-color="#262c38"/></linearGradient>
    <radialGradient id="sdsmk"><stop offset="0" stop-color="#9aa3ad" stop-opacity=".9"/><stop offset="1" stop-color="#9aa3ad" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdgasg"><stop offset="0" stop-color="#ffb74d" stop-opacity=".7"/><stop offset="1" stop-color="#ffb74d" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdglowg"><stop offset="0" stop-color="#ff1744" stop-opacity=".8"/><stop offset="1" stop-color="#ff1744" stop-opacity="0"/></radialGradient>`;
  const BACK = `<rect x="0" y="0" width="200" height="12" fill="url(#sdceil)"/>
    <ellipse class="sd-smoke" cx="72" cy="122" rx="30" ry="14" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdsmk)"/>
    <ellipse class="sd-gc" cx="72" cy="122" rx="30" ry="14" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdgasg)"/>
    <ellipse class="sd-gas" cx="100" cy="120" rx="64" ry="18" fill="url(#sdgasg)"/>
    ${['', ' w2', ' w3'].map((w) => `<path class="sd-wave${w}" d="M54 70 Q44 54 54 38 M146 70 Q156 54 146 38"/>`).join('')}`;
  const ICONS = `<g class="sd-bat"><rect x="146" y="80" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="168" y="83" width="3" height="6" fill="#ffa000"/><rect x="149" y="83" width="4" height="6" fill="#ffa000"/></g>
    <g class="sd-fault"><path d="M157 76 L171 100 H143 Z" fill="#ffa000"/><path d="M157 84 V92" stroke="#222" stroke-width="2.4"/><circle cx="157" cy="96" r="1.4" fill="#222"/></g>`;

  const MODELS = {
    // cylindre compact : embase évasée, bouton-LED carré, bande grillagée
    cylinder: `<defs>${DEFS}
      <linearGradient id="sdcyl" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".6" stop-color="#f4f6f8"/><stop offset="1" stop-color="#b9c0c8"/></linearGradient>
      <linearGradient id="sdmesh" x1="0" x2="1"><stop offset="0" stop-color="#7d858e"/><stop offset=".35" stop-color="#e3e7eb"/><stop offset=".6" stop-color="#c5cbd1"/><stop offset="1" stop-color="#6f7780"/></linearGradient>
      <pattern id="sdholes" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#000" fill-opacity=".35"/></pattern></defs>
      ${BACK}
      <path d="M58 12 H142 L136 22 H64 Z" fill="url(#sdcyl)"/><path d="M64 22 H136" stroke="#9aa3ad" stroke-width="1"/>
      <rect x="66" y="22" width="68" height="36" fill="url(#sdcyl)"/>
      <rect x="66" y="58" width="68" height="14" fill="url(#sdmesh)"/><rect x="66" y="58" width="68" height="14" fill="url(#sdholes)"/>
      <path d="M66 58 H134 M66 72 H134" stroke="#8a929b" stroke-width=".8"/>
      <rect x="66" y="72" width="68" height="22" fill="url(#sdcyl)"/>
      <ellipse cx="100" cy="94" rx="34" ry="5" fill="#dfe4e9" stroke="#b5bdc6" stroke-width=".8"/><ellipse cx="100" cy="94.5" rx="9" ry="2" fill="#c7ced6"/>
      <text class="sd-co" x="100" y="86" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="38" r="16" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="94" y="32" width="12" height="12" rx="3" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <rect class="sd-led" x="96" y="34" width="8" height="8" rx="2"/>
      ${ICONS}`,
    // rond plat classique : socle, corps à fentes, bouton test et LED dessous
    round: `<defs>${DEFS}
      <linearGradient id="sdbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient></defs>
      ${BACK}
      <rect x="56" y="12" width="88" height="8" rx="2" fill="#e6eaef"/>
      <path d="M48 20 H152 Q152 50 140 56 H60 Q48 50 48 20 Z" fill="url(#sdbody)"/>
      <g stroke="#aab2bc" stroke-width="2.4" stroke-linecap="round"><path d="M58 30 V44 M68 30 V46 M78 30 V47 M122 30 V47 M132 30 V46 M142 30 V44"/></g>
      <text class="sd-co" x="100" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <ellipse cx="100" cy="56" rx="40" ry="7" fill="#e9edf2" stroke="#c4cbd3"/>
      <circle class="sd-glow" cx="124" cy="55" r="12" fill="url(#sdglowg)"/>
      <ellipse class="sd-btn" cx="100" cy="56" rx="13" ry="3.6" fill="#d7dde4" stroke="#b5bdc6"/>
      <circle class="sd-led" cx="124" cy="55" r="2.8"/>
      ${ICONS}`,
  };
  // détecteur de gaz sur prise murale (type Shelly Gas, #1036) : plaque de prise, boîtier blanc, capteur rond grillagé,
  // LED et bouton de test en bas ; le gaz (plus lourd que l'air pour le propane) s'accumule en bas
  MODELS.plug = `<defs>${DEFS}
      <linearGradient id="sdplug" x1="0" x2="1"><stop offset="0" stop-color="#d4d9df"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3f5f7"/><stop offset="1" stop-color="#c3c9d0"/></linearGradient>
      <pattern id="sdgrid" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#59616b"/></pattern></defs>
      ${BACK.replace(/<rect x="0" y="0" width="200" height="12"[^>]*\/>/, '')}
      <rect x="64" y="6" width="72" height="72" rx="8" fill="#e8ecf0" stroke="#c9d0d7"/>
      <rect x="69" y="11" width="62" height="62" rx="6" fill="none" stroke="#d3d9df"/>
      <rect x="70" y="16" width="60" height="96" rx="11" fill="url(#sdplug)" stroke="#b9c1c9"/>
      <path d="M74 106 Q100 112 126 106" stroke="#c5ccd3" stroke-width="1" fill="none"/>
      <circle cx="100" cy="50" r="19" fill="#eef1f4" stroke="#c2c9d1"/>
      <circle cx="100" cy="50" r="15" fill="url(#sdgrid)"/>
      <text class="sd-co" x="100" y="80" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="90" r="13" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="91" y="85" width="18" height="10" rx="5" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <circle class="sd-led" cx="100" cy="90" r="2.6"/>
      ${ICONS}`;
  /* Ring Alarm Smoke & CO Listener: under the ceiling, the smoke rises from the floor, carbon monoxide = orange molecules, both can be there together */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const RINGS = {
    // Straight on the face, as you see it when you look up at the ceiling
    ring_smoke_co: { n: 'Alarm Smoke & CO Listener', f: ['white'], cls: 'rkr', draw: (F, S) => `${S.halo(120, 98, 104, 99)}${S.puck(120, 98, 72, F)}<path d="M112.5 169.6H127.5V171.4Q127.5 173 126 173H114Q112.5 173 112.5 171.4Z" fill="${F.b}" stroke="${F.edge}" stroke-width=".6"/>
      <g class="rk-snd">${[82, 90].map((r) => { const x = r * .866, y = r * .5; return `<path d="M${120 - x} ${98 - y}A${r} ${r} 0 0 0 ${120 - x} ${98 + y}M${120 + x} ${98 - y}A${r} ${r} 0 0 1 ${120 + x} ${98 + y}"/>`; }).join('')}</g>
      <filter id="rksmo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter><g class="rk-smk" filter="url(#rksmo)">${[[50, 168, 17], [84, 178, 16], [120, 184, 16], [156, 177, 17], [190, 166, 15], [44, 34, 12], [192, 32, 12]].map(([x, y, r], i) => `<g class="s${i % 3}"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + r * .9}" cy="${y + 5}" r="${r * .75}"/><circle cx="${x - r * .8}" cy="${y + 3}" r="${r * .7}"/><circle cx="${x + r * .3}" cy="${y - r * .6}" r="${r * .7}"/></g>`).join('')}</g>
      <g class="rk-mol">${[[30, 42], [58, 20], [168, 20], [196, 42], [30, 154], [196, 154]].map(([x, y], i) => `<g class="s${i % 3}"><path d="M${x} ${y - 2}H${x + 13}M${x} ${y + 2}H${x + 13}" stroke="#8d4a00" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="6.6" fill="#454b52" stroke="#ffae42" stroke-width="1.5"/><circle cx="${x + 13}" cy="${y}" r="5.4" fill="#ff8c1a" stroke="#ffd08a" stroke-width="1.1"/></g>`).join('')}</g>` },
  };
  const RING_CSS = RK.css + (RK.note || '') + `svg.rkv{max-width:calc(240px * var(--illus-scale,1))}.rk-lamp,.rk-lg{fill:none;stroke:#5cb8f0;stroke-width:2.5;transition:stroke .3s}.rk-lg{stroke:var(--rk-c);stroke-width:8;opacity:0}.alarm .rk-lg,.co .rk-lg,.test .rk-lg,.fault .rk-lg{opacity:.35;animation:rkpulse .6s infinite}.alarm{--rk-c:var(--sd-alert)}.co,.fault{--rk-c:var(--sd-warn)}.test{--rk-c:var(--sd-cold)}.alarm .rk-lamp,.co .rk-lamp,.test .rk-lamp,.fault .rk-lamp{stroke:var(--rk-c);animation:rkpulse .6s infinite}.unavailable .rk-lamp{stroke:#8a929a}
.alarm .rk-halo,.co .rk-halo{opacity:.9;animation:rkpulse .9s infinite}.rk-snd{fill:none;stroke:var(--rk-c);stroke-width:2.6;stroke-linecap:round;opacity:0}.alarm .rk-snd,.co .rk-snd,.test .rk-snd{opacity:.9;animation:rkpulse .6s infinite}
.rk-smk,.rk-mol{opacity:0;transition:opacity .5s}.rk-smk{fill:#868f97}.alarm .rk-smk{opacity:.8}.withco .rk-mol{opacity:1}.alarm .rk-smk g{animation:rkrise 3.6s ease-in-out infinite alternate}.withco .rk-mol g{animation:rkrise 2.8s ease-in-out infinite alternate}.rkv .s1{animation-delay:-1.2s!important}.rkv .s2{animation-delay:-2.3s!important}@keyframes rkrise{to{transform:translate(5px,-12px)}}`;
  const SVG = (model, label) => `<svg viewBox="25 0 150 140" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}">${MODELS[model] || MODELS.cylinder}</svg>`;

  const TILES = [['since', 'mdi:clock-outline', 'show_since'], ['co_level', 'mdi:molecule-co', 'show_co'], ['battery', 'mdi:battery', 'show_battery'], ['temperature', 'mdi:thermometer', 'show_temperature'], ['level', 'mdi:gauge', 'show_level']];

  class ApplianceSmokeDetectorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery temperature', entity_smoke: 'binary_sensor@smoke!interconnected;binary_sensor@gas;event:alarm;sensor:gas_detected',
        entity_co: 'binary_sensor@carbon_monoxide!interconnected;sensor@carbon_monoxide', entity_test: 'binary_sensor:test_in_progress', entity_level: 'sensor:gas_concentration',
        entity_operation: 'sensor:self_test', entity_fault: 'binary_sensor:hardware_fault',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const smoke = ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'smoke') || ids.find((i) => /(smoke|fumee|fumée|rauch)/i.test(i)) || '';
      const dev = smoke.split('.')[1] || '\u0000';
      // Shelly Gas (#1036) : binary_sensor gas + capteurs du même appareil (concentration ppm, niveau d'alarme, état du capteur, autotest)
      const gas = !smoke && ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'gas');
      if (gas) {
        const pre = gas.split('.')[1].replace(/_gas$/, ''), mine = ids.filter((i) => i.startsWith('sensor.' + pre));
        const opt = (i) => (hass.states[i].attributes || {}).options || [], has = (w) => mine.find((i) => opt(i).includes(w)) || '';
        return {
          entity_smoke: gas, detector: 'gas', model: 'plug',
          entity_level: mine.find((i) => /ppm/i.test((hass.states[i].attributes || {}).unit_of_measurement || '')) || '',
          entity_alarm_state: has('heavy') || mine.find((i) => /alarm/.test(i)) || '',
          entity_operation: has('warmup') || mine.find((i) => /operation|sensor_state/.test(i)) || '',
          entity_test: has('running') || mine.find((i) => /self_test/.test(i)) || '',
        };
      }
      return {
        entity_smoke: smoke,
        entity_battery: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'battery' && i.includes(dev.split('_')[0])) || '',
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'cylinder', co_threshold: 50, battery_low: 20, show_status: true, show_offline_time: true, show_since: true, show_co: true, show_battery: true, show_temperature: true, show_level: true, show_buttons: true, ...c };
      // mode gaz : detector: gas, ou model: gas (alias) ; le dessin reste celui du détecteur de fumée
      if (c.model === 'gas') this._c.model = 'cylinder', this._c.detector = 'gas';
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    // textes : labels (config) > variante gaz (gas_<clé>) > langue > anglais
    _t(k) {
      const L = this._c && this._c.labels;
      if (L && L[k] != null && L[k] !== '') return String(L[k]);
      const tr = T[this._lang()];
      if (this._c && this._c.detector === 'gas') { const g = tr['gas_' + k] ?? T.en['gas_' + k]; if (g != null) return g; }
      return tr[k] ?? T.en[k] ?? k;
    }
    _l(k) { return this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // vrai si l'état annonce une alarme : on / detected / texte « fumée »…
    _on(s, words = []) {
      if (!this._ok(s)) return false;
      const v = String(s.state).trim().toLowerCase();
      if (OFF_RE.test(v) || /^(no|not|pas|kein|nessun|ingen|geen|nu |нет|nema)\b/.test(v)) return false;
      return ON_RE.test(v) || words.some((w) => (w.length > 3 ? v.includes(w) : v === w)); // mots courts : égalité stricte
    }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
    }
    _call(id, pressLike) {
      if (!this._hass || !id) return;
      const dom = id.split('.')[0];
      const off = { switch: 'turn_off', siren: 'turn_off', input_boolean: 'turn_off', light: 'turn_off' };
      const [d, s] = { button: ['button', 'press'], input_button: ['input_button', 'press'], script: ['script', 'turn_on'], automation: ['automation', 'trigger'], scene: ['scene', 'turn_on'] }[dom]
        || (pressLike ? [dom, 'turn_on'] : off[dom] ? [dom, off[dom]] : ['homeassistant', 'turn_off']);
      this._hass.callService(d, s, { entity_id: id });
    }

    _compute() {
      const c = this._c;
      const sS = this._st(c.entity_smoke), coS = this._st(c.entity_co);
      const smoke0 = this._on(sS, SMOKE_WORDS);
      // CO : binary_sensor, ou capteur en ppm comparé à co_threshold
      const coPpm = this._num(coS), coNumeric = !isNaN(coPpm) && !/^binary_sensor\./.test(c.entity_co || '');
      const co = coNumeric ? coPpm >= Number(c.co_threshold) : this._on(coS, ['co', 'carbon', 'monoxy', 'gas', 'gaz']);
      // niveau d'alarme (Shelly Gas : none / mild / heavy / test) et état du capteur (normal / warmup / fault)
      const aS = this._st(c.entity_alarm_state), av = this._ok(aS) ? String(aS.state).trim().toLowerCase() : '';
      const oS = this._st(c.entity_operation), ov = this._ok(oS) ? String(oS.state).trim().toLowerCase() : '';
      const heavy = /^(heavy|high|severe|alarm)$/.test(av), mild = /^(mild|low|light|warning|pre_?alarm)$/.test(av);
      const warmup = /^(warm_?up|warming_?up|init|initiali[sz]ing|preheat(ing)?)$/.test(ov);
      const test = this._on(this._st(c.entity_test), ['test', 'running', 'pending']) || /test/i.test(String(sS && sS.state)) || av === 'test';
      const smoke = smoke0 || heavy;
      const fault = this._on(this._st(c.entity_fault), ['fault', 'error', 'défaut', 'tamper', 'problem']) || /^(fault|error|failure|end_of_life)$/.test(ov);
      // batterie : capteur en %, ou binary_sensor battery (on = faible)
      const bS = this._st(c.entity_battery), bat = this._num(bS);
      const batBinary = !!bS && /^binary_sensor\./.test(c.entity_battery);
      const low = batBinary ? this._on(bS) : !isNaN(bat) && bat < Number(c.battery_low);
      // hors ligne : tous les capteurs (fumée, CO) muets, ou une partie seulement (l'autre ne doit pas faire croire que tout va bien)
      const ids = [c.entity_smoke, c.entity_co].filter(Boolean), dead = !this._ok(sS) && !this._ok(coS);
      const off = dead ? ids : ids.filter((i) => isOffline(this._hass, i)), partial = !dead && off.length > 0;
      const both = co && smoke, st = dead ? 'unavailable' : smoke ? 'alarm' : co ? 'co' : mild ? 'mild' : test ? 'test' : partial ? 'unavailable' : fault ? 'fault' : warmup ? 'warmup' : low ? 'low_battery' : 'ok';
      const vS = this._st(c.entity_valve), valveClosed = this._ok(vS) && /^(off|closed|closing)$/i.test(String(vS.state));
      return { st, both, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const ring = RINGS[this._c.model];
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="sdtitle"></div><div class="badge" id="sdbadge"></div></div>
        ${ring ? RK.svg(this._c.name || this._t('name'), ring, this._c.finish) : SVG(this._c.model, this._c.name || this._t('name'))}
        <div class="alert" id="sdalert"></div>
        <div class="ctl" id="sdctl"><button id="sdvalve"><ha-icon icon="mdi:valve"></ha-icon><span></span></button><button id="sdtest"><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span></span></button><button class="red" id="sdmute"><ha-icon icon="mdi:volume-off"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_smoke || this._c.entity_co));
      root.getElementById('sdtest').addEventListener('click', () => this._call(this._c.entity_test_button, true));
      root.getElementById('sdmute').addEventListener('click', () => this._call(this._c.entity_silence || this._c.entity_siren, false));
      // vanne de coupure (gaz) : bascule, comme sur la carte détecteur de fuite
      root.getElementById('sdvalve').addEventListener('click', () => {
        const id = this._c.entity_valve; if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        const run = () => this._hass.callService(['switch', 'valve', 'input_boolean'].includes(dom) ? dom : 'homeassistant', 'toggle', { entity_id: id });
        // réouverture de la vanne de gaz : confirmation « Annuler / OK », sauf confirm_actions: false (la fermeture reste immédiate)
        if (this._compute().valveClosed && this._c.confirm_actions !== false) window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run); else run();
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ since: c.entity_smoke, co_level: c.entity_co, battery: c.entity_battery, temperature: c.entity_temperature, level: c.entity_level }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, both, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial } = this._compute();
      const offline = st === 'unavailable' && off.length > 0;
      card.className = st + (offline ? ' offline' : '') + (offline && partial ? ' partial' : '') + (c.detector === 'gas' ? ' gas' : '') + (c.animations === false ? ' noanim' : '');
      if (RINGS[c.model]) {
        card.classList.toggle('withco', both || st === 'co');
        window.applianceMarks(r.querySelector('.marks'), this._hass, [['fumes', c.entity_smoke], ['co', c.entity_co], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['comm', c.entity_info]]);
      }
      r.getElementById('sdtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('sdbadge');
      badge.textContent = this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';

      const al = r.getElementById('sdalert');
      al.textContent = st === 'alarm' ? this._t('alarm_at').replace('{t}', this._time(sS.last_changed))
        : st === 'co' ? (coNumeric ? this._t('co_ppm').replace('{n}', String(Math.round(coPpm))) : this._t('co_detected'))
          : st === 'mild' ? (isNaN(this._num(this._st(c.entity_level))) ? this._t('mild_detail') : this._t('mild_ppm').replace('{n}', String(Math.round(this._num(this._st(c.entity_level))))))
            : st === 'warmup' ? this._t('warmup_detail')
              : st === 'fault' ? this._t('fault_detail') : '';
      if (offline && window.applianceOfflineAlert) window.applianceOfflineAlert(al, this._hass, off, { t: (k) => this._t(k), lang: this._lang(), names: partial, time: c.show_offline_time });
      al.classList.toggle('on', !!al.textContent);

      // « Tester » hors alarme, « Couper l'alarme » seulement pendant une alarme
      const alarming = st === 'alarm' || st === 'co' || st === 'mild';
      const bt = r.getElementById('sdtest'), bm = r.getElementById('sdmute');
      const bv = r.getElementById('sdvalve');
      bv.classList.toggle('hide', !c.entity_valve);
      bv.classList.toggle('red', alarming && !valveClosed);
      bv.querySelector('span').textContent = this._t(valveClosed ? 'open_valve' : 'close_valve');
      bt.classList.toggle('hide', !c.entity_test_button || alarming);
      bm.classList.toggle('hide', !(c.entity_silence || c.entity_siren) || !alarming);
      bt.disabled = !!c.entity_test_button && isOffline(this._hass, c.entity_test_button);
      bt.querySelector('span').textContent = this._t('test_button');
      bm.querySelector('span').textContent = this._t('silence');
      r.getElementById('sdctl').classList.toggle('hide', c.show_buttons === false || (bt.classList.contains('hide') && bm.classList.contains('hide') && bv.classList.contains('hide')));

      const lvS = this._st(c.entity_level), tS = this._st(c.entity_temperature), tc = window.applianceTemp ? window.applianceTemp(this._hass, c) : null;
      const temp = this._num(tS), tempV = tc ? tc.conv(temp, tS) : temp;
      const V = {
        since: [c.entity_smoke, this._ok(sS) ? this._time(sS.last_changed) : '--', '', ''],
        co_level: [coNumeric || c.entity_co, coNumeric ? String(Math.round(coPpm)) : this._t(this._ok(coS) ? (st === 'co' ? 'co_detected_short' : 'ok') : 'unavailable'), coNumeric ? 'ppm' : '', st === 'co' ? 'bad' : ''],
        battery: [c.entity_battery, batBinary ? this._t(low ? 'low' : 'ok') : isNaN(bat) ? '--' : String(Math.round(bat)), batBinary ? '' : '%', low ? 'warn' : ''],
        level: [c.entity_level, isNaN(this._num(lvS)) ? '--' : (Math.round(this._num(lvS) * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), (lvS && lvS.attributes && lvS.attributes.unit_of_measurement) || '', st === 'alarm' ? 'bad' : st === 'mild' ? 'warn' : ''],
        temperature: [c.entity_temperature, isNaN(tempV) ? '--' : (Math.round(tempV * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), tc ? tc.unit : '°C', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', cls === 'bad'); el.classList.toggle('warn', cls === 'warn');
        el.querySelector('.lbl').textContent = this._l(k === 'since' && st === 'alarm' ? 'alarm_tile' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  collect(TAG, ApplianceSmokeDetectorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSmokeDetectorCardEditor extends HTMLElement {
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
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'cylinder', label: tr.model_cylinder }, { value: 'round', label: tr.model_round }, { value: 'plug', label: tr.model_plug || T.en.model_plug }, ...RK.models(RINGS)] } } },
        { name: 'detector', selector: { select: { mode: 'dropdown', options: [{ value: 'smoke', label: tr.name }, { value: 'gas', label: tr.gas_name || T.en.gas_name }] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_smoke', ['binary_sensor', 'sensor', 'input_boolean', 'switch', 'event']),
        ent('entity_co', ['binary_sensor', 'sensor']),
        { name: 'co_threshold', default: 50, selector: { number: { min: 1, max: 1000, step: 1, mode: 'box', unit_of_measurement: 'ppm' } } },
        ent('entity_test', ['binary_sensor', 'sensor', 'input_boolean']),
        ent('entity_alarm_state', 'sensor'),
        ent('entity_operation', 'sensor'),
        ent('entity_test_button', ['button', 'input_button', 'script', 'switch']),
        ent('entity_silence', ['button', 'input_button', 'switch', 'siren', 'script', 'input_boolean']),
        ent('entity_siren', 'siren'),
        ent('entity_level', 'sensor'),
        ent('entity_valve', ['valve', 'switch', 'input_boolean']),
        ent('entity_fault', 'binary_sensor'),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        ...(RINGS[this._c.model] ? RK.fields('tamper info') : []),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('entity_temperature', 'sensor'),
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_offline_time'), bool('show_since'), bool('show_co'), bool('show_battery'), bool('show_temperature'), bool('show_level'), bool('show_buttons'), bool('animations')] },
      ].filter(Boolean);
      this._form.computeLabel = (s) => window.applianceEditorLabel(RK.label(s.name), this._hass);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
    }
  }
  collect(TAG + '-editor', ApplianceSmokeDetectorCardEditor);

  hiddenCards = hiddenCards || [];
  hiddenCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur de fumée ou de gaz animé (2 modèles) : alarme, CO, test, pile faible, défaut, boutons Tester et Couper l\'alarme.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smoke-detector.md',
  });
})();

/* Carte « Détecteur de fumée » — custom:appliance-smoke-detector-card
 * Détecteur fixé au plafond, deux modèles (option model) : cylinder (cylindre compact, bouton-LED carré, bande grillagée)
 * ou round (rond plat classique). Alarme : la fumée monte, la LED rouge clignote, des ondes sonores partent du détecteur.
 * CO (facultatif, entity_co : binary_sensor ou sensor en ppm) : nappe de gaz et ondes orange. Test : le bouton s'enfonce,
 * ondes bleues. Mode gaz (detector: gas, ou model: gas) : même dessin, textes « Gaz », nuage de gaz, entity_level / entity_valve /
 * entity_siren facultatifs. Pile faible / défaut : LED orange et pictogramme. Boutons « Tester » et « Couper l'alarme » facultatifs.
 */
(() => {
  const TAG = 'appliance-smoke-detector-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Smoke detector","ok":"OK","alarm":"Smoke!","co":"Carbon monoxide","test":"Test","fault":"Fault","low_battery":"Low battery","unavailable":"Unavailable","offline":"Offline","offline_for":"Offline for {t}","alarm_at":"Smoke detected at {t}","co_ppm":"Carbon monoxide: {n} ppm, ventilate!","co_detected":"Carbon monoxide detected, ventilate!","co_detected_short":"Detected","fault_detail":"The detector reports a fault","mild":"Pre-alarm","mild_detail":"Gas concentration rising, ventilate!","mild_ppm":"Gas: {n} ppm, ventilate!","warmup":"Warming up","warmup_detail":"Sensor warming up, readings not valid yet","test_button":"Test","silence":"Silence alarm","since":"Last change","alarm_tile":"Alarm","co_level":"CO","battery":"Battery","temperature":"Temperature","low":"Low","model_cylinder":"Compact cylinder","model_round":"Round","model_plug":"Wall plug (Shelly Gas)","gas_name":"Gas detector","gas_alarm":"Gas!","gas_alarm_at":"Gas detected at {t}","level":"Gas level","open_valve":"Open valve","close_valve":"Close valve"},"cs":{"name":"Hlásič kouře","ok":"OK","alarm":"Kouř!","co":"Oxid uhelnatý","test":"Test","fault":"Porucha","low_battery":"Slabá baterie","unavailable":"Nedostupné","offline":"Offline","offline_for":"Offline: {t}","alarm_at":"Kouř zjištěn v {t}","co_ppm":"Oxid uhelnatý: {n} ppm, vyvětrejte!","co_detected":"Zjištěn oxid uhelnatý, vyvětrejte!","co_detected_short":"Zjištěn","fault_detail":"Detektor hlásí poruchu","mild":"Předpoplach","mild_detail":"Koncentrace plynu stoupá, vyvětrejte!","mild_ppm":"Plyn: {n} ppm, vyvětrejte!","warmup":"Zahřívání","warmup_detail":"Senzor se zahřívá, hodnoty zatím neplatné","test_button":"Test","silence":"Ztišit alarm","since":"Poslední změna","alarm_tile":"Alarm","co_level":"CO","battery":"Baterie","temperature":"Teplota","low":"Slabá","model_cylinder":"Kompaktní válec","model_round":"Kulatý","model_plug":"Do zásuvky (Shelly Gas)","gas_name":"Detektor plynu","gas_alarm":"Plyn!","gas_alarm_at":"Plyn zjištěn v {t}","level":"Koncentrace plynu","open_valve":"Otevřít ventil","close_valve":"Zavřít ventil"},"da":{"name":"Røgalarm","ok":"OK","alarm":"Røg!","co":"Kulilte","test":"Test","fault":"Fejl","low_battery":"Lavt batteri","unavailable":"Utilgængelig","offline":"Offline","offline_for":"Offline i {t}","alarm_at":"Røg registreret kl. {t}","co_ppm":"Kulilte: {n} ppm, luft ud!","co_detected":"Kulilte registreret, luft ud!","co_detected_short":"Registreret","fault_detail":"Detektoren melder fejl","mild":"Forvarsel","mild_detail":"Gaskoncentrationen stiger, luft ud!","mild_ppm":"Gas: {n} ppm, luft ud!","warmup":"Opvarmning","warmup_detail":"Sensoren varmer op, målinger endnu ikke gyldige","test_button":"Test","silence":"Slå alarm fra","since":"Seneste ændring","alarm_tile":"Alarm","co_level":"CO","battery":"Batteri","temperature":"Temperatur","low":"Lav","model_cylinder":"Kompakt cylinder","model_round":"Rund","model_plug":"I stikkontakt (Shelly Gas)","gas_name":"Gasalarm","gas_alarm":"Gas!","gas_alarm_at":"Gas registreret kl. {t}","level":"Gasniveau","open_valve":"Åbn ventil","close_valve":"Luk ventil"},"de":{"name":"Rauchmelder","ok":"OK","alarm":"Rauch!","co":"Kohlenmonoxid","test":"Test","fault":"Störung","low_battery":"Batterie schwach","unavailable":"Nicht verfügbar","offline":"Offline","offline_for":"{t} offline","alarm_at":"Rauch erkannt um {t}","co_ppm":"Kohlenmonoxid: {n} ppm, lüften!","co_detected":"Kohlenmonoxid erkannt, lüften!","co_detected_short":"Erkannt","fault_detail":"Der Melder meldet eine Störung","mild":"Voralarm","mild_detail":"Gaskonzentration steigt, lüften!","mild_ppm":"Gas: {n} ppm, lüften!","warmup":"Aufwärmen","warmup_detail":"Sensor wärmt auf, Messwerte noch ungültig","test_button":"Testen","silence":"Alarm stumm","since":"Letzte Änderung","alarm_tile":"Alarm","co_level":"CO","battery":"Batterie","temperature":"Temperatur","low":"Schwach","model_cylinder":"Kompakter Zylinder","model_round":"Rund","model_plug":"Steckdose (Shelly Gas)","gas_name":"Gasmelder","gas_alarm":"Gas!","gas_alarm_at":"Gas erkannt um {t}","level":"Gaskonzentration","open_valve":"Ventil öffnen","close_valve":"Ventil schließen"},"es":{"name":"Detector de humo","ok":"OK","alarm":"¡Humo!","co":"Monóxido de carbono","test":"Prueba","fault":"Avería","low_battery":"Batería baja","unavailable":"No disponible","offline":"Sin conexión","offline_for":"Sin conexión desde hace {t}","alarm_at":"Humo detectado a las {t}","co_ppm":"Monóxido de carbono: {n} ppm, ¡ventila!","co_detected":"Monóxido de carbono detectado, ¡ventila!","co_detected_short":"Detectado","fault_detail":"El detector informa de una avería","mild":"Prealarma","mild_detail":"La concentración de gas sube, ¡ventila!","mild_ppm":"Gas: {n} ppm, ¡ventila!","warmup":"Calentando","warmup_detail":"Sensor calentando, lecturas aún no válidas","test_button":"Prueba","silence":"Silenciar alarma","since":"Último cambio","alarm_tile":"Alarma","co_level":"CO","battery":"Batería","temperature":"Temperatura","low":"Baja","model_cylinder":"Cilindro compacto","model_round":"Redondo","model_plug":"En enchufe (Shelly Gas)","gas_name":"Detector de gas","gas_alarm":"¡Gas!","gas_alarm_at":"Gas detectado a las {t}","level":"Nivel de gas","open_valve":"Abrir válvula","close_valve":"Cerrar válvula"},"fr":{"name":"Détecteur de fumée","ok":"OK","alarm":"Fumée !","co":"Monoxyde de carbone","test":"Test","fault":"Défaut","low_battery":"Pile faible","unavailable":"Indisponible","offline":"Hors ligne","offline_for":"Hors ligne depuis {t}","alarm_at":"Fumée détectée à {t}","co_ppm":"Monoxyde de carbone : {n} ppm, aérez !","co_detected":"Monoxyde de carbone détecté, aérez !","co_detected_short":"Détecté","fault_detail":"Le détecteur signale un défaut","mild":"Pré-alarme","mild_detail":"Concentration de gaz en hausse, aérez !","mild_ppm":"Gaz : {n} ppm, aérez !","warmup":"Préchauffage","warmup_detail":"Capteur en préchauffage, mesures pas encore fiables","test_button":"Tester","silence":"Couper l'alarme","since":"Dernier changement","alarm_tile":"Alarme","co_level":"CO","battery":"Batterie","temperature":"Température","low":"Faible","model_cylinder":"Cylindre compact","model_round":"Rond","model_plug":"Sur prise (Shelly Gas)","gas_name":"Détecteur de gaz","gas_alarm":"Gaz !","gas_alarm_at":"Gaz détecté à {t}","level":"Niveau de gaz","open_valve":"Ouvrir la vanne","close_valve":"Fermer la vanne"},"hu":{"name":"Füstérzékelő","ok":"OK","alarm":"Füst!","co":"Szén-monoxid","test":"Teszt","fault":"Hiba","low_battery":"Alacsony akkuszint","unavailable":"Nem elérhető","offline":"Offline","offline_for":"Offline: {t}","alarm_at":"Füst észlelve: {t}","co_ppm":"Szén-monoxid: {n} ppm, szellőztess!","co_detected":"Szén-monoxid észlelve, szellőztess!","co_detected_short":"Észlelve","fault_detail":"Az érzékelő hibát jelez","mild":"Előriasztás","mild_detail":"Nő a gázkoncentráció, szellőztess!","mild_ppm":"Gáz: {n} ppm, szellőztess!","warmup":"Bemelegedés","warmup_detail":"Az érzékelő bemelegszik, a mért értékek még nem érvényesek","test_button":"Teszt","silence":"Riasztás némítása","since":"Utolsó változás","alarm_tile":"Riasztás","co_level":"CO","battery":"Akkumulátor","temperature":"Hőmérséklet","low":"Alacsony","model_cylinder":"Kompakt henger","model_round":"Kerek","model_plug":"Konnektorba (Shelly Gas)","gas_name":"Gázérzékelő","gas_alarm":"Gáz!","gas_alarm_at":"Gáz észlelve: {t}","level":"Gázszint","open_valve":"Szelep nyitása","close_valve":"Szelep zárása"},"it":{"name":"Rilevatore di fumo","ok":"OK","alarm":"Fumo!","co":"Monossido di carbonio","test":"Test","fault":"Guasto","low_battery":"Batteria scarica","unavailable":"Non disponibile","offline":"Offline","offline_for":"Offline da {t}","alarm_at":"Fumo rilevato alle {t}","co_ppm":"Monossido di carbonio: {n} ppm, arieggiare!","co_detected":"Monossido di carbonio rilevato, arieggiare!","co_detected_short":"Rilevato","fault_detail":"Il rilevatore segnala un guasto","mild":"Preallarme","mild_detail":"Concentrazione di gas in aumento, arieggia!","mild_ppm":"Gas: {n} ppm, arieggia!","warmup":"Riscaldamento","warmup_detail":"Sensore in riscaldamento, letture non ancora valide","test_button":"Prova","silence":"Silenzia allarme","since":"Ultima modifica","alarm_tile":"Allarme","co_level":"CO","battery":"Batteria","temperature":"Temperatura","low":"Scarica","model_cylinder":"Cilindro compatto","model_round":"Rotondo","model_plug":"Su presa (Shelly Gas)","gas_name":"Rilevatore di gas","gas_alarm":"Gas!","gas_alarm_at":"Gas rilevato alle {t}","level":"Livello di gas","open_valve":"Apri valvola","close_valve":"Chiudi valvola"},"nb":{"name":"Røykvarsler","ok":"OK","alarm":"Røyk!","co":"Karbonmonoksid","test":"Test","fault":"Feil","low_battery":"Lavt batteri","unavailable":"Utilgjengelig","offline":"Frakoblet","offline_for":"Frakoblet i {t}","alarm_at":"Røyk oppdaget kl. {t}","co_ppm":"Karbonmonoksid: {n} ppm, luft ut!","co_detected":"Karbonmonoksid oppdaget, luft ut!","co_detected_short":"Oppdaget","fault_detail":"Varsleren melder feil","mild":"Forvarsel","mild_detail":"Gasskonsentrasjonen stiger, luft ut!","mild_ppm":"Gass: {n} ppm, luft ut!","warmup":"Oppvarming","warmup_detail":"Sensoren varmes opp, målinger ikke gyldige ennå","test_button":"Test","silence":"Demp alarmen","since":"Siste endring","alarm_tile":"Alarm","co_level":"CO","battery":"Batteri","temperature":"Temperatur","low":"Lavt","model_cylinder":"Kompakt sylinder","model_round":"Rund","model_plug":"I stikkontakt (Shelly Gas)","gas_name":"Gassdetektor","gas_alarm":"Gass!","gas_alarm_at":"Gass oppdaget kl. {t}","level":"Gassnivå","open_valve":"Åpne ventil","close_valve":"Lukk ventil"},"nl":{"name":"Rookmelder","ok":"OK","alarm":"Rook!","co":"Koolmonoxide","test":"Test","fault":"Storing","low_battery":"Batterij bijna leeg","unavailable":"Niet beschikbaar","offline":"Offline","offline_for":"Al {t} offline","alarm_at":"Rook gedetecteerd om {t}","co_ppm":"Koolmonoxide: {n} ppm, ventileer!","co_detected":"Koolmonoxide gedetecteerd, ventileer!","co_detected_short":"Gedetecteerd","fault_detail":"De melder meldt een storing","mild":"Vooralarm","mild_detail":"Gasconcentratie stijgt, ventileer!","mild_ppm":"Gas: {n} ppm, ventileer!","warmup":"Opwarmen","warmup_detail":"Sensor warmt op, metingen nog niet geldig","test_button":"Testen","silence":"Alarm dempen","since":"Laatste wijziging","alarm_tile":"Alarm","co_level":"CO","battery":"Batterij","temperature":"Temperatuur","low":"Laag","model_cylinder":"Compacte cilinder","model_round":"Rond","model_plug":"In stopcontact (Shelly Gas)","gas_name":"Gasmelder","gas_alarm":"Gas!","gas_alarm_at":"Gas gedetecteerd om {t}","level":"Gasniveau","open_valve":"Klep openen","close_valve":"Klep sluiten"},"pl":{"name":"Czujnik dymu","ok":"OK","alarm":"Dym!","co":"Tlenek węgla","test":"Test","fault":"Usterka","low_battery":"Niski poziom baterii","unavailable":"Niedostępny","offline":"Offline","offline_for":"Offline: {t}","alarm_at":"Dym wykryty o {t}","co_ppm":"Tlenek węgla: {n} ppm, przewietrz!","co_detected":"Wykryto tlenek węgla, przewietrz!","co_detected_short":"Wykryto","fault_detail":"Czujnik zgłasza usterkę","mild":"Wstępny alarm","mild_detail":"Stężenie gazu rośnie, przewietrz!","mild_ppm":"Gaz: {n} ppm, przewietrz!","warmup":"Nagrzewanie","warmup_detail":"Czujnik się nagrzewa, odczyty jeszcze nieważne","test_button":"Test","silence":"Wycisz alarm","since":"Ostatnia zmiana","alarm_tile":"Alarm","co_level":"CO","battery":"Bateria","temperature":"Temperatura","low":"Niski","model_cylinder":"Kompaktowy walec","model_round":"Okrągły","model_plug":"Do gniazdka (Shelly Gas)","gas_name":"Czujnik gazu","gas_alarm":"Gaz!","gas_alarm_at":"Gaz wykryty o {t}","level":"Poziom gazu","open_valve":"Otwórz zawór","close_valve":"Zamknij zawór"},"pt-BR":{"name":"Detector de fumaça","ok":"OK","alarm":"Fumaça!","co":"Monóxido de carbono","test":"Teste","fault":"Falha","low_battery":"Bateria fraca","unavailable":"Indisponível","offline":"Off-line","offline_for":"Off-line há {t}","alarm_at":"Fumaça detectada às {t}","co_ppm":"Monóxido de carbono: {n} ppm, ventile!","co_detected":"Monóxido de carbono detectado, ventile!","co_detected_short":"Detectado","fault_detail":"O detector indica uma falha","mild":"Pré-alarme","mild_detail":"Concentração de gás subindo, ventile!","mild_ppm":"Gás: {n} ppm, ventile!","warmup":"Aquecendo","warmup_detail":"Sensor aquecendo, leituras ainda não válidas","test_button":"Teste","silence":"Silenciar alarme","since":"Última alteração","alarm_tile":"Alarme","co_level":"CO","battery":"Bateria","temperature":"Temperatura","low":"Baixo","model_cylinder":"Cilindro compacto","model_round":"Redondo","model_plug":"Na tomada (Shelly Gas)","gas_name":"Detector de gás","gas_alarm":"Gás!","gas_alarm_at":"Gás detectado às {t}","level":"Nível de gás","open_valve":"Abrir válvula","close_valve":"Fechar válvula"},"pt-PT":{"name":"Detetor de fumo","ok":"OK","alarm":"Fumo!","co":"Monóxido de carbono","test":"Teste","fault":"Avaria","low_battery":"Bateria fraca","unavailable":"Indisponível","offline":"Offline","offline_for":"Offline há {t}","alarm_at":"Fumo detetado às {t}","co_ppm":"Monóxido de carbono: {n} ppm, ventile!","co_detected":"Monóxido de carbono detetado, ventile!","co_detected_short":"Detetado","fault_detail":"O detetor indica uma avaria","mild":"Pré-alarme","mild_detail":"Concentração de gás a subir, areje!","mild_ppm":"Gás: {n} ppm, areje!","warmup":"A aquecer","warmup_detail":"Sensor a aquecer, leituras ainda não válidas","test_button":"Teste","silence":"Silenciar alarme","since":"Última alteração","alarm_tile":"Alarme","co_level":"CO","battery":"Bateria","temperature":"Temperatura","low":"Baixo","model_cylinder":"Cilindro compacto","model_round":"Redondo","model_plug":"Na tomada (Shelly Gas)","gas_name":"Detetor de gás","gas_alarm":"Gás!","gas_alarm_at":"Gás detetado às {t}","level":"Nível de gás","open_valve":"Abrir válvula","close_valve":"Fechar válvula"},"ro":{"name":"Detector de fum","ok":"OK","alarm":"Fum!","co":"Monoxid de carbon","test":"Test","fault":"Defect","low_battery":"Baterie slabă","unavailable":"Indisponibil","offline":"Offline","offline_for":"Offline de {t}","alarm_at":"Fum detectat la {t}","co_ppm":"Monoxid de carbon: {n} ppm, aerisiți!","co_detected":"Monoxid de carbon detectat, aerisiți!","co_detected_short":"Detectat","fault_detail":"Detectorul semnalează un defect","mild":"Prealarmă","mild_detail":"Concentrația de gaz crește, aerisește!","mild_ppm":"Gaz: {n} ppm, aerisește!","warmup":"Încălzire","warmup_detail":"Senzorul se încălzește, citiri încă nevalide","test_button":"Testează","silence":"Oprește alarma","since":"Ultima modificare","alarm_tile":"Alarmă","co_level":"CO","battery":"Baterie","temperature":"Temperatură","low":"Slabă","model_cylinder":"Cilindru compact","model_round":"Rotund","model_plug":"În priză (Shelly Gas)","gas_name":"Detector de gaz","gas_alarm":"Gaz!","gas_alarm_at":"Gaz detectat la {t}","level":"Nivel de gaz","open_valve":"Deschide robinetul","close_valve":"Închide robinetul"},"ru":{"name":"Датчик дыма","ok":"Норма","alarm":"Дым!","co":"Угарный газ","test":"Тест","fault":"Неисправность","low_battery":"Батарея разряжена","unavailable":"Недоступно","offline":"Нет связи","offline_for":"Нет связи: {t}","alarm_at":"Дым обнаружен в {t}","co_ppm":"Угарный газ: {n} ppm, проветрите!","co_detected":"Обнаружен угарный газ, проветрите!","co_detected_short":"Обнаружен","fault_detail":"Датчик сообщает о неисправности","mild":"Предтревога","mild_detail":"Концентрация газа растёт, проветрите!","mild_ppm":"Газ: {n} ppm, проветрите!","warmup":"Прогрев","warmup_detail":"Датчик прогревается, показания пока недостоверны","test_button":"Тест","silence":"Выключить сигнал","since":"Последнее изменение","alarm_tile":"Тревога","co_level":"CO","battery":"Батарея","temperature":"Температура","low":"Низкий","model_cylinder":"Компактный цилиндр","model_round":"Круглый","model_plug":"В розетку (Shelly Gas)","gas_name":"Датчик газа","gas_alarm":"Газ!","gas_alarm_at":"Газ обнаружен в {t}","level":"Уровень газа","open_valve":"Открыть клапан","close_valve":"Закрыть клапан"},"sr":{"name":"Детектор дима","ok":"OK","alarm":"Дим!","co":"Угљен-моноксид","test":"Тест","fault":"Квар","low_battery":"Слаба батерија","unavailable":"Недоступно","offline":"Ван мреже","offline_for":"Ван мреже већ {t}","alarm_at":"Дим откривен у {t}","co_ppm":"Угљен-моноксид: {n} ppm, проветрите!","co_detected":"Откривен угљен-моноксид, проветрите!","co_detected_short":"Откривено","fault_detail":"Детектор пријављује квар","mild":"Предаларм","mild_detail":"Концентрација гаса расте, проветрите!","mild_ppm":"Гас: {n} ppm, проветрите!","warmup":"Загревање","warmup_detail":"Сензор се загрева, очитавања још нису важећа","test_button":"Тест","silence":"Утишај аларм","since":"Последња промена","alarm_tile":"Аларм","co_level":"CO","battery":"Батерија","temperature":"Температура","low":"Слабо","model_cylinder":"Компактни цилиндар","model_round":"Округло","model_plug":"Зидна утичница (Shelly Gas)","gas_name":"Детектор гаса","gas_alarm":"Гас!","gas_alarm_at":"Гас откривен у {t}","level":"Ниво гаса","open_valve":"Отвори вентил","close_valve":"Затвори вентил"},"sr-Latn":{"name":"Detektor dima","ok":"OK","alarm":"Dim!","co":"Ugljen-monoksid","test":"Test","fault":"Kvar","low_battery":"Slaba baterija","unavailable":"Nedostupno","offline":"Van mreže","offline_for":"Van mreže već {t}","alarm_at":"Dim otkriven u {t}","co_ppm":"Ugljen-monoksid: {n} ppm, provetrite!","co_detected":"Otkriven ugljen-monoksid, provetrite!","co_detected_short":"Otkriveno","fault_detail":"Detektor prijavljuje kvar","mild":"Predalarm","mild_detail":"Koncentracija gasa raste, provetrite!","mild_ppm":"Gas: {n} ppm, provetrite!","warmup":"Zagrevanje","warmup_detail":"Senzor se zagreva, očitavanja još nisu važeća","test_button":"Test","silence":"Utišaj alarm","since":"Poslednja promena","alarm_tile":"Alarm","co_level":"CO","battery":"Baterija","temperature":"Temperatura","low":"Slabo","model_cylinder":"Kompaktni cilindar","model_round":"Okruglo","model_plug":"Zidna utičnica (Shelly Gas)","gas_name":"Detektor gasa","gas_alarm":"Gas!","gas_alarm_at":"Gas otkriven u {t}","level":"Nivo gasa","open_valve":"Otvori ventil","close_valve":"Zatvori ventil"},"sv":{"name":"Rökdetektor","ok":"OK","alarm":"Rök!","co":"Kolmonoxid","test":"Test","fault":"Fel","low_battery":"Lågt batteri","unavailable":"Otillgänglig","offline":"Offline","offline_for":"Offline i {t}","alarm_at":"Rök upptäckt kl. {t}","co_ppm":"Kolmonoxid: {n} ppm, vädra!","co_detected":"Kolmonoxid upptäckt, vädra!","co_detected_short":"Upptäckt","fault_detail":"Detektorn rapporterar ett fel","mild":"Förlarm","mild_detail":"Gaskoncentrationen stiger, vädra!","mild_ppm":"Gas: {n} ppm, vädra!","warmup":"Uppvärmning","warmup_detail":"Sensorn värms upp, mätvärden ännu inte giltiga","test_button":"Test","silence":"Tysta larmet","since":"Senaste ändring","alarm_tile":"Larm","co_level":"CO","battery":"Batteri","temperature":"Temperatur","low":"Låg","model_cylinder":"Kompakt cylinder","model_round":"Rund","model_plug":"I uttag (Shelly Gas)","gas_name":"Gasdetektor","gas_alarm":"Gas!","gas_alarm_at":"Gas upptäckt kl. {t}","level":"Gasnivå","open_valve":"Öppna ventilen","close_valve":"Stäng ventilen"},"tr":{"name":"Duman dedektörü","ok":"Tamam","alarm":"Duman!","co":"Karbonmonoksit","test":"Test","fault":"Arıza","low_battery":"Düşük pil","unavailable":"Kullanılamıyor","offline":"Çevrimdışı","offline_for":"{t} süredir çevrimdışı","alarm_at":"{t} saatinde duman algılandı","co_ppm":"Karbonmonoksit: {n} ppm, havalandırın!","co_detected":"Karbonmonoksit algılandı, havalandırın!","co_detected_short":"Algılandı","fault_detail":"Dedektör bir arıza bildiriyor","mild":"Ön alarm","mild_detail":"Gaz yoğunluğu artıyor, havalandırın!","mild_ppm":"Gaz: {n} ppm, havalandırın!","warmup":"Isınıyor","warmup_detail":"Sensör ısınıyor, ölçümler henüz geçerli değil","test_button":"Test","silence":"Alarmı sustur","since":"Son değişiklik","alarm_tile":"Alarm","co_level":"CO","battery":"Pil","temperature":"Sıcaklık","low":"Düşük","model_cylinder":"Kompakt silindir","model_round":"Yuvarlak","model_plug":"Priz tipi (Shelly Gas)","gas_name":"Gaz dedektörü","gas_alarm":"Gaz!","gas_alarm_at":"{t} saatinde gaz algılandı","level":"Gaz seviyesi","open_valve":"Vanayı aç","close_valve":"Vanayı kapat"},"uk":{"name":"Димовий датчик","ok":"ОК","alarm":"Дим!","co":"Чадний газ","test":"Тест","fault":"Несправність","low_battery":"Низький заряд","unavailable":"Недоступно","offline":"Немає зв’язку","offline_for":"Немає зв’язку: {t}","alarm_at":"Дим виявлено о {t}","co_ppm":"Чадний газ: {n} ppm, провітріть!","co_detected":"Виявлено чадний газ, провітріть!","co_detected_short":"Виявлено","fault_detail":"Датчик повідомляє про несправність","mild":"Попередня тривога","mild_detail":"Концентрація газу зростає, провітріть!","mild_ppm":"Газ: {n} ppm, провітріть!","warmup":"Прогрів","warmup_detail":"Датчик прогрівається, показання ще недостовірні","test_button":"Тест","silence":"Вимкнути сигнал","since":"Остання зміна","alarm_tile":"Тривога","co_level":"CO","battery":"Батарея","temperature":"Температура","low":"Низький","model_cylinder":"Компактний циліндр","model_round":"Круглий","model_plug":"У розетку (Shelly Gas)","gas_name":"Датчик газу","gas_alarm":"Газ!","gas_alarm_at":"Газ виявлено о {t}","level":"Рівень газу","open_valve":"Відкрити кран","close_valve":"Закрити кран"}};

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

  // états reconnus : on / off des binary_sensor, et textes des capteurs (toutes langues des traductions)
  const ON_RE = /^(on|true|yes|1|detected|alarm|alarming|triggered|fire|smoke|emergency|active|gas|leak)$/i;
  const OFF_RE = /^(off|false|no|0|clear|idle|ok|normal|none|safe|not_detected|no_smoke|inactive|standby)$/i;
  const SMOKE_WORDS = ['smoke', 'alarm', 'fire', 'fumée', 'fumee', 'feu', 'rauch', 'feuer', 'fumo', 'incendio', 'røyk', 'brann', 'rook', 'brand', 'fum', 'incendiu', 'дым', 'пожар', 'dim', 'požar', 'дим', 'gas', 'gaz', 'methane', 'méthane', 'metan', 'lpg'];

  // card-helpers périmé (cache du navigateur) : la carte s'affiche sans le bandeau « hors ligne » au lieu de planter (#990)
  const isOffline = (hass, id) => !!window.applianceIsOffline && window.applianceIsOffline(hass, id);

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--sd-ok:var(--appliance-ok-color,#43a047);--sd-alert:var(--appliance-alert-color,#db4437);
  --sd-warn:var(--appliance-warn-color,#ffa000);--sd-cold:var(--appliance-cold-color,#2b9af9);transition:box-shadow .5s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok .badge{background:color-mix(in srgb,var(--sd-ok) 20%,transparent);color:var(--sd-ok)}
.alarm .badge{background:color-mix(in srgb,var(--sd-alert) 22%,transparent);color:var(--sd-alert)}
.co .badge,.mild .badge,.low_battery .badge,.fault .badge{background:color-mix(in srgb,var(--sd-warn) 22%,transparent);color:var(--sd-warn)}
.test .badge,.warmup .badge{background:color-mix(in srgb,var(--sd-cold) 22%,transparent);color:var(--sd-cold)}
ha-card.alarm{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-alert) 30%,transparent)}
ha-card.co,ha-card.mild{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-warn) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-warn) 25%,transparent)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--sd-alert);font-weight:500;text-align:center}
.alert.on{display:block}.co .alert,.mild .alert,.fault .alert{color:var(--sd-warn)}.warmup .alert{color:var(--sd-cold)}
svg{display:block;width:100%;max-width:calc(200px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{display:flex;align-items:center;gap:4px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.red{background:color-mix(in srgb,var(--sd-alert) 25%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--sd-alert)}.tile.warn .v{color:var(--sd-warn)}
/* ---- illustration ---- */
.sd-led{fill:#2e7d32}
.ok .sd-led{animation:sdbeat 6s infinite}
.alarm .sd-led,.co .sd-led,.test .sd-led{fill:#ff1744;animation:sdfast .5s infinite}
.low_battery .sd-led,.fault .sd-led{fill:#ffa000;animation:sdbeat 3s infinite}
.mild .sd-led{fill:#ffa000;animation:sdfast .8s infinite}.warmup .sd-led{fill:#29b6f6;animation:sdfast 1.6s infinite}
.mild .sd-wave{animation:sdwave 1.8s ease-out infinite;stroke:var(--sd-warn)}.mild .sd-gas{animation:sdgas 3s ease-in-out infinite}
.unavailable .sd-led{fill:#444}
.sd-glow{opacity:0}.alarm .sd-glow,.co .sd-glow,.test .sd-glow{opacity:1;animation:sdfast .5s infinite}
.sd-wave{fill:none;stroke:#ff5252;stroke-width:2.5;opacity:0;transform-box:view-box;transform-origin:100px 54px}
.alarm .sd-wave,.test .sd-wave,.co .sd-wave{animation:sdwave 1.2s ease-out infinite}
.test .sd-wave{stroke:var(--sd-cold)}.co .sd-wave{stroke:var(--sd-warn)}
.sd-wave.w2{animation-delay:.4s}.sd-wave.w3{animation-delay:.8s}
.sd-smoke{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.alarm .sd-smoke{animation:sdsmoke 4s ease-in infinite}
.alarm .sd-smoke.s2{animation-delay:1.3s}.alarm .sd-smoke.s3{animation-delay:2.6s}
.sd-gas{opacity:0}.co .sd-gas{animation:sdgas 3s ease-in-out infinite}
.sd-gc{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.gas .sd-smoke{display:none}
.gas.alarm .sd-gc{animation:sdsmoke 4s ease-in infinite}
.gas.alarm .sd-gc.g2{animation-delay:1.3s}.gas.alarm .sd-gc.g3{animation-delay:2.6s}
.sd-co{opacity:0}.co .sd-co{opacity:1}
.sd-btn{transform-box:fill-box;transform-origin:50% 50%}.test .sd-btn{animation:sdpress 1.2s infinite}
.sd-bat,.sd-fault{opacity:0}.low_battery .sd-bat{opacity:1;animation:sdbeat 2s infinite}.fault .sd-fault{opacity:1}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important}
@keyframes sdbeat{0%,92%,100%{fill-opacity:.25}95%{fill-opacity:1}}
@keyframes sdfast{50%{opacity:.15}}
@keyframes sdwave{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
@keyframes sdsmoke{0%{opacity:0;transform:translate(0,40px) scale(.6)}25%{opacity:.85}100%{opacity:0;transform:translate(0,-8px) scale(1.4)}}
@keyframes sdpress{0%,100%{transform:scale(1)}30%{transform:scale(.85)}}
@keyframes sdgas{0%,100%{opacity:0;transform:translateY(20px)}50%{opacity:.6;transform:translateY(0)}}
` + USP.css + (window.applianceOfflineCss || '');

  /* éléments communs aux deux modèles : plafond, fumée, gaz, ondes, pictogrammes pile / défaut */
  const DEFS = `<linearGradient id="sdceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"/><stop offset="1" stop-color="#262c38"/></linearGradient>
    <radialGradient id="sdsmk"><stop offset="0" stop-color="#9aa3ad" stop-opacity=".9"/><stop offset="1" stop-color="#9aa3ad" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdgasg"><stop offset="0" stop-color="#ffb74d" stop-opacity=".7"/><stop offset="1" stop-color="#ffb74d" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdglowg"><stop offset="0" stop-color="#ff1744" stop-opacity=".8"/><stop offset="1" stop-color="#ff1744" stop-opacity="0"/></radialGradient>`;
  const BACK = `<rect x="0" y="0" width="200" height="12" fill="url(#sdceil)"/>
    <ellipse class="sd-smoke" cx="72" cy="122" rx="30" ry="14" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdsmk)"/>
    <ellipse class="sd-gc" cx="72" cy="122" rx="30" ry="14" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdgasg)"/>
    <ellipse class="sd-gas" cx="100" cy="120" rx="64" ry="18" fill="url(#sdgasg)"/>
    ${['', ' w2', ' w3'].map((w) => `<path class="sd-wave${w}" d="M54 70 Q44 54 54 38 M146 70 Q156 54 146 38"/>`).join('')}`;
  const ICONS = `<g class="sd-bat"><rect x="146" y="80" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="168" y="83" width="3" height="6" fill="#ffa000"/><rect x="149" y="83" width="4" height="6" fill="#ffa000"/></g>
    <g class="sd-fault"><path d="M157 76 L171 100 H143 Z" fill="#ffa000"/><path d="M157 84 V92" stroke="#222" stroke-width="2.4"/><circle cx="157" cy="96" r="1.4" fill="#222"/></g>`;

  const MODELS = {
    // cylindre compact : embase évasée, bouton-LED carré, bande grillagée
    cylinder: `<defs>${DEFS}
      <linearGradient id="sdcyl" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".6" stop-color="#f4f6f8"/><stop offset="1" stop-color="#b9c0c8"/></linearGradient>
      <linearGradient id="sdmesh" x1="0" x2="1"><stop offset="0" stop-color="#7d858e"/><stop offset=".35" stop-color="#e3e7eb"/><stop offset=".6" stop-color="#c5cbd1"/><stop offset="1" stop-color="#6f7780"/></linearGradient>
      <pattern id="sdholes" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#000" fill-opacity=".35"/></pattern></defs>
      ${BACK}
      <path d="M58 12 H142 L136 22 H64 Z" fill="url(#sdcyl)"/><path d="M64 22 H136" stroke="#9aa3ad" stroke-width="1"/>
      <rect x="66" y="22" width="68" height="36" fill="url(#sdcyl)"/>
      <rect x="66" y="58" width="68" height="14" fill="url(#sdmesh)"/><rect x="66" y="58" width="68" height="14" fill="url(#sdholes)"/>
      <path d="M66 58 H134 M66 72 H134" stroke="#8a929b" stroke-width=".8"/>
      <rect x="66" y="72" width="68" height="22" fill="url(#sdcyl)"/>
      <ellipse cx="100" cy="94" rx="34" ry="5" fill="#dfe4e9" stroke="#b5bdc6" stroke-width=".8"/><ellipse cx="100" cy="94.5" rx="9" ry="2" fill="#c7ced6"/>
      <text class="sd-co" x="100" y="86" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="38" r="16" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="94" y="32" width="12" height="12" rx="3" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <rect class="sd-led" x="96" y="34" width="8" height="8" rx="2"/>
      ${ICONS}`,
    // rond plat classique : socle, corps à fentes, bouton test et LED dessous
    round: `<defs>${DEFS}
      <linearGradient id="sdbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient></defs>
      ${BACK}
      <rect x="56" y="12" width="88" height="8" rx="2" fill="#e6eaef"/>
      <path d="M48 20 H152 Q152 50 140 56 H60 Q48 50 48 20 Z" fill="url(#sdbody)"/>
      <g stroke="#aab2bc" stroke-width="2.4" stroke-linecap="round"><path d="M58 30 V44 M68 30 V46 M78 30 V47 M122 30 V47 M132 30 V46 M142 30 V44"/></g>
      <text class="sd-co" x="100" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <ellipse cx="100" cy="56" rx="40" ry="7" fill="#e9edf2" stroke="#c4cbd3"/>
      <circle class="sd-glow" cx="124" cy="55" r="12" fill="url(#sdglowg)"/>
      <ellipse class="sd-btn" cx="100" cy="56" rx="13" ry="3.6" fill="#d7dde4" stroke="#b5bdc6"/>
      <circle class="sd-led" cx="124" cy="55" r="2.8"/>
      ${ICONS}`,
  };
  // détecteur de gaz sur prise murale (type Shelly Gas, #1036) : plaque de prise, boîtier blanc, capteur rond grillagé,
  // LED et bouton de test en bas ; le gaz (plus lourd que l'air pour le propane) s'accumule en bas
  MODELS.plug = `<defs>${DEFS}
      <linearGradient id="sdplug" x1="0" x2="1"><stop offset="0" stop-color="#d4d9df"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3f5f7"/><stop offset="1" stop-color="#c3c9d0"/></linearGradient>
      <pattern id="sdgrid" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#59616b"/></pattern></defs>
      ${BACK.replace(/<rect x="0" y="0" width="200" height="12"[^>]*\/>/, '')}
      <rect x="64" y="6" width="72" height="72" rx="8" fill="#e8ecf0" stroke="#c9d0d7"/>
      <rect x="69" y="11" width="62" height="62" rx="6" fill="none" stroke="#d3d9df"/>
      <rect x="70" y="16" width="60" height="96" rx="11" fill="url(#sdplug)" stroke="#b9c1c9"/>
      <path d="M74 106 Q100 112 126 106" stroke="#c5ccd3" stroke-width="1" fill="none"/>
      <circle cx="100" cy="50" r="19" fill="#eef1f4" stroke="#c2c9d1"/>
      <circle cx="100" cy="50" r="15" fill="url(#sdgrid)"/>
      <text class="sd-co" x="100" y="80" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="90" r="13" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="91" y="85" width="18" height="10" rx="5" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <circle class="sd-led" cx="100" cy="90" r="2.6"/>
      ${ICONS}`;
  const SVG = (model, label) => `<svg viewBox="25 0 150 140" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}">${MODELS[model] || MODELS.cylinder}</svg>`;

  const TILES = [['since', 'mdi:clock-outline', 'show_since'], ['co_level', 'mdi:molecule-co', 'show_co'], ['battery', 'mdi:battery', 'show_battery'], ['temperature', 'mdi:thermometer', 'show_temperature'], ['level', 'mdi:gauge', 'show_level']];

  class ApplianceSmokeDetectorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery temperature', entity_smoke: 'binary_sensor@smoke!interconnected;binary_sensor@gas;event:alarm;sensor:gas_detected',
        entity_co: 'binary_sensor@carbon_monoxide!interconnected;sensor@carbon_monoxide', entity_test: 'binary_sensor:test_in_progress', entity_level: 'sensor:gas_concentration',
        entity_operation: 'sensor:self_test', entity_fault: 'binary_sensor:hardware_fault',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const smoke = ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'smoke') || ids.find((i) => /(smoke|fumee|fumée|rauch)/i.test(i)) || '';
      const dev = smoke.split('.')[1] || '\u0000';
      // Shelly Gas (#1036) : binary_sensor gas + capteurs du même appareil (concentration ppm, niveau d'alarme, état du capteur, autotest)
      const gas = !smoke && ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'gas');
      if (gas) {
        const pre = gas.split('.')[1].replace(/_gas$/, ''), mine = ids.filter((i) => i.startsWith('sensor.' + pre));
        const opt = (i) => (hass.states[i].attributes || {}).options || [], has = (w) => mine.find((i) => opt(i).includes(w)) || '';
        return {
          entity_smoke: gas, detector: 'gas', model: 'plug',
          entity_level: mine.find((i) => /ppm/i.test((hass.states[i].attributes || {}).unit_of_measurement || '')) || '',
          entity_alarm_state: has('heavy') || mine.find((i) => /alarm/.test(i)) || '',
          entity_operation: has('warmup') || mine.find((i) => /operation|sensor_state/.test(i)) || '',
          entity_test: has('running') || mine.find((i) => /self_test/.test(i)) || '',
        };
      }
      return {
        entity_smoke: smoke,
        entity_battery: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'battery' && i.includes(dev.split('_')[0])) || '',
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'cylinder', co_threshold: 50, battery_low: 20, show_status: true, show_offline_time: true, show_since: true, show_co: true, show_battery: true, show_temperature: true, show_level: true, show_buttons: true, ...c };
      // mode gaz : detector: gas, ou model: gas (alias) ; le dessin reste celui du détecteur de fumée
      if (c.model === 'gas') this._c.model = 'cylinder', this._c.detector = 'gas';
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    // textes : labels (config) > variante gaz (gas_<clé>) > langue > anglais
    _t(k) {
      const L = this._c && this._c.labels;
      if (L && L[k] != null && L[k] !== '') return String(L[k]);
      const tr = T[this._lang()];
      if (this._c && this._c.detector === 'gas') { const g = tr['gas_' + k] ?? T.en['gas_' + k]; if (g != null) return g; }
      return tr[k] ?? T.en[k] ?? k;
    }
    _l(k) { return this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // vrai si l'état annonce une alarme : on / detected / texte « fumée »…
    _on(s, words = []) {
      if (!this._ok(s)) return false;
      const v = String(s.state).trim().toLowerCase();
      if (OFF_RE.test(v) || /^(no|not|pas|kein|nessun|ingen|geen|nu |нет|nema)\b/.test(v)) return false;
      return ON_RE.test(v) || words.some((w) => (w.length > 3 ? v.includes(w) : v === w)); // mots courts : égalité stricte
    }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
    }
    _call(id, pressLike) {
      if (!this._hass || !id) return;
      const dom = id.split('.')[0];
      const off = { switch: 'turn_off', siren: 'turn_off', input_boolean: 'turn_off', light: 'turn_off' };
      const [d, s] = { button: ['button', 'press'], input_button: ['input_button', 'press'], script: ['script', 'turn_on'], automation: ['automation', 'trigger'], scene: ['scene', 'turn_on'] }[dom]
        || (pressLike ? [dom, 'turn_on'] : off[dom] ? [dom, off[dom]] : ['homeassistant', 'turn_off']);
      this._hass.callService(d, s, { entity_id: id });
    }

    _compute() {
      const c = this._c;
      // UniFi: one event (or text) entity says smoke or co
      const usp = USP.has(c.model), sS = usp ? USP.calm(this._st(c.entity_smoke), c.entity_smoke) : this._st(c.entity_smoke), isCo = usp && !!sS && /^co$/i.test(sS.state);
      const coS = usp ? USP.calm(this._st(c.entity_co), c.entity_co) || (sS && { ...sS, state: isCo ? 'on' : this._ok(sS) ? 'off' : sS.state }) : this._st(c.entity_co);
      const smoke0 = this._on(sS, SMOKE_WORDS);
      // CO : binary_sensor, ou capteur en ppm comparé à co_threshold
      const coPpm = this._num(coS), coNumeric = !isNaN(coPpm) && !/^binary_sensor\./.test(c.entity_co || '');
      const co = coNumeric ? coPpm >= Number(c.co_threshold) : this._on(coS, ['co', 'carbon', 'monoxy', 'gas', 'gaz']);
      // niveau d'alarme (Shelly Gas : none / mild / heavy / test) et état du capteur (normal / warmup / fault)
      const aS = this._st(c.entity_alarm_state), av = this._ok(aS) ? String(aS.state).trim().toLowerCase() : '';
      const oS = this._st(c.entity_operation), ov = this._ok(oS) ? String(oS.state).trim().toLowerCase() : '';
      const heavy = /^(heavy|high|severe|alarm)$/.test(av), mild = /^(mild|low|light|warning|pre_?alarm)$/.test(av);
      const warmup = /^(warm_?up|warming_?up|init|initiali[sz]ing|preheat(ing)?)$/.test(ov);
      const test = this._on(this._st(c.entity_test), ['test', 'running', 'pending']) || /test/i.test(String(sS && sS.state)) || av === 'test';
      const smoke = smoke0 || heavy;
      const fault = this._on(this._st(c.entity_fault), ['fault', 'error', 'défaut', 'tamper', 'problem']) || /^(fault|error|failure|end_of_life)$/.test(ov);
      // batterie : capteur en %, ou binary_sensor battery (on = faible)
      const bS = this._st(c.entity_battery), bat = this._num(bS);
      const batBinary = !!bS && /^binary_sensor\./.test(c.entity_battery);
      const low = batBinary ? this._on(bS) : !isNaN(bat) && bat < Number(c.battery_low);
      // hors ligne : tous les capteurs (fumée, CO) muets, ou une partie seulement (l'autre ne doit pas faire croire que tout va bien)
      const ids = [c.entity_smoke, c.entity_co].filter(Boolean), dead = !this._ok(sS) && !this._ok(coS);
      const off = dead ? ids : ids.filter((i) => isOffline(this._hass, i)), partial = !dead && off.length > 0;
      const st = dead ? 'unavailable' : smoke ? 'alarm' : co ? 'co' : mild ? 'mild' : test ? 'test' : partial ? 'unavailable' : fault ? 'fault' : warmup ? 'warmup' : low ? 'low_battery' : 'ok';
      const vS = this._st(c.entity_valve), valveClosed = this._ok(vS) && /^(off|closed|closing)$/i.test(String(vS.state));
      return { st, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial };
    }

    _title() { return this._c.name || (USP.has(this._c.model) ? USP.title(this._c.model) : this._t('name')); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="sdtitle"></div><div class="badge" id="sdbadge"></div></div>
        ${USP.has(this._c.model) ? USP.svg(this._title()) : SVG(this._c.model, this._c.name || this._t('name'))}
        <div class="alert" id="sdalert"></div>
        <div class="ctl" id="sdctl"><button id="sdvalve"><ha-icon icon="mdi:valve"></ha-icon><span></span></button><button id="sdtest"><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span></span></button><button class="red" id="sdmute"><ha-icon icon="mdi:volume-off"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_smoke || this._c.entity_co));
      root.getElementById('sdtest').addEventListener('click', () => this._call(this._c.entity_test_button, true));
      root.getElementById('sdmute').addEventListener('click', () => this._call(this._c.entity_silence || this._c.entity_siren, false));
      // vanne de coupure (gaz) : bascule, comme sur la carte détecteur de fuite
      root.getElementById('sdvalve').addEventListener('click', () => {
        const id = this._c.entity_valve; if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        const run = () => this._hass.callService(['switch', 'valve', 'input_boolean'].includes(dom) ? dom : 'homeassistant', 'toggle', { entity_id: id });
        // réouverture de la vanne de gaz : confirmation « Annuler / OK », sauf confirm_actions: false (la fermeture reste immédiate)
        if (this._compute().valveClosed && this._c.confirm_actions !== false) window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run); else run();
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ since: c.entity_smoke, co_level: c.entity_co, battery: c.entity_battery, temperature: c.entity_temperature, level: c.entity_level }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial } = this._compute();
      const offline = st === 'unavailable' && off.length > 0;
      card.className = st + (offline ? ' offline' : '') + (offline && partial ? ' partial' : '') + (c.detector === 'gas' ? ' gas' : '') + (c.animations === false ? ' noanim' : '');
      r.getElementById('sdtitle').textContent = this._title();
      if (USP.has(c.model)) USP.draw(this, [[c.entity_smoke, 'smoke'], [c.entity_co, 'co'], [c.entity_battery, 'battery'], ...(Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id])]);
      const badge = r.getElementById('sdbadge');
      badge.textContent = this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';

      const al = r.getElementById('sdalert');
      al.textContent = st === 'alarm' ? this._t('alarm_at').replace('{t}', this._time(sS.last_changed))
        : st === 'co' ? (coNumeric ? this._t('co_ppm').replace('{n}', String(Math.round(coPpm))) : this._t('co_detected'))
          : st === 'mild' ? (isNaN(this._num(this._st(c.entity_level))) ? this._t('mild_detail') : this._t('mild_ppm').replace('{n}', String(Math.round(this._num(this._st(c.entity_level))))))
            : st === 'warmup' ? this._t('warmup_detail')
              : st === 'fault' ? this._t('fault_detail') : '';
      if (offline && window.applianceOfflineAlert) window.applianceOfflineAlert(al, this._hass, off, { t: (k) => this._t(k), lang: this._lang(), names: partial, time: c.show_offline_time });
      al.classList.toggle('on', !!al.textContent);

      // « Tester » hors alarme, « Couper l'alarme » seulement pendant une alarme
      const alarming = st === 'alarm' || st === 'co' || st === 'mild';
      const bt = r.getElementById('sdtest'), bm = r.getElementById('sdmute');
      const bv = r.getElementById('sdvalve');
      bv.classList.toggle('hide', !c.entity_valve);
      bv.classList.toggle('red', alarming && !valveClosed);
      bv.querySelector('span').textContent = this._t(valveClosed ? 'open_valve' : 'close_valve');
      bt.classList.toggle('hide', !c.entity_test_button || alarming);
      bm.classList.toggle('hide', !(c.entity_silence || c.entity_siren) || !alarming);
      bt.disabled = !!c.entity_test_button && isOffline(this._hass, c.entity_test_button);
      bt.querySelector('span').textContent = this._t('test_button');
      bm.querySelector('span').textContent = this._t('silence');
      r.getElementById('sdctl').classList.toggle('hide', c.show_buttons === false || (bt.classList.contains('hide') && bm.classList.contains('hide') && bv.classList.contains('hide')));

      const lvS = this._st(c.entity_level), tS = this._st(c.entity_temperature), tc = window.applianceTemp ? window.applianceTemp(this._hass, c) : null;
      const temp = this._num(tS), tempV = tc ? tc.conv(temp, tS) : temp;
      const V = {
        since: [c.entity_smoke, this._ok(sS) ? this._time(sS.last_changed) : '--', '', ''],
        co_level: [coNumeric || c.entity_co, coNumeric ? String(Math.round(coPpm)) : this._t(this._ok(coS) ? (st === 'co' ? 'co_detected_short' : 'ok') : 'unavailable'), coNumeric ? 'ppm' : '', st === 'co' ? 'bad' : ''],
        battery: [c.entity_battery, batBinary ? this._t(low ? 'low' : 'ok') : isNaN(bat) ? '--' : String(Math.round(bat)), batBinary ? '' : '%', low ? 'warn' : ''],
        level: [c.entity_level, isNaN(this._num(lvS)) ? '--' : (Math.round(this._num(lvS) * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), (lvS && lvS.attributes && lvS.attributes.unit_of_measurement) || '', st === 'alarm' ? 'bad' : st === 'mild' ? 'warn' : ''],
        temperature: [c.entity_temperature, isNaN(tempV) ? '--' : (Math.round(tempV * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), tc ? tc.unit : '°C', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', cls === 'bad'); el.classList.toggle('warn', cls === 'warn');
        el.querySelector('.lbl').textContent = this._l(k === 'since' && st === 'alarm' ? 'alarm_tile' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  register(TAG, ApplianceSmokeDetectorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSmokeDetectorCardEditor extends HTMLElement {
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
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'cylinder', label: tr.model_cylinder }, { value: 'round', label: tr.model_round }, { value: 'plug', label: tr.model_plug || T.en.model_plug }, ...USP.options('unifi_smoke_co')] } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        { name: 'detector', selector: { select: { mode: 'dropdown', options: [{ value: 'smoke', label: tr.name }, { value: 'gas', label: tr.gas_name || T.en.gas_name }] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_smoke', ['binary_sensor', 'sensor', 'input_boolean', 'switch', 'event']),
        ent('entity_co', ['binary_sensor', 'sensor']),
        { name: 'co_threshold', default: 50, selector: { number: { min: 1, max: 1000, step: 1, mode: 'box', unit_of_measurement: 'ppm' } } },
        ent('entity_test', ['binary_sensor', 'sensor', 'input_boolean']),
        ent('entity_alarm_state', 'sensor'),
        ent('entity_operation', 'sensor'),
        ent('entity_test_button', ['button', 'input_button', 'script', 'switch']),
        ent('entity_silence', ['button', 'input_button', 'switch', 'siren', 'script', 'input_boolean']),
        ent('entity_siren', 'siren'),
        ent('entity_level', 'sensor'),
        ent('entity_valve', ['valve', 'switch', 'input_boolean']),
        ent('entity_fault', 'binary_sensor'),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('entity_temperature', 'sensor'),
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_offline_time'), bool('show_since'), bool('show_co'), bool('show_battery'), bool('show_temperature'), bool('show_level'), bool('show_buttons'), bool('animations')] },
      ].filter(Boolean);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  register(TAG + '-editor', ApplianceSmokeDetectorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur de fumée ou de gaz animé (2 modèles) : alarme, CO, test, pile faible, défaut, boutons Tester et Couper l\'alarme.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smoke-detector.md',
  });
})();

})();
