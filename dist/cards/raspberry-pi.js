/* Carte « Raspberry Pi » — custom:appliance-raspberry-pi-card
 * Carte Raspberry Pi 4 vue de dessus, dessinée en SVG, suivie par l'intégration System Monitor (ou Glances / Raspberry Pi Power Supply Checker).
 * Animations : LED verte d'activité qui clignote avec le CPU, LED rouge d'alimentation, LED du port Ethernet et paquets qui montent / descendent selon le débit,
 * halo du processeur qui vire au rouge avec la température, chaleur qui monte en surchauffe, sous-tension (éclair orange).
 * Tuiles avec barre de progression : CPU, température, RAM, disque ; débits, volumes, durée de fonctionnement.
 * États : idle, running, busy, hot, off, unavailable.
 * Modèles (model) : pi4 (défaut), pi5, pi3, pi3_plus, pi_zero_2w, pi500, pi500_plus, ha_green et ha_yellow (boîtiers Home Assistant Green / Yellow). home_assistant: true (implicite pour les boîtiers HA)
 * ajoute le logo Home Assistant et les tuiles de version Core / OS / Supervisor de l'intégration Supervisor (entités update.*, trouvées toutes seules).
 */
(() => {
  const TAG = 'appliance-raspberry-pi-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Raspberry Pi","off":"Off","idle":"Idle","running":"Running","busy":"Busy","hot":"Overheating","unavailable":"Unavailable","cpu":"CPU use","temp":"CPU temp","ram":"RAM use","ram_free":"RAM free","disk":"Disk","down":"Download","up":"Upload","data_down":"Data down","data_up":"Data up","uptime":"Uptime","power":"Power supply","power_ok":"OK","undervoltage_short":"Low voltage","overheating":"Overheating","undervoltage":"Undervoltage: check the power supply","disk_full":"Disk almost full","ram_full":"Memory saturated","d":"d","f_entity":"Online (binary sensor, optional)","f_entity_ram_free":"Free RAM","f_entity_disk_total":"Total disk size (when disk used is in GB)","f_entity_data_down":"Data downloaded (total)","f_entity_data_up":"Data uploaded (total)","f_entity_power_status":"Power supply status (binary sensor, on = undervoltage)","f_show_ram_free":"Free RAM tile","f_show_data_down":"Data downloaded tile","f_show_data_up":"Data uploaded tile","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Home Assistant update available","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logo, versions)","f_show_versions":"Home Assistant version tiles","f_update_alert":"Alert when an update is available","f_entity_update_core":"Home Assistant Core update","f_entity_update_os":"Home Assistant OS update","f_entity_update_supervisor":"Supervisor update","fan":"Fan","model_pi5":"Raspberry Pi 5"},"cs":{"name":"Raspberry Pi","off":"Vypnuto","idle":"Nečinný","running":"Běží","busy":"Zatížen","hot":"Přehřívá se","unavailable":"Nedostupné","cpu":"Využití CPU","temp":"Teplota CPU","ram":"Využití RAM","ram_free":"Volná RAM","disk":"Disk","down":"Stahování","up":"Odesílání","data_down":"Stažená data","data_up":"Odeslaná data","uptime":"Doba provozu","power":"Napájení","power_ok":"OK","undervoltage_short":"Nízké napětí","overheating":"Přehřívá se","undervoltage":"Nízké napětí: zkontrolujte napájecí zdroj","disk_full":"Disk téměř plný","ram_full":"Paměť je plná","d":"d","f_entity":"Online (binární senzor, volitelné)","f_entity_ram_free":"Volná RAM","f_entity_disk_total":"Celková velikost disku (pokud je využití v GB)","f_entity_data_down":"Stažená data (celkem)","f_entity_data_up":"Odeslaná data (celkem)","f_entity_power_status":"Stav napájení (binární senzor, zapnuto = nízké napětí)","f_show_ram_free":"Dlaždice volné RAM","f_show_data_down":"Dlaždice stažených dat","f_show_data_up":"Dlaždice odeslaných dat","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"K dispozici je aktualizace Home Assistantu","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logo, verze)","f_show_versions":"Dlaždice verzí Home Assistantu","f_update_alert":"Upozornit na dostupnou aktualizaci","f_entity_update_core":"Aktualizace Home Assistant Core","f_entity_update_os":"Aktualizace Home Assistant OS","f_entity_update_supervisor":"Aktualizace Supervisoru","fan":"Ventilátor","model_pi5":"Raspberry Pi 5"},"da":{"name":"Raspberry Pi","off":"Slukket","idle":"Hviler","running":"Kører","busy":"Optaget","hot":"Overophedning","unavailable":"Utilgængelig","cpu":"CPU-forbrug","temp":"CPU-temp.","ram":"RAM-forbrug","ram_free":"Ledig RAM","disk":"Disk","down":"Download","up":"Upload","data_down":"Data ned","data_up":"Data op","uptime":"Oppetid","power":"Strømforsyning","power_ok":"OK","undervoltage_short":"Lav spænding","overheating":"Overophedning","undervoltage":"Underspænding: tjek strømforsyningen","disk_full":"Disken er næsten fuld","ram_full":"Hukommelsen er mættet","d":"d","f_entity":"Online (binær sensor, valgfri)","f_entity_ram_free":"Ledig RAM","f_entity_disk_total":"Diskens samlede størrelse (når forbruget er i GB)","f_entity_data_down":"Downloadede data (i alt)","f_entity_data_up":"Uploadede data (i alt)","f_entity_power_status":"Strømforsyningens status (binær sensor, tændt = underspænding)","f_show_ram_free":"Felt for ledig RAM","f_show_data_down":"Felt for downloadede data","f_show_data_up":"Felt for uploadede data","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Opdatering til Home Assistant tilgængelig","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logo, versioner)","f_show_versions":"Felter for Home Assistant-versioner","f_update_alert":"Advar når en opdatering er tilgængelig","f_entity_update_core":"Opdatering af Home Assistant Core","f_entity_update_os":"Opdatering af Home Assistant OS","f_entity_update_supervisor":"Opdatering af Supervisor","fan":"Blæser","model_pi5":"Raspberry Pi 5"},"de":{"name":"Raspberry Pi","off":"Aus","idle":"Leerlauf","running":"Läuft","busy":"Ausgelastet","hot":"Überhitzt","unavailable":"Nicht verfügbar","cpu":"CPU-Last","temp":"CPU-Temp.","ram":"RAM-Nutzung","ram_free":"RAM frei","disk":"Festplatte","down":"Download","up":"Upload","data_down":"Daten Download","data_up":"Daten Upload","uptime":"Betriebszeit","power":"Netzteil","power_ok":"OK","undervoltage_short":"Unterspannung","overheating":"Überhitzung","undervoltage":"Unterspannung: Netzteil prüfen","disk_full":"Festplatte fast voll","ram_full":"Speicher ausgelastet","d":"d","f_entity":"Online (Binärsensor, optional)","f_entity_ram_free":"Freier RAM","f_entity_disk_total":"Gesamtgröße des Datenträgers (wenn die Belegung in GB ist)","f_entity_data_down":"Heruntergeladene Daten (gesamt)","f_entity_data_up":"Hochgeladene Daten (gesamt)","f_entity_power_status":"Netzteilstatus (Binärsensor, an = Unterspannung)","f_show_ram_free":"Kachel Freier RAM","f_show_data_down":"Kachel Heruntergeladene Daten","f_show_data_up":"Kachel Hochgeladene Daten","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Home-Assistant-Update verfügbar","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modell","f_home_assistant":"Home Assistant (Logo, Versionen)","f_show_versions":"Kacheln Home-Assistant-Versionen","f_update_alert":"Warnung bei verfügbarem Update","f_entity_update_core":"Update Home Assistant Core","f_entity_update_os":"Update Home Assistant OS","f_entity_update_supervisor":"Update Supervisor","fan":"Lüfter","model_pi5":"Raspberry Pi 5"},"es":{"name":"Raspberry Pi","off":"Apagada","idle":"Inactiva","running":"En marcha","busy":"Ocupada","hot":"Sobrecalentamiento","unavailable":"No disponible","cpu":"Uso de CPU","temp":"Temp. CPU","ram":"Uso de RAM","ram_free":"RAM libre","disk":"Disco","down":"Descarga","up":"Subida","data_down":"Datos descargados","data_up":"Datos subidos","uptime":"Tiempo en marcha","power":"Alimentación","power_ok":"OK","undervoltage_short":"Tensión baja","overheating":"Sobrecalentamiento","undervoltage":"Subtensión: revisa la fuente de alimentación","disk_full":"Disco casi lleno","ram_full":"Memoria saturada","d":"d","f_entity":"En línea (sensor binario, opcional)","f_entity_ram_free":"RAM libre","f_entity_disk_total":"Tamaño total del disco (si el uso está en GB)","f_entity_data_down":"Datos descargados (total)","f_entity_data_up":"Datos subidos (total)","f_entity_power_status":"Estado de la alimentación (sensor binario, on = subtensión)","f_show_ram_free":"Mostrar la RAM libre","f_show_data_down":"Mostrar los datos descargados","f_show_data_up":"Mostrar los datos subidos","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Actualización de Home Assistant disponible","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modelo","f_home_assistant":"Home Assistant (logo, versiones)","f_show_versions":"Mosaicos de versiones de Home Assistant","f_update_alert":"Alerta cuando hay una actualización","f_entity_update_core":"Actualización de Home Assistant Core","f_entity_update_os":"Actualización de Home Assistant OS","f_entity_update_supervisor":"Actualización del Supervisor","fan":"Ventilador","model_pi5":"Raspberry Pi 5"},"fr":{"name":"Raspberry Pi","off":"Éteint","idle":"Au repos","running":"En marche","busy":"Occupé","hot":"Surchauffe","unavailable":"Indisponible","cpu":"CPU","temp":"Temp. CPU","ram":"RAM utilisée","ram_free":"RAM libre","disk":"Disque","down":"Téléchargement","up":"Envoi","data_down":"Données reçues","data_up":"Données envoyées","uptime":"En ligne depuis","power":"Alimentation","power_ok":"OK","undervoltage_short":"Tension basse","overheating":"Surchauffe","undervoltage":"Sous-tension : vérifie l'alimentation","disk_full":"Disque presque plein","ram_full":"Mémoire saturée","d":"j","f_entity":"En ligne (capteur binaire, facultatif)","f_entity_ram_free":"RAM libre","f_entity_disk_total":"Taille totale du disque (si le disque utilisé est en Go)","f_entity_data_down":"Données reçues (total)","f_entity_data_up":"Données envoyées (total)","f_entity_power_status":"État de l'alimentation (capteur binaire, on = sous-tension)","f_show_ram_free":"Tuile RAM libre","f_show_data_down":"Tuile données reçues","f_show_data_up":"Tuile données envoyées","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Mise à jour de Home Assistant disponible","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modèle","f_home_assistant":"Home Assistant (logo, versions)","f_show_versions":"Tuiles des versions de Home Assistant","f_update_alert":"Alerte quand une mise à jour est disponible","f_entity_update_core":"Mise à jour de Home Assistant Core","f_entity_update_os":"Mise à jour de Home Assistant OS","f_entity_update_supervisor":"Mise à jour du Supervisor","fan":"Ventilateur","model_pi5":"Raspberry Pi 5"},"hu":{"name":"Raspberry Pi","off":"Ki","idle":"Tétlen","running":"Fut","busy":"Foglalt","hot":"Túlmelegedés","unavailable":"Nem elérhető","cpu":"CPU-használat","temp":"CPU hőm.","ram":"RAM-használat","ram_free":"Szabad RAM","disk":"Lemez","down":"Letöltés","up":"Feltöltés","data_down":"Letöltött adat","data_up":"Feltöltött adat","uptime":"Üzemidő","power":"Tápellátás","power_ok":"OK","undervoltage_short":"Alacsony feszültség","overheating":"Túlmelegedés","undervoltage":"Alulfeszültség: ellenőrizd a tápegységet","disk_full":"A lemez majdnem tele","ram_full":"A memória betelt","d":"n","f_entity":"Online (binary sensor, nem kötelező)","f_entity_ram_free":"Szabad RAM","f_entity_disk_total":"A lemez teljes mérete (ha a használat GB-ban van)","f_entity_data_down":"Letöltött adat (összesen)","f_entity_data_up":"Feltöltött adat (összesen)","f_entity_power_status":"Tápellátás állapota (binary sensor, be = alulfeszültség)","f_show_ram_free":"Szabad RAM csempe","f_show_data_down":"Letöltött adat csempe","f_show_data_up":"Feltöltött adat csempe","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Home Assistant frissítés érhető el","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Típus","f_home_assistant":"Home Assistant (logó, verziók)","f_show_versions":"Home Assistant verziócsempék","f_update_alert":"Riasztás, ha frissítés érhető el","f_entity_update_core":"Home Assistant Core frissítés","f_entity_update_os":"Home Assistant OS frissítés","f_entity_update_supervisor":"Supervisor frissítés","fan":"Ventilátor","model_pi5":"Raspberry Pi 5"},"it":{"name":"Raspberry Pi","off":"Spento","idle":"A riposo","running":"In funzione","busy":"Occupato","hot":"Surriscaldamento","unavailable":"Non disponibile","cpu":"Uso CPU","temp":"Temp. CPU","ram":"Uso RAM","ram_free":"RAM libera","disk":"Disco","down":"Download","up":"Upload","data_down":"Dati in download","data_up":"Dati in upload","uptime":"Tempo di attività","power":"Alimentazione","power_ok":"OK","undervoltage_short":"Tensione bassa","overheating":"Surriscaldamento","undervoltage":"Sottotensione: controlla l'alimentatore","disk_full":"Disco quasi pieno","ram_full":"Memoria satura","d":"g","f_entity":"Online (binary sensor, opzionale)","f_entity_ram_free":"RAM libera","f_entity_disk_total":"Dimensione totale del disco (se lo spazio usato è in GB)","f_entity_data_down":"Dati scaricati (totale)","f_entity_data_up":"Dati caricati (totale)","f_entity_power_status":"Stato dell'alimentazione (binary sensor, on = sottotensione)","f_show_ram_free":"Riquadro RAM libera","f_show_data_down":"Riquadro dati scaricati","f_show_data_up":"Riquadro dati caricati","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Aggiornamento di Home Assistant disponibile","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modello","f_home_assistant":"Home Assistant (logo, versioni)","f_show_versions":"Riquadri versione di Home Assistant","f_update_alert":"Avvisa quando è disponibile un aggiornamento","f_entity_update_core":"Aggiornamento di Home Assistant Core","f_entity_update_os":"Aggiornamento di Home Assistant OS","f_entity_update_supervisor":"Aggiornamento del Supervisor","fan":"Ventola","model_pi5":"Raspberry Pi 5"},"nb":{"name":"Raspberry Pi","off":"Av","idle":"Hvile","running":"I drift","busy":"Opptatt","hot":"Overopphetet","unavailable":"Utilgjengelig","cpu":"CPU-bruk","temp":"CPU-temp.","ram":"RAM-bruk","ram_free":"Ledig RAM","disk":"Disk","down":"Nedlasting","up":"Opplasting","data_down":"Data ned","data_up":"Data opp","uptime":"Oppetid","power":"Strømforsyning","power_ok":"OK","undervoltage_short":"Lav spenning","overheating":"Overoppheting","undervoltage":"Underspenning: sjekk strømforsyningen","disk_full":"Disken er nesten full","ram_full":"Minnet er mettet","d":"d","f_entity":"Online (binær sensor, valgfri)","f_entity_ram_free":"Ledig RAM","f_entity_disk_total":"Diskens totale størrelse (når brukt plass er i GB)","f_entity_data_down":"Data lastet ned (totalt)","f_entity_data_up":"Data lastet opp (totalt)","f_entity_power_status":"Status for strømforsyning (binær sensor, på = underspenning)","f_show_ram_free":"Rute for ledig RAM","f_show_data_down":"Rute for data lastet ned","f_show_data_up":"Rute for data lastet opp","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Oppdatering av Home Assistant tilgjengelig","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modell","f_home_assistant":"Home Assistant (logo, versjoner)","f_show_versions":"Versjonsruter for Home Assistant","f_update_alert":"Varsle når en oppdatering er tilgjengelig","f_entity_update_core":"Oppdatering av Home Assistant Core","f_entity_update_os":"Oppdatering av Home Assistant OS","f_entity_update_supervisor":"Oppdatering av Supervisor","fan":"Vifte","model_pi5":"Raspberry Pi 5"},"nl":{"name":"Raspberry Pi","off":"Uit","idle":"Inactief","running":"Actief","busy":"Druk","hot":"Oververhit","unavailable":"Niet beschikbaar","cpu":"CPU-gebruik","temp":"CPU-temp.","ram":"RAM-gebruik","ram_free":"RAM vrij","disk":"Schijf","down":"Download","up":"Upload","data_down":"Data down","data_up":"Data up","uptime":"Uptime","power":"Voeding","power_ok":"OK","undervoltage_short":"Lage spanning","overheating":"Oververhitting","undervoltage":"Onderspanning: controleer de voeding","disk_full":"Schijf bijna vol","ram_full":"Geheugen vol","d":"d","f_entity":"Online (binaire sensor, optioneel)","f_entity_ram_free":"Vrij RAM","f_entity_disk_total":"Totale schijfgrootte (als het gebruik in GB is)","f_entity_data_down":"Gedownloade data (totaal)","f_entity_data_up":"Geüploade data (totaal)","f_entity_power_status":"Status voeding (binaire sensor, aan = onderspanning)","f_show_ram_free":"Tegel vrij RAM","f_show_data_down":"Tegel gedownloade data","f_show_data_up":"Tegel geüploade data","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Home Assistant-update beschikbaar","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logo, versies)","f_show_versions":"Tegels Home Assistant-versies","f_update_alert":"Melden als er een update beschikbaar is","f_entity_update_core":"Home Assistant Core-update","f_entity_update_os":"Home Assistant OS-update","f_entity_update_supervisor":"Supervisor-update","fan":"Ventilator","model_pi5":"Raspberry Pi 5"},"pl":{"name":"Raspberry Pi","off":"Wyłączony","idle":"Bezczynny","running":"Działa","busy":"Zajęty","hot":"Przegrzanie","unavailable":"Niedostępny","cpu":"Użycie CPU","temp":"Temp. CPU","ram":"Użycie RAM","ram_free":"Wolny RAM","disk":"Dysk","down":"Pobieranie","up":"Wysyłanie","data_down":"Dane pobrane","data_up":"Dane wysłane","uptime":"Czas pracy","power":"Zasilanie","power_ok":"OK","undervoltage_short":"Niskie napięcie","overheating":"Przegrzanie","undervoltage":"Zbyt niskie napięcie: sprawdź zasilacz","disk_full":"Dysk prawie pełny","ram_full":"Pamięć przepełniona","d":"d","f_entity":"Online (czujnik binarny, opcjonalnie)","f_entity_ram_free":"Wolny RAM","f_entity_disk_total":"Całkowity rozmiar dysku (gdy zajęte miejsce jest w GB)","f_entity_data_down":"Dane pobrane (łącznie)","f_entity_data_up":"Dane wysłane (łącznie)","f_entity_power_status":"Stan zasilania (czujnik binarny, włączony = zbyt niskie napięcie)","f_show_ram_free":"Kafelek wolnego RAM","f_show_data_down":"Kafelek danych pobranych","f_show_data_up":"Kafelek danych wysłanych","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Dostępna aktualizacja Home Assistant","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logo, wersje)","f_show_versions":"Kafelki wersji Home Assistant","f_update_alert":"Alert o dostępnej aktualizacji","f_entity_update_core":"Aktualizacja Home Assistant Core","f_entity_update_os":"Aktualizacja Home Assistant OS","f_entity_update_supervisor":"Aktualizacja Supervisor","fan":"Wentylator","model_pi5":"Raspberry Pi 5"},"pt-BR":{"name":"Raspberry Pi","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Atividade elevada","hot":"Superaquecimento","unavailable":"Indisponível","cpu":"Uso da CPU","temp":"Temp. CPU","ram":"Uso de RAM","ram_free":"RAM livre","disk":"Disco","down":"Download","up":"Upload","data_down":"Dados recebidos","data_up":"Dados enviados","uptime":"Tempo de atividade","power":"Alimentação","power_ok":"OK","undervoltage_short":"Tensão baixa","overheating":"Superaquecimento","undervoltage":"Subtensão: verifique a alimentação","disk_full":"Disco quase cheio","ram_full":"Memória saturada","d":"d","f_entity":"Online (sensor binário, opcional)","f_entity_ram_free":"RAM livre","f_entity_disk_total":"Tamanho total do disco (quando o espaço usado está em GB)","f_entity_data_down":"Dados recebidos (total)","f_entity_data_up":"Dados enviados (total)","f_entity_power_status":"Estado da alimentação (sensor binário, on = subtensão)","f_show_ram_free":"Bloco de RAM livre","f_show_data_down":"Bloco dos dados recebidos","f_show_data_up":"Bloco dos dados enviados","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Atualização do Home Assistant disponível","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modelo","f_home_assistant":"Home Assistant (logo, versões)","f_show_versions":"Blocos das versões do Home Assistant","f_update_alert":"Alerta quando há uma atualização","f_entity_update_core":"Atualização do Home Assistant Core","f_entity_update_os":"Atualização do Home Assistant OS","f_entity_update_supervisor":"Atualização do Supervisor","fan":"Ventoinha","model_pi5":"Raspberry Pi 5"},"pt-PT":{"name":"Raspberry Pi","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Atividade elevada","hot":"Sobreaquecimento","unavailable":"Indisponível","cpu":"Utilização da CPU","temp":"Temp. CPU","ram":"Utilização de RAM","ram_free":"RAM livre","disk":"Disco","down":"Receção","up":"Envio","data_down":"Dados recebidos","data_up":"Dados enviados","uptime":"Tempo de atividade","power":"Alimentação","power_ok":"OK","undervoltage_short":"Tensão baixa","overheating":"Sobreaquecimento","undervoltage":"Subtensão: verifique a alimentação","disk_full":"Disco quase cheio","ram_full":"Memória saturada","d":"d","f_entity":"Online (sensor binário, opcional)","f_entity_ram_free":"RAM livre","f_entity_disk_total":"Tamanho total do disco (quando o espaço usado está em GB)","f_entity_data_down":"Dados recebidos (total)","f_entity_data_up":"Dados enviados (total)","f_entity_power_status":"Estado da alimentação (sensor binário, on = subtensão)","f_show_ram_free":"Bloco de RAM livre","f_show_data_down":"Bloco dos dados recebidos","f_show_data_up":"Bloco dos dados enviados","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Atualização do Home Assistant disponível","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modelo","f_home_assistant":"Home Assistant (logótipo, versões)","f_show_versions":"Mosaicos das versões do Home Assistant","f_update_alert":"Alerta quando há uma atualização","f_entity_update_core":"Atualização do Home Assistant Core","f_entity_update_os":"Atualização do Home Assistant OS","f_entity_update_supervisor":"Atualização do Supervisor","fan":"Ventoinha","model_pi5":"Raspberry Pi 5"},"ro":{"name":"Raspberry Pi","off":"Oprit","idle":"Inactiv","running":"În funcțiune","busy":"Ocupat","hot":"Supraîncălzire","unavailable":"Indisponibil","cpu":"Utilizare CPU","temp":"Temp. CPU","ram":"Utilizare RAM","ram_free":"RAM liber","disk":"Disc","down":"Descărcare","up":"Încărcare","data_down":"Date descărcate","data_up":"Date încărcate","uptime":"Timp de funcționare","power":"Alimentare","power_ok":"OK","undervoltage_short":"Tensiune scăzută","overheating":"Supraîncălzire","undervoltage":"Tensiune scăzută: verifică alimentarea","disk_full":"Disc aproape plin","ram_full":"Memorie saturată","d":"z","f_entity":"Online (binary sensor, opțional)","f_entity_ram_free":"RAM liber","f_entity_disk_total":"Dimensiunea totală a discului (când utilizarea este în GB)","f_entity_data_down":"Date descărcate (total)","f_entity_data_up":"Date încărcate (total)","f_entity_power_status":"Starea alimentării (binary sensor, pornit = tensiune scăzută)","f_show_ram_free":"Placa RAM liber","f_show_data_down":"Placa date descărcate","f_show_data_up":"Placa date încărcate","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Actualizare Home Assistant disponibilă","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logo, versiuni)","f_show_versions":"Plăcile versiunilor Home Assistant","f_update_alert":"Alertă când o actualizare este disponibilă","f_entity_update_core":"Actualizare Home Assistant Core","f_entity_update_os":"Actualizare Home Assistant OS","f_entity_update_supervisor":"Actualizare Supervisor","fan":"Ventilator","model_pi5":"Raspberry Pi 5"},"ru":{"name":"Raspberry Pi","off":"Выключен","idle":"Простой","running":"Работает","busy":"Нагружен","hot":"Перегрев","unavailable":"Недоступно","cpu":"Нагрузка ЦП","temp":"Темп. ЦП","ram":"Занято ОЗУ","ram_free":"Свободно ОЗУ","disk":"Диск","down":"Скачивание","up":"Отдача","data_down":"Скачано","data_up":"Отдано","uptime":"Время работы","power":"Питание","power_ok":"ОК","undervoltage_short":"Низкое напр.","overheating":"Перегрев","undervoltage":"Просадка напряжения: проверьте блок питания","disk_full":"Диск почти полон","ram_full":"Память заполнена","d":"д","f_entity":"В сети (бинарный сенсор, необязательно)","f_entity_ram_free":"Свободная ОЗУ","f_entity_disk_total":"Общий объём диска (если занятое место в ГБ)","f_entity_data_down":"Скачано данных (всего)","f_entity_data_up":"Отдано данных (всего)","f_entity_power_status":"Статус питания (бинарный сенсор, вкл = просадка)","f_show_ram_free":"Плитка свободной ОЗУ","f_show_data_down":"Плитка скачанных данных","f_show_data_up":"Плитка отданных данных","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Доступно обновление Home Assistant","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Модель","f_home_assistant":"Home Assistant (логотип, версии)","f_show_versions":"Плитки версий Home Assistant","f_update_alert":"Уведомлять о доступном обновлении","f_entity_update_core":"Обновление Home Assistant Core","f_entity_update_os":"Обновление Home Assistant OS","f_entity_update_supervisor":"Обновление Supervisor","fan":"Вентилятор","model_pi5":"Raspberry Pi 5"},"sr":{"name":"Raspberry Pi","off":"Искључено","idle":"Мировање","running":"У раду","busy":"Заузето","hot":"Прегревање","unavailable":"Недоступно","cpu":"Заузеће CPU-а","temp":"Темп. CPU-а","ram":"Заузеће RAM-а","ram_free":"Слободан RAM","disk":"Диск","down":"Преузимање","up":"Отпремање","data_down":"Преузети подаци","data_up":"Отпремљени подаци","uptime":"Време непрекидног рада","power":"Напајање","power_ok":"OK","undervoltage_short":"Низак напон","overheating":"Прегревање","undervoltage":"Пренизак напон: проверите напајање","disk_full":"Диск скоро пун","ram_full":"Меморија попуњена","d":"д","f_entity":"На мрежи (бинарни сензор, опционо)","f_entity_ram_free":"Слободан RAM","f_entity_disk_total":"Укупна величина диска (када је заузеће у GB)","f_entity_data_down":"Преузети подаци (укупно)","f_entity_data_up":"Отпремљени подаци (укупно)","f_entity_power_status":"Статус напајања (бинарни сензор, укључено = пренизак напон)","f_show_ram_free":"Плочица: слободан RAM","f_show_data_down":"Плочица: преузети подаци","f_show_data_up":"Плочица: отпремљени подаци","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Доступно је ажурирање за Home Assistant","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Модел","f_home_assistant":"Home Assistant (логотип, верзије)","f_show_versions":"Плочице верзија за Home Assistant","f_update_alert":"Упозори када је доступно ажурирање","f_entity_update_core":"Ажурирање за Home Assistant Core","f_entity_update_os":"Ажурирање за Home Assistant OS","f_entity_update_supervisor":"Ажурирање за Supervisor","fan":"Вентилатор","model_pi5":"Raspberry Pi 5"},"sr-Latn":{"name":"Raspberry Pi","off":"Isključeno","idle":"Mirovanje","running":"U radu","busy":"Zauzeto","hot":"Pregrevanje","unavailable":"Nedostupno","cpu":"Zauzeće CPU-a","temp":"Temp. CPU-a","ram":"Zauzeće RAM-a","ram_free":"Slobodan RAM","disk":"Disk","down":"Preuzimanje","up":"Otpremanje","data_down":"Preuzeti podaci","data_up":"Otpremljeni podaci","uptime":"Vreme neprekidnog rada","power":"Napajanje","power_ok":"OK","undervoltage_short":"Nizak napon","overheating":"Pregrevanje","undervoltage":"Prenizak napon: proverite napajanje","disk_full":"Disk skoro pun","ram_full":"Memorija popunjena","d":"d","f_entity":"Na mreži (binarni senzor, opciono)","f_entity_ram_free":"Slobodan RAM","f_entity_disk_total":"Ukupna veličina diska (kada je zauzeće u GB)","f_entity_data_down":"Preuzeti podaci (ukupno)","f_entity_data_up":"Otpremljeni podaci (ukupno)","f_entity_power_status":"Status napajanja (binarni senzor, uključeno = prenizak napon)","f_show_ram_free":"Pločica: slobodan RAM","f_show_data_down":"Pločica: preuzeti podaci","f_show_data_up":"Pločica: otpremljeni podaci","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Dostupno je ažuriranje za Home Assistant","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logotip, verzije)","f_show_versions":"Pločice verzija za Home Assistant","f_update_alert":"Upozori kada je dostupno ažuriranje","f_entity_update_core":"Ažuriranje za Home Assistant Core","f_entity_update_os":"Ažuriranje za Home Assistant OS","f_entity_update_supervisor":"Ažuriranje za Supervisor","fan":"Ventilator","model_pi5":"Raspberry Pi 5"},"sv":{"name":"Raspberry Pi","off":"Av","idle":"Inaktiv","running":"Körs","busy":"Upptagen","hot":"Överhettning","unavailable":"Otillgänglig","cpu":"CPU-användning","temp":"CPU-temp","ram":"RAM-användning","ram_free":"RAM ledigt","disk":"Disk","down":"Nedladdning","up":"Uppladdning","data_down":"Data ner","data_up":"Data upp","uptime":"Drifttid","power":"Strömförsörjning","power_ok":"OK","undervoltage_short":"Låg spänning","overheating":"Överhettning","undervoltage":"Underspänning: kontrollera strömförsörjningen","disk_full":"Disken nästan full","ram_full":"Minnet fullt","d":"d","f_entity":"Online (binär sensor, valfri)","f_entity_ram_free":"Ledigt RAM","f_entity_disk_total":"Diskens totala storlek (när användningen är i GB)","f_entity_data_down":"Nedladdad data (totalt)","f_entity_data_up":"Uppladdad data (totalt)","f_entity_power_status":"Status för strömförsörjning (binär sensor, på = underspänning)","f_show_ram_free":"Bricka för ledigt RAM","f_show_data_down":"Bricka för nedladdad data","f_show_data_up":"Bricka för uppladdad data","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Home Assistant-uppdatering tillgänglig","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Modell","f_home_assistant":"Home Assistant (logotyp, versioner)","f_show_versions":"Rutor med Home Assistant-versioner","f_update_alert":"Varning när en uppdatering finns","f_entity_update_core":"Home Assistant Core-uppdatering","f_entity_update_os":"Home Assistant OS-uppdatering","f_entity_update_supervisor":"Supervisor-uppdatering","fan":"Fläkt","model_pi5":"Raspberry Pi 5"},"tr":{"name":"Raspberry Pi","off":"Kapalı","idle":"Boşta","running":"Çalışıyor","busy":"Meşgul","hot":"Aşırı ısınıyor","unavailable":"Kullanılamıyor","cpu":"CPU kullanımı","temp":"CPU sıc.","ram":"RAM kullanımı","ram_free":"Boş RAM","disk":"Disk","down":"İndirme","up":"Yükleme","data_down":"Alınan veri","data_up":"Gönderilen veri","uptime":"Çalışma süresi","power":"Güç kaynağı","power_ok":"Tamam","undervoltage_short":"Düşük gerilim","overheating":"Aşırı ısınıyor","undervoltage":"Düşük gerilim: güç kaynağını kontrol edin","disk_full":"Disk neredeyse dolu","ram_full":"Bellek dolu","d":"g","f_entity":"Çevrimiçi (binary_sensor, isteğe bağlı)","f_entity_ram_free":"Boş RAM","f_entity_disk_total":"Toplam disk boyutu (kullanılan GB cinsindense)","f_entity_data_down":"İndirilen veri (toplam)","f_entity_data_up":"Yüklenen veri (toplam)","f_entity_power_status":"Güç kaynağı durumu (binary_sensor, on = düşük gerilim)","f_show_ram_free":"Boş RAM kutucuğu","f_show_data_down":"İndirilen veri kutucuğu","f_show_data_up":"Yüklenen veri kutucuğu","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Home Assistant güncellemesi mevcut","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Model","f_home_assistant":"Home Assistant (logo, sürümler)","f_show_versions":"Home Assistant sürüm kutucukları","f_update_alert":"Güncelleme olduğunda uyar","f_entity_update_core":"Home Assistant Core güncellemesi","f_entity_update_os":"Home Assistant OS güncellemesi","f_entity_update_supervisor":"Supervisor güncellemesi","fan":"Fan","model_pi5":"Raspberry Pi 5"},"uk":{"name":"Raspberry Pi","off":"Вимк.","idle":"Очікування","running":"Працює","busy":"Зайнятий","hot":"Перегрів","unavailable":"Недоступно","cpu":"Використання ЦП","temp":"Темп. ЦП","ram":"Використання ОЗП","ram_free":"Вільна ОЗП","disk":"Диск","down":"Завантаження","up":"Вивантаження","data_down":"Отримано даних","data_up":"Надіслано даних","uptime":"Час роботи","power":"Живлення","power_ok":"ОК","undervoltage_short":"Низька напруга","overheating":"Перегрів","undervoltage":"Занижена напруга: перевірте блок живлення","disk_full":"Диск майже повний","ram_full":"Пам'ять переповнена","d":"д","f_entity":"У мережі (бінарний датчик, необов'язково)","f_entity_ram_free":"Вільна ОЗП","f_entity_disk_total":"Загальний обсяг диска (якщо зайняте місце в ГБ)","f_entity_data_down":"Завантажено даних (всього)","f_entity_data_up":"Вивантажено даних (всього)","f_entity_power_status":"Стан живлення (бінарний датчик, on = занижена напруга)","f_show_ram_free":"Плитка вільної ОЗП","f_show_data_down":"Плитка завантажених даних","f_show_data_up":"Плитка вивантажених даних","core":"HA Core","os":"HA OS","supervisor":"Supervisor","update_available":"Доступне оновлення Home Assistant","model_pi4":"Raspberry Pi 4","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_pi500":"Raspberry Pi 500","model_pi500_plus":"Raspberry Pi 500+","model_ha_green":"Home Assistant Green","model_ha_yellow":"Home Assistant Yellow","f_model":"Модель","f_home_assistant":"Home Assistant (логотип, версії)","f_show_versions":"Плитки версій Home Assistant","f_update_alert":"Сповіщати про доступне оновлення","f_entity_update_core":"Оновлення Home Assistant Core","f_entity_update_os":"Оновлення Home Assistant OS","f_entity_update_supervisor":"Оновлення Supervisor","fan":"Вентилятор","model_pi5":"Raspberry Pi 5"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // The lines between "@begin boards" and "@end boards" are also built into the Mini PC card (see build.js)
  // @begin boards
  const CSS_BOARD = `/* ---- illustration ---- */
.board{transition:filter .6s}
.off .board,.unavailable .board{filter:grayscale(.7) brightness(.6)}
/* halo du processeur : bleu au repos, rouge selon la température */
.glow{opacity:0;transition:opacity .8s}
.idle .glow,.running .glow,.busy .glow,.hot .glow{opacity:calc(.25 + var(--heat) * .65)}
/* le dégradé est dans <defs>, hors de .glow : il est visé par son id */
#rp-glow stop{transition:stop-color .6s}
.busy #rp-glow stop{stop-color:#ffa31a}.hot #rp-glow stop{stop-color:#ff3b30}
.hot .glow{animation:rpglow 1.2s ease-in-out infinite}
@keyframes rpglow{50%{opacity:.4}}
/* LED rouge (alimentation) fixe, LED verte (activité) qui clignote plus vite avec le CPU */
.ledr,.ledg{fill:#3a2020;transition:fill .3s}
.idle .ledr,.running .ledr,.busy .ledr,.hot .ledr{fill:var(--rp-pwr,#ff3b30);filter:drop-shadow(0 0 2px var(--rp-pwr,#ff3b30))}
.uv .ledr{animation:rpblink .5s steps(2) infinite}
.running .ledg,.busy .ledg,.hot .ledg{fill:#5df28a;filter:drop-shadow(0 0 2px #5df28a);animation:rpblink var(--act) steps(2) infinite}
.idle .ledg{fill:#5df28a;filter:drop-shadow(0 0 2px #5df28a);animation:rpblink 2.4s steps(2) infinite}
.ledy{fill:#3a3520}.idle .ledy,.running .ledy,.busy .ledy,.hot .ledy{fill:#ffd23f;filter:drop-shadow(0 0 2px #ffd23f);animation:rpbeat 1.4s ease-in-out infinite}
@keyframes rpbeat{0%,30%,100%{opacity:.2}10%,22%{opacity:1}}
@keyframes rpblink{50%{opacity:.15}}
/* Ethernet : LED verte (liaison) et ambre (activité) */
.elk,.eac{fill:#2b3138}
.on-net .elk{fill:#5df28a}.on-net .eac{fill:#ffb300;animation:rpblink .35s steps(2) infinite}
.cable{fill:none;stroke:#3a4148;stroke-width:3;stroke-linecap:round}
.pk{fill:none;stroke-width:2.6;stroke-linecap:round;opacity:0}
.pk.d{stroke:#4fc3ff;stroke-dasharray:.1 12}.pk.u{stroke:#5df28a;stroke-dasharray:.1 16}
.on-net .pk.d{opacity:calc(.25 + var(--net-d) * .75);animation:rpdown var(--sd,1.6s) linear infinite}
.on-net .pk.u{opacity:calc(.25 + var(--net-u) * .75);animation:rpup var(--su,1.6s) linear infinite}
@keyframes rpdown{to{stroke-dashoffset:-24}}@keyframes rpup{to{stroke-dashoffset:32}}
/* chaleur au-dessus de la carte */
.heatw path{fill:none;stroke:#ffb74d;stroke-width:1.6;stroke-linecap:round;opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.busy .heatw path,.hot .heatw path{animation:rpheat 2.2s ease-in infinite}
.hot .heatw path{stroke:#ff5252}
.heatw path:nth-child(2){animation-delay:-.7s}.heatw path:nth-child(3){animation-delay:-1.4s}
@keyframes rpheat{0%{opacity:0;transform:translateY(6px) scaleY(.6)}35%{opacity:.85}100%{opacity:0;transform:translateY(-14px) scaleY(1.1)}}
/* sous-tension : éclair orange qui clignote */
.uvb{display:none;fill:#ffb300;filter:drop-shadow(0 0 3px #ffb300)}
.uv .uvb{display:block;animation:rpblink .7s steps(2) infinite}
/* reflet sur le dissipateur */
.glint{opacity:0}
.idle .glint,.running .glint,.busy .glint,.hot .glint{opacity:1;animation:rpglint 5s ease-in-out infinite}
@keyframes rpglint{0%,55%{transform:translateX(-40px)}100%{transform:translateX(60px)}}
/* logo Home Assistant : plus pâle quand le serveur est arrêté */
.halogo{fill:none;stroke:var(--ha-ink,#18bcf2);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:opacity .6s}
.halogo circle{fill:var(--ha-ink,#18bcf2);stroke:none}
.off .halogo,.unavailable .halogo{opacity:.35}
/* Pi 5 : voyant d'état unique (vert en marche, rouge à l'arrêt), reflet du capot, turbine du refroidisseur */
.led5{fill:#3a2020;transition:fill .3s}.off .led5{fill:#ff3b30;filter:drop-shadow(0 0 1.4px #ff3b30)}
.idle .led5,.running .led5,.busy .led5,.hot .led5{fill:#5df28a;filter:drop-shadow(0 0 1.4px #5df28a);animation:rpblink var(--act) steps(2) infinite}.idle .led5{animation-duration:2.4s}
.idle .g5,.running .g5,.busy .g5,.hot .g5{animation-name:rpglint5}@keyframes rpglint5{0%,55%{transform:translateX(-14px)}100%{transform:translateX(38px)}}
.fan-on .rotor5{animation:rpfan var(--fan,1s) linear infinite}@keyframes rpfan{to{transform:rotate(360deg)}}
/* Pi 500 / 500+ : touches ; 500+ : rétroéclairage RGB (couleur selon la chaleur, vague plus rapide avec le CPU) */
.kb-500 .key{fill:#fdfdfd;stroke:#c3c8cd;stroke-width:.6}
.kb-plus .key{fill:#ffffff;stroke:#cfd4d9;stroke-width:.5}
/* 500+ (#1040) : boîtier et touches blancs, touches mécaniques plus hautes (flanc), lumière RGB qui passe entre et sous les touches */
.kb-plus .kside{fill:#dfe3e7}
.kg{fill:var(--kc,#2f9bff);opacity:0;filter:blur(1.8px)}
.idle .kg,.running .kg,.busy .kg,.hot .kg{opacity:.55;animation:rpkey var(--kw,2.4s) ease-in-out infinite}
@keyframes rpkey{0%,100%{opacity:.25}50%{opacity:.95}}
`;
  // @end boards

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --rp-ok:var(--appliance-ok-color,#43a047);--rp-warn:#ffa31a;--rp-alert:var(--appliance-alert-color,#db4437);--rp-blue:#2f9bff;
  --cpu:0;--heat:0;--act:1s;--net-d:0;--net-u:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.idle .badge,.running .badge{background:color-mix(in srgb,var(--rp-ok) 22%,transparent);color:var(--rp-ok)}
.busy .badge{background:color-mix(in srgb,var(--rp-warn) 22%,transparent);color:var(--rp-warn)}
.hot .badge{background:color-mix(in srgb,var(--rp-alert) 22%,transparent);color:var(--rp-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--rp-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;gap:4px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile .bar{display:none;height:4px;border-radius:2px;background:rgba(127,127,127,.22);margin-top:4px;overflow:hidden}
.tile.has-bar .bar{display:block}
.tile .bar b{display:block;height:100%;width:0;border-radius:2px;background:var(--bc,var(--rp-blue));transition:width 1s,background .4s}
.tile.hide{display:none}.tile.bad .v{color:var(--rp-alert)}.tile.bad .bar b{background:var(--rp-alert)}.tile.upd .v{color:var(--rp-warn)}

${CSS_BOARD}.noanim *{animation:none!important;transition:none!important}

/* ---- compact ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .alert{flex:none;font-size:10px;margin-top:2px}
.compact .tiles{flex:none;gap:4px;margin-top:4px;grid-template-columns:repeat(auto-fit,minmax(86px,1fr))}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact > svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1, var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
`;

  // @begin boards
  // 20 broches du connecteur GPIO (2 rangées de 20) : repères de la carte 300 × 190
  const PINS = Array.from({ length: 20 }, (_, i) => `<rect x="${72 + i * 8}" y="30" width="4" height="4" rx=".6"/><rect x="${72 + i * 8}" y="36" width="4" height="4" rx=".6"/>`).join('');

  // logo Home Assistant stylisé (maison et réseau de nœuds), centré sur (x, y), taille s (≈ demi-largeur)
  const HALOGO = (x, y, s, extra = '') => `<g class="halogo" transform="translate(${x} ${y}) scale(${(s / 10).toFixed(3)})" ${extra}>
    <path d="M-10 9V-1L0 -10L10 -1V9Z"/><path d="M0 9V-2M0 3L-4.5 -1M0 0.5L4.5 -3.5"/>
    <circle cx="0" cy="-2" r="1.9"/><circle cx="-4.5" cy="-1" r="1.6"/><circle cx="4.5" cy="-3.5" r="1.6"/></g>`;
  // @end boards

  // boîtiers Home Assistant vus de dessus (même repère 300 × 190 que la carte Pi : halo, câble, chaleur et éclair aux mêmes classes)
  const COMMON = (cx) => `
 <ellipse cx="${cx}" cy="180" rx="118" ry="8" fill="url(#rp-shadow)"/>
 <ellipse class="glow" cx="${cx}" cy="95" rx="92" ry="70" fill="url(#rp-glow)"/>
 <path class="cable" d="M254 61 C 270 61 282 50 282 30"/>
 <path class="pk d" d="M282 30 C 282 50 270 61 254 61"/>
 <path class="pk u" d="M254 61 C 270 61 282 50 282 30"/>
 <g class="heatw"><path d="M110 40 q-4 -6 0 -12 t0 -12"/><path d="M150 36 q-4 -6 0 -12 t0 -12"/><path d="M190 40 q-4 -6 0 -12 t0 -12"/></g>`;
  const DEFS = (label) => `<svg viewBox="0 0 300 190" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="rp-met" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7ea"/><stop offset="1" stop-color="#9aa3aa"/></linearGradient>
  <radialGradient id="rp-glow"><stop offset="0" stop-color="#2f9bff" stop-opacity=".7"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="rp-shadow"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="rp-gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="rp-green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4046"/><stop offset="1" stop-color="#1c1f23"/></linearGradient>
  <linearGradient id="rp-yellow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd84a"/><stop offset="1" stop-color="#e9b400"/></linearGradient>
  <clipPath id="rp-box"><rect x="60" y="24" width="186" height="146" rx="24"/></clipPath>
 </defs>`;
  // ports à l'arrière (côté droit) : Ethernet, 2 × USB, alimentation
  const PORTS = `<rect x="242" y="48" width="12" height="26" rx="2" fill="url(#rp-met)" stroke="#6f777d"/><rect x="242" y="82" width="10" height="16" rx="2" fill="url(#rp-met)" stroke="#6f777d"/>
  <rect x="242" y="104" width="10" height="16" rx="2" fill="url(#rp-met)" stroke="#6f777d"/><rect x="242" y="128" width="9" height="12" rx="2" fill="#23272b" stroke="#555"/>`;
  // Home Assistant Green : boîtier noir arrondi, logo en relief, LED à l'avant
  const SVG_GREEN = (label) => `${DEFS(label)}${COMMON(153)}
 <g class="board">${PORTS}
  <rect x="60" y="24" width="186" height="146" rx="24" fill="url(#rp-green)" stroke="#0f1113" stroke-width="1.5"/>
  <rect x="66" y="30" width="174" height="134" rx="19" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>
  <g clip-path="url(#rp-box)"><g transform="skewX(-20)"><rect class="glint" x="70" y="20" width="34" height="160" fill="url(#rp-gl)"/></g></g>
  ${HALOGO(153, 90, 30, 'style="--ha-ink:#69737d"')}
  <text x="153" y="146" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#aeb6bf" letter-spacing=".6">HOME ASSISTANT GREEN</text>
  <circle class="ledr" cx="140" cy="162" r="2.6"/><circle class="ledg" cx="166" cy="162" r="2.6"/>
  <circle class="elk" cx="248" cy="52" r="1.6"/><circle class="eac" cx="248" cy="70" r="1.6"/>
 </g>
 <path class="uvb" d="M156 100 l-7 12 h5 l-2 10 l9 -14 h-5 l3 -8z"/>
</svg>`;
  // Home Assistant Yellow : boîtier jaune (Compute Module 4), logo, trois LED à l'avant (alimentation, activité, battement)
  const SVG_YELLOW = (label) => `${DEFS(label)}${COMMON(153)}
 <g class="board">${PORTS}
  <rect x="60" y="24" width="186" height="146" rx="14" fill="url(#rp-yellow)" stroke="#b58c00" stroke-width="1.5"/>
  <rect x="68" y="32" width="170" height="130" rx="9" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>
  <g clip-path="url(#rp-box)"><g transform="skewX(-20)"><rect class="glint" x="70" y="20" width="34" height="160" fill="url(#rp-gl)"/></g></g>
  ${HALOGO(153, 88, 30, 'style="--ha-ink:#2b2b2b"')}
  <text x="153" y="146" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#2b2b2b" letter-spacing=".8">HOME ASSISTANT YELLOW</text>
  <circle class="ledr" cx="136" cy="160" r="2.6"/><circle class="ledg" cx="153" cy="160" r="2.6"/><circle class="ledy" cx="170" cy="160" r="2.6"/>
  <circle class="elk" cx="248" cy="52" r="1.6"/><circle class="eac" cx="248" cy="70" r="1.6"/>
 </g>
 <path class="uvb" d="M156 100 l-7 12 h5 l-2 10 l9 -14 h-5 l3 -8z"/>
</svg>`;
  // Raspberry Pi 500 / 500+ (#1040) : ordinateur dans un clavier, vu de dessus (ports à l'arrière, en haut du dessin).
  // 500 : boîtier blanc et rouge, touches blanches ; 500+ : boîtier gris foncé, touches grises et rétroéclairage RGB par touche
  // (vague plus rapide avec le CPU, couleur bleu → orange → rouge avec la température). Mêmes classes que la carte Pi 4.
  const KB_ROWS = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
    [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]];
  const SVG_KB = (label, plus, ha) => {
    const U = 16, X0 = 30, G = 1.6, keys = [];
    // rangée de fonctions (Échap, F1…F12…), plus basse
    for (let i = 0; i < 15; i++) keys.push([X0 + i * U, 52, U, 9, i]);
    KB_ROWS.forEach((row, r) => { let x = X0; row.forEach((w) => { keys.push([x, 64 + r * 17, w * U, 15, Math.round((x - X0) / U)]); x += w * U; }); });
    const key = ([x, y, w, h, col]) => `${plus ? `<rect class="kg" x="${(x + G / 2 - 1.6).toFixed(1)}" y="${y - 1}" width="${(w - G + 3.2).toFixed(1)}" height="${h + 3.4}" rx="3" style="animation-delay:${(-col * 0.11).toFixed(2)}s"/><rect class="kside" x="${(x + G / 2).toFixed(1)}" y="${y + 1.6}" width="${(w - G).toFixed(1)}" height="${h - 0.4}" rx="2.4"/>` : ''}<rect class="key" x="${(x + G / 2).toFixed(1)}" y="${y - (plus ? 0.6 : 0)}" width="${(w - G).toFixed(1)}" height="${h - (plus ? 1.2 : 0)}" rx="2.4"/>`;
    return `<svg viewBox="0 0 300 190" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="rp-met" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7ea"/><stop offset="1" stop-color="#9aa3aa"/></linearGradient>
  <radialGradient id="rp-glow"><stop offset="0" stop-color="#2f9bff" stop-opacity=".7"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="rp-shadow"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="rp-kb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfbfb"/><stop offset="1" stop-color="#e4e6e8"/></linearGradient>
 </defs>
 <ellipse cx="150" cy="176" rx="140" ry="8" fill="url(#rp-shadow)"/>
 <ellipse class="glow" cx="150" cy="104" rx="140" ry="76" fill="url(#rp-glow)"/>
 <path class="cable" d="M226 34 C 226 20 240 12 262 8"/>
 <path class="pk d" d="M262 8 C 240 12 226 20 226 34"/>
 <path class="pk u" d="M226 34 C 226 20 240 12 262 8"/>
 <g class="heatw"><path d="M100 38 q-4 -6 0 -12 t0 -12"/><path d="M150 34 q-4 -6 0 -12 t0 -12"/><path d="M200 38 q-4 -6 0 -12 t0 -12"/></g>
 <g class="board ${plus ? 'kb-plus' : 'kb-500'}">
  <rect x="60" y="30" width="22" height="7" rx="1.5" fill="url(#rp-met)" stroke="#6f777d"/><rect x="88" y="30" width="22" height="7" rx="1.5" fill="url(#rp-met)" stroke="#6f777d"/>
  <rect x="122" y="31" width="12" height="6" rx="1.5" fill="#23272b" stroke="#555"/><rect x="140" y="31" width="12" height="6" rx="1.5" fill="#23272b" stroke="#555"/>
  <rect x="170" y="30" width="14" height="7" rx="1.5" fill="url(#rp-met)" stroke="#6f777d"/><rect x="190" y="30" width="14" height="7" rx="1.5" fill="url(#rp-met)" stroke="#6f777d"/>
  <rect x="216" y="28" width="20" height="9" rx="1.5" fill="url(#rp-met)" stroke="#6f777d"/>
  <rect x="16" y="36" width="268" height="136" rx="12" fill="${plus ? '#d3d8dc' : '#d9262f'}"/>
  <rect x="16" y="34" width="268" height="130" rx="12" fill="url(#rp-kb)" stroke="#c9cdd1" stroke-width="1.2"/>
  <circle class="elk" cx="220" cy="42" r="1.5"/><circle class="eac" cx="232" cy="42" r="1.5"/>
  ${keys.map(key).join('')}
  <circle class="ledr" cx="258" cy="46" r="2.2"/><circle class="ledg" cx="268" cy="46" r="2.2"/>
  <text x="30" y="47" font-family="sans-serif" font-size="6.5" font-weight="700" fill="${plus ? '#8d949b' : '#d9262f'}" letter-spacing=".5">Raspberry Pi 500${plus ? '+' : ''}</text>
  ${ha ? HALOGO(108, 44, 4.5, `style="--ha-ink:#0f9bd7"`) : ''}
 </g>
 <path class="uvb" d="M153 88 l-7 12 h5 l-2 10 l9 -14 h-5 l3 -8z"/>
</svg>`;
  };
  const MODELS = { pi4: { pwr: '#ff3b30' }, pi5: { pwr: '#ff3b30' }, pi3: { pwr: '#ff3b30', small: true }, pi3_plus: { pwr: '#ff3b30', small: true }, pi_zero_2w: { pwr: '#ff3b30', small: true }, pi500: { pwr: '#ff3b30', kb: true }, pi500_plus: { pwr: '#ff3b30', kb: 'plus' }, ha_green: { pwr: '#f2f4f7', ha: true, name: 'Home Assistant Green' }, ha_yellow: { pwr: '#ff3b30', ha: true, name: 'Home Assistant Yellow' } };
  // entités update.* de l'intégration Supervisor, utilisées si elles existent et que la carte ne les fixe pas
  // unités de taille (disque en Go plutôt qu'en %)
  const SIZE = /^[kKMGT]i?B$/;
  const HA_UPD = { entity_update_core: 'update.home_assistant_core_update', entity_update_os: 'update.home_assistant_operating_system_update', entity_update_supervisor: 'update.home_assistant_supervisor_update' };

  // @begin boards
  /* Carte Pi 4 vue de dessus (85 × 56 mm ≈ 238 × 156), connecteurs à droite (Ethernet, USB) et en bas (USB-C, 2 × micro-HDMI, jack) */
  const SVG = (label, ha) => `
<svg viewBox="0 0 300 190" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="rp-pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#27a24c"/><stop offset="1" stop-color="#157a35"/></linearGradient>
  <linearGradient id="rp-met" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7ea"/><stop offset="1" stop-color="#9aa3aa"/></linearGradient>
  <radialGradient id="rp-glow"><stop offset="0" stop-color="#2f9bff" stop-opacity=".7"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="rp-shadow"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="rp-gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="rp-sink"><rect x="112" y="68" width="48" height="48" rx="3"/></clipPath>
 </defs>
 <ellipse cx="146" cy="180" rx="130" ry="8" fill="url(#rp-shadow)"/>
 <ellipse class="glow" cx="136" cy="92" rx="82" ry="64" fill="url(#rp-glow)"/>
 <!-- câble réseau vers la box -->
 <path class="cable" d="M268 62 C 282 62 288 50 288 34"/>
 <path class="pk d" d="M288 34 C 288 50 282 62 268 62"/>
 <path class="pk u" d="M268 62 C 282 62 288 50 288 34"/>
 <g class="heatw"><path d="M104 62 q-4 -6 0 -12 t0 -12"/><path d="M136 58 q-4 -6 0 -12 t0 -12"/><path d="M168 62 q-4 -6 0 -12 t0 -12"/></g>
 <g class="board">
  <rect x="30" y="22" width="238" height="150" rx="9" fill="url(#rp-pcb)" stroke="#0e5a25" stroke-width="1.5"/>
  <!-- trous de fixation -->
  <g fill="#0b3d19" stroke="#c9a24a" stroke-width="1"><circle cx="40" cy="32" r="3.4"/><circle cx="40" cy="162" r="3.4"/><circle cx="98" cy="32" r="0" /><circle cx="98" cy="162" r="3.4"/></g>
  <!-- GPIO -->
  <rect x="68" y="27" width="168" height="16" rx="1.5" fill="#1b1d20"/><g fill="#c9a24a">${PINS}</g>
  <!-- processeur sous son dissipateur -->
  <rect x="112" y="68" width="48" height="48" rx="3" fill="url(#rp-met)" stroke="#7d868d"/>
  <g stroke="#8a939a" stroke-width="1"><path d="M118 74v36M124 74v36M130 74v36M136 74v36M142 74v36M148 74v36M154 74v36"/></g>
  <g clip-path="url(#rp-sink)"><g transform="skewX(-20)"><rect class="glint" x="90" y="60" width="26" height="70" fill="url(#rp-gl)"/></g></g>
  <!-- mémoire, puces, condensateurs -->
  <rect x="176" y="76" width="30" height="24" rx="2" fill="#1a1c1f"/><rect x="176" y="106" width="22" height="14" rx="2" fill="#1a1c1f"/>
  <rect x="64" y="76" width="30" height="20" rx="2" fill="#1a1c1f"/><rect x="64" y="104" width="14" height="14" rx="2" fill="#2a2e33"/>
  <g fill="#cfd3d6"><rect x="84" y="108" width="6" height="10" rx="1"/><rect x="94" y="108" width="6" height="10" rx="1"/><rect x="104" y="130" width="6" height="10" rx="1"/></g>
  <!-- LED : rouge = alimentation, verte = activité -->
  <circle class="ledr" cx="48" cy="118" r="3"/><circle class="ledg" cx="48" cy="130" r="3"/>
  <text x="56" y="120" font-family="sans-serif" font-size="5" fill="#d7f2dc" opacity=".8">PWR</text><text x="56" y="132" font-family="sans-serif" font-size="5" fill="#d7f2dc" opacity=".8">ACT</text>
  <text x="76" y="156" font-family="sans-serif" font-size="9" font-weight="700" fill="#e9f7ec" opacity=".9" letter-spacing=".4">Raspberry Pi 4 B</text>
  ${ha ? `<circle cx="198" cy="138" r="11" fill="#f4f6f8" stroke="#0e5a25"/>${HALOGO(198, 138.5, 7)}` : ''}
  <!-- connecteurs bas : USB-C, 2 × micro-HDMI, jack audio -->
  <rect x="104" y="160" width="18" height="12" rx="2" fill="url(#rp-met)" stroke="#6f777d"/><rect x="108" y="164" width="10" height="4" rx="1.5" fill="#222"/>
  <rect x="134" y="162" width="14" height="10" rx="1.5" fill="url(#rp-met)" stroke="#6f777d"/><rect x="137" y="165" width="8" height="3.4" fill="#222"/>
  <rect x="156" y="162" width="14" height="10" rx="1.5" fill="url(#rp-met)" stroke="#6f777d"/><rect x="159" y="165" width="8" height="3.4" fill="#222"/>
  <rect x="186" y="156" width="14" height="16" rx="2" fill="#23272b" stroke="#555"/>
  <!-- Ethernet (haut droite) et 4 × USB -->
  <rect x="222" y="42" width="52" height="40" rx="2" fill="url(#rp-met)" stroke="#6f777d"/><rect x="230" y="50" width="38" height="26" rx="1.5" fill="#15181c"/>
  <circle class="elk" cx="228" cy="46.5" r="1.8"/><circle class="eac" cx="268" cy="46.5" r="1.8"/>
  <g fill="#c9a24a"><rect x="234" y="66" width="30" height="1.6"/><rect x="234" y="70" width="30" height="1.6"/></g>
  <rect x="222" y="86" width="52" height="38" rx="2" fill="url(#rp-met)" stroke="#6f777d"/><rect x="230" y="91" width="38" height="12" rx="1" fill="#2f77e8"/><rect x="230" y="107" width="38" height="12" rx="1" fill="#2f77e8"/>
  <rect x="222" y="128" width="52" height="38" rx="2" fill="url(#rp-met)" stroke="#6f777d"/><rect x="230" y="133" width="38" height="12" rx="1" fill="#15181c"/><rect x="230" y="149" width="38" height="12" rx="1" fill="#15181c"/>
 </g>
 <path class="uvb" d="M126 124 l-7 12 h5 l-2 10 l9 -14 h-5 l3 -8z"/>
</svg>`;

  /* Raspberry Pi 5 (#1111), vue de dessus, dessiné en mm d'après le plan coté officiel (carte 85 × 56 mm, échelle 2,8) : USB en haut à droite, Ethernet
     en bas à droite (l'inverse du Pi 4), bouton et voyant d'état à gauche, processeur sous capot, puce RP1, PCIe, connecteurs ventilateur et pile.
     cooler : refroidisseur actif officiel (63,5 × 42,5 mm), ailettes à gauche, turbine à droite */
  const R5 = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const PIN5 = Array.from({ length: 20 }, (_, i) => R5((8 + i * 2.54).toFixed(2), 1.75, 1.2, 1.2, '#c9a24a') + R5((8 + i * 2.54).toFixed(2), 4.25, 1.2, 1.2, '#c9a24a')).join('');
  const FPC5 = (x, y, w, h) => { const v = h > w, n = Math.floor((v ? h : w) / 1); return `${R5(x, y, w, h, '#efe6d2', 'rx=".3"')}${v ? R5(x, y, w * .42, h, '#8a5a3c', 'rx=".3"') : ''}<g fill="#b8bcc0">${Array.from({ length: n - 1 }, (_, i) => R5(x + w * .62, (y + .7 + i).toFixed(2), w * .34, .45, 'inherit')).join('')}</g>`; };
  const USB5 = (y, blue) => `${R5(70.9, y, 17.3, 14.8, 'url(#rp-met)', 'rx=".6" stroke="#6f777d" stroke-width=".35"')}<g fill="none" stroke="#7d868d" stroke-width=".5"><path d="M81.5 ${y + 2}h5v3.4h-5zM81.5 ${y + 9.4}h5v3.4h-5z"/></g>${R5(86.6, y + 1.2, 1.6, 5.4, blue ? '#2f77e8' : '#15181c')}${R5(86.6, y + 8.2, 1.6, 5.4, blue ? '#2f77e8' : '#15181c')}`;
  const HDMI5 = (x) => `${R5(x, 49.2, 6.5, 7.9, 'url(#rp-met)', 'rx=".5" stroke="#6f777d" stroke-width=".35"')}${R5(x + 1.2, 54.6, 4.1, 1.6, '#222', 'rx=".4"')}`;
  const COOLER5 = () => {
    let fins = ''; for (let i = 0; i < 6; i++) for (let j = 0; j < 11; j++) fins += `<rect x="${(8.1 + i * 3.3).toFixed(1)}" y="${(8 + j * 3.6).toFixed(1)}" width="2" height="2.5" rx=".3"/>`;
    const blades = Array.from({ length: 22 }, (_, i) => `<path d="M0 -5.6Q1.3 -7.4 .5 -9.1" transform="rotate(${(i * 360 / 22).toFixed(1)})"/>`).join('');
    return `<g class="cool5"><path d="M7.4 7.1H61.6A2.6 2.6 0 0 1 64.2 9.7V35.4A2.6 2.6 0 0 1 61.6 38H47L38.5 47.2H8.6L6.4 49.4A3.2 3.2 0 0 1 1 46.2L7.4 39.4Z" fill="#000" opacity=".28" transform="translate(.7 .9)"/>
   <path d="M7.4 7.1H61.6A2.6 2.6 0 0 1 64.2 9.7V35.4A2.6 2.6 0 0 1 61.6 38H47L38.5 47.2H8.6L6.4 49.4A3.2 3.2 0 0 1 1 46.2L7.4 39.4Z" fill="url(#rp-alu)" stroke="#8d969d" stroke-width=".35"/>
   <g fill="#8f989f">${fins}</g><g fill="#f4f6f8" transform="translate(-.35 -.45)">${fins}</g>
   <rect x="27.8" y="7.9" width="30" height="30" rx="1" fill="#24272b" stroke="#0f1113" stroke-width=".35"/><rect x="28.4" y="8.5" width="28.8" height="28.8" rx=".8" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width=".4"/>
   <g fill="#aeb6bd" stroke="#6f777d" stroke-width=".25"><circle cx="31.6" cy="10.4" r="1.5"/><circle cx="54.5" cy="11.2" r="1.5"/><circle cx="54.5" cy="35.2" r="1.5"/></g>
   <circle cx="42.1" cy="22.5" r="10.6" fill="#0c0e10" stroke="#3b4046" stroke-width=".5"/>
   <g transform="translate(42.1 22.5)"><g class="rotor5"><g fill="none" stroke="#6b737b" stroke-width=".75" stroke-linecap="round">${blades}</g><circle r="5.7" fill="#2f3338" stroke="#4a5057" stroke-width=".3"/><path d="M-3.4 -2.6A4.3 4.3 0 0 1 .6 -4.2" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width=".6" stroke-linecap="round"/></g></g>
   <g fill="#fbfbfb" stroke="#b6bdc3" stroke-width=".3"><circle cx="3.6" cy="46.5" r="2.5"/><circle cx="61.3" cy="9.6" r="2.5"/></g>
   <g fill="none" stroke-width=".7" stroke-linecap="round"><path d="M57.8 14C62 15 63 5 66 4.9" stroke="#e8483f"/><path d="M57.8 15.2C63 16 64 6.2 66 6" stroke="#f0c330"/><path d="M57.8 16.4C64 17 65 7.6 66 7" stroke="#2b2f34"/></g></g>`;
  };
  const SVG_PI5 = (label, ha, cooler) => `
<svg viewBox="0 0 300 190" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="rp-pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1fb16b"/><stop offset="1" stop-color="#0d8a4c"/></linearGradient>
  <linearGradient id="rp-met" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7ea"/><stop offset="1" stop-color="#9aa3aa"/></linearGradient>
  <linearGradient id="rp-alu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe4e8"/><stop offset="1" stop-color="#aab3ba"/></linearGradient>
  <linearGradient id="rp-lid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eceeef"/><stop offset=".5" stop-color="#c3c8cb"/><stop offset="1" stop-color="#d9dcde"/></linearGradient>
  <radialGradient id="rp-glow"><stop offset="0" stop-color="#2f9bff" stop-opacity=".7"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="rp-shadow"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="rp-gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="rp-sink"><rect x="24.5" y="24.7" width="17.1" height="17.1" rx=".8"/></clipPath>
 </defs>
 <ellipse cx="146" cy="182" rx="130" ry="7" fill="url(#rp-shadow)"/>
 <ellipse class="glow" cx="${cooler ? 124 : 120}" cy="${cooler ? 90 : 111}" rx="${cooler ? 112 : 84}" ry="${cooler ? 78 : 66}" fill="url(#rp-glow)"/>
 <path class="cable" d="M273 147 C 290 147 293 128 293 102"/>
 <path class="pk d" d="M293 102 C 293 128 290 147 273 147"/>
 <path class="pk u" d="M273 147 C 290 147 293 128 293 102"/>
 <g transform="translate(28 18) scale(2.8)"><g class="board">
  ${R5(-1.5, 22.4, 4, 11, '#2b2f34', 'rx=".4"')}
  <rect width="85" height="56" rx="3" fill="url(#rp-pcb)" stroke="#0a6236" stroke-width=".5"/>
  <g fill="none" stroke="#fff" stroke-opacity=".1" stroke-width=".3"><path d="M43 26h6l3-3M43 30h9M43 34h7l3-4M24 20l-5 3v10M45 14h7M30 43v5M38 43v5M58 30l4 3"/></g>
  <g fill="#0b3d24" stroke="#d9b45a" stroke-width="1.1"><circle cx="3.5" cy="3.5" r="2.1"/><circle cx="61.5" cy="3.5" r="2.1"/><circle cx="3.5" cy="52.5" r="2.1"/><circle cx="61.5" cy="52.5" r="2.1"/></g>
  <g fill="#0b3d24"><circle cx="3.5" cy="46.5" r="1.5"/><circle cx="61.5" cy="9.5" r="1.5"/></g>
  ${R5(7.1, 1, 51, 5.4, '#1b1d20', 'rx=".4"')}${PIN5}
  ${R5(7.1, 7.2, 10.6, 13.1, 'url(#rp-met)', 'rx=".5" stroke="#7d868d" stroke-width=".3"')}
  ${R5(25.9, 12, 14.5, 10.1, '#1a1c1f', 'rx=".4"')}<circle cx="27.4" cy="13.5" r=".5" fill="#4a4f55"/>
  <rect x="24.5" y="24.7" width="17.1" height="17.1" rx=".8" fill="url(#rp-lid)" stroke="#8a939a" stroke-width=".35"/><path d="M24.5 27.4H41.6M24.5 39.2H41.6" stroke="#9aa3aa" stroke-width=".35"/>
  <text x="33" y="33" text-anchor="middle" font-family="sans-serif" font-size="2.1" fill="#7a838a">BROADCOM</text><text x="33" y="36" text-anchor="middle" font-family="sans-serif" font-size="1.7" fill="#7a838a">BCM2712</text>
  <g clip-path="url(#rp-sink)"><g transform="skewX(-20)"><rect class="glint g5" x="26" y="22" width="9" height="24" fill="url(#rp-gl)"/></g></g>
  ${R5(52.4, 15, 12, 12, '#1a1c1f', 'rx=".4"')}<text x="58.4" y="22" text-anchor="middle" font-family="sans-serif" font-size="2.6" font-weight="700" fill="#8b939b">RP1</text>
  <rect x="61" y="29.6" width="6" height="6" rx=".3" fill="#24272b" transform="rotate(45 64 32.6)"/>
  ${R5(8.1, 37.9, 6.2, 6.2, '#24272b', 'rx=".3"')}<g fill="#8f979e">${[[5.6, 32.6], [8.1, 32.6], [12.4, 32.6], [14.9, 32.6]].map(([x, y]) => R5(x, y, 2, 2.8, 'inherit', 'rx=".2"')).join('')}</g>
  ${FPC5(1.2, 20.8, 3, 10.6)}${FPC5(47.1, 40, 3, 15.5)}${FPC5(53.4, 40, 3, 15.5)}
  ${R5(16.9, 49.7, 4.2, 3, '#f1f1ec', 'rx=".3"')}${R5(29.6, 50.4, 5.5, 3.3, '#f1f1ec', 'rx=".3"')}${R5(65.4, .9, 2.8, 6.2, '#f1f1ec', 'rx=".3"')}
  ${R5(65.4, 8.3, 4.2, 7.2, '#31353a', 'rx=".4"')}<g fill="#1b1d20">${R5(58.9, 44.1, 5.1, 4.9, 'inherit', 'rx=".3"')}</g><g fill="#c9a24a"><circle cx="60.3" cy="45.4" r=".6"/><circle cx="62.6" cy="45.4" r=".6"/><circle cx="60.3" cy="47.7" r=".6"/><circle cx="62.6" cy="47.7" r=".6"/></g>
  <text x="${cooler ? 40 : 21}" y="${cooler ? 48.4 : 10.6}" font-family="sans-serif" font-size="${cooler ? 2.6 : 3}" font-weight="700" fill="#eefaf2" opacity=".95">${cooler ? '' : 'Raspberry Pi 5'}</text>
  <!-- bas : USB-C, 2 × micro-HDMI ; droite : 2 × USB 2, 2 × USB 3 (bleu), Ethernet -->
  ${R5(6.8, 50.1, 9, 7.2, 'url(#rp-met)', 'rx=".8" stroke="#6f777d" stroke-width=".35"')}${R5(8.2, 54.8, 6.2, 1.5, '#222', 'rx=".7"')}${HDMI5(22.6)}${HDMI5(36)}
  ${USB5(1.6, false)}${USB5(19.6, true)}
  ${R5(66.7, 37.9, 21.5, 16.2, 'url(#rp-met)', 'rx=".6" stroke="#6f777d" stroke-width=".35"')}${R5(85.6, 40.4, 2.6, 11.2, '#15181c', 'rx=".3"')}
  <circle class="elk" cx="83.6" cy="40" r=".75"/><circle class="eac" cx="83.6" cy="52" r=".75"/>
  <!-- bouton marche / arrêt -->
  ${R5(.2, 35.3, 2.8, 4.6, 'url(#rp-met)', 'rx=".3" stroke="#6f777d" stroke-width=".25"')}${R5(-.7, 36.6, 1, 2, '#2b2f34', 'rx=".2"')}
  ${cooler ? COOLER5() : ''}
  ${ha ? (cooler ? HALOGO(33, 43.2, 2.6, 'style="--ha-ink:#1b86b4"') : `<circle cx="50" cy="33.4" r="4.4" fill="#f4f6f8" stroke="#0a6236" stroke-width=".3"/>${HALOGO(50, 33.6, 2.8)}`) : ''}
 </g>
 <!-- voyant d'état unique : vert et clignotant en marche, rouge à l'arrêt -->
 <circle class="led5" cx="1.7" cy="42.9" r="1.5"/></g>
 <!-- halo de chaleur, par-dessus la puce ou les ailettes -->
 <ellipse class="glow" cx="${cooler ? 76 : 120.5}" cy="${cooler ? 92 : 111}" rx="${cooler ? 46 : 50}" ry="${cooler ? 62 : 48}" fill="url(#rp-glow)" pointer-events="none"/>
 <g class="heatw">${cooler ? '<path d="M62 34 q-4 -6 0 -12 t0 -12"/><path d="M80 30 q-4 -6 0 -12 t0 -12"/><path d="M98 34 q-4 -6 0 -12 t0 -12"/>' : '<path d="M104 82 q-4 -6 0 -12 t0 -12"/><path d="M120 78 q-4 -6 0 -12 t0 -12"/><path d="M136 82 q-4 -6 0 -12 t0 -12"/>'}</g>
 <path class="uvb" d="M54 150 l-7 12 h5 l-2 10 l9 -14 h-5 l3 -8z"/>
</svg>`;

  /* Raspberry Pi 3 Model B, 3 Model B+ and Zero 2 W, seen from above, drawn in mm from Raspberry Pi's own mechanical drawings
     (Pi 3: 85 × 56 mm, scale 2.8 like the Pi 5; Zero 2 W: 65 × 30 mm, scale 3.9). They use the same classes as the boards above;
     CSS_SMALL is only added to the card for these three, so the other models keep their style sheet. */
  const CSS_SMALL = `
.unavailable .board{filter:grayscale(1) brightness(1.1);opacity:.42}
/* light around the activity LED: grows with the CPU load */
.actg{opacity:0;transition:opacity .8s}
.idle .actg,.running .actg,.busy .actg,.hot .actg{opacity:calc(.2 + var(--cpu) * .8)}
.idle .g5,.running .g5,.busy .g5,.hot .g5{animation-name:rpglintz}@keyframes rpglintz{0%,55%{transform:translateX(-12px)}100%{transform:translateX(34px)}}
/* Zero 2 W: no Ethernet socket, so the traffic shows as radio waves at the antenna: blue = received, green = sent */
.wf path{fill:none;stroke-width:2.8;stroke-linecap:round;opacity:0}
.wf.d path{stroke:#4fc3ff}.wf.u path{stroke:#5df28a}
.on-net .wf.d path{opacity:calc(min(1,var(--net-d) * 50) * (.4 + var(--net-d) * .6));animation:rpwave var(--sd,1.6s) ease-in-out infinite}
.on-net .wf.u path{opacity:calc(min(1,var(--net-u) * 50) * (.4 + var(--net-u) * .6));animation:rpwave var(--su,1.6s) ease-in-out infinite}
@keyframes rpwave{50%{opacity:.08}}
.wf.d path:nth-child(2){animation-delay:-.25s}.wf.d path:nth-child(1){animation-delay:-.5s}
.wf.u path:nth-child(2){animation-delay:-.25s}.wf.u path:nth-child(3){animation-delay:-.5s}
@media (prefers-reduced-motion:reduce){ha-card *{animation:none!important;transition:none!important}}
`;
  const f2 = (n) => +n.toFixed(2);
  // words are set ten times larger and scaled down: at 1 or 2 units a browser rounds the width of the letters
  const TX = (x, y, s, size, extra = '', turn = '') => `<text transform="translate(${x} ${y})${turn} scale(.1)" font-family="'Helvetica Neue',Arial,sans-serif" text-rendering="geometricPrecision" font-size="${f2(size * 10)}" ${extra}>${s}</text>`;
  // small parts, [x, y, width, height] in mm: c = ceramic capacitor, r = resistor, b = black chip
  const SMD = { c: ['#b98a5e', '#e4e2dc'], r: ['#23262a', '#d5d8da'], w: ['#e9ebec', '#bfc4c8'] };
  const PARTS = (k, list) => list.map(([x, y, w, h]) => { const e = Math.max(w, h) * .24, v = h > w; return R5(x, y, w, h, SMD[k][1], 'rx=".12"') + (v ? R5(x, f2(y + e), w, f2(h - 2 * e), SMD[k][0]) : R5(f2(x + e), y, f2(w - 2 * e), h, SMD[k][0])); }).join('');
  // chip with legs on the given sides (n per side)
  const CHIP = (x, y, w, h, n, sides = 'lrtb') => { let p = '';
    for (let i = 0; i < n; i++) { const a = f2(y + h * (i + .75) / (n + .5) - .12), b = f2(x + w * (i + .75) / (n + .5) - .12);
      if (sides.includes('l')) p += R5(f2(x - .5), a, .6, .24, 'inherit'); if (sides.includes('r')) p += R5(f2(x + w - .1), a, .6, .24, 'inherit');
      if (sides.includes('t')) p += R5(b, f2(y - .5), .24, .6, 'inherit'); if (sides.includes('b')) p += R5(b, f2(y + h - .1), .24, .6, 'inherit'); }
    return `<g fill="#cfd3d6">${p}</g>${R5(x, y, w, h, 'url(#rp-ic)', 'rx=".25" stroke="#0c0d0f" stroke-width=".15"')}`; };
  const HOLES = (list, gold = '#e9e3a6') => `<g fill="${gold}" stroke="#c9bf6e" stroke-width=".2">${list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g><g fill="var(--card-background-color,#fff)" stroke="#8f8a4c" stroke-width=".25">${list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.38"/>`).join('')}</g>`;
  const USBA = (y) => `<g fill="#d9b98a" stroke="#f3efe6" stroke-width=".35"><circle cx="70.9" cy="${y - .5}" r="1.3"/><circle cx="76.5" cy="${y - .5}" r="1.3"/><circle cx="70.9" cy="${y + 13.6}" r="1.3"/><circle cx="76.5" cy="${y + 13.6}" r="1.3"/></g>
   ${R5(86.2, y - .8, .9, 14.7, '#aeb6bc', 'rx=".3" stroke="#6f777d" stroke-width=".25"')}${R5(69.3, y, 17.4, 13.1, 'url(#rp-met)', 'rx=".5" stroke="#6f777d" stroke-width=".35"')}<path d="M69.8 ${y + .7}H86.2" stroke="#fff" stroke-opacity=".6" stroke-width=".4"/>
   <g fill="#5b6268" stroke="#80888e" stroke-width=".2"><path d="M79.4 ${y + 1.5}L85.9 ${y + 2.4}V${y + 4.4}L79.4 ${y + 5.3}L80 ${y + 3.4}Z"/><path d="M79.4 ${y + 7.8}L85.9 ${y + 8.7}V${y + 10.7}L79.4 ${y + 11.6}L80 ${y + 9.7}Z"/></g><g fill="#dfe3e6"><path d="M80.6 ${y + 2.4}L85.9 ${y + 3}V${y + 3.9}L80.6 ${y + 4.4}Z"/><path d="M80.6 ${y + 8.7}L85.9 ${y + 9.3}V${y + 10.2}L80.6 ${y + 10.7}Z"/></g>`;
  const MUSB = (x, y) => `<g fill="#cfd3d6">${[0, 1, 2, 3, 4].map((i) => R5(f2(x + 2.3 + i * .65), y - .7, .32, 1, 'inherit')).join('')}</g>${R5(x - .25, y + 5.3, 8, .8, '#b3bac0', 'rx=".25"')}${R5(x, y, 7.5, 5.6, 'url(#rp-met)', 'rx=".45" stroke="#7d868d" stroke-width=".25"')}
   <g fill="#4a5157">${R5(x + .8, y + .5, 1.6, .7, 'inherit', 'rx=".15"')}${R5(x + 5.1, y + .5, 1.6, .7, 'inherit', 'rx=".15"')}${R5(x + .9, y + 2.8, 1, 1.5, 'inherit', 'rx=".25"')}${R5(x + 5.6, y + 2.8, 1, 1.5, 'inherit', 'rx=".25"')}</g>`;
  // flat cable connector standing up: black body, light contact strip on the side (s = 1 right, -1 left)
  const FPC3 = (x, y, h, s) => { const n = 15, bx = s > 0 ? x : x + 1.5;
    return `<g fill="#cfd3d6">${Array.from({ length: n }, (_, i) => R5(s > 0 ? x + 3.2 : x - .6, f2(y + h * .16 + i * h * .68 / (n - 1) - .15), 1.5, .3, 'inherit')).join('')}</g>${R5(bx, y, 2.5, h, 'url(#rp-ic)', 'rx=".3" stroke="#0c0d0f" stroke-width=".15"')}${R5(s > 0 ? x - .4 : x + 3.4, f2(y + h * .14), 1, f2(h * .72), '#2b2e32', 'rx=".2"')}${R5(s > 0 ? x + 2.4 : x + .7, f2(y + h * .1), .9, f2(h * .8), '#d9d3c0')}<path d="M${f2(s > 0 ? x + 2.85 : x + 1.15)} ${f2(y + h * .12)}V${f2(y + h * .88)}" stroke="#4a4438" stroke-width=".6" stroke-dasharray=".5 .5"/>`; };
  const DEFS_SMALL = (g0, g1, clip) => `<defs>
  <linearGradient id="rp-pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g0}"/><stop offset="1" stop-color="${g1}"/></linearGradient>
  <linearGradient id="rp-met" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7ea"/><stop offset="1" stop-color="#9aa3aa"/></linearGradient>
  <linearGradient id="rp-lid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eceeef"/><stop offset=".5" stop-color="#c3c8cb"/><stop offset="1" stop-color="#d9dcde"/></linearGradient>
  <linearGradient id="rp-ic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3e43"/><stop offset="1" stop-color="#202326"/></linearGradient>
  <radialGradient id="rp-glow"><stop offset="0" stop-color="#2f9bff" stop-opacity=".7"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="rp-act"><stop offset="0" stop-color="#5df28a" stop-opacity=".85"/><stop offset="1" stop-color="#5df28a" stop-opacity="0"/></radialGradient>
  <radialGradient id="rp-shadow"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="rp-gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="rp-sink">${clip}</clipPath>
 </defs>`;
  const GLINT = (x, y, h) => `<g clip-path="url(#rp-sink)"><g transform="translate(${x} ${y}) skewX(-20)"><rect class="glint g5" x="0" y="0" width="7" height="${h}" fill="url(#rp-gl)"/></g></g>`;
  const PIN3 = Array.from({ length: 40 }, (_, i) => { const x = f2(8.37 + (i % 20) * 2.54), y = i < 20 ? 2.23 : 4.77; return `<path d="M${f2(x - .8)} ${f2(y - 1.15)}h1.6l.35 .5v1.3l-.35 .5h-1.6l-.35 -.5v-1.3z" fill="#2b2d30"/>${R5(f2(x - .36), f2(y - .36), .72, .72, '#d8c48a', 'rx=".1"')}`; }).join('');
  // plus = 3 Model B+: metal lid on the processor, shielded radio, PoE header and one network chip further down; the 3 Model B has a black processor and a white chip antenna
  const SVG_PI3 = (label, ha, plus) => `
<svg viewBox="0 0 300 190" role="img" aria-label="${esc(label)}">
 ${plus ? DEFS_SMALL('#15a869', '#0a8450', '<rect x="21.2" y="18.8" width="11.4" height="11.2" rx=".7"/>') : DEFS_SMALL('#14825c', '#0a6446', '<rect x="19.9" y="17.4" width="14" height="14" rx=".5"/>')}
 <ellipse cx="146" cy="182" rx="130" ry="7" fill="url(#rp-shadow)"/>
 <ellipse class="glow" cx="103" cy="87" rx="88" ry="70" fill="url(#rp-glow)"/>
 <path class="cable" d="M271 146 C 290 146 293 128 293 102"/>
 <path class="pk d" d="M293 102 C 293 128 290 146 271 146"/>
 <path class="pk u" d="M271 146 C 290 146 293 128 293 102"/>
 <g transform="translate(28 18) scale(2.8)"><g class="board">
  <rect width="85" height="56" rx="3" fill="url(#rp-pcb)" stroke="${plus ? '#07603a' : '#064530'}" stroke-width=".5"/>
  <g fill="none" stroke="#fff" stroke-opacity=".13" stroke-width=".28"><path d="M34.6 19h5l2.6-2.6h6M34.6 21h7l2-2h6M34.6 23h12M34.6 25h9l2 2h5M34.6 27h6l3 3h6M23 32.4v3.6l7 7M25 32.4v2.8l8 8M27 32.4v2l9 9M29 32.4v1.2l10 10h4M56 33.6l-3 3v5M58 33.6l5 5v7M60 33.6l5 5M17.6 14h16l3 3M17.6 16h14M7.4 22h4l3 3h4M7.4 25h4l2 2h5M7.4 28h9M7.4 31h9l3-1"/></g>
  <g fill="#fff" fill-opacity=".16">${[[38, 12.6], [41, 14.4], [47, 13.2], [51.5, 20], [52.8, 29], [40, 34], [51, 37], [66.4, 19], [67.2, 36], [18.8, 34.2], [36.6, 33]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".32"/>`).join('')}</g>
  ${HOLES([[3.5, 3.5], [61.5, 3.5], [3.5, 52.5], [61.5, 52.5]])}
  ${R5(7.1, 1, 50.8, 5, '#17181a', 'rx=".3" stroke="#eef6f1" stroke-opacity=".8" stroke-width=".25"')}${PIN3}
  ${plus ? `${R5(6.6, 6.7, 10.5, 13.1, 'url(#rp-lid)', 'rx=".4" stroke="#8a939a" stroke-width=".3"')}<rect x="7.5" y="7.6" width="8.7" height="11.3" rx=".4" fill="none" stroke="#9aa2a8" stroke-width=".25"/>
  ${R5(58.9, 7.2, 5.1, 4.8, 'url(#rp-ic)', 'rx=".3"')}<g fill="#d8c48a">${[[60.2, 8.4], [62.7, 8.4], [60.2, 10.9], [62.7, 10.9]].map(([x, y]) => R5(x - .36, f2(y - .36), .72, .72, 'inherit')).join('')}</g>
  <rect x="59" y="14.8" width="5" height="2.2" fill="none" stroke="#eef6f1" stroke-width=".22"/>${R5(59.6, 15.2, 1.4, 1.4, '#dcc08c')}<circle cx="62.7" cy="15.9" r=".75" fill="#dcc08c"/>`
    : `${R5(.5, 8.3, 2, 5.4, '#e9ebec', 'rx=".2" stroke="#b6bcc0" stroke-width=".2"')}${R5(.5, 8.3, 2, .9, '#c5cacd')}${R5(.5, 12.8, 2, .9, '#c5cacd')}
  <rect x="58.9" y="7.4" width="5" height="2.2" fill="none" stroke="#eef6f1" stroke-width=".22"/>${R5(59.5, 7.8, 1.4, 1.4, '#dcc08c')}<circle cx="62.6" cy="8.5" r=".75" fill="#dcc08c"/>`}
  <!-- processor -->
  ${plus ? `${R5(19.9, 17.4, 14, 14, '#e6e8e8', 'rx=".5" stroke="#a5adb2" stroke-width=".3"')}<rect x="21.2" y="18.8" width="11.4" height="11.2" rx=".9" fill="url(#rp-lid)" stroke="#8a939a" stroke-width=".35"/><circle cx="22.2" cy="19.8" r=".35" fill="#1a1c1f"/>`
    : `${R5(19.9, 17.4, 14, 14, 'url(#rp-ic)', 'rx=".5" stroke="#8d9a92" stroke-width=".3"')}<circle cx="21.2" cy="18.7" r=".35" fill="#101214"/>`}
  ${GLINT(18, 16, 18)}
  ${TX(26.9, 24.3, 'BROADCOM', 1.6, `text-anchor="middle" font-weight="700" fill="${plus ? '#5d656b' : '#a08c62'}"`)}${TX(26.9, 26.9, plus ? 'BCM2837B0' : 'BCM2837', 1.5, `text-anchor="middle" fill="${plus ? '#6d757b' : '#a08c62'}"`)}
  <!-- USB and network chip, power supply, small parts -->
  ${plus ? `${CHIP(57, 23.5, 9, 9, 12)}${TX(61.5, 28.6, 'LAN7515', 1.6, 'text-anchor="middle" fill="#9aa1a7"')}${CHIP(11.2, 38.8, 4.6, 4.6, 6)}
  ${[[7.4, 36, 2.2, 3], [7.8, 42.7, 2.2, 3], [16.6, 42.7, 2.2, 3]].map(([x, y, w, h]) => R5(x, y, w, h, '#6d747b', 'rx=".25" stroke="#b9bec2" stroke-width=".25"')).join('')}${R5(16.9, 49.4, 3.5, 5, '#5c636a', 'rx=".3" stroke="#c6cace" stroke-width=".3"')}
  ${PARTS('c', [[5.3, 43.7, 1.6, 3.4], [16.6, 36, 1.9, 3], [19.4, 35.2, 1.6, 3.4], [21.4, 35.2, 1.6, 3.4], [19.3, 40, 2.4, 1.1], [19.3, 41.7, 2.4, 1.1], [5.2, 39.8, 2, 1], [14.6, 46.4, 3.6, 1.5], [14.8, 50.7, 1.5, 3.4], [65.4, 6.8, 1.7, 3.8], [65.2, 15.8, 1.6, 3.8], [67.4, 32.4, 1.6, 3.6], [57.9, 42.8, 1.6, 3.6], [59, 47.4, 3.2, 1.5], [48.5, 19, 3.8, 1.7], [47.6, 15.4, 2.2, 1]])}`
    : `${CHIP(55.4, 17.8, 8.8, 8.8, 14)}${TX(59.8, 22.8, 'LAN9514', 1.5, 'text-anchor="middle" fill="#9aa1a7"')}${CHIP(6, 40.9, 3.1, 3.1, 4)}
  ${[[10.2, 37.9], [5.7, 46.9]].map(([x, y]) => `<path d="M${x - 2} ${y - 1}l1-1h2l1 1v2l-1 1h-2l-1-1z" fill="#34373b" stroke="#17191b" stroke-width=".25"/><circle cx="${x}" cy="${y}" r="1.35" fill="#1f2124"/>`).join('')}${R5(12.2, 45.8, 5.2, 3.6, 'url(#rp-ic)', 'rx=".25"')}${R5(11.5, 46.7, .8, 1.8, '#cfd3d6')}${R5(17.3, 46.7, .8, 1.8, '#cfd3d6')}
  ${PARTS('c', [[14, 36.9, 3.4, 1.7], [14, 43.6, 3.4, 1.7], [16.6, 39.4, 1.2, 2.8], [9.8, 41.2, 1.2, 2.8], [11.6, 41.2, 1.2, 2.8], [65.5, 4.8, 1.6, 3.8], [65.9, 28.2, 1.6, 3.8], [64, 33.2, 3.6, 1.6], [57.6, 42.6, 1.6, 3.6], [57.6, 47.6, 3.2, 1.5], [53, 20.5, 1, 2.4], [53, 26, 1, 2.4], [49.6, 17, 2, 1], [47.4, 13.2, 2, 1]])}`}
  ${PARTS('r', [[38.5, 20.3, 1.6, .7], [41, 21.6, 1.6, .7], [38.5, 23, 1.6, .7], [44.4, 18.6, .7, 1.6], [46.4, 21.4, .7, 1.6], [42.6, 25.2, 1.6, .7], [45, 26.4, 1.6, .7], [39, 26.6, 1.6, .7], [19.4, 14.4, .7, 1.5], [20.6, 14.4, .7, 1.5], [21.8, 14.4, .7, 1.5], [28.6, 15.6, 1.5, .7], [24.6, 39.6, .8, 1.7], [24.6, 42.2, .8, 1.7]])}${PARTS('w', [[31, 41.9, .7, 1.9], [32.5, 41.9, .7, 1.9], [34, 41.9, .7, 1.9], [35.5, 41.9, .7, 1.9]])}
  ${CHIP(55.2, 38.2, 2.6, 1.7, 4, 'tb')}${CHIP(48.4, 40.6, 2.4, 1.5, 3, 'tb')}${CHIP(8.6, 21.8, 2.5, 1.8, 3, 'lr')}
  <!-- screen and camera connectors -->
  ${FPC3(1.9, 16.8, 22.4, 1)}${FPC3(43.4, 33.2, 22.4, -1)}
  <!-- bottom edge: micro-USB (power), HDMI, audio jack -->
  ${MUSB(6.9, 51.3)}
  <g fill="#cfd3d6">${Array.from({ length: 15 }, (_, i) => R5(f2(27.4 + i * .62), 44.4, .3, 1.4, 'inherit')).join('')}</g>${R5(24.7, 45.4, 14.5, 12.1, 'url(#rp-met)', 'rx=".5" stroke="#6f777d" stroke-width=".35"')}<g fill="#5b6268">${R5(27, 50.8, 1.9, 4.6, 'inherit', 'rx=".4"')}${R5(35, 50.8, 1.9, 4.6, 'inherit', 'rx=".4"')}${R5(27.6, 46.6, 1.5, .8, 'inherit', 'rx=".3"')}${R5(34.8, 46.6, 1.5, .8, 'inherit', 'rx=".3"')}</g><g fill="#eef1f3">${R5(27.5, 51.2, .8, 3.6, 'inherit', 'rx=".3"')}${R5(35.6, 51.2, .8, 3.6, 'inherit', 'rx=".3"')}</g>
  ${R5(50.6, 55.6, 5.7, 2.9, '#1a1c1f', 'rx=".5"')}${R5(50, 43.6, 6.9, 12.5, 'url(#rp-ic)', 'rx=".4" stroke="#0c0d0f" stroke-width=".2"')}${R5(50.4, 43.9, 1.3, 2.4, '#cfd3d6', 'rx=".2"')}${R5(55.2, 43.9, 1.3, 2.4, '#cfd3d6', 'rx=".2"')}<path d="M52.4 47.8h2.1l.5 3.2 1.7 1.6v3.3h-6.5v-3.3l1.7-1.6z" fill="url(#rp-met)" stroke="#7d868d" stroke-width=".2"/>
  <!-- right edge: 4 × USB 2.0, Ethernet -->
  ${USBA(2.4)}${USBA(20.4)}
  ${R5(65.7, 38, 21.3, 15.5, 'url(#rp-lid)', 'rx=".5" stroke="#7d868d" stroke-width=".35"')}${R5(65.9, 40.2, .8, 2.6, '#8a939a')}${R5(65.9, 48.6, .8, 2.6, '#8a939a')}${R5(85.2, 39.6, 1.8, 12.3, '#15181c', 'rx=".3"')}
  <circle class="elk" cx="83.4" cy="39.6" r=".8"/><circle class="eac" cx="83.4" cy="51.9" r=".8"/>
  <!-- printed on the board -->
  <g fill="#f1faf5">${TX(21.4, 10.7, `Raspberry Pi 3 Model B${plus ? '+' : ''}`, 2.4, 'font-weight="700"')}${TX(21.4, 13.3, `© Raspberry Pi ${plus ? 2017 : 2015}`, 1.7)}${TX(32, 40.4, 'HDMI', 2.2, 'text-anchor="middle" font-weight="700"')}
  ${TX(73.7, 18.4, 'USB', 1.2, 'text-anchor="middle"')}${TX(73.7, 36.2, 'USB', 1.2, 'text-anchor="middle"')}${TX(3, 44.5, 'ACT', 1.05, 'text-anchor="middle"', ' rotate(-90)')}${TX(3, 47.8, 'PWR', 1.05, 'text-anchor="middle"', ' rotate(-90)')}</g>
  ${ha ? `<circle cx="39.8" cy="33.4" r="4.3" fill="#f4f6f8" stroke="#07603a" stroke-width=".3"/>${HALOGO(39.8, 33.6, 2.8)}` : ''}
 </g>
 <!-- lights at the left edge: green ACT above, red PWR below -->
 <ellipse class="actg" cx="1.15" cy="44.5" rx="4" ry="4" fill="url(#rp-act)"/>
 <rect class="ledg" x=".5" y="43.4" width="1.3" height="2.2" rx=".3"/><rect class="ledr" x=".5" y="47" width="1.3" height="2.2" rx=".3"/></g>
 <ellipse class="glow" cx="103.3" cy="86.3" rx="44" ry="42" fill="url(#rp-glow)" pointer-events="none"/>
 <g class="heatw"><path d="M87 60 q-4 -6 0 -12 t0 -12"/><path d="M103 56 q-4 -6 0 -12 t0 -12"/><path d="M119 60 q-4 -6 0 -12 t0 -12"/></g>
 <path class="uvb" d="M82 156 l-7 12 h5 l-2 10 l9 -14 h-5 l3 -8z"/>
</svg>`;
  /* Zero 2 W: sold without a pin header (bare gold pads), one green light, no Ethernet and no full-size USB. Drawn larger than the Pi 3 to fill the card. */
  const PADZ = Array.from({ length: 40 }, (_, i) => { const x = f2(8.37 + (i % 20) * 2.54), y = i < 20 ? 2.23 : 4.77; return (i === 20 ? R5(f2(x - .82), f2(y - .82), 1.64, 1.64, '#d9b45a') : `<circle cx="${x}" cy="${y}" r=".84" fill="#d9b45a"/>`) + `<circle cx="${x}" cy="${y}" r=".5" fill="var(--card-background-color,#fff)" stroke="#9c7c2e" stroke-width=".1"/>`; }).join('');
  const ARC = (r, a0, a1) => { const p = (a) => `${f2(144 + r * Math.cos(a * Math.PI / 180))} ${f2(149 + r * Math.sin(a * Math.PI / 180))}`; return `<path d="M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}"/>`; };
  const SVG_ZERO2 = (label, ha) => `
<svg viewBox="0 0 300 190" role="img" aria-label="${esc(label)}">
 ${DEFS_SMALL('#2f9a66', '#1c7a4e', '<rect x="37.6" y="10.3" width="12.3" height="12.3" rx=".3"/>')}
 <ellipse cx="150" cy="163" rx="132" ry="7" fill="url(#rp-shadow)"/>
 <ellipse class="glow" cx="129.5" cy="96" rx="104" ry="76" fill="url(#rp-glow)"/>
 <g class="wf d">${[11, 19, 27].map((r) => ARC(r, 97, 138)).join('')}</g><g class="wf u">${[11, 19, 27].map((r) => ARC(r, 42, 83)).join('')}</g>
 <g transform="translate(23 34) scale(3.9)"><g class="board">
  <rect width="65" height="30" rx="3" fill="url(#rp-pcb)" stroke="#125a37" stroke-width=".4"/>
  <g fill="none" stroke="#fff" stroke-opacity=".13" stroke-width=".22"><path d="M35.4 10h1.6M35.4 12h1.4M16 7.6h3l1.4 .6M22 7.2h9l1-1M36 7.4h10l1.4 1.4h3M35.4 21l1.6 2.6h6M17 20.6h2.4M50.4 14h2M50.4 18h2M58 9.4h2.6M57.6 20h3M46 28.4h3.6"/></g>
  <g fill="#fff" fill-opacity=".18">${[[15, 21.2], [17.8, 11], [36.2, 15], [36.2, 18], [46.6, 27], [48.6, 24.4], [51.4, 11], [58.8, 17.4], [24.4, 24.6], [28.4, 24.6], [35.6, 25]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".26"/>`).join('')}</g>
  ${HOLES([[3.5, 3.5], [61.5, 3.5], [3.5, 26.5], [61.5, 26.5]], '#e3cf6d')}
  <path d="M7 .95H57.9V6.05H7.6L7 5.4Z" fill="none" stroke="#f1faf5" stroke-width=".22"/>${PADZ}
  <!-- microSD slot with its contacts -->
  <g fill="#d8dbdd">${Array.from({ length: 8 }, (_, i) => R5(1.3, f2(8.3 + i * 1.08), 1.2, .6, 'inherit')).join('')}</g>${R5(1.9, 7.1, 11.2, 12, 'url(#rp-lid)', 'rx=".35" stroke="#878f95" stroke-width=".25"')}<g fill="#3a3224" stroke="#c9a24a" stroke-width=".12">${Array.from({ length: 8 }, (_, i) => R5(i % 2 ? 8.9 : 9.3, f2(8.3 + i * 1.08), .75, .6, 'inherit')).join('')}</g>${R5(10.4, 16.5, 2, 1.8, '#4b5055', 'rx=".5"')}<path d="M10.8 17.9l1.2-1" stroke="#d9b45a" stroke-width=".22"/>
  ${R5(13.8, 12.2, 2.4, 3.2, '#cdb98a', 'rx=".3" stroke="#e8e6de" stroke-width=".35"')}
  <!-- processor and memory in one package -->
  ${R5(19.8, 8.4, 15, 15.1, 'url(#rp-ic)', 'rx=".35" stroke="#a9b8ae" stroke-width=".2"')}<circle cx="33.9" cy="9.3" r=".28" fill="#5d5a4c"/>
  ${TX(27.3, 13.4, 'Raspberry Pi', 1.7, 'text-anchor="middle" font-weight="700" fill="#a89c78"')}${TX(27.3, 16.9, 'RP3A0-AU', 1.7, 'text-anchor="middle" fill="#a89c78"')}
  <!-- radio under its metal shield -->
  ${R5(37.6, 10.3, 12.3, 12.3, 'url(#rp-lid)', 'rx=".3" stroke="#8a939a" stroke-width=".35"')}<rect x="38.1" y="10.8" width="11.3" height="11.3" rx=".2" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".2"/>${GLINT(34, 9, 15)}
  ${CHIP(54, 14.6, 2.9, 3.4, 6, 'tb')}${R5(55.9, 11.6, 2.6, 2.2, '#5d646b', 'rx=".2" stroke="#3a3f44" stroke-width=".15"')}${R5(52.3, 6.6, 1.9, 1.6, '#17181a', 'rx=".15"')}${R5(51.9, 10.5, 1.3, 2, '#1f2124', 'rx=".1"')}${CHIP(50.9, 14.4, 2.2, 1.1, 2, 'tb')}
  ${R5(50.8, 20, 4.3, 4.2, '#2a2d31', 'rx=".5" stroke="#8d9499" stroke-width=".3"')}<circle cx="52.95" cy="22.1" r="1.4" fill="#3a3e43"/>${CHIP(3.1, 20.6, 1.5, 1.5, 3, 'lr')}${R5(6.5, 20.2, 1.1, 1.1, '#24344a')}
  ${PARTS('c', [[54, 9.5, 2.6, 1.3], [44.6, 8.8, 1.9, .9], [47.4, 8.8, 1.9, .9], [51, 17.3, .8, 1.9], [52.6, 17.3, .8, 1.9], [59, 16, 1.2, 2.4], [57.7, 16.3, .8, 1.9], [56.7, 21.6, 1.2, 2.5], [47.2, 26.5, .8, 2], [22.6, 25.2, .55, 1.2], [51.4, 8.7, 1.9, .7]])}${PARTS('r', [[14, 6.7, .6, 1.4], [15.2, 6.7, .6, 1.4], [14.2, 9.4, 1.3, .6], [14.2, 11, 1.3, .6], [14.2, 16, 1.3, .6], [17.4, 15.6, .7, 1.5], [17.4, 13.4, .7, 1.5], [21, 7, 1.4, .6], [56.4, 6.6, .6, 1.3], [58, 6.6, 1.3, .6], [58, 7.9, 1.3, .6], [58, 9.2, 1.3, .6], [57.4, 20.3, 1.2, .55], [59, 19.2, 1.2, .55], [59, 20.3, 1.2, .55], [16.9, 20.5, 1.4, .55], [16.9, 21.5, 1.4, .55]])}
  ${PARTS('w', [[12.7, 20, .7, 1.9], [13.7, 20, .7, 1.9], [14.7, 20, .7, 1.9], [15.6, 20, .7, 1.9]])}
  ${R5(20.9, 25, 1.5, 3.8, '#cfd3d6', 'rx=".1"')}${R5(20.8, 25.8, 1.7, 2.2, '#1b1d20', 'rx=".1"')}
  <!-- antenna: a gap in the copper with four small parts and its test pads -->
  <path d="M24.9 25.7H34.6L31.6 29.4H27.9Z" fill="#2aa56f" opacity=".75"/>${PARTS('w', [[25.8, 26.4, 1.5, .55], [29, 26.4, 1.5, .55], [25.8, 28.2, 1.5, .55], [29, 28.2, 1.5, .55]])}<g fill="#e2b85a">${R5(35, 25.8, 2, .7, 'inherit', 'rx=".35"')}${R5(35, 28.6, 2, .7, 'inherit', 'rx=".35"')}${R5(34.2, 27, 1, 1, 'inherit')}</g>
  <!-- camera connector: white body, dark latch over the edge -->
  <g fill="#cfd3d6">${Array.from({ length: 22 }, (_, i) => R5(60.9, f2(9.6 + i * .5), .8, .22, 'inherit')).join('')}</g>${R5(61.6, 6.9, 3, 16.1, '#f0eee8', 'rx=".25" stroke="#bdbab0" stroke-width=".2"')}${R5(64.4, 6.4, 1.5, 17, '#2b303a', 'rx=".2"')}
  <!-- bottom edge: mini-HDMI, micro-USB for devices, micro-USB for power -->
  <g fill="#cfd3d6">${Array.from({ length: 14 }, (_, i) => R5(f2(8.7 + i * .52), 22.5, .24, 1, 'inherit')).join('')}</g><path d="M6.9 23.2H17.8V28.6L16.9 30.8H7.8L6.9 28.6Z" fill="url(#rp-met)" stroke="#6f777d" stroke-width=".3" stroke-linejoin="round"/><g fill="#4a5157">${R5(8.4, 25.7, 2, 2.6, 'inherit', 'rx=".2"')}${R5(14.3, 25.7, 2, 2.6, 'inherit', 'rx=".2"')}${R5(8.1, 23.8, 1.5, 1, 'inherit', 'rx=".2"')}${R5(15.1, 23.8, 1.5, 1, 'inherit', 'rx=".2"')}</g><g fill="#dfe3e6">${R5(9, 26.4, .8, 2, 'inherit', 'rx=".2"')}${R5(14.9, 26.4, .8, 2, 'inherit', 'rx=".2"')}</g>
  ${MUSB(37.6, 25.3)}${MUSB(50.2, 25.3)}
  <g fill="#f1faf5">${TX(38.8, 8, 'GPIO', 1.5, 'text-anchor="middle"')}${TX(36.6, 24.9, 'USB', 1.3, 'text-anchor="middle"')}${TX(49.6, 27, 'PWR IN', 1.2, 'text-anchor="middle"', ' rotate(-90)')}</g>
  ${ha ? HALOGO(43.75, 16.8, 4, 'style="--ha-ink:#0f9bd7"') : ''}
 </g>
 <!-- the only light, green, above the lower right hole -->
 <ellipse class="actg" cx="59.95" cy="22.55" rx="3.2" ry="3.2" fill="url(#rp-act)"/>${R5(58.8, 22.1, 2.3, .9, '#d5d8da', 'rx=".12"')}<rect class="ledg" x="59.2" y="22" width="1.5" height="1.1" rx=".2"/></g>
 <ellipse class="glow" cx="129.5" cy="96" rx="52" ry="50" fill="url(#rp-glow)" pointer-events="none"/>
 <g class="heatw"><path d="M113 62 q-4 -6 0 -12 t0 -12"/><path d="M129 58 q-4 -6 0 -12 t0 -12"/><path d="M145 62 q-4 -6 0 -12 t0 -12"/></g>
 <path class="uvb" d="M237 159 l-7 12 h5 l-2 10 l9 -14 h-5 l3 -8z"/>
</svg>`;
  // @end boards

  // [clé, icône, option d'affichage, entité, barre (0 = non)]
  const TILES = [
    ['cpu', 'mdi:cpu-64-bit', 'show_cpu', 'entity_cpu', 1],
    ['temp', 'mdi:thermometer', 'show_temp', 'entity_cpu_temp', 1],
    ['ram', 'mdi:memory', 'show_ram', 'entity_ram', 1],
    ['ram_free', 'mdi:memory', 'show_ram_free', 'entity_ram_free', 0],
    ['disk', 'mdi:harddisk', 'show_disk', 'entity_disk', 1],
    ['down', 'mdi:download-network', 'show_down', 'entity_net_down', 0],
    ['up', 'mdi:upload-network', 'show_up', 'entity_net_up', 0],
    ['data_down', 'mdi:download', 'show_data_down', 'entity_data_down', 0],
    ['data_up', 'mdi:upload', 'show_data_up', 'entity_data_up', 0],
    ['uptime', 'mdi:timer-outline', 'show_uptime', 'entity_uptime', 0],
    ['power', 'mdi:flash', 'show_power', 'entity_power_status', 0],
    ['fan', 'mdi:fan', 'show_fan', 'entity_fan', 0],
    ['core', 'mdi:home-assistant', 'show_versions', 'entity_update_core', 0],
    ['os', 'mdi:harddisk', 'show_versions', 'entity_update_os', 0],
    ['supervisor', 'mdi:home-analytics', 'show_versions', 'entity_update_supervisor', 0],
  ];

  // débit lisible : garde la famille de l'unité (octets ou bits) et choisit k / M / G
  const fmtRate = (v, unit, loc) => {
    const u = String(unit || '');
    const m = u.replace(/\s/g, '').match(/^([kKMGT]?)(i?)(B|b|bit|byte|bps|Bps)(\/s|ps)?$/);
    if (isNaN(v)) return ['--', u];
    if (!m) return [v.toLocaleString(loc, { maximumFractionDigits: v < 10 ? 1 : 0 }), u];
    const base = v * { '': 1, k: 1e3, K: 1e3, M: 1e6, G: 1e9, T: 1e12 }[m[1]];
    const bytes = /^(B|byte|Bps)$/.test(m[3]);
    const [div, p] = base >= 1e9 ? [1e9, 'G'] : base >= 1e6 ? [1e6, 'M'] : base >= 1e3 ? [1e3, 'k'] : [1, ''];
    const x = base / div;
    return [x.toLocaleString(loc, { maximumFractionDigits: x < 10 ? 1 : 0 }), bytes ? `${p}B/s` : `${p}bit/s`];
  };
  // débit → Mbit/s, quelle que soit l'unité
  const toMbit = (v, unit) => {
    if (isNaN(v)) return NaN;
    const m = String(unit || '').replace(/\s/g, '').match(/^([kKMGT]?)(i?)(B|b|bit|byte|bps|Bps)/);
    if (!m) return v;
    const mul = { '': 1, k: 1e3, K: 1e3, M: 1e6, G: 1e9, T: 1e12 }[m[1]] * (m[2] ? 1.024 : 1);
    return (v * mul * (/^(B|byte|Bps)$/.test(m[3]) ? 8 : 1)) / 1e6;
  };

  class ApplianceRaspberryPiCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_cpu: 'sensor:processor_use|cpu_usage', entity_cpu_temp: 'sensor@temperature:processor_temperature|cpu_temperature', entity_ram: 'sensor:memory_use_percent|memory_usage',
        entity_ram_free: 'sensor@data_size:memory_free', entity_disk: 'sensor:disk_use_percent|disk_usage', entity_net_down: 'sensor@data_rate:throughput_network_in|network_rx',
        entity_net_up: 'sensor@data_rate:throughput_network_out|network_tx', entity_data_down: 'sensor@data_size:network_in', entity_data_up: 'sensor@data_size:network_out',
        entity_uptime: 'sensor:last_boot|uptime;sensor@uptime', entity_power_status: 'rpi_power.binary_sensor',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity_cpu: f(/(processor_use|cpu_(use|usage|load|percent))/i, 'sensor'),
        entity_cpu_temp: f(/(cpu|processor).*temp/i, 'sensor'),
        entity_ram: f(/(memory_use_percent|memory_usage|ram_use)/i, 'sensor'),
        entity_disk: f(/disk_use_percent|disk_usage/i, 'sensor'),
        entity_uptime: f(/last_boot|uptime/i, 'sensor'),
        entity_power_status: f(/rpi_power|power_status|under_?voltage/i, 'binary_sensor'),
        ...(ids.includes(HA_UPD.entity_update_core) ? { home_assistant: true } : {}),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_cpu: true, show_temp: true, show_ram: true, show_ram_free: true, show_disk: true, show_down: true, show_up: true,
        show_data_down: true, show_data_up: true, show_uptime: true, show_power: true, cpu_busy: 70, ram_max: 90, disk_max: 90, ...c };
      this._built = false; this._watch = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      if (!this._c) { this._hass = h; return; }
      this._resolve(h);
      const ch = window.applianceChanged(this, h, this._watch); this._hass = h; if (ch) this._render();
    }
    _model() { return MODELS[this._c.model] ? this._c.model : 'pi4'; }
    _drawKey() { return `${this._model()}|${this._isHa()}|${this._c.active_cooler === true}`; }
    // ventilateur (0 à 1) : entité en %, tr/min (8000 au maximum pour le refroidisseur officiel), fan ou on / off ; sinon paliers du Pi 5 selon la température
    _fan(toC, tp, cpu) {
      const id = this._c.entity_fan, s = this._st(id);
      if (s) {
        const a = s.attributes || {}, v = this._num(id), u = String(a.unit_of_measurement || '').toLowerCase();
        if (/^(unavailable|unknown)$/.test(String(s.state))) return 0;
        if (a.percentage != null && s.state !== 'off') return Math.min(1, Number(a.percentage) / 100);
        return isNaN(v) ? (/^(on|true)$/i.test(String(s.state)) ? 0.6 : 0) : Math.max(0, Math.min(1, v / (u === '%' ? 100 : 8000)));
      }
      const t = toC(tp);
      return isNaN(t) ? (cpu >= 70 ? 0.7 : cpu >= 30 ? 0.3 : 0) : t >= 75 ? 1 : t >= 67.5 ? 0.7 : t >= 60 ? 0.5 : t >= 50 ? 0.3 : 0;
    }
    _isHa() { return this._c.home_assistant ?? !!MODELS[this._model()].ha; }
    // entités de la carte, complétées par les entités update.* du Supervisor (mode Home Assistant) ; objet stable tant qu'elles ne changent pas
    _resolve(h) {
      const c = this._c, auto = {};
      if (this._isHa() && h && h.states) for (const [k, id] of Object.entries(HA_UPD)) if (!c[k] && h.states[id]) auto[k] = id;
      // disque en Go (#1028) : le total, sinon l'espace libre, est cherché à côté du capteur (…_used → …_total / …_free)
      const d = c.entity_disk, du = d && h && h.states && h.states[d]?.attributes?.unit_of_measurement;
      if (SIZE.test(du || '') && /_used$/.test(d) && !c.entity_disk_total) {
        const total = d.replace(/_used$/, '_total'), free = d.replace(/_used$/, '_free');
        if (h.states[total]) auto.entity_disk_total = total; else if (h.states[free]) auto.disk_free = free;
      }
      const key = JSON.stringify(auto);
      if (!this._watch || this._autoKey !== key) { this._autoKey = key; this._auto = auto; this._watch = { ...c, ...auto }; }
    }
    _e(k) { return this._c[k] || (this._auto || {})[k]; }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    // disque : { pct, unit }. Capteur en % : pct = sa valeur. Capteur de taille (Go…) : pct calculé avec le total ou l'espace libre ; sinon NaN.
    _disk() {
      const id = this._c.entity_disk, v = this._num(id), unit = this._unit(id, '%');
      if (!SIZE.test(unit)) return { v, pct: v, unit: '%' };
      // même unité exigée pour le total et l'espace libre
      const same = (k) => { const e = this._e(k); return e && this._unit(e, '') === unit ? this._num(e) : NaN; };
      const free = same('disk_free'), total = isNaN(same('entity_disk_total')) ? v + free : same('entity_disk_total');
      const pct = total > 0 ? (v / total) * 100 : NaN;
      return { v, pct, unit };
    }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }
    // seuil de température saisi dans l'unité d'affichage ; valeur par défaut écrite en °C, convertie (°F)
    _tlim(k, defC) { const v = this._c[k]; return v != null && v !== '' ? Number(v) : window.applianceTemp ? window.applianceTemp(this._hass, this._c).c(defC) : defC; }
    _temp(id) {
      const s = this._st(id), v = this._num(id);
      if (!window.applianceTemp) return { v, unit: '°C' };
      const tt = window.applianceTemp(this._hass, this._c);
      return { v: tt.conv(v, s), unit: tt.unit };
    }
    // temps écoulé depuis le démarrage : capteur horodaté (« Last boot ») ou durée (s, min, h, d)
    _uptimeSec(id) {
      const s = this._st(id); if (!s) return NaN;
      const raw = String(s.state);
      if (/^\d{4}-\d\d-\d\d/.test(raw)) { const t = Date.parse(raw); return isNaN(t) ? NaN : Math.max(0, (Date.now() - t) / 1000); }
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = String(this._unit(id, 's')).toLowerCase();
      return v * (/^d/.test(u) ? 86400 : /^h/.test(u) ? 3600 : /^min/.test(u) ? 60 : 1);
    }
    _dur(sec) {
      if (isNaN(sec)) return '--';
      const d = Math.floor(sec / 86400), h = Math.floor((sec % 86400) / 3600), m = Math.floor((sec % 3600) / 60);
      return d ? `${d} ${this._t('d')} ${h} h` : h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}${MODELS[this._model()].small ? CSS_SMALL : ''}</style><ha-card>
        <div class="head"><div class="title" id="rptitle"></div><div class="badge" id="rpbadge"></div></div>
        ${(() => { const m = this._model(), lbl = this._c.name || MODELS[m].name || this._t('name'); return m === 'ha_green' ? SVG_GREEN(lbl) : m === 'ha_yellow' ? SVG_YELLOW(lbl) : m === 'pi5' ? SVG_PI5(lbl, this._isHa(), this._c.active_cooler === true) : m === 'pi_zero_2w' ? SVG_ZERO2(lbl, this._isHa()) : MODELS[m].small ? SVG_PI3(lbl, this._isHa(), m === 'pi3_plus') : MODELS[m].kb ? SVG_KB(lbl, MODELS[m].kb === 'plus', this._isHa()) : SVG(lbl, this._isHa()); })()}
        <div class="alert" id="rpalert"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div><div class="bar"><b></b></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_cpu));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const t = TILES.find((x) => x[0] === el.dataset.k); this._more(this._e(t[3]));
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._bm = this._drawKey();
    }
    // mise à jour Home Assistant : version installée, dernière version, mise à jour disponible
    _upd(k) {
      const s = this._st(this._e(k)); if (!s || /^(unavailable|unknown)$/i.test(String(s.state))) return null;
      const a = s.attributes || {};
      return { cur: a.installed_version || '', next: a.latest_version || '', on: String(s.state) === 'on' };
    }

    // alimentation : binary_sensor « problème » (on = sous-tension) ou texte
    _underV() {
      const s = this._st(this._c.entity_power_status); if (!s) return null;
      const v = String(s.state).toLowerCase();
      if (/^(unavailable|unknown)$/.test(v)) return null;
      return /^(on|true|problem|undervoltage|under_voltage|low|1)$/.test(v);
    }

    _compute() {
      const c = this._c, s = this._st(c.entity);
      const cpu = this._num(c.entity_cpu), ram = this._num(c.entity_ram), dsk = this._disk().pct, tp = this._temp(c.entity_cpu_temp);
      const raw = s ? String(s.state).toLowerCase() : '';
      let st;
      if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s && /^(off|not_home|offline|down|false|stopped)$/.test(raw)) st = 'off';
      else if (!s && c.entity_cpu && isNaN(cpu)) st = 'unavailable';
      else st = 'running';
      const alerts = [];
      if (st === 'running') {
        if (!isNaN(tp.v) && tp.v >= this._tlim('temp_max', 80)) { st = 'hot'; alerts.push('overheating'); }
        else if (!isNaN(cpu) && cpu >= Number(c.cpu_busy)) st = 'busy';
        else if (!isNaN(cpu) && cpu < 8) st = 'idle';
      }
      const uv = st !== 'off' && st !== 'unavailable' && this._underV() === true;
      if (uv) alerts.push('undervoltage');
      if (c.update_alert !== false && ['entity_update_core', 'entity_update_os', 'entity_update_supervisor'].some((k) => (this._upd(k) || {}).on)) alerts.push('update_available');
      if (st !== 'off' && st !== 'unavailable') {
        if (!isNaN(dsk) && dsk >= Number(c.disk_max)) alerts.push('disk_full');
        if (!isNaN(ram) && ram >= Number(c.ram_max)) alerts.push('ram_full');
      }
      return { st, cpu, ram, dsk, tp, alerts, uv };
    }

    _render() {
      this._resolve(this._hass);
      if (!this._built || this._bm !== this._drawKey()) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, cpu, ram, dsk, tp, alerts, uv } = this._compute();
      const on = st !== 'off' && st !== 'unavailable';
      const clamp = (x) => Math.max(0, Math.min(1, isNaN(x) ? 0 : x));
      const dn = toMbit(this._num(c.entity_net_down), this._unit(c.entity_net_down)), upr = toMbit(this._num(c.entity_net_up), this._unit(c.entity_net_up));
      const lvl = (m) => (isNaN(m) || m <= 0.001 ? 0 : clamp((Math.log10(m) + 3) / 6));
      const nd = lvl(dn), nu = lvl(upr), net = on && (nd > 0 || nu > 0);
      card.style.setProperty('--rp-pwr', MODELS[this._model()].pwr);
      card.className = `${st}${net ? ' on-net' : ''}${uv ? ' uv' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      const set = (k, v) => card.style.setProperty(k, v);
      // chaleur du dessin calculée en °C (40 °C → froid, temp_max → chaud)
      const tt = window.applianceTemp ? window.applianceTemp(this._hass, c) : { toC: (v) => v, c: (v) => v };
      const heat = isNaN(tp.v) ? clamp(cpu / 100) * .6 : clamp((tt.toC(tp.v) - 40) / (tt.toC(this._tlim('temp_max', 80)) - 40));
      set('--cpu', on ? clamp(cpu / 100).toFixed(3) : 0); set('--heat', on ? heat.toFixed(3) : 0);
      set('--act', `${(1.2 - clamp(cpu / 100) * 1.05).toFixed(2)}s`);
      // Pi 5 : vitesse de la turbine du refroidisseur actif
      const fan = on ? this._fan(tt.toC, tp.v, cpu) : 0;
      card.classList.toggle('fan-on', fan > 0); set('--fan', `${(1.9 - fan * 1.5).toFixed(2)}s`);
      // Pi 500+ : couleur des touches (bleu → orange → rouge avec la chaleur) et vitesse de la vague (CPU)
      set('--kc', `hsl(${Math.round(210 - heat * 210)} 95% 58%)`); set('--kw', `${(2.6 - clamp(cpu / 100) * 2).toFixed(2)}s`);
      set('--net-d', nd.toFixed(2)); set('--net-u', nu.toFixed(2));
      set('--sd', `${(2.2 - nd * 1.8).toFixed(2)}s`); set('--su', `${(2.2 - nu * 1.8).toFixed(2)}s`);

      r.getElementById('rptitle').textContent = c.name || MODELS[this._model()].name || this._t('name');
      const badge = r.getElementById('rpbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('rpalert'); al.textContent = alerts.map((a) => this._t(a)).join(' · '); al.classList.toggle('on', alerts.length > 0);

      const fmtNet = (id) => fmtRate(this._num(id), this._unit(id, ''), window.applianceLocale(this._c, this._hass));
      const volume = (id) => { const [v, u] = fmtRate(this._num(id), this._unit(id, ''), window.applianceLocale(this._c, this._hass)); return [v, String(u).replace(/\/s$|ps$/, '')]; };
      const pow = this._underV();
      const rd = this._num(c.entity_ram_free), disk = this._disk();
      const V = {
        cpu: [this._fmt(cpu, 0), '%'], temp: [this._fmt(tp.v, 0), tp.unit], ram: [this._fmt(ram, 0), '%'], disk: isNaN(dsk) ? [this._fmt(disk.v, 1), disk.unit] : [this._fmt(dsk, 0), '%'],
        ram_free: [this._fmt(rd, rd < 10 ? 1 : 0), this._unit(c.entity_ram_free, 'MiB')],
        down: fmtNet(c.entity_net_down), up: fmtNet(c.entity_net_up), data_down: volume(c.entity_data_down), data_up: volume(c.entity_data_up),
        uptime: [this._dur(this._uptimeSec(c.entity_uptime)), ''], power: [pow == null ? '--' : this._t(pow ? 'undervoltage_short' : 'power_ok'), ''],
      };
      const fe = this._st(c.entity_fan), fp = fe && (fe.attributes || {}).percentage, fv = this._num(c.entity_fan);
      V.fan = fp != null ? [this._fmt(fe.state === 'off' ? 0 : Number(fp), 0), '%'] : isNaN(fv) ? [fe && this._hass.formatEntityState ? this._hass.formatEntityState(fe) : fe ? String(fe.state) : '--', ''] : [this._fmt(fv, 0), this._unit(c.entity_fan, '')];
      const U = {};
      for (const [k, e] of [['core', 'entity_update_core'], ['os', 'entity_update_os'], ['supervisor', 'entity_update_supervisor']]) {
        const u = this._upd(e); U[k] = u;
        V[k] = u ? [u.cur || '--', u.on && u.next ? `→ ${u.next}` : ''] : ['--', ''];
      }
      const bars = { cpu: [cpu, Number(c.cpu_busy)], temp: [tp.v, this._tlim('temp_max', 80), tt.c(100)], ram: [ram, Number(c.ram_max)], disk: [dsk, Number(c.disk_max)] };
      const bad = { temp: st === 'hot', ram: alerts.includes('ram_full'), disk: alerts.includes('disk_full'), power: pow === true };
      const colors = { cpu: '#4f8dff', temp: '#e5533d', ram: '#e5533d', disk: '#9aa3aa' };
      TILES.forEach(([k, , opt, ent, bar]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = V[k];
        el.classList.toggle('hide', !this._e(ent) || c[opt] === false);
        el.classList.toggle('bad', !!bad[k]);
        el.classList.toggle('upd', !!(U[k] && U[k].on));
        el.classList.toggle('has-bar', !!bar && !(k === 'disk' && isNaN(dsk)));
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
        if (bar) {
          const [v, , full] = bars[k], b = el.querySelector('.bar b');
          b.style.width = `${isNaN(v) ? 0 : Math.round(clamp(v / (full || 100)) * 100)}%`;
          b.style.setProperty('--bc', colors[k]);
        }
      });
      window.applianceExtraTiles(this, r.querySelector('.tiles'), c.extra_tiles, this._hass, c);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceRaspberryPiCard);

  /* ---- éditeur visuel ---- */
  class ApplianceRaspberryPiCardEditor extends HTMLElement {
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
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      // seuils de température dans l'unité d'affichage (bornes et valeur par défaut données en °C)
      const tc = window.applianceTemp(this._hass, this._c);
      const tnum = (name, min, max, step, def) => ({ name, default: Math.round(tc.c(def)), selector: { number: { ...tc.range(min, max), step, mode: 'box', unit_of_measurement: tc.unit } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: Object.keys(MODELS).map((value) => ({ value, label: T[window.applianceLang(T, this._c, this._hass)][`model_${value}`] ?? T.en[`model_${value}`] ?? value })) } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        ent('entity'), ent('entity_cpu', 'sensor'), ent('entity_cpu_temp', 'sensor'), ent('entity_ram', 'sensor'), ent('entity_ram_free', 'sensor'), ent('entity_disk', 'sensor'), ent('entity_disk_total', 'sensor'),
        ent('entity_net_down', 'sensor'), ent('entity_net_up', 'sensor'), ent('entity_data_down', 'sensor'), ent('entity_data_up', 'sensor'), ent('entity_uptime', 'sensor'),
        ent('entity_power_status'), { name: 'active_cooler', selector: { boolean: {} } }, ent('entity_fan', ['sensor', 'fan', 'number', 'binary_sensor']),
        ent('entity_update_core', 'update'), ent('entity_update_os', 'update'), ent('entity_update_supervisor', 'update'),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('cpu_busy', 10, 100, 1, 70, '%'), tnum('temp_max', 40, 110, 1, 80), num('ram_max', 10, 100, 1, 90, '%'), num('disk_max', 10, 100, 1, 90, '%')] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('compact', false), bool('show_cpu'), bool('show_temp'), bool('show_ram'), bool('show_ram_free'), bool('show_disk'), bool('show_down'), bool('show_up'),
          bool('show_data_down'), bool('show_data_up'), bool('show_uptime'), bool('show_fan'), bool('show_power'), bool('animations'),
          bool('home_assistant', false), bool('show_versions'), bool('update_alert'),
        ] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { const l = window.applianceLang(T, this._c, this._hass); return T[l][`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceRaspberryPiCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Raspberry Pi 4 ou boîtier Home Assistant Green / Yellow dessiné en SVG : LED d\'activité, halo de température, paquets réseau, sous-tension, tuiles CPU / RAM / disque avec barres (System Monitor), versions et mises à jour Home Assistant (Supervisor).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/raspberry-pi.md',
  });
})();
