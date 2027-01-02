/* Carte « Climat de la pièce » — custom:appliance-room-climate-card
 * Carte compacte : température, humidité, tendance sur 1 h, courbe des 24 h, thermomètre et goutte animés,
 * badge de confort (seuils réglables), alertes de seuil, point de rosée, risque de moisissure / condensation,
 * conseil d'aération (capteurs extérieurs), fenêtre ouverte (capteur ou chute brutale de température),
 * batterie faible du capteur. Un clic ouvre un pop-up d'historique (24 h / 7 jours / 30 jours,
 * température, humidité ou les deux) lu dans les statistiques long terme de Home Assistant.
 * Calculs internes en °C, affichage dans l'unité choisie (window.applianceTemp, voir editor-labels.js).
 */
(() => {
  const TAG = 'appliance-room-climate-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  function tpBody(side) {
    return `<svg role="img" aria-label="SONOFF TP-WGZBA" data-view="${side?'side':'front'}" viewBox="0 0 200 164">
      <defs>
        <linearGradient id="tpBody" x2=".8" y2="1"><stop stop-color="#f1f1f2"/><stop offset=".48" stop-color="#dededf"/><stop offset="1" stop-color="#c8c8ca"/></linearGradient>
        <radialGradient id="tpDial"><stop stop-color="#f0f0f1"/><stop offset=".8" stop-color="#e5e5e5"/><stop offset=".87" stop-color="#c4c4c5"/><stop offset=".93" stop-color="#fafafa"/><stop offset="1" stop-color="#a9aaab"/></radialGradient>
      </defs>
      <g transform="${side?'matrix(.85 .055 0 .93 6 0)':'translate(0 0)'}">
        ${side?'<rect x="48" y="6" width="142" height="145" rx="12" fill="#b7b7ba"/>':''}
        <rect x="28" y="9" width="144" height="144" rx="12" fill="url(#tpBody)" stroke="#b5b5b8"/>
        <path d="M31 118V23Q31 12 42 12H159" fill="none" stroke="white" opacity=".64"/>
        <defs><pattern id="tp-dots" width="2.3" height="2.3" patternUnits="userSpaceOnUse"><circle cx="1.15" cy="1.15" r="1.04" fill="#fff"/></pattern></defs>
        <text id="tp-current" x="100" y="75" font-family="monospace" font-size="29" font-weight="bold" fill="url(#tp-dots)" stroke="#747479" stroke-width=".45"></text>
        <ellipse cx="102" cy="130" rx="29" ry="27" fill="#88898e" opacity=".4"/>
        <circle cx="${side?94:100}" cy="125" r="27" fill="url(#tpDial)"/>
      </g></svg>`;
  }

  const T = {"en":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Current room temperature","flow_temp":"Flow temperature","circuit":"Heating circuit","pressure":"Pressure","st_display_rect":"Digital display (rectangle)","st_display_round":"Digital display (round)","name":"Room climate","comfort":"Comfortable","cool":"Cool","warm":"Warm","humid":"Humid","dry":"Dry","unavailable":"Unavailable","too_hot":"Too hot","too_cold":"Too cold","too_humid":"Too humid","too_dry":"Too dry","mold_risk":"Mould risk","condensation_risk":"Condensation risk","ventilate":"Air the room","air_dry":"outside air holds less water (absolute humidity)","air_cool":"outside air is cooler","window_open":"Window open","window_guess":"Window open? (sudden temperature drop)","window_drop_note":"Window open? −{n}° in 15 min","battery_low":"Low battery","outdoor":"Outside","dew_point":"Dew point","dew_point_room":"Room dew point","trend_1h":"Change over the last hour","stable":"stable","history":"History","close":"Close","both":"Both","temperature":"Temperature","humidity":"Humidity","h24":"24 h","d7":"7 days","d30":"30 days","current":"Now","average":"Average","min":"Min","max":"Max","loading":"Loading…","no_history":"No history available","ideal_zone":"Ideal zone","avg_short":"Avg","indoor":"Indoor","st_standard":"Standard","st_gauge":"Gauge","st_gradient":"Gradient","st_minimal":"Minimal","st_lcd":"Weather station","st_tile":"Mini tile","st_thermometer":"Large thermometer","st_gradient_ring":"Gradient ring","st_double_ring":"Double ring","st_dial":"Needle dial","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (legacy display illustration)","st_tado_v3":"Tado V3+ (white, dot matrix)","st_tado_x":"Tado X (black)","shelly_white":"White case","shelly_black":"Black case","shelly_normal":"Standard e-ink (dark on light)","shelly_inverted":"Inverted e-ink (light on dark)","st_nest":"Google Nest","heating_now":"Heating","st_bars":"Bars","lcd_auto":"Automatic (green by day, blue in dark mode)","lcd_green":"Green","lcd_blue":"Blue","lcd_amber":"Amber","tap_history":"History pop-up","tap_more_info":"Entity details","tap_navigate":"Open a page","tap_none":"Nothing","target":"Target","thermostat_off":"Thermostat off","heating":"heating","cooling":"cooling","compare":"Compare","yesterday":"Yesterday","previous":"Previous period","fan_mode":"Fan mode","preset_mode":"Preset","valve":"Valve","out_name":"Outside","out_frost":"Frost","out_cold":"Cold","out_mild":"Mild","out_warm":"Warm","out_hot":"Very hot","view":"View","v_front":"Front","v_side":"Side","unknown":"Unknown","partial":"Partial data","reading":"Measurements"},"cs":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Aktuální teplota v místnosti","flow_temp":"Teplota přívodu","circuit":"Topný okruh","pressure":"Tlak","st_display_rect":"Digitální displej (obdélníkový)","st_display_round":"Digitální displej (kulatý)","name":"Klima v místnosti","comfort":"Příjemně","cool":"Chladno","warm":"Teplo","humid":"Vlhko","dry":"Sucho","unavailable":"Nedostupné","too_hot":"Příliš horko","too_cold":"Příliš chladno","too_humid":"Příliš vlhko","too_dry":"Příliš sucho","mold_risk":"Riziko plísně","condensation_risk":"Riziko kondenzace","ventilate":"Vyvětrejte","air_dry":"venkovní vzduch obsahuje méně vody (absolutní vlhkost)","air_cool":"venkovní vzduch je chladnější","window_open":"Otevřené okno","window_guess":"Otevřené okno? (náhlý pokles teploty)","window_drop_note":"Otevřené okno? −{n}° za 15 min","battery_low":"Slabá baterie","outdoor":"Venku","dew_point":"Rosný bod","dew_point_room":"Rosný bod místnosti","trend_1h":"Změna za poslední hodinu","stable":"stabilní","history":"Historie","close":"Zavřít","both":"Obojí","temperature":"Teplota","humidity":"Vlhkost","h24":"24 h","d7":"7 dní","d30":"30 dní","current":"Nyní","average":"Průměr","min":"Min","max":"Max","loading":"Načítání…","no_history":"Historie není k dispozici","ideal_zone":"Ideální zóna","avg_short":"Prům.","indoor":"Uvnitř","st_standard":"Standardní","st_gauge":"Ručičkový","st_gradient":"Přechod","st_minimal":"Minimální","st_lcd":"Meteostanice","st_tile":"Mini dlaždice","st_thermometer":"Velký teploměr","st_gradient_ring":"Barevný prstenec","st_double_ring":"Dvojitý prstenec","st_dial":"Ručičkový číselník","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (původní ilustrace displeje)","st_tado_v3":"Tado V3+ (bílý, bodová matice)","st_tado_x":"Tado X (černý)","shelly_white":"Bílý kryt","shelly_black":"Černý kryt","shelly_normal":"Standardní e-ink (tmavé na světlém)","shelly_inverted":"Invertovaný e-ink (světlé na tmavém)","st_nest":"Google Nest","heating_now":"Topí","st_bars":"Sloupce","lcd_auto":"Automaticky (ve dne zelená, v tmavém režimu modrá)","lcd_green":"Zelená","lcd_blue":"Modrá","lcd_amber":"Jantarová","tap_history":"Okno s historií","tap_more_info":"Detail entity","tap_navigate":"Otevřít stránku","tap_none":"Nic","target":"Cíl","thermostat_off":"Termostat vypnut","heating":"topí","cooling":"chladí","compare":"Porovnat","yesterday":"Včera","previous":"Předchozí období","fan_mode":"Režim ventilátoru","preset_mode":"Předvolba","valve":"Ventil","out_name":"Venku","out_frost":"Mráz","out_cold":"Zima","out_mild":"Mírně","out_warm":"Teplo","out_hot":"Velmi horko","view":"Pohled","v_front":"Zepředu","v_side":"Z boku","unknown":"Neznámé","partial":"Částečná data","reading":"Měření"},"da":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Aktuel rumtemperatur","flow_temp":"Fremløbstemperatur","circuit":"Varmekreds","pressure":"Lufttryk","st_display_rect":"Digitalt display (rektangulært)","st_display_round":"Digitalt display (rundt)","name":"Indeklima","comfort":"Behageligt","cool":"Køligt","warm":"Varmt","humid":"Fugtigt","dry":"Tørt","unavailable":"Utilgængelig","too_hot":"For varmt","too_cold":"For koldt","too_humid":"For fugtigt","too_dry":"For tørt","mold_risk":"Skimmelrisiko","condensation_risk":"Risiko for kondens","ventilate":"Luft ud","air_dry":"udeluften indeholder mindre vand (absolut fugtighed)","air_cool":"udeluften er køligere","window_open":"Vindue åbent","window_guess":"Vindue åbent? (pludseligt temperaturfald)","window_drop_note":"Vindue åbent? −{n}° på 15 min","battery_low":"Lavt batteri","outdoor":"Ude","dew_point":"Dugpunkt","dew_point_room":"Dugpunkt i rummet","trend_1h":"Ændring den seneste time","stable":"stabil","history":"Historik","close":"Luk","both":"Begge","temperature":"Temperatur","humidity":"Luftfugtighed","h24":"24 t","d7":"7 dage","d30":"30 dage","current":"Nu","average":"Gennemsnit","min":"Min","max":"Maks","loading":"Indlæser…","no_history":"Ingen historik tilgængelig","ideal_zone":"Ideel zone","avg_short":"Gns.","indoor":"Inde","st_standard":"Standard","st_gauge":"Måler","st_gradient":"Farveforløb","st_minimal":"Minimal","st_lcd":"Vejrstation","st_tile":"Miniflise","st_thermometer":"Stort termometer","st_gradient_ring":"Ring med farveforløb","st_double_ring":"Dobbelt ring","st_dial":"Viserskive","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (tidligere skærmillustration)","st_tado_v3":"Tado V3+ (hvid, punktmatrix)","st_tado_x":"Tado X (sort)","shelly_white":"Hvidt kabinet","shelly_black":"Sort kabinet","shelly_normal":"Standard e-ink (mørkt på lyst)","shelly_inverted":"Inverteret e-ink (lyst på mørkt)","st_nest":"Google Nest","heating_now":"Varmer","st_bars":"Søjler","lcd_auto":"Automatisk (grøn om dagen, blå i mørk tilstand)","lcd_green":"Grøn","lcd_blue":"Blå","lcd_amber":"Rav","tap_history":"Historik-pop-up","tap_more_info":"Entitetsdetaljer","tap_navigate":"Åbn en side","tap_none":"Intet","target":"Mål","thermostat_off":"Termostat slukket","heating":"varmer","cooling":"køler","compare":"Sammenlign","yesterday":"I går","previous":"Forrige periode","fan_mode":"Ventilatortilstand","preset_mode":"Forvalg","valve":"Ventil","out_name":"Ude","out_frost":"Frost","out_cold":"Koldt","out_mild":"Mildt","out_warm":"Varmt","out_hot":"Meget varmt","view":"Visning","v_front":"Forfra","v_side":"Fra siden","unknown":"Ukendt","partial":"Delvise data","reading":"Målinger"},"de":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Aktuelle Raumtemperatur","flow_temp":"Vorlauftemperatur","circuit":"Heizkreis","pressure":"Luftdruck","st_display_rect":"Digitalanzeige (rechteckig)","st_display_round":"Digitalanzeige (rund)","name":"Raumklima","comfort":"Behaglich","cool":"Kühl","warm":"Warm","humid":"Feucht","dry":"Trocken","unavailable":"Nicht verfügbar","too_hot":"Zu warm","too_cold":"Zu kalt","too_humid":"Zu feucht","too_dry":"Zu trocken","mold_risk":"Schimmelgefahr","condensation_risk":"Kondensationsgefahr","ventilate":"Lüften","air_dry":"Außenluft enthält weniger Wasser (absolute Feuchte)","air_cool":"Außenluft ist kühler","window_open":"Fenster offen","window_guess":"Fenster offen? (plötzlicher Temperaturabfall)","window_drop_note":"Fenster offen? −{n}° in 15 min","battery_low":"Batterie schwach","outdoor":"Außen","dew_point":"Taupunkt","dew_point_room":"Taupunkt Raum","trend_1h":"Änderung in der letzten Stunde","stable":"stabil","history":"Verlauf","close":"Schließen","both":"Beide","temperature":"Temperatur","humidity":"Luftfeuchtigkeit","h24":"24 h","d7":"7 Tage","d30":"30 Tage","current":"Aktuell","average":"Mittelwert","min":"Min","max":"Max","loading":"Wird geladen…","no_history":"Kein Verlauf verfügbar","ideal_zone":"Idealbereich","avg_short":"Mittel","indoor":"Innen","st_standard":"Standard","st_gauge":"Anzeige","st_gradient":"Verlauf","st_minimal":"Minimal","st_lcd":"Wetterstation","st_tile":"Mini-Kachel","st_thermometer":"Großes Thermometer","st_gradient_ring":"Farbverlaufsring","st_double_ring":"Doppelring","st_dial":"Zeigerinstrument","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (frühere Display-Illustration)","st_tado_v3":"Tado V3+ (weiß, Punktmatrix)","st_tado_x":"Tado X (schwarz)","shelly_white":"Weißes Gehäuse","shelly_black":"Schwarzes Gehäuse","shelly_normal":"Standard-E-Ink (dunkel auf hell)","shelly_inverted":"Invertiertes E-Ink (hell auf dunkel)","st_nest":"Google Nest","heating_now":"Heizt","st_bars":"Balken","lcd_auto":"Automatisch (tagsüber grün, dunkel blau)","lcd_green":"Grün","lcd_blue":"Blau","lcd_amber":"Bernstein","tap_history":"Verlaufs-Pop-up","tap_more_info":"Entitätsdetails","tap_navigate":"Seite öffnen","tap_none":"Nichts","target":"Soll","thermostat_off":"Thermostat aus","heating":"heizt","cooling":"kühlt","compare":"Vergleichen","yesterday":"Gestern","previous":"Vorheriger Zeitraum","fan_mode":"Lüftermodus","preset_mode":"Voreinstellung","valve":"Ventil","out_name":"Außen","out_frost":"Frost","out_cold":"Kalt","out_mild":"Mild","out_warm":"Warm","out_hot":"Sehr heiß","view":"Ansicht","v_front":"Vorne","v_side":"Seite","unknown":"Unbekannt","partial":"Teildaten","reading":"Messwerte"},"es":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Temperatura ambiente actual","flow_temp":"Temperatura de impulsión","circuit":"Circuito de calefacción","pressure":"Presión","st_display_rect":"Pantalla digital (rectangular)","st_display_round":"Pantalla digital (redonda)","name":"Clima de la habitación","comfort":"Confortable","cool":"Fresco","warm":"Cálido","humid":"Húmedo","dry":"Seco","unavailable":"No disponible","too_hot":"Demasiado calor","too_cold":"Demasiado frío","too_humid":"Demasiada humedad","too_dry":"Demasiado seco","mold_risk":"Riesgo de moho","condensation_risk":"Riesgo de condensación","ventilate":"Ventila la habitación","air_dry":"el aire exterior contiene menos agua (humedad absoluta)","air_cool":"el aire exterior está más fresco","window_open":"Ventana abierta","window_guess":"¿Ventana abierta? (caída brusca de temperatura)","window_drop_note":"¿Ventana abierta? −{n}° en 15 min","battery_low":"Batería baja","outdoor":"Exterior","dew_point":"Punto de rocío","dew_point_room":"Punto de rocío de la habitación","trend_1h":"Variación en la última hora","stable":"estable","history":"Historial","close":"Cerrar","both":"Ambos","temperature":"Temperatura","humidity":"Humedad","h24":"24 h","d7":"7 días","d30":"30 días","current":"Ahora","average":"Media","min":"Mín.","max":"Máx.","loading":"Cargando…","no_history":"Sin historial disponible","ideal_zone":"Zona ideal","avg_short":"Media","indoor":"Interior","st_standard":"Estándar","st_gauge":"Indicador","st_gradient":"Degradado","st_minimal":"Mínimo","st_lcd":"Estación meteorológica","st_tile":"Mini icono","st_thermometer":"Termómetro grande","st_gradient_ring":"Anillo degradado","st_double_ring":"Doble anillo","st_dial":"Dial de aguja","st_neon":"Neón","st_netatmo":"Netatmo","st_shelly":"Shelly (ilustración antigua de pantalla)","st_tado_v3":"Tado V3+ (blanco, matriz de puntos)","st_tado_x":"Tado X (negro)","shelly_white":"Carcasa blanca","shelly_black":"Carcasa negra","shelly_normal":"E-ink estándar (oscuro sobre claro)","shelly_inverted":"E-ink invertido (claro sobre oscuro)","st_nest":"Google Nest","heating_now":"Calentando","st_bars":"Barras","lcd_auto":"Automático (verde de día, azul en modo oscuro)","lcd_green":"Verde","lcd_blue":"Azul","lcd_amber":"Ámbar","tap_history":"Ventana de historial","tap_more_info":"Detalles de la entidad","tap_navigate":"Abrir una página","tap_none":"Nada","target":"Objetivo","thermostat_off":"Termostato apagado","heating":"calefacción","cooling":"refrigeración","compare":"Comparar","yesterday":"Ayer","previous":"Periodo anterior","fan_mode":"Modo de ventilador","preset_mode":"Preajuste","valve":"Válvula","out_name":"Exterior","out_frost":"Helada","out_cold":"Frío","out_mild":"Templado","out_warm":"Cálido","out_hot":"Mucho calor","view":"Vista","v_front":"Frente","v_side":"Lateral","unknown":"Desconocido","partial":"Datos parciales","reading":"Mediciones"},"fr":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Température ambiante actuelle","flow_temp":"Température de départ","circuit":"Circuit de chauffage","pressure":"Pression","st_display_rect":"Afficheur numérique (rectangle)","st_display_round":"Afficheur numérique (rond)","name":"Climat pièce","comfort":"Confort","cool":"Frais","warm":"Chaud","humid":"Humide","dry":"Sec","unavailable":"Indisponible","too_hot":"Trop chaud","too_cold":"Trop froid","too_humid":"Trop humide","too_dry":"Trop sec","mold_risk":"Risque de moisissure","condensation_risk":"Risque de condensation","ventilate":"Aérer","air_dry":"l'air extérieur contient moins d'eau (humidité absolue)","air_cool":"l'air extérieur est plus frais","window_open":"Fenêtre ouverte","window_guess":"Fenêtre ouverte ? (chute brutale de température)","window_drop_note":"Fenêtre ouverte ? −{n}° en 15 min","battery_low":"Batterie faible","outdoor":"Ext.","dew_point":"Rosée","dew_point_room":"Rosée de la pièce","trend_1h":"Évolution sur la dernière heure","stable":"stable","history":"Historique","close":"Fermer","both":"Les deux","temperature":"Température","humidity":"Humidité","h24":"24 h","d7":"7 jours","d30":"30 jours","current":"Actuelle","average":"Moyenne","min":"Min","max":"Max","loading":"Chargement…","no_history":"Aucun historique disponible","ideal_zone":"Zone idéale","avg_short":"Moy","indoor":"Intérieur","st_standard":"Standard","st_gauge":"Jauge","st_gradient":"Dégradé","st_minimal":"Minimal","st_lcd":"Station météo","st_tile":"Tuile mini","st_thermometer":"Grand thermomètre","st_gradient_ring":"Anneau dégradé","st_double_ring":"Double anneau","st_dial":"Cadran à aiguilles","st_neon":"Néon","st_netatmo":"Netatmo","st_shelly":"Shelly (ancienne illustration écran)","st_tado_v3":"Tado V3+ (blanc, matrice de points)","st_tado_x":"Tado X (noir)","shelly_white":"Boîtier blanc","shelly_black":"Boîtier noir","shelly_normal":"E-ink standard (sombre sur clair)","shelly_inverted":"E-ink inversé (clair sur sombre)","st_nest":"Google Nest","heating_now":"En chauffe","st_bars":"Barres","lcd_auto":"Automatique (vert le jour, bleu en sombre)","lcd_green":"Vert","lcd_blue":"Bleu","lcd_amber":"Ambre","tap_history":"Pop-up d'historique","tap_more_info":"Fiche de l'entité","tap_navigate":"Ouvrir une page","tap_none":"Rien","target":"Consigne","thermostat_off":"Thermostat éteint","heating":"chauffe","cooling":"refroidit","compare":"Comparer","yesterday":"Hier","previous":"Période précédente","fan_mode":"Ventilation","preset_mode":"Préréglage","valve":"Vanne","out_name":"Extérieur","out_frost":"Gel","out_cold":"Froid","out_mild":"Doux","out_warm":"Chaud","out_hot":"Très chaud","view":"Vue","v_front":"Face","v_side":"Côté","unknown":"Inconnu","partial":"Données partielles","reading":"Mesures"},"hu":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Jelenlegi szobahőmérséklet","flow_temp":"Előremenő hőmérséklet","circuit":"Fűtőkör","pressure":"Légnyomás","st_display_rect":"Digitális kijelző (téglalap)","st_display_round":"Digitális kijelző (kerek)","name":"Szobaklíma","comfort":"Kellemes","cool":"Hűvös","warm":"Meleg","humid":"Párás","dry":"Száraz","unavailable":"Nem elérhető","too_hot":"Túl meleg","too_cold":"Túl hideg","too_humid":"Túl párás","too_dry":"Túl száraz","mold_risk":"Penészveszély","condensation_risk":"Párakondenzáció veszélye","ventilate":"Szellőztess","air_dry":"a kinti levegő kevesebb vizet tartalmaz (abszolút páratartalom)","air_cool":"a kinti levegő hűvösebb","window_open":"Ablak nyitva","window_guess":"Ablak nyitva? (hirtelen hőmérséklet-esés)","window_drop_note":"Ablak nyitva? −{n}° 15 perc alatt","battery_low":"Alacsony akkuszint","outdoor":"Kint","dew_point":"Harmatpont","dew_point_room":"Szoba harmatpont","trend_1h":"Változás az utolsó órában","stable":"stabil","history":"Előzmények","close":"Bezárás","both":"Mindkettő","temperature":"Hőmérséklet","humidity":"Páratartalom","h24":"24 ó","d7":"7 nap","d30":"30 nap","current":"Most","average":"Átlag","min":"Min","max":"Max","loading":"Betöltés…","no_history":"Nincs elérhető előzmény","ideal_zone":"Ideális zóna","avg_short":"Átl","indoor":"Bent","st_standard":"Standard","st_gauge":"Műszer","st_gradient":"Gradiens","st_minimal":"Minimál","st_lcd":"Időjárás-állomás","st_tile":"Mini csempe","st_thermometer":"Nagy hőmérő","st_gradient_ring":"Gradiens gyűrű","st_double_ring":"Dupla gyűrű","st_dial":"Mutatós","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (korábbi kijelzőillusztráció)","st_tado_v3":"Tado V3+ (fehér, pontmátrix)","st_tado_x":"Tado X (fekete)","shelly_white":"Fehér ház","shelly_black":"Fekete ház","shelly_normal":"Normál e-ink (sötét világoson)","shelly_inverted":"Fordított e-ink (világos sötéten)","st_nest":"Google Nest","heating_now":"Fűtés","st_bars":"Sávok","lcd_auto":"Automatikus (zöld nappal, kék sötét módban)","lcd_green":"Zöld","lcd_blue":"Kék","lcd_amber":"Borostyán","tap_history":"Előzmények felugró","tap_more_info":"Entitás részletei","tap_navigate":"Oldal megnyitása","tap_none":"Semmi","target":"Cél","thermostat_off":"Termosztát ki","heating":"fűtés","cooling":"hűtés","compare":"Összehasonlítás","yesterday":"Tegnap","previous":"Előző időszak","fan_mode":"Ventilátor mód","preset_mode":"Előbeállítás","valve":"Szelep","out_name":"Kint","out_frost":"Fagy","out_cold":"Hideg","out_mild":"Enyhe","out_warm":"Meleg","out_hot":"Nagyon meleg","view":"Nézet","v_front":"Elölről","v_side":"Oldalról","unknown":"Ismeretlen","partial":"Részleges adatok","reading":"Mérések"},"it":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Temperatura ambiente attuale","flow_temp":"Temperatura di mandata","circuit":"Circuito di riscaldamento","pressure":"Pressione","st_display_rect":"Display digitale (rettangolare)","st_display_round":"Display digitale (rotondo)","name":"Clima della stanza","comfort":"Confortevole","cool":"Fresco","warm":"Caldo","humid":"Umido","dry":"Secco","unavailable":"Non disponibile","too_hot":"Troppo caldo","too_cold":"Troppo freddo","too_humid":"Troppo umido","too_dry":"Troppo secco","mold_risk":"Rischio muffa","condensation_risk":"Rischio condensa","ventilate":"Arieggia","air_dry":"l'aria esterna contiene meno acqua (umidità assoluta)","air_cool":"l'aria esterna è più fresca","window_open":"Finestra aperta","window_guess":"Finestra aperta? (calo improvviso di temperatura)","window_drop_note":"Finestra aperta? −{n}° in 15 min","battery_low":"Batteria scarica","outdoor":"Est.","dew_point":"Rugiada","dew_point_room":"Rugiada della stanza","trend_1h":"Andamento nell'ultima ora","stable":"stabile","history":"Storico","close":"Chiudi","both":"Entrambi","temperature":"Temperatura","humidity":"Umidità","h24":"24 h","d7":"7 giorni","d30":"30 giorni","current":"Attuale","average":"Media","min":"Min","max":"Max","loading":"Caricamento…","no_history":"Nessuno storico disponibile","ideal_zone":"Zona ideale","avg_short":"Med","indoor":"Interno","st_standard":"Standard","st_gauge":"Indicatore","st_gradient":"Sfumato","st_minimal":"Minimale","st_lcd":"Stazione meteo","st_tile":"Mini riquadro","st_thermometer":"Grande termometro","st_gradient_ring":"Anello sfumato","st_double_ring":"Doppio anello","st_dial":"Quadrante a lancette","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (illustrazione display precedente)","st_tado_v3":"Tado V3+ (bianco, a matrice di punti)","st_tado_x":"Tado X (nero)","shelly_white":"Custodia bianca","shelly_black":"Custodia nera","shelly_normal":"E-ink standard (scuro su chiaro)","shelly_inverted":"E-ink invertito (chiaro su scuro)","st_nest":"Google Nest","heating_now":"In riscaldamento","st_bars":"Barre","lcd_auto":"Automatico (verde di giorno, blu in modalità scura)","lcd_green":"Verde","lcd_blue":"Blu","lcd_amber":"Ambra","tap_history":"Pop-up dello storico","tap_more_info":"Scheda dell'entità","tap_navigate":"Apri una pagina","tap_none":"Niente","target":"Obiettivo","thermostat_off":"Termostato spento","heating":"riscalda","cooling":"raffresca","compare":"Confronta","yesterday":"Ieri","previous":"Periodo precedente","fan_mode":"Ventilazione","preset_mode":"Preimpostazione","valve":"Valvola","out_name":"Esterno","out_frost":"Gelo","out_cold":"Freddo","out_mild":"Mite","out_warm":"Caldo","out_hot":"Molto caldo","view":"Vista","v_front":"Fronte","v_side":"Lato","unknown":"Sconosciuto","partial":"Dati parziali","reading":"Misure"},"nb":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Nåværende romtemperatur","flow_temp":"Turtemperatur","circuit":"Varmekrets","pressure":"Lufttrykk","st_display_rect":"Digitalt display (rektangulært)","st_display_round":"Digitalt display (rundt)","name":"Romklima","comfort":"Komfortabelt","cool":"Kjølig","warm":"Varmt","humid":"Fuktig","dry":"Tørt","unavailable":"Utilgjengelig","too_hot":"For varmt","too_cold":"For kaldt","too_humid":"For fuktig","too_dry":"For tørt","mold_risk":"Fare for mugg","condensation_risk":"Fare for kondens","ventilate":"Luft ut","air_dry":"uteluften inneholder mindre vann (absolutt fuktighet)","air_cool":"uteluften er kjøligere","window_open":"Vindu åpent","window_guess":"Vindu åpent? (brått temperaturfall)","window_drop_note":"Vindu åpent? −{n}° på 15 min","battery_low":"Lavt batteri","outdoor":"Ute","dew_point":"Duggpunkt","dew_point_room":"Duggpunkt rom","trend_1h":"Endring siste time","stable":"stabil","history":"Historikk","close":"Lukk","both":"Begge","temperature":"Temperatur","humidity":"Fuktighet","h24":"24 t","d7":"7 dager","d30":"30 dager","current":"Nå","average":"Gjennomsnitt","min":"Min","max":"Maks","loading":"Laster…","no_history":"Ingen historikk tilgjengelig","ideal_zone":"Ideell sone","avg_short":"Snitt","indoor":"Inne","st_standard":"Standard","st_gauge":"Måler","st_gradient":"Gradient","st_minimal":"Minimal","st_lcd":"Værstasjon","st_tile":"Minifliser","st_thermometer":"Stort termometer","st_gradient_ring":"Gradientring","st_double_ring":"Dobbel ring","st_dial":"Viserinstrument","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (tidligere skjermillustrasjon)","st_tado_v3":"Tado V3+ (hvit, punktmatrise)","st_tado_x":"Tado X (svart)","shelly_white":"Hvitt kabinett","shelly_black":"Svart kabinett","shelly_normal":"Standard e-ink (mørkt på lyst)","shelly_inverted":"Invertert e-ink (lyst på mørkt)","st_nest":"Google Nest","heating_now":"Varmer","st_bars":"Søyler","lcd_auto":"Automatisk (grønn om dagen, blå i mørk modus)","lcd_green":"Grønn","lcd_blue":"Blå","lcd_amber":"Rav","tap_history":"Historikk-popup","tap_more_info":"Enhetsdetaljer","tap_navigate":"Åpne en side","tap_none":"Ingenting","target":"Mål","thermostat_off":"Termostat av","heating":"varmer","cooling":"kjøler","compare":"Sammenlign","yesterday":"I går","previous":"Forrige periode","fan_mode":"Viftemodus","preset_mode":"Forhåndsinnstilling","valve":"Ventil","out_name":"Ute","out_frost":"Frost","out_cold":"Kaldt","out_mild":"Mildt","out_warm":"Varmt","out_hot":"Svært varmt","view":"Visning","v_front":"Forfra","v_side":"Fra siden","unknown":"Ukjent","partial":"Delvise data","reading":"Målinger"},"nl":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Huidige kamertemperatuur","flow_temp":"Aanvoertemperatuur","circuit":"Verwarmingscircuit","pressure":"Luchtdruk","st_display_rect":"Digitaal display (rechthoekig)","st_display_round":"Digitaal display (rond)","name":"Binnenklimaat","comfort":"Comfortabel","cool":"Koel","warm":"Warm","humid":"Vochtig","dry":"Droog","unavailable":"Niet beschikbaar","too_hot":"Te warm","too_cold":"Te koud","too_humid":"Te vochtig","too_dry":"Te droog","mold_risk":"Schimmelrisico","condensation_risk":"Condensrisico","ventilate":"Ventileer","air_dry":"buitenlucht bevat minder water (absolute vochtigheid)","air_cool":"buitenlucht is koeler","window_open":"Raam open","window_guess":"Raam open? (plotselinge temperatuurdaling)","window_drop_note":"Raam open? −{n}° in 15 min","battery_low":"Batterij bijna leeg","outdoor":"Buiten","dew_point":"Dauwpunt","dew_point_room":"Dauwpunt kamer","trend_1h":"Verandering in het laatste uur","stable":"stabiel","history":"Geschiedenis","close":"Sluiten","both":"Beide","temperature":"Temperatuur","humidity":"Luchtvochtigheid","h24":"24 u","d7":"7 dagen","d30":"30 dagen","current":"Nu","average":"Gemiddeld","min":"Min","max":"Max","loading":"Laden…","no_history":"Geen geschiedenis beschikbaar","ideal_zone":"Ideale zone","avg_short":"Gem","indoor":"Binnen","st_standard":"Standaard","st_gauge":"Meter","st_gradient":"Verloop","st_minimal":"Minimaal","st_lcd":"Weerstation","st_tile":"Mini-tegel","st_thermometer":"Grote thermometer","st_gradient_ring":"Verloopring","st_double_ring":"Dubbele ring","st_dial":"Wijzerplaat","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (oude schermillustratie)","st_tado_v3":"Tado V3+ (wit, puntmatrix)","st_tado_x":"Tado X (zwart)","shelly_white":"Witte behuizing","shelly_black":"Zwarte behuizing","shelly_normal":"Standaard e-ink (donker op licht)","shelly_inverted":"Omgekeerde e-ink (licht op donker)","st_nest":"Google Nest","heating_now":"Verwarmt","st_bars":"Staven","lcd_auto":"Automatisch (overdag groen, donker blauw)","lcd_green":"Groen","lcd_blue":"Blauw","lcd_amber":"Amber","tap_history":"Geschiedenis-pop-up","tap_more_info":"Entiteitsdetails","tap_navigate":"Pagina openen","tap_none":"Niets","target":"Doel","thermostat_off":"Thermostaat uit","heating":"verwarmt","cooling":"koelt","compare":"Vergelijken","yesterday":"Gisteren","previous":"Vorige periode","fan_mode":"Ventilatormodus","preset_mode":"Voorinstelling","valve":"Ventiel","out_name":"Buiten","out_frost":"Vorst","out_cold":"Koud","out_mild":"Zacht","out_warm":"Warm","out_hot":"Zeer warm","view":"Aanzicht","v_front":"Voorkant","v_side":"Zijkant","unknown":"Onbekend","partial":"Gedeeltelijke gegevens","reading":"Metingen"},"pl":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Aktualna temperatura pokoju","flow_temp":"Temperatura zasilania","circuit":"Obieg grzewczy","pressure":"Ciśnienie","st_display_rect":"Wyświetlacz cyfrowy (prostokątny)","st_display_round":"Wyświetlacz cyfrowy (okrągły)","name":"Klimat pomieszczenia","comfort":"Komfortowo","cool":"Chłodno","warm":"Ciepło","humid":"Wilgotno","dry":"Sucho","unavailable":"Niedostępny","too_hot":"Za gorąco","too_cold":"Za zimno","too_humid":"Za wilgotno","too_dry":"Za sucho","mold_risk":"Ryzyko pleśni","condensation_risk":"Ryzyko kondensacji","ventilate":"Przewietrz pomieszczenie","air_dry":"powietrze na zewnątrz zawiera mniej wody (wilgotność bezwzględna)","air_cool":"powietrze na zewnątrz jest chłodniejsze","window_open":"Okno otwarte","window_guess":"Okno otwarte? (nagły spadek temperatury)","window_drop_note":"Okno otwarte? −{n}° w 15 min","battery_low":"Niski poziom baterii","outdoor":"Na zewnątrz","dew_point":"Punkt rosy","dew_point_room":"Punkt rosy pokoju","trend_1h":"Zmiana w ostatniej godzinie","stable":"stabilnie","history":"Historia","close":"Zamknij","both":"Oba","temperature":"Temperatura","humidity":"Wilgotność","h24":"24 h","d7":"7 dni","d30":"30 dni","current":"Teraz","average":"Średnia","min":"Min","max":"Maks","loading":"Ładowanie…","no_history":"Brak dostępnej historii","ideal_zone":"Strefa idealna","avg_short":"Śr.","indoor":"Wewnątrz","st_standard":"Standardowy","st_gauge":"Wskaźnik","st_gradient":"Gradient","st_minimal":"Minimalistyczny","st_lcd":"Stacja pogodowa","st_tile":"Mini kafelek","st_thermometer":"Duży termometr","st_gradient_ring":"Pierścień gradientowy","st_double_ring":"Podwójny pierścień","st_dial":"Tarcza ze wskazówką","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (dawna ilustracja wyświetlacza)","st_tado_v3":"Tado V3+ (biały, matryca punktowa)","st_tado_x":"Tado X (czarny)","shelly_white":"Biała obudowa","shelly_black":"Czarna obudowa","shelly_normal":"Standardowy e-ink (ciemne na jasnym)","shelly_inverted":"Odwrócony e-ink (jasne na ciemnym)","st_nest":"Google Nest","heating_now":"Grzanie","st_bars":"Słupki","lcd_auto":"Automatycznie (zielony w dzień, niebieski w trybie ciemnym)","lcd_green":"Zielony","lcd_blue":"Niebieski","lcd_amber":"Bursztynowy","tap_history":"Okno historii","tap_more_info":"Szczegóły encji","tap_navigate":"Otwórz stronę","tap_none":"Nic","target":"Cel","thermostat_off":"Termostat wyłączony","heating":"grzanie","cooling":"chłodzenie","compare":"Porównaj","yesterday":"Wczoraj","previous":"Poprzedni okres","fan_mode":"Tryb wentylatora","preset_mode":"Preset","valve":"Zawór","out_name":"Na zewnątrz","out_frost":"Mróz","out_cold":"Zimno","out_mild":"Łagodnie","out_warm":"Ciepło","out_hot":"Bardzo gorąco","view":"Widok","v_front":"Przód","v_side":"Bok","unknown":"Nieznany","partial":"Częściowe dane","reading":"Pomiary"},"pt-BR":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Temperatura ambiente atual","flow_temp":"Temperatura de ida","circuit":"Circuito de aquecimento","pressure":"Pressão","st_display_rect":"Display digital (retangular)","st_display_round":"Display digital (redondo)","name":"Clima do cômodo","comfort":"Confortável","cool":"Fresco","warm":"Quente","humid":"Úmido","dry":"Seco","unavailable":"Indisponível","too_hot":"Muito quente","too_cold":"Muito frio","too_humid":"Muito úmido","too_dry":"Muito seco","mold_risk":"Risco de mofo","condensation_risk":"Risco de condensação","ventilate":"Areje o cômodo","air_dry":"o ar externo contém menos água (umidade absoluta)","air_cool":"o ar externo está mais fresco","window_open":"Janela aberta","window_guess":"Janela aberta? (descida súbita de temperatura)","window_drop_note":"Janela aberta? −{n}° em 15 min","battery_low":"Bateria fraca","outdoor":"Externo","dew_point":"Ponto de orvalho","dew_point_room":"Ponto de orvalho do cômodo","trend_1h":"Variação na última hora","stable":"estável","history":"Histórico","close":"Fechar","both":"Ambos","temperature":"Temperatura","humidity":"Umidade","h24":"24 h","d7":"7 dias","d30":"30 dias","current":"Agora","average":"Média","min":"Mín.","max":"Máx.","loading":"Carregando…","no_history":"Sem histórico disponível","ideal_zone":"Zona ideal","avg_short":"Méd.","indoor":"Interno","st_standard":"Padrão","st_gauge":"Indicador","st_gradient":"Gradiente","st_minimal":"Mínimo","st_lcd":"Estação meteorológica","st_tile":"Minibloco","st_thermometer":"Termômetro grande","st_gradient_ring":"Anel com gradiente","st_double_ring":"Anel duplo","st_dial":"Mostrador de ponteiro","st_neon":"Néon","st_netatmo":"Netatmo","st_nest":"Google Nest","heating_now":"Aquecendo","st_bars":"Barras","lcd_auto":"Automático (verde de dia, azul no modo escuro)","lcd_green":"Verde","lcd_blue":"Azul","lcd_amber":"Âmbar","tap_history":"Janela de histórico","tap_more_info":"Detalhes da entidade","tap_navigate":"Abrir uma página","tap_none":"Nada","target":"Desejada","thermostat_off":"Termostato desligado","heating":"aquecendo","cooling":"resfriando","compare":"Comparar","yesterday":"Ontem","previous":"Período anterior","fan_mode":"Modo de ventilação","preset_mode":"Padrão","st_shelly":"Shelly (ilustração de visor anterior)","st_tado_v3":"Tado V3+ (branco, matriz de pontos)","st_tado_x":"Tado X (preto)","shelly_white":"Caixa branca","shelly_black":"Caixa preta","shelly_normal":"E-ink padrão (escuro sobre claro)","shelly_inverted":"E-ink invertido (claro sobre escuro)","valve":"Válvula","out_name":"Externo","out_frost":"Geada","out_cold":"Frio","out_mild":"Ameno","out_warm":"Quente","out_hot":"Muito quente","view":"Vista","v_front":"Frente","v_side":"Lateral","unknown":"Desconhecido","partial":"Dados parciais","reading":"Medições"},"pt-PT":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Temperatura ambiente atual","flow_temp":"Temperatura de ida","circuit":"Circuito de aquecimento","pressure":"Pressão","st_display_rect":"Display digital (retangular)","st_display_round":"Display digital (redondo)","name":"Clima da divisão","comfort":"Confortável","cool":"Fresco","warm":"Quente","humid":"Húmido","dry":"Seco","unavailable":"Indisponível","too_hot":"Demasiado quente","too_cold":"Demasiado frio","too_humid":"Demasiado húmido","too_dry":"Demasiado seco","mold_risk":"Risco de bolor","condensation_risk":"Risco de condensação","ventilate":"Areje a divisão","air_dry":"o ar exterior contém menos água (humidade absoluta)","air_cool":"o ar exterior está mais fresco","window_open":"Janela aberta","window_guess":"Janela aberta? (descida súbita de temperatura)","window_drop_note":"Janela aberta? −{n}° em 15 min","battery_low":"Bateria fraca","outdoor":"Exterior","dew_point":"Ponto de orvalho","dew_point_room":"Ponto de orvalho da divisão","trend_1h":"Variação na última hora","stable":"estável","history":"Histórico","close":"Fechar","both":"Ambos","temperature":"Temperatura","humidity":"Humidade","h24":"24 h","d7":"7 dias","d30":"30 dias","current":"Agora","average":"Média","min":"Mín.","max":"Máx.","loading":"A carregar…","no_history":"Sem histórico disponível","ideal_zone":"Zona ideal","avg_short":"Méd.","indoor":"Interior","st_standard":"Padrão","st_gauge":"Indicador","st_gradient":"Gradiente","st_minimal":"Mínimo","st_lcd":"Estação meteorológica","st_tile":"Minibloco","st_thermometer":"Termómetro grande","st_gradient_ring":"Anel com gradiente","st_double_ring":"Anel duplo","st_dial":"Mostrador de ponteiro","st_neon":"Néon","st_netatmo":"Netatmo","st_nest":"Google Nest","heating_now":"A aquecer","st_bars":"Barras","lcd_auto":"Automático (verde de dia, azul no modo escuro)","lcd_green":"Verde","lcd_blue":"Azul","lcd_amber":"Âmbar","tap_history":"Janela de histórico","tap_more_info":"Detalhes da entidade","tap_navigate":"Abrir uma página","tap_none":"Nada","target":"Pretendida","thermostat_off":"Termóstato desligado","heating":"a aquecer","cooling":"a arrefecer","compare":"Comparar","yesterday":"Ontem","previous":"Período anterior","fan_mode":"Modo de ventilação","preset_mode":"Predefinição","st_shelly":"Shelly (ilustração de visor anterior)","st_tado_v3":"Tado V3+ (branco, matriz de pontos)","st_tado_x":"Tado X (preto)","shelly_white":"Caixa branca","shelly_black":"Caixa preta","shelly_normal":"E-ink padrão (escuro sobre claro)","shelly_inverted":"E-ink invertido (claro sobre escuro)","valve":"Válvula","out_name":"Exterior","out_frost":"Geada","out_cold":"Frio","out_mild":"Ameno","out_warm":"Quente","out_hot":"Muito quente","view":"Vista","v_front":"Frente","v_side":"Lado","unknown":"Desconhecido","partial":"Dados parciais","reading":"Medições"},"ro":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Temperatura actuală a camerei","flow_temp":"Temperatura pe tur","circuit":"Circuit de încălzire","pressure":"Presiune","st_display_rect":"Afișaj digital (dreptunghiular)","st_display_round":"Afișaj digital (rotund)","name":"Climat cameră","comfort":"Confortabil","cool":"Răcoare","warm":"Cald","humid":"Umed","dry":"Uscat","unavailable":"Indisponibil","too_hot":"Prea cald","too_cold":"Prea frig","too_humid":"Prea umed","too_dry":"Prea uscat","mold_risk":"Risc de mucegai","condensation_risk":"Risc de condens","ventilate":"Aerisiți","air_dry":"aerul de afară conține mai puțină apă (umiditate absolută)","air_cool":"aerul de afară este mai răcoros","window_open":"Fereastră deschisă","window_guess":"Fereastră deschisă? (scădere bruscă a temperaturii)","window_drop_note":"Fereastră deschisă? −{n}° în 15 min","battery_low":"Baterie descărcată","outdoor":"Afară","dew_point":"Punct de rouă","dew_point_room":"Punct de rouă cameră","trend_1h":"Variație în ultima oră","stable":"stabil","history":"Istoric","close":"Închide","both":"Ambele","temperature":"Temperatură","humidity":"Umiditate","h24":"24 h","d7":"7 zile","d30":"30 de zile","current":"Acum","average":"Medie","min":"Min","max":"Max","loading":"Se încarcă…","no_history":"Niciun istoric disponibil","ideal_zone":"Zonă ideală","avg_short":"Med","indoor":"Interior","st_standard":"Standard","st_gauge":"Indicator","st_gradient":"Degradeu","st_minimal":"Minimal","st_lcd":"Stație meteo","st_tile":"Placă mini","st_thermometer":"Termometru mare","st_gradient_ring":"Inel degradeu","st_double_ring":"Inel dublu","st_dial":"Cadran cu ace","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (ilustrație veche a ecranului)","st_tado_v3":"Tado V3+ (alb, matrice de puncte)","st_tado_x":"Tado X (negru)","shelly_white":"Carcasă albă","shelly_black":"Carcasă neagră","shelly_normal":"E-ink standard (închis pe deschis)","shelly_inverted":"E-ink inversat (deschis pe închis)","st_nest":"Google Nest","heating_now":"Încălzește","st_bars":"Bare","lcd_auto":"Automat (verde ziua, albastru în modul întunecat)","lcd_green":"Verde","lcd_blue":"Albastru","lcd_amber":"Chihlimbar","tap_history":"Fereastră istoric","tap_more_info":"Detalii entitate","tap_navigate":"Deschide o pagină","tap_none":"Nimic","target":"Setat","thermostat_off":"Termostat oprit","heating":"încălzește","cooling":"răcește","compare":"Compară","yesterday":"Ieri","previous":"Perioada anterioară","fan_mode":"Ventilație","preset_mode":"Presetare","valve":"Supapă","out_name":"Afară","out_frost":"Îngheț","out_cold":"Frig","out_mild":"Plăcut","out_warm":"Cald","out_hot":"Foarte cald","view":"Vedere","v_front":"Față","v_side":"Lateral","unknown":"Necunoscut","partial":"Date parțiale","reading":"Măsurători"},"ru":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Текущая температура в комнате","flow_temp":"Температура подачи","circuit":"Контур отопления","pressure":"Давление","st_display_rect":"Цифровой дисплей (прямоугольный)","st_display_round":"Цифровой дисплей (круглый)","name":"Климат комнаты","comfort":"Комфортно","cool":"Прохладно","warm":"Тепло","humid":"Влажно","dry":"Сухо","unavailable":"Недоступно","too_hot":"Слишком жарко","too_cold":"Слишком холодно","too_humid":"Слишком влажно","too_dry":"Слишком сухо","mold_risk":"Риск плесени","condensation_risk":"Риск конденсата","ventilate":"Проветрите","air_dry":"в уличном воздухе меньше воды (абсолютная влажность)","air_cool":"снаружи воздух прохладнее","window_open":"Окно открыто","window_guess":"Окно открыто? (резкое падение температуры)","window_drop_note":"Окно открыто? −{n}° за 15 мин","battery_low":"Батарея разряжена","outdoor":"Снаружи","dew_point":"Точка росы","dew_point_room":"Точка росы в комнате","trend_1h":"Изменение за последний час","stable":"стабильно","history":"История","close":"Закрыть","both":"Оба","temperature":"Температура","humidity":"Влажность","h24":"24 ч","d7":"7 дней","d30":"30 дней","current":"Сейчас","average":"Среднее","min":"Мин","max":"Макс","loading":"Загрузка…","no_history":"История недоступна","ideal_zone":"Идеальная зона","avg_short":"Сред","indoor":"В помещении","st_standard":"Стандарт","st_gauge":"Шкала","st_gradient":"Градиент","st_minimal":"Минимализм","st_lcd":"Метеостанция","st_tile":"Мини-плитка","st_thermometer":"Большой термометр","st_gradient_ring":"Градиентное кольцо","st_double_ring":"Двойное кольцо","st_dial":"Стрелочный циферблат","st_neon":"Неон","st_netatmo":"Netatmo","st_shelly":"Shelly (прежняя иллюстрация дисплея)","st_tado_v3":"Tado V3+ (белый, матричный)","st_tado_x":"Tado X (чёрный)","shelly_white":"Белый корпус","shelly_black":"Чёрный корпус","shelly_normal":"Стандартный E-ink (тёмное на светлом)","shelly_inverted":"Инвертированный E-ink (светлое на тёмном)","st_nest":"Google Nest","heating_now":"Нагрев","st_bars":"Столбики","lcd_auto":"Авто (зелёный днём, синий в тёмной теме)","lcd_green":"Зелёный","lcd_blue":"Синий","lcd_amber":"Янтарный","tap_history":"Окно истории","tap_more_info":"Карточка сущности","tap_navigate":"Открыть страницу","tap_none":"Ничего","target":"Уставка","thermostat_off":"Термостат выключен","heating":"нагрев","cooling":"охлаждение","compare":"Сравнить","yesterday":"Вчера","previous":"Предыдущий период","fan_mode":"Вентилятор","preset_mode":"Предустановка","valve":"Клапан","out_name":"На улице","out_frost":"Мороз","out_cold":"Холодно","out_mild":"Умеренно","out_warm":"Тепло","out_hot":"Очень жарко","view":"Вид","v_front":"Спереди","v_side":"Сбоку","unknown":"Неизвестно","partial":"Частичные данные","reading":"Измерения"},"sr":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Тренутна температура просторије","flow_temp":"Температура полаза","circuit":"Грејни круг","pressure":"Притисак","st_display_rect":"Дигитални екран (правоугаони)","st_display_round":"Дигитални екран (округли)","name":"Клима у просторији","comfort":"Пријатно","cool":"Прохладно","warm":"Топло","humid":"Влажно","dry":"Суво","unavailable":"Недоступно","too_hot":"Превруће","too_cold":"Прехладно","too_humid":"Превише влажно","too_dry":"Превише суво","mold_risk":"Ризик од буђи","condensation_risk":"Ризик од кондензације","ventilate":"Проветрите просторију","air_dry":"спољни ваздух садржи мање воде (апсолутна влажност)","air_cool":"спољни ваздух је хладнији","window_open":"Прозор отворен","window_guess":"Отворен прозор? (нагли пад температуре)","window_drop_note":"Отворен прозор? −{n}° за 15 мин","battery_low":"Слаба батерија","outdoor":"Напољу","dew_point":"Тачка росе","dew_point_room":"Тачка росе просторије","trend_1h":"Промена у последњем сату","stable":"стабилно","history":"Историја","close":"Затвори","both":"Оба","temperature":"Температура","humidity":"Влажност","h24":"24 h","d7":"7 дана","d30":"30 дана","current":"Сада","average":"Просек","min":"Мин","max":"Макс","loading":"Учитавање…","no_history":"Историја није доступна","ideal_zone":"Идеална зона","avg_short":"Просек","indoor":"Унутра","st_standard":"Стандардно","st_gauge":"Мерач","st_gradient":"Градијент","st_minimal":"Минимално","st_lcd":"Метеоролошка станица","st_tile":"Плочица: мини","st_thermometer":"Велики термометар","st_gradient_ring":"Прстен са градијентом","st_double_ring":"Двоструки прстен","st_dial":"Бројчаник са казаљком","st_neon":"Неон","st_netatmo":"Netatmo","st_shelly":"Shelly (ранија илустрација екрана)","st_tado_v3":"Tado V3+ (бели, тачкасти приказ)","st_tado_x":"Tado X (црни)","shelly_white":"Бело кућиште","shelly_black":"Црно кућиште","shelly_normal":"Стандардни e-ink (тамно на светлом)","shelly_inverted":"Обрнути e-ink (светло на тамном)","st_nest":"Google Nest","heating_now":"Грејање","st_bars":"Траке","lcd_auto":"Аутоматски (зелено дању, плаво у тамном режиму)","lcd_green":"Зелена","lcd_blue":"Плава","lcd_amber":"Ћилибарна","tap_history":"Искачући прозор историје","tap_more_info":"Детаљи ентитета","tap_navigate":"Отвори страницу","tap_none":"Ништа","target":"Задато","thermostat_off":"Термостат искључен","heating":"грејање","cooling":"хлађење","compare":"Упореди","yesterday":"Јуче","previous":"Претходни период","fan_mode":"Режим вентилатора","preset_mode":"Унапред подешени режим","valve":"Вентил","out_name":"Напољу","out_frost":"Мраз","out_cold":"Хладно","out_mild":"Благо","out_warm":"Топло","out_hot":"Веома топло","view":"Поглед","v_front":"Спреда","v_side":"Са стране","unknown":"Непознато","partial":"Делимични подаци","reading":"Мерења"},"sr-Latn":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Trenutna temperatura prostorije","flow_temp":"Temperatura polaza","circuit":"Grejni krug","pressure":"Pritisak","st_display_rect":"Digitalni ekran (pravougaoni)","st_display_round":"Digitalni ekran (okrugli)","name":"Klima u prostoriji","comfort":"Prijatno","cool":"Prohladno","warm":"Toplo","humid":"Vlažno","dry":"Suvo","unavailable":"Nedostupno","too_hot":"Prevruće","too_cold":"Prehladno","too_humid":"Previše vlažno","too_dry":"Previše suvo","mold_risk":"Rizik od buđi","condensation_risk":"Rizik od kondenzacije","ventilate":"Provetrite prostoriju","air_dry":"spoljni vazduh sadrži manje vode (apsolutna vlažnost)","air_cool":"spoljni vazduh je hladniji","window_open":"Prozor otvoren","window_guess":"Otvoren prozor? (nagli pad temperature)","window_drop_note":"Otvoren prozor? −{n}° za 15 min","battery_low":"Slaba baterija","outdoor":"Napolju","dew_point":"Tačka rose","dew_point_room":"Tačka rose prostorije","trend_1h":"Promena u poslednjem satu","stable":"stabilno","history":"Istorija","close":"Zatvori","both":"Oba","temperature":"Temperatura","humidity":"Vlažnost","h24":"24 h","d7":"7 dana","d30":"30 dana","current":"Sada","average":"Prosek","min":"Min","max":"Maks","loading":"Učitavanje…","no_history":"Istorija nije dostupna","ideal_zone":"Idealna zona","avg_short":"Prosek","indoor":"Unutra","st_standard":"Standardno","st_gauge":"Merač","st_gradient":"Gradijent","st_minimal":"Minimalno","st_lcd":"Meteorološka stanica","st_tile":"Pločica: mini","st_thermometer":"Veliki termometar","st_gradient_ring":"Prsten sa gradijentom","st_double_ring":"Dvostruki prsten","st_dial":"Brojčanik sa kazaljkom","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (ranija ilustracija ekrana)","st_tado_v3":"Tado V3+ (beli, tačkasti prikaz)","st_tado_x":"Tado X (crni)","shelly_white":"Belo kućište","shelly_black":"Crno kućište","shelly_normal":"Standardni e-ink (tamno na svetlom)","shelly_inverted":"Obrnuti e-ink (svetlo na tamnom)","st_nest":"Google Nest","heating_now":"Grejanje","st_bars":"Trake","lcd_auto":"Automatski (zeleno danju, plavo u tamnom režimu)","lcd_green":"Zelena","lcd_blue":"Plava","lcd_amber":"Ćilibarna","tap_history":"Iskačući prozor istorije","tap_more_info":"Detalji entiteta","tap_navigate":"Otvori stranicu","tap_none":"Ništa","target":"Zadato","thermostat_off":"Termostat isključen","heating":"grejanje","cooling":"hlađenje","compare":"Uporedi","yesterday":"Juče","previous":"Prethodni period","fan_mode":"Režim ventilatora","preset_mode":"Unapred podešeni režim","valve":"Ventil","out_name":"Napolju","out_frost":"Mraz","out_cold":"Hladno","out_mild":"Blago","out_warm":"Toplo","out_hot":"Veoma toplo","view":"Pogled","v_front":"Spreda","v_side":"Sa strane","unknown":"Nepoznato","partial":"Delimični podaci","reading":"Merenja"},"sv":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Aktuell rumstemperatur","flow_temp":"Framledningstemperatur","circuit":"Värmekrets","pressure":"Tryck","st_display_rect":"Digital display (rektangel)","st_display_round":"Digital display (rund)","name":"Rumsklimat","comfort":"Behagligt","cool":"Svalt","warm":"Varmt","humid":"Fuktigt","dry":"Torrt","unavailable":"Otillgänglig","too_hot":"För varmt","too_cold":"För kallt","too_humid":"För fuktigt","too_dry":"För torrt","mold_risk":"Mögelrisk","condensation_risk":"Risk för kondens","ventilate":"Vädra rummet","air_dry":"utomhusluften innehåller mindre vatten (absolut luftfuktighet)","air_cool":"utomhusluften är kallare","window_open":"Fönster öppet","window_guess":"Fönster öppet? (plötsligt temperaturfall)","window_drop_note":"Fönster öppet? −{n}° på 15 min","battery_low":"Lågt batteri","outdoor":"Ute","dew_point":"Daggpunkt","dew_point_room":"Rummets daggpunkt","trend_1h":"Förändring senaste timmen","stable":"stabil","history":"Historik","close":"Stäng","both":"Båda","temperature":"Temperatur","humidity":"Luftfuktighet","h24":"24 h","d7":"7 dagar","d30":"30 dagar","current":"Nu","average":"Medel","min":"Min","max":"Max","loading":"Laddar…","no_history":"Ingen historik tillgänglig","ideal_zone":"Idealzon","avg_short":"Medel","indoor":"Inne","st_standard":"Standard","st_gauge":"Mätare","st_gradient":"Gradient","st_minimal":"Minimal","st_lcd":"Väderstation","st_tile":"Minibricka","st_thermometer":"Stor termometer","st_gradient_ring":"Gradientring","st_double_ring":"Dubbelring","st_dial":"Visarratt","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (tidigare bildskärmsillustration)","st_tado_v3":"Tado V3+ (vit, punktmatris)","st_tado_x":"Tado X (svart)","shelly_white":"Vitt hölje","shelly_black":"Svart hölje","shelly_normal":"Standard e-ink (mörkt på ljust)","shelly_inverted":"Inverterad e-ink (ljust på mörkt)","st_nest":"Google Nest","heating_now":"Värmer","st_bars":"Staplar","lcd_auto":"Automatisk (grön på dagen, blå i mörkt läge)","lcd_green":"Grön","lcd_blue":"Blå","lcd_amber":"Bärnsten","tap_history":"Historikpopup","tap_more_info":"Entitetsdetaljer","tap_navigate":"Öppna en sida","tap_none":"Ingenting","target":"Mål","thermostat_off":"Termostat av","heating":"värmer","cooling":"kyler","compare":"Jämför","yesterday":"Igår","previous":"Föregående period","fan_mode":"Fläktläge","preset_mode":"Förval","valve":"Ventil","out_name":"Ute","out_frost":"Frost","out_cold":"Kallt","out_mild":"Milt","out_warm":"Varmt","out_hot":"Mycket varmt","view":"Vy","v_front":"Framifrån","v_side":"Från sidan","unknown":"Okänd","partial":"Delvisa data","reading":"Mätningar"},"tr":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Mevcut oda sıcaklığı","flow_temp":"Gidiş sıcaklığı","circuit":"Isıtma devresi","pressure":"Basınç","st_display_rect":"Dijital ekran (dikdörtgen)","st_display_round":"Dijital ekran (yuvarlak)","name":"Oda iklimi","comfort":"Konforlu","cool":"Serin","warm":"Sıcak","humid":"Nemli","dry":"Kuru","unavailable":"Kullanılamıyor","too_hot":"Çok sıcak","too_cold":"Çok soğuk","too_humid":"Çok nemli","too_dry":"Çok kuru","mold_risk":"Küf riski","condensation_risk":"Yoğuşma riski","ventilate":"Odayı havalandırın","air_dry":"dış hava daha az nem içeriyor (mutlak nem)","air_cool":"dış hava daha serin","window_open":"Pencere açık","window_guess":"Pencere açık mı? (ani sıcaklık düşüşü)","window_drop_note":"Pencere açık mı? 15 dk'da −{n}°","battery_low":"Düşük pil","outdoor":"Dış ortam","dew_point":"Çiğ noktası","dew_point_room":"Oda çiğ noktası","trend_1h":"Son 1 saatteki değişim","stable":"sabit","history":"Geçmiş","close":"Kapat","both":"İkisi","temperature":"Sıcaklık","humidity":"Nem","h24":"24 sa","d7":"7 gün","d30":"30 gün","current":"Şimdi","average":"Ortalama","min":"Min.","max":"Maks.","loading":"Yükleniyor…","no_history":"Geçmiş veri yok","ideal_zone":"İdeal bölge","avg_short":"Ort.","indoor":"İç ortam","st_standard":"Standart","st_gauge":"Gösterge","st_gradient":"Gradyan","st_minimal":"Minimal","st_lcd":"Hava istasyonu","st_tile":"Mini kutucuk","st_thermometer":"Büyük termometre","st_gradient_ring":"Gradyan halka","st_double_ring":"Çift halka","st_dial":"İbreli kadran","st_neon":"Neon","st_netatmo":"Netatmo","st_shelly":"Shelly (eski ekran çizimi)","st_tado_v3":"Tado V3+ (beyaz, nokta matris)","st_tado_x":"Tado X (siyah)","shelly_white":"Beyaz kasa","shelly_black":"Siyah kasa","shelly_normal":"Standart e-ink (açıkta koyu)","shelly_inverted":"Ters e-ink (koyuda açık)","st_nest":"Google Nest","heating_now":"Isıtıyor","st_bars":"Çubuklar","lcd_auto":"Otomatik (gündüz yeşil, karanlık modda mavi)","lcd_green":"Yeşil","lcd_blue":"Mavi","lcd_amber":"Kehribar","tap_history":"Geçmiş açılır penceresi","tap_more_info":"Varlık ayrıntıları","tap_navigate":"Sayfa aç","tap_none":"Hiçbiri","target":"Hedef","thermostat_off":"Termostat kapalı","heating":"ısıtıyor","cooling":"soğutuyor","compare":"Karşılaştır","yesterday":"Dün","previous":"Önceki dönem","fan_mode":"Fan modu","preset_mode":"Ön ayar","valve":"Vana","out_name":"Dışarı","out_frost":"Don","out_cold":"Soğuk","out_mild":"Ilıman","out_warm":"Sıcak","out_hot":"Çok sıcak","view":"Görünüm","v_front":"Önden","v_side":"Yandan","unknown":"Bilinmiyor","partial":"Kısmi veriler","reading":"Ölçümler"},"uk":{"st_vaillant_sensocomfort":"Vaillant sensoCOMFORT","current_room_temp":"Поточна температура в кімнаті","flow_temp":"Температура подачі","circuit":"Контур опалення","pressure":"Тиск","st_display_rect":"Цифровий дисплей (прямокутний)","st_display_round":"Цифровий дисплей (круглий)","name":"Мікроклімат кімнати","comfort":"Комфортно","cool":"Прохолодно","warm":"Тепло","humid":"Волого","dry":"Сухо","unavailable":"Недоступно","too_hot":"Занадто спекотно","too_cold":"Занадто холодно","too_humid":"Занадто волого","too_dry":"Занадто сухо","mold_risk":"Ризик цвілі","condensation_risk":"Ризик конденсату","ventilate":"Провітріть кімнату","air_dry":"зовнішнє повітря сухіше (за абсолютною вологістю)","air_cool":"зовнішнє повітря прохолодніше","window_open":"Вікно відчинене","window_guess":"Вікно відчинене? (різке падіння температури)","window_drop_note":"Вікно відчинене? −{n}° за 15 хв","battery_low":"Низький заряд","outdoor":"Надворі","dew_point":"Точка роси","dew_point_room":"Точка роси в кімнаті","trend_1h":"Зміна за останню годину","stable":"стабільно","history":"Історія","close":"Закрити","both":"Обидва","temperature":"Температура","humidity":"Вологість","h24":"24 год","d7":"7 днів","d30":"30 днів","current":"Зараз","average":"Середнє","min":"Мін.","max":"Макс.","loading":"Завантаження…","no_history":"Історія недоступна","ideal_zone":"Ідеальна зона","avg_short":"Сер.","indoor":"У приміщенні","st_standard":"Стандартний","st_gauge":"Шкала","st_gradient":"Градієнт","st_minimal":"Мінімалістичний","st_lcd":"Метеостанція","st_tile":"Міні-плитка","st_thermometer":"Великий термометр","st_gradient_ring":"Градієнтне кільце","st_double_ring":"Подвійне кільце","st_dial":"Стрілковий циферблат","st_neon":"Неон","st_netatmo":"Netatmo","st_shelly":"Shelly (попередня ілюстрація дисплея)","st_tado_v3":"Tado V3+ (білий, матричний)","st_tado_x":"Tado X (чорний)","shelly_white":"Білий корпус","shelly_black":"Чорний корпус","shelly_normal":"Стандартний E-ink (темне на світлому)","shelly_inverted":"Інвертований E-ink (світле на темному)","st_nest":"Google Nest","heating_now":"Нагрівання","st_bars":"Смуги","lcd_auto":"Автоматично (зелений вдень, синій у темному режимі)","lcd_green":"Зелений","lcd_blue":"Синій","lcd_amber":"Бурштиновий","tap_history":"Вікно історії","tap_more_info":"Подробиці сутності","tap_navigate":"Відкрити сторінку","tap_none":"Нічого","target":"Ціль","thermostat_off":"Термостат вимкнено","heating":"нагрівання","cooling":"охолодження","compare":"Порівняти","yesterday":"Вчора","previous":"Попередній період","fan_mode":"Режим вентилятора","preset_mode":"Пресет","valve":"Клапан","out_name":"Надворі","out_frost":"Мороз","out_cold":"Холодно","out_mild":"Помірно","out_warm":"Тепло","out_hot":"Дуже спекотно","view":"Вигляд","v_front":"Спереду","v_side":"Збоку","unknown":"Невідомо","partial":"Часткові дані","reading":"Вимірювання"}};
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
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
  const BAD = /^(unavailable|unknown|none|)$/i;
  const fin = (v) => typeof v === 'number' && Number.isFinite(v);

  /* ---- physique de l'air (°C, %) ---- */
  // point de rosée (formule de Magnus)
  const dewPoint = (t, rh) => { const a = 17.62, b = 243.12, g = Math.log(Math.max(1, rh) / 100) + (a * t) / (b + t); return (b * g) / (a - g); };
  // humidité absolue en g/m³ : compare l'air intérieur et extérieur (aérer n'assèche que si l'air extérieur contient moins d'eau)
  const absHum = (t, rh) => (6.112 * Math.exp((17.67 * t) / (t + 243.5)) * rh * 2.1674) / (273.15 + t);
  // température estimée de la face intérieure d'un double vitrage : la condensation apparaît quand le point de rosée l'atteint
  const glassTemp = (tin, tout) => tin - 0.3 * (tin - tout);

  const RANGES = { 1: { n: 96 }, 7: { n: 168 }, 30: { n: 180 } }; // nombre de points du graphique par période

  const CSS = `
.shelly-ht-card .shelly-ht-art{display:block;width:calc(210px * var(--illus-scale,1));max-width:100%;height:auto;margin:4px auto 2px}
.shelly-ht-card.compact{padding:6px}.shelly-ht-card.compact .shelly-ht-art{max-width:145px}
.shelly-ht-card .shht-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;text-align:center}
.shelly-ht-card .shht-cell{min-width:0;padding:5px;border-radius:8px;background:var(--ac-tile-bg,rgba(127,127,127,.09));font-size:10px;color:var(--secondary-text-color)}
.shelly-ht-card .shht-cell b{display:block;color:var(--primary-text-color);font-size:15px;white-space:nowrap}
.shelly-ht-card.compact .shht-cell{padding:3px}.shelly-ht-card.compact .shht-cell b{font-size:12px}
.shelly-ht-card .head{flex-wrap:wrap}
.shelly-ht-card .head .name{white-space:normal;overflow:visible;overflow-wrap:anywhere;flex:1 1 125px}
.shelly-ht-card .head .chip{color:#526e82;background:rgba(106,129,146,.18)}
.shelly-ht-card .shht-cell span{display:block;overflow-wrap:anywhere}
.shelly-ht-card .shht-cell b{white-space:normal;overflow-wrap:anywhere}
.shelly-ht-card.compact .head .name{flex:1 0 100%;font-size:12px;text-align:center}
.shelly-ht-card.compact .head .chip{margin:0 auto}
.shelly-ht-card.compact .shht-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.shelly-ht-card .shht-cue{opacity:.9;transition:stroke .25s,opacity .25s}.shelly-ht-card.unavailable .shelly-ht-art{opacity:.5}.shelly-ht-card.unavailable .shht-cue,.shelly-ht-card.unknown .shht-cue{opacity:0;transition:none}.shelly-ht-card.partial .shht-cue{stroke:#d99b42}.shelly-ht-card.noanim .shht-cue{transition:none}@media(prefers-reduced-motion:reduce){.shelly-ht-card .shht-cue{transition:none}}

:host{display:block;height:100%}
[hidden]{display:none!important}
ha-card{height:100%;box-sizing:border-box;padding:12px 12px 8px;cursor:pointer;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:safe center;container-type:inline-size;
  --rc-heat:var(--appliance-heat-color,var(--state-climate-heat-color,#ff8a3d));--rc-cold:var(--appliance-cold-color,var(--state-climate-cool-color,#2b9af9));
  --rc-ok:var(--appliance-ok-color,var(--success-color,#43a047));--rc-alert:var(--appliance-alert-color,var(--error-color,#db4437));
  --rc-hum:var(--appliance-humidity-color,#26b5c9);--rc-dry:var(--appliance-warning-color,var(--warning-color,#e8a317));--rc-trk:rgba(127,127,127,.16);--c:var(--rc-ok);--tc:var(--c)}
ha-card:focus-visible{outline:2px solid var(--c);outline-offset:-2px}
.warm{--c:var(--rc-heat)}.cool{--c:var(--rc-cold)}.humid{--c:var(--rc-hum)}.dry{--c:var(--rc-dry)}.alert{--c:var(--rc-alert)}.unavailable{--c:var(--disabled-text-color,#9e9e9e)}
.cool.o-frost{--c:color-mix(in srgb,var(--rc-cold) 55%,#1a3fc4)}.warm.o-hot{--c:color-mix(in srgb,var(--rc-heat) 40%,#d32020)}
/* halo de couleur qui « respire » selon le confort */
.halo{position:absolute;top:-50px;right:-40px;width:150px;height:150px;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,color-mix(in srgb,var(--c) 22%,transparent),transparent 70%);animation:rcbreathe 5s ease-in-out infinite}
.alert .halo{animation-duration:1.6s}
/* fond transparent : pas de halo coloré (carte superposée à autre chose) */
.transparent .halo{display:none}
/* fond transparent : la ligne de consigne (− / +) garde un fond opaque pour rester lisible */
.transparent .clim{background:color-mix(in srgb,var(--primary-text-color,#212121) 9%,var(--card-background-color,#fff))}
.head{display:flex;align-items:center;gap:6px;position:relative;min-width:0}
.ric{--mdc-icon-size:18px;flex:none;color:var(--c)}
.name{flex:1;min-width:0;font-size:14px;font-weight:600;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hic{--mdc-icon-size:17px;flex:none;cursor:pointer}
.win{color:var(--rc-cold)}.bat{color:var(--rc-alert)}
.chip{flex:none;font-size:10.5px;font-weight:600;padding:2px 7px;border-radius:10px;color:var(--c);background:color-mix(in srgb,var(--c) 15%,transparent);white-space:nowrap}
.chip.hide{display:none}
.chip.plain{background:none;padding:0;font-weight:500}
.vt{font-size:26px;font-weight:700;letter-spacing:-.02em;line-height:1;color:var(--primary-text-color);white-space:nowrap}
.vt small{font-size:14px;font-weight:600;color:var(--secondary-text-color);margin-left:1px}
.vh{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--secondary-text-color);white-space:nowrap}
.vh ha-icon{--mdc-icon-size:15px;color:var(--rc-hum)}
.trend{font-size:11px;white-space:nowrap}.trend.up{color:var(--rc-heat)}.trend.down{color:var(--rc-cold)}
.meta{display:flex;flex-wrap:wrap;column-gap:8px;font-size:11px;color:var(--secondary-text-color)}
.meta span{white-space:nowrap}
.meta:empty{display:none}
.notes{display:flex;flex-direction:column;gap:2px;margin-top:6px;position:relative}
.notes:empty{display:none}
.note{display:flex;align-items:flex-start;gap:4px;font-size:11.5px;font-weight:500;color:var(--secondary-text-color);min-width:0}
.note span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.3}
.note ha-icon{--mdc-icon-size:14px;flex:none;margin-top:1px}
.note.n-alert{color:var(--rc-alert);font-weight:600}.note.n-risk{color:var(--rc-hum)}.note.n-air{color:var(--rc-ok)}.note.n-win{color:var(--rc-cold)}
.spark{display:block;width:100%;height:24px;margin-top:6px;position:relative;animation:rcdraw 1.6s ease-out backwards}
.spark.hide{display:none}
.spark .l{fill:none;stroke:var(--c);stroke-width:1.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.spark .a{fill:color-mix(in srgb,var(--c) 14%,transparent)}
.trk{fill:none;stroke:var(--rc-trk)}
.arcv{fill:none;stroke-linecap:round;stroke-dasharray:0 100;transition:stroke-dasharray .9s cubic-bezier(.2,.8,.2,1)}
.mm{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-top:8px;font-size:11px;color:var(--secondary-text-color)}
.mm div{min-width:0}.mm div:nth-child(2){text-align:center}.mm div:nth-child(3){text-align:right}
.mm span,.mm i{display:block;font-style:normal;white-space:nowrap}
.mm b{display:block;font-size:12.5px;color:var(--primary-text-color);white-space:nowrap}
.corner{position:absolute;top:8px;right:8px;display:flex;gap:2px;z-index:1}
.unavailable svg{filter:grayscale(1);opacity:.6}

/* ---- 1. standard ---- */
.body{display:flex;align-items:center;gap:10px;margin-top:6px;position:relative}
.vals{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.gfx{display:flex;gap:4px;align-items:flex-end;flex:none;width:calc(52px * var(--illus-scale,1))}
.gfx svg{display:block;height:auto}
.gfx .th{width:38%}.gfx .dr{width:62%}
.merc{transform-origin:50% 100%;transform-box:fill-box;transition:y .8s,height .8s;animation:rcrise 1.4s cubic-bezier(.2,.8,.2,1) backwards,rcpulse 3s 1.4s ease-in-out infinite}
.wave{animation:rcwave 2.4s linear infinite}

/* ---- 2. jauge ---- */
.g2{display:flex;align-items:center;gap:12px;position:relative}
.g2 .ring{position:relative;flex:none;width:calc(92px * var(--illus-scale,1));aspect-ratio:1}
.g2 svg{width:100%;height:100%;display:block}
.g2 .rv{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.g2 .rv .vt{font-size:19px}.g2 .rv .vt small{font-size:11px}
.g2 .rv #h{font-size:11.5px;font-weight:600;color:var(--rc-hum)}
.g2 .info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.g2 .row{display:flex;align-items:center;gap:6px}

/* ---- 3. dégradé ---- */
ha-card.st-gradient{color:#fff;min-height:128px;padding:12px 14px 14px;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 55%,#1a2a6c))}
.st-gradient .name,.st-gradient .vt,.st-gradient .vt small,.st-gradient .vh,.st-gradient .meta,.st-gradient .note,.st-gradient .ric,.st-gradient .trend,.st-gradient .vh ha-icon{color:#fff}
.st-gradient .vt{font-size:34px;font-weight:300;margin-top:8px}.st-gradient .vt small{opacity:.8}
.st-gradient .chip{color:#fff;background:rgba(255,255,255,.22)}
.st-gradient .hic{color:#fff}
.st-gradient .note{font-weight:600}
.st-gradient .fg{position:relative;display:flex;flex-direction:column;gap:3px}
.water{position:absolute;left:0;right:0;bottom:0;height:var(--lvl,30%);opacity:.3;transition:height 1s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.water svg{position:absolute;bottom:calc(100% - 1px);left:0;width:200%;height:10px;animation:rcwave2 4s linear infinite}
.water div{position:absolute;inset:0;background:#fff}
.water.w2{opacity:.16}.water.w2 svg{animation-duration:6.5s;animation-direction:reverse}

/* ---- 4. minimal ---- */
ha-card.st-minimal{padding:12px 14px 12px 18px}
.st-minimal::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:4px;border-radius:0 4px 4px 0;background:var(--c);transition:background .4s}
.mrow{display:flex;align-items:baseline;gap:12px;margin-top:4px;flex-wrap:wrap}
.mrow .vt{font-size:30px;letter-spacing:-.03em}
.mrow #h{font-size:18px;font-weight:600;color:var(--rc-hum)}
.mbar{height:4px;border-radius:2px;background:var(--rc-trk);margin-top:8px;overflow:hidden}
.mbar i{display:block;height:100%;width:0;background:var(--rc-hum);border-radius:2px;transition:width 1s cubic-bezier(.2,.8,.2,1)}

/* ---- 5. station météo (LCD) ---- */
ha-card.st-lcd{padding:10px;background:linear-gradient(#3a3f45,#24282d);--lcd-bg:linear-gradient(#a8c3a0,#8fae87);--lcd-fg:#1e2a1c;--lcd-glow:none}
.st-lcd.lcd-blue{--lcd-bg:linear-gradient(#0f2730,#0a1a20);--lcd-fg:#38d9ff;--lcd-glow:0 0 6px rgba(56,217,255,.6)}
.st-lcd.lcd-amber{--lcd-bg:linear-gradient(#2b1a06,#1c1104);--lcd-fg:#ffb02e;--lcd-glow:0 0 6px rgba(255,176,46,.55)}
.st-lcd .lbl{display:flex;align-items:center;gap:6px;margin:0 2px 6px}
.st-lcd .name,.st-lcd .ric{color:#e3e7eb}.st-lcd .chip{color:#e3e7eb;background:rgba(255,255,255,.12)}
.scr{border-radius:8px;padding:8px 10px;background:var(--lcd-bg);color:var(--lcd-fg);text-shadow:var(--lcd-glow);box-shadow:inset 0 2px 6px rgba(0,0,0,.35);font-family:"Courier New",ui-monospace,monospace}
.scr .l1{display:flex;justify-content:space-between;font:600 10px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.85}
.scr .ind{animation:rcblink 1.6s steps(1) infinite}
.scr .big{font-size:34px;font-weight:700;line-height:1.05}.scr .big small{font-size:15px}
.scr .l3{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:15px;font-weight:700}
.scr .l3 small{font:600 9px system-ui,sans-serif}
.scr .trend{color:inherit;font-family:system-ui,sans-serif}
.scr .face{width:20px;height:20px;flex:none}
.st-lcd .meta{color:#aeb6be;margin-top:6px}.st-lcd .note{color:#d5dbe0}

/* ---- 6. tuile mini ---- */
ha-card.st-tile{padding:10px;aspect-ratio:1;justify-content:space-between;text-align:center;align-items:stretch}
.st-tile .thead{display:flex;justify-content:center;align-items:center;gap:4px;min-width:0;padding:0 14px}
.st-tile .name{flex:0 1 auto;font-size:12.5px}
.st-tile .ring{position:relative;width:calc(56% * var(--illus-scale,1));max-width:140px;aspect-ratio:1;margin:4px auto}
.st-tile .ring svg{width:100%;height:100%;display:block}
.st-tile .rv{position:absolute;inset:0;display:grid;place-items:center}
.st-tile .vt{font-size:clamp(14px,11cqi,24px)}.st-tile .vt small{font-size:.6em}
.st-tile .tsub{font-size:11.5px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--c);margin-right:4px;vertical-align:1px;animation:rcbreathe2 2s ease-in-out infinite}

/* ---- 7. grand thermomètre ---- */
ha-card.st-thermometer{text-align:center;padding:14px 12px 12px}
.st-thermometer .hd{display:flex;justify-content:center;align-items:center;gap:5px;min-width:0}
.st-thermometer .name{flex:0 1 auto;font-weight:500;font-size:15px}
.st-thermometer .vt{font-size:22px;margin-top:6px}.st-thermometer .vt small{font-size:13px;font-weight:500}
.st-thermometer .vh{justify-content:center;font-weight:600;color:var(--rc-hum)}
.st-thermometer .chip{align-self:center;margin-top:4px}
.th7{display:block;width:calc(130px * var(--illus-scale,1));max-width:100%;height:auto;margin:6px auto 0}
.th7 .tk{stroke:var(--tc);transition:stroke .6s}.th7 text{fill:var(--tc);font-size:10px;transition:fill .6s}
.th7 .glass{fill:rgba(127,127,127,.18);stroke:var(--tc);stroke-width:2.5;transition:stroke .6s}
.th7 .fill{transition:y 1s cubic-bezier(.2,.8,.2,1),height 1s cubic-bezier(.2,.8,.2,1);animation:rcrise 1.4s cubic-bezier(.2,.8,.2,1) backwards;transform-origin:50% 100%;transform-box:fill-box}
.th7 .fill{fill:var(--tc)}
.st-thermometer .mm i{display:none}

/* ---- 8. anneau dégradé ---- */
.g8{display:flex;gap:10px;align-items:stretch}
.g8 .main{flex:1;min-width:0;max-width:240px;margin:0 auto;display:flex;flex-direction:column;align-items:center}
.g8 .head{justify-content:center;width:100%}.g8 .name{flex:0 1 auto}
.ring8{position:relative;width:calc(160px * var(--illus-scale,1));max-width:100%;aspect-ratio:1;margin-top:4px}
.ring8 svg{width:100%;height:100%;display:block}
.ring8 .seg{fill:none;opacity:0;transition:opacity .25s}
.ring8 .seg.on{opacity:1}
.ring8 .v8{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.pill{display:flex;align-items:center;gap:7px;font-weight:700;font-size:17px;color:var(--primary-text-color);white-space:nowrap}
.pill .vt{font-size:17px}.pill .vt small{font-size:12px}
.pi{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;flex:none}
.pi ha-icon{--mdc-icon-size:16px}
.pi.t{background:color-mix(in srgb,var(--tc) 20%,transparent);color:var(--tc)}.pi.h{background:color-mix(in srgb,var(--rc-hum) 20%,transparent);color:var(--rc-hum)}
.g8 .c8{display:flex;gap:6px;align-items:center;margin-top:2px}
.g8 .side{display:none;flex-direction:column;gap:8px;flex:1;min-width:0}
.mini{position:relative;flex:1;min-height:80px;background:rgba(127,127,127,.07);border-radius:12px;padding:6px 10px;overflow:hidden}
.mini b{font-size:12px;color:var(--secondary-text-color)}
.mini svg{position:absolute;left:34px;right:8px;bottom:8px;top:24px;width:calc(100% - 42px);height:calc(100% - 32px)}
.mini .l{fill:none;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.tag{position:absolute;left:6px;font-size:10px;background:rgba(0,0,0,.55);color:#fff;border-radius:8px;padding:1px 5px}
.tag.hi{top:24px}.tag.lo{bottom:8px}
@container (min-width:400px){.g8 .side{display:flex}.g8 .main{flex:none;width:200px}}

/* ---- 9. double anneau ---- */
:host(.nohum) .vh>ha-icon{display:none}
ha-card.st-double_ring{padding:14px 14px 0;--t9:var(--appliance-temperature-color,#4a90e2);--h9:var(--appliance-humidity-ring-color,#f5b942)}
.st-double_ring>.chip{position:absolute;top:10px;left:10px;z-index:1}
.ring9{position:relative;width:calc(140px * var(--illus-scale,1));aspect-ratio:1;margin:0 auto}
.ring9 svg{width:100%;height:100%;display:block}
.c9{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;padding:0 18px}
.c9 .ric{--mdc-icon-size:22px;color:var(--secondary-text-color)}
.c9 .name{flex:none;max-width:100%;font-size:11px;font-weight:400;font-style:italic;color:var(--secondary-text-color);text-align:center}
.c9 .vt{font-size:28px;font-weight:300;letter-spacing:0}
.c9 .vh{font-size:12.5px}
.lg9{display:flex;justify-content:center;gap:14px;font-size:12px;color:var(--secondary-text-color);margin:6px 0 2px}
.lg9 i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.st-double_ring .notes{margin-bottom:4px}
.bg9{display:block;width:calc(100% + 28px);height:44px;margin:4px -14px 0;animation:rcdraw 1.6s ease-out backwards}
.bg9 .a1{fill:var(--h9);opacity:.18}.bg9 .a2{fill:var(--t9);opacity:.22}.bg9 .l{fill:none;stroke:var(--t9);stroke-width:1.2;vector-effect:non-scaling-stroke}

/* ---- 10. cadran à aiguilles ---- */
.st-dial .dial{display:block;width:calc(170px * var(--illus-scale,1));max-width:100%;height:auto;margin:6px auto 2px}
.dial .needle{transform-box:view-box;transform-origin:100px 100px;transition:transform 1.6s cubic-bezier(.3,1.5,.5,1)}
.dial .wob{transform-box:view-box;transform-origin:100px 100px;animation:rcwob 4s ease-in-out infinite}
.dial .wob.b{animation-duration:5.3s;animation-delay:-1s}
.dial text{font-family:Georgia,"Times New Roman",serif}
.d10{display:flex;justify-content:center;align-items:baseline;gap:10px;flex-wrap:wrap}
.d10 .vt{font-size:22px}
.d10 #h{font-size:15px;font-weight:600;color:var(--rc-hum)}
.st-dial .meta{justify-content:center}

/* ---- illustration Netatmo (variant: netatmo) : halo + flamme animés quand le thermostat chauffe ---- */
.st-netatmo .net{display:block;width:calc(190px * var(--illus-scale,1));max-width:100%;height:auto;margin:4px auto 2px}
.st-netatmo .meta{justify-content:center}
.st-shelly_wave_ht .wave-ht{display:block;width:calc(185px * var(--illus-scale,1));max-width:100%;height:auto;margin:4px auto}.st-shelly_wave_ht .wave-ht-band{opacity:.8;transition:fill .35s,opacity .35s}.st-shelly_wave_ht.unavailable .wave-ht-band,.st-shelly_wave_ht.unknown .wave-ht-band{opacity:0;transition:none}.st-shelly_wave_ht.partial .wave-ht-band{opacity:.45}.st-shelly_wave_ht.noanim .wave-ht-band{transition:none!important}
@media(prefers-reduced-motion:reduce){.st-shelly_wave_ht .wave-ht-band{transition:none!important}}
/* ---- Shelly BLU H&T (variant: shelly) : boîtier blanc ou noir, écran e-ink normal ou inversé, entièrement dessiné ---- */
.st-shelly .shy{display:block;width:calc(210px * var(--illus-scale,1));max-width:100%;height:auto;margin:4px auto 2px}
.st-shelly .meta{justify-content:center}
.shy{color:#1d1f1b}.shy.inv{color:#e8eadf}
.st-tado_v3 .tdv,.st-tado_x .tdx{display:block;width:calc(190px * var(--illus-scale,1));max-width:100%;height:auto;margin:4px auto 2px}
.st-tado_v3 .meta,.st-tado_x .meta{justify-content:center}
.tdv .dot{fill:#fff;stroke:rgba(58,68,80,.6);stroke-width:1.1;transition:fill .4s;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}.tdv.heating .dot{fill:#ffe3c2}.tdv .tdh{font:600 11px system-ui,sans-serif;fill:#8f98a2}
.tdx .waves{opacity:0;transition:opacity .4s}.tdx.heating .waves{opacity:1;animation:tdwave 2.2s ease-in-out infinite}.tdx .cal{opacity:0}.tdx.sched .cal{opacity:.85}
.tdx.off .disp{opacity:.3}.tdx .ink{fill:#e3e9ff;font-family:'DIN Condensed','Arial Narrow',system-ui,sans-serif}.tdx .tdh{font:600 11px system-ui,sans-serif;fill:#8fa0c8}
@keyframes tdwave{0%,100%{opacity:.5;transform:translateY(1px)}50%{opacity:1;transform:translateY(-2px)}}
.shy .scr{fill:#d9dbd1}.shy.inv .scr{fill:#171916}
.shy .ink{fill:currentColor;font-family:'DIN Condensed','Arial Narrow',system-ui,sans-serif}
.shy.blk .cw,.shy:not(.blk) .cb{display:none}
.tv-ink{fill:#1b1b1b;font-family:'DIN Condensed','Arial Narrow',system-ui,sans-serif}
.tv-glow{opacity:0;transition:opacity .5s}
.heating .tv-glow{opacity:.8;animation:tvbreathe 2.4s ease-in-out infinite}
.tv-heat{opacity:0;transition:opacity .4s}
.heating .tv-heat{opacity:1}
.heating path.tv-heat{animation:tvflame 1.2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
.tv-snow{opacity:0}
.winopen .tv-snow{opacity:1;animation:tvblink 1.4s ease-in-out infinite}
.noanim .tv-glow,.noanim .tv-snow,.noanim .tv-heat{animation:none}
@keyframes tvbreathe{50%{opacity:.35}}
@keyframes tvblink{50%{opacity:.35}}
@keyframes tvflame{from{opacity:.55}to{opacity:1}}

/* ---- illustration Google Nest (variant: nest) : écran rond noir, fond orange qui respire en chauffe, arc de consigne ---- */
.st-nest .nest{display:block;width:calc(210px * var(--illus-scale,1));max-width:100%;height:auto;margin:4px auto 2px}
.st-nest .meta{justify-content:center}
.nst{fill:#fff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
.nest-heat{opacity:0;transition:opacity .8s}
.heating .nest-heat{opacity:1;animation:nestbreathe 3s ease-in-out infinite}
.nest-arc{stroke:#2b9af9;transition:stroke-dasharray .6s}.heating .nest-arc{stroke:#fff}
.nest-snow{opacity:0}.winopen .nest-snow{opacity:1;animation:tvblink 1.4s ease-in-out infinite}
.noanim .nest-heat,.noanim .nest-snow{animation:none}
@keyframes nestbreathe{50%{opacity:.78}}

/* ---- afficheurs numériques (variant: display_rect / display_round) : photo + écran redessiné ---- */
.st-display_rect .disp,.st-display_round .disp{display:block;width:calc(170px * var(--illus-scale,1));max-width:100%;height:auto;margin:4px auto 2px}
.st-display_rect .meta,.st-display_round .meta{justify-content:center}
.eco-premium .eco-frame { transition: stroke .45s ease; }
@media(prefers-reduced-motion:reduce){.eco-premium .eco-frame{transition:none}}
/* ecobee: model-specific screen geometry and orange/blue active frame. */
.ecobee-screen { display:block;width:calc(190px * var(--illus-scale,1));height:auto;max-width:100%;margin:4px auto; }
@media(prefers-reduced-motion:no-preference){
 .ecobee-screen .eco-frame {transition:stroke .32s ease,stroke-width .32s ease}
}
.ecobee-screen[data-action="heating"] .eco-frame {stroke:#ff9d56;stroke-width:3}
.ecobee-screen[data-action="cooling"] .eco-frame {stroke:#56bcf4;stroke-width:3}
.ecobee-screen[data-availability="lost"] .eco-content {opacity:.45}
.ecobee-screen [data-target="missing"]{visibility:hidden}
.noanim .ecobee-screen .eco-frame{transition:none!important}
/* ---- Vaillant sensoCOMFORT VRC 720 (variant: vaillant_sensocomfort) : photo, écran et bande tactile redessinés, tuiles à côté en largeur ---- */
.vlt{display:flex;flex-direction:column;gap:10px;align-items:stretch;margin-top:4px}
svg.vsc{display:block;width:calc(320px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;overflow:visible}
.vside{min-width:0;display:flex;flex-direction:column;gap:6px;justify-content:center}
.vtiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px}
.vtiles:empty{display:none}
.vtiles .vt{background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:6px 9px;min-width:0;cursor:pointer}
.vtiles .vt .l{display:flex;gap:4px;align-items:center;font-size:11px;line-height:15px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vtiles .vt .l ha-icon{--mdc-icon-size:14px;flex:none}
.vtiles .vt .v{font-size:16px;line-height:21px;font-weight:600;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.vtiles .vt.heat .v,.vtiles .vt.heat ha-icon{color:#ff8a2a}
.vsc .vbtn{fill:transparent;cursor:pointer;outline:none}.vsc .vbtn:focus-visible{stroke:#19c3a0;stroke-width:2}
.vsc .vdot{fill:#19c3a0;opacity:.16;transition:opacity .3s}.vsc .vdot.on{opacity:1;filter:drop-shadow(0 0 3px #19c3a0)}
.vsc .vtx{fill:#f2f4f3;font-family:Roboto,'Segoe UI',system-ui,sans-serif;transition:opacity .4s}
.vsc .vstby .vtx{opacity:.78}.vsc .voff .vtx{opacity:.45}
.vsc .vfl{animation:vflick 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes vflick{from{transform:scale(.92)}to{transform:scale(1.06)}}
.noanim .vsc .vfl{animation:none}
.st-vaillant_sensocomfort .clim{display:none!important}
@container (min-width:520px){.vlt{flex-direction:row;align-items:center;gap:14px}.vlt svg.vsc{flex:0 0 auto;width:min(calc(440px * var(--illus-scale,1)),55%);margin:0}.vside{flex:1 1 0}}
.dscr.swap .dtx{animation:rcfade .7s ease}@keyframes rcfade{from{opacity:0}to{opacity:1}}
.dtx{font-family:Roboto,"Helvetica Neue",Arial,sans-serif;font-weight:500;fill:#fff}
.dglow{filter:drop-shadow(0 0 3px rgba(255,255,255,.5))}
.darc{fill:none;stroke-linecap:round;stroke-width:8;transition:stroke-dasharray .9s ease}
.heating .dled{animation:nestbreathe 3s ease-in-out infinite}
.noanim .dled{animation:none}

/* ---- 11. néon ---- */
ha-card.st-neon{background:#07080c;--ha-card-border-color:#000;color:#fff}
.st-neon .name{color:#fff;font-weight:500;text-shadow:0 0 6px rgba(255,255,255,.5)}
.st-neon .ric{color:var(--c);filter:drop-shadow(0 0 4px var(--c))}
.st-neon .chip{background:none;border:1px solid var(--c);box-shadow:0 0 6px var(--c),inset 0 0 4px var(--c);text-shadow:0 0 4px var(--c)}
.st-neon .vt{font-size:36px;font-weight:300;color:#fff;margin-top:8px;text-shadow:0 0 4px #fff,0 0 12px var(--c),0 0 24px var(--c),0 0 40px var(--c);animation:rcflicker 2.2s linear backwards}
.st-neon .vt small{color:#fff}
.st-neon .vh{color:#bff6ff;font-size:15px;text-shadow:0 0 4px var(--rc-hum),0 0 12px var(--rc-hum)}
.st-neon .vh ha-icon{color:var(--rc-hum);filter:drop-shadow(0 0 4px var(--rc-hum))}
.st-neon .meta{color:#9aa3ad}.st-neon .note{text-shadow:0 0 6px currentColor}
.st-neon .spark .l{stroke-width:2;filter:drop-shadow(0 0 3px var(--c))}.st-neon .spark .a{fill:color-mix(in srgb,var(--c) 10%,transparent)}
.st-neon .hic{filter:drop-shadow(0 0 4px currentColor)}

/* ---- 12. barres ---- */
.b12{display:flex;gap:12px;align-items:flex-end;margin-top:8px}
.col{display:flex;flex-direction:column;align-items:center;gap:4px;flex:none}
.col .cv{font-size:15px;font-weight:700;color:var(--primary-text-color);white-space:nowrap}
.col .cv small{font-size:11px;color:var(--secondary-text-color)}
.tube{position:relative;width:calc(30px * var(--illus-scale,1));height:calc(92px * var(--illus-scale,1));border-radius:9px;background:var(--rc-trk);overflow:hidden}
.tube i{position:absolute;left:0;right:0;bottom:0;height:0;border-radius:9px;background:var(--tc);transition:height 1s cubic-bezier(.2,.8,.2,1),background .6s}
.tube i.h{background:linear-gradient(var(--rc-hum),color-mix(in srgb,var(--rc-hum) 60%,#0b3d91))}
.tube i::after{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:rgba(255,255,255,.35);border-radius:9px}
.tube .zone{position:absolute;left:-1px;right:-1px;border:1.5px dashed color-mix(in srgb,var(--rc-ok) 70%,transparent);border-left:0;border-right:0;pointer-events:none}
.col ha-icon{--mdc-icon-size:16px;color:var(--secondary-text-color)}
.b12 .side{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;align-self:stretch;justify-content:flex-end}

/* ---- thermostat lié (entity_climate) ---- */
.clim{display:flex;align-items:center;gap:6px;margin-top:8px;padding:4px 6px 4px 8px;border-radius:12px;background:rgba(127,127,127,.09);font-size:12px;color:var(--secondary-text-color);position:relative;cursor:default}
.clim .cl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.clim button{width:26px;height:26px;flex:none;border-radius:50%;border:none;background:rgba(127,127,127,.18);color:var(--primary-text-color);cursor:pointer;font:600 16px/1 system-ui,sans-serif;display:grid;place-items:center;padding:0}
.clim button:disabled{opacity:.35;cursor:default}
.clim button:focus-visible{outline:2px solid var(--c);outline-offset:1px}
.clim b{min-width:44px;text-align:center;color:var(--primary-text-color);font-size:13px;white-space:nowrap}
.clim b.pending{color:var(--c)}
.clim ha-icon{--mdc-icon-size:16px;flex:none}
.clim.heating ha-icon{color:var(--rc-heat);animation:rcbreathe2 1.4s ease-in-out infinite}
.clim.cooling ha-icon{color:var(--rc-cold);animation:rcbreathe2 1.4s ease-in-out infinite}
.st-gradient .clim,.st-lcd .clim,.st-neon .clim{background:rgba(255,255,255,.12);color:#e9edf1}
.st-gradient .clim b,.st-lcd .clim b,.st-neon .clim b,.st-gradient .clim button,.st-lcd .clim button,.st-neon .clim button{color:#fff}
.st-gradient .clim{position:relative}
.st-tile .clim{display:none!important}
.st-double_ring .clim{order:1;margin:6px 0 2px}.st-double_ring .bg9{order:2}
/* commandes du thermostat (show_hvac_modes / show_fan_modes / show_preset_modes) : boutons de mode, listes ventilation et préréglage */
.cstat{margin-top:6px;text-align:center;font-size:13px;font-weight:600;color:var(--secondary-text-color)}.cstat[hidden]{display:none}.cstat.heating{color:var(--rc-heat)}.cstat.cooling{color:var(--rc-cold)}
.crow{display:flex;flex-wrap:wrap;align-items:stretch;gap:6px;margin-top:6px}
.crow:not(:has(> :not([hidden]))){display:none}
.crow .cmodes{flex:1 1 auto;margin-top:0}.crow .csel{flex:1 1 150px;margin-top:0}
.cmodes{display:flex;gap:4px;margin-top:6px;padding:4px;border-radius:12px;background:rgba(127,127,127,.09);cursor:default}
.cmodes button{flex:1;min-width:0;height:34px;border:none;border-radius:9px;background:transparent;color:var(--secondary-text-color);cursor:pointer;display:grid;place-items:center;padding:0;transition:background .2s,color .2s}
.cmodes button ha-icon{--mdc-icon-size:18px}
.cmodes button:hover{background:rgba(127,127,127,.12)}
.cmodes button.on{background:rgba(127,127,127,.28);color:var(--primary-text-color)}
.cmodes button.on[data-m="auto"],.cmodes button.on[data-m="heat_cool"]{background:color-mix(in srgb,var(--rc-ok) 26%,transparent);color:var(--rc-ok)}
.cmodes button.on[data-m="heat"]{background:color-mix(in srgb,var(--rc-heat) 22%,transparent);color:var(--rc-heat)}
.cmodes button.on[data-m="cool"]{background:color-mix(in srgb,var(--rc-cold) 22%,transparent);color:var(--rc-cold)}
.cmodes button:disabled{opacity:.35;cursor:default}
.cmodes button:focus-visible,.csel select:focus-visible{outline:2px solid var(--c);outline-offset:1px}
.csel{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:6px;margin-top:6px;cursor:default}
.csel label{display:flex;align-items:center;gap:6px;min-width:0;padding:0 8px;height:34px;border-radius:12px;background:rgba(127,127,127,.09);color:var(--secondary-text-color)}
.csel label[hidden]{display:none}
.csel ha-icon{--mdc-icon-size:18px;flex:none}
.csel select{flex:1;min-width:0;border:none;background:transparent;color:var(--primary-text-color);font:500 13px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);cursor:pointer;padding:0;text-overflow:ellipsis}
.csel select option{color:#212121}
.st-gradient .cmodes,.st-lcd .cmodes,.st-neon .cmodes,.st-gradient .csel label,.st-lcd .csel label,.st-neon .csel label{background:rgba(255,255,255,.12);color:#e9edf1}
.st-gradient .cmodes button.on,.st-lcd .cmodes button.on,.st-neon .cmodes button.on,.st-gradient .csel select,.st-lcd .csel select,.st-neon .csel select{color:#fff}
.st-tile .cmodes,.st-tile .csel{display:none!important}
/* liste de ventilation dans la ligne du thermostat */
.clim .cfan{display:flex;flex:0 1 auto;min-width:0;margin:0}.clim .cfan[hidden]{display:none}
.clim .cfan label{height:26px;border-radius:13px;padding:0 6px;background:rgba(127,127,127,.14)}
.clim .cfan ha-icon{animation:none;color:inherit}
.clim .cfan select{max-width:96px;font-size:12px}
.st-gradient .crow{position:relative}
.st-double_ring .crow{order:1}
.noanim *,.noanim *::before,.noanim *::after{animation:none!important}
@media (prefers-reduced-motion:reduce){ha-card *,ha-card *::before{animation:none!important}}
@keyframes rcbreathe{50%{transform:scale(1.15);opacity:.7}}
@keyframes rcbreathe2{50%{opacity:.35}}
@keyframes rcrise{from{transform:scaleY(0)}}
@keyframes rcpulse{50%{transform:scaleY(.94)}}
@keyframes rcwave{to{transform:translateX(-20px)}}
@keyframes rcwave2{to{transform:translateX(-50%)}}
@keyframes rcdraw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes rcblink{50%{opacity:.2}}
@keyframes rcwob{25%{transform:rotate(.8deg)}75%{transform:rotate(-.8deg)}}
@keyframes rcflicker{0%,18%,22%,25%,53%,57%{opacity:1}20%,24%,55%{opacity:.25}from{opacity:0}}
`;

  const DROP = 'M15 3C15 3 4 17 4 26a11 11 0 0 0 22 0C26 17 15 3 15 3Z';
  const WAVE = '<svg viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5Q12.5 0 25 5T50 5T75 5T100 5T125 5T150 5T175 5T200 5V10H0Z" fill="#fff"/></svg>';
  const SHELLY_CLIMATE = {
  "shelly_ht_white": [
    "Shelly H&T White",
    "sphere",
    "white"
  ],
  "shelly_ht_black": [
    "Shelly H&T Black",
    "sphere",
    "black"
  ],
  "shelly_plus_ht": [
    "Shelly Plus H&T",
    "display_plus",
    "white"
  ],
  "shelly_ht_gen3_white": [
    "Shelly H&T Gen3 Matte White",
    "display_gen3",
    "white"
  ],
  "shelly_ht_gen3_black": [
    "Shelly H&T Gen3 Matte Black",
    "display_gen3",
    "black"
  ],
  "shelly_ht_gen3_ivory": [
    "Shelly H&T Gen3 Ivory",
    "display_gen3",
    "ivory"
  ],
  "shelly_ht_gen3_mocha": [
    "Shelly H&T Gen3 Mocha",
    "display_gen3",
    "mocha"
  ],
  "shelly_blu_ht_ivory": [
    "Shelly BLU H&T Ivory",
    "blu",
    "ivory"
  ],
  "shelly_blu_ht_black": [
    "Shelly BLU H&T Black",
    "blu",
    "black"
  ],
  "shelly_blu_ht_mocha": [
    "Shelly BLU H&T Mocha",
    "blu",
    "mocha"
  ],
  "shelly_blu_ht_zb_ivory": [
    "Shelly BLU H&T ZB Ivory",
    "blu_zb",
    "ivory"
  ],
  "shelly_blu_ht_zb_black": [
    "Shelly BLU H&T ZB Black",
    "blu_zb",
    "black"
  ],
  "shelly_blu_ht_zb_mocha": [
    "Shelly BLU H&T ZB Mocha",
    "blu_zb",
    "mocha"
  ],
  "shelly_blu_ht_display_zb_white": [
    "Shelly BLU H&T Display ZB White",
    "display_zb",
    "white"
  ],
  "shelly_blu_ht_display_zb_black": [
    "Shelly BLU H&T Display ZB Black",
    "display_zb",
    "black"
  ]
};

  const shellyClimateArt=(model,view)=>{
    const [title,kind,finish]=SHELLY_CLIMATE[model],side=view==='side',dark=finish==='black';
    const colors={white:['#f4f4f5','#c1c4ca'],black:['#282b30','#121417'],ivory:['#e8deca','#bdb09a'],mocha:['#d5b697','#aa896a']};
    const [body,edge]=colors[finish],display=kind.startsWith('display'),sphere=kind==='sphere',plus=kind==='display_plus',zb=kind==='display_zb';
    let face;
    if(sphere)face=`<circle cx="120" cy="88" r="65" fill="${body}" stroke="${edge}"/><path d="M58 79Q120 100 182 79" fill="none" stroke="${dark?'#c26b23':'#56aed4'}" stroke-width="3"/>
       ${Array.from({length:10},(_,i)=>`<path d="M${82+i*8.4} 30q-2 8-1 15" stroke="${edge}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join('')}
       <ellipse cx="120" cy="37" rx="40" ry="10" fill="none" stroke="#fff3"/>`;
    else if(display){
      const w=plus?150:zb?142:157,h=plus?153:zb?142:157,x=(240-w)/2,y=14;
      face=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${plus?18:zb?16:14}" fill="${body}" stroke="${edge}"/>
       <rect x="${x+14}" y="${y+13}" width="${w-28}" height="${h-36}" rx="3" fill="${dark&&zb?'#22262b':'#cbd0cf'}" stroke="#787e83"/>
       <g fill="${dark&&zb?'#dbdfdf':'#34393e'}" font-family="monospace" text-anchor="middle">
         <text id="shht-temp" x="120" y="${y+68}" font-size="36" font-weight="700">--</text>
         <text id="shht-hum" x="120" y="${y+98}" font-size="19">--</text>
       </g><circle cx="120" cy="${y+h-11}" r="3.5" fill="none" stroke="${edge}"/><circle cx="${x+w-10}" cy="${y+7}" r="1.9" fill="#8f9498"/>`;
    } else face=`<rect x="52" y="22" width="136" height="136" rx="10" fill="${body}" stroke="${edge}"/>
       ${Array.from({length:20},(_,i)=>`<rect x="${56+i*1.4}" y="${26+i*1.4}" width="${128-i*2.8}" height="${128-i*2.8}" rx="10" fill="none" stroke="${edge}" opacity=".16" stroke-width=".6"/>`).join('')}
       <rect x="92" y="38" width="56" height="101" rx="27" fill="${body}" stroke="${edge}"/><circle cx="120" cy="59" r="5" fill="#4a4b4d" stroke="${edge}"/><circle cx="120" cy="112" r="10" fill="none" stroke="${edge}"/>`;
    return `<svg class="shelly-ht-art" data-view="${side?'side':'front'}" data-finish="${finish}" data-has-display="${display?'true':'false'}" role="img" aria-label="${title}" viewBox="0 0 240 185">
       <ellipse cx="120" cy="175" rx="70" ry="5" fill="#0002"/>
       <g transform="${side?'matrix(.87 .05 0 .93 1 2)':'translate(0 0)'}">
        ${side?sphere?`<circle cx="138" cy="85" r="65" fill="${edge}"/>`:`<rect x="68" y="12" width="150" height="152" rx="13" fill="${edge}" stroke="#9b9ba0"/>`:''}${face}
       </g><path class="shht-cue" d="M90 181h60" stroke="var(--appliance-ok-color,#43a047)" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
  };
  const WAVE_HT=Object.freeze({"shelly_wave_ht":{"label":"Wave H&T","type":"ht","shape":"sensor","case":"#e8eaec","n":0,"channels":0,"codes":["QLHT-0U2ZEU","QLHT-0U2ZUS","QNHT-0U2ZAU"]}});
  const waveHT=c=>{const k=([c?.variant,c?.style,c?.model].find(v=>typeof v==='string'&&v.trim())||"").toLowerCase();return Object.hasOwn(WAVE_HT,k)?WAVE_HT[k]:Object.values(WAVE_HT).find(m=>m.codes.some(x=>x.toLowerCase()===k))||null;};

  const waveHTMeasure=(s,kind)=>{const a=s?.attributes||{},raw=String(s?.state??''),range={temperature:[-60,160,['°C','°F']],humidity:[0,100,['%']],battery:[0,100,['%']]}[kind];if(!range||!s||!String(s.entity_id||'').startsWith('sensor.')||(a.device_class&&a.device_class!==kind)||!range[2].includes(a.unit_of_measurement)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return NaN;const v=Number(raw);return Number.isFinite(v)&&v>=range[0]&&v<=range[1]?v:NaN;};
  const waveHTArt=(m)=>'<svg class="wave-ht" viewBox="0 0 240 200" data-view="front" data-model="'+esc(m.label)+'" data-order-codes="'+m.codes.join(' ')+'" role="img" aria-label="Shelly Wave H&amp;T"><defs><radialGradient id="wavehtface" cx=".35" cy=".22" r=".8"><stop stop-color="#fafbfc"/><stop offset=".72" stop-color="#e2e5e8"/><stop offset="1" stop-color="#b6bec5"/></radialGradient></defs><circle cx="120" cy="72" r="58" fill="url(#wavehtface)" stroke="#b0b7bd"/><path d="M65 84Q120 100 175 84" stroke="#bfc6cb" fill="none"/><path d="M65 85Q120 101 175 85" stroke="#a2bedc" opacity=".7" fill="none" stroke-width="1.5"/>'+Array.from({length:9},(_,i)=>'<path d="M'+(88+i*8)+' '+(36+Math.abs(i-4)*1.2)+'l'+((i-4)*.45)+' 6" stroke="#929aa1" stroke-width="1.8" stroke-linecap="round"/>').join('')+'<text x="120" y="157" text-anchor="middle" fill="var(--primary-text-color)" font-size="24" id="whttemp">--</text><text x="120" y="179" text-anchor="middle" fill="var(--secondary-text-color)" font-size="15" id="whthum">--</text><rect class="wave-ht-band" x="95" y="190" width="50" height="3" rx="1.5" fill="var(--tc,#808890)"/></svg>';

  const ECOBEE_LABELS = {ecobee_premium:'ecobee Smart Thermostat Premium',ecobee_enhanced:'ecobee Smart Thermostat Enhanced',ecobee3_lite:'ecobee3 lite',ecobee_essential:'ecobee Smart Thermostat Essential'};
  // Exact native sensor fronts (one verified finish per model). Independent HA values,
  // not a synchronized physical display mode, clock, alarm or radio status.
  const SENSOR_FRONTS = Object.assign(Object.create(null), {
    xiaomi_lywsd03mmc_white: { label: 'Xiaomi Temperature & Humidity Monitor 2 (LYWSD03MMC)', w: 43, h: 43, sw: 29, sh: 29, radius: .16, tone: 'lcd', layout: 'small' },
    xiaomi_mjwsd05mmc_white: { label: 'Xiaomi Temperature & Humidity Monitor 3 (MJWSD05MMC)', w: 79.6, h: 70.2, sw: 62.6, sh: 53.2, radius: .15, tone: 'lcd', layout: 'clock' },
    xiaomi_mjwsd06mmc_white: { label: 'Xiaomi Temperature & Humidity Monitor 3 Mini (MJWSD06MMC)', w: 53, h: 45.3, sw: 42.8, sh: 35.1, radius: .12, tone: 'lcd', layout: 'small' },
    miaomiaoce_mho_c401_white: { label: 'MiaoMiaoCe E-ink Thermo-Hygrometer (MHO-C401)', w: 64.5, h: 64.5, sw: 43, sh: 43, radius: .12, tone: 'eink', layout: 'vertical', bezel: true },
    xiaomi_lywsdcgq_white: { label: 'Xiaomi Mi Temperature & Humidity Monitor (LYWSDCGQ)', w: 60.8, h: 60.8, sw: 46, sh: 46, round: true, tone: 'darklcd', layout: 'round', vent: true },
    qingping_cgg1_white: { label: 'Qingping Temp & RH Monitor (CGG1)', w: 74, h: 74, sw: 55, sh: 55, round: true, tone: 'eink', layout: 'round' },
    qingping_cgdk2_white: { label: 'Qingping Temp & RH Monitor Lite (CGDK2)', w: 60.5, h: 60.5, sw: 50, sh: 50, round: true, tone: 'lcd', layout: 'round' },
    qingping_cgg3_white: { label: 'Qingping Temp & RH Monitor M (CGG3)', w: 70, h: 70, sw: 50, sh: 50, round: true, tone: 'eink', layout: 'round', inset: true },
    qingping_cgdk3_white: { label: 'Qingping Temp & RH Monitor Lite (CGDK3)', w: 70, h: 70, sw: 50, sh: 50, round: true, tone: 'darklcd', layout: 'round', inset: true },
  });
  // Native Govee Bluetooth reports. The H5104 finish is a manual choice.
  const GOVEE_FRONTS = Object.assign(Object.create(null), {
    govee_h5075_white: {label:'Govee H5075 · White / Black', code:'H5075'},
    govee_h5104_white: {label:'GoveeLife H5104 · White', code:'H5104'},
    govee_h5104_black: {label:'GoveeLife H5104 · Black', code:'H5104', black:true},
  });
  const goveeSVG = (key,id,m) => {
    const classic=m.code==='H5075',dark=classic||m.black, w=classic?106:102, x=120-w/2;
    const edge=dark?'#17181a':'#e9edf1', ink=dark?'#e7e7e8':'#676b70';
    return `<svg class="qfront" data-view="front" data-model="${key}" viewBox="0 0 240 182" role="img" aria-label="${esc(m.label)}">
      <defs>
        <linearGradient id="${id}rim" x2=".65" y2="1"><stop stop-color="${dark?'#525559':'#fff'}"/><stop offset=".5" stop-color="${edge}"/><stop offset="1" stop-color="${dark?'#0d0e10':'#cfd5da'}"/></linearGradient>
        <linearGradient id="${id}lcd" x2=".25" y2="1"><stop stop-color="${classic?'#d5efdb':'#e0e2df'}"/><stop offset="1" stop-color="${classic?'#b0cdb8':'#c3c6c3'}"/></linearGradient>
      </defs>
      <ellipse cx="120" cy="153" rx="50" ry="4" opacity=".16"/>
      <rect x="${x}" y="9" width="${w}" height="144" rx="13" fill="${m.black?'#28292b':'#f5f6f7'}" stroke="#939799" stroke-width=".55"/>
      <rect x="${x}" y="8" width="${w}" height="${classic?144:130}" rx="13" fill="url(#${id}rim)" stroke="${edge}"/>
      <rect x="77" y="${classic?21:17}" width="86" height="${classic?111:112}" rx="5" fill="url(#${id}lcd)" stroke="#767d7b" stroke-width="1"/>
      <g class="q-ink" id="qtemp" data-x="145" data-y="30" data-h="34" data-w="62" data-digit="17"></g>
      <text class="q-unit" id="qunit" x="147" y="39"></text>
      <path d="M82 76H158" stroke="#47524c" stroke-width=".7"/>
      <g class="q-ink" id="qhum" data-x="139" data-y="84" data-h="32" data-w="55" data-digit="16"></g>
      <text class="q-unit" id="qhunit" x="142" y="114"></text>
      <text x="120" y="${classic?145:148}" fill="${ink}" font-size="7.5" font-weight="600" text-anchor="middle">${classic?'Govee':'GoveeLife'}</text>
      <g class="qreading-cue" id="qcue" aria-hidden="true"><rect x="109" y="166" width="22" height="3" rx="1.5"/></g>
    </svg>`;
  };
  const SWITCHBOT_METERS = Object.assign(Object.create(null), {
    switchbot_meter_white:{label:'SwitchBot Meter · White',code:'WoSensorTH'},
    switchbot_meter_plus_white:{label:'SwitchBot Meter Plus · White',code:'WoMeterPlus',plus:true},
  });
  const THERMOPRO = Object.assign(Object.create(null), {
    thermopro_tp357_white:{label:'TempPro TP357 · White',code:'TP357'},
    thermopro_tp358_white_black:{label:'TempPro TP358 · White / Black',code:'TP358'},
    thermopro_tp359_white:{label:'TempPro TP359 · White',code:'TP359'},
  });
  // Neutral LCD surfaces. No Bluetooth report indicates the physical backlight.
  const thermoProSVG = (key,id,m) => {
    const square=m.code==='TP357',black=m.code==='TP358';
    const w=square?144:black?104:108,x=120-w/2,r=square?11:black?17:23;
    const sx=x+(square?16:9),sw=240-2*sx,sy=square?28:black?30:26;
    const tY=square?32:black?78:80,hY=square?77:32;
    return `<svg class="qfront" data-view="front" data-model="${key}" viewBox="0 0 240 182" role="img" aria-label="${esc(m.label)}">
      <defs>
        <linearGradient id="${id}shell" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset=".83" stop-color="#eee"/><stop offset="1" stop-color="#c7c9ca"/></linearGradient>
        <linearGradient id="${id}screen" x2=".3" y2="1"><stop stop-color="${square?'#c5d8ca':'#cccbbf'}"/><stop offset="1" stop-color="${square?'#a7bfaf':'#acaea2'}"/></linearGradient>
      </defs>
      <ellipse cx="120" cy="153" rx="${w*.45}" ry="4" opacity=".16"/>
      <rect x="${x}" y="8" width="${w}" height="144" rx="${r}" fill="url(#${id}shell)" stroke="#b6b7b9"/>
      ${black?`<path d="M88 16H99l4 7h34l4 -7h11q16 0 16 16v94q0 20 -17 20H89q-17 0 -17 -20V32q0 -16 16 -16Z" fill="#303033"/>
        <g stroke="#eee" fill="none" stroke-width="1.1"><circle cx="120" cy="135" r="3.4"/><path d="M118 140h4m-3 2h2"/></g>`:''}
      <rect x="${sx}" y="${sy}" width="${sw}" height="${square?84:black?96:93}" rx="${square?6:9}" fill="url(#${id}screen)" stroke="#777c77"/>
      ${square?`<rect x="${x+13}" y="25" width="${w-26}" height="90" rx="9" fill="none" stroke="#b5b7b7"/>`:''}
      <path d="M${sx+4} ${square?72:69}h${sw-8}" stroke="#545850" stroke-width=".9"/>
      ${black?'<path d="M81 114h78" stroke="#545850"/>':''}
      ${!black&&!square?'<path d="M96 123v12m24 -12v12m24 -12v12" stroke="#c7c7c7"/><text x="84" y="132" font-size="6" text-anchor="middle" fill="#73777b">°F/°C</text><text x="155" y="132" font-size="5" text-anchor="middle" fill="#73777b">CLEAR</text>':''}
      <text x="120" y="${square?138:19}" text-anchor="middle" font-size="${square?13:7}" font-weight="bold" font-style="italic" fill="#242425">Temp<tspan fill="#dc1738">Pro</tspan></text>
      <g class="q-ink" id="qtemp" data-x="${square?153:148}" data-y="${tY}" data-h="${square?35:32}" data-w="${square?80:65}" data-digit="18"></g>
      <text class="q-unit" id="qunit" x="${square?155:149}" y="${tY+31}"></text>
      <g class="q-ink" id="qhum" data-x="${square?144:143}" data-y="${hY}" data-h="31" data-w="58" data-digit="17"></g>
      <text class="q-unit" id="qhunit" x="147" y="${hY+30}"></text>
      <g class="qreading-cue" id="qcue" aria-hidden="true"><rect x="109" y="166" width="22" height="3" rx="1.5"/></g>
    </svg>`;
  };
  const bleFront = key => GOVEE_FRONTS[key] || SWITCHBOT_METERS[key] || THERMOPRO[key];
  const meterSVG = (key,id,m) => {
    const plus=m.plus,w=plus?144*64.5/79:144,x=120-w/2,
      sw=plus?96:102,sx=120-sw/2,r=plus?11:2;
    return `<svg class="qfront" data-view="front" data-model="${key}" viewBox="0 0 240 182" role="img" aria-label="${esc(m.label)}">
      <defs>
        <linearGradient id="${id}shell" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset=".82" stop-color="#f6f6f5"/><stop offset="1" stop-color="#d8d9da"/></linearGradient>
        <linearGradient id="${id}glass" x2=".6" y2="1"><stop stop-color="${plus?'#b7b6af':'#bfc0bf'}"/><stop offset="1" stop-color="${plus?'#999993':'#a3a6a6'}"/></linearGradient>
      </defs>
      <ellipse cx="120" cy="153" rx="${w*.45}" ry="4" fill="#000" opacity=".16"/>
      <rect x="${x}" y="8" width="${w}" height="144" rx="${plus?16:12}" fill="url(#${id}shell)" stroke="#c6c7c8"/>
      <rect x="${sx}" y="${plus?18:28}" width="${sw}" height="${plus?124:104}" rx="${r}" fill="url(#${id}glass)" stroke="#767779" stroke-width="1.2"/>
      <path d="M${sx+5} 83H${sx+sw-5}" stroke="#404343" stroke-width="${plus?1.8:1}"/>
      <g class="q-ink" id="qtemp" data-x="153" data-y="${plus?35:40}" data-h="${plus?40:34}" data-w="74" data-digit="19"></g>
      <text class="q-unit" id="qunit" x="145" y="${plus?31:38}"></text>
      <g class="q-ink" id="qhum" data-x="137" data-y="90" data-h="${plus?42:34}" data-w="54" data-digit="21"></g>
      <text class="q-unit" id="qhunit" x="141" y="${plus?131:123}"></text>
      <g class="qreading-cue" id="qcue" aria-hidden="true"><rect x="109" y="166" width="22" height="3" rx="1.5"/></g>
    </svg>`;
  };
  const ROOM_NATIVE = new Map([
    ...Object.entries(SENSOR_FRONTS).map(([key,p])=>[key,{kind:'qingping',p,label:p.label,keys:['temperature','humidity','battery']}]),
    ...Object.entries(SHELLY_CLIMATE).map(([key,p])=>[key,{kind:'shelly',p,label:p[0],keys:['temperature','humidity','battery']}]),
    ['sonoff_tp_wgzba',{kind:'sonoff',label:'SONOFF TP-WGZBA',keys:['climate']}],
    ['shelly_wave_ht',{kind:'wave',p:WAVE_HT.shelly_wave_ht,label:'Shelly Wave H&T',keys:['temperature','humidity','battery']}],
    ...inkOptions('room').map(o=>[o.value,{kind:'ink',p:inkModel(o.value,'room'),label:o.label,keys:inkModel(o.value,'room').keys}]),
    ...Object.entries(GOVEE_FRONTS).map(([key,p])=>[key,{kind:'govee',p,label:p.label,keys:['temperature','humidity','battery']}]),
    ...Object.entries(SWITCHBOT_METERS).map(([key,p])=>[key,{kind:'meter',p,label:p.label,keys:['temperature','humidity','battery']}]),
    ...Object.entries(THERMOPRO).map(([key,p])=>[key,{kind:'thermopro',p,label:p.label,keys:['temperature','humidity','battery']}]),
  ]);
  const roomStyle = c => { if(waveHT(c))return 'shelly_wave_ht'; const v=STYLES.includes(c?.variant)?c.variant:STYLES.includes(c?.style)?c.style:c?.model;return STYLES.includes(v)?v:'standard'; };
  const roomProfile = c => ROOM_NATIVE.get(roomStyle(c));
  const STYLES = ['standard', 'gauge', 'gradient', 'minimal', 'lcd', 'tile', 'thermometer', 'gradient_ring', 'double_ring', 'dial', 'neon', 'bars', 'netatmo', 'shelly', 'tado_v3', 'tado_x', 'nest', 'display_rect', 'display_round', 'vaillant_sensocomfort', ...Object.keys(ECOBEE_LABELS), ...ROOM_NATIVE.keys()];
  // illustration Netatmo (même photo détourée que appliance-trv-card, model: netatmo) : écran e-ink redessiné en direct
  const NET_IMG = window.__acImg("room-climate",0);
  const SNOW = (x, y, s, col) => `<g class="tv-snow" stroke="${col}" stroke-width="${s / 8}" stroke-linecap="round"><path d="M${x} ${y - s / 2} v${s} M${x - s * .43} ${y - s / 4} l${s * .86} ${s / 2} M${x - s * .43} ${y + s / 4} l${s * .86} ${-s / 2}"/></g>`;
  const FLAME = (x, y, s, col) => `<path class="tv-heat" transform="translate(${x} ${y}) scale(${s / 24})" fill="${col}" d="M17.66 11.2c-.23-.3-.51-.56-.77-.82-.67-.6-1.43-1.03-2.07-1.66C13.33 7.26 13 4.85 13.95 3c-.95.23-1.78.75-2.49 1.32-2.59 2.08-3.61 5.75-2.39 8.9.04.1.08.2.08.33 0 .22-.15.42-.35.5-.23.1-.47.04-.66-.12a.58.58 0 0 1-.14-.17c-1.13-1.43-1.31-3.48-.55-5.12C5.78 10 4.87 12.3 5 14.47c.06.5.12 1 .29 1.5.14.6.41 1.2.71 1.73 1.08 1.73 2.95 2.97 4.96 3.22 2.14.27 4.43-.12 6.07-1.6 1.83-1.66 2.47-4.32 1.53-6.6l-.13-.26c-.21-.46-.77-1.26-.77-1.26z"/>`;
  // écrans numériques (variant: display_rect / display_round) : photos détourées d'un afficheur rectangle (icônes thermomètre et goutte) et d'un afficheur rond,
  // écran redessiné en direct : grands chiffres 7 segments = température mesurée, consigne du thermostat lié en petit, humidité, flamme en chauffe
  const DISP_RECT = window.__acImg("room-climate",1);
  const DISP_ROUND = window.__acImg("room-climate",2);
  // Vaillant sensoCOMFORT VRC 720 : photo détourée (écran et bande tactile vidés), contenu redessiné en direct par _vaillant()
  const VAILLANT_IMG = window.__acImg("room-climate",3);
  const SEG7 = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g' };
  const seg7 = (ch, x, w, h, t) => {
    const poly = (pts) => `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`, g = t * 0.14, hh = h / 2;
    const hb = (yc) => poly([[t * 0.5 + g, yc], [t + g, yc - t / 2], [w - t - g, yc - t / 2], [w - t * 0.5 - g, yc], [w - t - g, yc + t / 2], [t + g, yc + t / 2]]);
    const vb = (xc, y0, y1) => poly([[xc, y0], [xc + t / 2, y0 + t / 2], [xc + t / 2, y1 - t / 2], [xc, y1], [xc - t / 2, y1 - t / 2], [xc - t / 2, y0 + t / 2]]);
    const P = { a: hb(t / 2), g: hb(hh), d: hb(h - t / 2), f: vb(t / 2, t * 0.5 + g, hh - g), b: vb(w - t / 2, t * 0.5 + g, hh - g), e: vb(t / 2, hh + g, h - t * 0.5 - g), c: vb(w - t / 2, hh + g, h - t * 0.5 - g) };
    return `<g transform="translate(${x} 0)">${(SEG7[ch] || '').split('').map((k) => `<path d="${P[k]}"/>`).join('')}</g>`;
  };
  // nombre en chiffres 7 segments (virgule décimale comprise), aligné à droite sur xr, penché comme sur l'écran
  const num7 = (txt, xr, y, h, maxW, wMax, lean = 8) => {
    const chars = [...String(txt).replace(',', '.')].slice(0, 6), digits = chars.filter((ch) => ch !== '.').length;
    const gap = wMax * 0.2, dotW = wMax * 0.28, dots = chars.length - digits;
    const w = Math.min(wMax, (maxW - dots * dotW - Math.max(0, digits - 1) * gap) / Math.max(1, digits)), t = Math.max(3, w * 0.22);
    let x = 0; const out = chars.map((ch) => { if (ch === '.') { const r = t * 0.62, o = `<circle cx="${(x + dotW / 2 - gap * 0.4).toFixed(1)}" cy="${(h - r).toFixed(1)}" r="${r.toFixed(1)}"/>`; x += dotW; return o; } const o = seg7(ch, x, w, h, t); x += w + gap; return o; });
    const x0 = xr - (x - gap) + h * Math.tan(lean * Math.PI / 180) * 0.5;
    return `<g class="dglow" fill="#fff" transform="translate(${x0.toFixed(1)} ${y}) skewX(${-lean})">${out.join('')}</g>`;
  };
  // arc de consigne du cadran Nest (270°, ouverture en bas), comme appliance-trv-card
  const NEST_ARC = (() => { const c = 199, r = 150, a0 = 135 * Math.PI / 180, a1 = 405 * Math.PI / 180, p = (a) => `${(c + r * Math.cos(a)).toFixed(1)} ${(c + r * Math.sin(a)).toFixed(1)}`; return `M${p(a0)} A${r} ${r} 0 1 1 ${p(a1)}`; })();
  const DIAL = { t0: 215, h0: 145, span: 110 };
  // outdoor_mode (#1145) : échelle des dessins (°C) et options qui n'ont de sens que dans une pièce
  const OUT = [-20, 45], ROOM_ONLY = ['entity_outdoor_temperature', 'entity_outdoor_temp', 'entity_outdoor_humidity', 'entity_window', 'entity_climate', 'entity_valve_position', 'entity_flow_temp', 'entity_status', 'entity_target'];
  const DEF_ICON = { double_ring: 'mdi:home-thermometer-outline' };
  // arc de cercle (degrés, 0 = droite, sens horaire)
  const arc = (cx, cy, r, a0, a1) => {
    const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  };
  // largeur d'un nombre 7 segments (même calcul que num7) et centrage du groupe « chiffres + unité » dans l'écran
  const numWidth = (txt, maxW, wMax) => {
    const toks = [...String(txt).slice(-5)], nd = toks.filter((c) => c !== '.').length, nDot = toks.length - nd, gap = wMax * 0.2;
    const w = Math.min(wMax, (maxW - (toks.length - 1) * gap - nDot * wMax * 0.3) / Math.max(1, nd)), dw = Math.max(Math.max(3, w * 0.22), w * 0.3);
    return nd * w + nDot * dw + (toks.length - 1) * gap;
  };
  const centerGroup = (txt, maxW, wMax, xc, unitLen, perChar, gapU = 9) => { const tw = numWidth(txt, maxW, wMax), G = tw + gapU + unitLen * perChar, xr = xc - G / 2 + tw; return { xr, xu: xr + gapU }; };
  // pictogrammes des petites valeurs (afficheurs en rotation), dessinés autour de (0,0)
  const DGLYPH = {
    temperature: '<path d="M-2.6 -8a2.6 2.6 0 0 1 5.2 0v9.5a5 5 0 1 1-5.2 0Z" fill="none"/><path d="M5 -6h3M5 -2h3"/>',
    setpoint: '<path d="M-2.6 -8a2.6 2.6 0 0 1 5.2 0v9.5a5 5 0 1 1-5.2 0Z" fill="none"/><path d="M5 -6h3M5 -2h3"/>',
    humidity: '<path d="M0 -9C4 -3 7 0 7 3.5a7 7 0 0 1-14 0C-7 0-4-3 0-9Z" fill="none"/>',
    pressure: '<path d="M-8 5A9.5 9.5 0 1 1 8 5" fill="none"/><path d="M0 3L4.5 -4.5"/><circle r="1.4" cy="3" fill="#fff"/>',
    co2: '<text y="3.6" font-size="10" font-weight="700" text-anchor="middle" fill="#fff" stroke="none">CO₂</text>',
  };
  const clamp01 = (v) => (fin(v) ? Math.max(0, Math.min(1, v)) : 0);
  // graduations d'une échelle en unité d'affichage : pas de 10 (°C) ou 20 (°F)
  const ticks = (lo, hi, step) => { const out = []; for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(v); return out; };
  let uid = 0;
  // options de couleur → variables CSS
  const COLORS = { color_comfort: '--appliance-ok-color', color_cool: '--appliance-cold-color', color_warm: '--appliance-heat-color',
    color_humidity: '--appliance-humidity-color', color_dry: '--appliance-warning-color', color_alert: '--appliance-alert-color' };
  // couleur saisie : [r, g, b] (sélecteur de couleur) ou texte CSS (#hex, nom…)
  const cssColor = (v) => (Array.isArray(v) && v.length >= 3 ? `rgb(${v.slice(0, 3).map((x) => Math.round(Number(x) || 0)).join(',')})` : typeof v === 'string' && /^[#a-z0-9(),.%\s-]+$/i.test(v.trim()) && v.trim() ? v.trim() : '');

  /* ---- gabarits HTML par style (ids communs : name, ric, chip, t, tu, h, trend, meta, win, bat, notes, spark, mm) ---- */
  const ICONS = '<ha-icon class="hic win" id="win" icon="mdi:window-open-variant" hidden></ha-icon><ha-icon class="hic bat" id="bat" icon="mdi:battery-alert-variant-outline" hidden></ha-icon>';
  const RIC = '<ha-icon class="ric" id="ric" hidden></ha-icon>';
  const HEAD = (chip = true) => `<div class="head">${RIC}<span class="name" id="name"></span>${ICONS}${chip ? '<span class="chip" id="chip"></span>' : ''}</div>`;
  const VT = '<div class="vt"><span id="t">--</span><small id="tu"></small></div>';
  const VH = '<div class="vh"><ha-icon icon="mdi:water-percent"></ha-icon><span id="h"></span><span class="trend" id="trend"></span></div>';
  const META = '<div class="meta" id="meta"></div><div class="meta" id="meta2"></div>', NOTES = '<div class="notes" id="notes"></div>';
  const SPARK = '<svg class="spark hide" id="spark" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path class="a" d=""/><path class="l" d=""/></svg>';
  const CLIM = '<div class="cstat" id="cstat" hidden></div><div class="clim" id="clim" hidden><ha-icon id="cico" icon="mdi:thermostat"></ha-icon><span class="cl" id="cl"></span><button id="cm" type="button">−</button><b id="ct"></b><button id="cp" type="button">+</button><div class="csel cfan" id="cfan" hidden><label id="lfan"><ha-icon icon="mdi:fan"></ha-icon><select id="sfan"></select></label></div></div>'
    + '<div class="crow"><div class="cmodes" id="cmodes" role="group" hidden></div>'
    + '<div class="csel" id="csel" hidden><label id="lpre"><ha-icon icon="mdi:tune-variant"></ha-icon><select id="spre"></select></label></div></div>';
  // icônes des modes (mêmes icônes que Home Assistant)
  const HVAC_ICON = { off: 'mdi:power', heat: 'mdi:fire', cool: 'mdi:snowflake', heat_cool: 'mdi:sun-snowflake-variant', auto: 'mdi:thermostat-auto', dry: 'mdi:water-percent', fan_only: 'mdi:fan' };
  const HVAC_ORDER = ['off', 'fan_only', 'dry', 'cool', 'heat', 'heat_cool', 'auto'];
  const MM = '<div class="mm" id="mm">' + ['min', 'avg', 'max'].map((k) => `<div data-k="${k}"><span></span><b></b><i></i></div>`).join('') + '</div>';

  const ecobeeSvg = (model, id, view) => {
    const large = /premium|enhanced/.test(model), premium = model === 'ecobee_premium', essential = model === 'ecobee_essential';
    if (premium) return `${HEAD()}<svg class="ecobee-screen eco-premium" data-model="${model}" data-view="front" data-action="unknown" viewBox="0 0 220 220" role="img" aria-label="${ECOBEE_LABELS[model]}">
      <defs>
        <linearGradient id="${id}ecoZinc" x2=".84" y2="1"><stop stop-color="#515052"/><stop offset=".16" stop-color="#8b8a88"/><stop offset=".34" stop-color="#403f3f"/><stop offset=".62" stop-color="#121214"/><stop offset=".95" stop-color="#898886"/></linearGradient>
        <linearGradient id="${id}ecoReflect" x2=".86" y2=".43"><stop stop-color="#323235"/><stop offset=".33" stop-color="#19191a"/><stop offset=".87" stop-color="#212123"/><stop offset="1" stop-color="#151516"/></linearGradient>
        <path id="${id}ecoBody" d="M110 13C185 13 207 34 207 110S185 207 110 207S13 185 13 110S35 13 110 13Z"/>
      </defs>
      <use href="#${id}ecoBody" y="4" opacity=".14"/>
      <use href="#${id}ecoBody" fill="#0a0a0b" stroke="url(#${id}ecoZinc)" stroke-width="4"/>
      <use href="#${id}ecoBody" transform="translate(4.4 4.4) scale(.96)" fill="url(#${id}ecoReflect)" stroke="#353437" stroke-width=".8"/>
      <path d="M28 62Q35 23 91 22" stroke="#777" stroke-width=".65" fill="none"/>
      <g class="eco-content" font-family="sans-serif" fill="#eee" text-anchor="middle">
        <text id="ecostate" x="110" y="55" font-size="9"></text>
        <text id="h" x="110" y="74" font-size="8" fill="#bbb"></text>
        <text id="t" x="108" y="129" font-size="48" font-weight="300">--</text>
        <text id="tu" x="110" y="141" font-size="8"></text>
        <rect class="eco-frame" x="71" y="149" width="78" height="21" rx="10.5" stroke="#555" fill="#161618"/>
        <text id="ecotarget" x="110" y="163" font-size="10"></text>
        <text x="110" y="191" font-size="7" fill="#777">ecobee</text>
      </g></svg>${META}${NOTES}`;
    const lite = model === 'ecobee3_lite';
    const outline = essential
      ? 'M110 24C170 24 196 49 196 110S170 196 110 196S24 171 24 110S50 24 110 24Z'
      : lite ? 'M110 19C172 19 201 43 201 110S172 201 110 201S19 177 19 110S48 19 110 19Z'
      : 'M110 14C182 14 206 36 206 110S182 206 110 206S14 184 14 110S38 14 110 14Z';
    return `${HEAD()}<svg class="ecobee-screen" data-model="${model}" data-view="${view==='angled'?'angled':'front'}" data-action="unknown" viewBox="0 0 220 220" role="img" aria-label="${ECOBEE_LABELS[model]}">
      <defs>
        <path id="${id}ecoFront" d="${outline}"/>
        <linearGradient id="${id}ecoIvory" x2=".12" y2="1"><stop stop-color="#e8e7e5"/><stop offset=".28" stop-color="#fff"/><stop offset=".68" stop-color="#dedcda"/><stop offset="1" stop-color="#aaa9a9"/></linearGradient>
        <radialGradient id="${id}ecoGlass" cx=".04" cy=".07" r=".97"><stop stop-color="#404044"/><stop offset=".46" stop-color="#1b1b1d"/><stop offset="1" stop-color="#0d0d10"/></radialGradient>
      </defs>
      <use href="#${id}ecoFront" x="${view==='angled'?-5:0}" y="6" opacity=".14"/>
      ${view==='angled'?`<use class="eco-side-housing" href="#${id}ecoFront" x="${lite?-3:essential?-8:-7}" y="2" fill="url(#${id}ecoIvory)" stroke="#bdbcb9"/>`:''}
      <use href="#${id}ecoFront" fill="url(#${id}ecoGlass)" stroke="#0b0b0c" stroke-width="2"/>
      <use href="#${id}ecoFront" transform="translate(2.2 2.2) scale(.98)" stroke="#fff" stroke-opacity=".095" fill="none"/>
      <g class="eco-content" fill="#fafafa" text-anchor="middle" font-family="sans-serif" transform="${large?'':'translate(18.7 16.5) scale(.83 .85)'}">
        <text id="ecostate" x="110" y="57" font-size="10"></text>
        <text id="h" x="110" y="74" font-size="9" fill="#c7c7ca"></text>
        <text id="t" x="${lite?84:108}" y="125" font-size="${large?46:lite?37:39}" font-weight="300">--</text>
        <text id="tu" x="${lite?84:110}" y="137" font-size="9"></text>
        ${lite?'<g id="eco-rail" data-target="missing"><path d="M155 55V169" stroke="#777" stroke-width="1.8" stroke-linecap="round" stroke-dasharray=".1 4.2" fill="none"/><g id="eco-lite-marker"><rect id="eco-lite-frame" class="eco-frame" x="131" y="101" width="48" height="20" rx="10" stroke="#505054" fill="#141416"/><text id="ecotarget" x="155" y="115" font-size="10"></text></g></g>':'<rect class="eco-frame" x="71" y="145" width="78" height="22" rx="11" stroke="#505054" fill="#141416"/><text id="ecotarget" x="110" y="160" font-size="10"></text>'}
      </g>
      <text x="110" y="${essential?181:lite?185:191}" font-size="7" font-family="sans-serif" text-anchor="middle" fill="#888">ecobee</text>
    </svg>${META}${NOTES}`;
  };
  const TPL = {
    ...Object.fromEntries(Object.keys(ECOBEE_LABELS).map(k=>[k,(id,_tmp,_scale,view)=>ecobeeSvg(k,id,view)])),
    standard: (id) => `<div class="halo"></div>${HEAD()}
      <div class="body"><div class="vals">${VT}<div class="vh"><span id="h"></span><span class="trend" id="trend"></span></div>${META}</div>
        <div class="gfx">
          <svg class="th" viewBox="0 0 18 46" aria-hidden="true"><rect x="5" y="2" width="8" height="34" rx="4" fill="none" stroke="var(--secondary-text-color)" stroke-opacity=".45" stroke-width="1.5"/>
            <circle cx="9" cy="38" r="6.5" fill="var(--c)"/><rect class="merc" id="merc" x="7" y="20" width="4" height="18" rx="2" fill="var(--c)"/></svg>
          <svg class="dr" viewBox="0 0 30 42" aria-hidden="true"><defs><clipPath id="${id}d"><path d="${DROP}"/></clipPath></defs>
            <path d="${DROP}" fill="var(--rc-hum)" fill-opacity=".12" stroke="var(--rc-hum)" stroke-width="1.5"/>
            <g clip-path="url(#${id}d)"><path class="wave" id="wave" fill="var(--rc-hum)" fill-opacity=".75" d=""/></g></svg>
        </div></div>${NOTES}${SPARK}`,
    gauge: () => `<div class="halo"></div><div class="g2">
        <div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true">
          <path class="trk" d="${arc(50, 50, 44, 135, 405)}" stroke-width="7" stroke-linecap="round"/><path class="arcv" id="ra" pathLength="100" d="${arc(50, 50, 44, 135, 405)}" stroke="var(--c)" stroke-width="7"/>
          <path class="trk" d="${arc(50, 50, 33, 135, 405)}" stroke-width="4" stroke-linecap="round"/><path class="arcv" id="rb" pathLength="100" d="${arc(50, 50, 33, 135, 405)}" stroke="var(--rc-hum)" stroke-width="4"/></svg>
          <div class="rv">${VT}<span id="h"></span></div></div>
        <div class="info">${HEAD(false)}<div class="row"><span class="chip" id="chip"></span><span class="trend" id="trend"></span></div>${META}${NOTES}</div></div>`,
    gradient: () => `<div class="water w2">${WAVE}<div></div></div><div class="water">${WAVE}<div></div></div>
      <div class="fg">${HEAD()}${VT}${VH}${META}${NOTES}</div>`,
    minimal: () => `${HEAD(false)}<div class="mrow">${VT}<span id="h"></span><span class="trend" id="trend"></span><span class="chip plain" id="chip"></span></div>
      <div class="mbar"><i id="hb"></i></div>${NOTES}`,
    lcd: () => `<div class="lbl head">${RIC}<span class="name" id="name"></span>${ICONS}<span class="chip" id="chip"></span></div>
      <div class="scr"><div class="l1"><span id="lin"></span><span class="ind" id="ind"></span></div>
        <div class="big"><span id="t">--</span><small id="tu"></small></div>
        <div class="l3"><span><span id="hl"></span><small>%RH</small></span><span class="trend" id="trend"></span>
          <svg class="face" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="8" r="1.2" fill="currentColor"/><circle cx="13" cy="8" r="1.2" fill="currentColor"/><path id="mouth" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d=""/></svg></div></div>
      ${META}${NOTES}`,
    tile: () => `<div class="corner">${ICONS}</div><div class="thead">${RIC}<span class="name" id="name"></span></div>
      <div class="ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="trk" cx="32" cy="32" r="27" stroke-width="5"/>
        <circle class="arcv" id="ra" cx="32" cy="32" r="27" pathLength="100" stroke="var(--rc-hum)" stroke-width="5" transform="rotate(-90 32 32)"/></svg><div class="rv">${VT}</div></div>
      <div class="tsub"><span class="dot"></span><span id="h"></span> · <span class="chip plain" id="chip"></span></div>`,
    thermometer: (id, tmp, scale) => {
      // échelle -20 → 40 °C (ou °F équivalents), tube et réservoir
      const [lo, hi] = scale(-20, 40), step = tmp.unit === '°F' ? 20 : 10, y0 = 22, y1 = 196;
      const y = (v) => y1 - ((v - lo) / (hi - lo)) * (y1 - y0);
      let tk = '';
      for (let v = Math.ceil(lo / (step / 5)) * (step / 5); v <= hi + 1e-9; v += step / 5) {
        const big = Math.abs(v / step - Math.round(v / step)) < 1e-6, yy = y(v).toFixed(1);
        tk += `<line class="tk" x1="${big ? 22 : 27}" x2="34" y1="${yy}" y2="${yy}" stroke-width="${big ? 1.6 : 0.8}"/>`;
        if (big) tk += `<text x="17" y="${(+yy + 3.5).toFixed(1)}" text-anchor="end">${Math.round(v)}</text>`;
      }
      return `<div class="hd">${RIC}<span class="name" id="name"></span>${ICONS}</div>${VT}${VH}<span class="chip" id="chip"></span>
        <svg class="th7" viewBox="0 0 130 250" aria-hidden="true" data-lo="${lo}" data-hi="${hi}" data-y0="${y0}" data-y1="${y1}">
          <defs><clipPath id="${id}k"><path d="M70 22a16 16 0 0 1 32 0v168a30 30 0 1 1-32 0Z"/></clipPath></defs>${tk}
          <path class="glass" d="M64 22a22 22 0 0 1 44 0v164a36 36 0 1 1-44 0Z"/>
          <g clip-path="url(#${id}k)"><rect x="40" y="0" width="100" height="250" fill="rgba(127,127,127,.22)"/><rect class="fill" id="tf" x="40" y="196" width="100" height="60"/>
</g>
          <path d="M77 30v150" stroke="#fff" stroke-opacity=".25" stroke-width="4" stroke-linecap="round"/></svg>
        ${MM}${NOTES}`;
    },
    gradient_ring: (id) => {
      const N = 40, a0 = 135, span = 270;
      const seg = Array.from({ length: N }, (_, k) => `<path class="seg" d="${arc(85, 85, 74, a0 + (span * k) / N, a0 + (span * (k + 1)) / N + 0.6)}" stroke="hsl(${200 - (k / N) * 150} 85% 52%)" stroke-width="9" style="transition-delay:${k * 18}ms"/>`).join('');
      return `<div class="g8"><div class="main">${HEAD(false)}
          <div class="ring8"><svg viewBox="0 0 170 170" aria-hidden="true"><path class="trk" d="${arc(85, 85, 74, a0, a0 + span)}" stroke-width="9" stroke-linecap="round"/>${seg}
            <path class="trk" d="${arc(85, 85, 60, a0, a0 + span)}" stroke-width="5" stroke-linecap="round"/><path class="arcv" id="rb" pathLength="100" d="${arc(85, 85, 60, a0, a0 + span)}" stroke="var(--rc-hum)" stroke-width="5"/></svg>
            <div class="v8"><div class="pill"><span class="pi t"><ha-icon icon="mdi:thermometer"></ha-icon></span>${VT}</div><div class="pill"><span class="pi h"><ha-icon icon="mdi:water-percent"></ha-icon></span><span id="h"></span></div></div></div>
          <div class="c8"><span class="chip" id="chip"></span><span class="trend" id="trend"></span></div>${NOTES}</div>
        <div class="side" id="side">
          <div class="mini"><b id="u8"></b><span class="tag hi" id="t8hi"></span><span class="tag lo" id="t8lo"></span><svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c12e"/><stop offset=".5" stop-color="#3fbf8f"/><stop offset="1" stop-color="#2ab4e6"/></linearGradient></defs>
            <path id="t8a" fill="url(#${id}g)" opacity=".2" d=""/><path class="l" id="t8l" stroke="url(#${id}g)" d=""/></svg></div>
          <div class="mini"><b>%</b><span class="tag hi" id="h8hi"></span><span class="tag lo" id="h8lo"></span><svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><path class="l" id="h8l" stroke="var(--rc-hum)" d=""/></svg></div>
        </div></div>`;
    },
    double_ring: () => `<span class="chip" id="chip"></span><div class="corner">${ICONS}</div>
      <div class="ring9"><svg viewBox="0 0 140 140" aria-hidden="true"><circle class="trk" cx="70" cy="70" r="64" stroke-width="5"/><circle class="trk" cx="70" cy="70" r="56" stroke-width="5"/>
        <circle class="arcv" id="ra" cx="70" cy="70" r="64" pathLength="100" stroke="var(--t9)" stroke-width="5" transform="rotate(-90 70 70)"/>
        <circle class="arcv" id="rb" cx="70" cy="70" r="56" pathLength="100" stroke="var(--h9)" stroke-width="5" transform="rotate(-90 70 70)"/></svg>
        <div class="c9">${RIC}<span class="name" id="name"></span>${VT}<div class="vh"><ha-icon icon="mdi:water-percent"></ha-icon><span id="h"></span></div></div></div>
      ${MM}<div class="lg9"><span><i style="background:var(--t9)"></i><span id="lt"></span></span><span><i style="background:var(--h9)"></i><span id="lh"></span></span></div>${NOTES}
      <svg class="bg9" id="bg9" viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true"><path class="a1" id="bgh" d=""/><path class="a2" id="bgt" d=""/><path class="l" id="bgl" d=""/></svg>`,
    dial: (id, tmp, scale) => {
      // cadran thermo-hygromètre : température sur l'arc du haut (215° → 325°), humidité sur l'arc du bas (145° → 35°)
      const [tlo, thi] = scale(0, 40), tstep = tmp.unit === '°F' ? 20 : 10;
      const aT = (v) => DIAL.t0 + ((v - tlo) / (thi - tlo)) * DIAL.span, aH = (v) => DIAL.h0 - (v / 100) * DIAL.span;
      const pt = (a, r) => [100 + r * Math.cos((a * Math.PI) / 180), 100 + r * Math.sin((a * Math.PI) / 180)];
      const line = (a, r0, r1, w) => { const [x0, y0] = pt(a, r0), [x1, y1] = pt(a, r1); return `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#3a3328" stroke-width="${w}"/>`; };
      const txt = (a, r, s, fs = 11) => { const [x, y] = pt(a, r); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="${fs}" fill="#3a3328">${s}</text>`; };
      let g = '';
      for (let v = tlo; v <= thi + 1e-9; v += tstep / 5) { const big = Math.abs(v / tstep - Math.round(v / tstep)) < 1e-6; g += line(aT(v), 74, big ? 64 : 69, big ? 1.4 : 0.7); }
      ticks(tlo, thi, tstep).forEach((v) => { g += txt(aT(v), 55, Math.round(v)); });
      for (let v = 0; v <= 100; v += 5) { const big = v % 20 === 0; g += line(aH(v), 74, big ? 64 : 69, big ? 1.4 : 0.7); }
      [0, 20, 40, 60, 80, 100].forEach((v) => { g += txt(aH(v), 55, v); });
      return `${HEAD()}<svg class="dial" viewBox="0 0 200 200" aria-hidden="true" data-tlo="${tlo}" data-thi="${thi}">
          <defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d68b"/><stop offset=".45" stop-color="#c9973f"/><stop offset="1" stop-color="#8a6324"/></linearGradient>
            <radialGradient id="${id}f" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#efe7d4"/></radialGradient></defs>
          <circle cx="100" cy="100" r="97" fill="url(#${id}b)"/><circle cx="100" cy="100" r="88" fill="url(#${id}f)" stroke="#7a5520" stroke-width="1"/>
          <path id="zt" d="" fill="none" stroke="#43a047" stroke-opacity=".55" stroke-width="5"/><path id="zh" d="" fill="none" stroke="#26b5c9" stroke-opacity=".55" stroke-width="5"/>
          ${g}${txt(270, 32, tmp.unit, 12)}${txt(90, 32, '%RH', 10)}
          <g class="needle" id="nh"><g class="wob b"><path d="M100 100L98.4 112L100 168L101.6 112Z" fill="#1f6fbf"/></g></g>
          <g class="needle" id="nt"><g class="wob"><path d="M100 100L98.2 88L100 30L101.8 88Z" fill="#c62828"/></g></g>
          <circle cx="100" cy="100" r="6" fill="#3a3328"/><circle cx="100" cy="100" r="2.2" fill="#c9973f"/>
          <ellipse cx="78" cy="58" rx="46" ry="20" fill="#fff" opacity=".18" transform="rotate(-25 78 58)"/></svg>
        <div class="d10">${VT}<span id="h"></span><span class="trend" id="trend"></span></div>${META}${NOTES}`;
    },
    netatmo: (id) => `${HEAD()}<svg class="net" viewBox="-12 -12 440 422" aria-hidden="true">
        <defs><radialGradient id="${id}g" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#ff8a00" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a00" stop-opacity="0"/></radialGradient>
          <linearGradient id="${id}k" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#c3c3c3"/><stop offset="1" stop-color="#b3b3b3"/></linearGradient></defs>
        <ellipse class="tv-glow" cx="208" cy="199" rx="250" ry="250" fill="url(#${id}g)"/>
        <image href="${NET_IMG}" x="0" y="0" width="416" height="398"/>
        <rect x="147" y="93" width="134" height="200" fill="url(#${id}k)"/>
        <text class="tv-ink" id="t" x="212" y="196" text-anchor="middle" font-size="44" font-weight="700" letter-spacing="-1">--</text>
        <text class="tv-ink" id="tu" x="262" y="125" font-size="15" font-weight="700">°C</text>
        ${FLAME(158, 238, 24, '#222')}
        <text class="tv-ink" id="h" x="232" y="264" text-anchor="middle" font-size="28" font-weight="700" opacity=".8"></text>
        ${SNOW(170, 116, 20, '#222')}</svg>${META}${NOTES}`,
    // Shelly BLU H&T : boîtier blanc (shelly_case: white) ou noir (black), écran e-ink standard (shelly_display: normal) ou inversé (inverted) ;
    // grande température, humidité, pile et visage de confort
    shelly_wave_ht: () => `${HEAD()}${waveHTArt(WAVE_HT.shelly_wave_ht)}${META}${NOTES}`,
    shelly: (id) => `${HEAD()}<svg class="shy" id="shy" viewBox="0 0 240 250" aria-hidden="true">
        <defs><linearGradient id="${id}w" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e6e9"/></linearGradient>
          <linearGradient id="${id}b" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#3a3d42"/><stop offset="1" stop-color="#15171a"/></linearGradient></defs>
        <ellipse cx="120" cy="238" rx="84" ry="7" fill="#000" opacity=".22"/>
        <rect class="cw" x="18" y="10" width="204" height="218" rx="40" fill="url(#${id}w)" stroke="rgba(0,0,0,.16)"/>
        <rect class="cb" x="18" y="10" width="204" height="218" rx="40" fill="url(#${id}b)" stroke="rgba(255,255,255,.14)"/>
        <rect class="scr" x="38" y="30" width="164" height="170" rx="14" stroke="rgba(0,0,0,.35)"/>
        <g transform="translate(52 46)" fill="none" stroke="currentColor" stroke-width="2"><rect x="0" y="0" width="28" height="14" rx="3.5"/><rect x="29.5" y="4.5" width="3" height="5" rx="1" fill="currentColor" stroke="none"/><rect id="shbatf" x="3.5" y="3.5" width="21" height="7" rx="1.5" fill="currentColor" stroke="none"/></g>
        <g transform="translate(178 53)" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle r="12"/><circle cx="-4.2" cy="-3.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="4.2" cy="-3.5" r="1.4" fill="currentColor" stroke="none"/><path id="shmouth" d="M-5.5 4Q0 8.5 5.5 4"/></g>
        <text class="ink" id="t" x="106" y="136" text-anchor="middle" font-size="62" font-weight="700" letter-spacing="-1">--</text>
        <text class="ink" id="tu" x="192" y="94" text-anchor="end" font-size="20" font-weight="700"></text>
        <g id="shhum"><path d="M70 158c-5.500 6.500-7.500 9.500-7.500 13a7.500 7.500 0 0 0 15 0c0-3.500-2-6.500-7.500-13Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><text class="ink" id="h" x="92" y="177" font-size="26" font-weight="700"></text></g></svg>${META}${NOTES}`,
    // Tado V3+ : thermostat blanc à matrice de points (température en points lumineux), flèches et bouton rond
    tado_v3: (id) => `${HEAD()}<svg class="tdv" id="tdv" viewBox="0 0 220 220" aria-hidden="true">
        <defs><linearGradient id="${id}w" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2e5e8"/></linearGradient></defs>
        <ellipse cx="110" cy="212" rx="82" ry="6" fill="#000" opacity=".2"/>
        <rect x="14" y="8" width="192" height="196" rx="48" fill="url(#${id}w)" stroke="rgba(0,0,0,.12)"/>
        <rect x="22" y="14" width="176" height="60" rx="40" fill="#fff" opacity=".5"/>
        <g id="tdots"></g>
        <text class="tdh" id="h" x="110" y="150" text-anchor="middle"></text>
        <text id="t" style="display:none">--</text><text id="tu" style="display:none"></text>
        <g fill="none" stroke="#c4cad0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M62 172l9 8 9-8"/><path d="M96 180l9-8 9 8"/></g>
        <circle cx="168" cy="176" r="17" fill="#fff" fill-opacity=".5" stroke="#c9ced3" stroke-width="1.6"/></svg>${META}${NOTES}`,
    // Tado X : thermostat noir à écran lumineux (grande température, vagues de chauffe, calendrier du programme) et trois boutons
    tado_x: (id) => `${HEAD()}<svg class="tdx" id="tdx" viewBox="0 0 220 220" aria-hidden="true">
        <defs><linearGradient id="${id}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2c30"/><stop offset="1" stop-color="#121316"/></linearGradient>
          <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6d9dd"/></linearGradient></defs>
        <ellipse cx="110" cy="212" rx="82" ry="6" fill="#000" opacity=".25"/>
        <rect x="8" y="8" width="204" height="200" rx="52" fill="url(#${id}s)"/>
        <rect x="16" y="12" width="188" height="192" rx="46" fill="url(#${id}k)"/>
        <g class="disp">
          <g class="waves" fill="none" stroke="#9fb4ea" stroke-width="2.4" stroke-linecap="round"><path d="M96 66c-6-6 6-10 0-16"/><path d="M110 66c-6-6 6-10 0-16"/><path d="M124 66c-6-6 6-10 0-16"/></g>
          <g class="cal" fill="none" stroke="#9fb4ea" stroke-width="2"><rect x="30" y="112" width="20" height="18" rx="3"/><path d="M30 118h20M36 109v6M44 109v6"/></g>
          <text class="ink" id="t" x="112" y="128" text-anchor="middle" font-size="58" font-weight="600">--</text>
          <text class="ink" id="tu" x="176" y="88" text-anchor="middle" font-size="18" font-weight="600"></text>
          <text class="tdh" id="h" x="110" y="150" text-anchor="middle"></text></g>
        <g fill="#26282c" stroke="#3a3d42" stroke-width="1"><circle cx="58" cy="174" r="20"/><circle cx="110" cy="174" r="20"/><circle cx="162" cy="174" r="20"/></g>
        <g fill="none" stroke="#9aa0a8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M50 171l8 7 8-7"/><path d="M154 177l8-7 8 7"/></g><circle cx="110" cy="174" r="4.2" fill="#9aa0a8"/></svg>${META}${NOTES}`,
    // Google Nest : en grand la température mesurée, en petit la consigne du thermostat lié, humidité en bas
    nest: (id) => `${HEAD()}<svg class="nest" viewBox="0 0 398 398" aria-hidden="true">
        <defs><radialGradient id="${id}k" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#111"/><stop offset="1" stop-color="#000"/></radialGradient>
          <radialGradient id="${id}h" cx=".5" cy=".42" r=".65"><stop offset="0" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c2410c"/></radialGradient>
          <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f1f1"/><stop offset=".5" stop-color="#9a9a9a"/><stop offset="1" stop-color="#e4e4e4"/></linearGradient></defs>
        <circle cx="199" cy="199" r="196" fill="url(#${id}r)"/>
        <circle cx="199" cy="199" r="186" fill="url(#${id}k)"/>
        <circle class="nest-heat" cx="199" cy="199" r="186" fill="url(#${id}h)"/>
        <path d="${NEST_ARC}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="10" stroke-linecap="round"/>
        <path class="nest-arc" id="narc" d="${NEST_ARC}" fill="none" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>
        <text class="nst" id="nmode" x="199" y="128" text-anchor="middle" font-size="20" font-weight="600" letter-spacing="2" opacity=".85"></text>
        <text class="nst" x="199" y="236" text-anchor="middle" font-size="104"><tspan id="t">--</tspan><tspan font-size="60" dy="-34">°</tspan></text>
        <text class="nst" id="nsmall" x="199" y="304" text-anchor="middle" font-size="40" font-weight="500"></text>
        <g class="nst" opacity=".85"><path id="ndrop" d="M168 334 q-9 12 -9 18 a9 9 0 0 0 18 0 q0 -6 -9 -18z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><text id="h" x="186" y="352" font-size="26"></text></g>
        <g class="nest-snow" stroke="#7cc4ff" stroke-width="3.2" stroke-linecap="round"><path d="M199 84 v52 M176.6 97 l44.8 26 M176.6 123 l44.8 -26"/></g></svg>${META}${NOTES}`,
    // afficheur rectangle : température mesurée en grands chiffres, arc = consigne du thermostat lié, consigne et humidité en bas
    display_rect: () => `${HEAD()}<svg class="disp" viewBox="0 0 340 462" aria-hidden="true">
        <ellipse cx="170" cy="458" rx="122" ry="7" fill="#000" opacity=".3"/><image href="${DISP_RECT}" width="340" height="462"/><g class="dscr" id="dscr"></g></svg>${META}${NOTES}`,
    // afficheur rond : même principe, voyant du haut orange en chauffe
    display_round: () => `${HEAD()}<svg class="disp" viewBox="0 0 346 406" aria-hidden="true">
        <ellipse cx="173" cy="402" rx="124" ry="6" fill="#000" opacity=".3"/><image href="${DISP_ROUND}" width="346" height="406"/><g class="dscr" id="dscr"></g></svg>${META}${NOTES}`,
    // Vaillant sensoCOMFORT : bande tactile à droite de l'écran = − / + de la consigne du thermostat lié
    vaillant_sensocomfort: () => `${HEAD()}<div class="vlt"><svg class="vsc" viewBox="0 0 640 452" aria-hidden="true">
        <ellipse cx="335" cy="446" rx="262" ry="6" fill="#000" opacity=".28"/><image href="${VAILLANT_IMG}" width="640" height="444"/>
        <g id="vscr"></g><g id="vstrip"></g>
        <rect class="vbtn" id="vplus" x="480" y="90" width="54" height="84" rx="22" tabindex="0" role="button"/>
        <rect class="vbtn" id="vminus" x="480" y="174" width="54" height="76" rx="22" tabindex="0" role="button"/></svg>
        <div class="vside"><div class="vtiles" id="vtiles"></div>${META}${NOTES}</div></div>`,
    neon: () => `${HEAD()}${VT}${VH}${META}${NOTES}${SPARK}`,
    bars: () => `${HEAD()}<div class="b12">
        <div class="col"><div class="cv"><span id="t">--</span><small id="tu"></small></div><div class="tube"><span class="zone" id="zbt"></span><i id="bt"></i></div><ha-icon icon="mdi:thermometer"></ha-icon></div>
        <div class="col"><div class="cv"><span id="h"></span></div><div class="tube"><span class="zone" id="zbh"></span><i class="h" id="bh"></i></div><ha-icon icon="mdi:water-percent"></ha-icon></div>
        <div class="side"><span class="trend" id="trend"></span>${META}${NOTES}</div></div>`,
  };

  const QCSS = `
ha-card.q-native{padding:10px;display:flex;flex-direction:column;gap:4px;container-type:inline-size;justify-content:flex-start;cursor:default}
.q-native .qtitle{display:grid;place-items:center;min-height:2.5em;font-size:13px;line-height:1.25;font-weight:600;color:var(--primary-text-color);overflow-wrap:anywhere;text-align:center}
.q-native .qfront{display:block;width:calc(210px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer}
.q-native .q-ink{fill:#253337}.q-native .q-unit{font:600 9px system-ui,sans-serif;fill:#26332c}
.q-native .q-ink .dglow{fill:#253337;filter:none;animation:none}
.q-native .qreading-cue{fill:#9aa3ad;opacity:.25}
.q-native .qreading-cue.q-changed{fill:#3593cc;opacity:1}
.q-native .qbattery{display:flex;justify-content:center;align-items:center;gap:5px;font-size:12px;color:var(--secondary-text-color);min-height:16px}
.q-native .qbattery ha-icon{--mdc-icon-size:16px}.q-native .qbattery.low{color:var(--rc-alert)}
.q-native .qbat-alert{opacity:0}.q-native.q-low .qbat-alert{opacity:1;animation:qbatpulse 1.6s ease-in-out infinite}
.q-native .qstatus{font-size:10px;color:var(--secondary-text-color);text-align:center}
@keyframes qbatpulse{0%,100%{opacity:1}50%{opacity:.35}}
.q-native.noanim *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.q-native *{animation:none!important;transition:none!important}}
@container(max-width:175px){.q-native .qtitle{font-size:12px}.q-native .qbattery{font-size:10px}}
`;
  const sensorSVG = (key, id) => {
    if(THERMOPRO[key])return thermoProSVG(key,id,THERMOPRO[key]);
    if(SWITCHBOT_METERS[key])return meterSVG(key,id,SWITCHBOT_METERS[key]);
    if(GOVEE_FRONTS[key])return goveeSVG(key,id,GOVEE_FRONTS[key]);
    const m = SENSOR_FRONTS[key], k=Math.min(162/m.w,144/m.h), w=m.w*k,h=m.h*k,x=(240-w)/2,y=8+(144-h)/2,
      sw=m.sw*k,sh=m.sh*k,sx=(240-sw)/2,sy=y+(h-sh)/2,rx=m.round?w/2:w*m.radius;
    const face=m.tone==='eink'?'#e2e6e3':m.tone==='darklcd'?'#a3aca7':'#b5bfba';
    const top=sy+sh*(m.round?.18:.12), th=m.layout==='small'?sh*.46:m.layout==='clock'?sh*.55:m.round?sh*.32:sh*.42;
    const bottom=m.layout==='clock'?sy+sh*.75:sy+sh*.61,hh=m.layout==='small'||m.layout==='clock'?sh*.19:m.round?sh*.24:sh*.28;
    const maxW=m.round?sw*.61:sw*.68,unitX=m.round?120+sw*.25:sx+sw*.81;
    const tX=m.layout==='clock'?sx+sw*.78:unitX-3, hX=m.layout==='clock'?sx+sw*.82:unitX-3;
    return `<svg class="qfront" data-model="${key}" data-view="front" viewBox="0 0 240 182" role="img" aria-label="${esc(m.label)}">
      <defs><linearGradient id="${id}qbody" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#f5f6f7"/><stop offset="1" stop-color="#c7cfd3"/></linearGradient>
        <linearGradient id="${id}qface" x2=".8" y2="1"><stop stop-color="${face}"/><stop offset="1" stop-color="${m.tone==='eink'?'#cbd3cf':m.tone==='darklcd'?'#88948d':'#9daaa4'}"/></linearGradient></defs>
      <ellipse cx="120" cy="${y+h+3}" rx="${w*.41}" ry="4" fill="#000" opacity=".16"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${id}qbody)" stroke="#b5c0c5" stroke-width=".8"/>
      <rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="${Math.max(2,rx-3)}" fill="none" stroke="#fff" stroke-opacity=".8"/>
      ${m.bezel?`<rect x="${x+4}" y="${y+4}" width="${w-8}" height="${h-8}" rx="${rx-3}" fill="#a8b4be"/>`:''}
      ${m.inset?`<circle cx="120" cy="${y+h/2}" r="${w/2-4}" fill="#e3e8eb" stroke="#c2cbd0" stroke-width=".6"/>`:''}
      <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${m.round?sw/2:m.layout==='clock'?8:3}" fill="url(#${id}qface)" stroke="${m.tone==='eink'?'#a7b2b3':'#7e8c86'}" stroke-width="1"/>
      ${m.layout==='round'? `<path d="M${sx+sw*.08} ${sy+sh*.55} H${sx+sw*.92}" stroke="#66786e" stroke-width=".65"/>`:''}
      ${m.layout==='clock'? `<path d="M${x+w-3} ${y+h*.32}v${h*.11}m0 ${h*.12}v${h*.11}" stroke="#aeb9c0" stroke-width="1.4" stroke-linecap="round"/>`:''}
      ${m.vent?`<rect x="115" y="${y+h-6}" width="10" height="1.9" rx=".8" fill="#8e9aa0"/>`:''}
      <g class="q-ink" id="qtemp" data-x="${tX}" data-y="${top}" data-h="${th}" data-w="${maxW}" data-digit="${th*.53}"></g>
      <text class="q-unit" id="qunit" x="${m.layout==='clock'?sx+sw*.81:unitX}" y="${top+9}"></text>
      <g class="q-ink" id="qhum" data-x="${hX}" data-y="${bottom}" data-h="${hh}" data-w="${m.layout==='clock'?maxW*.56:maxW}" data-digit="${hh*.54}"></g>
      <text class="q-unit" id="qhunit" x="${m.layout==='clock'?sx+sw*.86:unitX}" y="${bottom+8}"></text>
      <g class="qreading-cue" id="qcue" aria-hidden="true"><rect x="109" y="166" width="22" height="3" rx="1.5"/></g>
      <g class="qbat-alert" aria-hidden="true" transform="translate(153 160)" stroke="#db4437" stroke-width="1.8" fill="none"><rect width="19" height="11" rx="2"/><rect x="19" y="3" width="3" height="5" fill="#db4437" stroke="none"/><rect x="3" y="3" width="4" height="5" fill="#db4437" stroke="none"/></g>
    </svg>`;
  };

  class ApplianceRoomClimateCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      const native=roomProfile(c);
      if(native?.kind==='sonoff')return {entity_climate:'climate+one'};
      if (native) return Object.fromEntries(native.keys.map(k=>['entity_'+k,'sensor@'+k+'+one']));
      if (c?.outdoor_mode === true) return {
        _: 'battery',
        entity_temperature: 'sensor@temperature:outdoor_temperature|outside_temperature;$temperature',
        entity_humidity: 'sensor@humidity:outdoor_humidity|outside_humidity|humidity_outdoor;sensor@humidity+one',
      };
      return {
        _: 'humidity battery',
        entity_temperature: 'sensor@temperature:temperature|temp|current_temperature|inside_temperature|room_temperature!target|max|min|chip|cpu|device|set|outdoor|outside;sensor@temperature!target|chip|cpu|device|outdoor|outside+one',
        entity_climate: 'climate', entity_window: 'binary_sensor@window;binary_sensor:window|open_window', entity_valve_position: 'sensor:valve_position|valve_opening|pi_heating_demand',
        entity_outdoor_temperature: 'sensor@temperature:outdoor_temperature|outside_temperature', entity_outdoor_humidity: 'sensor@humidity:outdoor_humidity|outside_humidity|humidity_outdoor',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const S = (hass && hass.states) || {}, ids = Object.keys(S), dc = (i, d) => i.startsWith('sensor.') && (S[i].attributes || {}).device_class === d;
      const out = /(outdoor|outside|exterieur|extérieur|ext_|_ext|weather|meteo|météo|garden|jardin)/i;
      const t = ids.find((i) => dc(i, 'temperature') && !out.test(i)) || '';
      const twin = t && t.replace(/temp(erature)?/i, 'humidity');
      const h = (twin && S[twin] && twin) || ids.find((i) => dc(i, 'humidity') && !out.test(i)) || '';
      return { entity_temperature: t, entity_humidity: h };
    }
    _cancelEcoTarget() {
      clearTimeout(this._climTimer); clearTimeout(this._climClr);
      this._climTimer = this._climClr = this._pending = null;
    }
    _ecoWritable(k) {
      return !!k && fin(k.t) && /^(heat|cool)$/i.test(k.cs.state) && !!(Number(k.a.supported_features) & 1) && !(fin(k.min)&&fin(k.max)&&k.min>k.max);
    }
    setConfig(c) {
      if (this._c && Object.hasOwn(ECOBEE_LABELS,this._style())) this._cancelEcoTarget();
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      const native=roomProfile(c);
      if(native){
        const discovered=c, input=this._dvIn||c, one=[].concat(input.device||[]).filter(Boolean).length===1,
          keys=native.keys.map(k=>'entity_'+k),variant=roomStyle(c);
        if(native.kind==='ink')c=inkSafeConfig(c,native.p);
        c={...c,variant,entity:false,entity_climate:false,entity_window:false,entity_outdoor_mode:false,outdoor_mode:false,
          entity_pressure:false,entity_co2:false,entity_valve_position:false,entity_outdoor_temperature:false,entity_outdoor_humidity:false,entity_outdoor_temp:false,
          show_graph:false,show_dew_point:false,show_advice:false,show_status:c.show_status!==false,rotate_seconds:0,tap_action:'more-info',
          hold_action:null,double_tap_action:null,extra_controls:[],extra_tiles:[]};
        for(const k of Object.keys(c))if(k.startsWith('entity_')&&!keys.includes(k))c[k]=false;
        for(const k of keys)c[k]=Object.prototype.hasOwnProperty.call(input,k)?input[k]:(one?discovered[k]:undefined);
        // No delayed climate command survives a switch to a read-only sensor.
        clearTimeout(this._climTimer);clearTimeout(this._climClr);this._climTimer=null;this._climClr=null;this._pending=null;
      }
      if (window.applianceSize) window.applianceSize(this, c);
      this._c = { show_status: true, show_outdoor: true, show_dew_point: true, show_advice: true, show_graph: true,
        humidity_min: 35, humidity_max: 65, mold_humidity: 70, battery_low: 20, history_days: 7, history_mode: 'both', ...c };
      // alias : entity (climate.*) = entity_climate, entity_outdoor_temp = entity_outdoor_temperature
      if (!this._c.entity_climate && /^climate\./.test(String(this._c.entity || ''))) this._c.entity_climate = this._c.entity;
      if (!this._c.entity_outdoor_temperature && this._c.entity_outdoor_temp) this._c.entity_outdoor_temperature = this._c.entity_outdoor_temp;
      // outdoor_mode (#1145) : la carte mesure le dehors ; un capteur donné seulement comme « extérieur » devient celui de la carte
      if (this._c.outdoor_mode === true) {
        const o = this._c;
        // With a device, explicit outdoor aliases also take precedence over discovered sensors.
        const input = this._dvIn;
        if (input?.device?.length) {
          for (const key of ['temperature', 'humidity']) {
            const main = 'entity_' + key, outside = 'entity_outdoor_' + key;
            if ((input[main] === undefined || input[main] === '') && o[outside]) o[main] = o[outside];
          }
        } else if (!o.entity_temperature && !o.entity_humidity) {
          o.entity_temperature = o.entity_outdoor_temperature; o.entity_humidity = o.entity_outdoor_humidity;
        }
        ROOM_ONLY.forEach((k) => { delete o[k]; });
      }
      this._built = false; this._qCue?.cancel(); this._qLast = null; this._qCue = null; this._hist = null; this._histAt = 0; this._rot = 0; this._startRot();
      if (this._hass) this._render();
    }
    // Home Assistant renvoie hass à chaque changement d'état de toute l'installation : on ne redessine que si
    // une entité de la carte (ou la langue / les unités) a changé. Moins de travail, et plus de petits sauts
    // de mise en page qui font remonter la page toute seule sur iPhone (Safari)
    set hass(h) {
      const old = this._hass;
      this._hass = h;
      if (this._dlg) this._dlg.hass = h;
      if (!this._c) return;
      if (!(this._built && old && !this._changed(old, h))) this._render();
      // extra_controls (#1027) : cette carte ne passe pas par applianceChanged (rien n'est redessiné si les commandes n'ont pas changé)
      if (!roomProfile(this._c) && window.applianceExtraControls) window.applianceExtraControls(this, this._c, h);
    }
    _changed(o, h) {
      const c = this._c;
      if(bleFront(this._style())&&(o.entities!==h.entities||o.devices!==h.devices))return true;
      if (o.locale !== h.locale || o.language !== h.language || o.config !== h.config) return true;
      return ['entity_temperature', 'entity_humidity', 'entity_outdoor_temperature', 'entity_outdoor_humidity', 'entity_window', 'entity_battery', 'entity_climate', 'entity_valve_position', 'entity_pressure', 'entity_co2', 'entity_flow_temp', 'entity_status', 'entity_target']
        .some((k) => c[k] && o.states[c[k]] !== h.states[c[k]]);
    }
    get hass() { return this._hass; }
    connectedCallback() { this._tick = setInterval(() => { if (this._hass && this._c) this._render(); }, 60000); this._startRot(); }
    disconnectedCallback() {
      if (this._c && Object.hasOwn(ECOBEE_LABELS,this._style())) this._cancelEcoTarget();
      clearInterval(this._tick); clearInterval(this._rotTimer); this._rotTimer = null;
      // consigne déjà envoyée : on lâche tout de suite la valeur en attente au lieu de laisser courir le minuteur de 4 s
      if (this._climClr) { clearTimeout(this._climClr); this._climClr = null; this._pending = null; }
    }
    // rotate_seconds : sur les afficheurs, la grande valeur change toutes les N secondes (température, consigne, humidité, pression, CO₂)
    _startRot() {
      clearInterval(this._rotTimer); this._rotTimer = null;
      const sec = Number(this._c && this._c.rotate_seconds);
      if (sec > 0 && this.isConnected) this._rotTimer = setInterval(() => { this._rot = (this._rot || 0) + 1; if (this._hass && this._built) this._render(); }, Math.max(1, sec) * 1000);
    }
    // variant : nom du style ; « style » reste accepté (anciennes configs) quand c'est un nom de style,
    // car dans une carte picture-elements, style est l'objet CSS de positionnement de Home Assistant
    _style() { return roomStyle(this._c); }
    _out() { return !!this._c && this._c.outdoor_mode === true; }
    // bornes de l'échelle dessinée : celles du dehors en outdoor_mode, sinon celles du style
    _scale(loC, hiC, tmp) { const [a, b] = this._out() ? OUT : [loC, hiC]; return [tmp.c(a), tmp.c(b)]; }
    getCardSize() { if(Object.hasOwn(ECOBEE_LABELS,this._style()))return 5; if(roomProfile(this._c)?.kind==='ink')return 4;return { thermometer: 6, double_ring: 5, gradient_ring: 4, dial: 5, netatmo: 5, shelly: 4, tado_v3: 4, tado_x: 4, nest: 5, display_rect: 5, display_round: 5, vaillant_sensocomfort: 5, tile: 2 }[this._style()] || 2; }
    getGridOptions() {
      const st = this._style();
      if (ROOM_NATIVE.has(st)) return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 2 };
      if (st === 'tile') return { columns: 3, min_columns: 2, rows: 'auto', min_rows: 2 };
      if (st === 'thermometer') return { columns: 4, min_columns: 3, rows: 'auto', min_rows: 4 };
      if (st === 'vaillant_sensocomfort') return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 3 }; // pensé pour la pleine largeur
      return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 2 };
    }

    /* ---- textes ---- */
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _fmt(v, d = 1) { return fin(v) ? v.toLocaleString(window.applianceLocale(this._c, this._hass), { minimumFractionDigits: d, maximumFractionDigits: d }) : '--'; }
    _tmp() { return window.applianceTemp(this._hass, this._c); }
    _st(id) { return id && this._hass && this._hass.states[id]; }
    _raw(id) { const s = this._st(id);if(waveHT(this._c)){const c=this._c,kind=id===c.entity_temperature||id===c.entity_outdoor_temperature?'temperature':id===c.entity_humidity||id===c.entity_outdoor_humidity?'humidity':id===c.entity_battery?'battery':null;return waveHTMeasure(s,kind);} if (!s || BAD.test(String(s.state))) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return Number.isFinite(v) ? v : NaN; }
    // température d'une entité dans l'unité d'affichage
    _temp(id) { const v = this._raw(id); return fin(v) ? this._tmp().conv(v, this._st(id)) : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // seuil réglé dans l'éditeur (unité d'affichage), sinon valeur par défaut écrite en °C
    _thr(k, defC) { const v = this._c[k]; return v === '' || v == null || !Number.isFinite(Number(v)) ? (defC == null ? NaN : this._tmp().c(defC)) : Number(v); }
    _num(k, def) { const v = this._c[k]; return v === '' || v == null || !Number.isFinite(Number(v)) ? def : Number(v); }


    _namedShellyReading(id,kind,units,min=-Infinity,max=Infinity){
      if(typeof id!=='string'||!/^sensor[.][a-z0-9_]+$/.test(id))return NaN;
      const st=this._st(id),a=st?.attributes||{},raw=String(st?.state??'').trim();
      if((a.device_class!=null&&a.device_class!==kind)||!units.includes(a.unit_of_measurement)||!(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)))return NaN;
      const n=Number(raw);return Number.isFinite(n)&&n>=min&&n<=max?n:NaN;
    }
    _buildShellyClimate(){
      const root=this.shadowRoot||this.attachShadow({mode:'open'}),st=this._style();
      root.innerHTML=`<style>${CSS}</style><ha-card class="shelly-ht-card">${HEAD()}${st==='shelly_wave_ht'?waveHTArt(WAVE_HT.shelly_wave_ht):shellyClimateArt(st,this._c.view)}
       <div class="shht-grid">${['temperature','humidity','battery'].map(k=>`<div class="shht-cell" data-k="${k}"><span></span><b>--</b></div>`).join('')}</div></ha-card>`;
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;this._unit=this._tmp().unit;
    }
    _renderShellyClimate(){
      if(!this._built||this._unit!==this._tmp().unit)this._buildShellyClimate();
      const c=this._c,r=this._root,card=this._card,model=this._style(),tmp=this._tmp();
      const tr=model==='shelly_wave_ht'?waveHTMeasure(this._st(c.entity_temperature),'temperature'):this._namedShellyReading(c.entity_temperature,'temperature',['°C','°F','K']);
      const temp=Number.isFinite(tr)?tmp.conv(tr,this._st(c.entity_temperature)):NaN;
      const hum=model==='shelly_wave_ht'?waveHTMeasure(this._st(c.entity_humidity),'humidity'):this._namedShellyReading(c.entity_humidity,'humidity',['%'],0,100);
      const battery=model==='shelly_wave_ht'?waveHTMeasure(this._st(c.entity_battery),'battery'):this._namedShellyReading(c.entity_battery,'battery',['%'],0,100);
      const configured=[c.entity_temperature,c.entity_humidity,c.entity_battery].filter(Boolean),vals=[temp,hum,battery];
      const ids=[c.entity_temperature,c.entity_humidity,c.entity_battery],count=vals.filter(Number.isFinite).length;
      const status=count===0?(configured.length&&configured.every(id=>this._st(id)?.state==='unknown')?'unknown':'unavailable'):count<configured.length?'partial':'reading';
      card.className='shelly-ht-card '+(model==='shelly_wave_ht'?'st-shelly_wave_ht ':'')+status+(c.compact?' compact':'')+(c.animations===false?' noanim':'');
      card.dataset.state=status;
      r.getElementById('name').textContent=c.name||roomProfile(c).label;card.style.setProperty('--tc','#7892a4');
      const chip=r.getElementById('chip');chip.textContent=this._t(status);chip.classList.toggle('hide',c.show_status===false);
      for(const [i,k] of ['temperature','humidity','battery'].entries()){
        const cell=r.querySelector('[data-k="'+k+'"]');cell.hidden=!ids[i]||(k==='humidity'&&c.show_humidity===false);
        cell.querySelector('span').textContent=this._l(k);cell.querySelector('b').textContent=Number.isFinite(vals[i])?this._fmt(vals[i],i===0?1:0)+(i===0?' '+tmp.unit:'%'):'--';
      }
      const t=r.getElementById('shht-temp')||r.getElementById('whttemp'),h=r.getElementById('shht-hum')||r.getElementById('whthum');
      if(t)t.textContent=Number.isFinite(temp)?this._fmt(temp,1)+(model==='shelly_wave_ht'?' '+tmp.unit:'°'):'--';
      if(h)h.textContent=c.show_humidity!==false&&Number.isFinite(hum)?this._fmt(hum,0)+'%':'--';
      for(const id of ['win','bat','ric']){const el=r.getElementById(id);if(el)el.hidden=true;}
    }
    _build() {
      if(['shelly','wave'].includes(roomProfile(this._c)?.kind))return this._buildShellyClimate();
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), id = `rc${++uid}`, st = this._style();
      this._unit = this._tmp().unit;
      root.innerHTML = `<style>${CSS}</style><ha-card tabindex="0" role="button" class="st-${st}">${TPL[st](id, this._tmp(), (a, b) => this._scale(a, b, this._tmp()), this._c.view)}${CLIM}</ha-card>`;
      const card = root.querySelector('ha-card');
      card.addEventListener('click', () => this._tap());
      card.addEventListener('keydown', (e) => { if (e.target === card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this._tap(); } });
      // thermostat : un clic ne déclenche pas l'action de la carte
      const clim = root.getElementById('clim');
      clim.addEventListener('click', (e) => e.stopPropagation());
      clim.addEventListener('keydown', (e) => e.stopPropagation());
      root.getElementById('cm').addEventListener('click', () => this._setTarget(-1));
      // Vaillant : zones + / − de la bande tactile, tuiles = fiche de leur entité
      [['vplus', 1], ['vminus', -1]].forEach(([i, d]) => {
        const el = root.getElementById(i);
        if (!el) return;
        el.addEventListener('click', (e) => { e.stopPropagation(); this._setTarget(d); });
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); this._setTarget(d); } });
      });
      const vtl = root.getElementById('vtiles');
      if (vtl) vtl.addEventListener('click', (e) => { const t = e.target.closest('[data-e]'); if (t) { e.stopPropagation(); this._more(t.dataset.e); } });
      root.getElementById('cp').addEventListener('click', () => this._setTarget(1));
      root.getElementById('cl').addEventListener('click', () => this._more(this._c.entity_climate));
      // commandes du thermostat : un clic ne déclenche pas l'action de la carte
      ['cmodes', 'csel'].forEach((i) => { const el = root.getElementById(i); el.addEventListener('click', (e) => e.stopPropagation()); el.addEventListener('keydown', (e) => e.stopPropagation()); });
      root.getElementById('cmodes').addEventListener('click', (e) => { const b = e.target.closest('button[data-m]'); if (b && !b.disabled) this._climCall('set_hvac_mode', { hvac_mode: b.dataset.m }); });
      root.getElementById('sfan').addEventListener('change', (e) => this._climCall('set_fan_mode', { fan_mode: e.target.value }));
      root.getElementById('spre').addEventListener('change', (e) => this._climCall('set_preset_mode', { preset_mode: e.target.value }));
      // icônes : ouvrent la fiche de l'entité concernée
      root.getElementById('win').addEventListener('click', (e) => { if (this._c.entity_window) { e.stopPropagation(); this._more(this._c.entity_window); } });
      root.getElementById('bat').addEventListener('click', (e) => { e.stopPropagation(); this._more(this._c.entity_battery || this._c.entity_temperature || this._c.entity_humidity); });
      this._root = root; this._card = card; this._built = true;
    }

    /* ---- historique 24 h pour les courbes, la tendance, min / moy / max et la détection d'ouverture de fenêtre ---- */
    _loadHist() {
      const c = this._c, h = this._hass, ids = [c.entity_temperature, c.entity_humidity].filter(Boolean);
      if (!ids.length || this._histBusy || Date.now() - this._histAt < 15 * 60000 || !h || typeof h.callWS !== 'function') return;
      this._histBusy = true; this._histAt = Date.now();
      const end = Date.now(), start = end - 24 * 3600e3;
      h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
        entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((r) => {
          const pts = (id, f) => ((r && r[id]) || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: f(parseFloat(p.s)) })).filter((p) => Number.isFinite(p.t) && fin(p.v));
          const tmp = this._tmp(), ts = this._st(c.entity_temperature);
          this._hist = { t: c.entity_temperature ? pts(c.entity_temperature, (v) => tmp.conv(v, ts)) : [], h: c.entity_humidity ? pts(c.entity_humidity, (v) => v) : [] };
        })
        .catch(() => { this._hist = null; })
        .finally(() => { this._histBusy = false; if (this._hass) this._render(); });
    }
    // série 24 h : historique + valeurs vues en direct (sans recorder, la courbe se construit au fil des mises à jour)
    _series(key, now, cur) {
      this._live = this._live || { t: [], h: [] };
      const L = this._live[key];
      if (fin(cur) && (!L.length || L[L.length - 1].v !== cur || now - L[L.length - 1].t > 10 * 60000)) L.push({ t: now, v: cur });
      while (L.length && L[0].t < now - 24 * 3600e3) L.shift();
      const H = ((this._hist && this._hist[key]) || []).filter((p) => p.t >= now - 24 * 3600e3);
      const last = H.length ? H[H.length - 1].t : 0;
      return H.concat(L.filter((p) => p.t > last));
    }
    // valeur d'une série à un instant (dernier point connu avant)
    _at(s, t) { let v = NaN; for (const p of s) { if (p.t > t) break; v = p.v; } return v; }
    // min / moyenne (pondérée par la durée) / max sur la série, avec l'heure du min et du max
    _mm(s, now) {
      if (!s.length) return null;
      let mn = s[0], mx = s[0], area = 0, dur = 0;
      s.forEach((p, i) => {
        if (p.v < mn.v) mn = p; if (p.v > mx.v) mx = p;
        const t1 = i + 1 < s.length ? s[i + 1].t : now, d = Math.max(0, t1 - p.t); area += p.v * d; dur += d;
      });
      return { min: mn.v, minAt: mn.t, max: mx.v, maxAt: mx.t, avg: dur ? area / dur : s.reduce((a, p) => a + p.v, 0) / s.length };
    }
    // tracé d'une série sur 24 h dans une boîte W × H
    _path(pts, W, H, pad = 2) {
      if (pts.length < 2) return null;
      const now = Date.now(), t0 = now - 24 * 3600e3, vs = pts.map((p) => p.v);
      const mn = Math.min(...vs), mx = Math.max(...vs), span = Math.max(mx - mn, 0.6), off = (span - (mx - mn)) / 2;
      const x = (t) => ((Math.max(t0, t) - t0) / (now - t0)) * W, y = (v) => H - pad - ((v - mn + off) / span) * (H - 2 * pad);
      let d = `M0 ${y(pts[0].v).toFixed(1)}`;
      pts.forEach((p) => { d += `L${x(p.t).toFixed(1)} ${y(p.v).toFixed(1)}`; });
      d += `L${W} ${y(pts[pts.length - 1].v).toFixed(1)}`;
      return { d, area: `${d}L${W} ${H}L0 ${H}Z`, mn, mx };
    }

    _compute() {
      const c = this._c, now = Date.now(), tmp = this._tmp();
      let t = this._temp(c.entity_temperature), h = this._raw(c.entity_humidity);
      if (Object.hasOwn(ECOBEE_LABELS,this._style())) {
        const cl = String(c.entity_climate||'').startsWith('climate.') && this._st(c.entity_climate), a = cl?.attributes || {};
        if (cl && !/^(unavailable|unknown)$/i.test(String(cl.state))) {
          if (!c.entity_temperature && c.entity_temperature!==false && this._dvIn?.entity_temperature!==false && a.current_temperature != null && String(a.current_temperature).trim() && typeof a.current_temperature !== "boolean" && Number.isFinite(Number(a.current_temperature))) t = tmp.conv(Number(a.current_temperature),cl);
          if (!c.entity_humidity && c.entity_humidity!==false && this._dvIn?.entity_humidity!==false && a.current_humidity != null && String(a.current_humidity).trim() && typeof a.current_humidity !== "boolean" && Number(a.current_humidity)>=0 && Number(a.current_humidity)<=100 && Number.isFinite(Number(a.current_humidity))) h = Number(a.current_humidity);
        }
        if (fin(h)&&(h<0||h>100))h=NaN;
      }
      const tOut = this._temp(c.entity_outdoor_temperature), hOut = this._raw(c.entity_outdoor_humidity);
      const toC = (v) => tmp.toC(v);
      const sT = this._series('t', now, t), sH = this._series('h', now, h);
      const tMin = this._thr('comfort_temp_min', 19), tMax = this._thr('comfort_temp_max', 25);
      const hMin = this._num('humidity_min', 35), hMax = this._num('humidity_max', 65);
      const aTMax = this._thr('alert_temp_max'), aTMin = this._thr('alert_temp_min'), aHMax = this._num('alert_humidity_max', NaN), aHMin = this._num('alert_humidity_min', NaN);
      const ok = fin(t) || fin(h);
      // badge de confort
      let cls = 'ok', chip = 'comfort';
      if (!ok) { cls = 'unavailable'; chip = 'unavailable'; }
      else if (fin(t) && t > tMax) { cls = 'warm'; chip = 'warm'; }
      else if (fin(t) && t < tMin) { cls = 'cool'; chip = 'cool'; }
      else if (fin(h) && h > hMax) { cls = 'humid'; chip = 'humid'; }
      else if (fin(h) && h < hMin) { cls = 'dry'; chip = 'dry'; }
      // outdoor_mode : gel, froid, doux, chaud, très chaud selon la température seule (seuils en °C)
      const o = this._out(), tOC = toC(t);
      let band = '';
      if (o && ok) {
        const k = !fin(t) ? -1 : tOC <= 0 ? 0 : tOC < 10 ? 1 : tOC < 20 ? 2 : tOC < 30 ? 3 : 4;
        cls = ['cool', 'cool', 'ok', 'warm', 'warm'][k] || 'ok'; band = ['frost', 'cold', 'mild', 'warm', 'hot'][k] || ''; chip = band && `out_${band}`;
      }
      // alertes de seuil : priorité sur le confort
      const alerts = [];
      if (fin(t) && fin(aTMax) && t >= aTMax) alerts.push(['too_hot', aTMax, tmp.unit]);
      if (fin(t) && fin(aTMin) && t <= aTMin) alerts.push(['too_cold', aTMin, tmp.unit]);
      if (fin(h) && fin(aHMax) && h >= aHMax) alerts.push(['too_humid', aHMax, ' %']);
      if (fin(h) && fin(aHMin) && h <= aHMin) alerts.push(['too_dry', aHMin, ' %']);
      if (alerts.length) { cls = 'alert'; chip = alerts[0][0]; }
      // couleur de la température (thermomètre, barres, anneau) : bleu froid → vert confort → orange → rouge
      const tcol = !fin(t) ? '#9e9e9e' : o ? { frost: '#2f6fe0', cold: '#4aa8e8', mild: '#3fbf8f', warm: '#f2a33a', hot: '#e5482f' }[band] : t < tMin - tmp.d(4) ? '#2f6fe0' : t < tMin ? '#4aa8e8' : t <= tMax ? '#3fbf8f' : t <= tMax + tmp.d(3) ? '#f2a33a' : '#e5482f';
      // point de rosée, moisissure, condensation (en °C)
      const tC = toC(t), dpC = fin(t) && fin(h) ? dewPoint(tC, h) : NaN;
      const mold = !o && fin(h) && h >= this._num('mold_humidity', 70);
      const tOutC = toC(tOut);
      const cond = fin(dpC) && fin(tOutC) && tOutC < tC && dpC >= glassTemp(tC, tOutC);
      // fenêtre : capteur, sinon chute brutale (window_drop en 15 min ; 0 = désactivé)
      const winS = this._st(c.entity_window);
      const winOpen = !!winS && /^(on|open|opening|true)$/i.test(String(winS.state));
      const drop = this._num('window_drop', tmp.d(1.5));
      let winGuess = false, dropBy = 0;
      if (!o && !c.entity_window && drop > 0 && fin(t)) {
        const recent = sT.filter((p) => p.t >= now - 15 * 60000).map((p) => p.v);
        dropBy = recent.length ? Math.max(...recent) - t : 0;
        winGuess = dropBy >= drop;
      }
      // conseil d'aération : l'air extérieur assèche (humidité absolue plus basse) ou rafraîchit la pièce
      let air = null;
      if (!winOpen && !winGuess && fin(tOutC) && fin(tC)) {
        if (fin(h) && fin(hOut) && h > hMax && absHum(tOutC, hOut) < absHum(tC, h) - 1) air = 'air_dry';
        else if (fin(t) && t > tMax && tOutC < tC - 2) air = 'air_cool';
      }
      // batterie du capteur : entité dédiée (binaire ou %), sinon attribut battery_level / battery du capteur
      let bat = NaN, batLow = false;
      const bs = this._st(c.entity_battery);
      if (bs && c.entity_battery.startsWith('binary_sensor.')) batLow = String(bs.state) === 'on';
      else {
        bat = this._raw(c.entity_battery);
        if (!fin(bat)) for (const id of [c.entity_temperature, c.entity_humidity]) { const a = (this._st(id) || {}).attributes || {}; const v = parseFloat(a.battery_level ?? a.battery); if (Number.isFinite(v)) { bat = v; break; } }
        batLow = fin(bat) && bat < this._num('battery_low', 20);
      }
      // tendance : écart avec la valeur d'il y a une heure
      const t1h = this._at(sT, now - 3600e3), trend = fin(t) && fin(t1h) ? t - t1h : NaN;
      return { band, t, h, tOut, hOut, dp: fin(dpC) ? tmp.c(dpC) : NaN, cls, chip, alerts, mold, cond, winOpen, winGuess, dropBy, air, bat, batLow, trend, sT, sH, tmp, tcol, tMin, tMax, hMin, hMax, now };
    }

    // écran des afficheurs numériques : température mesurée (chiffres 7 segments), consigne du thermostat lié, humidité, flamme / flocon
    _display(r, s, tmp, ck, heat, kind) {
      const c = this._c, g = r.getElementById('dscr');
      if (!g) return;
      const off = !!ck && /^(off|unavailable|unknown)$/i.test(String(ck.cs.state));
      const shown = ck && this._pending != null ? this._pending : ck && ck.t;
      const mn = ck && fin(ck.min) ? ck.min : tmp.c(5), mx = ck && fin(ck.max) ? ck.max : tmp.c(30);
      // outdoor_mode : pas de consigne, l'arc suit la température mesurée
      const o = this._out(), [oLo, oHi] = this._scale(5, 30, tmp);
      const f = o ? (fin(s.t) ? clamp01((s.t - oLo) / (oHi - oLo)) : 0) : ck && fin(shown) && mx > mn ? clamp01((shown - mn) / (mx - mn)) : 0;
      const col = heat ? '#ff8a2a' : o ? s.tcol : off ? '#6b7076' : '#2fd27a';
      const main = fin(s.t) ? this._fmt(s.t, 1) : '--', set = ck && !off && fin(shown) ? `${this._fmt(shown, ck.step < 1 ? 1 : 0)}°` : o ? '' : '--';
      const hum = c.show_humidity !== false && fin(s.h) ? `${this._fmt(s.h, 0)}` : '';
      const mode = heat ? this._t('heating_now').toUpperCase() : off ? 'OFF' : '';
      const unit = String(tmp.unit || '°C').replace('°', '°');
      // ---- rotation : un seul affichage, les deux petites valeurs sont les deux autres mesures ----
      const rd = (id, conv) => { const st = id && this._hass.states[id]; if (!st || /^(unavailable|unknown)$/i.test(String(st.state))) return NaN; const v = parseFloat(String(st.state).replace(',', '.')); if (!Number.isFinite(v)) return NaN; return conv ? conv(v, String((st.attributes && st.attributes.unit_of_measurement) || '').toLowerCase()) : v; };
      const V = { temperature: s.t, setpoint: ck && !off && fin(shown) ? shown : NaN, humidity: c.show_humidity !== false ? s.h : NaN,
        pressure: rd(c.entity_pressure, (v, u) => (u === 'kpa' ? v * 10 : u === 'pa' ? v / 100 : u === 'inhg' ? v * 33.8639 : u === 'mmhg' ? v * 1.33322 : v)), co2: rd(c.entity_co2) };
      const list = ['temperature', 'setpoint', 'humidity', 'pressure', 'co2'].filter((k) => fin(V[k]));
      const rot = Number(c.rotate_seconds) > 0 && list.length > 1;
      if (rot) {
        const fk = list[(this._rot || 0) % list.length], fv = V[fk];
        const UN = { temperature: unit, setpoint: unit, humidity: '%', pressure: 'hPa', co2: 'ppm' }, LB = { temperature: this._l('temperature'), setpoint: this._l('target'), humidity: this._l('humidity'), pressure: this._l('pressure'), co2: 'CO₂' };
        const SC = { temperature: o ? [oLo, oHi] : [mn, mx], setpoint: [mn, mx], humidity: [20, 80], pressure: [980, 1040], co2: [0, 2000] };
        const fmtV = (k, v, big) => (k === 'temperature' ? this._fmt(v, big ? 1 : 0) : k === 'setpoint' ? this._fmt(v, ck && ck.step < 1 ? 1 : 0) : String(Math.round(v))).replace(/\s/g, '');
        const frac = clamp01((fv - SC[fk][0]) / (SC[fk][1] - SC[fk][0])), label = LB[fk].toUpperCase(), long = label.length > 5;
        const others = [...list.slice(list.indexOf(fk) + 1), ...list.slice(0, list.indexOf(fk))].slice(0, 2).map((k) => ({ key: k, txt: fmtV(k, V[k], false), unit: UN[k] }));
        const swap = this._lastFocus != null && this._lastFocus !== fk; this._lastFocus = fk; g.classList.toggle('swap', swap);
        this._rotLabel = LB[fk];
        const bigtxt = fmtV(fk, fv, true);
        const cgR = centerGroup(bigtxt, 112, 32, 214, UN[fk].length, UN[fk].length > 2 ? 9 : 11), cgO = centerGroup(bigtxt, 146, 31, 150, UN[fk].length, UN[fk].length > 2 ? 6 : 8);
        if (kind === 'rect') {
          const pt = (a) => `${(197 + 92 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(172 + 92 * Math.sin(a * Math.PI / 180)).toFixed(1)}`, arc = `M${pt(116)}A92 92 0 1 1 ${pt(299)}`;
          g.innerHTML = `<g class="dtx">
            <path class="darc" d="${arc}" pathLength="100" stroke="#2a3a35" opacity=".8"/>
            <path class="darc dglow" d="${arc}" pathLength="100" stroke="${col}" stroke-dasharray="${Math.max(1.5, frac * 100).toFixed(1)} 100"/>
            ${num7(bigtxt, cgR.xr, 138, 62, 112, 32)}
            <text x="${cgR.xu.toFixed(1)}" y="190" font-size="${UN[fk].length > 2 ? 14 : 17}" font-weight="600">${esc(UN[fk])}</text>
            <text x="${long ? 208 : 198}" y="${long ? 248 : 258}" font-size="${long ? 11 : 15}" text-anchor="middle">${esc(label)}</text>
            ${[[145, 285, 352], [250, 278, 350]].map(([cx, cy, ty], i) => { const sm = others[i]; if (!sm) return `<circle cx="${cx}" cy="${cy}" r="24" fill="#050505"/>`;
              return `<circle cx="${cx}" cy="${cy}" r="24" fill="#050505"/><g class="dglow2" transform="translate(${cx} ${cy})" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle r="20" fill="none"/><g transform="scale(1.05)">${DGLYPH[sm.key]}</g></g>
              <text x="${i ? 254 : 145}" y="${ty}" font-size="${sm.txt.length > 3 ? 32 : 44}" text-anchor="middle">${esc(sm.txt)}<tspan font-size="${sm.unit.length > 2 ? 12 : 22}" dy="${sm.unit.length === 2 && sm.unit[0] === '°' ? -17 : 0}">${esc(sm.unit)}</tspan></text>`; }).join('')}
            ${heat ? FLAME(280, 82, 26, '#ff8a2a') : s.winOpen ? SNOW(291, 91, 20, '#7cc4ff') : ''}</g>`;
        } else {
          g.innerHTML = `<rect x="${heat || !off ? 153 : 151}" y="6" width="42" height="23" rx="12" fill="${col}" class="dled" style="filter:drop-shadow(0 0 5px ${col})"/>
            <g class="dtx"><text x="151" y="118" font-size="${long ? 12 : 16}" text-anchor="middle" fill="#fff">${esc(label)}</text>
            ${num7(bigtxt, cgO.xr, 140, 68, 146, 31, 9)}
            <text x="${cgO.xu.toFixed(1)}" y="166" font-size="${UN[fk].length > 2 ? 10 : 13}" opacity=".85">${esc(UN[fk])}</text>
            ${heat ? FLAME(222, 185, 26, '#ff8a2a') : s.winOpen ? SNOW(222, 185, 22, '#7cc4ff') : ''}
            ${[[80, 92], [148, 160]].map(([ix, tx], i) => { const sm = others[i]; return sm ? `<g transform="translate(${ix} 227) scale(.62)" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none">${DGLYPH[sm.key]}</g><text x="${tx}" y="243" font-size="${sm.txt.length > 3 ? 13 : 15}" font-style="italic" opacity=".92">${esc(sm.txt)}<tspan font-size="${sm.unit.length > 2 ? 7.5 : 9}">${esc(sm.unit)}</tspan></text>` : ''; }).join('')}</g>`;
        }
        return;
      }
      this._rotLabel = null; g.classList.remove('swap');
      if (kind === 'rect') {
        const pt = (a) => `${(197 + 92 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(172 + 92 * Math.sin(a * Math.PI / 180)).toFixed(1)}`, arc = `M${pt(116)}A92 92 0 1 1 ${pt(299)}`;
        g.innerHTML = `<g class="dtx">
          <path class="darc" d="${arc}" pathLength="100" stroke="#2a3a35" opacity=".8"/>
          <path class="darc dglow" d="${arc}" pathLength="100" stroke="${col}" stroke-dasharray="${Math.max(1.5, f * 100).toFixed(1)} 100"/>
          ${num7(main, 258, 138, 62, 112, 32)}
          <text x="262" y="190" font-size="17" font-weight="600">${esc(unit)}</text>
          <text x="222" y="252" font-size="14" text-anchor="middle" fill="${col}">${esc(mode)}</text>
          <text x="145" y="352" font-size="44" text-anchor="middle">${esc(set)}</text>
          ${hum ? `<text x="254" y="350" font-size="44" text-anchor="middle">${esc(hum)}<tspan font-size="34">%</tspan></text>` : ''}
          ${heat ? FLAME(280, 82, 26, '#ff8a2a') : s.winOpen ? SNOW(291, 91, 20, '#7cc4ff') : ''}</g>`;
      } else {
        g.innerHTML = `<rect x="${heat || !off ? 153 : 151}" y="6" width="42" height="23" rx="12" fill="${col}" class="dled" style="filter:drop-shadow(0 0 5px ${col})"/>
          <g class="dtx"><text x="151" y="118" font-size="16" text-anchor="middle" fill="${col}">${esc(mode)}</text>
          ${num7(main, 197, 140, 68, 146, 31, 9)}
          <text x="227" y="166" font-size="13" text-anchor="middle" opacity=".85">${esc(unit)}</text>
          ${heat ? FLAME(222, 185, 26, '#ff8a2a') : s.winOpen ? SNOW(222, 185, 22, '#7cc4ff') : ''}
          ${set ? '<path d="M78 214a3.2 3.2 0 0 1 6.4 0v14.4a6.6 6.6 0 1 1-6.4 0Z" fill="#ffc933"/>' : ''}
          <text x="94" y="243" font-size="15" font-style="italic" opacity=".92">${esc(set)}</text>
          ${hum ? `<path d="M153 224c-5 6-7 9-7 12.5a7 7 0 0 0 14 0c0-3.500-2-6.500-7-12.500Z" fill="none" stroke="#35d07a" stroke-width="2"/><text x="165" y="243" font-size="15" font-style="italic" opacity=".92">${esc(hum)}<tspan font-size="10">%</tspan></text>` : ''}</g>`;
      }
    }

    // Vaillant sensoCOMFORT : écran (extérieur, icône, heure, consigne en grand, température de la pièce), bande tactile
    // (points verts allumés selon la consigne), tuiles (pièce, consigne, extérieur, départ, état du circuit)
    _vaillant(r, s, tmp, ck, heat) {
      const c = this._c, g = r.getElementById('vscr'), sp = r.getElementById('vstrip'), tl = r.getElementById('vtiles');
      if (!g) return;
      const dead = !ck || /^(unavailable|unknown)$/i.test(String(ck.cs.state)), off = !!ck && String(ck.cs.state).toLowerCase() === 'off';
      const se = this._st(c.entity_status), sRaw = se && !BAD.test(String(se.state)) ? String(se.state) : '';
      // état du circuit (myVAILLANT : HEATING / STANDBY / COOLING…) : compte comme chauffe, comme l'action du thermostat
      const vheat = heat || /^(heating|heat|chauffe|chauffage|heizen|heizbetrieb)$/i.test(sRaw.replace(/\s+/g, '_'));
      let set = ck && !dead && !off ? (this._pending != null ? this._pending : ck.t) : NaN;
      if (!fin(set) && c.entity_target) set = this._temp(c.entity_target);
      const unit = tmp.unit || '°C', d1 = ck && ck.step >= 1 ? 0 : 1;
      const hm = new Intl.DateTimeFormat(this._lang(), { hour: '2-digit', minute: '2-digit' }).format(new Date());
      const o = this._out(), num = fin(set) || (o && fin(s.t)); // outdoor_mode : la mesure prend la place de la consigne
      const big = fin(set) ? this._fmt(set, d1) : num ? this._fmt(s.t) : off ? this._climLabel(ck.cs, null, 'off') : '--';
      const room = o ? (fin(s.h) && c.show_humidity !== false ? `${this._l('humidity')}  ${this._fmt(s.h, 0)} %` : '') : `${this._l('current_room_temp')}  ${fin(s.t) ? `${this._fmt(s.t, 0)}${unit}` : '--'}`;
      const fs = Math.min(13.5, 220 / (Math.max(1, room.length) * 0.52));
      const ico = vheat ? `<g class="vfl">${FLAME(329, 77, 20, '#ff9a3c')}</g>`
        : off ? '<g transform="translate(339 88)" fill="none" stroke="#f2f4f3" stroke-width="1.6" stroke-linecap="round"><path d="M-5 -5.5a7.5 7.5 0 1 0 10 0M0 -9v8"/></g>'
          : '<g transform="translate(339 88)" fill="none" stroke="#f2f4f3" stroke-width="1.4"><circle r="8"/><path d="M0 0V-8A8 8 0 0 0 -6.9 4Z" fill="#f2f4f3" stroke="none" opacity=".9"/></g>';
      g.setAttribute('class', vheat ? '' : (off || dead) && !o ? 'voff' : 'vstby');
      g.innerHTML = `${fin(s.tOut) && c.show_outdoor !== false ? `<text class="vtx" x="240" y="94" font-size="14">${esc(this._fmt(s.tOut, 0))}${esc(unit)}</text>` : ''}
        ${ico}${s.winOpen ? SNOW(366, 88, 15, '#7cc4ff') : ''}
        <text class="vtx" x="455" y="96" font-size="14" text-anchor="end">${esc(hm)}</text>
        <text class="vtx" x="${num ? 336 : 343}" y="193" font-size="${num || big === '--' ? 60 : 34}" font-weight="300" text-anchor="middle">${esc(big)}</text>
        ${num ? `<text class="vtx" x="${(336 + big.length * 15.5 + 4).toFixed(1)}" y="160" font-size="15">${esc(unit)}</text>` : ''}
        <text class="vtx" x="343" y="246" font-size="${fs.toFixed(1)}" text-anchor="middle" xml:space="preserve">${esc(room)}</text>`;
      // bande tactile : points allumés de bas en haut selon la consigne (min_temp → max_temp du thermostat), point du haut = chauffe
      const mn = ck && fin(ck.min) ? ck.min : tmp.c(5), mx = ck && fin(ck.max) ? ck.max : tmp.c(30);
      const n = fin(set) && mx > mn ? Math.max(1, Math.round(clamp01((set - mn) / (mx - mn)) * 4)) : 0;
      const DOTS = [[210.4, 1.9], [193.1, 2.1], [175.3, 2.3], [156.4, 2.5]];
      sp.innerHTML = `<circle class="vdot${vheat ? ' on' : ''}" cx="506.4" cy="111.3" r="3"/>
        <path class="vdot${dead || off ? '' : ' on'}" d="M499.4 134.7h14M506.4 127.7v14M499.4 229.5h14" stroke="#19c3a0" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        ${DOTS.map(([y, rr], i) => `<circle class="vdot${i < n ? ' on' : ''}" cx="506.4" cy="${y}" r="${rr}"/>`).join('')}`;
      const pl = r.getElementById('vplus'), mi = r.getElementById('vminus'), can = !!ck && !dead && !off && fin(ck.t);
      [pl, mi].forEach((el, i) => { el.style.display = can ? '' : 'none'; el.setAttribute('aria-label', `${this._l('target')} ${i ? '−' : '+'}`); });
      // tuiles
      const T1 = [];
      const tile = (icon, label, v, eid, cls = '') => { if (v !== '' && v != null) T1.push(`<div class="vt ${cls}"${eid ? ` data-e="${esc(eid)}"` : ''} title="${esc(label)}"><div class="l"><ha-icon icon="${icon}"></ha-icon><span>${esc(label)}</span></div><div class="v">${esc(v)}</div></div>`); };
      const deg = (v) => (fin(v) ? `${this._fmt(v)} ${unit}` : '');
      tile('mdi:home-thermometer-outline', this._l('temperature'), deg(s.t), c.entity_temperature);
      if (c.show_humidity !== false && fin(s.h)) tile('mdi:water-percent', this._l('humidity'), `${this._fmt(s.h, 0)} %`, c.entity_humidity);
      tile('mdi:thermostat', this._l('target'), fin(set) ? `${this._fmt(set, d1)} ${unit}` : off ? this._climLabel(ck.cs, null, 'off') : '', c.entity_climate || c.entity_target);
      if (c.show_outdoor !== false) tile('mdi:thermometer', this._l('outdoor'), deg(s.tOut), c.entity_outdoor_temperature);
      tile('mdi:coolant-temperature', this._l('flow_temp'), deg(this._temp(c.entity_flow_temp)), c.entity_flow_temp);
      let state = '';
      if (sRaw) { const f = this._climLabel(se, null, sRaw); state = /^[A-Z0-9_ ]+$/.test(f) ? f.charAt(0) + f.slice(1).toLowerCase().replace(/_/g, ' ') : f; }
      else if (ck && !dead) { const act = String(ck.a.hvac_action || ''); state = act ? this._climLabel(ck.cs, 'hvac_action', act) : this._climLabel(ck.cs, null, ck.cs.state); }
      tile(vheat ? 'mdi:fire' : 'mdi:radiator', this._l('circuit'), state, c.entity_status || c.entity_climate, vheat ? 'heat' : '');
      const h = T1.join('');
      if (tl._html !== h) { tl.innerHTML = h; tl._html = h; }
    }

    _qRead(id, kind) {
      const e = typeof id==='string' && /^sensor[.]/.test(id) ? this._st(id) : null, raw = e?.state, a = e?.attributes || {};
      const key=this._style(),profile=bleFront(key);
      if(profile){
        const meter=SWITCHBOT_METERS[key],tp=THERMOPRO[key];
        const platform=tp?'thermopro':meter?'switchbot':'govee_ble';
        const maker=tp?'ThermoPro':meter?'switchbot':'Govee';
        const h=this._hass,c=this._c,reg=h.entities?.[id],device=h.devices?.[reg?.device_id];
        const selected=[].concat(c.device||[]).filter(Boolean);
        const ids=[c.entity_temperature,c.entity_humidity,c.entity_battery].filter(Boolean);
        const mapped=ids.map(k=>h.entities?.[k]?.device_id).filter(Boolean);
        if(!e||e.entity_id!==id||a.device_class!==kind||e.assumed_state||e.restored||a.assumed_state||a.restored||
          (reg?.platform&&reg.platform!==platform)||(device?.model&&device.model!==profile.code)||
          (device?.manufacturer&&(meter?String(device.manufacturer).toLowerCase():device.manufacturer)!==maker)||
          (selected.length&&(selected.length!==1||reg?.device_id!==selected[0]))||
          (!selected.length&&new Set(mapped).size>1))return NaN;
      }
      const accepted = kind==='temperature'?['°C','°F']:['%'];
      if (!e || (a.device_class && a.device_class!==kind) || !accepted.includes(a.unit_of_measurement) || !/^-?[0-9]+(?:[.][0-9]+)?$/.test(String(raw))) return NaN;
      const v = Number(raw);
      if (!fin(v) || (kind!=='temperature' && (v<0 || v>100))) return NaN;
      if (kind==='temperature') {
        const tmp=this._tmp(),t=tmp.conv(v,e),tc=tmp.toC(t); return fin(t)&&tc>=-80&&tc<=100?t:NaN;
      }
      return v;
    }
    _buildNative(st) {
      const r=this.shadowRoot || this.attachShadow({mode:'open'}),id=`rcq${++uid}`;
      this._unit=this._tmp().unit;
      r.innerHTML=`<style>${CSS}${QCSS}</style><ha-card class="q-native"><div class="qtitle" id="qtitle"></div>
        ${sensorSVG(st,id)}
        <div class="qstatus" id="qstatus" hidden></div><div class="qbattery" id="qbattery" hidden><ha-icon icon="mdi:battery"></ha-icon><span id="qbattext"></span></div></ha-card>`;
      const front=r.querySelector('.qfront'),battery=r.getElementById('qbattery');
      for(const [el,action] of [[front,()=>this._more(this._c.entity_temperature || this._c.entity_humidity)],[battery,()=>this._more(this._c.entity_battery)]]){
        el.setAttribute('tabindex','0');el.setAttribute('role','button');el.addEventListener('click',action);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action();}});
      }
      this._root=r;this._card=r.querySelector('ha-card');this._built=true;
    }
    _renderNative(st) {
      if(!this._built || this._unit!==this._tmp().unit){this._qLast=null;this._buildNative(st);}
      const c=this._c,r=this._root,$=id=>r.getElementById(id),t=this._qRead(c.entity_temperature,'temperature'),h=c.show_humidity===false?NaN:this._qRead(c.entity_humidity,'humidity'),bat=this._qRead(c.entity_battery,'battery');
      const tf=fin(t)?this._fmt(t,1):'--',hf=fin(h)?this._fmt(h,st.startsWith('qingping_')?1:0):'--',low=fin(bat)&&bat<this._num('battery_low',20);
      const newRead=[t,h].map(v=>fin(v)?v:null),changed=!!this._qLast&&newRead.some((v,i)=>v!==null&&v!==this._qLast[i]),lost=!!this._qLast&&newRead.some((v,i)=>v===null&&this._qLast[i]!==null);
      this._card.className=`q-native st-${st}${low?' q-low':''}${c.animations===false?' noanim':''}${c.transparent?' transparent':''}`;
      $('qtitle').textContent=c.name || roomProfile(c).label;
      for(const [id,v] of [['qtemp',tf],['qhum',hf]]){const g=$(id),d=g.dataset;if(g.dataset.reading!==v){g.dataset.reading=v;g.innerHTML=num7(v,+d.x,+d.y,+d.h,+d.w,+d.digit,0);}}
      $('qunit').textContent=fin(t)?this._tmp().unit:'';
      $('qhunit').textContent=fin(h)?'%':'';
      r.querySelector('.qfront').setAttribute('aria-label',[c.name||roomProfile(c).label,this._t('temperature')+' '+(fin(t)?tf+' '+this._tmp().unit:this._t('unavailable')),...(c.show_humidity===false?[]:[this._t('humidity')+' '+(fin(h)?hf+'%':this._t('unavailable'))])].join(' · '));
      $('qhum').style.display=c.show_humidity===false?'none':'';
      $('qstatus').hidden=fin(t)||fin(h);$('qstatus').textContent=this._t('unavailable');
      const b=$('qbattery');b.hidden=!c.entity_battery || c.show_battery===false;b.classList.toggle('low',low);
      $('qbattext').textContent=fin(bat)?`${this._fmt(bat,0)}%${low?' · '+this._t('battery_low'):''}`:'--';
      b.setAttribute('aria-label',window.applianceEditorLabel('entity_battery',this._hass)+' '+$('qbattext').textContent);
      const cue=$('qcue');if(this._qCue && (lost || c.animations===false || matchMedia('(prefers-reduced-motion: reduce)').matches)){this._qCue.cancel();this._qCue=null;cue.classList.remove('q-changed');}
      if(changed&&(!bleFront(st)||!this.hasAttribute('offscreen'))&&c.animations!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        if(this._qCue)this._qCue.cancel();cue.classList.add('q-changed');
        const a=cue.animate([{opacity:1},{opacity:.25}],{duration:550,easing:'ease-out'});this._qCue=a;a.onfinish=()=>{if(this._qCue===a){cue.classList.remove('q-changed');this._qCue=null;}};
      }
      this._qLast=newRead;
    }

    _sonoffThermostat() {
      const c=this._c, root=this.shadowRoot||this.attachShadow({mode:'open'});
      if (!this._built) {
        root.innerHTML=`<style>
          :host{display:block}ha-card{display:block;padding:12px;box-sizing:border-box}
          .sn-head,.sn-info{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px;font-size:13px}
          .sn-head strong{overflow-wrap:anywhere}.sn-info{justify-content:center;margin-top:4px}
          .sn-state{padding:3px 9px;background:rgba(128,128,128,.14);border-radius:14px;transition:background-color .28s}
          .sn-state[data-active="true"]{background:color-mix(in srgb,var(--primary-color,#0284c7) 24%,transparent)}
          svg{display:block;margin:6px auto;width:100%;height:${c.compact?'108px':'190px'};font:10px sans-serif;text-anchor:middle}
          @media(prefers-reduced-motion:reduce){.sn-state{transition:none}}
          ${c.animations===false?'.sn-state{transition:none}':''}
        </style><ha-card><div class="sn-head"><strong></strong><span role="status" class="sn-state"></span></div>${tpBody(c.view==='side')}<div class="sn-info"></div></ha-card>`;
        this._root=root;this._card=root.querySelector('ha-card');this._built=true;
      }
      const badge=root.querySelector('.sn-state'), info=root.querySelector('.sn-info');
      root.querySelector('strong').textContent=c.name||'SONOFF '+'TP-WGZBA';
      const label=(s,k)=>['unavailable','unknown'].includes(k)?this._t(k):this._hass.formatEntityState?.(s)||k;

      const s=typeof c.entity_climate==='string'&&/^climate[.][a-z0-9_]+$/.test(c.entity_climate)?this._hass.states[c.entity_climate]:null;
      const state=!s||s.state==='unavailable'?'unavailable':['off','auto','heat'].includes(s.state)?s.state:'unknown';
      const a=s?.attributes||{}, unit=a.temperature_unit||this._hass.config?.unit_system?.temperature;
      const good=['off','auto','heat'].includes(state);
      const value=v=>good&&['°C','°F'].includes(unit)&&Number.isFinite(v)?v+unit:'';
      const active=good&&state!=='off'&&a.hvac_action==='heating';
      badge.dataset.state=state;badge.dataset.active=String(active);
      badge.textContent=active && state==='heat'?this._t('heating'):label(s,state)+(active?' · '+this._t('heating'):'');
      root.querySelector('#tp-current').textContent=value(a.current_temperature)||'—';
      info.textContent=value(a.temperature)?this._t('target')+' · '+value(a.temperature):'';
    }
    _render() {
      const native=roomProfile(this._c);
      if(native?.kind==='sonoff')return this._sonoffThermostat();
      if(native?.kind==='qingping'||bleFront(this._style()))return this._renderNative(roomStyle(this._c));
      if(native?.kind==='ink')return inkRender(this,native.p);
      if(native?.kind==='shelly'||native?.kind==='wave')return this._renderShellyClimate();
      if (this._built && this._unit !== this._tmp().unit) this._built = false; // les échelles dessinées dépendent de l'unité
      // carte reconstruite : les extra_controls (#1027) sont reposés après le rendu
      if (!this._built) { this._build(); if (window.applianceExtraControls) queueMicrotask(() => window.applianceExtraControls(this, this._c, this._hass)); }
      this._loadHist();
      const c = this._c, r = this._root, s = this._compute(), tmp = s.tmp, st = this._style();
      const $ = (id) => r.getElementById(id), txt = (id, v) => { const e = $(id); if (e && e.textContent !== v) e.textContent = v; };
      const html = (id, v) => { const e = $(id); if (e && e._html !== v) { e.innerHTML = v; e._html = v; } };
      const icon_ = (e, v) => { if (e && e.getAttribute('icon') !== v) e.setAttribute('icon', v); };
      const ck = c.entity_climate && this._climTarget(tmp), heat = !!ck && /^(heating|preheating)$/.test(String(ck.a.hvac_action || '')) && (!Object.hasOwn(ECOBEE_LABELS,st) || !/^(off|unknown|unavailable)$/i.test(ck.cs.state));
      this._card.className = `st-${st} ${s.cls}${s.band ? ` o-${s.band}` : ''}${heat ? ' heating' : ''}${s.winOpen ? ' winopen' : ''}${c.animations === false ? ' noanim' : ''}${c.transparent ? ' transparent' : ''}`;
      this._card.style.setProperty('--tc', s.tcol);
      // couleurs personnalisées (éditeur) : variables --appliance-*, lues aussi par le pop-up
      Object.entries(COLORS).forEach(([k, v]) => { const col = cssColor(c[k]); if (col) this.style.setProperty(v, col); else this.style.removeProperty(v); });
      this._renderClimate(tmp);
      txt('name', (Number(c.rotate_seconds) > 0 && this._rotLabel && c.rotate_title !== false && /^display_/.test(st)) ? this._rotLabel : (c.name || this._t(this._out() ? 'out_name' : 'name')));
      const ric = $('ric'), icon = c.icon || (this._out() && DEF_ICON[st] ? 'mdi:thermometer' : DEF_ICON[st]);
      if (ric) { ric.hidden = !icon; if (icon) icon_(ric, icon); }
      const chip = $('chip');
      if (chip) { chip.textContent = s.chip ? this._l(s.chip) : ''; chip.classList.toggle('hide', c.show_status === false || !s.chip); }
      txt('t', fin(s.t) ? this._fmt(s.t) : fin(s.h) ? `${this._fmt(s.h, 0)}` : '--');
      txt('tu', fin(s.t) || !fin(s.h) ? tmp.unit : ' %');
      // show_humidity: false : le texte de l'humidité sous la température est masqué (le dessin du capteur reste)
      txt('h', c.show_humidity !== false && fin(s.t) && fin(s.h) ? `${this._fmt(s.h, 0)} %` : '');
      this.classList.toggle('nohum', c.show_humidity === false);
      const tr = $('trend');
      if (tr) {
        const dt = Math.round(s.trend * 10) / 10;
        tr.className = 'trend' + (dt > 0 ? ' up' : dt < 0 ? ' down' : '');
        tr.hidden = c.show_trend === false;
        tr.textContent = !fin(s.trend) ? '' : Math.abs(dt) < 0.2 ? `= ${this._t('stable')}` : `${dt > 0 ? '▲' : '▼'} ${this._fmt(Math.abs(dt))}°`;
        tr.title = this._t('trend_1h');
      }
      // ligne d'infos : extérieur et point de rosée
      const meta = [];
      if (c.show_outdoor !== false && st !== 'vaillant_sensocomfort' && (fin(s.tOut) || fin(s.hOut))) meta.push(`${this._l('outdoor')} ${[fin(s.tOut) ? `${this._fmt(s.tOut)}°` : '', fin(s.hOut) ? `${this._fmt(s.hOut, 0)} %` : ''].filter(Boolean).join(' · ')}`);
      html('meta', meta.map((m) => `<span>${esc(m)}</span>`).join(''));
      // le point de rosée est celui de la pièce (température et humidité intérieures) : ligne à part, pour ne pas le lire comme celui de l'extérieur
      // + position de la vanne (0–100 %) : entity_valve_position, sinon attribut du thermostat lié (show_valve: false pour la masquer)
      const meta2 = [], vp = c.show_valve === false ? NaN : this._valve();
      if (c.show_dew_point !== false && fin(s.dp)) meta2.push(`${this._l(this._out() ? 'dew_point' : 'dew_point_room')} ${this._fmt(s.dp)}°`);
      if (fin(vp)) meta2.push(`${this._l('valve')} ${this._fmt(vp, 0)} %`);
      html('meta2', meta2.map((m) => `<span>${esc(m)}</span>`).join(''));
      // icônes : fenêtre ouverte, batterie faible
      const win = $('win'), bat = $('bat');
      win.hidden = !(s.winOpen || s.winGuess);
      icon_(win, s.winOpen ? 'mdi:window-open-variant' : 'mdi:window-open');
      win.title = this._t(s.winOpen ? 'window_open' : 'window_guess');
      bat.hidden = !s.batLow;
      bat.title = `${this._t('battery_low')}${fin(s.bat) ? ` (${Math.round(s.bat)} %)` : ''}`;
      // lignes d'alerte et de conseil
      const notes = [];
      s.alerts.forEach(([k, v, u]) => notes.push(['n-alert', 'mdi:alert', `${this._l(k)} (${u === ' %' ? this._fmt(v, 0) : this._fmt(v)}${u})`]));
      if (s.winGuess) notes.push(['n-win', 'mdi:window-open', this._t('window_drop_note').replace('{n}', this._fmt(s.dropBy))]);
      if (c.show_advice !== false) {
        if (s.cond) notes.push(['n-risk', 'mdi:water-alert-outline', this._l('condensation_risk')]);
        else if (s.mold) notes.push(['n-risk', 'mdi:water-alert-outline', this._l('mold_risk')]);
        if (s.air) notes.push(['n-air', 'mdi:weather-windy', `${this._l('ventilate')} : ${this._t(s.air)}`]);
      }
      const maxN = st === 'minimal' ? 1 : 2;
      html('notes', notes.slice(0, maxN).map(([k, ic, tx]) => `<div class="note ${k}"><ha-icon icon="${ic}"></ha-icon><span title="${esc(tx)}">${esc(tx)}</span></div>`).join(''));
      this._card.title = notes.map((n) => n[2]).join('\n');
      // courbe 24 h (standard, néon)
      const sp = $('spark');
      if (sp) {
        const p = c.show_graph !== false && this._path(fin(s.t) ? s.sT : s.sH, 300, 30);
        sp.classList.toggle('hide', !p);
        if (p) { sp.querySelector('.l').setAttribute('d', p.d); sp.querySelector('.a').setAttribute('d', p.area); }
      }
      // min / moy / max sur 24 h
      const mmEl = $('mm');
      if (mmEl) {
        const m = this._mm(fin(s.t) ? s.sT : s.sH, s.now), u = fin(s.t) ? (st === 'thermometer' ? '°' : ` ${tmp.unit}`) : ' %', d = fin(s.t) ? 1 : 0;
        const hm = new Intl.DateTimeFormat(this._lang(), { hour: '2-digit', minute: '2-digit' });
        const V = { min: [m && m.min, m && m.minAt], avg: [m && m.avg, null], max: [m && m.max, m && m.maxAt] };
        mmEl.querySelectorAll('[data-k]').forEach((el) => {
          const [v, at] = V[el.dataset.k];
          el.querySelector('span').textContent = this._l(el.dataset.k === 'avg' ? 'avg_short' : el.dataset.k);
          el.querySelector('b').textContent = fin(v) ? `${this._fmt(v, d)}${u}` : '--';
          el.querySelector('i').textContent = at ? hm.format(at) : ' ';
        });
      }
      const [pLo, pHi] = this._out() ? OUT : [10, 30], pT = clamp01((tmp.toC(s.t) - pLo) / (pHi - pLo)); // 10 → 30 °C (outdoor_mode : −20 → 45 °C) : remplissage des anneaux
      const ring = (id, p) => { const e = $(id); if (e) e.style.strokeDasharray = `${(p * 100).toFixed(1)} 100`; };
      const paintEcobee = () => {
        const v = r.querySelector('.ecobee-screen'); const dead = !ck || /^(unknown|unavailable)$/i.test(String(ck.cs.state));
        const raw = dead ? (ck?.cs?.state === 'unknown' ? 'unknown' : 'unavailable') : ck.cs.state === 'off' ? 'off' : String(ck.a.hvac_action || 'unknown');
        const phase = /^(heating|preheating)$/.test(raw) ? 'heating' : /^(cooling|idle|off|fan|drying|defrosting|unavailable)$/.test(raw) ? raw : 'unknown';
        v.dataset.action = phase; v.dataset.availability = dead ? 'lost' : 'available';
        const deadLabel = ck ? this._climLabel(ck.cs,null,phase) : this._t('unavailable');
        if (dead && chip && !fin(s.t) && !fin(s.h)) chip.textContent = deadLabel;
        txt('ecostate', dead ? deadLabel : this._climLabel(ck.cs, phase==='off' ? null : 'hvac_action', phase==='unknown' ? String(ck.cs.state) : phase));
        const shown = ck && this._pending != null ? this._pending : ck?.t;
        const validRange = ck && fin(ck.lo) && fin(ck.hi) && ck.lo <= ck.hi;
        const target = phase==='off'||dead ? '' : fin(shown) ? `${this._fmt(shown,ck.step<1?1:0)}°` : validRange ? `${this._fmt(ck.lo,ck.step<1?1:0)}–${this._fmt(ck.hi,ck.step<1?1:0)}°` : '';
        txt('ecotarget',target);
        const rail = $('eco-rail'), marker = $('eco-lite-marker');
        if (rail && marker) {
          rail.dataset.target = target ? 'present' : 'missing';
          // OEM-shaped vertical indicator; use the actual limits only if supplied.
          const rangeOnly=target && !fin(shown) && validRange, pos = rangeOnly ? 155 : target && fin(shown) && fin(ck.min) && fin(ck.max) && ck.max>ck.min ? 62+100*(1-clamp01((shown-ck.min)/(ck.max-ck.min))) : 111;
          const box=$('eco-lite-frame');box.setAttribute('x',rangeOnly?'122':'131');box.setAttribute('width',rangeOnly?'66':'48');
          marker.setAttribute('transform',`translate(0 ${pos-111})`);
        }
        txt('t',fin(s.t)?this._fmt(s.t):'--');txt('tu',fin(s.t)?tmp.unit:'');
        txt('h',c.show_humidity!==false&&fin(s.h)?`${this._fmt(s.h,0)} %`:'');
      };
      const paint = {
        ...Object.fromEntries(Object.keys(ECOBEE_LABELS).map(k=>[k,paintEcobee])),
        standard: () => {
          const pct = fin(s.t) ? Math.max(0.12, pT) : 0.12, mh = 34 * pct;
          $('merc').setAttribute('y', (36 - mh).toFixed(1)); $('merc').setAttribute('height', (mh + 2).toFixed(1));
          const lvl = (42 - 34 * ((fin(s.h) ? s.h : 0) / 100)).toFixed(1);
          $('wave').setAttribute('d', `M0 ${lvl} q5 -3 10 0 t10 0 t10 0 t10 0 t10 0 V50 H0Z`);
        },
        gauge: () => { ring('ra', fin(s.t) ? Math.max(0.03, pT) : 0); ring('rb', clamp01(s.h / 100)); },
        gradient: () => { this._card.style.setProperty('--lvl', `${(fin(s.h) ? s.h : 0) * 0.55}%`); },
        minimal: () => { $('hb').style.width = `${clamp01(s.h / 100) * 100}%`; },
        lcd: () => {
          // couleur de l'écran : vert le jour, bleu en thème sombre (lcd_color : auto / green / blue / amber)
          const lc = ['green', 'blue', 'amber'].includes(c.lcd_color) ? c.lcd_color : this._hass && this._hass.themes && this._hass.themes.darkMode ? 'blue' : 'green';
          this._card.classList.add(`lcd-${lc}`);
          txt('lin', this._t(this._out() ? 'out_name' : 'indoor'));
          txt('ind', s.cls === 'ok' || s.cls === 'unavailable' ? '' : s.band && s.cls !== 'alert' ? this._l(s.chip) : `${s.cls === 'cool' || s.cls === 'dry' || s.chip === 'too_cold' || s.chip === 'too_dry' ? '▼' : '▲'} ${this._l(s.chip)}`);
          txt('hl', fin(s.h) ? this._fmt(s.h, 0) : '--');
          $('mouth').setAttribute('d', s.cls === 'ok' || (s.band === 'warm' && s.cls !== 'alert') ? 'M6.5 12.2Q10 15.4 13.5 12.2' : s.cls === 'unavailable' ? 'M6.5 13.5H13.5' : 'M6.5 14.4Q10 11.2 13.5 14.4');
        },
        tile: () => ring('ra', clamp01(s.h / 100)),
        thermometer: () => {
          const sv = r.querySelector('.th7'), lo = +sv.dataset.lo, hi = +sv.dataset.hi, y0 = +sv.dataset.y0, y1 = +sv.dataset.y1;
          const v = fin(s.t) ? Math.max(lo, Math.min(hi, s.t)) : lo, yy = y1 - ((v - lo) / (hi - lo)) * (y1 - y0);
          $('tf').setAttribute('y', yy.toFixed(1)); $('tf').setAttribute('height', (250 - yy).toFixed(1));
        },
        gradient_ring: () => {
          const segs = r.querySelectorAll('.seg'), n = fin(s.t) ? Math.max(1, Math.round(pT * segs.length)) : 0;
          segs.forEach((e, k) => e.classList.toggle('on', k < n));
          ring('rb', clamp01(s.h / 100));
          const side = $('side'), pt = this._path(s.sT, 200, 60, 3), ph = this._path(s.sH, 200, 60, 3);
          side.hidden = c.show_graph === false || (!pt && !ph);
          txt('u8', tmp.unit);
          $('t8l').setAttribute('d', pt ? pt.d : ''); $('t8a').setAttribute('d', pt ? pt.area : ''); $('h8l').setAttribute('d', ph ? ph.d : '');
          txt('t8hi', pt ? this._fmt(pt.mx) : ''); txt('t8lo', pt ? this._fmt(pt.mn) : ''); txt('h8hi', ph ? this._fmt(ph.mx, 0) : ''); txt('h8lo', ph ? this._fmt(ph.mn, 0) : '');
          $('t8hi').hidden = $('t8lo').hidden = !pt; $('h8hi').hidden = $('h8lo').hidden = !ph;
        },
        double_ring: () => {
          ring('ra', fin(s.t) ? Math.max(0.03, pT) : 0); ring('rb', clamp01(s.h / 100));
          txt('lt', this._l('temperature')); txt('lh', this._l('humidity'));
          const pt = this._path(s.sT, 300, 44, 4), ph = this._path(s.sH, 300, 44, 4), bg = $('bg9');
          bg.style.display = c.show_graph === false || (!pt && !ph) ? 'none' : '';
          $('bgt').setAttribute('d', pt ? pt.area : ''); $('bgl').setAttribute('d', pt ? pt.d : ''); $('bgh').setAttribute('d', ph ? ph.area : '');
        },
        dial: () => {
          const sv = r.querySelector('.dial'), tlo = +sv.dataset.tlo, thi = +sv.dataset.thi;
          const aT = (v) => DIAL.t0 + ((Math.max(tlo, Math.min(thi, v)) - tlo) / (thi - tlo)) * DIAL.span, aH = (v) => DIAL.h0 - (Math.max(0, Math.min(100, v)) / 100) * DIAL.span;
          // aiguilles : température vers le haut (270°), humidité vers le bas (90°) ; ressort à l'arrivée
          $('nt').style.transform = `rotate(${(fin(s.t) ? aT(s.t) : DIAL.t0) - 270}deg)`;
          $('nh').style.transform = `rotate(${(fin(s.h) ? aH(s.h) : DIAL.h0) - 90}deg)`;
          if (this._out()) return; // pas de zone de confort dehors
          $('zt').setAttribute('d', arc(100, 100, 78, aT(s.tMin), aT(s.tMax)));
          $('zh').setAttribute('d', arc(100, 100, 78, aH(s.hMax), aH(s.hMin)));
        },
        neon: () => {},
        netatmo: () => {},
        shelly_wave_ht: () => {
          txt('whttemp',fin(s.t)?this._fmt(s.t)+' '+tmp.unit:'--');
          txt('whthum',c.show_humidity!==false&&fin(s.h)?this._fmt(s.h,0)+' %':'--');
        },
        shelly: () => {
          const sv = $('shy'); if (!sv) return;
          sv.classList.toggle('blk', c.shelly_case === 'black'); sv.classList.toggle('inv', c.shelly_display === 'inverted');
          // pile : barre proportionnelle au niveau (pleine si le niveau est inconnu)
          $('shbatf').setAttribute('width', (21 * (fin(s.bat) ? clamp01(s.bat / 100) : 0)).toFixed(1));
          // visage de confort : sourire (confort), neutre (écart d'humidité ou de température), triste (alerte)
          $('shmouth').setAttribute('d', s.cls === 'ok' || (s.band === 'warm' && s.cls !== 'alert') ? 'M-5.5 4Q0 8.5 5.5 4' : s.cls === 'alert' ? 'M-5.5 7Q0 2.5 5.5 7' : 'M-5 5.5H5');
          $('shmouth').parentNode.style.display = s.cls === 'unavailable' ? 'none' : '';
          $('shhum').style.display = c.show_humidity === false || !fin(s.h) ? 'none' : '';
        },
        tado_v3: () => {
          // matrice de points 5 × 7 : partie entière en grand, point, dixième plus petit en haut à droite
          const F = { 0: '01110 10001 10011 10101 11001 10001 01110', 1: '00100 01100 00100 00100 00100 00100 01110', 2: '01110 10001 00001 00010 00100 01000 11111', 3: '11110 00001 00001 01110 00001 00001 11110', 4: '00010 00110 01010 10010 11111 00010 00010', 5: '11111 10000 11110 00001 00001 10001 01110', 6: '00110 01000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000', 8: '01110 10001 10001 01110 10001 10001 01110', 9: '01110 10001 10001 01111 00001 00010 01100', '-': '00000 00000 00000 11111 00000 00000 00000' };
          const v = fin(s.t) ? Math.round(s.t * 10) / 10 : NaN, neg = fin(v) && v < 0, str = fin(v) ? Math.abs(v).toFixed(1) : '--', [ip, dp = ''] = str.split('.');
          let x = 62 - (neg ? 0 : 0), out = '';
          const glyph = (ch, ox, oy, pitch, rad) => (F[ch] || F['-']).split(' ').map((row, y) => [...row].map((b, xx) => (b === '1' ? `<circle class="dot" cx="${(ox + xx * pitch).toFixed(1)}" cy="${(oy + y * pitch).toFixed(1)}" r="${rad}"/>` : '')).join('')).join('');
          const chars = (neg ? '-' : '') + ip, w = chars.length * 33 + (dp ? 8 + 20 : 0), x0 = 110 - w / 2 + 3;
          [...chars].forEach((ch, i) => { out += glyph(ch, x0 + i * 33, 54, 6.2, 2.5); });
          if (dp) {
            const dx = x0 + chars.length * 33;
            out += `<circle class="dot" cx="${(dx - 2).toFixed(1)}" cy="${(54 + 6 * 6.2).toFixed(1)}" r="2.5"/>`;
            out += glyph(dp, dx + 6, 66, 3.7, 1.5) + `<circle class="dot" cx="${(dx + 24).toFixed(1)}" cy="52" r="1.5"/>`;
          }
          $('tdots').innerHTML = out;
          $('tdv').classList.toggle('heating', heat);
        },
        tado_x: () => {
          const off = !!ck && /^(off|unavailable|unknown)$/i.test(String(ck.cs.state)), sched = !!ck && /^(auto|heat_cool)$/i.test(String(ck.cs.state));
          const sv = $('tdx'); sv.classList.toggle('heating', heat); sv.classList.toggle('off', off); sv.classList.toggle('sched', sched);
        },
        nest: () => {
          // arc = consigne du thermostat lié (entre min_temp et max_temp) ; petit chiffre = consigne ; mention en chauffe
          const ck = c.entity_climate && this._climTarget(tmp), off = !!ck && /^(off|unavailable|unknown)$/i.test(String(ck.cs.state));
          const shown = ck && this._pending != null ? this._pending : ck && ck.t;
          const mn = ck && fin(ck.min) ? ck.min : tmp.c(5), mx = ck && fin(ck.max) ? ck.max : tmp.c(30);
          const f = this._out() ? pT : ck && fin(shown) && mx > mn ? clamp01((shown - mn) / (mx - mn)) : 0; // outdoor_mode : l'arc suit la mesure
          $('narc').setAttribute('stroke-dasharray', `${(f * 100).toFixed(1)} 100`);
          txt('nmode', heat ? this._t('heating_now').toUpperCase() : off ? 'OFF' : '');
          txt('nsmall', ck && !off && fin(shown) ? `${this._fmt(shown, ck.step < 1 ? 1 : 0)}°` : '');
          const hv = fin(s.t) && fin(s.h);
          $('ndrop').parentNode.style.display = hv ? '' : 'none';
        },
        display_rect: () => this._display(r, s, tmp, ck, heat, 'rect'),
        display_round: () => this._display(r, s, tmp, ck, heat, 'round'),
        vaillant_sensocomfort: () => this._vaillant(r, s, tmp, ck, heat),
        bars: () => {
          const [lo, hi] = this._scale(0, 40, tmp), pt = fin(s.t) ? clamp01((s.t - lo) / (hi - lo)) : 0;
          $('bt').style.height = `${pt * 100}%`; $('bh').style.height = `${clamp01(s.h / 100) * 100}%`;
          if (this._out()) { $('zbt').style.display = $('zbh').style.display = 'none'; return; }
          const zone = (id, a, b) => { const e = $(id); e.style.bottom = `${clamp01(a) * 100}%`; e.style.top = `${(1 - clamp01(b)) * 100}%`; };
          zone('zbt', (s.tMin - lo) / (hi - lo), (s.tMax - lo) / (hi - lo)); zone('zbh', s.hMin / 100, s.hMax / 100);
        },
      };
      paint[st]();
    }

    // action au clic : pop-up d'historique (défaut), fiche de l'entité, navigation ou rien
    _tap() {
      const c = this._c, a = c.tap_action || 'history'; if(Object.hasOwn(SHELLY_CLIMATE,this._style()))return;
      if (a === 'none') return;
      if (a === 'more-info') { this._more(c.entity_temperature || c.entity_humidity); return; }
      if (a === 'navigate') {
        if (!c.navigation_path) return;
        history.pushState(null, '', c.navigation_path);
        window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
        return;
      }
      this._open();
    }

    /* ---- thermostat lié : consigne, action en cours, boutons − / + ---- */
    // unité des attributs d'une entité climate = unité de Home Assistant
    _sysF() { const u = String(this._hass?.config?.unit_system?.temperature || '').toLowerCase(); return u.includes('f'); }
    _climTarget(tmp) {
      const cs = this._st(this._c.entity_climate), eco = Object.hasOwn(ECOBEE_LABELS,this._style());
      if (!cs || (eco && !String(this._c.entity_climate||'').startsWith('climate.'))) return null;
      const a = cs.attributes || {}, cv = (v) => {
        const n = eco ? (v == null || typeof v === 'boolean' || !String(v).trim() ? NaN : Number(v)) : parseFloat(v);
        return Number.isFinite(n) ? tmp.conv(n, cs) : NaN;
      };
      // target_temp_step est dans l'unité de Home Assistant (sstep) : converti dans l'unité d'affichage (step) quand elle diffère,
      // puis arrondi à un pas lisible (0,5 °F → 0,5 °C, 0,5 °C → 1 °F, 1 °C → 2 °F…)
      const sf = this._sysF(), df = tmp.unit === '°F', sstep = Number(a.target_temp_step) > 0 ? Number(a.target_temp_step) : (sf ? 1 : 0.5);
      const nice = (x) => [0.1, 0.2, 0.5, 1, 2, 5].find((n) => n >= x * 0.9) || Math.ceil(x);
      return { cs, a, t: eco && /^(heat_cool|auto)$/i.test(cs.state) ? NaN : cv(a.temperature), lo: cv(a.target_temp_low), hi: cv(a.target_temp_high), min: cv(a.min_temp), max: cv(a.max_temp),
        step: sf === df ? sstep : nice(df ? sstep * 1.8 : sstep / 1.8), sstep };
    }
    // styles Tado : état du thermostat (Inattivo / Riscaldamento…) et boutons de mode affichés par défaut (désactivables avec false)
    // position de la vanne : capteur / number dédié, sinon attribut du thermostat lié (pi_heating_demand, valve_position, position…)
    _valve() {
      const c = this._c, e = c.entity_valve_position && this._st(c.entity_valve_position);
      let v = e && !/^(unavailable|unknown)$/i.test(String(e.state)) ? parseFloat(String(e.state).replace(',', '.')) : NaN;
      if (!fin(v) && c.entity_climate) {
        const a = (this._st(c.entity_climate) || {}).attributes || {};
        for (const k of ['pi_heating_demand', 'valve_position', 'heating_demand', 'valve', 'position']) { const n = parseFloat(a[k]); if (a[k] != null && fin(n)) { v = n; break; } }
      }
      return fin(v) ? Math.max(0, Math.min(100, v)) : NaN;
    }
    _isTado() { return /^tado_/.test(this._style()); }
    _renderClimate(tmp) {
      const r = this._root, el = r.getElementById('clim'), c = this._c, k = c.entity_climate && this._climTarget(tmp);
      const eco = Object.hasOwn(ECOBEE_LABELS,this._style());
      const lost = eco && k && /^(unknown|unavailable)$/i.test(k.cs.state);
      const silent = eco && (lost || k?.cs?.state === 'off');
      if (eco && !this._ecoWritable(k)) this._cancelEcoTarget();
      el.hidden = !k;
      const cst = r.getElementById('cstat');
      if (cst) {
        const showAct = !!k && (c.show_hvac_action ?? this._isTado()) === true, act0 = k && !silent ? String(k.a.hvac_action || '') : '';
        cst.hidden = !showAct;
        if (showAct) {
          cst.textContent = act0 && act0 !== 'off' ? this._climLabel(k.cs, 'hvac_action', act0) : this._climLabel(k.cs, null, k.cs.state);
          cst.className = `cstat${/^(heating|preheating)$/.test(act0) ? ' heating' : act0 === 'cooling' ? ' cooling' : ''}`;
        }
      }
      this._renderModes(k);
      if (!k) return;
      const off = /^(off|unavailable|unknown)$/i.test(String(k.cs.state)), act = silent ? '' : String(k.a.hvac_action || '');
      const heating = act === 'heating' || act === 'preheating', cooling = act === 'cooling';
      el.className = `clim${heating ? ' heating' : cooling ? ' cooling' : ''}`;
      const cico = r.getElementById('cico'), ci = off ? 'mdi:power' : heating ? 'mdi:fire' : cooling ? 'mdi:snowflake' : act === 'drying' ? 'mdi:water-percent' : 'mdi:thermostat';
      if (cico.getAttribute('icon') !== ci) cico.setAttribute('icon', ci);
      const cl = r.getElementById('cl');
      cl.textContent = lost ? this._climLabel(k.cs,null,k.cs.state) : off ? this._l('thermostat_off') : this._l('target');
      el.title = `${cl.textContent}${heating ? ` · ${this._t('heating')}` : cooling ? ` · ${this._t('cooling')}` : ''}`;
      const single = fin(k.t), shown = this._pending != null ? this._pending : k.t;
      const ct = r.getElementById('ct');
      ct.textContent = silent ? '--' : single ? `${this._fmt(shown, k.step < 1 ? 1 : 0)}°` : fin(k.lo) && fin(k.hi) && (!eco || k.lo<=k.hi) ? `${this._fmt(k.lo, eco&&k.step<1?1:0)}–${this._fmt(k.hi, eco&&k.step<1?1:0)}°` : '--';
      ct.classList.toggle('pending', this._pending != null);
      r.getElementById('cm').disabled = r.getElementById('cp').disabled = off || !single || (eco && !this._ecoWritable(k));
      r.getElementById('cm').hidden = r.getElementById('cp').hidden = !single;
    }
    /* ---- commandes du thermostat : modes (boutons), ventilation et préréglage (listes) ---- */
    // libellé d'un mode ou d'une valeur d'attribut, traduit par Home Assistant quand il le peut
    _climLabel(cs, attr, v) {
      const h = this._hass;
      try {
        if (!attr && h.formatEntityState) return h.formatEntityState(cs, v);
        if (attr && h.formatEntityAttributeValue) return h.formatEntityAttributeValue(cs, attr, v);
      } catch (e) { /* ancienne version de Home Assistant */ }
      const t = String(v).replace(/_/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1);
    }
    _climCall(service, data) {
      if (roomProfile(this._c) || !this._hass || !this._c.entity_climate) return;
      if (Object.hasOwn(ECOBEE_LABELS,this._style())) {
        const k=this._climTarget(this._tmp()), rule={set_hvac_mode:['hvac_modes','hvac_mode',0],set_fan_mode:['fan_modes','fan_mode',8],set_preset_mode:['preset_modes','preset_mode',16]}[service];
        if (!k || /^(unknown|unavailable)$/i.test(k.cs.state) || !rule || !Array.isArray(k.a[rule[0]]) || !k.a[rule[0]].includes(data[rule[1]]) || (rule[2] && !(Number(k.a.supported_features)&rule[2]))) return;
        // A mode/preset change can change the target: never send an older pending setpoint after it.
        this._cancelEcoTarget();this._render();
      }
      this._hass.callService('climate', service, { entity_id: this._c.entity_climate, ...data });
    }
    _renderModes(k) {
      const r = this._root, c = this._c, a = (k && k.a) || {}, cs = k && k.cs;
      const dead = !cs || /^(unavailable|unknown)$/i.test(String(cs.state)), eco = Object.hasOwn(ECOBEE_LABELS,this._style());
      // boutons de mode : seulement les modes que propose le thermostat, dans l'ordre de Home Assistant
      const box = r.getElementById('cmodes');
      const modes = Array.isArray(a.hvac_modes) ? a.hvac_modes.toSorted((x, y) => (HVAC_ORDER.indexOf(x) + 1 || 99) - (HVAC_ORDER.indexOf(y) + 1 || 99)) : [];
      box.hidden = !k || (c.show_hvac_modes ?? this._isTado()) !== true || !modes.length;
      if (!box.hidden) {
        const key = modes.join(',');
        if (box.dataset.k !== key) {
          box.dataset.k = key;
          box.innerHTML = modes.map((m) => `<button type="button" data-m="${esc(m)}"><ha-icon icon="${HVAC_ICON[m] || 'mdi:thermostat'}"></ha-icon></button>`).join('');
        }
        box.querySelectorAll('button').forEach((b) => {
          const m = b.dataset.m, on = String(cs.state) === m, lbl = this._climLabel(cs, null, m);
          b.classList.toggle('on', on); b.disabled = dead;
          b.title = lbl; b.setAttribute('aria-label', lbl); b.setAttribute('aria-pressed', String(on));
        });
      }
      // listes : ventilation (fan_modes) et préréglage (preset_modes)
      const fill = (lab, sel, attr, list, cur, show) => {
        const opts = Array.isArray(list) ? list : [];
        lab.hidden = !k || !show || !opts.length;
        if (lab.hidden) return;
        const key = opts.join(',');
        if (sel.dataset.k !== key) { sel.dataset.k = key; sel.innerHTML = opts.map((v) => `<option value="${esc(v)}">${esc(this._climLabel(cs, attr, v))}</option>`).join(''); }
        if (cur != null && opts.includes(cur)) sel.value = cur; else sel.selectedIndex = -1;
        sel.disabled = dead; sel.title = this._t(attr); sel.setAttribute('aria-label', this._t(attr));
      };
      const lfan = r.getElementById('lfan'), lpre = r.getElementById('lpre');
      fill(lfan, r.getElementById('sfan'), 'fan_mode', a.fan_modes, a.fan_mode, c.show_fan_modes === true && (!eco || !!(Number(a.supported_features)&8)));
      fill(lpre, r.getElementById('spre'), 'preset_mode', a.preset_modes, a.preset_mode, c.show_preset_modes === true && (!eco || !!(Number(a.supported_features)&16)));
      // ventilation sur la ligne du thermostat (ligne 1), préréglage seul sur la ligne des modes (ligne 2)
      r.getElementById('cfan').hidden = lfan.hidden;
      r.getElementById('csel').hidden = lpre.hidden;
    }
    // − / + : la consigne change tout de suite à l'écran, l'appel part 0,8 s après le dernier clic
    _setTarget(dir) {
      const tmp = this._tmp(), k = this._climTarget(tmp);
      const eco = Object.hasOwn(ECOBEE_LABELS,this._style()), target = this._c.entity_climate, targetMode=k?.cs?.state, targetSysF=this._sysF();
      if (!k || !fin(k.t) || (eco && !this._ecoWritable(k))) return;
      let v = (this._pending != null ? this._pending : k.t) + dir * k.step;
      if (fin(k.min)) v = Math.max(k.min, v); if (fin(k.max)) v = Math.min(k.max, v);
      this._pending = Math.round(v / k.step) * k.step;
      if (eco || this._style() === 'vaillant_sensocomfort') this._render(); else this._renderClimate(tmp);
      clearTimeout(this._climTimer);
      // un nouvel appui annule la remise à zéro programmée par l'envoi précédent (sinon la consigne en attente disparaît avant l'envoi)
      clearTimeout(this._climClr); this._climClr = null;
      this._climTimer = setTimeout(() => {
        this._climTimer = null;
        const latest=eco?this._climTarget(this._tmp()):k;
        if (eco && (target !== this._c.entity_climate || !this._ecoWritable(latest) || latest.cs.state!==targetMode || latest.t!==k.t || this._tmp().unit!==tmp.unit || this._sysF()!==targetSysF)) {
          this._cancelEcoTarget();if(this._hass)this._render();return;
        }
        let disp = this._pending;
        if (eco && fin(disp)) {if(fin(latest.min))disp=Math.max(latest.min,disp);if(fin(latest.max))disp=Math.min(latest.max,disp);}
        const f = tmp.unit === '°F', sf = this._sysF();
        if (!fin(disp) || !this._hass) return; // jamais d'envoi sans consigne (0 °C ou -17,8 °C)
        const sys = f === sf ? disp : f ? (disp - 32) / 1.8 : disp * 1.8 + 32;
        // valeur envoyée arrondie au pas de l'entité (dans l'unité de Home Assistant)
        let send = Math.round(Math.round(sys / latest.sstep) * latest.sstep * 100) / 100;
        if(eco){if(fin(latest.min))send=Math.max(Number(latest.a.min_temp),send);if(fin(latest.max))send=Math.min(Number(latest.a.max_temp),send);}
        this._hass.callService('climate', 'set_temperature', { entity_id: this._c.entity_climate, temperature: send });
        this._climClr = setTimeout(() => { this._climClr = null; this._pending = null; if (this._hass) this._render(); }, 4000);
      }, 800);
    }

    _open() {
      if (!this._c.entity_temperature && !this._c.entity_humidity) return;
      const dlg = document.createElement(TAG.replace('-card', '-dialog'));
      dlg.card = this; this._dlg = dlg;
      dlg.addEventListener('closed', () => { if (this._dlg === dlg) this._dlg = null; });
      document.body.appendChild(dlg);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceRoomClimateCard);

  /* ---- pop-up d'historique ----
   * Ajouté à <body> (et non dans la carte) : un parent avec transform / contain n'emprisonne pas la superposition.
   * Les variables du thème sont recopiées depuis la carte, car <body> est hors de <home-assistant>.
   */
  const DCSS = `
:host{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;
  font-family:var(--paper-font-body1_-_font-family,var(--ha-font-family-body,Roboto,system-ui,sans-serif));-webkit-font-smoothing:antialiased}
.bd{position:absolute;inset:0;background:rgba(0,0,0,.45);opacity:0;transition:opacity .25s}
:host(.open) .bd{opacity:1}
.dlg{position:relative;background:var(--rc-dlg-bg,var(--ha-card-background,var(--card-background-color,#fff)));color:var(--primary-text-color,#212121);border-radius:18px;
  width:min(640px,100%);max-height:92vh;overflow:auto;padding:16px 18px 18px;box-sizing:border-box;box-shadow:0 20px 60px rgba(0,0,0,.35);
  transform:translateY(20px) scale(.97);opacity:0;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .2s}
:host(.open) .dlg{transform:none;opacity:1}
.hd{display:flex;align-items:center;gap:10px}
.tt{flex:1;min-width:0}.tt b{display:block;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tt span{font-size:12px;color:var(--secondary-text-color,#727272)}
.x{width:36px;height:36px;border-radius:50%;border:none;background:rgba(127,127,127,.14);color:inherit;cursor:pointer;display:grid;place-items:center;flex:none}
.x ha-icon{--mdc-icon-size:20px}
.bar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 10px}
.seg{display:flex;gap:3px;background:rgba(127,127,127,.12);padding:3px;border-radius:10px;flex:1;min-width:200px}
.seg.r{flex:0 1 auto;min-width:0}
.seg button{flex:1;border:none;background:none;color:var(--secondary-text-color,#727272);padding:6px 10px;border-radius:8px;cursor:pointer;font:inherit;font-size:13px;white-space:nowrap}
.seg button.on{background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color,#212121);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.15)}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-bottom:10px}
.st{background:rgba(127,127,127,.09);border-radius:10px;padding:6px 9px;min-width:0}
.st span{display:block;font-size:11px;color:var(--secondary-text-color,#727272)}
.st b{display:block;font-size:15px;white-space:nowrap}.st i{display:block;font-style:normal;font-size:12px;color:var(--secondary-text-color,#727272)}
.chart{position:relative;min-height:120px}
.chart svg{display:block;width:100%;height:auto;overflow:visible;touch-action:pan-y}
.gl{stroke:var(--divider-color,rgba(127,127,127,.25))}
.chart text{fill:var(--secondary-text-color,#727272);font-size:10px}
.lt{fill:none;stroke:var(--rc-heat);stroke-width:2;stroke-linejoin:round}.lh{fill:none;stroke:var(--rc-hum);stroke-width:2;stroke-linejoin:round}
.prev{stroke-dasharray:5 4;opacity:.5;stroke-width:1.6}
.seg button ha-icon{--mdc-icon-size:15px;vertical-align:-3px}
.lo{fill:none;stroke:var(--secondary-text-color,#888);stroke-width:1.4;stroke-dasharray:4 4;opacity:.8}
.bt{fill:color-mix(in srgb,var(--rc-heat) 16%,transparent)}.bh{fill:color-mix(in srgb,var(--rc-hum) 16%,transparent)}
.zone{fill:var(--rc-ok);fill-opacity:.09}
.anim{animation:rcdraw 1.1s ease-out both}
.msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:var(--secondary-text-color,#727272)}
.tip{position:absolute;pointer-events:none;background:var(--primary-text-color,#212121);color:var(--ha-card-background,var(--card-background-color,#fff));font-size:11.5px;
  padding:5px 8px;border-radius:7px;white-space:nowrap;transform:translate(-50%,-115%);opacity:0;transition:opacity .15s}
.lg{display:flex;flex-wrap:wrap;gap:14px;font-size:12px;color:var(--secondary-text-color,#727272);margin-top:6px}
.lg i{display:inline-block;width:12px;height:3px;border-radius:2px;vertical-align:middle;margin-right:5px}
.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:12px}
.days:empty{display:none}
.day{text-align:center;background:rgba(127,127,127,.07);border-radius:9px;padding:6px 2px;font-size:11px;color:var(--secondary-text-color,#727272);min-width:0}
.day b{display:block;color:var(--primary-text-color,#212121);font-size:12px;white-space:nowrap}
@media (max-width:480px){.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.days{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.anim{animation:none}.dlg,.bd{transition:none}}
@keyframes rcdraw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
`;
  const THEME = ['--ha-card-background', '--card-background-color', '--primary-text-color', '--secondary-text-color', '--divider-color', '--primary-color',
    '--paper-font-body1_-_font-family', '--ha-font-family-body', '--appliance-heat-color', '--appliance-humidity-color', '--appliance-ok-color', '--state-climate-heat-color', '--success-color'];

  class ApplianceRoomClimateDialog extends HTMLElement {
    connectedCallback() {
      const card = this.card, c = card._c, cs = getComputedStyle(card);
      THEME.forEach((v) => { const x = cs.getPropertyValue(v).trim(); if (x) this.style.setProperty(v, x); });
      // carte transparente : le pop-up garde un fond opaque, sinon le graphique est illisible
      const clear = (v) => !v || /^(transparent|none)$/i.test(v) || /^(rgba|hsla)\(.*(,|\/)\s*0(\.0+)?\s*\)$/i.test(v);
      if (c.transparent || clear(cs.getPropertyValue('--ha-card-background').trim())) {
        const bg = cs.getPropertyValue('--card-background-color').trim();
        this.style.setProperty('--ha-card-background', clear(bg) ? '#fff' : bg);
      }
      // fond du pop-up réglable : history_popup_background (#hex, rgb(), rgba(), nom CSS, ou liste [r, g, b] du sélecteur de couleur) et
      // history_popup_opacity (0 à 100, 95 par défaut dès qu'une couleur est choisie). L'opacité seule s'applique à la couleur de fond pleine
      // du thème ; si elle est elle-même translucide (thème verre), un fond sombre / clair neutre prend le relais (sinon le tableau de bord reste visible).
      const rawBg = c.history_popup_background, popRaw = c.history_popup_opacity;
      let pbg = Array.isArray(rawBg) ? (rawBg.length >= 3 ? `rgb(${rawBg.slice(0, 3).map((x) => Math.round(Number(x) || 0)).join(',')})` : '') : (rawBg != null && typeof rawBg === 'object' && 'r' in rawBg ? `rgb(${rawBg.r},${rawBg.g},${rawBg.b})` : String(rawBg ?? '').trim());
      if (pbg && /^[0-9a-f]{3,8}$/i.test(pbg)) pbg = `#${pbg}`;        // « 1c1c1e » sans # accepté
      if (pbg || (popRaw != null && popRaw !== '')) {
        let base = pbg && window.CSS && window.CSS.supports('color', pbg) ? pbg : '';
        if (!base) {
          base = this.style.getPropertyValue('--card-background-color').trim();
          // couleur du thème translucide (rgba / hsla avec alpha < 1, #rrggbbaa) ou absente : fond neutre selon la couleur du texte
          const al = (base.match(/(?:,|\/)\s*([0-9.]+%?)\s*\)$/) || [])[1], hex8 = /^#[0-9a-f]{8}$/i.test(base) || /^#[0-9a-f]{4}$/i.test(base);
          const translucent = !base || hex8 || (al != null && (al.endsWith('%') ? parseFloat(al) < 100 : parseFloat(al) < 1));
          if (translucent) {
            const tx = (this.style.getPropertyValue('--primary-text-color').trim().match(/\d+/g) || []).slice(0, 3).map(Number);
            const light = tx.length === 3 ? (0.299 * tx[0] + 0.587 * tx[1] + 0.114 * tx[2]) > 140 : false;
            base = light ? '#1c1c1e' : '#ffffff';
          }
        }
        const n = Number(popRaw), op = Number.isFinite(n) && popRaw !== '' && popRaw != null ? Math.max(0, Math.min(100, n)) : 95;
        this.style.setProperty('--rc-dlg-bg', op >= 100 ? base : `color-mix(in srgb, ${base} ${op}%, transparent)`);
      }
      this.style.setProperty('--rc-heat', cs.getPropertyValue('--appliance-heat-color').trim() || cs.getPropertyValue('--state-climate-heat-color').trim() || '#ff8a3d');
      this.style.setProperty('--rc-hum', cs.getPropertyValue('--appliance-humidity-color').trim() || '#26b5c9');
      this.style.setProperty('--rc-ok', cs.getPropertyValue('--appliance-ok-color').trim() || cs.getPropertyValue('--success-color').trim() || '#43a047');
      const days = [1, 7, 30].includes(Number(c.history_days)) ? Number(c.history_days) : 7;
      let mode = ['both', 'temperature', 'humidity'].includes(c.history_mode) ? c.history_mode : 'both';
      if (!c.entity_humidity) mode = 'temperature'; else if (!c.entity_temperature) mode = 'humidity';
      this._days = days; this._mode = mode; this._data = {}; this._busy = {}; this._cmp = false;
      const t = (k) => card._l(k), both = c.entity_temperature && c.entity_humidity;
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${DCSS}</style><div class="bd"></div>
        <div class="dlg" role="dialog" aria-modal="true" aria-labelledby="ti">
          <div class="hd"><div class="tt"><b id="ti">${esc(c.name || card._t('name'))}</b><span>${esc(card._t('history'))}</span></div>
            <button class="x" aria-label="${esc(card._t('close'))}"><ha-icon icon="mdi:close"></ha-icon></button></div>
          <div class="bar">
            ${both ? `<div class="seg m">${[['both', 'both'], ['temperature', 'temperature'], ['humidity', 'humidity']].map(([m, k]) => `<button data-m="${m}">${esc(t(k))}</button>`).join('')}</div>` : ''}
            <div class="seg r">${[[1, 'h24'], [7, 'd7'], [30, 'd30']].map(([d, k]) => `<button data-d="${d}">${esc(t(k))}</button>`).join('')}</div>
            <div class="seg r"><button data-c aria-pressed="false"><ha-icon icon="mdi:compare-horizontal"></ha-icon> ${esc(t('compare'))}</button></div>
          </div>
          <div class="stats" id="stats"></div>
          <div class="chart" id="chart"></div>
          <div class="lg" id="lg"></div>
          <div class="days" id="days"></div>
        </div>`;
      root.querySelector('.bd').addEventListener('click', () => this.close());
      root.querySelector('.x').addEventListener('click', () => this.close());
      root.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => { this._mode = b.dataset.m; this._draw(); }));
      root.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => { this._days = Number(b.dataset.d); this._load(); }));
      root.querySelector('[data-c]').addEventListener('click', () => { this._cmp = !this._cmp; this._load(); });
      this._key = (e) => { if (e.key === 'Escape') this.close(); };
      window.addEventListener('keydown', this._key);
      this._root = root;
      requestAnimationFrame(() => { this.classList.add('open'); root.querySelector('.x').focus(); });
      this._load();
    }
    disconnectedCallback() { window.removeEventListener('keydown', this._key); }
    close() {
      this.classList.remove('open');
      setTimeout(() => { this.remove(); this.dispatchEvent(new CustomEvent('closed')); }, 250);
      if (this.card && this.card._card) this.card._card.focus();
    }

    // lecture : statistiques long terme (moyenne / min / max à l'heure) pour 7 et 30 jours, historique brut pour 24 h ou à défaut
    async _fetch(start, end, days) {
      const card = this.card, c = card._c, h = card._hass;
      const ids = { t: c.entity_temperature, h: c.entity_humidity, o: c.entity_outdoor_temperature, oh: c.entity_outdoor_humidity };
      const list = Object.values(ids).filter(Boolean);
      const tmp = card._tmp(), conv = { t: (v) => tmp.conv(v, card._st(ids.t)), o: (v) => tmp.conv(v, card._st(ids.o)), h: (v) => v, oh: (v) => v };
      const out = { t: [], h: [], o: [], oh: [] };
      if (!h || typeof h.callWS !== 'function') return { err: true, ...out };
      let stats = {};
      if (days > 1) {
        stats = await h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
          statistic_ids: list, period: 'hour', types: ['mean', 'min', 'max'] }).catch(() => ({}));
      }
      const missing = list.filter((id) => !(stats && stats[id] && stats[id].length));
      let hist = {};
      if (missing.length) {
        hist = await h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
          entity_ids: missing, minimal_response: true, no_attributes: true, significant_changes_only: false }).catch(() => ({}));
      }
      for (const [k, id] of Object.entries(ids)) {
        if (!id) continue;
        const f = conv[k];
        if (stats && stats[id] && stats[id].length) {
          out[k] = stats[id].map((p) => {
            const t0 = typeof p.start === 'number' ? p.start : Date.parse(p.start);
            const m = parseFloat(p.mean), mn = parseFloat(p.min), mx = parseFloat(p.max);
            return { t: t0 + 1800e3, v: f(m), mn: f(Number.isFinite(mn) ? mn : m), mx: f(Number.isFinite(mx) ? mx : m) };
          }).filter((p) => fin(p.v));
        } else {
          out[k] = ((hist && hist[id]) || []).map((p) => { const v = f(parseFloat(p.s)); return { t: (p.lu ?? p.lc) * 1000, v, mn: v, mx: v }; }).filter((p) => fin(p.v) && Number.isFinite(p.t));
        }
      }
      return out;
    }
    // période affichée, et période précédente (décalée d'autant pour se superposer) quand « Comparer » est actif
    async _load() {
      const days = this._days, end = Date.now(), span = days * 86400e3, h = this.card._hass;
      // sans recorder (pas de callWS) : message tout de suite
      if (!h || typeof h.callWS !== 'function') { this._data[days] = { err: true, t: [], h: [], o: [], oh: [] }; this._draw(); return; }
      this._draw();
      const jobs = [[days, end - span, end, 0]];
      if (this._cmp) jobs.push([`${days}p`, end - 2 * span, end - span, span]);
      for (const [key, a, b, shift] of jobs) {
        if (this._data[key] || this._busy[key]) continue;
        this._busy[key] = true;
        let out;
        try { out = await this._fetch(a, b, days); } catch (e) { out = { err: true, t: [], h: [], o: [], oh: [] }; }
        if (shift) ['t', 'h', 'o', 'oh'].forEach((k) => { out[k] = out[k].map((p) => ({ ...p, t: p.t + shift })); });
        this._data[key] = out; this._busy[key] = false;
        if (this._days === days) this._draw(true);
      }
    }

    // regroupe les points en n cases régulières (moyenne, min, max) ; une case vide garde la dernière valeur connue
    _bucket(pts, start, end, n) {
      const step = (end - start) / n, B = [];
      let i = 0, last = null;
      while (i < pts.length && pts[i].t < start) { last = pts[i]; i++; }
      for (let k = 0; k < n; k++) {
        const b0 = start + k * step, b1 = b0 + step;
        let sum = 0, cnt = 0, mn = Infinity, mx = -Infinity;
        while (i < pts.length && pts[i].t < b1) { const p = pts[i]; sum += p.v; cnt++; mn = Math.min(mn, p.mn); mx = Math.max(mx, p.mx); last = p; i++; }
        if (cnt) B.push({ t: b0 + step / 2, v: sum / cnt, mn, mx });
        else if (last && b0 >= pts[0].t - step) B.push({ t: b0 + step / 2, v: last.v, mn: last.v, mx: last.v });
        else B.push(null);
      }
      return B;
    }

    _draw(anim) {
      const r = this._root, card = this.card, c = card._c, days = this._days, mode = this._mode, tmp = card._tmp(), lang = card._lang();
      r.querySelectorAll('[data-m]').forEach((b) => b.classList.toggle('on', b.dataset.m === mode));
      r.querySelectorAll('[data-d]').forEach((b) => b.classList.toggle('on', Number(b.dataset.d) === days));
      const cb = r.querySelector('[data-c]'); cb.classList.toggle('on', this._cmp); cb.setAttribute('aria-pressed', String(this._cmp));
      const D = this._data[days], chart = r.getElementById('chart');
      const showT = mode !== 'humidity' && !!c.entity_temperature, showH = mode !== 'temperature' && !!c.entity_humidity;
      // valeurs actuelles, ajoutées en fin de série
      const curT = card._temp(c.entity_temperature), curH = card._raw(c.entity_humidity);
      const fT = (v) => `${card._fmt(v)}${tmp.unit}`, fH = (v) => `${card._fmt(v, 0)} %`;
      if (!D) { chart.innerHTML = `<div class="msg">${esc(card._t('loading'))}</div>`; r.getElementById('stats').replaceChildren(); r.getElementById('lg').replaceChildren(); r.getElementById('days').replaceChildren(); return; }
      if (D.err || (!D.t.length && !D.h.length)) { chart.innerHTML = `<div class="msg">${esc(card._t('no_history'))}</div>`; r.getElementById('stats').replaceChildren(); r.getElementById('lg').replaceChildren(); r.getElementById('days').replaceChildren(); return; }
      const end = Date.now(), start = end - days * 86400e3, n = RANGES[days].n;
      const withCur = (s, v) => (fin(v) ? s.concat([{ t: end - 1, v, mn: v, mx: v }]) : s);
      const sT = this._bucket(withCur(D.t, curT), start, end, n), sH = this._bucket(withCur(D.h, curH), start, end, n);
      const sO = this._bucket(D.o, start, end, n), sOH = this._bucket(D.oh, start, end, n);
      // période précédente, superposée en pointillés
      const P = this._cmp ? this._data[`${days}p`] : null, none = Array(n).fill(null);
      const pT = P && P.t.length ? this._bucket(P.t, start, end, n) : none, pH = P && P.h.length ? this._bucket(P.h, start, end, n) : none;
      const prevLbl = card._l(days === 1 ? 'yesterday' : 'previous');
      const vals = (s) => s.filter(Boolean);
      if (!vals(sT).length && !vals(sH).length) { chart.innerHTML = `<div class="msg">${esc(card._t('no_history'))}</div>`; r.getElementById('stats').replaceChildren(); r.getElementById('lg').replaceChildren(); r.getElementById('days').replaceChildren(); return; }

      // tuiles : actuelle, moyenne, min, max
      const agg = (s) => { const v = vals(s); return v.length ? { avg: v.reduce((a, p) => a + p.v, 0) / v.length, min: Math.min(...v.map((p) => p.mn)), max: Math.max(...v.map((p) => p.mx)) } : null; };
      const aT = agg(sT), aH = agg(sH);
      const tile = (lbl, vt, vh) => `<div class="st"><span>${esc(card._l(lbl))}</span>${showT ? `<b>${fin(vt) ? fT(vt) : '--'}</b>` : ''}${showH ? (showT ? `<i>${fin(vh) ? fH(vh) : '--'}</i>` : `<b>${fin(vh) ? fH(vh) : '--'}</b>`) : ''}</div>`;
      r.getElementById('stats').innerHTML = tile('current', curT, curH) + tile('average', aT?.avg, aH?.avg) + tile('min', aT?.min, aH?.min) + tile('max', aT?.max, aH?.max);

      // échelles
      const W = 600, H = 210, L = 34, R = showT && showH ? 34 : 10, Tp = 8, B = 22, iw = W - L - R, ih = H - Tp - B;
      const x = (k) => L + ((k + 0.5) / n) * iw;
      const scale = (lists, pad, step, lo, hi) => {
        const all = lists.flatMap((s) => vals(s).flatMap((p) => [p.mn, p.mx]));
        let a = Math.min(...all), b = Math.max(...all);
        if (!all.length) { a = 0; b = 1; }
        a = Math.floor((a - pad) / step) * step; b = Math.ceil((b + pad) / step) * step;
        if (lo != null) a = Math.max(lo, a); if (hi != null) b = Math.min(hi, b);
        if (b - a < step * 2) b = a + step * 2;
        return [a, b];
      };
      const [t0, t1] = scale(mode === 'temperature' ? [sT, sO, pT] : [sT, pT], 0.3, 1);
      const [h0, h1] = scale(mode === 'humidity' ? [sH, sOH, pH] : [sH, pH], 2, 5, 0, 100);
      const yT = (v) => Tp + ih - ((v - t0) / (t1 - t0)) * ih, yH = (v) => Tp + ih - ((v - h0) / (h1 - h0)) * ih;
      const line = (s, y, k = 'v') => { let d = '', pen = false; s.forEach((p, i) => { if (!p) { pen = false; return; } d += `${pen ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p[k]).toFixed(1)}`; pen = true; }); return d; };
      const band = (s, y) => { // bande min-max, segment par segment (les trous coupent la bande)
        let d = '', seg = [];
        const flush = () => { if (seg.length > 1) d += `M${seg.map(([i, p]) => `${x(i).toFixed(1)} ${y(p.mx).toFixed(1)}`).join('L')}L${seg.toReversed().map(([i, p]) => `${x(i).toFixed(1)} ${y(p.mn).toFixed(1)}`).join('L')}Z`; seg = []; };
        s.forEach((p, i) => { if (p) seg.push([i, p]); else flush(); }); flush();
        return d;
      };
      let g = '';
      for (let k = 0; k <= 4; k++) {
        const yy = Tp + (ih * k) / 4;
        g += `<line class="gl" x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}"/>`;
        if (showT) g += `<text x="${L - 5}" y="${yy + 3}" text-anchor="end">${card._fmt(t1 - ((t1 - t0) * k) / 4, t1 - t0 < 4 ? 1 : 0)}°</text>`;
        if (showH) g += `<text x="${showT ? W - R + 5 : L - 5}" y="${yy + 3}" text-anchor="${showT ? 'start' : 'end'}">${Math.round(h1 - ((h1 - h0) * k) / 4)}%</text>`;
      }
      // repères de temps : toutes les 4 h (24 h), chaque jour (7 j), tous les 5 jours (30 j)
      const xt = (t) => L + ((t - start) / (end - start)) * iw;
      const dayStart = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
      if (days === 1) {
        const first = new Date(start); first.setMinutes(0, 0, 0); first.setHours(first.getHours() + 1);
        for (let t = first.getTime(); t < end; t += 3600e3) {
          if (new Date(t).getHours() % 4) continue;
          g += `<line class="gl" x1="${xt(t)}" x2="${xt(t)}" y1="${Tp}" y2="${Tp + ih}" stroke-dasharray="2 3"/><text x="${xt(t)}" y="${H - 6}" text-anchor="middle">${new Intl.DateTimeFormat(lang, { hour: 'numeric' }).format(t)}</text>`;
        }
      } else {
        for (let t = dayStart(start) + 86400e3; t < end; t = dayStart(t + 30 * 3600e3)) {
          const dd = new Date(t), lbl = days === 7 || dd.getDate() % 5 === 1;
          g += `<line class="gl" x1="${xt(t)}" x2="${xt(t)}" y1="${Tp}" y2="${Tp + ih}" stroke-dasharray="2 3" ${days === 30 && !lbl ? 'opacity=".35"' : ''}/>`;
          if (days === 7) g += `<text x="${Math.min(W - R - 12, xt(t + 43200e3))}" y="${H - 6}" text-anchor="middle">${new Intl.DateTimeFormat(lang, { weekday: 'short' }).format(t)}</text>`;
          else if (lbl) g += `<text x="${xt(t)}" y="${H - 6}" text-anchor="middle">${new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short' }).format(t)}</text>`;
        }
      }
      // zone de confort (une seule mesure affichée)
      const ct0 = card._thr('comfort_temp_min', 19), ct1 = card._thr('comfort_temp_max', 25), ch0 = card._num('humidity_min', 35), ch1 = card._num('humidity_max', 65);
      const zone = (a, b, y, lo, hi) => { const ya = y(Math.min(hi, Math.max(lo, b))), yb = y(Math.min(hi, Math.max(lo, a))); return yb - ya > 0 ? `<rect class="zone" x="${L}" width="${iw}" y="${ya}" height="${yb - ya}"/>` : ''; };
      const ideal = !card._out(); // outdoor_mode : pas de zone idéale
      if (ideal && showT && !showH) g += zone(ct0, ct1, yT, t0, t1);
      if (ideal && showH && !showT) g += zone(ch0, ch1, yH, h0, h1);
      const A = anim ? ' anim' : '';
      if (showT && !showH) g += `<path class="bt${A}" d="${band(sT, yT)}"/>`;
      if (showH && !showT) g += `<path class="bh${A}" d="${band(sH, yH)}"/>`;
      if (showT && !showH && vals(sO).length) g += `<path class="lo${A}" d="${line(sO, yT)}"/>`;
      if (showH && !showT && vals(sOH).length) g += `<path class="lo${A}" d="${line(sOH, yH)}"/>`;
      if (showT && vals(pT).length) g += `<path class="lt prev${A}" d="${line(pT, yT)}"/>`;
      if (showH && vals(pH).length) g += `<path class="lh prev${A}" d="${line(pH, yH)}"/>`;
      if (showT) g += `<path class="lt${A}" d="${line(sT, yT)}"/>`;
      if (showH) g += `<path class="lh${A}" d="${line(sH, yH)}"/>`;
      g += `<line id="cur" y1="${Tp}" y2="${Tp + ih}" stroke="var(--secondary-text-color,#888)" opacity="0"/>`;
      chart.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(card._t('history'))}">${g}<rect x="${L}" y="${Tp}" width="${iw}" height="${ih}" fill="transparent"/></svg><div class="tip"></div>`;

      // survol / toucher : infobulle date + valeurs
      const svg = chart.querySelector('svg'), tip = chart.querySelector('.tip'), cur = chart.querySelector('#cur');
      const fmtD = new Intl.DateTimeFormat(lang, days === 1 ? { hour: '2-digit', minute: '2-digit' } : days === 7 ? { weekday: 'short', hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      const move = (e) => {
        const b = svg.getBoundingClientRect(), px = ((e.touches ? e.touches[0].clientX : e.clientX) - b.left) / b.width * W;
        const k = Math.max(0, Math.min(n - 1, Math.floor(((px - L) / iw) * n)));
        const pt = sT[k], ph = sH[k], po = mode === 'humidity' ? sOH[k] : sO[k];
        if (!(showT && pt) && !(showH && ph)) { tip.style.opacity = 0; return; }
        cur.setAttribute('x1', x(k)); cur.setAttribute('x2', x(k)); cur.setAttribute('opacity', '.5');
        const yy = showT && pt ? yT(pt.v) : yH(ph.v);
        tip.style.left = `${(x(k) / W) * 100}%`; tip.style.top = `${(yy / H) * b.height}px`; tip.style.opacity = 1;
        const parts = [];
        if (showT && pt) parts.push(`<b>${fT(pt.v)}</b>`);
        if (showH && ph) parts.push(`<b>${fH(ph.v)}</b>`);
        if (showT && pT[k]) parts.push(`${esc(prevLbl)} ${fT(pT[k].v)}`);
        else if (showH && pH[k]) parts.push(`${esc(prevLbl)} ${fH(pH[k].v)}`);
        if (!(showT && showH) && po) parts.push(`${esc(card._l('outdoor'))} ${showT ? fT(po.v) : fH(po.v)}`);
        tip.innerHTML = `${esc(fmtD.format((pt || ph).t))} · ${parts.join(' · ')}`;
      };
      const leave = () => { tip.style.opacity = 0; cur.setAttribute('opacity', '0'); };
      svg.addEventListener('mousemove', move); svg.addEventListener('touchmove', move, { passive: true });
      svg.addEventListener('touchstart', move, { passive: true }); svg.addEventListener('mouseleave', leave);

      // légende
      const lg = [];
      if (showT) lg.push(`<span><i style="background:var(--rc-heat)"></i>${esc(card._l('temperature'))}</span>`);
      if (showH) lg.push(`<span><i style="background:var(--rc-hum)"></i>${esc(card._l('humidity'))}</span>`);
      if (vals(pT).length || vals(pH).length) lg.push(`<span><i style="background:repeating-linear-gradient(90deg,${showT ? 'var(--rc-heat)' : 'var(--rc-hum)'} 0 5px,transparent 5px 8px);opacity:.6"></i>${esc(prevLbl)}</span>`);
      if (!(showT && showH) && vals(mode === 'humidity' ? sOH : sO).length) lg.push(`<span><i style="background:repeating-linear-gradient(90deg,var(--secondary-text-color,#888) 0 4px,transparent 4px 7px)"></i>${esc(card._l('outdoor'))}</span>`);
      if (ideal && !(showT && showH)) lg.push(`<span><i style="background:var(--rc-ok);opacity:.35;height:8px"></i>${esc(card._l('ideal_zone'))} ${showT ? `${card._fmt(ct0, 0)}–${card._fmt(ct1, 0)}°` : `${ch0}–${ch1} %`}</span>`);
      r.getElementById('lg').innerHTML = lg.join('');

      // récapitulatif par jour (7 jours)
      let dh = '';
      if (days === 7) {
        const by = new Map();
        sT.forEach((p, i) => { const q = p || sH[i]; if (!q) return; const k = dayStart(q.t); if (!by.has(k)) by.set(k, { t: [], h: [] }); if (p) by.get(k).t.push(p); if (sH[i]) by.get(k).h.push(sH[i]); });
        sH.forEach((p) => { if (!p) return; const k = dayStart(p.t); if (!by.has(k)) by.set(k, { t: [], h: [] }); if (!c.entity_temperature) by.get(k).h.push(p); });
        dh = [...by.entries()].slice(-7).map(([k, v]) => {
          const tt = v.t.length ? `<b>${card._fmt(Math.max(...v.t.map((p) => p.mx)), 0)}° / ${card._fmt(Math.min(...v.t.map((p) => p.mn)), 0)}°</b>` : '';
          const hh = v.h.length ? `${Math.round(Math.min(...v.h.map((p) => p.mn)))}–${Math.round(Math.max(...v.h.map((p) => p.mx)))} %` : '';
          return `<div class="day">${esc(new Intl.DateTimeFormat(lang, { weekday: 'short' }).format(k))}${showT ? tt : ''}${showH ? (showT ? `<span>${hh}</span>` : `<b>${hh}</b>`) : ''}</div>`;
        }).join('');
      }
      r.getElementById('days').innerHTML = dh;
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG.replace('-card', '-dialog'), ApplianceRoomClimateDialog);

  /* ---- éditeur visuel ---- */
  class ApplianceRoomClimateCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const prior=this._c.variant; this._c = e.detail.value; if (prior!==this._c.variant||prior==="sonoff_tp_wgzba") this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const tmp = window.applianceTemp(this._hass, this._c), u = tmp.unit;
      const ent = (name, domain, dc) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(dc ? { device_class: dc } : {}) } } });
      const num = (name, min, max, step, unit, def) => ({ name, ...(def != null ? { default: def } : {}), selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const tr = (name, minC, maxC, def) => { const g = tmp.range(minC, maxC); return num(name, g.min, g.max, 0.5, u, def); };
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const sel = (name, opts) => ({ name, selector: { select: { mode: 'dropdown', options: opts.map(([value, k]) => ({ value, label: ROOM_NATIVE.get(value)?.label || (T[this._lang()] || T.en)[k] || T.en[k] || ECOBEE_LABELS[value] || value })) } } });
      this._form.hass = this._hass;
      const d = { ...this._c };
      if (!d.variant && typeof d.style === 'string' && STYLES.includes(d.style)) { d.variant = d.style; delete d.style; }
      if (!d.variant && (ROOM_NATIVE.has(d.model)||Object.hasOwn(ECOBEE_LABELS,d.model))) d.variant=d.model;
      this._form.data = d;
      const color = (name) => ({ name, selector: { color_rgb: {} } });
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { type: 'grid', name: '', schema: [sel('variant', STYLES.map((v) => [v, `st_${v}`])), { name: 'icon', selector: { icon: {} } }] },
        ...(['ecobee_enhanced','ecobee3_lite','ecobee_essential'].includes(String(d.variant || d.style || d.model || '')) ? [{name:'view',selector:{select:{mode:'dropdown',options:[{value:'front',label:'Vue de face / Front view'},{value:'angled',label:'Vue en perspective / Angled view'}]}}}] : []),
        { name: 'name', selector: { text: {} } },
        { name: 'outdoor_mode', selector: { boolean: {} }, default: false },
        ent('entity_temperature', 'sensor', 'temperature'), ent('entity_humidity', 'sensor', 'humidity'),
        ent('entity_outdoor_temperature', 'sensor', 'temperature'), ent('entity_outdoor_humidity', 'sensor', 'humidity'),
        ent('entity_window', 'binary_sensor'), ent('entity_battery', ['sensor', 'binary_sensor']), ent('entity_climate', 'climate'), ent('entity_valve_position', ['sensor', 'number', 'input_number']),
        // Shelly BLU H&T : couleur du boîtier et style de l'écran e-ink
        ...(String((this._c && (this._c.variant || this._c.style)) || '') === 'shelly' ? [{ type: 'grid', name: '', schema: [sel('shelly_case', [['white', 'shelly_white'], ['black', 'shelly_black']]), sel('shelly_display', [['normal', 'shelly_normal'], ['inverted', 'shelly_inverted']])] }] : []),
        // Vaillant sensoCOMFORT : température de départ, état du circuit (myVAILLANT), consigne lue dans un capteur à défaut de thermostat
        ...(['variant', 'style', 'model'].some((k) => (this._c || {})[k] === 'vaillant_sensocomfort') ? [ent('entity_flow_temp', 'sensor'), ent('entity_status'), ent('entity_target', ['sensor', 'number', 'input_number'])] : []),
        // afficheurs : défilement des valeurs (température, consigne, humidité, pression, CO₂)
        ...(/^display_/.test(String((this._c && (this._c.variant || this._c.style)) || '')) ? [ent('entity_pressure', 'sensor'), ent('entity_co2', 'sensor'), num('rotate_seconds', 0, 60, 1, 's', 0), bool('rotate_title')] : []),
        // commandes du thermostat : désactivées par défaut, proposées seulement avec un thermostat lié
        ...(this._c && this._c.entity_climate ? [{ type: 'grid', name: '', schema: ['show_hvac_action', 'show_hvac_modes', 'show_fan_modes', 'show_preset_modes'].map((name) => ({ name, selector: { boolean: {} }, default: false })) }] : []),
        { type: 'grid', name: '', schema: [tr('comfort_temp_min', 5, 30, Math.round(tmp.c(19))), tr('comfort_temp_max', 10, 40, Math.round(tmp.c(25))),
          num('humidity_min', 0, 100, 1, '%', 35), num('humidity_max', 0, 100, 1, '%', 65)] },
        { type: 'grid', name: '', schema: [tr('alert_temp_min', -20, 30), tr('alert_temp_max', 10, 50), num('alert_humidity_min', 0, 100, 1, '%'), num('alert_humidity_max', 0, 100, 1, '%')] },
        { type: 'grid', name: '', schema: [num('mold_humidity', 40, 100, 1, '%', 70), num('window_drop', 0, 10, 0.1, u), num('battery_low', 0, 100, 1, '%', 20)] },
        { type: 'grid', name: '', schema: [{ name: 'history_popup_background', selector: { color_rgb: {} } }, num('history_popup_opacity', 0, 100, 1, '%', 95)] },
        { type: 'grid', name: '', schema: [sel('history_days', [['1', 'h24'], ['7', 'd7'], ['30', 'd30']]), sel('history_mode', [['both', 'both'], ['temperature', 'temperature'], ['humidity', 'humidity']])] },
        { type: 'grid', name: '', schema: [sel('tap_action', [['history', 'tap_history'], ['more-info', 'tap_more_info'], ['navigate', 'tap_navigate'], ['none', 'tap_none']]),
          ...(this._c && this._c.tap_action === 'navigate' ? [{ name: 'navigation_path', selector: { text: {} } }] : [])] },
        ...((this._c && (this._c.variant || this._c.style)) === 'lcd' ? [sel('lcd_color', [['auto', 'lcd_auto'], ['green', 'lcd_green'], ['blue', 'lcd_blue'], ['amber', 'lcd_amber']])] : []),
        { type: 'grid', name: '', schema: [color('color_comfort'), color('color_cool'), color('color_warm'), color('color_humidity'), color('color_dry'), color('color_alert')] },
        window.applianceTempField,
        window.applianceLanguageField(T),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'labels', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_humidity'), bool('show_outdoor'), bool('show_dew_point'), bool('show_valve'), bool('show_advice'), bool('show_graph'), bool('show_trend'), bool('animations'), { name: 'transparent', selector: { boolean: {} } }] },
      ];
      if (['qingping','govee','meter','thermopro'].includes(roomProfile(d)?.kind)) this._form.schema = [
        {name:'device', selector:{device:{multiple:false}}}, sel('variant', STYLES.map(v=>[v,`st_${v}`])), {name:'name',selector:{text:{}}},
        ent('entity_temperature','sensor','temperature'),ent('entity_humidity','sensor','humidity'),ent('entity_battery','sensor','battery'),
        num('battery_low',1,100,1,'%',20), window.applianceTempField,window.applianceLanguageField(T),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {type:'grid',name:'',schema:[bool('show_humidity'),bool('show_battery'),bool('animations'),{name:'transparent',selector:{boolean:{}}}]}
      ];
      const named=roomProfile(d)?.kind==='shelly';
      if(waveHT(d)){
        this._form.data={...d,variant:'shelly_wave_ht'};
        this._form.schema=[{name:'device',selector:{device:{multiple:false}}},sel('variant',STYLES.map(v=>[v,'st_'+v])),{name:'name',selector:{text:{}}},ent('entity_temperature','sensor','temperature'),ent('entity_humidity','sensor','humidity'),ent('entity_battery','sensor','battery'),window.applianceTempField,bool('compact'),bool('show_status'),bool('show_humidity'),bool('animations'),window.applianceLanguageField(T)].filter(Boolean);
      }else if(named){
        const trn={...T.en,...T[this._lang()]};
        this._form.data={...d,variant:d.variant||d.style||d.model,view:d.view==='side'?'side':'front'};
        this._form.schema=[
          {name:'device',selector:{device:{multiple:false}}},sel('variant',STYLES.map(v=>[v,'st_'+v])),{name:'name',selector:{text:{}}},
          {name:'view',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:trn['v_'+value]}))}}},
          ent('entity_temperature','sensor','temperature'),ent('entity_humidity','sensor','humidity'),ent('entity_battery','sensor','battery'),
          window.applianceTempField,bool('compact'),bool('show_status'),bool('show_humidity'),bool('animations'),window.applianceLanguageField(T)].filter(Boolean);
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      // outdoor_mode : les réglages d'une pièce ne servent pas, l'éditeur les masque (la configuration les garde)
      if (this._c && this._c.outdoor_mode === true) {
        const hide = new Set([...ROOM_ONLY, 'show_hvac_action', 'show_hvac_modes', 'show_fan_modes', 'show_preset_modes', 'comfort_temp_min', 'comfort_temp_max', 'humidity_min', 'humidity_max', 'mold_humidity', 'window_drop', 'color_humidity', 'color_dry', 'show_outdoor', 'show_valve', 'show_advice']);
        const keep = (l) => l.filter((f) => !hide.has(f.name)).map((f) => (f.schema ? { ...f, schema: keep(f.schema) } : f)).filter((f) => !f.schema || f.schema.length);
        this._form.schema = keep(this._form.schema);
      }
      const ink=roomProfile(d)?.kind==='ink'?roomProfile(d).p:null;
      if(ink) this._form.schema=[
        {name:'device',selector:{device:{multiple:false}}}, sel('variant',STYLES.map(v=>[v,`st_${v}`])),
        {name:'name',selector:{text:{}}}, ...ink.keys.map(k=>ent('entity_'+k,'sensor',k)),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        bool('animations'),{name:'transparent',selector:{boolean:{}}},window.applianceLanguageField(T)
      ];
      if(roomProfile(d)?.kind==='sonoff'){
        this._form.data={view:'front',...d,variant:'sonoff_tp_wgzba'};
        this._form.schema=[{name:'device',selector:{device:{multiple:false}}},sel('variant',STYLES.map(v=>[v,'st_'+v])),
          {name:'view',default:'front',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:(T[this._lang()]||T.en)['v_'+value]}))}}},
          ent('entity_climate','climate'),{name:'name',selector:{text:{}}},bool('animations'),window.applianceLanguageField(T)];
      }
      this._form.computeLabel = (s) => s.name==='view'?(T[this._lang()]||T.en).view:window.applianceEditorLabel(s.name,this._hass);
    }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceRoomClimateCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Température et humidité d\'une pièce, animées : confort, alertes, point de rosée, conseil d\'aération, fenêtre ouverte, batterie, historique 24 h / 7 j / 30 j.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
