/* Carte « Détecteur d'ouverture » — custom:appliance-door-sensor-card
 * Porte d'entrée, porte de service, porte coulissante, fenêtre ou fenêtre de toit (option model) en PVC blanc, vue de trois quarts (vitrage, panneau mouluré, poignée), avec le capteur d'ouverture
 * posé sur le cadre et son aimant sur le battant. Entité binary_sensor (door / opening / window / garage_door) :
 * fermée → le battant se referme ; ouverte → il pivote vers l'intérieur et la pièce s'éclaire ;
 * restée ouverte au-delà de open_alert_minutes → voyant rouge qui clignote, contour d'alerte, ondes et durée.
 * Batterie facultative (capteur % ou binary_sensor « pile faible ») : tuile + pictogramme qui clignote sous le seuil.
 * Capteurs d'ouverture supplémentaires (entities : poignée, deuxième vantail, volet…) : la porte est ouverte dès que l'un d'eux l'est ; une pastille par capteur.
 * Porte coulissante : side (left / right) sur chaque capteur dit quel vantail il surveille ; les deux ouverts, chacun glisse à moitié.
 * Fenêtre à deux vantaux (model: double_window, #1061) : vue presque de face ; mêmes côtés side, un seul capteur sans côté ouvre les deux.
 * Modèles en image (#1223) : porte intérieure (interior_door), porte en bois (wooden_door), fenêtre en bois à deux vantaux (wooden_double_window).
 * L'image est coupée en deux : le cadre, fixe, et le battant redressé à plat, que photoScene remet en perspective par bandes verticales.
 * Fenêtre oscillo-battante (entity_tilt, #1249 : window, double_window, wooden_double_window) : contact ouvert et angle au-dessus de tilt_threshold,
 * le battant (le droit s'il y en a deux) penche vers l'intérieur par le haut. Contact fermé : toujours fermée, comme la carte window.
 * Fenêtre de toit (model: roof_window, #1061) : posée dans la pente (G.p), vue de l'extérieur, battant pivotant sur son axe central.
 * entity_rain (fenêtre et fenêtre de toit) : gouttes, et alerte immédiate si la fenêtre est ouverte sous la pluie.
 * Tuiles : batterie, durée depuis le dernier changement.
 * La scène est en vraie 3D (rotation de 30° puis perspective douce) : les points sont projetés en JavaScript, le battant est animé
 * par interpolation (requestAnimationFrame) ; clignotements et ondes sont en CSS.
 */
(() => {
  const TAG = 'appliance-door-sensor-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Door sensor","tilted":"Tilted","name_service_door":"Service door sensor","name_window":"Window sensor","name_roof_window":"Roof window sensor","name_sliding_door":"Sliding door sensor","model_sliding_door":"Sliding door","model_front_door":"Front door","model_service_door":"Service door","model_interior_door":"Interior door","model_wooden_door":"Wooden door","model_window":"Window","model_double_window":"Window, two leaves","model_wooden_double_window":"Wooden window, two leaves","model_roof_window":"Roof window","closed":"Closed","open":"Open","left_open":"Left open","unavailable":"Unavailable","unknown":"Unavailable","battery":"Battery","since":"Since","open_since":"Open since","closed_since":"Closed since","open_for":"Open for {time}","rain_open":"It is raining, window open","low":"Low","ok":"OK","leaf":"Leaf","leaf_left":"Left","leaf_right":"Right","view":"View","v_front":"Front","v_side":"Side","reported_unknown":"Unknown","abode_on":"On","abode_off":"Off","abode_battery_low":"Low battery","abode_contact":"Door sensor"},"cs":{"name":"Dveřní senzor","tilted":"Vyklopeno","name_service_door":"Senzor servisních dveří","name_window":"Senzor okna","name_roof_window":"Senzor střešního okna","name_sliding_door":"Senzor posuvných dveří","model_sliding_door":"Posuvné dveře","model_front_door":"Vchodové dveře","model_service_door":"Servisní dveře","model_interior_door":"Interiérové dveře","model_wooden_door":"Dřevěné dveře","model_window":"Okno","model_double_window":"Dvoukřídlé okno","model_wooden_double_window":"Dřevěné dvoukřídlé okno","model_roof_window":"Střešní okno","closed":"Zavřeno","open":"Otevřeno","left_open":"Ponecháno otevřené","unavailable":"Nedostupné","unknown":"Nedostupné","battery":"Baterie","since":"Od","open_since":"Otevřeno od","closed_since":"Zavřeno od","open_for":"Otevřeno {time}","rain_open":"Prší, okno je otevřené","low":"Slabá","ok":"OK","leaf":"Křídlo","leaf_left":"Levé","leaf_right":"Pravé","view":"Pohled","v_front":"Zepředu","v_side":"Z boku","reported_unknown":"Neznámé","abode_on":"Zapnuto","abode_off":"Vypnuto","abode_battery_low":"Slabá baterie","abode_contact":"Dveřní senzor"},"da":{"name":"Dørsensor","tilted":"På klem","name_service_door":"Sensor til bagdør","name_window":"Vinduessensor","name_roof_window":"Ovenlyssensor","name_sliding_door":"Sensor til skydedør","model_sliding_door":"Skydedør","model_front_door":"Hoveddør","model_service_door":"Bagdør","model_interior_door":"Indvendig dør","model_wooden_door":"Trædør","model_window":"Vindue","model_double_window":"Vindue med to fløje","model_wooden_double_window":"Trævindue med to fløje","model_roof_window":"Ovenlysvindue","closed":"Lukket","open":"Åben","left_open":"Efterladt åben","unavailable":"Utilgængelig","unknown":"Utilgængelig","battery":"Batteri","since":"Siden","open_since":"Åben siden","closed_since":"Lukket siden","open_for":"Åben i {time}","rain_open":"Det regner, vinduet er åbent","low":"Lavt","ok":"OK","leaf":"Fløj","leaf_left":"Venstre","leaf_right":"Højre","view":"Visning","v_front":"Forfra","v_side":"Fra siden","reported_unknown":"Ukendt","abode_on":"Tændt","abode_off":"Slukket","abode_battery_low":"Lavt batteri","abode_contact":"Dørsensor"},"de":{"name":"Türsensor","tilted":"Gekippt","name_service_door":"Nebentürsensor","name_window":"Fenstersensor","name_roof_window":"Dachfenstersensor","name_sliding_door":"Schiebetürsensor","model_sliding_door":"Schiebetür","model_front_door":"Haustür","model_service_door":"Nebentür","model_interior_door":"Innentür","model_wooden_door":"Holztür","model_window":"Fenster","model_double_window":"Zweiflügeliges Fenster","model_wooden_double_window":"Zweiflügeliges Holzfenster","model_roof_window":"Dachfenster","closed":"Geschlossen","open":"Offen","left_open":"Offen gelassen","unavailable":"Nicht verfügbar","unknown":"Nicht verfügbar","battery":"Batterie","since":"Seit","open_since":"Offen seit","closed_since":"Geschlossen seit","open_for":"Seit {time} offen","rain_open":"Es regnet, Fenster offen","low":"Schwach","ok":"OK","leaf":"Flügel","leaf_left":"Links","leaf_right":"Rechts","view":"Ansicht","v_front":"Vorne","v_side":"Seite","reported_unknown":"Unbekannt","abode_on":"Ein","abode_off":"Aus","abode_battery_low":"Batterie schwach","abode_contact":"Türsensor"},"es":{"name":"Sensor de puerta","tilted":"Abatida","name_service_door":"Sensor de puerta de servicio","name_window":"Sensor de ventana","name_roof_window":"Sensor de ventana de tejado","name_sliding_door":"Sensor de puerta corredera","model_sliding_door":"Puerta corredera","model_front_door":"Puerta principal","model_service_door":"Puerta de servicio","model_interior_door":"Puerta interior","model_wooden_door":"Puerta de madera","model_window":"Ventana","model_double_window":"Ventana de dos hojas","model_wooden_double_window":"Ventana de madera de dos hojas","model_roof_window":"Ventana de tejado","closed":"Cerrada","open":"Abierta","left_open":"Se ha quedado abierta","unavailable":"No disponible","unknown":"No disponible","battery":"Batería","since":"Desde","open_since":"Abierta desde hace","closed_since":"Cerrada desde hace","open_for":"Abierta desde hace {time}","rain_open":"Llueve y la ventana está abierta","low":"Baja","ok":"OK","leaf":"Hoja","leaf_left":"Izquierda","leaf_right":"Derecha","view":"Vista","v_front":"Frente","v_side":"Lateral","reported_unknown":"Desconocido","abode_on":"Encendida","abode_off":"Apagada","abode_battery_low":"Batería baja","abode_contact":"Sensor de puerta"},"fr":{"name":"Détecteur d'ouverture","tilted":"Basculée","name_service_door":"Détecteur de porte de service","name_window":"Détecteur de fenêtre","name_roof_window":"Détecteur de fenêtre de toit","name_sliding_door":"Capteur de porte coulissante","model_sliding_door":"Porte coulissante","model_front_door":"Porte d'entrée","model_service_door":"Porte de service","model_interior_door":"Porte intérieure","model_wooden_door":"Porte en bois","model_window":"Fenêtre","model_double_window":"Fenêtre à deux vantaux","model_wooden_double_window":"Fenêtre en bois à deux vantaux","model_roof_window":"Fenêtre de toit","closed":"Fermée","open":"Ouverte","left_open":"Restée ouverte","unavailable":"Indisponible","unknown":"Indisponible","battery":"Batterie","since":"Depuis","open_since":"Ouverte depuis","closed_since":"Fermée depuis","open_for":"Ouverte depuis {time}","rain_open":"Il pleut, fenêtre ouverte","low":"Faible","ok":"OK","leaf":"Vantail","leaf_left":"Gauche","leaf_right":"Droit","view":"Vue","v_front":"Face","v_side":"Côté","reported_unknown":"Inconnu","abode_on":"Marche","abode_off":"Arrêt","abode_battery_low":"Pile faible","abode_contact":"Détecteur d'ouverture"},"hu":{"name":"Ajtóérzékelő","tilted":"Bukóra nyitva","name_service_door":"Szolgálati ajtó érzékelő","name_window":"Ablakérzékelő","name_roof_window":"Tetőablak-érzékelő","name_sliding_door":"Tolóajtó-érzékelő","model_sliding_door":"Tolóajtó","model_front_door":"Bejárati ajtó","model_service_door":"Szolgálati ajtó","model_interior_door":"Beltéri ajtó","model_wooden_door":"Faajtó","model_window":"Ablak","model_double_window":"Kétszárnyú ablak","model_wooden_double_window":"Kétszárnyú faablak","model_roof_window":"Tetőablak","closed":"Zárva","open":"Nyitva","left_open":"Nyitva hagyva","unavailable":"Nem elérhető","unknown":"Nem elérhető","battery":"Akkumulátor","since":"Mióta","open_since":"Nyitva ennyi ideje","closed_since":"Zárva ennyi ideje","open_for":"Nyitva: {time}","rain_open":"Esik az eső, az ablak nyitva","low":"Alacsony","ok":"OK","leaf":"Szárny","leaf_left":"Bal","leaf_right":"Jobb","view":"Nézet","v_front":"Elölről","v_side":"Oldalról","reported_unknown":"Ismeretlen","abode_on":"Be","abode_off":"Ki","abode_battery_low":"Alacsony akkuszint","abode_contact":"Ajtóérzékelő"},"it":{"name":"Sensore porta","tilted":"A ribalta","name_service_door":"Sensore porta di servizio","name_window":"Sensore finestra","name_roof_window":"Sensore finestra da tetto","name_sliding_door":"Sensore porta scorrevole","model_sliding_door":"Porta scorrevole","model_front_door":"Porta d'ingresso","model_service_door":"Porta di servizio","model_interior_door":"Porta interna","model_wooden_door":"Porta in legno","model_window":"Finestra","model_double_window":"Finestra a due ante","model_wooden_double_window":"Finestra in legno a due ante","model_roof_window":"Finestra da tetto","closed":"Chiusa","open":"Aperta","left_open":"Lasciata aperta","unavailable":"Non disponibile","unknown":"Non disponibile","battery":"Batteria","since":"Da","open_since":"Aperta da","closed_since":"Chiusa da","open_for":"Aperta da {time}","rain_open":"Piove, finestra aperta","low":"Scarica","ok":"OK","leaf":"Anta","leaf_left":"Sinistra","leaf_right":"Destra","view":"Vista","v_front":"Fronte","v_side":"Lato","reported_unknown":"Sconosciuto","abode_on":"Acceso","abode_off":"Spento","abode_battery_low":"Batteria scarica","abode_contact":"Sensore porta"},"nb":{"name":"Dørsensor","tilted":"På klem","name_service_door":"Sensor for bakdør","name_window":"Vindussensor","name_roof_window":"Takvindusensor","name_sliding_door":"Sensor for skyvedør","model_sliding_door":"Skyvedør","model_front_door":"Inngangsdør","model_service_door":"Bakdør","model_interior_door":"Innerdør","model_wooden_door":"Tredør","model_window":"Vindu","model_double_window":"Vindu med to rammer","model_wooden_double_window":"Trevindu med to rammer","model_roof_window":"Takvindu","closed":"Lukket","open":"Åpen","left_open":"Står åpen","unavailable":"Utilgjengelig","unknown":"Utilgjengelig","battery":"Batteri","since":"Siden","open_since":"Åpen siden","closed_since":"Lukket siden","open_for":"Åpen i {time}","rain_open":"Det regner, vinduet er åpent","low":"Lav","ok":"OK","leaf":"Dørblad","leaf_left":"Venstre","leaf_right":"Høyre","view":"Visning","v_front":"Forfra","v_side":"Fra siden","reported_unknown":"Ukjent","abode_on":"På","abode_off":"Av","abode_battery_low":"Lavt batteri","abode_contact":"Dørsensor"},"nl":{"name":"Deursensor","tilted":"Gekanteld","name_service_door":"Sensor dienstdeur","name_window":"Raamsensor","name_roof_window":"Dakraamsensor","name_sliding_door":"Sensor schuifdeur","model_sliding_door":"Schuifdeur","model_front_door":"Voordeur","model_service_door":"Dienstdeur","model_interior_door":"Binnendeur","model_wooden_door":"Houten deur","model_window":"Raam","model_double_window":"Raam met twee vleugels","model_wooden_double_window":"Houten raam met twee vleugels","model_roof_window":"Dakraam","closed":"Dicht","open":"Open","left_open":"Open gelaten","unavailable":"Niet beschikbaar","unknown":"Niet beschikbaar","battery":"Batterij","since":"Sinds","open_since":"Open sinds","closed_since":"Dicht sinds","open_for":"{time} open","rain_open":"Het regent, raam open","low":"Laag","ok":"OK","leaf":"Vleugel","leaf_left":"Links","leaf_right":"Rechts","view":"Aanzicht","v_front":"Voorkant","v_side":"Zijkant","reported_unknown":"Onbekend","abode_on":"Aan","abode_off":"Uit","abode_battery_low":"Batterij bijna leeg","abode_contact":"Deursensor"},"pl":{"name":"Czujnik drzwi","tilted":"Uchylona","name_service_door":"Czujnik drzwi technicznych","name_window":"Czujnik okna","name_roof_window":"Czujnik okna dachowego","name_sliding_door":"Czujnik drzwi przesuwnych","model_sliding_door":"Drzwi przesuwne","model_front_door":"Drzwi wejściowe","model_service_door":"Drzwi techniczne","model_interior_door":"Drzwi wewnętrzne","model_wooden_door":"Drzwi drewniane","model_window":"Okno","model_double_window":"Okno dwuskrzydłowe","model_wooden_double_window":"Okno drewniane dwuskrzydłowe","model_roof_window":"Okno dachowe","closed":"Zamknięte","open":"Otwarte","left_open":"Zostawione otwarte","unavailable":"Niedostępny","unknown":"Niedostępny","battery":"Bateria","since":"Od","open_since":"Otwarte od","closed_since":"Zamknięte od","open_for":"Otwarte od {time}","rain_open":"Pada deszcz, okno otwarte","low":"Słaba","ok":"OK","leaf":"Skrzydło","leaf_left":"Lewe","leaf_right":"Prawe","view":"Widok","v_front":"Przód","v_side":"Bok","reported_unknown":"Nieznany","abode_on":"Włączone","abode_off":"Wyłączone","abode_battery_low":"Niski poziom baterii","abode_contact":"Czujnik drzwi"},"pt-BR":{"name":"Sensor de porta","tilted":"Basculada","name_service_door":"Sensor de porta de serviço","name_window":"Sensor de janela","name_roof_window":"Sensor de janela de telhado","name_sliding_door":"Sensor de porta de correr","model_sliding_door":"Porta de correr","model_front_door":"Porta de entrada","model_service_door":"Porta de serviço","model_interior_door":"Porta interna","model_wooden_door":"Porta de madeira","model_window":"Janela","model_double_window":"Janela de duas folhas","model_wooden_double_window":"Janela de madeira de duas folhas","model_roof_window":"Janela de telhado","closed":"Fechada","open":"Aberta","left_open":"Deixada aberta","unavailable":"Indisponível","unknown":"Indisponível","battery":"Bateria","since":"Desde","open_since":"Aberta desde","closed_since":"Fechada desde","open_for":"Aberta há {time}","rain_open":"Está chovendo, janela aberta","low":"Fraca","ok":"OK","leaf":"Folha","leaf_left":"Esquerda","leaf_right":"Direita","view":"Vista","v_front":"Frente","v_side":"Lateral","reported_unknown":"Desconhecido","abode_on":"Ligado","abode_off":"Desligado","abode_battery_low":"Bateria fraca","abode_contact":"Sensor de porta"},"pt-PT":{"name":"Sensor de porta","tilted":"Basculada","name_service_door":"Sensor de porta de serviço","name_window":"Sensor de janela","name_roof_window":"Sensor de janela de telhado","name_sliding_door":"Sensor de porta de correr","model_sliding_door":"Porta de correr","model_front_door":"Porta de entrada","model_service_door":"Porta de serviço","model_interior_door":"Porta interior","model_wooden_door":"Porta de madeira","model_window":"Janela","model_double_window":"Janela de duas folhas","model_wooden_double_window":"Janela de madeira de duas folhas","model_roof_window":"Janela de telhado","closed":"Fechada","open":"Aberta","left_open":"Deixada aberta","unavailable":"Indisponível","unknown":"Indisponível","battery":"Bateria","since":"Desde","open_since":"Aberta desde","closed_since":"Fechada desde","open_for":"Aberta há {time}","rain_open":"Está a chover, janela aberta","low":"Fraca","ok":"OK","leaf":"Folha","leaf_left":"Esquerda","leaf_right":"Direita","view":"Vista","v_front":"Frente","v_side":"Lado","reported_unknown":"Desconhecido","abode_on":"Ligado","abode_off":"Desligado","abode_battery_low":"Bateria fraca","abode_contact":"Sensor de porta"},"ro":{"name":"Senzor de ușă","tilted":"Rabatată","name_service_door":"Senzor de ușă de serviciu","name_window":"Senzor de fereastră","name_roof_window":"Senzor fereastră de mansardă","name_sliding_door":"Senzor de ușă glisantă","model_sliding_door":"Ușă glisantă","model_front_door":"Ușă de intrare","model_service_door":"Ușă de serviciu","model_interior_door":"Ușă de interior","model_wooden_door":"Ușă din lemn","model_window":"Fereastră","model_double_window":"Fereastră cu două canaturi","model_wooden_double_window":"Fereastră din lemn cu două canaturi","model_roof_window":"Fereastră de mansardă","closed":"Închis","open":"Deschis","left_open":"Lăsat deschis","unavailable":"Indisponibil","unknown":"Indisponibil","battery":"Baterie","since":"Din","open_since":"Deschis din","closed_since":"Închis din","open_for":"Deschis de {time}","rain_open":"Plouă, fereastra este deschisă","low":"Scăzută","ok":"OK","leaf":"Canat","leaf_left":"Stânga","leaf_right":"Dreapta","view":"Vedere","v_front":"Față","v_side":"Lateral","reported_unknown":"Necunoscut","abode_on":"Pornit","abode_off":"Oprit","abode_battery_low":"Baterie slabă","abode_contact":"Senzor de ușă"},"ru":{"name":"Датчик двери","tilted":"Откинуто","name_service_door":"Датчик технической двери","name_window":"Датчик окна","name_roof_window":"Датчик мансардного окна","name_sliding_door":"Датчик раздвижной двери","model_sliding_door":"Раздвижная дверь","model_front_door":"Входная дверь","model_service_door":"Техническая дверь","model_interior_door":"Межкомнатная дверь","model_wooden_door":"Деревянная дверь","model_window":"Окно","model_double_window":"Двустворчатое окно","model_wooden_double_window":"Двустворчатое деревянное окно","model_roof_window":"Мансардное окно","closed":"Закрыто","open":"Открыто","left_open":"Оставлено открытым","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батарея","since":"С","open_since":"Открыто с","closed_since":"Закрыто с","open_for":"Открыто {time}","rain_open":"Идёт дождь, окно открыто","low":"Низкий","ok":"ОК","leaf":"Створка","leaf_left":"Левая","leaf_right":"Правая","view":"Вид","v_front":"Спереди","v_side":"Сбоку","reported_unknown":"Неизвестно","abode_on":"Вкл","abode_off":"Выкл","abode_battery_low":"Батарея разряжена","abode_contact":"Датчик двери"},"sr":{"name":"Сензор врата","tilted":"На кип","name_service_door":"Сензор сервисних врата","name_window":"Сензор прозора","name_roof_window":"Сензор кровног прозора","name_sliding_door":"Сензор клизних врата","model_sliding_door":"Клизна врата","model_front_door":"Улазна врата","model_service_door":"Сервисна врата","model_interior_door":"Собна врата","model_wooden_door":"Дрвена врата","model_window":"Прозор","model_double_window":"Двокрилни прозор","model_wooden_double_window":"Двокрилни дрвени прозор","model_roof_window":"Кровни прозор","closed":"Затворено","open":"Отворено","left_open":"Остављено отворено","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батерија","since":"Од","open_since":"Отворено од","closed_since":"Затворено од","open_for":"Отворено већ {time}","rain_open":"Пада киша, прозор је отворен","low":"Слабо","ok":"OK","leaf":"Крило","leaf_left":"Лево","leaf_right":"Десно","view":"Поглед","v_front":"Спреда","v_side":"Са стране","reported_unknown":"Непознато","abode_on":"Укључено","abode_off":"Искључено","abode_battery_low":"Слаба батерија","abode_contact":"Сензор врата"},"sr-Latn":{"name":"Senzor vrata","tilted":"Na kip","name_service_door":"Senzor servisnih vrata","name_window":"Senzor prozora","name_roof_window":"Senzor krovnog prozora","name_sliding_door":"Senzor kliznih vrata","model_sliding_door":"Klizna vrata","model_front_door":"Ulazna vrata","model_service_door":"Servisna vrata","model_interior_door":"Sobna vrata","model_wooden_door":"Drvena vrata","model_window":"Prozor","model_double_window":"Dvokrilni prozor","model_wooden_double_window":"Dvokrilni drveni prozor","model_roof_window":"Krovni prozor","closed":"Zatvoreno","open":"Otvoreno","left_open":"Ostavljeno otvoreno","unavailable":"Nedostupno","unknown":"Nedostupno","battery":"Baterija","since":"Od","open_since":"Otvoreno od","closed_since":"Zatvoreno od","open_for":"Otvoreno već {time}","rain_open":"Pada kiša, prozor je otvoren","low":"Slabo","ok":"OK","leaf":"Krilo","leaf_left":"Levo","leaf_right":"Desno","view":"Pogled","v_front":"Spreda","v_side":"Sa strane","reported_unknown":"Nepoznato","abode_on":"Uključeno","abode_off":"Isključeno","abode_battery_low":"Slaba baterija","abode_contact":"Senzor vrata"},"sv":{"name":"Dörrsensor","tilted":"På glänt","name_service_door":"Sensor för sidodörr","name_window":"Fönstersensor","name_roof_window":"Takfönstersensor","name_sliding_door":"Sensor för skjutdörr","model_sliding_door":"Skjutdörr","model_front_door":"Ytterdörr","model_service_door":"Sidodörr","model_interior_door":"Innerdörr","model_wooden_door":"Trädörr","model_window":"Fönster","model_double_window":"Fönster med två bågar","model_wooden_double_window":"Träfönster med två bågar","model_roof_window":"Takfönster","closed":"Stängd","open":"Öppen","left_open":"Lämnad öppen","unavailable":"Otillgänglig","unknown":"Otillgänglig","battery":"Batteri","since":"Sedan","open_since":"Öppen sedan","closed_since":"Stängd sedan","open_for":"Öppen i {time}","rain_open":"Det regnar, fönstret är öppet","low":"Låg","ok":"OK","leaf":"Dörrblad","leaf_left":"Vänster","leaf_right":"Höger","view":"Vy","v_front":"Framifrån","v_side":"Från sidan","reported_unknown":"Okänd","abode_on":"På","abode_off":"Av","abode_battery_low":"Lågt batteri","abode_contact":"Dörrsensor"},"tr":{"name":"Kapı sensörü","tilted":"Vasistas","name_service_door":"Servis kapısı sensörü","name_window":"Pencere sensörü","name_roof_window":"Çatı penceresi sensörü","name_sliding_door":"Sürgülü kapı sensörü","model_sliding_door":"Sürgülü kapı","model_front_door":"Ön kapı","model_service_door":"Servis kapısı","model_interior_door":"İç kapı","model_wooden_door":"Ahşap kapı","model_window":"Pencere","model_double_window":"Çift kanatlı pencere","model_wooden_double_window":"Çift kanatlı ahşap pencere","model_roof_window":"Çatı penceresi","closed":"Kapalı","open":"Açık","left_open":"Açık kaldı","unavailable":"Kullanılamıyor","unknown":"Kullanılamıyor","battery":"Pil","since":"Başlangıç","open_since":"Açılma saati","closed_since":"Kapanma saati","open_for":"{time} süredir açık","rain_open":"Yağmur yağıyor, pencere açık","low":"Düşük","ok":"Tamam","leaf":"Kanat","leaf_left":"Sol","leaf_right":"Sağ","view":"Görünüm","v_front":"Önden","v_side":"Yandan","reported_unknown":"Bilinmiyor","abode_on":"Açık","abode_off":"Kapalı","abode_battery_low":"Düşük pil","abode_contact":"Kapı sensörü"},"uk":{"name":"Датчик дверей","tilted":"Відкинуто","name_service_door":"Датчик засклених дверей","name_window":"Датчик вікна","name_roof_window":"Датчик мансардного вікна","name_sliding_door":"Датчик розсувних дверей","model_sliding_door":"Розсувні двері","model_front_door":"Вхідні двері","model_service_door":"Засклені двері","model_interior_door":"Міжкімнатні двері","model_wooden_door":"Дерев’яні двері","model_window":"Вікно","model_double_window":"Двостулкове вікно","model_wooden_double_window":"Двостулкове дерев’яне вікно","model_roof_window":"Мансардне вікно","closed":"Зачинено","open":"Відчинено","left_open":"Залишено відчиненим","unavailable":"Недоступно","unknown":"Недоступно","battery":"Батарея","since":"Триває","open_since":"Відчинено вже","closed_since":"Зачинено вже","open_for":"Відчинено вже {time}","rain_open":"Йде дощ, вікно відчинене","low":"Низький","ok":"ОК","leaf":"Стулка","leaf_left":"Ліва","leaf_right":"Права","view":"Вигляд","v_front":"Спереду","v_side":"Збоку","reported_unknown":"Невідомо","abode_on":"Увімк.","abode_off":"Вимк.","abode_battery_low":"Низький заряд","abode_contact":"Датчик дверей"}};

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
  /* Abode native read-only profiles. The hardware itself is never a state-dependent control or LED. */
  const ABODE = (() => {
    const models={
      abode_gateway_gen2:{name:'Abode Smart Security Hub (Gen 2)',kind:'hub',finish:'black-white',w:43.18,h:195.58},
      abode_iota:{name:'Abode iota Hub',kind:'hub',finish:'black-white',w:77.72,h:178.05},
      abode_keypad_2:{name:'Abode Keypad 2',kind:'keypad',finish:'white-black',w:145,h:80},
      abode_mini_door_window:{name:'Abode Mini Door/Window Sensor',kind:'door',finish:'white',w:27.94,h:53.086},
    };
    const m=c=>Object.hasOwn(models,c?.model)?models[c.model]:null;
    const opts=kind=>Object.entries(models).filter(([,v])=>kind==='alarm'?v.kind!=='door':v.kind===kind).map(([value,v])=>({value,label:v.name}));
    const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const css=`
    :host{display:block;height:100%;container-type:inline-size}ha-card{height:100%;box-sizing:border-box;padding:12px;display:flex;flex-direction:column;gap:8px;overflow:hidden;min-width:0}
    .ab-title{font-size:14px;font-weight:600;color:var(--primary-text-color,#ddd);overflow-wrap:anywhere;line-height:1.25}
    .ab-art{width:min(100%,calc(168px * var(--illus-scale,1)));max-width:100%;margin:auto}
    .ab-art.ab-keypad{width:min(100%,calc(240px * var(--illus-scale,1)))}.ab-art svg{display:block;width:100%;height:auto}
    .ab-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
    .ab-row{padding:6px 7px;border-radius:8px;background:var(--ac-tile-bg,rgba(127,127,127,.10));min-width:0;overflow-wrap:anywhere}
    .ab-l{font-size:11px;color:var(--secondary-text-color,#a7afb7)}.ab-v{color:var(--primary-text-color,#ddd);font-size:14px;font-weight:600}
    .ab-svg.unavailable .ab-hardware,.ab-svg.unknown .ab-hardware{opacity:.55}
    .ab-mark{fill:#74808d;stroke:#c2c7cc;stroke-width:.65;opacity:.8;transition:fill .25s}
    .ab-svg.armed_home .ab-mark,.ab-svg.armed_away .ab-mark{fill:#62afe6;stroke:#bce7ff;animation:ab-pulse 2.6s ease-in-out infinite}
    .ab-svg.open .ab-mark,.ab-svg.battery-low .ab-bat{fill:#e7ab52;stroke:#f5d38f;animation:ab-pulse 2.7s ease-in-out infinite}
    .ab-svg.connected .ab-mark,.ab-svg.disarmed .ab-mark,.ab-svg.closed .ab-mark{fill:#6eb89f;stroke:#b9dccd}
    .ab-svg.unavailable .ab-mark,.ab-svg.unknown .ab-mark{fill:#394451;stroke-dasharray:1.5 1.5;animation:none}
    .ab-bat{fill:#73808d;stroke:#bbc4ca;stroke-width:.7;opacity:0}.ab-svg.battery-low .ab-bat{opacity:1}
    @keyframes ab-pulse{50%{opacity:.38}}
    .ab-noanim *{animation:none!important;transition:none!important}
    @media(prefers-reduced-motion:reduce){.ab-svg *{animation:none!important;transition:none!important}}
    @container(max-width:200px){ha-card{padding:7px;gap:5px}.ab-title{font-size:12px}.ab-list{grid-template-columns:minmax(0,1fr)}.ab-row{padding:4px 5px}.ab-v{font-size:12px}}
    `;
    const defs=`<defs>
      <linearGradient id="ab-black"><stop offset="0" stop-color="#2d2f31"/><stop offset=".035" stop-color="#4b4d4f"/><stop offset=".09" stop-color="#1d1e20"/><stop offset=".83" stop-color="#191a1c"/><stop offset="1" stop-color="#383a3d"/></linearGradient>
      <linearGradient id="ab-white"><stop offset="0" stop-color="#cfd2d4"/><stop offset=".045" stop-color="#f5f6f6"/><stop offset=".15" stop-color="#e8eaec"/><stop offset=".93" stop-color="#f4f5f5"/><stop offset="1" stop-color="#d1d4d6"/></linearGradient>
      <linearGradient id="ab-glass"><stop offset="0" stop-color="#030405"/><stop offset=".35" stop-color="#343d46"/><stop offset=".73" stop-color="#080a0b"/><stop offset="1" stop-color="#30363a"/></linearGradient>
      <linearGradient id="ab-key" x2=".5" y2="1"><stop offset="0" stop-color="#f3f5f5"/><stop offset="1" stop-color="#d9dcdc"/></linearGradient>
      <pattern id="ab-mesh" width="2.5" height="2.5" patternUnits="userSpaceOnUse"><circle cx=".8" cy=".8" r=".4" fill="#9ca0a3"/><circle cx="2" cy="2" r=".35" fill="#b2b6b8"/></pattern>
    </defs>`;
    const hub=(iota)=>{
      const w=iota?61.1:30.9,h=140,x=74-w/2,y=10,half=y+h/2;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${iota?3:1}" fill="url(#ab-white)" stroke="#9fa3a5" stroke-width=".65"/>
      <path d="M${x} ${half}V${y+(iota?3:1)}q0 -${iota?3:1} ${iota?3:1} -${iota?3:1}H${x+w-(iota?3:1)}q${iota?3:1} 0 ${iota?3:1} ${iota?3:1}V${half}Z" fill="url(#ab-black)" stroke="#2d3032" stroke-width=".8"/>
      ${iota?`<rect x="${x+1.2}" y="${half+1}" width="${w-2.4}" height="${h/2-3}" rx="1.6" fill="url(#ab-mesh)" opacity=".92"/>
       <circle cx="74" cy="${y+22}" r="5.4" fill="#252729" stroke="#383a3c" stroke-width=".7"/><circle cx="74" cy="${y+22}" r="3" fill="url(#ab-glass)"/><circle cx="73.3" cy="${y+21.2}" r=".65" fill="#9ba6ac" opacity=".55"/>
       <circle cx="74" cy="${y+59}" r="4.9" fill="#151718" stroke="#3f4244" stroke-width=".7"/><circle cx="74" cy="${y+59}" r="2.3" fill="url(#ab-glass)"/>`:`<rect x="73" y="${y+32}" width="2" height="2" rx=".25" fill="#8d9296"/>`}`;
    };
    const keypad=()=>{
      const key=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="url(#ab-key)" stroke="#a6a9aa" stroke-width=".55"/><text x="${x+w/2}" y="${y+h*.65}" fill="#f5f5f5" text-anchor="middle" font-size="8" font-weight="600">${t}</text>`;
      return `<rect x="13" y="12" width="145" height="80" rx="12" fill="url(#ab-black)" stroke="#585a5b" stroke-width=".65"/>
      <path d="M25 12H116V92H25Q13 92 13 80V24Q13 12 25 12Z" fill="url(#ab-white)" stroke="#bbbfc1" stroke-width=".5"/>
      <path d="M26 16H115M26 88H115" stroke="#fff" stroke-opacity=".75" stroke-width=".8"/>
      ${['1','2','3','4','5','6','7','8','9','△','0','□'].map((t,i)=>key(22+(i%3)*22,22+Math.floor(i/3)*16,18,12,t)).join('')}
      ${['AWAY','HOME','STANDBY'].map((t,i)=>`<rect x="89" y="${22+i*21}" width="21" height="18" rx="1" fill="url(#ab-key)" stroke="#9fa4a7" stroke-width=".65"/><text x="99.5" y="${33+i*21}" text-anchor="middle" fill="#666e71" font-size="3.5" font-weight="600">${t}</text>`).join('')}
      <circle cx="137" cy="27" r="2.1" fill="#101112"/><path d="M125 57l9-14h6l9 14q-7-1-12-8-5 7-12 8Z" fill="#808b98" stroke="#707a85" stroke-width=".2"/>
      ${Array.from({length:20},(_,i)=>`<rect x="${131+(i%5)*2.4}" y="${77+Math.floor(i/5)*2.4}" width="1.3" height="1.3" rx=".25" fill="#121416"/>`).join('')}`;
    };
    const door=()=>`<rect x="39" y="19" width="55.9" height="106.2" rx="4.2" fill="url(#ab-white)" stroke="#b6babc" stroke-width=".8"/>
      <rect x="40.7" y="20.5" width="52.6" height="103" rx="3.5" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>
      <path d="M40 62H94" stroke="#c4c8ca" stroke-width=".65"/><path d="M40 63H94" stroke="#fff" stroke-opacity=".75" stroke-width=".55"/>
      <rect x="101" y="75" width="35.6" height="50.8" rx="3.5" fill="url(#ab-white)" stroke="#bcc0c1" stroke-width=".7"/>
      <rect x="102.6" y="76.5" width="32.4" height="47.6" rx="2.8" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".7"/>`;
    const art=(c)=>{
      const p=m(c),k=p.kind==='keypad',d=p.kind==='door',iota=c.model==='abode_iota';
      return `<svg class="ab-svg" viewBox="${k?'0 0 188 105':d?'17 0 146 155':'28 0 115 165'}" role="img" aria-label="${esc(p.name)} front view">${defs}
        <g class="ab-hardware" data-model="${esc(c.model)}" data-finish="${p.finish}" data-width="${p.w}" data-height="${p.h}">${k?keypad():d?door():hub(iota)}</g>
        <!-- Abstract telemetry marks outside the housing: not the OEM LED. -->
        <circle class="ab-mark" cx="${k?173:d?148:128}" cy="${k?44:d?64:72}" r="4.3"/>
        <rect class="ab-bat" x="${k?167:d?142:122}" y="${k?55:d?75:83}" width="12" height="6" rx="1"/><path class="ab-bat" d="M${k?179:d?154:134} ${k?57:d?77:85}h2v2h-2Z"/>
      </svg>`;
    };
    const config=c=>{
      if(!m(c))return c;
      const out={...c},p=m(c);
      for(const k of ['tap_action','hold_action','double_tap_action','title_tap_action','title_hold_action','title_double_tap_action','status_tap_action','status_hold_action','status_double_tap_action','extra_controls','extra_tiles','entity_event','inputs','outputs','indicators','entity_battery','entity_control','entities','entity_rain','image','open_alert_minutes','event_seconds','battery_low'])delete out[k];
      if(p.kind==='hub'){delete out.entity_status;delete out.entity;}
      else if(p.kind==='keypad'){delete out.entity_alarm;delete out.entity;}
      else {delete out.entity_alarm;delete out.entity_status;}
      return out;
    };
    const rules=c=>{
      const p=m(c);
      if(!p)return null;
      if(Array.isArray(c.device)&&c.device.length!==1)return {};
      if(p.kind==='door')return {entity:'abode.binary_sensor@door+one;abode.binary_sensor@window+one'};
      if(p.kind==='keypad')return {entity_status:'abode.binary_sensor@connectivity+one'};
      return {}; // panel is read-only but still associated with an actuator domain; user maps explicitly
    };
    const render=(self,t)=>{
      const c=self._c,p=m(c),h=self._hass||{},key=p.kind==='hub'?'entity_alarm':p.kind==='keypad'?'entity_status':'entity',id=c[key],
        expected=p.kind==='hub'?'alarm_control_panel.':'binary_sensor.',reg=h.entities?.[id],s=h.states?.[id],a=s?.attributes||{};
      const devices=Array.isArray(c.device)?c.device:c.device?[c.device]:[];
      const source=typeof id==='string'&&id.startsWith(expected)&&(!reg||reg.platform==='abode'&&(!devices.length||devices.includes(reg.device_id)))&&s;
      let state='unavailable',low=null,backup=null;
      if(source&& !['unavailable','unknown'].includes(s.state)){
        if(p.kind==='hub'){
          if(['armed_away','armed_home','disarmed'].includes(s.state))state=s.state;
          if(state!=='unavailable'&&typeof a.battery_backup==='boolean')backup=a.battery_backup;
        } else {
          // Native Abode no_response is always a bool; missing/malformed/stale telemetry is not a read of physical status.
          const valid=p.kind==='door'?a.device_type==='Door Contact'&&['door','window'].includes(a.device_class):a.device_type==='Keypad'&&a.device_class==='connectivity';
          if(valid&&a.no_response===false&&['on','off'].includes(s.state)){
            state=p.kind==='door'?(s.state==='on'?'open':'closed'):(s.state==='on'?'connected':'disconnected');
            if(typeof a.battery_low==='boolean')low=a.battery_low;
          }
        }
      }
      if(!self._built){
        clearTimeout(self._late);self._late=null;
        if(self._raf){cancelAnimationFrame(self._raf);self._raf=null;}
        self._scene=null;
        const root=self.shadowRoot||self.attachShadow({mode:'open'});
        root.innerHTML=`<style>${css}</style><ha-card class="${c.animations===false?'ab-noanim':''}">
          <div class="ab-title">${esc(c.name||p.name)}</div><div class="ab-art ${p.kind==='keypad'?'ab-keypad':''}">${art(c)}</div><div class="ab-list"></div></ha-card>`;
        self._root=root;self._card=root.querySelector('ha-card');self._built=true;
      }
      self._card.dataset.state=state;
      const svg=self._root.querySelector('.ab-svg');svg.setAttribute('class','ab-svg '+state+(low===true?' battery-low':''));
      const row=(k,v)=>`<div class="ab-row"><div class="ab-l">${esc(t(k))}</div><div class="ab-v">${esc(v)}</div></div>`;
      const label=p.kind==='hub'?'alarm':p.kind==='keypad'?'link':'abode_contact',v=t(state);
      const rows=[row(label,v)];
      if(p.kind==='hub')rows.push(row('abode_battery_backup',backup===null?'—':t(backup?'abode_on':'abode_off')));
      else rows.push(row('abode_battery_low',low===null?'—':t(low?'abode_on':'abode_off')));
      self._root.querySelector('.ab-list').innerHTML=rows.join('');
    };
    return {m,opts,config,rules,render};
  })();
  // Original model-specific apparatus fronts: the outer ring is HA UI, never LED,
  // siren, keypad display, armed status of a keypad, or physical safety telemetry.
  const SS = (() => {
    const models = {
      simplisafe_base_v2: ['SimpliSafe Original Base', 'base2', 'white'],
      simplisafe_base_v3_cloud: ['SimpliSafe SSBS3 · Cloud', 'base3', 'white'],
      simplisafe_base_v3_obsidian: ['SimpliSafe SSBS3 · Obsidian', 'base3', 'black'],
      simplisafe_keypad_cloud: ['SimpliSafe SSKP3 · Cloud', 'keypad', 'white'],
      simplisafe_keypad_obsidian: ['SimpliSafe SSKP3 · Obsidian', 'keypad', 'black'],
      simplisafe_sskf3: ['SimpliSafe Key Fob (SSKF3)', 'fob', 'black'],
      simplisafe_sspb3: ['SimpliSafe Panic Button (SSPB3)', 'panic', 'white'],
      simplisafe_ssws3: ['SimpliSafe Extra Siren (SSWS3)', 'siren', 'white'],
      simplisafe_ca003: ['SimpliSafe Bell Box (CA003)', 'bell', 'white'],
      simplisafe_ssfs3: ['SimpliSafe Temperature (SSFS3)', 'temp', 'white'],
      simplisafe_sses3: ['SimpliSafe Entry (SSES3)', 'entry', 'white'],
      simplisafe_ssms3: ['SimpliSafe Motion Gen 1 (SSMS3)', 'motion1', 'white'],
      simplisafe_motion_gen2: ['SimpliSafe Motion Gen 2', 'motion2', 'white'],
      simplisafe_ssgb3: ['SimpliSafe Glassbreak (SSGB3)', 'glass', 'white'],
      simplisafe_sssd3: ['SimpliSafe Smoke (SSSD3-0)', 'smoke', 'white'],
      simplisafe_ssco3: ['SimpliSafe CO (SSCO3-0)', 'co', 'white'],
      simplisafe_ca002: ['SimpliSafe Smoke & CO (CA002)', 'combo', 'white'],
      simplisafe_sswt3: ['SimpliSafe Water (SSWT3)', 'leak', 'white'],
    };
    const has=(m,...types)=>Object.hasOwn(models,m)&&types.includes(models[m][1]);
    const options=(...types)=>Object.entries(models).filter(([,v])=>types.includes(v[1])).map(([value,v])=>({value,label:v[0]}));
    const name=m=>models[m]?.[0], type=m=>models[m]?.[1];
    const binary=(s,...classes)=>s?.entity_id?.startsWith('binary_sensor.')&&classes.includes(s.attributes?.device_class)&&/^(on|off)$/.test(s.state)?s:null;
    const battery=s=>binary(s,'battery'); // native SimpliSafe V3 battery is low-battery binary, not percent
    const temperature=s=>s?.entity_id?.startsWith('sensor.')&&s.attributes?.device_class==='temperature'&&['°C','°F'].includes(s.attributes?.unit_of_measurement)&&/^-?\d+(?:\.\d+)?$/.test(s.state)&&Number.isFinite(Number(s.state))?Number(s.state):NaN;
    const panel=s=>s?.entity_id?.startsWith('alarm_control_panel.')&&/^(disarmed|armed_away|armed_home|arming|pending|triggered)$/.test(s.state)?s:null;
    const css=`
svg.ss-front{display:block;width:100%;height:auto;max-width:calc(220px * var(--illus-scale,1));margin:4px auto;overflow:visible}
.ss-cue{fill:none;stroke:#8995a1;stroke-width:3;opacity:0;transform-box:view-box;transform-origin:100px 74px}
.motion .ss-cue,.open .ss-cue,.left_open .ss-cue,.leak .ss-cue,.ss-warning .ss-cue{stroke:#e49b32;opacity:1;animation:ss-pulse 1.2s ease-in-out infinite}
.alarm .ss-cue,.co .ss-cue,.ss-alarm .ss-cue{stroke:#db4437;opacity:1;animation:ss-pulse 1.2s ease-in-out infinite}
.ss-armed .ss-cue{stroke:#3985db;opacity:.85}.ss-pending .ss-cue{stroke:#e49b32;opacity:1;animation:ss-pulse 1.2s ease-in-out infinite}
.lowbat .ss-cue,.low_battery .ss-cue,.ss-low .ss-cue{stroke:#e49b32;opacity:.8}
.unavailable .ss-cue,.unknown .ss-cue,.ss-unavailable .ss-cue{stroke:#929ba4;opacity:.7;stroke-dasharray:3 5;animation:none}
.ss-magnet{transition:transform .7s cubic-bezier(.2,.75,.3,1)}.open .ss-magnet,.left_open .ss-magnet{transform:translateX(-20px)}
.unavailable .ss-magnet,.unknown .ss-magnet{transform:translateX(-10px);opacity:.4;transition:none}
.ss-device .head{flex-wrap:wrap}.ss-device .title{min-width:min(100%,8em);overflow-wrap:anywhere}.ss-device .tiles,svg.ss-front~.tiles{grid-template-columns:repeat(auto-fit,minmax(82px,1fr))}
.ss-device .badge{white-space:normal;overflow-wrap:anywhere}.ss-device.compact .tiles{display:grid}.ss-device .tile[data-k=alarm] .v{font-size:12px}
.noanim .ss-cue,.noanim .ss-magnet{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.ss-cue{animation:none!important}.ss-magnet{transition:none!important}}
@keyframes ss-pulse{0%,100%{opacity:.48;transform:scale(.96)}50%{opacity:1;transform:scale(1.03)}}
`;
    const defs=dark=>`<defs><linearGradient id="ss-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark?'#46484b':'#fff'}"/><stop offset=".52" stop-color="${dark?'#27282a':'#f4f5f6'}"/><stop offset="1" stop-color="${dark?'#151617':'#cfd2d5'}"/></linearGradient><radialGradient id="ss-lens" cx=".26" cy=".2" r=".95"><stop stop-color="#fff"/><stop offset=".6" stop-color="#e3e5e7"/><stop offset="1" stop-color="#aeb3b8"/></radialGradient><radialGradient id="ss-recess"><stop stop-color="#b3b8bd"/><stop offset="1" stop-color="#eceef0"/></radialGradient><linearGradient id="ss-dark" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#34383b"/><stop offset="1" stop-color="#101213"/></linearGradient></defs>`;
    const box=(x,y,w,h,r=12,dark=false)=>`<rect x="${x+2}" y="${y+3}" width="${w}" height="${h}" rx="${r}" fill="#000" opacity=".17"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#ss-body)" stroke="${dark?'#111416':'#bfc4c9'}" stroke-width=".8"/>`;
    const logo=(x,y,dark)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="5.5" font-weight="600" fill="${dark?'#b5babf':'#8c959c'}">SimpliSafe</text>`;
    const base=(v2,d)=>v2?`<ellipse cx="100" cy="135" rx="33" ry="5" fill="#000" opacity=".16"/><path d="M83 12Q100 10 117 12L125 111Q135 115 134 126Q134 134 100 135Q66 134 66 126Q65 115 75 111Z" fill="url(#ss-body)" stroke="#c2c7cb"/><path d="M73 117Q100 121 127 117" fill="none" stroke="#b0b8bf" stroke-width="2"/><ellipse cx="100" cy="12" rx="17" ry="3.3" fill="#d6dce0"/>`:`<ellipse cx="100" cy="137" rx="34" ry="5" fill="#000" opacity=".17"/><path d="M81 12Q100 11 119 12Q117 65 131 118Q135 131 128 135Q100 141 72 135Q65 131 69 118Q83 65 81 12Z" fill="url(#ss-body)" stroke="${d?'#222':'#c3c8cd'}"/><path d="M69 118Q100 122 131 118" fill="none" stroke="${d?'#69747a':'#b0c0c8'}" stroke-width="3"/><ellipse cx="100" cy="12" rx="19" ry="3.4" fill="${d?'#282c2f':'#dfe3e6'}"/>${logo(100,112,d)}`;
    const keypad=d=>`${box(66,9,68,132,7,d)}<rect x="66" y="9" width="68" height="45" rx="5" fill="url(#ss-dark)"/><path d="M69 12H131" stroke="#55595c" opacity=".7"/>${['OFF','HOME','AWAY'].map((v,i)=>`<g><circle cx="${78+i*22}" cy="64" r="7.2" fill="${d?'#373b3f':'#f6f7f8'}" stroke="${d?'#5d6368':'#b9bfc4'}"/><text x="${78+i*22}" y="65.4" font-family="sans-serif" font-size="3.2" text-anchor="middle" fill="${d?'#cdd0d3':'#818890'}">${v}</text></g>`).join('')}${['1','2','3','4','5','6','7','8','9','menu','0','delete'].map((v,i)=>{let x=78+i%3*22,y=79+Math.floor(i/3)*14.4;return `<circle cx="${x}" cy="${y}" r="6.5" fill="${d?'#34383c':'#fff'}" stroke="${d?'#51565c':'#b9c0c7'}"/><text x="${x}" y="${y+1.7}" font-size="${v.length>1?3:6}" text-anchor="middle" fill="${d?'#d4dade':'#818890'}" font-family="sans-serif">${v}</text>`;}).join('')}${logo(100,137,d)}`;
    const fob=`${box(82,13,36,109,5,true)}${['OFF','HOME','AWAY'].map((v,i)=>`<circle cx="100" cy="${35+i*24}" r="9" fill="#22262a" stroke="#747b82"/><text x="100" y="${37+i*24}" font-size="4" text-anchor="middle" fill="#ced1d5" font-family="sans-serif">${v}</text>`).join('')}<path d="M96 123V130A10 10 0 1 0 104 130V123" stroke="#a7adb3" stroke-width="3" fill="none"/>`;
    const panic=`${box(65,23,70,102,12)}<circle cx="100" cy="61" r="19" fill="url(#ss-lens)" stroke="#aab1b7"/><text x="100" y="63" font-size="8" fill="#b97575" font-family="sans-serif" text-anchor="middle">PANIC</text><circle cx="125" cy="33" r="2" fill="#9fa5aa"/>`;
    const siren=`${box(55,16,90,116,21)}<circle cx="100" cy="58" r="31" fill="url(#ss-lens)" stroke="#806365" stroke-width="1.5"/><circle cx="100" cy="58" r="28" fill="#f2f4f5" stroke="#c3c8cd"/>${logo(100,119,false)}`;
    const bell=`${box(48,24,104,100,15)}<circle cx="100" cy="55" r="13" fill="url(#ss-lens)" stroke="#b0b5ba"/>${logo(100,105,false)}<rect x="82" y="124" width="36" height="4" fill="#754346"/>`;
    const temp=`${box(63,23,74,104,13)}<rect x="98.5" y="57" width="3" height="27" rx="1.5" fill="#b4bac0" stroke="#e1e4e6" stroke-width=".8"/>`;
    const entry=`${box(88,29,67,92,12)}<rect x="94" y="68" width="5" height="14" rx="2.5" fill="#b7bdc1"/><g class="ss-magnet">${box(50,29,29,92,10)}<path d="M75 68V82" stroke="#b4b9bd" stroke-width="1.6" stroke-linecap="round"/></g>`;
    const motion=g=>`${box(49,23,102,102,13)}<circle cx="100" cy="74" r="${g?32:25}" fill="url(#ss-recess)"/><circle cx="100" cy="74" r="${g?31:18}" fill="url(#ss-lens)" stroke="#a2a9af"/><path d="M${g?78:87} ${g?57:64} Q100 ${g?40:53} ${g?119:111} ${g?54:63}" fill="none" stroke="#fff" stroke-width="1.1" opacity=".8"/>`;
    const glass=`${box(49,23,102,102,13)}<circle cx="100" cy="74" r="26" fill="url(#ss-recess)" opacity=".8"/><circle cx="100" cy="74" r="2.1" fill="#4a4d50"/>`;
    const disc=`<circle cx="102" cy="77" r="54" fill="#000" opacity=".18"/><circle cx="100" cy="74" r="54" fill="url(#ss-body)" stroke="#b9bec2" stroke-width=".9"/><circle cx="100" cy="74" r="51" fill="none" stroke="#fff" stroke-opacity=".8"/>`;
    const smoke=`${disc}<path d="M75 88Q100 71 125 88L140 111Q100 138 60 111Z" fill="#e0e3e6" stroke="#c6cbd0"/><g fill="#a1a7ad">${Array.from({length:5},(_,j)=>Array.from({length:9},(_,i)=>{let x=70+i*7,y=88+j*5.5;return x>69-j*3&&x<131+j*3?`<circle cx="${x}" cy="${y}" r="1.45"/>`:''}).join('')).join('')}</g><circle cx="100" cy="80" r="3.6" fill="#e8eaed" stroke="#b3bbc2"/>`;
    const co=`${disc}<path d="M78 124V82Q78 51 100 39Q122 51 122 82V124" fill="url(#ss-lens)" stroke="#b5bbc1"/><path d="M89 124V85Q89 60 100 53Q111 60 111 85V124" fill="#f2f3f4" stroke="#c5cacf"/><rect x="95" y="114" width="10" height="4" rx="2" fill="#dce0e3" stroke="#b3b8bc"/><g fill="#9ca3a8"><circle cx="91" cy="38" r="1.8"/><circle cx="100" cy="34" r="1.8"/><circle cx="109" cy="38" r="1.8"/></g>`;
    const combo=`${disc}<rect x="76" y="67" width="48" height="13" rx="6.5" fill="#e8eaec" stroke="#b5bbc1"/><path d="M87 68V79" stroke="#a7adb4" stroke-width=".8"/><g fill="#9da3a9">${Array.from({length:3},(_,j)=>Array.from({length:10},(_,i)=>`<circle cx="${90+i*3.2}" cy="${70+j*3.4}" r=".8"/>`).join('')).join('')}</g>`;
    const leak=`${disc}<circle cx="100" cy="74" r="48" fill="url(#ss-body)" stroke="#d2d6d9"/><circle cx="100" cy="74" r="7" fill="#e9ebed" stroke="#c6c9cc" stroke-width=".7"/>`;
    const svg=m=>{const [label,t,f]=models[m],d=f==='black';const art={base2:()=>base(true,d),base3:()=>base(false,d),keypad:()=>keypad(d),fob:()=>fob,panic:()=>panic,siren:()=>siren,bell:()=>bell,temp:()=>temp,entry:()=>entry,motion1:()=>motion(false),motion2:()=>motion(true),glass:()=>glass,smoke:()=>smoke,co:()=>co,combo:()=>combo,leak:()=>leak}[t]();const square=['motion1','motion2','glass','bell','siren','panic','temp','keypad','base2','base3','fob'].includes(t);return `<svg class="ss-front" data-model="${m}" data-finish="${f}" data-view="front" viewBox="0 0 200 150" role="img" aria-label="${label.replace(/&/g,'&amp;')}">${defs(d)}${square?'<rect class="ss-cue" x="38" y="4" width="124" height="142" rx="28"/>':'<circle class="ss-cue" cx="100" cy="74" r="65"/>'}${art}</svg>`;};
    return {has,options,name,type,binary,battery,temperature,panel,css,svg};
  })();
  // Dedicated original front portraits. Dashboard cue, not physical indicator telemetry.
  const HD = (() => {
    const models = {
      hue_sml001: ['Hue Indoor Motion Sensor (SML001)', 'indoor', 'white'],
      hue_sml003: ['Hue Indoor Motion Sensor (SML003)', 'indoor', 'white'],
      hue_sml002: ['Hue Outdoor Motion Sensor (SML002)', 'outdoor', 'black'],
      hue_sml004: ['Hue Outdoor Motion Sensor (SML004)', 'outdoor', 'black'],
      hue_soc001_white: ['Hue Secure Contact Sensor (SOC001) · White', 'contact', 'white'],
      hue_soc001_black: ['Hue Secure Contact Sensor (SOC001) · Black', 'contact', 'black'],
      sensereo_ms1: ['Sensereo MS-1 (LZ-1956Z)', 'smoke', 'white'],
    };
    const has = (m, ...types) => Object.hasOwn(models, m) && types.includes(models[m][1]);
    const options = (...types) => Object.entries(models).filter(([, v]) => types.includes(v[1])).map(([value, v]) => ({ value, label: v[0] }));
    const name = m => models[m]?.[0];
    const binary = (s, ...classes) => s && s.entity_id?.startsWith('binary_sensor.') && classes.includes(s.attributes?.device_class) && /^(on|off)$/.test(s.state) ? s : null;
    const numeric = (s, dc, ...units) => s?.entity_id?.startsWith('sensor.') && s.attributes?.device_class === dc && units.includes(s.attributes?.unit_of_measurement) && /^-?\d+(?:\.\d+)?$/.test(s.state) && Number.isFinite(Number(s.state)) ? Number(s.state) : NaN;
    const battery = s => binary(s, 'battery') || (numeric(s, 'battery', '%') >= 0 && numeric(s, 'battery', '%') <= 100 ? s : null);
    const css = `
svg.hd-front{max-width:calc(220px * var(--illus-scale,1))}
svg[data-model="sensereo_ms1"]~.tiles{grid-template-columns:repeat(auto-fit,minmax(86px,1fr))}
.hd-cue{stroke:#8b99a7;stroke-width:3;fill:none;opacity:0;transform-box:view-box;transform-origin:100px 74px}
.motion .hd-cue,.open .hd-cue,.left_open .hd-cue{stroke:#ec9b35;opacity:1;animation:hd-pulse 1.2s ease-in-out infinite}
.alarm .hd-cue{stroke:#db4437;opacity:1;animation:hd-pulse 1.2s ease-in-out infinite}
.lowbat .hd-cue,.low_battery .hd-cue{stroke:#e6a020;opacity:.8}
.unavailable .hd-cue,.unknown .hd-cue{stroke:#8c969f;stroke-dasharray:3 4;opacity:.75;animation:none}
.hd-magnet{transform:translateX(0);transition:transform .7s cubic-bezier(.2,.75,.3,1)}
.open .hd-magnet,.left_open .hd-magnet{transform:translateX(22px)}
.unavailable .hd-magnet,.unknown .hd-magnet{opacity:.38;transform:translateX(11px);transition:none}
.noanim .hd-magnet{transition:none!important}
@media(prefers-reduced-motion:reduce){.hd-cue{animation:none!important}.hd-magnet{transition:none!important}}
@keyframes hd-pulse{0%,100%{opacity:.5;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}
`;
    const defs = dark => `<defs><linearGradient id="hd-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark?'#3e4145':'#fff'}"/><stop offset=".52" stop-color="${dark?'#202225':'#f4f5f6'}"/><stop offset="1" stop-color="${dark?'#111315':'#d4d7db'}"/></linearGradient><radialGradient id="hd-pir" cx=".32" cy=".25" r=".85"><stop stop-color="#fff"/><stop offset=".58" stop-color="#e8eaeb"/><stop offset="1" stop-color="#bfc4ca"/></radialGradient><radialGradient id="hd-blacklens" cx=".32" cy=".20" r=".9"><stop stop-color="#5a5d61"/><stop offset=".52" stop-color="#292c30"/><stop offset="1" stop-color="#080a0b"/></radialGradient><clipPath id="hd-pir-clip"><circle cx="100" cy="80" r="19"/></clipPath></defs>`;
    const innerLens = `<circle cx="100" cy="80" r="20.5" fill="#aeb3b7"/><circle cx="100" cy="80" r="19" fill="url(#hd-pir)"/><g clip-path="url(#hd-pir-clip)" fill="none" stroke="#c9cdd0" stroke-width=".65" opacity=".7">${Array.from({length:8},(_,i)=>`<path d="M${81+i*5.5} 61v38M81 ${61+i*5.5}h38"/>`).join('')}</g><path d="M86 72Q100 59 112 72" stroke="#fff" opacity=".7" fill="none"/>`;
    const indoor = `<rect x="46" y="21" width="108" height="108" rx="22" fill="#000" opacity=".16" transform="translate(2 4)"/><rect x="46" y="20" width="108" height="108" rx="20" fill="url(#hd-body)" stroke="#c4c8cc"/><rect x="49" y="23" width="102" height="102" rx="18" fill="none" stroke="#fff" stroke-opacity=".8"/><circle cx="100" cy="51" r="4.4" fill="#c3c7ca"/>${innerLens}`;
    const outdoor = `<rect x="43" y="21" width="114" height="108" rx="15" fill="#000" opacity=".25" transform="translate(3 4)"/><rect x="43" y="20" width="114" height="108" rx="15" fill="url(#hd-body)" stroke="#0f1113" stroke-width="1.3"/><circle cx="100" cy="75" r="47" fill="url(#hd-blacklens)" stroke="#101214" stroke-width=".9"/><path d="M53.5 75Q100 80 146.5 75A46.5 46.5 0 0 1 53.5 75Z" fill="url(#hd-pir)" stroke="#b0b6bc" stroke-width=".8"/><path d="M59 82Q100 86 141 82M65 95Q100 100 135 95" fill="none" stroke="#d1d4d7" stroke-width=".85"/><path d="M65 49Q92 23 126 41" fill="none" stroke="#6c7073" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>`;
    const contact = dark => `<rect x="73" y="26" width="33" height="105" rx="7" fill="#000" opacity=".17" transform="translate(2 3)"/><rect x="71" y="23" width="33" height="105" rx="7" fill="url(#hd-body)" stroke="${dark?'#141618':'#c5c9cb'}"/><rect x="74" y="26" width="27" height="99" rx="5" fill="none" stroke="${dark?'#666a6d':'#fff'}" opacity=".7"/><circle cx="87.5" cy="45" r="10" fill="none" stroke="${dark?'#b8bec3':'#b9bec2'}" stroke-width="1.6"/><text x="87.5" y="107" transform="rotate(90 87.5 107)" text-anchor="middle" font-size="9" font-weight="600" font-family="sans-serif" fill="${dark?'#8c9297':'#a0a5aa'}">hue</text><g class="hd-magnet"><rect x="115" y="37" width="18" height="33" rx="5" fill="#000" opacity=".2" transform="translate(2 3)"/><rect x="115" y="37" width="18" height="33" rx="5" fill="url(#hd-body)" stroke="${dark?'#16181a':'#bfc3c7'}"/><rect x="117" y="39" width="14" height="29" rx="4" fill="none" stroke="${dark?'#55595e':'#fff'}" opacity=".8"/></g>`;
    const smoke = `<rect x="46" y="21" width="108" height="108" rx="35" fill="#000" opacity=".15" transform="translate(2 4)"/><rect x="46" y="20" width="108" height="108" rx="34" fill="url(#hd-body)" stroke="#c6c9cd"/><circle cx="100" cy="74" r="40" fill="none" stroke="#bfc3c7" stroke-width="1.1"/><circle cx="100" cy="74" r="36.8" fill="url(#hd-body)" stroke="#fff"/><rect x="91" y="24" width="18" height="5" rx="2.5" fill="#d1d4d7" stroke="#b6b9bd" stroke-width=".5"/><circle cx="100" cy="74" r="13" fill="#e6e8eb" stroke="#b5bac0" stroke-width=".8"/><circle cx="100" cy="74" r="10.8" fill="#f5f6f7" stroke="#d6d9dc"/><text x="100" y="75.8" text-anchor="middle" font-family="sans-serif" font-size="3.8" fill="#767d85">TEST/HUSH</text><g fill="#858c94">${Array.from({length:5},(_,row)=>Array.from({length:row+2},(_,i)=>`<circle cx="${100-(row+1)*2.1+i*4.2}" cy="${96+row*3}" r="1.1"/>`).join('')).join('')}</g>`;
    const svg = m => {
      const [label,type,finish] = models[m], dark = finish === 'black';
      return `<svg class="hd-front" data-model="${m}" data-finish="${finish}" data-view="front" viewBox="0 0 200 150" role="img" aria-label="${label}">${defs(dark)}${type==='contact' ? '<circle class="hd-cue" cx="100" cy="74" r="65"/>' : '<rect class="hd-cue" x="36" y="9" width="128" height="130" rx="30"/>'}${type==='indoor'?indoor:type==='outdoor'?outdoor:type==='contact'?contact(dark):smoke}</svg>`;
    };
    return { has, options, name, binary, numeric, battery, css, svg };
  })();

  const CSS = `
ha-card.native-contact.shelly-compact>svg{flex:0 0 auto;height:auto;min-height:80px;max-height:130px;width:100%;max-width:160px}
.native-contact .title{-webkit-line-clamp:unset;display:block;overflow-wrap:anywhere;white-space:normal}
ha-card.shelly-compact{display:flex;flex-direction:column;padding:6px;min-height:0}ha-card.shelly-compact>.head,ha-card.shelly-compact>.tiles,ha-card.shelly-compact>.alert,ha-card.shelly-compact>.chips,ha-card.shelly-compact>.ctl,ha-card.shelly-compact>.line,ha-card.shelly-compact>.wave-door-extra{flex:none}ha-card.shelly-compact>svg{flex:1 1 0;min-height:0;height:0;width:100%;max-width:100%;margin:2px auto 0}ha-card.shelly-compact>.tiles{gap:2px;margin-top:2px}ha-card.shelly-compact .tile{padding:2px 3px}ha-card.shelly-compact .tile .v{font-size:12px;line-height:14px;margin-top:0}
.shelly-compact{padding:6px}.shelly-compact svg.shelly-art{max-width:160px;margin-top:2px}.shelly-compact .tiles{gap:3px;margin-top:3px}.shelly-compact .tile{padding:3px}.unknown svg.shelly-art,.unavailable svg.shelly-art{opacity:.5}.noanim svg.shelly-art *{transition:none!important;animation:none!important}@media(prefers-reduced-motion:reduce){svg.shelly-art *{transition:none!important;animation:none!important}}

.shelly-mag{transition:transform .45s ease-in-out}.open .shelly-mag,.left_open .shelly-mag{transform:translateX(16px)}.shelly-contact-cue{opacity:0}.closed .shelly-contact-cue{opacity:1}.open .shelly-contact-cue,.left_open .shelly-contact-cue{opacity:1;stroke:var(--ds-warn)}.left_open .shelly-contact-cue{stroke:var(--ds-alert)}

:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--ds-ok:var(--appliance-ok-color,#43a047);--ds-warn:var(--appliance-warn-color,#ffa000);--ds-alert:var(--appliance-alert-color,#e53935);--ds-c:var(--ds-ok)}
ha-card.open{--ds-c:var(--ds-warn)}ha-card.left_open,ha-card.rain_open{--ds-c:var(--ds-alert)}ha-card.unavailable,ha-card.unknown{--ds-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--ds-c) 22%,transparent);color:var(--ds-c)}
svg{display:block;width:100%;max-width:calc(240px * var(--illus-scale,1));height:auto;margin:10px auto 0;cursor:pointer;overflow:visible;color:var(--ds-c)}
.alert{display:flex;visibility:hidden;min-height:16px;align-items:center;justify-content:center;gap:5px;margin-top:2px;font-size:12px;font-weight:600;color:var(--ds-alert)}
.alert.on{visibility:visible}.alert.off{display:none}.alert ha-icon{--mdc-icon-size:16px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}
.tile.hide{display:none}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.warn .v{color:var(--ds-warn)}.tile.bad .v{color:var(--ds-alert)}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}.chips:empty{display:none}
.chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:3px 9px;border-radius:12px;font-size:11px;background:var(--ac-tile-bg,rgba(127,127,127,.09));color:var(--primary-text-color);cursor:pointer}
.chip i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--ds-ok)}.chip.open i{background:var(--ds-warn)}.chip.na i{background:#8a929a}.chip span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* ---- illustration : halo, voyant, contour d'alerte, ondes ---- */
.halo{fill:url(#dshalo);opacity:.3;transition:opacity .5s}.open .halo{opacity:.4}.left_open .halo{animation:dspulse 1.1s ease-in-out infinite}
.unavailable .halo,.unknown .halo{opacity:0}
.led{fill:var(--ds-c);filter:drop-shadow(0 0 3px var(--ds-c))}.led.shut{fill:var(--ds-ok);filter:drop-shadow(0 0 3px var(--ds-ok));animation:none!important}.left_open .led{animation:dsblink .7s steps(2,jump-none) infinite}
.contour{fill:none;stroke:var(--ds-alert);stroke-width:2;opacity:0}.left_open .contour,.rain_open .contour{animation:dspulse 1.1s ease-in-out infinite}
.wave{fill:none;stroke:var(--ds-alert);stroke-width:2;stroke-linecap:round;opacity:0}
.left_open .wave,.rain_open .wave{animation:dswave 1.1s ease-in-out infinite}.wave.w2{animation-delay:.25s!important}
.bat{opacity:0}.lowbat .bat{opacity:1;animation:dsblink 1.6s infinite}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important;transition:none!important}.noanim.left_open .contour,.noanim.rain_open .contour{opacity:.6}
.rain{opacity:0;transition:opacity .8s}.raining .rain{opacity:.85}.rain line{stroke:#7fb9e6;stroke-width:1.5;stroke-linecap:round}
.raining .rain line{animation:dsrain .9s linear infinite}@keyframes dsrain{0%{transform:translate(8px,-34px);opacity:0}25%,75%{opacity:1}100%{transform:translate(-8px,34px);opacity:0}}
@keyframes dspulse{50%{opacity:.8}}
@keyframes dsblink{50%{opacity:.2}}
@keyframes dswave{0%,100%{opacity:.15}50%{opacity:1}}
` + USP.css;

  // ---- scène 3D : rotation de 30° autour de l'axe vertical de la porte, puis perspective douce ----
  const TH = 30, F = 420, OX = 118, OY = 94;
  const D = 16, TK = 5, Z0 = 3; // profondeur de l'embrasure, épaisseur du battant, retrait
  const G = { ow: 100, oh: 160, cp: 1, sp: 0, ct: 1, st: 0 }; // ct / st : angle de vue (30°, ou view du modèle) ; cp / sp : cosinus et sinus de la pente du toit (0 pour un mur) ; dimensions de l'ouverture du modèle affiché (posées par _use avant tout dessin)
  const turn = (x, y, z) => { const Y = y * G.cp + z * G.sp, Z = z * G.cp - y * G.sp; return [x * G.ct - Z * G.st, Y, x * G.st + Z * G.ct]; }; // pente, puis rotation
  const rot = (x, y, z) => turn(x - G.ow / 2, y - G.oh / 2, z);
  const pr = (x, y, z) => { const [a, b, c] = rot(x, y, z), s = F / (F + c); return [OX + a * s, OY + b * s]; };
  const vis = (n, p) => { const r = rot(...p), nr = turn(...n); return nr[0] * -r[0] + nr[1] * -r[1] + nr[2] * (-F - r[2]) > 0; };
  const pts = (arr) => arr.map((p) => pr(...p).map((v) => v.toFixed(1)).join(',')).join(' ');
  const poly = (P, fill, extra = '') => `<polygon points="${pts(P)}" fill="${fill}" ${extra}/>`;
  const EDGE = 'stroke="#b4bac1" stroke-width=".8"';

  // battant basculé (t de 0 à 1) : tourne autour de son bord bas (y = yb), le haut rentre ; p : point, n : normale
  const tip = (t, yb) => {
    const A = t * 17 * Math.PI / 180, c = Math.cos(A), s = Math.sin(A);
    return { p: ([x, y, z]) => (t ? [x, yb - (yb - y) * c + (z - Z0) * s, Z0 + (yb - y) * s + (z - Z0) * c] : [x, y, z]), n: ([x, y, z]) => (t ? [x, y * c + z * s, z * c - y * s] : [x, y, z]) };
  };

  // cylindre de serrure
  const cyl = (pt) => { const cp = pr(...pt); return `<ellipse cx="${cp[0].toFixed(1)}" cy="${cp[1].toFixed(1)}" rx="2.6" ry="3.2" fill="#c8ced4" stroke="#6f7881" stroke-width=".8"/><rect x="${(cp[0] - .5).toFixed(1)}" y="${(cp[1] - .5).toFixed(1)}" width="1" height="3" fill="#4a5058"/>`; };

  // Trois modèles, même style PVC blanc : porte d'entrée (vitrage haut + panneau mouluré), porte de service (grand vitrage), fenêtre (vitrage plein).
  // decor(R, dp) dessine la face avant du battant ; R(u0, v0, u1, v1) = rectangle dans le repère du battant.
  const GLINT = (dp, u0, v0, u1, v1) => { const w = u1 - u0, h = v1 - v0, q = (u, v) => dp(u0 + w * u, v0 + h * v);
    return poly([q(.12, .06), q(.36, .06), q(.18, .94), q(.12, .94)], '#fff', 'opacity=".28"') + poly([q(.46, .06), q(.56, .06), q(.32, .94), q(.22, .94)], '#fff', 'opacity=".18"'); };
  // images fournies dans #1223. box : place du cadre dans le dessin ; split : limite des deux vantaux ; m : marges du cadre autour du battant ; sy : hauteur du capteur
  const WHITE = { edge: 'stroke="#b4bac1" stroke-width=".6"', sides: ['#dfe3e8', '#cfd4da', '#cdd2d8'], rev: ['#c9ced4', '#aeb4bb', '#bfc4ca', '#d9dde2'] };
  const WOOD = { edge: 'stroke="#4f2c12" stroke-width=".6"', sides: ['#b87c48', '#7d4a24', '#8f5a30'], rev: ['#8a5630', '#6b3f1f', '#7a4926', '#a06a3c'] };
  const PHOTO = {
    interior_door: { box: [71.52, 2.97, 86.6, 173.72], split: 0, tone: WHITE, m: [15, 14, 14, 8], sy: -1.5,
      frame: window.__acImg("door-sensor",0),
      right: window.__acImg("door-sensor",1) },
    wooden_door: { box: [74.38, 7.4, 84.11, 169.16], split: 0, tone: WOOD, m: [15, 14, 18, 12], sy: -2.5,
      frame: window.__acImg("door-sensor",2),
      right: window.__acImg("door-sensor",3) },
    wooden_double_window: { box: [37.73, 7.43, 156.13, 172.83], split: 59.25, tone: WOOD, m: [22, 19, 27, 23], sy: -6,
      frame: window.__acImg("door-sensor",4),
      left: window.__acImg("door-sensor",5),
      right: window.__acImg("door-sensor",6) },
  };
  const WAVE_DOOR=Object.freeze({"shelly_wave_door_window":{"label":"Wave Door/Window","type":"door","shape":"sensor","case":"#e8eaec","n":0,"channels":0,"codes":["QNDW-002CEU","QLDW-002CUS","QLDW-002CEU"]}});
  const waveDoor=c=>{const k=String(c?.model||"").toLowerCase();return Object.hasOwn(WAVE_DOOR,k)?WAVE_DOOR[k]:Object.values(WAVE_DOOR).find(m=>m.codes.some(x=>x.toLowerCase()===k))||null;};
  const waveDoorBinary=s=>s&&String(s.entity_id||'').startsWith('binary_sensor.')&&(!s.attributes?.device_class||['door', 'opening', 'window'].includes(s.attributes.device_class))&&['on','off'].includes(s.state)?s.state:null;
  const waveDoorMeasure=(s,cls,unit,lo,hi)=>{const a=s?.attributes||{},raw=String(s?.state??'');if(!s||!String(s.entity_id||'').startsWith('sensor.')||(a.device_class&&a.device_class!==cls)||!unit.includes(a.unit_of_measurement)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return NaN;const v=Number(raw);return Number.isFinite(v)&&v>=lo&&v<=hi?v:NaN;};

  const WAVE_DOOR_CSS=`
.wave-door-overlay{opacity:0;fill:none;stroke:var(--ds-open,#e9a23d);stroke-width:3;transition:opacity .3s}
.open .wave-door-overlay,.left_open .wave-door-overlay{opacity:1}
.wave-door-bg{fill:#737d87;opacity:.45}.closed .wave-door-bg{fill:#6fbf78}
.wave-door-extra{display:flex;justify-content:center;gap:12px;font-size:12px;color:var(--secondary-text-color)}
.noanim .wave-door *, .unavailable .wave-door *, .unknown .wave-door *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.wave-door *{animation:none!important;transition:none!important}}
`;
  const waveDoorArt=(m,label)=>'<svg class="wave-door" viewBox="0 0 240 200" data-view="front" data-model="'+m.label+'" data-order-codes="'+m.codes.join(' ')+'" role="img" aria-label="'+String(label).replace(/[&<>"]/g,'')+'"><rect x="51" y="42" width="110" height="110" rx="7" fill="#e5e8eb" stroke="#b1b7be"/><rect x="54" y="45" width="104" height="104" rx="6" fill="none" stroke="#f6f7f8"/><circle cx="70" cy="62" r="5" fill="#2c3136"/><rect x="137" y="55" width="13" height="13" rx="1.7" fill="#d9dce1" stroke="#a8b0b7"/><circle cx="144" cy="74" r="1.2" fill="#8d939b"/><rect x="167" y="42" width="36" height="110" rx="6" fill="#e1e4e8" stroke="#b1b7be"/><rect class="wave-door-bg" x="104" y="168" width="36" height="4" rx="2"/><path class="wave-door-overlay" d="M114 170h16m-13 -5 -5 5 5 5m9 -10 5 5 -5 5"/></svg>';

  const MODELS = {
    front_door: { ow: 100, oh: 160, floor: true, nameKey: 'name', decor: (R, dp) => {
      let g = poly(R(.16, .07, .84, .52), '#e3e6ea', EDGE) + poly(R(.21, .105, .79, .485), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .21, .105, .79, .485);
      g += poly(R(.16, .58, .84, .94), '#eceef1', EDGE) + poly(R(.23, .64, .77, .88), '#f6f7f9', 'stroke="#c4c9cf" stroke-width=".8"');
      g += poly(R(.855, .36, .935, .72), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.885, .40, .905, .60), '#aeb6bf', 'stroke="#6f7881" stroke-width=".8"') + poly(R(.884, .40, .896, .60), '#e8ecf0', 'opacity=".8"');
      return g + cyl(dp(.895, .665)); } },
    // porte de service type baie vitrée : vitrage du haut jusqu'en bas, seule une fine traverse PVC reste sous la vitre
    service_door: { ow: 90, oh: 160, floor: true, nameKey: 'name_service_door', decor: (R, dp) => {
      let g = poly(R(.07, .035, .93, .975), '#e3e6ea', EDGE) + poly(R(.125, .07, .875, .905), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .125, .07, .875, .905);
      g += poly(R(.07, .905, .93, .975), '#eceef1', 'stroke="#c4c9cf" stroke-width=".8"');
      g += poly(R(.855, .46, .935, .62), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.875, .44, .915, .56), '#aeb6bf', 'stroke="#6f7881" stroke-width=".8"') + poly(R(.885, .44, .905, .52), '#e8ecf0', 'opacity=".8"');
      return g + cyl(dp(.895, .595)); } },
    interior_door: { ow: 83.11, oh: 151.05, view: 34.6, floor: true, nameKey: 'name', photo: PHOTO.interior_door },
    wooden_door: { ow: 76.07, oh: 141.36, view: 34.25, floor: true, nameKey: 'name', photo: PHOTO.wooden_door },
    // porte coulissante (baie vitrée) : deux vantaux, le mobile coulisse devant le fixe
    sliding_door: { ow: 150, oh: 150, floor: true, slide: true, nameKey: 'name_sliding_door' },
    window: { ow: 90, oh: 120, floor: false, nameKey: 'name_window', decor: (R, dp) => {
      let g = poly(R(.07, .06, .93, .94), '#e3e6ea', EDGE) + poly(R(.13, .10, .87, .90), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .13, .10, .87, .90);
      g += poly(R(.465, .10, .535, .90), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"') + poly(R(.13, .465, .87, .535), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"');   // croisillon PVC : traverse horizontale et montant vertical
      g += poly(R(.855, .44, .935, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.875, .42, .915, .62), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.885, .42, .905, .50), '#e8ecf0', 'opacity=".8"');   // poignée de fenêtre
      return g; } },
    // fenêtre à deux vantaux : battants symétriques, charnières sur les côtés, poignée sur le vantail droit
    double_window: { ow: 132, oh: 122, floor: false, double: true, view: 14, nameKey: 'name_window' },
    wooden_double_window: { ow: 124.5, oh: 131.77, view: 22.36, floor: false, double: true, nameKey: 'name_window', photo: PHOTO.wooden_double_window },
    // fenêtre de toit : cadre gris anthracite dans la pente, battant pivotant sur son axe central (le haut rentre, le bas sort)
    roof_window: { ow: 84, oh: 112, floor: false, roof: true, pitch: 28, nameKey: 'name_roof_window' },
  };

  // embrasures (4 faces intérieures de l'ouverture), visibles selon l'angle de vue
  const reveals = (OW, OH, C = ['#c9ced4', '#aeb4bb', '#bfc4ca', '#d9dde2']) => {
    let g = '';
    [[[[0, 0, 0], [0, 0, D], [0, OH, D], [0, OH, 0]], [1, 0, 0], C[0]], [[[OW, 0, 0], [OW, OH, 0], [OW, OH, D], [OW, 0, D]], [-1, 0, 0], C[1]],
      [[[0, 0, 0], [OW, 0, 0], [OW, 0, D], [0, 0, D]], [0, 1, 0], C[2]], [[[0, OH, 0], [0, OH, D], [OW, OH, D], [OW, OH, 0]], [0, -1, 0], C[3]]]
      .forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f); });
    return g;
  };
  // porte coulissante : un vantail à gauche (derrière) et un vantail à droite (devant) ; a et b de 0 (fermé) à 1 (ouvert) pour le droit et le gauche.
  // both : le vantail gauche est surveillé lui aussi (poignée et aimant). Les deux ouverts : chacun ne glisse qu'à moitié, avec un passage de chaque côté.
  const slideScene = (a, M, b = 0, both = false) => {
    const OW = M.ow, OH = M.oh, PW = (OW - 2) / 2 + 4, run = OW - 2 - PW, sh = a * (1 - b / 2) * run, shl = b * (1 - a / 2) * run, zb = Z0 + TK + 2;
    let g = poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)');
    const open = sh;
    g += `<g clip-path="url(#dsclip)">${poly([[0, OH, D], [OW, OH, D], [OW, OH, 70], [0, OH, 70]], '#9c7440', 'opacity=".6"')}`
      + poly([[OW - 1, OH, Z0], [OW - 1 - open, OH, Z0], [OW - 1 - open - 10, OH, 70], [OW - 1, OH, 70]], '#fff3c8', `opacity="${(.3 * Math.min(1, a * 1.4)).toFixed(2)}"`)
      + (shl ? poly([[1, OH, zb], [1 + shl, OH, zb], [1 + shl - 10, OH, 70], [-9, OH, 70]], '#fff3c8', `opacity="${(.3 * Math.min(1, b * 1.4)).toFixed(2)}"`) : '') + '</g>';
    g += reveals(OW, OH);
    // vantail : cadre PVC, vitrage, reflets, rail du bas, tranches ; poignée verticale sur le bord d'attaque du vantail mobile
    const panel = (x0, x1, z, handle) => {
      const Q = (xa, ya, xb, yb) => [[xa, ya, z], [xb, ya, z], [xb, yb, z], [xa, yb, z]], w = x1 - x0;
      let h = '';
      [[[[x0, 1, z], [x0, OH - 1, z], [x0, OH - 1, z + TK], [x0, 1, z + TK]], [-1, 0, 0], '#c4c9cf'], [[[x1, 1, z], [x1, 1, z + TK], [x1, OH - 1, z + TK], [x1, OH - 1, z]], [1, 0, 0], '#cdd2d8'],
        [[[x0, 1, z], [x1, 1, z], [x1, 1, z + TK], [x0, 1, z + TK]], [0, -1, 0], '#dfe3e8']].forEach(([P, n, f]) => { if (vis(n, P[0])) h += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
      h += poly(Q(x0, 1, x1, OH - 1), 'url(#dspvc)', EDGE);
      h += poly(Q(x0 + 4, 5, x1 - 4, OH - 9), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"');
      h += poly([[x0 + 4 + w * .1, 5, z], [x0 + 4 + w * .3, 5, z], [x0 + 4 + w * .12, OH - 9, z], [x0 + 4 + w * .02, OH - 9, z]], '#fff', 'opacity=".26"');
      h += poly([[x0 + 4 + w * .4, 5, z], [x0 + 4 + w * .48, 5, z], [x0 + 4 + w * .3, OH - 9, z], [x0 + 4 + w * .22, OH - 9, z]], '#fff', 'opacity=".16"');
      h += poly(Q(x0 + 3, OH - 9, x1 - 3, OH - 2), '#eceef1', 'stroke="#c4c9cf" stroke-width=".7"');
      if (handle) h += poly(Q(x0 + 6, OH * .38, x0 + 10, OH * .64), '#aeb6bf', 'stroke="#6f7881" stroke-width=".8"') + poly(Q(x0 + 7, OH * .38, x0 + 8.4, OH * .62), '#e8ecf0', 'opacity=".8"');
      return h;
    };
    g += panel(1 + shl, 1 + shl + PW, zb, both);
    if (both) g += poly([[shl + 5, 1.2, zb], [shl + 17, 1.2, zb], [shl + 17, 4.2, zb], [shl + 5, 4.2, zb]], '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du vantail gauche
    const sx0 = OW - 1 - PW - sh;
    g += panel(sx0, sx0 + PW, Z0, true);
    g += poly([[sx0 + PW - 16, 1.2, Z0], [sx0 + PW - 4, 1.2, Z0], [sx0 + PW - 4, 4.2, Z0], [sx0 + PW - 16, 4.2, Z0]], '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
    return g;
  };

  // ---- fenêtre de toit ----
  const DK = 'stroke="#23272b" stroke-width=".8"';
  // pan de toit : rangs de tuiles décalés d'une demi-tuile, posés du bas vers le haut (chaque rang recouvre le suivant), puis l'abergement
  const roofTiles = (M) => {
    const X0 = -36, X1 = M.ow + 36, Y0 = -28, Y1 = M.oh + 30, RH = 17, CW = 13, C = ['#b4533a', '#a94a33', '#bd5d42', '#a24430'];
    let g = poly([[X0, Y0, 0], [X1, Y0, 0], [X1, Y1, 0], [X0, Y1, 0]], '#7c3323');
    for (let y = Y1 - RH, i = 0; y > Y0 - RH; y -= RH, i++) {
      for (let x = X0 - (i % 2 ? CW / 2 : 0), j = 0; x < X1 - 1; x += CW, j++) {
        const a = Math.max(X0, x), b = Math.min(X1, x + CW), t = Math.max(Y0, y), e = y + RH;
        if (b - a > 1) g += poly([[a, t, 0], [b, t, 0], [b, e - 2.5, 0], [a + (b - a) * .75, e, 0], [a + (b - a) * .25, e, 0], [a, e - 2.5, 0]], C[(i * 3 + j * 5 + (i * j) % 3) % 4], 'stroke="#7c3323" stroke-width=".7"');
      }
    }
    return g + poly([[-14, -14, 0], [M.ow + 14, -14, 0], [M.ow + 14, M.oh + 17, 0], [-14, M.oh + 17, 0]], '#5d646c', DK);
  };
  // (opacity .999 sur dsfront : le groupe est découpé d'un bloc, sans trait au milieu de la vitre)
  // battant entier à l'angle a ; dessiné deux fois : sous le cadre (moitié haute, qui rentre) et devant (moitié basse, découpée par dsfclip)
  const roofSash = (a, M) => {
    const OW = M.ow, HD = M.oh - 2, A = a * 34 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
    const dp = (u, v, e = 0) => { const k = (v - .5) * HD; return [.4 + u * (OW - .8), M.oh / 2 + k * ca + e * sa, -k * sa + e * ca]; };
    const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)], q = 'stroke="#23272b" stroke-width=".6"';
    let g = '';
    [[[dp(0, 0), dp(0, 0, TK), dp(0, 1, TK), dp(0, 1)], [-1, 0, 0], '#3a3f45'], [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [1, 0, 0], '#42474e'],
      [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, ca, -sa], '#33383d'], [[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -ca, sa], '#4b5158']]
      .forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f, q); });
    g += poly(R(0, 0, 1, 1), '#565d65', DK) + poly(R(.09, .075, .91, .915), 'url(#dsglass)', 'stroke="#23272b" stroke-width="1"') + GLINT(dp, .09, .075, .91, .915);
    return g + poly(R(.77, .012, .92, .045), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
  };
  const roofScene = (a, M) => {
    const OW = M.ow, OH = M.oh;
    let g = poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)') + reveals(OW, OH);
    return `<g clip-path="url(#dsclip)">${g}${roofSash(a, M)}</g>`;
  };

  // ---- fenêtre à deux vantaux ---- a : ouverture du vantail droit, b : du gauche (0 à 1) ; w : vantaux surveillés { left, right }, chacun avec son aimant
  const doubleScene = (a, M, b, w, t = 0) => {
    const OW = M.ow, OH = M.oh, W = OW / 2 - 1, H = OH - 2;
    const leaf = (o, d) => { // d : 1 = droit (charnière à droite), -1 = gauche
      const A = o * 64 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
      const X = (q) => (d > 0 ? OW - 1 - q : 1 + q), K = tip(d > 0 ? t : 0, 1 + H);
      const dp = (u, v, e = 0) => K.p([X(u * W * ca - e * sa), 1 + v * H, Z0 + u * W * sa + e * ca]);
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      let g = '';
      [[[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0], '#dfe3e8'], [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, 1, 0], '#cfd4da'],
        [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [-d * ca, 0, sa], '#cdd2d8']].forEach(([P, n, f]) => { if (vis(K.n(n), P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
      g += poly(R(0, 0, 1, 1), 'url(#dspvc)', EDGE) + poly(R(.09, .06, .91, .94), '#e3e6ea', EDGE) + poly(R(.15, .09, .85, .91), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .15, .09, .85, .91);
      if (d > 0) g += poly(R(.915, .44, .985, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.93, .47, .97, .64), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.94, .47, .955, .56), '#e8ecf0', 'opacity=".8"');
      return g + (w[d > 0 ? 'right' : 'left'] ? poly(R(.73, .004, .96, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"') : '');
    };
    return `<g clip-path="url(#dsclip)">${poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)')}${reveals(OW, OH)}${leaf(a, 1)}${leaf(b, -1)}</g>`;
  };

  // ---- modèles en image ---- a : ouverture du battant (ou du vantail droit), b : du vantail gauche ; w : vantaux surveillés
  const photoScene = (a, M, b, w, t = 0) => {
    const OW = M.ow, OH = M.oh, { split, tone } = M.photo, N = 32;
    let g = poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)');
    if (M.floor) g += poly([[0, OH, D], [OW, OH, D], [OW, OH, 70], [0, OH, 70]], '#9c7440', 'opacity=".6"');
    g += reveals(OW, OH, tone.rev);
    const leaf = (o, d) => { // d : 1 = charnière à droite, -1 = à gauche
      const W = d > 0 ? OW - split : split, A = o * (M.double ? (d > 0 ? 78 : 46) : 92) * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), tl = d > 0 ? t : 0, K = tip(tl, OH);
      const dp = (u, v, e = 0) => { const q = u * W * ca - e * sa; return K.p([d > 0 ? OW - q : q, v * OH, u * W * sa + e * ca]); }; // u : 0 charnière → 1 bord libre
      let h = '';
      if (o || tl) [[[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0]], [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, 1, 0]], [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [-d * ca, 0, sa]]]
        .forEach(([P, n], i) => { if (vis(K.n(n), P[0])) h += poly(P, tone.sides[i], tone.edge); });
      // bandes verticales de l'image, chacune posée par une transformation affine ; elles se chevauchent un peu pour ne pas laisser de joint
      for (let i = 0; i < N; i++) {
        const t0 = i / N, t1 = Math.min(1, (i + 1.15) / N), at = (t) => { const u = d > 0 ? 1 - t : t; return [pr(...dp(u, 0)), pr(...dp(u, 1))]; }, [p, q] = at(t0), [r, s] = at(t1);
        const k = (r[1] - p[1] + s[1] - q[1]) / 2, H = (q[1] - p[1] + s[1] - r[1]) / 2, y = (p[1] + r[1] - k) / 2;
        const w2 = (r[0] - p[0] + s[0] - q[0]) / 2, sx = (q[0] - p[0] + s[0] - r[0]) / 2, x = (p[0] + q[0] + r[0] + s[0]) / 4 - (w2 + sx) / 2; // sx : battant basculé, ses montants penchent
        h += `<g transform="matrix(${[w2, k, sx, H, x, y].map((v) => v.toFixed(3)).join(' ')})"><svg width="1" height="1" viewBox="${(t0 * 100).toFixed(3)} 0 ${((t1 - t0) * 100).toFixed(3)} 100" preserveAspectRatio="none"><use href="#dsleaf${d}"/></svg></g>`;
      }
      if (o || tl) h += poly([dp(0, 0), dp(1, 0), dp(1, 1), dp(0, 1)], 'none', tone.edge);
      if (!M.double || w[d > 0 ? 'right' : 'left']) h += poly([dp(1 - 15 / W, .004), dp(1 - 3 / W, .004), dp(1 - 3 / W, .026), dp(1 - 15 / W, .026)], '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
      return h;
    };
    return `<g clip-path="url(#dsclip)">${g}${leaf(a, 1)}${M.double ? leaf(b, -1) : ''}</g>`;
  };
  const photoDefs = (M) => [['right', 1], ['left', -1]].map(([k, d]) => (M.photo[k] ? `<image id="dsleaf${d}" width="100" height="100" preserveAspectRatio="none" href="${M.photo[k]}"/>` : '')).join('');

  // décor dynamique (dépend de l'angle a de 0 à 1) : pièce vue par l'ouverture, embrasures, battant. Charnière à droite, ouverture vers l'intérieur.
  // t : battant basculé, de 0 à 1 (fenêtres seulement)
  const scene = (a, M, b = 0, both = false, t = 0) => {
    if (M.photo) return photoScene(a, M, b, both, t);
    if (M.slide) return slideScene(a, M, b, both);
    if (M.roof) return roofScene(a, M);
    if (M.double) return doubleScene(a, M, b, both, t);
    const OW = M.ow, OH = M.oh, WD = OW - 2, HD = OH - 2;
    const A = a * 70 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
    const K = tip(t, 1 + HD), dp = (u, v, e = 0) => K.p([OW - (1 + u * WD * ca - e * sa), 1 + v * HD, Z0 + u * WD * sa + e * ca]); // u : 0 charnière → 1 bord libre ; e : épaisseur
    const eU = [-ca, 0, sa], eD = [sa, 0, ca];
    let g = '';
    g += poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)');
    if (M.floor) g += `<g clip-path="url(#dsclip)">${poly([[0, OH, D], [OW, OH, D], [OW, OH, 70], [0, OH, 70]], '#9c7440', 'opacity=".6"')}`
      + poly([[OW - 1, OH, Z0], [OW - (1 + WD * ca), OH, Z0 + WD * sa], [OW - (1 + WD * ca) - 10, OH, 70], [OW - 1, OH, 70]], '#fff3c8', `opacity="${(.28 * Math.sin(A)).toFixed(2)}"`) + '</g>';
    g += reveals(OW, OH);
    // tranches du battant (visibles selon l'angle), puis face avant avec ses décors
    [[[dp(0, 0, 0), dp(1, 0, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0], '#dfe3e8'], [[dp(0, 1, 0), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1, 0)], [0, 1, 0], '#cfd4da'],
      [[dp(0, 0, 0), dp(0, 0, TK), dp(0, 1, TK), dp(0, 1, 0)], [-eU[0], 0, -eU[2]], '#c4c9cf'], [[dp(1, 0, 0), dp(1, 1, 0), dp(1, 1, TK), dp(1, 0, TK)], eU, '#cdd2d8'],
      [[dp(0, 0, TK), dp(1, 0, TK), dp(1, 1, TK), dp(0, 1, TK)], eD, '#d3d7dc']]
      .forEach(([P, n, f]) => { if (vis(K.n(n), P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
    const front = [dp(0, 0), dp(1, 0), dp(1, 1), dp(0, 1)];
    if (vis(K.n([-eD[0], 0, -eD[2]]), front[0])) {
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      g += poly(front, 'url(#dspvc)', EDGE);
      g += M.decor(R, dp);
      g += poly(R(.90, .004, .985, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
    }
    return t ? `<g clip-path="url(#dsclip)">${g}</g>` : g; // basculé : le haut passe derrière le cadre
  };

  // décor fixe : cadre PVC (cache la charnière quand le battant s'ouvre), capteur, voyant, pile, contour d'alerte, ondes
  const FR = (x0, y0, x1, y1) => [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]];
  const frame = (M, w) => {
    const OW = M.ow, OH = M.oh, ph = M.photo, mid = ph && ph.split ? ph.split : OW / 2, sy = ph ? ph.sy : 0;
    let g = ph ? `<image class="dsphoto" href="${ph.frame}" x="${ph.box[0]}" y="${ph.box[1]}" width="${ph.box[2]}" height="${ph.box[3]}" preserveAspectRatio="none"/>` : [FR(-9, -9, OW + 9, 0), FR(-9, 0, 0, OH), FR(OW, 0, OW + 9, OH), FR(-9, OH, OW + 9, OH + 8)].map((P) => poly(P, M.roof ? '#444a51' : '#f3f5f7', M.roof ? DK : EDGE)).join('');
    if (!M.roof && !ph) g += poly(FR(-9, OH + 8, OW + 9, OH + 12), '#d9dde2', 'stroke="#b4bac1" stroke-width=".6"');
    // capteur au-dessus de son aimant ; fenêtre à deux vantaux : un par vantail surveillé
    const sxs = M.double ? [...(w.left ? [['left', mid - 17]] : []), ...(w.right ? [['right', mid + 3]] : [])] : [['', M.roof ? OW - 21 : 2]], sx = sxs[sxs.length - 1][1];
    sxs.forEach(([d, x]) => {
      const lp = pr(x + 7, sy - 4.6, 0);
      g += poly([[x, sy - 7.5, 0], [x + 14, sy - 7.5, 0], [x + 14, sy - 1.8, 0], [x, sy - 1.8, 0]], '#fff', 'stroke="#8d949b" stroke-width=".8"')
        + `<circle class="led" data-leaf="${d}" cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="1.8"/>`;
    });
    const wp = pr(sx + 14, sy - 5, 0);
    g += `<polygon class="contour" points="${pts(ph ? FR(-ph.m[0], -ph.m[1], OW + ph.m[2], OH + ph.m[3]) : FR(-13, -13, OW + 13, OH + 16))}"/>`;
    g += `<g transform="translate(${(wp[0] + 6).toFixed(1)} ${(wp[1] - 3).toFixed(1)})"><path class="wave" d="M0 0 q9 7 0 14"/><path class="wave w2" d="M7 -4 q14 11 0 22"/></g>`;
    g += `<g class="bat" transform="translate(206 6)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g>`;
    return g;
  };

  const defs = (M) => `<defs><radialGradient id="dshalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
    <linearGradient id="dsroom" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e6b8"/><stop offset="1" stop-color="#b98a4e"/></linearGradient>
    <linearGradient id="dsglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4eefb"/><stop offset=".55" stop-color="#8fc3df"/><stop offset="1" stop-color="#6aa3c4"/></linearGradient>
    <linearGradient id="dspvc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f8fa"/><stop offset="1" stop-color="#e6e9ed"/></linearGradient>
    ${M.photo ? photoDefs(M) : ''}
    ${M.roof ? `<clipPath id="dsfclip"><polygon points="${pts([[-60, M.oh / 2, 0], [M.ow + 60, M.oh / 2, 0]])} 300,260 -60,260"/></clipPath>` : ''}
    <clipPath id="dsclip"><polygon points="${pts([[0, 0, 0], [M.ow, 0, 0], [M.ow, M.oh, 0], [0, M.oh, 0]])}"/></clipPath></defs>`;

  const RAIN_MODELS = ['window', 'double_window', 'wooden_double_window', 'roof_window'];
  const TILT_MODELS = ['window', 'double_window', 'wooden_double_window'];
  const RAIN = [[28, 30], [58, 84], [84, 22], [104, 122], [132, 56], [150, 150], [172, 30], [196, 98], [214, 48], [40, 140], [76, 168], [186, 160], [18, 88], [120, 14]]
    .map(([x, y], i) => `<line x1="${x}" y1="${y}" x2="${x - 3}" y2="${y + 12}" style="animation-delay:-${(i * 0.37 % 0.9).toFixed(2)}s"/>`).join('');

  /* Ring opening sensors (model: ring_…), seen from close up: the sensor on the frame does not move, its magnet leaves with the door.
   * d: body and magnet, dx: way of the magnet when it is open */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const wall = (x) => `<rect x="20" y="8" width="${x - 20}" height="180" fill="url(#rkdw)"/><path d="M${x} 8V188" stroke="#8a929a" stroke-width="1.4" opacity=".5"/>`;
  const leaf = (x) => `<rect x="${x}" y="8" width="${192 - x}" height="180" fill="url(#rkdv)"/><path d="M${x} 8V188" stroke="#8a929a" stroke-width="1.4" opacity=".75"/>`;
  const field = (x) => `<g class="rk-tie"><path d="M${x - 9} 62Q${x} 54 ${x + 9} 62M${x - 9} 138Q${x} 146 ${x + 9} 138"/></g>`;
  // what shows between frame and leaf while the door stands open
  const gap = (x) => `<g class="rk-gap"><rect x="${x}" y="8" width="24" height="180"/><path d="M${x + 4.4} 98H${x + 19.6}M${x + 8.6} 93.4L${x + 4} 98L${x + 8.6} 102.6M${x + 15.4} 93.4L${x + 20} 98L${x + 15.4} 102.6"/></g>`;
  const RKG = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const SHADE = '<linearGradient id="rkdw"><stop offset="0" stop-color="#8a929a" stop-opacity="0"/><stop offset=".5" stop-color="#8a929a" stop-opacity=".16"/><stop offset="1" stop-color="#8a929a" stop-opacity=".2"/></linearGradient><linearGradient id="rkdv"><stop offset="0" stop-color="#8a929a" stop-opacity=".4"/><stop offset=".5" stop-color="#8a929a" stop-opacity=".32"/><stop offset="1" stop-color="#8a929a" stop-opacity="0"/></linearGradient><filter id="rkds" x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="3.4"/></filter><filter id="rkdt" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1"/></filter>';
  // Contact Sensor (2nd Gen), 40 x 53 mm: one rounded block cut at .723 of its width, the slim part with the magnet sits on the leaf
  const GEN2 = (F, S) => {
    const L = 'M136 14H74C56 14 45 25 45 43V153C45 171 56 182 74 182H136Z', M = 'M136.6 14H142C160 14 171 25 171 43V153C171 171 160 182 142 182H136.6Z';
    const sh = (d) => `<path d="${d}" transform="translate(1.5 4)" fill="#000" opacity=".34" filter="url(#rkds)"/>`, part = (d) => `<path d="${d}" transform="translate(0 1.4)" fill="#aab1b7"/><path d="${d}" fill="url(#rkdf)" stroke="#c3c9ce" stroke-width=".6"/>`;
    return `<defs>${SHADE}${RKG('rkdf', 60, 14, 150, 182, [0, '#fbfcfc'], [.4, '#f6f7f8'], [.75, '#eceef0'], [1, '#e1e4e7'])}${RKG('rkdg', 60, 28, 88, 58, [0, '#c2c7cc'], [.5, '#e6e8ea'], [1, '#fff'])}${RKG('rkdb', 64, 32, 84, 54, [0, '#f1f3f4'], [1, '#fdfdfd'])}</defs>${wall(136.3)}${gap(136.3)}${sh(L)}<g class="rk-mag">${leaf(136.3)}${sh(M)}${part(M)}<path d="M138 15.4H142C159 15.4 169.6 26 169.6 43V120" fill="none" stroke="#fff" stroke-width="1.3" opacity=".95"/><path d="M137.1 14.4V181.6" stroke="#fff" stroke-width=".9"/></g>
      ${part(L)}<path d="M46.4 140V43C46.4 26 57 15.4 74 15.4H135" fill="none" stroke="#fff" stroke-width="1.3" opacity=".95"/><path d="M135.7 14.4V181.6" stroke="#8d959c" stroke-width=".9" opacity=".8"/>
      <circle cx="73.6" cy="42.7" r="17" fill="url(#rkdg)" stroke="#c6cbd0" stroke-width=".5"/><circle cx="73.6" cy="43.5" r="13" fill="#99a1a8" opacity=".55" filter="url(#rkdt)"/><circle cx="73.6" cy="42.7" r="12.9" fill="url(#rkdb)" stroke="#aeb5bb" stroke-width=".8"/>${S.logo('#8b9299', 'translate(63.2 163.4) rotate(-90) scale(1.42)', 1.15)}${field(136.3)}${S.waves(148.3, 98, 26, '', 50)}`;
  };
  // Outdoor Contact Sensor, 80 x 58 mm: larger, dark grey, with a chamfer all round, cut at .786 of its width, no button on the front
  const OUTDOOR = (F, S) => {
    const o = 'M71.4 14H144.6C160 14 169 23 169 38.4V157.6C169 173 160 182 144.6 182H71.4C56 182 47 173 47 157.6V38.4C47 23 56 14 71.4 14Z', i = 'M71.4 19.6H144.6C156.6 19.6 163.4 26.4 163.4 38.4V157.6C163.4 169.6 156.6 176.4 144.6 176.4H71.4C59.4 176.4 52.6 169.6 52.6 157.6V38.4C52.6 26.4 59.4 19.6 71.4 19.6Z';
    const part = (c) => `<g clip-path="url(#${c})"><path d="${o}" fill="url(#rkde)"/><path d="M71.4 14H144.6C160 14 169 23 169 38.4V60H47V38.4C47 23 56 14 71.4 14Z" fill="url(#rkdu)"/><path d="M71.4 182H144.6C160 182 169 173 169 157.6V136H47V157.6C47 173 56 182 71.4 182Z" fill="url(#rkdl)"/><path d="${i}" fill="url(#rkdf)"/><path d="${i}" fill="none" stroke="#8d949a" stroke-width=".6" opacity=".55"/></g>`;
    const sh = (c) => `<g clip-path="url(#${c})"><path d="${o}" transform="translate(1.5 4)" fill="#000" opacity=".42" filter="url(#rkds)"/></g>`;
    return `<defs>${SHADE}${RKG('rkdf', 60, 20, 130, 176, [0, '#5c6164'], [.4, '#575c60'], [.7, '#565a62'], [1, '#5e5f64'])}${RKG('rkde', 47, 0, 169, 0, [0, '#42484c'], [.1, '#4a5054'], [.9, '#565c62'], [1, '#5b6168'])}<linearGradient id="rkdu" gradientUnits="userSpaceOnUse" x1="0" y1="14" x2="0" y2="46"><stop offset="0" stop-color="#747b82"/><stop offset=".3" stop-color="#6a7178" stop-opacity=".9"/><stop offset="1" stop-color="#6a7178" stop-opacity="0"/></linearGradient><linearGradient id="rkdl" gradientUnits="userSpaceOnUse" x1="0" y1="182" x2="0" y2="150"><stop offset="0" stop-color="#323639"/><stop offset=".3" stop-color="#383d40" stop-opacity=".92"/><stop offset="1" stop-color="#383d40" stop-opacity="0"/></linearGradient><clipPath id="rkdp"><path d="M20 0H142.9V200H20Z"/></clipPath><clipPath id="rkdq"><path d="M142.9 0H200V200H142.9Z"/></clipPath></defs>${wall(142.9)}${gap(142.9)}${sh('rkdp')}<g class="rk-mag">${leaf(142.9)}${sh('rkdq')}${part('rkdq')}<path d="M143.6 14.4V181.6" stroke="#7d848a" stroke-width=".7" opacity=".8"/></g>
      ${part('rkdp')}<path d="M142.3 14.4V181.6" stroke="#0c0e0f" stroke-width="1.1"/>${S.logo('#c9ccce', 'translate(64.7 162.4) rotate(-90) scale(1.153)', 1.15)}${field(142.9)}${S.waves(154.9, 98, 26, '', 50)}`;
  };
  // Contact Sensor (1st Gen): two bars, 82 x 25 and 81 x 13 mm, both ends curve back to the wall, a seam below the top end of the wide one
  const GEN1 = (F, S) => {
    const sh = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" transform="translate(1.8 4)" fill="#000" opacity=".36" filter="url(#rkds)"/>`, bar = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" fill="url(#rkdf)" stroke="#bcc3c8" stroke-width=".6"/><path d="M${x + .9} ${y + 6}V${y + h - 8}" stroke="#fff" stroke-width="1.2" opacity=".9"/><path d="M${x + w - .8} ${y + 3}V${y + h - 3}" stroke="#a9b0b6" stroke-width=".9" opacity=".6"/>`;
    return `<defs>${SHADE}${RKG('rkdf', 0, 14, 0, 182, [0, '#cfd4d8'], [.02, '#e9ebed'], [.055, '#fdfdfd'], [.117, '#f1f2f4'], [.5, '#f3f4f5'], [.88, '#eff1f2'], [.93, '#dfe2e5'], [.975, '#c4cacf'], [1, '#aab1b7'])}</defs>${wall(120)}${gap(120)}${sh(66, 14, 51, 168)}<g class="rk-mag">${leaf(120)}${sh(123, 15, 26.6, 166)}${bar(123, 15, 26.6, 166)}<path d="M123.6 34.6H149M123.6 161.6H149" stroke="#cdd2d6" stroke-width=".5" opacity=".7"/></g>${bar(66, 14, 51, 168)}<path d="M66.4 33.4H116.6" stroke="#aab1b7" stroke-width=".9"/><path d="M66.4 34.3H116.6" stroke="#fff" stroke-width=".8"/><path d="M66.4 162.2H116.6" stroke="#cdd2d6" stroke-width=".6"/>${S.logo('#a2a9af', 'translate(86.9 112.6) rotate(-90) scale(1.15)', 1.15)}${field(120)}${S.waves(132, 98, 26, '', 50)}`;
  };
  const RINGS = {
    ring_contact_2: { n: 'Alarm Contact Sensor (2nd Gen)', f: ['white'], cls: 'rkr', dx: 24, draw: GEN2 },
    ring_contact_1: { n: 'Alarm Contact Sensor (1st Gen)', f: ['white'], cls: 'rkr', dx: 24, draw: GEN1 },
    ring_outdoor_contact: { n: 'Alarm Outdoor Contact Sensor', f: ['dark_grey'], cls: 'rkr', dx: 24, draw: OUTDOOR },
  };
  const RING_CSS = RK.css + `.rk-mag{transition:transform .8s ease-in-out}.open .rk-mag,.left_open .rk-mag{transform:translateX(24px)}
.rk-tie{fill:none;stroke:var(--ds-ok);stroke-width:2.6;stroke-linecap:round;opacity:0;transition:opacity .4s}.closed .rk-tie{opacity:.9}.rk-gap{fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .4s}.rk-gap rect{fill:var(--ds-warn);fill-opacity:.78;stroke:none}.left_open .rk-gap rect{fill:var(--ds-alert);fill-opacity:.85}.open .rk-gap{opacity:.95}.left_open .rk-gap{opacity:1;animation:rkblink .9s infinite}
.left_open .rk-w{stroke:var(--ds-alert);opacity:.6;animation:rkwave 1.5s ease-out infinite}`;

  const EUFY_ENTRY = 'eufy_entry_t8900';
  const EUFY_ENTRY_E20='eufy_entry_e20_t90e0';
  const efEntry=m=>m===EUFY_ENTRY||m===EUFY_ENTRY_E20;
  // Native front: main 73×28 mm shape and shorter contact magnet; the
  // separation is schematic binary opening feedback, not measured distance.
  const EF_ENTRY = `<svg class="ef-entry" viewBox="0 0 240 200" role="img" aria-label="eufy Entry Sensor T8900"><defs><linearGradient id="ef-entry-white"><stop stop-color="#d7dde0"/><stop offset=".2" stop-color="#f8faf9"/><stop offset=".68" stop-color="#f0f2f1"/><stop offset="1" stop-color="#bcc5c9"/></linearGradient></defs><rect x="72" y="23" width="61" height="158" rx="8" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M78 26V176" stroke="#fff" stroke-width="1.4"/><text x="102" y="65" text-anchor="middle" font-size="14" fill="#9da5a8">eufy</text><text x="102" y="75" text-anchor="middle" font-size="5.5" fill="#9da5a8">SECURITY</text><circle cx="102" cy="137" r="6" fill="#d0d7d7" stroke="#9aa9ae" stroke-width="1.4"/><g class="ef-mag"><rect x="139" y="105" width="31" height="76" rx="5" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M143 109V177" stroke="#fff" stroke-width="1"/></g><path class="ef-closed" d="M133 143h6" stroke-width="2.5" stroke-linecap="round"/><g class="ef-open" fill="none" stroke-width="2.5" stroke-linecap="round"><path d="M136 143h10m5 0h10m5 0h10"/><circle class="ef-wave" cx="156" cy="143" r="9" style="transform-origin:156px 143px"/></g><g class="ef-low" transform="translate(199 170)"><rect x="-10" y="-6" width="18" height="12" rx="2" fill="none" stroke="#e95353" stroke-width="2"/><path d="M9-2h3v4H9M-7-3h3v6h-3z" fill="#e95353"/></g><g class="ef-unknown" transform="translate(200 28)"><circle r="10" fill="#353d43" stroke="#eeb64e" stroke-width="2"/><text text-anchor="middle" y="4" font-size="13" fill="#eeb64e">?</text></g><g class="ef-offline" transform="translate(200 28)"><circle r="10" fill="#353d43" stroke="#ec6664" stroke-width="2"/><path d="M-4-4l8 8m0-8-8 8" stroke="#ec6664" stroke-width="2"/></g></svg>`;
  // E20 has an equal-height magnet, upper circular bypass button and small
  // physical LED. All marks are read-only dashboard indicators; bypass is decorative.
  const EF_E20=`<svg class="ef-entry ef-entry-e20" viewBox="0 0 240 200" role="img" aria-label="eufy Entry Sensor E20 T90E0"><defs><linearGradient id="ef-entry-white"><stop stop-color="#d7dde0"/><stop offset=".2" stop-color="#f8faf9"/><stop offset=".68" stop-color="#f0f2f1"/><stop offset="1" stop-color="#bcc5c9"/></linearGradient></defs><rect class="ef-e20-main" x="58" y="23" width="61" height="158" rx="11" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M64 28V174" stroke="#fff" stroke-width="1.3"/><circle cx="88.5" cy="39" r="4.5" fill="#e5eaeb" stroke="#9aabb2" stroke-width="1.5"/><circle class="ef-e20-bypass" cx="88.5" cy="69" r="12" fill="#f0f3f2" stroke="#aab4b7" stroke-width="1"/><text x="88.5" y="160" text-anchor="middle" font-size="14" fill="#9da5a8">eufy</text><g class="ef-mag"><rect x="124" y="23" width="34" height="158" rx="9" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M129 29V174" stroke="#fff" stroke-width="1"/></g><path class="ef-closed" d="M119 101h5" stroke-width="2.5" stroke-linecap="round"/><g class="ef-open" fill="none" stroke-width="2.5" stroke-linecap="round"><path d="M121 101h10m5 0h10m5 0h10"/><circle class="ef-wave" cx="141" cy="101" r="9" style="transform-origin:141px 101px"/></g><g class="ef-low" transform="translate(205 170)"><rect x="-10" y="-6" width="18" height="12" rx="2" fill="none" stroke="#e95353" stroke-width="2"/><path d="M9-2h3v4H9M-7-3h3v6h-3z" fill="#e95353"/></g><g class="ef-unknown" transform="translate(205 28)"><circle r="10" fill="#353d43" stroke="#eeb64e" stroke-width="2"/><text text-anchor="middle" y="4" font-size="13" fill="#eeb64e">?</text></g><g class="ef-offline" transform="translate(205 28)"><circle r="10" fill="#353d43" stroke="#ec6664" stroke-width="2"/><path d="M-4-4l8 8m0-8-8 8" stroke="#ec6664" stroke-width="2"/></g><g class="ef-tamper-sign" transform="translate(205 65)" role="img"><title>Tamper</title><path d="M0-12L11 8H-11Z" fill="#353d43" stroke="currentColor" stroke-width="2"/><path class="ef-tamper-active" d="M0-5V1m0 3v1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><text class="ef-tamper-unknown" text-anchor="middle" y="5" fill="currentColor" font-size="12">?</text><path class="ef-tamper-unavailable" d="M-4-2l8 8m0-8-8 8" stroke="currentColor" stroke-width="2"/></g></svg>`;
  const EF_E20_CSS=`.ef-tamper-sign,.ef-tamper-active,.ef-tamper-unknown,.ef-tamper-unavailable{opacity:0}.ef-tampered .ef-tamper-sign,.ef-tamper-missing .ef-tamper-sign,.ef-tamper-offline .ef-tamper-sign{opacity:1;color:#eeb64e}.ef-tampered .ef-tamper-sign{color:#ec6664}.ef-tampered .ef-tamper-active,.ef-tamper-missing .ef-tamper-unknown,.ef-tamper-offline .ef-tamper-unavailable{opacity:1}.ef-tamper-offline .ef-tamper-sign{color:#ec6664}.unknown .ef-entry-e20,.unavailable .ef-entry-e20{filter:none}.unknown .ef-e20-main,.unavailable .ef-e20-main{filter:grayscale(.7);opacity:.65}`;
  const EF_ENTRY_CSS = `.ef-mag{transition:transform .6s ease}.open .ef-mag,.left_open .ef-mag{transform:translateX(30px)}.ef-closed,.ef-open,.ef-low,.ef-unknown,.ef-offline{opacity:0}.closed .ef-closed{opacity:.9;stroke:var(--ds-ok)}.open .ef-open,.left_open .ef-open{opacity:1;stroke:var(--ds-c)}.open .ef-wave,.left_open .ef-wave{animation:efContact .9s ease-out infinite}.lowbat .ef-low{opacity:1}.unknown .ef-unknown,.unavailable .ef-offline{opacity:1}.unknown .ef-mag,.unavailable .ef-mag{opacity:.45;transform:translateX(15px)}.unknown .ef-entry,.unavailable .ef-entry{filter:grayscale(.7)}@keyframes efContact{from{transform:scale(1);opacity:.9}to{transform:scale(1.6);opacity:0}}.noanim .ef-entry *, .noanim .ef-entry{animation:none!important;transition:none!important}@media(prefers-reduced-motion:reduce){.ef-entry *,.ef-entry{animation:none!important;transition:none!important}}`;
  const SHELLY_CONTACT = {
  "shelly_door_window_1": ["Shelly Door/Window 1","legacy1","white"],
  "shelly_door_window_2": [
    "Shelly Door/Window 2",
    "legacy",
    "white"
  ],
  "shelly_blu_door_window_white": [
    "Shelly BLU Door/Window White",
    "basic",
    "white"
  ],
  "shelly_blu_door_window_black": [
    "Shelly BLU Door/Window Black",
    "basic",
    "black"
  ],
  "shelly_blu_door_window_brown": [
    "Shelly BLU Door/Window Brown",
    "basic",
    "brown"
  ],
  "shelly_blu_door_window_zb_white": [
    "Shelly BLU Door/Window ZB White",
    "zb",
    "white"
  ],
  "shelly_blu_door_window_zb_black": [
    "Shelly BLU Door/Window ZB Black",
    "zb",
    "black"
  ],
  "shelly_blu_door_window_zb_brown": [
    "Shelly BLU Door/Window ZB Brown",
    "zb",
    "brown"
  ],
  "shelly_blu_door_window_mini_zb_white": [
    "Shelly BLU Door/Window Mini ZB White",
    "mini",
    "white"
  ],
  "shelly_blu_door_window_mini_zb_black": [
    "Shelly BLU Door/Window Mini ZB Black",
    "mini",
    "black"
  ],
  "shelly_blu_door_window_outdoor_zb_ivory": [
    "Shelly BLU Door/Window Outdoor ZB Ivory",
    "outdoor",
    "ivory"
  ],
  "shelly_blu_door_window_outdoor_zb_black": [
    "Shelly BLU Door/Window Outdoor ZB Black",
    "outdoor",
    "black"
  ],
  "shelly_blu_door_window_outdoor_zb_mocha": [
    "Shelly BLU Door/Window Outdoor ZB Mocha",
    "outdoor",
    "mocha"
  ]
};

  const shellyContactArt=(model,view)=>{
    const [name,kind,finish]=SHELLY_CONTACT[model],side=view==='side';
    const colors={white:['#f3f4f5','#b9bec5','#a2a9b2'],black:['#292b30','#15171a','#454950'],brown:['#9c633b','#71401e','#b98657'],ivory:['#e4d9c2','#bdb097','#eee5d3'],mocha:['#c4a17b','#977957','#d6ba98']};
    const [body,edge,ink]=colors[finish],legacy=kind==='legacy'||kind==='legacy1',original=kind==='legacy1',mini=kind==='mini',outdoor=kind==='outdoor';
    const w=original?42:legacy?40:mini?91:outdoor?105:122,h=legacy?151:mini?105:outdoor?148:122,x=legacy?86:47,y=(190-h)/2;
    const magW=original?29:legacy?19:mini?23:outdoor?20:30,magH=original?96:legacy?95:mini?104:outdoor?111:122,mx=x+w+7,my=y+(h-magH)/2;
    const outline=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${outdoor?9:legacy?8:mini?9:5}" fill="${body}" stroke="${edge}"/><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" rx="${outdoor?8:legacy?7:mini?8:4}" fill="none" stroke="#fff2"/>`;
    const texture=finish==='brown'?Array.from({length:14},(_,i)=>`<path d="M${x+5+i*(w-10)/14} ${y+5}q${i%2?4:-3} 35 0 ${h-10}" stroke="${edge}" opacity=".22" fill="none"/>`).join(''):outdoor?Array.from({length:22},(_,i)=>`<path d="M${x+5} ${y+8+i*(h-17)/22}h${w-10}" stroke="${edge}" opacity=".3"/>`).join(''):'';
    return `<svg class="shelly-art" data-view="${side?'side':'front'}" data-finish="${finish}" viewBox="0 0 240 200" role="img" aria-label="${name}"><ellipse cx="120" cy="184" rx="86" ry="7" fill="#0002"/>
     <g transform="${side?'matrix(.86 .045 0 .94 0 4)':'translate(0 0)'}">
      ${side?`<rect x="${x+13}" y="${y-4}" width="${w}" height="${h}" rx="8" fill="${edge}"/>`:''}
      ${outline(x,y,w,h)}${texture}
      ${legacy?`<circle cx="${x+w/2}" cy="${y+(original?h*.25:19)}" r="${original?2.6:2.2}" fill="${original?'#555b64':ink}"/>`:mini?`<circle cx="${x+18}" cy="${y+23}" r="4.5" fill="${edge}"/><circle cx="${x+w-18}" cy="${y+23}" r="4.5" fill="${edge}"/><rect x="${x+7}" y="${y+7}" width="${w-14}" height="${h-14}" rx="15" fill="none" stroke="${ink}" opacity=".4"/>`:outdoor?`<rect x="${x+18}" y="${y+29}" width="${w-36}" height="36" rx="12" fill="${body}" stroke="${edge}"/><circle cx="${x+w/2}" cy="${y+47}" r="9" fill="none" stroke="${edge}"/><path d="M${x+42} ${y+h-8}h21" stroke="${edge}" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="${x+18}" cy="${y+21}" r="5.8" fill="#282b30"/><rect x="${x+w-30}" y="${y+11}" width="14" height="15" rx="2" fill="none" stroke="${ink}"/>`}
      <g class="shelly-mag">${side?`<rect x="${mx+12}" y="${my-4}" width="${magW}" height="${magH}" rx="4" fill="${edge}"/>`:''}${outline(mx,my,magW,magH)}</g>
     </g><path class="shelly-contact-cue" d="M104 188h32" stroke="var(--ds-ok)" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  };
  const sonoffStyle = `
    ha-card.compact:has(svg.sonoff){display:flex;flex-direction:column;padding:6px;box-sizing:border-box}
    ha-card.compact svg.sonoff{flex:1 1 125px;min-height:0;max-height:140px;width:100%;margin:3px auto}
    ha-card.compact:has(svg.sonoff) .head{flex:none;gap:3px}
    ha-card.compact:has(svg.sonoff) .title{font-size:12px;line-height:15px}
    ha-card.compact:has(svg.sonoff) .badge{font-size:10px;padding:1px 5px}
    ha-card.compact:has(svg.sonoff) .tiles{grid-template-columns:repeat(auto-fit,minmax(86px,1fr));margin-top:2px;gap:3px}
    ha-card.compact:has(svg.sonoff) .tile{padding:2px}
    ha-card.compact:has(svg.sonoff) .line{margin-top:1px}

    .sonoff .signal{opacity:0;transition:opacity .32s ease}
    .motion .sonoff .signal,.online .sonoff .signal{opacity:1}
    .sonoff .magnet{transition:transform .32s ease}
    .open .sonoff .magnet,.left_open .sonoff .magnet{transform:translateX(31px)}
    .unknown .sonoff .magnet,.unavailable .sonoff .magnet{visibility:hidden}
    .unknown .sonoff *,.unavailable .sonoff *,.noanim .sonoff *{transition:none}
    @media(prefers-reduced-motion:reduce){.sonoff *{transition:none!important}}
  `;
  const sonoffArt = (label, body) => `<svg class="sonoff" data-view="front" viewBox="0 0 240 200" role="img" aria-label="SONOFF ${label}">
    <defs>
      <linearGradient id="shell"><stop stop-color="#c6c7cb"/><stop offset=".04" stop-color="#e9e9ed"/><stop offset=".22" stop-color="#fcfcfe"/><stop offset=".62" stop-color="#f1f0f4"/><stop offset=".95" stop-color="#d6d6db"/><stop offset="1" stop-color="#babcc2"/></linearGradient>
      <linearGradient id="lip" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset=".15" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-opacity="0"/><stop offset="1" stop-color="#424054" stop-opacity=".22"/></linearGradient>
      <radialGradient id="shade"><stop stop-color="#182231" stop-opacity=".31"/><stop offset="1" stop-color="#182231" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="120" cy="178" rx="82" ry="9" fill="url(#shade)"/>${body}</svg>`;
  const contacts = {sonoff_snzb_04p:'SNZB-04P', sonoff_snzb_04pr2:'SNZB-04PR2', sonoff_snzt_04p:'SNZT-04P', sonoff_dw2_wi_fi:'DW2-Wi-Fi'};
  function contactFace(id) {
    const slim = id === 'SNZB-04PR2' || id === 'SNZT-04P';
    const block = (x,y,w,h,r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#shell)" stroke="#bbbcc4" stroke-width=".65"/><rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" rx="${r}" fill="url(#lip)"/>`;
    if (id === 'DW2-Wi-Fi') {
      return sonoffArt(id, block(48,17,71,161,6) + `
        <path d="M53 21v151m61-151v151" stroke="#fff" opacity=".56"/>
        <path d="M110 96h5" stroke="#bfc0c5"/>
        <circle cx="83.5" cy="145" r="1.8" fill="#bbbcc0"/><circle cx="83.5" cy="145" r="1" fill="#494a4f"/>
        <g class="magnet">${block(127,50,34,95,5)}
          <path d="M131 54v87m26-87v87" stroke="#fff" opacity=".5"/>
          <path d="M130 96h4" stroke="#bfc0c5"/>
        </g>`);
    }
    return sonoffArt(id, slim
      ? block(74,18,47,159,4) + `<path d="M75 27h45m-45 142h45" stroke="#cfcfd4"/><text x="97" y="142" font-size="6" fill="#bbbcc3" text-anchor="middle">SONOFF</text><g class="magnet">${block(132,18,23,51,3)}<path d="M133 23h21m-21 41h21" stroke="#c9c9cd"/></g>`
      : block(44,26,93,151,9) + `<path d="M49 30h83M49 173h83" stroke="#fff"/><path d="M114 100h7" stroke="#b5b6bb" stroke-linecap="round"/><g class="magnet">${block(147,62,34,79,4)}<path d="M150 100h6" stroke="#cbccd1"/></g>`);
  }
  function observation(c,id,state) {
    if (!contacts[c.model] || !state) return state;
    if (!/^binary_sensor[.][a-z0-9_]+$/.test(id)) return null;
    return ['unknown','unavailable','on','off'].includes(state.state) ? state : {...state, state:'unknown'};
  }
  // Storefront pack codes from the prototype share one model option.
  const packIds = {
    sonoff_6920075740646: 'sonoff_snzb_04p',
    sonoff_6920075743654: 'sonoff_snzb_04p',
    sonoff_6979033600140: 'sonoff_snzb_04pr2',
    sonoff_6979033600225: 'sonoff_snzb_04pr2',
    sonoff_6979033601260: 'sonoff_snzt_04p',
    sonoff_6920075775891: 'sonoff_dw2_wi_fi'
  };
  const normalizeModel = c => c && Object.prototype.hasOwnProperty.call(packIds, c.model)
    ? { ...c, model: packIds[c.model] } : c;

  const isSS=m=>SS.has(m,'entry'),isHue=m=>HD.has(m,'contact'),isAbode=m=>ABODE.opts('door').some(x=>x.value===m);
  const aqContacts={
    aqara_mccgq11lm_white:{label:'Aqara MCCGQ11LM',platform:'mqtt'},
    aqara_p2_white:{label:'Aqara P2',platform:'matter'}
  };
  const tapoContact={label:'Tapo T110',platform:'tplink'};
  const manualContact=m=>m==='tapo_t110_white'?tapoContact:Object.hasOwn(aqContacts,m)?aqContacts[m]:null;
  const contactVisibility=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
    for(const e of entries)e.target.toggleAttribute('contact-offscreen',!e.isIntersecting);
  });
  const contactFront=m=>{
    const p2=m.platform==='matter';
    return `<svg class="aq-contact" viewBox="0 0 240 190" role="img" aria-label="${m.label}" data-view="front">
      <defs>
        <linearGradient id="aq-shell"><stop stop-color="#c4c8cc"/><stop offset=".18" stop-color="#f4f5f6"/><stop offset=".5" stop-color="#fff"/><stop offset=".82" stop-color="#f5f5f6"/><stop offset="1" stop-color="#c5c8cc"/></linearGradient>
        <linearGradient id="aq-cap" x2="0" y2="1"><stop stop-color="#90949b" stop-opacity=".35"/><stop offset=".18" stop-color="#fff" stop-opacity=".05"/><stop offset=".85" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#90949b" stop-opacity=".3"/></linearGradient>
      </defs>
      <g fill="url(#aq-shell)" stroke="#b5b8bd" stroke-width=".8">
      ${m===tapoContact?`
        <g class="t110-shell">
          <path d="M70 17Q85 11 101 11V161Q85 161 70 155Z"/>
          <path d="M106 11Q140 10 170 17V155Q139 162 106 161Z"/>
          <path d="M70 17Q120 4 170 17V155Q120 168 70 155Z" fill="url(#aq-cap)" stroke="none"/>
          <path d="M101 30l-3 3v106l3 3m5 -112l3 3v106l-3 3" fill="none" stroke="#c7cacf"/>
          <text transform="translate(134 86) rotate(90)" text-anchor="middle" fill="#999ea4" stroke="none" font-size="18">tapo</text>
          <circle cx="138" cy="132" r="1.2" fill="#70747a" stroke="none"/>
        </g>`:p2?`
        <rect x="76" y="10" width="44" height="154" rx="22"/>
        <rect x="76" y="10" width="44" height="154" rx="22" fill="url(#aq-cap)"/>
        <rect x="149" y="81" width="23" height="72" rx="11.5"/>
        <rect x="149" y="81" width="23" height="72" rx="11.5" fill="url(#aq-cap)"/>
        <circle cx="89" cy="137" r="9.5" fill="#f5f5f5"/><circle cx="89" cy="118" r="1" fill="#aaa"/>`:`
        <rect x="55" y="20" width="77" height="144" rx="20"/>
        <rect x="58" y="21" width="71" height="140" rx="18" fill="#fafafb"/>
        <rect x="153" y="47" width="38" height="90" rx="13"/>
        <rect x="155" y="48" width="34" height="86" rx="11" fill="#fafafb"/>
        <circle cx="94" cy="121" r="1.15" fill="#aaa"/>
        <path d="M129 92h3m21 0h2" stroke="#999"/>`}
      </g>
      <path class="aq-report" d="M96 178h48" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  };
  const contactCss=`
    :host([contact-offscreen]) .aq-report{animation-play-state:paused!important}
    .unknown .aq-report,.unavailable .aq-report{display:none}
    .open .aq-report{stroke-dasharray:18 12}
    @keyframes aq-report-pulse{50%{opacity:.35}}
    @media(prefers-reduced-motion:no-preference){.open:not(.noanim) .aq-report{animation:aq-report-pulse 2.4s ease-in-out infinite}}
  `;
  const namedContact=c=>!!manualContact(c.model)||efEntry(c.model)||Object.hasOwn(SHELLY_CONTACT,c.model)||!!waveDoor(c)||Object.hasOwn(contacts,c.model)||isSS(c.model)||isHue(c.model)||isAbode(c.model);
  const nativeOptions=()=>[
    ...Object.entries(aqContacts).map(([value,m])=>({value,label:m.label+" · White"})),
    {value:EUFY_ENTRY,label:'eufy Entry Sensor T8900 (white)'},{value:EUFY_ENTRY_E20,label:'eufy Entry Sensor E20 T90E0 (white)'},
    ...Object.entries(SHELLY_CONTACT).map(([value,p])=>({value,label:p[0]})),
    ...Object.entries(WAVE_DOOR).map(([value,p])=>({value,label:'Shelly '+p.label})),
    ...Object.entries(contacts).map(([value,label])=>({value,label:'SONOFF '+label})),...SS.options('entry'),...HD.options('contact'),...ABODE.opts('door'),
    {value:'tapo_t110_white',label:'Tapo T110 · White'}
  ];
  const contactConfig=input=>{
    const c=normalizeModel(input);
    if(!namedContact(c))return ABODE.m(c)?{...c,model:'front_door'}:c;
    if(isAbode(c.model)){const out=ABODE.config(c);if(selectedDevices(c).length>1)out.entity=false;return out;}
    const out=Object.fromEntries(Object.entries(c).filter(([k])=>['type','model','name','device','entity','entity_battery','entity_tamper','entity_illuminance','entity_tilt','view','compact','language','locale','animations','illustration_size','transparent','tile_background','tile_order','labels','show_status','show_battery','show_since','open_alert_minutes','battery_low'].includes(k)));
    if(manualContact(c.model)){
      for(const k of ['layout','grid_options','title_layout'])if(Object.hasOwn(c,k))out[k]=c[k];
      delete out.entity_battery;
      out.show_battery=false;
      out.open_alert_minutes=0;
    }
    if(!waveDoor(c)){delete out.entity_illuminance;delete out.entity_tilt;}if(c.model!==EUFY_ENTRY_E20)delete out.entity_tamper;return out;
  };
  const selectedDevices=c=>Array.isArray(c.device)?c.device:c.device?[c.device]:[];
  const nativeRead=(self,id,domain)=>{
    if(typeof id!=='string'||!domain.some(d=>id.startsWith(d+'.')))return null;
    const c=self._c,ids=selectedDevices(c),entry=self._hass?.entities?.[id];
    if(ids.length>1||entry&&ids.length===1&&entry.device_id!==ids[0])return null;
    const profile=manualContact(c.model);
    if(profile){
      const s=self._st(id);
      if(profile===tapoContact&&(typeof s?.state!=="string"||s?.restored||s?.attributes?.restored||s?.assumed_state||s?.attributes?.unit_of_measurement||
        (entry?.translation_key&&entry.translation_key!=='is_open')||
        (ids.length&&!entry)||(entry?.device_id&&self._hass?.devices?.[entry.device_id]?.model&&
          !/^T110(?:\s*\(EU\))?$/i.test(self._hass.devices[entry.device_id].model))))return null;
      if(!/^binary_sensor\.[a-z0-9_]+$/.test(id)||s?.entity_id!==id||s.attributes?.assumed_state||
        s.attributes?.device_class!=='door'||(entry?.platform&&entry.platform!==profile.platform))return null;
    }
    if(entry&&isSS(c.model)&&entry.platform&&entry.platform!=='simplisafe')return null;
    if(entry&&isHue(c.model)&&entry.platform&&entry.platform!=='hue')return null;
    return self._st(id);
  };
  const validNativeContact=(c,s)=>{
    if(!s)return false;
    if(isSS(c.model))return !!SS.binary(s,'door');
    if(isHue(c.model))return !!HD.binary(s,'door','window','opening','garage_door');
    const dc=s.attributes?.device_class;
    if(dc&&!['door','window','opening','garage_door'].includes(dc))return false;
    return /^(on|off)$/.test(String(s.state))||(efEntry(c.model)&&/^(open|opened|closed|true|false)$/i.test(String(s.state)));
  };
  const strictBattery=(c,s,id)=>{
    if(!s)return {bat:NaN,bin:false,low:false};
    if(isSS(c.model))s=SS.battery(s);
    else if(isHue(c.model))s=HD.battery(s);
    if(!s)return {bat:NaN,bin:false,low:false};
    const dc=s.attributes?.device_class,raw=String(s.state??'').trim();
    if(dc&&dc!=='battery')return {bat:NaN,bin:false,low:false};
    if(/^binary_sensor\./.test(id)&&/^(on|off|true|false|low|normal)$/i.test(raw))return {bat:NaN,bin:true,low:/^(on|true|low)$/i.test(raw)};
    const v=/^\d+(?:[.,]\d+)?$/.test(raw)?Number(raw.replace(',','.')):NaN,bat=/^sensor\./.test(id)&&s.attributes?.unit_of_measurement==='%'&&v>=0&&v<=100?v:NaN;
    return {bat,bin:false,low:Number.isFinite(bat)&&bat<Number(c.battery_low)};
  };
  const TILES = [['battery', 'mdi:battery', 'show_battery'], ['since', 'mdi:clock-outline', 'show_since']];

  class ApplianceDoorSensorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c={}) {
      if (manualContact(c.model)) return {};
      if (isAbode(c.model)) return ABODE.rules(c);
      if (namedContact(c)) return selectedDevices(c).length>1?{}:{entity:'binary_sensor@door+one;binary_sensor@window+one;binary_sensor@opening+one;binary_sensor@garage_door+one',entity_battery:'binary_sensor@battery+one;sensor@battery+one'};
      return {
        _: 'battery', entity: 'binary_sensor@door;binary_sensor@window;binary_sensor@garage_door;binary_sensor@opening;binary_sensor:contact',
      };
    }
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const door = ids.find((i) => i.startsWith('binary_sensor.') && ['door', 'opening', 'window', 'garage_door'].includes(dc(i))) || '';
      const dev = door.split('.')[1]?.replace(/_(door|contact|opening|window)$/, '') || '\u0000';
      return { entity: door, entity_battery: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'battery' && i.includes(dev)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object' || (!c.entity && !(c.device && c.device.length))) throw new Error('entity is required');
      this._c = contactConfig({ model: 'front_door', open_alert_minutes: 5, battery_low: 20, show_status: true, show_battery: true, show_since: true, ...c });
      this._watchContact();
      this._built = false;
      if (this._hass) this._render();
    }
    // modèle courant : pose les dimensions de l'ouverture avant tout dessin (G est partagé par toutes les cartes de la page)
    // capteurs d'ouverture : le principal (entity), puis les supplémentaires (entities : « binary_sensor.x » ou { entity, name }), sans doublon
    _sensors() {
      const side = (v) => (/^(left|right)$/.test(v) ? v : '');
      const c = this._c, out = [{ id: c.entity, name: '', side: side(c.side) }], seen = new Set([c.entity]);
      if(namedContact(c))return out;
      (Array.isArray(c.entities) ? c.entities : []).forEach((x) => {
        const id = typeof x === 'string' ? x : x && x.entity;
        if (id && typeof id === 'string' && !seen.has(id)) { seen.add(id); out.push({ id, name: (x && x.name) || '', side: side(x && x.side) }); }
      });
      return out;
    }
    // vantaux surveillés d'un modèle à deux vantaux : le capteur principal sans côté compte pour le droit dès qu'un autre a un côté
    _sided(sensors) { const M = MODELS[this._c.model] || {}; return !!(M.slide || M.double) && sensors.some((x) => x.side); }
    _sideOf(x, i) { return x.side || (i ? '' : 'right'); }
    _watched() { const l = this._sensors(), s = this._sided(l), has = (d) => l.some((x, i) => this._sideOf(x, i) === d); return { left: s && has('left'), right: !s || has('right') }; }
    _use() { const M = MODELS[this._c.model] || MODELS.front_door; const p = (M.pitch || 0) * Math.PI / 180; G.ow = M.ow; G.oh = M.oh; G.cp = Math.cos(p); G.sp = Math.sin(p); const v = (M.view || TH) * Math.PI / 180; G.ct = Math.cos(v); G.st = Math.sin(v); return M; }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch || namedContact(this._c||{})) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    // animation coupée en cours : on oublie la cible pour que le prochain rendu reprenne le mouvement depuis l'angle atteint
    connectedCallback() { this._watchContact(); }
    _watchContact() {
      if(this.isConnected&&manualContact(this._c?.model))contactVisibility?.observe(this);
      else { contactVisibility?.unobserve(this);this.removeAttribute('contact-offscreen'); }
    }
    disconnectedCallback() { contactVisibility?.unobserve(this); cancelAnimationFrame(this._raf); this._raf = null; this._tgt = null; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dur(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 60 ? [sec, 'second'] : sec < 3600 ? [sec / 60, 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return new Intl.NumberFormat(window.applianceLocale(this._c, this._hass, true), { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 0 }).format(Math.floor(n)); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }

    _title() { const m = this._c.model; return this._c.name || manualContact(m)?.label || (Object.hasOwn(SHELLY_CONTACT,m)?SHELLY_CONTACT[m][0]:waveDoor(this._c)?'Shelly '+waveDoor(this._c).label:Object.hasOwn(contacts,m)?'SONOFF '+contacts[m]:isSS(m)?SS.name(m):isHue(m)?HD.name(m):m === EUFY_ENTRY ? 'eufy Entry Sensor T8900' : m===EUFY_ENTRY_E20 ? 'eufy Entry Sensor E20 T90E0' : USP.has(m) ? USP.title(m) : this._t((MODELS[m] || MODELS.front_door).nameKey)); }

    _build() {
      const M = this._use(), root = this.shadowRoot || this.attachShadow({ mode: 'open' }), ring = RINGS[this._c.model], eufy = efEntry(this._c.model), e20=this._c.model===EUFY_ENTRY_E20,wd=waveDoor(this._c);
      root.innerHTML = `<style>${CSS}${manualContact(this._c.model)?contactCss:""}${ring ? RING_CSS : ''}${eufy ? EF_ENTRY_CSS : ''}${e20?EF_E20_CSS:''}${wd?WAVE_DOOR_CSS:''}${Object.hasOwn(contacts,this._c.model)?sonoffStyle:''}${isSS(this._c.model)?SS.css:''}${isHue(this._c.model)?HD.css:''}</style><ha-card>
        <div class="head"><div class="title" id="dstitle"></div><div class="badge" id="dsbadge"></div></div>
        ${manualContact(this._c.model)?contactFront(manualContact(this._c.model)):eufy ? (e20?EF_E20:EF_ENTRY) : Object.hasOwn(SHELLY_CONTACT,this._c.model)?shellyContactArt(this._c.model,this._c.view):wd?waveDoorArt(wd,this._title()):Object.hasOwn(contacts,this._c.model)?contactFace(contacts[this._c.model]):isSS(this._c.model)?SS.svg(this._c.model):isHue(this._c.model)?HD.svg(this._c.model):USP.has(this._c.model) ? USP.svg(this._title()) : ring ? RK.svg(this._c.name || this._t('name'), ring, this._c.finish) : `<svg viewBox="0 0 240 200" role="img" aria-label="${(this._c.name || this._t(M.nameKey)).replace(/"/g, '')}">${defs(M)}
          <ellipse class="halo" cx="120" cy="96" rx="116" ry="100"/>${M.floor ? '<ellipse cx="120" cy="184" rx="86" ry="6" fill="#000" fill-opacity=".28"/>' : ''}
          ${M.roof ? `<g>${roofTiles(M)}</g>` : ''}<g id="dsscene"></g><g>${frame(M, this._watched())}</g>${M.roof ? '<g id="dsfront" clip-path="url(#dsfclip)" opacity=".999"></g>' : ''}${RAIN_MODELS.includes(this._c.model) ? `<g class="rain" id="dsrain">${RAIN}</g>` : ''}</svg>`}
        <div class="chips" id="dschips"></div>${wd?'<div class="wave-door-extra"><span id="wdlux"></span><span id="wdtilt"></span></div>':''}
        <div class="alert" id="dsalert"><ha-icon icon="mdi:clock-alert-outline"></ha-icon><span></span></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      if(namedContact(this._c))root.querySelector('svg').addEventListener('click',()=>this._more(this._c.entity));else window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ battery: this._c.entity_battery, since: this._sinceId || this._c.entity }[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._scene = root.getElementById('dsscene'); this._built = true; this._a = null; this._tgt = null;
    }

    // anime le battant vers l'angle cible (0 fermé → 1 ouvert) ; sans animation il saute directement.
    // tb : cible du vantail gauche d'une porte coulissante, both : ce vantail est surveillé ; tt : battant basculé (0 ou 1)
    _swing(target, tb = 0, both = false, tt = 0) {
      if (!this._scene) return; // Ring: moved by the CSS
      // même cible (atteinte ou en cours d'animation) : rien à refaire, la scène n'est pas reconstruite à chaque rendu
      const key = `${target}|${tb}|${both}|${tt}`;
      if (this._tgt === key && this._a != null) return;
      this._tgt = key;
      const draw = () => { const M = this._use(), f = this._root.getElementById('dsfront'); this._scene.innerHTML = scene(this._a, M, this._b, M.double ? this._watched() : both, this._tip); if (f) f.innerHTML = roofSash(this._a, M); };
      cancelAnimationFrame(this._raf);
      if (this._a == null || this._c.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches) { this._a = target; this._b = tb; this._tip = tt; draw(); return; }
      const from = this._a, fb = this._b || 0, ft = this._tip || 0, t0 = performance.now(), dur = 900, ease = (x) => (x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), a = from + (target - from) * ease(k), b = fb + (tb - fb) * ease(k), t = ft + (tt - ft) * ease(k);
        if (a !== this._a || b !== this._b || t !== this._tip || k === 1) { this._a = a; this._b = b; this._tip = t; draw(); } // angle inchangé : pas de redessin
        if (k < 1) this._raf = requestAnimationFrame(step); else this._raf = null;
      };
      this._raf = requestAnimationFrame(step);
    }

    // entity_tilt (#1249) : angle en degrés (au-dessus de tilt_threshold, 2 par défaut, signe ignoré), binary_sensor ou état texte ; mêmes règles que la carte window
    _tilted() {
      const c = this._c, s = TILT_MODELS.includes(c.model) ? this._st(c.entity_tilt) : null;
      if (!this._ok(s)) return false;
      if (/^(tilted|tilt|gekippt|on|true)$/i.test(s.state)) return true;
      const n = window.applianceNum(s), th = c.tilt_threshold == null || c.tilt_threshold === '' ? NaN : Number(c.tilt_threshold);
      return !isNaN(n) && Math.abs(n) > (th >= 0 ? th : 2);
    }

    _render() {
      if(isAbode(this._c.model))return ABODE.render(this,k=>this._t(k));
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card,native=namedContact(c),wd=waveDoor(c),sensors=this._sensors().map(x=>({...x,st:native?nativeRead(this,x.id,['binary_sensor']):this._st(x.id)})),e20=c.model===EUFY_ENTRY_E20;
      const validContact=x=>native?validNativeContact(c,x.st):this._ok(x.st);
      const openOf = (x) => validContact(x) && /^(on|open|opened|true)$/.test(String(x.st.state).toLowerCase());
      const aliveL = sensors.filter(validContact), openL = sensors.filter(openOf);
      const alive = aliveL.length > 0, isOpen = openL.length > 0;
      // ouverte dès qu'un capteur l'est : la durée est celle du capteur ouvert depuis le plus longtemps ; fermée : celle du dernier changement
      const when = (x) => Date.parse(x.st && x.st.last_changed) || 0;
      const pick = isOpen ? openL.reduce((a, x) => (when(x) < when(a) ? x : a)) : (aliveL.length ? aliveL.reduce((a, x) => (when(x) > when(a) ? x : a)) : sensors[0]);
      const s = pick.st, raw = alive ? '' : String((sensors[0].st && sensors[0].st.state) || 'unavailable').toLowerCase();
      this._sinceId = pick.id;
      const mins = isOpen&&(!native||when(pick)>0) ? (Date.now() - when(pick)) / 60000 : 0;
      const left = isOpen && Number(c.open_alert_minutes) > 0 && mins >= Number(c.open_alert_minutes);
      const st = !alive ? (raw === 'unknown' || (efEntry(c.model)||Object.hasOwn(contacts,c.model))&&raw!=='unavailable' ? 'unknown' : 'unavailable') : left ? 'left_open' : isOpen ? 'open' : 'closed';
      // basculée : le contact doit être ouvert (celui du vantail droit quand chaque vantail a le sien) ; les alertes de durée et de pluie restent
      const sided = this._sided(sensors), sideOf = this._sideOf, leaf = (d) => sensors.some((x, i) => sideOf(x, i) === d && openOf(x));
      const tip = this._tilted() && (sided ? leaf('right') : isOpen), tilted = tip && !(sided && leaf('left'));
      // batterie : % (sensor) ou binary_sensor « pile faible »
      const bS=native?nativeRead(this,c.entity_battery,['sensor','binary_sensor']):this._st(c.entity_battery);
      const B=native?strictBattery(c,bS,c.entity_battery):null,bin=native?B.bin:!!bS&&/^binary_sensor\./.test(c.entity_battery),checkedBat=native?B.bat:!bin&&this._ok(bS)?parseFloat(String(bS.state).replace(',','.')):NaN,binKnown=native?B.bin:bin&&this._ok(bS);
      const low=native?B.low:bin?this._ok(bS)&&/^(on|true|low)$/i.test(bS.state):isFinite(checkedBat)&&checkedBat<Number(c.battery_low);
      // pluie : binary_sensor, capteur (> 0) ou météo ; fenêtre ouverte sous la pluie : alerte sans attendre
      const rS = RAIN_MODELS.includes(c.model) ? this._st(c.entity_rain) : null, rv = rS ? String(rS.state).toLowerCase() : '';
      const rain = !!rS && (/^(on|true|wet)$/.test(rv) || /rain|pour|hail/.test(rv) || parseFloat(rv) > 0), wet = rain && isOpen;
      const ts=e20?nativeRead(this,c.entity_tamper,['binary_sensor']):null,tamper=ts&&(!ts.attributes?.device_class||ts.attributes.device_class==='tamper')?ts:null;
      const tamperClass=e20&&c.entity_tamper?(tamper?.state==='on'?' ef-tampered':!tamper||tamper.state==='unavailable'?' ef-tamper-offline':tamper.state!=='off'?' ef-tamper-missing':''):'';
      if(e20){const title=r.querySelector('.ef-tamper-sign title');if(title)title.textContent=window.applianceEditorLabel(RK.label('entity_tamper'),this._hass);}
      card.className = `${st}${tilted ? ' tilted' : ''}${tamperClass}${native?' native-contact':''}${(manualContact(c.model)||Object.hasOwn(SHELLY_CONTACT,c.model)||wd)&&c.compact?' shelly-compact':''}${Object.hasOwn(contacts,c.model)&&c.compact?' compact':''}${rain ? ' raining' : ''}${wet ? ' rain_open' : ''}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      if(wd){const lux=waveDoorMeasure(nativeRead(this,c.entity_illuminance,['sensor']),'illuminance',['lx'],0,1000000),tilt=waveDoorMeasure(nativeRead(this,c.entity_tilt,['sensor']),'angle',['°'],0,180);r.getElementById('wdlux').textContent=Number.isFinite(lux)?Math.round(lux)+' lx':'';r.getElementById('wdtilt').textContent=Number.isFinite(tilt)?Math.round(tilt)+'°':'';}
      r.getElementById('dstitle').textContent = this._title();
      const badge = r.getElementById('dsbadge'); badge.textContent = this._t(tilted ? 'tilted' : st==='unknown'&&(manualContact(c.model)||Object.hasOwn(contacts,c.model))?'reported_unknown':st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('dsalert'); al.classList.toggle('on', left || wet); al.classList.toggle('off', !(Number(c.open_alert_minutes) > 0) && !rS); // hauteur réservée : la tuile ne change plus de taille à l'alerte
      al.querySelector('ha-icon').setAttribute('icon', wet ? 'mdi:weather-pouring' : 'mdi:clock-alert-outline');
      al.querySelector('span').textContent = wet ? this._t('rain_open') : left ? this._t('open_for').replace('{time}', this._dur(s)) : '';
      // porte coulissante avec côtés : chaque capteur fait glisser son vantail (le principal sans côté : le droit) ; les capteurs sans côté ne bougent rien.
      // sans aucun côté : le vantail droit s'ouvre dès qu'un capteur est ouvert
      // fenêtre à deux vantaux : pareil, mais sans aucun côté les deux s'ouvrent ensemble
      const double = !!(MODELS[c.model] || {}).double;
      r.querySelectorAll('.led').forEach((el) => el.classList.toggle('shut', sided && double && isOpen && !leaf(el.dataset.leaf))); // voyant vert sur le vantail resté fermé
      if (native) { /* Native CSS follows the mapped contact. */ }
      else if (USP.has(c.model)) USP.draw(this, [...sensors.map((x) => [x.id, 'contact']), [c.entity_battery, 'battery'], ...(Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id])]);
      else if (sided) this._swing(leaf('right') && !tip ? 1 : 0, leaf('left') ? 1 : 0, sensors.some((x, i) => sideOf(x, i) === 'left'), tip ? 1 : 0);
      else this._swing(isOpen && !tip ? 1 : 0, double && isOpen && !tip ? 1 : 0, false, tip ? 1 : 0);
      if (RINGS[c.model]) window.applianceMarks(r.querySelector('.marks'), this._hass, [['link', c.entity], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['bypass', c.entity_bypass], ['tone', c.entity_chirp], ['comm', c.entity_info]]);
      // pastilles : une par capteur dès qu'il y en a plusieurs
      const chips = r.getElementById('dschips'), many = sensors.length > 1;
      const key = many ? sensors.map((x) => `${x.id}|${openOf(x) ? 1 : this._ok(x.st) ? 0 : 2}|${x.name || (x.st && x.st.attributes && x.st.attributes.friendly_name) || x.id}`).join(';') : '';
      if (chips.dataset.k !== key) {
        chips.dataset.k = key;
        chips.replaceChildren(...(many ? sensors.map((x) => {
          const el = document.createElement('div'), nm = x.name || (x.st && x.st.attributes && x.st.attributes.friendly_name) || x.id;
          el.className = `chip${openOf(x) ? ' open' : this._ok(x.st) ? '' : ' na'}`; el.title = nm;
          el.appendChild(document.createElement('i')); const sp = document.createElement('span'); sp.textContent = nm; el.appendChild(sp);
          el.addEventListener('click', () => this._more(x.id)); return el;
        }) : []));
      }

      const V = {
        battery: [c.entity_battery, isFinite(checkedBat) ? String(Math.round(checkedBat)) : (native ? binKnown : this._ok(bS)) ? this._t(low ? 'low' : 'ok') : '--', isFinite(checkedBat) ? '%' : '', low ? 'bad' : ''],
        since: [native && !alive ? '' : pick.id, this._dur(s), '', ''],
      };
      r.querySelector('.tile[data-k="battery"] ha-icon').setAttribute('icon', low ? 'mdi:battery-alert' : 'mdi:battery');
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false); el.classList.toggle('bad', cls === 'bad');
        el.querySelector('.lbl').textContent = k === 'since' ? this._l(isOpen ? 'open_since' : 'closed_since') : this._l(k);
        const small = document.createElement('small'); small.textContent = unit; el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceDoorSensorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceDoorSensorCardEditor extends HTMLElement {
    setConfig(c) { this._c = contactConfig(c); this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    // capteurs supplémentaires, toujours sous la forme { entity, … }
    _extra() { return (Array.isArray(this._c.entities) ? this._c.entities : []).map((x) => (typeof x === 'string' ? { entity: x } : x)).filter((x) => x && x.entity); }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          // les champs « vantail » (side:<entité>) et la liste d'ids redeviennent entities : « binary_sensor.x » ou { entity, name, side }
          const v = { ...e.detail.value }, old = new Map(this._extra().map((x) => [x.entity, x])), sides = {};
          Object.keys(v).filter((k) => k.startsWith('side:')).forEach((k) => { sides[k.slice(5)] = v[k]; delete v[k]; });
          if (Array.isArray(v.entities)) v.entities = v.entities.map((id) => {
            const o = { ...old.get(id), entity: id };
            if (id in sides) { if (sides[id]) o.side = sides[id]; else delete o.side; }
            return Object.keys(o).length > 1 ? o : id;
          });
          if (!v.side) delete v.side;
          const previous=this._c.model;this._c=contactConfig(v);if(previous!==this._c.model)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      const extra = this._extra(), double = !!(MODELS[this._c.model] || {}).double, slide = double || this._c.model === 'sliding_door';
      const leafSel = { select: { mode: 'dropdown', options: [{ value: 'left', label: tr.leaf_left }, { value: 'right', label: tr.leaf_right }] } };
      this._form.data = { ...this._c, ...(this._c.entities ? { entities: extra.map((x) => x.entity) } : {}), ...(slide ? Object.fromEntries(extra.map((x) => [`side:${x.entity}`, x.side])) : {}) };
      this._form.schema = [
        ...(manualContact(this._c.model)?[]:[{ name: 'device', selector: { device: { multiple: !namedContact(this._c) } } }]),
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'front_door', label: tr.model_front_door }, { value: 'service_door', label: tr.model_service_door }, { value: 'interior_door', label: tr.model_interior_door }, { value: 'wooden_door', label: tr.model_wooden_door }, { value: 'sliding_door', label: tr.model_sliding_door }, { value: 'window', label: tr.model_window }, { value: 'double_window', label: tr.model_double_window }, { value: 'wooden_double_window', label: tr.model_wooden_double_window }, { value: 'roof_window', label: tr.model_roof_window }, ...USP.options('unifi_entry', 'unifi_entry_recessed', 'unifi_sense'), ...RK.models(RINGS), ...nativeOptions()] } } },
        ...(namedContact(this._c)?[
          ...(Object.hasOwn(SHELLY_CONTACT,this._c.model)?[{name:'view',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:tr['v_'+value]}))}}}]:[]),
          ...(manualContact(this._c.model)||Object.hasOwn(SHELLY_CONTACT,this._c.model)||waveDoor(this._c)||Object.hasOwn(contacts,this._c.model)?[{name:'compact',selector:{boolean:{}}}]:[]),
          {name:'entity',required:true,selector:{entity:{domain:'binary_sensor'}}},
          ...(!manualContact(this._c.model)&&!isAbode(this._c.model)?[{name:'entity_battery',selector:{entity:{domain:['sensor','binary_sensor']}}},{name:'battery_low',selector:{number:{min:1,max:100,step:1,mode:'box',unit_of_measurement:'%'}}},{name:'open_alert_minutes',selector:{number:{min:0,max:1440,step:1,mode:'box',unit_of_measurement:'min'}}}]:[]),
          ...(this._c.model===EUFY_ENTRY_E20?RK.fields('tamper'):[]),
          ...(waveDoor(this._c)?[{name:'entity_illuminance',selector:{entity:{domain:'sensor',device_class:'illuminance'}}},{name:'entity_tilt',selector:{entity:{domain:'sensor'}}}]:[]),
          {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},{name:'transparent',selector:{boolean:{}}},window.applianceLanguageField(T),
          {type:'grid',name:'',schema:[bool('show_status'),...(manualContact(this._c.model)?[]:[bool('show_battery')]),bool('show_since'),bool('animations')]},
        ]:[
        ...RK.finish(RINGS, this._c),
        { name: 'entity', required: true, selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entities', selector: { entity: { domain: 'binary_sensor', multiple: true } } },
        // porte coulissante à plusieurs capteurs, fenêtre à deux vantaux : le vantail que surveille chacun
        ...(slide && (extra.length || double) ? [{ name: 'side', selector: leafSel }, ...extra.map((x) => ({ name: `side:${x.entity}`, selector: leafSel }))] : []),
        { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ...(RINGS[this._c.model] ? RK.fields('tamper bypass chirp info') : this._c.model===EUFY_ENTRY_E20?RK.fields('tamper'):[]),
        { name: 'open_alert_minutes', default: 5, selector: { number: { min: 0, max: 1440, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
        ...(RAIN_MODELS.includes(this._c.model) ? [{ name: 'entity_rain', selector: { entity: { domain: ['binary_sensor', 'sensor', 'weather', 'input_boolean'] } } }] : []),
        ...(TILT_MODELS.includes(this._c.model) ? [{ name: 'entity_tilt', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
          ...(this._c.entity_tilt ? [{ name: 'tilt_threshold', selector: { number: { min: 0, max: 90, step: .5, mode: 'box', unit_of_measurement: '°' } } }] : [])] : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_battery'), bool('show_since'), bool('animations')] },
        ]),
      ];
      const nm = (id) => { const s = this._hass && this._hass.states && this._hass.states[id]; return (s && s.attributes && s.attributes.friendly_name) || id || ''; };
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name==='view'?tr.view:(s.name === 'side' ? `${tr.leaf} – ${nm(this._c.entity)}` : s.name.startsWith('side:') ? `${tr.leaf} – ${nm(s.name.slice(5))}` : null) || window.applianceEditorLabel(s.name === 'model' ? 'door_model' : s.name === 'entities' ? 'door_entities' : RK.label(s.name), this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceDoorSensorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur d\'ouverture animé (porte d\'entrée, porte de service, fenêtre ou fenêtre de toit) : fermée, ouverte, restée ouverte, batterie.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-sensor.md',
  });
})();
