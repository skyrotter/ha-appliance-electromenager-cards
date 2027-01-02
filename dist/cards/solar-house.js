/* Carte « Maison solaire » — custom:appliance-solar-house-card
 * Schéma animé d'une installation photovoltaïque : panneaux sur la toiture, tableau électrique (onduleur) dans la maison, batterie de
 * stockage, réseau électrique (poteaux), et en option borne de recharge, chauffe-eau (routeur solaire) et pompe à chaleur (unité extérieure).
 * Des points lumineux circulent le long des câbles dans le sens réel de l'énergie, plus vite quand la puissance est forte :
 *   panneaux → maison, maison → batterie (charge) ou batterie → maison (décharge), maison → réseau (injection) ou réseau → maison
 *   (soutirage), maison → borne, maison → chauffe-eau. Chaque élément affiche sa puissance en temps réel (légendes dynamiques).
 * Entités (toutes facultatives sauf la production) : production solaire (W ou kW), consommation de la maison (sinon calculée),
 * puissance de la batterie (+ = charge) et niveau (%), réseau (+ = soutirage, − = injection, ou deux capteurs séparés), borne, ballon.
 * Mise à jour automatique à chaque changement d'état des entités (pas d'interrogation périodique).
 */
(() => {
  const TAG = 'appliance-solar-house-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"f_battery_count":"Number of batteries (1-3)","f_entity_battery_2_power":"Battery 2: power","f_entity_battery_2_soc":"Battery 2: charge level (%)","f_entity_battery_3_power":"Battery 3: power","f_entity_battery_3_soc":"Battery 3: charge level (%)","car":"Car","f_entity_car_soc":"Car battery level (%)","name":"Solar house","production":"Production","consumption":"Consumption","selfuse":"Solar share","from_solar":"from solar","battery":"Battery","grid":"Grid","import":"Grid import","export":"Export","ev":"EV charger","water_heater":"Water heater","heat_pump":"Heat pump","autonomous":"Self-powered","injecting":"Exporting","drawing":"Drawing from grid","idle":"Idle","charging":"Charging","discharging":"Discharging","f_entity_solar":"Solar production (W)","f_entity_home":"House consumption (W, else computed)","f_entity_battery_power":"Battery power (W, + = charging)","f_entity_battery_charge":"Battery charge power (W, separate sensor)","f_entity_battery_discharge":"Battery discharge power (W, separate sensor)","f_entity_battery_2_charge":"Battery 2: charge power","f_entity_battery_2_discharge":"Battery 2: discharge power","f_entity_battery_3_charge":"Battery 3: charge power","f_entity_battery_3_discharge":"Battery 3: discharge power","f_entity_battery_soc":"Battery level (%)","f_entity_grid":"Grid power (W, + = import, − = export)","f_entity_grid_import":"Grid import (W, if separate)","f_entity_grid_export":"Grid export (W, if separate)","f_entity_ev":"EV charger (W)","f_entity_water_heater":"Water heater (W)","f_entity_heat_pump":"Heat pump (W)","backup":"Backup","offgrid":"Off-grid","batttime":"Battery time","empty_in":"Empty in","full_in":"Full in","floor":"Floor","f_battery_capacity":"Battery capacity (kWh, all batteries)","f_battery_min_soc":"Discharge floor (%)","f_entity_backup":"Backup / EPS output (W)","f_entity_offgrid":"Off-grid status (binary sensor)","f_battery_invert":"Invert the battery sign","f_grid_invert":"Invert the grid sign","f_show_negative":"Show negative values with their sign","f_max_power":"Animation full speed at (W)","f_show_tiles":"Show tiles","f_show_status":"Show status","inverter_pv_power":"Solar inputs (PV power)","f_entity_inverter_pv_power":"Solar inputs (PV power)","inverter_fault":"Error","inverter_off":"Off","inverter_producing":"Producing","inverter_throttled":"Throttled","inverter_shutting_down":"Shutting down","inverter_starting":"Starting","f_model":"Model","f_entity_inverter_ac_power":"Power (AC, W)","f_entity_inverter_status":"Status sensor","inverter_ac_power":"Power (AC)","inverter_bootloading":"Bootloading","inverter_startup":"Startup","inverter_sleeping":"Sleeping","inverter_error":"Error","inverter_idle":"Idle","inverter_ready":"Ready","inverter_running":"Running","inverter_standby":"Standby","inverter_unknown":"Unknown","inverter_unavailable":"Unavailable","inverter_reported_status":"Reported status","inverter_ac_l1":"Power (AC) L1","inverter_ac_l2":"Power (AC) L2","inverter_ac_l3":"Power (AC) L3","inverter_pv1_power":"Solar inputs (PV power) 1","inverter_pv2_power":"Solar inputs (PV power) 2","f_entity_inverter_ac_l1":"Power (AC) L1","f_entity_inverter_ac_l2":"Power (AC) L2","f_entity_inverter_ac_l3":"Power (AC) L3","f_entity_inverter_pv1_power":"Solar inputs (PV power) 1","f_entity_inverter_pv2_power":"Solar inputs (PV power) 2"},"cs":{"f_battery_count":"Počet baterií (1-3)","f_entity_battery_2_power":"Baterie 2: výkon","f_entity_battery_2_soc":"Baterie 2: úroveň nabití (%)","f_entity_battery_3_power":"Baterie 3: výkon","f_entity_battery_3_soc":"Baterie 3: úroveň nabití (%)","car":"Auto","f_entity_car_soc":"Stav baterie auta (%)","name":"Solární dům","production":"Výroba","consumption":"Spotřeba","selfuse":"Podíl ze slunce","from_solar":"ze slunce","battery":"Baterie","grid":"Síť","import":"Odběr ze sítě","export":"Přetok","ev":"Nabíječka EV","water_heater":"Ohřívač vody","heat_pump":"Tepelné čerpadlo","autonomous":"Vlastní spotřeba","injecting":"Přetok do sítě","drawing":"Odběr ze sítě","idle":"Klid","charging":"Nabíjení","discharging":"Vybíjení","f_entity_solar":"Solární výroba (W)","f_entity_home":"Spotřeba domu (W, jinak vypočtená)","f_entity_battery_power":"Výkon baterie (W, + = nabíjení)","f_entity_battery_charge":"Nabíjecí výkon baterie (W, samostatný senzor)","f_entity_battery_discharge":"Vybíjecí výkon baterie (W, samostatný senzor)","f_entity_battery_2_charge":"Baterie 2: nabíjecí výkon","f_entity_battery_2_discharge":"Baterie 2: vybíjecí výkon","f_entity_battery_3_charge":"Baterie 3: nabíjecí výkon","f_entity_battery_3_discharge":"Baterie 3: vybíjecí výkon","f_entity_battery_soc":"Stav baterie (%)","f_entity_grid":"Výkon sítě (W, + = odběr, − = přetok)","f_entity_grid_import":"Odběr ze sítě (W, pokud zvlášť)","f_entity_grid_export":"Přetok do sítě (W, pokud zvlášť)","f_entity_ev":"Nabíječka EV (W)","f_entity_water_heater":"Ohřívač vody (W)","f_entity_heat_pump":"Tepelné čerpadlo (W)","backup":"Záloha","offgrid":"Ostrovní provoz","batttime":"Výdrž baterie","empty_in":"Prázdná za","full_in":"Plná za","floor":"Minimum","f_battery_capacity":"Kapacita baterie (kWh, všechny baterie)","f_battery_min_soc":"Minimální úroveň vybití (%)","f_entity_backup":"Záložní výstup / EPS (W)","f_entity_offgrid":"Stav ostrovního provozu (binární senzor)","f_battery_invert":"Obrátit znaménko baterie","f_grid_invert":"Obrátit znaménko sítě","f_show_negative":"Zobrazit záporné hodnoty se znaménkem","f_max_power":"Plná rychlost animace při (W)","f_show_tiles":"Zobrazit dlaždice","f_show_status":"Zobrazit stav","inverter_pv_power":"Solární vstupy (výkon FV)","f_entity_inverter_pv_power":"Solární vstupy (výkon FV)","inverter_fault":"Chyba","inverter_off":"Vypnuto","inverter_producing":"Vyrábí","inverter_throttled":"Omezený výkon","inverter_shutting_down":"Vypínání","inverter_starting":"Spouštění","f_model":"Model","f_entity_inverter_ac_power":"Výkon (AC, W)","f_entity_inverter_status":"Senzor stavu","inverter_ac_power":"Výkon (AC)","inverter_bootloading":"Zavaděč","inverter_startup":"Spouštění","inverter_sleeping":"Spí","inverter_error":"Chyba","inverter_idle":"Nečinný","inverter_ready":"Připraveno","inverter_running":"Běží","inverter_standby":"Pohotovost","inverter_unknown":"Neznámé","inverter_unavailable":"Nedostupné","inverter_reported_status":"Hlášený stav","inverter_ac_l1":"Výkon (AC) L1","inverter_ac_l2":"Výkon (AC) L2","inverter_ac_l3":"Výkon (AC) L3","inverter_pv1_power":"Solární vstupy (výkon FV) 1","inverter_pv2_power":"Solární vstupy (výkon FV) 2","f_entity_inverter_ac_l1":"Výkon (AC) L1","f_entity_inverter_ac_l2":"Výkon (AC) L2","f_entity_inverter_ac_l3":"Výkon (AC) L3","f_entity_inverter_pv1_power":"Solární vstupy (výkon FV) 1","f_entity_inverter_pv2_power":"Solární vstupy (výkon FV) 2"},"da":{"f_battery_count":"Antal batterier (1-3)","f_entity_battery_2_power":"Batteri 2: effekt","f_entity_battery_2_soc":"Batteri 2: ladeniveau (%)","f_entity_battery_3_power":"Batteri 3: effekt","f_entity_battery_3_soc":"Batteri 3: ladeniveau (%)","car":"Bil","f_entity_car_soc":"Bilens batteriniveau (%)","name":"Solhus","production":"Produktion","consumption":"Forbrug","selfuse":"Solandel","from_solar":"fra sol","battery":"Batteri","grid":"Net","import":"Køb fra nettet","export":"Eksport","ev":"Ladestander","water_heater":"Varmtvandsbeholder","heat_pump":"Varmepumpe","autonomous":"Selvforsynende","injecting":"Eksporterer","drawing":"Køber fra nettet","idle":"Hvile","charging":"Lader","discharging":"Aflader","f_entity_solar":"Solproduktion (W)","f_entity_home":"Husets forbrug (W, ellers beregnet)","f_entity_battery_power":"Batterieffekt (W, + = opladning)","f_entity_battery_charge":"Batteriets opladningseffekt (W, separat sensor)","f_entity_battery_discharge":"Batteriets afladningseffekt (W, separat sensor)","f_entity_battery_2_charge":"Batteri 2: opladningseffekt","f_entity_battery_2_discharge":"Batteri 2: afladningseffekt","f_entity_battery_3_charge":"Batteri 3: opladningseffekt","f_entity_battery_3_discharge":"Batteri 3: afladningseffekt","f_entity_battery_soc":"Batteriniveau (%)","f_entity_grid":"Neteffekt (W, + = køb, − = eksport)","f_entity_grid_import":"Køb fra nettet (W, hvis separat)","f_entity_grid_export":"Eksport til nettet (W, hvis separat)","f_entity_ev":"Ladestander (W)","f_entity_water_heater":"Varmtvandsbeholder (W)","f_entity_heat_pump":"Varmepumpe (W)","backup":"Nødstrøm","offgrid":"Off-grid","batttime":"Batteritid","empty_in":"Tomt om","full_in":"Fuldt om","floor":"Bund","f_battery_capacity":"Batterikapacitet (kWh, alle batterier)","f_battery_min_soc":"Afladningsgrænse (%)","f_entity_backup":"Nødstrøms- / EPS-udgang (W)","f_entity_offgrid":"Off-grid-status (binær sensor)","f_battery_invert":"Vend batteriets fortegn","f_grid_invert":"Vend nettets fortegn","f_show_negative":"Vis negative værdier med fortegn","f_max_power":"Fuld animationshastighed ved (W)","f_show_tiles":"Vis felter","f_show_status":"Vis status","inverter_pv_power":"Solindgange (PV-effekt)","f_entity_inverter_pv_power":"Solindgange (PV-effekt)","inverter_fault":"Fejl","inverter_off":"Slukket","inverter_producing":"Producerer","inverter_throttled":"Begrænset","inverter_shutting_down":"Lukker ned","inverter_starting":"Starter","f_model":"Model","f_entity_inverter_ac_power":"Effekt (AC, W)","f_entity_inverter_status":"Statussensor","inverter_ac_power":"Effekt (AC)","inverter_bootloading":"Bootloader","inverter_startup":"Opstart","inverter_sleeping":"Sover","inverter_error":"Fejl","inverter_idle":"Inaktiv","inverter_ready":"Klar","inverter_running":"Kører","inverter_standby":"Standby","inverter_unknown":"Ukendt","inverter_unavailable":"Utilgængelig","inverter_reported_status":"Rapporteret status","inverter_ac_l1":"Effekt (AC) L1","inverter_ac_l2":"Effekt (AC) L2","inverter_ac_l3":"Effekt (AC) L3","inverter_pv1_power":"Solindgange (PV-effekt) 1","inverter_pv2_power":"Solindgange (PV-effekt) 2","f_entity_inverter_ac_l1":"Effekt (AC) L1","f_entity_inverter_ac_l2":"Effekt (AC) L2","f_entity_inverter_ac_l3":"Effekt (AC) L3","f_entity_inverter_pv1_power":"Solindgange (PV-effekt) 1","f_entity_inverter_pv2_power":"Solindgange (PV-effekt) 2"},"de":{"f_battery_count":"Anzahl Batterien (1-3)","f_entity_battery_2_power":"Batterie 2: Leistung","f_entity_battery_2_soc":"Batterie 2: Ladestand (%)","f_entity_battery_3_power":"Batterie 3: Leistung","f_entity_battery_3_soc":"Batterie 3: Ladestand (%)","car":"Auto","f_entity_car_soc":"Batteriestand des Autos (%)","name":"Solarhaus","production":"Erzeugung","consumption":"Verbrauch","selfuse":"Solaranteil","from_solar":"aus Solar","battery":"Batterie","grid":"Netz","import":"Netzbezug","export":"Einspeisung","ev":"Wallbox","water_heater":"Warmwasserspeicher","heat_pump":"Wärmepumpe","autonomous":"Eigenversorgung","injecting":"Einspeisung","drawing":"Netzbezug","idle":"Ruhe","charging":"Laden","discharging":"Entladen","f_entity_solar":"Solarerzeugung (W)","f_entity_home":"Hausverbrauch (W, sonst berechnet)","f_entity_battery_power":"Batterieleistung (W, + = Laden)","f_entity_battery_charge":"Ladeleistung des Akkus (W, eigener Sensor)","f_entity_battery_discharge":"Entladeleistung des Akkus (W, eigener Sensor)","f_entity_battery_2_charge":"Akku 2: Ladeleistung","f_entity_battery_2_discharge":"Akku 2: Entladeleistung","f_entity_battery_3_charge":"Akku 3: Ladeleistung","f_entity_battery_3_discharge":"Akku 3: Entladeleistung","f_entity_battery_soc":"Batteriestand (%)","f_entity_grid":"Netzleistung (W, + = Bezug, − = Einspeisung)","f_entity_grid_import":"Netzbezug (W, falls getrennt)","f_entity_grid_export":"Einspeisung (W, falls getrennt)","f_entity_ev":"Wallbox (W)","f_entity_water_heater":"Warmwasserspeicher (W)","f_entity_heat_pump":"Wärmepumpe (W)","backup":"Notstrom","offgrid":"Inselbetrieb","batttime":"Batteriezeit","empty_in":"Leer in","full_in":"Voll in","floor":"Untergrenze","f_battery_capacity":"Batteriekapazität (kWh, alle Batterien)","f_battery_min_soc":"Mindestentladung (%)","f_entity_backup":"Notstrom- / EPS-Ausgang (W)","f_entity_offgrid":"Inselbetrieb-Status (Binärsensor)","f_battery_invert":"Vorzeichen der Batterie umkehren","f_grid_invert":"Vorzeichen des Netzes umkehren","f_show_negative":"Negative Werte mit Vorzeichen anzeigen","f_max_power":"Volle Animationsgeschwindigkeit bei (W)","f_show_tiles":"Kacheln anzeigen","f_show_status":"Status anzeigen","inverter_pv_power":"Solareingänge (PV-Leistung)","f_entity_inverter_pv_power":"Solareingänge (PV-Leistung)","inverter_fault":"Fehler","inverter_off":"Aus","inverter_producing":"Erzeugt","inverter_throttled":"Abgeregelt","inverter_shutting_down":"Wird heruntergefahren","inverter_starting":"Startet","f_model":"Modell","f_entity_inverter_ac_power":"Leistung (AC, W)","f_entity_inverter_status":"Statussensor","inverter_ac_power":"Leistung (AC)","inverter_bootloading":"Bootloader","inverter_startup":"Startvorgang","inverter_sleeping":"Schlafmodus","inverter_error":"Fehler","inverter_idle":"Inaktiv","inverter_ready":"Bereit","inverter_running":"Läuft","inverter_standby":"Standby","inverter_unknown":"Unbekannt","inverter_unavailable":"Nicht verfügbar","inverter_reported_status":"Gemeldeter Status","inverter_ac_l1":"Leistung (AC) L1","inverter_ac_l2":"Leistung (AC) L2","inverter_ac_l3":"Leistung (AC) L3","inverter_pv1_power":"Solareingänge (PV-Leistung) 1","inverter_pv2_power":"Solareingänge (PV-Leistung) 2","f_entity_inverter_ac_l1":"Leistung (AC) L1","f_entity_inverter_ac_l2":"Leistung (AC) L2","f_entity_inverter_ac_l3":"Leistung (AC) L3","f_entity_inverter_pv1_power":"Solareingänge (PV-Leistung) 1","f_entity_inverter_pv2_power":"Solareingänge (PV-Leistung) 2"},"es":{"f_battery_count":"Número de baterías (1-3)","f_entity_battery_2_power":"Batería 2: potencia","f_entity_battery_2_soc":"Batería 2: nivel de carga (%)","f_entity_battery_3_power":"Batería 3: potencia","f_entity_battery_3_soc":"Batería 3: nivel de carga (%)","car":"Coche","f_entity_car_soc":"Nivel de la batería del coche (%)","name":"Casa solar","production":"Producción","consumption":"Consumo","selfuse":"Cuota solar","from_solar":"de solar","battery":"Batería","grid":"Red","import":"Consumo de red","export":"Inyección","ev":"Cargador VE","water_heater":"Termo","heat_pump":"Bomba de calor","autonomous":"Autoconsumo","injecting":"Inyectando","drawing":"Consumiendo de la red","idle":"Reposo","charging":"Cargando","discharging":"Descargando","f_entity_solar":"Producción solar (W)","f_entity_home":"Consumo de la casa (W, si no se calcula)","f_entity_battery_power":"Potencia de la batería (W, + = carga)","f_entity_battery_charge":"Potencia de carga de la batería (W, sensor aparte)","f_entity_battery_discharge":"Potencia de descarga de la batería (W, sensor aparte)","f_entity_battery_2_charge":"Batería 2: potencia de carga","f_entity_battery_2_discharge":"Batería 2: potencia de descarga","f_entity_battery_3_charge":"Batería 3: potencia de carga","f_entity_battery_3_discharge":"Batería 3: potencia de descarga","f_entity_battery_soc":"Nivel de la batería (%)","f_entity_grid":"Potencia de red (W, + = consumo, − = inyección)","f_entity_grid_import":"Consumo de red (W, si separado)","f_entity_grid_export":"Inyección a red (W, si separada)","f_entity_ev":"Cargador VE (W)","f_entity_water_heater":"Termo (W)","f_entity_heat_pump":"Bomba de calor (W)","backup":"Respaldo","offgrid":"Sin red","batttime":"Tiempo de batería","empty_in":"Vacía en","full_in":"Llena en","floor":"Mínimo","f_battery_capacity":"Capacidad de la batería (kWh, todas)","f_battery_min_soc":"Descarga mínima (%)","f_entity_backup":"Salida de respaldo / EPS (W)","f_entity_offgrid":"Estado sin red (sensor binario)","f_battery_invert":"Invertir el signo de la batería","f_grid_invert":"Invertir el signo de la red","f_show_negative":"Mostrar los valores negativos con su signo","f_max_power":"Animación a velocidad máxima con (W)","f_show_tiles":"Mostrar mosaicos","f_show_status":"Mostrar estado","inverter_pv_power":"Entradas solares (potencia FV)","f_entity_inverter_pv_power":"Entradas solares (potencia FV)","inverter_fault":"Error","inverter_off":"Apagado","inverter_producing":"Produciendo","inverter_throttled":"Limitada","inverter_shutting_down":"Apagando","inverter_starting":"Iniciando","f_model":"Modelo","f_entity_inverter_ac_power":"Potencia (AC, W)","f_entity_inverter_status":"Sensor de estado","inverter_ac_power":"Potencia (AC)","inverter_bootloading":"Cargador de arranque","inverter_startup":"Inicio","inverter_sleeping":"En reposo","inverter_error":"Error","inverter_idle":"Inactivo","inverter_ready":"Listo","inverter_running":"En marcha","inverter_standby":"En espera","inverter_unknown":"Desconocido","inverter_unavailable":"No disponible","inverter_reported_status":"Estado informado","inverter_ac_l1":"Potencia (AC) L1","inverter_ac_l2":"Potencia (AC) L2","inverter_ac_l3":"Potencia (AC) L3","inverter_pv1_power":"Entradas solares (potencia FV) 1","inverter_pv2_power":"Entradas solares (potencia FV) 2","f_entity_inverter_ac_l1":"Potencia (AC) L1","f_entity_inverter_ac_l2":"Potencia (AC) L2","f_entity_inverter_ac_l3":"Potencia (AC) L3","f_entity_inverter_pv1_power":"Entradas solares (potencia FV) 1","f_entity_inverter_pv2_power":"Entradas solares (potencia FV) 2"},"fr":{"f_battery_count":"Nombre de batteries (1 à 3)","f_entity_battery_2_power":"Batterie 2 : puissance","f_entity_battery_2_soc":"Batterie 2 : niveau de charge (%)","f_entity_battery_3_power":"Batterie 3 : puissance","f_entity_battery_3_soc":"Batterie 3 : niveau de charge (%)","car":"Voiture","f_entity_car_soc":"Niveau de la batterie de la voiture (%)","name":"Maison solaire","production":"Production","consumption":"Consommation","selfuse":"Part solaire","from_solar":"du solaire","battery":"Batterie","grid":"Réseau","import":"Soutirage","export":"Injection","ev":"Borne de recharge","water_heater":"Chauffe-eau","heat_pump":"Pompe à chaleur","autonomous":"Autoconsommation","injecting":"Injection","drawing":"Soutirage réseau","idle":"Repos","charging":"Charge","discharging":"Décharge","f_entity_solar":"Production solaire (W)","f_entity_home":"Consommation de la maison (W, sinon calculée)","f_entity_battery_power":"Puissance de la batterie (W, + = charge)","f_entity_battery_charge":"Puissance de charge de la batterie (W, capteur séparé)","f_entity_battery_discharge":"Puissance de décharge de la batterie (W, capteur séparé)","f_entity_battery_2_charge":"Batterie 2 : puissance de charge","f_entity_battery_2_discharge":"Batterie 2 : puissance de décharge","f_entity_battery_3_charge":"Batterie 3 : puissance de charge","f_entity_battery_3_discharge":"Batterie 3 : puissance de décharge","f_entity_battery_soc":"Niveau de la batterie (%)","f_entity_grid":"Puissance réseau (W, + = soutirage, − = injection)","f_entity_grid_import":"Soutirage réseau (W, si séparé)","f_entity_grid_export":"Injection réseau (W, si séparée)","f_entity_ev":"Borne de recharge (W)","f_entity_water_heater":"Chauffe-eau (W)","f_entity_heat_pump":"Pompe à chaleur (W)","backup":"Secours","offgrid":"Hors réseau","batttime":"Autonomie batterie","empty_in":"Vide dans","full_in":"Pleine dans","floor":"Seuil bas","f_battery_capacity":"Capacité de la batterie (kWh, toutes les batteries)","f_battery_min_soc":"Décharge minimale à ne pas franchir (%)","f_entity_backup":"Sortie secours / EPS (W)","f_entity_offgrid":"État hors réseau (capteur binaire)","f_battery_invert":"Inverser le signe de la batterie","f_grid_invert":"Inverser le signe du réseau","f_show_negative":"Afficher les valeurs négatives avec leur signe","f_max_power":"Animation à pleine vitesse à (W)","f_show_tiles":"Afficher les tuiles","f_show_status":"Afficher l'état","inverter_pv_power":"Entrées solaires (puissance PV)","f_entity_inverter_pv_power":"Entrées solaires (puissance PV)","inverter_fault":"Erreur","inverter_off":"Éteint","inverter_producing":"Production","inverter_throttled":"Limitée","inverter_shutting_down":"Arrêt en cours","inverter_starting":"Démarrage","f_model":"Modèle","f_entity_inverter_ac_power":"Puissance (AC, W)","f_entity_inverter_status":"Capteur d'état","inverter_ac_power":"Puissance (AC)","inverter_bootloading":"Chargeur d’amorçage","inverter_startup":"Démarrage","inverter_sleeping":"En veille","inverter_error":"Erreur","inverter_idle":"Inactif","inverter_ready":"Prêt","inverter_running":"En cours","inverter_standby":"Veille","inverter_unknown":"Inconnu","inverter_unavailable":"Indisponible","inverter_reported_status":"État rapporté","inverter_ac_l1":"Puissance (AC) L1","inverter_ac_l2":"Puissance (AC) L2","inverter_ac_l3":"Puissance (AC) L3","inverter_pv1_power":"Entrées solaires (puissance PV) 1","inverter_pv2_power":"Entrées solaires (puissance PV) 2","f_entity_inverter_ac_l1":"Puissance (AC) L1","f_entity_inverter_ac_l2":"Puissance (AC) L2","f_entity_inverter_ac_l3":"Puissance (AC) L3","f_entity_inverter_pv1_power":"Entrées solaires (puissance PV) 1","f_entity_inverter_pv2_power":"Entrées solaires (puissance PV) 2"},"hu":{"f_battery_count":"Akkumulátorok száma (1-3)","f_entity_battery_2_power":"2. akkumulátor: teljesítmény","f_entity_battery_2_soc":"2. akkumulátor: töltöttség (%)","f_entity_battery_3_power":"3. akkumulátor: teljesítmény","f_entity_battery_3_soc":"3. akkumulátor: töltöttség (%)","car":"Autó","f_entity_car_soc":"Az autó akkumulátorszintje (%)","name":"Napelemes ház","production":"Termelés","consumption":"Fogyasztás","selfuse":"Napenergia aránya","from_solar":"napenergiából","battery":"Akkumulátor","grid":"Hálózat","import":"Hálózati vételezés","export":"Betáplálás","ev":"Töltőállomás","water_heater":"Vízmelegítő","heat_pump":"Hőszivattyú","autonomous":"Önellátó","injecting":"Betáplál","drawing":"Hálózatról vételez","idle":"Nyugalom","charging":"Töltés","discharging":"Kisütés","f_entity_solar":"Napelemes termelés (W)","f_entity_home":"Ház fogyasztása (W, különben számított)","f_entity_battery_power":"Akkumulátor teljesítmény (W, + = töltés)","f_entity_battery_charge":"Akkumulátor töltési teljesítménye (W, külön sensor)","f_entity_battery_discharge":"Akkumulátor kisütési teljesítménye (W, külön sensor)","f_entity_battery_2_charge":"2. akkumulátor: töltési teljesítmény","f_entity_battery_2_discharge":"2. akkumulátor: kisütési teljesítmény","f_entity_battery_3_charge":"3. akkumulátor: töltési teljesítmény","f_entity_battery_3_discharge":"3. akkumulátor: kisütési teljesítmény","f_entity_battery_soc":"Akkumulátor szint (%)","f_entity_grid":"Hálózati teljesítmény (W, + = vételezés, − = betáplálás)","f_entity_grid_import":"Hálózati vételezés (W, ha külön)","f_entity_grid_export":"Betáplálás (W, ha külön)","f_entity_ev":"Töltőállomás (W)","f_entity_water_heater":"Vízmelegítő (W)","f_entity_heat_pump":"Hőszivattyú (W)","backup":"Tartalék","offgrid":"Szigetüzem","batttime":"Akkumulátor ideje","empty_in":"Kiürül ennyi idő alatt","full_in":"Feltöltődik ennyi idő alatt","floor":"Alsó határ","f_battery_capacity":"Akkumulátor kapacitása (kWh, az összes akkumulátor)","f_battery_min_soc":"Kisütési alsó határ (%)","f_entity_backup":"Tartalék / EPS kimenet (W)","f_entity_offgrid":"Szigetüzem állapota (binary sensor)","f_battery_invert":"Akkumulátor előjelének megfordítása","f_grid_invert":"Hálózat előjelének megfordítása","f_show_negative":"Negatív értékek megjelenítése előjellel","f_max_power":"Teljes animációsebesség ennél (W)","f_show_tiles":"Csempék megjelenítése","f_show_status":"Állapot megjelenítése","inverter_pv_power":"Napelemes bemenetek (PV-teljesítmény)","f_entity_inverter_pv_power":"Napelemes bemenetek (PV-teljesítmény)","inverter_fault":"Hiba","inverter_off":"Ki","inverter_producing":"Termelés","inverter_throttled":"Korlátozott","inverter_shutting_down":"Leállítás","inverter_starting":"Indítás","f_model":"Típus","f_entity_inverter_ac_power":"Teljesítmény (AC, W)","f_entity_inverter_status":"Állapot szenzor","inverter_ac_power":"Teljesítmény (AC)","inverter_bootloading":"Rendszerbetöltő","inverter_startup":"Indítás","inverter_sleeping":"Alvó mód","inverter_error":"Hiba","inverter_idle":"Tétlen","inverter_ready":"Kész","inverter_running":"Fut","inverter_standby":"Készenlét","inverter_unknown":"Ismeretlen","inverter_unavailable":"Nem elérhető","inverter_reported_status":"Jelentett állapot","inverter_ac_l1":"Teljesítmény (AC) L1","inverter_ac_l2":"Teljesítmény (AC) L2","inverter_ac_l3":"Teljesítmény (AC) L3","inverter_pv1_power":"Napelemes bemenetek (PV-teljesítmény) 1","inverter_pv2_power":"Napelemes bemenetek (PV-teljesítmény) 2","f_entity_inverter_ac_l1":"Teljesítmény (AC) L1","f_entity_inverter_ac_l2":"Teljesítmény (AC) L2","f_entity_inverter_ac_l3":"Teljesítmény (AC) L3","f_entity_inverter_pv1_power":"Napelemes bemenetek (PV-teljesítmény) 1","f_entity_inverter_pv2_power":"Napelemes bemenetek (PV-teljesítmény) 2"},"it":{"f_battery_count":"Numero di batterie (1-3)","f_entity_battery_2_power":"Batteria 2: potenza","f_entity_battery_2_soc":"Batteria 2: livello di carica (%)","f_entity_battery_3_power":"Batteria 3: potenza","f_entity_battery_3_soc":"Batteria 3: livello di carica (%)","car":"Auto","f_entity_car_soc":"Livello batteria dell'auto (%)","name":"Casa solare","production":"Produzione","consumption":"Consumo","selfuse":"Quota solare","from_solar":"da solare","battery":"Batteria","grid":"Rete","import":"Prelievo","export":"Immissione","ev":"Wallbox","water_heater":"Scaldabagno","heat_pump":"Pompa di calore","autonomous":"Autoconsumo","injecting":"Immissione","drawing":"Prelievo dalla rete","idle":"Riposo","charging":"In carica","discharging":"In scarica","f_entity_solar":"Produzione solare (W)","f_entity_home":"Consumo della casa (W, altrimenti calcolato)","f_entity_battery_power":"Potenza batteria (W, + = carica)","f_entity_battery_charge":"Potenza di carica della batteria (W, sensore separato)","f_entity_battery_discharge":"Potenza di scarica della batteria (W, sensore separato)","f_entity_battery_2_charge":"Batteria 2: potenza di carica","f_entity_battery_2_discharge":"Batteria 2: potenza di scarica","f_entity_battery_3_charge":"Batteria 3: potenza di carica","f_entity_battery_3_discharge":"Batteria 3: potenza di scarica","f_entity_battery_soc":"Livello batteria (%)","f_entity_grid":"Potenza di rete (W, + = prelievo, − = immissione)","f_entity_grid_import":"Prelievo di rete (W, se separato)","f_entity_grid_export":"Immissione in rete (W, se separata)","f_entity_ev":"Wallbox (W)","f_entity_water_heater":"Scaldabagno (W)","f_entity_heat_pump":"Pompa di calore (W)","backup":"Backup","offgrid":"Off-grid","batttime":"Autonomia batteria","empty_in":"Vuota tra","full_in":"Piena tra","floor":"Minimo","f_battery_capacity":"Capacità della batteria (kWh, tutte le batterie)","f_battery_min_soc":"Soglia minima di scarica (%)","f_entity_backup":"Uscita backup / EPS (W)","f_entity_offgrid":"Stato off-grid (binary sensor)","f_battery_invert":"Inverti il segno della batteria","f_grid_invert":"Inverti il segno della rete","f_show_negative":"Mostra i valori negativi con il segno","f_max_power":"Animazione a piena velocità a (W)","f_show_tiles":"Mostra riquadri","f_show_status":"Mostra stato","inverter_pv_power":"Ingressi solari (potenza FV)","f_entity_inverter_pv_power":"Ingressi solari (potenza FV)","inverter_fault":"Errore","inverter_off":"Spento","inverter_producing":"In produzione","inverter_throttled":"Limitata","inverter_shutting_down":"Spegnimento in corso","inverter_starting":"Avvio","f_model":"Modello","f_entity_inverter_ac_power":"Potenza (AC, W)","f_entity_inverter_status":"Sensore di stato","inverter_ac_power":"Potenza (AC)","inverter_bootloading":"Bootloader","inverter_startup":"Avvio","inverter_sleeping":"In sospensione","inverter_error":"Errore","inverter_idle":"Inattivo","inverter_ready":"Pronto","inverter_running":"In funzione","inverter_standby":"Stand-by","inverter_unknown":"Sconosciuto","inverter_unavailable":"Non disponibile","inverter_reported_status":"Stato riportato","inverter_ac_l1":"Potenza (AC) L1","inverter_ac_l2":"Potenza (AC) L2","inverter_ac_l3":"Potenza (AC) L3","inverter_pv1_power":"Ingressi solari (potenza FV) 1","inverter_pv2_power":"Ingressi solari (potenza FV) 2","f_entity_inverter_ac_l1":"Potenza (AC) L1","f_entity_inverter_ac_l2":"Potenza (AC) L2","f_entity_inverter_ac_l3":"Potenza (AC) L3","f_entity_inverter_pv1_power":"Ingressi solari (potenza FV) 1","f_entity_inverter_pv2_power":"Ingressi solari (potenza FV) 2"},"nb":{"f_battery_count":"Antall batterier (1-3)","f_entity_battery_2_power":"Batteri 2: effekt","f_entity_battery_2_soc":"Batteri 2: ladenivå (%)","f_entity_battery_3_power":"Batteri 3: effekt","f_entity_battery_3_soc":"Batteri 3: ladenivå (%)","car":"Bil","f_entity_car_soc":"Bilens batterinivå (%)","name":"Solhus","production":"Produksjon","consumption":"Forbruk","selfuse":"Solandel","from_solar":"fra sol","battery":"Batteri","grid":"Nett","import":"Kjøp fra nettet","export":"Eksport","ev":"Ladestasjon","water_heater":"Varmtvannsbereder","heat_pump":"Varmepumpe","autonomous":"Selvforsynt","injecting":"Eksporterer","drawing":"Kjøper fra nettet","idle":"Hvile","charging":"Lader","discharging":"Utlader","f_entity_solar":"Solproduksjon (W)","f_entity_home":"Husets forbruk (W, ellers beregnet)","f_entity_battery_power":"Batterieffekt (W, + = lading)","f_entity_battery_charge":"Ladeeffekt for batteri (W, egen sensor)","f_entity_battery_discharge":"Utladeeffekt for batteri (W, egen sensor)","f_entity_battery_2_charge":"Batteri 2: ladeeffekt","f_entity_battery_2_discharge":"Batteri 2: utladeeffekt","f_entity_battery_3_charge":"Batteri 3: ladeeffekt","f_entity_battery_3_discharge":"Batteri 3: utladeeffekt","f_entity_battery_soc":"Batterinivå (%)","f_entity_grid":"Netteffekt (W, + = kjøp, − = eksport)","f_entity_grid_import":"Kjøp fra nettet (W, hvis separat)","f_entity_grid_export":"Eksport til nettet (W, hvis separat)","f_entity_ev":"Ladestasjon (W)","f_entity_water_heater":"Varmtvannsbereder (W)","f_entity_heat_pump":"Varmepumpe (W)","backup":"Reserve","offgrid":"Uten nett","batttime":"Batteritid","empty_in":"Tomt om","full_in":"Fullt om","floor":"Nedre grense","f_battery_capacity":"Batterikapasitet (kWh, alle batterier)","f_battery_min_soc":"Nedre utladegrense (%)","f_entity_backup":"Reserve- / EPS-utgang (W)","f_entity_offgrid":"Status uten nett (binær sensor)","f_battery_invert":"Snu batteriets fortegn","f_grid_invert":"Snu nettets fortegn","f_show_negative":"Vis negative verdier med fortegn","f_max_power":"Full animasjonshastighet ved (W)","f_show_tiles":"Vis ruter","f_show_status":"Vis status","inverter_pv_power":"Solinnganger (PV-effekt)","f_entity_inverter_pv_power":"Solinnganger (PV-effekt)","inverter_fault":"Feil","inverter_off":"Av","inverter_producing":"Produserer","inverter_throttled":"Begrenset","inverter_shutting_down":"Avslutter","inverter_starting":"Starter","f_model":"Modell","f_entity_inverter_ac_power":"Effekt (AC, W)","f_entity_inverter_status":"Statussensor","inverter_ac_power":"Effekt (AC)","inverter_bootloading":"Oppstartslaster","inverter_startup":"Oppstart","inverter_sleeping":"Sover","inverter_error":"Feil","inverter_idle":"Inaktiv","inverter_ready":"Klar","inverter_running":"I gang","inverter_standby":"Hvilemodus","inverter_unknown":"Ukjent","inverter_unavailable":"Utilgjengelig","inverter_reported_status":"Rapportert status","inverter_ac_l1":"Effekt (AC) L1","inverter_ac_l2":"Effekt (AC) L2","inverter_ac_l3":"Effekt (AC) L3","inverter_pv1_power":"Solinnganger (PV-effekt) 1","inverter_pv2_power":"Solinnganger (PV-effekt) 2","f_entity_inverter_ac_l1":"Effekt (AC) L1","f_entity_inverter_ac_l2":"Effekt (AC) L2","f_entity_inverter_ac_l3":"Effekt (AC) L3","f_entity_inverter_pv1_power":"Solinnganger (PV-effekt) 1","f_entity_inverter_pv2_power":"Solinnganger (PV-effekt) 2"},"nl":{"f_battery_count":"Aantal accu's (1-3)","f_entity_battery_2_power":"Accu 2: vermogen","f_entity_battery_2_soc":"Accu 2: laadniveau (%)","f_entity_battery_3_power":"Accu 3: vermogen","f_entity_battery_3_soc":"Accu 3: laadniveau (%)","car":"Auto","f_entity_car_soc":"Batterijniveau van de auto (%)","name":"Zonnehuis","production":"Opwekking","consumption":"Verbruik","selfuse":"Aandeel zon","from_solar":"van zonne-energie","battery":"Batterij","grid":"Net","import":"Netafname","export":"Teruglevering","ev":"Laadpaal","water_heater":"Boiler","heat_pump":"Warmtepomp","autonomous":"Zelfvoorzienend","injecting":"Terugleveren","drawing":"Afname van het net","idle":"Rust","charging":"Laden","discharging":"Ontladen","f_entity_solar":"Zonne-opwekking (W)","f_entity_home":"Huisverbruik (W, anders berekend)","f_entity_battery_power":"Batterijvermogen (W, + = laden)","f_entity_battery_charge":"Laadvermogen accu (W, aparte sensor)","f_entity_battery_discharge":"Ontlaadvermogen accu (W, aparte sensor)","f_entity_battery_2_charge":"Accu 2: laadvermogen","f_entity_battery_2_discharge":"Accu 2: ontlaadvermogen","f_entity_battery_3_charge":"Accu 3: laadvermogen","f_entity_battery_3_discharge":"Accu 3: ontlaadvermogen","f_entity_battery_soc":"Batterijniveau (%)","f_entity_grid":"Netvermogen (W, + = afname, − = teruglevering)","f_entity_grid_import":"Netafname (W, indien apart)","f_entity_grid_export":"Teruglevering (W, indien apart)","f_entity_ev":"Laadpaal (W)","f_entity_water_heater":"Boiler (W)","f_entity_heat_pump":"Warmtepomp (W)","backup":"Back-up","offgrid":"Off-grid","batttime":"Accutijd","empty_in":"Leeg over","full_in":"Vol over","floor":"Ondergrens","f_battery_capacity":"Accucapaciteit (kWh, alle accu's)","f_battery_min_soc":"Ontlaadondergrens (%)","f_entity_backup":"Back-up- / EPS-uitgang (W)","f_entity_offgrid":"Off-gridstatus (binaire sensor)","f_battery_invert":"Teken van de batterij omkeren","f_grid_invert":"Teken van het net omkeren","f_show_negative":"Negatieve waarden met hun teken tonen","f_max_power":"Volle animatiesnelheid bij (W)","f_show_tiles":"Tegels tonen","f_show_status":"Status tonen","inverter_pv_power":"Zonne-ingangen (PV-vermogen)","f_entity_inverter_pv_power":"Zonne-ingangen (PV-vermogen)","inverter_fault":"Fout","inverter_off":"Uit","inverter_producing":"Produceert","inverter_throttled":"Begrensd","inverter_shutting_down":"Wordt uitgeschakeld","inverter_starting":"Starten","f_model":"Model","f_entity_inverter_ac_power":"Vermogen (AC, W)","f_entity_inverter_status":"Statussensor","inverter_ac_power":"Vermogen (AC)","inverter_bootloading":"Bootloader","inverter_startup":"Opstarten","inverter_sleeping":"Slaapt","inverter_error":"Fout","inverter_idle":"Inactief","inverter_ready":"Klaar voor gebruik","inverter_running":"Bezig","inverter_standby":"Stand-by","inverter_unknown":"Onbekend","inverter_unavailable":"Niet beschikbaar","inverter_reported_status":"Gemelde status","inverter_ac_l1":"Vermogen (AC) L1","inverter_ac_l2":"Vermogen (AC) L2","inverter_ac_l3":"Vermogen (AC) L3","inverter_pv1_power":"Zonne-ingangen (PV-vermogen) 1","inverter_pv2_power":"Zonne-ingangen (PV-vermogen) 2","f_entity_inverter_ac_l1":"Vermogen (AC) L1","f_entity_inverter_ac_l2":"Vermogen (AC) L2","f_entity_inverter_ac_l3":"Vermogen (AC) L3","f_entity_inverter_pv1_power":"Zonne-ingangen (PV-vermogen) 1","f_entity_inverter_pv2_power":"Zonne-ingangen (PV-vermogen) 2"},"pl":{"f_battery_count":"Liczba akumulatorów (1-3)","f_entity_battery_2_power":"Akumulator 2: moc","f_entity_battery_2_soc":"Akumulator 2: poziom naładowania (%)","f_entity_battery_3_power":"Akumulator 3: moc","f_entity_battery_3_soc":"Akumulator 3: poziom naładowania (%)","car":"Samochód","f_entity_car_soc":"Poziom baterii samochodu (%)","name":"Dom solarny","production":"Produkcja","consumption":"Zużycie","selfuse":"Udział słońca","from_solar":"ze słońca","battery":"Bateria","grid":"Sieć","import":"Pobór z sieci","export":"Oddawanie","ev":"Ładowarka EV","water_heater":"Podgrzewacz wody","heat_pump":"Pompa ciepła","autonomous":"Autokonsumpcja","injecting":"Oddawanie do sieci","drawing":"Pobór z sieci","idle":"Spoczynek","charging":"Ładowanie","discharging":"Rozładowanie","f_entity_solar":"Produkcja solarna (W)","f_entity_home":"Zużycie domu (W, inaczej obliczane)","f_entity_battery_power":"Moc baterii (W, + = ładowanie)","f_entity_battery_charge":"Moc ładowania baterii (W, osobny czujnik)","f_entity_battery_discharge":"Moc rozładowania baterii (W, osobny czujnik)","f_entity_battery_2_charge":"Bateria 2: moc ładowania","f_entity_battery_2_discharge":"Bateria 2: moc rozładowania","f_entity_battery_3_charge":"Bateria 3: moc ładowania","f_entity_battery_3_discharge":"Bateria 3: moc rozładowania","f_entity_battery_soc":"Poziom baterii (%)","f_entity_grid":"Moc sieci (W, + = pobór, − = oddawanie)","f_entity_grid_import":"Pobór z sieci (W, jeśli osobno)","f_entity_grid_export":"Oddawanie do sieci (W, jeśli osobno)","f_entity_ev":"Ładowarka EV (W)","f_entity_water_heater":"Podgrzewacz wody (W)","f_entity_heat_pump":"Pompa ciepła (W)","backup":"Zasilanie awaryjne","offgrid":"Off-grid","batttime":"Czas baterii","empty_in":"Pusta za","full_in":"Pełna za","floor":"Minimum","f_battery_capacity":"Pojemność baterii (kWh, wszystkie baterie)","f_battery_min_soc":"Dolny próg rozładowania (%)","f_entity_backup":"Wyjście awaryjne / EPS (W)","f_entity_offgrid":"Stan off-grid (czujnik binarny)","f_battery_invert":"Odwróć znak baterii","f_grid_invert":"Odwróć znak sieci","f_show_negative":"Pokaż wartości ujemne ze znakiem","f_max_power":"Pełna prędkość animacji przy (W)","f_show_tiles":"Pokaż kafelki","f_show_status":"Pokaż stan","inverter_pv_power":"Wejścia solarne (moc PV)","f_entity_inverter_pv_power":"Wejścia solarne (moc PV)","inverter_fault":"Błąd","inverter_off":"Wył.","inverter_producing":"Produkcja","inverter_throttled":"Ograniczona moc","inverter_shutting_down":"Wyłączanie","inverter_starting":"Uruchamianie","f_model":"Model","f_entity_inverter_ac_power":"Moc (AC, W)","f_entity_inverter_status":"Czujnik statusu","inverter_ac_power":"Moc (AC)","inverter_bootloading":"Program rozruchowy","inverter_startup":"Uruchamianie","inverter_sleeping":"Uśpiony","inverter_error":"Błąd","inverter_idle":"Bezczynny","inverter_ready":"Gotowy","inverter_running":"Pracuje","inverter_standby":"Czuwanie","inverter_unknown":"Nieznany","inverter_unavailable":"Niedostępny","inverter_reported_status":"Zgłoszony stan","inverter_ac_l1":"Moc (AC) L1","inverter_ac_l2":"Moc (AC) L2","inverter_ac_l3":"Moc (AC) L3","inverter_pv1_power":"Wejścia solarne (moc PV) 1","inverter_pv2_power":"Wejścia solarne (moc PV) 2","f_entity_inverter_ac_l1":"Moc (AC) L1","f_entity_inverter_ac_l2":"Moc (AC) L2","f_entity_inverter_ac_l3":"Moc (AC) L3","f_entity_inverter_pv1_power":"Wejścia solarne (moc PV) 1","f_entity_inverter_pv2_power":"Wejścia solarne (moc PV) 2"},"pt-BR":{"f_battery_count":"Número de baterias (1-3)","f_entity_battery_2_power":"Bateria 2: potência","f_entity_battery_2_soc":"Bateria 2: nível de carga (%)","f_entity_battery_3_power":"Bateria 3: potência","f_entity_battery_3_soc":"Bateria 3: nível de carga (%)","car":"Carro","f_entity_car_soc":"Nível da bateria do carro (%)","name":"Casa solar","production":"Produção","consumption":"Consumo","selfuse":"Parte solar","from_solar":"do solar","battery":"Bateria","grid":"Rede","import":"Consumo da rede","export":"Injeção","ev":"Carregador VE","water_heater":"Aquecedor de água","heat_pump":"Bomba de calor","autonomous":"Autoconsumo","injecting":"Injetando","drawing":"Consumindo da rede","idle":"Repouso","charging":"Carregando","discharging":"Descarregando","f_entity_solar":"Produção solar (W)","f_entity_home":"Consumo da casa (W, senão calculado)","f_entity_battery_power":"Potência da bateria (W, + = carga)","f_entity_battery_charge":"Potência de carga da bateria (W, sensor separado)","f_entity_battery_discharge":"Potência de descarga da bateria (W, sensor separado)","f_entity_battery_2_charge":"Bateria 2: potência de carga","f_entity_battery_2_discharge":"Bateria 2: potência de descarga","f_entity_battery_3_charge":"Bateria 3: potência de carga","f_entity_battery_3_discharge":"Bateria 3: potência de descarga","f_entity_battery_soc":"Nível da bateria (%)","f_entity_grid":"Potência da rede (W, + = consumo, − = injeção)","f_entity_grid_import":"Consumo da rede (W, se separado)","f_entity_grid_export":"Injeção na rede (W, se separada)","f_entity_ev":"Carregador VE (W)","f_entity_water_heater":"Aquecedor de água (W)","f_entity_heat_pump":"Bomba de calor (W)","f_battery_invert":"Inverter o sinal da bateria","f_grid_invert":"Inverter o sinal da rede","f_show_negative":"Mostrar os valores negativos com o respectivo sinal","f_max_power":"Animação em velocidade máxima com (W)","f_show_tiles":"Mostrar blocos","f_show_status":"Mostrar estado","backup":"Reserva","offgrid":"Fora da rede","batttime":"Autonomia da bateria","empty_in":"Vazia em","full_in":"Cheia em","floor":"Mínimo","f_battery_capacity":"Capacidade da bateria (kWh, todas as baterias)","f_battery_min_soc":"Descarga mínima a não ultrapassar (%)","f_entity_backup":"Saída de reserva / EPS (W)","f_entity_offgrid":"Estado fora da rede (sensor binário)","inverter_pv_power":"Entradas solares (potência FV)","f_entity_inverter_pv_power":"Entradas solares (potência FV)","inverter_fault":"Erro","inverter_off":"Desligado","inverter_producing":"Produzindo","inverter_throttled":"Limitada","inverter_shutting_down":"Desligando","inverter_starting":"Inicializando","f_model":"Modelo","f_entity_inverter_ac_power":"Potência (AC, W)","f_entity_inverter_status":"Sensor de estado","inverter_ac_power":"Potência (AC)","inverter_bootloading":"Carregador de inicialização","inverter_startup":"Inicialização","inverter_sleeping":"Em repouso","inverter_error":"Erro","inverter_idle":"Inativo","inverter_ready":"Pronto","inverter_running":"Em funcionamento","inverter_standby":"Em espera","inverter_unknown":"Desconhecido","inverter_unavailable":"Indisponível","inverter_reported_status":"Estado informado","inverter_ac_l1":"Potência (AC) L1","inverter_ac_l2":"Potência (AC) L2","inverter_ac_l3":"Potência (AC) L3","inverter_pv1_power":"Entradas solares (potência FV) 1","inverter_pv2_power":"Entradas solares (potência FV) 2","f_entity_inverter_ac_l1":"Potência (AC) L1","f_entity_inverter_ac_l2":"Potência (AC) L2","f_entity_inverter_ac_l3":"Potência (AC) L3","f_entity_inverter_pv1_power":"Entradas solares (potência FV) 1","f_entity_inverter_pv2_power":"Entradas solares (potência FV) 2"},"pt-PT":{"f_battery_count":"Número de baterias (1-3)","f_entity_battery_2_power":"Bateria 2: potência","f_entity_battery_2_soc":"Bateria 2: nível de carga (%)","f_entity_battery_3_power":"Bateria 3: potência","f_entity_battery_3_soc":"Bateria 3: nível de carga (%)","car":"Carro","f_entity_car_soc":"Nível da bateria do carro (%)","name":"Casa solar","production":"Produção","consumption":"Consumo","selfuse":"Parte solar","from_solar":"do solar","battery":"Bateria","grid":"Rede","import":"Consumo da rede","export":"Injeção","ev":"Carregador VE","water_heater":"Termoacumulador","heat_pump":"Bomba de calor","autonomous":"Autoconsumo","injecting":"A injetar","drawing":"A consumir da rede","idle":"Repouso","charging":"A carregar","discharging":"A descarregar","f_entity_solar":"Produção solar (W)","f_entity_home":"Consumo da casa (W, senão calculado)","f_entity_battery_power":"Potência da bateria (W, + = carga)","f_entity_battery_charge":"Potência de carga da bateria (W, sensor separado)","f_entity_battery_discharge":"Potência de descarga da bateria (W, sensor separado)","f_entity_battery_2_charge":"Bateria 2: potência de carga","f_entity_battery_2_discharge":"Bateria 2: potência de descarga","f_entity_battery_3_charge":"Bateria 3: potência de carga","f_entity_battery_3_discharge":"Bateria 3: potência de descarga","f_entity_battery_soc":"Nível da bateria (%)","f_entity_grid":"Potência da rede (W, + = consumo, − = injeção)","f_entity_grid_import":"Consumo da rede (W, se separado)","f_entity_grid_export":"Injeção na rede (W, se separada)","f_entity_ev":"Carregador VE (W)","f_entity_water_heater":"Termoacumulador (W)","f_entity_heat_pump":"Bomba de calor (W)","f_battery_invert":"Inverter o sinal da bateria","f_grid_invert":"Inverter o sinal da rede","f_show_negative":"Mostrar os valores negativos com o respetivo sinal","f_max_power":"Animação à velocidade máxima com (W)","f_show_tiles":"Mostrar blocos","f_show_status":"Mostrar estado","backup":"Reserva","offgrid":"Fora da rede","batttime":"Autonomia da bateria","empty_in":"Vazia em","full_in":"Cheia em","floor":"Mínimo","f_battery_capacity":"Capacidade da bateria (kWh, todas as baterias)","f_battery_min_soc":"Descarga mínima a não ultrapassar (%)","f_entity_backup":"Saída de reserva / EPS (W)","f_entity_offgrid":"Estado fora da rede (sensor binário)","inverter_pv_power":"Entradas solares (potência FV)","f_entity_inverter_pv_power":"Entradas solares (potência FV)","inverter_fault":"Erro","inverter_off":"Desligado","inverter_producing":"A produzir","inverter_throttled":"Limitada","inverter_shutting_down":"A desligar","inverter_starting":"A iniciar","f_model":"Modelo","f_entity_inverter_ac_power":"Potência (AC, W)","f_entity_inverter_status":"Sensor de estado","inverter_ac_power":"Potência (AC)","inverter_bootloading":"Carregador de arranque","inverter_startup":"Arranque","inverter_sleeping":"Em repouso","inverter_error":"Erro","inverter_idle":"Inativo","inverter_ready":"Pronto","inverter_running":"Em funcionamento","inverter_standby":"Em espera","inverter_unknown":"Desconhecido","inverter_unavailable":"Indisponível","inverter_reported_status":"Estado comunicado","inverter_ac_l1":"Potência (AC) L1","inverter_ac_l2":"Potência (AC) L2","inverter_ac_l3":"Potência (AC) L3","inverter_pv1_power":"Entradas solares (potência FV) 1","inverter_pv2_power":"Entradas solares (potência FV) 2","f_entity_inverter_ac_l1":"Potência (AC) L1","f_entity_inverter_ac_l2":"Potência (AC) L2","f_entity_inverter_ac_l3":"Potência (AC) L3","f_entity_inverter_pv1_power":"Entradas solares (potência FV) 1","f_entity_inverter_pv2_power":"Entradas solares (potência FV) 2"},"ro":{"f_battery_count":"Număr de baterii (1-3)","f_entity_battery_2_power":"Bateria 2: putere","f_entity_battery_2_soc":"Bateria 2: nivel de încărcare (%)","f_entity_battery_3_power":"Bateria 3: putere","f_entity_battery_3_soc":"Bateria 3: nivel de încărcare (%)","car":"Mașină","f_entity_car_soc":"Nivelul bateriei mașinii (%)","name":"Casă solară","production":"Producție","consumption":"Consum","selfuse":"Pondere solară","from_solar":"din solar","battery":"Baterie","grid":"Rețea","import":"Consum din rețea","export":"Injecție","ev":"Stație de încărcare","water_heater":"Boiler","heat_pump":"Pompă de căldură","autonomous":"Autoconsum","injecting":"Injectează","drawing":"Consumă din rețea","idle":"Repaus","charging":"Se încarcă","discharging":"Se descarcă","f_entity_solar":"Producție solară (W)","f_entity_home":"Consumul casei (W, altfel calculat)","f_entity_battery_power":"Putere baterie (W, + = încărcare)","f_entity_battery_charge":"Putere de încărcare a bateriei (W, senzor separat)","f_entity_battery_discharge":"Putere de descărcare a bateriei (W, senzor separat)","f_entity_battery_2_charge":"Bateria 2: putere de încărcare","f_entity_battery_2_discharge":"Bateria 2: putere de descărcare","f_entity_battery_3_charge":"Bateria 3: putere de încărcare","f_entity_battery_3_discharge":"Bateria 3: putere de descărcare","f_entity_battery_soc":"Nivel baterie (%)","f_entity_grid":"Putere rețea (W, + = consum, − = injecție)","f_entity_grid_import":"Consum din rețea (W, dacă separat)","f_entity_grid_export":"Injecție în rețea (W, dacă separat)","f_entity_ev":"Stație de încărcare (W)","f_entity_water_heater":"Boiler (W)","f_entity_heat_pump":"Pompă de căldură (W)","backup":"Rezervă","offgrid":"Off-grid","batttime":"Timp baterie","empty_in":"Goală în","full_in":"Plină în","floor":"Minim","f_battery_capacity":"Capacitatea bateriei (kWh, toate bateriile)","f_battery_min_soc":"Prag de descărcare (%)","f_entity_backup":"Ieșire rezervă / EPS (W)","f_entity_offgrid":"Stare off-grid (binary sensor)","f_battery_invert":"Inversează semnul bateriei","f_grid_invert":"Inversează semnul rețelei","f_show_negative":"Afișează valorile negative cu semnul lor","f_max_power":"Animație la viteză maximă la (W)","f_show_tiles":"Afișează plăcile","f_show_status":"Afișează starea","inverter_pv_power":"Intrări solare (putere PV)","f_entity_inverter_pv_power":"Intrări solare (putere PV)","inverter_fault":"Eroare","inverter_off":"Oprit","inverter_producing":"Produce","inverter_throttled":"Limitată","inverter_shutting_down":"Oprire","inverter_starting":"Pornire","f_model":"Model","f_entity_inverter_ac_power":"Putere (AC, W)","f_entity_inverter_status":"Senzor de stare","inverter_ac_power":"Putere (AC)","inverter_bootloading":"Încărcător de pornire","inverter_startup":"Pornire","inverter_sleeping":"În repaus","inverter_error":"Eroare","inverter_idle":"Inactiv","inverter_ready":"Gata","inverter_running":"Funcționează","inverter_standby":"Standby","inverter_unknown":"Necunoscut","inverter_unavailable":"Indisponibil","inverter_reported_status":"Stare raportată","inverter_ac_l1":"Putere (AC) L1","inverter_ac_l2":"Putere (AC) L2","inverter_ac_l3":"Putere (AC) L3","inverter_pv1_power":"Intrări solare (putere PV) 1","inverter_pv2_power":"Intrări solare (putere PV) 2","f_entity_inverter_ac_l1":"Putere (AC) L1","f_entity_inverter_ac_l2":"Putere (AC) L2","f_entity_inverter_ac_l3":"Putere (AC) L3","f_entity_inverter_pv1_power":"Intrări solare (putere PV) 1","f_entity_inverter_pv2_power":"Intrări solare (putere PV) 2"},"ru":{"f_battery_count":"Количество аккумуляторов (1-3)","f_entity_battery_2_power":"Аккумулятор 2: мощность","f_entity_battery_2_soc":"Аккумулятор 2: уровень заряда (%)","f_entity_battery_3_power":"Аккумулятор 3: мощность","f_entity_battery_3_soc":"Аккумулятор 3: уровень заряда (%)","car":"Автомобиль","f_entity_car_soc":"Уровень заряда автомобиля (%)","name":"Солнечный дом","production":"Генерация","consumption":"Потребление","selfuse":"Доля солнца","from_solar":"от солнца","battery":"Батарея","grid":"Сеть","import":"Потребление из сети","export":"Отдача","ev":"Зарядная станция","water_heater":"Водонагреватель","heat_pump":"Тепловой насос","autonomous":"Самообеспечение","injecting":"Отдача в сеть","drawing":"Потребление из сети","idle":"Покой","charging":"Зарядка","discharging":"Разрядка","f_entity_solar":"Солнечная генерация (Вт)","f_entity_home":"Потребление дома (Вт, иначе вычисляется)","f_entity_battery_power":"Мощность батареи (Вт, + = заряд)","f_entity_battery_charge":"Мощность заряда батареи (Вт, отдельный датчик)","f_entity_battery_discharge":"Мощность разряда батареи (Вт, отдельный датчик)","f_entity_battery_2_charge":"Батарея 2: мощность заряда","f_entity_battery_2_discharge":"Батарея 2: мощность разряда","f_entity_battery_3_charge":"Батарея 3: мощность заряда","f_entity_battery_3_discharge":"Батарея 3: мощность разряда","f_entity_battery_soc":"Уровень батареи (%)","f_entity_grid":"Мощность сети (Вт, + = потребление, − = отдача)","f_entity_grid_import":"Потребление из сети (Вт, если отдельно)","f_entity_grid_export":"Отдача в сеть (Вт, если отдельно)","f_entity_ev":"Зарядная станция (Вт)","f_entity_water_heater":"Водонагреватель (Вт)","f_entity_heat_pump":"Тепловой насос (Вт)","backup":"Резерв","offgrid":"Автономно","batttime":"Время батареи","empty_in":"Разрядится через","full_in":"Зарядится через","floor":"Минимум","f_battery_capacity":"Ёмкость батареи (кВт·ч, все батареи)","f_battery_min_soc":"Минимум разряда (%)","f_entity_backup":"Резервный выход / EPS (Вт)","f_entity_offgrid":"Автономный режим (binary_sensor)","f_battery_invert":"Инвертировать знак батареи","f_grid_invert":"Инвертировать знак сети","f_show_negative":"Показывать отрицательные значения со знаком","f_max_power":"Полная скорость анимации при (Вт)","f_show_tiles":"Показывать плитки","f_show_status":"Показывать состояние","inverter_pv_power":"Солнечные входы (мощность PV)","f_entity_inverter_pv_power":"Солнечные входы (мощность PV)","inverter_fault":"Ошибка","inverter_off":"Выкл.","inverter_producing":"Выработка","inverter_throttled":"Ограничение мощности","inverter_shutting_down":"Остановка","inverter_starting":"Запуск","f_model":"Модель","f_entity_inverter_ac_power":"Мощность (AC, W)","f_entity_inverter_status":"Датчик статуса","inverter_ac_power":"Мощность (AC)","inverter_bootloading":"Загрузчик","inverter_startup":"Запуск","inverter_sleeping":"Спящий режим","inverter_error":"Ошибка","inverter_idle":"Простой","inverter_ready":"Готово","inverter_running":"Работает","inverter_standby":"Ожидание","inverter_unknown":"Неизвестно","inverter_unavailable":"Недоступно","inverter_reported_status":"Сообщённое состояние","inverter_ac_l1":"Мощность (AC) L1","inverter_ac_l2":"Мощность (AC) L2","inverter_ac_l3":"Мощность (AC) L3","inverter_pv1_power":"Солнечные входы (мощность PV) 1","inverter_pv2_power":"Солнечные входы (мощность PV) 2","f_entity_inverter_ac_l1":"Мощность (AC) L1","f_entity_inverter_ac_l2":"Мощность (AC) L2","f_entity_inverter_ac_l3":"Мощность (AC) L3","f_entity_inverter_pv1_power":"Солнечные входы (мощность PV) 1","f_entity_inverter_pv2_power":"Солнечные входы (мощность PV) 2"},"sr":{"f_battery_count":"Број батерија (1-3)","f_entity_battery_2_power":"Батерија 2: снага","f_entity_battery_2_soc":"Батерија 2: ниво напуњености (%)","f_entity_battery_3_power":"Батерија 3: снага","f_entity_battery_3_soc":"Батерија 3: ниво напуњености (%)","car":"Аутомобил","f_entity_car_soc":"Ниво батерије аутомобила (%)","name":"Соларна кућа","production":"Производња","consumption":"Потрошња","selfuse":"Соларни удео","from_solar":"из солара","battery":"Батерија","grid":"Мрежа","import":"Преузимање из мреже","export":"Предаја","ev":"Пуњач за EV","water_heater":"Бојлер","heat_pump":"Топлотна пумпа","autonomous":"Сопствено напајање","injecting":"Предаја у мрежу","drawing":"Преузимање из мреже","idle":"Мировање","charging":"Пуњење","discharging":"Пражњење","f_entity_solar":"Соларна производња (W)","f_entity_home":"Потрошња куће (W, иначе се рачуна)","f_entity_battery_power":"Снага батерије (W, + = пуњење)","f_entity_battery_charge":"Снага пуњења батерије (W, посебан сензор)","f_entity_battery_discharge":"Снага пражњења батерије (W, посебан сензор)","f_entity_battery_2_charge":"Батерија 2: снага пуњења","f_entity_battery_2_discharge":"Батерија 2: снага пражњења","f_entity_battery_3_charge":"Батерија 3: снага пуњења","f_entity_battery_3_discharge":"Батерија 3: снага пражњења","f_entity_battery_soc":"Ниво батерије (%)","f_entity_grid":"Снага мреже (W, + = преузимање, − = предаја)","f_entity_grid_import":"Преузимање из мреже (W, ако је одвојено)","f_entity_grid_export":"Предаја у мрежу (W, ако је одвојено)","f_entity_ev":"Пуњач за EV (W)","f_entity_water_heater":"Бојлер (W)","f_entity_heat_pump":"Топлотна пумпа (W)","backup":"Резервно напајање","offgrid":"Ван мреже","batttime":"Трајање батерије","empty_in":"Празна за","full_in":"Пуна за","floor":"Под","f_battery_capacity":"Капацитет батерије (kWh, све батерије)","f_battery_min_soc":"Доња граница пражњења (%)","f_entity_backup":"Излаз резервног напајања / EPS (W)","f_entity_offgrid":"Статус рада ван мреже (бинарни сензор)","f_battery_invert":"Обрни предзнак батерије","f_grid_invert":"Обрни предзнак мреже","f_show_negative":"Прикажи негативне вредности са предзнаком","f_max_power":"Пуна брзина анимације на (W)","f_show_tiles":"Прикажи плочице","f_show_status":"Прикажи статус","inverter_pv_power":"Соларни улази (PV снага)","f_entity_inverter_pv_power":"Соларни улази (PV снага)","inverter_fault":"Грешка","inverter_off":"Искључено","inverter_producing":"Производи","inverter_throttled":"Ограничена снага","inverter_shutting_down":"Искључивање","inverter_starting":"Покретање","f_model":"Модел","f_entity_inverter_ac_power":"Снага (AC, W)","f_entity_inverter_status":"Сензор статуса","inverter_ac_power":"Снага (AC)","inverter_bootloading":"Покретач","inverter_startup":"Покретање","inverter_sleeping":"Спавање","inverter_error":"Грешка","inverter_idle":"Мировање","inverter_ready":"Спремно","inverter_running":"У раду","inverter_standby":"Приправност","inverter_unknown":"Непознато","inverter_unavailable":"Недоступно","inverter_reported_status":"Пријављено стање","inverter_ac_l1":"Снага (AC) L1","inverter_ac_l2":"Снага (AC) L2","inverter_ac_l3":"Снага (AC) L3","inverter_pv1_power":"Соларни улази (PV снага) 1","inverter_pv2_power":"Соларни улази (PV снага) 2","f_entity_inverter_ac_l1":"Снага (AC) L1","f_entity_inverter_ac_l2":"Снага (AC) L2","f_entity_inverter_ac_l3":"Снага (AC) L3","f_entity_inverter_pv1_power":"Соларни улази (PV снага) 1","f_entity_inverter_pv2_power":"Соларни улази (PV снага) 2"},"sr-Latn":{"f_battery_count":"Broj baterija (1-3)","f_entity_battery_2_power":"Baterija 2: snaga","f_entity_battery_2_soc":"Baterija 2: nivo napunjenosti (%)","f_entity_battery_3_power":"Baterija 3: snaga","f_entity_battery_3_soc":"Baterija 3: nivo napunjenosti (%)","car":"Automobil","f_entity_car_soc":"Nivo baterije automobila (%)","name":"Solarna kuća","production":"Proizvodnja","consumption":"Potrošnja","selfuse":"Solarni udeo","from_solar":"iz solara","battery":"Baterija","grid":"Mreža","import":"Preuzimanje iz mreže","export":"Predaja","ev":"Punjač za EV","water_heater":"Bojler","heat_pump":"Toplotna pumpa","autonomous":"Sopstveno napajanje","injecting":"Predaja u mrežu","drawing":"Preuzimanje iz mreže","idle":"Mirovanje","charging":"Punjenje","discharging":"Pražnjenje","f_entity_solar":"Solarna proizvodnja (W)","f_entity_home":"Potrošnja kuće (W, inače se računa)","f_entity_battery_power":"Snaga baterije (W, + = punjenje)","f_entity_battery_charge":"Snaga punjenja baterije (W, poseban senzor)","f_entity_battery_discharge":"Snaga pražnjenja baterije (W, poseban senzor)","f_entity_battery_2_charge":"Baterija 2: snaga punjenja","f_entity_battery_2_discharge":"Baterija 2: snaga pražnjenja","f_entity_battery_3_charge":"Baterija 3: snaga punjenja","f_entity_battery_3_discharge":"Baterija 3: snaga pražnjenja","f_entity_battery_soc":"Nivo baterije (%)","f_entity_grid":"Snaga mreže (W, + = preuzimanje, − = predaja)","f_entity_grid_import":"Preuzimanje iz mreže (W, ako je odvojeno)","f_entity_grid_export":"Predaja u mrežu (W, ako je odvojeno)","f_entity_ev":"Punjač za EV (W)","f_entity_water_heater":"Bojler (W)","f_entity_heat_pump":"Toplotna pumpa (W)","backup":"Rezervno napajanje","offgrid":"Van mreže","batttime":"Trajanje baterije","empty_in":"Prazna za","full_in":"Puna za","floor":"Pod","f_battery_capacity":"Kapacitet baterije (kWh, sve baterije)","f_battery_min_soc":"Donja granica pražnjenja (%)","f_entity_backup":"Izlaz rezervnog napajanja / EPS (W)","f_entity_offgrid":"Status rada van mreže (binarni senzor)","f_battery_invert":"Obrni predznak baterije","f_grid_invert":"Obrni predznak mreže","f_show_negative":"Prikaži negativne vrednosti sa predznakom","f_max_power":"Puna brzina animacije na (W)","f_show_tiles":"Prikaži pločice","f_show_status":"Prikaži status","inverter_pv_power":"Solarni ulazi (PV snaga)","f_entity_inverter_pv_power":"Solarni ulazi (PV snaga)","inverter_fault":"Greška","inverter_off":"Isključeno","inverter_producing":"Proizvodi","inverter_throttled":"Ograničena snaga","inverter_shutting_down":"Isključivanje","inverter_starting":"Pokretanje","f_model":"Model","f_entity_inverter_ac_power":"Snaga (AC, W)","f_entity_inverter_status":"Senzor statusa","inverter_ac_power":"Snaga (AC)","inverter_bootloading":"Pokretač","inverter_startup":"Pokretanje","inverter_sleeping":"Spavanje","inverter_error":"Greška","inverter_idle":"Mirovanje","inverter_ready":"Spremno","inverter_running":"U radu","inverter_standby":"Pripravnost","inverter_unknown":"Nepoznato","inverter_unavailable":"Nedostupno","inverter_reported_status":"Prijavljeno stanje","inverter_ac_l1":"Snaga (AC) L1","inverter_ac_l2":"Snaga (AC) L2","inverter_ac_l3":"Snaga (AC) L3","inverter_pv1_power":"Solarni ulazi (PV snaga) 1","inverter_pv2_power":"Solarni ulazi (PV snaga) 2","f_entity_inverter_ac_l1":"Snaga (AC) L1","f_entity_inverter_ac_l2":"Snaga (AC) L2","f_entity_inverter_ac_l3":"Snaga (AC) L3","f_entity_inverter_pv1_power":"Solarni ulazi (PV snaga) 1","f_entity_inverter_pv2_power":"Solarni ulazi (PV snaga) 2"},"sv":{"f_battery_count":"Antal batterier (1–3)","f_entity_battery_2_power":"Batteri 2: effekt","f_entity_battery_2_soc":"Batteri 2: laddningsnivå (%)","f_entity_battery_3_power":"Batteri 3: effekt","f_entity_battery_3_soc":"Batteri 3: laddningsnivå (%)","car":"Bil","f_entity_car_soc":"Bilens batterinivå (%)","name":"Solhus","production":"Produktion","consumption":"Förbrukning","selfuse":"Solandel","from_solar":"från sol","battery":"Batteri","grid":"Elnät","import":"Import från nät","export":"Export","ev":"Elbilsladdare","water_heater":"Varmvattenberedare","heat_pump":"Värmepump","autonomous":"Självförsörjande","injecting":"Exporterar","drawing":"Tar från nätet","idle":"Inaktiv","charging":"Laddar","discharging":"Laddar ur","f_entity_solar":"Solproduktion (W)","f_entity_home":"Husets förbrukning (W, annars beräknad)","f_entity_battery_power":"Batterieffekt (W, + = laddar)","f_entity_battery_charge":"Batteriets laddningseffekt (W, separat sensor)","f_entity_battery_discharge":"Batteriets urladdningseffekt (W, separat sensor)","f_entity_battery_2_charge":"Batteri 2: laddningseffekt","f_entity_battery_2_discharge":"Batteri 2: urladdningseffekt","f_entity_battery_3_charge":"Batteri 3: laddningseffekt","f_entity_battery_3_discharge":"Batteri 3: urladdningseffekt","f_entity_battery_soc":"Batterinivå (%)","f_entity_grid":"Nätverkseffekt (W, + = import, − = export)","f_entity_grid_import":"Import från nät (W, om separat)","f_entity_grid_export":"Export till nät (W, om separat)","f_entity_ev":"Elbilsladdare (W)","f_entity_water_heater":"Varmvattenberedare (W)","f_entity_heat_pump":"Värmepump (W)","backup":"Reserv","offgrid":"Fristående","batttime":"Batteritid","empty_in":"Tom om","full_in":"Full om","floor":"Golv","f_battery_capacity":"Batterikapacitet (kWh, alla batterier)","f_battery_min_soc":"Urladdningsgräns (%)","f_entity_backup":"Reserv-/EPS-utgång (W)","f_entity_offgrid":"Status för fristående drift (binär sensor)","f_battery_invert":"Invertera batteriets tecken","f_grid_invert":"Invertera nätets tecken","f_show_negative":"Visa negativa värden med tecken","f_max_power":"Animation i full hastighet vid (W)","f_show_tiles":"Visa brickor","f_show_status":"Visa status","inverter_pv_power":"Solingångar (PV-effekt)","f_entity_inverter_pv_power":"Solingångar (PV-effekt)","inverter_fault":"Fel","inverter_off":"Av","inverter_producing":"Producerar","inverter_throttled":"Begränsad","inverter_shutting_down":"Stänger av","inverter_starting":"Startar","f_model":"Modell","f_entity_inverter_ac_power":"Effekt (AC, W)","f_entity_inverter_status":"Statussensor","inverter_ac_power":"Effekt (AC)","inverter_bootloading":"Startladdare","inverter_startup":"Startar","inverter_sleeping":"Vilar","inverter_error":"Fel","inverter_idle":"Inaktiv","inverter_ready":"Redo","inverter_running":"Pågår","inverter_standby":"Viloläge","inverter_unknown":"Okänd","inverter_unavailable":"Otillgänglig","inverter_reported_status":"Rapporterad status","inverter_ac_l1":"Effekt (AC) L1","inverter_ac_l2":"Effekt (AC) L2","inverter_ac_l3":"Effekt (AC) L3","inverter_pv1_power":"Solingångar (PV-effekt) 1","inverter_pv2_power":"Solingångar (PV-effekt) 2","f_entity_inverter_ac_l1":"Effekt (AC) L1","f_entity_inverter_ac_l2":"Effekt (AC) L2","f_entity_inverter_ac_l3":"Effekt (AC) L3","f_entity_inverter_pv1_power":"Solingångar (PV-effekt) 1","f_entity_inverter_pv2_power":"Solingångar (PV-effekt) 2"},"tr":{"f_battery_count":"Batarya sayısı (1-3)","f_entity_battery_2_power":"Batarya 2: güç","f_entity_battery_2_soc":"Batarya 2: şarj seviyesi (%)","f_entity_battery_3_power":"Batarya 3: güç","f_entity_battery_3_soc":"Batarya 3: şarj seviyesi (%)","car":"Araç","f_entity_car_soc":"Araç batarya seviyesi (%)","name":"Güneş enerjili ev","production":"Üretim","consumption":"Tüketim","selfuse":"Güneş payı","from_solar":"güneşten","battery":"Batarya","grid":"Şebeke","import":"Şebekeden alım","export":"Şebekeye verme","ev":"Araç şarjı","water_heater":"Su ısıtıcı","heat_pump":"Isı pompası","autonomous":"Kendi kendine yeterli","injecting":"Şebekeye veriyor","drawing":"Şebekeden çekiyor","idle":"Boşta","charging":"Şarj oluyor","discharging":"Deşarj oluyor","f_entity_solar":"Güneş üretimi (W)","f_entity_home":"Ev tüketimi (W, boşsa hesaplanır)","f_entity_battery_power":"Batarya gücü (W, + = şarj)","f_entity_battery_charge":"Batarya şarj gücü (W, ayrı sensör)","f_entity_battery_discharge":"Batarya deşarj gücü (W, ayrı sensör)","f_entity_battery_2_charge":"Batarya 2: şarj gücü","f_entity_battery_2_discharge":"Batarya 2: deşarj gücü","f_entity_battery_3_charge":"Batarya 3: şarj gücü","f_entity_battery_3_discharge":"Batarya 3: deşarj gücü","f_entity_battery_soc":"Batarya seviyesi (%)","f_entity_grid":"Şebeke gücü (W, + = alım, − = verme)","f_entity_grid_import":"Şebekeden alım (W, ayrıysa)","f_entity_grid_export":"Şebekeye verme (W, ayrıysa)","f_entity_ev":"Araç şarj cihazı (W)","f_entity_water_heater":"Su ısıtıcı (W)","f_entity_heat_pump":"Isı pompası (W)","backup":"Yedek","offgrid":"Şebeke dışı","batttime":"Batarya süresi","empty_in":"Boş olmasına","full_in":"Dolu olmasına","floor":"Taban","f_battery_capacity":"Batarya kapasitesi (kWh, tüm bataryalar)","f_battery_min_soc":"Deşarj alt sınırı (%)","f_entity_backup":"Yedek / EPS çıkışı (W)","f_entity_offgrid":"Şebeke dışı durumu (binary_sensor)","f_battery_invert":"Batarya işaretini tersine çevir","f_grid_invert":"Şebeke işaretini tersine çevir","f_show_negative":"Negatif değerleri işaretleriyle göster","f_max_power":"Tam hız animasyon gücü (W)","f_show_tiles":"Kutucukları göster","f_show_status":"Durumu göster","inverter_pv_power":"Güneş girişleri (PV gücü)","f_entity_inverter_pv_power":"Güneş girişleri (PV gücü)","inverter_fault":"Hata","inverter_off":"Kapalı","inverter_producing":"Üretiyor","inverter_throttled":"Sınırlandırılmış","inverter_shutting_down":"Kapatılıyor","inverter_starting":"Başlatılıyor","f_model":"Model","f_entity_inverter_ac_power":"Güç (AC, W)","f_entity_inverter_status":"Durum sensörü","inverter_ac_power":"Güç (AC)","inverter_bootloading":"Önyükleyici","inverter_startup":"Başlatılıyor","inverter_sleeping":"Uykuda","inverter_error":"Hata","inverter_idle":"Boşta","inverter_ready":"Hazır","inverter_running":"Çalışıyor","inverter_standby":"Beklemede","inverter_unknown":"Bilinmiyor","inverter_unavailable":"Kullanılamıyor","inverter_reported_status":"Bildirilen durum","inverter_ac_l1":"Güç (AC) L1","inverter_ac_l2":"Güç (AC) L2","inverter_ac_l3":"Güç (AC) L3","inverter_pv1_power":"Güneş girişleri (PV gücü) 1","inverter_pv2_power":"Güneş girişleri (PV gücü) 2","f_entity_inverter_ac_l1":"Güç (AC) L1","f_entity_inverter_ac_l2":"Güç (AC) L2","f_entity_inverter_ac_l3":"Güç (AC) L3","f_entity_inverter_pv1_power":"Güneş girişleri (PV gücü) 1","f_entity_inverter_pv2_power":"Güneş girişleri (PV gücü) 2"},"uk":{"f_battery_count":"Кількість акумуляторів (1-3)","f_entity_battery_2_power":"Акумулятор 2: потужність","f_entity_battery_2_soc":"Акумулятор 2: рівень заряду (%)","f_entity_battery_3_power":"Акумулятор 3: потужність","f_entity_battery_3_soc":"Акумулятор 3: рівень заряду (%)","car":"Автомобіль","f_entity_car_soc":"Рівень заряду автомобіля (%)","name":"Сонячний дім","production":"Генерація","consumption":"Споживання","selfuse":"Частка сонця","from_solar":"від сонця","battery":"Батарея","grid":"Мережа","import":"Споживання з мережі","export":"Віддача","ev":"Зарядна станція","water_heater":"Водонагрівач","heat_pump":"Тепловий насос","autonomous":"Самозабезпечення","injecting":"Віддача в мережу","drawing":"Споживання з мережі","idle":"Спокій","charging":"Заряджання","discharging":"Розряджання","f_entity_solar":"Сонячна генерація (Вт)","f_entity_home":"Споживання дому (Вт, інакше обчислюється)","f_entity_battery_power":"Потужність батареї (Вт, + = заряд)","f_entity_battery_charge":"Потужність заряджання батареї (Вт, окремий датчик)","f_entity_battery_discharge":"Потужність розряджання батареї (Вт, окремий датчик)","f_entity_battery_2_charge":"Батарея 2: потужність заряджання","f_entity_battery_2_discharge":"Батарея 2: потужність розряджання","f_entity_battery_3_charge":"Батарея 3: потужність заряджання","f_entity_battery_3_discharge":"Батарея 3: потужність розряджання","f_entity_battery_soc":"Рівень батареї (%)","f_entity_grid":"Потужність мережі (Вт, + = споживання, − = віддача)","f_entity_grid_import":"Споживання з мережі (Вт, якщо окремо)","f_entity_grid_export":"Віддача в мережу (Вт, якщо окремо)","f_entity_ev":"Зарядна станція (Вт)","f_entity_water_heater":"Водонагрівач (Вт)","f_entity_heat_pump":"Тепловий насос (Вт)","backup":"Резерв","offgrid":"Автономно","batttime":"Час батареї","empty_in":"Розрядиться через","full_in":"Зарядиться через","floor":"Мінімум","f_battery_capacity":"Місткість батареї (кВт·год, усі батареї)","f_battery_min_soc":"Мінімум розряджання (%)","f_entity_backup":"Резервний вихід / EPS (Вт)","f_entity_offgrid":"Автономний режим (binary_sensor)","f_battery_invert":"Інвертувати знак батареї","f_grid_invert":"Інвертувати знак мережі","f_show_negative":"Показувати від’ємні значення зі знаком","f_max_power":"Повна швидкість анімації при (Вт)","f_show_tiles":"Показувати плитки","f_show_status":"Показувати стан","inverter_pv_power":"Сонячні входи (потужність PV)","f_entity_inverter_pv_power":"Сонячні входи (потужність PV)","inverter_fault":"Помилка","inverter_off":"Вимк.","inverter_producing":"Виробляє","inverter_throttled":"Обмежена потужність","inverter_shutting_down":"Вимкнення","inverter_starting":"Запуск","f_model":"Модель","f_entity_inverter_ac_power":"Потужність (AC, W)","f_entity_inverter_status":"Датчик стану","inverter_ac_power":"Потужність (AC)","inverter_bootloading":"Завантажувач","inverter_startup":"Запуск","inverter_sleeping":"Режим сну","inverter_error":"Помилка","inverter_idle":"Очікування","inverter_ready":"Готово","inverter_running":"Працює","inverter_standby":"Режим очікування","inverter_unknown":"Невідомо","inverter_unavailable":"Недоступно","inverter_reported_status":"Повідомлений стан","inverter_ac_l1":"Потужність (AC) L1","inverter_ac_l2":"Потужність (AC) L2","inverter_ac_l3":"Потужність (AC) L3","inverter_pv1_power":"Сонячні входи (потужність PV) 1","inverter_pv2_power":"Сонячні входи (потужність PV) 2","f_entity_inverter_ac_l1":"Потужність (AC) L1","f_entity_inverter_ac_l2":"Потужність (AC) L2","f_entity_inverter_ac_l3":"Потужність (AC) L3","f_entity_inverter_pv1_power":"Сонячні входи (потужність PV) 1","f_entity_inverter_pv2_power":"Сонячні входи (потужність PV) 2"}};
  // Victron energy-component fronts (manual selection); exact OEM sources and HA topic scopes in docs/victron-components-scope.md.
  const VIC_T = {"en":{"firmware":"Firmware","heartbeat":"GX heartbeat","state":"State","ac_input":"AC Input · Power","ac_output":"AC Output · Power","dc_power":"DC · Power","dc_voltage":"DC · Voltage","dc_current":"DC · Current","pv_power":"PV · Power","pv_voltage":"PV · Voltage","yield":"PV · Energy · Today","soc":"State of charge","unavailable":"Unavailable","unknown":"Unknown"},"cs":{"firmware":"Firmware","heartbeat":"GX heartbeat","state":"Stav","ac_input":"AC Vstup · Výkon","ac_output":"AC Výstup · Výkon","dc_power":"DC · Výkon","dc_voltage":"DC · Napětí","dc_current":"DC · Proud","pv_power":"PV · Výkon","pv_voltage":"PV · Napětí","yield":"PV · Energie · Dnes","soc":"Stav nabití","unavailable":"Nedostupné","unknown":"Neznámé"},"da":{"firmware":"Firmware","heartbeat":"GX-hjerteslag","state":"Tilstand","ac_input":"AC Indgang · Effekt","ac_output":"AC Udgang · Effekt","dc_power":"DC · Effekt","dc_voltage":"DC · Spænding","dc_current":"DC · Strøm","pv_power":"PV · Effekt","pv_voltage":"PV · Spænding","yield":"PV · Energi · I dag","soc":"Opladningsniveau","unavailable":"Utilgængelig","unknown":"Ukendt"},"de":{"firmware":"Firmware","heartbeat":"GX Heartbeat","state":"Zustand","ac_input":"AC Eingang · Leistung","ac_output":"AC Ausgang · Leistung","dc_power":"DC · Leistung","dc_voltage":"DC · Spannung","dc_current":"DC · Strom","pv_power":"PV · Leistung","pv_voltage":"PV · Spannung","yield":"PV · Energie · Heute","soc":"Ladezustand","unavailable":"Nicht verfügbar","unknown":"Unbekannt"},"es":{"firmware":"Firmware","heartbeat":"Latido GX","state":"Estado","ac_input":"AC Entrada · Potencia","ac_output":"AC Salida · Potencia","dc_power":"DC · Potencia","dc_voltage":"DC · Tensión","dc_current":"DC · Corriente","pv_power":"PV · Potencia","pv_voltage":"PV · Tensión","yield":"PV · Energía · Hoy","soc":"Estado de carga","unavailable":"No disponible","unknown":"Desconocido"},"fr":{"firmware":"Firmware","heartbeat":"Battement GX","state":"État","ac_input":"AC Entrée · Puissance","ac_output":"AC Sortie · Puissance","dc_power":"DC · Puissance","dc_voltage":"DC · Tension","dc_current":"DC · Courant","pv_power":"PV · Puissance","pv_voltage":"PV · Tension","yield":"PV · Énergie · Aujourd'hui","soc":"Niveau de charge","unavailable":"Indisponible","unknown":"Inconnu"},"hu":{"firmware":"Firmware","heartbeat":"GX életjel","state":"Állapot","ac_input":"AC Bemenet · Teljesítmény","ac_output":"AC Kimenet · Teljesítmény","dc_power":"DC · Teljesítmény","dc_voltage":"DC · Feszültség","dc_current":"DC · Áram","pv_power":"PV · Teljesítmény","pv_voltage":"PV · Feszültség","yield":"PV · Energia · Ma","soc":"Töltöttség","unavailable":"Nem elérhető","unknown":"Ismeretlen"},"it":{"firmware":"Firmware","heartbeat":"Heartbeat GX","state":"Stato","ac_input":"AC Ingresso · Potenza","ac_output":"AC Uscita · Potenza","dc_power":"DC · Potenza","dc_voltage":"DC · Tensione","dc_current":"DC · Corrente","pv_power":"PV · Potenza","pv_voltage":"PV · Tensione","yield":"PV · Energia · Oggi","soc":"Stato di carica","unavailable":"Non disponibile","unknown":"Sconosciuto"},"nb":{"firmware":"Fastvare","heartbeat":"GX-hjerteslag","state":"Tilstand","ac_input":"AC Inngang · Effekt","ac_output":"AC Utgang · Effekt","dc_power":"DC · Effekt","dc_voltage":"DC · Spenning","dc_current":"DC · Strøm","pv_power":"PV · Effekt","pv_voltage":"PV · Spenning","yield":"PV · Energi · I dag","soc":"Ladenivå","unavailable":"Utilgjengelig","unknown":"Ukjent"},"nl":{"firmware":"Firmware","heartbeat":"GX-heartbeat","state":"Status","ac_input":"AC Ingang · Vermogen","ac_output":"AC Uitgang · Vermogen","dc_power":"DC · Vermogen","dc_voltage":"DC · Spanning","dc_current":"DC · Stroom","pv_power":"PV · Vermogen","pv_voltage":"PV · Spanning","yield":"PV · Energie · Vandaag","soc":"Laadtoestand","unavailable":"Niet beschikbaar","unknown":"Onbekend"},"pl":{"firmware":"Oprogramowanie","heartbeat":"Sygnał GX","state":"Stan","ac_input":"AC Wejście · Moc","ac_output":"AC Wyjście · Moc","dc_power":"DC · Moc","dc_voltage":"DC · Napięcie","dc_current":"DC · Prąd","pv_power":"PV · Moc","pv_voltage":"PV · Napięcie","yield":"PV · Energia · Dzisiaj","soc":"Stan naładowania","unavailable":"Niedostępny","unknown":"Nieznany"},"pt-BR":{"firmware":"Firmware","heartbeat":"Sinal GX","state":"Estado","ac_input":"AC Entrada · Potência","ac_output":"AC Saída · Potência","dc_power":"DC · Potência","dc_voltage":"DC · Tensão","dc_current":"DC · Corrente","pv_power":"PV · Potência","pv_voltage":"PV · Tensão","yield":"PV · Energia · Hoje","soc":"Estado de carga","unavailable":"Indisponível","unknown":"Desconhecido"},"pt-PT":{"firmware":"Firmware","heartbeat":"Sinal GX","state":"Estado","ac_input":"AC Entrada · Potência","ac_output":"AC Saída · Potência","dc_power":"DC · Potência","dc_voltage":"DC · Tensão","dc_current":"DC · Corrente","pv_power":"PV · Potência","pv_voltage":"PV · Tensão","yield":"PV · Energia · Hoje","soc":"Estado de carga","unavailable":"Indisponível","unknown":"Desconhecido"},"ro":{"firmware":"Firmware","heartbeat":"Semnal GX","state":"Stare","ac_input":"AC Intrare · Putere","ac_output":"AC Ieșire · Putere","dc_power":"DC · Putere","dc_voltage":"DC · Tensiune","dc_current":"DC · Curent","pv_power":"PV · Putere","pv_voltage":"PV · Tensiune","yield":"PV · Energie · Azi","soc":"Nivel de încărcare","unavailable":"Indisponibil","unknown":"Necunoscut"},"ru":{"firmware":"Прошивка","heartbeat":"Сигнал GX","state":"Состояние","ac_input":"AC Вход · Мощность","ac_output":"AC Выход · Мощность","dc_power":"DC · Мощность","dc_voltage":"DC · Напряжение","dc_current":"DC · Сила тока","pv_power":"PV · Мощность","pv_voltage":"PV · Напряжение","yield":"PV · Энергия · Сегодня","soc":"Уровень заряда","unavailable":"Недоступно","unknown":"Неизвестно"},"sr":{"firmware":"Фирмвер","heartbeat":"GX сигнал","state":"Стање","ac_input":"AC Улаз · Снага","ac_output":"AC Излаз · Снага","dc_power":"DC · Снага","dc_voltage":"DC · Напон","dc_current":"DC · Струја","pv_power":"PV · Снага","pv_voltage":"PV · Напон","yield":"PV · Енергија · Данас","soc":"Стање напуњености","unavailable":"Недоступно","unknown":"Непознато"},"sr-Latn":{"firmware":"Firmver","heartbeat":"GX signal","state":"Stanje","ac_input":"AC Ulaz · Snaga","ac_output":"AC Izlaz · Snaga","dc_power":"DC · Snaga","dc_voltage":"DC · Napon","dc_current":"DC · Struja","pv_power":"PV · Snaga","pv_voltage":"PV · Napon","yield":"PV · Energija · Danas","soc":"Stanje napunjenosti","unavailable":"Nedostupno","unknown":"Nepoznato"},"sv":{"firmware":"Firmware","heartbeat":"GX-hjärtslag","state":"Status","ac_input":"AC Ingång · Effekt","ac_output":"AC Utgång · Effekt","dc_power":"DC · Effekt","dc_voltage":"DC · Spänning","dc_current":"DC · Ström","pv_power":"PV · Effekt","pv_voltage":"PV · Spänning","yield":"PV · Energi · Idag","soc":"Laddningsnivå","unavailable":"Otillgänglig","unknown":"Okänd"},"tr":{"firmware":"Donanım yazılımı","heartbeat":"GX yaşam sinyali","state":"Durum","ac_input":"AC Giriş · Güç","ac_output":"AC Çıkış · Güç","dc_power":"DC · Güç","dc_voltage":"DC · Gerilim","dc_current":"DC · Akım","pv_power":"PV · Güç","pv_voltage":"PV · Gerilim","yield":"PV · Enerji · Bugün","soc":"Şarj durumu (SoC)","unavailable":"Kullanılamıyor","unknown":"Bilinmiyor"},"uk":{"firmware":"Прошивка","heartbeat":"Сигнал GX","state":"Стан","ac_input":"AC Вхід · Потужність","ac_output":"AC Вихід · Потужність","dc_power":"DC · Потужність","dc_voltage":"DC · Напруга","dc_current":"DC · Струм","pv_power":"PV · Потужність","pv_voltage":"PV · Напруга","yield":"PV · Енергія · Сьогодні","soc":"Рівень заряду","unavailable":"Недоступно","unknown":"Невідомо"}};
  const VIC_MODELS = Object.freeze(Object.fromEntries([
    ['cerbo','Cerbo GX','gx','cerbo',154,48,''],
    ['cerbo_mk2','Cerbo GX MK2','gx','cerbo',154,48,'MK2'],
    ['ekrano','Ekrano GX','gx','ekrano',187,124,''],
    ['multi_12_2k','MultiPlus 12/2000/80-32 230V','vebus','multi',236,506,'12 | 2000 | 80'],
    ['multi_48_2k','MultiPlus 48/2000/25-32 230V','vebus','multi',236,506,'48 | 2000 | 25'],
    ['mpii_12_3k','MultiPlus-II 12/3000/120-32 230V','vebus','mpii',275,546,'12 | 3000 | 120'],
    ['mpii_24_3k','MultiPlus-II 24/3000/70-32 230V','vebus','mpii',268,499,'24 | 3000 | 70'],
    ['mpii_48_3k','MultiPlus-II 48/3000/35-32 230V','vebus','mpii',268,499,'48 | 3000 | 35'],
    ['mpii_24_5k','MultiPlus-II 24/5000/120-50 230V','vebus','mpii',330,607,'24 | 5000 | 120'],
    ['mpii_48_5k','MultiPlus-II 48/5000/70-50 230V','vebus','mpii',320,565,'48 | 5000 | 70'],
    ['quattro_24_5k','Quattro 24/5000/120-100/100 230V','vebus','quattro',328,444,'24 | 5000 | 120'],
    ['quattroii_24_5k','Quattro-II 24/5000/120-50/50 230V','vebus','quattroii',329,607,'24 | 5000 | 120'],
    ['quattroii_48_5k','Quattro-II 48/5000/70-50/50 230V','vebus','quattroii',320,565,'48 | 5000 | 70'],
    ...[[75,10,113,100],[75,15,113,100],[100,15,113,100],[100,20,131,100],[100,30,186,130],[100,50,186,130]].flatMap(([vol,amp,w,h])=>['ss','bs'].map(brand=>[brand+'_'+vol+'_'+amp,(brand==='ss'?'SmartSolar':'BlueSolar')+' MPPT '+vol+'/'+amp+(brand==='bs'&&vol===100&&amp===20?' 48V':''),'solar',amp<=20?'mpptsmall':'mpptmid',w,h,vol+' | '+amp])),
    ['ss_150_70_tr','SmartSolar MPPT 150/70-Tr VE.Can','solar','mpptlarge',250,185,'150 | 70'],
    ['ss_150_100_tr','SmartSolar MPPT 150/100-Tr VE.Can','solar','mpptlarge',295,216,'150 | 100'],
    ['ss_250_70_tr','SmartSolar MPPT 250/70-Tr VE.Can','solar','mpptlarge',250,185,'250 | 70'],
    ['ss_250_100_tr','SmartSolar MPPT 250/100-Tr VE.Can','solar','mpptlarge',295,216,'250 | 100'],
    ...[[300,120,44],[500,120,46],[1000,168,68],[2000,168,68]].flatMap(([amp,w,h])=>[false,true].map(ip=>['shunt_'+amp+(ip?'_ip65':''),'SmartShunt '+amp+'A / 50mV'+(ip?' IP65':' (IP21)'),'monitor',ip?'shuntip':'shunt',w,h,String(amp)])),
    ['bmv_black','BMV-712 Smart Black','monitor','bmv',63,63,'black'],
    ['bmv_grey','BMV-712 Smart Grey','monitor','bmv',63,63,'grey'],
    ['rs_solar','Inverter RS 48/6000 230V Smart Solar','rs','rs',440,425,'48 | 6000']
  ].map(([id,name,group,shape,w,h,mark])=>['victron_'+id,{id,name:'Victron '+name,group,shape,w,h,mark}])));
  const vicModel=k=>Object.hasOwn(VIC_MODELS,k)?VIC_MODELS[k]:null;
  const VIC_FIELDS={
    gx:[['firmware','firmware'],['heartbeat','duration']],
    vebus:[['state','state'],['ac_input','power'],['ac_output','power'],['dc_power','power'],['dc_voltage','voltage'],['dc_current','current']],
    rs:[['state','state'],['ac_output','power'],['pv_power','power'],['pv_voltage','voltage']],
    solar:[['state','state'],['pv_power','power'],['pv_voltage','voltage'],['dc_voltage','voltage'],['dc_current','current'],['yield','energy']],
    monitor:[['soc','percent'],['dc_voltage','voltage'],['dc_current','current'],['dc_power','power']]
  };
  const VIC_STATE=new Set(['absorption','auto_equalize','battery_safe','blocked','bulk','discharging','dynamic_ess','equalize','external_control','fault','float','inverting','load_detect','low_power','off','passthrough','power_assist','power_supply','recharging','repeated_absorption','reverse_charging','reverse_charging_blocked','scheduled_recharging','starting_up','storage','sustain','sustain_alt','test']);
  const VIC_UNIT={power:{W:1,kW:1e3,MW:1e6},current:{A:1,mA:.001},voltage:{V:1,mV:.001,kV:1000},energy:{Wh:1,kWh:1e3,MWh:1e6},percent:{'%':1},duration:{s:1,min:60,h:3600,d:86400}};
  const VIC_DC={power:'power',current:'current',voltage:'voltage',energy:'energy',percent:'battery',duration:'duration',state:'enum'};
  const vicRead=(ha,id,type)=>{
    if(typeof id!=='string'||!id.startsWith('sensor.'))return null;
    const st=ha?.states?.[id],raw=String(st?.state??'').trim(),u=st?.attributes?.unit_of_measurement,dc=st?.attributes?.device_class;
    if(!st||!raw||/^(unknown|unavailable|none)$/i.test(raw)||dc&&VIC_DC[type]&&dc!==VIC_DC[type])return null;
    if(type==='firmware')return !u&&/^[vV]?\d[\d.a-zA-Z+_~\-]{0,35}$/.test(raw)?{value:raw}:null;
    if(type==='state')return !u&&VIC_STATE.has(raw.toLowerCase())?{value:raw.toLowerCase(),entity:st}:null;
    if(!Object.hasOwn(VIC_UNIT[type],u)||! /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return null;
    const v=Number(raw),n=v*VIC_UNIT[type][u];if(!Number.isFinite(n)||(type==='percent'&&(v<0||v>100))||(['voltage','duration','energy'].includes(type)&&v<0))return null;
    return {value:v,unit:u,normalized:n};
  };
  const vicConfig=(c)=>{const m=vicModel(c.model);if(!m)return c;const ks=new Set(['model','name','language','locale','animations','transparent','illustration_size','show_status','show_tiles',...VIC_FIELDS[m.group].map(([k])=>'entity_victron_'+k)]);return Object.fromEntries(Object.entries(c).filter(([k])=>ks.has(k)));};
  const VIC_CSS=`
:host{display:block;min-width:0}
[hidden]{display:none!important}
.victron-card{padding:12px;box-sizing:border-box;min-width:0;overflow:hidden;container-type:inline-size;color:var(--primary-text-color);font:13px system-ui,sans-serif}
.victron-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px}
.victron-title{font-size:14px;font-weight:600;overflow-wrap:anywhere;min-width:0;flex:1 1 130px}
.victron-badge{padding:3px 8px;border-radius:20px;background:rgba(127,127,127,.16);font-size:11px;overflow-wrap:anywhere;max-width:100%;text-transform:capitalize}
.victron-badge[data-state="fault"]{background:rgba(197,61,52,.2);color:var(--error-color,#c53d34)}
.victron-badge[data-state="bulk"],.victron-badge[data-state="inverting"],.victron-badge[data-state="float"],.victron-badge[data-state="absorption"]{background:rgba(34,145,195,.17);color:var(--primary-color,#177caa)}
.victron-art{width:min(100%,calc(280px * var(--illus-scale,1)));height:auto;display:block;margin:5px auto}
.victron-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(80px,100%),1fr));gap:5px}
.victron-tile{appearance:none;border:0;border-radius:10px;padding:7px;text-align:left;background:var(--secondary-background-color,rgba(127,127,127,.13));color:var(--primary-text-color);font:inherit;min-width:0;cursor:pointer}
.victron-tile:disabled{cursor:default}
.victron-tile span{display:block;overflow-wrap:anywhere;font-size:10px;color:var(--secondary-text-color);line-height:1.25}
.victron-tile b{display:block;overflow-wrap:anywhere;font-size:13px}
.victron-tile[data-known="false"] b{color:var(--secondary-text-color)}
.victron-soc{height:4px;background:rgba(127,127,127,.18);border-radius:3px;overflow:hidden;margin-top:5px}
.victron-soc i{display:block;height:100%;width:0;background:#2193c7;transition:width .4s}
.victron-glyph{opacity:0;transition:opacity .15s;transform-box:fill-box;transform-origin:center}
.victron-active .victron-glyph{opacity:1;animation:victron-pulse 1.8s ease-in-out infinite}
.victron-change{animation:victron-update .65s ease-out}
@keyframes victron-pulse{50%{opacity:.5;transform:scale(.93)}}
@keyframes victron-update{from{opacity:.5}to{opacity:1}}
.victron-card.noanim .victron-glyph,.victron-card.noanim .victron-change{animation:none;transition:none}
.victron-card.noanim .victron-soc i{transition:none}
.victron-card.transparent{background:none!important;box-shadow:none!important}
@media(prefers-reduced-motion:reduce){.victron-glyph,.victron-change{animation:none!important;transition:none!important}.victron-soc i{transition:none!important}}
@container(max-width:180px){.victron-card{padding:8px}.victron-title{font-size:12px}.victron-tile b{font-size:11px}.victron-tile{padding:5px}.victron-art{width:100%}}
  `;
  const vicArt=m=>{
    const sc=Math.min(241/m.w,165/m.h),w=m.w*sc,h=m.h*sc,x=(280-w)/2,y=(180-h)/2,sh=m.shape;
    const R=(a,b,c,d,r,fill,stroke='#174f6c')=>`<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width=".45"/>`;
    const text=(a,b,size,txt,fill='#ecf7ff',anchor='start',font='600')=>`<text x="${a}" y="${b}" font-size="${size}" font-weight="${font}" text-anchor="${anchor}" fill="${fill}">${txt}</text>`;
    const screen=(a,b,max,size,key,fill='#0d297c')=>`<text data-victron-screen="${key}" data-max="${max}" x="${a}" y="${b}" font-size="${size}" font-weight="600" fill="${fill}" text-anchor="middle">—</text>`;
    const logo=(a,b,size)=>text(a,b,size,'victron energy','#f1f8fb','start','700');
    const screw=(a,b)=>`<circle cx="${a}" cy="${b}" r="1.45" fill="#c4d2d9" stroke="#447283" stroke-width=".45"/><path d="M${a-0.8} ${b}h1.6" stroke="#66767a" stroke-width=".4"/>`;
    const bolt=(a,b,r)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="url(#vic-brass)" stroke="#836b32" stroke-width=".6"/><path d="M${a-r*.5} ${b-r*.3}h${r}v${r*.6}h-${r}z" fill="#937b43" stroke="#dec480" stroke-width=".4"/>`;
    let art='';
    if(sh==='cerbo'){
      art=R(0,h*.84,w,h*.16,1.8,'#191d22','#31343a')+R(w*.05,2,w*.9,h*.85,3,'url(#vic-blue)')+R(w*.075,5,w*.85,3,1,'#75bce3','#3d91b7');
      art+=logo(w*.11,h*.20,5.7)+text(w*.88,h*.22,5.4,m.mark?'CERBO GX '+m.mark:'CERBO GX','#e7f4fa','end')+R(w*.12,h*.40,w*.11,h*.16,1,'#20272c','#274958');
      const pins=(xx,n)=>Array.from({length:n},(_,i)=>R(xx+i*w*.030,h*.58,w*.025,h*.27,.3,'#1c2227','#9cb5be')).join('');
      art+=pins(w*.12,10)+pins(w*.60,7)+R(w*.83,h*.60,w*.065,h*.22,1,'#263537','#6d818c')+screw(w*.05,h*.91)+screw(w*.95,h*.91);
    } else if(sh==='ekrano'){
      art=R(0,0,w,h,6,'url(#vic-silver)','#808a92')+R(w*.028,h*.035,w*.944,h*.93,4,'#12171d','#292f35')+R(w*.085,h*.115,w*.83,h*.77,2,'url(#vic-display)','#a5b9cb');
      art+=text(w*.5,h*.27,8,'VENUS OS','#93b4d1','middle')+screen(w*.5,h*.47,w*.67,14,'firmware','#f2f8ff')+screen(w*.5,h*.67,w*.64,11,'heartbeat','#d9e8f2')+text(w*.5,h*.955,5.5,'victron energy','#e5e8e9','middle');
    } else if(sh==='bmv'){
      const cx=w/2,cy=h/2,r=w/2;
      art=`<circle cx="${cx}" cy="${cy}" r="${r-.6}" fill="#151b21" stroke="#343c44" stroke-width=".85"/><circle cx="${cx}" cy="${cy}" r="${r*.92}" fill="${m.mark==='grey'?'#555b60':'#21272b'}" stroke="#7d848c" stroke-opacity=".45" stroke-width=".6"/>`;
      art+=text(cx,h*.15,6.5,'BMV-712 SMART','#fff','middle')+text(cx,h*.245,5.3,'BATTERY MONITOR','#fff','middle')+text(cx,h*.33,8,'victron energy','#fff','middle')+R(w*.16,h*.39,w*.68,h*.25,2,'url(#vic-lcd)','#7cb2ef')+screen(cx,h*.54,w*.59,17,'soc','#0a2b72')+text(w*.26,h*.72,5.2,'SETUP','#eee','middle')+text(w*.74,h*.72,5.2,'SELECT','#eee','middle');
      art+=Array.from([[.26,.81,''],[.50,.75,'+'],[.50,.88,'−'],[.74,.81,'']],([px,py,l])=>`<circle cx="${w*px}" cy="${h*py}" r="${w*.052}" fill="#192127" stroke="#e7eef3" stroke-width="1.6"/>`+text(w*px,h*py+2.2,7,l,'#fff','middle')).join('');
    } else if(sh==='shunt'||sh==='shuntip'){
      const ip=sh==='shuntip',large=+m.mark>=1000,by=h*.13,bh=h*.72,bw=w*(large?.21:.18),lx=w*.10,rx=w-lx-bw;
      art=R(0,h*.87,w,h*.12,1.5,'#171d21','#313940')+R(lx,by,bw,bh,1,'url(#vic-brass)','#927844')+R(rx,by,bw,bh,1,'url(#vic-brass)','#927844')+R(lx+bw,h*.20,rx-lx-bw,h*.50,1,'#252b2c','#474e51');
      art+=Array.from({length:6},(_,i)=>R(lx+bw+1,h*.23+i*h*.071,rx-lx-bw-2,h*.025,.2,'#7e8081','#343a3b')).join('');
      art+=bolt(lx+bw/2,by+h*.04,Math.min(bw*.27,7))+bolt(rx+bw/2,by+h*.04,Math.min(bw*.27,7));
      const mx=large?w*.285:w*.135,mw=large?w*.43:w*.73,my=h*.32,mh=h*.52;
      art+=R(mx,my,mw,mh,3,ip?'url(#vic-blue)':'#22282d','#2d4349')+R(mx+2,my+2,mw-4,mh-4,2,'url(#vic-blue)','#253b48')+logo(mx+5,my+9,4.8)+text(mx+5,my+18,6.5,'SmartShunt '+m.mark+'A')+text(mx+5,my+25,4.8,ip?'50mV   IP65':'50mV')+R(mx+mw*.77,my+mh*.65,mw*.15,mh*.24,.6,ip?'#1677a3':'#72a87b','#244b55');
      if(large)art+=bolt(lx+bw*.48,h*.44,bw*.20)+bolt(rx+bw*.55,h*.44,bw*.20);
      if(ip)art+=`<path d="M${mx} ${my+mh*.23}h-${w*.085}M${mx} ${my+mh*.50}h-${w*.105}M${mx} ${my+mh*.73}h-${w*.075}" stroke="#647179" stroke-width="1.8" fill="none"/>`;
    } else if(sh.startsWith('mppt')){
      const small=sh==='mpptsmall',large=sh==='mpptlarge',blue=m.id.startsWith('bs'),cap=h*(small?.79:.80),margin=w*.038;
      art=R(0,h*.085,w,h*.89,small&&m.w<=113?5:2,small&&m.w<=113?'url(#vic-blue)':'#232d33',small&&m.w<=113?'#176f9d':'#27363e');
      if(!small||m.w>113)art+=Array.from({length:12},(_,i)=>R(w*(.03+.08*i),h*.73,w*.032,h*.26,.5,'#293237','#2e363b')).join('');
      art+=R(margin,2,w-margin*2,cap,small?8:5,'url(#vic-blue)','#146b94')+R(w*.07,6,w*.86,4,1.5,'#58b7de','#348eb7')+R(w*.05,h*.22,w*.08,h*.49,3,'#147fae','#227ba3')+R(w*.87,h*.22,w*.08,h*.49,3,'#147fae','#227ba3');
      art+=logo(w*.24,h*.15,Math.min(w*.036,6.7))+text(w*.24,h*.26,Math.min(w*.042,8),blue?'BlueSolar charge controller':'SmartSolar charge controller')+text(w*.24,h*.36,Math.min(w*.061,12),'MPPT '+m.mark)+R(w*.24,h*.40,w*.58,h*.035,.4,'#f57a22','#e87321');
      if(large)art+=R(w*.40,h*.06,w*.23,h*.045,1,'#20262d','#34414a');
      art+=text(w*.24,h*.49,4.6,large?'VE.Can':'VE.Direct')+text(w*.24,h*.55,4.1,'IP43 • CE');
      const tx=w*.25,ty=h*.67,tw=w*.51,th=h*.18,count=small?6:4;
      art+=R(tx,ty,tw,th,2,'#1d2529','#345c68')+R(tx+2,ty+2,tw-4,th-4,1.5,small||large?'#6c9a72':'#b5bfc6','#384947')+Array.from({length:count},(_,i)=>R(tx+3+i*(tw-6)/count,ty+4,(tw-6)/count-1.4,th-8,.7,'#1c2927','#737f74')).join('');
      art+=Array.from({length:3},(_,i)=>`<circle cx="${w*.87}" cy="${h*.47+i*h*.07}" r="1.45" fill="#223941" stroke="#4e97a2" stroke-width=".4"/>`).join('');
      if(large)art+=R(w*.81,h*.67,w*.11,h*.09,.7,'#26333a','#87a9b5')+R(w*.81,h*.78,w*.11,h*.07,.7,'#243a40','#87a9b5');
      art+=screw(w*.07,h*.89)+screw(w*.93,h*.89);
    } else {
      // Distinct 230V metal cabinets. Standard MultiPlus-II caps versus original Quattro metal cover.
      if(sh==='quattro'){
        art=R(0,0,w,h*.96,2,'url(#vic-blue)')+R(0,0,w,h*.14,2,'#4fa7d3','#247ea7')+R(2,h*.15,w-4,h*.80,1,'url(#vic-blue)')+R(0,h*.23,w,h*.025,0,'#f77d27','#e77522');
        art+=logo(w*.05,h*.29,Math.min(w*.052,6))+text(w*.08,h*.64,Math.min(w*.07,8),'Quattro')+text(w*.08,h*.68,Math.min(w*.048,5.5),m.mark);
        art+=text(w*.53,h*.36,5,'charger','#eaf6fa')+text(w*.78,h*.36,5,'inverter','#eaf6fa')+Array.from({length:8},(_,i)=>{const px=w*(i<4?.54:.79),py=h*.4+(i%4)*4.1;return `<circle cx="${px}" cy="${py}" r="1" fill="#53676d" stroke="#a2d4e6" stroke-width=".3"/><path d="M${px+2} ${py}h${w*.13}" stroke="#b7ddec" stroke-width=".5"/>`;}).join('');
        art+=text(w*.08,h*.55,4.6,'AC   DC','#b6dbe8')+`<path d="M${w*.12} ${h*.45}h${w*.22}m-${w*.1} -8v16" fill="none" stroke="#a9d5e4" stroke-width=".6"/>`;
        art+=Array.from({length:4},(_,i)=>R(w*(.11+.20*i),h*.94,w*.12,h*.055,1.3,'#20272d','#3d4b52')).join('');
        art+=screw(4,h*.16)+screw(w-4,h*.16)+screw(4,h*.91)+screw(w-4,h*.91);
      }else{
        const rs=sh==='rs',classic=sh==='multi',ends=rs?.22:.14,orange=rs?.34:classic?.27:.45;
        art=R(0,1,w,h-2,2,'url(#vic-blue)')+R(0,0,w,h*.035,1,'#56aadb','#227aa7')+R(0,h*(1-ends),w,h*ends,1.5,'url(#vic-dark)','#252f35');
        for(const a of [0,w-w*.10])art+=R(a,0,w*.10,h*.105,1.5,'url(#vic-dark)','#2c373e')+R(a,h*.89,w*.10,h*.11,1.5,'url(#vic-dark)','#2e373a');
        art+=logo(w*.08,h*.15,Math.min(w*.065,8))+R(w*.025,h*orange,w*.95,h*.030,.15,'#fa7c23','#ea7824');
        const fam=rs?'Inverter RS Smart Solar':sh==='quattroii'?'Quattro-II':classic?'MultiPlus':'MultiPlus-II';
        art+=text(w*.06,h*(orange+.065),Math.min(w*.075,11),fam)+text(w*.06,h*(orange+.115),Math.min(w*.050,7),m.mark);
        if(rs){art+=R(w*.38,h*.105,w*.24,h*.14,2,'#253b49','#1a394a')+R(w*.41,h*.132,w*.18,h*.083,1,'url(#vic-lcd)','#4975a8')+screen(w*.5,h*.19,w*.16,6.8,'ac_output','#163b6b');}
        else{
          const panelY=classic?h*.73:h*.62,pw=w*(classic?.29:.47),px=classic?(w-pw)/2:w*.08;
          art+=R(px,panelY,pw,h*.095,1.7,'#252e34','#29373e')+Array.from({length:classic?3:8},(_,i)=>`<circle cx="${px+3+(i>3?pw*.5:0)}" cy="${panelY+3+(i%4)*3}" r=".85" fill="#536168"/><path d="M${px+5+(i>3?pw*.5:0)} ${panelY+3+(i%4)*3}h${pw*.25}" stroke="#8999a1" stroke-width=".5"/>`).join('');
        }
        if(!classic&&!rs)art+=text(w*.72,h*.69,3.8,'AC / DC','#c8e8f3','middle')+`<path d="M${w*.63} ${h*.64}h${w*.18}m-${w*.09} -4v8" fill="none" stroke="#a8cfdf" stroke-width=".45"/>`;
        if(rs)art+=text(w*.06,h*.51,Math.min(w*.06,8),'MPPT 450/100','#ecf7ff')+R(w*.02,h*.58,w*.96,.8,.1,'#94c8de','#85bbd2');
        art+=text(w*.90,h*.81,4.5,'CE   230V','#b9dfee','end');
      }
    }
    return `<svg class="victron-art" viewBox="0 0 280 199" role="img" data-view="front" data-model="${m.id}" data-scope="${m.group}">
    <defs><linearGradient id="vic-blue" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#65b8e0"/><stop offset=".16" stop-color="#269fd0"/><stop offset=".55" stop-color="#078bbd"/><stop offset="1" stop-color="#056b9b"/></linearGradient><linearGradient id="vic-dark"><stop stop-color="#4b545b"/><stop offset=".4" stop-color="#2c3339"/><stop offset="1" stop-color="#182025"/></linearGradient><linearGradient id="vic-brass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2b7"/><stop offset=".45" stop-color="#bd9b48"/><stop offset=".7" stop-color="#e8c97d"/><stop offset="1" stop-color="#947538"/></linearGradient><linearGradient id="vic-lcd"><stop stop-color="#93d2ff"/><stop offset="1" stop-color="#4891e8"/></linearGradient><linearGradient id="vic-display" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3e5269"/><stop offset="1" stop-color="#152330"/></linearGradient><linearGradient id="vic-silver"><stop stop-color="#e7eef2"/><stop offset=".4" stop-color="#a6b1bc"/><stop offset="1" stop-color="#7f8b95"/></linearGradient></defs>
    <ellipse cx="140" cy="${Math.min(181,y+h+3)}" rx="${w*.49}" ry="2.5" fill="#0e2939" opacity=".15"/><g class="victron-shell" transform="translate(${x} ${y})" data-width="${w}" data-height="${h}">${art}</g>
    <g class="victron-glyph" aria-hidden="true" transform="translate(140 190)"><circle r="7.5" fill="#258fc2" opacity=".19"/><circle r="5" fill="#fff" stroke="#2492c5" stroke-width=".9"/><circle r="2.1" fill="#208ab8"/></g></svg>`;
  };
  const vicRender=(el,m)=>{
    const c=el._c,h=el._hass,root=el.shadowRoot||el.attachShadow({mode:'open'}),fields=VIC_FIELDS[m.group],labels=VIC_T[window.applianceLang(VIC_T,c,h)]||VIC_T.en;
    if(!el._built||!root.querySelector('.victron-card')){
      root.innerHTML='<style>'+VIC_CSS+'</style><ha-card class="victron-card"><div class="victron-head"><div class="victron-title"></div><span class="victron-badge"></span></div>'+vicArt(m)+'<div class="victron-tiles"></div></ha-card>';
      const grid=root.querySelector('.victron-tiles');
      fields.forEach(([k])=>{const id=c['entity_victron_'+k];if(k==='state')return;const b=document.createElement('button');b.type='button';b.className='victron-tile';b.dataset.key=k;b.disabled=typeof id!=='string'||!id.startsWith('sensor.');b.innerHTML='<span></span><b>—</b>'+(k==='soc'?'<div class="victron-soc"><i></i></div>':'');if(!b.disabled)b.addEventListener('click',()=>el._more(id));grid.appendChild(b);});
      const badge=root.querySelector('.victron-badge'),id=c.entity_victron_state;if(typeof id==='string'&&id.startsWith('sensor.')){badge.tabIndex=0;badge.setAttribute('role','button');badge.addEventListener('click',()=>el._more(id));badge.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el._more(id)}})}
      el._root=root;el._card=root.querySelector('ha-card');el._built=true;
    }
    const card=el._card,mapped=fields.map(([k,type])=>[k,type,c['entity_victron_'+k],vicRead(h,c['entity_victron_'+k],type)]),values=Object.fromEntries(mapped.map(([k,,,v])=>[k,v])),state=values.state?.value;
    // A glyph denotes a real nonzero measured power only. Do not assert which direction/source.
    const hasState=fields.some(([k])=>k==='state'),validState=!hasState||(!c.entity_victron_state||state&&!['off','fault','blocked','reverse_charging_blocked'].includes(state));
    const active=validState&&mapped.some(([,type,,v])=>type==='power'&&v&&v.normalized!==0);
    card.className='victron-card'+(active?' victron-active':'')+(c.animations===false?' noanim':'')+(c.transparent?' transparent':'');
    root.querySelector('.victron-title').textContent=c.name||m.name;
    const badge=root.querySelector('.victron-badge'),offline=mapped.filter(([, ,id])=>id).length>0&&mapped.filter(([, ,id])=>id).every(([, ,id])=>h?.states?.[id]?.state==='unavailable');
    badge.dataset.state=state|| (offline?'unavailable':'unknown');badge.hidden=c.show_status===false||(!hasState&&!offline);
    badge.textContent=state?(typeof h?.formatEntityState==='function'?h.formatEntityState(values.state.entity):state.replaceAll('_',' ')):(offline?labels.unavailable:labels.unknown);
    const loc=window.applianceLocale(c,h),fmt=v=>!v?'—':typeof v.value==='number'?v.value.toLocaleString(loc,{maximumFractionDigits:2})+' '+v.unit:String(v.value);
    root.querySelector('.victron-tiles').hidden=c.show_tiles===false;
    function put(e,txt,animate){if(e.textContent!==txt){e.textContent=txt;if(animate&&c.animations!==false){e.classList.remove('victron-change');void e.getBoundingClientRect();e.classList.add('victron-change');}}}
    mapped.forEach(([k,type,id,v])=>{
      if(k==='state')return;const row=root.querySelector('.victron-tile[data-key="'+k+'"]');
      row.dataset.known=String(!!v);row.querySelector('span').textContent=labels[k];put(row.querySelector('b'),fmt(v),!!v);
      const bar=row.querySelector('.victron-soc i');if(bar)bar.style.width=(v?v.value:0)+'%';
      const screen=root.querySelector('[data-victron-screen="'+k+'"]');if(screen){put(screen,fmt(v),!!v);screen.removeAttribute('textLength');const max=+screen.dataset.max;if(screen.getComputedTextLength()>max){screen.setAttribute('textLength',max);screen.setAttribute('lengthAdjust','spacingAndGlyphs');}}
    });
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // couleurs des flux selon leur source : soleil (jaune), batterie (vert), réseau (violet)
  const COL = { solar: '#ffb300', battery: '#2fbf71', grid: '#8c6cf0', idle: '#c3cad3' };
  const THR = 10; // en dessous de 10 W, un flux est considéré comme nul

  // Exact front-panel model choices, independent of the SolarNet site layout.
  const FRONIUS = Object.freeze({
    fronius_primo_3_0_1: { name:'Fronius Primo 3.0-1', family:'PRIMO', kind:'snap', width:432.5,height:642.5 },
    fronius_primo_5_0_1: { name:'Fronius Primo 5.0-1', family:'PRIMO', kind:'snap', width:432.5,height:642.5 },
    fronius_symo_20_0_3_m: { name:'Fronius Symo 20.0-3-M', family:'SYMO', kind:'snap', width:510,height:725 },
    fronius_symo_gen24_10_plus: { name:'Fronius Symo GEN24 10.0 Plus', family:'SYMO', kind:'gen24', width:529,height:595 },
    fronius_verto_25_400: { name:'Fronius Verto 25.0 (400 V)', family:'Verto', kind:'verto', width:539.6,height:730.4 },
  });
  const SOLAREDGE = Object.freeze({
    solaredge_hd_wave_se3000h_lcd:{name:'SolarEdge HD-Wave SE3000H-RW000NNN2',kind:'lcd',width:370,height:280},
    solaredge_home_wave_se5000h:{name:'SolarEdge Home Wave SE5000H-RW000BEN4',kind:'setapp',width:370,height:280},
    solaredge_home_hub_se10k_rwb48:{name:'SolarEdge Home Hub SE10K-RWB48',kind:'hub',width:317,height:907},
  });
  // OEM exact cabinet models: manually map the individual inverter's AC/PV
  // sensor and its native work mode; do not bind site totals or physical lamps.
  const GOODWE=Object.freeze({
    goodwe_gw10k_et:{name:'GoodWe GW10K-ET',kind:'et',protocol:'et',width:415,height:516},
    goodwe_gw5k_et:{name:'GoodWe GW5K-ET',kind:'et',protocol:'et',width:415,height:516},
    goodwe_gw8k_et:{name:'GoodWe GW8K-ET',kind:'et',protocol:'et',width:415,height:516},
    goodwe_gw20k_et:{name:'GoodWe GW20K-ET',kind:'etlarge',protocol:'et',width:520,height:660},
    goodwe_gw25k_et:{name:'GoodWe GW25K-ET',kind:'etlarge',protocol:'et',width:520,height:660},
    goodwe_gw29_9k_et:{name:'GoodWe GW29.9K-ET',kind:'etlarge',protocol:'et',width:520,height:660},
    goodwe_gw6000_eh:{name:'GoodWe GW6000-EH',kind:'eh',protocol:'et',width:354,height:433},
    goodwe_gw5048d_es:{name:'GoodWe GW5048D-ES',kind:'es',protocol:'es',width:516,height:440},
    goodwe_gw5048_em:{name:'GoodWe GW5048-EM',kind:'em',protocol:'es',width:347,height:432},
    goodwe_gw8k_dt:{name:'GoodWe GW8K-DT',kind:'dt',protocol:'dt',width:354,height:433},
    goodwe_gw17kt_dt:{name:'GoodWe GW17KT-DT',kind:'dtlarge',protocol:'dt',width:415,height:511},
    goodwe_gw20k_sdt_20:{name:'GoodWe GW20K-SDT-20 (LCD)',kind:'dtlarge',protocol:'dt',width:415,height:511},
    goodwe_gw5000d_ns:{name:'GoodWe GW5000D-NS',kind:'dns',protocol:'dt',width:354,height:433},
    goodwe_gw3000_xs:{name:'GoodWe GW3000-XS',kind:'xs',protocol:'dt',width:295,height:230},
  });
  const GW_MODES={
    et:{'wait mode':'standby','normal (on-grid)':'running','normal (off-grid)':'running','fault mode':'fault','flash mode':'unknown','check mode':'unknown'},
    es:{'inverter off - standby':'standby','inverter on':'running','inverter abnormal, stopping power':'fault','inverter severly abnormal, 20 seconds to restart':'fault'},
    dt:{'wait mode':'standby','normal':'running','error':'fault','check mode':'unknown'}
  };
  function goodwePower(states,id,nonnegative=false){
    const sensor=String(id||'').startsWith('sensor.')?states[id]:null,raw=String(sensor?.state??'').trim(),u=sensor?.attributes?.unit_of_measurement,dc=sensor?.attributes?.device_class;
    const units={W:1,kW:1000,MW:1000000};
    if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Object.hasOwn(units,u)||dc&&dc!=='power')return null;
    const w=Number(raw)*units[u];return Number.isFinite(w)&&(!nonnegative||w>=0)?w:null;
  }
  function goodweTelemetry(states,c){
    const watts=goodwePower(states,c.entity_inverter_ac_power),pv=goodwePower(states,c.entity_inverter_pv_power,true);
    const id=c.entity_inverter_status,native=String(String(id||'').startsWith('sensor.')?states[id]?.state??'':'').trim(),report=native.toLowerCase();
    const mapped=[c.entity_inverter_ac_power,c.entity_inverter_pv_power,id].filter(Boolean);
    const offline=mapped.length>0&&mapped.every(x=>states[x]?.state==='unavailable');
    const modes=GW_MODES[GOODWE[c.model].protocol],state=offline?'unavailable':Object.hasOwn(modes,report)?modes[report]:'unknown';
    return {watts,pv,state,label:!offline&&Object.hasOwn(modes,report)?native:null,active:watts!==null&&watts!==0&&(state==='running'||(!id&&!offline))};
  }
  function goodwePortrait(model){
    const m=GOODWE[model],scale=Math.min(170/m.height,228/m.width),w=m.width*scale,h=m.height*scale,x=(280-w)/2,y=(184-h)/2,k=m.kind,es=k==='es',em=k==='em',large=k==='etlarge',hybrid=['et','eh','etlarge','es','em'].includes(k),lcd=!hybrid;
    const screw=(a,b)=>`<g><circle cx="${a}" cy="${b}" r="1.6" fill="#bcc1c2" stroke="#747b7d" stroke-width=".5"/><path d="M${a-.8} ${b}h1.6m-.8-.8v1.6" stroke="#6e7678" stroke-width=".45"/></g>`;
    const logo=`<g transform="translate(${w/2} ${h*.25})" fill="none" stroke="#c4c6c4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M-5-4v8l5-4 5 4v-8"/><path d="M-5-4v8l5-4 5 4v-8" stroke="#fafaf9" stroke-width=".7" transform="translate(-.4 -.4)"/></g>`;
    const py=h*(es?.74:em?.76:.79),ph=h*(es?.125:em?.22:.155),px=w*(es?.10:.055),pw=w-2*px;
    const ind=(a,b)=>`<g transform="translate(${a} ${b})" stroke="#8c969a" fill="none" stroke-width=".75"><circle r="1.8"/><path d="M0-2.4V-.4"/><path d="M-1 5h2" stroke-linecap="round"/></g>`;
    let panel='';
    if(es)panel=`<path d="M${px} ${py}H${w-px}V${py+ph}H${w*.49}Q${w*.46} ${py+ph} ${w*.44} ${py+ph*.55}H${px}Z" fill="#202426"/><text x="${px+8}" y="${py+ph*.42}" fill="#9ea5a6" font-size="4.1" font-weight="600">GOODWE</text>${Array.from({length:8},(_,i)=>ind(w*.50+i*w*.052,py+ph*.58)).join('')}`;
    else if(em)panel=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="1" fill="#16191c"/><rect x="${px+3}" y="${py+3}" width="${pw*.65}" height="${ph-6}" rx="2" fill="#34393c" stroke="#798084" stroke-width=".5"/>${Array.from({length:8},(_,i)=>ind(px+11+(i%4)*pw*.15,py+8+Math.floor(i/4)*ph*.46)).join('')}<text x="${w-px-13}" y="${py+ph*.61}" text-anchor="middle" fill="#b8bfc0" font-size="4.8" font-weight="600">GOODWE</text>`;
    else{
      panel=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="3.5" fill="url(#gw-panel)"/>`;
      if(lcd)panel+=`${[.12,.24,.36].map(t=>ind(px+pw*t,py+ph*.48)).join('')}<rect x="${px+pw*.47}" y="${py+ph*.33}" width="${pw*.19}" height="${ph*.32}" rx=".7" fill="#747d7f" stroke="#a5adae" stroke-width=".4"/><circle cx="${px+pw*.75}" cy="${py+ph*.49}" r="2.3" fill="#c0c4c4"/><text x="${px+pw*.92}" y="${py+ph*.59}" text-anchor="middle" fill="#bec3c4" font-size="4.4" font-weight="600">GOODWE</text>`;
      else panel+=`${Array.from({length:large?3:8},(_,i)=>ind(px+pw*(large?.20+i*.23:.10+i*.093),py+ph*.40)).join('')}<g fill="none" stroke="#9aa1a1" stroke-width=".65"><rect x="${px+pw*.86}" y="${py+ph*.22}" width="5" height="11" rx="1"/><path d="M${px+pw*.86+1.3} ${py+ph*.22-1}h2.4M${px+pw*.86+1} ${py+ph*.22+3}h3m-3 3h3m-3 3h3"/></g>`;
    }
    const ports=(es?[.14,.25,.31,.54,.66,.81,.87]:em?[.31,.38,.53]:large?[]:[.28,.53,.8]).map((v,i)=>`<rect x="${w*v-3.5}" y="${h-.2}" width="${i===0&&es?11:7}" height="${es?8:5}" rx=".9" fill="#3b4043" stroke="#777e80" stroke-width=".45"/>`).join('');
    return `<svg class="fronius-svg goodwe-svg" viewBox="0 0 280 210" aria-hidden="true"><defs><linearGradient id="gw-shell" x2="1" y2=".08"><stop stop-color="#c8cdcf"/><stop offset=".06" stop-color="#f4f5f4"/><stop offset=".73" stop-color="#edeeed"/><stop offset="1" stop-color="#cbd0d2"/></linearGradient><linearGradient id="gw-panel" x2="1" y2="0"><stop stop-color="#0f1113"/><stop offset=".52" stop-color="#171a1d"/><stop offset=".53" stop-color="#292d30"/><stop offset="1" stop-color="#18191b"/></linearGradient></defs><g class="goodwe-portrait" data-model="${model}" data-view="front" data-finish="white" transform="translate(${x.toFixed(3)} ${y.toFixed(3)})"><rect x="1" y="2" width="${w}" height="${h}" rx="${es||em?1:6}" fill="#000" opacity=".10"/><rect width="${w}" height="${h}" rx="${es||em?1:6}" fill="url(#gw-shell)" stroke="#b2b9b9" stroke-width=".7"/>
    ${(es||em)?`<path d="M7 0V${h}M${w-7} 0V${h}" stroke="#fbfbfa" stroke-width=".8"/>`:`<rect x="2" y="2" width="${w-4}" height="${h-4}" rx="5" fill="none" stroke="#fff" stroke-width=".7"/>`}
    ${[4,w-4].flatMap(a=>(es?[4,h-4]:[4,h*.5,h-4]).map(b=>screw(a,b))).join('')}${logo}${em?`<rect y="${h-7}" width="${w}" height="7" fill="#303538"/>`:''}${panel}${ports}</g><g transform="translate(140 196)" class="fronius-ac-symbol"><path d="M-28 0h17m2 0q4-9 8 0t8 0m2 0h17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
  }
  // Exact EU WebConnect family front/finish options. Family variants deliberately share their physical cabinet.
  const SMA = Object.freeze({
    sma_sb1_5_1vl_40:{name:'SMA Sunny Boy SB1.5-1VL-40 · red',kind:'small',width:460,height:357},
    sma_sb2_0_1vl_40:{name:'SMA Sunny Boy SB2.0-1VL-40 · red',kind:'small',width:460,height:357},
    sma_sb2_5_1vl_40:{name:'SMA Sunny Boy SB2.5-1VL-40 · red',kind:'small',width:460,height:357},
    sma_sb3_0_1av_40:{name:'SMA Sunny Boy SB3.0-1AV-40 · red',kind:'boy',width:435,height:470},
    sma_sb3_6_1av_40:{name:'SMA Sunny Boy SB3.6-1AV-40 · red',kind:'boy',width:435,height:470},
    sma_sb4_0_1av_40:{name:'SMA Sunny Boy SB4.0-1AV-40 · red',kind:'boy',width:435,height:470},
    sma_sb5_0_1av_40:{name:'SMA Sunny Boy SB5.0-1AV-40 · red',kind:'boy',width:435,height:470},
    sma_sb3_0_1av_41:{name:'SMA Sunny Boy SB3.0-1AV-41 · red',kind:'boy',width:435,height:470},
    sma_sb3_6_1av_41:{name:'SMA Sunny Boy SB3.6-1AV-41 · red',kind:'boy',width:435,height:470},
    sma_sb4_0_1av_41:{name:'SMA Sunny Boy SB4.0-1AV-41 · red',kind:'boy',width:435,height:470},
    sma_sb5_0_1av_41:{name:'SMA Sunny Boy SB5.0-1AV-41 · red',kind:'boy',width:435,height:470},
    sma_sb6_0_1av_41:{name:'SMA Sunny Boy SB6.0-1AV-41 · red',kind:'boy',width:435,height:470},
    sma_stp3_0_3av_40:{name:'SMA Sunny Tripower STP3.0-3AV-40 · blue',kind:'tripower',width:435,height:470},
    sma_stp4_0_3av_40:{name:'SMA Sunny Tripower STP4.0-3AV-40 · blue',kind:'tripower',width:435,height:470},
    sma_stp5_0_3av_40:{name:'SMA Sunny Tripower STP5.0-3AV-40 · blue',kind:'tripower',width:435,height:470},
    sma_stp6_0_3av_40:{name:'SMA Sunny Tripower STP6.0-3AV-40 · blue',kind:'tripower',width:435,height:470},
    sma_stp8_0_3av_40:{name:'SMA Sunny Tripower STP8.0-3AV-40 · blue',kind:'tripower',width:460,height:497},
    sma_stp10_0_3av_40:{name:'SMA Sunny Tripower STP10.0-3AV-40 · blue',kind:'tripower',width:460,height:497},
    sma_sbs3_7_10:{name:'SMA Sunny Boy Storage SBS3.7-10 · white/black',kind:'storage',width:535,height:730},
    sma_sbs5_0_10:{name:'SMA Sunny Boy Storage SBS5.0-10 · white/black',kind:'storage',width:535,height:730},
    sma_sbs6_0_10:{name:'SMA Sunny Boy Storage SBS6.0-10 · white/black',kind:'storage',width:535,height:730},
  });
  function smaTelemetry(states,c){
    const powerId=typeof c.entity_inverter_ac_power==='string'&&c.entity_inverter_ac_power.startsWith('sensor.')?c.entity_inverter_ac_power:null;
    const statusId=typeof c.entity_inverter_status==='string'&&c.entity_inverter_status.startsWith('sensor.')?c.entity_inverter_status:null;
    const power=powerId&&states[powerId], statusEntity=statusId&&states[statusId], units={W:1,kW:1000,MW:1000000};
    const unit=power?.attributes?.unit_of_measurement,raw=String(power?.state??'').trim();
    const number=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Object.hasOwn(units,unit)&&(!power?.attributes?.device_class||power.attributes.device_class==="power")?Number(raw)*units[unit]:null;
    const watts=number!==null&&Number.isFinite(number)?number:null;
    const reported=String(statusEntity?.state??'').trim(),key=reported.toLowerCase();
    const status=reported&&!['unknown','unavailable','none','null'].includes(key)?reported:null;
    const configured=[powerId,statusId].filter(Boolean),offline=configured.length>0&&configured.every(id=>states[id]?.state==='unavailable');
    // The WebConnect status is a device condition, not a PV or charge direction. Unknown/fault never activates the neutral symbol.
    const healthy=['ok','operating','operation','running','mpp','on'].includes(key);
    const state=offline?'unavailable':['fault','error'].includes(key)?'error':key==='off'?'off':key==='standby'?'standby':key==='sleeping'?'sleeping':'unknown';
    const active=watts!==null&&watts!==0&&!offline&&(healthy||!c.entity_inverter_status);
    return {watts,state,active,reported:status};
  }
  function smaPortrait(model){
    const m=SMA[model],scale=Math.min(170/m.height,228/m.width),w=m.width*scale,h=m.height*scale,x=(280-w)/2,y=(184-h)/2;
    const storage=m.kind==='storage',small=m.kind==='small',blue=m.kind==='tripower',r=small?7:15;
    const light=storage?'#f4f5f3':blue?'#416fa1':'#ed4849',mid=storage?'#e4e7e3':blue?'#315b88':'#d83237',dark=storage?'#bac2c0':blue?'#254766':'#a22025';
    const screw=(a,b)=>`<g><circle cx="${a}" cy="${b}" r="1.9" fill="#bfc5c3" stroke="#747a7a" stroke-width=".6"/><path d="M${a-.9} ${b}h1.8M${a} ${b-.9}v1.8" stroke="#51585a" stroke-width=".5"/></g>`;
    const logo=(a,b)=>`<g transform="translate(${a} ${b})"><rect width="20" height="12" rx=".6" fill="#f1f1f0" stroke="#d2d7d4" stroke-width=".4"/><path d="M1 1h18v6.6Q10 6 1 10z" fill="#185b83"/><path d="M1 11Q10 5 19 7v4Z" fill="#d9313a"/><text x="2.6" y="5.7" font-size="4.5" font-weight="700" fill="#fff">SMA</text></g>`;
    const darkPanel=storage?`<path d="M0 ${h*.60}h${w}v${h*.40-r}q0 ${r} -${r} ${r}h-${w-2*r}q-${r} 0 -${r} -${r}z" fill="#22292d" stroke="#31383c" stroke-width=".8"/>`:'';
    const lp=storage?{a:w*.52,b:h*.82,c:w*.35,d:13}:{a:w*.64,b:h*.81,c:w*.20,d:h*.19};
    const statusPanel=`<rect x="${lp.a}" y="${lp.b}" width="${lp.c}" height="${lp.d}" rx="3" fill="#313a3e" stroke="#798185" stroke-width=".65"/>${[.22,.50,.78].map(t=>`<rect x="${lp.a+lp.c*t-1}" y="${lp.b+3}" width="2" height="5" rx=".5" fill="#898f8e"/>`).join('')}`;
    const pts=storage?[[3,h*.14],[w-3,h*.14],[3,h*.48],[w-3,h*.48],[w/2,3],[w/2,h*.61+4],[3,h*.68],[w-3,h*.68],[3,h*.91],[w-3,h*.91],[w/2,h-3]]:[[w*.095,h*.16],[w*.905,h*.16],[w*.095,h*.78],[w*.905,h*.78]];
    const label=storage?'SUNNY BOY STORAGE':blue?'SUNNY TRIPOWER':'SUNNY BOY';
    return `<svg class="fronius-svg sma-svg" viewBox="0 0 280 210" aria-hidden="true"><defs><linearGradient id="sma-shell" x1="0" x2="1"><stop stop-color="${dark}"/><stop offset=".07" stop-color="${mid}"/><stop offset=".17" stop-color="${light}"/><stop offset=".87" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="sma-edge" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><g class="sma-portrait" data-model="${model}" transform="translate(${x.toFixed(3)} ${y.toFixed(3)})">
    <rect width="${w}" height="${h}" rx="${r}" fill="url(#sma-edge)" stroke="${dark}" stroke-width=".8"/>
    <rect x="${small?3:6}" y="${small?3:7}" width="${w-(small?6:12)}" height="${h-(small?6:15)}" rx="${Math.max(3,r-5)}" fill="url(#sma-shell)" stroke="${mid}" stroke-width=".65"/>
    ${darkPanel}${pts.map(([a,b])=>screw(a,b)).join('')}${logo(w*.72,h*.14)}${statusPanel}
    <text x="${w*.13}" y="${h*.88}" fill="${storage?'#dbe0e1':'#f5f4f2'}" font-size="${storage?4.1:6.3}" font-weight="700">${label}</text>
    ${storage?'':`<path d="M${w*.16} ${h-1}h${w*.67}" stroke="${dark}" stroke-width=".8"/>`}
    </g><g transform="translate(140 196)" class="fronius-ac-symbol"><path d="M-28 0h17m2 0q4-9 8 0t8 0m2 0h17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
  }
  // Exact OEM rating fronts, native SolaX 3.2.4 decoder families.
  // Only the X3 G4 exposes a native run-mode text in these profiles.
  const SOLAX=Object.freeze({
    solax_x1_hybrid_g3_3_0t:{name:'SolaX X1-Hybrid G3 3.0T',shape:'hybrid3',width:476,height:464},
    solax_x1_hybrid_g4_3_7d:{name:'SolaX X1-Hybrid G4 3.7-D',shape:'hybrid4',width:482,height:417},
    solax_x1_hybrid_g4_5_0d:{name:'SolaX X1-Hybrid G4 5.0-D',shape:'hybrid4',width:482,height:417},
    solax_x3_hybrid_g3_8_0t:{name:'SolaX X3-Hybrid G3 8.0T',shape:'hybrid3',width:457,height:654},
    solax_x3_hybrid_g4_10_0d:{name:'SolaX X3-Hybrid G4 10.0-D',shape:'hybrid4',width:503,height:503,phases:true,status:true},
    solax_x1_boost_g3_3_0:{name:'SolaX X1-Boost G3 3.0T',shape:'boost3',width:341.5,height:430},
    solax_x1_boost_g3_3_6:{name:'SolaX X1-Boost G3 3.6T',shape:'boost3',width:341.5,height:430},
    solax_x1_boost_g3_5_0:{name:'SolaX X1-Boost G3 5.0T',shape:'boost3',width:341.5,height:430},
    solax_x1_boost_g4_3k:{name:'SolaX X1-Boost 3K-G4',shape:'boost4',width:404,height:274},
  });
  const SX_MODES={waiting:'standby',checking:'unknown',normal:'running',fault:'fault','permanent fault':'fault',updating:'unknown','eps check':'unknown','eps mode':'unknown','self test':'unknown',idle:'idle',standby:'standby'};
  const solaxPower=(states,id,pv=false)=>{
    const sensor=String(id||'').startsWith('sensor.')?states[id]:null,u=sensor?.attributes?.unit_of_measurement,dc=sensor?.attributes?.device_class,raw=String(sensor?.state??'').trim(),units={W:1,kW:1000,MW:1000000};
    if(!Object.hasOwn(units,u)||dc&&dc!=='power'||!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return null;
    const v=Number(raw)*units[u];return Number.isFinite(v)&&(!pv||v>=0)?v:null;
  };
  const sxFields=p=>[...(p.phases?[1,2,3].map(i=>'inverter_ac_l'+i):['inverter_ac_power']),'inverter_pv1_power','inverter_pv2_power'];
  const sxIsPV=k=>k.startsWith('inverter_pv');
  function solaxTelemetry(states,c){
    const p=SOLAX[c.model],fields=sxFields(p),rows=Object.fromEntries(fields.map(k=>[k,solaxPower(states,c['entity_'+k],sxIsPV(k)||p.shape.startsWith('boost'))]));
    const sid=p.status&&c.entity_inverter_status,native=String(String(sid||'').startsWith('sensor.')?states[sid]?.state??'':'').trim(),status=native.toLowerCase(),mapped=[...fields.map(k=>c['entity_'+k]),sid].filter(Boolean);
    const offline=mapped.length>0&&mapped.every(id=>states[id]?.state==='unavailable'),state=offline?'unavailable':Object.hasOwn(SX_MODES,status)?SX_MODES[status]:'unknown';
    return {rows,state,label:!offline&&Object.hasOwn(SX_MODES,status)?native:null,active:fields.some(k=>!sxIsPV(k)&&rows[k]!==null&&rows[k]!==0)&&(state==='running'||!sid&&!offline)};
  }
  function solaxPortrait(model){
    const m=SOLAX[model],scale=Math.min(170/m.height,228/m.width),w=m.width*scale,h=m.height*scale,x=(280-w)/2,y=(184-h)/2,k=m.shape,g3=k==='hybrid3',boost4=k==='boost4',boost3=k==='boost3';
    const bolt=(a,b)=>`<g><circle cx="${a}" cy="${b}" r="1.9" fill="#bfc3c1" stroke="#838b89" stroke-width=".5"/><path d="M${a-.8} ${b}h1.6m-.8-.8v1.6" stroke="#848b88" stroke-width=".35"/></g>`;
    const brand=`<g transform="translate(${w/2} ${h*.25})"><text text-anchor="middle" fill="#252729" font-family="sans-serif" font-size="${Math.min(12,w*.085)}" font-weight="800" letter-spacing="-.5">SOLAX</text><text x="${w*.12}" y="4.7" text-anchor="end" fill="#414546" font-size="4.5" font-weight="600">POWER</text></g>`;
    const py=h*(boost4?.64:g3?.39:boost3?.47:.53),ph=h*(boost4?.15:g3?.18:boost3?.28:.23),pw=w*(boost4?.90:g3?.31:boost3?.33:.30),px=(w-pw)/2;
    const displayW=pw*(boost4?.20:.53),dx=w/2-displayW/2,dy=py+ph*(boost4?.26:.14),dh=ph*(boost4?.48:.24);
    const panel=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${boost4?.65:1.8}" fill="url(#sx-panel)" stroke="#2f3638" stroke-width=".45"/><rect x="${dx}" y="${dy}" width="${displayW}" height="${dh}" rx=".35" fill="${boost4?'#70777a':'#53634d'}" stroke="#45534b" stroke-width=".45"/>
    ${boost4?`<g fill="none" stroke="#a4aeb2" stroke-width=".7">${[px+pw*.29,px+pw*.35,px+pw*.65,px+pw*.71].map(a=>`<rect x="${a-1.4}" y="${py+ph*.39}" width="2.8" height="2.8" rx=".35"/>`).join('')}</g>`:`<g fill="#777f80">${[.32,.5,.68].map(t=>`<circle cx="${px+pw*t}" cy="${py+ph*.51}" r=".9"/>`).join('')}</g><g fill="none" stroke="#929c9b" stroke-width=".7">${[.28,.43,.58,.73].map(t=>`<circle cx="${px+pw*t}" cy="${py+ph*.75}" r="1.8"/>`).join('')}</g>`}`;
    const ports=(boost4?[]:boost3?[.46,.63]:g3?[.25,.39,.55,.76]:[.20,.26,.36,.50,.75]).map((v,i)=>`<rect x="${w*v-2.4}" y="${h-.4}" width="${i===4?10:4.8}" height="${i===4?6:4}" rx=".9" fill="#33383b" stroke="#71797c" stroke-width=".45"/>`).join('');
    return `<svg class="fronius-svg solax-svg" viewBox="0 0 280 210" aria-hidden="true"><defs><linearGradient id="sx-shell" x2=".85" y2="1"><stop stop-color="#fff"/><stop offset=".06" stop-color="#eff0eb"/><stop offset=".8" stop-color="#dedfd9"/><stop offset="1" stop-color="#c0c5c2"/></linearGradient><linearGradient id="sx-panel" x2="1" y2="1"><stop stop-color="#141719"/><stop offset=".53" stop-color="#24292c"/><stop offset=".55" stop-color="#434a4a"/><stop offset=".7" stop-color="#282c2b"/><stop offset="1" stop-color="#101414"/></linearGradient></defs>
      <g class="solax-portrait" data-model="${model}" data-view="front" data-finish="white" transform="translate(${x.toFixed(3)} ${y.toFixed(3)})"><rect x="1.5" y="2" width="${w}" height="${h}" rx="${g3?4:10}" fill="#000" opacity=".13"/><rect width="${w}" height="${h}" rx="${g3?5:10}" fill="url(#sx-shell)" stroke="#bac1bf" stroke-width=".65"/><rect x="1.2" y="1.2" width="${w-2.4}" height="${h-2.4}" rx="${g3?4:9}" fill="none" stroke="#f5f6f0" stroke-width=".7"/>
      ${g3?`<path d="M1 ${h*.63}H${w-1}" stroke="#aeb6b0" stroke-width=".8"/>${[4,w-4].flatMap(a=>[h*.69,h-.05*h].map(b=>bolt(a,b))).join('')}`:''}${brand}${panel}${ports}</g><g transform="translate(140 196)" class="fronius-ac-symbol"><path d="M-28 0h17m2 0q4-9 8 0t8 0m2 0h17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
  }
  // The six G1 ratings share the same 405 × 563 mm cabinet.
  const KOSTAL=Object.freeze(Object.fromEntries(['3.0','4.2','5.5','7.0','8.5','10'].map(rating=>[
    'kostal_plenticore_plus_g1_'+rating.replace('.','_'),{name:'KOSTAL PLENTICORE plus '+rating+' (G1)'}
  ])));
  const KOSTAL_STATES=new Set(['off','init','iso_meas','grid_check','start_up','feed_in','throttled','ext_switch_off','update','standby','grid_sync','grid_pre_check','grid_switch_off','overheating','shutdown','improper_dc_voltage','esb','dc_check']);
  function kostalTelemetry(h,c){
    const ac=c.entity_inverter_ac_power,id=c.entity_inverter_status;
    const read=(key,dc,translation,suffix)=>{
      const e=h.states[key],a=e?.attributes,r=h.entities?.[key];
      if(!String(key).startsWith('sensor.')||a?.device_class!==dc||a.restored||a.assumed_state)return null;
      if(r?.platform&&r.platform!=='kostal_plenticore'||r?.translation_key&&r.translation_key!==translation)return null;
      if(r?.unique_id&&!r.unique_id.endsWith(suffix))return null;
      return e;
    };
    const p=read(ac,'power','ac_power','_devices:local:ac_P'),s=read(id,'enum','inverter_state','_devices:local_Inverter:State');
    const a=h.entities?.[ac],b=h.entities?.[id];
    const mismatch=a?.device_id&&b?.device_id&&a.device_id!==b.device_id ||
      a?.unique_id&&b?.unique_id&&a.unique_id.replace(/_devices:local:ac_P$/,'_devices:local_Inverter:State')!==b.unique_id;
    const watts=p&&!mismatch?goodwePower(h.states,ac):null;
    const mode=!mismatch&&KOSTAL_STATES.has(s?.state)?s.state:null;
    const offline=[ac,id].filter(Boolean).length>0&&[ac,id].filter(Boolean).every(k=>h.states[k]?.state==='unavailable');
    const state=offline?'unavailable':mode==='feed_in'?'running':mode==='throttled'?'throttled':'unknown';
    const label=mode?(h.formatEntityState?.(s)||mode.replaceAll('_',' ')):null;
    return {watts,state,label,active:watts!==null&&watts!==0&&(mode==='feed_in'||mode==='throttled')};
  }
  function kostalPortrait(model){
    return `<svg class="fronius-svg" viewBox="0 0 280 210" aria-hidden="true">
    <defs>
     <linearGradient id="kg-face" x2=".9" y2=".42"><stop stop-color="#354246"/><stop offset=".58" stop-color="#647074"/><stop offset="1" stop-color="#929a99"/></linearGradient>
     <linearGradient id="kg-edge"><stop stop-color="#879e19"/><stop offset=".5" stop-color="#c1db38"/><stop offset="1" stop-color="#9cbb22"/></linearGradient>
    </defs>
    <g class="kostal-portrait fronius-portrait" data-model="${model}" data-view="front" data-finish="graphite-lime" transform="translate(79.25 7) scale(.3)">
     <path fill="url(#kg-edge)" d="M0 52Q2 31 28 16Q202 -16 377 16Q403 31 405 52V511Q403 532 377 547Q202 579 28 547Q2 532 0 511Z"/>
     <path fill="url(#kg-face)" d="M28 16Q202 -16 377 16L374 351Q202 373 31 351Z"/>
     <path fill="#39494e" d="M31 353Q202 375 374 353L370 548Q202 578 35 548Z"/>
     <g transform="translate(151 126)">
      <rect width="103" height="220" rx="20" fill="#233238" stroke="#91a0a1" stroke-width="2"/>
      <rect x="5" y="9" width="93" height="206" rx="17" fill="#415055"/>
      <circle cx="51" cy="51" r="36" fill="#172126" stroke="#829092" stroke-width="3"/>
      <rect x="42" y="19" width="18" height="64" rx="7" fill="#303e43" stroke="#758287" stroke-width="3"/>
      <rect x="17" y="112" width="69" height="60" rx="4" fill="#101719"/>
      <rect x="24" y="121" width="55" height="42" fill="#202b30"/>
      ${[0,1,2,3].map(i=>`<rect x="${17+i*18}" y="178" width="15" height="20" rx="3" fill="#121b20" stroke="#697476"/>`).join('')}
      <path d="M27 207h49" stroke="#9aa4a4" stroke-width="3"/>
     </g>
     <text x="202" y="389" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#c5cbcc">KOSTAL</text>
    </g>
    <g class="fronius-ac-symbol" transform="translate(140 196)"><path d="M-28 0h16m2 0q5-12 10 0t10 0m2 0h16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
  }
  const ENPHASE=Object.freeze(Object.fromEntries(['MC','AC','HC'].map(series=>{
    const code='IQ8'+series;
    return ['enphase_'+code.toLowerCase()+'_72_m_int',{code,name:'Enphase '+code+'-72-M-INT'}];
  })));
  function envoyTelemetry(h,c){
    const id=c.entity_envoy_inverter_power, s=typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)?h.states[id]:null;
    const r=h.entities?.[id],a=s?.attributes;
    // The primary inverter entity has a bare serial. Gateway and auxiliary IDs have key suffixes.
    const valid=s&&(!r?.platform||r.platform==='enphase_envoy')&&(!r?.unique_id||/^\d+$/.test(r.unique_id))
      &&a?.device_class==='power'&&(!a.state_class||a.state_class==='measurement');
    const watts=valid?goodwePower(h.states,id,true):null;
    return {watts,state:valid&&s.state==='unavailable'?'unavailable':'unknown',active:watts>0,measurementOnly:true};
  }
  function envoyPortrait(model){
    const lug=(x,y)=>`<g transform="translate(${x} ${y})"><rect width="22" height="22" rx="3" fill="#292a2c" stroke="#555"/><rect x="5" y="5" width="12" height="12" rx="2" fill="#111" stroke="#636466"/><circle cx="11" cy="11" r="4" fill="#808184"/></g>`;
    return `<svg class="fronius-svg" viewBox="0 0 280 210" aria-hidden="true">
      <defs><linearGradient id="iq-shell" x2="1" y2=".3"><stop stop-color="#616264"/><stop offset="1" stop-color="#303133"/></linearGradient></defs>
      <g class="envoy-portrait fronius-portrait" data-model="${model}" data-view="front" data-finish="black" transform="translate(69 7) scale(.75)">
        ${lug(24,17)}${lug(166,17)}${lug(6,177)}${lug(166,188)}
        <path d="M156 63h31v22h-31zm0 25h31v15h-31zm0 55h31v30h-31z" fill="#1c1d20" stroke="#494949" stroke-width="3"/>
        <path d="M171 66v16m6-16v16m-6 67v18m6-18v18" stroke="#3a3b3d" stroke-width="3"/>
        <path d="M53 3H151Q162 3 162 15V209Q162 221 150 221H44Q32 221 32 208V128C-10 114-8 51 37 50H53V15Q53 3 65 3Z" fill="url(#iq-shell)" stroke="#18191b" stroke-width="6" stroke-linejoin="round"/>
        <path d="M62 10H151V53H62ZM34 59V117M74 61h60M99 61v15" stroke="#252628" fill="none" stroke-width="4"/>
        <path d="M39 58H55V15Q55 5 67 5H149M37 132V205" stroke="#838487" fill="none" stroke-width="2"/>
        <g fill="#414244" stroke="#212224" stroke-width="2"><circle cx="54" cy="99" r="6"/><circle cx="118" cy="96" r="8"/><rect x="66" y="103" width="5" height="9" rx="2"/></g>
        <rect x="43" y="131" width="109" height="78" rx="4" fill="#333436" stroke="#727375"/>
        <circle cx="54" cy="141" r="3" fill="none" stroke="#da804c" stroke-width="2"/>
        <g fill="#ddd" font-family="sans-serif" font-weight="bold"><text x="61" y="144" font-size="7">ENPHASE</text><text x="53" y="157" font-size="10">${ENPHASE[model].code}</text></g>
        <path d="M96 136V203M48 161H146M48 168H90M48 174H90M48 180H90M48 186H90M48 192H87M103 168H146M103 174H146M103 180H140M103 186H146M103 192H139" stroke="#87888a" stroke-width="1.5"/>
      </g><path class="fronius-ac-symbol" d="M112 193h16q6-13 12 0t12 0h16" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  }
  const HOYMILES=Object.freeze(Object.fromEntries([600,700,800,900,1000].map(w=>[
    'hoymiles_hms_'+w+'_2t',{name:'Hoymiles HMS-'+w+'-2T'}
  ])));
  function hmsTelemetry(h,c){
    const id=c.entity_opendtu_inverter_power;
    const s=typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)?h.states[id]:null;
    const r=h.entities?.[id],a=s?.attributes;
    // OpenDTU assigns channel 0 to inverter AC and channels 1 and 2 to DC inputs.
    const valid=s&&(!r?.platform||r.platform==='mqtt')
      &&(!r?.unique_id||/^(114[43a6]|1410)[0-9a-f]{8}_ch0_Power$/i.test(r.unique_id))
      &&a?.device_class==='power'&&(!a.state_class||a.state_class==='measurement');
    const watts=valid?goodwePower(h.states,id,true):null;
    return {watts,state:valid&&s.state==='unavailable'?'unavailable':'unknown',active:watts>0,measurementOnly:true};
  }
  function hmsPortrait(model){
    const leads=(x,dir)=>`<g transform="translate(${x} 121) scale(${dir} 1)">
      <path d="M0 0H33M0 7H33" stroke="#222325" stroke-width="4"/>
      <path d="M24-4h15v2h6v5h-6v1H24zM27 3h15v2h6v5h-6v1H27z" fill="#18191c"/>
      <path d="M28-3v6m4-6v6m0 1v6m4-6v6" stroke="#56585c"/></g>`;
    const screws=[[66,50],[95,44],[140,44],[185,44],[214,50],[66,86],[214,86],[66,120],[214,120],[66,148],[95,154],[140,154],[185,154],[214,148]];
    return `<svg class="fronius-svg" viewBox="0 0 280 210" aria-hidden="true">
      <defs><linearGradient id="hms-face" x2=".8" y2="1"><stop stop-color="#bfc2c6"/><stop offset=".46" stop-color="#ececec"/><stop offset="1" stop-color="#b7babc"/></linearGradient></defs>
      <g class="hms-portrait fronius-portrait" data-model="${model}" data-view="front" data-finish="silver-black">
        <path fill="#222328" fill-rule="evenodd" d="M76 43V13Q76 9 80 9H90V24H96V9H184V24H190V9H200Q204 9 204 13V43ZM112 17H168Q172 17 172 21V35H108V21Q108 17 112 17Z"/>
        <path d="M82 12V39M198 12V39M101 12H179" stroke="#515254" fill="none" stroke-width="2"/>
        ${leads(62,-1)}${leads(218,1)}
        <path d="M216 58H242M218 90H244" stroke="#26272a" stroke-width="6" stroke-linecap="round"/>
        <path d="M219 51h8v14h-8zM237 52l15-3h18v18h-18l-15-3z" fill="#191a1e"/>
        <path d="M248 51v14m4-15v16m4-16v16m4-16v16" stroke="#4b4c50" stroke-width="2"/>
        <rect x="60" y="38" width="160" height="122" rx="9" fill="#27282a"/>
        <rect x="62" y="40" width="156" height="118" rx="7" fill="url(#hms-face)" stroke="#9ea0a3"/>
        <circle cx="197" cy="56" r="9" fill="#c0c1c2"/><circle cx="80" cy="142" r="6" fill="#bfc1c3"/>
        ${screws.map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="2.2" fill="#e4e5e6" stroke="#929599"/><path d="M-1.4 0h2.8M0-1.4v2.8" stroke="#696c71" stroke-width=".7"/></g>`).join('')}
      </g><path class="fronius-ac-symbol" d="M112 187h16q6-13 12 0t12 0h16" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  }
  const BASE_INVERTERS={...FRONIUS,...SOLAREDGE,...GOODWE,...SMA,...SOLAX};
  const INVERTER_MODELS=Object.freeze({...BASE_INVERTERS,...KOSTAL,...ENPHASE,...HOYMILES});
  const SOLAREDGE_STATUS_ALIASES=Object.freeze({i_status_off:'off',i_status_sleeping:'sleeping',i_status_starting:'starting',i_status_mppt:'producing',i_status_throttled:'throttled',i_status_shutting_down:'shutting_down',i_status_fault:'fault',i_status_standby:'standby'});
  const SOLAREDGE_STATUS=new Set(['fault','off','producing','shutting_down','sleeping','standby','starting','throttled']);
  function solarEdgeTelemetry(states,c){
    const power=String(c.entity_inverter_ac_power||'').startsWith('sensor.')?states[c.entity_inverter_ac_power]:null, unit=power?.attributes?.unit_of_measurement, raw=String(power?.state??'').trim(),units={W:1,kW:1000,MW:1000000};
    const w=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Object.hasOwn(units,unit)&&(!power?.attributes?.device_class||power.attributes.device_class==='power')?Number(raw)*units[unit]:null;
    const watts=w!==null&&Number.isFinite(w)?w:null, report=String(c.entity_inverter_status||'').startsWith('sensor.')?states[c.entity_inverter_status]?.state:null,status=String(report??'').trim().toLowerCase();
    const mapped=[c.entity_inverter_ac_power,c.entity_inverter_status].filter(Boolean),offline=mapped.length>0&&mapped.every(id=>states[id]?.state==='unavailable');
    const canonical=Object.hasOwn(SOLAREDGE_STATUS_ALIASES,status)?SOLAREDGE_STATUS_ALIASES[status]:status;
    const state=offline?'unavailable':SOLAREDGE_STATUS.has(canonical)?canonical:'unknown';
    // Real measured AC can pulse a neutral symbol. Do not infer PV origin, export, or battery direction.
    const active=watts!==null&&watts!==0&&(['producing','throttled'].includes(state)||(!c.entity_inverter_status&&!offline));
    return {watts,state,active};
  }
  function solarEdgePortrait(model){
    const m=SOLAREDGE[model],scale=Math.min(170/m.height,228/m.width),w=m.width*scale,h=m.height*scale,x=(280-w)/2,y=(184-h)/2,hub=m.kind==='hub',lcd=m.kind==='lcd';
    const screw=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="2.5" fill="#969a9c" stroke="#777c7c" stroke-width=".65"/><path d="M${x-1.3} ${y}h2.6M${x} ${y-1.3}v2.6" stroke="#474b4c" stroke-width=".55"/></g>`;
    const logo=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><text x="0" y="0" font-weight="700" fill="#282c2d" font-size="7.7">solar<tspan fill="#c32532">edge</tspan></text></g>`;
    const hd=(x,y)=>`<text x="${x}" y="${y}" font-size="7" fill="#527b7b" font-weight="700">HD <tspan font-weight="400" fill="#646b6c">wave</tspan></text>`;
    return `<svg class="fronius-svg solaredge-svg" viewBox="0 0 280 210" aria-hidden="true"><defs><linearGradient id="se-shell" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#d5d5d1"/><stop offset=".06" stop-color="#ececea"/><stop offset=".9" stop-color="#eaeae7"/><stop offset="1" stop-color="#bfc0be"/></linearGradient></defs>
      <g class="solaredge-portrait" data-model="${model}" transform="translate(${x.toFixed(3)} ${y.toFixed(3)})">
      ${hub?`<path d="M1 5Q${w/2} -3 ${w-1} 5V${h-4}Q${w*.75} ${h+2} 2 ${h-4}Z" fill="url(#se-shell)" stroke="#c2c2bd"/><path d="M5 5V${h-4}M${w-5} 5V${h-4}" stroke="#deded8" stroke-width=".8"/>
        ${[.04,.28,.52,.76,.98].map(t=>`<path d="M2 ${h*t}H${w-2}" stroke="#a1a4a1" stroke-width=".65"/>${screw(3,h*t)}${screw(w-3,h*t)}`).join('')}
        <rect x="${w/2-13}" y="${h*.83}" width="26" height="11" rx=".6" fill="#e7e7e4" stroke="#a4a5a0" stroke-width=".6"/>${logo(w/2-11,h*.83+7,.66)}<g fill="#4b5053">${[.2,.4,.6,.8].map(t=>`<rect x="${w*t-1.8}" y="${h}" width="3.6" height="4" rx=".6"/>`).join('')}</g>`:
        `<rect x="0" y="0" width="${w}" height="${h}" rx="8" fill="url(#se-shell)" stroke="#b1b1ae" stroke-width=".9"/>${[10,w-10].flatMap(xx=>[12,h/2,h-12].map(yy=>screw(xx,yy))).join('')}
        ${logo(21,lcd?19:h-19)}${hd(69,lcd?19:h-19)}${lcd?`<path d="M56 ${h*.46}H${w-39}Q${w-34} ${h*.46} ${w-37} ${h*.53}L${w-52} ${h*.79}Q${w-54} ${h*.82} ${w-61} ${h*.82}H44Q37 ${h*.82} 40 ${h*.76}L50 ${h*.51}Q52 ${h*.46} 56 ${h*.46}Z" fill="#dfdfdb" stroke="#b6b7b4"/><rect x="${w*.37}" y="${h*.50}" width="${w*.24}" height="${h*.12}" rx="1" fill="#222936" stroke="#747b7d"/><rect x="${w*.38}" y="${h*.51}" width="${w*.22}" height="${h*.10}" fill="#242a3f"/><g fill="#838785">${[0,1,2].map(i=>`<circle cx="${w*.64}" cy="${h*.52+i*5.5}" r="1.3"/>`).join('')}</g><g fill="#33393a">${[0,1,2,3].map(i=>`<circle cx="${w*.42+i*12}" cy="${h*.71}" r="3.5"/>`).join('')}</g>`:''}
        <g fill="#363a3a">${[.24,.46,.57,.78].map(t=>`<rect x="${w*t-5}" y="${h}" width="10" height="3.5" rx="1.1"/>`).join('')}</g>`}
      </g><g transform="translate(140 196)" class="fronius-ac-symbol"><path d="M-28 0h17m2 0q4-9 8 0t8 0m2 0h17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
  }
  const FRONIUS_STATUS = new Set(['bootloading','error','idle','ready','running','sleeping','standby','startup']);
  // An inverter AC power measurement is not site solar production, battery power or a meter direction.
  function froniusTelemetry(states,c) {
    const power=String(c.entity_inverter_ac_power||'').startsWith('sensor.')?states[c.entity_inverter_ac_power]:null;
    const unit=power?.attributes?.unit_of_measurement, raw=String(power?.state??'').trim(), units={W:1,kW:1000,MW:1000000};
    const w=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Object.hasOwn(units,unit)&&(!power?.attributes?.device_class||power.attributes.device_class==='power')?Number(raw)*units[unit]:null;
    const watts=w!==null&&Number.isFinite(w)?w:null;
    const report=String(c.entity_inverter_status||'').startsWith('sensor.')?states[c.entity_inverter_status]?.state:null, status=String(report??'').trim().toLowerCase();
    const mapped=[c.entity_inverter_ac_power,c.entity_inverter_status].filter(Boolean);
    const offline=mapped.length>0&&mapped.every(id=>states[id]?.state==='unavailable');
    const state=offline?'unavailable':FRONIUS_STATUS.has(status)?status:'unknown';
    // A true measurement can pulse a neutral AC glyph; never imply PV origin, export or battery charge.
    // Explicit contradictory/unknown status stops motion. A status report alone never creates power.
    const active=watts!==null&&watts!==0&&(state==='running'||(!c.entity_inverter_status&&!offline));
    return {watts,state,active};
  }
  function froniusPortrait(model) {
    const m=FRONIUS[model], h=170,w=h*m.width/m.height,x=(280-w)/2,y=7;
    const logo=(cx,cy,scale=1)=>`<g transform="translate(${cx} ${cy}) scale(${scale})"><ellipse cx="0" cy="0" rx="21" ry="5.6" fill="#cc1728"/><text y="2" fill="#fff" font-size="7.5" font-style="italic" font-weight="700" text-anchor="middle">Fronius</text></g>`;
    const bolt=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.65" fill="#969797" stroke="#c8c9c9" stroke-width=".5"/>`;
    const port=(x,y)=>`<rect x="${x}" y="${y}" width="5" height="4" rx="1" fill="#171a1c"/>`;
    return `<svg class="fronius-svg" viewBox="0 0 280 210" aria-hidden="true"><defs><linearGradient id="fronius-shell" x1="0" y1="0" x2="1" y2=".15"><stop stop-color="#c6c7c8"/><stop offset=".15" stop-color="#e8e8e7"/><stop offset=".8" stop-color="#efeeed"/><stop offset="1" stop-color="#bcbdbd"/></linearGradient><linearGradient id="fronius-band" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#465155"/><stop offset="1" stop-color="#263136"/></linearGradient><pattern id="fronius-grille" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#222629"/><path d="M0 1.5H3M1.5 0V3" stroke="#62676b" stroke-width=".55"/></pattern></defs>
      <g class="fronius-portrait" data-model="${model}" transform="translate(${x.toFixed(3)} ${y})">
      ${m.kind==='snap'?`<path d="M14 0H${w-14}L${w-3} 10Q${w} 14 ${w} 22V${h-18}Q${w} ${h} ${w-19} ${h}H19Q0 ${h} 0 ${h-18}V22Q0 14 3 10Z" fill="url(#fronius-shell)" stroke="#9c9e9e" stroke-width=".8"/>
        <path d="M14 1L9 11V${h-25} M${w-14} 1L${w-9} 11V${h-25}" fill="none" stroke="#f5f5f3" stroke-opacity=".6"/>
        <path d="M1 ${h-28}H${w-1}V${h-18}Q${w-1} ${h} ${w-19} ${h}H19Q1 ${h} 1 ${h-18}Z" fill="url(#fronius-band)"/>
        ${logo(w/2,h*.47)}${[12,w-12].flatMap(xx=>[h*.29,h*.74,h*.92].map(yy=>bolt(xx,yy))).join('')}
        <g class="fronius-lcd"><rect x="16" y="${h*.69}" width="28" height="22" rx="1.5" fill="#62696b" stroke="#8d9595"/><rect x="22" y="${h*.69+3}" width="17" height="11" rx=".8" fill="#31433b" stroke="#27332d"/>${[0,1,2].map(i=>`<circle cx="19" cy="${h*.69+4+i*3.3}" r=".8" fill="#262a2a"/>`).join('')}${[0,1,2,3].map(i=>`<rect x="${21+i*4.6}" y="${h*.69+16}" rx=".7" width="3.5" height="3.3" fill="#3b4245"/>`).join('')}</g><text x="${w-12}" y="${h-33}" fill="#c51e30" text-anchor="end" font-size="6.4" font-weight="700">FRONIUS ${m.family}</text>`:
      m.kind==='gen24'?`<rect width="${w}" height="${h}" rx="13" fill="url(#fronius-shell)" stroke="#bbbdbd"/><rect x="14" y="11" width="${w-28}" height="${h-28}" rx="10" fill="#eeedec" stroke="#d6d5d4"/>
        <circle cx="${w/2}" cy="${h*.405}" r="22" fill="url(#fronius-grille)" stroke="#343838"/><circle cx="25" cy="${h*.59}" r="8" fill="#303338" stroke="#b8bbbc" stroke-width="1.3"/><path d="M20 ${h*.59+2}h10v-4H20z" fill="#929397"/>
        <path d="M14 ${h*.72}H${w-14}V${h-25}Q${w-14} ${h-17} ${w-23} ${h-17}H23Q14 ${h-17} 14 ${h-25}Z" fill="#373a42"/>
        <rect x="${w/2-12}" y="${h*.72-1}" width="24" height="3" rx="1.5" fill="#d9d9d9" stroke="#94999a"/>${logo(w/2,h*.82,.67)}<text x="${w-20}" y="${h-24}" fill="#f3f0ee" text-anchor="end" font-size="5.7" font-weight="600">${m.family}</text>${bolt(24,h-6)}${bolt(w-24,h-6)}${port(w*.58,h)}${port(w*.72,h)}`:
      `<rect width="${w}" height="${h}" rx="11" fill="url(#fronius-shell)" stroke="#a7a8a9"/><rect x="12" y="10" width="${w-24}" height="${h*.58-10}" rx="6" fill="#e4e4e3" stroke="#bfc1c3"/>${logo(w/2,h*.27)}
        <rect x="12" y="${h*.57}" width="${w-24}" height="4" fill="#53585c"/>${Array.from({length:Math.floor((w-24)/2)},(_,i)=>`<path d="M${12+i*2} ${h*.57}v4" stroke="#b0b3b5" stroke-width=".65"/>`).join('')}
        <rect x="14" y="${h*.65}" width="${w-28}" height="${h*.24}" rx="4" fill="#26343b"/><path d="M${w/2-11} ${h*.65}h22" stroke="#dad9d7" stroke-width="2.4" stroke-linecap="round"/><circle cx="${w/2}" cy="${h*.65}" r="2.2" stroke="#d5d5d5" fill="#33383c"/><text x="${w-22}" y="${h*.86}" fill="#dce2e4" text-anchor="end" font-size="6.2" font-weight="600">Verto</text>${[15,w/2,w-15].map(xx=>bolt(xx,h-7)).join('')}${port(13,h)}${port(w-18,h)}`}
      </g>
      <g transform="translate(140 196)" class="fronius-ac-symbol"><path d="M-28 0h17m2 0q4-9 8 0t8 0m2 0h17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g>
    </svg>`;
  }

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.autonomous .badge{background:color-mix(in srgb,#2fbf71 22%,transparent);color:#2fbf71}
.injecting .badge{background:color-mix(in srgb,#ffb300 24%,transparent);color:#e0a000}
.offgrid .badge{background:color-mix(in srgb,#ff9800 24%,transparent);color:#e07b00}
.pill.alert rect,.night .pill.alert rect{stroke:#ff9800;stroke-width:1.6}
.drawing .badge{background:color-mix(in srgb,#8c6cf0 22%,transparent);color:#8c6cf0}
svg{display:block;width:100%;max-width:calc(100% * var(--illus-scale,1));height:auto;margin:6px auto 0;border-radius:12px;cursor:pointer}
/* Fronius standalone display: the AC glyph is symbolic, not a physical lamp or fan. */
.fronius-card .head{display:grid;grid-template-columns:minmax(0,1fr);gap:3px;align-items:start}
.fronius-card .title{min-width:0;min-height:2.6em;line-height:1.3;overflow-wrap:anywhere}
.fronius-card .badge{justify-self:start}
.goodwe-card .head{grid-template-rows:auto minmax(36px,auto)}
.goodwe-card .badge{grid-row:2;grid-column:1;max-width:100%;box-sizing:border-box;white-space:normal;overflow-wrap:anywhere;align-self:start;line-height:1.3}
/* Reserve the tallest possible genuine GoodWe status at this width and font.
 * A wrapping native report must never move the physical device portrait. */
.goodwe-card .gw-badge-size{visibility:hidden;pointer-events:none}
.goodwe-card .title,.solaredge-card .title{display:block;-webkit-line-clamp:unset;overflow:visible}
.hms-card .title,.envoy-card .title,.kostal-card .title,.solaredge-card .title,.sma-card .title{display:block;-webkit-line-clamp:unset;overflow:visible}
.hms-card .badge,.envoy-card .badge,.kostal-card .badge,.sma-card .badge{white-space:normal;overflow-wrap:anywhere;max-width:100%;box-sizing:border-box}
.solax-card .title,.solaredge-card .title{display:block;-webkit-line-clamp:unset;overflow:visible}
.fronius-svg{max-width:calc(280px * var(--illus-scale,1));overflow:visible}
.fronius-card .fronius-ac-symbol{color:#9aa1a9;opacity:.3}
.fronius-card.fronius-active .fronius-ac-symbol{color:#29a6da;opacity:1;animation:shpulse 1.2s ease-in-out infinite}
.fronius-card.fronius-fault .badge,.fronius-card.fronius-error .badge{background:color-mix(in srgb,#d64242 20%,transparent);color:#d64242}
.fronius-card.fronius-producing .badge,.fronius-card.fronius-throttled .badge,.fronius-card.fronius-running .badge{background:color-mix(in srgb,#29a6da 20%,transparent);color:#29a6da}
.fronius-card.fronius-unavailable .goodwe-portrait,.fronius-card.fronius-unavailable .solax-portrait,.fronius-card.fronius-unavailable .sma-portrait,.fronius-card.fronius-unavailable .solaredge-portrait,.fronius-card.fronius-unavailable .fronius-portrait{opacity:.56}
@media(prefers-reduced-motion:reduce){.fronius-card *,.fronius-card *::before,.fronius-card *::after{animation:none!important;transition:none!important}}
/* ciel : clair le jour, bleu nuit la nuit */
.sky{transition:fill 1s}.night .sky{fill:#1b2440}
.sun{transition:opacity 1s}.night .sun{opacity:0}.moon{opacity:0;transition:opacity 1s}.night .moon{opacity:1}
.stars{opacity:0}.night .stars{opacity:.8}
.ray{transform-box:fill-box;transform-origin:center;animation:shspin 24s linear infinite}
.night .win{fill:#ffd36b}
/* câbles : gris au repos, couleur de la source quand l'énergie circule */
.cable{fill:none;stroke:#c3cad3;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;transition:stroke .4s}
.cable.on{stroke-width:3.4}
.dot{filter:drop-shadow(0 0 3px currentColor)}
/* panneaux : reflet qui balaie quand ça produit */
.glint{opacity:0}.producing .glint{opacity:.55;animation:shglint 3.2s ease-in-out infinite}
.cell{transition:fill .6s}
/* batterie : niveau, voyant */
.blevel{transition:height .8s,y .8s,fill .4s}
/* étiquettes (légendes dynamiques) */
.pill rect{fill:#fff;stroke:rgba(0,0,0,.08)}.pill text{font:600 10px system-ui,-apple-system,Roboto,sans-serif;fill:#26313d}
.pill .k{font-weight:500;fill:#6b7784}
.night .pill rect{fill:#2a3350;stroke:rgba(255,255,255,.12)}.night .pill text{fill:#f1f4f8}.night .pill .k{fill:#aab4c2}
.pill.off{opacity:.55}
.lamp{opacity:0;transition:opacity .4s}.home-on .lamp{opacity:1}
.heat{opacity:0;transition:opacity .4s}.wh-on .heat{opacity:1;animation:shpulse 1.6s ease-in-out infinite}
/* pompe à chaleur : le ventilateur de l'unité extérieure tourne quand elle consomme */
.hpfan{transform-box:fill-box;transform-origin:center}.hp-on .hpfan{animation:shspin 1.1s linear infinite}
.evled{fill:#9aa3ad}.ev-on .evled{fill:#38a8ff;filter:drop-shadow(0 0 3px #38a8ff);animation:shpulse 1.4s ease-in-out infinite}
.hide{display:none}
/* tuiles */
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.solax-card .tiles{grid-template-columns:repeat(auto-fit,minmax(105px,1fr))}
.fronius-card .tile .l span{white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere}
.tile .s{font-size:10px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.hide,.tiles.hide{display:none}
.noanim *{animation:none!important}
@keyframes shspin{to{transform:rotate(360deg)}}
@keyframes shpulse{50%{opacity:.45}}
@keyframes shglint{0%{transform:translateX(-60px)}60%,100%{transform:translateX(120px)}}
`;

  // panneaux solaires sur le pan de toit (trapèze vu de face) : grille de 2 × 5 modules par interpolation bilinéaire
  const ROOF = { tl: [158, 64], tr: [272, 64], bl: [120, 116], br: [310, 116] };
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const at = (u, v) => lerp(lerp(ROOF.tl, ROOF.tr, u), lerp(ROOF.bl, ROOF.br, u), v);
  const PANELS = (() => {
    const cols = 5, rows = 2, mu = .08, mv = .12, gu = .02, gv = .06, out = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const u0 = mu + c * ((1 - 2 * mu + gu) / cols), u1 = u0 + (1 - 2 * mu + gu) / cols - gu;
      const v0 = mv + r * ((1 - 2 * mv + gv) / rows), v1 = v0 + (1 - 2 * mv + gv) / rows - gv;
      const p = [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
      // lignes des cellules (3 horizontales, 2 verticales) pour l'aspect « module »
      const lines = [];
      for (let k = 1; k < 3; k++) { const a = at(u0 + (u1 - u0) * k / 3, v0), b = at(u0 + (u1 - u0) * k / 3, v1); lines.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`); }
      for (let k = 1; k < 4; k++) { const a = at(u0, v0 + (v1 - v0) * k / 4), b = at(u1, v0 + (v1 - v0) * k / 4); lines.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`); }
      out.push(`<path class="cell" d="M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z" fill="url(#shpv)" stroke="#9fb4c8" stroke-width=".8"/><path d="${lines.join('')}" stroke="#5d7a96" stroke-width=".35" opacity=".8"/>`);
    }
    return out.join('');
  })();

  // tracés des câbles (le sens « avant » va du premier au dernier point)
  const PATHS = {
    solar: 'M215 110 V134',                    // panneaux → tableau
    home: 'M204 146 H182',                     // tableau → pièce de vie (fenêtre gauche)
    battery: 'M204 154 H186 V200 H74',         // tableau → batterie (le long du sol)
    grid: 'M226 158 V184 H302 V132 L372 70',   // tableau → réseau (poteau)
    ev: 'M222 158 V198 H332',                  // tableau → borne
    water: 'M226 146 H254',                    // tableau → chauffe-eau (fenêtre droite)
    heatpump: 'M204 150 H192 V174 H116',       // tableau → pompe à chaleur (sous la fenêtre gauche, unité sur le mur gauche)
  };

  // une à trois batteries côte à côte (zone x = 6 à 74) ; chaque batterie a son niveau, son éclair de charge et, si plusieurs, son pourcentage
  const BATTS = (n) => {
    const span = 68, gap = n > 1 ? 4 : 0, w = n === 1 ? 34 : (span - gap * (n - 1)) / n, x0 = n === 1 ? 40 : 6, out = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (w + gap), pad = n === 1 ? 6 : 4, iw = w - 2 * pad, cx = x + w / 2;
      out.push(`<g><rect x="${x.toFixed(1)}" y="146" width="${w.toFixed(1)}" height="62" rx="5" fill="url(#shbatt)" stroke="#aab4bf"/>
    <rect x="${(x + pad).toFixed(1)}" y="156" width="${iw.toFixed(1)}" height="44" rx="3" fill="#dfe5ea"/><rect class="blevel" data-i="${i}" x="${(x + pad).toFixed(1)}" y="200" width="${iw.toFixed(1)}" height="0" rx="3" fill="#2fbf71"/>
    <rect x="${(cx - 5).toFixed(1)}" y="150" width="10" height="2.4" rx="1.2" fill="#9aa3ad"/>
    <path class="bbolt" data-i="${i}" d="M0 0l-5 9h4l-2 7 6-10h-4z" transform="translate(${(cx).toFixed(1)} 166)" fill="#fff" opacity=".9"/>
    ${n > 1 ? `<text class="bsoc" data-i="${i}" x="${cx.toFixed(1)}" y="190" text-anchor="middle" font-size="8" font-weight="700" fill="#4b5560"></text>` : ''}</g>`);
    }
    return out.join('');
  };

  const SCENE = () => `<svg viewBox="0 0 400 226" role="img">
  <defs>
    <linearGradient id="shsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe8ff"/><stop offset="1" stop-color="#f2f8ff"/></linearGradient>
    <linearGradient id="shpv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b4a73"/><stop offset=".55" stop-color="#1c3252"/><stop offset="1" stop-color="#2f5687"/></linearGradient>
    <linearGradient id="shroof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b65a3c"/><stop offset="1" stop-color="#8f4027"/></linearGradient>
    <linearGradient id="shwall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf6ee"/><stop offset="1" stop-color="#efe6d8"/></linearGradient>
    <linearGradient id="shbatt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9edf1"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dfe5"/></linearGradient>
    <linearGradient id="shglint" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="shroofclip"><path d="M${ROOF.tl.join(' ')}L${ROOF.tr.join(' ')}L${ROOF.br.join(' ')}L${ROOF.bl.join(' ')}Z"/></clipPath>
  </defs>
  <rect class="sky" width="400" height="226" fill="url(#shsky)"/>
  <g class="stars" fill="#fff">${[[30, 20], [70, 46], [110, 18], [300, 24], [340, 48], [250, 14], [180, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>
  <g class="sun"><g class="ray" stroke="#ffc533" stroke-width="2.2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="44" y1="14" x2="44" y2="19" transform="rotate(${a} 44 36)"/>`).join('')}</g><circle cx="44" cy="36" r="12" fill="#ffc533"/></g>
  <path class="moon" d="M50 24a13 13 0 1 0 8 22a11 11 0 1 1 -8 -22z" fill="#f4e7b5"/>
  <!-- sol -->
  <rect y="208" width="400" height="18" fill="#cfe3b4"/><rect y="208" width="400" height="3" fill="#b5d095"/>
  <!-- maison : murs, toit, panneaux -->
  <rect x="120" y="116" width="190" height="94" fill="url(#shwall)" stroke="#d9ccb8"/>
  <path d="M104 118 L158 62 L272 62 L326 118 Z" fill="url(#shroof)"/><path d="M104 118 L326 118" stroke="#7b3720" stroke-width="3" stroke-linecap="round"/>
  ${PANELS}
  <g clip-path="url(#shroofclip)"><rect class="glint" x="120" y="60" width="40" height="60" fill="url(#shglint)" transform="skewX(-20)"/></g>
  <!-- fenêtre gauche (pièce de vie, lampe) et fenêtre droite (chauffe-eau) -->
  <rect class="win" x="136" y="140" width="46" height="32" rx="2" fill="#dbe9f5" stroke="#b8c7d4"/><path d="M159 140v32M136 156h46" stroke="#b8c7d4"/>
  <g class="lamp"><path d="M159 141v5" stroke="#6b7784"/><path d="M153 146h12l-3 5h-6z" fill="#ffcf5a"/><circle cx="159" cy="154" r="9" fill="#ffd36b" opacity=".35"/></g>
  <rect class="win" x="254" y="140" width="40" height="32" rx="2" fill="#dbe9f5" stroke="#b8c7d4"/>
  <g class="whg"><rect x="266" y="142" width="16" height="28" rx="7" fill="#f7f9fb" stroke="#aab4bf"/><circle cx="274" cy="153" r="3.2" fill="none" stroke="#7b8794" stroke-width=".9"/>
    <rect class="heat" x="268" y="161" width="12" height="6" rx="3" fill="#ff7043"/></g>
  <!-- porte -->
  <rect x="190" y="172" width="22" height="38" rx="2" fill="#a8744f"/><circle cx="207" cy="191" r="1.3" fill="#f1d9a6"/>
  <!-- tableau électrique / onduleur -->
  <rect x="204" y="134" width="22" height="24" rx="3" fill="#ffffff" stroke="#9aa3ad"/><path d="M209 141h12M209 146h12M209 151h7" stroke="#c3cad3" stroke-width="1.6" stroke-linecap="round"/><circle cx="221" cy="151" r="1.5" fill="#2fbf71"/>
  <!-- compteur (Linky) sur le mur droit -->
  <rect x="296" y="166" width="12" height="16" rx="2" fill="#e8f3d8" stroke="#9ab27a"/><rect x="298.5" y="169" width="7" height="4" rx="1" fill="#2c3a22"/>
  <!-- batterie(s) de stockage : dessinées dynamiquement (battery_count) -->
  <g class="batt" id="battg"></g>
  <!-- pompe à chaleur : unité extérieure sur équerres, contre le mur gauche -->
  <g class="hpg"><path d="M112 172 V178 M86 172 V178 M84 178 H118" stroke="#8a939c" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="80" y="146" width="38" height="27" rx="2.5" fill="#f4f6f8" stroke="#a9b2bb"/><circle cx="94" cy="159.5" r="10" fill="#e2e7ec" stroke="#b9c1c9"/>
    <g class="hpfan" fill="#7d8893"><path d="M94 159.5 Q90 151 96 151.5Z"/><path d="M94 159.5 Q102.5 156 101.5 162Z"/><path d="M94 159.5 Q93 168.5 87.5 164.5Z"/><circle cx="94" cy="159.5" r="1.8"/></g>
    <path d="M94 150 V169 M84.5 159.5 H103.5 M87.5 153 L100.5 166 M100.5 153 L87.5 166" stroke="#b9c1c9" stroke-width=".5"/>
    <path d="M108 151 H115 M108 154 H115 M108 157 H115 M108 160 H115 M108 163 H115 M108 166 H115" stroke="#c3cad3" stroke-width="1"/></g>
  <!-- borne de recharge -->
  <g class="evg"><rect x="330" y="164" width="16" height="44" rx="3" fill="#3a4047"/><rect x="332" y="168" width="12" height="20" rx="2" fill="#f2f4f6"/><rect class="evled" x="335.5" y="171" width="5" height="10" rx="2"/>
    <path d="M346 186c8 2 8 12 0 14" fill="none" stroke="#2b3036" stroke-width="2"/></g>
  <!-- poteau électrique (réseau) -->
  <g class="pole"><rect x="369" y="60" width="6" height="150" fill="#8d6e55"/><rect x="352" y="64" width="40" height="5" rx="1.5" fill="#7a5d47"/>
    ${[356, 372, 388].map((x) => `<rect x="${x - 2}" y="58" width="4" height="7" rx="1.5" fill="#cfd8e3"/>`).join('')}
    <path d="M388 60 Q396 66 404 62M356 60 Q348 66 340 64" stroke="#55606b" stroke-width=".8" fill="none"/></g>
  <!-- câbles et flux -->
  ${Object.entries(PATHS).map(([k, d]) => `<path id="fp-${k}" class="cable c-${k}" d="${d}"/>`).join('')}
  <g id="dots"></g>
  <!-- légendes dynamiques -->
  ${[['solar', 215, 44], ['battery', 57, 132], ['grid', 344, 44]].map(([k, x, y]) =>
    `<g class="pill p-${k}" transform="translate(${x} ${y})"><rect x="-27" y="-9" width="54" height="16" rx="8"/><text class="k" x="0" y="-12" text-anchor="middle" font-size="8"></text><text class="v" x="0" y="2.5" text-anchor="middle"></text></g>`).join('')}
  ${[['home', 159, 128, 'M2 7l5-4.5 5 4.5v5H8.5V9h-3v3H2z'], ['water', 274, 128, 'M7 1.5C4.4 4.8 3 6.8 3 8.5a4 4 0 0 0 8 0c0-1.7-1.4-3.7-4-7z'], ['ev', 338, 217, 'M8 1L3.5 7.5h3l-1 4.5L10 5.5H7z'], ['heatpump', 99, 186, 'M7 7Q3.5 1 8.5 1.8ZM7 7Q13.5 6.5 11.5 11ZM7 7Q5 13.5 2 9.5Z'], ['backup', 274, 156, 'M7 1.5L2.5 3.5V7c0 2.6 1.9 4.4 4.5 5.5 2.6-1.1 4.5-2.9 4.5-5.5V3.5z']].map(([k, x, y, ic]) =>
    `<g class="pill p-${k}" transform="translate(${x} ${y})"><rect x="-27" y="-8" width="54" height="15" rx="7.5"/><path d="${ic}" fill="#ffb300" transform="translate(-24 -6.5)"/><text class="k" x="0" y="0" font-size="0"></text><text class="v" x="5" y="3" text-anchor="middle"></text></g>`).join('')}
</svg>`;

  const TILES = [['production', 'mdi:solar-power-variant'], ['consumption', 'mdi:home-lightning-bolt-outline'], ['selfuse', 'mdi:solar-power'], ['battery', 'mdi:home-battery-outline'], ['grid', 'mdi:transmission-tower'], ['ev', 'mdi:ev-station'], ['water', 'mdi:water-boiler'], ['heatpump', 'mdi:heat-pump-outline'], ['backup', 'mdi:shield-home-outline'], ['batttime', 'mdi:timer-sand']];

  class ApplianceSolarHouseCard extends HTMLElement {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const S = (hass && hass.states) || {}, ids = Object.keys(S), pw = (i) => i.startsWith('sensor.') && (S[i].attributes || {}).device_class === 'power';
      return { entity_solar: ids.find((i) => pw(i) && /(solar|pv|photo|production|onduleur|inverter)/i.test(i)) || '',
        entity_grid: ids.find((i) => pw(i) && /(grid|reseau|linky|net)/i.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      c=vicConfig(c);
      this._c = { max_power: 6000, show_tiles: true, ...c };
      if(Object.hasOwn(INVERTER_MODELS,this._c.model)){
        if(Object.hasOwn(ENPHASE,c.model)||Object.hasOwn(HOYMILES,c.model)){
          this._c.entity_inverter_ac_power=Object.hasOwn(HOYMILES,c.model)?c.entity_opendtu_inverter_power:c.entity_envoy_inverter_power;
          this._c.entity_inverter_status=undefined;
        }
        // Only explicit monitor entities and display settings. Never let an old site config add controls.
        this._c.extra_controls=[];this._c.extra_tiles=[];
        this._c.tap_action=undefined;this._c.hold_action=undefined;this._c.double_tap_action=undefined;
      }
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // puissance d'une entité en W (kW et MW convertis), NaN si absente ou indisponible
    _w(id) {
      const s = id && this._hass.states[id];
      if (!s || /^(unavailable|unknown|none|)$/i.test(String(s.state))) return NaN;
      const v = parseFloat(String(s.state).replace(',', '.')); if (!isFinite(v)) return NaN;
      const u = String((s.attributes && s.attributes.unit_of_measurement) || 'W').trim();
      return v * ({ kW: 1000, MW: 1e6, mW: 1e-3 }[u] || 1);
    }
    _fmt(w) {
      if (!isFinite(w)) return '--';
      const loc = window.applianceLocale(this._c, this._hass), a = Math.abs(w);
      return a >= 1000 ? `${(w / 1000).toLocaleString(loc, { maximumFractionDigits: a >= 10000 ? 1 : 2, minimumFractionDigits: 1 })} kW` : `${Math.round(w).toLocaleString(loc)} W`;
    }

    // durée avant batterie vide (décharge, jusqu'au seuil battery_min_soc) ou pleine (charge, jusqu'à 100 %), d'après le niveau, la capacité (kWh) et la puissance ; NaN si inconnue
    _hours(v, chg, dis) {
      const c = this._c, cap = Number(String(c.battery_capacity ?? '').replace(',', '.')), minSoc = Math.max(0, Math.min(99, Number(c.battery_min_soc) || 0));
      if (!(cap > 0) || !isFinite(v.soc) || !(chg || dis)) return NaN;
      const kwh = dis ? cap * Math.max(0, v.soc - minSoc) / 100 : cap * Math.max(0, 100 - v.soc) / 100;
      return kwh / (Math.abs(v.batt) / 1000);
    }
    _dur(h) {
      if (!isFinite(h)) return '--';
      const m = Math.round(h * 60);
      if (m < 60) return `${m} min`;
      if (m >= 48 * 60) return '> 48 h';
      return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
    }

    // mode secours / hors réseau (EPS) : capteur binaire (on / true) ou texte d'onduleur (off_grid, island, eps…)
    _off(id) { const s = id && this._hass.states[id]; return !!s && /^(on|true|off_grid|offgrid|island|islanding|eps|backup|active)$/i.test(String(s.state).trim()); }

    // bilan des puissances (W) ; les entités manquantes valent 0, la consommation est calculée si elle n'est pas fournie
    _compute() {
      const c = this._c, z = (v) => (isFinite(v) ? v : 0);
      const sol = Math.max(0, z(this._w(c.entity_solar)));
      // puissance d'une batterie (+ = charge) : capteur signé entity_battery[_i]_power (battery_invert inverse le signe), sinon deux capteurs
      // séparés entity_battery[_i]_charge / entity_battery[_i]_discharge (toujours positifs) → charge − décharge
      const key = (i, k) => (i === 1 ? c[`entity_battery_${k}`] : c[`entity_battery_${i}_${k}`]);
      const bw = (i) => {
        let w = this._w(key(i, 'power')); if (isFinite(w) && c.battery_invert) w = -w;
        const ch = key(i, 'charge'), di = key(i, 'discharge');
        if (!isFinite(w) && (ch || di)) { const a = this._w(ch), b = this._w(di); if (isFinite(a) || isFinite(b)) w = Math.abs(z(a)) - Math.abs(z(b)); }
        return w;
      };
      let batt = bw(1);
      let grid = this._w(c.entity_grid); if (isFinite(grid) && c.grid_invert) grid = -grid;
      if (!isFinite(grid) && (c.entity_grid_import || c.entity_grid_export)) grid = z(this._w(c.entity_grid_import)) - z(this._w(c.entity_grid_export));
      const ev = Math.max(0, z(this._w(c.entity_ev))), wh = Math.max(0, z(this._w(c.entity_water_heater))), hp = Math.max(0, z(this._w(c.entity_heat_pump)));
      let home = this._w(c.entity_home);
      // une consommation ne peut pas être négative (pince ampèremétrique qui oscille autour de 0…) : négatif = 0, sauf show_negative: true (valeur affichée avec son signe)
      if (isFinite(home) && !c.show_negative) home = Math.max(0, home);
      // consommation calculée : production + soutirage + décharge − injection − charge − borne − ballon − pompe à chaleur
      if (!isFinite(home)) home = Math.max(0, sol + z(grid) - z(batt) - ev - wh - hp);
      // plusieurs batteries (battery_count, 1 à 3) : soit chacune a ses entités (entity_battery_2_power / _soc…), la puissance totale est alors la somme
      // et le niveau la moyenne ; soit elles reflètent toutes les entités uniques (capteurs combinés)
      const MAXB = 3, inv = (x) => (isFinite(x) && c.battery_invert ? -x : x), socOf = (id) => { const st = id && this._hass.states[id]; const x = st ? parseFloat(st.state) : NaN; return x; };
      const idx = [2, 3].filter((i) => ['power', 'soc', 'charge', 'discharge'].some((k) => c[`entity_battery_${i}_${k}`]));
      const own = idx.length > 0, nb = Math.max(1, Math.min(MAXB, Math.round(Number(c.battery_count)) || 1, MAXB));
      const count = own ? Math.max(nb, ...idx) : nb;
      const bats = [];
      for (let i = 1; i <= count; i++) {
        const pid = i === 1 ? c.entity_battery_power : c[`entity_battery_${i}_power`], sid = i === 1 ? c.entity_battery_soc : c[`entity_battery_${i}_soc`];
        const w = own ? bw(i) : batt, sc = own ? socOf(sid) : socOf(c.entity_battery_soc);
        bats.push({ w, soc: sc });
      }
      if (own) { const ws = bats.map((x) => x.w).filter(isFinite); if (ws.length) batt = ws.reduce((x, y) => x + y, 0); }
      const socs = bats.map((x) => x.soc).filter(isFinite);
      const soc = socs.length ? socs.reduce((x, y) => x + y, 0) / socs.length : NaN;
      const carS = c.entity_car_soc && this._hass.states[c.entity_car_soc], car = carS ? parseFloat(carS.state) : NaN;
      const sun = this._hass.states['sun.sun'];
      const night = sun ? sun.state === 'below_horizon' : sol < THR;
      return { sol, batt, grid, ev, wh, hp, home, soc, car, night, bats, hasBatt: !!(c.entity_battery_power || c.entity_battery_charge || c.entity_battery_discharge || c.entity_battery_soc || bats.some((x) => isFinite(x.w) || isFinite(x.soc))), hasGrid: isFinite(grid), hasEv: !!(c.entity_ev || c.entity_car_soc), hasWh: !!c.entity_water_heater, hasHp: !!c.entity_heat_pump };
    }

    _buildFronius() {
      const root=this.shadowRoot||this.attachShadow({mode:'open'}), model=this._c.model;
      const sx=SOLAX[model],keys=sx?sxFields(sx).filter(k=>!sxIsPV(k)||this._c['entity_'+k]):['inverter_ac_power',...(Object.hasOwn(GOODWE,model)&&this._c.entity_inverter_pv_power?['inverter_pv_power']:[])];
      const tile=k=>`<div class="tile" data-k="${k}"><div class="l"><ha-icon icon="${sxIsPV(k)?'mdi:solar-power':'mdi:sine-wave'}"></ha-icon><span class="lbl"></span></div><div class="v"></div><div class="s"></div></div>`;
      const gw=GOODWE[model], gwLabels=gw&&this._c.show_status!==false
        ? [...new Set([...Object.keys(GW_MODES[gw.protocol]).flatMap(v=>[v,v.toUpperCase(),v.replace(/\b\w/g,ch=>ch.toUpperCase())]),...['unknown','unavailable','fault','standby','running'].map(v=>this._t('inverter_'+v))])]
        : [];
      const gwReserve=gwLabels.map(label=>`<span class="badge gw-badge-size" aria-hidden="true">${esc(label)}</span>`).join('');
      root.innerHTML=`<style>${CSS}</style><ha-card class="fronius-card"><div class="head"><div class="title" id="shtitle"></div><div class="badge" id="shbadge"></div>${gwReserve}</div>${Object.hasOwn(HOYMILES,model)?hmsPortrait(model):Object.hasOwn(ENPHASE,model)?envoyPortrait(model):Object.hasOwn(KOSTAL,model)?kostalPortrait(model):sx?solaxPortrait(model):Object.hasOwn(GOODWE,model)?goodwePortrait(model):Object.hasOwn(SMA,model)?smaPortrait(model):Object.hasOwn(SOLAREDGE,model)?solarEdgePortrait(model):froniusPortrait(model)}<div class="tiles" id="shtiles">${keys.map(tile).join('')}</div></ha-card>`;
      const sensorId=id=>typeof id==='string'&&id.startsWith('sensor.');
      root.querySelector('svg').addEventListener('click',()=>this._more([...keys.map(k=>this._c['entity_'+k]),this._c.entity_inverter_status].find(sensorId)));
      root.querySelectorAll('.tile').forEach(el=>el.addEventListener('click',()=>{const id=this._c['entity_'+el.dataset.k];if(sensorId(id))this._more(id);}));
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;
    }
    _renderFronius() {
      if(!this._built)this._buildFronius();const c=this._c,r=this._root,t=Object.hasOwn(HOYMILES,c.model)?hmsTelemetry(this._hass,c):Object.hasOwn(ENPHASE,c.model)?envoyTelemetry(this._hass,c):Object.hasOwn(KOSTAL,c.model)?kostalTelemetry(this._hass,c):Object.hasOwn(SOLAX,c.model)?solaxTelemetry(this._hass.states,c):Object.hasOwn(GOODWE,c.model)?goodweTelemetry(this._hass.states,c):Object.hasOwn(SMA,c.model)?smaTelemetry(this._hass.states,c):Object.hasOwn(SOLAREDGE,c.model)?solarEdgeTelemetry(this._hass.states,c):froniusTelemetry(this._hass.states,c);
      this._card.className=`fronius-card${Object.hasOwn(HOYMILES,c.model)?' hms-card':Object.hasOwn(ENPHASE,c.model)?' envoy-card':Object.hasOwn(KOSTAL,c.model)?' kostal-card':Object.hasOwn(SOLAX,c.model)?' solax-card':Object.hasOwn(GOODWE,c.model)?' goodwe-card':Object.hasOwn(SMA,c.model)?' sma-card':Object.hasOwn(SOLAREDGE,c.model)?' solaredge-card':''} fronius-${t.state}${t.active?' fronius-active':''}${c.animations===false?' noanim':''}`;
      r.getElementById('shtitle').textContent=c.name||INVERTER_MODELS[c.model].name;
      const badge=r.getElementById('shbadge');badge.textContent=Object.hasOwn(SMA,c.model)&&t.reported?`${this._t('inverter_reported_status')}: ${t.reported}`:t.label||this._t('inverter_'+t.state);badge.style.display=c.show_status===false||(t.measurementOnly&&t.state!=='unavailable')?'none':'';
      const tiles=r.getElementById('shtiles');tiles.classList.toggle('hide',c.show_tiles===false);
      const fmt=w=>w===null?'—':`${(w===0?0:w).toLocaleString(window.applianceLocale(c,this._hass),{maximumFractionDigits:1})} W`;
      r.querySelectorAll('#shtiles .tile').forEach(el=>{const k=el.dataset.k;if(t.rows?!Object.hasOwn(t.rows,k):!['inverter_ac_power','inverter_pv_power'].includes(k))return;el.querySelector('.lbl').textContent=this._l(k);el.querySelector('.v').textContent=fmt(t.rows?t.rows[k]:k==="inverter_pv_power"?t.pv:t.watts);});
    }
    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="shtitle"></div><div class="badge" id="shbadge"></div></div>
        ${SCENE()}
        <div class="tiles" id="shtiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div><div class="s"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_solar));
      const ENT = { production: 'entity_solar', consumption: 'entity_home', battery: 'entity_battery_soc', grid: 'entity_grid', ev: 'entity_ev', water: 'entity_water_heater', heatpump: 'entity_heat_pump', backup: 'entity_backup' };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c, k = el.dataset.k;
        this._more(c[ENT[k]] || (k === 'battery' && (c.entity_battery_power || c.entity_battery_discharge || c.entity_battery_charge)) || (k === 'grid' && (c.entity_grid_import || c.entity_grid_export)) || (k === 'backup' && c.entity_offgrid) || c.entity_solar);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._sig = ''; this._nB = null; this._built = true;
    }

    // points lumineux : 3 par flux actif, sens et vitesse selon la puissance ; reconstruits seulement quand un flux change
    _flows(F) {
      const max = Number(this._c.max_power) > 0 ? Number(this._c.max_power) : 6000;
      const dur = (w) => Math.max(.7, 3.4 - 2.7 * Math.min(1, Math.abs(w) / max));
      const sig = JSON.stringify(F.map((f) => [f.k, f.rev, f.col, Math.round(dur(f.w) * 10)]));
      const r = this._root;
      Object.keys(PATHS).forEach((k) => { const f = F.find((x) => x.k === k), p = r.querySelector(`.c-${k}`); p.classList.toggle('on', !!f); p.style.stroke = f ? f.col : ''; });
      if (sig === this._sig) return;
      this._sig = sig;
      r.getElementById('dots').innerHTML = F.map((f) => {
        const d = dur(f.w).toFixed(2);
        return [0, 1, 2].map((i) => `<circle class="dot" r="3.2" fill="${f.col}" style="color:${f.col}"><animateMotion dur="${d}s" repeatCount="indefinite" begin="${(-i * d / 3).toFixed(2)}s" keyPoints="${f.rev ? '1;0' : '0;1'}" keyTimes="0;1" calcMode="linear"><mpath href="#fp-${f.k}"/></animateMotion></circle>`).join('');
      }).join('');
    }

    _pill(k, label, value, on, show = true) {
      const g = this._root.querySelector(`.p-${k}`); if (!g) return;
      g.classList.toggle('hide', !show); g.classList.toggle('off', !on);
      g.querySelector('.k').textContent = label; g.querySelector('.v').textContent = value;
      const ico = !!g.querySelector('path'), w = Math.max(ico ? 50 : 54, value.length * 6.2 + (ico ? 24 : 14)); const rc = g.querySelector('rect'); rc.setAttribute('width', w); rc.setAttribute('x', -w / 2);
      g.querySelector('.k').style.display = ico ? 'none' : ''; // pastilles à icône (maison, ballon, borne) : pas de libellé au-dessus
      if (ico) { g.querySelector('path').setAttribute('transform', `translate(${(-w / 2 + 4).toFixed(1)} -6.5)`); g.querySelector('.v').setAttribute('x', '6'); }
    }

    _render() {
      const vic=vicModel(this._c.model);if(vic)return vicRender(this,vic);
      if (Object.hasOwn(INVERTER_MODELS,this._c.model)) { this._renderFronius(); return; }
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, v = this._compute();
      const bk = c.entity_backup ? Math.abs(this._w(c.entity_backup)) : NaN, off = this._off(c.entity_offgrid), hasBk = !!(c.entity_backup || c.entity_offgrid);
      const exp = v.hasGrid && v.grid < -THR, imp = v.hasGrid && v.grid > THR, chg = v.hasBatt && v.batt > THR, dis = v.hasBatt && v.batt < -THR;
      const st = exp ? 'injecting' : imp ? 'drawing' : v.sol > THR ? 'autonomous' : 'idle';
      card.className = `${st}${v.night ? ' night' : ''}${v.sol > THR ? ' producing' : ''}${off ? ' offgrid' : ''}${v.home > THR ? ' home-on' : ''}${v.ev > THR ? ' ev-on' : ''}${v.wh > THR ? ' wh-on' : ''}${v.hp > THR ? ' hp-on' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('shtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('shbadge'); badge.textContent = off ? this._t('offgrid') : this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      // éléments facultatifs masqués si l'entité n'est pas configurée
      r.querySelector('.batt').classList.toggle('hide', !v.hasBatt); r.querySelector('.c-battery').classList.toggle('hide', !v.hasBatt);
      r.querySelector('.evg').classList.toggle('hide', !v.hasEv); r.querySelector('.c-ev').classList.toggle('hide', !v.hasEv);
      r.querySelector('.whg').classList.toggle('hide', !v.hasWh); r.querySelector('.c-water').classList.toggle('hide', !v.hasWh);
      r.querySelector('.hpg').classList.toggle('hide', !v.hasHp); r.querySelector('.c-heatpump').classList.toggle('hide', !v.hasHp);
      // niveau de la batterie (vert, orange sous 30 %, rouge sous 15 %)
      const nB = v.bats.length, many = nB > 1;
      if (this._nB !== nB) { this._nB = nB; r.getElementById('battg').innerHTML = BATTS(nB); r.querySelector('.p-battery').setAttribute('transform', `translate(${nB === 1 ? 57 : 40} 132)`); }
      v.bats.forEach((b, i) => {
        const soc = isFinite(b.soc) ? Math.max(0, Math.min(100, b.soc)) : 50, lv = r.querySelector(`.blevel[data-i="${i}"]`), hh = 44 * soc / 100;
        lv.setAttribute('y', (200 - hh).toFixed(1)); lv.setAttribute('height', hh.toFixed(1)); lv.setAttribute('fill', soc < 15 ? '#ef5350' : soc < 30 ? '#ffa726' : '#2fbf71');
        r.querySelector(`.bbolt[data-i="${i}"]`).style.opacity = isFinite(b.w) && b.w > THR ? '.95' : '0';
        const tx = r.querySelector(`.bsoc[data-i="${i}"]`); if (tx) tx.textContent = isFinite(b.soc) ? `${Math.round(b.soc)}` : '';
      });
      // source dominante des consommateurs : soleil, sinon batterie, sinon réseau
      const src = v.sol > THR ? COL.solar : dis ? COL.battery : imp ? COL.grid : COL.solar;
      const F = [];
      if (v.sol > THR) F.push({ k: 'solar', w: v.sol, col: COL.solar });
      if (v.home > THR) F.push({ k: 'home', w: v.home, col: src });
      if (chg) F.push({ k: 'battery', w: v.batt, col: v.sol > THR ? COL.solar : COL.grid });
      if (dis) F.push({ k: 'battery', w: v.batt, col: COL.battery, rev: true });
      if (exp) F.push({ k: 'grid', w: v.grid, col: v.sol > THR ? COL.solar : COL.battery });
      if (imp) F.push({ k: 'grid', w: v.grid, col: COL.grid, rev: true });
      if (v.ev > THR) F.push({ k: 'ev', w: v.ev, col: src });
      if (v.wh > THR) F.push({ k: 'water', w: v.wh, col: src });
      if (v.hp > THR) F.push({ k: 'heatpump', w: v.hp, col: src });
      this._flows(F);
      // légendes dynamiques
      this._pill('solar', this._l('production'), this._fmt(v.sol), v.sol > THR);
      this._pill('home', this._l('consumption'), this._fmt(v.home), v.home > THR);
      this._pill('battery', isFinite(v.soc) ? `${this._l('battery')} ${Math.round(v.soc)} %` : this._l('battery'), isFinite(v.batt) ? `${chg ? '+' : dis ? '−' : ''}${this._fmt(Math.abs(v.batt))}` : '--', chg || dis, v.hasBatt);
      // réseau : valeur sans signe (le libellé donne le sens), ou avec son signe (+ import, − export) si show_negative: true
      const gv = this._c.show_negative ? v.grid : Math.abs(v.grid);
      this._pill('grid', exp ? this._l('export') : imp ? this._l('import') : this._l('grid'), v.hasGrid ? this._fmt(gv) : '--', exp || imp, v.hasGrid);
      this._pill('ev', this._l('ev'), `${isFinite(v.car) ? `${Math.round(v.car)} % · ` : ''}${this._fmt(v.ev)}`, v.ev > THR || isFinite(v.car), v.hasEv);
      const evTxt = r.querySelector('.p-ev .v'); if (evTxt) evTxt.style.fill = isFinite(v.car) && v.car < 20 ? (v.car < 10 ? '#e53935' : '#ef8a00') : '';
      this._pill('water', this._l('water_heater'), this._fmt(v.wh), v.wh > THR, v.hasWh);
      this._pill('heatpump', this._l('heat_pump'), this._fmt(v.hp), v.hp > THR, v.hasHp);
      // secours / EPS : puissance du circuit de secours, et « Hors réseau » quand le mode secours est actif
      this._pill('backup', this._l('backup'), isFinite(bk) ? this._fmt(bk) : off ? this._t('offgrid') : '--', off || bk >= THR, hasBk);
      const bkp = r.querySelector('.p-backup'); if (bkp) bkp.classList.toggle('alert', off);
      // tuiles
      const tiles = r.getElementById('shtiles'); tiles.classList.toggle('hide', c.show_tiles === false);
      const set = (k, show, val, sub) => { const el = r.querySelector(`.tile[data-k="${k}"]`); el.classList.toggle('hide', !show); el.querySelector('.lbl').textContent = this._l(k === 'water' ? 'water_heater' : k === 'heatpump' ? 'heat_pump' : k); el.querySelector('.v').textContent = val; el.querySelector('.s').textContent = sub || ''; };
      set('backup', hasBk, isFinite(bk) ? this._fmt(bk) : off ? this._t('offgrid') : '--', off && isFinite(bk) ? this._t('offgrid') : '');
      const bh = this._hours(v, chg, dis);
      set('batttime', isFinite(bh), this._dur(bh), dis ? `${this._t('floor')} ${Math.max(0, Math.min(99, Number(c.battery_min_soc) || 0))} %` : this._t('charging'));
      const btl = r.querySelector('.tile[data-k="batttime"] .lbl'); if (btl) btl.textContent = dis ? this._t('empty_in') : this._t('full_in');
      set('production', true, this._fmt(v.sol));
      set('consumption', true, this._fmt(v.home));
      // autoconsommation : part de la consommation de la maison couverte par le solaire (le reste vient du réseau ou de la batterie)
      const covered = v.home > THR && v.sol > THR ? Math.min(v.sol, v.home) : 0;
      set('selfuse', v.home > THR && v.sol > THR, `${Math.round(covered / v.home * 100)} %`, `${this._fmt(covered)} ${this._t('from_solar')}`);
      set('battery', v.hasBatt, isFinite(v.soc) ? `${Math.round(v.soc)} %` : this._fmt(v.batt), chg ? `${this._t('charging')} ${this._fmt(v.batt)}` : dis ? `${this._t('discharging')} ${this._fmt(-v.batt)}` : '');
      set('grid', v.hasGrid, this._fmt(gv), exp ? this._t('export') : imp ? this._t('import') : '');
      set('ev', v.hasEv, this._fmt(v.ev), isFinite(v.car) ? `${this._t('car')} ${Math.round(v.car)} %` : '');
      const evSub = r.querySelector('.tile[data-k="ev"] .s'); if (evSub) evSub.style.color = isFinite(v.car) && v.car < 20 ? (v.car < 10 ? '#e53935' : '#ef8a00') : ''; set('water', v.hasWh, this._fmt(v.wh));
      set('heatpump', v.hasHp, this._fmt(v.hp));
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceSolarHouseCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSolarHouseCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const model=this._c?.model;this._c = e.detail.value;
          if (model!==this._c.model) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const pw = (name) => ({ name, selector: { entity: { domain: 'sensor', device_class: 'power' } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const model={name:'model',selector:{select:{mode:'dropdown',options:[{value:'default',label:tr.name},...Object.entries(BASE_INVERTERS).map(([value,m])=>({value,label:m.name})),...Object.entries(VIC_MODELS).map(([value,m])=>({value,label:m.name})),...Object.entries({...KOSTAL,...ENPHASE,...HOYMILES}).map(([value,m])=>({value,label:m.name}))]}}};
      const vic=vicModel(this._c?.model);
      if(vic)this._form.schema=[
        {name:'name',selector:{text:{}}},model,...VIC_FIELDS[vic.group].map(([k])=>({name:'entity_victron_'+k,selector:{entity:{domain:'sensor'}}})),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {name:'transparent',selector:{boolean:{}}},window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('show_tiles'),bool('animations')]}
      ]; else if(Object.hasOwn(INVERTER_MODELS,this._c?.model)) this._form.schema=[
        {name:'name',selector:{text:{}}},model,...(Object.hasOwn(HOYMILES,this._c?.model)?[pw('entity_opendtu_inverter_power')]:Object.hasOwn(ENPHASE,this._c?.model)?[pw('entity_envoy_inverter_power')]:Object.hasOwn(SOLAX,this._c?.model)?[...sxFields(SOLAX[this._c.model]).map(k=>pw('entity_'+k)),...(SOLAX[this._c.model].status?[{name:'entity_inverter_status',selector:{entity:{domain:'sensor'}}}]:[])]:[pw('entity_inverter_ac_power'),...(Object.hasOwn(GOODWE,this._c?.model)?[pw('entity_inverter_pv_power')]:[]),{name:'entity_inverter_status',selector:{entity:{domain:'sensor'}}}]),
        {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {name:'transparent',selector:{boolean:{}}},...window.applianceTileFields(this._hass),window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('show_tiles'),bool('animations')]},
      ]; else this._form.schema = [
        model,
        { name: 'name', selector: { text: {} } },
        pw('entity_solar'), pw('entity_home'),
        pw('entity_battery_power'), pw('entity_battery_charge'), pw('entity_battery_discharge'), { name: 'entity_battery_soc', selector: { entity: { domain: 'sensor' } } },
        { name: 'battery_count', default: 1, selector: { number: { min: 1, max: 3, step: 1, mode: 'box' } } },
        { type: 'grid', name: '', schema: [{ name: 'battery_capacity', selector: { number: { min: 0, max: 1000, step: 0.1, mode: 'box', unit_of_measurement: 'kWh' } } }, { name: 'battery_min_soc', selector: { number: { min: 0, max: 99, step: 1, mode: 'box', unit_of_measurement: '%' } } }] },
        pw('entity_battery_2_power'), pw('entity_battery_2_charge'), pw('entity_battery_2_discharge'), { name: 'entity_battery_2_soc', selector: { entity: { domain: 'sensor' } } },
        pw('entity_battery_3_power'), pw('entity_battery_3_charge'), pw('entity_battery_3_discharge'), { name: 'entity_battery_3_soc', selector: { entity: { domain: 'sensor' } } },
        pw('entity_grid'), pw('entity_grid_import'), pw('entity_grid_export'),
        pw('entity_backup'), { name: 'entity_offgrid', selector: { entity: { domain: ['binary_sensor', 'sensor', 'switch'] } } },
        pw('entity_ev'), { name: 'entity_car_soc', selector: { entity: { domain: 'sensor' } } }, pw('entity_water_heater'), pw('entity_heat_pump'),
        { type: 'grid', name: '', schema: [bool('battery_invert', false), bool('grid_invert', false), bool('show_negative', false),
          { name: 'max_power', default: 6000, selector: { number: { min: 500, max: 50000, step: 100, mode: 'box', unit_of_measurement: 'W' } } }] },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_tiles'), bool('animations')] },
      ];
      const vt=VIC_T[window.applianceLang(VIC_T,this._c,this._hass)]||VIC_T.en;
      this._form.computeLabel = (s) => s.name==='entity_opendtu_inverter_power'?'OpenDTU · '+tr.f_entity_inverter_ac_power:s.name==='entity_envoy_inverter_power'?'Enphase · '+tr.f_entity_inverter_ac_power:String(s.name||'').startsWith('entity_victron_')?vt[s.name.slice(15)]:tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceSolarHouseCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Schéma animé d\'une maison solaire : panneaux sur le toit, batterie, réseau (poteaux), borne, chauffe-eau et pompe à chaleur, avec des points lumineux qui suivent le sens et la puissance de l\'énergie.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solar-house.md',
  });
})();
