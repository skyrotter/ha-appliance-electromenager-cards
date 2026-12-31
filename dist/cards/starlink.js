/* Carte « Antenne Starlink » — custom:appliance-starlink-card
 * Antenne Starlink (intégration officielle Home Assistant) : Standard (Gen3 / V4), Mini, Standard Actuated (Gen2 sur mât)
 * ou ronde (Gen1), en photo ou en dessin. Un satellite passe dans le ciel, relié à l'antenne par un faisceau de données
 * animé (vitesse selon les débits) ; quand il disparaît, le suivant prend le relais. États : connectée, obstruée (arbre
 * sur le trajet, faisceau coupé), en chauffe (neige qui fond), en veille, rangée (stow : antenne à plat), hors ligne.
 * L'inclinaison du dessin suit l'élévation de l'antenne. Courbe du ping et du débit descendant sur 24 h (historique),
 * boutons « ranger » et « redémarrer » avec confirmation, tuiles débits, ping, pertes, signal, puissance, énergie,
 * données échangées, temps depuis le redémarrage et orientation. Toutes les entités sont facultatives.
 */
(() => {
  const TAG = 'appliance-starlink-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Starlink","connected":"Connected","obstructed":"Obstructed","heating":"Heating","sleeping":"Sleeping","stowed":"Stowed","offline":"Offline","no_data":"No data","trend":"Last {n} h","d":"d","download":"Download","upload":"Upload","ping":"Ping","ping_drop":"Drop","signal":"Signal","power":"Power","energy":"Energy","downloaded":"Downloaded","uploaded":"Uploaded","uptime":"Uptime","orientation":"Orientation","stow":"Stow","unstow":"Unstow","restart":"Restart","confirm_stow":"Stow the dish (it lays flat and goes offline)?","confirm_unstow":"Unstow the dish?","confirm_restart":"Restart Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, on mast)","model_round":"Round (Gen1)","style_drawing":"Drawing","style_photo":"Photo","f_model":"Dish model","f_style":"Illustration","f_entity_connected":"Connected (connectivity)","f_entity_obstructed":"Obstructed","f_entity_heating":"Heating","f_entity_sleep":"Sleeping (sleep schedule)","f_entity_stowed":"Stowed (switch)","f_entity_restart":"Restart (button)","f_entity_download_speed":"Download throughput","f_entity_upload_speed":"Upload throughput","f_entity_ping":"Ping","f_entity_ping_drop":"Ping drop rate","f_entity_signal":"Signal quality","f_entity_power":"Power","f_entity_energy":"Energy","f_entity_downloaded":"Data downloaded","f_entity_uploaded":"Data uploaded","f_entity_last_boot":"Last restart (or uptime)","f_entity_azimuth":"Azimuth","f_entity_elevation":"Elevation (tilts the drawing)","f_trend_hours":"History (hours)","f_tilt":"Tilt of the drawing (without elevation)","f_show_status":"Show the status","f_show_trend":"Show the ping / throughput chart","f_show_controls":"Show the stow and restart buttons","f_compact":"Compact","f_animations":"Animations","f_show_download":"Download tile","f_show_upload":"Upload tile","f_show_ping":"Ping tile","f_show_ping_drop":"Ping drop tile","f_show_signal":"Signal tile","f_show_power":"Power tile","f_show_energy":"Energy tile","f_show_downloaded":"Downloaded tile","f_show_uploaded":"Uploaded tile","f_show_uptime":"Since restart tile","f_show_orientation":"Orientation tile"},"cs":{"name":"Starlink","connected":"Připojeno","obstructed":"Zakryto","heating":"Ohřívá","sleeping":"Spí","stowed":"Složeno","offline":"Offline","no_data":"Žádná data","trend":"Posledních {n} h","d":"d","download":"Stahování","upload":"Odesílání","ping":"Ping","ping_drop":"Ztráta","signal":"Signál","power":"Výkon","energy":"Energie","downloaded":"Staženo","uploaded":"Odesláno","uptime":"Doba provozu","orientation":"Orientace","stow":"Složit","unstow":"Rozložit","restart":"Restartovat","confirm_stow":"Složit anténu (položí se naplocho a přejde offline)?","confirm_unstow":"Rozložit anténu?","confirm_restart":"Restartovat Starlink?","model_standard":"Standardní (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standardní s pohonem (Gen2, na stožáru)","model_round":"Kulatá (Gen1)","style_drawing":"Kresba","style_photo":"Fotografie","f_model":"Model antény","f_style":"Ilustrace","f_entity_connected":"Připojeno (konektivita)","f_entity_obstructed":"Zakryto","f_entity_heating":"Ohřívá","f_entity_sleep":"Spí (plán spánku)","f_entity_stowed":"Složeno (switch)","f_entity_restart":"Restart (button)","f_entity_download_speed":"Propustnost stahování","f_entity_upload_speed":"Propustnost odesílání","f_entity_ping":"Ping","f_entity_ping_drop":"Míra ztráty pingu","f_entity_signal":"Kvalita signálu","f_entity_power":"Výkon","f_entity_energy":"Energie","f_entity_downloaded":"Stažená data","f_entity_uploaded":"Odeslaná data","f_entity_last_boot":"Poslední restart (nebo doba provozu)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevace (naklání kresbu)","f_trend_hours":"Historie (hodiny)","f_tilt":"Náklon kresby (bez elevace)","f_show_status":"Zobrazit stav","f_show_trend":"Zobrazit graf pingu / propustnosti","f_show_controls":"Zobrazit tlačítka složení a restartu","f_compact":"Kompaktní","f_animations":"Animace","f_show_download":"Dlaždice stahování","f_show_upload":"Dlaždice odesílání","f_show_ping":"Dlaždice pingu","f_show_ping_drop":"Dlaždice ztráty pingu","f_show_signal":"Dlaždice signálu","f_show_power":"Dlaždice výkonu","f_show_energy":"Dlaždice energie","f_show_downloaded":"Dlaždice stažených dat","f_show_uploaded":"Dlaždice odeslaných dat","f_show_uptime":"Dlaždice od restartu","f_show_orientation":"Dlaždice orientace"},"da":{"name":"Starlink","connected":"Forbundet","obstructed":"Blokeret","heating":"Opvarmer","sleeping":"Sover","stowed":"Sat i hvile","offline":"Offline","no_data":"Ingen data","trend":"Seneste {n} t","d":"d","download":"Download","upload":"Upload","ping":"Ping","ping_drop":"Tab","signal":"Signal","power":"Effekt","energy":"Energi","downloaded":"Downloadet","uploaded":"Uploadet","uptime":"Oppetid","orientation":"Retning","stow":"Sæt i hvile","unstow":"Aktivér","restart":"Genstart","confirm_stow":"Sætte parabolen i hvile (den lægger sig fladt og går offline)?","confirm_unstow":"Aktivere parabolen?","confirm_restart":"Genstarte Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, på mast)","model_round":"Rund (Gen1)","style_drawing":"Tegning","style_photo":"Foto","f_model":"Parabolmodel","f_style":"Illustration","f_entity_connected":"Forbundet (connectivity)","f_entity_obstructed":"Blokeret","f_entity_heating":"Opvarmning","f_entity_sleep":"Sover (dvaleplan)","f_entity_stowed":"Sat i hvile (switch)","f_entity_restart":"Genstart (button)","f_entity_download_speed":"Downloadhastighed","f_entity_upload_speed":"Uploadhastighed","f_entity_ping":"Ping","f_entity_ping_drop":"Pakketab ved ping","f_entity_signal":"Signalkvalitet","f_entity_power":"Effekt","f_entity_energy":"Energi","f_entity_downloaded":"Downloadede data","f_entity_uploaded":"Uploadede data","f_entity_last_boot":"Seneste genstart (eller oppetid)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevation (vipper tegningen)","f_trend_hours":"Historik (timer)","f_tilt":"Tegningens hældning (uden elevation)","f_show_status":"Vis status","f_show_trend":"Vis diagram for ping / hastighed","f_show_controls":"Vis knapperne til hvile og genstart","f_compact":"Kompakt","f_animations":"Animationer","f_show_download":"Felt for download","f_show_upload":"Felt for upload","f_show_ping":"Felt for ping","f_show_ping_drop":"Felt for pingtab","f_show_signal":"Felt for signal","f_show_power":"Felt for effekt","f_show_energy":"Felt for energi","f_show_downloaded":"Felt for downloadet","f_show_uploaded":"Felt for uploadet","f_show_uptime":"Felt for siden genstart","f_show_orientation":"Felt for retning"},"de":{"name":"Starlink","connected":"Verbunden","obstructed":"Blockiert","heating":"Heizt","sleeping":"Schlafmodus","stowed":"Verstaut","offline":"Offline","no_data":"Keine Daten","trend":"Letzte {n} Std.","d":"T","download":"Download","upload":"Upload","ping":"Ping","ping_drop":"Verlust","signal":"Signal","power":"Leistung","energy":"Energie","downloaded":"Heruntergeladen","uploaded":"Hochgeladen","uptime":"Laufzeit","orientation":"Ausrichtung","stow":"Verstauen","unstow":"Ausfahren","restart":"Neustart","confirm_stow":"Antenne verstauen (sie legt sich flach und geht offline)?","confirm_unstow":"Antenne ausfahren?","confirm_restart":"Starlink neu starten?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, auf Mast)","model_round":"Rund (Gen1)","style_drawing":"Zeichnung","style_photo":"Foto","f_model":"Antennenmodell","f_style":"Illustration","f_entity_connected":"Verbunden (Konnektivität)","f_entity_obstructed":"Blockiert","f_entity_heating":"Heizt","f_entity_sleep":"Schlafmodus (Zeitplan)","f_entity_stowed":"Verstaut (Schalter)","f_entity_restart":"Neustart (Taste)","f_entity_download_speed":"Download-Durchsatz","f_entity_upload_speed":"Upload-Durchsatz","f_entity_ping":"Ping","f_entity_ping_drop":"Ping-Verlustrate","f_entity_signal":"Signalqualität","f_entity_power":"Leistung","f_entity_energy":"Energie","f_entity_downloaded":"Heruntergeladene Daten","f_entity_uploaded":"Hochgeladene Daten","f_entity_last_boot":"Letzter Neustart (oder Laufzeit)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevation (neigt die Zeichnung)","f_trend_hours":"Verlauf (Stunden)","f_tilt":"Neigung der Zeichnung (ohne Elevation)","f_show_status":"Status anzeigen","f_show_trend":"Ping-/Durchsatzkurve anzeigen","f_show_controls":"Tasten Verstauen und Neustart anzeigen","f_compact":"Kompakt","f_animations":"Animationen","f_show_download":"Kachel Download","f_show_upload":"Kachel Upload","f_show_ping":"Kachel Ping","f_show_ping_drop":"Kachel Ping-Verlust","f_show_signal":"Kachel Signal","f_show_power":"Kachel Leistung","f_show_energy":"Kachel Energie","f_show_downloaded":"Kachel heruntergeladen","f_show_uploaded":"Kachel hochgeladen","f_show_uptime":"Kachel seit Neustart","f_show_orientation":"Kachel Ausrichtung"},"es":{"name":"Starlink","connected":"Conectada","obstructed":"Obstruida","heating":"Calentando","sleeping":"En reposo","stowed":"Guardada","offline":"Sin conexión","no_data":"Sin datos","trend":"Últimas {n} h","d":"d","download":"Descarga","upload":"Subida","ping":"Ping","ping_drop":"Pérdidas","signal":"Señal","power":"Potencia","energy":"Energía","downloaded":"Descargado","uploaded":"Subido","uptime":"Encendida","orientation":"Orientación","stow":"Guardar","unstow":"Desplegar","restart":"Reiniciar","confirm_stow":"¿Guardar la antena (se pone plana y se desconecta)?","confirm_unstow":"¿Desplegar la antena?","confirm_restart":"¿Reiniciar Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, en mástil)","model_round":"Redonda (Gen1)","style_drawing":"Dibujo","style_photo":"Foto","f_model":"Modelo de antena","f_style":"Ilustración","f_entity_connected":"Conectada (conectividad)","f_entity_obstructed":"Obstruida","f_entity_heating":"Calentando","f_entity_sleep":"En reposo (horario)","f_entity_stowed":"Guardada (interruptor)","f_entity_restart":"Reiniciar (botón)","f_entity_download_speed":"Velocidad de descarga","f_entity_upload_speed":"Velocidad de subida","f_entity_ping":"Ping","f_entity_ping_drop":"Tasa de pings perdidos","f_entity_signal":"Calidad de la señal","f_entity_power":"Potencia","f_entity_energy":"Energía","f_entity_downloaded":"Datos descargados","f_entity_uploaded":"Datos subidos","f_entity_last_boot":"Último reinicio (o tiempo activo)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevación (inclina el dibujo)","f_trend_hours":"Historial (horas)","f_tilt":"Inclinación del dibujo (sin elevación)","f_show_status":"Mostrar el estado","f_show_trend":"Mostrar la curva ping / velocidad","f_show_controls":"Mostrar los botones guardar y reiniciar","f_compact":"Compacto","f_animations":"Animaciones","f_show_download":"Mosaico descarga","f_show_upload":"Mosaico subida","f_show_ping":"Mosaico ping","f_show_ping_drop":"Mosaico pings perdidos","f_show_signal":"Mosaico señal","f_show_power":"Mosaico potencia","f_show_energy":"Mosaico energía","f_show_downloaded":"Mosaico descargado","f_show_uploaded":"Mosaico subido","f_show_uptime":"Mosaico desde el reinicio","f_show_orientation":"Mosaico orientación"},"fr":{"name":"Starlink","connected":"Connectée","obstructed":"Obstruée","heating":"En chauffe","sleeping":"En veille","stowed":"Rangée","offline":"Hors ligne","no_data":"Aucune donnée","trend":"{n} dernières heures","d":"j","download":"Descendant","upload":"Montant","ping":"Ping","ping_drop":"Pertes","signal":"Signal","power":"Puissance","energy":"Énergie","downloaded":"Téléchargé","uploaded":"Envoyé","uptime":"Allumée","orientation":"Orientation","stow":"Ranger","unstow":"Déployer","restart":"Redémarrer","confirm_stow":"Ranger l'antenne (elle se met à plat et se déconnecte) ?","confirm_unstow":"Déployer l'antenne ?","confirm_restart":"Redémarrer Starlink ?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, sur mât)","model_round":"Ronde (Gen1)","style_drawing":"Dessin","style_photo":"Photo","f_model":"Modèle d'antenne","f_style":"Illustration","f_entity_connected":"Connectée (connectivité)","f_entity_obstructed":"Obstruée","f_entity_heating":"En chauffe","f_entity_sleep":"En veille (planning de veille)","f_entity_stowed":"Rangée (interrupteur stow)","f_entity_restart":"Redémarrer (bouton)","f_entity_download_speed":"Débit descendant","f_entity_upload_speed":"Débit montant","f_entity_ping":"Ping","f_entity_ping_drop":"Taux de pings perdus","f_entity_signal":"Qualité du signal","f_entity_power":"Puissance","f_entity_energy":"Énergie","f_entity_downloaded":"Données téléchargées","f_entity_uploaded":"Données envoyées","f_entity_last_boot":"Dernier redémarrage (ou durée de fonctionnement)","f_entity_azimuth":"Azimut","f_entity_elevation":"Élévation (incline le dessin)","f_trend_hours":"Historique (heures)","f_tilt":"Inclinaison du dessin (sans élévation)","f_show_status":"Afficher l'état","f_show_trend":"Afficher la courbe ping / débit","f_show_controls":"Afficher les boutons ranger et redémarrer","f_compact":"Compact","f_animations":"Animations","f_show_download":"Tuile débit descendant","f_show_upload":"Tuile débit montant","f_show_ping":"Tuile ping","f_show_ping_drop":"Tuile pings perdus","f_show_signal":"Tuile signal","f_show_power":"Tuile puissance","f_show_energy":"Tuile énergie","f_show_downloaded":"Tuile téléchargé","f_show_uploaded":"Tuile envoyé","f_show_uptime":"Tuile depuis le redémarrage","f_show_orientation":"Tuile orientation"},"hu":{"name":"Starlink","connected":"Csatlakoztatva","obstructed":"Akadályozva","heating":"Fűtés","sleeping":"Alvó mód","stowed":"Behajtva","offline":"Offline","no_data":"Nincs adat","trend":"Utolsó {n} óra","d":"n","download":"Letöltés","upload":"Feltöltés","ping":"Ping","ping_drop":"Kiesés","signal":"Jel","power":"Teljesítmény","energy":"Energia","downloaded":"Letöltve","uploaded":"Feltöltve","uptime":"Üzemidő","orientation":"Tájolás","stow":"Behajtás","unstow":"Kihajtás","restart":"Újraindítás","confirm_stow":"Behajtod a tányért (lapos helyzetbe áll és offline lesz)?","confirm_unstow":"Kihajtod a tányért?","confirm_restart":"Újraindítod a Starlinket?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, póznán)","model_round":"Kerek (Gen1)","style_drawing":"Rajz","style_photo":"Fotó","f_model":"Tányér típusa","f_style":"Illusztráció","f_entity_connected":"Csatlakoztatva (kapcsolat)","f_entity_obstructed":"Akadályozva","f_entity_heating":"Fűtés","f_entity_sleep":"Alvó mód (alvási ütemezés)","f_entity_stowed":"Behajtva (switch)","f_entity_restart":"Újraindítás (button)","f_entity_download_speed":"Letöltési átviteli sebesség","f_entity_upload_speed":"Feltöltési átviteli sebesség","f_entity_ping":"Ping","f_entity_ping_drop":"Ping kiesési aránya","f_entity_signal":"Jelminőség","f_entity_power":"Teljesítmény","f_entity_energy":"Energia","f_entity_downloaded":"Letöltött adat","f_entity_uploaded":"Feltöltött adat","f_entity_last_boot":"Utolsó újraindítás (vagy üzemidő)","f_entity_azimuth":"Azimut","f_entity_elevation":"Magassági szög (megdönti a rajzot)","f_trend_hours":"Előzmények (óra)","f_tilt":"A rajz dőlése (magassági szög nélkül)","f_show_status":"Állapot megjelenítése","f_show_trend":"Ping / átviteli sebesség diagram megjelenítése","f_show_controls":"Behajtás és újraindítás gombok megjelenítése","f_compact":"Kompakt","f_animations":"Animációk","f_show_download":"Letöltés csempe","f_show_upload":"Feltöltés csempe","f_show_ping":"Ping csempe","f_show_ping_drop":"Ping kiesés csempe","f_show_signal":"Jel csempe","f_show_power":"Teljesítmény csempe","f_show_energy":"Energia csempe","f_show_downloaded":"Letöltve csempe","f_show_uploaded":"Feltöltve csempe","f_show_uptime":"Újraindítás óta csempe","f_show_orientation":"Tájolás csempe"},"it":{"name":"Starlink","connected":"Connessa","obstructed":"Ostruita","heating":"Riscaldamento","sleeping":"In sospensione","stowed":"Riposta","offline":"Offline","no_data":"Nessun dato","trend":"Ultime {n} h","d":"g","download":"Download","upload":"Upload","ping":"Ping","ping_drop":"Perdita","signal":"Segnale","power":"Potenza","energy":"Energia","downloaded":"Scaricati","uploaded":"Caricati","uptime":"Tempo di attività","orientation":"Orientamento","stow":"Riponi","unstow":"Dispiega","restart":"Riavvia","confirm_stow":"Riporre la parabola (si appiattisce e va offline)?","confirm_unstow":"Dispiegare la parabola?","confirm_restart":"Riavviare Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard motorizzata (Gen2, su palo)","model_round":"Rotonda (Gen1)","style_drawing":"Disegno","style_photo":"Foto","f_model":"Modello di parabola","f_style":"Illustrazione","f_entity_connected":"Connessa (connettività)","f_entity_obstructed":"Ostruita","f_entity_heating":"Riscaldamento","f_entity_sleep":"In sospensione (programma di sospensione)","f_entity_stowed":"Riposta (switch)","f_entity_restart":"Riavvio (button)","f_entity_download_speed":"Velocità di download","f_entity_upload_speed":"Velocità di upload","f_entity_ping":"Ping","f_entity_ping_drop":"Tasso di perdita ping","f_entity_signal":"Qualità del segnale","f_entity_power":"Potenza","f_entity_energy":"Energia","f_entity_downloaded":"Dati scaricati","f_entity_uploaded":"Dati caricati","f_entity_last_boot":"Ultimo riavvio (o tempo di attività)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevazione (inclina il disegno)","f_trend_hours":"Storico (ore)","f_tilt":"Inclinazione del disegno (senza elevazione)","f_show_status":"Mostra lo stato","f_show_trend":"Mostra il grafico ping / velocità","f_show_controls":"Mostra i pulsanti riponi e riavvia","f_compact":"Compatta","f_animations":"Animazioni","f_show_download":"Riquadro download","f_show_upload":"Riquadro upload","f_show_ping":"Riquadro ping","f_show_ping_drop":"Riquadro perdita ping","f_show_signal":"Riquadro segnale","f_show_power":"Riquadro potenza","f_show_energy":"Riquadro energia","f_show_downloaded":"Riquadro scaricati","f_show_uploaded":"Riquadro caricati","f_show_uptime":"Riquadro dal riavvio","f_show_orientation":"Riquadro orientamento"},"nb":{"name":"Starlink","connected":"Tilkoblet","obstructed":"Hindret","heating":"Varmer opp","sleeping":"Sover","stowed":"Sammenfoldet","offline":"Offline","no_data":"Ingen data","trend":"Siste {n} t","d":"d","download":"Nedlasting","upload":"Opplasting","ping":"Ping","ping_drop":"Tap","signal":"Signal","power":"Effekt","energy":"Energi","downloaded":"Lastet ned","uploaded":"Lastet opp","uptime":"Oppetid","orientation":"Retning","stow":"Fold sammen","unstow":"Fold ut","restart":"Start på nytt","confirm_stow":"Folde sammen parabolen (den legges flatt og går offline)?","confirm_unstow":"Folde ut parabolen?","confirm_restart":"Starte Starlink på nytt?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, på mast)","model_round":"Rund (Gen1)","style_drawing":"Tegning","style_photo":"Foto","f_model":"Parabolmodell","f_style":"Illustrasjon","f_entity_connected":"Tilkoblet (tilkobling)","f_entity_obstructed":"Hindret","f_entity_heating":"Oppvarming","f_entity_sleep":"Sover (søvnplan)","f_entity_stowed":"Sammenfoldet (switch)","f_entity_restart":"Omstart (button)","f_entity_download_speed":"Nedlastingskapasitet","f_entity_upload_speed":"Opplastingskapasitet","f_entity_ping":"Ping","f_entity_ping_drop":"Pingtap","f_entity_signal":"Signalkvalitet","f_entity_power":"Effekt","f_entity_energy":"Energi","f_entity_downloaded":"Data lastet ned","f_entity_uploaded":"Data lastet opp","f_entity_last_boot":"Siste omstart (eller oppetid)","f_entity_azimuth":"Asimut","f_entity_elevation":"Elevasjon (heller tegningen)","f_trend_hours":"Historikk (timer)","f_tilt":"Helning på tegningen (uten elevasjon)","f_show_status":"Vis status","f_show_trend":"Vis ping- / kapasitetsdiagrammet","f_show_controls":"Vis knappene for sammenfolding og omstart","f_compact":"Kompakt","f_animations":"Animasjoner","f_show_download":"Nedlastingsrute","f_show_upload":"Opplastingsrute","f_show_ping":"Pingrute","f_show_ping_drop":"Rute for pingtap","f_show_signal":"Signalrute","f_show_power":"Effektrute","f_show_energy":"Energirute","f_show_downloaded":"Rute for lastet ned","f_show_uploaded":"Rute for lastet opp","f_show_uptime":"Rute for siden omstart","f_show_orientation":"Retningsrute"},"nl":{"name":"Starlink","connected":"Verbonden","obstructed":"Geblokkeerd","heating":"Verwarmt","sleeping":"Slaapt","stowed":"Opgeborgen","offline":"Offline","no_data":"Geen gegevens","trend":"Laatste {n} u","d":"d","download":"Download","upload":"Upload","ping":"Ping","ping_drop":"Verlies","signal":"Signaal","power":"Vermogen","energy":"Energie","downloaded":"Gedownload","uploaded":"Geüpload","uptime":"Uptime","orientation":"Oriëntatie","stow":"Opbergen","unstow":"Uitklappen","restart":"Herstarten","confirm_stow":"De schotel opbergen (hij ligt dan plat en gaat offline)?","confirm_unstow":"De schotel uitklappen?","confirm_restart":"Starlink herstarten?","model_standard":"Standaard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standaard Actuated (Gen2, op mast)","model_round":"Rond (Gen1)","style_drawing":"Tekening","style_photo":"Foto","f_model":"Schotelmodel","f_style":"Illustratie","f_entity_connected":"Verbonden (connectiviteit)","f_entity_obstructed":"Geblokkeerd","f_entity_heating":"Verwarming","f_entity_sleep":"Slaapt (slaapschema)","f_entity_stowed":"Opgeborgen (switch)","f_entity_restart":"Herstarten (button)","f_entity_download_speed":"Downloaddoorvoer","f_entity_upload_speed":"Uploaddoorvoer","f_entity_ping":"Ping","f_entity_ping_drop":"Pingverliespercentage","f_entity_signal":"Signaalkwaliteit","f_entity_power":"Vermogen","f_entity_energy":"Energie","f_entity_downloaded":"Gedownloade data","f_entity_uploaded":"Geüploade data","f_entity_last_boot":"Laatste herstart (of uptime)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevatie (kantelt de tekening)","f_trend_hours":"Geschiedenis (uren)","f_tilt":"Kanteling van de tekening (zonder elevatie)","f_show_status":"Status tonen","f_show_trend":"Ping- / doorvoergrafiek tonen","f_show_controls":"Knoppen opbergen en herstarten tonen","f_compact":"Compact","f_animations":"Animaties","f_show_download":"Downloadtegel","f_show_upload":"Uploadtegel","f_show_ping":"Pingtegel","f_show_ping_drop":"Tegel pingverlies","f_show_signal":"Signaaltegel","f_show_power":"Vermogenstegel","f_show_energy":"Energietegel","f_show_downloaded":"Tegel gedownload","f_show_uploaded":"Tegel geüpload","f_show_uptime":"Tegel sinds herstart","f_show_orientation":"Oriëntatietegel"},"pl":{"name":"Starlink","connected":"Połączony","obstructed":"Zasłonięty","heating":"Ogrzewanie","sleeping":"Uśpiony","stowed":"Złożony","offline":"Offline","no_data":"Brak danych","trend":"Ostatnie {n} h","d":"d","download":"Pobieranie","upload":"Wysyłanie","ping":"Ping","ping_drop":"Utrata","signal":"Sygnał","power":"Moc","energy":"Energia","downloaded":"Pobrano","uploaded":"Wysłano","uptime":"Czas pracy","orientation":"Orientacja","stow":"Złóż","unstow":"Rozłóż","restart":"Restart","confirm_stow":"Złożyć antenę (położy się płasko i przejdzie w tryb offline)?","confirm_unstow":"Rozłożyć antenę?","confirm_restart":"Zrestartować Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, na maszcie)","model_round":"Okrągła (Gen1)","style_drawing":"Rysunek","style_photo":"Zdjęcie","f_model":"Model anteny","f_style":"Ilustracja","f_entity_connected":"Połączony (łączność)","f_entity_obstructed":"Zasłonięty","f_entity_heating":"Ogrzewanie","f_entity_sleep":"Uśpiony (harmonogram uśpienia)","f_entity_stowed":"Złożony (przełącznik)","f_entity_restart":"Restart (przycisk)","f_entity_download_speed":"Przepustowość pobierania","f_entity_upload_speed":"Przepustowość wysyłania","f_entity_ping":"Ping","f_entity_ping_drop":"Współczynnik utraty pingu","f_entity_signal":"Jakość sygnału","f_entity_power":"Moc","f_entity_energy":"Energia","f_entity_downloaded":"Dane pobrane","f_entity_uploaded":"Dane wysłane","f_entity_last_boot":"Ostatni restart (lub czas pracy)","f_entity_azimuth":"Azymut","f_entity_elevation":"Elewacja (przechyla rysunek)","f_trend_hours":"Historia (godziny)","f_tilt":"Nachylenie rysunku (bez elewacji)","f_show_status":"Pokaż stan","f_show_trend":"Pokaż wykres pingu / przepustowości","f_show_controls":"Pokaż przyciski składania i restartu","f_compact":"Kompaktowy","f_animations":"Animacje","f_show_download":"Kafelek pobierania","f_show_upload":"Kafelek wysyłania","f_show_ping":"Kafelek pingu","f_show_ping_drop":"Kafelek utraty pingu","f_show_signal":"Kafelek sygnału","f_show_power":"Kafelek mocy","f_show_energy":"Kafelek energii","f_show_downloaded":"Kafelek pobranych danych","f_show_uploaded":"Kafelek wysłanych danych","f_show_uptime":"Kafelek czasu od restartu","f_show_orientation":"Kafelek orientacji"},"pt-BR":{"name":"Starlink","connected":"Conectada","obstructed":"Obstruída","heating":"Aquecendo","sleeping":"Em repouso","stowed":"Recolhida","offline":"Offline","no_data":"Sem dados","trend":"Últimas {n} h","d":"d","download":"Download","upload":"Upload","ping":"Ping","ping_drop":"Perdas","signal":"Sinal","power":"Potência","energy":"Energia","downloaded":"Transferido","uploaded":"Enviado","uptime":"Tempo ativo","orientation":"Orientação","stow":"Recolher","unstow":"Abrir","restart":"Reiniciar","confirm_stow":"Recolher a antena (fica plana e se desconecta)?","confirm_unstow":"Abrir a antena?","confirm_restart":"Reiniciar a Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, em mastro)","model_round":"Redonda (Gen1)","style_drawing":"Desenho","style_photo":"Foto","f_model":"Modelo de antena","f_style":"Ilustração","f_entity_connected":"Conectada (conectividade)","f_entity_obstructed":"Obstruída","f_entity_heating":"Aquecendo","f_entity_sleep":"Em repouso (horário)","f_entity_stowed":"Recolhida (interruptor)","f_entity_restart":"Reiniciar (botão)","f_entity_download_speed":"Velocidade de download","f_entity_upload_speed":"Velocidade de upload","f_entity_ping":"Ping","f_entity_ping_drop":"Taxa de pings perdidos","f_entity_signal":"Qualidade do sinal","f_entity_power":"Potência","f_entity_energy":"Energia","f_entity_downloaded":"Dados transferidos","f_entity_uploaded":"Dados enviados","f_entity_last_boot":"Último reinício (ou tempo ativo)","f_entity_azimuth":"Azimute","f_entity_elevation":"Elevação (inclina o desenho)","f_trend_hours":"Histórico (horas)","f_tilt":"Inclinação do desenho (sem elevação)","f_show_status":"Mostrar o estado","f_show_trend":"Mostrar a curva ping / velocidade","f_show_controls":"Mostrar os botões recolher e reiniciar","f_compact":"Compacto","f_animations":"Animações","f_show_download":"Mosaico download","f_show_upload":"Mosaico upload","f_show_ping":"Mosaico ping","f_show_ping_drop":"Mosaico pings perdidos","f_show_signal":"Mosaico sinal","f_show_power":"Mosaico potência","f_show_energy":"Mosaico energia","f_show_downloaded":"Mosaico transferido","f_show_uploaded":"Mosaico enviado","f_show_uptime":"Mosaico desde o reinício","f_show_orientation":"Mosaico orientação"},"pt-PT":{"name":"Starlink","connected":"Ligada","obstructed":"Obstruída","heating":"A aquecer","sleeping":"Em repouso","stowed":"Recolhida","offline":"Offline","no_data":"Sem dados","trend":"Últimas {n} h","d":"d","download":"Download","upload":"Upload","ping":"Ping","ping_drop":"Perdas","signal":"Sinal","power":"Potência","energy":"Energia","downloaded":"Transferido","uploaded":"Enviado","uptime":"Tempo ativo","orientation":"Orientação","stow":"Recolher","unstow":"Abrir","restart":"Reiniciar","confirm_stow":"Recolher a antena (fica plana e desliga-se)?","confirm_unstow":"Abrir a antena?","confirm_restart":"Reiniciar a Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, em mastro)","model_round":"Redonda (Gen1)","style_drawing":"Desenho","style_photo":"Foto","f_model":"Modelo de antena","f_style":"Ilustração","f_entity_connected":"Ligada (conectividade)","f_entity_obstructed":"Obstruída","f_entity_heating":"A aquecer","f_entity_sleep":"Em repouso (horário)","f_entity_stowed":"Recolhida (interruptor)","f_entity_restart":"Reiniciar (botão)","f_entity_download_speed":"Débito de download","f_entity_upload_speed":"Débito de upload","f_entity_ping":"Ping","f_entity_ping_drop":"Taxa de pings perdidos","f_entity_signal":"Qualidade do sinal","f_entity_power":"Potência","f_entity_energy":"Energia","f_entity_downloaded":"Dados transferidos","f_entity_uploaded":"Dados enviados","f_entity_last_boot":"Último reinício (ou tempo ativo)","f_entity_azimuth":"Azimute","f_entity_elevation":"Elevação (inclina o desenho)","f_trend_hours":"Histórico (horas)","f_tilt":"Inclinação do desenho (sem elevação)","f_show_status":"Mostrar o estado","f_show_trend":"Mostrar a curva ping / débito","f_show_controls":"Mostrar os botões recolher e reiniciar","f_compact":"Compacto","f_animations":"Animações","f_show_download":"Mosaico download","f_show_upload":"Mosaico upload","f_show_ping":"Mosaico ping","f_show_ping_drop":"Mosaico pings perdidos","f_show_signal":"Mosaico sinal","f_show_power":"Mosaico potência","f_show_energy":"Mosaico energia","f_show_downloaded":"Mosaico transferido","f_show_uploaded":"Mosaico enviado","f_show_uptime":"Mosaico desde o reinício","f_show_orientation":"Mosaico orientação"},"ro":{"name":"Starlink","connected":"Conectat","obstructed":"Obstrucționat","heating":"Încălzire","sleeping":"În repaus","stowed":"Strâns","offline":"Deconectat","no_data":"Fără date","trend":"Ultimele {n} h","d":"z","download":"Descărcare","upload":"Încărcare","ping":"Ping","ping_drop":"Pierderi","signal":"Semnal","power":"Putere","energy":"Energie","downloaded":"Descărcat","uploaded":"Încărcat","uptime":"Timp de funcționare","orientation":"Orientare","stow":"Strânge","unstow":"Desfă","restart":"Repornește","confirm_stow":"Strângi antena (se așază plat și se deconectează)?","confirm_unstow":"Desfaci antena?","confirm_restart":"Repornești Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, pe catarg)","model_round":"Rotundă (Gen1)","style_drawing":"Desen","style_photo":"Fotografie","f_model":"Model de antenă","f_style":"Ilustrație","f_entity_connected":"Conectat (conectivitate)","f_entity_obstructed":"Obstrucționat","f_entity_heating":"Încălzire","f_entity_sleep":"În repaus (program de repaus)","f_entity_stowed":"Strâns (switch)","f_entity_restart":"Repornire (button)","f_entity_download_speed":"Debit de descărcare","f_entity_upload_speed":"Debit de încărcare","f_entity_ping":"Ping","f_entity_ping_drop":"Rata de pierdere ping","f_entity_signal":"Calitatea semnalului","f_entity_power":"Putere","f_entity_energy":"Energie","f_entity_downloaded":"Date descărcate","f_entity_uploaded":"Date încărcate","f_entity_last_boot":"Ultima repornire (sau timp de funcționare)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevație (înclină desenul)","f_trend_hours":"Istoric (ore)","f_tilt":"Înclinarea desenului (fără elevație)","f_show_status":"Afișează starea","f_show_trend":"Afișează graficul ping / debit","f_show_controls":"Afișează butoanele de strângere și repornire","f_compact":"Compact","f_animations":"Animații","f_show_download":"Placa descărcare","f_show_upload":"Placa încărcare","f_show_ping":"Placa ping","f_show_ping_drop":"Placa pierderi ping","f_show_signal":"Placa semnal","f_show_power":"Placa putere","f_show_energy":"Placa energie","f_show_downloaded":"Placa descărcat","f_show_uploaded":"Placa încărcat","f_show_uptime":"Placa de la repornire","f_show_orientation":"Placa orientare"},"ru":{"name":"Starlink","connected":"Подключено","obstructed":"Есть помехи","heating":"Обогрев","sleeping":"Спящий режим","stowed":"Сложена","offline":"Не в сети","no_data":"Нет данных","trend":"Последние {n} ч","d":"д","download":"Загрузка","upload":"Отдача","ping":"Пинг","ping_drop":"Потери","signal":"Сигнал","power":"Мощность","energy":"Энергия","downloaded":"Загружено","uploaded":"Отправлено","uptime":"Время работы","orientation":"Ориентация","stow":"Сложить","unstow":"Развернуть","restart":"Перезапуск","confirm_stow":"Сложить тарелку (она ляжет горизонтально и отключится от сети)?","confirm_unstow":"Развернуть тарелку?","confirm_restart":"Перезапустить Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, на мачте)","model_round":"Round (Gen1)","style_drawing":"Рисунок","style_photo":"Фото","f_model":"Модель тарелки","f_style":"Иллюстрация","f_entity_connected":"Подключение (connectivity)","f_entity_obstructed":"Помехи","f_entity_heating":"Обогрев","f_entity_sleep":"Спящий режим (расписание сна)","f_entity_stowed":"Сложена (switch)","f_entity_restart":"Перезапуск (button)","f_entity_download_speed":"Скорость загрузки","f_entity_upload_speed":"Скорость отдачи","f_entity_ping":"Пинг","f_entity_ping_drop":"Доля потерянных пингов","f_entity_signal":"Качество сигнала","f_entity_power":"Мощность","f_entity_energy":"Энергия","f_entity_downloaded":"Загружено данных","f_entity_uploaded":"Отправлено данных","f_entity_last_boot":"Последний перезапуск (или время работы)","f_entity_azimuth":"Азимут","f_entity_elevation":"Угол места (наклоняет рисунок)","f_trend_hours":"История (часы)","f_tilt":"Наклон рисунка (без угла места)","f_show_status":"Показывать статус","f_show_trend":"Показывать график пинга / скорости","f_show_controls":"Показывать кнопки «Сложить» и «Перезапуск»","f_compact":"Компактный вид","f_animations":"Анимации","f_show_download":"Плитка загрузки","f_show_upload":"Плитка отдачи","f_show_ping":"Плитка пинга","f_show_ping_drop":"Плитка потерь пинга","f_show_signal":"Плитка сигнала","f_show_power":"Плитка мощности","f_show_energy":"Плитка энергии","f_show_downloaded":"Плитка загруженного","f_show_uploaded":"Плитка отправленного","f_show_uptime":"Плитка «С перезапуска»","f_show_orientation":"Плитка ориентации"},"sr":{"name":"Starlink","connected":"Повезано","obstructed":"Заклоњено","heating":"Грејање","sleeping":"Спавање","stowed":"Склопљено","offline":"Ван мреже","no_data":"Нема података","trend":"Последњих {n} h","d":"д","download":"Преузимање","upload":"Отпремање","ping":"Пинг","ping_drop":"Губитак","signal":"Сигнал","power":"Снага","energy":"Енергија","downloaded":"Преузето","uploaded":"Отпремљено","uptime":"Време непрекидног рада","orientation":"Оријентација","stow":"Склопи","unstow":"Расклопи","restart":"Поново покрени","confirm_stow":"Склопити антену (лећи ће равно и изгубити везу)?","confirm_unstow":"Расклопити антену?","confirm_restart":"Поново покренути Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Мини","model_actuated":"Standard Actuated (Gen2, на стубу)","model_round":"Округла (Gen1)","style_drawing":"Цртеж","style_photo":"Фотографија","f_model":"Модел антене","f_style":"Илустрација","f_entity_connected":"Повезано (повезаност)","f_entity_obstructed":"Заклоњено","f_entity_heating":"Грејање","f_entity_sleep":"Спавање (распоред спавања)","f_entity_stowed":"Склопљено (прекидач)","f_entity_restart":"Поновно покретање (дугме)","f_entity_download_speed":"Проток преузимања","f_entity_upload_speed":"Проток отпремања","f_entity_ping":"Пинг","f_entity_ping_drop":"Стопа губитка пинга","f_entity_signal":"Квалитет сигнала","f_entity_power":"Снага","f_entity_energy":"Енергија","f_entity_downloaded":"Преузети подаци","f_entity_uploaded":"Отпремљени подаци","f_entity_last_boot":"Последње поновно покретање (или време непрекидног рада)","f_entity_azimuth":"Азимут","f_entity_elevation":"Елевација (нагиње цртеж)","f_trend_hours":"Историја (сати)","f_tilt":"Нагиб цртежа (без елевације)","f_show_status":"Прикажи статус","f_show_trend":"Прикажи графикон пинга / протока","f_show_controls":"Прикажи дугмад за склапање и поновно покретање","f_compact":"Компактно","f_animations":"Анимације","f_show_download":"Плочица: преузимање","f_show_upload":"Плочица: отпремање","f_show_ping":"Плочица: пинг","f_show_ping_drop":"Плочица: губитак пинга","f_show_signal":"Плочица: сигнал","f_show_power":"Плочица: снага","f_show_energy":"Плочица: енергија","f_show_downloaded":"Плочица: преузето","f_show_uploaded":"Плочица: отпремљено","f_show_uptime":"Плочица: од поновног покретања","f_show_orientation":"Плочица: оријентација"},"sr-Latn":{"name":"Starlink","connected":"Povezano","obstructed":"Zaklonjeno","heating":"Grejanje","sleeping":"Spavanje","stowed":"Sklopljeno","offline":"Van mreže","no_data":"Nema podataka","trend":"Poslednjih {n} h","d":"d","download":"Preuzimanje","upload":"Otpremanje","ping":"Ping","ping_drop":"Gubitak","signal":"Signal","power":"Snaga","energy":"Energija","downloaded":"Preuzeto","uploaded":"Otpremljeno","uptime":"Vreme neprekidnog rada","orientation":"Orijentacija","stow":"Sklopi","unstow":"Rasklopi","restart":"Ponovo pokreni","confirm_stow":"Sklopiti antenu (leći će ravno i izgubiti vezu)?","confirm_unstow":"Rasklopiti antenu?","confirm_restart":"Ponovo pokrenuti Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, na stubu)","model_round":"Okrugla (Gen1)","style_drawing":"Crtež","style_photo":"Fotografija","f_model":"Model antene","f_style":"Ilustracija","f_entity_connected":"Povezano (povezanost)","f_entity_obstructed":"Zaklonjeno","f_entity_heating":"Grejanje","f_entity_sleep":"Spavanje (raspored spavanja)","f_entity_stowed":"Sklopljeno (prekidač)","f_entity_restart":"Ponovno pokretanje (dugme)","f_entity_download_speed":"Protok preuzimanja","f_entity_upload_speed":"Protok otpremanja","f_entity_ping":"Ping","f_entity_ping_drop":"Stopa gubitka pinga","f_entity_signal":"Kvalitet signala","f_entity_power":"Snaga","f_entity_energy":"Energija","f_entity_downloaded":"Preuzeti podaci","f_entity_uploaded":"Otpremljeni podaci","f_entity_last_boot":"Poslednje ponovno pokretanje (ili vreme neprekidnog rada)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevacija (naginje crtež)","f_trend_hours":"Istorija (sati)","f_tilt":"Nagib crteža (bez elevacije)","f_show_status":"Prikaži status","f_show_trend":"Prikaži grafikon pinga / protoka","f_show_controls":"Prikaži dugmad za sklapanje i ponovno pokretanje","f_compact":"Kompaktno","f_animations":"Animacije","f_show_download":"Pločica: preuzimanje","f_show_upload":"Pločica: otpremanje","f_show_ping":"Pločica: ping","f_show_ping_drop":"Pločica: gubitak pinga","f_show_signal":"Pločica: signal","f_show_power":"Pločica: snaga","f_show_energy":"Pločica: energija","f_show_downloaded":"Pločica: preuzeto","f_show_uploaded":"Pločica: otpremljeno","f_show_uptime":"Pločica: od ponovnog pokretanja","f_show_orientation":"Pločica: orijentacija"},"sv":{"name":"Starlink","connected":"Ansluten","obstructed":"Blockerad","heating":"Värmer","sleeping":"Vilar","stowed":"Nedfälld","offline":"Offline","no_data":"Inga data","trend":"Senaste {n} h","d":"d","download":"Nedladdning","upload":"Uppladdning","ping":"Ping","ping_drop":"Förlust","signal":"Signal","power":"Effekt","energy":"Energi","downloaded":"Nedladdat","uploaded":"Uppladdat","uptime":"Drifttid","orientation":"Riktning","stow":"Fäll ned","unstow":"Fäll upp","restart":"Starta om","confirm_stow":"Fälla ned parabolen (den ligger platt och går offline)?","confirm_unstow":"Fälla upp parabolen?","confirm_restart":"Starta om Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, på mast)","model_round":"Rund (Gen1)","style_drawing":"Teckning","style_photo":"Foto","f_model":"Parabolmodell","f_style":"Illustration","f_entity_connected":"Ansluten (konnektivitet)","f_entity_obstructed":"Blockerad","f_entity_heating":"Värmer","f_entity_sleep":"Vilar (viloschema)","f_entity_stowed":"Nedfälld (switch)","f_entity_restart":"Starta om (button)","f_entity_download_speed":"Nedladdningshastighet","f_entity_upload_speed":"Uppladdningshastighet","f_entity_ping":"Ping","f_entity_ping_drop":"Andel förlorade ping","f_entity_signal":"Signalkvalitet","f_entity_power":"Effekt","f_entity_energy":"Energi","f_entity_downloaded":"Nedladdad data","f_entity_uploaded":"Uppladdad data","f_entity_last_boot":"Senaste omstart (eller drifttid)","f_entity_azimuth":"Azimut","f_entity_elevation":"Elevation (lutar teckningen)","f_trend_hours":"Historik (timmar)","f_tilt":"Teckningens lutning (utan elevation)","f_show_status":"Visa status","f_show_trend":"Visa diagram för ping / hastighet","f_show_controls":"Visa knapparna för nedfällning och omstart","f_compact":"Kompakt","f_animations":"Animationer","f_show_download":"Ruta Nedladdning","f_show_upload":"Ruta Uppladdning","f_show_ping":"Ruta Ping","f_show_ping_drop":"Ruta Pingförlust","f_show_signal":"Ruta Signal","f_show_power":"Ruta Effekt","f_show_energy":"Ruta Energi","f_show_downloaded":"Ruta Nedladdat","f_show_uploaded":"Ruta Uppladdat","f_show_uptime":"Ruta Sedan omstart","f_show_orientation":"Ruta Riktning"},"tr":{"name":"Starlink","connected":"Bağlı","obstructed":"Engelli","heating":"Isıtıyor","sleeping":"Uykuda","stowed":"Katlanmış","offline":"Çevrimdışı","no_data":"Veri yok","trend":"Son {n} sa","d":"g","download":"İndirme","upload":"Yükleme","ping":"Ping","ping_drop":"Kayıp","signal":"Sinyal","power":"Güç","energy":"Enerji","downloaded":"İndirilen","uploaded":"Yüklenen","uptime":"Çalışma süresi","orientation":"Yön","stow":"Katla","unstow":"Aç","restart":"Yeniden başlat","confirm_stow":"Çanak katlansın mı (düzleşir ve çevrimdışı olur)?","confirm_unstow":"Çanak açılsın mı?","confirm_restart":"Starlink yeniden başlatılsın mı?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, direk üzerinde)","model_round":"Yuvarlak (Gen1)","style_drawing":"Çizim","style_photo":"Fotoğraf","f_model":"Çanak modeli","f_style":"Çizim","f_entity_connected":"Bağlı (connectivity)","f_entity_obstructed":"Engelli","f_entity_heating":"Isıtıyor","f_entity_sleep":"Uyku (uyku programı)","f_entity_stowed":"Katlanmış (switch)","f_entity_restart":"Yeniden başlat (button)","f_entity_download_speed":"İndirme hızı","f_entity_upload_speed":"Yükleme hızı","f_entity_ping":"Ping","f_entity_ping_drop":"Ping kayıp oranı","f_entity_signal":"Sinyal kalitesi","f_entity_power":"Güç","f_entity_energy":"Enerji","f_entity_downloaded":"İndirilen veri","f_entity_uploaded":"Yüklenen veri","f_entity_last_boot":"Son yeniden başlatma (veya çalışma süresi)","f_entity_azimuth":"Azimut","f_entity_elevation":"Yükselim (çizimi eğer)","f_trend_hours":"Geçmiş (saat)","f_tilt":"Çizim eğimi (yükselim olmadan)","f_show_status":"Durumu göster","f_show_trend":"Ping / hız grafiğini göster","f_show_controls":"Katla ve yeniden başlat düğmelerini göster","f_compact":"Kompakt","f_animations":"Animasyonlar","f_show_download":"İndirme kutucuğu","f_show_upload":"Yükleme kutucuğu","f_show_ping":"Ping kutucuğu","f_show_ping_drop":"Ping kaybı kutucuğu","f_show_signal":"Sinyal kutucuğu","f_show_power":"Güç kutucuğu","f_show_energy":"Enerji kutucuğu","f_show_downloaded":"İndirilen kutucuğu","f_show_uploaded":"Yüklenen kutucuğu","f_show_uptime":"Yeniden başlatmadan beri kutucuğu","f_show_orientation":"Yön kutucuğu"},"uk":{"name":"Starlink","connected":"Підключено","obstructed":"Є перешкоди","heating":"Обігрів","sleeping":"Режим сну","stowed":"Складена","offline":"Не в мережі","no_data":"Немає даних","trend":"Останні {n} год","d":"д","download":"Завантаження","upload":"Віддача","ping":"Пінг","ping_drop":"Втрати","signal":"Сигнал","power":"Потужність","energy":"Енергія","downloaded":"Завантажено","uploaded":"Надіслано","uptime":"Час роботи","orientation":"Орієнтація","stow":"Скласти","unstow":"Розкласти","restart":"Перезапуск","confirm_stow":"Скласти тарілку (вона ляже горизонтально і відключиться від мережі)?","confirm_unstow":"Розкласти тарілку?","confirm_restart":"Перезапустити Starlink?","model_standard":"Standard (Gen3 / V4)","model_mini":"Mini","model_actuated":"Standard Actuated (Gen2, на щоглі)","model_round":"Round (Gen1)","style_drawing":"Малюнок","style_photo":"Фото","f_model":"Модель тарілки","f_style":"Ілюстрація","f_entity_connected":"Підключення (connectivity)","f_entity_obstructed":"Перешкоди","f_entity_heating":"Обігрів","f_entity_sleep":"Режим сну (розклад сну)","f_entity_stowed":"Складена (switch)","f_entity_restart":"Перезапуск (button)","f_entity_download_speed":"Швидкість завантаження","f_entity_upload_speed":"Швидкість віддачі","f_entity_ping":"Пінг","f_entity_ping_drop":"Частка втрачених пінгів","f_entity_signal":"Якість сигналу","f_entity_power":"Потужність","f_entity_energy":"Енергія","f_entity_downloaded":"Завантажено даних","f_entity_uploaded":"Надіслано даних","f_entity_last_boot":"Останній перезапуск (або час роботи)","f_entity_azimuth":"Азимут","f_entity_elevation":"Кут місця (нахиляє малюнок)","f_trend_hours":"Історія (години)","f_tilt":"Нахил малюнка (без кута місця)","f_show_status":"Показувати статус","f_show_trend":"Показувати графік пінгу / швидкості","f_show_controls":"Показувати кнопки «Скласти» і «Перезапуск»","f_compact":"Компактний вигляд","f_animations":"Анімації","f_show_download":"Плитка завантаження","f_show_upload":"Плитка віддачі","f_show_ping":"Плитка пінгу","f_show_ping_drop":"Плитка втрат пінгу","f_show_signal":"Плитка сигналу","f_show_power":"Плитка потужності","f_show_energy":"Плитка енергії","f_show_downloaded":"Плитка завантаженого","f_show_uploaded":"Плитка надісланого","f_show_uptime":"Плитка «З перезапуску»","f_show_orientation":"Плитка орієнтації"}};
  const PH = {"img": {"standard": window.__acImg("starlink",0), "mini": window.__acImg("starlink",1), "actuated": window.__acImg("starlink",2)}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const ON = /^(on|true|yes|1|connected|online|detected|problem)$/i;
  const MODELS = ['standard', 'mini', 'actuated', 'round'];

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--sl-c:#42a5f5;--sl-dl:1s;--sl-ul:1.4s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--sl-c) 22%,transparent);color:var(--sl-c)}
.dev{cursor:pointer;margin-top:2px}.dev svg{display:block;width:100%;max-width:calc(330px * var(--illus-scale,1));margin:auto;overflow:visible}
/* ciel : étoiles, satellite, faisceau */
.star{fill:var(--primary-text-color);opacity:.25;animation:sltw 3.2s ease-in-out infinite}
@keyframes sltw{50%{opacity:.06}}
.pass{transform-box:view-box;animation:slpass 11s linear infinite}
@keyframes slpass{0%{transform:rotate(-30deg);opacity:0}7%{opacity:1}93%{opacity:1}100%{transform:rotate(30deg);opacity:0}}
.pass2{animation-delay:-5.5s}
.sat .body{fill:#cfd5dc;stroke:#8e979f;stroke-width:.4}.sat .pan{fill:#2b4c7e;stroke:#9fb4d0;stroke-width:.35}
.beam{fill:none;stroke-linecap:round;stroke-width:1.7}
.dl{stroke:var(--sl-c);stroke-dasharray:2.5 6;animation:sldash var(--sl-dl) linear infinite}
.ul{stroke:#9ccc65;stroke-dasharray:2 8;animation:sldash var(--sl-ul) linear infinite reverse;opacity:.85}
.cone{fill:var(--sl-c);opacity:.10}
@keyframes sldash{to{stroke-dashoffset:-8.5}}
.pass2 .beam,.pass2 .cone{display:none}.pass2 .sat{opacity:.45}
.off .beam,.off .cone,.sleep .beam,.sleep .cone,.stowed .beam,.stowed .cone,.none .beam,.none .cone{display:none}
.off .sat .pan,.none .sat .pan{fill:#666}.off .sat,.none .sat{opacity:.5}
.obst .dl{stroke:#ef5350;stroke-dasharray:1.5 9}.obst .ul{display:none}.obst .cone{fill:#ef5350}
.tree{display:none}.obst .tree{display:inline}
/* chauffe : lueur, neige qui tombe et vapeur */
.heatg,.snow,.steam{display:none}.heat .heatg,.heat .snow,.heat .steam{display:inline}
.heatg{animation:slglow 2.4s ease-in-out infinite}@keyframes slglow{50%{opacity:.45}}
.cap{display:none;opacity:0}.heat .cap{display:inline;animation:slmelt 6s ease-in infinite}@keyframes slmelt{0%{opacity:.85}80%{opacity:.08}100%{opacity:.85}}
.flake{fill:#fff;opacity:.9;animation:slfall 3.6s linear infinite}@keyframes slfall{from{transform:translateY(-34px);opacity:0}15%{opacity:.9}to{transform:translateY(22px);opacity:0}}
.steam path{fill:none;stroke:#ffab91;stroke-width:1.2;stroke-linecap:round;opacity:0;animation:slsteam 2.8s ease-out infinite}
@keyframes slsteam{0%{transform:translateY(4px);opacity:0}30%{opacity:.7}100%{transform:translateY(-14px);opacity:0}}
/* veille : antenne assombrie, lune et « z » */
.moon{display:none}.sleep .moon{display:inline}.sleep .dish{filter:brightness(.55) saturate(.6)}
.zz{fill:var(--secondary-text-color);font:700 9px/1 system-ui,sans-serif;animation:slzz 3s ease-in-out infinite}
@keyframes slzz{0%{opacity:0;transform:translate(0,0)}40%{opacity:.9}100%{opacity:0;transform:translate(6px,-10px)}}
.alert{display:none}.off .alert{display:inline}
.dish{transition:filter .6s}.none .dish{filter:grayscale(.6) brightness(.85)}
/* commandes */
.ctl{display:flex;justify-content:center;gap:8px;margin-top:4px}.ctl.hide{display:none}
.ctl button{display:flex;align-items:center;gap:4px;border:0;border-radius:16px;padding:4px 10px;font:600 11px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif);cursor:pointer;
  background:var(--ac-tile-bg,rgba(127,127,127,.12));color:var(--primary-text-color)}.ctl button ha-icon{--mdc-icon-size:15px}.ctl button.hide{display:none}
.ctl button.on{background:color-mix(in srgb,var(--sl-c) 22%,transparent);color:var(--sl-c)}
/* courbe 24 h */
.trend{margin-top:4px;cursor:pointer}.trend svg{display:block;width:100%;height:auto}.notrend .trend{display:none}
.grid{stroke:color-mix(in srgb,var(--primary-text-color) 10%,transparent);stroke-width:.6}
.lp{fill:none;stroke:#ffa726;stroke-width:1.4;stroke-linejoin:round}.ad{fill:color-mix(in srgb,#42a5f5 22%,transparent);stroke:#42a5f5;stroke-width:1.1;stroke-linejoin:round}
.tl{fill:var(--secondary-text-color);font:600 8px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.drawn .lp{stroke-dasharray:900;animation:sldraw 1.6s ease-out}@keyframes sldraw{from{stroke-dashoffset:900}to{stroke-dashoffset:0}}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}.tile.hide{display:none}
.noanim *{animation:none!important;transition:none!important}.noanim .pass{transform:rotate(4deg)}.noanim .pass2{display:none}
ha-card.compact{display:flex;flex-direction:column;padding:6px}.compact .head{flex:none}.compact .title{font-size:12px}.compact .badge{font-size:10px;padding:0 6px}
.compact .dev{flex:1 1 0;min-height:60px}.compact .trend{display:none}.compact .tiles{gap:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  // géométrie des dessins : centre de la face (cx, cy), longueur et profondeur de la plaque, hauteur du sol
  const GEO = {
    standard: { cx: 88, cy: 122, L: 84, D: [30, -17], tilt: 25 },
    mini: { cx: 92, cy: 138, L: 56, D: [22, -13], tilt: 30 },
    actuated: { cx: 86, cy: 92, L: 76, D: [27, -16], tilt: 25 },
    round: { cx: 88, cy: 92, L: 76, D: [0, 0], tilt: 25 },
  };
  // photos (starlink.com) : position dans la scène et centre de la face
  const PHOTO = {
    standard: { w: 150, h: 63.2, x: 14, y: 96, cx: 92, cy: 120 },
    mini: { w: 104, h: 38.1, x: 38, y: 118, cx: 94, cy: 130 },
    actuated: { w: 106.4, h: 130, x: 22, y: 30, cx: 76, cy: 70 },
  };
  const GROUND = 156;
  const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

  // antenne dessinée : plaque (ou parabole ronde) inclinée de « tilt » degrés, pied ou mât
  const DRAW = (model, tilt) => {
    const g = GEO[model], a = (tilt * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), [dx, dy] = g.D, h = g.L / 2;
    const A = [g.cx - ux * h - dx / 2, g.cy - uy * h - dy / 2], B = [g.cx + ux * h - dx / 2, g.cy + uy * h - dy / 2];
    const A2 = [A[0] + dx, A[1] + dy], B2 = [B[0] + dx, B[1] + dy];
    const face = `M${P(...A)}L${P(...B)}L${P(...B2)}L${P(...A2)}Z`;
    let stand = '', plate = '';
    if (model === 'round') {
      const deg = tilt.toFixed(1);
      stand = `<rect x="${g.cx - 3}" y="${g.cy + 6}" width="6" height="${GROUND - g.cy - 6}" fill="#3b4048"/><rect x="${g.cx - 8}" y="${g.cy + 2}" width="16" height="10" rx="3" fill="#2b2f35"/>
        <path d="M${g.cx - 26} ${GROUND}L${g.cx} ${GROUND - 8}L${g.cx + 26} ${GROUND}" fill="none" stroke="#2b2f35" stroke-width="3" stroke-linecap="round"/>`;
      plate = `<g transform="rotate(${deg} ${g.cx} ${g.cy})">
        <ellipse cx="${g.cx}" cy="${g.cy + 3}" rx="${h}" ry="11" fill="#8e969e"/>
        <ellipse class="face" cx="${g.cx}" cy="${g.cy}" rx="${h}" ry="11" fill="url(#slface)"/>
        <ellipse cx="${g.cx}" cy="${g.cy}" rx="${h}" ry="11" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".8"/>
        <ellipse class="heatg" cx="${g.cx}" cy="${g.cy}" rx="${h}" ry="11" fill="url(#slheat)"/><ellipse class="cap" cx="${g.cx}" cy="${g.cy}" rx="${h * 0.9}" ry="9" fill="#fff"/></g>`;
    } else {
      if (model === 'actuated') {
        stand = `<rect x="${g.cx - 3.2}" y="${g.cy + 2}" width="6.4" height="${GROUND - g.cy - 10}" rx="2" fill="#2f3339"/>
          <path d="M${g.cx} ${GROUND - 8}L${g.cx - 40} ${GROUND + 2}M${g.cx} ${GROUND - 8}L${g.cx + 38} ${GROUND}M${g.cx} ${GROUND - 8}L${g.cx + 8} ${GROUND + 6}" stroke="#25282d" stroke-width="4" stroke-linecap="round"/>`;
      } else {
        // béquille : deux montants vers le sol derrière la plaque
        const k = model === 'mini' ? 0.6 : 1;
        stand = `<path d="M${g.cx + 2} ${g.cy}L${g.cx + 8 * k} ${GROUND - 2}L${g.cx + 26 * k} ${GROUND - 6}L${g.cx + 14 * k} ${g.cy - 4}" stroke="#a6adb5" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`;
      }
      plate = `<path d="M${P(...A)}L${P(...B)}L${P(B[0], B[1] + 3)}L${P(A[0], A[1] + 3)}Z" fill="#3a3f46"/>
        <path d="M${P(...B)}L${P(...B2)}L${P(B2[0], B2[1] + 3)}L${P(B[0], B[1] + 3)}Z" fill="#555b63"/>
        <path class="face" d="${face}" fill="url(#slface)"/><path d="${face}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".7"/>
        <path class="heatg" d="${face}" fill="url(#slheat)"/><path class="cap" d="${face}" fill="#fff"/>`;
    }
    return `<ellipse cx="${g.cx + 4}" cy="${GROUND + 2}" rx="${model === 'mini' ? 34 : 50}" ry="4" fill="#000" opacity=".22"/><g class="dish">${stand}${plate}</g>`;
  };

  const SAT = (cx, cy, R) => `<g class="sat" transform="translate(${cx} ${cy - R})">
      <rect class="pan" x="-17" y="-2.2" width="13" height="4.4" rx=".6"/><rect class="pan" x="4" y="-2.2" width="13" height="4.4" rx=".6"/>
      <path d="M-4 0H4" stroke="#9aa3ac" stroke-width=".8"/><rect class="body" x="-3.4" y="-3" width="6.8" height="6" rx="1"/></g>`;

  // scène complète : ciel, satellites (actif + suivant), faisceau, arbre (obstruction), antenne, neige, lune
  const SCENE = (c, tilt) => {
    const photo = c.style === 'photo' && PHOTO[c.model] && PH.img && PH.img[c.model];
    const g = photo ? PHOTO[c.model] : GEO[c.model], cx = g.cx, cy = g.cy, R = Math.min(104, cy - 14);
    const base = photo ? 30 : tilt, oy = `transform-origin:${cx}px ${cy}px`;
    const pass = (cls) => `<g transform="rotate(${base} ${cx} ${cy})"><g class="pass ${cls}" style="${oy}">
        <path class="cone" d="M${cx - 6} ${cy - 2}L${cx - 2} ${cy - R + 6}L${cx + 2} ${cy - R + 6}L${cx + 6} ${cy - 2}Z"/>
        <path class="beam dl" d="M${cx - 1.6} ${cy - R + 5}L${cx - 1.6} ${cy - 3}"/><path class="beam ul" d="M${cx + 1.6} ${cy - R + 5}L${cx + 1.6} ${cy - 3}"/>
        ${SAT(cx, cy, R)}</g></g>`;
    const stars = [[30, 18], [62, 40], [120, 12], [176, 30], [214, 14], [236, 52], [150, 58], [22, 66], [244, 92]]
      .map(([x, y], i) => `<circle class="star" cx="${x}" cy="${y}" r="${i % 3 ? 0.8 : 1.1}" style="animation-delay:${(-i * 0.7).toFixed(1)}s"/>`).join('');
    const dish = photo
      ? `<g class="dish"><ellipse cx="${g.x + g.w / 2}" cy="${g.y + g.h - 1}" rx="${g.w * 0.42}" ry="3.5" fill="#000" opacity=".22"/><image href="${PH.img[c.model]}" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}"/>
        <ellipse class="heatg" cx="${cx}" cy="${cy}" rx="${g.w * 0.32}" ry="${g.w * 0.1}" fill="url(#slheat)"/></g>`
      : DRAW(c.model, tilt);
    const tx = Math.min(cx + 92, 222);
    return `<svg viewBox="0 0 260 170"><defs>
      <linearGradient id="slface" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#c3c9cf"/></linearGradient>
      <radialGradient id="slheat"><stop offset="0" stop-color="#ff7043" stop-opacity=".75"/><stop offset="1" stop-color="#ff7043" stop-opacity="0"/></radialGradient></defs>
      ${stars}
      <g class="moon"><path d="M226 20a10 10 0 1 0 10 13 8 8 0 0 1-10-13z" fill="#ffe082" opacity=".85"/><text class="zz" x="${cx + 18}" y="${cy - 14}">z</text><text class="zz" x="${cx + 26}" y="${cy - 22}" style="animation-delay:-1.5s">z</text></g>
      ${pass('pass2')}${pass('pass1')}
      <g class="tree" transform="translate(${tx} 0)"><path d="M0 40L-17 78H-8L-22 108H-10L-26 140H26L10 108H22L8 78H17Z" fill="#2e5d3a"/><path d="M0 40L-17 78H-8L-22 108H-10L-26 140H0Z" fill="#244a2e"/><rect x="-3" y="140" width="6" height="16" fill="#5d4037"/></g>
      ${dish}
      <g class="snow">${[[-30, 0], [-12, -6], [6, 2], [24, -4], [-20, 12], [14, 10], [34, 6]].map(([x, y], i) => `<circle class="flake" cx="${cx + x}" cy="${cy - 22 + y}" r="${i % 2 ? 1.1 : 1.5}" style="animation-delay:${(-i * 0.5).toFixed(1)}s"/>`).join('')}</g>
      <g class="steam">${[-16, 0, 16].map((x, i) => `<path d="M${cx + x} ${cy - 6}q3 -4 0 -8q-3 -4 0 -8" style="animation-delay:${(-i * 0.9).toFixed(1)}s"/>`).join('')}</g>
      <g class="alert"><circle cx="${cx + 30}" cy="${cy - 26}" r="7" fill="#db4437"/><path d="M${cx + 27} ${cy - 29}l6 6m0 -6l-6 6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>
    </svg>`;
  };

  const TILES = [
    // [tuile, icône, option qui l'affiche, entité]
    ['download', 'mdi:download', 'show_download', 'entity_download_speed'], ['upload', 'mdi:upload', 'show_upload', 'entity_upload_speed'],
    ['ping', 'mdi:timer-outline', 'show_ping', 'entity_ping'], ['ping_drop', 'mdi:lan-disconnect', 'show_ping_drop', 'entity_ping_drop'],
    ['signal', 'mdi:signal', 'show_signal', 'entity_signal'], ['power', 'mdi:flash', 'show_power', 'entity_power'],
    ['energy', 'mdi:lightning-bolt', 'show_energy', 'entity_energy'], ['downloaded', 'mdi:download-network', 'show_downloaded', 'entity_downloaded'],
    ['uploaded', 'mdi:upload-network', 'show_uploaded', 'entity_uploaded'], ['uptime', 'mdi:timer-sand', 'show_uptime', 'entity_last_boot'],
    ['orientation', 'mdi:compass-outline', 'show_orientation', 'entity_azimuth'],
  ];
  const COLORS = { connected: '#42a5f5', heating: '#ff7043', obstructed: '#ffa000', sleeping: '#9575cd', stowed: '#78909c', offline: '#db4437', no_data: '#8b929b' };

  // débit en Mbit/s quelle que soit l'unité de l'entité (bit/s, kbit/s, Mbit/s, B/s, kB/s, MB/s…)
  const toMbps = (v, u) => {
    if (!isFinite(v)) return NaN;
    const m = String(u || 'Mbit/s').trim().match(/^([kKMGT]?)(i?)(bit|b|B|o)(ps|\/s)?$/);
    if (!m) return v;
    const mul = { '': 1, k: 1e3, K: 1e3, M: 1e6, G: 1e9, T: 1e12 }[m[1]], bits = m[3] === 'bit' || m[3] === 'b' ? 1 : 8;
    return (v * mul * bits) / 1e6;
  };

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceStarlinkCard extends Base {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity_connected: 'binary_sensor@connectivity', entity_obstructed: 'binary_sensor:currently_obstructed', entity_heating: 'binary_sensor:heating',
        entity_sleep: 'binary_sensor:power_save_idle', entity_download_speed: 'sensor:downlink_throughput', entity_upload_speed: 'sensor:uplink_throughput', entity_ping: 'sensor:ping',
        entity_ping_drop: 'sensor:ping_drop_rate', entity_signal: 'sensor:signal_quality', entity_downloaded: 'sensor:download', entity_uploaded: 'sensor:upload',
        entity_last_boot: 'sensor:last_restart|last_boot_time|last_boot;sensor@uptime', entity_azimuth: 'sensor:azimuth', entity_elevation: 'sensor:elevation',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}).filter((i) => /starlink|dishy/i.test(i));
      // noms d'entités anglais ou allemands (Konnektivität, Beeinträchtigt, Heizung, Ruhezustand…)
      const f = (dom, re, not, ok) => ids.find((i) => i.startsWith(dom + '.') && re.test(i) && !(not && not.test(i)) && (!ok || ok(i))) || '';
      // débit (Mbit/s…) ou volume (GB…) selon l'unité, quand elle est connue
      const u = (i) => String((hass.states[i].attributes || {}).unit_of_measurement || '');
      const rate = (i) => !u(i) || /\/s|ps$/i.test(u(i)), size = (i) => !u(i) || !/\/s|ps$/i.test(u(i));
      const o = {
        entity_connected: f('binary_sensor', /connect|online|internet|konnektiv|verbind/), entity_obstructed: f('binary_sensor', /obstruct|beeintr|behinder/), entity_heating: f('binary_sensor', /heat|heiz/),
        entity_sleep: f('binary_sensor', /sleep|power_save|idle|ruhezustand/), entity_stowed: f('switch', /stow|verstau/), entity_restart: f('button', /restart|reboot|neu_?start/),
        entity_ping: f('sensor', /ping|latency|latenz/, /drop/), entity_ping_drop: f('sensor', /drop/), entity_signal: f('sensor', /signal|snr/),
        entity_download_speed: f('sensor', /downlink|download.*(throughput|speed|rate|durchsatz)/, null, rate), entity_upload_speed: f('sensor', /uplink|upload.*(throughput|speed|rate|durchsatz)/, null, rate),
        entity_downloaded: f('sensor', /download/, /throughput|speed|rate|downlink|durchsatz/, size), entity_uploaded: f('sensor', /upload/, /throughput|speed|rate|uplink|durchsatz/, size),
        entity_power: f('sensor', /_power$|leistung/), entity_energy: f('sensor', /energy|energie/), entity_last_boot: f('sensor', /boot|restart|uptime|neustart/),
        entity_azimuth: f('sensor', /azimut/), entity_elevation: f('sensor', /elevation|meereshohe|hohe/),
      };
      return { model: 'standard', ...Object.fromEntries(Object.entries(o).filter(([, v]) => v)) };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'standard', style: 'drawing', show_status: true, show_trend: true, show_controls: true, trend_hours: 24, ...c };
      if (!MODELS.includes(this._c.model)) this._c.model = 'standard';
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    connectedCallback() { if (this._built && this._hass) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[window.applianceLang(T, this._c, this._hass)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _n(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _on(id) { const s = this._st(id); return this._ok(s) && ON.test(String(s.state).trim()); }
    _fmt(v, d = 0) { return isFinite(v) ? v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: d }) : '--'; }
    _mbps(id) { return toMbps(this._n(id), this._unit(id)); }
    _anim() { return this._c.animations !== false; }
    // inclinaison du dessin : 90° − élévation de l'antenne (0° = à plat), sinon celle du modèle
    _tilt(stowed) {
      if (stowed) return 0;
      const el = this._n(this._c.entity_elevation), m = Number(this._c.tilt);
      return isFinite(el) ? Math.max(5, Math.min(60, 90 - el)) : isFinite(m) && this._c.tilt !== '' ? m : GEO[this._c.model].tilt;
    }

    _build(tilt) {
      const c = this._c, root = this._ensureRoot();
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="sltitle"></div><div class="badge" id="slbadge"></div></div>
        <div class="dev" id="sldev" role="img" aria-label="${esc(c.name || this._t('name'))}">${SCENE(c, tilt)}</div>
        <div class="ctl" id="slctl"><button type="button" data-a="stow"><ha-icon icon="mdi:arrow-collapse-down"></ha-icon><span></span></button>
          <button type="button" data-a="restart"><ha-icon icon="mdi:restart"></ha-icon><span></span></button></div>
        <div class="trend" id="sltrend"><svg viewBox="0 0 300 58">
          <line class="grid" x1="2" y1="12" x2="298" y2="12"/><line class="grid" x1="2" y1="54" x2="298" y2="54"/>
          <path class="ad" id="slad"/><path class="lp" id="sllp"/>
          <text class="tl" id="sltl" x="2" y="8"></text><text class="tl" x="298" y="8" text-anchor="end"><tspan fill="#ffa726" id="slpl"></tspan>  <tspan fill="#42a5f5" id="sldl"></tspan></text></svg></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${window.applianceIcon ? window.applianceIcon(c, k, ic) : ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      this._card = root.querySelector('ha-card'); this._built = true; this._tiltBuilt = tilt;
      const main = () => c.entity_connected || c.entity_ping || c.entity_download_speed;
      window.applianceBindIllus(this, root.getElementById('sldev'), () => this._more(main()));
      root.getElementById('sltrend').addEventListener('click', () => this._more(c.entity_ping || c.entity_download_speed));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const t = TILES.find(([k]) => k === el.dataset.k); this._more(c[t[3]] || main());
      }));
      root.querySelectorAll('#slctl button').forEach((b) => b.addEventListener('click', () => this._press(b.dataset.a)));
      this._histAt = 0; this._hist = null; this._drawnKey = '';
    }

    // ranger / déployer (interrupteur stow) et redémarrer (bouton), toujours avec confirmation
    _press(a) {
      const c = this._c, h = this._hass; if (!h) return;
      const id = a === 'stow' ? c.entity_stowed : c.entity_restart; if (!id) return;
      const stowed = this._on(c.entity_stowed), text = this._t(a === 'restart' ? 'confirm_restart' : stowed ? 'confirm_unstow' : 'confirm_stow');
      window.applianceConfirm(this, { action: 'toggle', confirmation: { text } }, () => {
        const d = id.split('.')[0];
        if (a === 'restart') h.callService(d === 'input_button' ? 'input_button' : 'button', 'press', { entity_id: id });
        else h.callService(d === 'input_boolean' ? 'input_boolean' : 'switch', stowed ? 'turn_off' : 'turn_on', { entity_id: id });
      });
    }

    // historique du ping et du débit descendant
    _fetchHist() {
      const c = this._c, h = this._hass, ids = [c.entity_ping, c.entity_download_speed].filter(Boolean);
      if (!ids.length || c.show_trend === false || this._histBusy || Date.now() - this._histAt < 10 * 60000 || !h || typeof h.callWS !== 'function') return;
      this._histBusy = true; this._histAt = Date.now();
      const end = Date.now(), start = end - Number(c.trend_hours || 24) * 3600e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((res) => {
          const pts = (id, f) => ((id && res && res[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: f(parseFloat(p.s)) })).filter((p) => isFinite(p.t) && isFinite(p.v) && p.v >= 0);
          this._hist = { ping: pts(c.entity_ping, (v) => v), dl: pts(c.entity_download_speed, (v) => toMbps(v, this._unit(c.entity_download_speed))), t0: start, t1: end };
        })
        .catch(() => { this._hist = null; })
        .finally(() => { this._histBusy = false; this._drawnKey = ''; if (this._hass) this._render(); });
    }
    _drawTrend() {
      const r = this._root, c = this._c, card = this._card, H = this._hist;
      const show = c.show_trend !== false && !!H && (H.ping.length >= 2 || H.dl.length >= 2);
      card.classList.toggle('notrend', !show); if (!show) return;
      const key = `${H.ping.length}|${H.dl.length}|${H.t1}`; if (key === this._drawnKey) return; this._drawnKey = key;
      const X = (t) => 2 + ((t - H.t0) / (H.t1 - H.t0)) * 296;
      // le ping suit le dernier état jusqu'à maintenant (paliers) ; le débit est rempli
      const steps = (P, Y) => P.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(' ') + (P.length ? ` L298 ${Y(P.at(-1).v).toFixed(1)}` : '');
      const pmax = Math.max(60, ...H.ping.map((p) => p.v)) * 1.1, dmax = Math.max(10, ...H.dl.map((p) => p.v)) * 1.1;
      r.getElementById('sllp').setAttribute('d', H.ping.length ? steps(H.ping, (v) => 54 - (v / pmax) * 42) : '');
      r.getElementById('slad').setAttribute('d', H.dl.length ? `${steps(H.dl, (v) => 54 - (v / dmax) * 42)} L298 54 L${X(H.dl[0].t).toFixed(1)} 54Z` : '');
      r.getElementById('sltl').textContent = this._t('trend').replace('{n}', Number(c.trend_hours || 24));
      r.getElementById('slpl').textContent = H.ping.length ? `${this._t('ping')} ≤ ${Math.round(pmax / 1.1)} ms` : '';
      r.getElementById('sldl').textContent = H.dl.length ? `↓ ≤ ${this._fmt(dmax / 1.1, dmax < 20 ? 1 : 0)} Mbit/s` : '';
      card.classList.remove('drawn'); void card.offsetWidth; card.classList.add('drawn');
    }

    _uptime() {
      const s = this._st(this._c.entity_last_boot); if (!this._ok(s)) return '--';
      let sec = NaN; const d = Date.parse(s.state);
      if (isNaN(Number(s.state)) && isFinite(d)) sec = (Date.now() - d) / 1000;
      else { const v = Number(s.state), u = String((s.attributes || {}).unit_of_measurement || 's'); sec = v * ({ min: 60, h: 3600, d: 86400 }[u] || 1); }
      if (!isFinite(sec) || sec < 0) return '--';
      const dd = Math.floor(sec / 86400), hh = Math.floor((sec % 86400) / 3600), mm = Math.floor((sec % 3600) / 60);
      return dd ? `${dd} ${this._t('d')} ${hh} h` : hh ? `${hh} h ${mm} min` : `${mm} min`;
    }

    _render() {
      const c = this._c, stowed = this._on(c.entity_stowed), tilt = this._tilt(stowed);
      if (!this._built || (c.style !== 'photo' && Math.abs(tilt - this._tiltBuilt) >= 1)) this._build(tilt);
      const r = this._root, card = this._card;
      const ids = TILES.map((t) => c[t[3]]).concat(c.entity_connected, c.entity_obstructed, c.entity_heating, c.entity_sleep).filter(Boolean);
      const any = ids.some((id) => this._ok(this._st(id)));
      const ping = this._n(c.entity_ping), connected = c.entity_connected ? this._on(c.entity_connected) : any && (isFinite(ping) || !c.entity_ping);
      const sleep = this._on(c.entity_sleep), obst = this._on(c.entity_obstructed), heat = this._on(c.entity_heating);
      const st = !any ? 'no_data' : sleep ? 'sleeping' : stowed ? 'stowed' : !connected ? 'offline' : obst ? 'obstructed' : heat ? 'heating' : 'connected';
      card.className = `${!any ? 'none' : !connected && !sleep && !stowed ? 'off' : ''}${sleep ? ' sleep' : ''}${stowed ? ' stowed' : ''}${obst && connected ? ' obst' : ''}${heat ? ' heat' : ''}`
        + `${this._anim() ? '' : ' noanim'}${c.compact === true ? ' compact' : ''}${card.classList.contains('notrend') ? ' notrend' : ''}${card.classList.contains('drawn') ? ' drawn' : ''}`;
      card.style.setProperty('--sl-c', COLORS[st]);
      // vitesse des paquets du faisceau selon les débits
      const dl = this._mbps(c.entity_download_speed), ul = this._mbps(c.entity_upload_speed);
      const dur = (v, d) => (isFinite(v) ? Math.max(0.3, Math.min(2.2, 1.9 - 0.55 * Math.log10(v + 1))) : d).toFixed(2) + 's';
      card.style.setProperty('--sl-dl', dur(dl, 1)); card.style.setProperty('--sl-ul', dur(ul, 1.6));

      r.getElementById('sltitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('slbadge');
      badge.textContent = this._l(st); badge.style.display = c.show_status === false ? 'none' : '';

      // commandes
      const ctl = r.getElementById('slctl'), bs = ctl.querySelector('[data-a="stow"]'), br = ctl.querySelector('[data-a="restart"]');
      bs.classList.toggle('hide', !c.entity_stowed); br.classList.toggle('hide', !c.entity_restart);
      bs.classList.toggle('on', stowed); bs.querySelector('span').textContent = this._t(stowed ? 'unstow' : 'stow');
      bs.querySelector('ha-icon').setAttribute('icon', stowed ? 'mdi:arrow-expand-up' : 'mdi:arrow-collapse-down');
      br.querySelector('span').textContent = this._t('restart');
      ctl.classList.toggle('hide', c.show_controls === false || (!c.entity_stowed && !c.entity_restart));

      this._fetchHist(); this._drawTrend();

      const rate = (v) => (isFinite(v) ? this._fmt(v, v < 10 ? 1 : 0) : '--');
      const vol = (id) => { const v = this._n(id); return this._fmt(v, isFinite(v) && v < 100 ? 1 : 0); };
      const az = this._n(c.entity_azimuth), el = this._n(c.entity_elevation);
      const V = {
        download: [rate(dl), 'Mbit/s'], upload: [rate(ul), 'Mbit/s'], ping: [this._fmt(ping), 'ms'],
        ping_drop: [this._fmt(this._n(c.entity_ping_drop), 1), this._unit(c.entity_ping_drop, '%')],
        signal: [this._fmt(this._n(c.entity_signal)), this._unit(c.entity_signal, '%')],
        power: [this._fmt(this._n(c.entity_power)), this._unit(c.entity_power, 'W')], energy: [this._fmt(this._n(c.entity_energy), 1), this._unit(c.entity_energy, 'kWh')],
        downloaded: [vol(c.entity_downloaded), this._unit(c.entity_downloaded, '')], uploaded: [vol(c.entity_uploaded), this._unit(c.entity_uploaded, '')],
        uptime: [this._uptime(), ''], orientation: [`${this._fmt(az)}°${isFinite(el) ? `/${this._fmt(el)}°` : ''}`, ''],
      };
      TILES.forEach(([k, , opt, ent]) => {
        const elT = r.querySelector(`.tile[data-k="${k}"]`), [val, u] = V[k];
        elT.classList.toggle('hide', !c[ent] || c[opt] === false);
        elT.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = u ?? '';
        elT.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceStarlinkCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => { this._c = e.detail.value; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const tr = (k) => (T[window.applianceLang(T, this._c, this._hass)] || {})[k] ?? T.en[k] ?? k;
      const ent = (name, domain = 'sensor') => ({ name, selector: { entity: { domain } } });
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const sel = (name, opts) => ({ name, selector: { select: { mode: 'dropdown', options: opts.map((v) => ({ value: v, label: tr(`${name}_${v}`) })) } } });
      const BIN = ['binary_sensor', 'sensor', 'input_boolean', 'switch'];
      this._form.hass = this._hass; this._form.data = { model: 'standard', style: 'drawing', ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { type: 'grid', name: '', schema: [sel('model', MODELS), sel('style', ['drawing', 'photo'])] },
        ent('entity_connected', BIN), ent('entity_obstructed', BIN), ent('entity_heating', BIN), ent('entity_sleep', BIN),
        ent('entity_stowed', ['switch', 'binary_sensor', 'input_boolean']), ent('entity_restart', ['button', 'input_button']),
        ent('entity_download_speed'), ent('entity_upload_speed'), ent('entity_ping'), ent('entity_ping_drop'), ent('entity_signal'),
        ent('entity_power'), ent('entity_energy'), ent('entity_downloaded'), ent('entity_uploaded'), ent('entity_last_boot'),
        ent('entity_azimuth'), ent('entity_elevation'),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('trend_hours', 1, 168, 1, 24, 'h'), num('tilt', 0, 60, 1, undefined, '°')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_trend'), bool('show_controls'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { const l = window.applianceLang(T, this._c, this._hass); return T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  if (!(window.__acHasReal||customElements.get.bind(customElements))(TAG + '-editor')) (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceStarlinkCardEditor);

  window.applianceDefine(TAG, ApplianceStarlinkCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Antenne Starlink (Standard, Mini, Actuated, ronde) en photo ou en dessin : satellite et faisceau animés, obstruction, chauffe, veille, rangement, courbe ping / débit 24 h, ranger et redémarrer.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/starlink.md',
  });
})();
