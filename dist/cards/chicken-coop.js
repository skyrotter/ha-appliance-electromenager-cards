/* Carte « Poulailler » — custom:appliance-chicken-coop-card
 * Poulailler d'hiver : température et humidité du poulailler, ampoule chauffante (prise ou interrupteur), abreuvoir chauffant, porte
 * motorisée (cover : ouvrir / stop / fermer) et un interrupteur de réserve. Toutes les entités sont facultatives.
 * Dessin : le poulailler en coupe avec ses deux poules, l'ampoule en céramique qui rougeoie et fait onduler la chaleur quand elle est
 * allumée, l'abreuvoir pris dans la glace quand il fait froid et qu'il n'est pas chauffé (glace qui fond, vapeur, quand il l'est),
 * la trappe qui monte et descend, de la neige et du givre sous le seuil de gel.
 * Alertes : gel sans abreuvoir chauffant (freeze_alert, 0 °C par défaut), humidité trop élevée (humidity_high, 80 %).
 */
(() => {
  const TAG = 'appliance-chicken-coop-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Chicken coop","temp":"Temperature","hum":"Humidity","heater":"Heating","waterer":"Water","door":"Door","spare":"Spare","unavailable":"Unavailable","alert":"Alert","heating":"Heating","cold":"Cold","ok":"OK","on":"On","off":"Off","open":"Open","closed":"Closed","open_door":"Open","close_door":"Close","warn_freeze":"Freezing: the heated waterer is off","warn_humidity":"Humidity too high","f_entity_temperature":"Temperature sensor","f_entity_humidity":"Humidity sensor","f_entity_heater":"Heating (ceramic bulb) switch","f_entity_waterer":"Heated waterer switch","f_entity_door":"Door (cover)","f_entity_spare":"Spare switch","f_spare_name":"Spare switch name","f_spare_icon":"Spare switch icon","f_freeze_alert":"Freezing alert at or below (°C)","f_humidity_high":"High humidity alert above (%)","f_show_buttons":"Show the buttons","f_show_temp":"Show the temperature","f_show_hum":"Show the humidity","f_show_heater":"Show the heating","f_show_waterer":"Show the waterer","f_show_door":"Show the door","f_show_spare":"Show the spare switch","f_animations":"Animations"},"cs":{"name":"Kurník","temp":"Teplota","hum":"Vlhkost","heater":"Topení","waterer":"Voda","door":"Dvířka","spare":"Rezerva","unavailable":"Nedostupné","alert":"Upozornění","heating":"Topí","cold":"Zima","ok":"OK","on":"Zapnuto","off":"Vypnuto","open":"Otevřeno","closed":"Zavřeno","open_door":"Otevřít","close_door":"Zavřít","warn_freeze":"Mráz: vyhřívané napáječko je vypnuté","warn_humidity":"Příliš vysoká vlhkost","f_entity_temperature":"Senzor teploty","f_entity_humidity":"Senzor vlhkosti","f_entity_heater":"Přepínač topení (keramická žárovka)","f_entity_waterer":"Přepínač vyhřívaného napáječka","f_entity_door":"Dvířka (cover)","f_entity_spare":"Rezervní přepínač","f_spare_name":"Název rezervního přepínače","f_spare_icon":"Ikona rezervního přepínače","f_freeze_alert":"Upozornění na mráz při nebo pod (°C)","f_humidity_high":"Upozornění na vysokou vlhkost nad (%)","f_show_buttons":"Zobrazit tlačítka","f_show_temp":"Zobrazit teplotu","f_show_hum":"Zobrazit vlhkost","f_show_heater":"Zobrazit topení","f_show_waterer":"Zobrazit napáječko","f_show_door":"Zobrazit dvířka","f_show_spare":"Zobrazit rezervní přepínač","f_animations":"Animace"},"da":{"name":"Hønsehus","temp":"Temperatur","hum":"Luftfugtighed","heater":"Varme","waterer":"Vand","door":"Dør","spare":"Ekstra","unavailable":"Utilgængelig","alert":"Alarm","heating":"Opvarmer","cold":"Koldt","ok":"OK","on":"Tændt","off":"Slukket","open":"Åben","closed":"Lukket","open_door":"Åbn","close_door":"Luk","warn_freeze":"Frost: den opvarmede vandforsyning er slukket","warn_humidity":"For høj luftfugtighed","f_entity_temperature":"Temperatursensor","f_entity_humidity":"Fugtsensor","f_entity_heater":"Switch til varme (keramisk pære)","f_entity_waterer":"Switch til opvarmet vandforsyning","f_entity_door":"Dør (cover)","f_entity_spare":"Ekstra switch","f_spare_name":"Navn på ekstra switch","f_spare_icon":"Ikon for ekstra switch","f_freeze_alert":"Frostalarm ved eller under (°C)","f_humidity_high":"Alarm for høj luftfugtighed over (%)","f_show_buttons":"Vis knapperne","f_show_temp":"Vis temperaturen","f_show_hum":"Vis luftfugtigheden","f_show_heater":"Vis varmen","f_show_waterer":"Vis vandforsyningen","f_show_door":"Vis døren","f_show_spare":"Vis den ekstra switch","f_animations":"Animationer"},"de":{"name":"Hühnerstall","temp":"Temperatur","hum":"Luftfeuchtigkeit","heater":"Heizung","waterer":"Wasser","door":"Tür","spare":"Reserve","unavailable":"Nicht verfügbar","alert":"Warnung","heating":"Heizt","cold":"Kalt","ok":"OK","on":"An","off":"Aus","open":"Offen","closed":"Geschlossen","open_door":"Öffnen","close_door":"Schließen","warn_freeze":"Frost: die beheizte Tränke ist aus","warn_humidity":"Luftfeuchtigkeit zu hoch","f_entity_temperature":"Temperatursensor","f_entity_humidity":"Feuchtesensor","f_entity_heater":"Schalter Heizung (Keramiklampe)","f_entity_waterer":"Schalter beheizte Tränke","f_entity_door":"Tür (Cover)","f_entity_spare":"Reserveschalter","f_spare_name":"Name des Reserveschalters","f_spare_icon":"Symbol des Reserveschalters","f_freeze_alert":"Frostwarnung bei oder unter (°C)","f_humidity_high":"Warnung hohe Luftfeuchtigkeit über (%)","f_show_buttons":"Tasten anzeigen","f_show_temp":"Temperatur anzeigen","f_show_hum":"Luftfeuchtigkeit anzeigen","f_show_heater":"Heizung anzeigen","f_show_waterer":"Tränke anzeigen","f_show_door":"Tür anzeigen","f_show_spare":"Reserveschalter anzeigen","f_animations":"Animationen"},"es":{"name":"Gallinero","temp":"Temperatura","hum":"Humedad","heater":"Calefacción","waterer":"Agua","door":"Puerta","spare":"Auxiliar","unavailable":"No disponible","alert":"Alerta","heating":"Calentando","cold":"Frío","ok":"OK","on":"Encendido","off":"Apagado","open":"Abierta","closed":"Cerrada","open_door":"Abrir","close_door":"Cerrar","warn_freeze":"Helada: el bebedero calefactado está apagado","warn_humidity":"Humedad demasiado alta","f_entity_temperature":"Sensor de temperatura","f_entity_humidity":"Sensor de humedad","f_entity_heater":"Interruptor de calefacción (bombilla cerámica)","f_entity_waterer":"Interruptor del bebedero calefactado","f_entity_door":"Puerta (cover)","f_entity_spare":"Interruptor auxiliar","f_spare_name":"Nombre del interruptor auxiliar","f_spare_icon":"Icono del interruptor auxiliar","f_freeze_alert":"Alerta de helada a partir de (°C)","f_humidity_high":"Alerta de humedad alta por encima de (%)","f_show_buttons":"Mostrar los botones","f_show_temp":"Mostrar la temperatura","f_show_hum":"Mostrar la humedad","f_show_heater":"Mostrar la calefacción","f_show_waterer":"Mostrar el bebedero","f_show_door":"Mostrar la puerta","f_show_spare":"Mostrar el interruptor auxiliar","f_animations":"Animaciones"},"fr":{"name":"Poulailler","temp":"Température","hum":"Humidité","heater":"Chauffage","waterer":"Abreuvoir","door":"Porte","spare":"Réserve","unavailable":"Indisponible","alert":"Alerte","heating":"Chauffe","cold":"Froid","ok":"OK","on":"Allumé","off":"Éteint","open":"Ouverte","closed":"Fermée","open_door":"Ouvrir","close_door":"Fermer","warn_freeze":"Gel : l'abreuvoir chauffant est éteint","warn_humidity":"Humidité trop élevée","f_entity_temperature":"Capteur de température","f_entity_humidity":"Capteur d'humidité","f_entity_heater":"Interrupteur du chauffage (ampoule céramique)","f_entity_waterer":"Interrupteur de l'abreuvoir chauffant","f_entity_door":"Porte (cover)","f_entity_spare":"Interrupteur de réserve","f_spare_name":"Nom de l'interrupteur de réserve","f_spare_icon":"Icône de l'interrupteur de réserve","f_freeze_alert":"Alerte gel à partir de (°C)","f_humidity_high":"Alerte humidité au-dessus de (%)","f_show_buttons":"Afficher les boutons","f_show_temp":"Afficher la température","f_show_hum":"Afficher l'humidité","f_show_heater":"Afficher le chauffage","f_show_waterer":"Afficher l'abreuvoir","f_show_door":"Afficher la porte","f_show_spare":"Afficher l'interrupteur de réserve","f_animations":"Animations"},"hu":{"name":"Tyúkól","temp":"Hőmérséklet","hum":"Páratartalom","heater":"Fűtés","waterer":"Víz","door":"Ajtó","spare":"Tartalék","unavailable":"Nem elérhető","alert":"Riasztás","heating":"Fűtés","cold":"Hideg","ok":"OK","on":"Be","off":"Ki","open":"Nyitva","closed":"Zárva","open_door":"Nyitás","close_door":"Zárás","warn_freeze":"Fagypont alatt: a fűtött itató ki van kapcsolva","warn_humidity":"Túl magas a páratartalom","f_entity_temperature":"Hőmérséklet-érzékelő","f_entity_humidity":"Páratartalom-érzékelő","f_entity_heater":"Fűtés (kerámia izzó) kapcsoló","f_entity_waterer":"Fűtött itató kapcsolója","f_entity_door":"Ajtó (cover)","f_entity_spare":"Tartalék kapcsoló","f_spare_name":"Tartalék kapcsoló neve","f_spare_icon":"Tartalék kapcsoló ikonja","f_freeze_alert":"Fagyriasztás ennél vagy alatta (°C)","f_humidity_high":"Magas páratartalom riasztás e felett (%)","f_show_buttons":"Gombok megjelenítése","f_show_temp":"Hőmérséklet megjelenítése","f_show_hum":"Páratartalom megjelenítése","f_show_heater":"Fűtés megjelenítése","f_show_waterer":"Itató megjelenítése","f_show_door":"Ajtó megjelenítése","f_show_spare":"Tartalék kapcsoló megjelenítése","f_animations":"Animációk"},"it":{"name":"Pollaio","temp":"Temperatura","hum":"Umidità","heater":"Riscaldamento","waterer":"Acqua","door":"Porta","spare":"Ausiliario","unavailable":"Non disponibile","alert":"Allerta","heating":"Riscaldamento","cold":"Freddo","ok":"OK","on":"Acceso","off":"Spento","open":"Aperta","closed":"Chiusa","open_door":"Apri","close_door":"Chiudi","warn_freeze":"Gelo: l'abbeveratoio riscaldato è spento","warn_humidity":"Umidità troppo alta","f_entity_temperature":"Sensore di temperatura","f_entity_humidity":"Sensore di umidità","f_entity_heater":"Switch riscaldamento (lampada ceramica)","f_entity_waterer":"Switch abbeveratoio riscaldato","f_entity_door":"Porta (cover)","f_entity_spare":"Switch ausiliario","f_spare_name":"Nome dello switch ausiliario","f_spare_icon":"Icona dello switch ausiliario","f_freeze_alert":"Allarme gelo a o sotto (°C)","f_humidity_high":"Allarme umidità alta sopra (%)","f_show_buttons":"Mostra i pulsanti","f_show_temp":"Mostra la temperatura","f_show_hum":"Mostra l'umidità","f_show_heater":"Mostra il riscaldamento","f_show_waterer":"Mostra l'abbeveratoio","f_show_door":"Mostra la porta","f_show_spare":"Mostra lo switch ausiliario","f_animations":"Animazioni"},"nb":{"name":"Hønsehus","temp":"Temperatur","hum":"Fuktighet","heater":"Oppvarming","waterer":"Vann","door":"Dør","spare":"Reserve","unavailable":"Utilgjengelig","alert":"Varsel","heating":"Varmer opp","cold":"Kaldt","ok":"OK","on":"På","off":"Av","open":"Åpen","closed":"Lukket","open_door":"Åpne","close_door":"Lukk","warn_freeze":"Frost: den oppvarmede vannbeholderen er av","warn_humidity":"For høy fuktighet","f_entity_temperature":"Temperatursensor","f_entity_humidity":"Fuktighetssensor","f_entity_heater":"Bryter for oppvarming (keramisk pære)","f_entity_waterer":"Bryter for oppvarmet vannbeholder","f_entity_door":"Dør (cover)","f_entity_spare":"Reservebryter","f_spare_name":"Navn på reservebryter","f_spare_icon":"Ikon for reservebryter","f_freeze_alert":"Frostvarsel ved eller under (°C)","f_humidity_high":"Varsel om høy fuktighet over (%)","f_show_buttons":"Vis knappene","f_show_temp":"Vis temperaturen","f_show_hum":"Vis fuktigheten","f_show_heater":"Vis oppvarmingen","f_show_waterer":"Vis vannbeholderen","f_show_door":"Vis døren","f_show_spare":"Vis reservebryteren","f_animations":"Animasjoner"},"nl":{"name":"Kippenhok","temp":"Temperatuur","hum":"Vochtigheid","heater":"Verwarming","waterer":"Water","door":"Deur","spare":"Reserve","unavailable":"Niet beschikbaar","alert":"Alarm","heating":"Verwarmt","cold":"Koud","ok":"OK","on":"Aan","off":"Uit","open":"Open","closed":"Dicht","open_door":"Openen","close_door":"Sluiten","warn_freeze":"Vorst: de verwarmde drinkbak is uit","warn_humidity":"Vochtigheid te hoog","f_entity_temperature":"Temperatuursensor","f_entity_humidity":"Vochtigheidssensor","f_entity_heater":"Schakelaar verwarming (keramische lamp)","f_entity_waterer":"Schakelaar verwarmde drinkbak","f_entity_door":"Deur (cover)","f_entity_spare":"Reserveschakelaar","f_spare_name":"Naam reserveschakelaar","f_spare_icon":"Pictogram reserveschakelaar","f_freeze_alert":"Vorstalarm bij of onder (°C)","f_humidity_high":"Alarm hoge vochtigheid boven (%)","f_show_buttons":"Knoppen tonen","f_show_temp":"Temperatuur tonen","f_show_hum":"Vochtigheid tonen","f_show_heater":"Verwarming tonen","f_show_waterer":"Drinkbak tonen","f_show_door":"Deur tonen","f_show_spare":"Reserveschakelaar tonen","f_animations":"Animaties"},"pl":{"name":"Kurnik","temp":"Temperatura","hum":"Wilgotność","heater":"Ogrzewanie","waterer":"Woda","door":"Drzwi","spare":"Zapasowy","unavailable":"Niedostępny","alert":"Alarm","heating":"Ogrzewanie","cold":"Zimno","ok":"OK","on":"Włączone","off":"Wyłączone","open":"Otwarte","closed":"Zamknięte","open_door":"Otwórz","close_door":"Zamknij","warn_freeze":"Mróz: podgrzewane poidełko jest wyłączone","warn_humidity":"Zbyt wysoka wilgotność","f_entity_temperature":"Czujnik temperatury","f_entity_humidity":"Czujnik wilgotności","f_entity_heater":"Przełącznik ogrzewania (żarówka ceramiczna)","f_entity_waterer":"Przełącznik podgrzewanego poidełka","f_entity_door":"Drzwi (cover)","f_entity_spare":"Przełącznik zapasowy","f_spare_name":"Nazwa przełącznika zapasowego","f_spare_icon":"Ikona przełącznika zapasowego","f_freeze_alert":"Alarm mrozu przy lub poniżej (°C)","f_humidity_high":"Alarm wysokiej wilgotności powyżej (%)","f_show_buttons":"Pokaż przyciski","f_show_temp":"Pokaż temperaturę","f_show_hum":"Pokaż wilgotność","f_show_heater":"Pokaż ogrzewanie","f_show_waterer":"Pokaż poidełko","f_show_door":"Pokaż drzwi","f_show_spare":"Pokaż przełącznik zapasowy","f_animations":"Animacje"},"pt-BR":{"name":"Galinheiro","temp":"Temperatura","hum":"Umidade","heater":"Aquecimento","waterer":"Bebedouro","door":"Porta","spare":"Reserva","unavailable":"Indisponível","alert":"Alerta","heating":"Aquecendo","cold":"Frio","ok":"OK","on":"Ligado","off":"Desligado","open":"Aberta","closed":"Fechada","open_door":"Abrir","close_door":"Fechar","warn_freeze":"Congelamento: o bebedouro aquecido está desligado","warn_humidity":"Umidade demasiado alta","f_entity_temperature":"Sensor de temperatura","f_entity_humidity":"Sensor de umidade","f_entity_heater":"Interruptor do aquecimento (lâmpada de cerâmica)","f_entity_waterer":"Interruptor do bebedouro aquecido","f_entity_door":"Porta (cover)","f_entity_spare":"Interruptor de reserva","f_spare_name":"Nome do interruptor de reserva","f_spare_icon":"Ícone do interruptor de reserva","f_freeze_alert":"Alerta de gelo a partir de (°C)","f_humidity_high":"Alerta de umidade acima de (%)","f_show_buttons":"Exibir os botões","f_show_temp":"Exibir a temperatura","f_show_hum":"Exibir a umidade","f_show_heater":"Exibir o aquecimento","f_show_waterer":"Exibir o bebedouro","f_show_door":"Exibir a porta","f_show_spare":"Exibir o interruptor de reserva","f_animations":"Animações"},"pt-PT":{"name":"Galinheiro","temp":"Temperatura","hum":"Humidade","heater":"Aquecimento","waterer":"Bebedouro","door":"Porta","spare":"Reserva","unavailable":"Indisponível","alert":"Alerta","heating":"A aquecer","cold":"Frio","ok":"OK","on":"Ligado","off":"Desligado","open":"Aberta","closed":"Fechada","open_door":"Abrir","close_door":"Fechar","warn_freeze":"Gelo: o bebedouro aquecido está desligado","warn_humidity":"Humidade demasiado alta","f_entity_temperature":"Sensor de temperatura","f_entity_humidity":"Sensor de humidade","f_entity_heater":"Interruptor do aquecimento (lâmpada de cerâmica)","f_entity_waterer":"Interruptor do bebedouro aquecido","f_entity_door":"Porta (cover)","f_entity_spare":"Interruptor de reserva","f_spare_name":"Nome do interruptor de reserva","f_spare_icon":"Ícone do interruptor de reserva","f_freeze_alert":"Alerta de gelo a partir de (°C)","f_humidity_high":"Alerta de humidade acima de (%)","f_show_buttons":"Mostrar os botões","f_show_temp":"Mostrar a temperatura","f_show_hum":"Mostrar a humidade","f_show_heater":"Mostrar o aquecimento","f_show_waterer":"Mostrar o bebedouro","f_show_door":"Mostrar a porta","f_show_spare":"Mostrar o interruptor de reserva","f_animations":"Animações"},"ro":{"name":"Coteț de găini","temp":"Temperatură","hum":"Umiditate","heater":"Încălzire","waterer":"Apă","door":"Ușă","spare":"Rezervă","unavailable":"Indisponibil","alert":"Alertă","heating":"Încălzire","cold":"Frig","ok":"OK","on":"Pornit","off":"Oprit","open":"Deschis","closed":"Închis","open_door":"Deschide","close_door":"Închide","warn_freeze":"Îngheț: adăpătoarea încălzită este oprită","warn_humidity":"Umiditate prea mare","f_entity_temperature":"Senzor de temperatură","f_entity_humidity":"Senzor de umiditate","f_entity_heater":"Comutator încălzire (bec ceramic)","f_entity_waterer":"Comutator adăpătoare încălzită","f_entity_door":"Ușă (cover)","f_entity_spare":"Comutator de rezervă","f_spare_name":"Numele comutatorului de rezervă","f_spare_icon":"Pictograma comutatorului de rezervă","f_freeze_alert":"Alertă de îngheț la sau sub (°C)","f_humidity_high":"Alertă umiditate ridicată peste (%)","f_show_buttons":"Afișează butoanele","f_show_temp":"Afișează temperatura","f_show_hum":"Afișează umiditatea","f_show_heater":"Afișează încălzirea","f_show_waterer":"Afișează adăpătoarea","f_show_door":"Afișează ușa","f_show_spare":"Afișează comutatorul de rezervă","f_animations":"Animații"},"ru":{"name":"Курятник","temp":"Температура","hum":"Влажность","heater":"Обогрев","waterer":"Вода","door":"Дверь","spare":"Запасной","unavailable":"Недоступно","alert":"Тревога","heating":"Обогрев","cold":"Холодно","ok":"ОК","on":"Вкл","off":"Выкл","open":"Открыта","closed":"Закрыта","open_door":"Открыть","close_door":"Закрыть","warn_freeze":"Мороз: поилка с подогревом выключена","warn_humidity":"Слишком высокая влажность","f_entity_temperature":"Датчик температуры","f_entity_humidity":"Датчик влажности","f_entity_heater":"Выключатель обогрева (керамическая лампа)","f_entity_waterer":"Выключатель поилки с подогревом","f_entity_door":"Дверь (cover)","f_entity_spare":"Запасной выключатель","f_spare_name":"Название запасного выключателя","f_spare_icon":"Значок запасного выключателя","f_freeze_alert":"Оповещение о морозе при температуре не выше (°C)","f_humidity_high":"Оповещение о высокой влажности выше (%)","f_show_buttons":"Показывать кнопки","f_show_temp":"Показывать температуру","f_show_hum":"Показывать влажность","f_show_heater":"Показывать обогрев","f_show_waterer":"Показывать поилку","f_show_door":"Показывать дверь","f_show_spare":"Показывать запасной выключатель","f_animations":"Анимации"},"sr":{"name":"Кокошињац","temp":"Температура","hum":"Влажност","heater":"Грејање","waterer":"Вода","door":"Врата","spare":"Резервно","unavailable":"Недоступно","alert":"Упозорење","heating":"Грејање","cold":"Хладно","ok":"OK","on":"Укључено","off":"Искључено","open":"Отворено","closed":"Затворено","open_door":"Отвори","close_door":"Затвори","warn_freeze":"Смрзавање: грејана појилица је искључена","warn_humidity":"Превисока влажност","f_entity_temperature":"Сензор температуре","f_entity_humidity":"Сензор влажности","f_entity_heater":"Прекидач грејања (керамичка сијалица)","f_entity_waterer":"Прекидач грејане појилице","f_entity_door":"Врата (cover)","f_entity_spare":"Резервни прекидач","f_spare_name":"Назив резервног прекидача","f_spare_icon":"Икона резервног прекидача","f_freeze_alert":"Упозорење на смрзавање на или испод (°C)","f_humidity_high":"Упозорење на високу влажност изнад (%)","f_show_buttons":"Прикажи дугмад","f_show_temp":"Прикажи температуру","f_show_hum":"Прикажи влажност","f_show_heater":"Прикажи грејање","f_show_waterer":"Прикажи појилицу","f_show_door":"Прикажи врата","f_show_spare":"Прикажи резервни прекидач","f_animations":"Анимације"},"sr-Latn":{"name":"Kokošinjac","temp":"Temperatura","hum":"Vlažnost","heater":"Grejanje","waterer":"Voda","door":"Vrata","spare":"Rezervno","unavailable":"Nedostupno","alert":"Upozorenje","heating":"Grejanje","cold":"Hladno","ok":"OK","on":"Uključeno","off":"Isključeno","open":"Otvoreno","closed":"Zatvoreno","open_door":"Otvori","close_door":"Zatvori","warn_freeze":"Smrzavanje: grejana pojilica je isključena","warn_humidity":"Previsoka vlažnost","f_entity_temperature":"Senzor temperature","f_entity_humidity":"Senzor vlažnosti","f_entity_heater":"Prekidač grejanja (keramička sijalica)","f_entity_waterer":"Prekidač grejane pojilice","f_entity_door":"Vrata (cover)","f_entity_spare":"Rezervni prekidač","f_spare_name":"Naziv rezervnog prekidača","f_spare_icon":"Ikona rezervnog prekidača","f_freeze_alert":"Upozorenje na smrzavanje na ili ispod (°C)","f_humidity_high":"Upozorenje na visoku vlažnost iznad (%)","f_show_buttons":"Prikaži dugmad","f_show_temp":"Prikaži temperaturu","f_show_hum":"Prikaži vlažnost","f_show_heater":"Prikaži grejanje","f_show_waterer":"Prikaži pojilicu","f_show_door":"Prikaži vrata","f_show_spare":"Prikaži rezervni prekidač","f_animations":"Animacije"},"sv":{"name":"Hönshus","temp":"Temperatur","hum":"Luftfuktighet","heater":"Värmer","waterer":"Vatten","door":"Dörr","spare":"Reserv","unavailable":"Otillgänglig","alert":"Varning","heating":"Värmer","cold":"Kallt","ok":"OK","on":"På","off":"Av","open":"Öppen","closed":"Stängd","open_door":"Öppna","close_door":"Stäng","warn_freeze":"Fryser: den värmda vattenautomaten är av","warn_humidity":"För hög luftfuktighet","f_entity_temperature":"Temperatursensor","f_entity_humidity":"Luftfuktighetssensor","f_entity_heater":"Switch för värme (keramisk lampa)","f_entity_waterer":"Switch för värmd vattenautomat","f_entity_door":"Dörr (cover)","f_entity_spare":"Reservswitch","f_spare_name":"Namn på reservswitch","f_spare_icon":"Ikon för reservswitch","f_freeze_alert":"Frostlarm vid eller under (°C)","f_humidity_high":"Larm för hög luftfuktighet över (%)","f_show_buttons":"Visa knapparna","f_show_temp":"Visa temperaturen","f_show_hum":"Visa luftfuktigheten","f_show_heater":"Visa värmen","f_show_waterer":"Visa vattenautomaten","f_show_door":"Visa dörren","f_show_spare":"Visa reservswitchen","f_animations":"Animationer"},"tr":{"name":"Tavuk kümesi","temp":"Sıcaklık","hum":"Nem","heater":"Isıtma","waterer":"Su","door":"Kapı","spare":"Yedek","unavailable":"Kullanılamıyor","alert":"Uyarı","heating":"Isıtıyor","cold":"Soğuk","ok":"Tamam","on":"Açık","off":"Kapalı","open":"Açık","closed":"Kapalı","open_door":"Aç","close_door":"Kapat","warn_freeze":"Donma: ısıtmalı suluk kapalı","warn_humidity":"Nem çok yüksek","f_entity_temperature":"Sıcaklık sensörü","f_entity_humidity":"Nem sensörü","f_entity_heater":"Isıtma (seramik ampul) anahtarı","f_entity_waterer":"Isıtmalı suluk anahtarı","f_entity_door":"Kapı (cover)","f_entity_spare":"Yedek anahtar","f_spare_name":"Yedek anahtar adı","f_spare_icon":"Yedek anahtar simgesi","f_freeze_alert":"Donma uyarısı eşiği (°C)","f_humidity_high":"Yüksek nem uyarısı eşiği (%)","f_show_buttons":"Düğmeleri göster","f_show_temp":"Sıcaklığı göster","f_show_hum":"Nemi göster","f_show_heater":"Isıtmayı göster","f_show_waterer":"Suluğu göster","f_show_door":"Kapıyı göster","f_show_spare":"Yedek anahtarı göster","f_animations":"Animasyonlar"},"uk":{"name":"Курник","temp":"Температура","hum":"Вологість","heater":"Обігрів","waterer":"Вода","door":"Двері","spare":"Запасний","unavailable":"Недоступно","alert":"Тривога","heating":"Обігрів","cold":"Холодно","ok":"ОК","on":"Увімк","off":"Вимк","open":"Відчинено","closed":"Зачинено","open_door":"Відчинити","close_door":"Зачинити","warn_freeze":"Мороз: напувалка з підігрівом вимкнена","warn_humidity":"Занадто висока вологість","f_entity_temperature":"Датчик температури","f_entity_humidity":"Датчик вологості","f_entity_heater":"Вимикач обігріву (керамічна лампа)","f_entity_waterer":"Вимикач напувалки з підігрівом","f_entity_door":"Двері (cover)","f_entity_spare":"Запасний вимикач","f_spare_name":"Назва запасного вимикача","f_spare_icon":"Значок запасного вимикача","f_freeze_alert":"Сповіщення про мороз за температури не вище (°C)","f_humidity_high":"Сповіщення про високу вологість вище (%)","f_show_buttons":"Показувати кнопки","f_show_temp":"Показувати температуру","f_show_hum":"Показувати вологість","f_show_heater":"Показувати обігрів","f_show_waterer":"Показувати напувалку","f_show_door":"Показувати двері","f_show_spare":"Показувати запасний вимикач","f_animations":"Анімації"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const fin = (v) => typeof v === 'number' && Number.isFinite(v);
  const OFFS = /^(unavailable|unknown|none|)$/i;

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --cc-ok:var(--appliance-ok-color,#43a047);--cc-warn:var(--appliance-warn-color,#ffa000);--cc-alert:var(--appliance-alert-color,#db4437);--cc-heat:#ff7a2f;--cc-cold:#6fc3ff}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.heating .badge{background:color-mix(in srgb,var(--cc-heat) 24%,transparent);color:var(--cc-heat)}
.cold .badge{background:color-mix(in srgb,var(--cc-cold) 24%,transparent);color:var(--cc-cold)}
.alert .badge{background:color-mix(in srgb,var(--cc-alert) 22%,transparent);color:var(--cc-alert)}
.warn{display:none;margin-top:4px;font-size:11px;font-weight:600;color:var(--cc-alert);text-align:center}.alert .warn{display:block}
svg{display:block;width:100%;max-width:calc(380px * var(--illus-scale,1));height:auto;margin:4px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color)}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}.tile .l span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--cc-alert)}
.ctrls{display:flex;justify-content:center;gap:6px;margin-top:6px;flex-wrap:wrap}.ctrls.hide{display:none}
.ctrls button{height:34px;min-width:34px;padding:0 10px;border-radius:17px;border:0;display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;color:var(--primary-text-color);font:inherit;font-size:12px;font-weight:600;
  background:var(--secondary-background-color,rgba(127,127,127,.18));transition:transform .15s,background .3s;--mdc-icon-size:18px}
.ctrls button:hover{transform:scale(1.05)}.ctrls button:active{transform:scale(.94)}.ctrls button.on{background:var(--cc-heat);color:#fff}.ctrls button.hide{display:none}
/* ---- dessin ---- */
.coldsky{opacity:0;transition:opacity 1.2s}.cold .coldsky,.alert .coldsky{opacity:.38}
.lamp{opacity:0;transition:opacity .6s}.heat .lamp{opacity:1}.heat .bulbglow{animation:ccpulse 2.4s ease-in-out infinite}
@keyframes ccpulse{50%{opacity:.6}}
.waves path,.basewaves path{fill:none;stroke:#ffb27a;stroke-width:1.4;stroke-linecap:round;opacity:0}
.heat .waves path,.warm .basewaves path{animation:ccwave 2.6s ease-in-out infinite}.waves path:nth-child(2),.basewaves path:nth-child(2){animation-delay:-.9s!important}.waves path:nth-child(3),.basewaves path:nth-child(3){animation-delay:-1.8s!important}
@keyframes ccwave{0%{opacity:0;transform:translateY(6px)}30%{opacity:.85}100%{opacity:0;transform:translateY(-10px)}}
.baseled{fill:#4a1f1f}.warm .baseled{fill:#ff3b2e;filter:drop-shadow(0 0 2px #ff3b2e)}
.ice{opacity:0;transition:opacity 1.2s}.frozen .ice{opacity:1}
.steam path{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;opacity:0}
.warm.freezing .steam path,.warm.cold .steam path{animation:ccsteam 3s ease-in-out infinite}.steam path:nth-child(2){animation-delay:-1.3s!important}
@keyframes ccsteam{0%{opacity:0;transform:translateY(4px)}30%{opacity:.75}100%{opacity:0;transform:translateY(-16px)}}
.door{transition:transform 1.6s ease}.dopen .door{transform:translateY(-38px)}
.dled{fill:#e53935}.dopen .dled{fill:#43d17a}.dled{filter:drop-shadow(0 0 1.5px currentColor)}
.sensled{fill:#43d17a}.alert .sensled{fill:#e53935;animation:ccblink 1s steps(2) infinite}@keyframes ccblink{50%{opacity:.2}}
.spl{opacity:0;transition:opacity .5s}.spon .spl{opacity:1}
.head1{transform-box:fill-box;transform-origin:15% 95%;animation:ccpeck 3.2s ease-in-out infinite}.h2 .head1{animation-delay:-1.1s}.h3 .head1{animation-delay:-2.2s}.h4 .head1{animation:ccpeck2 2.2s ease-in-out infinite}
@keyframes ccpeck{0%,62%,100%{transform:rotate(0)}70%,84%{transform:rotate(30deg)}}
@keyframes ccpeck2{0%,40%,100%{transform:rotate(0)}50%,70%{transform:rotate(55deg)}}
.outhen{opacity:0;transition:opacity .8s}.dopen .outhen{opacity:1}
.snow,.icicles{opacity:0;transition:opacity 1s}.cold .snow,.alert .snow,.freezing .snow{opacity:1}.freezing .icicles{opacity:1}
.flake{fill:#fff;opacity:0}.cold .flake,.freezing .flake{animation:ccfall 7s linear infinite}.flake:nth-of-type(2n){animation-duration:9s!important;animation-delay:-3s!important}.flake:nth-of-type(3n){animation-delay:-5s!important}
@keyframes ccfall{0%{opacity:0;transform:translate(0,0)}12%{opacity:.95}100%{opacity:0;transform:translate(-14px,215px)}}
.noanim *{animation:none!important}
.unavailable svg{filter:grayscale(.8) opacity(.65)}
`;

  // poule (repère : pattes au point 0,0 ; regard vers la droite) : queue, corps, aile, tête qui picore, crête, barbillons, pattes
  const HEN = (x, y, sc, body, wing, cls = '', flip = false) => `<g class="hen ${cls}" transform="translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})">
    <path d="M-9 -15 Q-19 -27 -15 -34 Q-11 -26 -8 -24 Q-10 -32 -5 -36 Q-4 -27 -2 -23 Z" fill="${wing}"/>
    <path d="M-12 -12 C-14 -22 -3 -27 7 -23 C13 -21 17 -14 15 -7 C13 -1 4 2 -3 1 C-9 0 -12 -5 -12 -12 Z" fill="${body}"/>
    <path d="M-6 -15 C-1 -18 7 -16 9 -10 C5 -6 -2 -6 -6 -10 Z" fill="${wing}" opacity=".85"/><path d="M-3 -12 q4 2 8 0 M-2 -9 q4 2 7 0" stroke="#000" stroke-opacity=".12" fill="none" stroke-width=".8"/>
    <g class="head1"><path d="M8 -21 C8 -27 12 -31 16 -30 C20 -29 21 -25 19 -21 C17 -18 11 -17 8 -21 Z" fill="${body}"/>
      <path d="M12 -30 q1 -4 3 -1 q1 -4 3 -1 q2 -2 2 2 q-4 1 -8 0 Z" fill="#d8322a"/><path d="M20 -25 l5 1.2 l-5 1.6 Z" fill="#f0a43a"/>
      <path d="M18.5 -22.5 q1.5 4 -1 4.5 q-1.6 -2 1 -4.5 Z" fill="#d8322a"/><circle cx="17" cy="-26" r="1.1" fill="#1d1d1d"/><circle cx="17.3" cy="-26.3" r=".35" fill="#fff"/></g>
    <path d="M0 0 V6 M6 0 V6" stroke="#e29a36" stroke-width="1.6" stroke-linecap="round"/><path d="M-2 6.5 H2 M4 6.5 H8" stroke="#e29a36" stroke-width="1.2" stroke-linecap="round"/></g>`;

  // scène d'hiver (repère 320 × 220) : ciel, collines, enclos grillagé, poulailler surélevé en coupe, abreuvoir chauffant dans l'enclos
  const SVG = (label) => `<svg viewBox="0 0 320 220" role="img" aria-label="${label}"><defs>
    <linearGradient id="ccsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb6d3"/><stop offset="1" stop-color="#e2edf3"/></linearGradient>
    <linearGradient id="ccboard" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a86b3a"/><stop offset=".5" stop-color="#c88b52"/><stop offset="1" stop-color="#9c6234"/></linearGradient>
    <linearGradient id="ccroof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c6670"/><stop offset="1" stop-color="#3e464e"/></linearGradient>
    <linearGradient id="ccinside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1e14"/><stop offset="1" stop-color="#4a3522"/></linearGradient>
    <linearGradient id="ccgalva" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e979f"/><stop offset=".35" stop-color="#eef1f3"/><stop offset=".7" stop-color="#b3bbc2"/><stop offset="1" stop-color="#7d868e"/></linearGradient>
    <linearGradient id ="ccdome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa3ab"/><stop offset=".4" stop-color="#f4f6f8"/><stop offset="1" stop-color="#8b949c"/></linearGradient>
    <radialGradient id="ccglow" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#ffb35c" stop-opacity=".95"/><stop offset=".5" stop-color="#ff6a1f" stop-opacity=".45"/><stop offset="1" stop-color="#ff4a00" stop-opacity="0"/></radialGradient>
    <radialGradient id="cclamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4c4"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <pattern id="ccmesh" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5 L2 0 H6 L8 3.5 L6 7 H2 Z" fill="none" stroke="#c4ccd2" stroke-width=".6"/></pattern>
    <pattern id="ccstraw" width="10" height="6" patternUnits="userSpaceOnUse"><rect width="10" height="6" fill="#c9a24a"/><path d="M0 4 L5 1 M4 6 L9 2 M6 5 L10 4" stroke="#e7c66d" stroke-width=".8"/><path d="M1 1 L4 5 M7 0 L9 3" stroke="#a98232" stroke-width=".7"/></pattern>
    <filter id="ccblur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="ccsoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    <clipPath id="ccroofc"><path d="M24 92 L106 46 L188 92 Z"/></clipPath><clipPath id="ccin"><rect x="50" y="98" width="74" height="54"/></clipPath><clipPath id="ccdoor"><rect x="142" y="110" width="24" height="42"/></clipPath></defs>
    <rect width="320" height="220" rx="12" fill="url(#ccsky)"/><rect class="coldsky" width="320" height="220" rx="12" fill="#2c4a6a"/>
    <path d="M0 150 Q60 118 130 140 T260 128 T320 136 V220 H0 Z" fill="#a9bfcc"/><path d="M0 160 Q80 140 170 156 T320 150 V220 H0 Z" fill="#94ad97"/>
    <!-- sol, neige -->
    <path d="M0 192 H320 V220 H0 Z" fill="#7f8f58"/><path d="M0 192 H320" stroke="#66763f" stroke-width="1.2"/>
    <g class="snow"><path d="M0 190 Q30 184 60 190 T120 189 T180 191 T240 188 T320 190 V220 H0 Z" fill="#f3f7fa"/><path d="M0 196 Q40 193 80 197 T160 196 T240 198 T320 196" stroke="#dbe6ee" stroke-width="1.2" fill="none"/></g>
    <!-- enclos : poteaux, lisse, grillage à poules -->
    <g><rect x="186" y="126" width="128" height="66" fill="url(#ccmesh)"/>${[186, 228, 270, 312].map((x) => `<rect x="${x - 2.5}" y="120" width="5" height="74" rx="1" fill="#9c6a3b" stroke="#6e4524" stroke-width=".8"/>`).join('')}
      <rect x="184" y="120" width="132" height="5" rx="1" fill="#b17a45" stroke="#6e4524" stroke-width=".8"/><g class="snow"><rect x="184" y="117" width="132" height="4" rx="2" fill="#f4f8fb"/></g></g>
    <!-- poulailler surélevé : pieds, plancher, bardage, découpe intérieure -->
    ${[40, 70, 140, 168].map((x) => `<rect x="${x}" y="152" width="6" height="40" fill="#8a5a30" stroke="#5e3b1d" stroke-width=".8"/>`).join('')}
    <rect x="34" y="88" width="144" height="66" fill="url(#ccboard)" stroke="#6e4524" stroke-width="1.2"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${46 + i * 12} 88 V154" stroke="#7d4f2a" stroke-opacity=".55" stroke-width="1"/><path d="M${40 + i * 12} ${96 + (i % 3) * 14} q2 6 0 12" stroke="#7d4f2a" stroke-opacity=".25" fill="none" stroke-width=".8"/>`).join('')}
    <rect x="32" y="150" width="148" height="6" rx="1" fill="#7a4d27"/>
    <!-- pondoir sur le côté gauche -->
    <rect x="12" y="112" width="24" height="30" fill="url(#ccboard)" stroke="#6e4524" stroke-width="1"/><path d="M9 112 L36 104 L36 112 Z" fill="url(#ccroof)" stroke="#2f363c" stroke-width=".8"/>
    <path d="M14 118 H34 M14 126 H34 M14 134 H34" stroke="#7d4f2a" stroke-opacity=".5"/><circle cx="18" cy="108.5" r="1.2" fill="#2f363c"/><circle cx="31" cy="105" r="1.2" fill="#2f363c"/>
    <!-- intérieur en coupe : paille, perchoir, poules, lampe chauffante à réflecteur -->
    <rect x="48" y="96" width="78" height="58" rx="2" fill="#5b3a1e"/>
    <g clip-path="url(#ccin)"><rect x="50" y="98" width="74" height="54" fill="url(#ccinside)"/>
      <g class="lamp"><ellipse cx="86" cy="118" rx="46" ry="40" fill="url(#ccglow)" filter="url(#ccblur)" class="bulbglow"/></g>
      <rect x="50" y="144" width="74" height="8" fill="url(#ccstraw)"/>
      <path d="M52 130 H122" stroke="#8a5a2f" stroke-width="3" stroke-linecap="round"/><path d="M58 130 V146 M116 130 V146" stroke="#6e4524" stroke-width="2"/>
      ${HEN(70, 128, .62, '#efe2c4', '#d8c7a2', 'h1')}${HEN(102, 128, .6, '#b8693a', '#94522b', 'h2')}
      ${HEN(66, 151, .5, '#2f2a28', '#4a423d', 'h3')}
      <g class="waves"><path d="M74 132 q3 -4 0 -8 t0 -8"/><path d="M86 134 q3 -4 0 -8 t0 -8"/><path d="M98 132 q3 -4 0 -8 t0 -8"/></g></g>
    <path d="M48 96 H126 V154 H48 Z" fill="none" stroke="#6e4524" stroke-width="2"/>
    <path d="M86 98 V104" stroke="#3b3f44" stroke-width="1.4"/><path d="M78 112 Q78 103 86 103 Q94 103 94 112 Z" fill="url(#ccdome)" stroke="#6f777e" stroke-width=".8"/><rect x="84" y="101" width="4" height="3" fill="#3b3f44"/>
    <ellipse cx="86" cy="113.5" rx="6.2" ry="3.4" fill="#7b2f17"/><g class="lamp"><ellipse cx="86" cy="113.5" rx="6.2" ry="3.4" fill="#ff7a2f"/><ellipse class="bulbglow" cx="86" cy="113.2" rx="3.4" ry="1.8" fill="#ffd38a"/></g>
    <!-- capteur de température / humidité au mur -->
    <rect x="128" y="102" width="11" height="15" rx="2" fill="#f2f4f6" stroke="#9aa3ab" stroke-width=".7"/><rect x="129.5" y="104" width="8" height="7" rx="1" fill="#1c2a33"/>
    <text id="ccsens" x="133.5" y="109.3" text-anchor="middle" font-size="3.6" font-weight="700" fill="#7fe0ff" font-family="Roboto,Arial,sans-serif">--</text><circle class="sensled" cx="133.5" cy="114" r=".9"/>
    <!-- trappe automatique : glissières, moteur avec voyant, porte qui coulisse ; rampe à tasseaux jusqu'à l'enclos -->
    <rect x="140" y="98" width="28" height="11" rx="2" fill="#2f363c" stroke="#1b1f23" stroke-width=".8"/><circle class="dled" cx="163" cy="103.5" r="1.6"/><rect x="144" y="101.5" width="12" height="2.2" rx="1" fill="#4b545c"/>
    <rect x="142" y="110" width="24" height="42" fill="#1c140e"/>
    <g clip-path="url(#ccdoor)"><g class="door"><rect x="142" y="110" width="24" height="42" fill="#d2d6da" stroke="#8b939a" stroke-width="1"/><path d="M145 118 H163 M145 126 H163 M145 134 H163 M145 142 H163" stroke="#a7afb6" stroke-width="1"/></g></g>
    <path d="M140.5 108 V154 M167.5 108 V154" stroke="#7d868e" stroke-width="2"/>
    <path d="M160 154 L208 190 L216 190 L168 154 Z" fill="#b17a45" stroke="#6e4524" stroke-width=".8"/>${[0, 1, 2, 3].map((i) => `<path d="M${168 + i * 10} ${160 + i * 7.5} l7 0" stroke="#6e4524" stroke-width="1.6"/>`).join('')}
    <!-- lanterne extérieure (interrupteur de réserve) -->
    <path d="M176 92 h5 v4" stroke="#2f363c" stroke-width="1.2" fill="none"/><rect x="178" y="96" width="7" height="9" rx="1" fill="#2f363c"/><rect x="179.2" y="97.2" width="4.6" height="6.6" fill="#59626b"/>
    <g class="spl"><rect x="179.2" y="97.2" width="4.6" height="6.6" fill="#ffd27a"/><circle cx="181.5" cy="101" r="18" fill="url(#cclamp)"/></g>
    <!-- toit en bardeaux, neige et glaçons -->
    <path d="M24 92 L106 46 L188 92 Z" fill="url(#ccroof)" stroke="#2c3238" stroke-width="1.2"/>
    <g clip-path="url(#ccroofc)">${[56, 64, 72, 80, 88].map((y) => { const k = (y - 46) / 46, x0 = 106 - 82 * k, x1 = 106 + 82 * k; return `<path d="M${x0.toFixed(1)} ${y} H${x1.toFixed(1)}" stroke="#2c3238" stroke-opacity=".55" stroke-width=".9"/>${Array.from({ length: Math.max(1, Math.floor((x1 - x0) / 9)) }, (_, i) => `<path d="M${(x0 + 4 + i * 9 + (y % 16 ? 4 : 0)).toFixed(1)} ${y} v-8" stroke="#2c3238" stroke-opacity=".35" stroke-width=".7"/>`).join('')}`; }).join('')}</g>
    <path d="M22 92 H190" stroke="#2c3238" stroke-width="2.4" stroke-linecap="round"/><circle cx="106" cy="66" r="5" fill="#2a1e14" stroke="#5a3a20" stroke-width="1.4"/>
    <g class="snow"><path d="M30 88 L106 50 L182 88 Q168 84 156 88 Q140 82 126 87 Q110 81 94 87 Q78 82 62 87 Q46 83 30 88 Z" fill="#f5f9fb"/>
      <path d="M8 107 L36 99 L36 103 Q22 104 8 109 Z" fill="#f5f9fb"/></g>
    <g class="icicles">${[34, 52, 70, 98, 122, 146, 170].map((x, i) => `<path d="M${x} 93 l2 ${6 + (i % 3) * 3} l2 -${6 + (i % 3) * 3} Z" fill="#dff1ff" stroke="#b9dcf3" stroke-width=".4"/>`).join('')}</g>
    <!-- abreuvoir chauffant dans l'enclos : socle chauffant (voyant), cuve galvanisée à double paroi, coupelle (eau ou glace) -->
    <g transform="translate(262 150)"><ellipse cx="0" cy="43" rx="30" ry="4" fill="#000" fill-opacity=".16"/>
      <rect x="-24" y="34" width="48" height="8" rx="3" fill="#2a2e33"/><circle class="baseled" cx="15" cy="38" r="1.6"/><path d="M-18 38 H6" stroke="#3f454b" stroke-width="1.2"/>
      <g class="basewaves"><path d="M-14 33 q2 -3 0 -6 t0 -6"/><path d="M0 33 q2 -3 0 -6 t0 -6"/><path d="M14 33 q2 -3 0 -6 t0 -6"/></g>
      <path d="M-22 26 Q-22 34 0 34 Q22 34 22 26 Z" fill="url(#ccgalva)" stroke="#6f777e" stroke-width=".8"/>
      <ellipse cx="0" cy="26" rx="22" ry="4.5" fill="#7d868e"/><ellipse class="water" cx="0" cy="26" rx="20" ry="3.6" fill="#6fb2da"/>
      <g class="ice"><ellipse cx="0" cy="26" rx="20" ry="3.6" fill="#eaf7ff"/><path d="M-12 25.5 l5 -1.4 l4 1.6 l5 -1.8 l5 1.4" stroke="#b9dcf3" stroke-width=".9" fill="none"/></g>
      <rect x="-15" y="-8" width="30" height="34" rx="3" fill="url(#ccgalva)" stroke="#6f777e" stroke-width=".9"/><path d="M-15 0 H15 M-15 16 H15" stroke="#6f777e" stroke-opacity=".5"/>
      <path d="M-15 -8 Q0 -22 15 -8 Z" fill="url(#ccgalva)" stroke="#6f777e" stroke-width=".9"/><path d="M-6 -17 Q0 -27 6 -17" fill="none" stroke="#6f777e" stroke-width="1.6"/>
      <g class="steam"><path d="M-8 20 q3 -5 0 -10 t0 -10"/><path d="M8 20 q3 -5 0 -10 t0 -10"/></g></g>
    <!-- poule dans l'enclos quand la trappe est ouverte -->
    <g class="outhen">${HEN(228, 191, .72, '#efe2c4', '#d8c7a2', 'h4')}</g>
    <g class="flakes">${[[20, 0], [58, -18], [96, -6], [140, -22], [182, -4], [222, -16], [262, -8], [300, -20], [40, -40], [200, -44]].map(([x, y]) => `<circle class="flake" cx="${x}" cy="${y}" r="${(1.4 + (x % 3) * .4).toFixed(1)}"/>`).join('')}</g>
  </svg>`;

  class ApplianceChickenCoopCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'temperature humidity', entity_door: 'cover+own',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), pick = (re, dom) => ids.find((i) => i.startsWith(dom) && re.test(i)) || '';
      return { entity_temperature: pick(/temp|poulailler|coop/i, 'sensor.'), entity_humidity: pick(/humid|poulailler|coop/i, 'sensor.'), entity_heater: pick(/chauff|heat|lampe|lamp|poulailler|coop/i, 'switch.') };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { freeze_alert: 0, humidity_high: 80, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 2 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _st(id) { const s = id && this._hass.states[id]; return s && !OFFS.test(String(s.state)) ? s : null; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return Number.isFinite(v) ? v : NaN; }
    _fmt(v, d = 0) { try { return new Intl.NumberFormat(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d }).format(v); } catch (e) { return String(Math.round(v * 10 ** d) / 10 ** d); } }
    _on(id) { const s = this._st(id); return !!s && /^(on|true|heat|heating|open|opening)$/i.test(String(s.state)); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // interrupteur / lumière / input_boolean : bascule ; cover : open_cover / stop_cover / close_cover
    _toggle(id) { if (!id) return; const d = id.split('.')[0]; this._hass.callService(['switch', 'light', 'input_boolean', 'fan'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: id }); }
    _cover(id, svc) { if (id) this._hass.callService('cover', svc, { entity_id: id }); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const BTN = [['heater', 'mdi:radiator'], ['waterer', 'mdi:water-thermometer'], ['spare', 'mdi:toggle-switch-outline'], ['open', 'mdi:arrow-up-bold'], ['stop', 'mdi:stop'], ['close', 'mdi:arrow-down-bold']];
      const TILES = [['temp', 'mdi:thermometer'], ['hum', 'mdi:water-percent'], ['heater', 'mdi:radiator'], ['waterer', 'mdi:water-thermometer'], ['door', 'mdi:door-sliding'], ['spare', 'mdi:toggle-switch-outline']];
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="cctitle"></div><div class="badge" id="ccbadge"></div></div>
        <div class="warn" id="ccwarn"></div>${SVG((this._c.name || this._t('name')).replace(/"/g, ''))}
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        <div class="ctrls" id="ccctl">${BTN.map(([k, ic]) => `<button data-a="${k}" class="hide"><ha-icon icon="${ic}"></ha-icon><span></span></button>`).join('')}</div></ha-card>`;
      this._root = root; this._card = root.querySelector('ha-card');
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_temperature || this._c.entity_heater));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => { const c = this._c; this._more({ temp: c.entity_temperature, hum: c.entity_humidity, heater: c.entity_heater, waterer: c.entity_waterer, door: c.entity_door, spare: c.entity_spare }[el.dataset.k]); }));
      root.querySelectorAll('.ctrls button').forEach((b) => b.addEventListener('click', () => {
        const c = this._c, a = b.dataset.a;
        if (a === 'heater' || a === 'waterer' || a === 'spare') this._toggle(c[`entity_${a}`]);
        else this._cover(c.entity_door, { open: 'open_cover', stop: 'stop_cover', close: 'close_cover' }[a]);
      }));
      this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, hass = this._hass;
      const tc = window.applianceTemp(hass, c), ts = this._st(c.entity_temperature);
      const temp = ts ? tc.conv(this._num(c.entity_temperature), ts) : NaN, tC = tc.toC ? tc.toC(temp) : temp;
      const hum = this._num(c.entity_humidity);
      const heat = this._on(c.entity_heater), warm = this._on(c.entity_waterer);
      const freezeAt = Number(c.freeze_alert), frozen = fin(tC) && tC <= freezeAt + 0.0001 && !warm && !!c.entity_waterer;
      const cold = fin(tC) && tC <= freezeAt + 5, freezing = fin(tC) && tC <= 0, spon = this._on(c.entity_spare);
      const dS = this._st(c.entity_door), dpos = dS && dS.attributes ? Number(dS.attributes.current_position) : NaN;
      const dState = dS ? String(dS.state).toLowerCase() : '', dOpen = fin(dpos) ? dpos > 50 : /open/.test(dState) && dState !== 'closed';
      const humBad = fin(hum) && hum >= Number(c.humidity_high);
      const known = [c.entity_temperature, c.entity_humidity, c.entity_heater, c.entity_waterer, c.entity_door].some((i) => this._st(i));
      const alert = frozen || humBad;
      this._card.className = `${!known ? 'unavailable' : alert ? 'alert' : heat ? 'heating' : cold ? 'cold' : 'ok'}${heat ? ' heat' : ''}${warm ? ' warm' : ''}${frozen ? ' frozen' : ''}${freezing ? ' freezing' : ''}${spon ? ' spon' : ''} ${dOpen ? 'dopen' : 'dclosed'}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('cctitle').textContent = c.name || this._t('name');
      // écran du capteur dessiné au mur : température, sinon humidité
      r.getElementById('ccsens').textContent = fin(temp) ? `${this._fmt(temp, 0)}°` : fin(hum) ? `${this._fmt(hum, 0)}%` : '--';
      r.getElementById('ccbadge').textContent = this._t(!known ? 'unavailable' : alert ? 'alert' : heat ? 'heating' : cold ? 'cold' : 'ok');
      r.getElementById('ccwarn').textContent = frozen ? this._t('warn_freeze') : humBad ? this._t('warn_humidity') : '';
      const onoff = (id) => (this._st(id) ? this._t(this._on(id) ? 'on' : 'off') : '');
      const doorTxt = !dS ? '' : this._t(fin(dpos) ? (dOpen ? 'open' : 'closed') : /clos/.test(dState) ? 'closed' : 'open');
      const V = {
        temp: [c.entity_temperature, fin(temp) ? this._fmt(temp, 1) : '', tc.unit], hum: [c.entity_humidity && fin(hum), this._fmt(hum, 0), '%'],
        heater: [c.entity_heater && this._st(c.entity_heater), onoff(c.entity_heater), ''], waterer: [c.entity_waterer && this._st(c.entity_waterer), onoff(c.entity_waterer), ''],
        door: [dS, doorTxt, fin(dpos) && dpos > 0 && dpos < 100 ? `${Math.round(dpos)} %` : ''], spare: [c.entity_spare && this._st(c.entity_spare), onoff(c.entity_spare), ''],
      };
      r.querySelectorAll('.tile:not(.extra)').forEach((el) => {
        const k = el.dataset.k, [show, val, unit] = V[k], on = (k === 'heater' && heat) || (k === 'waterer' && warm);
        el.classList.toggle('hide', !show || val === '' || c[`show_${k}`] === false);
        el.classList.toggle('bad', (k === 'temp' && frozen) || (k === 'hum' && humBad));
        el.querySelector('.lbl').textContent = k === 'spare' ? (c.spare_name || this._t('spare')) : this._t(k);
        const v = el.querySelector('.v'); v.textContent = val; if (unit) { const s = document.createElement('small'); s.textContent = unit; v.appendChild(s); }
        el.style.color = on ? 'var(--cc-heat)' : '';
      });
      const btn = (a, show, label, on) => { const b = r.querySelector(`.ctrls button[data-a="${a}"]`); b.classList.toggle('hide', !show); b.classList.toggle('on', !!on); b.querySelector('span').textContent = label; if (a === 'spare' && c.spare_icon) b.querySelector('ha-icon').setAttribute('icon', c.spare_icon); };
      btn('heater', !!c.entity_heater && c.show_buttons !== false, this._t('heater'), heat);
      btn('waterer', !!c.entity_waterer && c.show_buttons !== false, this._t('waterer'), warm);
      btn('spare', !!c.entity_spare && c.show_buttons !== false, c.spare_name || this._t('spare'), this._on(c.entity_spare));
      const dc = !!c.entity_door && c.show_buttons !== false;
      btn('open', dc, this._t('open_door'), false); btn('stop', dc, '', false); btn('close', dc, this._t('close_door'), false);
      r.getElementById('ccctl').classList.toggle('hide', !r.querySelector('.ctrls button:not(.hide)'));
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceChickenCoopCard);

  /* ---- éditeur visuel ---- */
  class ApplianceChickenCoopCardEditor extends HTMLElement {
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
      const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        ent('entity_temperature', 'sensor'), ent('entity_humidity', 'sensor'),
        ent('entity_heater', ['switch', 'light', 'input_boolean']), ent('entity_waterer', ['switch', 'light', 'input_boolean']),
        ent('entity_door', 'cover'), ent('entity_spare', ['switch', 'light', 'input_boolean']),
        { name: 'spare_name', selector: { text: {} } }, { name: 'spare_icon', selector: { icon: {} } },
        { type: 'grid', name: '', schema: [{ name: 'freeze_alert', default: 0, selector: { number: { min: -30, max: 15, step: 1, mode: 'box', unit_of_measurement: '°C' } } }, { name: 'humidity_high', default: 80, selector: { number: { min: 40, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } }] },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_buttons'), bool('show_temp'), bool('show_hum'), bool('show_heater'), bool('show_waterer'), bool('show_door'), bool('show_spare'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceChickenCoopCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Poulailler d\'hiver : température et humidité, ampoule chauffante, abreuvoir chauffant (alerte gel), porte motorisée et interrupteur de réserve.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/chicken-coop.md',
  });
})();
