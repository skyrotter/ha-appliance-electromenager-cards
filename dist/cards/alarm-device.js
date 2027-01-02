/* « Alarm devices » card — custom:appliance-alarm-device-card
 * The small devices of an alarm that have no card of their own: key fob, alarm keypad, alarm hub and relay (UniFi Protect).
 * The drawing shows what Home Assistant knows: the button that was pressed, on the device itself, for a few seconds; the inputs and outputs
 * on their terminals; status, battery, alarm and settings as marks beside it. The card only shows: it never arms, disarms or switches. */
(() => {
  const TAG = 'appliance-alarm-device-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Alarm keypad, key fob, hub and relay","last_event":"Last event","link":"Connection","inputs":"Inputs active","outputs":"Outputs on","alarm":"Alarm","f_entity_event":"Buttons or events (one or several)","f_event_seconds":"How long an event is shown (s)","f_entity_status":"Status of the device (sensor)","f_entity_alarm":"Alarm panel it belongs to (shown only)","f_inputs":"Inputs, in the order of the terminals","f_outputs":"Outputs, in the order of the terminals (shown only)","ready":"Ready","unavailable":"Unavailable","unknown":"Unknown","battery":"Battery","f_entity_battery":"Battery sensor","f_battery_low":"Low battery alert below (%)","f_indicators":"Settings shown as icons (several)","f_model":"Drawing","f_compact":"Compact layout","tamper":"Tamper","backup_low":"Backup battery low","backup_critical":"Backup battery critical","backup_off":"Backup battery disconnected","zone_fault":"Zone fault","offline":"Offline","battery_low":"Low battery","abode_on":"On","abode_off":"Off","abode_battery_low":"Low battery","disarmed":"Not armed","armed_home":"Armed · Home","armed_away":"Armed · Away","connected":"Connected","disconnected":"Offline","abode_battery_backup":"Battery · Backup","battery_normal":"Battery: OK","reported_clear":"Off","temperature":"Temperature"},"cs":{"name":"Klávesnice, ovladač, ústředna a relé alarmu","last_event":"Poslední událost","link":"Spojení","inputs":"Aktivní vstupy","outputs":"Aktivní výstupy","alarm":"Alarm","f_entity_event":"Tlačítka nebo události (jedna či více)","f_event_seconds":"Jak dlouho se událost zobrazuje (s)","f_entity_status":"Stav zařízení (senzor)","f_entity_alarm":"Příslušný ovládací panel alarmu (jen zobrazení)","f_inputs":"Vstupy v pořadí svorek","f_outputs":"Výstupy v pořadí svorek (jen zobrazení)","ready":"Připraveno","unavailable":"Nedostupné","unknown":"Neznámé","battery":"Baterie","f_entity_battery":"Senzor baterie","f_battery_low":"Upozornění na slabou baterii pod (%)","f_indicators":"Nastavení zobrazená jako ikony (více)","f_model":"Kresba","f_compact":"Kompaktní rozložení","tamper":"Sabotáž","backup_low":"Slabá záložní baterie","backup_critical":"Záložní baterie kritická","backup_off":"Záložní baterie odpojena","zone_fault":"Porucha zóny","offline":"Offline","battery_low":"Slabá baterie","abode_on":"Zapnuto","abode_off":"Vypnuto","abode_battery_low":"Slabá baterie","disarmed":"Nezajištěno","armed_home":"Zajištěno · Doma","armed_away":"Zajištěno · Pryč","connected":"Připojeno","disconnected":"Offline","abode_battery_backup":"Baterie · Záloha","battery_normal":"Baterie: OK","reported_clear":"Vypnuto","temperature":"Teplota"},"da":{"name":"Alarmtastatur, fjernbetjening, hub og relæ","last_event":"Seneste hændelse","link":"Forbindelse","inputs":"Aktive indgange","outputs":"Aktive udgange","alarm":"Alarm","f_entity_event":"Knapper eller hændelser (en eller flere)","f_event_seconds":"Hvor længe en hændelse vises (s)","f_entity_status":"Enhedens status (sensor)","f_entity_alarm":"Tilhørende alarmpanel (kun visning)","f_inputs":"Indgange i klemmernes rækkefølge","f_outputs":"Udgange i klemmernes rækkefølge (kun visning)","ready":"Klar","unavailable":"Utilgængelig","unknown":"Ukendt","battery":"Batteri","f_entity_battery":"Batterisensor","f_battery_low":"Advarsel om lavt batteri under (%)","f_indicators":"Indstillinger vist som ikoner (flere)","f_model":"Tegning","f_compact":"Kompakt visning","tamper":"Sabotage","backup_low":"Lavt backupbatteri","backup_critical":"Backupbatteri kritisk","backup_off":"Backupbatteri frakoblet","zone_fault":"Zonefejl","offline":"Offline","battery_low":"Lavt batteri","abode_on":"Tændt","abode_off":"Slukket","abode_battery_low":"Lavt batteri","disarmed":"Ikke aktiveret","armed_home":"Aktiveret · Hjemme","armed_away":"Aktiveret · Ude","connected":"Forbundet","disconnected":"Offline","abode_battery_backup":"Batteri · Nødstrøm","battery_normal":"Batteri: OK","reported_clear":"Slukket","temperature":"Temperatur"},"de":{"name":"Alarmtastatur, Handsender, Zentrale und Relais","last_event":"Letztes Ereignis","link":"Verbindung","inputs":"Aktive Eingänge","outputs":"Aktive Ausgänge","alarm":"Alarm","f_entity_event":"Tasten oder Ereignisse (eines oder mehrere)","f_event_seconds":"Anzeigedauer eines Ereignisses (s)","f_entity_status":"Status des Geräts (Sensor)","f_entity_alarm":"Zugehörige Alarmanlage (nur Anzeige)","f_inputs":"Eingänge in der Reihenfolge der Klemmen","f_outputs":"Ausgänge in der Reihenfolge der Klemmen (nur Anzeige)","ready":"Bereit","unavailable":"Nicht verfügbar","unknown":"Unbekannt","battery":"Batterie","f_entity_battery":"Batteriesensor","f_battery_low":"Warnung bei schwacher Batterie unter (%)","f_indicators":"Einstellungen als Symbole (mehrere)","f_model":"Zeichnung","f_compact":"Kompaktes Layout","tamper":"Sabotage","backup_low":"Notstromakku schwach","backup_critical":"Notstromakku kritisch","backup_off":"Notstromakku getrennt","zone_fault":"Zonenstörung","offline":"Offline","battery_low":"Batterie schwach","abode_on":"Ein","abode_off":"Aus","abode_battery_low":"Batterie schwach","disarmed":"Nicht scharf","armed_home":"Scharf · Zuhause","armed_away":"Scharf · Abwesend","connected":"Verbunden","disconnected":"Offline","abode_battery_backup":"Batterie · Notstrom","battery_normal":"Batterie: OK","reported_clear":"Aus","temperature":"Temperatur"},"es":{"name":"Teclado, mando, central y relé de alarma","last_event":"Último evento","link":"Conexión","inputs":"Entradas activas","outputs":"Salidas activas","alarm":"Alarma","f_entity_event":"Botones o eventos (uno o varios)","f_event_seconds":"Tiempo que se muestra un evento (s)","f_entity_status":"Estado del dispositivo (sensor)","f_entity_alarm":"Panel de alarma asociado (solo visualización)","f_inputs":"Entradas, en el orden de los bornes","f_outputs":"Salidas, en el orden de los bornes (solo visualización)","ready":"Lista","unavailable":"No disponible","unknown":"Desconocido","battery":"Batería","f_entity_battery":"Sensor de batería","f_battery_low":"Aviso de batería baja por debajo de (%)","f_indicators":"Ajustes mostrados como iconos (varios)","f_model":"Dibujo","f_compact":"Diseño compacto","tamper":"Sabotaje","backup_low":"Batería de respaldo baja","backup_critical":"Batería de respaldo crítica","backup_off":"Batería de respaldo desconectada","zone_fault":"Fallo de zona","offline":"Sin conexión","battery_low":"Batería baja","abode_on":"Encendida","abode_off":"Apagada","abode_battery_low":"Batería baja","disarmed":"Desactivada","armed_home":"Activada · En casa","armed_away":"Activada · Fuera","connected":"Conectada","disconnected":"Sin conexión","abode_battery_backup":"Batería · Respaldo","battery_normal":"Batería: OK","reported_clear":"Apagado","temperature":"Temperatura"},"fr":{"name":"Clavier, télécommande, centrale et relais d'alarme","last_event":"Dernier événement","link":"Connexion","inputs":"Entrées actives","outputs":"Sorties actives","alarm":"Alarme","f_entity_event":"Boutons ou événements (un ou plusieurs)","f_event_seconds":"Durée d'affichage d'un événement (s)","f_entity_status":"État de l'appareil (capteur)","f_entity_alarm":"Panneau d'alarme associé (affichage seul)","f_inputs":"Entrées, dans l'ordre des bornes","f_outputs":"Sorties, dans l'ordre des bornes (affichage seul)","ready":"Prêt","unavailable":"Indisponible","unknown":"Inconnu","battery":"Batterie","f_entity_battery":"Capteur de batterie","f_battery_low":"Alerte batterie faible sous (%)","f_indicators":"Réglages affichés en icônes (plusieurs)","f_model":"Dessin","f_compact":"Disposition compacte","tamper":"Sabotage","backup_low":"Batterie de secours faible","backup_critical":"Batterie de secours critique","backup_off":"Batterie de secours débranchée","zone_fault":"Défaut de zone","offline":"Hors ligne","battery_low":"Pile faible","abode_on":"Marche","abode_off":"Arrêt","abode_battery_low":"Pile faible","disarmed":"Non actif","armed_home":"Actif · À la maison","armed_away":"Actif · Absente","connected":"Connectée","disconnected":"Hors ligne","abode_battery_backup":"Batterie · Secours","battery_normal":"Batterie: OK","reported_clear":"Arrêt","temperature":"Température"},"hu":{"name":"Riasztó billentyűzet, távirányító, központ és relé","last_event":"Utolsó esemény","link":"Kapcsolat","inputs":"Aktív bemenetek","outputs":"Aktív kimenetek","alarm":"Riasztó","f_entity_event":"Gombok vagy események (egy vagy több)","f_event_seconds":"Mennyi ideig látszik egy esemény (s)","f_entity_status":"Az eszköz állapota (érzékelő)","f_entity_alarm":"A hozzá tartozó riasztópanel (csak megjelenítés)","f_inputs":"Bemenetek a sorkapcsok sorrendjében","f_outputs":"Kimenetek a sorkapcsok sorrendjében (csak megjelenítés)","ready":"Kész","unavailable":"Nem elérhető","unknown":"Ismeretlen","battery":"Akkumulátor","f_entity_battery":"Akkumulátor-érzékelő","f_battery_low":"Alacsony töltöttség jelzése ez alatt (%)","f_indicators":"Ikonként megjelenő beállítások (több)","f_model":"Rajz","f_compact":"Kompakt elrendezés","tamper":"Szabotázs","backup_low":"Gyenge tartalék akkumulátor","backup_critical":"Kritikus tartalék akkumulátor","backup_off":"Tartalék akkumulátor leválasztva","zone_fault":"Zónahiba","offline":"Offline","battery_low":"Alacsony akkuszint","abode_on":"Be","abode_off":"Ki","abode_battery_low":"Alacsony akkuszint","disarmed":"Nincs élesítve","armed_home":"Élesítve · Otthon","armed_away":"Élesítve · Távol","connected":"Csatlakoztatva","disconnected":"Offline","abode_battery_backup":"Akkumulátor · Tartalék","battery_normal":"Akkumulátor: OK","reported_clear":"Ki","temperature":"Hőmérséklet"},"it":{"name":"Tastiera, telecomando, centrale e relè d'allarme","last_event":"Ultimo evento","link":"Connessione","inputs":"Ingressi attivi","outputs":"Uscite attive","alarm":"Allarme","f_entity_event":"Pulsanti o eventi (uno o più)","f_event_seconds":"Durata di visualizzazione di un evento (s)","f_entity_status":"Stato del dispositivo (sensore)","f_entity_alarm":"Pannello d'allarme associato (solo visualizzazione)","f_inputs":"Ingressi, nell'ordine dei morsetti","f_outputs":"Uscite, nell'ordine dei morsetti (solo visualizzazione)","ready":"Pronto","unavailable":"Non disponibile","unknown":"Sconosciuto","battery":"Batteria","f_entity_battery":"Sensore batteria","f_battery_low":"Avviso batteria scarica sotto (%)","f_indicators":"Impostazioni mostrate come icone (più di una)","f_model":"Disegno","f_compact":"Layout compatto","tamper":"Manomissione","backup_low":"Batteria di riserva scarica","backup_critical":"Batteria di riserva critica","backup_off":"Batteria di riserva scollegata","zone_fault":"Guasto zona","offline":"Offline","battery_low":"Batteria scarica","abode_on":"Acceso","abode_off":"Spento","abode_battery_low":"Batteria scarica","disarmed":"Disinserito","armed_home":"Inserito · A casa","armed_away":"Inserito · Fuori casa","connected":"Connessa","disconnected":"Offline","abode_battery_backup":"Batteria · Backup","battery_normal":"Batteria: OK","reported_clear":"Spento","temperature":"Temperatura"},"nb":{"name":"Alarmtastatur, fjernkontroll, sentral og relé","last_event":"Siste hendelse","link":"Tilkobling","inputs":"Aktive innganger","outputs":"Aktive utganger","alarm":"Alarm","f_entity_event":"Knapper eller hendelser (én eller flere)","f_event_seconds":"Hvor lenge en hendelse vises (s)","f_entity_status":"Enhetens status (sensor)","f_entity_alarm":"Tilhørende alarmpanel (kun visning)","f_inputs":"Innganger i klemmenes rekkefølge","f_outputs":"Utganger i klemmenes rekkefølge (kun visning)","ready":"Klar","unavailable":"Utilgjengelig","unknown":"Ukjent","battery":"Batteri","f_entity_battery":"Batterisensor","f_battery_low":"Varsel om lavt batteri under (%)","f_indicators":"Innstillinger vist som ikoner (flere)","f_model":"Tegning","f_compact":"Kompakt oppsett","tamper":"Sabotasje","backup_low":"Lavt reservebatteri","backup_critical":"Reservebatteri kritisk","backup_off":"Reservebatteri frakoblet","zone_fault":"Sonefeil","offline":"Frakoblet","battery_low":"Lavt batteri","abode_on":"På","abode_off":"Av","abode_battery_low":"Lavt batteri","disarmed":"Ikke aktivert","armed_home":"Aktivert · Hjemme","armed_away":"Aktivert · Borte","connected":"Tilkoblet","disconnected":"Frakoblet","abode_battery_backup":"Batteri · Reservekraft","battery_normal":"Batteri: OK","reported_clear":"Av","temperature":"Temperatur"},"nl":{"name":"Alarmtoetsenbord, afstandsbediening, hub en relais","last_event":"Laatste gebeurtenis","link":"Verbinding","inputs":"Actieve ingangen","outputs":"Actieve uitgangen","alarm":"Alarm","f_entity_event":"Knoppen of gebeurtenissen (een of meer)","f_event_seconds":"Hoe lang een gebeurtenis zichtbaar is (s)","f_entity_status":"Status van het apparaat (sensor)","f_entity_alarm":"Bijbehorend alarmpaneel (alleen weergave)","f_inputs":"Ingangen, in de volgorde van de klemmen","f_outputs":"Uitgangen, in de volgorde van de klemmen (alleen weergave)","ready":"Gereed","unavailable":"Niet beschikbaar","unknown":"Onbekend","battery":"Batterij","f_entity_battery":"Batterijsensor","f_battery_low":"Waarschuwing lage batterij onder (%)","f_indicators":"Instellingen als pictogrammen (meerdere)","f_model":"Tekening","f_compact":"Compacte indeling","tamper":"Sabotage","backup_low":"Noodaccu bijna leeg","backup_critical":"Noodaccu kritiek","backup_off":"Noodaccu losgekoppeld","zone_fault":"Zonestoring","offline":"Offline","battery_low":"Batterij bijna leeg","abode_on":"Aan","abode_off":"Uit","abode_battery_low":"Batterij bijna leeg","disarmed":"Niet ingeschakeld","armed_home":"Ingeschakeld · Thuis","armed_away":"Ingeschakeld · Afwezig","connected":"Verbonden","disconnected":"Offline","abode_battery_backup":"Batterij · Back-up","battery_normal":"Batterij: OK","reported_clear":"Uit","temperature":"Temperatuur"},"pl":{"name":"Klawiatura, pilot, centrala i przekaźnik alarmu","last_event":"Ostatnie zdarzenie","link":"Połączenie","inputs":"Aktywne wejścia","outputs":"Aktywne wyjścia","alarm":"Alarm","f_entity_event":"Przyciski lub zdarzenia (jedno lub kilka)","f_event_seconds":"Jak długo pokazywać zdarzenie (s)","f_entity_status":"Stan urządzenia (czujnik)","f_entity_alarm":"Powiązany panel alarmowy (tylko podgląd)","f_inputs":"Wejścia w kolejności zacisków","f_outputs":"Wyjścia w kolejności zacisków (tylko podgląd)","ready":"Gotowy","unavailable":"Niedostępny","unknown":"Nieznany","battery":"Bateria","f_entity_battery":"Czujnik baterii","f_battery_low":"Ostrzeżenie o niskiej baterii poniżej (%)","f_indicators":"Ustawienia pokazane jako ikony (kilka)","f_model":"Rysunek","f_compact":"Układ kompaktowy","tamper":"Sabotaż","backup_low":"Słaba bateria zapasowa","backup_critical":"Bateria zapasowa krytyczna","backup_off":"Bateria zapasowa odłączona","zone_fault":"Usterka strefy","offline":"Offline","battery_low":"Niski poziom baterii","abode_on":"Włączone","abode_off":"Wyłączone","abode_battery_low":"Niski poziom baterii","disarmed":"Nieuzbrojony","armed_home":"Uzbrojony · W domu","armed_away":"Uzbrojony · Poza domem","connected":"Połączony","disconnected":"Offline","abode_battery_backup":"Bateria · Zasilanie awaryjne","battery_normal":"Bateria: OK","reported_clear":"Wyłączony","temperature":"Temperatura"},"pt-BR":{"name":"Teclado, controle, central e relé de alarme","last_event":"Último evento","link":"Conexão","inputs":"Entradas ativas","outputs":"Saídas ativas","alarm":"Alarme","f_entity_event":"Botões ou eventos (um ou vários)","f_event_seconds":"Tempo de exibição de um evento (s)","f_entity_status":"Estado do dispositivo (sensor)","f_entity_alarm":"Painel de alarme associado (somente exibição)","f_inputs":"Entradas, na ordem dos terminais","f_outputs":"Saídas, na ordem dos terminais (somente exibição)","ready":"Pronto","unavailable":"Indisponível","unknown":"Desconhecido","battery":"Bateria","f_entity_battery":"Sensor de bateria","f_battery_low":"Alerta de bateria fraca abaixo de (%)","f_indicators":"Configurações mostradas como ícones (várias)","f_model":"Desenho","f_compact":"Layout compacto","tamper":"Violação","backup_low":"Bateria reserva fraca","backup_critical":"Bateria reserva crítica","backup_off":"Bateria reserva desconectada","zone_fault":"Falha de zona","offline":"Off-line","battery_low":"Bateria fraca","abode_on":"Ligado","abode_off":"Desligado","abode_battery_low":"Bateria fraca","disarmed":"Desarmado","armed_home":"Armado · Em casa","armed_away":"Armado · Ausente","connected":"Conectada","disconnected":"Off-line","abode_battery_backup":"Bateria · Backup","battery_normal":"Bateria: OK","reported_clear":"Desligado","temperature":"Temperatura"},"pt-PT":{"name":"Teclado, comando, central e relé de alarme","last_event":"Último evento","link":"Ligação","inputs":"Entradas ativas","outputs":"Saídas ativas","alarm":"Alarme","f_entity_event":"Botões ou eventos (um ou vários)","f_event_seconds":"Tempo de apresentação de um evento (s)","f_entity_status":"Estado do dispositivo (sensor)","f_entity_alarm":"Painel de alarme associado (só visualização)","f_inputs":"Entradas, pela ordem dos terminais","f_outputs":"Saídas, pela ordem dos terminais (só visualização)","ready":"Pronto","unavailable":"Indisponível","unknown":"Desconhecido","battery":"Bateria","f_entity_battery":"Sensor da bateria","f_battery_low":"Alerta de bateria fraca abaixo de (%)","f_indicators":"Definições mostradas como ícones (várias)","f_model":"Desenho","f_compact":"Layout compacto","tamper":"Sabotagem","backup_low":"Bateria de reserva fraca","backup_critical":"Bateria de reserva crítica","backup_off":"Bateria de reserva desligada","zone_fault":"Falha de zona","offline":"Offline","battery_low":"Bateria fraca","abode_on":"Ligado","abode_off":"Desligado","abode_battery_low":"Bateria fraca","disarmed":"Desarmado","armed_home":"Armado · Em casa","armed_away":"Armado · Ausente","connected":"Ligada","disconnected":"Offline","abode_battery_backup":"Bateria · Backup","battery_normal":"Bateria: OK","reported_clear":"Desligado","temperature":"Temperatura"},"ro":{"name":"Tastatură, telecomandă, centrală și releu de alarmă","last_event":"Ultimul eveniment","link":"Conexiune","inputs":"Intrări active","outputs":"Ieșiri active","alarm":"Alarmă","f_entity_event":"Butoane sau evenimente (unul sau mai multe)","f_event_seconds":"Cât timp este afișat un eveniment (s)","f_entity_status":"Starea dispozitivului (senzor)","f_entity_alarm":"Panoul de alarmă asociat (doar afișare)","f_inputs":"Intrări, în ordinea bornelor","f_outputs":"Ieșiri, în ordinea bornelor (doar afișare)","ready":"Gata","unavailable":"Indisponibil","unknown":"Necunoscut","battery":"Baterie","f_entity_battery":"Senzor baterie","f_battery_low":"Alertă baterie descărcată sub (%)","f_indicators":"Setări afișate ca pictograme (mai multe)","f_model":"Desen","f_compact":"Aspect compact","tamper":"Sabotaj","backup_low":"Baterie de rezervă slabă","backup_critical":"Baterie de rezervă critică","backup_off":"Baterie de rezervă deconectată","zone_fault":"Defect zonă","offline":"Offline","battery_low":"Baterie slabă","abode_on":"Pornit","abode_off":"Oprit","abode_battery_low":"Baterie slabă","disarmed":"Nearmat","armed_home":"Armat · Acasă","armed_away":"Armat · Plecată","connected":"Conectat","disconnected":"Offline","abode_battery_backup":"Baterie · Rezervă","battery_normal":"Baterie: OK","reported_clear":"Oprit","temperature":"Temperatură"},"ru":{"name":"Клавиатура, брелок, хаб и реле сигнализации","last_event":"Последнее событие","link":"Связь","inputs":"Активные входы","outputs":"Активные выходы","alarm":"Сигнализация","f_entity_event":"Кнопки или события (одно или несколько)","f_event_seconds":"Сколько показывать событие (с)","f_entity_status":"Состояние устройства (датчик)","f_entity_alarm":"Связанная панель сигнализации (только показ)","f_inputs":"Входы в порядке клемм","f_outputs":"Выходы в порядке клемм (только показ)","ready":"Готова","unavailable":"Недоступен","unknown":"Неизвестно","battery":"Батарея","f_entity_battery":"Уровень батареи","f_battery_low":"Предупреждение о разряде ниже (%)","f_indicators":"Настройки в виде значков (несколько)","f_model":"Рисунок","f_compact":"Компактный вид","tamper":"Вскрытие","backup_low":"Резервная батарея разряжена","backup_critical":"Резервная батарея: критический заряд","backup_off":"Резервная батарея отключена","zone_fault":"Неисправность зоны","offline":"Нет связи","battery_low":"Батарея разряжена","abode_on":"Вкл","abode_off":"Выкл","abode_battery_low":"Батарея разряжена","disarmed":"Снята с охраны","armed_home":"Под охраной · Дома","armed_away":"Под охраной · Не дома","connected":"Подключено","disconnected":"Нет связи","abode_battery_backup":"Батарея · Резервный выход","battery_normal":"Батарея: Норма","reported_clear":"Выкл","temperature":"Температура"},"sr":{"name":"Тастатура, привезак, централа и релеј аларма","last_event":"Последњи догађај","link":"Веза","inputs":"Активни улази","outputs":"Активни излази","alarm":"Аларм","f_entity_event":"Тастери или догађаји (један или више)","f_event_seconds":"Колико дуго се догађај приказује (s)","f_entity_status":"Стање уређаја (сензор)","f_entity_alarm":"Припадајући алармни панел (само приказ)","f_inputs":"Улази, редоследом стезаљки","f_outputs":"Излази, редоследом стезаљки (само приказ)","ready":"Спремно","unavailable":"Недоступно","unknown":"Непознато","battery":"Батерија","f_entity_battery":"Сензор батерије","f_battery_low":"Упозорење на слабу батерију испод (%)","f_indicators":"Подешавања приказана као иконе (више)","f_model":"Цртеж","f_compact":"Компактан распоред","tamper":"Саботажа","backup_low":"Слаба резервна батерија","backup_critical":"Резервна батерија критична","backup_off":"Резервна батерија искључена","zone_fault":"Квар зоне","offline":"Ван мреже","battery_low":"Слаба батерија","abode_on":"Укључено","abode_off":"Искључено","abode_battery_low":"Слаба батерија","disarmed":"Није активиран","armed_home":"Активиран · Код куће","armed_away":"Активиран · Одсутан","connected":"Повезано","disconnected":"Ван мреже","abode_battery_backup":"Батерија · Резервно напајање","battery_normal":"Батерија: OK","reported_clear":"Искључено","temperature":"Температура"},"sr-Latn":{"name":"Tastatura, privezak, centrala i relej alarma","last_event":"Poslednji događaj","link":"Veza","inputs":"Aktivni ulazi","outputs":"Aktivni izlazi","alarm":"Alarm","f_entity_event":"Tasteri ili događaji (jedan ili više)","f_event_seconds":"Koliko dugo se događaj prikazuje (s)","f_entity_status":"Stanje uređaja (senzor)","f_entity_alarm":"Pripadajući alarmni panel (samo prikaz)","f_inputs":"Ulazi, redosledom stezaljki","f_outputs":"Izlazi, redosledom stezaljki (samo prikaz)","ready":"Spremno","unavailable":"Nedostupno","unknown":"Nepoznato","battery":"Baterija","f_entity_battery":"Senzor baterije","f_battery_low":"Upozorenje na slabu bateriju ispod (%)","f_indicators":"Podešavanja prikazana kao ikone (više)","f_model":"Crtež","f_compact":"Kompaktan raspored","tamper":"Sabotaža","backup_low":"Slaba rezervna baterija","backup_critical":"Rezervna baterija kritična","backup_off":"Rezervna baterija isključena","zone_fault":"Kvar zone","offline":"Van mreže","battery_low":"Slaba baterija","abode_on":"Uključeno","abode_off":"Isključeno","abode_battery_low":"Slaba baterija","disarmed":"Nije aktiviran","armed_home":"Aktiviran · Kod kuće","armed_away":"Aktiviran · Odsutan","connected":"Povezano","disconnected":"Van mreže","abode_battery_backup":"Baterija · Rezervno napajanje","battery_normal":"Baterija: OK","reported_clear":"Isključeno","temperature":"Temperatura"},"sv":{"name":"Larmknappsats, fjärrkontroll, central och relä","last_event":"Senaste händelse","link":"Anslutning","inputs":"Aktiva ingångar","outputs":"Aktiva utgångar","alarm":"Larm","f_entity_event":"Knappar eller händelser (en eller flera)","f_event_seconds":"Hur länge en händelse visas (s)","f_entity_status":"Enhetens status (sensor)","f_entity_alarm":"Tillhörande larmpanel (endast visning)","f_inputs":"Ingångar i plintarnas ordning","f_outputs":"Utgångar i plintarnas ordning (endast visning)","ready":"Redo","unavailable":"Otillgänglig","unknown":"Okänd","battery":"Batteri","f_entity_battery":"Batterisensor","f_battery_low":"Larm för lågt batteri under (%)","f_indicators":"Inställningar som ikoner (flera)","f_model":"Teckning","f_compact":"Kompakt layout","tamper":"Sabotage","backup_low":"Lågt reservbatteri","backup_critical":"Reservbatteri kritiskt","backup_off":"Reservbatteri frånkopplat","zone_fault":"Zonfel","offline":"Offline","battery_low":"Lågt batteri","abode_on":"På","abode_off":"Av","abode_battery_low":"Lågt batteri","disarmed":"Ej larmad","armed_home":"Larmad · Hemma","armed_away":"Larmad · Borta","connected":"Ansluten","disconnected":"Offline","abode_battery_backup":"Batteri · Reserv","battery_normal":"Batteri: OK","reported_clear":"Av","temperature":"Temperatur"},"tr":{"name":"Alarm tuş takımı, kumanda, merkez ve röle","last_event":"Son olay","link":"Bağlantı","inputs":"Etkin girişler","outputs":"Açık çıkışlar","alarm":"Alarm","f_entity_event":"Düğmeler veya olaylar (bir veya birden çok)","f_event_seconds":"Bir olayın gösterilme süresi (sn)","f_entity_status":"Cihazın durumu (sensör)","f_entity_alarm":"Bağlı alarm paneli (yalnızca gösterim)","f_inputs":"Girişler, klemens sırasıyla","f_outputs":"Çıkışlar, klemens sırasıyla (yalnızca gösterim)","ready":"Hazır","unavailable":"Kullanılamıyor","unknown":"Bilinmiyor","battery":"Pil","f_entity_battery":"Pil sensörü","f_battery_low":"Düşük pil uyarısı eşiği (%)","f_indicators":"Simge olarak gösterilen ayarlar (birden çok)","f_model":"Çizim","f_compact":"Kompakt düzen","tamper":"Kurcalama","backup_low":"Yedek pil zayıf","backup_critical":"Yedek pil kritik","backup_off":"Yedek pil bağlı değil","zone_fault":"Bölge arızası","offline":"Çevrimdışı","battery_low":"Düşük pil","abode_on":"Açık","abode_off":"Kapalı","abode_battery_low":"Düşük pil","disarmed":"Kurulu değil","armed_home":"Kurulu · Evde","armed_away":"Kurulu · Dışarıda","connected":"Bağlı","disconnected":"Çevrimdışı","abode_battery_backup":"Pil · Yedek","battery_normal":"Pil: Tamam","reported_clear":"Kapalı","temperature":"Sıcaklık"},"uk":{"name":"Клавіатура, брелок, хаб і реле сигналізації","last_event":"Остання подія","link":"Зв'язок","inputs":"Активні входи","outputs":"Активні виходи","alarm":"Сигналізація","f_entity_event":"Кнопки або події (одна чи кілька)","f_event_seconds":"Скільки показувати подію (с)","f_entity_status":"Стан пристрою (датчик)","f_entity_alarm":"Пов'язана панель сигналізації (лише показ)","f_inputs":"Входи в порядку клем","f_outputs":"Виходи в порядку клем (лише показ)","ready":"Готово","unavailable":"Недоступний","unknown":"Невідомо","battery":"Батарея","f_entity_battery":"Рівень батареї","f_battery_low":"Сповіщення розряду нижче (%)","f_indicators":"Налаштування у вигляді значків (кілька)","f_model":"Малюнок","f_compact":"Компактний вигляд","tamper":"Втручання","backup_low":"Резервна батарея розряджена","backup_critical":"Резервна батарея: критичний заряд","backup_off":"Резервну батарею відключено","zone_fault":"Несправність зони","offline":"Немає зв’язку","battery_low":"Низький заряд","abode_on":"Увімк.","abode_off":"Вимк.","abode_battery_low":"Низький заряд","disarmed":"Не поставлено на охорону","armed_home":"На охороні · Вдома","armed_away":"На охороні · Не вдома","connected":"Підключено","disconnected":"Немає зв’язку","abode_battery_backup":"Батарея · Резерв","battery_normal":"Батарея: ОК","reported_clear":"Вимк","temperature":"Температура"}};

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
  const ssTypes = ["base2","base3","keypad","fob","panic","siren","bell","temp"];
  const isSS = m => SS.has(m, ...ssTypes);
  // Existing card kind only: Abode door contact and SimpliSafe contact/motion/safety devices remain separate cards.
  const alarmNative = new Map([...ABODE.opts('alarm').map(o=>[o.value,{brand:'abode',label:o.label}]), ...SS.options(...ssTypes).map(o=>[o.value,{brand:'simplisafe',label:o.label}])]);
  const abModel=c=>alarmNative.get(c?.model)?.brand==='abode'?ABODE.m(c):null;
  const modelOptions=()=>[...USP.options(...MODELS),...Array.from(alarmNative,([value,p])=>({value,label:p.label}))];
  const ssFields=model=>{const k=SS.type(model);return /^base/.test(k)?['entity_alarm']:['siren','bell'].includes(k)?['entity_status','entity_battery']:k==='temp'?['entity_temperature','entity_battery']:['entity_battery'];};
  const ssConfig=c=>{
    const fields=ssFields(c.model),keep=new Set(['device','model','name','language','locale','compact','transparent','illustration_size','animations','show_status','show_battery','show_temperature',...fields]);
    const out=Object.fromEntries(Object.entries(c).filter(([k])=>keep.has(k)));
    // More-info is an explicit inspection action only, not arm/disarm/siren or a programmable command.
    return {...out,extra_controls:[],extra_tiles:[],tap_action:null,hold_action:null,double_tap_action:null};
  };

  const { at, esc, lost, stp, lg, U, DOWN, floor, both, num, word, ico, toggle, value, sw, plain, I } = USP.kit;
  const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);
  const own = (o, k) => (Object.hasOwn(o, k || '') ? o[k] : undefined), ON = /^(on|open|active|triggered)$/i;

  /* ---- icons, 24 x 24 around 0,0 ---- */
  const shield = '<path d="M0 -12 C3.5 -10 7 -9 10.4 -8.8 V.6 C10.4 6.6 6 10.4 0 12.6 C-6 10.4 -10.4 6.6 -10.4 .6 V-8.8 C-7 -9 -3.5 -10 0 -12Z"/>', body = '<rect class="fl" x="-4.1" y="-1.2" width="8.2" height="6.6" rx="1"/>';
  const lockGlyph = `${body}<path d="M-2.8 -1.6 V-3.6 A2.8 2.8 0 0 1 2.8 -3.6 V-1.6"/>`, openGlyph = `${body}<path d="M-2.8 -1.6 V-4.4 A2.8 2.8 0 0 1 2.6 -5.4"/>`, moonGlyph = '<path class="fl" stroke="none" d="M-.6 -6 A6 6 0 1 0 6.2 1.6 A5.4 5.4 0 0 1 -.6 -6Z"/>', clock = '<circle cy="1" r="5"/><path d="M0 -2 V1 L2.4 2.4"/>';
  const S = { arm: shield + lockGlyph, disarm: shield + openGlyph, night: shield + moonGlyph, plain: shield };
  S.panic = '<path d="M-6.6 6.4 V-3.4 A6.6 6.6 0 0 1 6.6 -3.4 V6.4 M0 -4.4 V.8 M0 3.4 V3.6"/><rect x="-10" y="6.4" width="20" height="4.6" rx="1.4"/>';
  const letter = (t) => `<rect x="-10" y="-10" width="20" height="20" rx="5"/>${word(t, 3.4, 15)}`;
  const BTN = { // the buttons Home Assistant names
    arm: S.arm, disarm: S.disarm, night: S.night, panic: S.panic, left: '<rect x="-10" y="-10" width="20" height="20" rx="5"/><path d="M5 0 H-5 M-1 -4.4 L-5.4 0 L-1 4.4"/>', right: '<rect x="-10" y="-10" width="20" height="20" rx="5"/><path d="M-5 0 H5 M1 -4.4 L5.4 0 L1 4.4"/>',
    function: letter('F'), main: '<rect x="-10" y="-10" width="20" height="20" rx="5"/><circle class="fl" r="4.4"/>', alarm_hub_button: `<rect x="-8" y="-11" width="16" height="22" rx="3"/><circle class="fl" cy="3" r="3.4"/><path d="M-4 -6.4 H4"/>`, input1: letter('I1'), input2: letter('I2'),
  };
  const HUB = { // the events of an alarm hub and of its inputs
    motion: I.motion, entry_opened: '<path d="M-8 10 V-10 H2 M-10 10 H10 M2 -10 L9 -7 V10"/><path class="fl" d="M2 -10 L9 -7 V10 L2 7Z" fill-opacity=".55"/>', entry_closed: '<path d="M-7 10 V-10 H7 V10 M-10 10 H10"/><circle class="fl" cx="3.4" cy="1" r="1.5"/>', smoke: I.smoke,
    glass_break: `${I.glass}<path d="M-1 -1 L-8 -6 M-1 -1 L2 -10 M-1 -1 L8 -3 M-1 -1 L5 10 M-1 -1 L-5 10" stroke-width="1.3"/>`, button_press: '<circle class="fl" cy="-3" r="4"/><path d="M-9 9.6 H9 M-6 9.6 V5.4 H6 V9.6 M-8 -7 Q-10 -3 -8 1 M8 -7 Q10 -3 8 1"/>',
    tamper: `${I.tamper}<path d="M2 -9 L-2.4 -2 L2.4 1 L-1.4 10"/>`, device_tamper: '<rect x="-7.6" y="-10.6" width="15.2" height="21.2" rx="3"/><path d="M1.6 -10 L-2.4 -2.4 L2.4 1 L-1.4 10.4"/>', relay_switched: '<circle class="fl" cx="-8" cy="4" r="2"/><circle class="fl" cx="8" cy="4" r="2"/><path d="M-8 4 L6 -5 M-3 -8 L0 -11 L3 -8 M0 -11 V-6"/>',
    battery_low: `${I.lowbat}<path class="fl" d="M-7.6 -3.6 H-4.6 V3.6 H-7.6Z"/><path d="M1.6 -3 V.6 M1.6 3 V3.2"/>`, battery_connected: `${I.lowbat}<path d="M1 -4 L-4 1 H2 L-3 4.6" stroke-width="1.6"/>`,
  };
  const HOT = { panic: 'red', smoke: 'red', glass_break: 'red', tamper: 'red', device_tamper: 'red', battery_low: 'orange', motion: 'orange', entry_opened: 'orange', button_press: 'orange', arm: 'blue', night: 'violet', disarm: 'green', entry_closed: 'green', battery_connected: 'green' };
  const hue = (k) => own(HOT, k) || 'cyan';
  // state of the alarm the device belongs to
  const PANEL = {
    disarmed: [S.disarm, 'good'], armed_away: [S.arm, 'blue'], armed_night: [S.night, 'blue'], armed_home: [`${shield}<path class="fl" d="M-6 5.4 V-1 L0 -6 L6 -1 V5.4Z"/>`, 'blue'], armed_vacation: [`${shield}<rect class="fl" x="-6" y="-2.6" width="12" height="8" rx="1.4"/><path d="M-2.4 -2.6 V-5.4 H2.4 V-2.6"/>`, 'blue'], armed_custom_bypass: [`${shield}<path d="M-5.4 -2 H5.4 M-5.4 3 H5.4"/><circle class="fl" cx="2.4" cy="-2" r="2"/><circle class="fl" cx="-2.4" cy="3" r="2"/>`, 'blue'],
    arming: [shield + clock, 'blue go'], pending: [shield + clock, 'warn go'], disarming: [`${shield}${clock}<path d="M-4.6 9 H4.6"/>`, 'good go'], triggered: [`${shield}<path d="M0 -6.4 V2 M0 5.4 V5.8" stroke-width="3"/>`, 'red'],
  };
  // last contact with a key fob
  const wave = (n) => `<circle class="fl" cx="0" cy="7.6" r="2.4"/>${[5, 9.4, 13.8].map((r, i) => `<path d="M${(-r * .75).toFixed(1)} ${(7 - r * .66).toFixed(1)} A${r} ${r} 0 0 1 ${(r * .75).toFixed(1)} ${(7 - r * .66).toFixed(1)}"${i < n ? '' : ' stroke-opacity=".28"'}/>`).join('')}`;
  const LINK = { online: [wave(3), 'good'], recently_seen: [wave(2), 'plain'], no_recent_heartbeat: [`${wave(1)}<path d="M9 1 V6 M9 9.4 V9.6" stroke-width="2.6"/>`, 'warn'], device_lost: ['<circle cx="-1.6" cy="-1.6" r="7.4"/><path d="M4 4 L10 10 M-4.4 -4.4 L1.2 1.2 M1.2 -4.4 L-4.4 1.2" stroke-width="2.6"/>', 'red'] };
  const pct = (i) => (v, a) => `${ico(i)}${word(num(v) + (a.unit || ''), 11.4)}`;
  const io = (n, out) => [out ? HUB.relay_switched : I.contact, (v) => {
    const on = ON.test(v), c = out ? (on ? '<path d="M-10 -4 H-4.4 M4.4 -4 H10 M-4.4 -4 H4.4"/>' : '<path d="M-10 -4 H-4.4 M4.4 -4 H10 M-4.4 -4 L3 -10"/>') + '<circle class="fl" cx="-4.4" cy="-4" r="1.8"/><circle class="fl" cx="4.4" cy="-4" r="1.8"/>'
      : `<path d="M-10 -9 V1 M-10 -4 H-${on ? '1' : '5'} M10 -4 H${on ? '1' : '5'} M10 -9 V1"/>${on ? '<circle class="fl" cx="0" cy="-4" r="2.6"/>' : ''}`;
    return `${c}${word(`${out ? 'O' : 'I'}${n}`, 11.4)}`;
  }, (v) => (ON.test(v) ? (out ? 'warm' : 'cyan still') : 'dim')];
  const fresh = (set, k) => (v, a) => (own(set, a.last) || `${ico(own(set, k))}${word(a.last || '–', 11.4)}`), tint = (v, a) => (a.fresh ? `now ${hue(a.last)}` : 'dim');
  const MARKS = {
    e_fob: [I.touch, (v, a) => (a.last ? fresh(BTN, 'main')(v, a) : I.touch), tint], e_hub: [I.bell, (v, a) => (a.last ? fresh(HUB, 'button_press')(v, a) : I.bell), tint],
    link: [wave(0), (v, a) => (own(LINK, v) || [`${ico(wave(3))}${word(a.text, 11.4)}`])[0], (v) => (own(LINK, v) || [0, 'plain'])[1]],
    panel: [S.plain, (v, a) => (own(PANEL, v) || [`${ico(S.plain)}${word(a.text, 11.4)}`])[0], (v) => (own(PANEL, v) || [0, 'plain'])[1]],
    armed: [S.plain, (v) => (v === 'on' ? S.arm : S.disarm), (v) => (v === 'on' ? 'blue' : 'good')], quality: [wave(0), pct(wave(3)), plain], volt: [word('V'), (v) => `${ico(I.lowbat)}${word(`${num(v)}V`, 11.4)}`, plain],
    backup: [I.lowbat, (v, a) => (v === 'ok' ? `${I.lowbat}<path d="M-5 0 L-2 3 L4 -3"/>` : v === 'low' ? HUB.battery_low : v === 'critical' ? `${I.lowbat}<path d="M-4.6 -3 L2.6 3 M2.6 -3 L-4.6 3"/>` : `${ico(I.lowbat)}${word(a.text, 11.4)}`), (v) => ({ ok: 'calm', low: 'warn', critical: 'bad' }[v] || 'plain')], plug: [HUB.battery_connected, (v) => (v === 'on' ? HUB.battery_connected : `${I.lowbat}<path class="cut" d="M-9 9 L9 -9"/>`), (v) => (v === 'on' ? 'calm' : 'bad')],
    fault: [shield, (v) => (v === 'on' ? '<path class="tri" d="M0 -11 L12 9 H-12Z"/><path d="M0 -4 V3 M0 6 V6.2"/>' : '<circle r="10"/><path d="M-4.6 0 L-1.2 3.4 L5 -3.4"/>'), (v) => (v === 'on' ? 'bad' : 'calm')],
    k_beep: [I.note, toggle(I.note), sw], k_arm: [S.arm, toggle(S.arm), sw], k_night: [S.night, toggle(S.night), sw], k_ctl: [S.disarm, (v) => toggle(S.disarm)(v === 'enabled' ? 'on' : 'off'), (v) => (v === 'enabled' ? 'good' : 'dim')],
    k_armb: [S.arm, pct(S.arm), plain], k_nightb: [S.night, pct(S.night), plain], k_armi: [S.arm, (v) => `${ico(S.arm)}${word(`${num(v)} s`, 11.4)}`, plain], k_nighti: [S.night, (v) => `${ico(S.night)}${word(`${num(v)} s`, 11.4)}`, plain],
    in1: io(1), in2: io(2), out1: io(1, true), out2: io(2, true), out3: io(3, true),
  };
  const KEYS = { keyfob: 'e_fob', alarm_hub: 'e_hub', fob_status: 'link', nvr_alarm: 'panel', signal_quality: 'quality', fob_keypad_beep: 'k_beep', fob_keypad_beep_volume: 'vol', fob_keypad_arm_indicator: 'k_arm', fob_keypad_night_indicator: 'k_night', fob_arm_control: 'k_ctl',
    fob_keypad_arm_indicator_brightness: 'k_armb', fob_keypad_night_indicator_brightness: 'k_nightb', fob_keypad_arm_indicator_interval: 'k_armi', fob_keypad_night_indicator_interval: 'k_nighti', alarm_hub_device_tamper: 'tamper' };
  // community integrations give no translation key: device class, then the end of the entity id
  const guess = (id, a) => ({ plug: 'plug', voltage: 'volt', problem: 'fault' }[a.device_class] || (/_armed$/.test(id) ? 'armed' : /battery_status$/.test(id) ? 'backup' : undefined));

  /* ---- drawings: straight from the front, tenths of a millimetre, x from the middle, y from the top; sizes from the data sheets, places
   * measured on the maker's photos. What a state changes is drawn on top, the device itself never changes ---- */
  const gl = (d, x, y, s = 1, c = '#a4aaaf', w = 2.2) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" color="${c}">${d}</g>`;
  const say = (x, y, t, z, c = '#b1b7bc', more = '') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="middle" ${more}>${t}</text>`;
  const LED = (x, y, w, h, r, o) => { // the status light: its colour follows the contact with the device, then the alarm
    const s = o.panel === 'triggered' ? 'device_lost' : o.link || 'free';
    return `<rect class="xled s-${/^[a-z_]+$/.test(s) ? s : 'free'}" x="${(x - w / 2).toFixed(2)}" y="${(y - h / 2).toFixed(2)}" width="${w}" height="${h}" rx="${r}"/>`;
  };
  // which buttons light up: the one just pressed, else the one that fits the alarm
  const lit = (o, k) => {
    if (o.ev && o.ev.fresh && o.ev.type === k) return `now ${hue(k)}`;
    if (o.panel === 'triggered') return k === 'panic' || o.keypad ? 'now red' : '';
    const p = { disarmed: 'disarm', disarming: 'disarm', pending: 'disarm', armed_night: 'night' }[o.panel] || (/^arm/.test(o.panel || '') ? 'arm' : '');
    return p === k && !(k === 'arm' && o.armOff) && !(k === 'night' && o.nightOff) ? `set ${hue(k)}${/ing$/.test(o.panel) ? ' go' : ''}` : '';
  };

  // Alarm Keypad: 40.5 x 135 mm, white, keys lit from behind
  const KP = { k: .163, y: 8, h: 236 }, KEY = { arm: [-95, 193, 147, 138, S.arm], night: [94.5, 193, 147, 138, S.night], disarm: [0, 356, 336, 86, S.disarm] };
  const KEYPAD = () => {
    const cap = (x, y, w, h) => `<rect x="${x - w / 2 - 3}" y="${y - h / 2 - 1}" width="${w + 6}" height="${h + 7}" rx="19" fill="#8d9498" fill-opacity=".4"/><rect x="${x - w / 2 - 1.5}" y="${y - h / 2 - 1.5}" width="${w + 3}" height="${h + 4}" rx="18" fill="#a3a9ad"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="17" fill="url(#adk3)"/><rect x="${x - w / 2 + 3}" y="${y - h / 2 + 3}" width="${w - 6}" height="${h - 7}" rx="14" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3"/>`;
    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => { const x = i % 2 ? 94.5 : -95, y = 580 + (i >> 1) * 153.7; return cap(x, y, 147, 73.5) + say(x, y + 12, d, 34, '#a9aeb1', 'font-weight="300"'); }).join('');
    return `<defs>${lg('adk1', [[0, '#c9cdd0'], [.03, '#eceeef'], [.07, '#dfe2e3'], [.5, '#e4e6e7'], [.93, '#d6d9da'], [.97, '#c3c7c9'], [1, '#a9aeb1']])}${lg('adk2', [[0, '#eff1f1'], [.3, '#e8eaea'], [.75, '#e3e6e5'], [1, '#dcdfdf']], DOWN)}${lg('adk3', [[0, '#f5f6f6'], [.5, '#eceeee'], [.88, '#e6e8e8'], [1, '#d3d7d8']], DOWN)}${lg('adk5', [[0, '#fff'], [.4, '#fff', .3], [.6, '#aeb3b6', .3], [1, '#aeb3b6']])}${lg('adk4', [[0, '#fff', .75], [.02, '#fff', 0], [.97, '#7d8589', 0], [1, '#7d8589', .55]], DOWN)}</defs>${floor(130, 229, 40, 3.4)}
${U(KP.k, 130, KP.y, `<rect x="-202.5" y="0" width="405" height="1350" rx="54" fill="url(#adk1)"/><rect x="-202.5" y="0" width="405" height="1350" rx="54" fill="url(#adk4)"/><rect x="-184" y="16" width="368" height="1318" rx="42" fill="url(#adk2)"/><rect x="-184" y="16" width="368" height="1318" rx="42" fill="none" stroke="url(#adk5)" stroke-width="4"/>
${Object.values(KEY).map(([x, y, w, h, g]) => cap(x, y, w, h) + gl(g, x, y, 1.75, '#aeb3b6', 1.8)).join('')}
<path d="M-176 446 H176" stroke="#fff" stroke-width="7"/><path d="M-176 451 H176" stroke="#c2c7c9" stroke-width="3" stroke-opacity=".7"/><path d="M-180 494 H180" stroke="#aeb4b7" stroke-width="4"/><path d="M-180 499 H180" stroke="#fff" stroke-width="5"/>${digits}
<rect x="-26" y="61" width="52" height="16" rx="7" fill="#b9bfc3"/>`)}`;
  };
  const keyGlow = (o) => Object.entries(KEY).map(([k, [x, y, w, h, g]]) => { const c = lit(o, k), K = KP.k; return c ? `<g class="xk ${c}" transform="translate(130 ${KP.y})"><rect x="${((x - w / 2) * K).toFixed(2)}" y="${((y - h / 2) * K).toFixed(2)}" width="${(w * K).toFixed(2)}" height="${(h * K).toFixed(2)}" rx="3"/>${at((x * K).toFixed(2), (y * K).toFixed(2), g, k === 'disarm' ? .5 : .62, 'xi')}</g>` : ''; }).join('');

  // Remote Control KeyFob: 35 x 67 mm, metal frame, white textured plate in four quarters; two plates in the box: symbols or numbers
  const FB = { k: 2.72 / 10, y: 9, h: 202 }, DISH = { arm: [-84, 183], night: [84, 183], disarm: [-84, 402], panic: [84, 402] };
  const dish = (x, y) => `M${x} ${y - 66} C${x + 32} ${y - 66} ${x + 46} ${y - 44} ${x + 46} ${y} C${x + 46} ${y + 44} ${x + 32} ${y + 66} ${x} ${y + 66} C${x - 32} ${y + 66} ${x - 46} ${y + 44} ${x - 46} ${y} C${x - 46} ${y - 44} ${x - 32} ${y - 66} ${x} ${y - 66}Z`;
  const FOB = (numbers) => () => {
    const plate = 'M-164 175 A164 164 0 0 1 164 175 V412 A164 164 0 0 1 -164 412Z', slot = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" fill="url(#adf5)" stroke="#121315" stroke-width="2.6"/>`;
    return `<defs>${lg('adf1', [[0, '#8b8b8b'], [.03, '#6f6f6f'], [.08, '#a8a8a8'], [.5, '#c6c6c6'], [.92, '#a6a6a6'], [.97, '#6d6d6d'], [1, '#8f8f8f']])}${lg('adf2', [[0, '#2f2f2f', .85], [.09, '#4a4a4a', .55], [.3, '#8a8a8a', 0], [.8, '#fff', 0], [1, '#5f5f5f', .55]], DOWN)}${lg('adf3', [[0, '#bababa'], [.5, '#c9c9c9'], [1, '#adadad']])}${lg('adf4', [[0, '#e6e8e9'], [.45, '#f4f5f5'], [1, '#eceeee']], 'x2=".3" y2="1"')}${lg('adf5', [[0, '#c9cdd0'], [.4, '#fff'], [1, '#e8eaeb']])}<radialGradient id="adf6" cx=".5" cy=".56" r=".62">${stp([[0, '#f0f1f1'], [.62, '#f3f4f4'], [.86, '#ecedee'], [1, '#f6f7f7', .5]])}</radialGradient>${lg('adf7', [[0, '#3c3c3c'], [.4, '#8f8f8f'], [1, '#d8d8d8']], DOWN)}
<pattern id="adf8" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 1.2 H3" stroke="#fff" stroke-width="1.4"/><path d="M2.6 3.7 H5 M0 2.6 H2.6" stroke="#a4aaae" stroke-opacity=".55" stroke-width=".9"/></pattern>${lg('adf10', [[0, '#3a3a3a', .7], [.45, '#5a5a5a', .35], [.8, '#8a8a8a', .5], [1, '#f2f2f2', .9]], DOWN)}<clipPath id="adf9"><path d="${plate}"/></clipPath></defs>${floor(130, 193, 32, 3.4)}
${U(FB.k, 130, FB.y, `<rect x="-175" y="0" width="350" height="670" rx="175" fill="url(#adf1)"/><rect x="-175" y="0" width="350" height="670" rx="175" fill="url(#adf2)"/><rect x="-165.5" y="9.5" width="331" height="651" rx="165.5" fill="url(#adf3)"/><rect x="-165.5" y="9.5" width="331" height="651" rx="165.5" fill="none" stroke="url(#adf10)" stroke-width="3"/>
<path d="${plate}" fill="#0f1011" stroke="#0f1011" stroke-width="5"/><path d="${plate}" fill="url(#adf4)"/><path d="${plate}" fill="url(#adf8)"/><g clip-path="url(#adf9)"><path d="M-164 175 A164 164 0 0 1 164 175" fill="none" stroke="#fff" stroke-width="9" stroke-opacity=".8"/><path d="M-164 412 A164 164 0 0 0 164 412" fill="none" stroke="#9fa5a9" stroke-width="9" stroke-opacity=".5"/></g>
<path d="M0 12 V576 M-164 293 H164" stroke="#17181a" stroke-width="2.4"/>${Object.entries(DISH).map(([k, [x, y]], i) => `<path d="${dish(x, y)}" fill="url(#adf6)"/>${numbers ? say(x, y + 20, i + 1, 56, '#9a9fa3', 'font-weight="500"') : gl(S[k], x, y, 1.75, '#a2a7ab', 1.7)}`).join('')}
${slot(-9, 114, 18, 138)}${slot(-9, 334, 18, 138)}${slot(-131, 284, 262, 18)}<rect x="-11" y="282.5" width="22" height="21" fill="#8f9599"/>
<path d="M-72 610 C-72 590 -58 584 -34 583 C-12 581 12 581 34 583 C58 584 72 590 72 610 C72 636 50 654 24 655 H-24 C-50 654 -72 636 -72 610Z" fill="url(#adf7)" stroke="#6a6a6a" stroke-width="2"/><path d="M-37 610 C-37 594 -28 589 -14 588 H14 C28 589 37 594 37 610 C37 626 28 633 14 633 H-14 C-28 633 -37 626 -37 610Z" fill="#2a323b" stroke="#4c4c4c" stroke-width="2"/>`)}`;
  };
  const fobGlow = (numbers) => (o) => Object.entries(DISH).map(([k, [x, y]], i) => { const c = lit(o, k), K = FB.k; return c ? `<g class="xk ${c}"><path transform="translate(130 ${FB.y}) scale(${K})" d="${dish(x, y)}"/>${at((130 + x * K).toFixed(2), (FB.y + y * K).toFixed(2), numbers ? `<text class="fd" y="${(20 * K).toFixed(2)}" font-size="${(56 * K).toFixed(2)}" text-anchor="middle" font-weight="500">${i + 1}</text>` : S[k], numbers ? 1 : .6, 'xi')}</g>` : ''; }).join('')
    + (o.ev && o.ev.fresh && /^(left|right)$/.test(o.ev.type) ? (() => { const s = o.ev.type === 'left' ? -1 : 1, x = 130 + s * 47.6, y = FB.y + 255 * FB.k; return `<g class="xs now cyan"><path d="M${x} ${y - 15} V${y + 15}" stroke-width="5"/>${[7, 12, 17].map((r, n) => `<path style="animation-delay:${n * .2}s" d="M${x + s * r * .7} ${y - r} A${r * 1.4} ${r * 1.4} 0 0 ${s > 0 ? 1 : 0} ${x + s * r * .7} ${y + r}"/>`).join('')}</g>`; })() : '');

  // Alarm Hub: 138 x 200 mm: 32 pairs of terminals in four columns, a raised middle, two outputs and the emergency input at the foot
  const HB = { k: .1075, y: 10, h: 236 }, ROW = 73.4, COLS = [[-690, 168, -584, 1], [-327, 174, -215, 1], [153, 174, 215, -1], [522, 168, 584, -1]], TOP = 183;
  const pair = (n) => { const c = n >> 3, r = n & 7, [x, w] = COLS[c]; return [x, TOP + (r * 2 + (r > 3 ? 2 : 0)) * ROW, w, ROW * 2]; };
  const OUTS = [[-295, 221], [74, 221], [-74, 148]]; // output 1, output 2, emergency
  const HUBS = () => {
    const col = ([x, w, sp, dir], c) => {
      const rows = c === 0 || c === 3 ? 20 : 18, dark = dir > 0 ? x + w : x - 9, shade = dir > 0 ? [x + w + 6, 76] : [x - 82, 76]; let s = `<rect x="${shade[0]}" y="${TOP - 6}" width="${shade[1]}" height="${rows * ROW + 8}" rx="8" fill="url(#adh${dir > 0 ? 5 : 6})"/><rect x="${dark}" y="${TOP - 4}" width="9" height="${rows * ROW + 5}" fill="#17191b"/>`;
      for (let r = 0; r < rows; r++) {
        const y = TOP + r * ROW, pale = r === 8 || r === 9 || r > 17, m = r > 9 ? r - 10 : r, cx = dir > 0 ? (x + sp) / 2 : (sp + x + w) / 2, lx = dir > 0 ? (sp + x + w) / 2 : (x + sp) / 2;
        s += `<rect x="${x}" y="${(y + 1.6).toFixed(1)}" width="${w}" height="${ROW - 3.2}" fill="url(#adh${pale ? 4 : 3})"/><path d="M${x} ${(y + ROW - 1).toFixed(1)} h${w}" stroke="${pale ? '#55595d' : '#3f4346'}" stroke-width="3"/><path d="M${sp} ${(y + 2).toFixed(1)} v${ROW - 5}" stroke="${pale ? '#c3c8cb' : '#7b7f82'}" stroke-width="2.4"/><path d="M${lx - 9} ${(y + ROW - 8).toFixed(1)} V${(y + 20).toFixed(1)} a9 9 0 0 1 18 0 V${(y + ROW - 8).toFixed(1)}" fill="none" stroke="${pale ? '#aeb4b8' : '#6b6f72'}" stroke-width="3"/>`;
        if (!pale) s += `<path d="M${cx - 11} ${(y + ROW / 2).toFixed(1)} h22${m % 2 ? '' : ` m-11 -11 v22`}" stroke="#fff" stroke-width="3.6"/>`;
      }
      return s;
    };
    const dots = [0, 1, 2, 3].flatMap((c) => Array.from({ length: 8 }, (_, r) => { const [, y] = pair(c * 8 + r), yy = y + ROW, x = [-410, -44, 41, 410][c], tx = [-378, -14, 14, 380][c]; return `<circle cx="${x}" cy="${yy.toFixed(1)}" r="11" fill="#fff" stroke="#cfd4d7" stroke-width="2.4"/>${say(tx, (yy + 8).toFixed(1), c * 8 + r + 1, 22, '#b4babe')}${say([-487, -117, 117, 487][c], (yy + 6).toFixed(1), 'INPUT', 16, '#aab0b4')}`; })).join('');
    const foot = Array.from({ length: 8 }, (_, i) => { const x = -295 + i * 73.75, pale = i === 3 || i === 4, t = ['NO', 'COM', 'NC', '', '', 'NO', 'COM', 'NC'][i]; return `<rect x="${x + 1.6}" y="1837" width="70.6" height="162" fill="url(#adh${pale ? 4 : 3})"/><path d="M${x + 1} 1892 h72" stroke="${pale ? '#c3c8cb' : '#73777a'}" stroke-width="3"/><path d="M${x + 15} 1880 v-14 a10 10 0 0 1 10 -10 h24 a10 10 0 0 1 10 10 v14Z" fill="none" stroke="${pale ? '#aeb4b8' : '#6b6f72'}" stroke-width="3"/>${t ? say(x + 37, 1950, t, 23, '#fff', 'font-weight="600"') : ''}<path d="M${x + 73.75} 1837 v162" stroke="#4a4e51" stroke-width="2.6"/>`; }).join('');
    const sw2 = (x) => `<rect x="${x}" y="1590" width="222" height="70" rx="14" fill="none" stroke="#d3d7da" stroke-width="3"/><rect x="${x + 66}" y="1607" width="94" height="52" rx="26" fill="#dde1e3" stroke="#a9afb3" stroke-width="3"/><circle cx="${x + 92}" cy="1633" r="23" fill="#fcfcfc" stroke="#8d9498" stroke-width="3.4"/>`;
    return `<defs>${lg('adh1', [[0, '#e3e6e8'], [.03, '#f5f6f7'], [.5, '#f1f3f4'], [.97, '#eef0f1'], [1, '#d3d7da']])}${lg('adh2', [[0, '#fbfcfc'], [.5, '#f6f7f8'], [1, '#eff1f2']], DOWN)}${lg('adh3', [[0, '#c3c5c6'], [.15, '#b1b3b4'], [.85, '#a6a8a9'], [1, '#94979a']], DOWN)}${lg('adh4', [[0, '#fff'], [.8, '#f1f3f4'], [1, '#dfe2e4']], DOWN)}${lg('adh5', [[0, '#aab0b4', .85], [.45, '#cfd4d7', .5], [1, '#e9ebec', 0]])}${lg('adh6', [[0, '#e9ebec', 0], [.55, '#cfd4d7', .5], [1, '#aab0b4', .85]])}${lg('adh7', [[0, '#e6e8ea'], [1, '#a9aeb2']], DOWN)}${lg('adh8', [[0, '#fff', .9], [.015, '#fff', 0], [.97, '#8b9398', 0], [1, '#8b9398', .5]], DOWN)}</defs>${floor(130, 226, 84, 4)}
${U(HB.k, 130, HB.y, `<rect x="-690" y="0" width="1380" height="2000" rx="139" fill="url(#adh1)"/><rect x="-690" y="0" width="1380" height="2000" rx="139" fill="url(#adh8)"/>
<path d="M-331 0 H331 V1520 Q331 1566 285 1572 H-285 Q-331 1566 -331 1520Z" fill="#aab0b4" fill-opacity=".45" transform="translate(0 9)"/><path d="M-327 0 H327 V1520 Q327 1560 285 1564 H-285 Q-327 1560 -327 1520Z" fill="url(#adh2)" stroke="#d5d9dc" stroke-width="3"/>${COLS.map(col).join('')}${dots}
${sw2(-296)}${sw2(74)}<rect x="-39" y="1612" width="78" height="45" rx="22.5" fill="#3a3d40" stroke="#8d9498" stroke-width="3"/><path d="M-26 1621 H26" stroke="#7a7f83" stroke-width="3" stroke-linecap="round"/>
<path d="M-295 1764 Q-295 1755 -286 1755 H286 Q295 1755 295 1764 V1826 H-295Z" fill="url(#adh7)"/>${say(-184, 1800, 'OUTPUT', 20, '#878d91')}${say(0, 1800, 'EMERGENCY', 18, '#878d91')}${say(184, 1800, 'OUTPUT', 20, '#878d91')}<rect x="-295" y="1824" width="590" height="10" fill="#17191b"/>${foot}
${say(-630, 1812, 'PoE OUT', 24)}${say(-412, 1916, '12V BATTERY', 24)}${say(630, 1812, 'PoE IN', 24)}<circle cx="-630" cy="1772" r="9" fill="#fff" stroke="#cfd4d7" stroke-width="2"/><circle cx="-412" cy="1950" r="9" fill="#fff" stroke="#cfd4d7" stroke-width="2"/><path d="M642 1716 a15 15 0 1 1 -24 0 M630 1706 v15 M421 1912 a14 14 0 1 0 1 -10" fill="none" stroke="#c0c5c8" stroke-width="3.4" stroke-linecap="round"/><circle cx="410" cy="1939" r="9" fill="#101113"/>`)}`;
  };
  const no = (v) => (v === 'unavailable' ? 'na' : 'unk');
  const hubFront = (o) => {
    const K = HB.k, X = (v) => +(130 + v * K).toFixed(2), Y = (v) => +(HB.y + v * K).toFixed(2); let s = `<circle class="xled s-${o.panel === 'triggered' ? 'device_lost' : o.link || 'online'}" cx="${X(630)}" cy="${Y(1772)}" r="1.5"/>`;
    const act = [];
    for (const i of o.inputs) {
      if (i.n < 0 || i.n > 31) continue;
      const [x, y, w, h] = pair(i.n), cx = X(x + w / 2), cy = Y(y + h / 2), dot = [X([-410, -44, 41, 410][i.n >> 3]), cy], c = lost(i.v) ? no(i.v) : i.on ? `now ${hue(i.type)}` : i.seen ? 'rest' : 'never';
      s += `<g class="xt ${c}"><rect x="${X(x) + .6}" y="${Y(y) + .6}" width="${(w * K - 1.2).toFixed(2)}" height="${(h * K - 1.2).toFixed(2)}" rx="2"/>${i.on ? at(cx, cy, own(HUB, i.type) || HUB.button_press, .52, 'xi') : lost(i.v) ? at(cx, cy, i.v === 'unavailable' ? '<path d="M-3.6 -3.6 L3.6 3.6 M3.6 -3.6 L-3.6 3.6"/>' : '<path d="M-2.6 -3 Q-2.6 -5.6 0 -5.6 Q2.8 -5.6 2.8 -3.2 Q2.8 -1.4 0 0 V1.8 M0 5 V5.2"/>', 1, 'xq') : ''}<circle class="xd" cx="${dot[0]}" cy="${dot[1]}" r="1.7"/></g>`;
      if (i.on || lost(i.v)) act.push(i);
    }
    o.outputs.slice(0, 3).forEach((v, i) => { const [x, w] = OUTS[i], on = ON.test(v); s += `<g class="xt ${lost(v) ? no(v) : on ? 'now green' : 'rest'}"><rect x="${X(x) + .6}" y="${Y(1837) + .4}" width="${(w * K - 1.2).toFixed(2)}" height="${(162 * K - 1).toFixed(2)}" rx="2"/>${on ? at(X(x + w / 2), Y(1918), '<path class="fl" d="M2 -9 L-5 1 H0 L-2 9 L5 -1 H0Z"/>', .8, 'xi') : ''}</g>`; });
    // the middle: what happened a moment ago, then the inputs that are not at rest, with their number
    const big = o.dead ? [] : [...(o.ev && o.ev.fresh ? [{ type: o.ev.type, n: o.ev.input - 1, on: true }] : []), ...act.filter((i) => i.on), ...act.filter((i) => !i.on)], shown = big.slice(0, big.length > 4 ? 3 : 4);
    shown.forEach((i, r) => { s += `<g class="xc ${i.on ? `now ${hue(i.type)}` : no(i.v)}" transform="translate(130 ${46 + r * 37})"><rect x="-14.5" y="-17" width="29" height="34" rx="5"/>${at(0, i.n >= 0 ? -5 : 0, i.on ? own(HUB, i.type) || own(BTN, i.type) || HUB.button_press : i.v === 'unavailable' ? '<path d="M-5 -5 L5 5 M5 -5 L-5 5"/>' : '<path d="M-3.4 -4 Q-3.4 -7.6 0 -7.6 Q3.8 -7.6 3.8 -4.2 Q3.8 -1.8 0 0 V2.6 M0 6.6 V6.8"/>', .86, 'xi')}${i.n >= 0 ? `<text class="xn" y="14">${i.n + 1}</text>` : ''}</g>`; });
    if (big.length > 4) s += `<g class="xc more" transform="translate(130 ${46 + 3 * 37})"><rect x="-14.5" y="-17" width="29" height="34" rx="5"/><text class="xn" y="5">+${big.length - 3}</text></g>`;
    return s;
  };

  // Relay: 50 x 47.6 mm: chamfered white box, screw terminals behind a grey strip
  const RL = { k: .302, y: 12, h: 172 }, TERM = { in1: -75, in2: -25, out1: 75, out2: 174 }, DOT = { in1: -75, in2: -25, out1: 100, out2: 150 };
  const RELAY = () => {
    const rib = (x0, d) => [0, 1, 2, 3].map((i) => { const x = x0 + d * i * 29.6; return `L${x + d * 7} 9 H${x + d * 18} L${x + d * (i < 3 ? 26 : 27)} ${i < 3 ? -3 : 0} H${x + d * 29.6}`; }).join(' '), up = `M-250 55 L-237 33 L-170 0 ${rib(-170, 1)} H53 ${[3, 2, 1, 0].map((i) => { const x = 170 - i * 29.6; return `H${(x - 29.6).toFixed(1)} L${(x - (i < 3 ? 18 : 19)).toFixed(1)} 9 H${(x - 7).toFixed(1)} L${x.toFixed(1)} ${i ? -3 : 0}`; }).join(' ')} L237 33 L250 55 V423 L240 447 L203 465 H-203 L-240 447 L-250 423Z`;
    const screw = (x) => `<circle cx="${x}" cy="428" r="18.6" fill="#6f7376"/><circle cx="${x}" cy="428" r="16.6" fill="url(#adr3)"/><path d="M${x - 3.4} 412 V444 M${x + 3.4} 412 V444" stroke="#55595c" stroke-width="2.6"/><path d="M${x} 413 V443" stroke="#b9bcbe" stroke-width="3"/><path d="M${x - 14} 421 A16 16 0 0 1 ${x + 6} 413" fill="none" stroke="#e8e9ea" stroke-width="2.4"/>`;
    const teeth = [-118, -88, -58, 58, 88, 118].map((x) => `<path d="M${x - 11} 459 L${x - 5} 471 H${x + 5} L${x + 11} 459Z" fill="#dfe2e4"/>`).join('');
    return `<defs>${lg('adr1', [[0, '#e4e7ea'], [.03, '#f4f5f7'], [.5, '#f3f4f6'], [.97, '#f0f2f4'], [1, '#d6dadd']])}${lg('adr2', [[0, '#fff', .8], [.03, '#fff', 0], [.85, '#8d959b', 0], [1, '#8d959b', .3]], DOWN)}${lg('adr3', [[0, '#d5d7d8'], [.5, '#a9acae'], [1, '#85898b']], 'x2=".7" y2="1"')}${lg('adr4', [[0, '#c2c4c5'], [.12, '#b2b4b5'], [.86, '#a4a7a8'], [.88, '#7d8082'], [1, '#6f7274']], DOWN)}</defs>${floor(130, 156, 74, 5)}
${U(RL.k, 130, RL.y, `<path d="M-206 458 H206 L172 470 H-172Z" fill="#a5aaae"/>${teeth}<path d="${up}" fill="url(#adr1)" stroke="#c9ced2" stroke-width="2" stroke-linejoin="round"/><path d="${up}" fill="url(#adr2)"/><path d="M-246 58 L-234 36 L-168 4 M168 4 L234 36 L246 58" fill="none" stroke="#fff" stroke-width="4"/>
<circle cy="107" r="30.6" fill="#f5f6f8" stroke="#3b3f43" stroke-width="2"/><path d="M-19 89 A26 26 0 0 1 19 89" fill="none" stroke="#fff" stroke-width="3"/><circle cx="125" cy="107" r="7.6" fill="#0d0e10"/><circle cx="-125" cy="107" r="8" fill="#b9c0c5"/><g fill="none" stroke="#b5babe" stroke-width="3.4" stroke-linecap="round"><circle cx="-125" cy="142" r="3.6"/><path d="M-134 135 Q-138 142 -134 149 M-116 135 Q-112 142 -116 149 M-141 131 Q-147 142 -141 153 M-109 131 Q-103 142 -109 153 M133 151 A11.6 11.6 0 1 1 137 141 M132 138 L137.4 142.4 L141 136"/></g>
<path d="M-200 316 V372 M-100 316 V372 M200 316 V372" stroke="#c3c8cb" stroke-width="2"/>${say(-150, 353, 'POWER', 15.5, '#b0b5b9', 'font-weight="600"')}${say(-150, 372, '12-48V', 15.5, '#b0b5b9', 'font-weight="600"')}${say(-50, 362, 'INPUT', 15.5, '#b0b5b9', 'font-weight="600"')}${say(125, 362, 'OUTPUT', 15.5, '#b0b5b9', 'font-weight="600"')}
<circle cx="-150" cy="324" r="7.8" fill="#b9c0c5"/>${Object.values(DOT).map((x) => `<circle cx="${x}" cy="324" r="8" fill="#fff" stroke="#d3d8db" stroke-width="1.6"/>`).join('')}
<rect x="-207" y="384" width="414" height="78" fill="#1a1c1e"/><rect x="-203.5" y="386.5" width="407" height="75" fill="url(#adr4)"/>${[-175, -125, -75, -25, 75, 125, 174].map(screw).join('')}${['+', '-', 'I1', 'I2', 'O1', 'COM', 'O2'].map((t, i) => say([-175, -125, -75, -25, 75, 125, 174][i], 459, t, 9, '#c9cccd')).join('')}`)}`;
  };
  const relayFront = (o) => {
    const K = RL.k, X = (v) => +(130 + v * K).toFixed(2), Y = (v) => +(RL.y + v * K).toFixed(2), live = o.link || 'online'; let s = [[-125, 107], [-150, 324]].map(([x, y]) => `<circle class="xled s-${live}" cx="${X(x)}" cy="${Y(y)}" r="2.3"/>`).join('');
    const one = (k, v, c) => `<g class="xt ${c}"><circle cx="${X(TERM[k])}" cy="${Y(428)}" r="6.6"/><circle class="xd" cx="${X(DOT[k])}" cy="${Y(324)}" r="2.6"/>${lost(v) ? at(X(TERM[k]), Y(428), v === 'unavailable' ? '<path d="M-3.4 -3.4 L3.4 3.4 M3.4 -3.4 L-3.4 3.4"/>' : '<path d="M-2.2 -2.4 Q-2.2 -4.6 0 -4.6 Q2.4 -4.6 2.4 -2.6 Q2.4 -1 0 .2 V1.6 M0 4.2 V4.4"/>', 1, 'xq') : ''}</g>`;
    o.inputs.slice(0, 2).forEach((i, n) => { s += one(`in${n + 1}`, i.v, lost(i.v) ? no(i.v) : i.on ? 'now cyan' : 'rest'); });
    o.outputs.slice(0, 2).forEach((v, n) => { s += one(`out${n + 1}`, v, lost(v) ? no(v) : ON.test(v) ? 'now green' : 'rest'); });
    return s;
  };
  const alarmed = (y, rs) => (o) => (o.panel === 'triggered' || (o.ev && o.ev.fresh && o.ev.type === 'panic') ? `<g class="waves">${rs.map((q, i) => `<path style="animation-delay:${i * .2}s" d="M${130 - q * .9} ${y - q * .44} A${q} ${q} 0 0 0 ${130 - q * .9} ${y + q * .44} M${130 + q * .9} ${y - q * .44} A${q} ${q} 0 0 1 ${130 + q * .9} ${y + q * .44}"/>`).join('')}</g>` : '');
  const at0 = { lens: [130, 84], wave: [130, 30] }, F = (B) => [B.y, B.k], fob = (n) => [n ? 'UniFi KeyFob (numbers)' : 'UniFi KeyFob', FOB(n), at0, , { h: FB.h, back: alarmed(100, [58, 67]), front: (o) => fobGlow(n)(o) + LED(130, F(FB)[0] + 293 * FB.k, 6, 5.7, 1, o) }];
  USP.add({
    unifi_keyfob: fob(false), unifi_keyfob_numbers: fob(true),
    unifi_alarm_keypad: ['UniFi Alarm Keypad', KEYPAD, at0, , { h: KP.h, back: alarmed(118, [46, 57, 68]), front: (o) => keyGlow({ ...o, keypad: true }) + LED(130, KP.y + 69 * KP.k, 8.6, 2.8, 1.4, o) + (o.ev && o.ev.fresh && o.ev.type === 'panic' ? `<path class="xs now red" d="M110 7 H150" stroke-width="5"/>` : '') }],
    unifi_alarm_hub: ['UniFi Alarm Hub', HUBS, at0, , { h: HB.h, wide: true, back: (o) => (o.panel === 'triggered' ? `<rect class="xh" x="${130 - 690 * HB.k - 2}" y="${HB.y - 2}" width="${1380 * HB.k + 4}" height="${2000 * HB.k + 4}" rx="17"/>` : ''), front: hubFront }],
    unifi_relay: ['UniFi Relay', RELAY, at0, , { h: RL.h, wide: true, front: relayFront }],
  }, MARKS, KEYS);
  const MODELS = ['unifi_keyfob', 'unifi_keyfob_numbers', 'unifi_alarm_keypad', 'unifi_alarm_hub', 'unifi_relay'], REMOTE = /keyfob|keypad/;

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--ad-ok:var(--appliance-ok-color,#43a047);--ad-alert:var(--appliance-alert-color,#db4437);--ad-warn:var(--appliance-warn-color,#ffa000);transition:box-shadow .5s}
.head{display:flex;align-items:center;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok .badge{background:color-mix(in srgb,var(--ad-ok) 20%,transparent);color:var(--ad-ok)}.warn .badge{background:color-mix(in srgb,var(--ad-warn) 22%,transparent);color:var(--ad-warn)}.alert .badge{background:color-mix(in srgb,var(--ad-alert) 22%,transparent);color:var(--ad-alert)}
ha-card.alert{box-shadow:0 0 0 1px color-mix(in srgb,var(--ad-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--ad-alert) 30%,transparent)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}.tile.hide{display:none}.tile.low .v{color:var(--ad-warn)}
` + USP.css + `
/* compact: small fixed places (180 x 130 px); the picture takes the height that is left */
ha-card.compact{display:flex;flex-direction:column;padding:6px}.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}.compact .tiles{display:none}.compact svg.usp{flex:1 1 130px;min-height:0;height:auto;margin-top:3px}
.usp .violet{color:#a98bff}.usp .green{color:#35d07f}.usp .mk.now:not(.go){animation:usblink 1.1s ease-in-out infinite}.usp .go{animation:usblink .9s steps(2,jump-none) infinite}.usp .mk.still{animation:none}.usp .mk.plain{color:#eef3f7}
.usp .xk{fill:currentColor;fill-opacity:.82;stroke:currentColor;stroke-width:1.2;filter:drop-shadow(0 0 4px currentColor)}.usp .xk.blue{color:#2f86ff}.usp .xk.set{fill-opacity:.3;filter:none}.usp .xk.now{animation:usblink .9s ease-in-out infinite}
.usp .xi{color:#fff;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;fill-opacity:1}.usp .xk.set .xi{color:#1f5fc0;stroke:#1f5fc0}.usp .xk.set.green .xi{color:#0f7a42;stroke:#0f7a42}.usp .xk.set.violet .xi{color:#5a3fc0;stroke:#5a3fc0}.usp .xi .tx{fill:#fff;font-size:9px}.usp .xk.set .xi .tx,.usp .xk.set .fd{fill:currentColor}.usp .fd{fill:#fff;stroke-width:.7}
.usp .xs{fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;filter:drop-shadow(0 0 4px currentColor)}.usp .xs path,.usp path.xs{animation:usblink .9s ease-in-out infinite}
.usp .xh{fill:#ff4a3d;stroke:#ff4a3d;stroke-width:4;filter:drop-shadow(0 0 7px #ff4a3d);animation:usblink .8s ease-in-out infinite}
.usp .xled{fill:#2f86ff;filter:drop-shadow(0 0 3px #2f86ff)}.usp .xled.s-recently_seen{fill:#9cc4ff;filter:none}.usp .xled.s-no_recent_heartbeat{fill:#ffb02e;filter:drop-shadow(0 0 3px #ffb02e)}.usp .xled.s-device_lost{fill:#ff3b2d;filter:drop-shadow(0 0 4px #ff3b2d);animation:usblink .8s steps(2,jump-none) infinite}.usp .xled.s-unavailable{fill:#23282d;filter:none;stroke:#7b848c;stroke-width:.8}.usp .xled.s-unknown{fill:#23282d;filter:none;stroke:#ffd54f;stroke-width:1.2;stroke-dasharray:1.6 1.2}
.usp .xt{fill:currentColor;fill-opacity:.8;stroke:currentColor;stroke-width:1.2}.usp .xt.now{filter:drop-shadow(0 0 3px currentColor);animation:usblink 1.1s ease-in-out infinite}.usp .xt.rest{color:#35a56a;fill-opacity:.1;stroke-width:.9}.usp .xt.never{color:#8f989f;fill-opacity:0}.usp .xt.na{color:#5c656d;fill:#3a4249;fill-opacity:.75;stroke-dasharray:3 2}.usp .xt.unk{color:#ffd54f;fill:#4b431f;fill-opacity:.85;stroke-dasharray:.2 2.6;stroke-linecap:round;stroke-width:1.8}
.usp .xt .xd{fill-opacity:1;stroke-width:.8;stroke-dasharray:none}.usp .xt.rest .xd{fill:#fff}.usp .xt.never .xd{fill:none;stroke-dasharray:1.3 1}.usp .xt.na .xd,.usp .xt.unk .xd{fill:none;stroke-width:1.1}.usp .xq{fill:none;stroke-width:1.7;stroke-linecap:round;stroke-dasharray:none;stroke:#fff}.usp .unk .xq{stroke:#ffd54f}
.usp .xc>rect{fill:#1d242b;stroke:currentColor;stroke-width:2}.usp .xc.now>rect{fill:currentColor}.usp .xc.na>rect{stroke-dasharray:4 2.8}.usp .xc.unk>rect{stroke-dasharray:.2 3.4;stroke-linecap:round}.usp .xc.unk .xi{stroke:#ffd54f}.usp .xc.more{color:#dfe5ea}.usp .xc.now{filter:drop-shadow(0 0 4px currentColor)}
.usp .xn{fill:#fff;stroke:none;font-size:10px;font-weight:700;text-anchor:middle}.usp .xc.orange .xn,.usp .xk.orange .xn{fill:#2a1600}.usp .xc.orange .xi,.usp .xt.orange .xi{color:#2a1600;stroke:#2a1600}.usp .xt.cyan .xi,.usp .xc.cyan .xi{color:#04343b;stroke:#04343b}.usp .xc.cyan .xn{fill:#04343b}
`;
  const TILES = [['last_event', 'mdi:gesture-tap-button'], ['alarm', 'mdi:shield-home'], ['link', 'mdi:access-point'], ['battery', 'mdi:battery'], ['inputs', 'mdi:import'], ['outputs', 'mdi:export']];

  class ApplianceAlarmDeviceCard extends HTMLElement {
    // config under its usual name: card-mod (findConfig) reads node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) { const h = hass || {}, f = (k) => Object.keys(h.states || {}).find((i) => ((h.entities || {})[i] || {}).translation_key === k) || ''; return { model: 'unifi_keyfob', entity_event: f('keyfob'), entity_status: f('fob_status') }; }
    // Read-only discovery. Leave access and alarm controls explicit.
    static deviceRules(c) { return abModel(c)?ABODE.rules(c):isSS(c?.model)?{}:{ _: 'battery', entity_status: 'sensor:fob_status|status' }; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      const d={event_seconds:30,battery_low:20,show_status:true,...c};
      this._c=abModel(d)?ABODE.config(d):isSS(d.model)?ssConfig(d):d;
      if(!alarmNative.has(this._c.model)&&!MODELS.includes(this._c.model))this._c.model=MODELS[0];
      clearTimeout(this._late);this._late=null;
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if(this._c&&(ch||alarmNative.has(this._c.model)))this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _title() { return this._c.name || (isSS(this._c.model) ? SS.name(this._c.model) : USP.title(this._c.model)); }
    // words of the integration itself, in the language of Home Assistant
    _say(s, attr) {
      const h = this._hass, raw = String((attr ? (s.attributes || {})[attr] : s.state) ?? '');
      if (!attr && lost(raw)) return this._t(raw);
      try { const t = attr ? h.formatEntityAttributeValue && h.formatEntityAttributeValue(s, attr) : h.formatEntityState && h.formatEntityState(s); if (t && t !== raw) return t; } catch (e) { /* raw value */ }
      const t = raw.replace(/_/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1);
    }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : d.toLocaleDateString(loc, { day: 'numeric', month: 'short' }); // the day alone: the tile is narrow
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}${isSS(this._c.model) ? SS.css : ''}</style><ha-card>
        <div class="head"><div class="title" id="adtitle"></div><div class="badge" id="adbadge"></div></div>
        ${isSS(this._c.model) ? SS.svg(this._c.model) : USP.svg(this._title(), this._c.model)}
        <div class="tiles">${(isSS(this._c.model) && SS.type(this._c.model) === 'temp' ? [...TILES,['temperature','mdi:thermometer']] : TILES).map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      const c = this._c, main = () => isSS(c.model) ? (['base2','base3'].includes(SS.type(c.model)) ? c.entity_alarm : SS.type(c.model) === 'temp' ? c.entity_temperature : ['siren','bell'].includes(SS.type(c.model)) ? c.entity_status : c.entity_battery) : list(c.entity_event)[0] || c.entity_status || c.entity_alarm || list(c.inputs)[0] || list(c.outputs)[0];
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(main()));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(el.dataset.id)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // an event entity: its type, whether it is recent, when it stops being so
    _event(id, s) {
      const a = (s && s.attributes) || {}, hold = Math.max(1, Number(this._c.event_seconds) || 30), left = USP.eventOf(s, hold); let type = String(a.event_type || '');
      // one entity per button (UniFi Sensors): the button is in its name
      if (type === 'press' || type === 'pressed') type = (/(disarm|arm|night|panic|left|right|function|main)(?:_\d+)?$/.exec(id) || [0, 'main'])[1];
      if (left) this._due.push(left);
      return { type, fresh: left > 0, seen: !!type, at: Date.parse(s && s.state) || 0, input: Number(a.input) || 0 };
    }

    _ssState(id) {
      if(typeof id!=='string')return null;
      const h=this._hass||{},reg=h.entities?.[id],d=this._c.device,devices=Array.isArray(d)?d:d?[d]:[];
      if(devices.length>1||reg&&(reg.platform!=='simplisafe'||devices.length&&reg.device_id!==devices[0]))return null;
      return h.states?.[id]||null;
    }
    _renderSS() {

      clearTimeout(this._late);
      const c = this._c, r = this._root, kind = SS.type(c.model), isBase = /^base/.test(kind), isSiren = ['siren','bell'].includes(kind), isTemp = kind === 'temp';
      const battery = !isBase && SS.battery(this._ssState(c.entity_battery)), panel = isBase && SS.panel(this._ssState(c.entity_alarm));
      const siren = isSiren && SS.binary(this._ssState(c.entity_status), 'safety'), ts = isTemp && this._ssState(c.entity_temperature), temp = SS.temperature(ts);
      const lo = battery?.state === 'on', panelState = panel?.state;
      const known = isBase ? !!panel : isSiren ? !!siren : isTemp ? Number.isFinite(temp) : !!battery;
      let cls = !known ? 'ss-unavailable' : panelState === 'triggered' || siren?.state === 'on' ? 'ss-alarm' : ['arming','pending'].includes(panelState) ? 'ss-pending' : panelState === 'armed_away' || panelState === 'armed_home' ? 'ss-armed' : lo ? 'ss-low' : 'ss-clear';
      const bv = battery ? (lo ? this._t('battery_low') : this._t('battery_normal')) : this._t('unavailable');
      const val = !known ? this._t('unavailable') : isBase ? this._say(panel) : isSiren ? (siren.state === 'on' ? this._t('alarm') : this._t('reported_clear')) : isTemp ? String(Math.round(temp * 10) / 10) + ' ' + ts.attributes.unit_of_measurement : bv;
      this._card.className = 'ss-device ' + cls + (cls === 'ss-alarm' ? ' alert' : cls === 'ss-low' || cls === 'ss-pending' ? ' warn' : '') + (c.compact ? ' compact' : '') + (c.animations === false ? ' noanim' : '');
      r.getElementById('adtitle').textContent = this._title();
      const badge = r.getElementById('adbadge'); badge.textContent = val; badge.style.display = c.show_status === false ? 'none' : '';
      const V = {
        battery: [!isBase && c.entity_battery, bv, '', lo],
        temperature: [isTemp && c.entity_temperature, Number.isFinite(temp) ? String(Math.round(temp * 10) / 10) : '--', Number.isFinite(temp) ? ts.attributes.unit_of_measurement : '', false],
      };
      r.querySelectorAll('.tile[data-k]').forEach(el => {
        const [id,v,u,l] = V[el.dataset.k] || [];
        el.dataset.id = id || ''; el.classList.toggle('hide', !id || c['show_'+el.dataset.k] === false); el.classList.toggle('low', !!l);
        el.querySelector('.lbl').textContent = this._t(el.dataset.k); const small = document.createElement('small'); small.textContent = u || ''; el.querySelector('.v').replaceChildren(v || '--',small);
      });
    }

    _render() {
      if(abModel(this._c))return ABODE.render(this,k=>this._t(k));
      if (!this._built) this._build();
      if (isSS(this._c.model)) { this._renderSS(); return; }
      const c = this._c, r = this._root, hub = c.model === 'unifi_alarm_hub', relay = c.model === 'unifi_relay', remote = REMOTE.test(c.model); this._due = [];
      const state = (id) => { const s = this._st(id); return s ? String(s.state) : 'unavailable'; }, events = list(c.entity_event), evs = events.map((id) => ({ id, s: this._st(id), ...this._event(id, this._st(id)) })), last = evs.reduce((a, b) => (b.at > (a ? a.at : 0) ? b : a), null);
      const inputs = list(c.inputs).map((id, i) => {
        const s = this._st(id), v = state(id), a = (s && s.attributes) || {};
        if (/^event\./.test(id)) { const e = this._event(id, s); return { id, n: i, v: v === 'unavailable' ? v : 'event', on: e.fresh, seen: e.seen, type: e.type, s }; }
        return { id, n: i, v, on: ON.test(v), seen: true, type: { motion: 'motion', occupancy: 'motion', door: 'entry_opened', window: 'entry_opened', opening: 'entry_opened', garage_door: 'entry_opened', smoke: 'smoke', sound: 'glass_break', tamper: 'tamper' }[a.device_class] || 'button_press', s };
      });
      const outputs = list(c.outputs), outV = outputs.map(state), panel = c.entity_alarm ? state(c.entity_alarm) : '', link = c.entity_status ? state(c.entity_status) : '', conn = list(c.indicators).find((i) => { const s = this._st(i); return s && (s.attributes || {}).device_class === 'connectivity'; }), cut = !!conn && state(conn) === 'off', off = (k) => list(c.indicators).some((i) => ((this._hass.entities || {})[i] || {}).translation_key === k && state(i) === 'off');
      const all = [...events, c.entity_status, c.entity_alarm, ...inputs.map((i) => i.id), ...outputs].filter(Boolean), dead = all.length > 0 && all.every((id) => state(id) === 'unavailable');
      const marks = [...(evs.length > 1 && last ? [[last.id, remote ? 'e_fob' : 'e_hub']] : events.slice(0, 1).map((id) => [id, remote ? 'e_fob' : 'e_hub'])), [c.entity_alarm, 'panel'], [c.entity_status, 'link'], [c.entity_battery, 'battery'],
        ...(relay ? inputs.slice(0, 2).map((i, n) => [i.id, `in${n + 1}`]) : []), ...outputs.slice(0, 3).map((id, n) => [id, `out${n + 1}`]), ...list(c.indicators).map((id) => [id, guess(id, ((this._st(id) || {}).attributes) || {})])];
      USP.draw(this, marks, undefined, undefined, { ev: last, inputs, outputs: outV, panel, link: link || (dead || cut ? 'unavailable' : ''), dead, armOff: off('fob_keypad_arm_indicator'), nightOff: off('fob_keypad_night_indicator') });
      clearTimeout(this._late); this._late = this._due.length ? setTimeout(() => this.isConnected && this._render(), Math.min(...this._due) * 1000 + 200) : 0;

      // badge: what needs a look first. The other entities of the device say what is wrong in words of the card, never « On »
      const wrong = {}, low = Number(c.battery_low);
      [c.entity_battery, ...list(c.indicators)].filter(Boolean).forEach((id) => {
        const s = this._st(id), a = (s && s.attributes) || {}, v = s ? String(s.state) : '', k = KEYS[((this._hass.entities || {})[id] || {}).translation_key] || guess(id, a) || a.device_class || (id === c.entity_battery ? 'battery' : '');
        if (k === 'tamper' && v === 'on') wrong.tamper = 1;
        else if (k === 'backup' && /^(low|critical)$/.test(v)) wrong[`backup_${v}`] = 1;
        else if (k === 'plug' && v === 'off') wrong.backup_off = 1;
        else if (k === 'fault' && v === 'on') wrong.zone_fault = 1;
        else if (k === 'battery' && (/^binary_sensor\./.test(id) ? v === 'on' : id === c.entity_battery && parseFloat(v) < low)) wrong.battery_low = 1;
      });
      const worst = ['backup_critical', 'backup_off', 'zone_fault', 'backup_low', 'battery_low'].find((k) => wrong[k]);
      const now = last && last.fresh ? last : null, hotIn = inputs.filter((i) => i.on), red = (k) => hue(k) === 'red', firstHot = hotIn.find((i) => red(i.type)) || hotIn[0], evText = (e) => this._say({ ...e.s, attributes: { ...e.s.attributes, event_type: e.type } }, 'event_type'), names = (i) => (i.s && i.s.attributes && i.s.attributes.friendly_name) || i.id;
      const main = this._st(c.entity_alarm), lnk = this._st(c.entity_status), gone = all.map(state), busy = [...hotIn.map((i) => i.id), ...outputs.filter((_, i) => ON.test(outV[i]))][0], L = gone.length && gone.every(lost) ? gone.find((v) => v === 'unknown' && !evs.length) || (dead ? 'unavailable' : '') : '';
      const [cls, text] = panel === 'triggered' ? ['alert', this._say(main)] : now && red(now.type) ? ['alert', evText(now)] : firstHot && red(firstHot.type) ? ['alert', names(firstHot)] : wrong.tamper ? ['alert', this._t('tamper')] : now ? ['warn', evText(now)] : /^(pending|arming|disarming)$/.test(panel) ? ['warn', this._say(main)] : link === 'device_lost' ? ['alert', this._say(lnk)] : link === 'no_recent_heartbeat' ? ['warn', this._say(lnk)] : L ? ['off', this._t(L)] : cut ? ['alert', this._t('offline')]
        : firstHot && hub ? ['warn', names(firstHot)] : worst ? [/_(critical|off)$/.test(worst) ? 'alert' : 'warn', this._t(worst)] : lost(link) ? ['off', this._t(link)] : lost(panel) ? ['off', this._t(panel)] : main ? ['ok', this._say(main)] : lnk ? ['ok', this._say(lnk)] : relay && gone.some(lost) ? ['off', this._t(gone.find(lost))] : ['ok', relay && busy ? names({ id: busy, s: this._st(busy) }) : this._t('ready')];
      this._card.className = `usp-on ${cls}${c.compact ? ' compact' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('adtitle').textContent = this._title();
      const badge = r.getElementById('adbadge'); badge.textContent = text; badge.style.display = c.show_status === false ? 'none' : '';

      const bs = this._st(c.entity_battery), bat = parseFloat(bs && bs.state), count = (l, on) => `${l.filter(on).length} / ${l.length}`;
      const V = {
        last_event: [events[0] && ((last && last.id) || events[0]), last && last.type && last.at ? this._time(last.s.state) : '--', ''], alarm: [c.entity_alarm, main ? this._say(main) : '--', ''], link: [c.entity_status, lnk ? this._say(lnk) : '--', ''],
        battery: [c.entity_battery, isNaN(bat) ? '--' : String(Math.round(bat)), isNaN(bat) ? '' : '%', bat < Number(c.battery_low)], inputs: [inputs.length && (firstHot || inputs[0]).id, count(inputs, (i) => i.on), ''], outputs: [outputs[0], count(outV, (v) => ON.test(v)), ''],
      };
      r.querySelectorAll('.tile[data-k]').forEach((el) => {
        const k = el.dataset.k; if (!V[k]) return;
        const [id, val, unit, low] = V[k];
        el.dataset.id = id || ''; el.classList.toggle('hide', !id || c[`show_${k}`] === false); el.classList.toggle('low', !!low);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(val, small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceAlarmDeviceCard);

  /* ---- visual editor ---- */
  class ApplianceAlarmDeviceCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const before=this._c?.model;this._c=e.detail.value;if(before!==this._c.model)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] }, multi = ['entity_event', 'inputs', 'outputs', 'indicators'];
      const ent = (name, domain, multiple) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple: true } : {}) } } });
      const bool = (name, def = true) => ({ name, default: def, selector: { boolean: {} } });
      this._form.hass = this._hass;
      this._form.data = { ...this._c, ...Object.fromEntries(multi.filter((k) => this._c[k] != null).map((k) => [k, list(this._c[k])])) };
      this._form.computeHelper = s => s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined;
      this._form.schema = abModel(this._c)?[
        {name:'device',selector:{device:{multiple:false}}},{name:'name',selector:{text:{}}},
        {name:'model',selector:{select:{mode:'dropdown',options:modelOptions()}}},
        ...(abModel(this._c).kind==='hub'?[ent('entity_alarm',['alarm_control_panel'])]:[ent('entity_status',['binary_sensor'])]),
        bool('animations'),window.applianceLanguageField(T),
      ]:isSS(this._c.model)?[
        {name:'device',selector:{device:{multiple:false}}},{name:'name',selector:{text:{}}},
        {name:'model',selector:{select:{mode:'dropdown',options:modelOptions()}}},
        ...ssFields(this._c.model).map(k=>ent(k,k==='entity_alarm'?['alarm_control_panel']:k==='entity_temperature'?['sensor']:['binary_sensor'])),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        bool('show_status'),...(ssFields(this._c.model).includes('entity_battery')?[bool('show_battery')]:[]),...(SS.type(this._c.model)==='temp'?[bool('show_temperature')]:[]),
        bool('compact',false),bool('animations'),window.applianceLanguageField(T)
      ]:[

        ...(window.applianceDeviceWrap ? [{ name: 'device', selector: { device: { multiple: true } } }] : []),
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'model', default: MODELS[0], selector: { select: { mode: 'dropdown', options: modelOptions() } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []),
        ent('entity_event', ['event'], true),
        { name: 'event_seconds', default: 30, selector: { number: { min: 1, max: 600, step: 1, mode: 'box', unit_of_measurement: 's' } } },
        ent('entity_status', isSS(this._c.model) ? ['binary_sensor'] : ['sensor']),
        ...(SS.type(this._c.model) === 'temp' ? [ent('entity_temperature', ['sensor'])] : []),
        ent('entity_alarm', ['alarm_control_panel']),
        ent('inputs', ['event', 'binary_sensor'], true),
        ent('outputs', ['switch', 'binary_sensor'], true),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('indicators', null, true),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...TILES.map(([k]) => bool(`show_${k}`)), ...(SS.type(this._c.model) === 'temp' ? [bool('show_temperature')] : []), bool('compact', false), bool('animations')] },
      ];
      this._form.computeLabel = (s) => tr[`f_${s.name}`] ?? (s.name.startsWith('show_') ? tr[s.name.slice(5)] : undefined) ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceAlarmDeviceCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Animated key fob, alarm keypad, alarm hub and relay: buttons pressed, inputs, outputs, status, battery.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/alarm-device.md',
  });
})();
