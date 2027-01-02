/* Carte « Thermomètre barbecue / sonde de cuisson » — custom:appliance-bbq-thermometer-card
 * Sondes de température filaires (type Weber iGrill, Inkbird, MEATER…) : un boîtier avec une ou plusieurs sondes, une LED d'état par sonde
 * qui change de couleur selon la température (bleu = cuisson, orange = presque, vert = prêt, rouge = trop cuit),
 * température actuelle et cible par sonde, température ambiante du gril, temps restant, batterie et signal Bluetooth,
 * historique de la première sonde (option show_graph).
 */
(() => {
  const TAG = 'appliance-bbq-thermometer-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"unknown":"Unknown","name":"BBQ meat thermometer","unavailable":"Unavailable","off":"No probe","measure":"Measuring","cooking":"Cooking","almost":"Almost ready","ready":"Ready","over":"Overcooked","probe":"Probe","target":"Target","ambient":"Grill","time":"Time left","battery":"Battery","signal":"Signal","f_entity":"Probe temperature","f_target":"Target temperature (number or entity)","f_probes":"Probes (list: entity, name, target)","f_entity_ambient":"Grill / ambient temperature","f_entity_time":"Time left (minutes, hours or end time)","f_entity_battery":"Battery (%)","f_entity_signal":"Signal (Bluetooth)","f_almost_margin":"\"Almost ready\" starts this far below the target (°C)","f_over_margin":"\"Overcooked\" this far above the target (°C)","f_battery_low":"Low battery (%)","f_show_graph":"Show the temperature graph (first probe)","f_graph_hours":"Graph duration (h)","f_show_ambient":"Show the grill temperature","f_show_time":"Show the time left","f_show_battery":"Show the battery","f_show_signal":"Show the signal","f_target_controls":"Target buttons and slider (number / input_number target)","target_minus":"Lower the target","target_plus":"Raise the target","ninja_grill_state":"Grill state","ninja_cook_state":"Cook state","ninja_mode":"Mode","ninja_grill_temp":"Grill / ambient temperature","ninja_probe_1":"Probe 1","ninja_probe_2":"Probe 2","ninja_remaining":"Time left","ninja_progress":"Progress","ninja_lid":"Lid","ninja_open":"Open","ninja_closed":"Closed"},"cs":{"unknown":"Neznámé","name":"Grilovací teploměr na maso","unavailable":"Nedostupné","off":"Bez sondy","measure":"Měří","cooking":"Vaří se","almost":"Skoro hotovo","ready":"Hotovo","over":"Převařeno","probe":"Sonda","target":"Cíl","ambient":"Gril","time":"Zbývá","battery":"Baterie","signal":"Signál","f_entity":"Teplota sondy","f_target":"Cílová teplota (number nebo entita)","f_probes":"Sondy (seznam: entity, name, target)","f_entity_ambient":"Teplota grilu / okolí","f_entity_time":"Zbývající čas (minuty, hodiny nebo čas konce)","f_entity_battery":"Baterie (%)","f_entity_signal":"Signál (Bluetooth)","f_almost_margin":"„Skoro hotovo“ začíná takto pod cílem (°C)","f_over_margin":"„Převařeno“ takto nad cílem (°C)","f_battery_low":"Slabá baterie (%)","f_show_graph":"Zobrazit graf teploty (první sonda)","f_graph_hours":"Délka grafu (h)","f_show_ambient":"Zobrazit teplotu grilu","f_show_time":"Zobrazit zbývající čas","f_show_battery":"Zobrazit baterii","f_show_signal":"Zobrazit signál","f_target_controls":"Tlačítka a posuvník cíle (cíl number / input_number)","target_minus":"Snížit cíl","target_plus":"Zvýšit cíl","ninja_grill_state":"Stav grilu","ninja_cook_state":"Stav vaření","ninja_mode":"Režim","ninja_grill_temp":"Teplota grilu / okolí","ninja_probe_1":"Sonda 1","ninja_probe_2":"Sonda 2","ninja_remaining":"Zbývá","ninja_progress":"Průběh","ninja_lid":"Víko","ninja_open":"Otevřeno","ninja_closed":"Zavřeno"},"da":{"unknown":"Ukendt","name":"BBQ-stegetermometer","unavailable":"Utilgængelig","off":"Ingen probe","measure":"Måler","cooking":"Tilbereder","almost":"Næsten klar","ready":"Klar","over":"Overstegt","probe":"Probe","target":"Mål","ambient":"Grill","time":"Tid tilbage","battery":"Batteri","signal":"Signal","f_entity":"Probens temperatur","f_target":"Måltemperatur (number eller entitet)","f_probes":"Prober (liste: entitet, navn, mål)","f_entity_ambient":"Grill- / omgivelsestemperatur","f_entity_time":"Tid tilbage (minutter, timer eller sluttidspunkt)","f_entity_battery":"Batteri (%)","f_entity_signal":"Signal (Bluetooth)","f_almost_margin":"\"Næsten klar\" begynder så langt under målet (°C)","f_over_margin":"\"Overstegt\" så langt over målet (°C)","f_battery_low":"Lavt batteri (%)","f_show_graph":"Vis temperaturgrafen (første probe)","f_graph_hours":"Grafens varighed (t)","f_show_ambient":"Vis grilltemperaturen","f_show_time":"Vis tid tilbage","f_show_battery":"Vis batteriet","f_show_signal":"Vis signalet","f_target_controls":"Målknapper og skyder (number / input_number som mål)","target_minus":"Sænk målet","target_plus":"Hæv målet","ninja_grill_state":"Grillstatus","ninja_cook_state":"Tilberedningsstatus","ninja_mode":"Tilstand","ninja_grill_temp":"Grill- / omgivelsestemperatur","ninja_probe_1":"Probe 1","ninja_probe_2":"Probe 2","ninja_remaining":"Tid tilbage","ninja_progress":"Fremskridt","ninja_lid":"Låg","ninja_open":"Åben","ninja_closed":"Lukket"},"de":{"unknown":"Unbekannt","name":"Grillthermometer (Fleischsonde)","unavailable":"Nicht verfügbar","off":"Keine Sonde","measure":"Messung","cooking":"Garen","almost":"Fast fertig","ready":"Fertig","over":"Zu lange","probe":"Sonde","target":"Ziel","ambient":"Grill","time":"Restzeit","battery":"Batterie","signal":"Signal","f_entity":"Sondentemperatur","f_target":"Zieltemperatur (Zahl oder Entität)","f_probes":"Sonden (Liste: Entität, Name, Ziel)","f_entity_ambient":"Grill- / Umgebungstemperatur","f_entity_time":"Restzeit (Minuten, Stunden oder Endzeit)","f_entity_battery":"Batterie (%)","f_entity_signal":"Signal (Bluetooth)","f_almost_margin":"„Fast fertig“ ab diesem Abstand unter dem Ziel (°C)","f_over_margin":"„Zu lange“ ab diesem Abstand über dem Ziel (°C)","f_battery_low":"Batterie schwach (%)","f_show_graph":"Temperaturverlauf anzeigen (erste Sonde)","f_graph_hours":"Dauer des Verlaufs (h)","f_show_ambient":"Grilltemperatur anzeigen","f_show_time":"Restzeit anzeigen","f_show_battery":"Batterie anzeigen","f_show_signal":"Signal anzeigen","f_target_controls":"Zieltasten und Regler (Number- / input_number-Ziel)","target_minus":"Ziel senken","target_plus":"Ziel erhöhen","ninja_grill_state":"Grillzustand","ninja_cook_state":"Garzustand","ninja_mode":"Modus","ninja_grill_temp":"Grill- / Umgebungstemperatur","ninja_probe_1":"Sonde 1","ninja_probe_2":"Sonde 2","ninja_remaining":"Restzeit","ninja_progress":"Fortschritt","ninja_lid":"Deckel","ninja_open":"Offen","ninja_closed":"Geschlossen"},"es":{"unknown":"Desconocido","name":"Termómetro de barbacoa (sonda)","unavailable":"No disponible","off":"Sin sonda","measure":"Midiendo","cooking":"Cocinando","almost":"Casi listo","ready":"Listo","over":"Pasado","probe":"Sonda","target":"Objetivo","ambient":"Parrilla","time":"Tiempo restante","battery":"Batería","signal":"Señal","f_entity":"Temperatura de la sonda","f_target":"Temperatura objetivo (número o entidad)","f_probes":"Sondas (lista: entidad, nombre, objetivo)","f_entity_ambient":"Temperatura de la parrilla / ambiente","f_entity_time":"Tiempo restante (minutos, horas o hora de fin)","f_entity_battery":"Batería (%)","f_entity_signal":"Señal (Bluetooth)","f_almost_margin":"«Casi listo» a esta distancia bajo el objetivo (°C)","f_over_margin":"«Pasado» a esta distancia sobre el objetivo (°C)","f_battery_low":"Batería baja (%)","f_show_graph":"Mostrar el gráfico de temperatura (primera sonda)","f_graph_hours":"Duración del gráfico (h)","f_show_ambient":"Mostrar la temperatura de la parrilla","f_show_time":"Mostrar el tiempo restante","f_show_battery":"Mostrar la batería","f_show_signal":"Mostrar la señal","f_target_controls":"Botones y control deslizante de objetivo (objetivo number / input_number)","target_minus":"Bajar el objetivo","target_plus":"Subir el objetivo","ninja_grill_state":"Estado de la parrilla","ninja_cook_state":"Estado de cocción","ninja_mode":"Modo","ninja_grill_temp":"Temperatura de la parrilla / ambiente","ninja_probe_1":"Sonda 1","ninja_probe_2":"Sonda 2","ninja_remaining":"Tiempo restante","ninja_progress":"Progreso","ninja_lid":"Tapa","ninja_open":"Abierta","ninja_closed":"Cerrada"},"fr":{"unknown":"Inconnu","name":"Thermomètre barbecue (sonde)","unavailable":"Indisponible","off":"Pas de sonde","measure":"Mesure","cooking":"Cuisson","almost":"Presque prêt","ready":"Prêt","over":"Trop cuit","probe":"Sonde","target":"Cible","ambient":"Gril","time":"Temps restant","battery":"Batterie","signal":"Signal","f_entity":"Température de la sonde","f_target":"Température cible (nombre ou entité)","f_probes":"Sondes (liste : entité, nom, cible)","f_entity_ambient":"Température du gril / ambiante","f_entity_time":"Temps restant (minutes, heures ou heure de fin)","f_entity_battery":"Batterie (%)","f_entity_signal":"Signal (Bluetooth)","f_almost_margin":"« Presque prêt » à cet écart sous la cible (°C)","f_over_margin":"« Trop cuit » à cet écart au-dessus de la cible (°C)","f_battery_low":"Batterie faible (%)","f_show_graph":"Afficher le graphique de température (première sonde)","f_graph_hours":"Durée du graphique (h)","f_show_ambient":"Afficher la température du gril","f_show_time":"Afficher le temps restant","f_show_battery":"Afficher la batterie","f_show_signal":"Afficher le signal","f_target_controls":"Boutons et curseur de consigne (consigne number / input_number)","target_minus":"Baisser la consigne","target_plus":"Augmenter la consigne","ninja_grill_state":"État du gril","ninja_cook_state":"État de cuisson","ninja_mode":"Mode","ninja_grill_temp":"Température du gril / ambiante","ninja_probe_1":"Sonde 1","ninja_probe_2":"Sonde 2","ninja_remaining":"Temps restant","ninja_progress":"Progression","ninja_lid":"Couvercle","ninja_open":"Ouverte","ninja_closed":"Fermée"},"hu":{"unknown":"Ismeretlen","name":"Grill húshőmérő","unavailable":"Nem elérhető","off":"Nincs szonda","measure":"Mérés","cooking":"Sütés","almost":"Mindjárt kész","ready":"Kész","over":"Túlsütve","probe":"Szonda","target":"Cél","ambient":"Grill","time":"Hátralévő idő","battery":"Akkumulátor","signal":"Jel","f_entity":"Szonda hőmérséklete","f_target":"Célhőmérséklet (number vagy entitás)","f_probes":"Szondák (lista: entity, name, target)","f_entity_ambient":"Grill / környezeti hőmérséklet","f_entity_time":"Hátralévő idő (perc, óra vagy befejezési idő)","f_entity_battery":"Akkumulátor (%)","f_entity_signal":"Jel (Bluetooth)","f_almost_margin":"A \"Mindjárt kész\" ennyivel a cél alatt kezdődik (°C)","f_over_margin":"A \"Túlsütve\" ennyivel a cél felett (°C)","f_battery_low":"Alacsony akkumulátor (%)","f_show_graph":"Hőmérséklet-grafikon megjelenítése (első szonda)","f_graph_hours":"Grafikon időtartama (óra)","f_show_ambient":"Grill hőmérsékletének megjelenítése","f_show_time":"Hátralévő idő megjelenítése","f_show_battery":"Akkumulátor megjelenítése","f_show_signal":"Jel megjelenítése","f_target_controls":"Cél gombok és csúszka (number / input_number cél)","target_minus":"Cél csökkentése","target_plus":"Cél növelése","ninja_grill_state":"Grill állapota","ninja_cook_state":"Sütés állapota","ninja_mode":"Mód","ninja_grill_temp":"Grill / környezeti hőmérséklet","ninja_probe_1":"Szonda 1","ninja_probe_2":"Szonda 2","ninja_remaining":"Hátralévő idő","ninja_progress":"Haladás","ninja_lid":"Fedél","ninja_open":"Nyitva","ninja_closed":"Zárva"},"it":{"unknown":"Sconosciuto","name":"Termometro per carne BBQ","unavailable":"Non disponibile","off":"Nessuna sonda","measure":"Misurazione","cooking":"In cottura","almost":"Quasi pronto","ready":"Pronto","over":"Troppo cotto","probe":"Sonda","target":"Obiettivo","ambient":"Griglia","time":"Tempo rimasto","battery":"Batteria","signal":"Segnale","f_entity":"Temperatura della sonda","f_target":"Temperatura obiettivo (number o entità)","f_probes":"Sonde (elenco: entità, nome, obiettivo)","f_entity_ambient":"Temperatura griglia / ambiente","f_entity_time":"Tempo rimasto (minuti, ore o ora di fine)","f_entity_battery":"Batteria (%)","f_entity_signal":"Segnale (Bluetooth)","f_almost_margin":"\"Quasi pronto\" inizia così sotto l'obiettivo (°C)","f_over_margin":"\"Troppo cotto\" così sopra l'obiettivo (°C)","f_battery_low":"Batteria scarica (%)","f_show_graph":"Mostra il grafico della temperatura (prima sonda)","f_graph_hours":"Durata del grafico (h)","f_show_ambient":"Mostra la temperatura della griglia","f_show_time":"Mostra il tempo rimasto","f_show_battery":"Mostra la batteria","f_show_signal":"Mostra il segnale","f_target_controls":"Pulsanti e cursore dell'obiettivo (obiettivo number / input_number)","target_minus":"Abbassa l'obiettivo","target_plus":"Alza l'obiettivo","ninja_grill_state":"Stato della griglia","ninja_cook_state":"Stato di cottura","ninja_mode":"Modalità","ninja_grill_temp":"Temperatura griglia / ambiente","ninja_probe_1":"Sonda 1","ninja_probe_2":"Sonda 2","ninja_remaining":"Tempo rimasto","ninja_progress":"Avanzamento","ninja_lid":"Coperchio","ninja_open":"Aperta","ninja_closed":"Chiusa"},"nb":{"unknown":"Ukjent","name":"Grilltermometer","unavailable":"Utilgjengelig","off":"Ingen sonde","measure":"Måler","cooking":"Tilberedes","almost":"Nesten ferdig","ready":"Ferdig","over":"Overstekt","probe":"Sonde","target":"Mål","ambient":"Grill","time":"Tid igjen","battery":"Batteri","signal":"Signal","f_entity":"Sondetemperatur","f_target":"Måltemperatur (tall eller entitet)","f_probes":"Sonder (liste: entitet, navn, mål)","f_entity_ambient":"Grill- / omgivelsestemperatur","f_entity_time":"Tid igjen (minutter, timer eller sluttid)","f_entity_battery":"Batteri (%)","f_entity_signal":"Signal (Bluetooth)","f_almost_margin":"«Nesten ferdig» starter så langt under målet (°C)","f_over_margin":"«Overstekt» så langt over målet (°C)","f_battery_low":"Lavt batteri (%)","f_show_graph":"Vis temperaturgrafen (første sonde)","f_graph_hours":"Grafens varighet (t)","f_show_ambient":"Vis grilltemperaturen","f_show_time":"Vis tiden igjen","f_show_battery":"Vis batteriet","f_show_signal":"Vis signalet","f_target_controls":"Målknapper og glidebryter (number / input_number som mål)","target_minus":"Senk målet","target_plus":"Øk målet","ninja_grill_state":"Grillstatus","ninja_cook_state":"Tilberedningsstatus","ninja_mode":"Modus","ninja_grill_temp":"Grill- / omgivelsestemperatur","ninja_probe_1":"Sonde 1","ninja_probe_2":"Sonde 2","ninja_remaining":"Tid igjen","ninja_progress":"Fremdrift","ninja_lid":"Lokk","ninja_open":"Åpen","ninja_closed":"Lukket"},"nl":{"unknown":"Onbekend","name":"BBQ-vleesthermometer","unavailable":"Niet beschikbaar","off":"Geen sonde","measure":"Meten","cooking":"Garen","almost":"Bijna klaar","ready":"Klaar","over":"Overgaar","probe":"Sonde","target":"Doel","ambient":"Grill","time":"Resterende tijd","battery":"Batterij","signal":"Signaal","f_entity":"Sondetemperatuur","f_target":"Doeltemperatuur (number of entiteit)","f_probes":"Sondes (lijst: entiteit, naam, doel)","f_entity_ambient":"Grill- / omgevingstemperatuur","f_entity_time":"Resterende tijd (minuten, uren of eindtijd)","f_entity_battery":"Batterij (%)","f_entity_signal":"Signaal (Bluetooth)","f_almost_margin":"\"Bijna klaar\" begint zoveel onder het doel (°C)","f_over_margin":"\"Overgaar\" zoveel boven het doel (°C)","f_battery_low":"Batterij bijna leeg (%)","f_show_graph":"Temperatuurgrafiek tonen (eerste sonde)","f_graph_hours":"Duur van de grafiek (u)","f_show_ambient":"Grilltemperatuur tonen","f_show_time":"Resterende tijd tonen","f_show_battery":"Batterij tonen","f_show_signal":"Signaal tonen","f_target_controls":"Doelknoppen en schuif (number / input_number-doel)","target_minus":"Doel verlagen","target_plus":"Doel verhogen","ninja_grill_state":"Grillstatus","ninja_cook_state":"Bereidingsstatus","ninja_mode":"Modus","ninja_grill_temp":"Grill- / omgevingstemperatuur","ninja_probe_1":"Sonde 1","ninja_probe_2":"Sonde 2","ninja_remaining":"Resterende tijd","ninja_progress":"Voortgang","ninja_lid":"Deksel","ninja_open":"Open","ninja_closed":"Dicht"},"pl":{"unknown":"Nieznany","name":"Termometr do grilla","unavailable":"Niedostępny","off":"Brak sondy","measure":"Pomiar","cooking":"Gotowanie","almost":"Prawie gotowe","ready":"Gotowe","over":"Przegotowane","probe":"Sonda","target":"Cel","ambient":"Grill","time":"Pozostały czas","battery":"Bateria","signal":"Sygnał","f_entity":"Temperatura sondy","f_target":"Temperatura docelowa (liczba lub encja)","f_probes":"Sondy (lista: encja, nazwa, cel)","f_entity_ambient":"Temperatura grilla / otoczenia","f_entity_time":"Pozostały czas (minuty, godziny lub godzina zakończenia)","f_entity_battery":"Bateria (%)","f_entity_signal":"Sygnał (Bluetooth)","f_almost_margin":"„Prawie gotowe” od tylu stopni poniżej celu (°C)","f_over_margin":"„Przegotowane” od tylu stopni powyżej celu (°C)","f_battery_low":"Słaba bateria (%)","f_show_graph":"Pokaż wykres temperatury (pierwsza sonda)","f_graph_hours":"Czas trwania wykresu (h)","f_show_ambient":"Pokaż temperaturę grilla","f_show_time":"Pokaż pozostały czas","f_show_battery":"Pokaż baterię","f_show_signal":"Pokaż sygnał","f_target_controls":"Przyciski i suwak celu (cel number / input_number)","target_minus":"Zmniejsz cel","target_plus":"Zwiększ cel","ninja_grill_state":"Stan grilla","ninja_cook_state":"Stan pieczenia","ninja_mode":"Tryb","ninja_grill_temp":"Temperatura grilla / otoczenia","ninja_probe_1":"Sonda 1","ninja_probe_2":"Sonda 2","ninja_remaining":"Pozostały czas","ninja_progress":"Postęp","ninja_lid":"Pokrywa","ninja_open":"Otwarte","ninja_closed":"Zamknięte"},"pt-BR":{"unknown":"Desconhecido","name":"Termômetro de churrasco (sonda)","unavailable":"Indisponível","off":"Sem sonda","measure":"Medindo","cooking":"Cozinhando","almost":"Quase pronto","ready":"Pronto","over":"Passou do ponto","probe":"Sonda","target":"Meta","ambient":"Grelha","time":"Tempo restante","battery":"Bateria","signal":"Sinal","f_entity":"Temperatura da sonda","f_target":"Temperatura alvo (número ou entidade)","f_probes":"Sondas (lista: entidade, nome, alvo)","f_entity_ambient":"Temperatura da grelha / ambiente","f_entity_time":"Tempo restante (minutos, horas ou hora de fim)","f_entity_battery":"Bateria (%)","f_entity_signal":"Sinal (Bluetooth)","f_almost_margin":"«Quase pronto» a esta distância abaixo do alvo (°C)","f_over_margin":"«Passou do ponto» a esta distância acima do alvo (°C)","f_battery_low":"Bateria fraca (%)","f_show_graph":"Mostrar o gráfico de temperatura (primeira sonda)","f_graph_hours":"Duração do gráfico (h)","f_show_ambient":"Mostrar a temperatura da grelha","f_show_time":"Mostrar o tempo restante","f_show_battery":"Mostrar a bateria","f_show_signal":"Mostrar o sinal","f_target_controls":"Botões e controle deslizante da meta (meta number / input_number)","target_minus":"Diminuir a meta","target_plus":"Aumentar a meta","ninja_grill_state":"Estado da churrasqueira","ninja_cook_state":"Estado do cozimento","ninja_mode":"Modo","ninja_grill_temp":"Temperatura da grelha / ambiente","ninja_probe_1":"Sonda 1","ninja_probe_2":"Sonda 2","ninja_remaining":"Tempo restante","ninja_progress":"Progresso","ninja_lid":"Tampa","ninja_open":"Aberta","ninja_closed":"Fechada"},"pt-PT":{"unknown":"Desconhecido","name":"Termómetro de churrasco (sonda)","unavailable":"Indisponível","off":"Sem sonda","measure":"A medir","cooking":"A cozinhar","almost":"Quase pronto","ready":"Pronto","over":"Passou do ponto","probe":"Sonda","target":"Alvo","ambient":"Grelhador","time":"Tempo restante","battery":"Bateria","signal":"Sinal","f_entity":"Temperatura da sonda","f_target":"Temperatura alvo (número ou entidade)","f_probes":"Sondas (lista: entidade, nome, alvo)","f_entity_ambient":"Temperatura do grelhador / ambiente","f_entity_time":"Tempo restante (minutos, horas ou hora de fim)","f_entity_battery":"Bateria (%)","f_entity_signal":"Sinal (Bluetooth)","f_almost_margin":"«Quase pronto» a esta distância abaixo do alvo (°C)","f_over_margin":"«Passou do ponto» a esta distância acima do alvo (°C)","f_battery_low":"Bateria fraca (%)","f_show_graph":"Mostrar o gráfico de temperatura (primeira sonda)","f_graph_hours":"Duração do gráfico (h)","f_show_ambient":"Mostrar a temperatura do grelhador","f_show_time":"Mostrar o tempo restante","f_show_battery":"Mostrar a bateria","f_show_signal":"Mostrar o sinal","f_target_controls":"Botões e cursor do objetivo (objetivo number / input_number)","target_minus":"Diminuir o objetivo","target_plus":"Aumentar o objetivo","ninja_grill_state":"Estado do grelhador","ninja_cook_state":"Estado da cozedura","ninja_mode":"Modo","ninja_grill_temp":"Temperatura do grelhador / ambiente","ninja_probe_1":"Sonda 1","ninja_probe_2":"Sonda 2","ninja_remaining":"Tempo restante","ninja_progress":"Progresso","ninja_lid":"Tampa","ninja_open":"Aberta","ninja_closed":"Fechada"},"ro":{"unknown":"Necunoscut","name":"Termometru de carne BBQ","unavailable":"Indisponibil","off":"Fără sondă","measure":"Se măsoară","cooking":"Se gătește","almost":"Aproape gata","ready":"Gata","over":"Prea făcut","probe":"Sondă","target":"Țintă","ambient":"Grătar","time":"Timp rămas","battery":"Baterie","signal":"Semnal","f_entity":"Temperatura sondei","f_target":"Temperatură țintă (număr sau entitate)","f_probes":"Sonde (listă: entitate, nume, țintă)","f_entity_ambient":"Temperatura grătarului / ambientală","f_entity_time":"Timp rămas (minute, ore sau ora de final)","f_entity_battery":"Baterie (%)","f_entity_signal":"Semnal (Bluetooth)","f_almost_margin":"„Aproape gata” începe la această diferență sub țintă (°C)","f_over_margin":"„Prea făcut” la această diferență peste țintă (°C)","f_battery_low":"Baterie descărcată (%)","f_show_graph":"Afișează graficul de temperatură (prima sondă)","f_graph_hours":"Durata graficului (h)","f_show_ambient":"Afișează temperatura grătarului","f_show_time":"Afișează timpul rămas","f_show_battery":"Afișează bateria","f_show_signal":"Afișează semnalul","f_target_controls":"Butoane și glisor pentru țintă (țintă number / input_number)","target_minus":"Scade ținta","target_plus":"Crește ținta","ninja_grill_state":"Starea grătarului","ninja_cook_state":"Starea gătirii","ninja_mode":"Mod","ninja_grill_temp":"Temperatura grătarului / ambientală","ninja_probe_1":"Sondă 1","ninja_probe_2":"Sondă 2","ninja_remaining":"Timp rămas","ninja_progress":"Progres","ninja_lid":"Capac","ninja_open":"Deschis","ninja_closed":"Închis"},"ru":{"unknown":"Неизвестно","name":"Термометр для мяса на гриле","unavailable":"Недоступно","off":"Нет щупа","measure":"Измерение","cooking":"Приготовление","almost":"Почти готово","ready":"Готово","over":"Пережарено","probe":"Щуп","target":"Цель","ambient":"Гриль","time":"Осталось","battery":"Батарея","signal":"Сигнал","f_entity":"Температура щупа","f_target":"Целевая температура (число или сущность)","f_probes":"Щупы (список: entity, name, target)","f_entity_ambient":"Температура гриля / окружающая","f_entity_time":"Оставшееся время (минуты, часы или время окончания)","f_entity_battery":"Батарея (%)","f_entity_signal":"Сигнал (Bluetooth)","f_almost_margin":"«Почти готово» начинается на столько ниже цели (°C)","f_over_margin":"«Пережарено» на столько выше цели (°C)","f_battery_low":"Низкий заряд (%)","f_show_graph":"Показывать график температуры (первый щуп)","f_graph_hours":"Длительность графика (ч)","f_show_ambient":"Показывать температуру гриля","f_show_time":"Показывать оставшееся время","f_show_battery":"Показывать батарею","f_show_signal":"Показывать сигнал","f_target_controls":"Кнопки и ползунок цели (цель number / input_number)","target_minus":"Снизить цель","target_plus":"Повысить цель","ninja_grill_state":"Состояние гриля","ninja_cook_state":"Состояние приготовления","ninja_mode":"Режим","ninja_grill_temp":"Температура гриля / окружающая","ninja_probe_1":"Щуп 1","ninja_probe_2":"Щуп 2","ninja_remaining":"Осталось","ninja_progress":"Прогресс","ninja_lid":"Крышка","ninja_open":"Открыто","ninja_closed":"Закрыто"},"sr":{"unknown":"Непознато","name":"Термометар за месо за роштиљ","unavailable":"Недоступно","off":"Нема сонде","measure":"Мерење","cooking":"Кување","almost":"Скоро спремно","ready":"Спремно","over":"Препечено","probe":"Сонда","target":"Задато","ambient":"Роштиљ","time":"Преостало време","battery":"Батерија","signal":"Сигнал","f_entity":"Температура сонде","f_target":"Задата температура (број или ентитет)","f_probes":"Сонде (листа: entity, name, target)","f_entity_ambient":"Температура роштиља / околине","f_entity_time":"Преостало време (минути, сати или време завршетка)","f_entity_battery":"Батерија (%)","f_entity_signal":"Сигнал (Bluetooth)","f_almost_margin":"„Скоро спремно” почиње оволико испод задате вредности (°C)","f_over_margin":"„Препечено” оволико изнад задате вредности (°C)","f_battery_low":"Слаба батерија (%)","f_show_graph":"Прикажи графикон температуре (прва сонда)","f_graph_hours":"Трајање графикона (h)","f_show_ambient":"Прикажи температуру роштиља","f_show_time":"Прикажи преостало време","f_show_battery":"Прикажи батерију","f_show_signal":"Прикажи сигнал","f_target_controls":"Дугмад и клизач за задату вредност (number / input_number)","target_minus":"Смањи задату вредност","target_plus":"Повећај задату вредност","ninja_grill_state":"Стање роштиља","ninja_cook_state":"Стање печења","ninja_mode":"Режим","ninja_grill_temp":"Температура роштиља / околине","ninja_probe_1":"Сонда 1","ninja_probe_2":"Сонда 2","ninja_remaining":"Преостало време","ninja_progress":"Напредак","ninja_lid":"Поклопац","ninja_open":"Отворено","ninja_closed":"Затворено"},"sr-Latn":{"unknown":"Nepoznato","name":"Termometar za meso za roštilj","unavailable":"Nedostupno","off":"Nema sonde","measure":"Merenje","cooking":"Kuvanje","almost":"Skoro spremno","ready":"Spremno","over":"Prepečeno","probe":"Sonda","target":"Zadato","ambient":"Roštilj","time":"Preostalo vreme","battery":"Baterija","signal":"Signal","f_entity":"Temperatura sonde","f_target":"Zadata temperatura (broj ili entitet)","f_probes":"Sonde (lista: entity, name, target)","f_entity_ambient":"Temperatura roštilja / okoline","f_entity_time":"Preostalo vreme (minuti, sati ili vreme završetka)","f_entity_battery":"Baterija (%)","f_entity_signal":"Signal (Bluetooth)","f_almost_margin":"„Skoro spremno” počinje ovoliko ispod zadate vrednosti (°C)","f_over_margin":"„Prepečeno” ovoliko iznad zadate vrednosti (°C)","f_battery_low":"Slaba baterija (%)","f_show_graph":"Prikaži grafikon temperature (prva sonda)","f_graph_hours":"Trajanje grafikona (h)","f_show_ambient":"Prikaži temperaturu roštilja","f_show_time":"Prikaži preostalo vreme","f_show_battery":"Prikaži bateriju","f_show_signal":"Prikaži signal","f_target_controls":"Dugmad i klizač za zadatu vrednost (number / input_number)","target_minus":"Smanji zadatu vrednost","target_plus":"Povećaj zadatu vrednost","ninja_grill_state":"Stanje roštilja","ninja_cook_state":"Stanje pečenja","ninja_mode":"Režim","ninja_grill_temp":"Temperatura roštilja / okoline","ninja_probe_1":"Sonda 1","ninja_probe_2":"Sonda 2","ninja_remaining":"Preostalo vreme","ninja_progress":"Napredak","ninja_lid":"Poklopac","ninja_open":"Otvoreno","ninja_closed":"Zatvoreno"},"sv":{"unknown":"Okänd","name":"Grilltermometer","unavailable":"Otillgänglig","off":"Ingen givare","measure":"Mäter","cooking":"Lagar mat","almost":"Nästan klart","ready":"Redo","over":"Överstekt","probe":"Givare","target":"Mål","ambient":"Grill","time":"Tid kvar","battery":"Batteri","signal":"Signal","f_entity":"Givarens temperatur","f_target":"Måltemperatur (nummer eller entitet)","f_probes":"Givare (lista: entitet, namn, mål)","f_entity_ambient":"Grill-/omgivningstemperatur","f_entity_time":"Tid kvar (minuter, timmar eller sluttid)","f_entity_battery":"Batteri (%)","f_entity_signal":"Signal (Bluetooth)","f_almost_margin":"”Nästan klart” börjar så långt under målet (°C)","f_over_margin":"”Överstekt” så långt över målet (°C)","f_battery_low":"Lågt batteri (%)","f_show_graph":"Visa temperaturgrafen (första givaren)","f_graph_hours":"Grafens längd (h)","f_show_ambient":"Visa grilltemperaturen","f_show_time":"Visa tid kvar","f_show_battery":"Visa batteriet","f_show_signal":"Visa signalen","f_target_controls":"Målknappar och reglage (nummer / input_number för mål)","target_minus":"Sänk målet","target_plus":"Höj målet","ninja_grill_state":"Grillstatus","ninja_cook_state":"Tillagningsstatus","ninja_mode":"Läge","ninja_grill_temp":"Grill-/omgivningstemperatur","ninja_probe_1":"Givare 1","ninja_probe_2":"Givare 2","ninja_remaining":"Tid kvar","ninja_progress":"Förlopp","ninja_lid":"Lock","ninja_open":"Öppen","ninja_closed":"Stängd"},"tr":{"unknown":"Bilinmiyor","name":"Barbekü et termometresi","unavailable":"Kullanılamıyor","off":"Prob yok","measure":"Ölçülüyor","cooking":"Pişiyor","almost":"Neredeyse hazır","ready":"Hazır","over":"Fazla pişti","probe":"Prob","target":"Hedef","ambient":"Izgara","time":"Kalan süre","battery":"Pil","signal":"Sinyal","f_entity":"Prob sıcaklığı","f_target":"Hedef sıcaklık (number veya entity)","f_probes":"Problar (liste: entity, name, target)","f_entity_ambient":"Izgara / ortam sıcaklığı","f_entity_time":"Kalan süre (dakika, saat veya bitiş saati)","f_entity_battery":"Pil (%)","f_entity_signal":"Sinyal (Bluetooth)","f_almost_margin":"\"Neredeyse hazır\" hedefin bu kadar altında başlar (°C)","f_over_margin":"\"Fazla pişti\" hedefin bu kadar üzerinde başlar (°C)","f_battery_low":"Düşük pil (%)","f_show_graph":"Sıcaklık grafiğini göster (ilk prob)","f_graph_hours":"Grafik süresi (sa)","f_show_ambient":"Izgara sıcaklığını göster","f_show_time":"Kalan süreyi göster","f_show_battery":"Pili göster","f_show_signal":"Sinyali göster","f_target_controls":"Hedef düğmeleri ve kaydırıcı (number / input_number hedefi)","target_minus":"Hedefi düşür","target_plus":"Hedefi yükselt","ninja_grill_state":"Izgara durumu","ninja_cook_state":"Pişirme durumu","ninja_mode":"Mod","ninja_grill_temp":"Izgara / ortam sıcaklığı","ninja_probe_1":"Prob 1","ninja_probe_2":"Prob 2","ninja_remaining":"Kalan süre","ninja_progress":"İlerleme","ninja_lid":"Kapak","ninja_open":"Açık","ninja_closed":"Kapalı"},"uk":{"unknown":"Невідомо","name":"Термометр для м’яса на грилі","unavailable":"Недоступно","off":"Немає щупа","measure":"Вимірювання","cooking":"Приготування","almost":"Майже готово","ready":"Готово","over":"Пересмажено","probe":"Щуп","target":"Ціль","ambient":"Гриль","time":"Залишилось","battery":"Батарея","signal":"Сигнал","f_entity":"Температура щупа","f_target":"Цільова температура (число або сутність)","f_probes":"Щупи (список: entity, name, target)","f_entity_ambient":"Температура гриля / навколишня","f_entity_time":"Залишок часу (хвилини, години або час завершення)","f_entity_battery":"Батарея (%)","f_entity_signal":"Сигнал (Bluetooth)","f_almost_margin":"«Майже готово» починається на стільки нижче цілі (°C)","f_over_margin":"«Пересмажено» на стільки вище цілі (°C)","f_battery_low":"Низький заряд (%)","f_show_graph":"Показувати графік температури (перший щуп)","f_graph_hours":"Тривалість графіка (год)","f_show_ambient":"Показувати температуру гриля","f_show_time":"Показувати залишок часу","f_show_battery":"Показувати батарею","f_show_signal":"Показувати сигнал","f_target_controls":"Кнопки та повзунок цілі (ціль number / input_number)","target_minus":"Знизити ціль","target_plus":"Підвищити ціль","ninja_grill_state":"Стан гриля","ninja_cook_state":"Стан приготування","ninja_mode":"Режим","ninja_grill_temp":"Температура гриля / навколишня","ninja_probe_1":"Щуп 1","ninja_probe_2":"Щуп 2","ninja_remaining":"Залишилось","ninja_progress":"Прогрес","ninja_lid":"Кришка","ninja_open":"Відчинено","ninja_closed":"Зачинено"}};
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
  const reportedModels = {"sonoff_bmt01": ["SONOFF BMT01"]};

  // états d'une sonde, du moins au plus urgent ; couleur de la LED
  const ORDER = ['off', 'measure', 'cooking', 'almost', 'ready', 'over'];
  const LED = { off: '#5b6068', measure: '#4aa8ff', cooking: '#4aa8ff', almost: '#ffb300', ready: '#ff4d3d', over: '#ff4d3d' }; // cible atteinte : la LED de l'iGrill clignote en rouge (le badge « Prêt » reste vert)
  const MAXP = 4;

  const MODELS = new Map([
    ['meater_plus', { label: 'MEATER Plus', second: false }],
    ['meater_2_plus', { label: 'MEATER 2 Plus', second: true }],
    ['ninja_woodfire_og901uk', { label: 'Ninja Woodfire Pro Connect XL (OG901UK)' }],
  ]);

  const NINJA = 'ninja_woodfire_og901uk';
  // All mappings explicitly select telemetry, never a command or a generic probe target.
  const NINJA_FIELDS = [
    ['grill_state', 'mdi:grill', 'sensor'],
    ['cook_state', 'mdi:progress-clock', 'sensor'],
    ['mode', 'mdi:chef-hat', 'sensor'],
    ['grill_temp', 'mdi:thermometer', 'sensor'],
    ['probe_1', 'mdi:thermometer-probe', 'sensor'],
    ['probe_2', 'mdi:thermometer-probe', 'sensor'],
    ['remaining', 'mdi:timer-sand', 'sensor'],
    ['progress', 'mdi:chart-donut', 'sensor'],
    ['lid', 'mdi:grill-outline', 'binary_sensor'],
  ];
  const NINJA_PREHEAT = new Set(['preheat', 'preheating', 'start', 'ignition']);
  const NINJA_COOK = new Set(['cooking', 'cook', 'heat']);
  const NINJA_REST = new Set(['rest', 'resting']);
  const NINJA_PAUSE = new Set(['flip', 'get food', 'get_food', 'lid open', 'lid_open', 'insert_food', 'wait lid closed before cook']);
  const NINJA_IDLE = new Set(['idle', 'none', 'powered off', 'powered_off']);

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--bq-ok:var(--appliance-ok-color,#43a047);--bq-warn:var(--appliance-warn-color,#ffa000);--bq-alert:var(--appliance-alert-color,#db4437);--bq-cold:var(--appliance-cold-color,#2b9af9)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.measure .badge,.cooking .badge{background:color-mix(in srgb,var(--bq-cold) 22%,transparent);color:var(--bq-cold)}
.almost .badge{background:color-mix(in srgb,var(--bq-warn) 24%,transparent);color:var(--bq-warn)}
.ready .badge{background:color-mix(in srgb,var(--bq-ok) 22%,transparent);color:var(--bq-ok)}
.over .badge{background:color-mix(in srgb,var(--bq-alert) 22%,transparent);color:var(--bq-alert)}
.body{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
svg.dev{display:block;flex:0 1 calc(240px * var(--illus-scale,1));width:calc(240px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer;overflow:visible}
.tiles{flex:1 1 130px;display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;min-width:0}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile .s{font-size:10px;line-height:13px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.hide{display:none}.tile.cooking .l ha-icon{color:var(--bq-cold)}.tile.almost .l ha-icon{color:var(--bq-warn)}.tile.ready .l ha-icon{color:var(--bq-ok)}.tile.over .l ha-icon{color:var(--bq-alert)}.tile.warn .v{color:var(--bq-warn)}
.tile .s.ctl{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:2px}
.tile .tb{flex:none;width:20px;height:20px;padding:0;border:0;border-radius:50%;background:var(--secondary-background-color,rgba(127,127,127,.2));color:var(--primary-text-color);font:600 14px/20px inherit;cursor:pointer;line-height:20px}
.tile .tb:hover{background:color-mix(in srgb,var(--bq-cold) 25%,transparent)}.tile .tb[hidden],.tile .tr[hidden]{display:none}
.tile .tt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .s.ctl .tt{cursor:pointer;text-decoration:underline dotted}
.tile .tr{width:100%;margin:4px 0 0;accent-color:var(--bq-cold);cursor:pointer}
.graph{display:none;width:100%;height:46px;margin-top:6px}.graph.on{display:block}
.graph .a{fill:none;stroke:var(--bq-cold);stroke-width:1.6;stroke-linejoin:round}.graph .t{stroke:var(--bq-ok);stroke-width:1;stroke-dasharray:3 3;opacity:.8}
/* ---- compact ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-wrap:nowrap;gap:6px;margin-top:3px;align-items:stretch}
.compact svg.dev{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .tiles{flex:0 0 46%;grid-template-columns:1fr;gap:3px;align-content:center}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}.compact .tile .s{display:none}.compact .tile .tr{display:none}
.compact .graph{display:none}
/* ---- illustration : LED d'état par sonde ---- */
.led{fill:var(--c,#5b6068);transition:fill .5s}.ledg{fill:var(--c,#5b6068);opacity:0;filter:blur(5px);transition:fill .5s}
.led.ledo{fill:none;stroke:var(--c,#5b6068);stroke-width:4.4;transition:stroke .5s}.ledg.ledo{fill:none;stroke:var(--c,#5b6068);stroke-width:9}
.st-measure .led,.st-cooking .led{animation:bqpulse 2.6s ease-in-out infinite}.st-cooking .ledg,.st-measure .ledg{opacity:.45}
.st-almost .led{animation:bqblink 1s steps(2,jump-none) infinite}.st-almost .ledg{opacity:.7;animation:bqblink 1s steps(2,jump-none) infinite}
.st-ready .led{animation:bqblink .8s steps(2,jump-none) infinite}.st-ready .ledg{opacity:.8;animation:bqblink .8s steps(2,jump-none) infinite}
.st-over .led{animation:bqblink .45s steps(2,jump-none) infinite}.st-over .ledg{opacity:.85;animation:bqblink .45s steps(2,jump-none) infinite}
.steam{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;opacity:0}
.food .meat{fill:var(--bq-meat,#c9534a);transition:fill 1s}.food .glow{fill:none;opacity:0}
.food.st-ready .glow{fill:#3ddc5a;opacity:.32;filter:blur(5px);animation:bqpulse 1.8s ease-in-out infinite}.food.st-over .glow{fill:#ff4d3d;opacity:.28;filter:blur(5px);animation:bqblink .9s steps(2,jump-none) infinite}
.food.st-almost .glow{fill:#ffb300;opacity:.2;filter:blur(5px)}
.food.st-ready .steam,.food.st-over .steam{animation:bqsteam 3s ease-out infinite}.food.st-over .steam{stroke:#9aa0a7}.steam.s2{animation-delay:-1s!important}.steam.s3{animation-delay:-2s!important}
.spark{fill:#ffb347;opacity:0}.food.st-ready .spark,.food.st-over .spark,.food.st-almost .spark{animation:bqspark 1.1s ease-out infinite}.spark.sp2{animation-delay:-.4s!important}.spark.sp3{animation-delay:-.8s!important}
.coal{fill:#ff6a1f;opacity:.9;animation:bqcoal 1.5s ease-in-out infinite alternate}
.flame{fill:#ff9d2e;opacity:.78;transform-box:fill-box;transform-origin:50% 100%;animation:bqflame 1.1s ease-in-out infinite alternate}
.unavailable svg.dev{filter:grayscale(.85) opacity(.65)}
.noanim *{animation:none!important}
.noanim .wireless .led{transition:none}
/* OG901UK front portrait; moving strokes outside the appliance are card-level phase markers. */
.ninja .head{align-items:center}.ninja .badge{white-space:normal;max-width:100%;overflow-wrap:anywhere}
.ninja .body,.ninja.compact .body{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:0}
.ninja svg.dev,.ninja.compact svg.dev{flex:none;width:min(100%,calc(300px * var(--illus-scale,1)));max-width:100%;height:auto;cursor:default}
.ninja .tiles,.ninja.compact .tiles{flex:none;width:100%;grid-template-columns:repeat(auto-fit,minmax(min(100%,84px),1fr));align-content:start}
.ninja .tile{cursor:default}.ninja .tile .l span,.ninja .tile .v{white-space:normal;overflow-wrap:anywhere;line-height:1.3}
.ninja.n-preheat .badge,.ninja.n-cook .badge{background:color-mix(in srgb,var(--bq-warn) 22%,transparent);color:var(--bq-warn)}
.ninja.n-rest .badge,.ninja.n-done .badge{background:color-mix(in srgb,var(--bq-ok) 22%,transparent);color:var(--bq-ok)}
.ninja.n-pause .badge{background:color-mix(in srgb,var(--bq-cold) 22%,transparent);color:var(--bq-cold)}
.ninja .ninja-phase{opacity:0;fill:none;stroke-width:2.4;stroke-linecap:round}
.n-preheat .ninja-phase{opacity:1;stroke:#e8ac48;stroke-dasharray:5 13;animation:ninjaPace 1.8s linear infinite}
.n-cook .ninja-phase{opacity:1;stroke:#f87d39;stroke-dasharray:24 9;animation:ninjaPace 2.4s linear infinite}
.n-rest .ninja-phase,.n-done .ninja-phase{opacity:1;stroke:#45b983}
.n-pause .ninja-phase{opacity:1;stroke:#60aee3;stroke-dasharray:2 11}
@keyframes ninjaPace{to{stroke-dashoffset:-72}}
@media(prefers-reduced-motion:reduce){.ninja .ninja-phase{animation:none!important;transition:none!important}}
@keyframes bqpulse{50%{opacity:.45}}
@keyframes bqblink{50%{opacity:.15}}
@keyframes bqcoal{from{opacity:.55;fill:#d9480f}to{opacity:1;fill:#ffb347}}
@keyframes bqflame{from{transform:scale(.8,.7)}to{transform:scale(1.1,1.25)}}
@keyframes bqspark{0%{opacity:0;transform:translateY(0)}20%{opacity:.95}100%{opacity:0;transform:translate(3px,-16px)}}
@keyframes bqsteam{0%{opacity:0;transform:translateY(0)}25%{opacity:.55}100%{opacity:0;transform:translateY(-24px)}}
`;

  const TILE_OPTS = [['ambient', 'mdi:fire', 'show_ambient'], ['time', 'mdi:timer-sand', 'show_time'], ['battery', 'mdi:battery', 'show_battery'], ['signal', 'mdi:bluetooth-connect', 'show_signal']];
  const ENT = { ambient: 'entity_ambient', time: 'entity_time', battery: 'entity_battery', signal: 'entity_signal' };

  // scène : un barbecue (cuve, grille, braises, flammes) avec de 1 à 4 morceaux de viande piqués d'une sonde ; les câbles rejoignent le boîtier posé sur la tablette.
  // Une sonde : galet noir à anneau chromé et LED en carré arrondi (type iGrill Mini) ; plusieurs : barre avec une LED par sonde.
  // Le socle en bambou est vide : chaque sonde configurée est représentée à côté.
  // Les pastilles de température sont celles de la carte, pas des écrans du chargeur.
  const wireless = (m, n) => {
    const wood = m.second ? ['#c78f48', '#f8e5bc', '#ebc686'] : ['#92501f', '#eaba7c', '#ba7835'];
    return `<svg class="dev wireless" viewBox="0 0 260 220" role="img" aria-label="${m.label}">
     <defs>
      <linearGradient id="bamboo"><stop stop-color="${wood[0]}"/><stop offset=".08" stop-color="${wood[1]}"/><stop offset=".8" stop-color="${wood[2]}"/><stop offset="1" stop-color="${wood[0]}"/></linearGradient>
      <linearGradient id="steel"><stop stop-color="#595a60"/><stop offset=".3" stop-color="#fff"/><stop offset=".75" stop-color="#a6a9aa"/><stop offset="1" stop-color="#4e5258"/></linearGradient>
     </defs>
     <g transform="translate(${n === 1 ? 47 : 5} 8)">
      <rect width="50" height="204" rx="3" fill="url(#bamboo)"/>
      ${Array.from({ length: 20 }, (_, i) => `<path d="M${2 + i * 2.4} 2q${i % 3 - 1} 80 0 200" stroke="${i % 2 ? wood[0] : '#fff'}" opacity=".24" stroke-width="${.3 + i % 4 * .25}"/>`).join('')}
      <rect x="${m.second ? 6 : 11}" y="16" width="10" height="175" rx="5" fill="#361d11" opacity=".88"/>
      <path d="M1 154H49V185H1Z" fill="#502b0b" opacity=".37"/>
      <path d="M3 155h44" stroke="#583815" opacity=".5"/>
      ${m.second ? '<path d="M0 15h50" stroke="#e6e5dd" stroke-width="3"/>' : '<circle cx="36" cy="142" r="3" fill="#4b4444"/>'}
      <circle cx="36" cy="131" r="1.1" fill="#312e2c"/>
      <text x="25" y="198" text-anchor="middle" font-size="8" font-family="Arial,sans-serif" fill="#29221a">MEATER${m.second ? ' 2' : ''}+</text>
     </g>
     ${Array.from({ length: n }, (_, i) => {
       const x = n === 1 ? 128 : 57 + (i + .5) * 200 / n;
       return `<g class="p st-off" data-p="${i}" transform="translate(${x} 8)">
        <path d="M0 2L3.7 15V156H-3.7V15Z" fill="url(#steel)" stroke="#63656c" stroke-width=".5"/>
        <path d="M-4 64h8m-8 4h8" stroke="#47494d" stroke-width="1.3"/>
        <rect x="-4.5" y="145" width="9" height="${m.second ? 8 : 33}" rx="2" fill="#191b20"/>
        <rect x="-6" y="${m.second ? 153 : 177}" width="12" height="5" rx="2" fill="url(#steel)"/>
        <g transform="translate(${n === 1 ? 59 : 0} ${n === 1 ? 95 : 194})">
         <rect width="${n === 1 ? 86 : 47}" height="${n === 1 ? 50 : 27}" x="${n === 1 ? -43 : -23.5}" y="${n === 1 ? -25 : -13.5}" rx="9" fill="#19262f"/>
         <text class="reading" text-anchor="middle" font-family="Arial,sans-serif" font-size="${n === 1 ? 18 : 10}" y="1" fill="white">--</text>
         <rect class="led" x="-16" y="${n === 1 ? 11 : 6}" width="32" height="3" rx="1.5"/>
        </g>
       </g>`;
     }).join('')}
    </svg>`;
  };

  const SCENE = (n, model) => {
    if (model) return wireless(model, n);
    const pos = n === 1 ? [[100, 97, 34, 13]] : n === 2 ? [[76, 98, 25, 10], [124, 96, 25, 10]] : n === 3 ? [[62, 98, 19, 8], [100, 96, 19, 8], [138, 98, 19, 8]] : [[54, 98, 15, 7], [84, 96, 15, 7], [116, 96, 15, 7], [146, 98, 15, 7]];
    const bar = n > 1, hx = (i) => (bar ? 174 + (76 * (i + 0.5)) / n : 192);
    const food = pos.map(([cx, cy, rx, ry], i) => {
      const nx = cx + rx * 0.45, ny = cy - 4, hxp = cx + rx * 0.95, hyp = cy - 30 - (i % 2) * 4, ex = hx(i), ey = bar ? 100 : 124;
      return `<g class="food st-off" data-p="${i}">
        <ellipse class="glow" cx="${cx}" cy="${cy}" rx="${rx + 8}" ry="${ry + 6}"/>
        <ellipse class="meat" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#f4e3c8" stroke-opacity=".55" stroke-width="1.6"/>
        <path d="M${cx - rx * 0.5} ${cy - ry * 0.4}l${rx * 0.3} ${ry * 0.8}M${cx - rx * 0.1} ${cy - ry * 0.55}l${rx * 0.3} ${ry * 1.1}M${cx + rx * 0.3} ${cy - ry * 0.4}l${rx * 0.25} ${ry * 0.85}" stroke="#000" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/>
        <path class="steam" d="M${cx - 6} ${cy - 14}c-6-8 6-14 0-22"/><path class="steam s2" d="M${cx + 4} ${cy - 14}c-6-8 6-14 0-22"/><path class="steam s3" d="M${cx + 14} ${cy - 14}c-6-8 6-14 0-22"/>
        <circle class="spark" cx="${cx - 8}" cy="${cy - 4}" r="1.5"/><circle class="spark sp2" cx="${cx + 6}" cy="${cy - 6}" r="1.3"/><circle class="spark sp3" cx="${cx + 16}" cy="${cy - 3}" r="1.4"/>
        <path d="M${(cx + rx * 0.2).toFixed(1)} ${cy - 2}L${hxp.toFixed(1)} ${hyp}" stroke="url(#bqsteel)" stroke-width="3.2" stroke-linecap="round"/>
        <rect x="${(hxp - 3.5).toFixed(1)}" y="${hyp - 8}" width="7" height="9" rx="1.8" fill="#c0392b"/>
        <path d="M${hxp.toFixed(1)} ${hyp - 8}C${(hxp + 14).toFixed(1)} ${hyp - 44} ${(ex - 18).toFixed(1)} ${ey - 62} ${ex.toFixed(1)} ${ey}" stroke="#6d7279" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M${hxp.toFixed(1)} ${hyp - 8}C${(hxp + 14).toFixed(1)} ${hyp - 44} ${(ex - 18).toFixed(1)} ${ey - 62} ${ex.toFixed(1)} ${ey}" stroke="#e3e6e9" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="1.4 2.2"/></g>`;
    }).join('');
    const coals = [[56, 106], [70, 108], [86, 105], [102, 108], [118, 106], [134, 108], [146, 105], [78, 110], [126, 111]].map(([x, y], i) => `<circle class="coal" cx="${x}" cy="${y}" r="${3 + (i % 3)}" style="animation-delay:${-(i * 0.37).toFixed(2)}s"/>`).join('');
    const flames = [[64, 100], [92, 102], [120, 100], [144, 102]].map(([x, y], i) => `<path class="flame" d="M${x} ${y}c-5-8 4-12 0-20 9 5 10 14 0 20z" style="animation-delay:${-(i * 0.45).toFixed(2)}s"/>`).join('');
    const hub = bar
      ? `<rect x="170" y="100" width="84" height="34" rx="12" fill="url(#bqtop)" stroke="#9aa0a7" stroke-width="2"/>${pos.map((_, i) => `<g class="p st-off" data-p="${i}"><circle class="ledg" cx="${hx(i).toFixed(1)}" cy="117" r="9"/><circle class="led" cx="${hx(i).toFixed(1)}" cy="117" r="5"/><text x="${hx(i).toFixed(1)}" y="130" text-anchor="middle" font-size="7" font-weight="700" fill="#cfd4da" font-family="system-ui,sans-serif">${i + 1}</text></g>`).join('')}`
      : `<ellipse cx="212" cy="124" rx="29" ry="9" fill="#08090b"/><path d="M183 112v12c0 5 13 9 29 9s29-4 29-9v-12z" fill="#111317"/>
         <circle cx="212" cy="110" r="29" fill="url(#bqrim)"/><circle cx="212" cy="110" r="26" fill="url(#bqtop)"/>
         <g class="p st-off" data-p="0"><rect class="ledg ledo" x="198" y="96" width="28" height="28" rx="10"/><rect class="led ledo" x="198" y="96" width="28" height="28" rx="10"/></g>`;
    return `<svg class="dev" viewBox="0 0 260 220" role="img"><defs>
      <radialGradient id="bqtop" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#3a3d43"/><stop offset="1" stop-color="#0c0d10"/></radialGradient>
      <linearGradient id="bqrim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".5" stop-color="#8a9097"/><stop offset="1" stop-color="#d5d9dd"/></linearGradient>
      <linearGradient id="bqsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d949c"/><stop offset=".45" stop-color="#f1f3f5"/><stop offset="1" stop-color="#7c838b"/></linearGradient>
      <linearGradient id="bqbowl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1b1e"/><stop offset=".3" stop-color="#4a4d54"/><stop offset=".6" stop-color="#202226"/><stop offset="1" stop-color="#0f1012"/></linearGradient></defs>
      <ellipse cx="108" cy="212" rx="98" ry="6" fill="#000" opacity=".25"/>
      <!-- pieds, roues, tablette -->
      <path d="M52 168L40 208M148 168L162 208M100 184V206" stroke="#2a2c31" stroke-width="5" stroke-linecap="round"/>
      <circle cx="40" cy="208" r="4" fill="#111"/><circle cx="162" cy="208" r="4" fill="#111"/>
      <rect x="166" y="134" width="94" height="6" rx="3" fill="#3a3d43"/><path d="M178 140l-14 16" stroke="#2a2c31" stroke-width="4" stroke-linecap="round"/>
      <!-- cuve : bord, intérieur, braises, flammes, grille -->
      <path d="M26 104Q26 178 100 188Q174 178 174 104Z" fill="url(#bqbowl)"/>
      <path d="M62 150h76" stroke="#000" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="100" cy="104" rx="74" ry="17" fill="#2a2c31" stroke="#9aa0a7" stroke-width="2.6"/><ellipse cx="100" cy="105" rx="67" ry="13" fill="#0d0e10"/>
      <g>${coals}</g><g>${flames}</g>
      <path d="M40 100Q100 112 160 100M46 94Q100 105 154 94M54 108Q100 119 146 108" stroke="#9aa0a7" stroke-opacity=".75" stroke-width="1.4" fill="none"/>
      ${food}
      ${hub}</svg>`;
  };

  // Original vector front, proportioned to the OG901UK manufacturer's front image.
  // The physical display is intentionally blank: the card's tiles are not its LCD.
  const ninjaFront = () => `<svg class="dev ninja-front" viewBox="0 0 320 232" role="img" aria-label="Ninja Woodfire Pro Connect XL OG901UK">
    <defs>
      <linearGradient id="nw-lid" x2="0" y2="1"><stop stop-color="#7792a7"/><stop offset=".24" stop-color="#59778e"/><stop offset=".76" stop-color="#40596d"/><stop offset="1" stop-color="#283c4a"/></linearGradient>
      <linearGradient id="nw-body" x2="0" y2="1"><stop stop-color="#414444"/><stop offset=".25" stop-color="#1c2022"/><stop offset=".8" stop-color="#101314"/><stop offset="1" stop-color="#2e3031"/></linearGradient>
      <linearGradient id="nw-silver" x2="0" y2="1"><stop stop-color="#d5d9db"/><stop offset=".24" stop-color="#f5f5f3"/><stop offset=".57" stop-color="#a6adb0"/><stop offset=".82" stop-color="#747c80"/><stop offset="1" stop-color="#b9bec0"/></linearGradient>
      <radialGradient id="nw-dial"><stop stop-color="#d8dbdc"/><stop offset=".78" stop-color="#9ca4a8"/><stop offset=".84" stop-color="#f0f1ef"/><stop offset="1" stop-color="#575e61"/></radialGradient>
      <linearGradient id="nw-console" x2="0" y2="1"><stop stop-color="#242829"/><stop offset="1" stop-color="#090e10"/></linearGradient>
    </defs>
    <ellipse cx="160" cy="218" rx="140" ry="5" fill="#555" opacity=".14"/>
    <path d="M34 192H75L70 215H38Z M245 192H286L282 215H250Z" fill="#181b1d" stroke="#4e5355"/>
    <path d="M14 142L30 126H290L306 142L296 190Q293 200 279 201H41Q27 200 24 190Z" fill="url(#nw-body)" stroke="#323638" stroke-width="1.7"/>
    <path d="M30 192H290L281 201H39Z" fill="#60666a" opacity=".45"/>
    <path d="M21 65Q23 36 52 33L79 31H241L268 33Q297 36 299 65L296 129Q292 139 279 140H41Q28 139 24 129Z" fill="url(#nw-lid)" stroke="#34454e" stroke-width="1.5"/>
    <path d="M28 45Q38 33 64 34H256Q282 33 292 45L293 65V128L273 139H47L27 128V65Z" fill="none" stroke="#acc3d2" stroke-opacity=".32"/>
    <path d="M25 42L13 50Q7 63 9 91L13 126L30 136L48 136L44 49Z M295 42L307 50Q313 63 311 91L307 126L290 136L272 136L276 49Z" fill="url(#nw-body)" stroke="#22272a"/>
    <path d="M122 34L125 16Q126 12 133 12H187Q194 12 195 16L198 34Z" fill="url(#nw-body)" stroke="#3d4245"/>
    <path d="M126 15H194L191 24H129Z" fill="url(#nw-silver)"/>
    <path d="M130 25H190V34H130Z" fill="#2c3438"/>
    <path d="M136 26V33m8-7v7m8-7v7m8-7v7m8-7v7m8-7v7m8-7v7" stroke="#090e10" stroke-width="2"/>
    <text x="160" y="69" fill="#e5e8e9" font-size="19" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif" letter-spacing="-.7">NINJA</text>
    <text x="160" y="79" fill="#e2e6e8" font-size="7" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif" letter-spacing="1.6">WOODFIRE</text>
    <path d="M45 100H275L275 117H45Z" fill="#162023" opacity=".7"/>
    <rect x="37" y="94" width="246" height="20" rx="7" fill="url(#nw-silver)" stroke="#5c666d"/>
    <path d="M48 97H272" stroke="#f7f7f7" stroke-opacity=".6"/>
    <path d="M64 122H256" stroke="#9aafbb" stroke-opacity=".3"/>
    <path d="M44 144H276L282 182Q282 187 276 187H44Q38 187 38 182Z" fill="url(#nw-console)" stroke="#5e6263"/>
    <circle cx="53" cy="162" r="8" fill="#111719" stroke="#a2aaad"/>
    <path d="M53 156v6m-4-4a6 6 0 1 0 8 0" stroke="#c7ced0" stroke-width="1.2" fill="none"/>
    <g fill="#c1c9cc" font-size="4.4" font-family="Arial,sans-serif"><text x="69" y="154">GRILL</text><text x="69" y="163">SMOKER</text><text x="69" y="172">AIR CRISP</text><text x="95" y="154">ROAST</text><text x="95" y="163">BAKE</text><text x="95" y="172">DEHYDRATE</text></g>
    <rect x="128" y="149" width="75" height="31" rx="3" fill="#111f23" stroke="#506266"/>
    <path d="M135 151H198" stroke="#607575" opacity=".35"/>
    <g fill="#9ba9aa" font-size="4.5" font-family="Arial,sans-serif"><text x="137" y="177">TEMP</text><text x="184" y="177">TIME</text></g>
    <circle cx="225" cy="165" r="16" fill="url(#nw-dial)" stroke="#333a3d"/><circle cx="225" cy="165" r="12.5" fill="none" stroke="#a3a8a9" stroke-width=".5"/>
    <circle cx="263" cy="162" r="9" fill="#131719" stroke="#a2aaad"/>
    <path d="M260 158v8l6-4z" fill="#c2c8c9"/>
    <path d="M62 185H258" stroke="#777c7f" opacity=".35"/>
    <path class="ninja-phase" d="M48 226H272"/>
  </svg>`;

  class ApplianceBbqThermometerCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if (c?.model === NINJA) return {};
      return {
        _: 'battery signal', entity: 'sensor@temperature:internal', entity_ambient: 'sensor@temperature:ambient|ambient_temperature', entity_time: 'sensor:cook_time_remaining',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => /^sensor\./.test(i) && /(probe|grill|igrill|bbq|meat|meater|inkbird|barbecue|sonde)/i.test(i) && !/(battery|batterie|signal|rssi|ambient)/i.test(i)) || '', target: 70 };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      c=inkSafeConfig(c,inkModel(c.model,'bbq'));
      if(Object.hasOwn(reportedModels,c.model)){c={...c,device:undefined,target:undefined,target_controls:false,extra_controls:[],extra_tiles:[],tap_action:null,hold_action:null,double_tap_action:null,probes:Array.isArray(c.probes)?c.probes.slice(0,4).map(p=>typeof p==='string'?p:{entity:p?.entity,entity_status:p?.entity_status,name:p?.name}):undefined};}
      Object.values(this._tmr || {}).forEach(clearTimeout);
      this._c = { almost_margin: 10, over_margin: 8, battery_low: 20, graph_hours: 2, ...Object.fromEntries(TILE_OPTS.map(([, , o]) => [o, true])), ...c };
      if (c.model === NINJA) {
        // Read-only model: never inherit actuator actions or controls from a previous model's config.
        for (const k of ['extra_controls', 'extra_tiles', 'tap_action', 'hold_action', 'double_tap_action']) delete this._c[k];
      }
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    disconnectedCallback() { clearInterval(this._timer); Object.values(this._tmr || {}).forEach(clearTimeout); }
    connectedCallback() { this._timer = setInterval(() => { if (this._c && this._hass) this._render(); }, 30000); } // temps restant

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _toC(v, unit) { return /f/i.test(unit) ? (v - 32) / 1.8 : v; }

    // sondes : liste probes [{ entity, name, target }] (1 à 4), sinon entity + target
    _probes() {
      const c = this._c, raw = Array.isArray(c.probes) && c.probes.length ? c.probes : [{ entity: c.entity, target: c.target, name: c.probe_name }];
      return raw.slice(0, MAXP).map((p) => (typeof p === 'string' ? { entity: p } : p || {}));
    }
    // consigne : un nombre, un nombre en texte, ou une entité (number, input_number, sensor)
    _target(p, unit) {
      const v = p.target;
      if (v == null || v === '') return NaN;
      if (typeof v === 'number') return v;
      const s = String(v).trim();
      if (/^[a-z_]+\.[a-z0-9_]+$/i.test(s)) { const n = this._num(s); return isNaN(n) ? NaN : n; }
      const n = parseFloat(s.replace(',', '.')); return isFinite(n) ? n : NaN;
    }
    _probeState(t, T, unit) {
      const tC = this._toC(t, unit), TC = this._toC(T, unit), almost = Number(this._c.almost_margin) || 10, over = Number(this._c.over_margin) || 8;
      if (isNaN(tC)) return 'off';
      if (isNaN(TC)) return 'measure';
      return tC >= TC + over ? 'over' : tC >= TC ? 'ready' : tC >= TC - almost ? 'almost' : 'cooking';
    }
    // temps restant : minutes / secondes / heures, durée « h:mm:ss » ou horodatage de fin
    _remaining(id) {
      const s = this._st(id); if (!this._ok(s)) return NaN;
      const raw = String(s.state).trim(), u = this._unit(id, '');
      if (/^\d+:\d{1,2}(:\d{1,2})?$/.test(raw)) { const [a, b, d = 0] = raw.split(':').map(Number); return a * 60 + b + d / 60; }
      if (/\d{4}-\d{2}-\d{2}T/.test(raw)) { const t = Date.parse(raw); return isFinite(t) ? Math.max(0, (t - Date.now()) / 60000) : NaN; }
      const n = parseFloat(raw.replace(',', '.')); if (!isFinite(n)) return NaN;
      return /^h/i.test(u) ? n * 60 : /^s/i.test(u) ? n / 60 : n;
    }
    // consigne réglable : entité number / input_number ; bornes et pas lus sur l'entité
    _adj(p) {
      if (this._c.model === NINJA) return null;
      const v = typeof p.target === 'string' ? p.target.trim() : '', m = /^(number|input_number)\.[a-z0-9_]+$/i.exec(v), st = m && this._st(v);
      if (!st || !this._ok(st) || this._c.target_controls === false || this._c.compact === true) return null;
      const a = st.attributes || {}, num = (x, d) => (isFinite(parseFloat(x)) ? parseFloat(x) : d);
      return { id: v, domain: m[1].toLowerCase(), min: num(a.min, 0), max: num(a.max, 300), step: num(a.step, 1) > 0 ? num(a.step, 1) : 1 };
    }
    _clamp(a, v) { const k = Math.round((v - a.min) / a.step), d = (String(a.step).split('.')[1] || '').length; return Math.max(a.min, Math.min(a.max, Number((a.min + k * a.step).toFixed(d)))); }
    _showPend(i) { const el = this._root.querySelector(`.tile[data-k="probe${i + 1}"] .tt`), p = this._probes()[i], u = this._unit(p.entity, '°C'); if (el) el.textContent = `${this._t('target')} ${this._fmt(this._pend[i], 1)} ${u}`; }
    // + / − : valeur affichée tout de suite, écrite une seule fois après 700 ms sans clic
    _step(i, dir) {
      const p = this._probes()[i], a = p && this._adj(p); if (!a) return;
      const cur = this._pend[i] ?? this._num(a.id); if (isNaN(cur)) return;
      this._pend[i] = this._clamp(a, cur + dir * a.step); this._showPend(i);
      clearTimeout(this._tmr[i]); this._tmr[i] = setTimeout(() => this._send(i, this._pend[i]), 700);
    }
    _send(i, v) {
      const p = this._probes()[i], a = p && this._adj(p); if (!a || !isFinite(v)) return;
      clearTimeout(this._tmr[i]);
      this._hass.callService(a.domain, 'set_value', { entity_id: a.id, value: this._clamp(a, v) });
      setTimeout(() => { delete this._pend[i]; if (this._root) this._render(); }, 1500);
    }
    _dur(m) { if (isNaN(m)) return '--'; const r = Math.round(m); return r < 60 ? `${r} min` : `${Math.floor(r / 60)} h ${String(r % 60).padStart(2, '0')}`; }

    _compute() {
      const probes = this._probes().map((p, i) => {
        const unit = this._unit(p.entity, '°C'), t = this._num(p.entity), tg = this._target(p, unit);
        const st = this._probeState(t, tg, unit);
        return { ...p, i, unit, t, tg, st, name: p.name || (this._probes().length > 1 ? `${this._t('probe')} ${i + 1}` : this._t('probe')) };
      });
      const worst = probes.reduce((a, p) => (ORDER.indexOf(p.st) > ORDER.indexOf(a) ? p.st : a), 'off');
      const known = probes.some((p) => !isNaN(p.t)) || ['entity_ambient', 'entity_time'].some((k) => this._ok(this._st(this._c[k])));
      return { probes, st: known ? worst : 'unavailable' };
    }

    _build(n) {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="bqtitle"></div><div class="badge" id="bqbadge"></div></div>
        <div class="body">${SCENE(Math.max(1, Math.min(MAXP, n)), MODELS.get(this._c.model))}
          <div class="tiles">${Array.from({ length: n }, (_, i) => `<div class="tile hide" data-k="probe${i + 1}"><div class="l"><ha-icon icon="mdi:thermometer-probe"></ha-icon><span class="lbl"></span></div><div class="v"></div><div class="s"><button type="button" class="tb m" hidden>−</button><span class="tt"></span><button type="button" class="tb p" hidden>+</button></div><input class="tr" type="range" hidden></div>`).join('')}
          ${TILE_OPTS.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        </div><svg class="graph" id="bqgraph" viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true"><line class="t" id="bqgt" x1="0" x2="300" y1="0" y2="0"/><polyline class="a" id="bqga" points=""/></svg></ha-card>`;
      const first = this._probes()[0];
      window.applianceBindIllus(this, root.querySelector('svg.dev'), () => this._more(first && first.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k, m = /^probe(\d)$/.exec(k);
        this._more(m ? (this._probes()[Number(m[1]) - 1] || {}).entity : this._c[ENT[k]]);
      }));
      this._pend = {}; this._open = {}; this._tmr = {};
      root.querySelectorAll('.tile[data-k^="probe"]').forEach((el) => {
        const i = Number(el.dataset.k.slice(5)) - 1, stop = (e) => e.stopPropagation();
        el.querySelectorAll('.tb,.tr').forEach((x) => { x.addEventListener('click', stop); x.addEventListener('keydown', stop); });
        el.querySelector('.tb.m').addEventListener('click', () => this._step(i, -1));
        el.querySelector('.tb.p').addEventListener('click', () => this._step(i, 1));
        el.querySelector('.tt').addEventListener('click', (e) => { if (!el.querySelector('.s').classList.contains('ctl')) return; e.stopPropagation(); this._open[i] = !this._open[i]; this._render(); });
        const tr = el.querySelector('.tr');
        tr.addEventListener('input', () => { this._pend[i] = Number(tr.value); this._drag = true; this._showPend(i); }); // pendant le glissement : affichage seul
        tr.addEventListener('change', () => { this._drag = false; this._send(i, Number(tr.value)); }); // relâché : une seule écriture (BLE)
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._n = n; this._built = true;
    }

    _ninjaEntity(key, domain = 'sensor') {
      const id = this._c['entity_ninja_' + key];
      if (typeof id !== 'string' || !new RegExp('^' + domain + '\\.[a-z0-9_]+$').test(id)) return null;
      const s = this._st(id);
      return this._ok(s) && String(s.state).trim() ? s : null;
    }
    _ninjaNumber(s, allowed) {
      const unit = s?.attributes?.unit_of_measurement;
      const raw = String(s?.state ?? '').trim().replace(',', '.');
      const value = /^-?\d+(?:\.\d+)?$/.test(raw) ? Number(raw) : NaN;
      return allowed.includes(unit) && Number.isFinite(value) ? { value, unit } : null;
    }
    _renderNinja() {
      const c = this._c;
      if (!this._built || !this._root?.querySelector('.ninja-front')) {
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
        root.innerHTML = `<style>${CSS}</style><ha-card class="ninja">
          <div class="head"><div class="title" id="bqtitle"></div><div class="badge" id="bqbadge"></div></div>
          <div class="body">${ninjaFront()}<div class="tiles">
          ${NINJA_FIELDS.map(([k, icon]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${icon}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}
          </div></div></ha-card>`;
        this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._n = -1;
      }
      const r = this._root, states = Object.fromEntries(NINJA_FIELDS.map(([k, , d]) => [k, this._ninjaEntity(k, d)]));
      const grill = String(states.grill_state?.state ?? '').trim().toLowerCase();
      const lid = states.lid?.state;
      const phase = states.progress?.attributes?.phase;
      // Reported grill state is authoritative. An explicit pause, open lid, or contradictory cook state
      // suppresses motion. A separate HA phase sensor alone never proves heating.
      const cook = String(states.cook_state?.state ?? '').trim().toLowerCase();
      const preheat = NINJA_PREHEAT.has(grill), cooking = NINJA_COOK.has(grill);
      const contradiction = (preheat && NINJA_COOK.has(cook)) || (cooking && NINJA_PREHEAT.has(cook))
        || ((preheat || cooking) && (NINJA_REST.has(cook) || NINJA_IDLE.has(cook) || cook === 'done'));
      const state = !states.grill_state ? 'unavailable' :
        NINJA_PAUSE.has(grill) || NINJA_PAUSE.has(cook) || (lid === 'on' && (preheat || cooking)) ? 'n-pause' :
        contradiction ? 'n-neutral' : preheat ? 'n-preheat' : cooking ? 'n-cook' :
        NINJA_REST.has(grill) ? 'n-rest' : grill === 'done' ? 'n-done' : 'n-neutral';
      this._card.className = `ninja ${state}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      r.getElementById('bqtitle').textContent = c.name || 'Ninja Woodfire Pro Connect XL';
      const badge = r.getElementById('bqbadge');
      badge.textContent = states.grill_state ? String(states.grill_state.state) : this._t('unavailable');
      badge.style.display = c.show_status === false ? 'none' : '';
      const progress = this._ninjaNumber(states.progress, ['%']);
      const time = this._ninjaNumber(states.remaining, ['s']);
      const values = {
        grill_state: states.grill_state?.state, cook_state: states.cook_state?.state, mode: states.mode?.state,
        lid: lid === 'on' ? this._t('ninja_open') : lid === 'off' ? this._t('ninja_closed') : null,
        remaining: time && time.value >= 0 ? (time.value < 60 ? `${this._fmt(time.value, 1)} s` : this._dur(time.value / 60)) : null,
        progress: progress && progress.value >= 0 && progress.value <= 100 && ['preheat', 'cooking', 'rest'].includes(phase) ?
          `${this._fmt(progress.value, 1)}% · ${phase}` : null,
      };
      for (const k of ['grill_temp', 'probe_1', 'probe_2']) {
        const n = this._ninjaNumber(states[k], ['°C', '°F']);
        values[k] = n ? `${this._fmt(n.value, 1)} ${n.unit}` : null;
      }
      for (const [k] of NINJA_FIELDS) {
        const el = r.querySelector(`.tile[data-k="${k}"]`);
        el.classList.toggle('hide', !c['entity_ninja_' + k]);
        el.querySelector('.lbl').textContent = this._l('ninja_' + k);
        el.querySelector('.v').textContent = values[k] ?? '--';
      }
    }

    _sonoffReadout(profile) {
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      const read=(id,pattern)=>typeof id==='string'&&pattern.test(id)&&/^[a-z_]+\.[a-z0-9_]+$/.test(id)?this._hass.states[id]:undefined;
      const missing=s=>!s||s.state==='unavailable'?'unavailable':'unknown';
      const decimal=v=>typeof v==='string'&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v.trim())?Number(v):NaN;
      const show=(art,state,badge,level,details)=>{
        if(!this._built){
          root.innerHTML=`<style>ha-card{display:grid;justify-items:center;gap:6px;padding:12px;box-sizing:border-box;text-align:center;overflow-wrap:anywhere}
            svg{width:min(100%,${c.compact?138:210}px)}output{white-space:pre-line;font-variant-numeric:tabular-nums}
            @media(prefers-reduced-motion:no-preference){.lit{transition:${c.animations===false?'none':'opacity .22s,fill .22s'}}}</style>
            <ha-card><strong></strong><svg aria-hidden="true" data-view="front" viewBox="0 0 160 134">${art}</svg>
            <span role="status"></span><output></output></ha-card>`;
          this._built=true;
        }
        root.querySelector('strong').textContent=c.name||profile[0];
        const el=root.querySelector('span');el.textContent=badge;el.dataset.state=state;
        const luminous=root.querySelector('.lit');if(luminous)luminous.style.opacity=String(level);
        root.querySelector('output').textContent=details;
      };
      const rows=this._probes().map((p,i)=>{
        const s=read(p.entity,/^sensor\./),a=s?.attributes,unit=a?.unit_of_measurement,value=decimal(s?.state);
        const status=read(p.entity_status,/^sensor\./);
        const good=!p.entity_status||status?.state==='ok';
        const actual=good&&!a?.assumed_state&&Number.isFinite(value)&&['°C','°F'].includes(unit)&&(!a.device_class||a.device_class==='temperature');
        const reason=['not_connected','too_low','too_high','invalid'].includes(status?.state)?status.state:this._t(missing(good?s:status));
        return {actual,label:this._t('probe')+' '+(i+1)+' · '+(actual?value+' '+unit:reason),v:actual?value+' '+unit:''};
      });
      const art=`<defs><linearGradient id="bq" x2=".65" y2="1"><stop stop-color="#606063"/><stop offset=".23" stop-color="#303133"/><stop offset=".82" stop-color="#18191b"/><stop offset="1" stop-color="#414243"/></linearGradient>
      <linearGradient id="lcd" x2=".1" y2="1"><stop stop-color="#747f78"/><stop offset="1" stop-color="#bbc4b9"/></linearGradient></defs>
      <path d="M76 30C76 19 68 3 80 3S84 19 84 30" fill="none" stroke="#323234" stroke-width="3"/>
      <rect x="46" y="29" width="68" height="100" rx="13" fill="url(#bq)" stroke="#19191b"/>
      <rect x="48" y="31" width="64" height="96" rx="11" fill="none" stroke="#ffffff24"/>
      <text x="80" y="40" text-anchor="middle" font-size="5" fill="#d4d4d5">Sonoff</text>
      <rect x="56" y="45" width="48" height="38" rx="9" fill="url(#lcd)" stroke="#101111" stroke-width="2"/>
      <text class="lcd" x="80" y="68" text-anchor="middle" font-size="9" fill="#26302b"></text>
      <rect x="72" y="96" width="16" height="16" rx="6" fill="#252626" stroke="#d9d9d9" stroke-width="1.6"/>`;
      const state=rows.some(x=>x.actual)?'measure':rows.some(x=>x.label.endsWith(this._t('unknown')))?'unknown':'unavailable';
      show(art,state,this._t(state),0,rows.map(x=>x.label).join('\n'));
      root.querySelector('.lcd').textContent=rows[0]?.v||'';
    }

    _render() {
      if(Object.hasOwn(reportedModels,this._c.model))return this._sonoffReadout(reportedModels[this._c.model]);
      const ink=inkModel(this._c.model,'bbq');if(ink){
        inkRender(this,ink);
        // No actual mapped probe remains: clear the symbolic display's sample cue immediately.
        if(this._card?.dataset.known==='false')this.shadowRoot.querySelector('[data-ink="probe1"]')?.classList.remove('ink-change');
        return;
      }
      if (this._c.model === NINJA) return this._renderNinja();
      const c = this._c, { probes, st } = this._compute();
      if (!this._built || this._n !== probes.length) this._build(probes.length);
      const r = this._root, card = this._card;
      card.className = `${st}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      r.getElementById('bqtitle').textContent = c.name || MODELS.get(c.model)?.label || this._t('name');
      const badge = r.getElementById('bqbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      // LED et morceau de viande de chaque sonde : la viande passe du cru au cuit selon la progression vers la cible
      const svg = r.querySelector('svg.dev'), mix = (a, b, k) => Math.round(a + (b - a) * k);
      probes.forEach((p, i) => {
        const g = svg.querySelector(`.p[data-p="${i}"]`), f = svg.querySelector(`.food[data-p="${i}"]`);
        if (g) { g.setAttribute('class', `p st-${p.st}`); g.style.setProperty('--c', LED[p.st]); }
        const reading = g?.querySelector('.reading');
        if (reading) {
          reading.textContent = isFinite(p.t) ? `${this._fmt(p.t, 1)}${p.unit}` : '--';
          const limit = probes.length > 1 ? 42 : 78;
          reading.removeAttribute('textLength');
          if (reading.getComputedTextLength() > limit) {
            reading.setAttribute('textLength', limit);
            reading.setAttribute('lengthAdjust', 'spacingAndGlyphs');
          }
          g.style.setProperty('--c', { measure: '#56c7ff', cooking: '#ff863e', ready: '#47df91' }[p.st] || LED[p.st]);
        }
        if (f) {
          f.setAttribute('class', `food st-${p.st}`);
          const k = !isNaN(p.t) && !isNaN(p.tg) ? Math.max(0, Math.min(1, (this._toC(p.t, p.unit) - 20) / Math.max(1, this._toC(p.tg, p.unit) - 20))) : 0, ch = p.st === 'over' ? 0.55 : 0;
          f.style.setProperty('--bq-meat', `rgb(${mix(mix(201, 126, k), 52, ch)},${mix(mix(83, 79, k), 36, ch)},${mix(mix(74, 54, k), 28, ch)})`);
        }
      });
      const p0 = probes[0];
      // tuiles : une par sonde (température et consigne), puis ambiante, temps restant, batterie, signal
      probes.forEach((p, i) => {
        const el = r.querySelector(`.tile[data-k="probe${i + 1}"]`); if (!el) return;
        el.className = `tile ${p.st}`;
        el.querySelector('.lbl').textContent = p.name;
        const small = document.createElement('small'); small.textContent = isNaN(p.t) ? '' : p.unit;
        el.querySelector('.v').replaceChildren(this._fmt(p.t, 1), small);
        const a = this._adj(p), pend = this._pend && this._pend[i] != null ? this._pend[i] : p.tg;
        el.querySelector('.tt').textContent = isNaN(pend) ? '' : `${this._t('target')} ${this._fmt(pend, a ? 1 : 0)} ${p.unit}`;
        el.querySelector('.s').classList.toggle('ctl', !!a);
        el.querySelectorAll('.tb').forEach((b) => { b.hidden = !a; });
        const tr = el.querySelector('.tr'); tr.hidden = !a || !this._open[i];
        el.querySelector('.tb.m').setAttribute('aria-label', this._t('target_minus')); el.querySelector('.tb.p').setAttribute('aria-label', this._t('target_plus'));
        if (a) { tr.min = a.min; tr.max = a.max; tr.step = a.step; if (!this._drag) tr.value = pend; }
        el.classList.toggle('hide', !p.entity);
      });
      const bat = this._num(c.entity_battery), sg = this._st(c.entity_signal), rem = this._remaining(c.entity_time);
      const V = {
        ambient: [c.entity_ambient, this._fmt(this._num(c.entity_ambient), 0), this._unit(c.entity_ambient, '°C')],
        time: [c.entity_time, this._dur(rem), ''],
        battery: [c.entity_battery, this._fmt(bat, 0), this._unit(c.entity_battery, '%')],
        signal: [c.entity_signal, this._ok(sg) && isNaN(this._num(c.entity_signal)) ? String(sg.state) : this._fmt(this._num(c.entity_signal), 0), isNaN(this._num(c.entity_signal)) ? '' : this._unit(c.entity_signal, '%')],
      };
      TILE_OPTS.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', k === 'battery' && !isNaN(bat) && bat < Number(c.battery_low));
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
      this._graph(p0);
    }

    // historique de la première sonde (option show_graph) : relu au plus toutes les 60 s
    _graph(p) {
      const g = this._root.getElementById('bqgraph'), c = this._c, on = c.show_graph === true && c.compact !== true && p && p.entity;
      g.classList.toggle('on', !!on);
      if (!on || !this._hass || typeof this._hass.callWS !== 'function') return;
      const now = Date.now(); if (this._gAt && now - this._gAt < 60000) return;
      this._gAt = now;
      const hrs = Math.max(0.25, Number(c.graph_hours) || 2);
      this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(now - hrs * 3600e3).toISOString(), end_time: new Date(now).toISOString(), entity_ids: [p.entity], minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((res) => {
          const pts = ((res && res[p.entity]) || []).map((x) => ({ t: (x.lu ?? x.lc) * 1000, v: parseFloat(String(x.s).replace(',', '.')) })).filter((x) => isFinite(x.t) && isFinite(x.v));
          if (pts.length < 2 || !this._root) return;
          const vs = pts.map((x) => x.v).concat(isNaN(p.tg) ? [] : [p.tg]), lo = Math.min(...vs), hi = Math.max(...vs), sp = Math.max(1, hi - lo), t0 = now - hrs * 3600e3;
          const X = (t) => Math.max(0, Math.min(300, ((t - t0) / (now - t0)) * 300)), Y = (v) => 42 - ((v - lo) / sp) * 38;
          this._root.getElementById('bqga').setAttribute('points', pts.map((x) => `${X(x.t).toFixed(1)},${Y(x.v).toFixed(1)}`).join(' '));
          const gt = this._root.getElementById('bqgt'); gt.style.display = isNaN(p.tg) ? 'none' : ''; gt.setAttribute('y1', Y(p.tg).toFixed(1)); gt.setAttribute('y2', Y(p.tg).toFixed(1));
        }).catch(() => {});
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceBbqThermometerCard);

  /* ---- éditeur visuel ---- */
  class ApplianceBbqThermometerCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const changed=this._c.model!==e.detail.value.model;this._c = e.detail.value;if(changed)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const tr = { f_model: window.applianceEditorLabel('mini_pc_model', this._hass), ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const num = (name, def, min, max, step, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', unit_of_measurement: unit } } });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const ninja = this._c.model === NINJA;
      this._form.schema = [
        ...(ninja ? [] : [{ name: 'device', selector: { device: { multiple: true } } }]),
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'model', default: 'default', selector: { select: { mode: 'dropdown', options: [
          { value: 'default', label: tr.name }, ...Array.from(MODELS, ([value, m]) => ({ value, label: m.label })), ...inkOptions('bbq'),...Object.entries(reportedModels).map(([value,[label]])=>({value,label})),
        ] } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        ...(ninja ? NINJA_FIELDS.map(([k, , domain]) => ent('entity_ninja_' + k, domain)) : [
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', 'sensor'), { name: 'target', selector: { text: {} } }, { name: 'probes', selector: { object: {} } },
        ent('entity_ambient', 'sensor'), ent('entity_time', ['sensor', 'input_number']), ent('entity_battery', 'sensor'), ent('entity_signal', 'sensor'),
        { type: 'grid', name: '', schema: [num('almost_margin', 10, 1, 50, 1, '°C'), num('over_margin', 8, 1, 50, 1, '°C'), num('battery_low', 20, 1, 100, 1, '%')] },
        { type: 'grid', name: '', schema: [bool('show_graph', false), num('graph_hours', 2, 0.25, 24, 0.25, 'h')] },
        bool('target_controls', true),
        ...window.applianceActionFields,
        ]),
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), ...(ninja ? [] : TILE_OPTS.map(([, , o]) => bool(o))), bool('animations')] },
      ];
      if(inkModel(this._c.model,'bbq'))this._form.schema=[
        ...this._form.schema.filter(f=>['device','name','model','illustration_size','transparent','entity','probes'].includes(f.name)),bool('animations'),window.applianceLanguageField(T)
      ];
      if(Object.hasOwn(reportedModels,this._c.model)){
        const modelField=this._form.schema.find(x=>x.name==='model');
        this._form.schema=[modelField,{name:'name',selector:{text:{}}},ent('entity','sensor'),{name:'probes',selector:{object:{}}},bool('compact',false),bool('animations'),window.applianceLanguageField(T)];
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => (s.name?.startsWith('entity_ninja_') ? tr[s.name.replace(/^entity_ninja_/, 'ninja_')] : null) || tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceBbqThermometerCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Thermomètre de barbecue / sonde de cuisson animé : une ou plusieurs sondes, LED d\'état (bleu, orange, vert, rouge), température et consigne par sonde, température du gril, temps restant, batterie, signal, historique.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/bbq-thermometer.md',
  });
})();
