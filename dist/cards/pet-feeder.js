/* Carte « Distributeur de croquettes » — custom:appliance-pet-feeder-card
 * Distributeur connecté (Aqara Smart Pet Feeder C1 via Zigbee2MQTT, Petlibro, PETKIT…) : photo détourée de l'Aqara C1.
 * Entités (toutes facultatives) : distribution (select / button / switch), source de la dernière distribution, taille de la portion,
 * portions et poids du jour, erreur, indicateur LED, sécurité enfant, mode (manuel / programmé), portions réglées, poids d'une portion.
 * Animations : croquettes qui tombent de la trappe dans la gamelle pendant la distribution, tas de croquettes qui grossit avec les
 * portions du jour, écran qui s'allume, voyant rouge qui clignote en cas d'erreur, cadenas affiché quand la sécurité enfant est active.
 * Réserve de croquettes (facultatif) : `entity_level` (grammes restants ou %) + `hopper_capacity` → tuiles Réserve et
 * Autonomie (jours), alerte sous `food_low` %, bouton Remplir (remet `entity_level` à la capacité).
 * PETKIT Fresh Element Solo (`model: petkit_solo`) : distribution par champ texte en grammes (`feed_amount`), `entity_feeding`,
 * `entity_planned`, `entity_schedule`, `entity_desiccant` + `entity_desiccant_reset`.
 * États : ready, feeding, error, unavailable.
 */
(() => {
  // Explicitly mapped Sure Petcare reports only. Reject stale or incompatible entities.
  function sureRead(h, id, cls) {
    const e = h?.states?.[id], a = e?.attributes, platform = h?.entities?.[id]?.platform;
    if (!e || a?.assumed_state || a?.restored || (platform && platform !== 'surepetcare')) return;
    if (cls && a?.device_class !== cls) return;
    if (cls === 'battery' && a.unit_of_measurement !== '%') return;
    return e.state;
  }
  const TAG = 'appliance-pet-feeder-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Pet feeder","ready":"Ready","feeding":"Feeding","error":"Error","unavailable":"Unavailable","feed":"Feed","led":"LED indicator","child_lock":"Child lock","portions":"Portions","weight":"Weight","serving":"Serving","source":"Last feed","mode":"Mode","level":"Hopper","autonomy":"Autonomy","desiccant":"Desiccant","last_feed":"Last meal","refill":"Refill","low_food":"Food running low","days_short":"days","portions_unit":"portions","v_schedule":"Schedule","v_manual":"Manual","v_remote":"Remote","v_unknown":"Unknown","v_none":"None","v_normal":"Normal","v_low":"Low","v_empty":"Empty","schedule":"Feeding schedule","reset_desiccant":"Reset desiccant","confirm_desiccant":"Desiccant replaced? Reset the counter?"},"cs":{"name":"Krmítko pro mazlíčky","ready":"Připraveno","feeding":"Krmí","error":"Chyba","unavailable":"Nedostupné","feed":"Nakrmit","led":"Indikátor LED","child_lock":"Dětský zámek","portions":"Porce","weight":"Hmotnost","serving":"Dávka","source":"Poslední krmení","mode":"Režim","level":"Zásobník","autonomy":"Výdrž","desiccant":"Vysoušedlo","last_feed":"Poslední krmení","refill":"Doplnit","low_food":"Dochází krmivo","days_short":"dní","portions_unit":"porcí","v_schedule":"Plán","v_manual":"Ručně","v_remote":"Na dálku","v_unknown":"Neznámé","v_none":"Žádné","v_normal":"Normální","v_low":"Nízký","v_empty":"Prázdný","schedule":"Plán krmení","reset_desiccant":"Resetovat vysoušedlo","confirm_desiccant":"Vysoušedlo vyměněno? Resetovat počítadlo?"},"da":{"name":"Foderautomat","ready":"Klar","feeding":"Fodrer","error":"Fejl","unavailable":"Utilgængelig","feed":"Fodr","led":"LED-indikator","child_lock":"Børnesikring","portions":"Portioner","weight":"Vægt","serving":"Portion","source":"Seneste fodring","mode":"Tilstand","level":"Beholder","autonomy":"Rækkevidde","desiccant":"Tørremiddel","last_feed":"Sidste måltid","refill":"Påfyld","low_food":"Foderet er ved at løbe tør","days_short":"dage","portions_unit":"portioner","v_schedule":"Tidsplan","v_manual":"Manuel","v_remote":"Fjernstyret","v_unknown":"Ukendt","v_none":"Ingen","v_normal":"Normal","v_low":"Lav","v_empty":"Tom","schedule":"Fodringsplan","reset_desiccant":"Nulstil tørremiddel","confirm_desiccant":"Tørremiddel udskiftet? Nulstil tælleren?"},"de":{"name":"Futterautomat","ready":"Bereit","feeding":"Füttert","error":"Fehler","unavailable":"Nicht verfügbar","feed":"Füttern","led":"LED-Anzeige","child_lock":"Kindersicherung","portions":"Portionen","weight":"Gewicht","serving":"Portionsgröße","source":"Letzte Fütterung","mode":"Modus","level":"Futterbehälter","autonomy":"Reichweite","desiccant":"Trockenmittel","last_feed":"Letzte Mahlzeit","refill":"Nachfüllen","low_food":"Futter wird knapp","days_short":"Tage","portions_unit":"Portionen","v_schedule":"Zeitplan","v_manual":"Manuell","v_remote":"Fernbedienung","v_unknown":"Unbekannt","v_none":"Keine","v_normal":"Normal","v_low":"Niedrig","v_empty":"Leer","schedule":"Fütterungsplan","reset_desiccant":"Trockenmittel zurücksetzen","confirm_desiccant":"Trockenmittel ersetzt? Zähler zurücksetzen?"},"es":{"name":"Comedero para mascotas","ready":"Listo","feeding":"Dispensando","error":"Error","unavailable":"No disponible","feed":"Dispensar","led":"Indicador LED","child_lock":"Bloqueo infantil","portions":"Porciones","weight":"Peso","serving":"Ración","source":"Última comida","mode":"Modo","level":"Tolva","autonomy":"Autonomía","desiccant":"Desecante","last_feed":"Última comida","refill":"Rellenar","low_food":"Queda poca comida","days_short":"días","portions_unit":"porciones","v_schedule":"Programada","v_manual":"Manual","v_remote":"Remota","v_unknown":"Desconocida","v_none":"Ninguna","v_normal":"Normal","v_low":"Bajo","v_empty":"Vacío","schedule":"Horario de comidas","reset_desiccant":"Restablecer desecante","confirm_desiccant":"¿Desecante sustituido? ¿Restablecer el contador?"},"fr":{"name":"Distributeur de croquettes","ready":"Prêt","feeding":"Distribution","error":"Erreur","unavailable":"Indisponible","feed":"Nourrir","led":"Voyant LED","child_lock":"Sécurité enfant","portions":"Portions","weight":"Poids","serving":"Portion","source":"Dernière","mode":"Mode","level":"Réserve","autonomy":"Autonomie","desiccant":"Déshydratant","last_feed":"Dernier repas","refill":"Remplir","low_food":"Réserve de croquettes basse","days_short":"jours","portions_unit":"portions","v_schedule":"Programmé","v_manual":"Manuel","v_remote":"À distance","v_unknown":"Inconnu","v_none":"Aucune","v_normal":"Normal","v_low":"Bas","v_empty":"Vide","schedule":"Programme des repas","reset_desiccant":"Réinitialiser le déshydratant","confirm_desiccant":"Déshydratant remplacé ? Réinitialiser le compteur ?"},"hu":{"name":"Kisállat-etető","ready":"Kész","feeding":"Etetés","error":"Hiba","unavailable":"Nem elérhető","feed":"Etetés","led":"LED jelzőfény","child_lock":"Gyerekzár","portions":"Adagok","weight":"Tömeg","serving":"Adagméret","source":"Utolsó etetés","mode":"Mód","level":"Tartály","autonomy":"Üzemidő","desiccant":"Nedvszívó","last_feed":"Utolsó etetés","refill":"Újratöltés","low_food":"Fogyóban az eledel","days_short":"nap","portions_unit":"adag","v_schedule":"Ütemezés","v_manual":"Kézi","v_remote":"Távoli","v_unknown":"Ismeretlen","v_none":"Nincs","v_normal":"Normál","v_low":"Alacsony","v_empty":"Üres","schedule":"Etetési ütemterv","reset_desiccant":"Nedvszívó visszaállítása","confirm_desiccant":"Nedvszívó kicserélve? Visszaállítja a számlálót?"},"it":{"name":"Distributore per animali","ready":"Pronto","feeding":"Erogazione","error":"Errore","unavailable":"Non disponibile","feed":"Eroga","led":"LED indicatore","child_lock":"Blocco bambini","portions":"Porzioni","weight":"Peso","serving":"Porzione","source":"Ultima erogazione","mode":"Modalità","level":"Tramoggia","autonomy":"Autonomia","desiccant":"Essiccante","last_feed":"Ultimo pasto","refill":"Riempimento","low_food":"Cibo in esaurimento","days_short":"giorni","portions_unit":"porzioni","v_schedule":"Programmata","v_manual":"Manuale","v_remote":"Da remoto","v_unknown":"Sconosciuta","v_none":"Nessuna","v_normal":"Normale","v_low":"Basso","v_empty":"Vuoto","schedule":"Programma pasti","reset_desiccant":"Reimposta essiccante","confirm_desiccant":"Essiccante sostituito? Reimpostare il contatore?"},"nb":{"name":"Automatisk matmater","ready":"Klar","feeding":"Mater","error":"Feil","unavailable":"Utilgjengelig","feed":"Mat","led":"LED-indikator","child_lock":"Barnesikring","portions":"Porsjoner","weight":"Vekt","serving":"Servering","source":"Siste fôring","mode":"Modus","level":"Beholder","autonomy":"Rekkevidde","desiccant":"Tørkemiddel","last_feed":"Siste måltid","refill":"Fyll på","low_food":"Lite mat igjen","days_short":"dager","portions_unit":"porsjoner","v_schedule":"Tidsplan","v_manual":"Manuell","v_remote":"Fjernstyrt","v_unknown":"Ukjent","v_none":"Ingen","v_normal":"Normal","v_low":"Lav","v_empty":"Tom","schedule":"Fôringsplan","reset_desiccant":"Nullstill tørkemiddel","confirm_desiccant":"Tørkemiddel byttet? Nullstille telleren?"},"nl":{"name":"Voerautomaat","ready":"Gereed","feeding":"Voeren","error":"Fout","unavailable":"Niet beschikbaar","feed":"Voeren","led":"Led-indicator","child_lock":"Kinderslot","portions":"Porties","weight":"Gewicht","serving":"Portie","source":"Laatste voeding","mode":"Modus","level":"Voorraadbak","autonomy":"Autonomie","desiccant":"Droogmiddel","last_feed":"Laatste maaltijd","refill":"Bijvullen","low_food":"Voer raakt op","days_short":"dagen","portions_unit":"porties","v_schedule":"Schema","v_manual":"Handmatig","v_remote":"Op afstand","v_unknown":"Onbekend","v_none":"Geen","v_normal":"Normaal","v_low":"Laag","v_empty":"Leeg","schedule":"Voerschema","reset_desiccant":"Droogmiddel resetten","confirm_desiccant":"Droogmiddel vervangen? Teller resetten?"},"pl":{"name":"Karmnik dla zwierząt","ready":"Gotowy","feeding":"Karmienie","error":"Błąd","unavailable":"Niedostępny","feed":"Nakarm","led":"Wskaźnik LED","child_lock":"Blokada rodzicielska","portions":"Porcje","weight":"Waga","serving":"Porcja","source":"Ostatnie karmienie","mode":"Tryb","level":"Zasobnik","autonomy":"Autonomia","desiccant":"Pochłaniacz wilgoci","last_feed":"Ostatni posiłek","refill":"Uzupełnij","low_food":"Kończy się karma","days_short":"dni","portions_unit":"porcji","v_schedule":"Harmonogram","v_manual":"Ręcznie","v_remote":"Zdalnie","v_unknown":"Nieznane","v_none":"Brak","v_normal":"Normalny","v_low":"Niski","v_empty":"Pusty","schedule":"Harmonogram karmienia","reset_desiccant":"Zresetuj pochłaniacz","confirm_desiccant":"Pochłaniacz wymieniony? Zresetować licznik?"},"pt-BR":{"name":"Alimentador de animais","ready":"Pronto","feeding":"Alimentando","error":"Erro","unavailable":"Indisponível","feed":"Alimentar","led":"Indicador LED","child_lock":"Bloqueio infantil","portions":"Porções","weight":"Peso","serving":"Refeição","source":"Última alimentação","mode":"Modo","level":"Reservatório","autonomy":"Autonomia","desiccant":"Dessecante","last_feed":"Última refeição","refill":"Reabastecer","low_food":"Pouco alimento","days_short":"dias","portions_unit":"porções","v_schedule":"Horário","v_manual":"Manual","v_remote":"Remoto","v_unknown":"Desconhecido","v_none":"Nenhum","v_normal":"Normal","v_low":"Baixo","v_empty":"Vazio","schedule":"Programação das refeições","reset_desiccant":"Redefinir dessecante","confirm_desiccant":"Dessecante trocado? Redefinir o contador?"},"pt-PT":{"name":"Alimentador de animais","ready":"Pronto","feeding":"A alimentar","error":"Erro","unavailable":"Indisponível","feed":"Alimentar","led":"Indicador LED","child_lock":"Bloqueio infantil","portions":"Porções","weight":"Peso","serving":"Refeição","source":"Última alimentação","mode":"Modo","level":"Reservatório","autonomy":"Autonomia","desiccant":"Dessecante","last_feed":"Última refeição","refill":"Reabastecer","low_food":"Pouco alimento","days_short":"dias","portions_unit":"porções","v_schedule":"Horário","v_manual":"Manual","v_remote":"Remoto","v_unknown":"Desconhecido","v_none":"Nenhum","v_normal":"Normal","v_low":"Baixo","v_empty":"Vazio","schedule":"Programação das refeições","reset_desiccant":"Repor dessecante","confirm_desiccant":"Dessecante substituído? Repor o contador?"},"ro":{"name":"Hrănitor pentru animale","ready":"Gata","feeding":"Hrănire","error":"Eroare","unavailable":"Indisponibil","feed":"Hrănește","led":"Indicator LED","child_lock":"Blocare pentru copii","portions":"Porții","weight":"Greutate","serving":"Porție","source":"Ultima hrănire","mode":"Mod","level":"Buncăr","autonomy":"Autonomie","desiccant":"Desicant","last_feed":"Ultima masă","refill":"Reumple","low_food":"Hrană pe sfârșite","days_short":"zile","portions_unit":"porții","v_schedule":"Program","v_manual":"Manual","v_remote":"La distanță","v_unknown":"Necunoscut","v_none":"Niciuna","v_normal":"Normal","v_low":"Scăzut","v_empty":"Gol","schedule":"Program de hrănire","reset_desiccant":"Resetează desicantul","confirm_desiccant":"Desicant înlocuit? Resetezi contorul?"},"ru":{"name":"Умная кормушка","ready":"Готова","feeding":"Кормление","error":"Ошибка","unavailable":"Недоступно","feed":"Покормить","led":"Светодиод","child_lock":"Защита от детей","portions":"Порции","weight":"Вес","serving":"Порция","source":"Последнее кормление","mode":"Режим","level":"Бункер","autonomy":"Запас","desiccant":"Влагопоглотитель","last_feed":"Последнее кормление","refill":"Досыпать","low_food":"Корм заканчивается","days_short":"дн.","portions_unit":"порц.","v_schedule":"По расписанию","v_manual":"Вручную","v_remote":"Удалённо","v_unknown":"Неизвестно","v_none":"Нет","v_normal":"Норма","v_low":"Мало","v_empty":"Пусто","schedule":"Расписание кормления","reset_desiccant":"Сбросить влагопоглотитель","confirm_desiccant":"Влагопоглотитель заменён? Сбросить счётчик?"},"sr":{"name":"Хранилица за љубимце","ready":"Спремно","feeding":"Храњење","error":"Грешка","unavailable":"Недоступно","feed":"Нахрани","led":"LED индикатор","child_lock":"Заштита за децу","portions":"Порције","weight":"Тежина","serving":"Оброк","source":"Последње храњење","mode":"Режим","level":"Спремник","autonomy":"Залиха","desiccant":"Средство против влаге","last_feed":"Последњи оброк","refill":"Допуните","low_food":"Понестаје хране","days_short":"дана","portions_unit":"порције","v_schedule":"Распоред","v_manual":"Ручно","v_remote":"Даљински","v_unknown":"Непознато","v_none":"Нема","v_normal":"Нормално","v_low":"Ниско","v_empty":"Празно","schedule":"Распоред храњења","reset_desiccant":"Ресетуј средство против влаге","confirm_desiccant":"Средство против влаге је замењено? Ресетовати бројач?"},"sr-Latn":{"name":"Hranilica za ljubimce","ready":"Spremno","feeding":"Hranjenje","error":"Greška","unavailable":"Nedostupno","feed":"Nahrani","led":"LED indikator","child_lock":"Zaštita za decu","portions":"Porcije","weight":"Težina","serving":"Obrok","source":"Poslednje hranjenje","mode":"Režim","level":"Spremnik","autonomy":"Zaliha","desiccant":"Sredstvo protiv vlage","last_feed":"Poslednji obrok","refill":"Dopunite","low_food":"Ponestaje hrane","days_short":"dana","portions_unit":"porcije","v_schedule":"Raspored","v_manual":"Ručno","v_remote":"Daljinski","v_unknown":"Nepoznato","v_none":"Nema","v_normal":"Normalno","v_low":"Nisko","v_empty":"Prazno","schedule":"Raspored hranjenja","reset_desiccant":"Resetuj sredstvo protiv vlage","confirm_desiccant":"Sredstvo protiv vlage je zamenjeno? Resetovati brojač?"},"sv":{"name":"Djurmatare","ready":"Redo","feeding":"Matar","error":"Fel","unavailable":"Otillgänglig","feed":"Mata","led":"LED-indikator","child_lock":"Barnlås","portions":"Portioner","weight":"Vikt","serving":"Servering","source":"Senaste matning","mode":"Läge","level":"Behållare","autonomy":"Räckvidd","desiccant":"Torkmedel","last_feed":"Senaste måltid","refill":"Fyll på","low_food":"Maten håller på att ta slut","days_short":"dagar","portions_unit":"portioner","v_schedule":"Schema","v_manual":"Manuell","v_remote":"Fjärr","v_unknown":"Okänd","v_none":"Ingen","v_normal":"Normal","v_low":"Låg","v_empty":"Tom","schedule":"Matningsschema","reset_desiccant":"Återställ torkmedel","confirm_desiccant":"Torkmedel bytt? Återställa räknaren?"},"tr":{"name":"Mama kabı","ready":"Hazır","feeding":"Besliyor","error":"Hata","unavailable":"Kullanılamıyor","feed":"Besle","led":"LED göstergesi","child_lock":"Çocuk kilidi","portions":"Porsiyon","weight":"Ağırlık","serving":"Porsiyon boyutu","source":"Son besleme","mode":"Mod","level":"Hazne","autonomy":"Kalan süre","desiccant":"Nem alıcı","last_feed":"Son öğün","refill":"Doldur","low_food":"Mama azalıyor","days_short":"gün","portions_unit":"porsiyon","v_schedule":"Zamanlama","v_manual":"Manuel","v_remote":"Uzaktan","v_unknown":"Bilinmiyor","v_none":"Yok","v_normal":"Normal","v_low":"Düşük","v_empty":"Boş","schedule":"Besleme programı","reset_desiccant":"Nem alıcıyı sıfırla","confirm_desiccant":"Nem alıcı değiştirildi mi? Sayaç sıfırlansın mı?"},"uk":{"name":"Годівниця для тварин","ready":"Готово","feeding":"Годування","error":"Помилка","unavailable":"Недоступно","feed":"Нагодувати","led":"LED-індикатор","child_lock":"Захист від дітей","portions":"Порції","weight":"Вага","serving":"Порція","source":"Останнє годування","mode":"Режим","level":"Бункер","autonomy":"Автономність","desiccant":"Вологопоглинач","last_feed":"Останнє годування","refill":"Поповнити","low_food":"Корм закінчується","days_short":"дн.","portions_unit":"порцій","v_schedule":"За розкладом","v_manual":"Вручну","v_remote":"Віддалено","v_unknown":"Невідомо","v_none":"Немає","v_normal":"Норма","v_low":"Мало","v_empty":"Порожньо","schedule":"Розклад годування","reset_desiccant":"Скинути вологопоглинач","confirm_desiccant":"Вологопоглинач замінено? Скинути лічильник?"}};
  // Reuse the existing native connectivity and battery translations in every supported language.
  const GT = {"en":{"name":"Home automation gateway","online":"Online","offline":"Offline","unavailable":"Unavailable","update":"Update","devices":"Devices","devices_offline":"Offline devices","firmware":"Firmware","restart":"Restart","restart_confirm":"Restart the gateway? Its devices will be briefly unavailable.","f_model":"Gateway model","f_entity":"Gateway entity (connectivity binary_sensor, or any entity of the gateway)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none to turn off)","f_entity_update":"Firmware update (update)","f_entity_version":"Firmware version (sensor)","f_entity_devices":"Devices count (sensor, optional)","f_entity_restart":"Restart (button)","f_color":"LED colour","f_show_devices":"Show the device tiles","on_battery":"On battery","unknown":"Unavailable"},"cs":{"name":"Brána chytré domácnosti","online":"Online","offline":"Offline","unavailable":"Nedostupné","update":"Aktualizace","devices":"Zařízení","devices_offline":"Zařízení offline","firmware":"Firmware","restart":"Restartovat","restart_confirm":"Restartovat bránu? Její zařízení budou krátce nedostupná.","f_model":"Model brány","f_entity":"Entita brány (binary_sensor připojení nebo libovolná entita brány)","f_integration":"Integrace (overkiz, hue, netatmo, zwave_js…; none pro vypnutí)","f_entity_update":"Aktualizace firmwaru (update)","f_entity_version":"Verze firmwaru (sensor)","f_entity_devices":"Počet zařízení (sensor, volitelné)","f_entity_restart":"Restart (button)","f_color":"Barva LED","f_show_devices":"Zobrazit dlaždice zařízení","on_battery":"Na baterii","unknown":"Nedostupné"},"da":{"name":"Smart home-gateway","online":"Online","offline":"Offline","unavailable":"Utilgængelig","update":"Opdatering","devices":"Enheder","devices_offline":"Enheder offline","firmware":"Firmware","restart":"Genstart","restart_confirm":"Genstart gatewayen? Dens enheder vil være utilgængelige et øjeblik.","f_model":"Gatewaymodel","f_entity":"Gateway-entitet (forbindelses-binary_sensor eller en vilkårlig entitet fra gatewayen)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none for at slå fra)","f_entity_update":"Firmwareopdatering (update)","f_entity_version":"Firmwareversion (sensor)","f_entity_devices":"Antal enheder (sensor, valgfri)","f_entity_restart":"Genstart (button)","f_color":"LED-farve","f_show_devices":"Vis enhedsfelterne","on_battery":"På batteri","unknown":"Utilgængelig"},"de":{"name":"Smart-Home-Gateway","online":"Online","offline":"Offline","unavailable":"Nicht verfügbar","update":"Update","devices":"Geräte","devices_offline":"Geräte offline","firmware":"Firmware","restart":"Neustart","restart_confirm":"Gateway neu starten? Die Geräte sind kurz nicht erreichbar.","f_model":"Gateway-Modell","f_entity":"Gateway-Entität (Verbindungs-binary_sensor oder eine beliebige Entität des Gateways)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none zum Ausschalten)","f_entity_update":"Firmware-Update (update)","f_entity_version":"Firmware-Version (sensor)","f_entity_devices":"Anzahl der Geräte (sensor, optional)","f_entity_restart":"Neustart (button)","f_color":"LED-Farbe","f_show_devices":"Gerätekacheln anzeigen","on_battery":"Im Akkubetrieb","unknown":"Nicht verfügbar"},"es":{"name":"Pasarela domótica","online":"En línea","offline":"Sin conexión","unavailable":"No disponible","update":"Actualización","devices":"Dispositivos","devices_offline":"Dispositivos sin conexión","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"¿Reiniciar la pasarela? Sus dispositivos no estarán disponibles durante unos instantes.","f_model":"Modelo de pasarela","f_entity":"Entidad de la pasarela (binary_sensor de conectividad, o cualquier entidad de la pasarela)","f_integration":"Integración (overkiz, hue, netatmo, zwave_js…; none para desactivar)","f_entity_update":"Actualización de firmware (update)","f_entity_version":"Versión de firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Color de los LED","f_show_devices":"Mostrar las casillas de dispositivos","on_battery":"Con batería","unknown":"No disponible"},"fr":{"name":"Passerelle domotique","online":"En ligne","offline":"Hors ligne","unavailable":"Indisponible","update":"Mise à jour","devices":"Appareils","devices_offline":"Appareils hors ligne","firmware":"Micrologiciel","restart":"Redémarrer","restart_confirm":"Redémarrer la passerelle ? Ses appareils seront brièvement indisponibles.","f_model":"Modèle de passerelle","f_entity":"Entité de la passerelle (binary_sensor de connectivité, ou toute entité de la passerelle)","f_integration":"Intégration (overkiz, hue, netatmo, zwave_js… ; none pour désactiver)","f_entity_update":"Mise à jour du micrologiciel (update)","f_entity_version":"Version du micrologiciel (sensor)","f_entity_devices":"Nombre d'appareils (sensor, facultatif)","f_entity_restart":"Redémarrer (button)","f_color":"Couleur des voyants","f_show_devices":"Afficher les tuiles des appareils","on_battery":"Sur batterie","unknown":"Indisponible"},"hu":{"name":"Okosotthon-átjáró","online":"Online","offline":"Offline","unavailable":"Nem elérhető","update":"Frissítés","devices":"Eszközök","devices_offline":"Offline eszközök","firmware":"Firmware","restart":"Újraindítás","restart_confirm":"Újraindítod az átjárót? Az eszközei rövid ideig nem lesznek elérhetők.","f_model":"Átjáró típusa","f_entity":"Átjáró entitás (kapcsolat binary_sensor vagy az átjáró bármely entitása)","f_integration":"Integráció (overkiz, hue, netatmo, zwave_js…; none a kikapcsoláshoz)","f_entity_update":"Firmware-frissítés (update)","f_entity_version":"Firmware-verzió (sensor)","f_entity_devices":"Eszközök száma (sensor, opcionális)","f_entity_restart":"Újraindítás (button)","f_color":"LED színe","f_show_devices":"Eszközcsempék megjelenítése","on_battery":"Akkumulátorról","unknown":"Nem elérhető"},"it":{"name":"Gateway domotico","online":"Online","offline":"Offline","unavailable":"Non disponibile","update":"Aggiornamento","devices":"Dispositivi","devices_offline":"Dispositivi offline","firmware":"Firmware","restart":"Riavvia","restart_confirm":"Riavviare il gateway? I suoi dispositivi saranno brevemente non disponibili.","f_model":"Modello del gateway","f_entity":"Entità del gateway (binary_sensor di connessione o qualsiasi entità del gateway)","f_integration":"Integrazione (overkiz, hue, netatmo, zwave_js…; none per disattivare)","f_entity_update":"Aggiornamento firmware (update)","f_entity_version":"Versione firmware (sensor)","f_entity_devices":"Numero di dispositivi (sensor, facoltativo)","f_entity_restart":"Riavvio (button)","f_color":"Colore del LED","f_show_devices":"Mostra i riquadri dei dispositivi","on_battery":"A batteria","unknown":"Non disponibile"},"nb":{"name":"Smarthus-gateway","online":"Tilkoblet","offline":"Frakoblet","unavailable":"Utilgjengelig","update":"Oppdatering","devices":"Enheter","devices_offline":"Frakoblede enheter","firmware":"Fastvare","restart":"Start på nytt","restart_confirm":"Starte gatewayen på nytt? Enhetene blir utilgjengelige en kort stund.","f_model":"Gatewaymodell","f_entity":"Gateway-entitet (tilkoblings-binary_sensor eller en hvilken som helst entitet fra gatewayen)","f_integration":"Integrasjon (overkiz, hue, netatmo, zwave_js…; none for å slå av)","f_entity_update":"Fastvareoppdatering (update)","f_entity_version":"Fastvareversjon (sensor)","f_entity_devices":"Antall enheter (sensor, valgfritt)","f_entity_restart":"Omstart (button)","f_color":"LED-farge","f_show_devices":"Vis enhetsflisene","on_battery":"På batteri","unknown":"Utilgjengelig"},"nl":{"name":"Domoticagateway","online":"Online","offline":"Offline","unavailable":"Niet beschikbaar","update":"Update","devices":"Apparaten","devices_offline":"Apparaten offline","firmware":"Firmware","restart":"Herstarten","restart_confirm":"Gateway herstarten? De apparaten zijn even niet bereikbaar.","f_model":"Gatewaymodel","f_entity":"Gateway-entiteit (verbindings-binary_sensor of een willekeurige entiteit van de gateway)","f_integration":"Integratie (overkiz, hue, netatmo, zwave_js…; none om uit te schakelen)","f_entity_update":"Firmware-update (update)","f_entity_version":"Firmwareversie (sensor)","f_entity_devices":"Aantal apparaten (sensor, optioneel)","f_entity_restart":"Herstarten (button)","f_color":"Ledkleur","f_show_devices":"Apparaattegels tonen","on_battery":"Op batterij","unknown":"Niet beschikbaar"},"pl":{"name":"Bramka inteligentnego domu","online":"Online","offline":"Offline","unavailable":"Niedostępna","update":"Aktualizacja","devices":"Urządzenia","devices_offline":"Urządzenia offline","firmware":"Oprogramowanie","restart":"Uruchom ponownie","restart_confirm":"Uruchomić ponownie bramkę? Jej urządzenia będą przez chwilę niedostępne.","f_model":"Model bramki","f_entity":"Encja bramki (binary_sensor połączenia lub dowolna encja bramki)","f_integration":"Integracja (overkiz, hue, netatmo, zwave_js…; none, aby wyłączyć)","f_entity_update":"Aktualizacja oprogramowania (update)","f_entity_version":"Wersja oprogramowania (sensor)","f_entity_devices":"Liczba urządzeń (sensor, opcjonalnie)","f_entity_restart":"Ponowne uruchomienie (button)","f_color":"Kolor diody LED","f_show_devices":"Pokaż kafelki urządzeń","on_battery":"Na baterii","unknown":"Niedostępny"},"pt-BR":{"name":"Gateway de automação","online":"Online","offline":"Offline","unavailable":"Indisponível","update":"Atualização","devices":"Dispositivos","devices_offline":"Dispositivos offline","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"Reiniciar o gateway? Seus dispositivos ficarão indisponíveis por alguns instantes.","f_model":"Modelo do gateway","f_entity":"Entidade do gateway (binary_sensor de conectividade, ou qualquer entidade do gateway)","f_integration":"Integração (overkiz, hue, netatmo, zwave_js…; none para desativar)","f_entity_update":"Atualização de firmware (update)","f_entity_version":"Versão do firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Cor dos LEDs","f_show_devices":"Mostrar os blocos de dispositivos","on_battery":"Na bateria","unknown":"Indisponível"},"pt-PT":{"name":"Gateway domótico","online":"Online","offline":"Offline","unavailable":"Indisponível","update":"Atualização","devices":"Dispositivos","devices_offline":"Dispositivos offline","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"Reiniciar o gateway? Os seus dispositivos ficarão indisponíveis por instantes.","f_model":"Modelo do gateway","f_entity":"Entidade do gateway (binary_sensor de conectividade, ou qualquer entidade do gateway)","f_integration":"Integração (overkiz, hue, netatmo, zwave_js…; none para desativar)","f_entity_update":"Atualização de firmware (update)","f_entity_version":"Versão do firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Cor dos LED","f_show_devices":"Mostrar os mosaicos de dispositivos","on_battery":"A bateria","unknown":"Indisponível"},"ro":{"name":"Gateway casă inteligentă","online":"Online","offline":"Offline","unavailable":"Indisponibil","update":"Actualizare","devices":"Dispozitive","devices_offline":"Dispozitive offline","firmware":"Firmware","restart":"Repornire","restart_confirm":"Reporniți gateway-ul? Dispozitivele sale vor fi indisponibile pentru scurt timp.","f_model":"Model gateway","f_entity":"Entitatea gateway-ului (binary_sensor de conexiune sau orice entitate a gateway-ului)","f_integration":"Integrare (overkiz, hue, netatmo, zwave_js…; none pentru dezactivare)","f_entity_update":"Actualizare firmware (update)","f_entity_version":"Versiune firmware (sensor)","f_entity_devices":"Număr de dispozitive (sensor, opțional)","f_entity_restart":"Repornire (button)","f_color":"Culoare LED","f_show_devices":"Afișează plăcile dispozitivelor","on_battery":"Pe baterie","unknown":"Indisponibil"},"ru":{"name":"Шлюз умного дома","online":"В сети","offline":"Не в сети","unavailable":"Недоступно","update":"Обновление","devices":"Устройства","devices_offline":"Устройства не в сети","firmware":"Прошивка","restart":"Перезагрузить","restart_confirm":"Перезагрузить шлюз? Его устройства ненадолго станут недоступны.","f_model":"Модель шлюза","f_entity":"Сущность шлюза (binary_sensor подключения или любая сущность шлюза)","f_integration":"Интеграция (overkiz, hue, netatmo, zwave_js…; none — отключить)","f_entity_update":"Обновление прошивки (update)","f_entity_version":"Версия прошивки (sensor)","f_entity_devices":"Число устройств (sensor, необязательно)","f_entity_restart":"Перезагрузка (button)","f_color":"Цвет индикаторов","f_show_devices":"Показывать плитки устройств","on_battery":"От батареи","unknown":"Недоступно"},"sr":{"name":"Гејтвеј за кућну аутоматизацију","online":"На мрежи","offline":"Ван мреже","unavailable":"Недоступно","update":"Ажурирање","devices":"Уређаји","devices_offline":"Уређаји ван мреже","firmware":"Фирмвер","restart":"Поново покрени","restart_confirm":"Поново покренути гејтвеј? Његови уређаји ће накратко бити недоступни.","f_model":"Модел гејтвеја","f_entity":"Ентитет гејтвеја (binary_sensor повезаности или било који ентитет гејтвеја)","f_integration":"Интеграција (overkiz, hue, netatmo, zwave_js…; none за искључивање)","f_entity_update":"Ажурирање фирмвера (update)","f_entity_version":"Верзија фирмвера (сензор)","f_entity_devices":"Број уређаја (сензор, опционо)","f_entity_restart":"Поновно покретање (дугме)","f_color":"Боја LED-а","f_show_devices":"Прикажи плочице уређаја","on_battery":"На батерији","unknown":"Недоступно"},"sr-Latn":{"name":"Gejtvej za kućnu automatizaciju","online":"Na mreži","offline":"Van mreže","unavailable":"Nedostupno","update":"Ažuriranje","devices":"Uređaji","devices_offline":"Uređaji van mreže","firmware":"Firmver","restart":"Ponovo pokreni","restart_confirm":"Ponovo pokrenuti gejtvej? Njegovi uređaji će nakratko biti nedostupni.","f_model":"Model gejtveja","f_entity":"Entitet gejtveja (binary_sensor povezanosti ili bilo koji entitet gejtveja)","f_integration":"Integracija (overkiz, hue, netatmo, zwave_js…; none za isključivanje)","f_entity_update":"Ažuriranje firmvera (update)","f_entity_version":"Verzija firmvera (senzor)","f_entity_devices":"Broj uređaja (senzor, opciono)","f_entity_restart":"Ponovno pokretanje (dugme)","f_color":"Boja LED-a","f_show_devices":"Prikaži pločice uređaja","on_battery":"Na bateriji","unknown":"Nedostupno"},"sv":{"name":"Hemautomationsgateway","online":"Online","offline":"Offline","unavailable":"Ej tillgänglig","update":"Uppdatering","devices":"Enheter","devices_offline":"Enheter offline","firmware":"Firmware","restart":"Starta om","restart_confirm":"Starta om gatewayen? Dess enheter blir otillgängliga en kort stund.","f_model":"Gatewaymodell","f_entity":"Gatewayens entitet (binary_sensor för anslutning, eller valfri entitet från gatewayen)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none för att stänga av)","f_entity_update":"Firmwareuppdatering (update)","f_entity_version":"Firmwareversion (sensor)","f_entity_devices":"Antal enheter (sensor, valfritt)","f_entity_restart":"Starta om (button)","f_color":"Lampornas färg","f_show_devices":"Visa enhetsrutorna","on_battery":"På batteri","unknown":"Otillgänglig"},"tr":{"name":"Akıllı ev ağ geçidi","online":"Çevrimiçi","offline":"Çevrimdışı","unavailable":"Kullanılamıyor","update":"Güncelleme","devices":"Cihazlar","devices_offline":"Çevrimdışı cihazlar","firmware":"Yazılım (firmware)","restart":"Yeniden başlat","restart_confirm":"Ağ geçidi yeniden başlatılsın mı? Bağlı cihazlar kısa süreliğine ulaşılamayacak.","f_model":"Ağ geçidi modeli","f_entity":"Ağ geçidi varlığı (connectivity binary_sensor veya herhangi bir varlığı)","f_integration":"Entegrasyon (overkiz, hue, netatmo, zwave_js…; kapatmak için none)","f_entity_update":"Yazılım güncellemesi (update)","f_entity_version":"Yazılım sürümü (sensor)","f_entity_devices":"Cihaz sayısı (sensor, isteğe bağlı)","f_entity_restart":"Yeniden başlat (button)","f_color":"LED rengi","f_show_devices":"Cihaz kutucuklarını göster","on_battery":"Pilde","unknown":"Kullanılamıyor"},"uk":{"name":"Шлюз розумного дому","online":"У мережі","offline":"Не в мережі","unavailable":"Недоступно","update":"Оновлення","devices":"Пристрої","devices_offline":"Пристрої не в мережі","firmware":"Прошивка","restart":"Перезавантажити","restart_confirm":"Перезавантажити шлюз? Його пристрої ненадовго стануть недоступними.","f_model":"Модель шлюзу","f_entity":"Сутність шлюзу (binary_sensor підключення або будь-яка сутність шлюзу)","f_integration":"Інтеграція (overkiz, hue, netatmo, zwave_js…; none — вимкнути)","f_entity_update":"Оновлення прошивки (update)","f_entity_version":"Версія прошивки (sensor)","f_entity_devices":"Кількість пристроїв (sensor, необов’язково)","f_entity_restart":"Перезавантаження (button)","f_color":"Колір індикаторів","f_show_devices":"Показувати плитки пристроїв","on_battery":"Від батареї","unknown":"Недоступно"}};
  const BT = {"en":{"name":"Cat flap","mode_unlocked":"Open","mode_locked_all":"Locked","mode_locked_in":"In only","mode_locked_out":"Out only","mode_curfew":"Curfew","mode_unknown":"Unknown","mode_unavailable":"Unavailable","curfew":"Curfew","inside":"Inside","outside":"Outside","unknown":"Unknown","went_in":"{n} came in","went_out":"{n} went out","intruder_detail":"Unknown animal at the flap","battery_low":"Low battery: replace the batteries","battery":"Battery","since":"Last pass","on":"On","off":"Off","low":"Low","ok":"OK"},"cs":{"name":"Kočičí dvířka","mode_unlocked":"Otevřeno","mode_locked_all":"Zamčeno","mode_locked_in":"Pouze dovnitř","mode_locked_out":"Pouze ven","mode_curfew":"Zákaz vycházení","mode_unknown":"Neznámé","mode_unavailable":"Nedostupné","curfew":"Zákaz vycházení","inside":"Uvnitř","outside":"Venku","unknown":"Neznámé","went_in":"{n} vstoupil(a)","went_out":"{n} vyšel(a)","intruder_detail":"Neznámé zvíře u dvířek","battery_low":"Slabá baterie: vyměňte baterie","battery":"Baterie","since":"Poslední průchod","on":"Zapnuto","off":"Vypnuto","low":"Slabá","ok":"OK"},"da":{"name":"Kattelem","mode_unlocked":"Åben","mode_locked_all":"Låst","mode_locked_in":"Kun ind","mode_locked_out":"Kun ud","mode_curfew":"Udgangsforbud","mode_unknown":"Ukendt","mode_unavailable":"Utilgængelig","curfew":"Udgangsforbud","inside":"Inde","outside":"Ude","unknown":"Ukendt","went_in":"{n} kom ind","went_out":"{n} gik ud","intruder_detail":"Ukendt dyr ved lemmen","battery_low":"Lavt batteri: skift batterierne","battery":"Batteri","since":"Seneste passage","on":"Til","off":"Fra","low":"Lav","ok":"OK"},"de":{"name":"Katzenklappe","mode_unlocked":"Offen","mode_locked_all":"Gesperrt","mode_locked_in":"Nur rein","mode_locked_out":"Nur raus","mode_curfew":"Ausgangssperre","mode_unknown":"Unbekannt","mode_unavailable":"Nicht verfügbar","curfew":"Ausgangssperre","inside":"Drinnen","outside":"Draußen","unknown":"Unbekannt","went_in":"{n} ist reingekommen","went_out":"{n} ist rausgegangen","intruder_detail":"Fremdes Tier an der Klappe","battery_low":"Batterie schwach: bitte wechseln","battery":"Batterie","since":"Letzter Durchgang","on":"An","off":"Aus","low":"Schwach","ok":"OK"},"es":{"name":"Gatera","mode_unlocked":"Abierta","mode_locked_all":"Bloqueada","mode_locked_in":"Solo entrada","mode_locked_out":"Solo salida","mode_curfew":"Toque de queda","mode_unknown":"Desconocido","mode_unavailable":"No disponible","curfew":"Toque de queda","inside":"Dentro","outside":"Fuera","unknown":"Desconocido","went_in":"{n} ha entrado","went_out":"{n} ha salido","intruder_detail":"Animal desconocido en la gatera","battery_low":"Batería baja: cambia las pilas","battery":"Batería","since":"Último paso","on":"Activado","off":"Desactivado","low":"Baja","ok":"OK"},"fr":{"name":"Chatière","mode_unlocked":"Ouverte","mode_locked_all":"Verrouillée","mode_locked_in":"Entrée seule","mode_locked_out":"Sortie seule","mode_curfew":"Couvre-feu","mode_unknown":"Inconnu","mode_unavailable":"Indisponible","curfew":"Couvre-feu","inside":"Dedans","outside":"Dehors","unknown":"Inconnu","went_in":"{n} est rentré","went_out":"{n} est sorti","intruder_detail":"Animal inconnu devant la chatière","battery_low":"Piles faibles : à remplacer","battery":"Piles","since":"Dernier passage","on":"Actif","off":"Inactif","low":"Faible","ok":"OK"},"hu":{"name":"Macskaajtó","mode_unlocked":"Nyitva","mode_locked_all":"Zárva","mode_locked_in":"Csak be","mode_locked_out":"Csak ki","mode_curfew":"Éjszakai zárás","mode_unknown":"Ismeretlen","mode_unavailable":"Nem elérhető","curfew":"Éjszakai zárás","inside":"Bent","outside":"Kint","unknown":"Ismeretlen","went_in":"{n} bejött","went_out":"{n} kiment","intruder_detail":"Ismeretlen állat az ajtónál","battery_low":"Alacsony akkuszint: cseréld az elemeket","battery":"Akkumulátor","since":"Utolsó átjárás","on":"Be","off":"Ki","low":"Alacsony","ok":"OK"},"it":{"name":"Gattaiola","mode_unlocked":"Aperta","mode_locked_all":"Bloccata","mode_locked_in":"Solo entrata","mode_locked_out":"Solo uscita","mode_curfew":"Coprifuoco","mode_unknown":"Sconosciuto","mode_unavailable":"Non disponibile","curfew":"Coprifuoco","inside":"Dentro","outside":"Fuori","unknown":"Sconosciuto","went_in":"{n} è rientrato","went_out":"{n} è uscito","intruder_detail":"Animale sconosciuto alla gattaiola","battery_low":"Batterie scariche: sostituirle","battery":"Batterie","since":"Ultimo passaggio","on":"Attivo","off":"Spento","low":"Scarica","ok":"OK"},"nb":{"name":"Katteluke","mode_unlocked":"Åpen","mode_locked_all":"Låst","mode_locked_in":"Bare inn","mode_locked_out":"Bare ut","mode_curfew":"Portforbud","mode_unknown":"Ukjent","mode_unavailable":"Utilgjengelig","curfew":"Portforbud","inside":"Inne","outside":"Ute","unknown":"Ukjent","went_in":"{n} kom inn","went_out":"{n} gikk ut","intruder_detail":"Ukjent dyr ved luken","battery_low":"Lavt batteri: bytt batteriene","battery":"Batteri","since":"Siste passering","on":"På","off":"Av","low":"Lav","ok":"OK"},"nl":{"name":"Kattenluik","mode_unlocked":"Open","mode_locked_all":"Vergrendeld","mode_locked_in":"Alleen in","mode_locked_out":"Alleen uit","mode_curfew":"Avondklok","mode_unknown":"Onbekend","mode_unavailable":"Niet beschikbaar","curfew":"Avondklok","inside":"Binnen","outside":"Buiten","unknown":"Onbekend","went_in":"{n} is binnengekomen","went_out":"{n} is naar buiten gegaan","intruder_detail":"Onbekend dier bij het luik","battery_low":"Batterij bijna leeg: vervangen","battery":"Batterij","since":"Laatste doorgang","on":"Aan","off":"Uit","low":"Laag","ok":"OK"},"pl":{"name":"Klapka dla kota","mode_unlocked":"Otwarta","mode_locked_all":"Zamknięty","mode_locked_in":"Tylko wejście","mode_locked_out":"Tylko wyjście","mode_curfew":"Godzina policyjna","mode_unknown":"Nieznany","mode_unavailable":"Niedostępny","curfew":"Godzina policyjna","inside":"W środku","outside":"Na zewnątrz","unknown":"Nieznany","went_in":"{n} wszedł","went_out":"{n} wyszedł","intruder_detail":"Nieznane zwierzę przy klapce","battery_low":"Niski poziom baterii: wymień baterie","battery":"Bateria","since":"Ostatnie przejście","on":"Wł.","off":"Wył.","low":"Niski","ok":"OK"},"pt-BR":{"name":"Portinhola para gatos","mode_unlocked":"Aberta","mode_locked_all":"Trancada","mode_locked_in":"Só entrada","mode_locked_out":"Só saída","mode_curfew":"Horário de recolher","mode_unknown":"Desconhecido","mode_unavailable":"Indisponível","curfew":"Horário de recolher","inside":"Dentro de casa","outside":"Fora de casa","unknown":"Desconhecido","went_in":"{n} entrou","went_out":"{n} saiu","intruder_detail":"Animal desconhecido na portinhola","battery_low":"Bateria fraca: substitua as pilhas","battery":"Bateria","since":"Última passagem","on":"Ligado","off":"Desligado","low":"Baixo","ok":"OK"},"pt-PT":{"name":"Portinhola para gatos","mode_unlocked":"Aberta","mode_locked_all":"Trancada","mode_locked_in":"Só entrada","mode_locked_out":"Só saída","mode_curfew":"Horário de recolher","mode_unknown":"Desconhecido","mode_unavailable":"Indisponível","curfew":"Horário de recolher","inside":"No interior","outside":"Exterior","unknown":"Desconhecido","went_in":"{n} entrou","went_out":"{n} saiu","intruder_detail":"Animal desconhecido na portinhola","battery_low":"Bateria fraca: substitua as pilhas","battery":"Bateria","since":"Última passagem","on":"Ligado","off":"Desligado","low":"Baixo","ok":"OK"},"ro":{"name":"Ușiță pentru pisici","mode_unlocked":"Deschis","mode_locked_all":"Blocat","mode_locked_in":"Doar intrare","mode_locked_out":"Doar ieșire","mode_curfew":"Restricție orară","mode_unknown":"Necunoscut","mode_unavailable":"Indisponibil","curfew":"Restricție orară","inside":"Înăuntru","outside":"Afară","unknown":"Necunoscut","went_in":"{n} a intrat","went_out":"{n} a ieșit","intruder_detail":"Animal necunoscut la ușiță","battery_low":"Baterie descărcată: schimbă bateriile","battery":"Baterie","since":"Ultima trecere","on":"Pornit","off":"Oprit","low":"Scăzută","ok":"OK"},"ru":{"name":"Дверца для кошки","mode_unlocked":"Открыта","mode_locked_all":"Заблокирована","mode_locked_in":"Только вход","mode_locked_out":"Только выход","mode_curfew":"Ночной режим","mode_unknown":"Неизвестно","mode_unavailable":"Недоступно","curfew":"Ночной режим","inside":"Внутри","outside":"Снаружи","unknown":"Неизвестно","went_in":"{n} вошёл","went_out":"{n} вышел","intruder_detail":"Чужое животное у дверцы","battery_low":"Батарея разряжена: замените батарейки","battery":"Батарея","since":"Последний проход","on":"Вкл","off":"Выкл","low":"Низкий","ok":"ОК"},"sr":{"name":"Вратанца за мачке","mode_unlocked":"Отворено","mode_locked_all":"Закључано","mode_locked_in":"Само улаз","mode_locked_out":"Само излаз","mode_curfew":"Забрана изласка","mode_unknown":"Непознато","mode_unavailable":"Недоступно","curfew":"Забрана изласка","inside":"Унутра","outside":"Напољу","unknown":"Непознато","went_in":"{n}: улазак","went_out":"{n}: излазак","intruder_detail":"Непозната животиња код вратанаца","battery_low":"Слаба батерија: замените батерије","battery":"Батерија","since":"Последњи пролазак","on":"Укључено","off":"Искључено","low":"Слабо","ok":"OK"},"sr-Latn":{"name":"Vratanca za mačke","mode_unlocked":"Otvoreno","mode_locked_all":"Zaključano","mode_locked_in":"Samo ulaz","mode_locked_out":"Samo izlaz","mode_curfew":"Zabrana izlaska","mode_unknown":"Nepoznato","mode_unavailable":"Nedostupno","curfew":"Zabrana izlaska","inside":"Unutra","outside":"Napolju","unknown":"Nepoznato","went_in":"{n}: ulazak","went_out":"{n}: izlazak","intruder_detail":"Nepoznata životinja kod vratanaca","battery_low":"Slaba baterija: zamenite baterije","battery":"Baterija","since":"Poslednji prolazak","on":"Uključeno","off":"Isključeno","low":"Slabo","ok":"OK"},"sv":{"name":"Kattlucka","mode_unlocked":"Öppen","mode_locked_all":"Låst","mode_locked_in":"Endast in","mode_locked_out":"Endast ut","mode_curfew":"Utegångsförbud","mode_unknown":"Okänd","mode_unavailable":"Otillgänglig","curfew":"Utegångsförbud","inside":"Inne","outside":"Ute","unknown":"Okänd","went_in":"{n} kom in","went_out":"{n} gick ut","intruder_detail":"Okänt djur vid luckan","battery_low":"Lågt batteri: byt batterierna","battery":"Batteri","since":"Senaste passage","on":"På","off":"Av","low":"Låg","ok":"OK"},"tr":{"name":"Kedi kapısı","mode_unlocked":"Açık","mode_locked_all":"Kilitli","mode_locked_in":"Sadece içeri","mode_locked_out":"Sadece dışarı","mode_curfew":"Gece sınırı","mode_unknown":"Bilinmiyor","mode_unavailable":"Kullanılamıyor","curfew":"Gece sınırı","inside":"İçeride","outside":"Dışarıda","unknown":"Bilinmiyor","went_in":"{n} içeri girdi","went_out":"{n} dışarı çıktı","intruder_detail":"Kapıda bilinmeyen hayvan","battery_low":"Düşük pil: pilleri değiştirin","battery":"Pil","since":"Son geçiş","on":"Açık","off":"Kapalı","low":"Düşük","ok":"Tamam"},"uk":{"name":"Котячий лаз","mode_unlocked":"Відчинено","mode_locked_all":"Зачинено","mode_locked_in":"Лише всередину","mode_locked_out":"Лише назовні","mode_curfew":"Комендантська година","mode_unknown":"Невідомо","mode_unavailable":"Недоступно","curfew":"Комендантська година","inside":"Всередині","outside":"Надворі","unknown":"Невідомо","went_in":"{n} зайшов","went_out":"{n} вийшов","intruder_detail":"Невідома тварина біля лазу","battery_low":"Низький заряд: замініть батарейки","battery":"Батарея","since":"Останній прохід","on":"Увімк.","off":"Вимк.","low":"Низький","ok":"ОК"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* Repère du dessin = pixels de la photo (356 × 464). */
  const MODELS = {
    aqara_c1: {
      label: 'Aqara Smart Pet Feeder C1', pw: 356, ph: 464, box: [84, 8, 131, 171],
      img: window.__acImg("pet-feeder",0),
    },
  };
  // PETKIT Fresh Element Solo (#1041) : photo détourée, gamelle vidée ; les croquettes de la gamelle sont une image à part
  const PK = {"body": window.__acImg("pet-feeder",1), "kibble": window.__acImg("pet-feeder",2)};
  MODELS.petkit_solo = { label: 'PETKIT Fresh Element Solo', petkit: true };
  for (const [finish, bowl] of Object.entries({ grey: '#a5afb4', blue: '#72ccd2', pink: '#f69ba7', green: '#baf080', stainless_steel: '#bdc8cf' })) {
    const key = 'surefeed_connect_' + finish;
    MODELS[key] = { label: 'SureFeed Microchip Pet Feeder Connect · ' + finish.replace('_', ' ') + ' bowl (native read-only)', native: true, key, bowl };
  }
  const modelKey = (k) => (MODELS[k] ? k : 'aqara_c1');
  // niveau de croquettes donné en texte (intégrations PetKit) → part du réservoir
  const LEVEL_TXT = [[/^(empty|vide|none|0)$/i, 0], [/^(low|insufficient|lack|bas|faible|almost_empty)$/i, 0.15], [/^(normal|sufficient|enough|ok|full|plein|high)$/i, 0.8]];
  const BAD_RE = /^(on|error|fault|problem|true|1|jam|blocked|stuck|low_battery|food_low|empty)$/i;
  const ON_RE = /^(on|true|1|locked|lock|enabled|enable)$/i;

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --pf-ok:var(--appliance-ok-color,#43a047);--pf-alert:var(--appliance-alert-color,#db4437);--kib:#b5682a;--glow:#4db2ff;--fill:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ready .badge{background:color-mix(in srgb,var(--pf-ok) 22%,transparent);color:var(--pf-ok)}
.feeding .badge{background:color-mix(in srgb,var(--kib) 28%,transparent);color:var(--kib)}
.error .badge{background:color-mix(in srgb,var(--pf-alert) 22%,transparent);color:var(--pf-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--pf-alert);font-weight:500;text-align:center}
.error .alert,.lowfood .alert{display:block}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile .v small.pc{display:block;margin:0;line-height:12px}
.tile.hide{display:none}
.ctrls{display:flex;justify-content:center;gap:6px;margin-top:6px;flex-wrap:wrap}
.ctrls.hide{display:none}
.ctrls button{height:34px;min-width:34px;padding:0 10px;border-radius:17px;border:0;display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;color:var(--primary-text-color);font:600 12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);
  background:var(--secondary-background-color,rgba(127,127,127,.18));transition:transform .15s,background .3s,box-shadow .3s;--mdc-icon-size:18px}
.ctrls button:hover{transform:scale(1.05)}.ctrls button:active{transform:scale(.94)}
.ctrls button.main{background:var(--kib);color:#fff;box-shadow:0 0 12px color-mix(in srgb,var(--kib) 55%,transparent)}
.ctrls button.on{background:var(--glow);color:#fff}
.ctrls button:disabled{opacity:.35;cursor:default;transform:none}

/* ---- distributeur ---- */
.photo{transition:filter .6s}
.unavailable .photo{filter:grayscale(.6) brightness(.8)}
.disp{fill:var(--glow);opacity:0;filter:blur(2.5px);transition:opacity .5s,fill .4s}
.ready .disp{opacity:.18}
.feeding .disp{opacity:.7;animation:pfdisp .8s ease-in-out infinite}
.error .disp{fill:#ff3b30;opacity:.8;animation:pfblink 1s steps(2) infinite}
@keyframes pfdisp{50%{opacity:.25}}
@keyframes pfblink{50%{opacity:.1}}
.btnglow{fill:var(--glow);opacity:0}
.feeding .btnglow{animation:pfdisp .8s ease-in-out infinite}
.lock{opacity:0;fill:none;stroke:#e8eaef;stroke-width:2.4;stroke-linecap:round}
.lock rect{fill:#e8eaef;stroke:none}
.locked .lock{opacity:.95}
.kib{fill:var(--kib);opacity:0;stroke:#7a3f12;stroke-width:.8}
.feeding .kib{animation:pffall 1.1s cubic-bezier(.4,0,.8,.6) infinite}
.kib:nth-child(2){animation-delay:.18s!important}.kib:nth-child(3){animation-delay:.36s!important}.kib:nth-child(4){animation-delay:.55s!important}.kib:nth-child(5){animation-delay:.74s!important}.kib:nth-child(6){animation-delay:.9s!important}
@keyframes pffall{0%{opacity:0;transform:translate(0,0)}12%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translate(var(--dx,24px),var(--dy,48px))}}
/* PETKIT Solo : croquettes visibles à travers le réservoir fumé, voyant d'état sur le socle */
.hopfood{opacity:.34;transition:y .8s,height .8s}
.petkit .lock{stroke:#5b626a}.petkit .lock rect{fill:#5b626a}
.petkit .btnglow{filter:blur(1.5px)}
.pk-led{fill:var(--glow);opacity:.25;filter:drop-shadow(0 0 2px var(--glow))}
.ready .pk-led{opacity:.85}.feeding .pk-led{opacity:1;animation:pfdisp .8s ease-in-out infinite}
.error .pk-led,.lowfood .pk-led{fill:#ff3b30;filter:drop-shadow(0 0 3px #ff3b30);opacity:1;animation:pfblink 1s steps(2) infinite}
.unavailable .pk-led{opacity:0}
.kib:nth-child(2){--dx:30px}.kib:nth-child(3){--dx:20px}.kib:nth-child(4){--dx:36px}.kib:nth-child(5){--dx:26px}.kib:nth-child(6){--dx:32px}
.mound{fill:var(--kib);stroke:#7a3f12;stroke-width:1;transform-box:fill-box;transform-origin:50% 100%;transform:scale(calc(.25 + var(--fill) * .75));opacity:calc(var(--fill) * 1.4);transition:transform .8s,opacity .8s}
.mound.dots{fill:#8b4a17;stroke:none}
.feeding .mound{animation:pfbump .55s ease-in-out infinite}
@keyframes pfbump{50%{transform:scale(calc(.3 + var(--fill) * .75)) translateY(-1px)}}
.tile.bad .v{color:var(--pf-alert)}
.noanim *{animation:none!important;transition:none!important}
.sure-native-card.online .badge{background:color-mix(in srgb,var(--pf-ok) 22%,transparent);color:var(--pf-ok)}
.sure-native-card.offline .badge{background:color-mix(in srgb,var(--pf-alert) 22%,transparent);color:var(--pf-alert)}
.spf-dot{fill:#9aa3ad}.online .spf-dot{fill:var(--pf-ok)}.offline .spf-dot{fill:var(--pf-alert)}
.spf-battery{opacity:0}.sure-native-card.lowbat .spf-battery{opacity:1;animation:spfbattery 1.6s ease-in-out infinite}.sure-native-card.lowbat .alert{display:block;color:#b97a09}
@keyframes spfbattery{0%,100%{opacity:1}50%{opacity:.4}}
@media(prefers-reduced-motion:reduce){.sure-native *{animation:none!important;transition:none!important}}

/* ---- compact : petits emplacements fixes ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .alert{flex:none;font-size:10px;margin-top:2px}
.compact .tiles{flex:none;gap:4px;margin-top:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .l ha-icon{--mdc-icon-size:12px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact > svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1, var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.sure-native-card.compact > svg{flex:none;min-height:0;height:auto}
.compact .ctrls{flex:none;gap:2px;margin-top:4px;flex-wrap:nowrap}
.compact .ctrls button{height:22px;min-width:22px;padding:0 6px;font-size:10px;--mdc-icon-size:13px}
`;

  // PETKIT Fresh Element Solo, vue de 3/4 : repère = pixels de la photo (282 × 384)
  const SVG_SOLO = (label) => `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <defs>
  <pattern id="pk-kib" width="15" height="13" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="3.9" fill="#a9652f"/><circle cx="11.5" cy="10" r="3.7" fill="#c98144"/><circle cx="11.5" cy="3" r="3" fill="#8b4a17"/><circle cx="4" cy="11" r="2.8" fill="#b9733a"/></pattern>
  <!-- intérieur du réservoir, fond en entonnoir -->
  <clipPath id="pk-wc"><path d="M76 27H275L270 145L206 180Q196 184 184 183L76 175Z"/></clipPath>
  <clipPath id="pk-bowl"><path d="M0 200H282V309.5H174.5A82.8 21.7 0 0 1 9 309.5H0Z"/></clipPath>
 </defs>
 <g transform="translate(87 4) scale(.4453)">
  <image class="photo" href="${PK.body}" x="0" y="0" width="282" height="384"/>
  <!-- croquettes vues à travers le réservoir fumé -->
  <g clip-path="url(#pk-wc)"><rect class="hopfood" x="70" y="183" width="210" height="0" style="fill:url(#pk-kib)"/></g>
  <g class="kibs" clip-path="url(#pk-bowl)">${[[112, -14], [122, 4], [118, -6], [128, 8], [108, -20], [124, -2]].map(([x, dx], k) => `<circle class="kib" cx="${x}" cy="${272 + (k % 3) * 2}" r="4.4" style="--dx:${dx - 14}px;--dy:40px"/>`).join('')}</g>
  <g class="mounds"><image class="mound" href="${PK.kibble}" x="43" y="303" width="108" height="28"/></g>
  <!-- voyant et bouton du socle, cadenas -->
  <circle class="pk-led" cx="222.5" cy="320.5" r="3.2"/>
  <circle class="btnglow" cx="246.5" cy="313.5" r="9"/>
  <g class="lock" transform="translate(196 329)"><path d="M-5 -2 V-6 a5 5 0 0 1 10 0 V-2"/><rect x="-8" y="-2" width="16" height="12" rx="2.5"/></g>
 </g>
</svg>`;
  // Original front orthographic artwork. Bowl colour is a manual accessory selection,
  // not a reported finish, and the opaque panel does not assert lid or food state.
  const sureFeedSVG = (label,m) => `<svg class="sure-native" data-model="${m.key}" data-view="front" viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
    <defs><linearGradient id="spf-shell" x2="0.3" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#e4e9ea"/><stop offset="1" stop-color="#aebac0"/></linearGradient>
    <linearGradient id="spf-steel" x2="1" y2=".3"><stop stop-color="#7d909a"/><stop offset=".25" stop-color="#edf5f8"/><stop offset=".48" stop-color="#9aabb5"/><stop offset=".72" stop-color="#f0f5f7"/><stop offset="1" stop-color="#8fa2ad"/></linearGradient><linearGradient id="spf-cover" x2="1" y2=".8"><stop stop-color="#ced8dc"/><stop offset=".45" stop-color="#f2f5f6"/><stop offset="1" stop-color="#b0c1c9"/></linearGradient></defs>
    <ellipse cx="150" cy="150" rx="105" ry="5" fill="#000" opacity=".18"/>
    <path d="M50 134 V99 Q49 17 103 10 Q150 5 197 10 Q251 17 250 99 V134 H230 V98 Q231 37 194 29 Q150 23 106 29 Q69 37 70 98 V134Z" fill="url(#spf-shell)" stroke="#aebac0" stroke-width="1.2"/>
    <path d="M54 100 Q54 23 105 16 Q150 11 195 16 Q246 23 246 100" fill="none" stroke="#fff" stroke-width="2"/>
    <rect x="78" y="73" width="144" height="49" rx="8" fill="url(#spf-cover)" stroke="#96a8b0"/>
    <path d="M86 78h128M90 80l9 33" stroke="#fff" stroke-width="2" opacity=".65"/>
    <path d="M48 118 Q49 114 64 114 H236 Q251 114 252 118 L249 139 Q243 154 227 154 H73 Q57 154 51 139Z" fill="url(#spf-shell)" stroke="#b4c0c4" stroke-width="1.2"/>
    <rect x="88" y="116" width="124" height="10" rx="5" fill="${m.key.endsWith('stainless_steel') ? 'url(#spf-steel)' : m.bowl}" stroke="#8d9ca3" stroke-width=".7"/>
    <path d="M54 128 H246" stroke="#fff" stroke-width="2.2"/><rect x="120" y="137" width="60" height="5" rx="2.5" fill="#c1c9cc"/>
    <rect x="136" y="138" width="9" height="3" rx="1.5" fill="#abb8be"/><rect x="148" y="138" width="9" height="3" rx="1.5" fill="#abb8be"/>
    <g class="spf-conn" transform="translate(150 166)" aria-hidden="true"><circle r="9" fill="#263039"/><circle class="spf-dot" r="4"/></g>
    <g class="spf-battery" transform="translate(181 161)" aria-hidden="true"><rect width="18" height="10" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="18" y="3" width="3" height="4" fill="#ffa000"/><rect x="3" y="3" width="4" height="4" fill="#ffa000"/></g>
  </svg>`;
  const SVG = (label, m) => {
    if (m.native) return sureFeedSVG(label, m);
    if (m.petkit) return SVG_SOLO(label);
    const [bx, by, bw, bh] = m.box, k = bw / m.pw;
    return `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <g transform="translate(${bx} ${by}) scale(${k.toFixed(5)})">
  <image class="photo" href="${m.img}" x="0" y="0" width="${m.pw}" height="${m.ph}"/>
  <!-- tas de croquettes dans la gamelle -->
  <g class="mounds"><ellipse class="mound" cx="232" cy="378" rx="46" ry="17"/><g class="mound dots"><circle cx="212" cy="368" r="4"/><circle cx="226" cy="362" r="4"/><circle cx="242" cy="364" r="4"/><circle cx="256" cy="370" r="4"/><circle cx="234" cy="372" r="4"/></g></g>
  <!-- croquettes qui tombent de la trappe -->
  <g class="kibs"><circle class="kib" cx="172" cy="334" r="4.5"/><circle class="kib" cx="184" cy="332" r="4"/><circle class="kib" cx="178" cy="336" r="4.5"/><circle class="kib" cx="192" cy="334" r="4"/><circle class="kib" cx="168" cy="332" r="4"/><circle class="kib" cx="186" cy="336" r="4.5"/></g>
  <!-- écran, boutons, cadenas -->
  <rect class="disp" x="152" y="196" width="62" height="86" rx="28"/>
  <g class="btnglow"><circle cx="164" cy="285" r="7"/><circle cx="184" cy="285" r="7"/><circle cx="205" cy="285" r="7"/></g>
  <g class="lock" transform="translate(183 258)"><path d="M-5 -2 V-6 a5 5 0 0 1 10 0 V-2"/><rect x="-8" y="-2" width="16" height="12" rx="2.5"/></g>
 </g>
</svg>`;
  };

  class AppliancePetFeederCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_feeding: 'binary_sensor:feeding', entity_level: 'sensor:food_left|food_level;binary_sensor:food_level', entity_portions: 'sensor:times_dispensed',
        entity_weight: 'sensor:total_dispensed', entity_planned: 'sensor:total_planned', entity_error: 'sensor:error_message', entity_desiccant: 'sensor:desiccant_left_days',
        entity_last_feed: 'sensor:last_feeding', entity_child_lock: 'switch:child_lock+set', entity_led: 'switch:indicator_light+set',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || dom.includes(i.split('.')[0])) && re.test(i)) || '';
      const feed = f(/feed/i, ['select', 'button', 'switch']);
      const base = feed.replace(/^[a-z_]+\./, '').replace(/_feed(er)?$|^feed_?/i, '');
      const pick = (re, dom) => f(re, dom);
      // intégration PetKit (Jezza34000, #1041) : clé interne de chaque entité (les entity_id suivent la langue de Home Assistant)
      const reg = (hass && hass.entities) || {}, pk = (dom, key, dev) => ids.find((i) => i.startsWith(`${dom}.`) && reg[i] && reg[i].platform === 'petkit' && reg[i].translation_key === key && (!dev || reg[i].device_id === dev)) || '';
      const pf = pk('text', 'manual_feed_single');
      if (pf) {
        const dv = reg[pf].device_id, k = (dom, key) => pk(dom, key, dv);
        const o = { model: 'petkit_solo', entity_feed: pf, entity_feeding: k('binary_sensor', 'feeding'), entity_level: k('binary_sensor', 'food_level'), entity_portions: k('sensor', 'times_dispensed'),
          entity_weight: k('sensor', 'total_dispensed'), entity_planned: k('sensor', 'total_planned'), entity_desiccant: k('sensor', 'desiccant_left_days'), entity_desiccant_reset: k('button', 'reset_desiccant'),
          entity_schedule: k('switch', 'feeding_schedule'), entity_child_lock: k('switch', 'child_lock'), entity_led: k('switch', 'indicator_light'), entity_error: k('sensor', 'error_message') };
        return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
      }
      // autres intégrations PetKit : déshydratant, distribution manuelle, niveau de croquettes, dernier repas
      if (f(/petkit|desiccant|manual_feed/i)) {
        const o = { model: 'petkit_solo', entity_feed: f(/manual_feed|feed_now|dispense/i, ['text', 'button', 'select']), entity_level: f(/food_level|food_left|food_state|food_status|surplus/i, ['sensor', 'binary_sensor']),
          entity_desiccant: f(/desiccant/i, ['sensor']), entity_last_feed: f(/last_feed|last_dispense|last_meal/i, ['sensor']), entity_portions: f(/times_dispensed|dispensed_today|portions/i, ['sensor']),
          entity_error: f(/(petkit|feeder).*(error|fault)|(error|fault).*(petkit|feeder)/i, ['sensor', 'binary_sensor']) };
        return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
      }
      return { model: 'aqara_c1', ...(feed ? { entity_feed: feed } : {}), ...(pick(/portions_per_day/i, ['sensor']) ? { entity_portions: pick(/portions_per_day/i, ['sensor']) } : {}), ...(pick(/weight_per_day/i, ['sensor']) ? { entity_weight: pick(/weight_per_day/i, ['sensor']) } : {}), ...(base && pick(new RegExp(base + '.*error', 'i'), ['binary_sensor', 'sensor']) ? { entity_error: pick(new RegExp(base + '.*error', 'i'), ['binary_sensor', 'sensor']) } : {}) };
    }
    setConfig(c) {
      if (MODELS[modelKey(c?.model)]?.native) {
        const input = this._dvIn || c;
        c = { ...c, title_tap_action: null, status_tap_action: null, extra_controls: [], extra_tiles: [], tap_action: null, hold_action: null, double_tap_action: null, show_controls: false, entity_feed: false, entity_feeding: false, entity_portions: false, entity_weight: false, entity_level: false, entity_desiccant: false, entity_error: false, entity_schedule: false, entity_led: false, entity_child_lock: false, entity_connectivity: input?.entity_connectivity, entity_battery: input?.entity_battery };
      }
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_portions: true, show_weight: true, show_source: true, show_serving: true, show_mode: true, show_level: true, show_autonomy: true, food_low: 25, daily_goal: 6, ...c };
      this._built = false; clearTimeout(this._feedT); this._feeding = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    disconnectedCallback() { clearTimeout(this._feedT); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { const l = this._lang(); return T[l][k] ?? T.en[k] ?? GT[l]?.[k] ?? GT.en[k] ?? BT[l]?.[k] ?? BT.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }
    _unit(id, d = '') { return (this._st(id)?.attributes || {}).unit_of_measurement || d; }
    _isOn(id) { const s = this._st(id); return !!s && ON_RE.test(String(s.state)); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const m = MODELS[modelKey(this._c.model)];
      this._model = m;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="pftitle"></div><div class="badge" id="pfbadge"></div></div>
        <div class="alert" id="pfalert"></div>
        ${SVG(this._c.name || m.label, m)}
        <div class="ctrls" id="pfctrls"></div>
        <div class="tiles">
          ${m.native ? '<div class="tile hide" data-k="battery"><div class="l"><ha-icon icon="mdi:battery"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>' : ''}
          <div class="tile hide" data-k="portions"><div class="l"><ha-icon icon="mdi:food-drumstick"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="weight"><div class="l"><ha-icon icon="mdi:scale"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="serving"><div class="l"><ha-icon icon="mdi:bowl-mix"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="source"><div class="l"><ha-icon icon="mdi:history"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="mode"><div class="l"><ha-icon icon="mdi:calendar-clock"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="level"><div class="l"><ha-icon icon="mdi:storage-tank-outline"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="desiccant"><div class="l"><ha-icon icon="mdi:air-filter"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="last_feed"><div class="l"><ha-icon icon="mdi:clock-outline"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="autonomy"><div class="l"><ha-icon icon="mdi:calendar-end"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(m.native ? this._c.entity_connectivity || this._c.entity_battery : this._c.entity_feed || this._c.entity_portions));
      const tgt = { battery: 'entity_battery', portions: 'entity_portions', weight: 'entity_weight', serving: 'entity_serving', source: 'entity_source', mode: 'entity_mode', level: 'entity_level', autonomy: 'entity_level', desiccant: 'entity_desiccant', last_feed: 'entity_last_feed' };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[tgt[el.dataset.k]])));
      root.getElementById('pfctrls').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); this._cmd(b.dataset.k); } });
      this._root = root; this._built = true; this._lastPortions = undefined;
    }

    _feedAnim(sec = 7) { this._feeding = true; clearTimeout(this._feedT); this._feedT = setTimeout(() => { this._feeding = false; if (this._built) this._render(); }, sec * 1000); }

    _cmd(k) {
      const c = this._c, h = this._hass; if (!h || MODELS[modelKey(c.model)]?.native) return;
      if (k === 'feed' && c.entity_feed) {
        const d = c.entity_feed.split('.')[0];
        if (d === 'select') {
          // option envoyée telle que le select la déclare (« start » accepte « START », « Start »…)
          const want = String(c.feed_option || 'start'), fs = this._st(c.entity_feed), opts = (fs && fs.attributes && fs.attributes.options) || [];
          const opt = opts.find((o) => String(o) === want) ?? opts.find((o) => String(o).toLowerCase() === want.toLowerCase()) ?? want;
          h.callService('select', 'select_option', { entity_id: c.entity_feed, option: opt });
        }
        // champ texte (PetKit) : on y écrit la quantité à distribuer, en grammes
        else if (d === 'text') h.callService('text', 'set_value', { entity_id: c.entity_feed, value: String(Number(c.feed_amount) > 0 ? Number(c.feed_amount) : 10) });
        else if (d === 'button' || d === 'input_button') h.callService(d, 'press', { entity_id: c.entity_feed });
        else h.callService(d === 'script' ? 'script' : 'homeassistant', 'turn_on', { entity_id: c.entity_feed });
        this._feedAnim(); this._render();
      } else if (k === 'led' && c.entity_led) h.callService('homeassistant', 'toggle', { entity_id: c.entity_led });
      else if (k === 'lock' && c.entity_child_lock) h.callService('homeassistant', 'toggle', { entity_id: c.entity_child_lock });
      else if (k === 'schedule' && c.entity_schedule) h.callService('homeassistant', 'toggle', { entity_id: c.entity_schedule });
      else if (k === 'desiccant' && c.entity_desiccant_reset) {
        const d = c.entity_desiccant_reset.split('.')[0];
        window.applianceConfirm(this, { action: 'toggle', confirmation: { text: this._t('confirm_desiccant') } }, () => h.callService(d, /button$/.test(d) ? 'press' : 'turn_on', { entity_id: c.entity_desiccant_reset }));
      }
      else if (k === 'refill' && c.entity_level) {
        // trémie remplie : remet le niveau à la capacité (grammes, ou 100 si l'entité est en %)
        const d = c.entity_level.split('.')[0], pct = /%/.test(this._unit(c.entity_level));
        h.callService(d, 'set_value', { entity_id: c.entity_level, value: pct ? 100 : this._cap() });
      }
    }

    _cap() { return Number(this._c.hopper_capacity) > 0 ? Number(this._c.hopper_capacity) : 1500; }
    // niveau de la trémie : { frac (0-1), grams, days } ; NaN si `entity_level` absente ou indisponible
    _level() {
      const c = this._c, v = this._num(c.entity_level), cap = this._cap();
      if (isNaN(v)) {
        // niveau en texte (PetKit : normal / low / empty…) : part approximative, sans grammes ni autonomie
        const s = this._st(c.entity_level), raw = s ? String(s.state).trim() : '';
        // binary_sensor « problème » (PetKit) : off = assez de croquettes, on = réserve basse
        const t = c.entity_level && c.entity_level.startsWith('binary_sensor.') ? ({ off: 'normal', on: 'low' }[raw] || '') : raw, hit = LEVEL_TXT.find(([re]) => re.test(t));
        return hit ? { frac: hit[1], grams: NaN, days: NaN, txt: t } : { frac: NaN, grams: NaN, days: NaN };
      }
      const frac = Math.max(0, Math.min(1, /%/.test(this._unit(c.entity_level)) ? v / 100 : v / cap)), grams = frac * cap;
      // consommation par jour : option daily_consumption (g), sinon poids du jour, sinon portions du jour × poids d'une portion
      const w = this._num(c.entity_weight), pp = this._num(c.entity_portions), pw = this._num(c.entity_portion_weight);
      const daily = Number(c.daily_consumption) > 0 ? Number(c.daily_consumption) : w > 0 ? w : pp > 0 && pw > 0 ? pp * pw : NaN;
      return { frac, grams, days: isNaN(daily) ? NaN : grams / daily };
    }

    _state() {
      const c = this._c;
      const main = this._st(c.entity_feed) || this._st(c.entity_portions) || this._st(c.entity_weight) || this._st(c.entity_level) || this._st(c.entity_desiccant);
      if (!main || /^(unavailable)$/i.test(String(main.state))) return 'unavailable';
      const e0 = this._st(c.entity_error);
      // « No error » (PetKit) = pas d'erreur, comme no_error
      const e = e0 && /^no[\s_-]*error$/i.test(String(e0.state).trim()) ? null : e0;
      if (e && String(e.state) && !/^(off|false|0|none|ok|no_error|unknown|unavailable|)$/i.test(String(e.state)) && BAD_RE.test(String(e.state).replace(/\s+/g, '_'))) return 'error';
      if (e && !/^(off|false|0|none|ok|no_error|unknown|unavailable|)$/i.test(String(e.state)) && e.entity_id.startsWith('sensor.')) return 'error';
      if (this._feeding || this._isOn(c.entity_feeding)) return 'feeding';
      return 'ready';
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, m = this._model;
      if (m.native) {
        const rawConn = /^binary_sensor\./.test(c.entity_connectivity || '') ? sureRead(this._hass,c.entity_connectivity,'connectivity') : undefined;
        const st = rawConn === 'on' ? 'online' : rawConn === 'off' ? 'offline' : 'unavailable';
        const raw = /^sensor\./.test(c.entity_battery || '') ? sureRead(this._hass,c.entity_battery,'battery') : undefined;
        const n = raw != null && /^\d+(?:\.\d+)?$/.test(String(raw)) ? Number(raw) : NaN;
        const devices = new Set([c.entity_connectivity,c.entity_battery].map(id=>this._hass.entities?.[id]?.device_id).filter(Boolean));
        const valid = devices.size <= 1 && n >= 0 && n <= 100 && st === 'online';
        const low = valid && n < (Number(c.battery_low) >= 0 ? Number(c.battery_low) : 20);
        card.className = `sure-native-card ${st}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
        r.getElementById('pftitle').textContent = c.name || m.label;
        const badge = r.getElementById('pfbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
        r.getElementById('pfalert').textContent = low ? this._t('battery_low') : '';
        r.getElementById('pfctrls').classList.add('hide');
        const tile = r.querySelector('[data-k="battery"]');
        tile.classList.toggle('hide', !c.entity_battery || c.show_battery === false);
        tile.classList.toggle('bad', low); tile.querySelector('.lbl').textContent = this._l('battery');
        tile.querySelector('.v').textContent = valid ? this._fmt(n,0) + '%' : '--';
        return;
      }
      // une portion de plus aujourd'hui = une distribution vient d'avoir lieu
      const pp = this._num(c.entity_portions);
      if (this._lastPortions !== undefined && !isNaN(pp) && pp > this._lastPortions) this._feedAnim();
      if (!isNaN(pp)) this._lastPortions = pp;
      const st = this._state(), lv = this._level();
      const low = !isNaN(lv.frac) && lv.frac * 100 <= (Number(c.food_low) >= 0 ? Number(c.food_low) : 25);
      card.className = `${st}${low ? ' lowfood' : ''}${this._isOn(c.entity_child_lock) ? ' locked' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${m.petkit ? ' petkit' : ''}`;
      const goal = Number(c.daily_goal) > 0 ? Number(c.daily_goal) : 6;
      // distribué / planifié du jour (PetKit) : remplit la gamelle à la place des portions
      const plan = this._num(c.entity_planned), share = plan > 0 ? this._num(c.entity_weight) / plan : NaN;
      // PETKIT Solo : croquettes visibles dans le réservoir (hauteur selon le niveau ; à moitié sans entité de niveau)
      const hf = isNaN(lv.frac) ? 0.5 : lv.frac;
      r.querySelectorAll('.hopfood').forEach((el) => { el.setAttribute('y', (183 - 150 * hf).toFixed(1)); el.setAttribute('height', (150 * hf).toFixed(1)); });
      card.style.setProperty('--fill', (share >= 0 ? Math.min(1, share) : isNaN(pp) ? 0 : Math.max(0, Math.min(1, pp / goal))).toFixed(3));

      r.getElementById('pftitle').textContent = c.name || m.label;
      const badge = r.getElementById('pfbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const es = this._st(c.entity_error);
      r.getElementById('pfalert').textContent = st === 'error' ? `${this._t('error')}${es && !/^(on|true)$/i.test(es.state) ? ` : ${es.state}` : ''}` : low && st !== 'unavailable' ? this._t('low_food') : '';

      const modeS = this._st(c.entity_mode), ledOn = this._isOn(c.entity_led), lockOn = this._isOn(c.entity_child_lock);
      const btns = [
        ['feed', 'mdi:food-drumstick', this._t('feed'), 'main', !!c.entity_feed && !!this._st(c.entity_feed)],
        ['led', 'mdi:led-on', this._t('led'), ledOn ? 'on' : '', !!this._st(c.entity_led)],
        ['lock', lockOn ? 'mdi:lock' : 'mdi:lock-open-variant', this._t('child_lock'), lockOn ? 'on' : '', !!this._st(c.entity_child_lock)],
        ['schedule', 'mdi:calendar-clock', this._t('schedule'), this._isOn(c.entity_schedule) ? 'on' : '', !!this._st(c.entity_schedule)],
        ['desiccant', 'mdi:air-filter', this._t('reset_desiccant'), '', !!this._st(c.entity_desiccant_reset)],
        // Remplir : seulement si le niveau est un input_number / number (modifiable)
        ['refill', 'mdi:bucket-outline', this._t('refill'), '', !!this._st(c.entity_level) && /^(input_number|number)\./.test(c.entity_level)],
      ].filter((b) => b[4] && c.show_controls !== false);
      const ctr = r.getElementById('pfctrls');
      ctr.classList.toggle('hide', !btns.length);
      const sig = btns.map((b) => b.join('|')).join(';') + st;
      if (ctr._sig !== sig) {
        ctr._sig = sig;
        ctr.innerHTML = btns.map(([k, icon, lbl, cls]) => `<button class="${cls}" data-k="${k}" title="${esc(lbl)}" aria-label="${esc(lbl)}"${st === 'unavailable' || (k === 'feed' && (st === 'feeding' || this._isOn(c.entity_child_lock))) ? ' disabled' : ''}><ha-icon icon="${icon}"></ha-icon>${k === 'feed' ? `<span>${esc(lbl)}</span>` : ''}</button>`).join('');
      }

      const w = this._num(c.entity_weight), sv = this._num(c.entity_serving), pw = this._num(c.entity_portion_weight);
      const src = this._st(c.entity_source), val = (s) => (s ? String(s.state) : '');
      const V = {
        portions: [!!this._st(c.entity_portions) && c.show_portions !== false, this._fmt(pp, 0), ''],
        weight: [!!this._st(c.entity_weight) && c.show_weight !== false, isNaN(plan) ? this._fmt(w, 0) : `${this._fmt(w, 0)} / ${this._fmt(plan, 0)}`, this._unit(c.entity_weight, 'g')],
        serving: [!!this._st(c.entity_serving) && c.show_serving !== false, this._fmt(sv, 0), isNaN(pw) ? this._t('portions_unit') : `× ${this._fmt(pw, 0)} g`],
        source: [!!src && c.show_source !== false, this._tr(val(src)), ''],
        mode: [!!modeS && c.show_mode !== false, this._tr(val(modeS)), ''],
        level: [!isNaN(lv.frac) && c.show_level !== false, lv.txt ? this._tr(lv.txt) : this._fmt(lv.grams, 0), lv.txt ? '' : 'g', lv.txt ? '' : `${this._fmt(lv.frac * 100, 0)} %`],
        desiccant: [!!this._st(c.entity_desiccant) && c.show_desiccant !== false, this._fmt(this._num(c.entity_desiccant), 0), this._t('days_short')],
        last_feed: [!!this._st(c.entity_last_feed) && c.show_last_feed !== false, this._when(c.entity_last_feed), ''],
        autonomy: [!isNaN(lv.days) && c.show_autonomy !== false, this._fmt(lv.days, lv.days < 10 ? 1 : 0), this._t('days_short')],
      };
      Object.entries(V).forEach(([k, [show, v, unit, sub]]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`);
        el.classList.toggle('hide', !show);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        const parts = [String(v), small];
        if (sub) { const pc = document.createElement('small'); pc.className = 'pc'; pc.textContent = sub; parts.push(pc); }
        el.querySelector('.v').replaceChildren(...parts);
        el.classList.toggle('bad', (low && (k === 'level' || k === 'autonomy')) || (k === 'desiccant' && this._num(c.entity_desiccant) <= (Number(c.desiccant_low) >= 0 ? Number(c.desiccant_low) : 5)));
      });
    }
    // dernier repas : horodatage → heure (aujourd'hui) ou date courte ; texte brut sinon
    _when(id) {
      const s = this._st(id); if (!s || /^(unknown|unavailable|)$/i.test(String(s.state))) return '--';
      const d = new Date(s.state); if (isNaN(d)) return String(s.state);
      const loc = window.applianceLocale(this._c, this._hass), t = window.applianceClock ? window.applianceClock(this._hass, d, loc) : d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
      return d.toDateString() === new Date().toDateString() ? t : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${t}`;
    }
    // valeurs Zigbee2MQTT (schedule, manual, remote, mode…) → texte traduit quand il existe
    _tr(v) { const k = `v_${String(v).toLowerCase().replace(/[^a-z0-9]+/g, '_')}`; return T[this._lang()][k] ?? T.en[k] ?? v; }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, AppliancePetFeederCard);

  /* ---- éditeur visuel ---- */
  class AppliancePetFeederCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const oldModel = this._c.model;
          this._c = e.detail.value;
          if (oldModel !== this._c.model) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...(MODELS[modelKey(this._c.model)]?.native ? [{ name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } }] : []),
        ent('entity_feed'), { name: 'feed_amount', default: 10, selector: { number: { min: 1, max: 400, step: 1, mode: 'box', unit_of_measurement: 'g' } } }, ent('entity_feeding', ['binary_sensor', 'input_boolean']), ent('entity_schedule', ['switch', 'input_boolean']), { name: 'feed_option', selector: { text: {} } }, ent('entity_source'), ent('entity_serving', 'number'), ent('entity_portion_weight', 'number'),
        ent('entity_portions', 'sensor'), ent('entity_weight', 'sensor'), ent('entity_planned', 'sensor'), ent('entity_error'), ent('entity_led', 'switch'), ent('entity_child_lock', 'switch'), ent('entity_mode', 'select'),
        ent('entity_level', ['input_number', 'number', 'sensor', 'binary_sensor']),
        ent('entity_desiccant', 'sensor'), ent('entity_desiccant_reset', ['button', 'input_button', 'script']), ent('entity_last_feed', ['sensor', 'input_datetime']),
        { name: 'desiccant_low', default: 5, selector: { number: { min: 0, max: 60, step: 1, mode: 'box' } } },
        { name: 'hopper_capacity', default: 1500, selector: { number: { min: 50, max: 20000, step: 50, mode: 'box', unit_of_measurement: 'g' } } },
        { name: 'daily_consumption', selector: { number: { min: 0, max: 2000, step: 5, mode: 'box', unit_of_measurement: 'g' } } },
        { name: 'food_low', default: 25, selector: { number: { min: 0, max: 100, step: 5, mode: 'box', unit_of_measurement: '%' } } },
        { name: 'daily_goal', default: 6, selector: { number: { min: 1, max: 20, step: 1, mode: 'box' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...(MODELS[modelKey(this._c.model)]?.native ? [bool('show_battery')] : []), bool('compact', false), bool('show_controls'), bool('show_portions'), bool('show_weight'), bool('show_serving'), bool('show_source'), bool('show_mode'), bool('show_level'), bool('show_autonomy'), bool('show_desiccant'), bool('show_last_feed'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      if (MODELS[modelKey(this._c.model)]?.native) {
        this._form.schema = [
          ...this._form.schema.filter(f => ['name','model','illustration_size','transparent','language','battery_low'].includes(f.name)),
          { name: 'entity_connectivity', selector: { entity: { domain: 'binary_sensor', device_class: 'connectivity' } } },
          { name: 'entity_battery', selector: { entity: { domain: 'sensor', device_class: 'battery' } } },
          { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('animations'), bool('show_battery')] }
        ];
      }
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'pet_feeder_model' : s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', AppliancePetFeederCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Distributeur de croquettes (Aqara Smart Pet Feeder C1, PETKIT Fresh Element Solo, en photo) : croquettes qui tombent dans la gamelle, portions du jour, erreur, sécurité enfant, mode.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
