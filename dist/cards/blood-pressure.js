/* Carte « Tensiomètre » — custom:appliance-blood-pressure-card
 * Trois illustrations : photo du Checkme BP2 Connect (brassard tout-en-un, écran redessiné), brassard tout-en-un dessiné
 * (style cuff) ou tensiomètre classique avec brassard et tuyau (style classic) ; finition blanche ou noire pour les dessins.
 * L'écran affiche la dernière mesure (systolique / diastolique, pouls). À chaque nouvelle mesure, ou tant que l'entité
 * de mesure est active : le brassard gonfle, la pression monte puis redescend, le cœur bat, puis le résultat clignote.
 * Couleur selon la classification ESH (ou AHA), échelle sous l'illustration et courbe systolique / diastolique
 * sur 30 jours (historique de Home Assistant). L'appareil étant éteint entre deux mesures, la dernière mesure connue
 * reste affichée (mémorisée dans le navigateur et relue dans l'historique). Toutes les entités sont facultatives sauf
 * la systolique et la diastolique.
 */
(() => {
  const TAG = 'appliance-blood-pressure-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Blood pressure monitor","measuring":"Measuring…","no_data":"No measurement","last":"Last measurement","retained":"last known","just_now":"just now","min_ago":"{n} min ago","h_ago":"{n} h ago","d_ago":"{n} d ago","trend":"{n} days","pulse":"Pulse","map":"Mean pressure (MAP)","pulse_pressure":"Pulse pressure","irregular":"Irregular heartbeat","irregular_yes":"Detected","irregular_no":"None","battery":"Battery","rssi":"Bluetooth signal","cat_optimal":"Optimal","cat_normal":"Normal","cat_high_normal":"High normal","cat_grade1":"Grade 1 hypertension","cat_grade2":"Grade 2 hypertension","cat_grade3":"Grade 3 hypertension","cat_elevated":"Elevated","cat_stage1":"Stage 1 hypertension","cat_stage2":"Stage 2 hypertension","cat_crisis":"Hypertensive crisis","style_photo":"Photo (Checkme BP2 Connect)","style_cuff":"Drawing: all-in-one cuff","style_classic":"Drawing: classic monitor with cuff","finish_black":"Black","finish_white":"White","guideline_esh":"ESH (Europe)","guideline_aha":"AHA (United States)","f_style":"Illustration","f_finish":"Colour (drawings)","f_guideline":"Classification","f_entity_systolic":"Systolic pressure (mmHg)","f_entity_diastolic":"Diastolic pressure (mmHg)","f_entity_pulse":"Pulse (bpm)","f_entity_measuring":"Measurement in progress","f_entity_irregular":"Irregular heartbeat","f_entity_map":"Mean arterial pressure (optional, otherwise computed)","f_entity_pulse_pressure":"Pulse pressure (optional, otherwise computed)","f_entity_battery":"Battery","f_entity_rssi":"Bluetooth signal (RSSI)","f_entity_last_measurement":"Last measurement time","f_trend_days":"History (days)","f_recent_minutes":"Recent measurement (minutes)","f_show_trend":"Show the history chart","f_show_scale":"Show the classification scale","f_show_status":"Show the status","f_compact":"Compact","f_animations":"Animations","f_show_pulse":"Pulse tile","f_show_map":"Mean pressure tile","f_show_pulse_pressure":"Pulse pressure tile","f_show_irregular":"Irregular heartbeat tile","f_show_battery":"Battery tile","f_show_rssi":"Bluetooth tile","f_show_last":"Last measurement tile"},"cs":{"name":"Tlakoměr","measuring":"Probíhá měření…","no_data":"Žádné měření","last":"Poslední měření","retained":"poslední známé","just_now":"právě teď","min_ago":"před {n} min","h_ago":"před {n} h","d_ago":"před {n} d","trend":"{n} dní","pulse":"Tep","map":"Střední tlak (MAP)","pulse_pressure":"Pulzní tlak","irregular":"Nepravidelný tep","irregular_yes":"Zjištěn","irregular_no":"Žádný","battery":"Baterie","rssi":"Signál Bluetooth","cat_optimal":"Optimální","cat_normal":"Normální","cat_high_normal":"Vysoký normální","cat_grade1":"Hypertenze 1. stupně","cat_grade2":"Hypertenze 2. stupně","cat_grade3":"Hypertenze 3. stupně","cat_elevated":"Zvýšený","cat_stage1":"Hypertenze 1. stadia","cat_stage2":"Hypertenze 2. stadia","cat_crisis":"Hypertenzní krize","style_photo":"Fotografie (Checkme BP2 Connect)","style_cuff":"Kresba: manžeta vše v jednom","style_classic":"Kresba: klasický tlakoměr s manžetou","finish_black":"Černá","finish_white":"Bílá","guideline_esh":"ESH (Evropa)","guideline_aha":"AHA (USA)","f_style":"Ilustrace","f_finish":"Barva (kresby)","f_guideline":"Klasifikace","f_entity_systolic":"Systolický tlak (mmHg)","f_entity_diastolic":"Diastolický tlak (mmHg)","f_entity_pulse":"Tep (bpm)","f_entity_measuring":"Probíhá měření","f_entity_irregular":"Nepravidelný tep","f_entity_map":"Střední arteriální tlak (volitelné, jinak se vypočítá)","f_entity_pulse_pressure":"Pulzní tlak (volitelné, jinak se vypočítá)","f_entity_battery":"Baterie","f_entity_rssi":"Signál Bluetooth (RSSI)","f_entity_last_measurement":"Čas posledního měření","f_trend_days":"Historie (dny)","f_recent_minutes":"Nedávné měření (minuty)","f_show_trend":"Zobrazit graf historie","f_show_scale":"Zobrazit stupnici klasifikace","f_show_status":"Zobrazit stav","f_compact":"Kompaktní","f_animations":"Animace","f_show_pulse":"Dlaždice: Tep","f_show_map":"Dlaždice: Střední tlak (MAP)","f_show_pulse_pressure":"Dlaždice: Pulzní tlak","f_show_irregular":"Dlaždice: Nepravidelný tep","f_show_battery":"Dlaždice: Baterie","f_show_rssi":"Dlaždice: Bluetooth","f_show_last":"Dlaždice: Poslední měření"},"da":{"name":"Blodtryksmåler","measuring":"Måler…","no_data":"Ingen måling","last":"Seneste måling","retained":"senest kendte","just_now":"lige nu","min_ago":"for {n} min siden","h_ago":"for {n} t siden","d_ago":"for {n} d siden","trend":"{n} dage","pulse":"Puls","map":"Middeltryk (MAP)","pulse_pressure":"Pulstryk","irregular":"Uregelmæssig hjerterytme","irregular_yes":"Registreret","irregular_no":"Ingen","battery":"Batteri","rssi":"Bluetooth-signal","cat_optimal":"Optimalt","cat_normal":"Normalt","cat_high_normal":"Højt normalt","cat_grade1":"Hypertension grad 1","cat_grade2":"Hypertension grad 2","cat_grade3":"Hypertension grad 3","cat_elevated":"Forhøjet","cat_stage1":"Hypertension stadie 1","cat_stage2":"Hypertension stadie 2","cat_crisis":"Hypertensiv krise","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Tegning: alt-i-én-manchet","style_classic":"Tegning: klassisk måler med manchet","finish_black":"Sort","finish_white":"Hvid","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (USA)","f_style":"Illustration","f_finish":"Farve (tegninger)","f_guideline":"Klassifikation","f_entity_systolic":"Systolisk tryk (mmHg)","f_entity_diastolic":"Diastolisk tryk (mmHg)","f_entity_pulse":"Puls (bpm)","f_entity_measuring":"Måler","f_entity_irregular":"Uregelmæssig hjerterytme","f_entity_map":"Middelarterietryk (valgfrit, ellers beregnet)","f_entity_pulse_pressure":"Pulstryk (valgfrit, ellers beregnet)","f_entity_battery":"Batteri","f_entity_rssi":"Bluetooth-signal (RSSI)","f_entity_last_measurement":"Tidspunkt for seneste måling","f_trend_days":"Historik (dage)","f_recent_minutes":"Nylig måling (minutter)","f_show_trend":"Vis historikgrafen","f_show_scale":"Vis klassifikationsskalaen","f_show_status":"Vis status","f_compact":"Kompakt","f_animations":"Animationer","f_show_pulse":"Felt: Puls","f_show_map":"Felt: Middeltryk (MAP)","f_show_pulse_pressure":"Felt: Pulstryk","f_show_irregular":"Felt: Uregelmæssig hjerterytme","f_show_battery":"Felt: Batteri","f_show_rssi":"Felt: Bluetooth","f_show_last":"Felt: Seneste måling"},"de":{"name":"Blutdruckmessgerät","measuring":"Messung läuft…","no_data":"Keine Messung","last":"Letzte Messung","retained":"zuletzt bekannt","just_now":"gerade eben","min_ago":"vor {n} Min.","h_ago":"vor {n} Std.","d_ago":"vor {n} T.","trend":"{n} Tage","pulse":"Puls","map":"Mitteldruck (MAD)","pulse_pressure":"Pulsdruck","irregular":"Unregelmäßiger Herzschlag","irregular_yes":"Erkannt","irregular_no":"Keiner","battery":"Batterie","rssi":"Bluetooth-Signal","cat_optimal":"Optimal","cat_normal":"Normal","cat_high_normal":"Hochnormal","cat_grade1":"Hypertonie Grad 1","cat_grade2":"Hypertonie Grad 2","cat_grade3":"Hypertonie Grad 3","cat_elevated":"Erhöht","cat_stage1":"Hypertonie Stadium 1","cat_stage2":"Hypertonie Stadium 2","cat_crisis":"Hypertensive Krise","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Zeichnung: Manschette All-in-one","style_classic":"Zeichnung: klassisches Gerät mit Manschette","finish_black":"Schwarz","finish_white":"Weiß","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (USA)","f_style":"Illustration","f_finish":"Farbe (Zeichnungen)","f_guideline":"Klassifikation","f_entity_systolic":"Systolischer Druck (mmHg)","f_entity_diastolic":"Diastolischer Druck (mmHg)","f_entity_pulse":"Puls (bpm)","f_entity_measuring":"Messung läuft","f_entity_irregular":"Unregelmäßiger Herzschlag","f_entity_map":"Arterieller Mitteldruck (optional, sonst berechnet)","f_entity_pulse_pressure":"Pulsdruck (optional, sonst berechnet)","f_entity_battery":"Batterie","f_entity_rssi":"Bluetooth-Signal (RSSI)","f_entity_last_measurement":"Zeitpunkt der letzten Messung","f_trend_days":"Verlauf (Tage)","f_recent_minutes":"Neue Messung (Minuten)","f_show_trend":"Verlaufskurve anzeigen","f_show_scale":"Klassifikationsskala anzeigen","f_show_status":"Status anzeigen","f_compact":"Kompakt","f_animations":"Animationen","f_show_pulse":"Kachel Puls","f_show_map":"Kachel Mitteldruck","f_show_pulse_pressure":"Kachel Pulsdruck","f_show_irregular":"Kachel unregelmäßiger Herzschlag","f_show_battery":"Kachel Batterie","f_show_rssi":"Kachel Bluetooth","f_show_last":"Kachel letzte Messung"},"es":{"name":"Tensiómetro","measuring":"Midiendo…","no_data":"Sin medición","last":"Última medición","retained":"última conocida","just_now":"ahora mismo","min_ago":"hace {n} min","h_ago":"hace {n} h","d_ago":"hace {n} d","trend":"{n} días","pulse":"Pulso","map":"Presión media (PAM)","pulse_pressure":"Presión de pulso","irregular":"Latido irregular","irregular_yes":"Detectado","irregular_no":"Ninguno","battery":"Batería","rssi":"Señal Bluetooth","cat_optimal":"Óptima","cat_normal":"Normal","cat_high_normal":"Normal alta","cat_grade1":"Hipertensión grado 1","cat_grade2":"Hipertensión grado 2","cat_grade3":"Hipertensión grado 3","cat_elevated":"Elevada","cat_stage1":"Hipertensión etapa 1","cat_stage2":"Hipertensión etapa 2","cat_crisis":"Crisis hipertensiva","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Dibujo: manguito todo en uno","style_classic":"Dibujo: tensiómetro clásico con manguito","finish_black":"Negro","finish_white":"Blanco","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (Estados Unidos)","f_style":"Ilustración","f_finish":"Color (dibujos)","f_guideline":"Clasificación","f_entity_systolic":"Presión sistólica (mmHg)","f_entity_diastolic":"Presión diastólica (mmHg)","f_entity_pulse":"Pulso (lpm)","f_entity_measuring":"Medición en curso","f_entity_irregular":"Latido irregular","f_entity_map":"Presión arterial media (opcional, si no se calcula)","f_entity_pulse_pressure":"Presión de pulso (opcional, si no se calcula)","f_entity_battery":"Batería","f_entity_rssi":"Señal Bluetooth (RSSI)","f_entity_last_measurement":"Hora de la última medición","f_trend_days":"Historial (días)","f_recent_minutes":"Medición reciente (minutos)","f_show_trend":"Mostrar la curva del historial","f_show_scale":"Mostrar la escala de clasificación","f_show_status":"Mostrar el estado","f_compact":"Compacto","f_animations":"Animaciones","f_show_pulse":"Mosaico pulso","f_show_map":"Mosaico presión media","f_show_pulse_pressure":"Mosaico presión de pulso","f_show_irregular":"Mosaico latido irregular","f_show_battery":"Mosaico batería","f_show_rssi":"Mosaico Bluetooth","f_show_last":"Mosaico última medición"},"fr":{"name":"Tensiomètre","measuring":"Mesure en cours…","no_data":"Aucune mesure","last":"Dernière mesure","retained":"dernière connue","just_now":"à l'instant","min_ago":"il y a {n} min","h_ago":"il y a {n} h","d_ago":"il y a {n} j","trend":"{n} jours","pulse":"Pouls","map":"Pression moyenne (PAM)","pulse_pressure":"Pression pulsée","irregular":"Rythme irrégulier","irregular_yes":"Détecté","irregular_no":"Aucun","battery":"Batterie","rssi":"Signal Bluetooth","cat_optimal":"Optimale","cat_normal":"Normale","cat_high_normal":"Normale haute","cat_grade1":"Hypertension grade 1","cat_grade2":"Hypertension grade 2","cat_grade3":"Hypertension grade 3","cat_elevated":"Élevée","cat_stage1":"Hypertension stade 1","cat_stage2":"Hypertension stade 2","cat_crisis":"Crise hypertensive","style_photo":"Photo (Checkme BP2 Connect)","style_cuff":"Dessin : brassard tout-en-un","style_classic":"Dessin : tensiomètre classique avec brassard","finish_black":"Noir","finish_white":"Blanc","guideline_esh":"ESH (Europe)","guideline_aha":"AHA (États-Unis)","f_style":"Illustration","f_finish":"Couleur (dessins)","f_guideline":"Classification","f_entity_systolic":"Pression systolique (mmHg)","f_entity_diastolic":"Pression diastolique (mmHg)","f_entity_pulse":"Pouls (bpm)","f_entity_measuring":"Mesure en cours","f_entity_irregular":"Rythme cardiaque irrégulier","f_entity_map":"Pression artérielle moyenne (facultatif, sinon calculée)","f_entity_pulse_pressure":"Pression pulsée (facultatif, sinon calculée)","f_entity_battery":"Batterie","f_entity_rssi":"Signal Bluetooth (RSSI)","f_entity_last_measurement":"Heure de la dernière mesure","f_trend_days":"Historique (jours)","f_recent_minutes":"Mesure récente (minutes)","f_show_trend":"Afficher la courbe d'historique","f_show_scale":"Afficher l'échelle de classification","f_show_status":"Afficher l'état","f_compact":"Compact","f_animations":"Animations","f_show_pulse":"Tuile pouls","f_show_map":"Tuile pression moyenne","f_show_pulse_pressure":"Tuile pression pulsée","f_show_irregular":"Tuile rythme irrégulier","f_show_battery":"Tuile batterie","f_show_rssi":"Tuile Bluetooth","f_show_last":"Tuile dernière mesure"},"hu":{"name":"Vérnyomásmérő","measuring":"Mérés…","no_data":"Nincs mérés","last":"Utolsó mérés","retained":"utolsó ismert","just_now":"éppen most","min_ago":"{n} perce","h_ago":"{n} órája","d_ago":"{n} napja","trend":"{n} nap","pulse":"Pulzus","map":"Középnyomás (MAP)","pulse_pressure":"Pulzusnyomás","irregular":"Szabálytalan szívverés","irregular_yes":"Észlelve","irregular_no":"Nincs","battery":"Akkumulátor","rssi":"Bluetooth-jel","cat_optimal":"Optimális","cat_normal":"Normális","cat_high_normal":"Emelkedett-normális","cat_grade1":"1. fokú magas vérnyomás","cat_grade2":"2. fokú magas vérnyomás","cat_grade3":"3. fokú magas vérnyomás","cat_elevated":"Emelkedett","cat_stage1":"1. stádiumú magas vérnyomás","cat_stage2":"2. stádiumú magas vérnyomás","cat_crisis":"Hipertóniás krízis","style_photo":"Fénykép (Checkme BP2 Connect)","style_cuff":"Rajz: egybeépített mandzsetta","style_classic":"Rajz: klasszikus mérő mandzsettával","finish_black":"Fekete","finish_white":"Fehér","guideline_esh":"ESH (Európa)","guideline_aha":"AHA (USA)","f_style":"Illusztráció","f_finish":"Szín (rajzok)","f_guideline":"Besorolás","f_entity_systolic":"Szisztolés nyomás (mmHg)","f_entity_diastolic":"Diasztolés nyomás (mmHg)","f_entity_pulse":"Pulzus (bpm)","f_entity_measuring":"Mérés","f_entity_irregular":"Szabálytalan szívverés","f_entity_map":"Artériás középnyomás (nem kötelező, különben számított)","f_entity_pulse_pressure":"Pulzusnyomás (nem kötelező, különben számított)","f_entity_battery":"Akkumulátor","f_entity_rssi":"Bluetooth-jel (RSSI)","f_entity_last_measurement":"Az utolsó mérés ideje","f_trend_days":"Előzmények (nap)","f_recent_minutes":"Friss mérés (perc)","f_show_trend":"Előzménygrafikon megjelenítése","f_show_scale":"Besorolási skála megjelenítése","f_show_status":"Állapot megjelenítése","f_compact":"Kompakt","f_animations":"Animációk","f_show_pulse":"Csempe: Pulzus","f_show_map":"Csempe: Középnyomás (MAP)","f_show_pulse_pressure":"Csempe: Pulzusnyomás","f_show_irregular":"Csempe: Szabálytalan szívverés","f_show_battery":"Csempe: Akkumulátor","f_show_rssi":"Csempe: Bluetooth","f_show_last":"Csempe: Utolsó mérés"},"it":{"name":"Misuratore di pressione","measuring":"Misurazione in corso…","no_data":"Nessuna misurazione","last":"Ultima misurazione","retained":"ultima nota","just_now":"proprio ora","min_ago":"{n} min fa","h_ago":"{n} h fa","d_ago":"{n} g fa","trend":"{n} giorni","pulse":"Polso","map":"Pressione media (MAP)","pulse_pressure":"Pressione differenziale","irregular":"Battito irregolare","irregular_yes":"Rilevato","irregular_no":"Nessuno","battery":"Batteria","rssi":"Segnale Bluetooth","cat_optimal":"Ottimale","cat_normal":"Normale","cat_high_normal":"Normale-alta","cat_grade1":"Ipertensione di grado 1","cat_grade2":"Ipertensione di grado 2","cat_grade3":"Ipertensione di grado 3","cat_elevated":"Elevata","cat_stage1":"Ipertensione di stadio 1","cat_stage2":"Ipertensione di stadio 2","cat_crisis":"Crisi ipertensiva","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Disegno: bracciale tutto in uno","style_classic":"Disegno: misuratore classico con bracciale","finish_black":"Nero","finish_white":"Bianco","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (Stati Uniti)","f_style":"Illustrazione","f_finish":"Colore (disegni)","f_guideline":"Classificazione","f_entity_systolic":"Pressione sistolica (mmHg)","f_entity_diastolic":"Pressione diastolica (mmHg)","f_entity_pulse":"Polso (bpm)","f_entity_measuring":"Misurazione in corso","f_entity_irregular":"Battito irregolare","f_entity_map":"Pressione arteriosa media (facoltativa, altrimenti calcolata)","f_entity_pulse_pressure":"Pressione differenziale (facoltativa, altrimenti calcolata)","f_entity_battery":"Batteria","f_entity_rssi":"Segnale Bluetooth (RSSI)","f_entity_last_measurement":"Ora dell'ultima misurazione","f_trend_days":"Cronologia (giorni)","f_recent_minutes":"Misurazione recente (minuti)","f_show_trend":"Mostra il grafico della cronologia","f_show_scale":"Mostra la scala di classificazione","f_show_status":"Mostra lo stato","f_compact":"Compatta","f_animations":"Animazioni","f_show_pulse":"Riquadro: Polso","f_show_map":"Riquadro: Pressione media (MAP)","f_show_pulse_pressure":"Riquadro: Pressione differenziale","f_show_irregular":"Riquadro: Battito irregolare","f_show_battery":"Riquadro: Batteria","f_show_rssi":"Riquadro: Bluetooth","f_show_last":"Riquadro: Ultima misurazione"},"nb":{"name":"Blodtrykksmåler","measuring":"Måler…","no_data":"Ingen måling","last":"Siste måling","retained":"sist kjente","just_now":"akkurat nå","min_ago":"for {n} min siden","h_ago":"for {n} t siden","d_ago":"for {n} d siden","trend":"{n} dager","pulse":"Puls","map":"Middeltrykk (MAP)","pulse_pressure":"Pulstrykk","irregular":"Uregelmessig hjerterytme","irregular_yes":"Registrert","irregular_no":"Ingen","battery":"Batteri","rssi":"Bluetooth-signal","cat_optimal":"Optimalt","cat_normal":"Normalt","cat_high_normal":"Høyt normalt","cat_grade1":"Hypertensjon grad 1","cat_grade2":"Hypertensjon grad 2","cat_grade3":"Hypertensjon grad 3","cat_elevated":"Forhøyet","cat_stage1":"Hypertensjon stadium 1","cat_stage2":"Hypertensjon stadium 2","cat_crisis":"Hypertensiv krise","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Tegning: alt-i-ett-mansjett","style_classic":"Tegning: klassisk måler med mansjett","finish_black":"Svart","finish_white":"Hvit","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (USA)","f_style":"Illustrasjon","f_finish":"Farge (tegninger)","f_guideline":"Klassifisering","f_entity_systolic":"Systolisk trykk (mmHg)","f_entity_diastolic":"Diastolisk trykk (mmHg)","f_entity_pulse":"Puls (bpm)","f_entity_measuring":"Måler","f_entity_irregular":"Uregelmessig hjerterytme","f_entity_map":"Middelarterietrykk (valgfritt, ellers beregnet)","f_entity_pulse_pressure":"Pulstrykk (valgfritt, ellers beregnet)","f_entity_battery":"Batteri","f_entity_rssi":"Bluetooth-signal (RSSI)","f_entity_last_measurement":"Tidspunkt for siste måling","f_trend_days":"Historikk (dager)","f_recent_minutes":"Nylig måling (minutter)","f_show_trend":"Vis historikkgrafen","f_show_scale":"Vis klassifiseringsskalaen","f_show_status":"Vis status","f_compact":"Kompakt","f_animations":"Animasjoner","f_show_pulse":"Flis: Puls","f_show_map":"Flis: Middeltrykk (MAP)","f_show_pulse_pressure":"Flis: Pulstrykk","f_show_irregular":"Flis: Uregelmessig hjerterytme","f_show_battery":"Flis: Batteri","f_show_rssi":"Flis: Bluetooth","f_show_last":"Flis: Siste måling"},"nl":{"name":"Bloeddrukmeter","measuring":"Bezig met meten…","no_data":"Geen meting","last":"Laatste meting","retained":"laatst bekend","just_now":"zojuist","min_ago":"{n} min geleden","h_ago":"{n} u geleden","d_ago":"{n} d geleden","trend":"{n} dagen","pulse":"Hartslag","map":"Gemiddelde druk (MAP)","pulse_pressure":"Polsdruk","irregular":"Onregelmatige hartslag","irregular_yes":"Gedetecteerd","irregular_no":"Geen","battery":"Batterij","rssi":"Bluetooth-signaal","cat_optimal":"Optimaal","cat_normal":"Normaal","cat_high_normal":"Hoog-normaal","cat_grade1":"Hypertensie graad 1","cat_grade2":"Hypertensie graad 2","cat_grade3":"Hypertensie graad 3","cat_elevated":"Verhoogd","cat_stage1":"Hypertensie stadium 1","cat_stage2":"Hypertensie stadium 2","cat_crisis":"Hypertensieve crisis","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Tekening: alles-in-één-manchet","style_classic":"Tekening: klassieke meter met manchet","finish_black":"Zwart","finish_white":"Wit","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (Verenigde Staten)","f_style":"Illustratie","f_finish":"Kleur (tekeningen)","f_guideline":"Classificatie","f_entity_systolic":"Systolische druk (mmHg)","f_entity_diastolic":"Diastolische druk (mmHg)","f_entity_pulse":"Hartslag (bpm)","f_entity_measuring":"Bezig met meten","f_entity_irregular":"Onregelmatige hartslag","f_entity_map":"Gemiddelde arteriële druk (optioneel, anders berekend)","f_entity_pulse_pressure":"Polsdruk (optioneel, anders berekend)","f_entity_battery":"Batterij","f_entity_rssi":"Bluetooth-signaal (RSSI)","f_entity_last_measurement":"Tijdstip van de laatste meting","f_trend_days":"Geschiedenis (dagen)","f_recent_minutes":"Recente meting (minuten)","f_show_trend":"Geschiedenisgrafiek tonen","f_show_scale":"Classificatieschaal tonen","f_show_status":"Status tonen","f_compact":"Compact","f_animations":"Animaties","f_show_pulse":"Tegel: Hartslag","f_show_map":"Tegel: Gemiddelde druk (MAP)","f_show_pulse_pressure":"Tegel: Polsdruk","f_show_irregular":"Tegel: Onregelmatige hartslag","f_show_battery":"Tegel: Batterij","f_show_rssi":"Tegel: Bluetooth","f_show_last":"Tegel: Laatste meting"},"pl":{"name":"Ciśnieniomierz","measuring":"Trwa pomiar…","no_data":"Brak pomiaru","last":"Ostatni pomiar","retained":"ostatni znany","just_now":"przed chwilą","min_ago":"{n} min temu","h_ago":"{n} godz. temu","d_ago":"{n} d temu","trend":"{n} dni","pulse":"Tętno","map":"Średnie ciśnienie (MAP)","pulse_pressure":"Ciśnienie tętna","irregular":"Nieregularne bicie serca","irregular_yes":"Wykryto","irregular_no":"Brak","battery":"Bateria","rssi":"Sygnał Bluetooth","cat_optimal":"Optymalne","cat_normal":"Prawidłowe","cat_high_normal":"Wysokie prawidłowe","cat_grade1":"Nadciśnienie 1. stopnia","cat_grade2":"Nadciśnienie 2. stopnia","cat_grade3":"Nadciśnienie 3. stopnia","cat_elevated":"Podwyższone","cat_stage1":"Nadciśnienie, stadium 1","cat_stage2":"Nadciśnienie, stadium 2","cat_crisis":"Przełom nadciśnieniowy","style_photo":"Zdjęcie (Checkme BP2 Connect)","style_cuff":"Rysunek: mankiet typu wszystko w jednym","style_classic":"Rysunek: klasyczny ciśnieniomierz z mankietem","finish_black":"Czarny","finish_white":"Biały","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (USA)","f_style":"Ilustracja","f_finish":"Kolor (rysunki)","f_guideline":"Klasyfikacja","f_entity_systolic":"Ciśnienie skurczowe (mmHg)","f_entity_diastolic":"Ciśnienie rozkurczowe (mmHg)","f_entity_pulse":"Tętno (bpm)","f_entity_measuring":"Trwa pomiar","f_entity_irregular":"Nieregularne bicie serca","f_entity_map":"Średnie ciśnienie tętnicze (opcjonalne, w przeciwnym razie obliczane)","f_entity_pulse_pressure":"Ciśnienie tętna (opcjonalne, w przeciwnym razie obliczane)","f_entity_battery":"Bateria","f_entity_rssi":"Sygnał Bluetooth (RSSI)","f_entity_last_measurement":"Czas ostatniego pomiaru","f_trend_days":"Historia (dni)","f_recent_minutes":"Niedawny pomiar (minuty)","f_show_trend":"Pokaż wykres historii","f_show_scale":"Pokaż skalę klasyfikacji","f_show_status":"Pokaż stan","f_compact":"Kompaktowa","f_animations":"Animacje","f_show_pulse":"Kafelek: Tętno","f_show_map":"Kafelek: Średnie ciśnienie (MAP)","f_show_pulse_pressure":"Kafelek: Ciśnienie tętna","f_show_irregular":"Kafelek: Nieregularne bicie serca","f_show_battery":"Kafelek: Bateria","f_show_rssi":"Kafelek: Bluetooth","f_show_last":"Kafelek: Ostatni pomiar"},"pt-BR":{"name":"Medidor de pressão","measuring":"Medindo…","no_data":"Sem medição","last":"Última medição","retained":"última conhecida","just_now":"agora mesmo","min_ago":"há {n} min","h_ago":"há {n} h","d_ago":"há {n} d","trend":"{n} dias","pulse":"Pulsação","map":"Pressão média (PAM)","pulse_pressure":"Pressão de pulso","irregular":"Batimento irregular","irregular_yes":"Detectado","irregular_no":"Nenhum","battery":"Bateria","rssi":"Sinal Bluetooth","cat_optimal":"Ótima","cat_normal":"Normal","cat_high_normal":"Normal alta","cat_grade1":"Hipertensão grau 1","cat_grade2":"Hipertensão grau 2","cat_grade3":"Hipertensão grau 3","cat_elevated":"Elevada","cat_stage1":"Hipertensão estágio 1","cat_stage2":"Hipertensão estágio 2","cat_crisis":"Crise hipertensiva","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Desenho: braçadeira tudo em um","style_classic":"Desenho: medidor clássico com braçadeira","finish_black":"Preto","finish_white":"Branco","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (Estados Unidos)","f_style":"Ilustração","f_finish":"Cor (desenhos)","f_guideline":"Classificação","f_entity_systolic":"Pressão sistólica (mmHg)","f_entity_diastolic":"Pressão diastólica (mmHg)","f_entity_pulse":"Pulsação (bpm)","f_entity_measuring":"Medição em curso","f_entity_irregular":"Batimento irregular","f_entity_map":"Pressão arterial média (opcional, senão calculada)","f_entity_pulse_pressure":"Pressão de pulso (opcional, senão calculada)","f_entity_battery":"Bateria","f_entity_rssi":"Sinal Bluetooth (RSSI)","f_entity_last_measurement":"Hora da última medição","f_trend_days":"Histórico (dias)","f_recent_minutes":"Medição recente (minutos)","f_show_trend":"Mostrar a curva do histórico","f_show_scale":"Mostrar a escala de classificação","f_show_status":"Mostrar o estado","f_compact":"Compacto","f_animations":"Animações","f_show_pulse":"Mosaico pulsação","f_show_map":"Mosaico pressão média","f_show_pulse_pressure":"Mosaico pressão de pulso","f_show_irregular":"Mosaico batimento irregular","f_show_battery":"Mosaico bateria","f_show_rssi":"Mosaico Bluetooth","f_show_last":"Mosaico última medição"},"pt-PT":{"name":"Medidor de tensão","measuring":"A medir…","no_data":"Sem medição","last":"Última medição","retained":"última conhecida","just_now":"agora mesmo","min_ago":"há {n} min","h_ago":"há {n} h","d_ago":"há {n} d","trend":"{n} dias","pulse":"Pulsação","map":"Pressão média (PAM)","pulse_pressure":"Pressão de pulso","irregular":"Batimento irregular","irregular_yes":"Detetado","irregular_no":"Nenhum","battery":"Bateria","rssi":"Sinal Bluetooth","cat_optimal":"Ótima","cat_normal":"Normal","cat_high_normal":"Normal alta","cat_grade1":"Hipertensão grau 1","cat_grade2":"Hipertensão grau 2","cat_grade3":"Hipertensão grau 3","cat_elevated":"Elevada","cat_stage1":"Hipertensão estádio 1","cat_stage2":"Hipertensão estádio 2","cat_crisis":"Crise hipertensiva","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Desenho: braçadeira tudo-em-um","style_classic":"Desenho: medidor clássico com braçadeira","finish_black":"Preto","finish_white":"Branco","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (Estados Unidos)","f_style":"Ilustração","f_finish":"Cor (desenhos)","f_guideline":"Classificação","f_entity_systolic":"Pressão sistólica (mmHg)","f_entity_diastolic":"Pressão diastólica (mmHg)","f_entity_pulse":"Pulsação (bpm)","f_entity_measuring":"Medição em curso","f_entity_irregular":"Batimento irregular","f_entity_map":"Pressão arterial média (opcional, senão calculada)","f_entity_pulse_pressure":"Pressão de pulso (opcional, senão calculada)","f_entity_battery":"Bateria","f_entity_rssi":"Sinal Bluetooth (RSSI)","f_entity_last_measurement":"Hora da última medição","f_trend_days":"Histórico (dias)","f_recent_minutes":"Medição recente (minutos)","f_show_trend":"Mostrar a curva do histórico","f_show_scale":"Mostrar a escala de classificação","f_show_status":"Mostrar o estado","f_compact":"Compacto","f_animations":"Animações","f_show_pulse":"Mosaico pulsação","f_show_map":"Mosaico pressão média","f_show_pulse_pressure":"Mosaico pressão de pulso","f_show_irregular":"Mosaico batimento irregular","f_show_battery":"Mosaico bateria","f_show_rssi":"Mosaico Bluetooth","f_show_last":"Mosaico última medição"},"ro":{"name":"Tensiometru","measuring":"Se măsoară…","no_data":"Nicio măsurare","last":"Ultima măsurare","retained":"ultima cunoscută","just_now":"chiar acum","min_ago":"acum {n} min","h_ago":"acum {n} h","d_ago":"acum {n} z","trend":"{n} zile","pulse":"Puls","map":"Presiune medie (MAP)","pulse_pressure":"Presiunea pulsului","irregular":"Bătăi neregulate","irregular_yes":"Detectate","irregular_no":"Niciuna","battery":"Baterie","rssi":"Semnal Bluetooth","cat_optimal":"Optimă","cat_normal":"Normală","cat_high_normal":"Normal-înaltă","cat_grade1":"Hipertensiune de gradul 1","cat_grade2":"Hipertensiune de gradul 2","cat_grade3":"Hipertensiune de gradul 3","cat_elevated":"Crescută","cat_stage1":"Hipertensiune stadiul 1","cat_stage2":"Hipertensiune stadiul 2","cat_crisis":"Criză hipertensivă","style_photo":"Fotografie (Checkme BP2 Connect)","style_cuff":"Desen: manșetă all-in-one","style_classic":"Desen: tensiometru clasic cu manșetă","finish_black":"Negru","finish_white":"Alb","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (Statele Unite)","f_style":"Ilustrație","f_finish":"Culoare (desene)","f_guideline":"Clasificare","f_entity_systolic":"Presiune sistolică (mmHg)","f_entity_diastolic":"Presiune diastolică (mmHg)","f_entity_pulse":"Puls (bpm)","f_entity_measuring":"Se măsoară","f_entity_irregular":"Bătăi neregulate","f_entity_map":"Presiune arterială medie (opțional, altfel se calculează)","f_entity_pulse_pressure":"Presiunea pulsului (opțional, altfel se calculează)","f_entity_battery":"Baterie","f_entity_rssi":"Semnal Bluetooth (RSSI)","f_entity_last_measurement":"Ora ultimei măsurări","f_trend_days":"Istoric (zile)","f_recent_minutes":"Măsurare recentă (minute)","f_show_trend":"Afișează graficul istoricului","f_show_scale":"Afișează scala de clasificare","f_show_status":"Afișează starea","f_compact":"Compact","f_animations":"Animații","f_show_pulse":"Casetă: Puls","f_show_map":"Casetă: Presiune medie (MAP)","f_show_pulse_pressure":"Casetă: Presiunea pulsului","f_show_irregular":"Casetă: Bătăi neregulate","f_show_battery":"Casetă: Baterie","f_show_rssi":"Casetă: Bluetooth","f_show_last":"Casetă: Ultima măsurare"},"ru":{"name":"Тонометр","measuring":"Измерение…","no_data":"Нет измерений","last":"Последнее измерение","retained":"последнее известное","just_now":"только что","min_ago":"{n} мин назад","h_ago":"{n} ч назад","d_ago":"{n} дн. назад","trend":"{n} дн.","pulse":"Пульс","map":"Среднее давление (MAP)","pulse_pressure":"Пульсовое давление","irregular":"Нерегулярное сердцебиение","irregular_yes":"Обнаружено","irregular_no":"Нет","battery":"Батарея","rssi":"Сигнал Bluetooth","cat_optimal":"Оптимальное","cat_normal":"Нормальное","cat_high_normal":"Высокое нормальное","cat_grade1":"Гипертония 1-й степени","cat_grade2":"Гипертония 2-й степени","cat_grade3":"Гипертония 3-й степени","cat_elevated":"Повышенное","cat_stage1":"Гипертония, стадия 1","cat_stage2":"Гипертония, стадия 2","cat_crisis":"Гипертонический криз","style_photo":"Фото (Checkme BP2 Connect)","style_cuff":"Рисунок: манжета «всё в одном»","style_classic":"Рисунок: классический тонометр с манжетой","finish_black":"Чёрный","finish_white":"Белый","guideline_esh":"ESH (Европа)","guideline_aha":"AHA (США)","f_style":"Иллюстрация","f_finish":"Цвет (рисунки)","f_guideline":"Классификация","f_entity_systolic":"Систолическое давление (mmHg)","f_entity_diastolic":"Диастолическое давление (mmHg)","f_entity_pulse":"Пульс (bpm)","f_entity_measuring":"Измерение","f_entity_irregular":"Нерегулярное сердцебиение","f_entity_map":"Среднее артериальное давление (необязательно, иначе вычисляется)","f_entity_pulse_pressure":"Пульсовое давление (необязательно, иначе вычисляется)","f_entity_battery":"Батарея","f_entity_rssi":"Сигнал Bluetooth (RSSI)","f_entity_last_measurement":"Время последнего измерения","f_trend_days":"История (дни)","f_recent_minutes":"Недавнее измерение (минуты)","f_show_trend":"Показывать график истории","f_show_scale":"Показывать шкалу классификации","f_show_status":"Показывать состояние","f_compact":"Компактный вид","f_animations":"Анимация","f_show_pulse":"Плитка: Пульс","f_show_map":"Плитка: Среднее давление (MAP)","f_show_pulse_pressure":"Плитка: Пульсовое давление","f_show_irregular":"Плитка: Нерегулярное сердцебиение","f_show_battery":"Плитка: Батарея","f_show_rssi":"Плитка: Bluetooth","f_show_last":"Плитка: Последнее измерение"},"sr":{"name":"Мерач притиска","measuring":"Мерење у току…","no_data":"Нема мерења","last":"Последње мерење","retained":"последње познато","just_now":"управо сада","min_ago":"пре {n} мин","h_ago":"пре {n} ч","d_ago":"пре {n} д","trend":"{n} дана","pulse":"Пулс","map":"Средњи притисак (MAP)","pulse_pressure":"Пулсни притисак","irregular":"Неправилан рад срца","irregular_yes":"Откривен","irregular_no":"Нема","battery":"Батерија","rssi":"Bluetooth сигнал","cat_optimal":"Оптималан","cat_normal":"Нормалан","cat_high_normal":"Високо нормалан","cat_grade1":"Хипертензија 1. степена","cat_grade2":"Хипертензија 2. степена","cat_grade3":"Хипертензија 3. степена","cat_elevated":"Повишен","cat_stage1":"Хипертензија, стадијум 1","cat_stage2":"Хипертензија, стадијум 2","cat_crisis":"Хипертензивна криза","style_photo":"Фотографија (Checkme BP2 Connect)","style_cuff":"Цртеж: манжетна све у једном","style_classic":"Цртеж: класичан мерач са манжетном","finish_black":"Црна","finish_white":"Бела","guideline_esh":"ESH (Европа)","guideline_aha":"AHA (САД)","f_style":"Илустрација","f_finish":"Боја (цртежи)","f_guideline":"Класификација","f_entity_systolic":"Систолни притисак (mmHg)","f_entity_diastolic":"Дијастолни притисак (mmHg)","f_entity_pulse":"Пулс (bpm)","f_entity_measuring":"Мерење у току","f_entity_irregular":"Неправилан рад срца","f_entity_map":"Средњи артеријски притисак (опционо, иначе се израчунава)","f_entity_pulse_pressure":"Пулсни притисак (опционо, иначе се израчунава)","f_entity_battery":"Батерија","f_entity_rssi":"Bluetooth сигнал (RSSI)","f_entity_last_measurement":"Време последњег мерења","f_trend_days":"Историја (дани)","f_recent_minutes":"Скорашње мерење (минути)","f_show_trend":"Прикажи графикон историје","f_show_scale":"Прикажи скалу класификације","f_show_status":"Прикажи стање","f_compact":"Компактно","f_animations":"Анимације","f_show_pulse":"Плочица: Пулс","f_show_map":"Плочица: Средњи притисак (MAP)","f_show_pulse_pressure":"Плочица: Пулсни притисак","f_show_irregular":"Плочица: Неправилан рад срца","f_show_battery":"Плочица: Батерија","f_show_rssi":"Плочица: Bluetooth","f_show_last":"Плочица: Последње мерење"},"sr-Latn":{"name":"Merač pritiska","measuring":"Merenje u toku…","no_data":"Nema merenja","last":"Poslednje merenje","retained":"poslednje poznato","just_now":"upravo sada","min_ago":"pre {n} min","h_ago":"pre {n} č","d_ago":"pre {n} d","trend":"{n} dana","pulse":"Puls","map":"Srednji pritisak (MAP)","pulse_pressure":"Pulsni pritisak","irregular":"Nepravilan rad srca","irregular_yes":"Otkriven","irregular_no":"Nema","battery":"Baterija","rssi":"Bluetooth signal","cat_optimal":"Optimalan","cat_normal":"Normalan","cat_high_normal":"Visoko normalan","cat_grade1":"Hipertenzija 1. stepena","cat_grade2":"Hipertenzija 2. stepena","cat_grade3":"Hipertenzija 3. stepena","cat_elevated":"Povišen","cat_stage1":"Hipertenzija, stadijum 1","cat_stage2":"Hipertenzija, stadijum 2","cat_crisis":"Hipertenzivna kriza","style_photo":"Fotografija (Checkme BP2 Connect)","style_cuff":"Crtež: manžetna sve u jednom","style_classic":"Crtež: klasičan merač sa manžetnom","finish_black":"Crna","finish_white":"Bela","guideline_esh":"ESH (Evropa)","guideline_aha":"AHA (SAD)","f_style":"Ilustracija","f_finish":"Boja (crteži)","f_guideline":"Klasifikacija","f_entity_systolic":"Sistolni pritisak (mmHg)","f_entity_diastolic":"Dijastolni pritisak (mmHg)","f_entity_pulse":"Puls (bpm)","f_entity_measuring":"Merenje u toku","f_entity_irregular":"Nepravilan rad srca","f_entity_map":"Srednji arterijski pritisak (opciono, inače se izračunava)","f_entity_pulse_pressure":"Pulsni pritisak (opciono, inače se izračunava)","f_entity_battery":"Baterija","f_entity_rssi":"Bluetooth signal (RSSI)","f_entity_last_measurement":"Vreme poslednjeg merenja","f_trend_days":"Istorija (dani)","f_recent_minutes":"Skorašnje merenje (minuti)","f_show_trend":"Prikaži grafikon istorije","f_show_scale":"Prikaži skalu klasifikacije","f_show_status":"Prikaži stanje","f_compact":"Kompaktno","f_animations":"Animacije","f_show_pulse":"Pločica: Puls","f_show_map":"Pločica: Srednji pritisak (MAP)","f_show_pulse_pressure":"Pločica: Pulsni pritisak","f_show_irregular":"Pločica: Nepravilan rad srca","f_show_battery":"Pločica: Baterija","f_show_rssi":"Pločica: Bluetooth","f_show_last":"Pločica: Poslednje merenje"},"sv":{"name":"Blodtrycksmätare","measuring":"Mäter…","no_data":"Ingen mätning","last":"Senaste mätning","retained":"senast kända","just_now":"just nu","min_ago":"för {n} min sedan","h_ago":"för {n} h sedan","d_ago":"för {n} d sedan","trend":"{n} dagar","pulse":"Puls","map":"Medeltryck (MAP)","pulse_pressure":"Pulstryck","irregular":"Oregelbunden hjärtrytm","irregular_yes":"Upptäckt","irregular_no":"Ingen","battery":"Batteri","rssi":"Bluetooth-signal","cat_optimal":"Optimalt","cat_normal":"Normalt","cat_high_normal":"Högt normalt","cat_grade1":"Hypertoni grad 1","cat_grade2":"Hypertoni grad 2","cat_grade3":"Hypertoni grad 3","cat_elevated":"Förhöjt","cat_stage1":"Hypertoni stadium 1","cat_stage2":"Hypertoni stadium 2","cat_crisis":"Hypertensiv kris","style_photo":"Foto (Checkme BP2 Connect)","style_cuff":"Teckning: allt-i-ett-manschett","style_classic":"Teckning: klassisk mätare med manschett","finish_black":"Svart","finish_white":"Vit","guideline_esh":"ESH (Europa)","guideline_aha":"AHA (USA)","f_style":"Illustration","f_finish":"Färg (teckningar)","f_guideline":"Klassificering","f_entity_systolic":"Systoliskt tryck (mmHg)","f_entity_diastolic":"Diastoliskt tryck (mmHg)","f_entity_pulse":"Puls (bpm)","f_entity_measuring":"Mäter","f_entity_irregular":"Oregelbunden hjärtrytm","f_entity_map":"Medelartärtryck (valfritt, annars beräknat)","f_entity_pulse_pressure":"Pulstryck (valfritt, annars beräknat)","f_entity_battery":"Batteri","f_entity_rssi":"Bluetooth-signal (RSSI)","f_entity_last_measurement":"Tid för senaste mätning","f_trend_days":"Historik (dagar)","f_recent_minutes":"Nyligen gjord mätning (minuter)","f_show_trend":"Visa historikdiagrammet","f_show_scale":"Visa klassificeringsskalan","f_show_status":"Visa status","f_compact":"Kompakt","f_animations":"Animationer","f_show_pulse":"Ruta: Puls","f_show_map":"Ruta: Medeltryck (MAP)","f_show_pulse_pressure":"Ruta: Pulstryck","f_show_irregular":"Ruta: Oregelbunden hjärtrytm","f_show_battery":"Ruta: Batteri","f_show_rssi":"Ruta: Bluetooth","f_show_last":"Ruta: Senaste mätning"},"tr":{"name":"Tansiyon aleti","measuring":"Ölçülüyor…","no_data":"Ölçüm yok","last":"Son ölçüm","retained":"bilinen son","just_now":"az önce","min_ago":"{n} dk önce","h_ago":"{n} sa önce","d_ago":"{n} gün önce","trend":"{n} gün","pulse":"Nabız","map":"Ortalama basınç (MAP)","pulse_pressure":"Nabız basıncı","irregular":"Düzensiz kalp atışı","irregular_yes":"Algılandı","irregular_no":"Yok","battery":"Pil","rssi":"Bluetooth sinyali","cat_optimal":"Optimal","cat_normal":"Normal","cat_high_normal":"Yüksek normal","cat_grade1":"1. derece hipertansiyon","cat_grade2":"2. derece hipertansiyon","cat_grade3":"3. derece hipertansiyon","cat_elevated":"Yükselmiş","cat_stage1":"Evre 1 hipertansiyon","cat_stage2":"Evre 2 hipertansiyon","cat_crisis":"Hipertansif kriz","style_photo":"Fotoğraf (Checkme BP2 Connect)","style_cuff":"Çizim: hepsi bir arada manşon","style_classic":"Çizim: manşonlu klasik cihaz","finish_black":"Siyah","finish_white":"Beyaz","guideline_esh":"ESH (Avrupa)","guideline_aha":"AHA (ABD)","f_style":"Görsel","f_finish":"Renk (çizimler)","f_guideline":"Sınıflandırma","f_entity_systolic":"Sistolik basınç (mmHg)","f_entity_diastolic":"Diyastolik basınç (mmHg)","f_entity_pulse":"Nabız (bpm)","f_entity_measuring":"Ölçülüyor","f_entity_irregular":"Düzensiz kalp atışı","f_entity_map":"Ortalama arter basıncı (isteğe bağlı, yoksa hesaplanır)","f_entity_pulse_pressure":"Nabız basıncı (isteğe bağlı, yoksa hesaplanır)","f_entity_battery":"Pil","f_entity_rssi":"Bluetooth sinyali (RSSI)","f_entity_last_measurement":"Son ölçüm zamanı","f_trend_days":"Geçmiş (gün)","f_recent_minutes":"Yeni ölçüm (dakika)","f_show_trend":"Geçmiş grafiğini göster","f_show_scale":"Sınıflandırma ölçeğini göster","f_show_status":"Durumu göster","f_compact":"Kompakt","f_animations":"Animasyonlar","f_show_pulse":"Kutucuk: Nabız","f_show_map":"Kutucuk: Ortalama basınç (MAP)","f_show_pulse_pressure":"Kutucuk: Nabız basıncı","f_show_irregular":"Kutucuk: Düzensiz kalp atışı","f_show_battery":"Kutucuk: Pil","f_show_rssi":"Kutucuk: Bluetooth","f_show_last":"Kutucuk: Son ölçüm"},"uk":{"name":"Тонометр","measuring":"Вимірювання…","no_data":"Немає вимірювань","last":"Останнє вимірювання","retained":"останнє відоме","just_now":"щойно","min_ago":"{n} хв тому","h_ago":"{n} год тому","d_ago":"{n} дн. тому","trend":"{n} дн.","pulse":"Пульс","map":"Середній тиск (MAP)","pulse_pressure":"Пульсовий тиск","irregular":"Нерегулярне серцебиття","irregular_yes":"Виявлено","irregular_no":"Немає","battery":"Батарея","rssi":"Сигнал Bluetooth","cat_optimal":"Оптимальний","cat_normal":"Нормальний","cat_high_normal":"Високий нормальний","cat_grade1":"Гіпертензія 1-го ступеня","cat_grade2":"Гіпертензія 2-го ступеня","cat_grade3":"Гіпертензія 3-го ступеня","cat_elevated":"Підвищений","cat_stage1":"Гіпертензія, стадія 1","cat_stage2":"Гіпертензія, стадія 2","cat_crisis":"Гіпертонічний криз","style_photo":"Фото (Checkme BP2 Connect)","style_cuff":"Малюнок: манжета «все в одному»","style_classic":"Малюнок: класичний тонометр з манжетою","finish_black":"Чорний","finish_white":"Білий","guideline_esh":"ESH (Європа)","guideline_aha":"AHA (США)","f_style":"Ілюстрація","f_finish":"Колір (малюнки)","f_guideline":"Класифікація","f_entity_systolic":"Систолічний тиск (mmHg)","f_entity_diastolic":"Діастолічний тиск (mmHg)","f_entity_pulse":"Пульс (bpm)","f_entity_measuring":"Вимірювання","f_entity_irregular":"Нерегулярне серцебиття","f_entity_map":"Середній артеріальний тиск (необов'язково, інакше обчислюється)","f_entity_pulse_pressure":"Пульсовий тиск (необов'язково, інакше обчислюється)","f_entity_battery":"Батарея","f_entity_rssi":"Сигнал Bluetooth (RSSI)","f_entity_last_measurement":"Час останнього вимірювання","f_trend_days":"Історія (дні)","f_recent_minutes":"Нещодавнє вимірювання (хвилини)","f_show_trend":"Показувати графік історії","f_show_scale":"Показувати шкалу класифікації","f_show_status":"Показувати стан","f_compact":"Компактний вигляд","f_animations":"Анімація","f_show_pulse":"Плитка: Пульс","f_show_map":"Плитка: Середній тиск (MAP)","f_show_pulse_pressure":"Плитка: Пульсовий тиск","f_show_irregular":"Плитка: Нерегулярне серцебиття","f_show_battery":"Плитка: Батарея","f_show_rssi":"Плитка: Bluetooth","f_show_last":"Плитка: Останнє вимірювання"}};
  const PH = {
  "img": {
    "bp2": window.__acImg("blood-pressure",0)
  }
};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // classifications : seuils systolique / diastolique (catégorie = la plus haute des deux), couleur de chaque niveau
  const GUIDES = {
    esh: { keys: ['optimal', 'normal', 'high_normal', 'grade1', 'grade2', 'grade3'], sys: [120, 130, 140, 160, 180], dia: [80, 85, 90, 100, 110],
      col: ['#2e9d4f', '#7cc242', '#d4c429', '#ffa000', '#f4511e', '#c62828'] },
    aha: { keys: ['normal', 'elevated', 'stage1', 'stage2', 'crisis'], sys: [120, 130, 140, 181], dia: [0, 80, 90, 121],
      col: ['#2e9d4f', '#d4c429', '#ffa000', '#f4511e', '#c62828'] },
  };
  const catOf = (g, s, d) => {
    if (!isFinite(s) || !isFinite(d)) return -1;
    const i = (t, v) => t.filter((x) => v >= x).length;
    // AHA : « élevée » ne compte que la systolique (diastolique < 80)
    return Math.max(i(g.sys, s), g === GUIDES.aha ? Math.max(0, i(g.dia, d) - (d >= 80 ? 0 : 1)) : i(g.dia, d));
  };

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--bp-c:#7cc242;--bp-lcd:#9cc3ea}
.head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.title{font-size:14px;font-weight:500;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--bp-c) 22%,transparent);color:var(--bp-c)}
.none .badge,.unavailable .badge{background:var(--secondary-background-color);color:var(--secondary-text-color)}
.meas .badge{background:color-mix(in srgb,#42a5f5 22%,transparent);color:#42a5f5}
.sub{display:flex;justify-content:center;gap:10px;font-size:11px;color:var(--secondary-text-color);margin-top:2px;min-height:14px}
.sub .irr{display:none;color:var(--appliance-alert-color,#db4437);font-weight:600}.irregular .sub .irr{display:inline}
.stage{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:2px}
.dev{flex:1 1 60%;min-width:0;cursor:pointer}.dev svg{display:block;width:100%;max-width:calc(260px * var(--illus-scale,1));margin:auto;overflow:visible}
.side{flex:1 1 40%;min-width:0;max-width:calc(160px * var(--illus-scale,1));cursor:pointer}.side svg{display:block;width:100%;overflow:visible}
.notrend .side{display:none}
/* écran : chiffres, cœur, heure */
.lcd{fill:var(--bp-lcd);font-family:'Segment7','DS-Digital',ui-monospace,'SFMono-Regular',Menlo,monospace;font-weight:700}
.lcds{fill:var(--bp-lcd);font:600 6px/1 system-ui,sans-serif;opacity:.85}
.lcdbg{fill:#07090b}.heart{fill:#ff5a6e}
.meas .heart{animation:bpbeat .8s ease-in-out infinite}.meas .lcd.res{opacity:.9}
.blink .lcd{animation:bpblink .35s steps(2) 3}
.retained .lcd,.retained .heart{opacity:.6}
@keyframes bpbeat{0%,100%{opacity:1}30%{opacity:.25}}@keyframes bpblink{50%{opacity:0}}
/* brassard qui gonfle pendant la mesure */
.cuff{transform-box:fill-box;transform-origin:50% 50%;transition:transform .6s}
.meas .cuff{animation:bpinfl 3.4s ease-in-out}
.measloop .cuff{animation:bpinfl 3.4s ease-in-out infinite}
@keyframes bpinfl{0%{transform:scale(1)}45%{transform:scale(1.045,1.07)}100%{transform:scale(1)}}
.hose{fill:none;stroke:#2c2f35;stroke-width:3.2;stroke-linecap:round}.hosehl{fill:none;stroke:#fff;stroke-opacity:.15;stroke-width:1;stroke-linecap:round}
.press{fill:none;stroke:#42a5f5;stroke-width:1.6;stroke-dasharray:2 6;stroke-linecap:round;opacity:0}
.meas .press,.measloop .press{opacity:.9;animation:bpdash .6s linear infinite}
@keyframes bpdash{to{stroke-dashoffset:-8}}
.glow{opacity:0;transition:opacity .8s}.recent .glow{opacity:.5}.meas .glow{opacity:.9}
/* échelle de classification */
.scale{position:relative;margin:6px 2px 2px}.bars{display:flex;gap:2px;height:7px}.bars i{flex:1;border-radius:3px;opacity:.35}.bars i.on{opacity:1}
.mark{position:absolute;top:-5px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid var(--primary-text-color);transform:translateX(-5px);transition:left .8s}
.cat{text-align:center;font-size:11px;font-weight:600;color:var(--bp-c);margin-top:3px}
.none .scale .mark,.noscale .scale{display:none}
/* courbe */
.grid{stroke:color-mix(in srgb,var(--primary-text-color) 10%,transparent);stroke-width:.6}
.ref{stroke:#2e9d4f;stroke-width:.7;stroke-dasharray:3 2;opacity:.8}
.ls{fill:none;stroke:#ff7043;stroke-width:1.6;stroke-linejoin:round}.ld{fill:none;stroke:#42a5f5;stroke-width:1.6;stroke-linejoin:round}
.ps{fill:#ff7043}.pd{fill:#42a5f5}
.drawn .ls,.drawn .ld{stroke-dasharray:600;animation:bpdraw 1.6s ease-out}
@keyframes bpdraw{from{stroke-dashoffset:600}to{stroke-dashoffset:0}}
.tl{fill:var(--secondary-text-color);font:600 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.lg{font:700 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}.tile.hide{display:none}
.unavailable .dev{filter:grayscale(.5) brightness(.85)}
.noanim *{animation:none!important;transition:none!important}
ha-card.compact{display:flex;flex-direction:column;padding:6px}.compact .head{flex:none}.compact .title{font-size:12px}.compact .badge{font-size:10px;padding:0 6px}
.compact .stage{flex:1 1 0;min-height:60px}.compact .side,.compact .sub{display:none}.compact .tiles{gap:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  // écran commun aux dessins : heure, SYS/DIA en grand, cœur + pouls
  const SCREEN = (x, y, big, small) => `<text class="lcds" id="bptime" x="${x}" y="${y}"></text>
    <text class="lcd res" id="bpval" x="${x}" y="${y + big + 5}" style="font-size:${big}px">--/--</text>
    <path class="heart" transform="translate(${x + big * 3.75} ${y - 7}) scale(${small / 12})" d="M6 10.5 1.4 6A3 3 0 0 1 6 2.2 3 3 0 0 1 10.6 6Z"/>
    <text class="lcd" id="bppul" x="${x + big * 3.75 + small * 1.05}" y="${y + 2}" style="font-size:${small}px">--</text>`;

  // brassard tout-en-un dessiné (type Checkme BP2, Withings BPM Connect, Omron Evolv) : unité sur le brassard
  const CUFF = (fin) => {
    const body = fin === 'white' ? ['#fbfcfd', '#dde1e6'] : ['#3a3e45', '#191b1f'], txt = fin === 'white' ? '#8a929c' : '#c9ced6';
    return `<svg viewBox="0 0 260 170"><defs>
      <linearGradient id="bpfab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f46"/><stop offset="1" stop-color="#17191c"/></linearGradient>
      <linearGradient id="bpbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${body[0]}"/><stop offset="1" stop-color="${body[1]}"/></linearGradient>
      <pattern id="bpweave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="#fff" stroke-opacity=".05" stroke-width="1"/></pattern>
      <radialGradient id="bpglow"><stop offset="0" stop-color="var(--bp-c)" stop-opacity=".45"/><stop offset="1" stop-color="var(--bp-c)" stop-opacity="0"/></radialGradient></defs>
      <ellipse class="glow" cx="130" cy="150" rx="110" ry="16" fill="url(#bpglow)"/>
      <ellipse cx="130" cy="156" rx="100" ry="6" fill="#000" opacity=".25"/>
      <g class="cuff">
        <path d="M30 40Q30 22 50 22H206Q236 22 240 60V112Q236 150 206 150H50Q30 150 30 132Z" fill="url(#bpfab)"/>
        <path d="M30 40Q30 22 50 22H206Q236 22 240 60V112Q236 150 206 150H50Q30 150 30 132Z" fill="url(#bpweave)"/>
        <ellipse cx="228" cy="86" rx="12" ry="56" fill="#0d0e10"/><ellipse cx="228" cy="86" rx="7" ry="44" fill="#050506"/>
        <path d="M38 34H204Q226 34 230 62" fill="none" stroke="#5b616b" stroke-width=".8" stroke-dasharray="3 2"/>
        <path d="M38 140H204Q226 140 230 112" fill="none" stroke="#5b616b" stroke-width=".8" stroke-dasharray="3 2"/>
      </g>
      <rect x="22" y="52" width="178" height="68" rx="13" fill="url(#bpbody)"/>
      <rect x="22" y="52" width="178" height="68" rx="13" fill="none" stroke="#fff" stroke-opacity=".18"/>
      <rect x="30" y="58" width="114" height="46" rx="6" class="lcdbg"/>
      <rect x="30" y="58" width="114" height="10" rx="6" fill="#fff" opacity=".04"/>
      ${SCREEN(37, 68, 20, 11)}
      <rect x="152" y="94" width="40" height="15" rx="7.5" fill="none" stroke="${txt}" stroke-width=".9"/><text x="172" y="104" text-anchor="middle" fill="${txt}" style="font:600 5.6px system-ui,sans-serif">START/STOP</text>
      <circle cx="160" cy="72" r="5" fill="none" stroke="${txt}" stroke-width=".9"/><path d="M157.5 72h5M160 69.5v5" stroke="${txt}" stroke-width=".8"/>
      <text x="30" y="115" fill="${txt}" style="font:700 6.5px system-ui,sans-serif">BP</text>
    </svg>`;
  };

  // tensiomètre classique : boîtier à écran LCD, tuyau, brassard séparé
  const CLASSIC = (fin) => {
    const w = fin === 'white', body = w ? ['#fbfcfd', '#d9dde2'] : ['#3a3e45', '#17191c'], txt = w ? '#7d858f' : '#c3c8cf';
    const lcdbg = w ? '#c4d1bf' : '#07090b', lcdc = w ? '#1d2b23' : '#9cc3ea';
    return `<svg viewBox="0 0 260 170" style="--bp-lcd:${lcdc}"><defs>
      <linearGradient id="bpfab2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d424a"/><stop offset="1" stop-color="#16181b"/></linearGradient>
      <linearGradient id="bpbody2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${body[0]}"/><stop offset="1" stop-color="${body[1]}"/></linearGradient>
      <radialGradient id="bpglow2"><stop offset="0" stop-color="var(--bp-c)" stop-opacity=".45"/><stop offset="1" stop-color="var(--bp-c)" stop-opacity="0"/></radialGradient></defs>
      <ellipse class="glow" cx="120" cy="152" rx="115" ry="15" fill="url(#bpglow2)"/>
      <ellipse cx="80" cy="153" rx="64" ry="5" fill="#000" opacity=".25"/><ellipse cx="208" cy="153" rx="44" ry="5" fill="#000" opacity=".25"/>
      <path class="hose" d="M132 62C170 50 150 118 186 108"/><path class="hosehl" d="M132 61C170 49 150 117 186 107"/>
      <path class="press" d="M132 62C170 50 150 118 186 108"/>
      <g class="cuff">
        <path d="M170 58Q170 46 182 46H236Q248 46 248 58V140Q248 150 236 150H182Q170 150 170 140Z" fill="url(#bpfab2)"/>
        <rect x="178" y="56" width="62" height="40" rx="5" fill="#2b2f35" stroke="#555b64" stroke-width=".7" stroke-dasharray="2 1.5"/>
        <path d="M176 118H242" stroke="#7b828c" stroke-width=".8"/><circle cx="186" cy="108" r="3.4" fill="#16181b" stroke="#555b64" stroke-width=".8"/>
        <text x="209" y="134" text-anchor="middle" fill="#8d949e" style="font:700 6px system-ui,sans-serif">▲ ARTERY</text>
      </g>
      <path d="M22 44Q22 28 38 28H122Q138 28 138 44V136Q138 150 124 150H36Q22 150 22 136Z" fill="url(#bpbody2)"/>
      <path d="M22 44Q22 28 38 28H122Q138 28 138 44V136Q138 150 124 150H36Q22 150 22 136Z" fill="none" stroke="#fff" stroke-opacity=".2"/>
      <rect x="32" y="38" width="96" height="74" rx="7" fill="${lcdbg}"/>
      <text class="lcds" x="38" y="51">SYS</text><text class="lcds" x="38" y="57" style="font-size:4.5px">mmHg</text>
      <text class="lcds" x="38" y="80">DIA</text><text class="lcds" x="38" y="86" style="font-size:4.5px">mmHg</text>
      <text class="lcd res" id="bpsys" x="122" y="70" text-anchor="end" style="font-size:27px">---</text>
      <text class="lcd res" id="bpdia" x="122" y="96" text-anchor="end" style="font-size:22px">---</text>
      <path class="heart" transform="translate(38 100) scale(.62)" d="M6 10.5 1.4 6A3 3 0 0 1 6 2.2 3 3 0 0 1 10.6 6Z"/>
      <text class="lcds" x="48" y="107" style="font-size:5px">PULSE/min</text><text class="lcd" id="bppul" x="122" y="108" text-anchor="end" style="font-size:11px">--</text>
      <text class="lcds" id="bptime" x="80" y="45" text-anchor="middle" style="font-size:5px"></text>
      <circle cx="80" cy="130" r="9" fill="#2f80ed"/><circle cx="80" cy="130" r="9" fill="none" stroke="#fff" stroke-opacity=".35"/>
      <path d="M77.6 126.4v7.2l6-3.6z" fill="#fff"/>
      <rect x="44" y="126" width="16" height="7" rx="3.5" fill="none" stroke="${txt}" stroke-width=".8"/><rect x="100" y="126" width="16" height="7" rx="3.5" fill="none" stroke="${txt}" stroke-width=".8"/>
      <text x="80" y="146" text-anchor="middle" fill="${txt}" style="font:600 5px system-ui,sans-serif">START/STOP</text>
    </svg>`;
  };

  // photo du Checkme BP2 Connect (511 × 403 px) : écran effacé, valeurs redessinées dans l'inclinaison de l'écran (-13°)
  const PHOTO = () => `<svg viewBox="0 0 260 170"><defs><radialGradient id="bpglow3"><stop offset="0" stop-color="var(--bp-c)" stop-opacity=".45"/><stop offset="1" stop-color="var(--bp-c)" stop-opacity="0"/></radialGradient></defs>
      <ellipse class="glow" cx="130" cy="154" rx="112" ry="14" fill="url(#bpglow3)"/>
      <g transform="translate(22 0) scale(.4227)"><g class="cuff"><image href="${PH.img.bp2}" width="511" height="403"/></g>
        <g transform="translate(249.5 130.5) rotate(-13)">
          <text class="lcds" id="bptime" x="1" y="-15" style="font-size:9px"></text>
          <text class="lcd res" id="bpval" x="0" y="14" style="font-size:26px;font-family:system-ui,sans-serif;font-weight:600">--/--</text>
          <path class="heart" transform="translate(108 -13)" d="M6 10.5 1.4 6A3 3 0 0 1 6 2.2 3 3 0 0 1 10.6 6Z" style="fill:var(--bp-lcd)"/>
          <text class="lcd" id="bppul" x="105" y="14" style="font-size:17px;font-family:system-ui,sans-serif;font-weight:600">--</text>
        </g></g></svg>`;

  const TILES = [
    // [tuile, icône, option qui l'affiche]
    ['pulse', 'mdi:heart-pulse', 'show_pulse'], ['map', 'mdi:gauge', 'show_map'], ['pulse_pressure', 'mdi:arrow-expand-vertical', 'show_pulse_pressure'],
    ['irregular', 'mdi:heart-flash', 'show_irregular'], ['battery', 'mdi:battery', 'show_battery'], ['rssi', 'mdi:bluetooth', 'show_rssi'], ['last', 'mdi:clock-outline', 'show_last'],
  ];

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceBloodPressureCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), f = (re) => ids.find((i) => i.startsWith('sensor.') && re.test(i)) || '';
      const o = { entity_systolic: f(/systol/i), entity_diastolic: f(/diastol/i), entity_pulse: f(/(bp|blood|pressure|tension|bp2).*(pulse|heart_rate|pouls)|(pulse|heart_rate).*(bp|bp2)/i) };
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { style: 'photo', finish: 'black', guideline: 'esh', show_status: true, show_trend: true, show_scale: true, recent_minutes: 10, trend_days: 30, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    disconnectedCallback() { cancelAnimationFrame(this._raf); clearTimeout(this._wt); this._raf = 0; this._measuring = false; if (this._card) this._card.classList.remove('meas', 'blink'); }
    connectedCallback() { if (this._built && this._hass) { this._seen = undefined; this._render(); } }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[window.applianceLang(T, this._c, this._hass)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _n(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isFinite(v) ? v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: d }) : '--'; }
    _days() { const d = Number(this._c.trend_days); return d > 0 && d <= 3650 ? d : 30; }
    _anim() { return this._c.animations !== false; }
    _g() { return GUIDES[this._c.guideline] || GUIDES.esh; }

    _build() {
      const c = this._c, root = this._ensureRoot(), g = this._g();
      const ill = c.style === 'cuff' ? CUFF(c.finish) : c.style === 'classic' ? CLASSIC(c.finish) : PHOTO();
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="bptitle"></div><div class="badge" id="bpbadge"></div></div>
        <div class="sub"><span id="bpago"></span><span class="irr" id="bpirr"></span></div>
        <div class="stage"><div class="dev" id="bpdev" role="img" aria-label="${esc(c.name || this._t('name'))}">${ill}</div>
          <div class="side"><svg viewBox="0 0 130 112">
            <text class="tl" id="bptl" x="4" y="8"></text><text class="lg" x="126" y="8" text-anchor="end"><tspan fill="#ff7043">SYS</tspan> <tspan fill="#42a5f5">DIA</tspan></text>
            <line class="grid" x1="4" y1="16" x2="126" y2="16"/><line class="grid" x1="4" y1="104" x2="126" y2="104"/>
            <line class="ref" id="bpref1" x1="4" x2="126"/><line class="ref" id="bpref2" x1="4" x2="126"/>
            <text class="tl" id="bphi" x="4" y="23"></text><text class="tl" id="bplo" x="4" y="101"></text>
            <path class="ls" id="bpls"/><path class="ld" id="bpld"/><g id="bppts"></g></svg></div></div>
        <div class="scale"><div class="bars">${g.keys.map((k, i) => `<i style="background:${g.col[i]}"></i>`).join('')}</div><div class="mark" id="bpmark"></div><div class="cat" id="bpcat"></div></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${window.applianceIcon ? window.applianceIcon(c, k, ic) : ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      this._card = root.querySelector('ha-card'); this._built = true;
      window.applianceBindIllus(this, root.getElementById('bpdev'), () => this._more(c.entity_systolic));
      root.querySelector('.side').addEventListener('click', () => this._more(c.entity_systolic));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k; this._more(c[{ pulse: 'entity_pulse', map: 'entity_map', pulse_pressure: 'entity_pulse_pressure', irregular: 'entity_irregular', battery: 'entity_battery', rssi: 'entity_rssi', last: 'entity_last_measurement' }[k]] || c.entity_systolic);
      }));
      this._seen = undefined; this._histAt = 0; this._hist = null; this._drawnKey = '';
    }

    // dernière mesure : entités, sinon mémorisée dans le navigateur, sinon dernière valeur de l'historique
    _reading() {
      const c = this._c, key = `appliance-bp:${c.entity_systolic || ''}`;
      let r = { sys: this._n(c.entity_systolic), dia: this._n(c.entity_diastolic), pul: this._n(c.entity_pulse), t: NaN, retained: false };
      const ts = this._st(c.entity_last_measurement);
      const changed = [c.entity_systolic, c.entity_diastolic, c.entity_pulse].map((id) => this._st(id)).filter(Boolean).map((e) => Date.parse(e.last_changed || e.last_updated)).filter(isFinite);
      r.t = this._ok(ts) ? Date.parse(ts.state) : changed.length ? Math.max(...changed) : NaN;
      if (isFinite(r.sys) && isFinite(r.dia)) {
        // the monitor was off or Home Assistant restarted: the same values come back with a new date. Without a date sensor, the known measurement keeps its own
        if (!this._ok(ts)) { let p = null; try { p = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { p = null; } if (p && p.t && p.sys === r.sys && p.dia === r.dia && (p.pul ?? null) === (isFinite(r.pul) ? r.pul : null) && p.t < r.t) r.t = p.t; }
        try { localStorage.setItem(key, JSON.stringify(r)); } catch (e) { /* stockage indisponible */ } return r; }
      let m = null; try { m = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { m = null; }
      if (!m && this._hist && this._hist.sys.length && this._hist.dia.length) { const a = this._hist.sys.at(-1), b = this._hist.dia.at(-1); m = { sys: a.v, dia: b.v, pul: this._hist.pul.length ? this._hist.pul.at(-1).v : NaN, t: a.t }; }
      return m ? { sys: Number(m.sys), dia: Number(m.dia), pul: m.pul == null ? NaN : Number(m.pul), t: m.t == null ? NaN : Number(m.t), retained: true } : r;
    }
    _measuringNow() { const s = this._st(this._c.entity_measuring); return !!s && /^(on|true|measuring|running|inflating|active|mesure|en cours|1)$/i.test(String(s.state).trim()); }

    _setScreen(sys, dia, pul) {
      const r = this._root, v = (x) => (isFinite(x) ? String(Math.round(x)) : '--');
      const val = r.getElementById('bpval'); if (val) val.textContent = `${v(sys)}/${v(dia)}`;
      const sy = r.getElementById('bpsys'); if (sy) { sy.textContent = isFinite(sys) ? v(sys) : '---'; r.getElementById('bpdia').textContent = isFinite(dia) ? v(dia) : '---'; }
      r.getElementById('bppul').textContent = v(pul);
    }
    // séquence de mesure : la pression monte au-dessus de la systolique puis redescend, le résultat clignote
    _measure(rd, loop) {
      const card = this._card; cancelAnimationFrame(this._raf); clearTimeout(this._wt);
      if (!this._anim()) { this._setScreen(rd.sys, rd.dia, rd.pul); return; }
      this._measuring = true; card.classList.remove('blink'); card.classList.add('meas');
      const top = (isFinite(rd.sys) ? rd.sys : 120) + 30, end = isFinite(rd.dia) ? rd.dia : 70, t0 = performance.now(), D1 = 1500, D2 = 1700;
      const step = (now) => {
        const k = now - t0, p = k < D1 ? top * (1 - Math.pow(1 - k / D1, 2)) : top - (top - end) * Math.min(1, (k - D1) / D2);
        const val = this._root.getElementById('bpval'); if (val) val.textContent = String(Math.round(p));
        const sy = this._root.getElementById('bpsys'); if (sy) { sy.textContent = String(Math.round(p)); this._root.getElementById('bpdia').textContent = '---'; }
        this._root.getElementById('bppul').textContent = '--';
        if (k < D1 + D2 && (this._measuring)) this._raf = requestAnimationFrame(step);
        else if (loop && this._measuringNow()) { this._measure(rd, true); }
        else { this._measuring = false; if (this._hass) this._render(); card.classList.remove('meas'); this._setScreen(rd.sys, rd.dia, rd.pul); card.classList.add('blink'); this._wt = setTimeout(() => card.classList.remove('blink'), 1200); }
      };
      this._raf = requestAnimationFrame(step);
    }

    _ago(ms) {
      const m = Math.round(ms / 60000);
      if (m < 1) return this._t('just_now'); if (m < 60) return this._t('min_ago').replace('{n}', m);
      const h = Math.round(m / 60); if (h < 36) return this._t('h_ago').replace('{n}', h);
      return this._t('d_ago').replace('{n}', Math.round(h / 24));
    }

    // historique systolique / diastolique / pouls : une valeur par changement d'état
    _fetchHist() {
      const c = this._c, h = this._hass, ids = [c.entity_systolic, c.entity_diastolic, c.entity_pulse].filter(Boolean);
      if (!c.entity_systolic || c.show_trend === false || this._histBusy || Date.now() - this._histAt < 15 * 60000 || !h || typeof h.callWS !== 'function') return;
      this._histBusy = true; this._histAt = Date.now();
      const end = Date.now(), start = end - this._days() * 86400e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((res) => {
          const pts = (id) => ((res && res[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: parseFloat(p.s) })).filter((p) => isFinite(p.t) && isFinite(p.v) && p.v > 0);
          this._hist = { sys: pts(c.entity_systolic), dia: pts(c.entity_diastolic), pul: c.entity_pulse ? pts(c.entity_pulse) : [] };
        })
        .catch(() => { this._hist = null; })
        .finally(() => { this._histBusy = false; this._drawnKey = ''; if (this._hass) this._render(); });
    }
    _drawTrend(rd) {
      const r = this._root, c = this._c, card = this._card, H = this._hist || { sys: [], dia: [] };
      const S = H.sys.slice(), D = H.dia.slice();
      if (isFinite(rd.sys) && (!S.length || S.at(-1).v !== rd.sys)) S.push({ t: isFinite(rd.t) ? rd.t : Date.now(), v: rd.sys });
      if (isFinite(rd.dia) && (!D.length || D.at(-1).v !== rd.dia)) D.push({ t: isFinite(rd.t) ? rd.t : Date.now(), v: rd.dia });
      const show = c.show_trend !== false && S.length >= 2;
      card.classList.toggle('notrend', !show); if (!show) return;
      const key = S.map((p) => p.v).join() + '|' + D.map((p) => p.v).join(); if (key === this._drawnKey) return; this._drawnKey = key;
      const all = S.concat(D), t0 = Math.min(...all.map((p) => p.t)), t1 = Math.max(...all.map((p) => p.t), t0 + 1);
      const lo = Math.min(60, ...D.map((p) => p.v)) - 5, hi = Math.max(140, ...S.map((p) => p.v)) + 5;
      const X = (t) => 6 + ((t - t0) / (t1 - t0)) * 118, Y = (v) => 102 - ((v - lo) / (hi - lo)) * 84;
      const path = (P) => P.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(' ');
      r.getElementById('bpls').setAttribute('d', path(S)); r.getElementById('bpld').setAttribute('d', path(D));
      const dots = (P, cl) => P.slice(-40).map((p) => `<circle class="${cl}" cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="1.5"/>`).join('');
      r.getElementById('bppts').innerHTML = dots(S, 'ps') + dots(D, 'pd');
      // repères 120 / 80 mmHg (limite de la tension optimale)
      [['bpref1', 120], ['bpref2', 80]].forEach(([id, v]) => { const e = r.getElementById(id); e.setAttribute('y1', Y(v).toFixed(1)); e.setAttribute('y2', Y(v).toFixed(1)); });
      r.getElementById('bphi').textContent = Math.round(hi); r.getElementById('bplo').textContent = Math.round(lo);
      r.getElementById('bptl').textContent = this._t('trend').replace('{n}', this._days());
      card.classList.remove('drawn'); void card.offsetWidth; card.classList.add('drawn');
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, g = this._g(), rd = this._reading();
      const has = isFinite(rd.sys) && isFinite(rd.dia), since = isFinite(rd.t) ? Date.now() - rd.t : NaN, measNow = this._measuringNow();
      const cat = catOf(g, rd.sys, rd.dia), col = cat >= 0 ? g.col[cat] : '#8b929b';
      card.style.setProperty('--bp-c', col);
      const irr = this._st(c.entity_irregular), irrOn = this._ok(irr) && /^(on|true|yes|1|detected|irregular)$/i.test(String(irr.state).trim());
      card.className = `${has ? '' : 'none'}${rd.retained ? ' retained' : ''}${has && isFinite(since) && since < Number(c.recent_minutes) * 60000 ? ' recent' : ''}${irrOn ? ' irregular' : ''}`
        + `${c.show_scale === false ? ' noscale' : ''}${this._anim() ? '' : ' noanim'}${c.compact === true ? ' compact' : ''}${this._measuring ? ' meas' : ''}${measNow ? ' measloop' : ''}${card.classList.contains('notrend') ? ' notrend' : ''}`;
      // nouvelle mesure (signature des valeurs) ou mesure en cours : animation ; sinon écran fixe
      const sig = `${rd.sys}|${rd.dia}|${rd.t}`;
      if (measNow && !this._measuring) this._measure(rd, true);
      else if (sig !== this._seen) { const first = this._seen === undefined; this._seen = sig; if (has && !rd.retained && !first) this._measure(rd, false); else if (!this._measuring) this._setScreen(rd.sys, rd.dia, rd.pul); if (first && !has) this._setScreen(NaN, NaN, NaN); }
      else if (!this._measuring) this._setScreen(rd.sys, rd.dia, rd.pul);

      card.classList.toggle('meas', !!this._measuring);
      r.getElementById('bptitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('bpbadge');
      badge.textContent = measNow || this._measuring ? this._t('measuring') : has ? this._l(`cat_${g.keys[cat]}`) : this._t('no_data');
      badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('bpago').textContent = isFinite(since) && has ? `${this._t('last')} ${this._ago(since)}${rd.retained ? ` · ${this._t('retained')}` : ''}` : '';
      r.getElementById('bpirr').textContent = irrOn ? `⚠ ${this._t('irregular_yes')}` : '';
      const tm = r.getElementById('bptime');
      if (tm) tm.textContent = isFinite(rd.t) ? new Date(rd.t).toLocaleString(window.applianceLocale(c, this._hass), { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : '';

      // échelle de classification
      r.querySelectorAll('.bars i').forEach((el, i) => el.classList.toggle('on', i === cat));
      const mk = r.getElementById('bpmark'); if (cat >= 0) mk.style.left = `${((cat + 0.5) / g.keys.length) * 100}%`;
      r.getElementById('bpcat').textContent = has ? `${Math.round(rd.sys)}/${Math.round(rd.dia)} mmHg · ${this._l(`cat_${g.keys[cat]}`)}` : '';

      this._fetchHist(); this._drawTrend(rd);

      const map = isFinite(this._n(c.entity_map)) ? this._n(c.entity_map) : has ? rd.dia + (rd.sys - rd.dia) / 3 : NaN;
      const pp = isFinite(this._n(c.entity_pulse_pressure)) ? this._n(c.entity_pulse_pressure) : has ? rd.sys - rd.dia : NaN;
      const bat = this._n(c.entity_battery), rssi = this._n(c.entity_rssi);
      const V = {
        pulse: [c.entity_pulse && isFinite(rd.pul), this._fmt(rd.pul), 'bpm'], map: [has, this._fmt(map), 'mmHg'], pulse_pressure: [has, this._fmt(pp), 'mmHg'],
        irregular: [!!c.entity_irregular, this._ok(irr) ? this._t(irrOn ? 'irregular_yes' : 'irregular_no') : '--', ''],
        battery: [!!c.entity_battery, this._fmt(bat), this._unit(c.entity_battery, '%')], rssi: [!!c.entity_rssi, this._fmt(rssi), this._unit(c.entity_rssi, 'dBm')],
        last: [has && isFinite(rd.t), isFinite(rd.t) ? new Date(rd.t).toLocaleString(window.applianceLocale(c, this._hass), new Date(rd.t).toDateString() === new Date().toDateString() ? { hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'short' }) : '--', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, u] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = u ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceBloodPressureCardEditor extends HTMLElement {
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
      this._form.hass = this._hass; this._form.data = { style: 'photo', finish: 'black', guideline: 'esh', ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { type: 'grid', name: '', schema: [sel('style', ['photo', 'cuff', 'classic']), sel('finish', ['black', 'white']), sel('guideline', ['esh', 'aha'])] },
        ent('entity_systolic'), ent('entity_diastolic'), ent('entity_pulse'),
        ent('entity_measuring', ['binary_sensor', 'sensor', 'switch', 'input_boolean']), ent('entity_irregular', ['binary_sensor', 'sensor']),
        ent('entity_map'), ent('entity_pulse_pressure'), ent('entity_battery'), ent('entity_rssi'), ent('entity_last_measurement'),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        { type: 'grid', name: '', schema: [num('trend_days', 7, 365, 1, 30), num('recent_minutes', 1, 240, 1, 10, 'min')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_trend'), bool('show_scale'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeLabel = (s) => { const l = window.applianceLang(T, this._c, this._hass); return T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  if (!(window.__acHasReal||customElements.get.bind(customElements))(TAG + '-editor')) (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceBloodPressureCardEditor);

  window.applianceDefine(TAG, ApplianceBloodPressureCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Tensiomètre (Checkme BP2, Withings, Omron…) : photo ou dessin (brassard tout-en-un ou classique), mesure animée, classification ESH / AHA, courbe 30 jours, dernière mesure conservée.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/blood-pressure.md',
  });
})();
