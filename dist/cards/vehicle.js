/* Vehicle card — custom:appliance-vehicle-card
 * One car seen from the left side and, below at the same scale, from above: doors, bonnet, tailgate, windows, sunroof, flaps, tires,
 * lights, fluids, lock, charging, battery and fuel level, range, service. Works for electric, plug-in hybrid and combustion cars.
 *
 * Three separate parts, so that adding a make does not touch the others:
 *  - src/assets/vehicle-models-<make>.json: the shapes of the models (metres, measured from the front bumper and the ground) and the paints;
 *  - src/assets/vehicle-map-<make>.json: for an integration, card option -> domain + translation_keys (first match wins; `dc:x` looks for
 *    a device_class when the integration gives no key), and the words of the integration translated into the card's own states;
 *  - this file: draws any shape, reads the states. A new make = its two files + one line in MODELS and MAPS.
 *
 * Layers: whatever can change is a <g data-l="…"> shown or hidden by _draw(). The car itself, the view and the layout never change.
 */
(() => {
  const TAG = 'appliance-vehicle-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Vehicle","no_vehicle":"Choose the car or its entities","parked":"Parked","driving":"In use","engine_on":"Engine running","charging":"Charging","discharging":"Discharging","done":"Charging complete","scheduled":"Charging scheduled","fault":"Charging fault","power_fault":"Charger fault","no_power":"No power at the charger","starting":"Charging about to start","ready":"Plugged in, not charging","plugged":"Plugged in","asleep":"Power saving","offline":"No connection","updating":"Updating software","unknown":"Unknown","unavailable":"Unavailable","open":"Open","locked":"Locked","unlocked":"Unlocked","locking":"Locking","unlocking":"Unlocking","jammed":"Jammed","home":"Home","away":"Away","service_soon":"Service due soon","service_due":"Service due","service_overdue":"Service overdue","service_check":"Service: check the car","door":"Door","window":"Window","tire":"Tire pressure","hood":"Hood","tailgate":"Tailgate","sunroof":"Sunroof","tank_lid":"Fuel flap","charge_flap":"Charge port flap","brake_fluid":"Brake fluid level","oil":"Oil level","coolant":"Coolant level","washer_fluid":"Washer fluid level","bulb":"Bulbs","pos_fl":"front left","pos_fr":"front right","pos_rl":"rear left","pos_rr":"rear right","pos_left":"left","pos_right":"right","pos_center":"center","pos_front":"front","pos_rear":"rear","low_beam":"Low beam","high_beam":"High beam","drl":"Daytime light","position_light":"Position light","turn_light":"Turn signal","brake_light":"Brake light","fog_light":"Fog light","reverse_light":"Reversing light","plate_light":"License plate light","side_light":"Side marker light","hazard_light":"Hazard lights","battery":"Battery","range":"Electric range","fuel":"Fuel","fuel_range":"Fuel range","odometer":"Odometer","charging_state":"Charging state","charger_connection":"Charger connection","charger_status":"Charger power","charging_type":"Charging type (AC / DC)","charging_power":"Charging power","charging_time":"Time to full","charge_target":"Charge target","connection":"Car connection","engine":"Engine","driving_state":"Driving","climate":"Climate","climate_on":"Climate on","location":"Location","direction":"Direction (degrees)","lock":"Lock","service":"Service","service_distance":"Service in","electric":"Electric","plug_in_hybrid":"Plug-in hybrid","combustion":"Gasoline, diesel or hybrid","btn_lock":"Lock","btn_unlock":"Unlock","btn_climate_start":"Start climate","btn_climate_stop":"Stop climate","btn_engine_start":"Start engine","btn_engine_stop":"Stop engine","btn_flash":"Flash lights","btn_honk":"Horn","btn_honk_flash":"Horn and lights","btn_lock_reduced":"Lock, reduced guard","confirm":"Tap again","sec_general":"Battery, fuel and trip","sec_openings":"Doors, windows and lock","sec_warnings":"Tires, fluids and service","sec_buttons":"Button entities"},"cs":{"name":"Vozidlo","no_vehicle":"Vyberte auto nebo jeho entity","parked":"Zaparkováno","driving":"V provozu","engine_on":"Motor běží","charging":"Nabíjí se","discharging":"Vybíjí se","done":"Nabíjení dokončeno","scheduled":"Nabíjení naplánováno","fault":"Chyba nabíjení","power_fault":"Porucha nabíječky","no_power":"Nabíječka bez proudu","starting":"Nabíjení brzy začne","ready":"Připojeno, nenabíjí se","plugged":"Připojeno","asleep":"Úspora energie","offline":"Bez připojení","updating":"Aktualizace softwaru","unknown":"Neznámý","unavailable":"Nedostupný","open":"Otevřeno","locked":"Zamčeno","unlocked":"Odemčeno","locking":"Zamykání","unlocking":"Odemykání","jammed":"Zámek zaseknutý","home":"Doma","away":"Pryč","service_soon":"Servis brzy","service_due":"Čas na servis","service_overdue":"Servis po termínu","service_check":"Servis: zkontrolujte auto","door":"Dveře","window":"Okno","tire":"Tlak v pneumatice","hood":"Kapota","tailgate":"Víko kufru","sunroof":"Střešní okno","tank_lid":"Víčko nádrže","charge_flap":"Kryt nabíjení","brake_fluid":"Hladina brzdové kapaliny","oil":"Hladina oleje","coolant":"Hladina chladicí kapaliny","washer_fluid":"Hladina ostřikovače","bulb":"Žárovky","pos_fl":"vpředu vlevo","pos_fr":"vpředu vpravo","pos_rl":"vzadu vlevo","pos_rr":"vzadu vpravo","pos_left":"vlevo","pos_right":"vpravo","pos_center":"uprostřed","pos_front":"vpředu","pos_rear":"vzadu","low_beam":"Potkávací světlo","high_beam":"Dálkové světlo","drl":"Denní svícení","position_light":"Obrysové světlo","turn_light":"Směrové světlo","brake_light":"Brzdové světlo","fog_light":"Mlhové světlo","reverse_light":"Zpětné světlo","plate_light":"Osvětlení SPZ","side_light":"Boční světlo","hazard_light":"Výstražná světla","battery":"Baterie","range":"Dojezd na elektřinu","fuel":"Palivo","fuel_range":"Dojezd na palivo","odometer":"Najeto","charging_state":"Stav nabíjení","charger_connection":"Připojení k nabíječce","charger_status":"Napájení nabíječky","charging_type":"Typ nabíjení (AC / DC)","charging_power":"Nabíjecí výkon","charging_time":"Zbývající čas","charge_target":"Cíl nabíjení","connection":"Připojení auta","engine":"Motor","driving_state":"Jízda","climate":"Klimatizace","climate_on":"Klimatizace zapnuta","location":"Poloha","direction":"Směr (stupně)","lock":"Zámek","service":"Servis","service_distance":"Servis za","electric":"Elektrický","plug_in_hybrid":"Plug-in hybrid","combustion":"Benzin, nafta nebo hybrid","btn_lock":"Zamknout","btn_unlock":"Odemknout","btn_climate_start":"Spustit klimatizaci","btn_climate_stop":"Vypnout klimatizaci","btn_engine_start":"Nastartovat motor","btn_engine_stop":"Vypnout motor","btn_flash":"Zablikat světly","btn_honk":"Klakson","btn_honk_flash":"Klakson a světla","btn_lock_reduced":"Zamknout, omezená ochrana","confirm":"Klepněte znovu","sec_general":"Baterie, palivo a jízda","sec_openings":"Dveře, okna a zámek","sec_warnings":"Pneumatiky, kapaliny a servis","sec_buttons":"Entity tlačítek"},"da":{"name":"Køretøj","no_vehicle":"Vælg bilen eller dens entiteter","parked":"Parkeret","driving":"I brug","engine_on":"Motoren kører","charging":"Oplader","discharging":"Aflader","done":"Opladning færdig","scheduled":"Opladning planlagt","fault":"Opladningsfejl","power_fault":"Fejl på laderen","no_power":"Ingen strøm ved laderen","starting":"Opladning starter snart","ready":"Tilsluttet, oplader ikke","plugged":"Tilsluttet","asleep":"Strømbesparelse","offline":"Ingen forbindelse","updating":"Opdaterer software","unknown":"Ukendt","unavailable":"Utilgængelig","open":"Åben","locked":"Låst","unlocked":"Låst op","locking":"Låser","unlocking":"Låser op","jammed":"Låsen sidder fast","home":"Hjemme","away":"Ude","service_soon":"Service snart","service_due":"Tid til service","service_overdue":"Service overskredet","service_check":"Service: tjek bilen","door":"Dør","window":"Rude","tire":"Dæktryk","hood":"Motorhjelm","tailgate":"Bagklap","sunroof":"Soltag","tank_lid":"Tankdæksel","charge_flap":"Ladeklap","brake_fluid":"Bremsevæskestand","oil":"Oliestand","coolant":"Kølevæskestand","washer_fluid":"Sprinklervæskestand","bulb":"Pærer","pos_fl":"foran til venstre","pos_fr":"foran til højre","pos_rl":"bag til venstre","pos_rr":"bag til højre","pos_left":"venstre","pos_right":"højre","pos_center":"midten","pos_front":"foran","pos_rear":"bag","low_beam":"Nærlys","high_beam":"Fjernlys","drl":"Kørelys","position_light":"Positionslys","turn_light":"Blinklys","brake_light":"Bremselys","fog_light":"Tågelys","reverse_light":"Baklys","plate_light":"Nummerpladelys","side_light":"Sidemarkeringslys","hazard_light":"Havariblink","battery":"Batteri","range":"Elektrisk rækkevidde","fuel":"Brændstof","fuel_range":"Rækkevidde på brændstof","odometer":"Kilometertæller","charging_state":"Opladningsstatus","charger_connection":"Forbindelse til lader","charger_status":"Strøm fra lader","charging_type":"Opladningstype (AC / DC)","charging_power":"Ladeeffekt","charging_time":"Tid til fuld","charge_target":"Opladningsmål","connection":"Bilens forbindelse","engine":"Motor","driving_state":"Kørsel","climate":"Klima","climate_on":"Klima tændt","location":"Placering","direction":"Retning (grader)","lock":"Lås","service":"Service","service_distance":"Service om","electric":"Elektrisk","plug_in_hybrid":"Plug-in-hybrid","combustion":"Benzin, diesel eller hybrid","btn_lock":"Lås","btn_unlock":"Lås op","btn_climate_start":"Start klima","btn_climate_stop":"Stop klima","btn_engine_start":"Start motor","btn_engine_stop":"Stop motor","btn_flash":"Blink med lys","btn_honk":"Horn","btn_honk_flash":"Horn og lys","btn_lock_reduced":"Lås, reduceret sikring","confirm":"Tryk igen","sec_general":"Batteri, brændstof og tur","sec_openings":"Døre, ruder og lås","sec_warnings":"Dæk, væsker og service","sec_buttons":"Knappernes entiteter"},"de":{"name":"Fahrzeug","no_vehicle":"Fahrzeug oder seine Entitäten auswählen","parked":"Geparkt","driving":"In Benutzung","engine_on":"Motor läuft","charging":"Lädt","discharging":"Entlädt","done":"Laden abgeschlossen","scheduled":"Laden geplant","fault":"Ladefehler","power_fault":"Fehler der Ladestation","no_power":"Kein Strom an der Ladestation","starting":"Laden beginnt gleich","ready":"Angesteckt, lädt nicht","plugged":"Angesteckt","asleep":"Energiesparmodus","offline":"Keine Verbindung","updating":"Software-Update läuft","unknown":"Unbekannt","unavailable":"Nicht verfügbar","open":"Offen","locked":"Verriegelt","unlocked":"Entriegelt","locking":"Wird verriegelt","unlocking":"Wird entriegelt","jammed":"Schloss blockiert","home":"Zuhause","away":"Unterwegs","service_soon":"Wartung bald fällig","service_due":"Wartung fällig","service_overdue":"Wartung überfällig","service_check":"Wartung: am Fahrzeug prüfen","door":"Tür","window":"Fenster","tire":"Reifendruck","hood":"Motorhaube","tailgate":"Heckklappe","sunroof":"Schiebedach","tank_lid":"Tankklappe","charge_flap":"Ladeklappe","brake_fluid":"Bremsflüssigkeitsstand","oil":"Ölstand","coolant":"Kühlmittelstand","washer_fluid":"Wischwasserstand","bulb":"Lampen","pos_fl":"vorne links","pos_fr":"vorne rechts","pos_rl":"hinten links","pos_rr":"hinten rechts","pos_left":"links","pos_right":"rechts","pos_center":"Mitte","pos_front":"vorne","pos_rear":"hinten","low_beam":"Abblendlicht","high_beam":"Fernlicht","drl":"Tagfahrlicht","position_light":"Standlicht","turn_light":"Blinker","brake_light":"Bremslicht","fog_light":"Nebellicht","reverse_light":"Rückfahrlicht","plate_light":"Kennzeichenlicht","side_light":"Seitenmarkierungslicht","hazard_light":"Warnblinker","battery":"Batterie","range":"Elektrische Reichweite","fuel":"Kraftstoff","fuel_range":"Kraftstoffreichweite","odometer":"Kilometerstand","charging_state":"Ladestatus","charger_connection":"Verbindung zur Ladestation","charger_status":"Strom der Ladestation","charging_type":"Ladeart (AC / DC)","charging_power":"Ladeleistung","charging_time":"Zeit bis voll","charge_target":"Ladeziel","connection":"Verbindung des Fahrzeugs","engine":"Motor","driving_state":"Fahrt","climate":"Klimatisierung","climate_on":"Klimatisierung an","location":"Standort","direction":"Richtung (Grad)","lock":"Schloss","service":"Wartung","service_distance":"Wartung in","electric":"Elektrisch","plug_in_hybrid":"Plug-in-Hybrid","combustion":"Benzin, Diesel oder Hybrid","btn_lock":"Verriegeln","btn_unlock":"Entriegeln","btn_climate_start":"Klima starten","btn_climate_stop":"Klima stoppen","btn_engine_start":"Motor starten","btn_engine_stop":"Motor stoppen","btn_flash":"Lichthupe","btn_honk":"Hupe","btn_honk_flash":"Hupe und Licht","btn_lock_reduced":"Verriegeln, reduzierter Schutz","confirm":"Bestätigen","sec_general":"Batterie, Kraftstoff und Fahrt","sec_openings":"Türen, Fenster und Schloss","sec_warnings":"Reifen, Flüssigkeiten und Wartung","sec_buttons":"Entitäten der Tasten"},"es":{"name":"Vehículo","no_vehicle":"Elige el coche o sus entidades","parked":"Aparcado","driving":"En uso","engine_on":"Motor en marcha","charging":"Cargando","discharging":"Descargando","done":"Carga completa","scheduled":"Carga programada","fault":"Fallo de carga","power_fault":"Fallo del cargador","no_power":"Sin corriente en el cargador","starting":"La carga va a empezar","ready":"Enchufado, sin cargar","plugged":"Enchufado","asleep":"Ahorro de energía","offline":"Sin conexión","updating":"Actualizando el software","unknown":"Desconocido","unavailable":"No disponible","open":"Abierto","locked":"Bloqueado","unlocked":"Desbloqueado","locking":"Bloqueando","unlocking":"Desbloqueando","jammed":"Cerradura atascada","home":"En casa","away":"Fuera","service_soon":"Revisión próxima","service_due":"Toca revisión","service_overdue":"Revisión atrasada","service_check":"Revisión: compruébalo en el coche","door":"Puerta","window":"Ventanilla","tire":"Presión del neumático","hood":"Capó","tailgate":"Portón trasero","sunroof":"Techo solar","tank_lid":"Tapa del depósito","charge_flap":"Tapa de carga","brake_fluid":"Nivel de líquido de frenos","oil":"Nivel de aceite","coolant":"Nivel de refrigerante","washer_fluid":"Nivel de limpiaparabrisas","bulb":"Bombillas","pos_fl":"delante a la izquierda","pos_fr":"delante a la derecha","pos_rl":"detrás a la izquierda","pos_rr":"detrás a la derecha","pos_left":"izquierda","pos_right":"derecha","pos_center":"centro","pos_front":"delante","pos_rear":"detrás","low_beam":"Luz de cruce","high_beam":"Luz de carretera","drl":"Luz diurna","position_light":"Luz de posición","turn_light":"Intermitente","brake_light":"Luz de freno","fog_light":"Luz antiniebla","reverse_light":"Luz de marcha atrás","plate_light":"Luz de matrícula","side_light":"Luz lateral","hazard_light":"Luces de emergencia","battery":"Batería","range":"Autonomía eléctrica","fuel":"Combustible","fuel_range":"Autonomía de combustible","odometer":"Kilometraje","charging_state":"Estado de la carga","charger_connection":"Conexión al cargador","charger_status":"Corriente del cargador","charging_type":"Tipo de carga (AC / DC)","charging_power":"Potencia de carga","charging_time":"Tiempo restante","charge_target":"Objetivo de carga","connection":"Conexión del coche","engine":"Motor","driving_state":"Conducción","climate":"Climatización","climate_on":"Climatización encendida","location":"Ubicación","direction":"Dirección (grados)","lock":"Cerradura","service":"Revisión","service_distance":"Revisión en","electric":"Eléctrico","plug_in_hybrid":"Híbrido enchufable","combustion":"Gasolina, diésel o híbrido","btn_lock":"Bloquear","btn_unlock":"Desbloquear","btn_climate_start":"Iniciar clima","btn_climate_stop":"Parar clima","btn_engine_start":"Arrancar motor","btn_engine_stop":"Parar motor","btn_flash":"Destellar luces","btn_honk":"Claxon","btn_honk_flash":"Claxon y luces","btn_lock_reduced":"Bloquear, protección reducida","confirm":"Pulsa otra vez","sec_general":"Batería, combustible y trayecto","sec_openings":"Puertas, ventanillas y cerradura","sec_warnings":"Neumáticos, líquidos y revisión","sec_buttons":"Entidades de los botones"},"fr":{"name":"Véhicule","no_vehicle":"Choisissez la voiture ou ses entités","parked":"En stationnement","driving":"En cours d'utilisation","engine_on":"Moteur en marche","charging":"En charge","discharging":"Décharge en cours","done":"Charge terminée","scheduled":"Charge programmée","fault":"Défaut de charge","power_fault":"Défaut de la borne","no_power":"Pas de courant à la borne","starting":"La charge va commencer","ready":"Branchée, pas en charge","plugged":"Branchée","asleep":"Économie d'énergie","offline":"Pas de connexion","updating":"Mise à jour du logiciel","unknown":"Inconnu","unavailable":"Indisponible","open":"Ouvert","locked":"Verrouillée","unlocked":"Déverrouillée","locking":"Verrouillage","unlocking":"Déverrouillage","jammed":"Serrure bloquée","home":"Maison","away":"Absent","service_soon":"Entretien à prévoir","service_due":"Entretien à faire","service_overdue":"Entretien en retard","service_check":"Entretien : à vérifier sur la voiture","door":"Porte","window":"Vitre","tire":"Pression du pneu","hood":"Capot","tailgate":"Hayon","sunroof":"Toit ouvrant","tank_lid":"Trappe à carburant","charge_flap":"Trappe de charge","brake_fluid":"Niveau de liquide de frein","oil":"Niveau d'huile","coolant":"Niveau de liquide de refroidissement","washer_fluid":"Niveau de lave-glace","bulb":"Ampoules","pos_fl":"avant gauche","pos_fr":"avant droite","pos_rl":"arrière gauche","pos_rr":"arrière droite","pos_left":"gauche","pos_right":"droite","pos_center":"centre","pos_front":"avant","pos_rear":"arrière","low_beam":"Feu de croisement","high_beam":"Feu de route","drl":"Feu de jour","position_light":"Feu de position","turn_light":"Clignotant","brake_light":"Feu stop","fog_light":"Antibrouillard","reverse_light":"Feu de recul","plate_light":"Éclairage de plaque","side_light":"Feu latéral","hazard_light":"Feux de détresse","battery":"Batterie","range":"Autonomie électrique","fuel":"Carburant","fuel_range":"Autonomie carburant","odometer":"Kilométrage","charging_state":"État de la charge","charger_connection":"Connexion à la borne","charger_status":"Alimentation de la borne","charging_type":"Type de charge (AC / DC)","charging_power":"Puissance de charge","charging_time":"Temps restant","charge_target":"Objectif de charge","connection":"Connexion de la voiture","engine":"Moteur","driving_state":"Conduite","climate":"Climatisation","climate_on":"Climatisation en marche","location":"Position","direction":"Direction (degrés)","lock":"Serrure","service":"Entretien","service_distance":"Entretien dans","electric":"Électrique","plug_in_hybrid":"Hybride rechargeable","combustion":"Essence, diesel ou hybride","btn_lock":"Verrouiller","btn_unlock":"Déverrouiller","btn_climate_start":"Lancer la clim","btn_climate_stop":"Arrêter la clim","btn_engine_start":"Démarrer le moteur","btn_engine_stop":"Arrêter le moteur","btn_flash":"Appel de phares","btn_honk":"Klaxon","btn_honk_flash":"Klaxon et phares","btn_lock_reduced":"Verrouiller, protection réduite","confirm":"Confirmer","sec_general":"Batterie, carburant et trajet","sec_openings":"Portes, vitres et serrure","sec_warnings":"Pneus, liquides et entretien","sec_buttons":"Entités des boutons"},"hu":{"name":"Jármű","no_vehicle":"Válaszd ki az autót vagy az entitásait","parked":"Parkol","driving":"Használatban","engine_on":"Jár a motor","charging":"Töltés","discharging":"Kisütés","done":"Töltés kész","scheduled":"Töltés ütemezve","fault":"Töltési hiba","power_fault":"Töltőhiba","no_power":"Nincs áram a töltőn","starting":"A töltés hamarosan indul","ready":"Csatlakoztatva, nem tölt","plugged":"Csatlakoztatva","asleep":"Energiatakarékos mód","offline":"Nincs kapcsolat","updating":"Szoftverfrissítés","unknown":"Ismeretlen","unavailable":"Nem elérhető","open":"Nyitva","locked":"Zárva","unlocked":"Nyitva (zár)","locking":"Zárás","unlocking":"Zárnyitás","jammed":"A zár elakadt","home":"Otthon","away":"Távol","service_soon":"Hamarosan szerviz","service_due":"Szerviz esedékes","service_overdue":"Szerviz lejárt","service_check":"Szerviz: ellenőrizd az autót","door":"Ajtó","window":"Ablak","tire":"Guminyomás","hood":"Motorháztető","tailgate":"Csomagtérajtó","sunroof":"Tetőablak","tank_lid":"Tanksapka fedele","charge_flap":"Töltőnyílás fedele","brake_fluid":"Fékfolyadékszint","oil":"Olajszint","coolant":"Hűtőfolyadékszint","washer_fluid":"Ablakmosó szintje","bulb":"Izzók","pos_fl":"bal első","pos_fr":"jobb első","pos_rl":"bal hátsó","pos_rr":"jobb hátsó","pos_left":"bal","pos_right":"jobb","pos_center":"középső","pos_front":"első","pos_rear":"hátsó","low_beam":"Tompított fény","high_beam":"Távolsági fény","drl":"Nappali fény","position_light":"Helyzetjelző","turn_light":"Irányjelző","brake_light":"Féklámpa","fog_light":"Ködlámpa","reverse_light":"Tolatólámpa","plate_light":"Rendszámvilágítás","side_light":"Oldalsó jelzőfény","hazard_light":"Vészvillogó","battery":"Akkumulátor","range":"Elektromos hatótáv","fuel":"Üzemanyag","fuel_range":"Hatótáv üzemanyaggal","odometer":"Futásteljesítmény","charging_state":"Töltés állapota","charger_connection":"Töltőcsatlakozás","charger_status":"Töltő áramellátása","charging_type":"Töltés típusa (AC / DC)","charging_power":"Töltési teljesítmény","charging_time":"Hátralévő idő","charge_target":"Töltési cél","connection":"Az autó kapcsolata","engine":"Motor","driving_state":"Vezetés","climate":"Klíma","climate_on":"Klíma bekapcsolva","location":"Hely","direction":"Irány (fok)","lock":"Zár","service":"Szerviz","service_distance":"Szervizig","electric":"Elektromos","plug_in_hybrid":"Plug-in hibrid","combustion":"Benzin, dízel vagy hibrid","btn_lock":"Zárás","btn_unlock":"Nyitás","btn_climate_start":"Klíma indítása","btn_climate_stop":"Klíma leállítása","btn_engine_start":"Motor indítása","btn_engine_stop":"Motor leállítása","btn_flash":"Fények villantása","btn_honk":"Kürt","btn_honk_flash":"Kürt és fények","btn_lock_reduced":"Zárás, csökkentett védelem","confirm":"Koppints újra","sec_general":"Akkumulátor, üzemanyag és út","sec_openings":"Ajtók, ablakok és zár","sec_warnings":"Gumik, folyadékok és szerviz","sec_buttons":"A gombok entitásai"},"it":{"name":"Veicolo","no_vehicle":"Scegli l'auto o le sue entità","parked":"Parcheggiata","driving":"In uso","engine_on":"Motore acceso","charging":"In carica","discharging":"In scarica","done":"Carica completata","scheduled":"Carica programmata","fault":"Errore di carica","power_fault":"Guasto della colonnina","no_power":"Nessuna corrente dalla colonnina","starting":"La carica sta per iniziare","ready":"Collegata, non in carica","plugged":"Collegata","asleep":"Risparmio energetico","offline":"Nessuna connessione","updating":"Aggiornamento software","unknown":"Sconosciuto","unavailable":"Non disponibile","open":"Aperto","locked":"Bloccata","unlocked":"Sbloccata","locking":"Blocco in corso","unlocking":"Sblocco in corso","jammed":"Serratura inceppata","home":"A casa","away":"Fuori casa","service_soon":"Tagliando in arrivo","service_due":"Tagliando da fare","service_overdue":"Tagliando scaduto","service_check":"Tagliando: controlla sull'auto","door":"Porta","window":"Finestrino","tire":"Pressione pneumatico","hood":"Cofano","tailgate":"Portellone","sunroof":"Tetto apribile","tank_lid":"Sportello carburante","charge_flap":"Sportello di ricarica","brake_fluid":"Livello liquido freni","oil":"Livello olio","coolant":"Livello liquido di raffreddamento","washer_fluid":"Livello lavavetri","bulb":"Lampadine","pos_fl":"davanti a sinistra","pos_fr":"davanti a destra","pos_rl":"dietro a sinistra","pos_rr":"dietro a destra","pos_left":"sinistra","pos_right":"destra","pos_center":"centro","pos_front":"davanti","pos_rear":"dietro","low_beam":"Anabbagliante","high_beam":"Abbagliante","drl":"Luce diurna","position_light":"Luce di posizione","turn_light":"Indicatore di direzione","brake_light":"Luce di stop","fog_light":"Fendinebbia","reverse_light":"Luce di retromarcia","plate_light":"Luce targa","side_light":"Luce laterale","hazard_light":"Luci di emergenza","battery":"Batteria","range":"Autonomia elettrica","fuel":"Carburante","fuel_range":"Autonomia carburante","odometer":"Chilometraggio","charging_state":"Stato della carica","charger_connection":"Collegamento alla colonnina","charger_status":"Corrente della colonnina","charging_type":"Tipo di carica (AC / DC)","charging_power":"Potenza di carica","charging_time":"Tempo rimanente","charge_target":"Obiettivo di carica","connection":"Connessione dell'auto","engine":"Motore","driving_state":"Guida","climate":"Climatizzazione","climate_on":"Climatizzazione accesa","location":"Posizione","direction":"Direzione (gradi)","lock":"Serratura","service":"Tagliando","service_distance":"Tagliando tra","electric":"Elettrica","plug_in_hybrid":"Ibrida plug-in","combustion":"Benzina, diesel o ibrida","btn_lock":"Blocca","btn_unlock":"Sblocca","btn_climate_start":"Avvia clima","btn_climate_stop":"Ferma clima","btn_engine_start":"Avvia motore","btn_engine_stop":"Spegni motore","btn_flash":"Lampeggia luci","btn_honk":"Clacson","btn_honk_flash":"Clacson e luci","btn_lock_reduced":"Blocca, protezione ridotta","confirm":"Tocca di nuovo","sec_general":"Batteria, carburante e viaggio","sec_openings":"Porte, finestrini e serratura","sec_warnings":"Pneumatici, liquidi e tagliando","sec_buttons":"Entità dei pulsanti"},"nb":{"name":"Kjøretøy","no_vehicle":"Velg bilen eller enhetene dens","parked":"Parkert","driving":"I bruk","engine_on":"Motoren går","charging":"Lader","discharging":"Lader ut","done":"Lading fullført","scheduled":"Lading planlagt","fault":"Ladefeil","power_fault":"Feil på laderen","no_power":"Ingen strøm ved laderen","starting":"Lading starter snart","ready":"Tilkoblet, lader ikke","plugged":"Tilkoblet","asleep":"Strømsparing","offline":"Ingen forbindelse","updating":"Oppdaterer programvare","unknown":"Ukjent","unavailable":"Utilgjengelig","open":"Åpen","locked":"Låst","unlocked":"Ulåst","locking":"Låser","unlocking":"Låser opp","jammed":"Låsen sitter fast","home":"Hjemme","away":"Borte","service_soon":"Service snart","service_due":"På tide med service","service_overdue":"Service forfalt","service_check":"Service: sjekk bilen","door":"Dør","window":"Vindu","tire":"Dekktrykk","hood":"Panser","tailgate":"Bakluke","sunroof":"Soltak","tank_lid":"Tankluke","charge_flap":"Ladeluke","brake_fluid":"Bremsevæskenivå","oil":"Oljenivå","coolant":"Kjølevæskenivå","washer_fluid":"Spylervæskenivå","bulb":"Pærer","pos_fl":"foran til venstre","pos_fr":"foran til høyre","pos_rl":"bak til venstre","pos_rr":"bak til høyre","pos_left":"venstre","pos_right":"høyre","pos_center":"midten","pos_front":"foran","pos_rear":"bak","low_beam":"Nærlys","high_beam":"Fjernlys","drl":"Kjørelys","position_light":"Parklys","turn_light":"Blinklys","brake_light":"Bremselys","fog_light":"Tåkelys","reverse_light":"Ryggelys","plate_light":"Skiltlys","side_light":"Sidemarkeringslys","hazard_light":"Varselblink","battery":"Batteri","range":"Elektrisk rekkevidde","fuel":"Drivstoff","fuel_range":"Rekkevidde på drivstoff","odometer":"Kilometerstand","charging_state":"Ladestatus","charger_connection":"Tilkobling til lader","charger_status":"Strøm fra lader","charging_type":"Ladetype (AC / DC)","charging_power":"Ladeeffekt","charging_time":"Tid til full","charge_target":"Lademål","connection":"Bilens tilkobling","engine":"Motor","driving_state":"Kjøring","climate":"Klima","climate_on":"Klima på","location":"Posisjon","direction":"Retning (grader)","lock":"Lås","service":"Service","service_distance":"Service om","electric":"Elektrisk","plug_in_hybrid":"Ladbar hybrid","combustion":"Bensin, diesel eller hybrid","btn_lock":"Lås","btn_unlock":"Lås opp","btn_climate_start":"Start klima","btn_climate_stop":"Stopp klima","btn_engine_start":"Start motor","btn_engine_stop":"Stopp motor","btn_flash":"Blink med lys","btn_honk":"Horn","btn_honk_flash":"Horn og lys","btn_lock_reduced":"Lås, redusert sikring","confirm":"Trykk igjen","sec_general":"Batteri, drivstoff og tur","sec_openings":"Dører, vinduer og lås","sec_warnings":"Dekk, væsker og service","sec_buttons":"Enheter for knappene"},"nl":{"name":"Voertuig","no_vehicle":"Kies de auto of de entiteiten","parked":"Geparkeerd","driving":"In gebruik","engine_on":"Motor draait","charging":"Laadt","discharging":"Ontlaadt","done":"Laden voltooid","scheduled":"Laden gepland","fault":"Laadfout","power_fault":"Storing laadpaal","no_power":"Geen stroom bij de laadpaal","starting":"Laden begint zo","ready":"Aangesloten, laadt niet","plugged":"Aangesloten","asleep":"Energiebesparing","offline":"Geen verbinding","updating":"Software wordt bijgewerkt","unknown":"Onbekend","unavailable":"Niet beschikbaar","open":"Open","locked":"Vergrendeld","unlocked":"Ontgrendeld","locking":"Vergrendelen","unlocking":"Ontgrendelen","jammed":"Slot geblokkeerd","home":"Thuis","away":"Afwezig","service_soon":"Onderhoud binnenkort","service_due":"Onderhoud nodig","service_overdue":"Onderhoud te laat","service_check":"Onderhoud: controleer de auto","door":"Portier","window":"Raam","tire":"Bandenspanning","hood":"Motorkap","tailgate":"Achterklep","sunroof":"Schuifdak","tank_lid":"Tankklep","charge_flap":"Laadklep","brake_fluid":"Remvloeistofpeil","oil":"Oliepeil","coolant":"Koelvloeistofpeil","washer_fluid":"Ruitensproeierpeil","bulb":"Lampen","pos_fl":"links voor","pos_fr":"rechts voor","pos_rl":"links achter","pos_rr":"rechts achter","pos_left":"links","pos_right":"rechts","pos_center":"midden","pos_front":"voor","pos_rear":"achter","low_beam":"Dimlicht","high_beam":"Grootlicht","drl":"Dagrijlicht","position_light":"Stadslicht","turn_light":"Richtingaanwijzer","brake_light":"Remlicht","fog_light":"Mistlicht","reverse_light":"Achteruitrijlicht","plate_light":"Kentekenverlichting","side_light":"Zijmarkeringslicht","hazard_light":"Alarmlichten","battery":"Batterij","range":"Elektrisch bereik","fuel":"Brandstof","fuel_range":"Bereik op brandstof","odometer":"Kilometerstand","charging_state":"Laadstatus","charger_connection":"Verbinding met laadpaal","charger_status":"Stroom van laadpaal","charging_type":"Laadtype (AC / DC)","charging_power":"Laadvermogen","charging_time":"Tijd tot vol","charge_target":"Laaddoel","connection":"Verbinding van de auto","engine":"Motor","driving_state":"Rijden","climate":"Klimaat","climate_on":"Klimaat aan","location":"Locatie","direction":"Richting (graden)","lock":"Slot","service":"Onderhoud","service_distance":"Onderhoud over","electric":"Elektrisch","plug_in_hybrid":"Plug-in hybride","combustion":"Benzine, diesel of hybride","btn_lock":"Vergrendelen","btn_unlock":"Ontgrendelen","btn_climate_start":"Klimaat starten","btn_climate_stop":"Klimaat stoppen","btn_engine_start":"Motor starten","btn_engine_stop":"Motor stoppen","btn_flash":"Lichten knipperen","btn_honk":"Claxon","btn_honk_flash":"Claxon en lichten","btn_lock_reduced":"Vergrendelen, beperkte beveiliging","confirm":"Bevestigen","sec_general":"Batterij, brandstof en rit","sec_openings":"Portieren, ramen en slot","sec_warnings":"Banden, vloeistoffen en onderhoud","sec_buttons":"Entiteiten van de knoppen"},"pl":{"name":"Pojazd","no_vehicle":"Wybierz samochód lub jego encje","parked":"Zaparkowany","driving":"W użyciu","engine_on":"Silnik pracuje","charging":"Ładowanie","discharging":"Rozładowywanie","done":"Ładowanie zakończone","scheduled":"Ładowanie zaplanowane","fault":"Błąd ładowania","power_fault":"Awaria ładowarki","no_power":"Brak prądu w ładowarce","starting":"Ładowanie zaraz się zacznie","ready":"Podłączony, nie ładuje","plugged":"Podłączony","asleep":"Oszczędzanie energii","offline":"Brak połączenia","updating":"Aktualizacja oprogramowania","unknown":"Nieznany","unavailable":"Niedostępny","open":"Otwarte","locked":"Zablokowany","unlocked":"Odblokowany","locking":"Blokowanie","unlocking":"Odblokowywanie","jammed":"Zamek zacięty","home":"W domu","away":"Poza domem","service_soon":"Wkrótce przegląd","service_due":"Czas na przegląd","service_overdue":"Przegląd po terminie","service_check":"Przegląd: sprawdź samochód","door":"Drzwi","window":"Szyba","tire":"Ciśnienie w oponie","hood":"Maska","tailgate":"Klapa bagażnika","sunroof":"Szyberdach","tank_lid":"Klapka wlewu paliwa","charge_flap":"Klapka ładowania","brake_fluid":"Poziom płynu hamulcowego","oil":"Poziom oleju","coolant":"Poziom płynu chłodniczego","washer_fluid":"Poziom płynu do spryskiwaczy","bulb":"Żarówki","pos_fl":"przód lewy","pos_fr":"przód prawy","pos_rl":"tył lewy","pos_rr":"tył prawy","pos_left":"po lewej","pos_right":"po prawej","pos_center":"środek","pos_front":"przód","pos_rear":"tył","low_beam":"Światło mijania","high_beam":"Światło drogowe","drl":"Światło dzienne","position_light":"Światło pozycyjne","turn_light":"Kierunkowskaz","brake_light":"Światło hamowania","fog_light":"Światło przeciwmgielne","reverse_light":"Światło cofania","plate_light":"Oświetlenie tablicy","side_light":"Światło boczne","hazard_light":"Światła awaryjne","battery":"Bateria","range":"Zasięg elektryczny","fuel":"Paliwo","fuel_range":"Zasięg na paliwie","odometer":"Przebieg","charging_state":"Stan ładowania","charger_connection":"Połączenie z ładowarką","charger_status":"Zasilanie ładowarki","charging_type":"Typ ładowania (AC / DC)","charging_power":"Moc ładowania","charging_time":"Pozostały czas","charge_target":"Cel ładowania","connection":"Połączenie samochodu","engine":"Silnik","driving_state":"Jazda","climate":"Klimatyzacja","climate_on":"Klimatyzacja włączona","location":"Lokalizacja","direction":"Kierunek (stopnie)","lock":"Zamek","service":"Przegląd","service_distance":"Przegląd za","electric":"Elektryczny","plug_in_hybrid":"Hybryda plug-in","combustion":"Benzyna, diesel lub hybryda","btn_lock":"Zablokuj","btn_unlock":"Odblokuj","btn_climate_start":"Włącz klimatyzację","btn_climate_stop":"Wyłącz klimatyzację","btn_engine_start":"Uruchom silnik","btn_engine_stop":"Wyłącz silnik","btn_flash":"Mignij światłami","btn_honk":"Klakson","btn_honk_flash":"Klakson i światła","btn_lock_reduced":"Zablokuj, ograniczona ochrona","confirm":"Dotknij ponownie","sec_general":"Bateria, paliwo i podróż","sec_openings":"Drzwi, szyby i zamek","sec_warnings":"Opony, płyny i przegląd","sec_buttons":"Encje przycisków"},"pt-BR":{"name":"Veículo","no_vehicle":"Escolha o carro ou suas entidades","parked":"Estacionado","driving":"Em uso","engine_on":"Motor ligado","charging":"Carregando","discharging":"Descarregando","done":"Recarga concluída","scheduled":"Recarga programada","fault":"Falha na recarga","power_fault":"Falha do carregador","no_power":"Sem energia no carregador","starting":"A recarga vai começar","ready":"Conectado, sem carregar","plugged":"Conectado","asleep":"Economia de energia","offline":"Sem conexão","updating":"Atualizando o software","unknown":"Desconhecido","unavailable":"Indisponível","open":"Aberto","locked":"Trancado","unlocked":"Destrancado","locking":"Trancando","unlocking":"Destrancando","jammed":"Fechadura travada","home":"Em casa","away":"Fora","service_soon":"Revisão em breve","service_due":"Hora da revisão","service_overdue":"Revisão atrasada","service_check":"Revisão: verifique no carro","door":"Porta","window":"Vidro","tire":"Pressão do pneu","hood":"Capô","tailgate":"Porta-malas","sunroof":"Teto solar","tank_lid":"Tampa do tanque","charge_flap":"Tampa de recarga","brake_fluid":"Nível do fluido de freio","oil":"Nível do óleo","coolant":"Nível do líquido de arrefecimento","washer_fluid":"Nível do lavador de para-brisa","bulb":"Lâmpadas","pos_fl":"dianteiro esquerdo","pos_fr":"dianteiro direito","pos_rl":"traseiro esquerdo","pos_rr":"traseiro direito","pos_left":"lado esquerdo","pos_right":"lado direito","pos_center":"centro","pos_front":"frente","pos_rear":"traseira","low_beam":"Farol baixo","high_beam":"Farol alto","drl":"Luz diurna","position_light":"Luz de posição","turn_light":"Seta","brake_light":"Luz de freio","fog_light":"Farol de neblina","reverse_light":"Luz de ré","plate_light":"Luz da placa","side_light":"Luz lateral","hazard_light":"Pisca-alerta","battery":"Bateria","range":"Autonomia elétrica","fuel":"Combustível","fuel_range":"Autonomia de combustível","odometer":"Quilometragem","charging_state":"Estado da recarga","charger_connection":"Conexão ao carregador","charger_status":"Energia do carregador","charging_type":"Tipo de recarga (AC / DC)","charging_power":"Potência de recarga","charging_time":"Tempo restante","charge_target":"Meta de recarga","connection":"Conexão do carro","engine":"Motor","driving_state":"Condução","climate":"Climatização","climate_on":"Climatização ligada","location":"Localização","direction":"Direção (graus)","lock":"Fechadura","service":"Revisão","service_distance":"Revisão em","electric":"Elétrico","plug_in_hybrid":"Híbrido plug-in","combustion":"Gasolina, diesel ou híbrido","btn_lock":"Trancar","btn_unlock":"Destrancar","btn_climate_start":"Ligar clima","btn_climate_stop":"Desligar clima","btn_engine_start":"Ligar motor","btn_engine_stop":"Desligar motor","btn_flash":"Piscar faróis","btn_honk":"Buzina","btn_honk_flash":"Buzina e faróis","btn_lock_reduced":"Trancar, proteção reduzida","confirm":"Toque novamente","sec_general":"Bateria, combustível e viagem","sec_openings":"Portas, vidros e fechadura","sec_warnings":"Pneus, fluidos e revisão","sec_buttons":"Entidades dos botões"},"pt-PT":{"name":"Veículo","no_vehicle":"Escolha o carro ou as suas entidades","parked":"Estacionado","driving":"Em utilização","engine_on":"Motor a trabalhar","charging":"A carregar","discharging":"A descarregar","done":"Carregamento concluído","scheduled":"Carregamento agendado","fault":"Falha no carregamento","power_fault":"Falha do carregador","no_power":"Sem energia no carregador","starting":"O carregamento vai começar","ready":"Ligado à tomada, sem carregar","plugged":"Ligado à tomada","asleep":"Poupança de energia","offline":"Sem ligação","updating":"A atualizar o software","unknown":"Desconhecido","unavailable":"Indisponível","open":"Aberto","locked":"Trancado","unlocked":"Destrancado","locking":"A trancar","unlocking":"A destrancar","jammed":"Fechadura encravada","home":"Em casa","away":"Fora","service_soon":"Revisão em breve","service_due":"Revisão a fazer","service_overdue":"Revisão em atraso","service_check":"Revisão: verifique no carro","door":"Porta","window":"Vidro","tire":"Pressão do pneu","hood":"Capô","tailgate":"Porta da bagageira","sunroof":"Teto de abrir","tank_lid":"Tampa do depósito","charge_flap":"Tampa de carregamento","brake_fluid":"Nível do óleo dos travões","oil":"Nível do óleo","coolant":"Nível do líquido de refrigeração","washer_fluid":"Nível do lava-vidros","bulb":"Lâmpadas","pos_fl":"dianteiro esquerdo","pos_fr":"dianteiro direito","pos_rl":"traseiro esquerdo","pos_rr":"traseiro direito","pos_left":"lado esquerdo","pos_right":"lado direito","pos_center":"centro","pos_front":"frente","pos_rear":"traseira","low_beam":"Médios","high_beam":"Máximos","drl":"Luz diurna","position_light":"Luz de presença","turn_light":"Pisca","brake_light":"Luz de travagem","fog_light":"Luz de nevoeiro","reverse_light":"Luz de marcha-atrás","plate_light":"Luz da matrícula","side_light":"Luz lateral","hazard_light":"Quatro piscas","battery":"Bateria","range":"Autonomia elétrica","fuel":"Combustível","fuel_range":"Autonomia de combustível","odometer":"Quilometragem","charging_state":"Estado do carregamento","charger_connection":"Ligação ao carregador","charger_status":"Energia do carregador","charging_type":"Tipo de carregamento (AC / DC)","charging_power":"Potência de carregamento","charging_time":"Tempo restante","charge_target":"Objetivo de carregamento","connection":"Ligação do carro","engine":"Motor","driving_state":"Condução","climate":"Climatização","climate_on":"Climatização ligada","location":"Localização","direction":"Direção (graus)","lock":"Fechadura","service":"Revisão","service_distance":"Revisão em","electric":"Elétrico","plug_in_hybrid":"Híbrido plug-in","combustion":"Gasolina, gasóleo ou híbrido","btn_lock":"Trancar","btn_unlock":"Destrancar","btn_climate_start":"Ligar climatização","btn_climate_stop":"Desligar climatização","btn_engine_start":"Ligar motor","btn_engine_stop":"Desligar motor","btn_flash":"Sinal de luzes","btn_honk":"Buzina","btn_honk_flash":"Buzina e luzes","btn_lock_reduced":"Trancar, proteção reduzida","confirm":"Toque novamente","sec_general":"Bateria, combustível e viagem","sec_openings":"Portas, vidros e fechadura","sec_warnings":"Pneus, líquidos e revisão","sec_buttons":"Entidades dos botões"},"ro":{"name":"Vehicul","no_vehicle":"Alege mașina sau entitățile ei","parked":"Parcată","driving":"În uz","engine_on":"Motor pornit","charging":"Se încarcă","discharging":"Se descarcă","done":"Încărcare finalizată","scheduled":"Încărcare programată","fault":"Eroare de încărcare","power_fault":"Defect la stație","no_power":"Fără curent la stație","starting":"Încărcarea începe imediat","ready":"Conectată, nu se încarcă","plugged":"Conectată","asleep":"Economisire energie","offline":"Fără conexiune","updating":"Se actualizează software-ul","unknown":"Necunoscut","unavailable":"Indisponibil","open":"Deschis","locked":"Încuiată","unlocked":"Descuiată","locking":"Se încuie","unlocking":"Se descuie","jammed":"Încuietoare blocată","home":"Acasă","away":"Plecat","service_soon":"Revizie în curând","service_due":"Revizie necesară","service_overdue":"Revizie depășită","service_check":"Revizie: verifică mașina","door":"Ușă","window":"Geam","tire":"Presiune anvelopă","hood":"Capotă","tailgate":"Hayon","sunroof":"Trapă","tank_lid":"Clapetă rezervor","charge_flap":"Clapetă de încărcare","brake_fluid":"Nivel lichid de frână","oil":"Nivel ulei","coolant":"Nivel lichid de răcire","washer_fluid":"Nivel lichid de parbriz","bulb":"Becuri","pos_fl":"stânga față","pos_fr":"dreapta față","pos_rl":"stânga spate","pos_rr":"dreapta spate","pos_left":"stânga","pos_right":"dreapta","pos_center":"centru","pos_front":"față","pos_rear":"spate","low_beam":"Fază scurtă","high_beam":"Fază lungă","drl":"Lumină de zi","position_light":"Lumină de poziție","turn_light":"Semnalizator","brake_light":"Lumină de frână","fog_light":"Proiector de ceață","reverse_light":"Lumină de marșarier","plate_light":"Lumină număr","side_light":"Lumină laterală","hazard_light":"Avarii","battery":"Baterie","range":"Autonomie electrică","fuel":"Combustibil","fuel_range":"Autonomie combustibil","odometer":"Kilometraj","charging_state":"Starea încărcării","charger_connection":"Conexiune la stație","charger_status":"Alimentarea stației","charging_type":"Tip de încărcare (AC / DC)","charging_power":"Putere de încărcare","charging_time":"Timp rămas","charge_target":"Țintă de încărcare","connection":"Conexiunea mașinii","engine":"Motor","driving_state":"Condus","climate":"Climatizare","climate_on":"Climatizare pornită","location":"Locație","direction":"Direcție (grade)","lock":"Încuietoare","service":"Revizie","service_distance":"Revizie în","electric":"Electric","plug_in_hybrid":"Hibrid plug-in","combustion":"Benzină, diesel sau hibrid","btn_lock":"Încuie","btn_unlock":"Descuie","btn_climate_start":"Pornește clima","btn_climate_stop":"Oprește clima","btn_engine_start":"Pornește motorul","btn_engine_stop":"Oprește motorul","btn_flash":"Aprinde farurile scurt","btn_honk":"Claxon","btn_honk_flash":"Claxon și faruri","btn_lock_reduced":"Încuie, protecție redusă","confirm":"Atinge din nou","sec_general":"Baterie, combustibil și drum","sec_openings":"Uși, geamuri și încuietoare","sec_warnings":"Anvelope, lichide și revizie","sec_buttons":"Entitățile butoanelor"},"ru":{"name":"Автомобиль","no_vehicle":"Выберите автомобиль или его объекты","parked":"Припаркован","driving":"Используется","engine_on":"Двигатель работает","charging":"Зарядка","discharging":"Разрядка","done":"Зарядка завершена","scheduled":"Зарядка запланирована","fault":"Ошибка зарядки","power_fault":"Неисправность станции","no_power":"Нет питания на станции","starting":"Зарядка скоро начнётся","ready":"Подключён, не заряжается","plugged":"Подключён","asleep":"Энергосбережение","offline":"Нет связи","updating":"Обновление ПО","unknown":"Неизвестно","unavailable":"Недоступно","open":"Открыто","locked":"Заперт","unlocked":"Не заперт","locking":"Запирается","unlocking":"Отпирается","jammed":"Замок заклинило","home":"Дома","away":"Не дома","service_soon":"Скоро ТО","service_due":"Пора на ТО","service_overdue":"ТО просрочено","service_check":"ТО: проверьте автомобиль","door":"Дверь","window":"Окно","tire":"Давление в шине","hood":"Капот","tailgate":"Дверь багажника","sunroof":"Люк","tank_lid":"Лючок бака","charge_flap":"Лючок зарядки","brake_fluid":"Уровень тормозной жидкости","oil":"Уровень масла","coolant":"Уровень охлаждающей жидкости","washer_fluid":"Уровень омывателя","bulb":"Лампы","pos_fl":"спереди слева","pos_fr":"спереди справа","pos_rl":"сзади слева","pos_rr":"сзади справа","pos_left":"слева","pos_right":"справа","pos_center":"в центре","pos_front":"спереди","pos_rear":"сзади","low_beam":"Ближний свет","high_beam":"Дальний свет","drl":"Дневной свет","position_light":"Габаритный огонь","turn_light":"Указатель поворота","brake_light":"Стоп-сигнал","fog_light":"Противотуманный свет","reverse_light":"Фонарь заднего хода","plate_light":"Подсветка номера","side_light":"Боковой габарит","hazard_light":"Аварийные огни","battery":"Батарея","range":"Запас хода на электротяге","fuel":"Топливо","fuel_range":"Запас хода на топливе","odometer":"Пробег","charging_state":"Состояние зарядки","charger_connection":"Подключение к станции","charger_status":"Питание станции","charging_type":"Тип зарядки (AC / DC)","charging_power":"Мощность зарядки","charging_time":"Осталось времени","charge_target":"Цель зарядки","connection":"Связь с автомобилем","engine":"Двигатель","driving_state":"Движение","climate":"Климат","climate_on":"Климат включён","location":"Местоположение","direction":"Направление (градусы)","lock":"Замок","service":"ТО","service_distance":"ТО через","electric":"Электрический","plug_in_hybrid":"Подключаемый гибрид","combustion":"Бензин, дизель или гибрид","btn_lock":"Запереть","btn_unlock":"Отпереть","btn_climate_start":"Включить климат","btn_climate_stop":"Выключить климат","btn_engine_start":"Запустить двигатель","btn_engine_stop":"Заглушить двигатель","btn_flash":"Мигнуть фарами","btn_honk":"Сигнал","btn_honk_flash":"Сигнал и фары","btn_lock_reduced":"Запереть, неполная охрана","confirm":"Нажмите ещё раз","sec_general":"Батарея, топливо и поездка","sec_openings":"Двери, окна и замок","sec_warnings":"Шины, жидкости и ТО","sec_buttons":"Объекты кнопок"},"sr":{"name":"Возило","no_vehicle":"Изаберите аутомобил или његове ентитете","parked":"Паркирано","driving":"У употреби","engine_on":"Мотор ради","charging":"Пуњење","discharging":"Пражњење","done":"Пуњење завршено","scheduled":"Пуњење заказано","fault":"Грешка пуњења","power_fault":"Квар пуњача","no_power":"Нема струје на пуњачу","starting":"Пуњење ускоро почиње","ready":"Прикључено, не пуни се","plugged":"Прикључено","asleep":"Уштеда енергије","offline":"Нема везе","updating":"Ажурирање софтвера","unknown":"Непознато","unavailable":"Недоступно","open":"Отворено","locked":"Закључано","unlocked":"Откључано","locking":"Закључавање","unlocking":"Откључавање","jammed":"Брава заглављена","home":"Код куће","away":"Одсутно","service_soon":"Сервис ускоро","service_due":"Време за сервис","service_overdue":"Сервис касни","service_check":"Сервис: проверите аутомобил","door":"Врата","window":"Прозор","tire":"Притисак у гуми","hood":"Хауба","tailgate":"Врата пртљажника","sunroof":"Кровни прозор","tank_lid":"Поклопац резервоара","charge_flap":"Поклопац пуњења","brake_fluid":"Ниво кочионе течности","oil":"Ниво уља","coolant":"Ниво расхладне течности","washer_fluid":"Ниво течности за стакла","bulb":"Сијалице","pos_fl":"напред лево","pos_fr":"напред десно","pos_rl":"позади лево","pos_rr":"позади десно","pos_left":"лево","pos_right":"десно","pos_center":"у средини","pos_front":"напред","pos_rear":"позади","low_beam":"Оборено светло","high_beam":"Дуго светло","drl":"Дневно светло","position_light":"Позиционо светло","turn_light":"Показивач правца","brake_light":"Стоп светло","fog_light":"Светло за маглу","reverse_light":"Светло за ход уназад","plate_light":"Светло таблице","side_light":"Бочно светло","hazard_light":"Сва четири показивача","battery":"Батерија","range":"Домет на струју","fuel":"Гориво","fuel_range":"Домет на гориво","odometer":"Километража","charging_state":"Стање пуњења","charger_connection":"Веза са пуњачем","charger_status":"Напајање пуњача","charging_type":"Врста пуњења (AC / DC)","charging_power":"Снага пуњења","charging_time":"Преостало време","charge_target":"Циљ пуњења","connection":"Веза аутомобила","engine":"Мотор","driving_state":"Вожња","climate":"Клима","climate_on":"Клима укључена","location":"Локација","direction":"Смер (степени)","lock":"Брава","service":"Сервис","service_distance":"Сервис за","electric":"Електрични","plug_in_hybrid":"Plug-in хибрид","combustion":"Бензин, дизел или хибрид","btn_lock":"Закључај","btn_unlock":"Откључај","btn_climate_start":"Укључи климу","btn_climate_stop":"Искључи климу","btn_engine_start":"Покрени мотор","btn_engine_stop":"Заустави мотор","btn_flash":"Затрепти светлима","btn_honk":"Сирена","btn_honk_flash":"Сирена и светла","btn_lock_reduced":"Закључај, смањена заштита","confirm":"Додирните поново","sec_general":"Батерија, гориво и пут","sec_openings":"Врата, прозори и брава","sec_warnings":"Гуме, течности и сервис","sec_buttons":"Ентитети дугмади"},"sr-Latn":{"name":"Vozilo","no_vehicle":"Izaberite automobil ili njegove entitete","parked":"Parkirano","driving":"U upotrebi","engine_on":"Motor radi","charging":"Punjenje","discharging":"Pražnjenje","done":"Punjenje završeno","scheduled":"Punjenje zakazano","fault":"Greška punjenja","power_fault":"Kvar punjača","no_power":"Nema struje na punjaču","starting":"Punjenje uskoro počinje","ready":"Priključeno, ne puni se","plugged":"Priključeno","asleep":"Ušteda energije","offline":"Nema veze","updating":"Ažuriranje softvera","unknown":"Nepoznato","unavailable":"Nedostupno","open":"Otvoreno","locked":"Zaključano","unlocked":"Otključano","locking":"Zaključavanje","unlocking":"Otključavanje","jammed":"Brava zaglavljena","home":"Kod kuće","away":"Odsutno","service_soon":"Servis uskoro","service_due":"Vreme za servis","service_overdue":"Servis kasni","service_check":"Servis: proverite automobil","door":"Vrata","window":"Prozor","tire":"Pritisak u gumi","hood":"Hauba","tailgate":"Vrata prtljažnika","sunroof":"Krovni prozor","tank_lid":"Poklopac rezervoara","charge_flap":"Poklopac punjenja","brake_fluid":"Nivo kočione tečnosti","oil":"Nivo ulja","coolant":"Nivo rashladne tečnosti","washer_fluid":"Nivo tečnosti za stakla","bulb":"Sijalice","pos_fl":"napred levo","pos_fr":"napred desno","pos_rl":"pozadi levo","pos_rr":"pozadi desno","pos_left":"levo","pos_right":"desno","pos_center":"u sredini","pos_front":"napred","pos_rear":"pozadi","low_beam":"Oboreno svetlo","high_beam":"Dugo svetlo","drl":"Dnevno svetlo","position_light":"Poziciono svetlo","turn_light":"Pokazivač pravca","brake_light":"Stop svetlo","fog_light":"Svetlo za maglu","reverse_light":"Svetlo za hod unazad","plate_light":"Svetlo tablice","side_light":"Bočno svetlo","hazard_light":"Sva četiri pokazivača","battery":"Baterija","range":"Domet na struju","fuel":"Gorivo","fuel_range":"Domet na gorivo","odometer":"Kilometraža","charging_state":"Stanje punjenja","charger_connection":"Veza sa punjačem","charger_status":"Napajanje punjača","charging_type":"Vrsta punjenja (AC / DC)","charging_power":"Snaga punjenja","charging_time":"Preostalo vreme","charge_target":"Cilj punjenja","connection":"Veza automobila","engine":"Motor","driving_state":"Vožnja","climate":"Klima","climate_on":"Klima uključena","location":"Lokacija","direction":"Smer (stepeni)","lock":"Brava","service":"Servis","service_distance":"Servis za","electric":"Električni","plug_in_hybrid":"Plug-in hibrid","combustion":"Benzin, dizel ili hibrid","btn_lock":"Zaključaj","btn_unlock":"Otključaj","btn_climate_start":"Uključi klimu","btn_climate_stop":"Isključi klimu","btn_engine_start":"Pokreni motor","btn_engine_stop":"Zaustavi motor","btn_flash":"Zatrepti svetlima","btn_honk":"Sirena","btn_honk_flash":"Sirena i svetla","btn_lock_reduced":"Zaključaj, smanjena zaštita","confirm":"Dodirnite ponovo","sec_general":"Baterija, gorivo i put","sec_openings":"Vrata, prozori i brava","sec_warnings":"Gume, tečnosti i servis","sec_buttons":"Entiteti dugmadi"},"sv":{"name":"Fordon","no_vehicle":"Välj bilen eller dess entiteter","parked":"Parkerad","driving":"Används","engine_on":"Motorn är igång","charging":"Laddar","discharging":"Laddar ur","done":"Laddning klar","scheduled":"Laddning schemalagd","fault":"Laddningsfel","power_fault":"Fel på laddaren","no_power":"Ingen ström i laddaren","starting":"Laddningen börjar strax","ready":"Ansluten, laddar inte","plugged":"Ansluten","asleep":"Energisparläge","offline":"Ingen anslutning","updating":"Uppdaterar programvara","unknown":"Okänd","unavailable":"Otillgänglig","open":"Öppen","locked":"Låst","unlocked":"Olåst","locking":"Låser","unlocking":"Låser upp","jammed":"Låset har fastnat","home":"Hemma","away":"Borta","service_soon":"Service snart","service_due":"Dags för service","service_overdue":"Service försenad","service_check":"Service: kontrollera bilen","door":"Dörr","window":"Fönster","tire":"Däcktryck","hood":"Motorhuv","tailgate":"Baklucka","sunroof":"Taklucka","tank_lid":"Tanklucka","charge_flap":"Laddlucka","brake_fluid":"Bromsvätskenivå","oil":"Oljenivå","coolant":"Kylvätskenivå","washer_fluid":"Spolarvätskenivå","bulb":"Lampor","pos_fl":"vänster fram","pos_fr":"höger fram","pos_rl":"vänster bak","pos_rr":"höger bak","pos_left":"vänster","pos_right":"höger","pos_center":"mitten","pos_front":"fram","pos_rear":"bak","low_beam":"Halvljus","high_beam":"Helljus","drl":"Varselljus","position_light":"Positionsljus","turn_light":"Körriktningsvisare","brake_light":"Bromsljus","fog_light":"Dimljus","reverse_light":"Backljus","plate_light":"Skyltbelysning","side_light":"Sidomarkeringsljus","hazard_light":"Varningsblinkers","battery":"Batteri","range":"Räckvidd på el","fuel":"Bränsle","fuel_range":"Räckvidd på bränsle","odometer":"Mätarställning","charging_state":"Laddningsstatus","charger_connection":"Anslutning till laddare","charger_status":"Ström från laddare","charging_type":"Laddningstyp (AC / DC)","charging_power":"Laddeffekt","charging_time":"Tid till full","charge_target":"Laddningsmål","connection":"Bilens anslutning","engine":"Motor","driving_state":"Körning","climate":"Klimat","climate_on":"Klimat på","location":"Plats","direction":"Riktning (grader)","lock":"Lås","service":"Service","service_distance":"Service om","electric":"El","plug_in_hybrid":"Laddhybrid","combustion":"Bensin, diesel eller hybrid","btn_lock":"Lås","btn_unlock":"Lås upp","btn_climate_start":"Starta klimat","btn_climate_stop":"Stoppa klimat","btn_engine_start":"Starta motorn","btn_engine_stop":"Stoppa motorn","btn_flash":"Blinka med ljusen","btn_honk":"Tuta","btn_honk_flash":"Tuta och blinka","btn_lock_reduced":"Lås, reducerat skydd","confirm":"Tryck igen","sec_general":"Batteri, bränsle och resa","sec_openings":"Dörrar, fönster och lås","sec_warnings":"Däck, vätskor och service","sec_buttons":"Knapparnas entiteter"},"tr":{"name":"Araç","no_vehicle":"Aracı veya varlıklarını seçin","parked":"Park halinde","driving":"Kullanımda","engine_on":"Motor çalışıyor","charging":"Şarj oluyor","discharging":"Deşarj oluyor","done":"Şarj tamamlandı","scheduled":"Şarj planlandı","fault":"Şarj hatası","power_fault":"Şarj cihazı arızası","no_power":"Şarj cihazında elektrik yok","starting":"Şarj başlamak üzere","ready":"Takılı, şarj olmuyor","plugged":"Takılı","asleep":"Güç tasarrufu","offline":"Bağlantı yok","updating":"Yazılım güncelleniyor","unknown":"Bilinmiyor","unavailable":"Kullanılamıyor","open":"Açık","locked":"Kilitli","unlocked":"Kilitli değil","locking":"Kilitleniyor","unlocking":"Kilit açılıyor","jammed":"Kilit sıkıştı","home":"Evde","away":"Dışarıda","service_soon":"Bakım yaklaşıyor","service_due":"Bakım zamanı","service_overdue":"Bakım gecikti","service_check":"Bakım: aracı kontrol edin","door":"Kapı","window":"Cam","tire":"Lastik basıncı","hood":"Kaput","tailgate":"Bagaj kapağı","sunroof":"Açılır tavan","tank_lid":"Yakıt kapağı","charge_flap":"Şarj kapağı","brake_fluid":"Fren hidroliği seviyesi","oil":"Yağ seviyesi","coolant":"Soğutma suyu seviyesi","washer_fluid":"Cam suyu seviyesi","bulb":"Ampuller","pos_fl":"sol ön","pos_fr":"sağ ön","pos_rl":"sol arka","pos_rr":"sağ arka","pos_left":"sol","pos_right":"sağ","pos_center":"orta","pos_front":"ön","pos_rear":"arka","low_beam":"Kısa far","high_beam":"Uzun far","drl":"Gündüz farı","position_light":"Park lambası","turn_light":"Sinyal lambası","brake_light":"Fren lambası","fog_light":"Sis lambası","reverse_light":"Geri vites lambası","plate_light":"Plaka lambası","side_light":"Yan işaret lambası","hazard_light":"Dörtlüler","battery":"Batarya","range":"Elektrikli menzil","fuel":"Yakıt","fuel_range":"Yakıt menzili","odometer":"Kilometre sayacı","charging_state":"Şarj durumu","charger_connection":"Şarj cihazı bağlantısı","charger_status":"Şarj cihazı gücü","charging_type":"Şarj türü (AC / DC)","charging_power":"Şarj gücü","charging_time":"Kalan süre","charge_target":"Şarj hedefi","connection":"Aracın bağlantısı","engine":"Motor","driving_state":"Sürüş","climate":"Klima","climate_on":"Klima açık","location":"Konum","direction":"Yön (derece)","lock":"Kilit","service":"Bakım","service_distance":"Bakıma kalan","electric":"Elektrikli","plug_in_hybrid":"Plug-in hibrit","combustion":"Benzinli, dizel veya hibrit","btn_lock":"Kilitle","btn_unlock":"Kilidi aç","btn_climate_start":"Klimayı başlat","btn_climate_stop":"Klimayı durdur","btn_engine_start":"Motoru çalıştır","btn_engine_stop":"Motoru durdur","btn_flash":"Farları yak söndür","btn_honk":"Korna","btn_honk_flash":"Korna ve farlar","btn_lock_reduced":"Kilitle, azaltılmış koruma","confirm":"Tekrar dokunun","sec_general":"Batarya, yakıt ve yolculuk","sec_openings":"Kapılar, camlar ve kilit","sec_warnings":"Lastikler, sıvılar ve bakım","sec_buttons":"Düğme varlıkları"},"uk":{"name":"Автомобіль","no_vehicle":"Виберіть автомобіль або його сутності","parked":"Припарковано","driving":"Використовується","engine_on":"Двигун працює","charging":"Заряджання","discharging":"Розряджання","done":"Заряджання завершено","scheduled":"Заряджання заплановано","fault":"Помилка заряджання","power_fault":"Несправність станції","no_power":"Немає живлення на станції","starting":"Заряджання скоро почнеться","ready":"Підключено, не заряджається","plugged":"Підключено","asleep":"Енергозбереження","offline":"Немає зв'язку","updating":"Оновлення ПЗ","unknown":"Невідомо","unavailable":"Недоступно","open":"Відчинено","locked":"Замкнено","unlocked":"Відімкнено","locking":"Замикається","unlocking":"Відмикається","jammed":"Замок заклинило","home":"Вдома","away":"Не вдома","service_soon":"Скоро ТО","service_due":"Час на ТО","service_overdue":"ТО прострочено","service_check":"ТО: перевірте автомобіль","door":"Двері","window":"Вікно","tire":"Тиск у шині","hood":"Капот","tailgate":"Кришка багажника","sunroof":"Люк","tank_lid":"Лючок бака","charge_flap":"Лючок заряджання","brake_fluid":"Рівень гальмівної рідини","oil":"Рівень оливи","coolant":"Рівень охолоджувальної рідини","washer_fluid":"Рівень омивача","bulb":"Лампи","pos_fl":"спереду ліворуч","pos_fr":"спереду праворуч","pos_rl":"ззаду ліворуч","pos_rr":"ззаду праворуч","pos_left":"ліворуч","pos_right":"праворуч","pos_center":"у центрі","pos_front":"спереду","pos_rear":"ззаду","low_beam":"Ближнє світло","high_beam":"Дальнє світло","drl":"Денне світло","position_light":"Габаритний вогонь","turn_light":"Покажчик повороту","brake_light":"Стоп-сигнал","fog_light":"Протитуманне світло","reverse_light":"Ліхтар заднього ходу","plate_light":"Підсвітка номера","side_light":"Бічний габарит","hazard_light":"Аварійні вогні","battery":"Батарея","range":"Запас ходу на електриці","fuel":"Пальне","fuel_range":"Запас ходу на пальному","odometer":"Пробіг","charging_state":"Стан заряджання","charger_connection":"Підключення до станції","charger_status":"Живлення станції","charging_type":"Тип заряджання (AC / DC)","charging_power":"Потужність заряджання","charging_time":"Залишилось часу","charge_target":"Ціль заряджання","connection":"Зв'язок з автомобілем","engine":"Двигун","driving_state":"Рух","climate":"Клімат","climate_on":"Клімат увімкнено","location":"Місцезнаходження","direction":"Напрямок (градуси)","lock":"Замок","service":"ТО","service_distance":"ТО через","electric":"Електричний","plug_in_hybrid":"Гібрид із зарядкою","combustion":"Бензин, дизель або гібрид","btn_lock":"Замкнути","btn_unlock":"Відімкнути","btn_climate_start":"Увімкнути клімат","btn_climate_stop":"Вимкнути клімат","btn_engine_start":"Запустити двигун","btn_engine_stop":"Заглушити двигун","btn_flash":"Блимнути фарами","btn_honk":"Сигнал","btn_honk_flash":"Сигнал і фари","btn_lock_reduced":"Замкнути, неповна охорона","confirm":"Натисніть ще раз","sec_general":"Батарея, пальне й поїздка","sec_openings":"Двері, вікна та замок","sec_warnings":"Шини, рідини й ТО","sec_buttons":"Сутності кнопок"}};
  const MODELS = [{
  "make": "Volvo",
  "paints": {
    "ice_white": ["Ice White","#eef0ee",0],
    "crystal_white": ["Crystal White","#e4e6e3",1],
    "onyx_black": ["Onyx Black","#16181b",1],
    "black_stone": ["Black Stone","#0f1011",0],
    "denim_blue": ["Denim Blue","#1f3450",1],
    "vapour_grey": ["Vapour Grey","#8f979b",0],
    "platinum_grey": ["Platinum Grey","#5b5f62",1],
    "thunder_grey": ["Thunder Grey","#3f474f",1],
    "silver_dawn": ["Silver Dawn","#c3c4c1",1],
    "aurora_silver": ["Aurora Silver","#b3b1ba",1],
    "bright_silver": ["Bright Silver","#b9bdc1",1],
    "osmium_grey": ["Osmium Grey","#6b6f72",1],
    "sand_dune": ["Sand Dune","#b5a892",1],
    "bright_dusk": ["Bright Dusk","#8d8378",1],
    "birch_light": ["Birch Light","#c2b8a4",1],
    "pebble_grey": ["Pebble Grey","#85827c",1],
    "heather_bronze": ["Heather Bronze","#7c6154",1],
    "maple_brown": ["Maple Brown","#4a3328",1],
    "mulberry_red": ["Mulberry Red","#571a28",1],
    "fusion_red": ["Fusion Red","#a3182a",1],
    "cloud_blue": ["Cloud Blue","#b4c3cc",0],
    "fjord_blue": ["Fjord Blue","#3d5d78",1],
    "bursting_blue": ["Bursting Blue","#1d4f9e",1],
    "forest_lake": ["Forest Lake","#1f4544",1],
    "sage_green": ["Sage Green","#7c8a7c",1],
    "pine_grey": ["Pine Grey","#4c5650",1],
    "frost_green": ["Frost Green","#a9b8a8",1],
    "moss_yellow": ["Moss Yellow","#c6c25a",0]
  },
  "models": {
    "ex30": {
      "name": "EX30",
      "match": "^EX30(?!.*(CC|CROSS))",
      "power": ["electric"],
      "l": 4.233,
      "w": 1.838,
      "h": 1.55,
      "wb": 2.65,
      "fo": 0.8,
      "wr": 0.345,
      "gc": 0.171,
      "clad": "#24272a",
      "arch": 1,
      "roof": "#15181b",
      "face": "closed",
      "port": "rear",
      "colors": ["cloud_blue","crystal_white","onyx_black","denim_blue","vapour_grey","sand_dune","moss_yellow"],
      "o": [[0.1,0.21,0.04],[0.015,0.33,0.06],[0,0.56,0.12],[0.015,0.8,0.07],[0.09,0.905,0.09],[0.5,0.965,0.3],[1,1.02,0.12],[1.14,1.045,0.05],[1.86,1.455,0.22],[2.4,1.545,0.4],[3.05,1.535,0.4],[3.8,1.455,0.07],[3.95,1.18,0.1],[4.12,1.02,0.05],[4.2,0.76,0.1],[4.233,0.52,0.08],[4.15,0.25,0.06]],
      "gb": [[1.26,1.03],[2.3,1.035],[3.1,1.06],[3.5,1.15]],
      "gt": [[1.88,1.4],[2.4,1.475],[3.05,1.465],[3.62,1.385]],
      "cowl": [1.14,1.045],
      "lid0": [0.1,0.91],
      "d": [1.06,2.18,3.14],
      "g": {"h":[3.76,1.46],"y":0.62},
      "head": [[0.05,0.84],[0.33,0.9],[0.36,0.84],[0.3,0.76],[0.06,0.74]],
      "tail": [[[4,1.1],[4.1,1.02],[4.12,0.93],[4,0.95]],[[4.05,0.88],[4.17,0.86],[4.19,0.76],[4.05,0.77]]],
      "wheel": 5
    },
    "ex30_cc": {
      "base": "ex30",
      "name": "EX30 Cross Country",
      "match": "^EX30.*(CC|CROSS)",
      "h": 1.567,
      "gc": 0.19,
      "lift": 0.018,
      "clad": "#1b1e20",
      "colors": ["cloud_blue","crystal_white","onyx_black","vapour_grey","sand_dune"]
    },
    "ex40": {
      "name": "EX40 / XC40 Recharge",
      "match": "^(EX40|XC40 (?!PETROL).*(ELECTRIC|RECHARGE))",
      "power": ["electric"],
      "l": 4.44,
      "w": 1.863,
      "h": 1.647,
      "wb": 2.702,
      "fo": 0.87,
      "wr": 0.36,
      "gc": 0.175,
      "clad": "#2a2d30",
      "arch": 1,
      "face": "closed",
      "rails": 1,
      "port": "rear",
      "colors": ["crystal_white","ice_white","onyx_black","vapour_grey","cloud_blue","denim_blue","fjord_blue","sand_dune","aurora_silver","silver_dawn","forest_lake","sage_green","heather_bronze"],
      "o": [[0.09,0.22,0.04],[0.01,0.38,0.06],[0,0.62,0.1],[0.005,0.86,0.06],[0.07,0.985,0.07],[0.5,1.045,0.3],[1.05,1.09,0.12],[1.2,1.115,0.05],[1.9,1.545,0.2],[2.45,1.645,0.4],[3.3,1.635,0.4],[4.05,1.565,0.06],[4.2,1.24,0.1],[4.33,1.06,0.05],[4.41,0.8,0.1],[4.44,0.55,0.08],[4.36,0.27,0.06]],
      "gb": [[1.33,1.1],[2.35,1.105],[2.95,1.125],[3.32,1.3],[3.66,1.34]],
      "gt": [[1.93,1.495],[2.45,1.575],[3.25,1.565],[3.8,1.505]],
      "cowl": [1.2,1.115],
      "lid0": [0.08,0.99],
      "d": [1.12,2.28,3.28],
      "g": {"h":[4,1.57],"y":0.66},
      "head": [[0.03,0.95],[0.34,1],[0.4,0.94],[0.3,0.85],[0.03,0.82]],
      "tail": [[[4.08,1.42],[4.13,1.42],[4.22,1.2],[4.34,1.05],[4.4,0.8],[4.24,0.8],[4.22,1],[4.1,1.16]]],
      "wheel": 5
    },
    "ec40": {
      "base": "ex40",
      "name": "EC40 / C40 Recharge",
      "match": "^(EC40|C40)",
      "h": 1.591,
      "gc": 0.171,
      "roof": "#15181b",
      "rails": 0,
      "colors": ["crystal_white","ice_white","onyx_black","vapour_grey","cloud_blue","denim_blue","fjord_blue","sand_dune","aurora_silver","silver_dawn","forest_lake","sage_green","fusion_red","heather_bronze"],
      "o": [[0.09,0.22,0.04],[0.01,0.38,0.06],[0,0.62,0.1],[0.005,0.86,0.06],[0.07,0.985,0.07],[0.5,1.045,0.3],[1.05,1.09,0.12],[1.2,1.115,0.05],[1.9,1.52,0.2],[2.4,1.591,0.35],[2.95,1.565,0.4],[3.65,1.4,0.3],[4.18,1.215,0.05],[4.34,1.13,0.04],[4.4,0.85,0.1],[4.44,0.55,0.08],[4.36,0.27,0.06]],
      "gb": [[1.33,1.1],[2.35,1.105],[2.95,1.13],[3.55,1.24]],
      "gt": [[1.93,1.47],[2.4,1.525],[2.95,1.5],[3.66,1.315]],
      "g": {"h":[3.3,1.49],"y":0.7},
      "tail": [[[3.98,1.22],[4.18,1.19],[4.34,1.1],[4.4,0.84],[4.26,0.84],[4.24,1.02],[4.05,1.12]]]
    },
    "ex60": {
      "name": "EX60",
      "match": "^EX60(?!.*(CC|CROSS))",
      "power": ["electric"],
      "l": 4.803,
      "w": 1.908,
      "h": 1.635,
      "wb": 2.97,
      "fo": 0.87,
      "wr": 0.375,
      "gc": 0.178,
      "clad": "#2b2e31",
      "arch": 1,
      "face": "closed",
      "port": "rear",
      "colors": ["crystal_white","ice_white","onyx_black","vapour_grey","denim_blue","sand_dune","aurora_silver","forest_lake","heather_bronze"],
      "o": [[0.1,0.21,0.05],[0.01,0.34,0.07],[0,0.58,0.14],[0.02,0.84,0.08],[0.1,0.945,0.1],[0.55,1.02,0.3],[1.1,1.075,0.12],[1.24,1.1,0.05],[2.05,1.545,0.25],[2.6,1.633,0.45],[3.4,1.6,0.45],[4.32,1.475,0.05],[4.46,1.21,0.1],[4.63,1.08,0.05],[4.76,0.82,0.12],[4.803,0.55,0.08],[4.72,0.25,0.06]],
      "gb": [[1.4,1.085],[2.5,1.085],[3.3,1.1],[3.98,1.21]],
      "gt": [[2.08,1.49],[2.6,1.565],[3.4,1.53],[4.1,1.41]],
      "cowl": [1.24,1.1],
      "lid0": [0.11,0.95],
      "d": [1.18,2.42,3.52],
      "g": {"h":[4.26,1.485],"y":0.64},
      "head": [[0.05,0.9],[0.4,0.955],[0.46,0.9],[0.34,0.835],[0.05,0.82]],
      "tail": [[[4.5,1.17],[4.62,1.07],[4.68,0.98],[4.5,1]],[[4.55,0.94],[4.7,0.93],[4.76,0.8],[4.58,0.8]]],
      "wheel": 6
    },
    "ex60_cc": {
      "base": "ex60",
      "name": "EX60 Cross Country",
      "match": "^EX60.*(CC|CROSS)",
      "h": 1.655,
      "gc": 0.198,
      "lift": 0.02,
      "clad": "#33373a",
      "colors": ["crystal_white","ice_white","onyx_black","vapour_grey","denim_blue","sand_dune","aurora_silver","forest_lake","heather_bronze","frost_green"]
    },
    "ex90": {
      "name": "EX90",
      "match": "^EX90",
      "power": ["electric"],
      "l": 5.037,
      "w": 1.964,
      "h": 1.744,
      "wb": 2.985,
      "fo": 0.94,
      "wr": 0.395,
      "gc": 0.213,
      "clad": "#2b2e31",
      "arch": 0,
      "face": "closed",
      "rails": 0,
      "lidar": 1,
      "port": "rear",
      "colors": ["crystal_white","onyx_black","vapour_grey","platinum_grey","denim_blue","silver_dawn","sand_dune","mulberry_red"],
      "o": [[0.11,0.25,0.05],[0.015,0.38,0.07],[0,0.64,0.14],[0.015,0.93,0.08],[0.09,1.05,0.08],[0.6,1.115,0.3],[1.18,1.165,0.12],[1.34,1.19,0.05],[2.1,1.63,0.22],[2.65,1.735,0.45],[3.7,1.735,0.45],[4.7,1.63,0.05],[4.84,1.26,0.1],[4.93,1.08,0.05],[5,0.86,0.12],[5.037,0.58,0.08],[4.95,0.29,0.06]],
      "gb": [[1.5,1.17],[2.6,1.17],[3.5,1.18],[4.4,1.26]],
      "gt": [[2.13,1.575],[2.65,1.665],[3.7,1.665],[4.53,1.58]],
      "cowl": [1.34,1.19],
      "lid0": [0.1,1.055],
      "d": [1.27,2.52,3.6],
      "g": {"h":[4.64,1.64],"y":0.7},
      "head": [[0.04,1],[0.38,1.05],[0.42,0.99],[0.34,0.92],[0.04,0.9]],
      "tail": [[[4.7,1.52],[4.74,1.52],[4.83,1.27],[4.78,1.27]],[[4.72,1.2],[4.88,1.18],[4.99,0.9],[4.8,0.9]]],
      "wheel": 6
    },
    "es90": {
      "name": "ES90",
      "match": "^ES90",
      "power": ["electric"],
      "l": 5,
      "w": 1.942,
      "h": 1.546,
      "wb": 3.102,
      "fo": 0.88,
      "wr": 0.375,
      "gc": 0.177,
      "clad": null,
      "arch": 0,
      "face": "closed",
      "lidar": 1,
      "port": "rear",
      "colors": ["crystal_white","onyx_black","vapour_grey","aurora_silver","denim_blue","sand_dune","mulberry_red","forest_lake"],
      "o": [[0.11,0.22,0.05],[0.015,0.33,0.07],[0,0.55,0.14],[0.02,0.8,0.08],[0.11,0.895,0.1],[0.6,0.97,0.3],[1.18,1.03,0.12],[1.34,1.055,0.05],[2.15,1.45,0.25],[2.7,1.546,0.5],[3.3,1.515,0.5],[4,1.34,0.4],[4.6,1.135,0.12],[4.9,1.1,0.04],[4.96,0.85,0.1],[5,0.54,0.08],[4.91,0.26,0.06]],
      "gb": [[1.52,1.045],[2.6,1.05],[3.5,1.07],[4.12,1.15]],
      "gt": [[2.18,1.395],[2.7,1.478],[3.3,1.445],[4.14,1.215]],
      "cowl": [1.34,1.055],
      "lid0": [0.12,0.9],
      "d": [1.28,2.6,3.72],
      "g": {"h":[3.72,1.42],"y":0.68},
      "head": [[0.05,0.86],[0.42,0.915],[0.47,0.86],[0.36,0.8],[0.05,0.775]],
      "tail": [[[4.62,1.1],[4.89,1.07],[4.93,0.9],[4.78,0.9],[4.76,1.02],[4.6,1.05]]],
      "wheel": 6
    },
    "xc40": {
      "base": "ex40",
      "port": "front",
      "name": "XC40",
      "match": "^XC40",
      "power": ["combustion","plug_in_hybrid"],
      "tank": 54,
      "face": "grille",
      "colors": ["crystal_white","ice_white","onyx_black","black_stone","vapour_grey","thunder_grey","cloud_blue","denim_blue","fjord_blue","sand_dune","bright_dusk","aurora_silver","silver_dawn","forest_lake","sage_green","fusion_red","heather_bronze"]
    },
    "xc60": {
      "name": "XC60",
      "match": "^XC60",
      "power": ["combustion","plug_in_hybrid"],
      "tank": 71,
      "tank_phev": 71,
      "l": 4.708,
      "w": 1.902,
      "h": 1.655,
      "wb": 2.865,
      "fo": 0.88,
      "wr": 0.375,
      "gc": 0.21,
      "clad": "#2b2e31",
      "arch": 0,
      "face": "grille",
      "rails": 1,
      "port": "front",
      "colors": ["crystal_white","ice_white","onyx_black","vapour_grey","denim_blue","aurora_silver","bright_dusk","mulberry_red","forest_lake","heather_bronze"],
      "o": [[0.1,0.25,0.05],[0.01,0.4,0.07],[0,0.66,0.1],[0.005,0.88,0.06],[0.07,1,0.08],[0.55,1.065,0.3],[1.22,1.115,0.12],[1.38,1.14,0.05],[2.08,1.545,0.22],[2.6,1.65,0.45],[3.35,1.635,0.45],[4.18,1.52,0.06],[4.4,1.22,0.12],[4.55,1.08,0.06],[4.66,0.84,0.12],[4.708,0.6,0.08],[4.62,0.29,0.06]],
      "gb": [[1.54,1.125],[2.6,1.13],[3.4,1.15],[4.02,1.26]],
      "gt": [[2.11,1.495],[2.6,1.58],[3.35,1.565],[4.05,1.465]],
      "cowl": [1.38,1.14],
      "lid0": [0.08,1.005],
      "d": [1.32,2.44,3.44],
      "g": {"h":[4.12,1.53],"y":0.7},
      "head": [[0.03,0.98],[0.44,1.03],[0.52,0.975],[0.36,0.9],[0.03,0.87]],
      "tail": [[[4.2,1.4],[4.27,1.38],[4.42,1.19],[4.56,1.06],[4.64,0.86],[4.4,0.88],[4.42,1],[4.28,1.14]]],
      "wheel": 5
    },
    "xc90": {
      "name": "XC90",
      "match": "^XC90",
      "power": ["combustion","plug_in_hybrid"],
      "tank": 71,
      "tank_phev": 71,
      "l": 4.953,
      "w": 1.923,
      "h": 1.771,
      "wb": 2.984,
      "fo": 0.88,
      "wr": 0.39,
      "gc": 0.23,
      "clad": "#2b2e31",
      "arch": 0,
      "face": "grille",
      "rails": 1,
      "port": "front",
      "colors": ["crystal_white","onyx_black","vapour_grey","denim_blue","aurora_silver","bright_dusk","mulberry_red"],
      "o": [[0.1,0.27,0.05],[0.01,0.42,0.07],[0,0.7,0.1],[0.005,0.95,0.06],[0.07,1.075,0.08],[0.55,1.135,0.3],[1.24,1.18,0.12],[1.4,1.205,0.05],[2.08,1.65,0.2],[2.6,1.765,0.45],[3.6,1.76,0.45],[4.5,1.66,0.05],[4.68,1.29,0.12],[4.8,1.13,0.06],[4.91,0.88,0.12],[4.953,0.62,0.08],[4.86,0.31,0.06]],
      "gb": [[1.55,1.19],[2.6,1.19],[3.5,1.2],[4.3,1.29]],
      "gt": [[2.11,1.595],[2.6,1.69],[3.6,1.685],[4.36,1.6]],
      "cowl": [1.4,1.205],
      "lid0": [0.08,1.08],
      "d": [1.33,2.47,3.5],
      "g": {"h":[4.44,1.67],"y":0.72},
      "head": [[0.03,1.05],[0.42,1.1],[0.49,1.045],[0.34,0.97],[0.03,0.94]],
      "tail": [[[4.5,1.53],[4.56,1.51],[4.69,1.27],[4.81,1.11],[4.89,0.9],[4.66,0.92],[4.67,1.06],[4.57,1.2]]],
      "wheel": 5
    },
    "v60": {
      "name": "V60",
      "match": "^V60(?!.*(CC|CROSS))",
      "power": ["combustion","plug_in_hybrid"],
      "tank": 60,
      "tank_phev": 60,
      "l": 4.778,
      "w": 1.85,
      "h": 1.432,
      "wb": 2.872,
      "fo": 0.88,
      "wr": 0.335,
      "gc": 0.142,
      "clad": null,
      "arch": 0,
      "face": "grille",
      "rails": 1,
      "port": "front",
      "colors": ["crystal_white","ice_white","onyx_black","vapour_grey","platinum_grey","denim_blue","bursting_blue","aurora_silver","bright_dusk","maple_brown","fusion_red","forest_lake"],
      "o": [[0.1,0.19,0.05],[0.01,0.32,0.07],[0,0.52,0.1],[0.005,0.7,0.06],[0.07,0.8,0.08],[0.6,0.89,0.3],[1.36,0.955,0.12],[1.52,0.975,0.05],[2.22,1.335,0.22],[2.75,1.43,0.45],[3.45,1.415,0.45],[4.26,1.3,0.06],[4.5,1.03,0.12],[4.62,0.92,0.06],[4.74,0.7,0.12],[4.778,0.48,0.08],[4.69,0.22,0.06]],
      "gb": [[1.7,0.965],[2.75,0.975],[3.5,0.995],[4.12,1.07]],
      "gt": [[2.25,1.285],[2.75,1.36],[3.45,1.345],[4.14,1.245]],
      "cowl": [1.52,0.975],
      "lid0": [0.08,0.805],
      "d": [1.46,2.58,3.55],
      "g": {"h":[4.2,1.31],"y":0.56},
      "head": [[0.03,0.79],[0.46,0.86],[0.56,0.82],[0.4,0.745],[0.03,0.695]],
      "tail": [[[4.28,1.19],[4.35,1.17],[4.51,1],[4.64,0.9],[4.71,0.72],[4.44,0.74],[4.48,0.86],[4.35,0.98]]],
      "wheel": 5
    },
    "v60_cc": {
      "base": "v60",
      "name": "V60 Cross Country",
      "match": "^V60.*(CC|CROSS)",
      "power": ["combustion"],
      "l": 4.787,
      "h": 1.499,
      "gc": 0.197,
      "lift": 0.055,
      "clad": "#2b2e31",
      "arch": 1,
      "wr": 0.355,
      "colors": ["crystal_white","onyx_black","vapour_grey","denim_blue","aurora_silver","bright_dusk","forest_lake"]
    },
    "v90": {
      "name": "V90",
      "match": "^V90(?!.*(CC|CROSS))",
      "power": ["combustion","plug_in_hybrid"],
      "tank": 60,
      "tank_phev": 60,
      "l": 4.945,
      "w": 1.89,
      "h": 1.472,
      "wb": 2.941,
      "fo": 0.88,
      "wr": 0.345,
      "gc": 0.15,
      "clad": null,
      "arch": 0,
      "face": "grille",
      "rails": 1,
      "port": "front",
      "colors": ["crystal_white","ice_white","onyx_black","denim_blue"],
      "o": [[0.1,0.2,0.05],[0.01,0.33,0.07],[0,0.54,0.1],[0.005,0.73,0.06],[0.07,0.83,0.08],[0.6,0.92,0.3],[1.42,0.985,0.12],[1.58,1.005,0.05],[2.3,1.37,0.22],[2.85,1.47,0.45],[3.55,1.455,0.45],[4.34,1.32,0.05],[4.63,1.04,0.12],[4.78,0.94,0.06],[4.9,0.72,0.12],[4.945,0.5,0.08],[4.85,0.23,0.06]],
      "gb": [[1.76,0.995],[2.85,1.005],[3.6,1.025],[4.25,1.11]],
      "gt": [[2.33,1.32],[2.85,1.4],[3.55,1.385],[4.24,1.275]],
      "cowl": [1.58,1.005],
      "lid0": [0.08,0.835],
      "d": [1.52,2.67,3.68],
      "g": {"h":[4.28,1.33],"y":0.58},
      "head": [[0.03,0.82],[0.48,0.89],[0.58,0.85],[0.42,0.775],[0.03,0.725]],
      "tail": [[[4.36,1.22],[4.43,1.19],[4.64,1.01],[4.8,0.92],[4.87,0.74],[4.58,0.76],[4.6,0.9],[4.45,1]]],
      "wheel": 5
    },
    "v90_cc": {
      "base": "v90",
      "name": "V90 Cross Country",
      "match": "^V90.*(CC|CROSS)",
      "power": ["combustion"],
      "h": 1.543,
      "gc": 0.198,
      "lift": 0.05,
      "clad": "#2b2e31",
      "arch": 1,
      "wr": 0.365,
      "colors": ["crystal_white","onyx_black","vapour_grey","platinum_grey","denim_blue"]
    },
    "s60": {
      "base": "v60",
      "name": "S60",
      "match": "^S60",
      "h": 1.431,
      "rails": 0,
      "colors": ["crystal_white","ice_white","onyx_black","thunder_grey","osmium_grey","pine_grey","pebble_grey","bright_silver","birch_light","denim_blue","bursting_blue","maple_brown","fusion_red"],
      "o": [[0.1,0.19,0.05],[0.01,0.32,0.07],[0,0.52,0.1],[0.005,0.7,0.06],[0.07,0.8,0.08],[0.6,0.89,0.3],[1.36,0.955,0.12],[1.52,0.975,0.05],[2.22,1.335,0.22],[2.75,1.43,0.45],[3.25,1.405,0.4],[3.75,1.25,0.3],[4.18,1.035,0.08],[4.66,1.03,0.05],[4.74,0.74,0.12],[4.778,0.48,0.08],[4.69,0.22,0.06]],
      "gb": [[1.7,0.965],[2.75,0.975],[3.4,0.99],[3.86,1.05]],
      "gt": [[2.25,1.285],[2.75,1.36],[3.22,1.335],[3.84,1.125]],
      "g": {"h":[4.2,1.035],"y":0.66,"lid":1},
      "tail": [[[4.36,1],[4.66,0.99],[4.72,0.8],[4.58,0.8],[4.56,0.92],[4.38,0.93]]]
    },
    "s90": {
      "base": "v90",
      "name": "S90",
      "match": "^S90",
      "l": 5.09,
      "h": 1.438,
      "wb": 3.061,
      "gc": 0.15,
      "rails": 0,
      "colors": ["crystal_white","ice_white","onyx_black","platinum_grey","bright_silver","aurora_silver","denim_blue","maple_brown","mulberry_red"],
      "o": [[0.1,0.2,0.05],[0.01,0.33,0.07],[0,0.54,0.1],[0.005,0.72,0.06],[0.07,0.82,0.08],[0.6,0.905,0.3],[1.42,0.97,0.12],[1.58,0.99,0.05],[2.32,1.34,0.22],[2.9,1.437,0.45],[3.5,1.41,0.4],[4.02,1.24,0.3],[4.42,1.05,0.08],[4.97,1.03,0.05],[5.05,0.74,0.12],[5.09,0.5,0.08],[5,0.23,0.06]],
      "gb": [[1.76,0.98],[2.85,0.99],[3.65,1.01],[4.12,1.07]],
      "gt": [[2.35,1.29],[2.9,1.367],[3.46,1.34],[4.08,1.13]],
      "d": [1.52,2.72,3.8],
      "g": {"h":[4.44,1.05],"y":0.68,"lid":1},
      "tail": [[[4.62,1.02],[4.96,1],[5.03,0.8],[4.84,0.8],[4.84,0.93],[4.64,0.95]]]
    }
  }
}];
  const MAPS = [{
  "make": "Volvo",
  "domain": "volvo",
  "options": {
    "entity_battery": ["sensor", "battery_charge_level", "dc:battery"],
    "entity_range": ["sensor", "distance_to_empty_battery"],
    "entity_fuel": ["sensor", "fuel_amount"],
    "entity_fuel_range": ["sensor", "distance_to_empty_tank"],
    "entity_odometer": ["sensor", "odometer"],
    "entity_charging": ["sensor", "charging_status"],
    "entity_charger_connection": ["sensor", "charger_connection_status"],
    "entity_charger_status": ["sensor", "charging_power_status"],
    "entity_charging_type": ["sensor", "charging_type"],
    "entity_charging_power": ["sensor", "charging_power"],
    "entity_charging_time": ["sensor", "estimated_charging_time"],
    "entity_charge_target": ["sensor", "target_battery_charge_level"],
    "entity_connection": ["sensor", "availability"],
    "entity_engine": ["binary_sensor", "engine_status"],
    "entity_location": ["device_tracker", "location"],
    "entity_direction": ["sensor", "direction"],
    "entity_lock": ["lock", "lock"],
    "entity_door_fl": ["binary_sensor", "door_front_left"],
    "entity_door_fr": ["binary_sensor", "door_front_right"],
    "entity_door_rl": ["binary_sensor", "door_rear_left"],
    "entity_door_rr": ["binary_sensor", "door_rear_right"],
    "entity_window_fl": ["binary_sensor", "window_front_left"],
    "entity_window_fr": ["binary_sensor", "window_front_right"],
    "entity_window_rl": ["binary_sensor", "window_rear_left"],
    "entity_window_rr": ["binary_sensor", "window_rear_right"],
    "entity_hood": ["binary_sensor", "hood"],
    "entity_tailgate": ["binary_sensor", "tailgate"],
    "entity_tank_lid": ["binary_sensor", "tank_lid"],
    "entity_sunroof": ["binary_sensor", "sunroof"],
    "entity_tire_fl": ["binary_sensor", "tire_front_left"],
    "entity_tire_fr": ["binary_sensor", "tire_front_right"],
    "entity_tire_rl": ["binary_sensor", "tire_rear_left"],
    "entity_tire_rr": ["binary_sensor", "tire_rear_right"],
    "entity_brake_fluid": ["binary_sensor", "brake_fluid_level_warning"],
    "entity_oil": ["binary_sensor", "oil_level_warning"],
    "entity_coolant": ["binary_sensor", "coolant_level_warning"],
    "entity_washer_fluid": ["binary_sensor", "washer_fluid_level_warning"],
    "entity_service": ["sensor", "service_warning"],
    "entity_service_distance": ["sensor", "distance_to_service"],
    "entity_bulb_low_beam_left": ["binary_sensor", "low_beam_left_warning"],
    "entity_bulb_low_beam_right": ["binary_sensor", "low_beam_right_warning"],
    "entity_bulb_high_beam_left": ["binary_sensor", "high_beam_left_warning"],
    "entity_bulb_high_beam_right": ["binary_sensor", "high_beam_right_warning"],
    "entity_bulb_drl_left": ["binary_sensor", "daytime_running_light_left_warning"],
    "entity_bulb_drl_right": ["binary_sensor", "daytime_running_light_right_warning"],
    "entity_bulb_position_fl": ["binary_sensor", "position_light_front_left_warning"],
    "entity_bulb_position_fr": ["binary_sensor", "position_light_front_right_warning"],
    "entity_bulb_position_rl": ["binary_sensor", "position_light_rear_left_warning"],
    "entity_bulb_position_rr": ["binary_sensor", "position_light_rear_right_warning"],
    "entity_bulb_turn_fl": ["binary_sensor", "turn_indication_front_left_warning"],
    "entity_bulb_turn_fr": ["binary_sensor", "turn_indication_front_right_warning"],
    "entity_bulb_turn_rl": ["binary_sensor", "turn_indication_rear_left_warning"],
    "entity_bulb_turn_rr": ["binary_sensor", "turn_indication_rear_right_warning"],
    "entity_bulb_brake_left": ["binary_sensor", "brake_light_left_warning"],
    "entity_bulb_brake_center": ["binary_sensor", "brake_light_center_warning"],
    "entity_bulb_brake_right": ["binary_sensor", "brake_light_right_warning"],
    "entity_bulb_fog_front": ["binary_sensor", "fog_light_front_warning"],
    "entity_bulb_fog_rear": ["binary_sensor", "fog_light_rear_warning"],
    "entity_bulb_reverse": ["binary_sensor", "reverse_lights_warning"],
    "entity_bulb_plate": ["binary_sensor", "registration_plate_light_warning"],
    "entity_bulb_side": ["binary_sensor", "side_mark_lights_warning"],
    "entity_bulb_hazard": ["binary_sensor", "hazard_lights_warning"]
  },
  "buttons": {
    "climate_start": ["button", "climatization_start"],
    "climate_stop": ["button", "climatization_stop"],
    "engine_start": ["button", "engine_start"],
    "engine_stop": ["button", "engine_stop"],
    "flash": ["button", "flash"],
    "honk": ["button", "honk"],
    "honk_flash": ["button", "honk_flash"],
    "lock_reduced": ["button", "lock_reduced_guard"]
  },
  "values": {
    "entity_charging": { "charging": "charging", "discharging": "discharging", "done": "done", "error": "fault", "idle": "idle", "scheduled": "scheduled" },
    "entity_charger_connection": { "connected": "plugged", "disconnected": "unplugged", "fault": "fault" },
    "entity_charger_status": { "fault": "power_fault", "initialization": "starting", "power_available_but_not_activated": "ready", "providing_power": "charging", "no_power_available": "no_power" },
    "entity_charging_type": { "ac": "ac", "dc": "dc", "none": "" },
    "entity_connection": { "available": "ok", "car_in_use": "in_use", "no_internet": "offline", "ota_installation_in_progress": "updating", "power_saving_mode": "asleep" },
    "entity_service": {
      "distance_driven_almost_time_for_service": "soon", "distance_driven_time_for_service": "due", "distance_driven_overdue_for_service": "overdue",
      "engine_hours_almost_time_for_service": "soon", "engine_hours_time_for_service": "due", "engine_hours_overdue_for_service": "overdue",
      "regular_maintenance_almost_time_for_service": "soon", "regular_maintenance_time_for_service": "due", "regular_maintenance_overdue_for_service": "overdue",
      "no_warning": "ok", "unknown_warning": "check"
    }
  }
}];

  /* ---- models: a variant (`base`) takes everything it does not redefine from another model of its make ---- */
  const CARS = {}, PAINTS = {};
  for (const m of MODELS) {
    Object.assign(PAINTS, m.paints);
    for (const [k, v] of Object.entries(m.models)) {
      const c = CARS[k] = { ...(v.base ? m.models[v.base] : {}), ...v, make: m.make }, up = (p) => (typeof p[0] === 'number' ? [p[0], +(p[1] + v.lift).toFixed(3), ...p.slice(2)] : p.map(up));
      if (v.lift) { for (const q of ['o', 'gb', 'gt', 'cowl', 'lid0', 'head', 'tail']) c[q] = up(c[q]); c.g = { ...c.g, h: up(c.g.h), y: c.g.y + v.lift }; } // raised version (Cross Country)
    }
  }
  const DOMAINS = MAPS.map((m) => m.domain);
  const OPTIONS = {}; // card option -> domains accepted in the editor
  for (const m of MAPS) for (const [k, [d]] of Object.entries(m.options)) (OPTIONS[k] = OPTIONS[k] || []).includes(d) || OPTIONS[k].push(d);
  // options no integration of MAPS fills yet: they work when set by hand
  Object.assign(OPTIONS, { entity_driving: ['binary_sensor', 'sensor'], entity_climate: ['climate', 'binary_sensor', 'switch', 'sensor'], entity_charge_flap: ['binary_sensor', 'cover'] });
  const BUTTONS = ['lock', 'unlock', 'climate_start', 'climate_stop', 'engine_start', 'engine_stop', 'flash', 'honk', 'honk_flash', 'lock_reduced'];
  const GUARDED = ['unlock', 'engine_start']; // two taps
  const POWER = ['electric', 'plug_in_hybrid', 'combustion'];
  const CORNERS = ['fl', 'fr', 'rl', 'rr'];
  const FLUIDS = ['brake_fluid', 'oil', 'coolant', 'washer_fluid'];
  const BULBS = Object.keys(OPTIONS).filter((k) => k.startsWith('entity_bulb_')).map((k) => k.slice(12));
  const PARTS = [...CORNERS.map((c) => `door_${c}`), ...CORNERS.map((c) => `window_${c}`), 'hood', 'tailgate', 'sunroof', 'tank_lid', 'charge_flap', ...CORNERS.map((c) => `tire_${c}`)];
  const OPEN_RE = /^(on|open|opening|closing|true|ajar|unlocked)$/, NA_RE = /^(unavailable|unknown|none|)$/;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* ---- geometry ---- */
  const VW = 460, VH = 478, K = 64, GY = 168, PY = 290; // view, units per metre, ground of the side view, axis of the top view
  const f1 = (n) => +n.toFixed(1);
  // closed or open line through points [x, y, radius] with rounded corners
  const line = (pts, close = true) => {
    const n = pts.length, at = (i) => pts[(i + n) % n], cut = (p, q, r) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, t = Math.min(r || 0, d / 2) / d; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; };
    let s = '';
    pts.forEach((p, i) => {
      if (!close && (i === 0 || i === n - 1)) { s += `${i ? 'L' : 'M'}${f1(p[0])} ${f1(p[1])}`; return; }
      const a = cut(p, at(i - 1), p[2]), b = cut(p, at(i + 1), p[2]);
      s += `${i ? 'L' : 'M'}${f1(a[0])} ${f1(a[1])}${p[2] ? `Q${f1(p[0])} ${f1(p[1])} ${f1(b[0])} ${f1(b[1])}` : ''}`;
    });
    return s + (close ? 'Z' : '');
  };
  // part of a polygon between two vertical lines
  const clipX = (poly, x0, x1) => {
    const half = (pts, inside, x) => pts.flatMap((p, i) => {
      const q = pts[(i + 1) % pts.length], a = inside(p[0]), b = inside(q[0]);
      const mid = a !== b ? [[x, p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])]] : [];
      return a ? [p, ...mid] : mid;
    });
    return half(half(poly, (x) => x >= x0, x0), (x) => x <= x1, x1);
  };
  const at = (pts, x) => { // height of a line of points at x
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, x - a[0]) / (b[0] - a[0] || 1); }
    return pts[pts.length - 1][1];
  };
  // mix a #rrggbb colour with white (t > 0) or black (t < 0)
  const mix = (hex, t) => `#${[1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)).toString(16).padStart(2, '0'); }).join('')}`;
  const L = (name, body, attr = '') => `<g data-l="${name}" style="display:none"${attr}>${body}</g>`;
  const circ = (x, y, r, a) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" ${a}/>`;

  /* ---- signs, all drawn in a 20 × 20 box ---- */
  const S = {
    lock: '<rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="currentColor" stroke-width="2"/>',
    unlock: '<rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M6.5 9V5.5a3.5 3.5 0 0 1 6.8-1.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    plug: '<path d="M7 2v5M13 2v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4.500 7h11v3a5.500 5.500 0 0 1-11 0Z" fill="currentColor"/><path d="M10 15v4" stroke="currentColor" stroke-width="2"/>',
    engine: '<path d="M5 7h3V5h5v2h2l2 2v2h2v4h-2v2h-7l-2-2H5v-2H3v2H1.500V9H3v2h2Z" fill="currentColor"/>',
    climate: '<path d="M10 10C8 6 8 3 10.500 2S14 5 10 10c4-2 7-2 8 .5S15 14 10 10c2 4 2 7-.5 8S6 15 10 10c-4 2-7 2-8-.5S5 6 10 10Z" fill="currentColor"/>',
    tire: '<path d="M4 4C1.500 8 2 13 5 16.500h10c3-3.500 3.500-8.500 1-12.500" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/><path d="M5.500 19v-2M8.500 19v-2M11.500 19v-2M14.500 19v-2" stroke="currentColor" stroke-width="1.500"/><path d="M10 5v5.500" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="13.500" r="1.200" fill="currentColor"/>',
    brake_fluid: '<circle cx="10" cy="10" r="5.600" fill="none" stroke="currentColor" stroke-width="1.700"/><path d="M3.500 4a9 9 0 0 0 0 12M16.500 4a9 9 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M10 7v3.500" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><circle cx="10" cy="12.900" r="1" fill="currentColor"/>',
    oil: '<path d="M1 8.500 4.500 7 7 9h5l5.500-3 1 1.500-5 6.500H6V10.500L4.500 9.500 2 10.500Z" fill="currentColor"/><path d="M8 6.500h4M10 9V6.500" stroke="currentColor" stroke-width="1.600"/><path d="M18.500 11.500c1.200 1.700 1.200 3 0 3s-1.200-1.300 0-3Z" fill="currentColor"/>',
    coolant: '<path d="M9 3a1.500 1.500 0 0 1 3 0v7.500a3 3 0 1 1-3 0Z" fill="currentColor"/><path d="M12 4.500h3M12 7.500h3" stroke="currentColor" stroke-width="1.500"/><path d="M1.500 17.500q2-1.600 4 0t4 0 4 0 4 0M1.500 13q1.800-1.500 4 0M14.500 13q2-1.500 4 0" fill="none" stroke="currentColor" stroke-width="1.500"/>',
    washer_fluid: '<path d="M2 9q8-5 16 0l-3 8H5Z" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round"/><path d="M10 14V7" stroke="currentColor" stroke-width="1.600" stroke-dasharray="2 1.500"/><path d="M10 6Q8 2.500 4.500 3.500M10 6q2-3.500 5.500-2.500" fill="none" stroke="currentColor" stroke-width="1.600" stroke-dasharray="2 1.500"/>',
    service: '<path d="M16.800 4.200 13.900 7.100l-1.800-.4-.4-1.800 2.900-2.900a4.800 4.800 0 0 0-6 6.200L2.200 14.600a2.100 2.100 0 0 0 3 3l6.400-6.400a4.800 4.800 0 0 0 5.200-7Z" fill="currentColor"/>',
    bulb: '<path d="M10 2a5.500 5.500 0 0 0-3 10.100V14h6v-1.900A5.500 5.500 0 0 0 10 2Z" fill="currentColor"/><path d="M7.500 16h5M8.500 18.200h3" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/>',
    fuel: '<path d="M3.500 18V4a1.500 1.500 0 0 1 1.500-1.500h6A1.500 1.500 0 0 1 12.500 4v14Z" fill="currentColor"/><path d="M12.500 9.500H14a1.500 1.500 0 0 1 1.500 1.500v3a1.300 1.300 0 0 0 2.600 0V7.500L15 4.500" fill="none" stroke="currentColor" stroke-width="1.600"/><path d="M5.500 5h5v3.500h-5Z" fill="#12151a"/>',
    bolt: '<path d="M11.500 1.500 4 11.500h5L8 18.500 16 8h-5.200Z" fill="currentColor"/>',
    out: '<path d="M10 17V4M4.500 9 10 3.500 15.500 9" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="10" cy="10" r="7.500" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M10 5.500V10l3.500 2" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    check: '<path d="m3.500 10.500 4.500 4.500 8.500-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    bang: '<path d="M10 3v8.500" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/><circle cx="10" cy="16.300" r="2" fill="currentColor"/>',
    pause: '<path d="M6.500 4v12M13.500 4v12" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/>',
    nopower: '<path d="M11.500 2 5 11h4.500L9 18l6-9h-4.500Z" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M3 3l14 14" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    dots: '<circle cx="4" cy="10" r="2.200" fill="currentColor"/><circle cx="10" cy="10" r="2.200" fill="currentColor"/><circle cx="16" cy="10" r="2.200" fill="currentColor"/>',
    idle: '<circle cx="10" cy="10" r="4" fill="currentColor"/>',
    moon: '<path d="M13 2.500a8 8 0 1 0 5 11.500A7 7 0 0 1 13 2.500Z" fill="currentColor"/><path d="M12.500 3.500h4l-4 4.500h4" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" transform="translate(1.500 1)"/>',
    offline: '<path d="M2 8q8-7 16 0M5 11.500q5-4.200 10 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="15.500" r="1.900" fill="currentColor"/><path d="M3 2.500 17 18" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    download: '<path d="M10 3v9M6 8.500l4 4 4-4M4 16.500h12" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"/>',
    wheel: '<circle cx="10" cy="10" r="7.500" fill="none" stroke="currentColor" stroke-width="2.200"/><circle cx="10" cy="10" r="2.200" fill="currentColor"/><path d="M3 9h5M12 9h5M10 12v5" stroke="currentColor" stroke-width="2.200"/>',
    ask: '<path d="M6 7a4 4 0 1 1 5.500 3.700c-1.200.6-1.500 1.200-1.500 2.300" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><circle cx="10" cy="17" r="1.800" fill="currentColor"/>',
    gone: '<path d="M4 4l12 12M16 4 4 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    low_beam: '<path d="M11 3.500c5 0 7.500 3 7.500 6.500s-2.500 6.500-7.500 6.500Z" fill="currentColor"/><path d="M9 5 2 7M9 8.500l-7 2M9 12l-7 2M9 15.500l-7 2" stroke="currentColor" stroke-width="1.700"/>',
    high_beam: '<path d="M11 3.500c5 0 7.500 3 7.500 6.500s-2.500 6.500-7.500 6.500Z" fill="currentColor"/><path d="M9 4.500H2M9 8.200H2M9 11.800H2M9 15.500H2" stroke="currentColor" stroke-width="1.700"/>',
    drl: '<circle cx="10" cy="10" r="4.500" fill="currentColor"/><path d="M10 1v3M10 16v3M1 10h3M16 10h3M3.600 3.600l2.200 2.200M14.200 14.200l2.200 2.200M16.400 3.600l-2.200 2.200M5.800 14.200l-2.200 2.200" stroke="currentColor" stroke-width="1.700"/>',
    position: '<path d="M8 5.500C4 5.500 2.500 7.500 2.500 10S4 14.500 8 14.500ZM12 5.500c4 0 5.500 2 5.500 4.500s-1.500 4.500-5.500 4.500Z" fill="currentColor"/>',
    turn: '<path d="M1.500 10 9 3.500V7h9v6H9v3.500Z" fill="currentColor"/>',
    brake: '<circle cx="10" cy="10" r="7.500" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="10" r="3.800" fill="currentColor"/>',
    fog: '<path d="M11 3.500c5 0 7.500 3 7.500 6.500s-2.500 6.500-7.500 6.500Z" fill="currentColor"/><path d="M9 5 2 7M9 10l-7 2M9 15l-7 2" stroke="currentColor" stroke-width="1.700"/><path d="M5.500 3q2 3.500 0 7t0 7.500" fill="none" stroke="currentColor" stroke-width="1.500"/>',
    reverse: '<path d="M5 17V3.500h5a3.700 3.700 0 0 1 0 7.500H5M10 11l5 6" fill="none" stroke="currentColor" stroke-width="2.600"/>',
    plate: '<rect x="1.500" y="8" width="17" height="8" rx="1.500" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M4.500 12h2.500M8.800 12h2.500M13 12h2.500" stroke="currentColor" stroke-width="2.200"/><path d="M6 5.500 5 3M10 5V2.500M14 5.500 15 3" stroke="currentColor" stroke-width="1.500"/>',
    side: '<path d="M2 6.500 9 10l-7 3.500ZM18 6.500 11 10l7 3.500Z" fill="currentColor"/>',
    hazard: '<path d="M10 2.500 18.500 17h-17Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 8l4 6.500H6Z" fill="currentColor"/>',
  };
  const sign = (k, x, y, s) => `<g transform="translate(${f1(x - s / 2)} ${f1(y - s / 2)}) scale(${(s / 20).toFixed(3)})">${S[k]}</g>`;
  // round sign on a dark disc, readable on any paint and any theme
  const disc = (k, x, y, r) => `${circ(x, y, r, 'fill="#12151a" stroke="currentColor" stroke-width="1.500"')}${sign(k, x, y, r * 1.25)}`;

  // warning strip: slot -> signs it can show (the first one is the dimmed sign)
  const TELL = ['lock', 'plug', 'engine', 'climate', 'tire', 'brake_fluid', 'oil', 'coolant', 'washer_fluid', 'service', 'bulb', 'fuel'];
  // bulbs: place on the car seen from above [side: front / rear, metres from that end, share of the half width], then the row of its sign beside the car
  const LAMP = {
    turn_fr: ['f', .50, -.92, 0], position_fr: ['f', .36, -.85, 1], drl_right: ['f', .24, -.75, 2], low_beam_right: ['f', .16, -.63, 3], high_beam_right: ['f', .12, -.50, 4], fog_front: ['f', .05, 0, 5],
    high_beam_left: ['f', .12, .50, 6], low_beam_left: ['f', .16, .63, 7], drl_left: ['f', .24, .75, 8], position_fl: ['f', .36, .85, 9], turn_fl: ['f', .50, .92, 10],
    turn_rr: ['r', .30, -.90, 0], position_rr: ['r', .18, -.80, 1], brake_right: ['r', .10, -.66, 2], reverse: ['r', .05, -.40, 3], brake_center: ['r', .62, 0, 4], plate: ['r', .03, 0, 5], fog_rear: ['r', .05, .40, 6],
    brake_left: ['r', .10, .66, 7], position_rl: ['r', .18, .80, 8], turn_rl: ['r', .30, .90, 9],
  };
  const bulbSign = (b) => Object.keys(S).find((k) => b === k || b.startsWith(`${k}_`));

  /* ---- drawing of a car ---- */
  function drawing(m, power, label) {
    const x0 = 48 + (5.09 - m.l) / 2 * K, X = (x) => x0 + x * K, Y = (y) => GY - y * K, h2 = m.w / 2, Z = (z) => PY + z * h2 * K;
    const P = (pts, close = true) => line(pts.map(([x, y, r]) => [X(x), Y(y), (r || 0) * K]), close);
    const Q = (pts, close = true) => line(pts.map(([x, z, r]) => [X(x), Z(z), (r || 0) * K]), close); // top view: z = share of the half width, + = left side of the car
    const fx = m.fo, rx = m.fo + m.wb, wr = m.wr, ar = wr + .055, sill = m.gc + .19;
    const [fa, fb, fc] = m.d, [cx, cy] = m.cowl, [hx, hy] = m.g.h;
    const glass = [...m.gb, ...[...m.gt].reverse()], body = m.o;
    const low = body[body.length - 1], outline = [...body, [rx + ar, m.gc + .05, .03], [fx - ar, m.gc + .04, .03]];
    const beltAt = (x) => at(m.gb, x), topAt = (x) => at(m.gt, x);
    const win = (a, b) => clipX(glass, a, b).map((p) => [p[0], p[1], .03]);
    const wF = win(0, fb - .045), wR = win(fb + .045, fc - .03), wQ = win(fc + .035, 9);
    // doors: metal below the window line + frame around the windows; the rear one is cut by the wheel arch
    const cut = Math.min(fc, rx - ar - .03);
    const frame = m.gt.map(([x, y]) => [x, y + .035]).filter(([x]) => x > m.gt[0][0] && x < fc);
    const doorsP = [[fa + .02, sill, .04], [fa, .62], [fa + .02, m.gb[0][1] - .01, .03], [m.gb[0][0] - .02, m.gb[0][1] + .02], [m.gt[0][0] - .03, m.gt[0][1] + .03], ...frame, [fc, topAt(fc) + .035], [fc, beltAt(fc) - .1], [fc - .01, .84, .1], [cut, .56, .1], [cut, sill, .04]];
    const dF = clipX(doorsP, 0, fb), dR = clipX(doorsP, fb, 9);
    const seg = (a, b) => body.filter(([x]) => x > a && x < b);
    const lid = [[m.lid0[0], m.lid0[1]], ...seg(m.lid0[0] + .02, cx - .02).map(([x, y]) => [x, y, .1]), [cx, cy]];
    const down = (pts, dx, dy) => [...pts].reverse().map(([x, y, r]) => [x + dx, y + dy, r]);
    const gi = body.findIndex(([x]) => x > hx + .01), ge = body.findIndex((p, i) => i > gi && p[1] < m.g.y), gate = [[hx, hy], ...body.slice(gi, ge).map(([x, y, r]) => [x, y, r]), [at2(body, ge, m.g.y), m.g.y]];
    function at2(o, i, y) { const a = o[i - 1], b = o[i]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); }
    const gi2 = m.g.lid ? down(gate, -.10, -.10) : down(gate, -.17, 0);
    const grille = m.face === 'grille', ev = power === 'electric', phev = power === 'plug_in_hybrid', plugIn = ev || phev;
    const portFront = plugIn && (m.port === 'front');
    const px = portFront ? fx + .30 : rx + .36, py = portFront ? cy - .24 : Math.min(beltAt(9) - .16, rx + .36 > m.l - .3 ? .9 : 9);
    const post = portFront ? 21 : VW - 34;

    /* ---- side view ---- */
    const wheel = (x) => `<g class="wh" style="transform-origin:${f1(X(x))}px ${f1(Y(wr))}px">${circ(X(x), Y(wr), wr * K, 'fill="#17191c"')}${circ(X(x), Y(wr), wr * K - 1, 'fill="none" stroke="#33373c" stroke-width="1"')}
      ${circ(X(x), Y(wr), wr * K * .74, 'fill="#1f2327"')}${Array.from({ length: m.wheel }, (_, i) => `<path transform="rotate(${f1(i * 360 / m.wheel)} ${f1(X(x))} ${f1(Y(wr))})" d="M${f1(X(x) - 2.2)} ${f1(Y(wr) - 2)}L${f1(X(x) - 3.6)} ${f1(Y(wr) - wr * K * .7)}h2.700L${f1(X(x))} ${f1(Y(wr) - 5)}l.9-${f1(wr * K * .7 - 5)}h2.700L${f1(X(x) + 2.2)} ${f1(Y(wr) - 2)}Z" fill="url(#ID-rim)"/>`).join('')}
      ${circ(X(x), Y(wr), wr * K * .74, 'fill="none" stroke="url(#ID-rim)" stroke-width="1.600"')}${circ(X(x), Y(wr), 2.700, 'fill="#9aa1a8"')}</g>`;
    const seat = (x, s = 1) => `<path d="${P([[x, sill + .12, .02], [x + .02, sill + .30, .06], [x + .40, sill + .32, .05], [x + .52, beltAt(x + .5) + .02, .08], [x + .58, beltAt(x + .5) + .20 * s, .05], [x + .70, beltAt(x + .5) + .20 * s, .05], [x + .66, beltAt(x + .5) - .02, .06], [x + .54, sill + .12, .04]])}"/>`;
    const xf = fa + .42, xr = Math.min(fb + .25, fc - .75), seats = seat(xf) + seat(xr);
    const handle = (x) => `<path d="M${f1(X(x))} ${f1(Y(beltAt(x) - .115))}h${f1(.17 * K)}" stroke="#000" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><path d="M${f1(X(x))} ${f1(Y(beltAt(x) - .11))}h${f1(.17 * K)}" stroke="var(--vp1)" stroke-width="1.700" stroke-linecap="round"/>`;
    const skin = (d) => `<path d="${d}" fill="url(#ID-pt)"/><path d="${d}" fill="url(#ID-sheen)"/>`;
    const leaf = (d, w, x, a) => `<g class="leaf" style="transform-origin:${f1(X(x))}px ${f1(Y(.8))}px">${skin(P(d))}<path d="${P(w)}" fill="url(#ID-gl)" stroke="#0b0d0f" stroke-width="1"/><path d="${P(d)}" fill="none" stroke="var(--veh-warn)" stroke-width="2"/>${handle(a)}</g>`;
    const hole = (d) => `<path d="${P(d)}" fill="#23282d"/><g clip-path="url(#ID-cd${d === dF ? 1 : 2})"><g fill="#8d7f6d">${seats}</g><path d="${P([[fa, sill], [fc, sill], [fc, sill + .06], [fa, sill + .06]])}" fill="#4a5057"/></g><path d="${P(d)}" fill="none" stroke="#0b0d0f" stroke-width="1.200"/>`;
    // open window: the cabin shows, the glass is down to a thin edge
    const wopen = (name, w, part) => {
      const xs = w.map((p) => p[0]), ys = w.map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), t = Math.max(...ys), s = Math.min(...ys), g = s + (t - s) * part;
      const id = `ID-w${name}`;
      return `<clipPath id="${id}"><path d="${P(w)}"/></clipPath><g clip-path="url(#${id})"><path d="${P(w)}" fill="#d9d3c6"/><g fill="#6e6354">${seats}</g><path d="${P([[a, s], [b, s], [b, g], [a, g]])}" fill="#5d7382" fill-opacity=".82"/><path d="${P([[a, g], [b, g]], false)}" stroke="#eaf4fb" stroke-width="1.600"/></g><path d="${P(w)}" fill="none" stroke="var(--veh-warn)" stroke-width="1.800"/>`;
    };
    const cable = portFront
      ? `M${f1(X(px))} ${f1(Y(py))}C${f1(X(px) - 26)} ${f1(Y(py) - 22)} ${f1(X(-.12))} ${f1(Y(1.25))} ${f1(X(-.13))} ${f1(Y(.6))}S${post + 14} ${GY + 2} ${post + 7} ${GY - 42}`
      : `M${f1(X(px))} ${f1(Y(py))}C${f1(X(px) + 26)} ${f1(Y(py) - 8)} ${f1(X(m.l + .15))} ${f1(Y(.9))} ${f1(X(m.l + .16))} ${f1(Y(.4))}S${post - 16} ${GY + 2} ${post - 7} ${GY - 42}`;
    const CH = { charging: ['bolt', 'ok'], discharging: ['out', 'mid'], done: ['check', 'ok'], scheduled: ['clock', 'info'], fault: ['bang', 'bad'], power_fault: ['bang', 'bad'], no_power: ['nopower', 'mid'], starting: ['dots', 'info'], ready: ['pause', 'info'], plugged: ['idle', 'dim'] };
    const packA = fx + ar + .06, packB = rx - ar - .06, tankA = packB - (phev ? .62 : .80), pB = phev ? tankA - .12 : packB, y1 = m.gc + .155, y0 = m.gc + .02;
    const cells = plugIn ? `<g class="xr"><path d="${P([[packA, y0, .03], [pB, y0, .03], [pB, y1, .03], [packA, y1, .03]])}" fill="#0c1014" stroke="#aeb9c4" stroke-width="1"/>
      <rect data-r="soc" x="${f1(X(packA) + 1.5)}" y="${f1(Y(y1) + 1.5)}" height="${f1((y1 - y0) * K - 3)}" width="0" data-w="${f1((pB - packA) * K - 3)}" rx="1.500" fill="var(--veh-ok)"/>
      <path d="${Array.from({ length: Math.round((pB - packA) * 5) - 1 }, (_, i) => `M${f1(X(packA + (i + 1) / 5))} ${f1(Y(y1) + 1.5)}V${f1(Y(y0) - 1.5)}`).join('')}" stroke="#0c1014" stroke-width="1.100"/>
      ${L('soc-run', `<path data-r="run" d="" data-d="M${f1(X(packA) + 3)} ${f1(Y((y0 + y1) / 2))}h" class="flow" stroke="#fff" stroke-width="2.400"/>`)}
      ${L('soc-target', `<path data-r="target" d="M0 ${f1(Y(y1) - 3)}V${f1(Y(y0) + 2)}" stroke="#fff" stroke-width="2"/>`)}${['q', 'x'].map((k) => L(`tgt-${k}`, disc(k === 'q' ? 'ask' : 'gone', X(pB) - 7, (Y(y0) + Y(y1)) / 2, 5.500), ` class="c-${k === 'q' ? 'mid' : 'dim'}"`)).join('')}
      ${L('soc-q', `<path d="${P([[packA, y0], [pB, y0], [pB, y1], [packA, y1]])}" fill="url(#ID-hatch)"/>`)}${L('soc-x', `<path d="${P([[packA, y0], [pB, y0], [pB, y1], [packA, y1]])}" fill="#0c1014" stroke="var(--veh-dim)" stroke-width="1.500" stroke-dasharray="5 3"/>`)}</g>` : '';
    const ty1 = m.gc + .24, tw = (packB - tankA) * K, th = (ty1 - y0) * K, tpath = P([[tankA, y0, .07], [packB, y0, .07], [packB, ty1, .06], [tankA + .12, ty1, .06], [tankA, y1, .06]]);
    const tank = ev ? '' : `<g class="xr"><clipPath id="ID-tk"><path d="${tpath}"/></clipPath><path d="${tpath}" fill="#0c1014" fill-opacity=".92"/><g clip-path="url(#ID-tk)"><rect data-r="fuel" x="${f1(X(tankA))}" width="${f1(tw)}" y="${f1(Y(y0))}" height="0" data-h="${f1(th)}" data-y="${f1(Y(y0))}" fill="var(--veh-fuel)"/>${L('fuel-q', `<path d="${tpath}" fill="url(#ID-hatch)"/>`)}</g><path d="${tpath}" fill="none" stroke="#aeb9c4" stroke-width="1.100"/>${L('fuel-x', `<path d="${tpath}" fill="#0c1014" stroke="var(--veh-dim)" stroke-width="1.500" stroke-dasharray="5 3"/>`)}</g>`;
    const poly = (list, a) => list.map((p) => `<path d="${P(p.map(([x, y]) => [x, y, .025]))}" ${a}/>`).join('');
    const hl = m.head, hm = [(hl[0][0] + hl[3][0]) / 2, (hl[0][1] + hl[4][1]) / 2];
    const ringArch = (x) => circ(X(x), Y(wr), (ar + .065) * K, `fill="${m.clad}"`);
    const side = `
      ${L('home', `<g opacity=".5"><path d="M318 ${GY}V82L372 44l54 38v${GY - 82}Z" fill="var(--veh-scene)"/><path d="M308 88 372 42l64 46" fill="none" stroke="var(--veh-scene2)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="361" y="66" width="22" height="18" rx="2" fill="#ffd98a"/><path d="M396 52V38h10v22Z" fill="var(--veh-scene2)"/></g>`)}
      ${L('away', `<path d="M0 ${GY}V128Q58 82 118 116T240 98T360 104T${VW} 90V${GY}Z" fill="var(--veh-scene)" opacity=".42"/><path d="M0 ${GY}V146Q80 118 170 138T330 128T${VW} 128V${GY}Z" fill="var(--veh-scene)" opacity=".5"/>`)}
      ${L('zone', `<path d="M392 62c-12-16-18-24-18-33a18 18 0 0 1 36 0c0 9-6 17-18 33Z" fill="var(--veh-info)" opacity=".85"/>${circ(392, 29, 7, 'fill="#fff"')}`)}
      ${[['q', 'ask', 'mid'], ['x', 'gone', 'dim']].map(([k, g, c]) => L(`loc-${k}`, `<path d="M392 62c-12-16-18-24-18-33a18 18 0 0 1 36 0c0 9-6 17-18 33Z" fill="#12151a" stroke="currentColor" stroke-width="2"/>${sign(g, 392, 29, 18)}`, ` class="c-${c}"`)).join('')}
      <path d="M0 ${GY}H${VW}" stroke="var(--veh-line)" stroke-width="1.500"/>
      ${L('road', `<path class="dash" d="M-40 ${GY + 7}H${VW + 40}" stroke="var(--veh-line)" stroke-width="3" stroke-dasharray="22 18"/><path class="wind" d="M${f1(X(m.l) + 8)} ${f1(Y(1.25))}h44M${f1(X(m.l) + 14)} ${f1(Y(.95))}h58M${f1(X(m.l) + 8)} ${f1(Y(.6))}h36" stroke="var(--veh-line)" stroke-width="2.500" stroke-linecap="round"/>`)}
      <ellipse cx="${f1(X(m.l / 2))}" cy="${GY + 1}" rx="${f1(m.l * K * .52)}" ry="5" fill="#000" opacity=".38"/>
      ${L('beam', `<path d="M${f1(X(hm[0]))} ${f1(Y(hm[1]) - 3)}L0 ${f1(Y(hm[1]) - 14)}V${GY - 2}L${f1(X(hm[0]))} ${f1(Y(hm[1]) + 4)}Z" fill="url(#ID-beam)"/>`)}
      ${L('exhaust', `<g fill="var(--veh-smoke)" class="smoke">${circ(X(m.l) + 6, Y(.26), 4, '')}${circ(X(m.l) + 17, Y(.33), 6, '')}${circ(X(m.l) + 32, Y(.42), 8, '')}</g>`)}
      ${L('ready', `<path d="M${f1(X(fx + .4))} ${GY + 4}H${f1(X(rx - .4))}" stroke="var(--veh-ok)" stroke-width="5" stroke-linecap="round" class="pulse" opacity=".9"/>`)}
      <g class="car">
        <path d="${P([[fx - .3, m.gc + .02], [rx + .3, m.gc + .02], [rx + .3, .6], [fx - .3, .6]])}" fill="#0b0d0f"/>
        ${m.rails ? `<path d="${P([[m.gt[1][0] - .25, topAt(m.gt[1][0]) + .085], [m.gt[1][0], topAt(m.gt[1][0]) + .115, .2], [m.gt[2][0], at(body.filter(([x, y]) => y > cy), m.gt[2][0]) + .02, .2], [hx - .15, hy + .07]], false)}" fill="none" stroke="#9ba2a9" stroke-width="2.200" stroke-linecap="round"/>` : ''}
        <path d="${P([[hx - .42, hy + .02], [hx - .24, hy + .14, .03], [hx - .16, hy + .14, .02], [hx - .12, hy]])}" fill="#17191c" stroke="#6b747d" stroke-width=".8"/>
        ${skin(P(outline))}
        <g clip-path="url(#ID-cb)">
          <path d="${P([[-.1, m.gc + .33], [m.l + .1, m.gc + .33], [m.l + .1, 0], [-.1, 0]])}" fill="#000" opacity=".16"/>
          <path d="${P([[.1, hl[1][1] - .02], [fa, cy - .115, .5], [fb, beltAt(fb) - .055, .5], [m.l - .1, m.tail[0][0][1] > cy + .1 ? cy + .0 : m.tail[0][0][1] - .03]], false)}" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.700"/>
          <path d="${P([[.1, hl[1][1] - .055], [fa, cy - .155, .5], [fb, beltAt(fb) - .095, .5], [m.l - .1, m.tail[0][0][1] > cy + .1 ? cy - .04 : m.tail[0][0][1] - .07]], false)}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.600"/>
          <path d="${P([[fx + ar, sill + .17], [fb, sill + .11, .5], [rx - ar, sill + .24]], false)}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2.200"/>
          <path d="${P([[fx + ar, sill + .15], [fb, sill + .09, .5], [rx - ar, sill + .22]], false)}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.200"/>
          ${m.roof ? `<path d="${P([[cx + .1, cy + .05], [m.gt[0][0] - .02, m.gt[0][1]], ...m.gt.map(([x, y]) => [x, y + .02]), [hx + .06, m.gt[3][1] - .02], ...(m.g.lid ? [] : [[body[gi][0] + .02, body[gi][1] - .02]]), [m.l, 2.2], [0, 2.2]])}" fill="${m.roof}"/><path d="${P(body.slice(7, 13).map(([x, y, r]) => [x, y - .02, r]), false)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>` : ''}
          ${m.clad ? `<path d="${P([[-.1, m.gc + .13], [.35, m.gc + .13], [.45, m.gc + .16], [m.l - .5, m.gc + .16], [m.l - .4, m.gc + .2], [m.l + .1, m.gc + .2], [m.l + .1, 0], [-.1, 0]])}" fill="${m.clad}"/>` : `<path d="${P([[-.1, m.gc + .05], [m.l + .1, m.gc + .05], [m.l + .1, 0], [-.1, 0]])}" fill="#15181b"/>`}
          ${m.arch ? ringArch(fx) + ringArch(rx) : ''}
          ${circ(X(fx), Y(wr), ar * K, 'fill="#08090b"')}${circ(X(rx), Y(wr), ar * K, 'fill="#08090b"')}
          ${grille ? `<path d="${P([[-.05, m.lid0[1] - .06], [.045, m.lid0[1] - .06], [.05, m.lid0[1] - .36], [-.05, m.lid0[1] - .36]])}" fill="#0d0f11"/><path d="M${f1(X(.05))} ${f1(Y(m.lid0[1] - .05))}V${f1(Y(m.lid0[1] - .37))}" stroke="#c8cdd2" stroke-width="1.300"/>` : ''}
          <path d="${P([[-.05, m.gc + .22, 0], [.20, m.gc + .22, .04], [.26, m.gc + .13, .03], [-.05, m.gc + .10]])}" fill="#0d0f11"/>
          <path d="M${f1(X(m.l) - 3)} ${f1(Y(m.gc + .28))}h-15" stroke="#c22a33" stroke-width="2.200"/>
        </g>
        <path d="${P(outline)}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/><path d="${P(body.slice(2, -2).map(([x, y, r]) => [x, y - .008, r]), false)}" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1"/>
        <path d="${P([[cx + .05, cy + .02], [m.gt[0][0] - .06, m.gt[0][1] + .055]], false)}" stroke="#1c242b" stroke-width="4.200" stroke-linecap="round"/>
        ${m.g.lid ? `<path d="${P([[m.gt[3][0] + .02, m.gt[3][1] + .05], [hx - .06, hy + .02]], false)}" stroke="#1c242b" stroke-width="3" stroke-linecap="round"/>` : `<path d="${P([[hx + .07, hy - .05], [body[gi][0] + (m.roof ? .0 : .0), body[gi][1] + .02]], false)}" stroke="#1c242b" stroke-width="3.400" stroke-linecap="round"/>`}
        <path d="${P(glass.map(([x, y]) => [x, y, .04]))}" fill="#0d1013" stroke="#0b0d0f" stroke-width="3.600" stroke-linejoin="round"/>
        <g clip-path="url(#ID-cg)"><path d="${P(glass)}" fill="url(#ID-gl)"/><g fill="#0b0f13" opacity=".6">${seats}</g><path d="M${f1(X(m.gt[0][0] + .1))} ${f1(Y(m.h))}l-34 60h20l34-60ZM${f1(X(fb + .55))} ${f1(Y(m.h))}l-34 60h11l34-60Z" fill="#fff" opacity=".12"/></g>
        <path d="${P([[fb - .045, beltAt(fb) - .01], [fb + .045, beltAt(fb) - .01], [fb + .045, topAt(fb) + .02], [fb - .045, topAt(fb) + .02]])}" fill="#0b0d0f"/><path d="M${f1(X(fc))} ${f1(Y(beltAt(fc)))}V${f1(Y(topAt(fc)))}" stroke="#0b0d0f" stroke-width="3"/>
        <path d="${P(m.gb.map(([x, y]) => [x, y - .022]), false)}" fill="none" stroke="#b8bec4" stroke-opacity="${grille ? .9 : .35}" stroke-width="1.100"/>
        <g fill="none" stroke="#000" stroke-opacity=".55" stroke-width="1.100"><path d="${P(dF)}"/><path d="${P(dR)}"/><path d="${P(down(lid, .03, -.055), false)}"/><path d="${P(gi2, false)}"/></g>
        ${handle(fb - .30)}${handle(fc - .33)}
        <path d="${P([[fa + .16, cy + .02, .02], [fa + .20, cy + .15, .05], [fa + .38, cy + .13, .05], [fa + .38, cy + .03, .03]])}" fill="var(--vp1)" stroke="#0b0d0f" stroke-width="1"/><path d="M${f1(X(fa + .19))} ${f1(Y(cy + .055))}H${f1(X(fa + .37))}" stroke="#0b0d0f" stroke-opacity=".6" stroke-width="2"/>
        <path d="${P(hl.map(([x, y]) => [x, y, .03]))}" fill="#dfe7ee" stroke="#0b0d0f" stroke-width="1.200"/><path d="${P([[hl[0][0] + .02, hm[1]], [hl[1][0] - .06, hl[1][1] - .055]], false)}" stroke="#fff" stroke-width="2.600"/><path d="${P([[hl[0][0] + .13, hl[0][1] - .015], [hl[0][0] + .11, hl[4][1] + .015]], false)}" stroke="#fff" stroke-width="2.600"/>
        ${poly(m.tail, 'fill="#8c1620" stroke="#3a070b" stroke-width=".8"')}
        ${m.lidar ? `<path d="${P([[m.gt[0][0] - .02, m.gt[0][1] + .10], [m.gt[0][0] + .12, m.gt[0][1] + .165, .05], [m.gt[0][0] + .34, m.h - .0, .05], [m.gt[0][0] + .2, m.gt[0][1] + .08]])}" fill="#0d0f11"/>` : ''}
        ${plugIn ? `<path d="${P([[px - .075, py - .08, .03], [px + .075, py - .08, .03], [px + .075, py + .08, .03], [px - .075, py + .08, .03]])}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>` : ''}
      </g>
      ${L('lights', `<path d="${P(hl.map(([x, y]) => [x, y, .03]))}" fill="#fff" class="glow"/>${poly(m.tail, 'fill="#ff2b3c" class="glow"')}`)}
      <g class="wheels">${wheel(fx)}${wheel(rx)}</g>
      <g class="pack">${cells}${tank}</g>
      ${L('h-lock', [fb - .30, fc - .33].map((x) => circ(X(x) + 5.5, Y(beltAt(x) - .11), 2.500, 'fill="currentColor"')).join(''))}
      ${[['fl', wF], ['rl', wR]].map(([c, w]) => L(`window_${c}`, wopen(c, w, .1)) + L(`window_${c}-ajar`, wopen(`${c}a`, w, .72))).join('')}
      ${L('sunroof', `<path d="${P([[m.gt[1][0] - .20, m.h - .005], [m.gt[1][0] + .45, m.h + .10]], false)}" stroke="#7f93a1" stroke-width="3.600" stroke-linecap="round"/><path d="${P([[m.gt[1][0] - .20, m.h - .0], [m.gt[1][0] + .45, m.h + .10], [m.gt[1][0] + .45, m.h - .0]])}" fill="none" stroke="var(--veh-warn)" stroke-width="1.400"/>`)}
      ${L('clim', `<g class="air" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round">${[fb - .55, fb - .25, fb + .28, fb + .58].map((x) => { const y = beltAt(fb) + .01; return `<path d="M${f1(X(x))} ${f1(Y(y + .06))}q-5-4 0-8t0-8"/>`; }).join('')}</g>`)}
      ${L('door_fl', hole(dF) + leaf(dF, wF, fa, fb - .30))}${L('door_rl', hole(dR) + leaf(dR, wR, fb, fc - .33))}
      ${L('hood', `<path d="${P([...lid, ...down(lid, .06, -.20)])}" fill="#0c0e10"/><path d="${P([[m.lid0[0] + .2, m.lid0[1] - .11], [cx - .2, cy - .12]], false)}" stroke="#59616a" stroke-width="5" stroke-dasharray="13 5 24 6"/><path d="M${f1(X(m.lid0[0] + .5))} ${f1(Y(m.lid0[1] - .06))}L${f1(X(cx - .62))} ${f1(Y(cy + .44))}" stroke="#7d858d" stroke-width="1.800"/>
        <g class="lid" style="transform-origin:${f1(X(cx))}px ${f1(Y(cy))}px"><path d="${P([...lid, ...down(lid, .0, -.05)])}" fill="url(#ID-pt)" stroke="var(--veh-warn)" stroke-width="2"/></g>`)}
      ${L('tailgate', `<path d="${P([...gate, ...gi2])}" fill="#0c0e10"/><path d="${P(gi2, false)}" fill="none" stroke="#8a7a62" stroke-width="2"/>
        <g class="gate" style="transform-origin:${f1(X(hx))}px ${f1(Y(hy))}px">${skin(P([...gate, ...down(gate, m.g.lid ? -.05 : -.08, m.g.lid ? -.06 : 0)]))}<path d="${P([...gate, ...down(gate, m.g.lid ? -.05 : -.08, m.g.lid ? -.06 : 0)])}" fill="none" stroke="var(--veh-warn)" stroke-width="2"/></g>`)}
      ${plugIn ? L('port', `<path d="${P([[px - .075, py - .08, .02], [px + .075, py - .08, .02], [px + .075, py + .08, .02], [px - .075, py + .08, .02]])}" fill="#0d0f11" stroke="currentColor" stroke-width="1.600"/>${circ(X(px), Y(py), 2.600, 'fill="currentColor"')}<path d="${P([[px + .075, py - .08, 0], [px + .17, py - .11, .01], [px + .17, py + .11, .01], [px + .075, py + .08]])}" fill="var(--vp1)" stroke="#0b0d0f" stroke-width=".8"/>`) : ''}
      ${plugIn ? L('cable', `<rect x="${post - 8}" y="${GY - 66}" width="16" height="66" rx="4" fill="#3a4149" stroke="#7b848d" stroke-width="1"/><path d="${cable}" fill="none" stroke="#0b0d0f" stroke-width="5" stroke-linecap="round"/><path d="${cable}" fill="none" stroke="#6b747d" stroke-width="2.600" stroke-linecap="round"/><rect x="${f1(X(px) - 5)}" y="${f1(Y(py) - 4)}" width="10" height="8" rx="2.500" fill="#12151a" stroke="#aeb9c4" stroke-width="1"/>`) : ''}
      ${plugIn ? L('dc', `<path d="${cable}" fill="none" stroke="#e58a2b" stroke-width="5.500" stroke-linecap="round"/><path d="M${post - 5} ${GY - 20}h10M${post - 5} ${GY - 16}h2.500m1.250 0h2.500m1.250 0h2.500" stroke="#fff" stroke-width="1.700"/>`) + L('ac', `<path d="M${post - 5} ${GY - 18}q2.500-5 5 0t5 0" fill="none" stroke="#fff" stroke-width="1.700"/>`) + L('type-q', sign('ask', post, GY - 18, 11), ' class="c-mid"') + L('type-x', sign('gone', post, GY - 18, 10), ' class="c-dim"') : ''}
      ${plugIn ? L('flow-in', `<path class="flow" d="${cable}" fill="none" stroke="var(--veh-ok)" stroke-width="3.400" stroke-linecap="round"/>`) + L('flow-out', `<path class="flow rev" d="${cable}" fill="none" stroke="var(--veh-mid)" stroke-width="3.400" stroke-linecap="round"/>`) + L('car-fault', `<circle class="pulse" cx="${f1(X(px))}" cy="${f1(Y(py))}" r="12" fill="none" stroke="var(--veh-bad)" stroke-width="3"/>`) : ''}
      ${plugIn ? Object.entries(CH).map(([k, [s, c]]) => L(`ch-${k}`, disc(s, portFront ? post + 1 : post, GY - 82, 15), ` class="c-${c}${/charging|fault|starting/.test(k) ? ' pulse' : ''}"`)).join('') : ''}
      ${['fl', 'rl'].map((c) => { const x = X(c === 'fl' ? fx : rx); return L(`tire_${c}`, `<g class="pulse">${circ(x, Y(wr), wr * K, 'fill="none" stroke="var(--veh-bad)" stroke-width="4"')}<path d="M${f1(x - 13)} ${GY}q13 5 26 0" stroke="var(--veh-bad)" stroke-width="4" fill="none" stroke-linecap="round"/></g>`); }).join('')}
      ${L('ghost', `<path d="${P(outline)}M${f1(X(fx - wr))} ${f1(Y(wr))}a${f1(wr * K)} ${f1(wr * K)} 0 1 0 ${f1(wr * 2 * K)} 0a${f1(wr * K)} ${f1(wr * K)} 0 1 0-${f1(wr * 2 * K)} 0M${f1(X(rx - wr))} ${f1(Y(wr))}a${f1(wr * K)} ${f1(wr * K)} 0 1 0 ${f1(wr * 2 * K)} 0a${f1(wr * K)} ${f1(wr * K)} 0 1 0-${f1(wr * 2 * K)} 0${P(glass)}" fill="none" stroke="var(--veh-dim)" stroke-width="1.600" stroke-dasharray="5 4"/>`)}
      ${L('fog', `<path d="${P(outline)}" fill="url(#ID-hatch)"/>`)}
      ${[['asleep', 'moon', 'info'], ['offline', 'offline', 'mid'], ['updating', 'download', 'info'], ['in_use', 'wheel', 'ok'], ['unknown', 'ask', 'mid'], ['unavailable', 'gone', 'dim']].map(([k, s, c]) => L(`s-${k}`, disc(s, 24, 24, 17) + (k === 'updating' ? '<circle class="spin" style="transform-origin:24px 24px" cx="24" cy="24" r="20.500" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="40 90" stroke-linecap="round"/>' : ''), ` class="c-${c}"`)).join('')}`;

    /* ---- top view ---- */
    const l = m.l, wx = m.gt[0][0] + .05, re = m.g.lid ? m.gt[2][0] + .1 : hx - .02, rg = m.g.lid ? hx - .04 : Math.min(l - .28, body[gi][0]), rw = .66;
    const plan = [[0, 0], [0, .55, .25], [.07, .80, .16], [.35, .95, .3], [1.0, 1, .5], [l - 1.1, 1, .5], [l - .30, .94, .3], [l - .05, .80, .16], [l, .52, .25], [l, 0]];
    const full = [...plan, ...[...plan].slice(1, -1).reverse().map(([x, z, r]) => [x, -z, r])];
    const sgn = { fl: 1, rl: 1, fr: -1, rr: -1 }, nose = m.lid0[0] + .06;
    const bonnet = [[nose, .58, .12], [nose + .32, .76, .15], [cx - .02, .80, .05], [cx - .10, 0, .3], [cx - .02, -.80, .05], [nose + .32, -.76, .15], [nose, -.58, .12]];
    const back = m.g.lid ? [[rg + .05, .74, .05], [l - .10, .70, .12], [l - .10, -.70, .12], [rg + .05, -.74, .05]] : [[re + .03, .60, .05], [rg, .74, .05], [l - .09, .70, .1], [l - .09, -.70, .1], [rg, -.74, .05], [re + .03, -.60, .05]];
    const wz = (a, b, s) => [[a, .845 * s, .02], [b, .845 * s, .02], [Math.min(b, re), (rw + .03) * s, .02], [Math.max(a, wx + .02), (rw + .03) * s, .02]];
    const pw = { fl: wz(m.gb[0][0] + .05, fb - .05, 1), fr: wz(m.gb[0][0] + .05, fb - .05, -1), rl: wz(fb + .05, fc - .03, 1), rr: wz(fb + .05, fc - .03, -1) };
    const doorT = (c) => { const f = c[0] === 'f', s = sgn[c], a = f ? fa : fb, b = (f ? fb : fc) - .02;
      return [a, [[a, .985 * s, .03], [b, .985 * s, .05], [b, .80 * s, .04], [a, .80 * s, .02]], s]; };
    const fluid = { oil: [cx * .52, .30], coolant: [cx * .52, -.30], brake_fluid: [cx * .82, .30], washer_fluid: [cx * .82, -.30] };
    const sr0 = wx + .16, sr1 = Math.min(re - .5, wx + 1.05), lockX = (sr1 + re) / 2 + .02, tireX = (c) => (c[0] === 'f' ? fx : rx);
    const lampXY = (b) => { const [e, d, z] = LAMP[b]; return [X(e === 'f' ? d : l - d), Z(z)]; };
    const top = `
      <ellipse cx="${f1(X(l / 2))}" cy="${PY + 3}" rx="${f1(l * K * .47)}" ry="${f1(h2 * K * 1.07)}" fill="#000" opacity=".18"/>
      ${L('beam2', `<path d="M${f1(X(.1))} ${f1(Z(.75))}L2 ${f1(Z(1.05))}V${f1(Z(.1))}L${f1(X(.05))} ${f1(Z(.5))}ZM${f1(X(.1))} ${f1(Z(-.75))}L2 ${f1(Z(-1.05))}V${f1(Z(-.1))}L${f1(X(.05))} ${f1(Z(-.5))}Z" fill="url(#ID-beam)"/>`)}
      <g class="car">
        ${CORNERS.map((c) => `<rect x="${f1(X(tireX(c) - wr))}" y="${f1(Z(sgn[c] > 0 ? .80 : -1.035))}" width="${f1(wr * 2 * K)}" height="${f1(.235 * h2 * K)}" rx="4" fill="#17191c"/>`).join('')}
        <path d="${Q([[fa + .20, .9], [fa + .22, 1.17, .04], [fa + .36, 1.18, .04], [fa + .40, .9]])}${Q([[fa + .20, -.9], [fa + .22, -1.17, .04], [fa + .36, -1.18, .04], [fa + .40, -.9]])}" fill="var(--vp1)" stroke="#0b0d0f" stroke-width=".8"/>
        <path d="${Q(full)}" fill="url(#ID-pt2)"/><path d="${Q(full)}" fill="url(#ID-sheen2)"/><path d="${Q(full)}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>
        <path d="${Q(bonnet)}" fill="#fff" fill-opacity=".07" stroke="#000" stroke-opacity=".4" stroke-width="1"/><path d="${Q([[nose + .15, .38], [cx - .12, .52]], false)}${Q([[nose + .15, -.38], [cx - .12, -.52]], false)}" stroke="#fff" stroke-opacity=".22" stroke-width="1.400"/>
        <path d="${Q([[cx - .02, .80, .05], [wx, rw, .05], [wx + .05, 0, .3], [wx, -rw, .05], [cx - .02, -.80, .05], [cx - .11, 0, .3]])}" fill="url(#ID-gl2)" stroke="#0b0d0f" stroke-width="1"/>
        ${Object.values(pw).map((p) => `<path d="${Q(p)}" fill="url(#ID-gl2)" stroke="#0b0d0f" stroke-width=".8"/>`).join('')}
        <path d="${Q([[wx + .02, rw - .02, .06], [re, rw - .06, .08], [re, -(rw - .06), .08], [wx + .02, -(rw - .02), .06]])}" fill="${m.roof || 'var(--vp1)'}" stroke="#000" stroke-opacity=".35" stroke-width="1"/>
        <path d="${Q([[sr0 - .05, .50, .05], [re - .12, .48, .06], [re - .12, -.48, .06], [sr0 - .05, -.50, .05]])}" fill="#141a20" stroke="#000" stroke-opacity=".5" stroke-width="1"/><path d="${Q([[sr1 + .04, .48], [sr1 + .04, -.48]], false)}" stroke="#39434c" stroke-width="1.500"/><path d="${Q([[sr0, .38], [sr1, .12], [sr1, -.12], [sr0, .14]])}" fill="#fff" opacity=".08"/>
        <path d="${Q([[re + .02, .58, .05], [rg, .72, .05], [rg + .04, 0, .3], [rg, -.72, .05], [re + .02, -.58, .05]])}" fill="url(#ID-gl2)" stroke="#0b0d0f" stroke-width="1"/>
        <path d="${Q(back)}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>
        <g fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1">${CORNERS.map((c) => `<path d="${Q(doorT(c)[1])}"/>`).join('')}</g>
        ${[1, -1].map((s) => `<path d="${Q([[.06, .52 * s, .03], [.10, .70 * s, .06], [.34, .90 * s, .06], [.52, .945 * s, .02], [.40, .82 * s, .06], [.18, .60 * s, .05]])}" fill="#dfe7ee" stroke="#0b0d0f" stroke-width=".8"/><path d="${Q([[l - .03, .50 * s, .03], [l - .06, .76 * s, .06], [l - .36, .92 * s, .04], [l - .22, .76 * s, .06], [l - .11, .54 * s, .03]])}" fill="#8c1620" stroke="#3a070b" stroke-width=".8"/>`).join('')}
        ${ev ? '' : `<path d="${Q([[rx - .02, -.985, .02], [rx + .20, -.975, .02], [rx + .20, -.90, .02], [rx - .02, -.90, .02]])}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>`}
      </g>
      ${L('lights2', [1, -1].map((s) => `<path d="${Q([[.06, .52 * s, .03], [.10, .70 * s, .06], [.34, .90 * s, .06], [.52, .945 * s, .02], [.40, .82 * s, .06], [.18, .60 * s, .05]])}" fill="#fff"/><path d="${Q([[l - .03, .50 * s, .03], [l - .06, .76 * s, .06], [l - .36, .92 * s, .04], [l - .22, .76 * s, .06], [l - .11, .54 * s, .03]])}" fill="#ff2b3c"/>`).join(''))}
      ${CORNERS.map((c) => L(`t-window_${c}`, `<path d="${Q(pw[c])}" fill="#e9e3d6" stroke="var(--veh-warn)" stroke-width="2.200"/>`) + L(`t-window_${c}-ajar`, `<path d="${Q(pw[c])}" fill="url(#ID-hatch)" stroke="var(--veh-warn)" stroke-width="2.200"/>`)).join('')}
      ${L('t-sunroof', `<path d="${Q([[sr0, .44, .04], [sr1, .44, .04], [sr1, -.44, .04], [sr0, -.44, .04]])}" fill="#e9e3d6" stroke="var(--veh-warn)" stroke-width="2.200"/><path d="${Q([[sr1 - .22, .44, .04], [sr1 + .32, .44, .04], [sr1 + .32, -.44, .04], [sr1 - .22, -.44, .04]])}" fill="#33414c" stroke="var(--veh-warn)" stroke-width="1.600"/>`)}
      ${L('t-hood', `<path d="${Q(bonnet)}" fill="#0c0e10" stroke="var(--veh-warn)" stroke-width="2.200"/><path d="${Q([[nose + .28, .46, .05], [cx - .34, .46, .05], [cx - .34, -.46, .05], [nose + .28, -.46, .05]])}" fill="#2a3036" stroke="#59616a" stroke-width="1.200"/><path d="${Q([[cx - .20, .84, .03], [cx + .02, .84, .03], [cx + .02, -.84, .03], [cx - .20, -.84, .03]])}" fill="var(--vp1)" stroke="var(--veh-warn)" stroke-width="1.600"/>`)}
      ${L('t-tailgate', `<path d="${Q(back)}" fill="#0c0e10" stroke="var(--veh-warn)" stroke-width="2.200"/><path d="${Q([[l - .52, .52, .04], [l - .16, .52, .04], [l - .16, -.52, .04], [l - .52, -.52, .04]])}" fill="#3b3a36"/><path d="${Q([[l + .02, .72, .06], [l + .30, .64, .08], [l + .30, -.64, .08], [l + .02, -.72, .06]])}" fill="var(--vp1)" stroke="var(--veh-warn)" stroke-width="2"/>`)}
      ${CORNERS.map((c) => { const [a, d, s] = doorT(c); return L(`t-door_${c}`, `<path d="${Q(d)}" fill="#23282d"/><g class="dt${s > 0 ? '' : ' n'}" style="transform-origin:${f1(X(a))}px ${f1(Z(.985 * s))}px"><path d="${Q(d)}" fill="var(--vp1)" stroke="var(--veh-warn)" stroke-width="2"/></g>`); }).join('')}
      ${ev ? '' : L('t-tank_lid', `<path d="${Q([[rx - .02, -.985, .02], [rx + .20, -.975, .02], [rx + .20, -.88, .02], [rx - .02, -.88, .02]])}" fill="#0c0e10" stroke="var(--veh-warn)" stroke-width="1.500"/><path d="${Q([[rx + .20, -.98], [rx + .26, -1.20]], false)}" stroke="var(--veh-warn)" stroke-width="4" stroke-linecap="round"/><g color="var(--veh-warn)">${disc('fuel', X(rx + .02), Z(-1.30), 10)}</g>`)}
      ${plugIn ? L('t-port', `<path d="${Q([[px - .11, .985, .02], [px + .11, .985, .02], [px + .11, .88, .02], [px - .11, .88, .02]])}" fill="#0c0e10" stroke="currentColor" stroke-width="1.500"/><path d="${Q([[px + .11, .98], [px + .17, 1.18]], false)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`) + L('t-port-lit', `<g class="pulse">${circ(X(px), Z(.95), 5.500, 'fill="currentColor"')}</g>`) : ''}
      ${CORNERS.map((c) => { const s = sgn[c], x = tireX(c); return L(`t-tire_${c}`, `<g class="pulse"><rect x="${f1(X(x - wr))}" y="${f1(Z(s > 0 ? .84 : -1.05))}" width="${f1(wr * 2 * K)}" height="${f1(.21 * h2 * K)}" rx="4" fill="var(--veh-bad)"/></g><g color="var(--veh-bad)">${disc('tire', X(x), Z(1.25 * s), 11)}</g>`); }).join('')}
      ${FLUIDS.map((k) => L(`t-${k}`, disc(k, X(fluid[k][0]), Z(fluid[k][1]), 13), ` class="${k === 'washer_fluid' ? 'c-info' : k === 'brake_fluid' ? 'c-bad' : 'c-mid'} pulse"`)).join('')}
      ${['soon', 'due', 'overdue', 'check'].map((k, i) => L(`t-service-${k}`, `${disc(k === 'check' ? 'ask' : 'service', X(wx + .02), PY, 14)}${k === 'check' ? '' : `<path d="M${f1(X(wx + .02) - [3.5, 7.5, 12][i])} ${PY + 19}h${[7, 15, 24][i]}" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/>`}`, ` class="${k === 'overdue' ? 'c-bad' : 'c-mid'}${i === 2 ? ' pulse' : ''}"`)).join('')}
      ${[['locked', 'lock', 'ok'], ['unlocked', 'unlock', 'mid'], ['locking', 'lock', 'info'], ['unlocking', 'unlock', 'info'], ['jammed', 'bang', 'bad']].map(([k, s, c]) => L(`t-${k}`, disc(s, X(lockX), PY, 14) + (/ing$/.test(k) ? `<circle class="spin" style="transform-origin:${f1(X(lockX))}px ${PY}px" cx="${f1(X(lockX))}" cy="${PY}" r="17.500" fill="none" stroke="currentColor" stroke-width="2.500" stroke-dasharray="30 80"/>` : ''), ` class="c-${c}"`)).join('')}
      ${BULBS.filter((b) => LAMP[b]).map((b) => { const [x, y] = lampXY(b), [e, , , row] = LAMP[b], sx = e === 'f' ? 13 : VW - 13, sy = (e === 'f' ? 192 : 212) + row * 19.600;
        return L(`b-${b}`, `<path d="M${f1(x)} ${f1(y)}L${sx} ${f1(sy)}" stroke="currentColor" stroke-width="1.200" stroke-dasharray="3 2"/>${circ(x, y, 4, 'fill="currentColor" stroke="#12151a" stroke-width="1"')}${disc(bulbSign(b), sx, sy, 9.500)}`, ' class="c-bad"'); }).join('')}
      ${BULBS.map((b) => L(`n-bulb_${b}`, (b === 'side' ? [1, -1].map((s) => [X(fx + .55), Z(s)]) : b === 'hazard' ? [[X(.42), Z(.9)], [X(.42), Z(-.9)]] : [lampXY(b)]).map(([x, y]) => `<path d="M${f1(x - 5)} ${f1(y)}a5 5 0 1 0 10 0a5 5 0 1 0-10 0" fill="none" stroke="currentColor" stroke-width="2"/>`).join(''))).join('')}
      ${L('b-side', [1, -1].map((s) => circ(X(fx + .55), Z(s), 4, 'fill="currentColor" stroke="#12151a"') + circ(X(l - .55), Z(.96 * s), 4, 'fill="currentColor" stroke="#12151a"')).join('') + disc('side', X(l - .62), Z(1.27), 10), ' class="c-bad"')}
      ${L('b-hazard', [[.42, 1], [.42, -1], [l - .3, 1], [l - .3, -1]].map(([x, s]) => circ(X(x), Z(.9 * s), 4, 'fill="currentColor" stroke="#12151a"')).join('') + disc('hazard', X(.27), PY, 12), ' class="c-bad"')}
      ${PARTS.map((k) => { const [t, c] = k.split('_'), d = t === 'door' ? Q(doorT(c)[1]) : t === 'window' ? Q(pw[c]) : k === 'hood' ? Q(bonnet) : k === 'tailgate' ? Q(back) : k === 'sunroof' ? Q([[sr0, .44, .04], [sr1, .44, .04], [sr1, -.44, .04], [sr0, -.44, .04]])
        : t === 'tire' ? Q([[tireX(c) - wr, .84 * sgn[c]], [tireX(c) + wr, .84 * sgn[c]], [tireX(c) + wr, 1.05 * sgn[c]], [tireX(c) - wr, 1.05 * sgn[c]]]) : k === 'tank_lid' && !ev ? Q([[rx - .06, -1.03], [rx + .24, -1.03], [rx + .24, -.86], [rx - .06, -.86]]) : Q([[px - .15, 1.03], [px + .15, 1.03], [px + .15, .86], [px - .15, .86]]);
        return L(`n-${k}`, `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.400"/>`); }).join('')}
      ${L('ghost2', `<path d="${Q(full)}${Q([[wx, rw, .06], [re, rw - .06, .08], [re, -(rw - .06), .08], [wx, -rw, .06]])}${Q(bonnet)}" fill="none" stroke="var(--veh-dim)" stroke-width="1.600" stroke-dasharray="5 4"/>`)}
      ${L('fog2', `<path d="${Q(full)}" fill="url(#ID-hatch)"/><g class="c-mid">${disc('ask', X(l / 2), PY, 20)}</g>`)}
      ${L('compass', `${circ(VW - 22, PY - 98, 14, 'fill="#12151a" stroke="#7b848d" stroke-width="1.200"')}<path d="M${VW - 22} ${PY - 110}v4M${VW - 22} ${PY - 86}v-4M${VW - 34} ${PY - 98}h4M${VW - 10} ${PY - 98}h-4" stroke="#7b848d" stroke-width="1.300"/><g data-r="dir" style="transform-origin:${VW - 22}px ${PY - 98}px"><path d="M${VW - 22} ${PY - 108}l4.500 10h-9Z" fill="var(--veh-bad)"/><path d="M${VW - 22} ${PY - 88}l4.500-10h-9Z" fill="#dfe4e8"/></g>`)}
      ${['q', 'x'].map((k) => L(`dir-${k}`, `${circ(VW - 22, PY - 98, 14, `fill="#12151a" stroke="currentColor" stroke-width="1.200"${k === 'x' ? ' stroke-dasharray="4 3"' : ''}`)}${sign(k === 'q' ? 'ask' : 'gone', VW - 22, PY - 98, 15)}`, ` class="c-${k === 'q' ? 'mid' : 'dim'}"`)).join('')}`;

    /* ---- warning strip and range ---- */
    const sw = (VW - 16) / TELL.length, ty = 418;
    const strip = `<rect x="8" y="${ty - 17}" width="${VW - 16}" height="34" rx="9" fill="#12151a"/>${TELL.map((k, i) => {
      const x = 8 + sw * (i + .5), alt = { lock: ['unlock'], plug: ['bolt'] }[k] || [];
      return `<g color="#3a4149">${sign(k, x, ty, 22)}</g>${[k, ...alt].map((s) => L(`w-${s}`, sign(s, x, ty, 22))).join('')}${L(`w-${k}-q`, sign('ask', x + 9, ty - 7, 11), ' class="c-mid"')}${L(`w-${k}-x`, sign('gone', x + 9, ty - 7, 9), ' class="c-dim"')}`; }).join('')}`;
    const ry = 450, range = `<g class="rg"><rect x="8" y="${ry}" width="${VW - 16}" height="9" rx="4.500" fill="var(--veh-track)"/><rect data-r="rng" x="8" y="${ry}" width="0" height="9" rx="4.500" fill="var(--veh-ok)"/><rect data-r="rngf" x="8" y="${ry}" width="0" height="9" rx="4.500" fill="var(--veh-fuel)"/>
      ${L('rng-q', `<rect x="8" y="${ry}" width="${VW - 16}" height="9" rx="4.500" fill="url(#ID-hatch)"/>`)}${L('rng-x', `<rect x="8" y="${ry}" width="${VW - 16}" height="9" rx="4.500" fill="none" stroke="var(--veh-dim)" stroke-width="1.500" stroke-dasharray="5 3"/>`)}<g data-r="ticks"></g></g>`;

    return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(label)}"><defs>
      <linearGradient id="ID-pt" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f1(Y(m.h))}" y2="${f1(Y(m.gc))}"><stop offset="0" stop-color="var(--vp0)"/><stop offset=".38" stop-color="var(--vp1)"/><stop offset=".75" stop-color="var(--vp2)"/><stop offset="1" stop-color="var(--vp3)"/></linearGradient>
      <linearGradient id="ID-pt2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--vp3)"/><stop offset=".16" stop-color="var(--vp1)"/><stop offset=".5" stop-color="var(--vp0)"/><stop offset=".84" stop-color="var(--vp1)"/><stop offset="1" stop-color="var(--vp3)"/></linearGradient>
      <linearGradient id="ID-sheen" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f1(Y(m.h))}" y2="${f1(Y(m.gc))}"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".2" stop-color="#fff" stop-opacity=".02"/><stop offset=".40" stop-color="#fff" stop-opacity=".22"/><stop offset=".52" stop-color="#fff" stop-opacity=".02"/><stop offset=".78" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>
      <linearGradient id="ID-sheen2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".1" stop-color="#fff" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".95" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>
      <linearGradient id="ID-gl" x1="0" x2=".25" y1="0" y2="1"><stop offset="0" stop-color="#6f8494"/><stop offset=".45" stop-color="#3b4a56"/><stop offset="1" stop-color="#1b242b"/></linearGradient>
      <linearGradient id="ID-gl2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#566a79"/><stop offset="1" stop-color="#1b242b"/></linearGradient>
      <linearGradient id="ID-rim" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e6eaed"/><stop offset="1" stop-color="#8b939b"/></linearGradient>
      <linearGradient id="ID-beam" gradientUnits="userSpaceOnUse" x1="${f1(X(.1))}" x2="0" y1="0" y2="0"><stop offset="0" stop-color="var(--veh-beam)" stop-opacity=".85"/><stop offset="1" stop-color="var(--veh-beam)" stop-opacity=".12"/></linearGradient>
      <pattern id="ID-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#12151a" fill-opacity=".35"/><rect width="4" height="9" fill="#f2b84b" fill-opacity=".75"/></pattern>
      <clipPath id="ID-cb"><path d="${P(outline)}"/></clipPath><clipPath id="ID-cg"><path d="${P(glass)}"/></clipPath><clipPath id="ID-cd1"><path d="${P(dF)}"/></clipPath><clipPath id="ID-cd2"><path d="${P(dR)}"/></clipPath>
    </defs>${side}${top}${strip}${range}</svg>`.replace(/\n\s+/g, '');
  }
  /* ---- card ---- */
  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--veh-ok:var(--appliance-ok-color,#3ecf76);--veh-info:#4aa8ff;--veh-mid:#ffb02e;--veh-warn:#ffb02e;--veh-bad:var(--appliance-error-color,#ff4d3f);
  --veh-dim:#8a939c;--veh-fuel:#e0a03a;--veh-line:#8a939c;--veh-track:rgba(127,127,127,.28);--veh-scene:#66788a;--veh-scene2:#8597a8;--veh-smoke:rgba(150,158,166,.75);--veh-beam:#ffe9a8}
.head{display:flex;align-items:center;gap:8px;min-height:var(--ac-head-min,22px)}
.title{flex:1 1 auto;min-width:0;font-size:var(--ac-title-size,14px);line-height:1.4;font-weight:var(--ac-title-weight,500);color:var(--primary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.badge{flex:0 1 auto;min-width:0;max-width:62%;box-sizing:border-box;font-size:11px;line-height:16px;font-weight:600;padding:2px 9px;border-radius:12px;background:var(--secondary-background-color,rgba(127,127,127,.16));color:var(--primary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.badge::before{content:"";display:inline-block;width:7px;height:7px;margin-right:6px;border-radius:50%;background:var(--bc,var(--veh-dim))}
.stage{margin-top:4px;text-align:center}
svg.veh{display:block;width:calc(100% * min(1,var(--illus-scale,1)));margin:0 auto;height:auto;cursor:pointer}
.alert{height:18px;margin:4px 0 8px;font-size:12px;line-height:18px;color:var(--secondary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}
.alert.on{color:var(--primary-text-color);font-weight:600}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:var(--ac-tile-label-size,10px);line-height:1.4;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:var(--ac-tile-value-size,14px);line-height:1.3;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.btns{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px;margin-top:8px}.btns:empty{display:none}
.btns button{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;height:36px;padding:0 8px;border:0;border-radius:10px;background:var(--secondary-background-color,rgba(127,127,127,.16));color:var(--primary-text-color);font:600 12px/16px inherit;font-family:inherit;cursor:pointer}
.btns button span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.btns ha-icon{--mdc-icon-size:17px;flex:none}
.btns button:disabled{opacity:.4;cursor:default}.btns button.arm{background:var(--veh-bad);color:#fff}
/* ---- drawing ---- */
.c-ok{color:var(--veh-ok)}.c-info{color:var(--veh-info)}.c-mid{color:var(--veh-mid)}.c-bad{color:var(--veh-bad)}.c-dim{color:var(--veh-dim)}
.rg text{font:600 10px sans-serif;fill:var(--secondary-text-color,#9aa0a6)}
.s-asleep .car,.s-asleep .wheels{filter:brightness(.5) saturate(.6)}.s-offline .car,.s-offline .wheels{filter:saturate(.35)}
.s-unavailable .car,.s-unavailable .wheels,.s-unavailable .pack{opacity:.13}
.s-unknown .car,.s-unknown .wheels,.s-unknown .pack{opacity:.6}
.nu path{stroke-dasharray:2.5 2.5;color:var(--veh-mid)}.nx path{stroke-dasharray:7 4;color:#c9d0d6}
.leaf{transform:scaleX(.42) skewY(5deg)}.lid{transform:rotate(24deg)}.gate{transform:rotate(-62deg)}
.dt{transform:rotate(38deg)}.dt.n{transform:rotate(-38deg)}
.flow{stroke-dasharray:7 11}
.s-in_use .wh{animation:vehspin .9s linear infinite reverse}.s-in_use .dash{animation:vehroad .8s linear infinite}.s-in_use .wind{animation:vehwind 1s ease-in-out infinite}
.flow{animation:vehflow 1s linear infinite reverse}.flow.rev{animation-direction:normal}.xr .flow{animation-direction:normal}
.pulse{animation:vehpulse 1.6s ease-in-out infinite}.spin{animation:vehspin 1.4s linear infinite}.smoke{animation:vehwind 1.8s ease-in-out infinite}.air{animation:vehair 1.8s ease-in-out infinite}
@keyframes vehspin{to{transform:rotate(360deg)}}@keyframes vehroad{to{stroke-dashoffset:-40px}}@keyframes vehflow{to{stroke-dashoffset:18px}}
@keyframes vehpulse{50%{opacity:.5}}@keyframes vehwind{50%{opacity:.35;transform:translateX(5px)}}@keyframes vehair{50%{opacity:.4;transform:translateY(-3px)}}
.noanim *{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

  const TILES = { // tile -> [icon, option, option of the matching charging / level reading]
    battery: 'mdi:car-electric', range: 'mdi:map-marker-distance', fuel: 'mdi:gas-station', fuel_range: 'mdi:map-marker-distance', charging_power: 'mdi:flash', charging_time: 'mdi:timer-sand',
    lock: 'mdi:lock', location: 'mdi:map-marker', odometer: 'mdi:counter', service_distance: 'mdi:wrench-clock',
  };
  const ICONS = { lock: 'mdi:lock', unlock: 'mdi:lock-open-variant', climate_start: 'mdi:fan', climate_stop: 'mdi:fan-off', engine_start: 'mdi:engine', engine_stop: 'mdi:engine-off', flash: 'mdi:car-light-high', honk: 'mdi:bugle', honk_flash: 'mdi:alarm-light', lock_reduced: 'mdi:lock-minus' };
  const TONE = { unavailable: 'dim', unknown: 'mid', updating: 'info', offline: 'mid', asleep: 'info', driving: 'ok', engine_on: 'ok', charging: 'ok', discharging: 'mid', done: 'ok', scheduled: 'info', fault: 'bad', power_fault: 'bad', starting: 'info', ready: 'info', no_power: 'mid', plugged: 'info', parked: 'dim' };
  // names of the parts are put together from a few words: "Door, front left"
  const NOUN = { door: 'door', window: 'window', tire: 'tire', low_beam: 'low_beam', high_beam: 'high_beam', drl: 'drl', position: 'position_light', turn: 'turn_light', brake: 'brake_light', fog: 'fog_light', reverse: 'reverse_light', plate: 'plate_light', side: 'side_light', hazard: 'hazard_light' };

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceVehicleCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const e = Object.values((hass && hass.entities) || {}).find((x) => DOMAINS.includes(x.platform) && x.device_id);
      return e ? { device: e.device_id } : { model: 'ex40' };
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (c.model && !CARS[c.model]) throw new Error(`Unknown model "${c.model}" (known: ${Object.keys(CARS).join(', ')})`);
      if (window.applianceSize) window.applianceSize(this, c);
      this._cancelArm(); this._c = { ...c }; this._sig = null; this._reg = null; this._ids = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      this._hass = h; if (!this._c) return;
      const registryChanged = this._reg !== h.entities;
      this._resolve();
      if (this._arm && (!this._available(this._arm) || this._btn[this._arm] !== this._armedId || h.states[this._armedId]?.state !== this._armedState)) this._cancelArm();
      const changed = window.applianceChanged(this, h, this._watch); // always called: it also adds the shared extra tiles and controls
      if (registryChanged || changed || !this._sig) this._render();
    }
    disconnectedCallback() { this._cancelArm(); }
    _cancelArm() {
      clearTimeout(this._armT);
      this._arm = this._armedId = this._armedState = null;
      this._armedUntil = 0;
      this._pending = null;
    }
    _available(b) {
      const id = this._btn[b], st = this._hass.states[id];
      if (!id || !st || st.state == null || st.state === 'unavailable') return false;
      if (b === 'lock' || b === 'unlock') return id.startsWith('lock.') && ['locked', 'unlocked'].includes(st.state);
      // A button can have no last-pressed timestamp yet.
      return /^(button|input_button)\./.test(id) || (/^(switch|script)\./.test(id) && /^(on|off)$/.test(st.state));
    }
    getCardSize() { return 9; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : partLabel(k, (x) => this._t(x)); }

    /* Entities: those of the config, completed with those of the same car. The lock found this way is only read, see _press(). */
    _resolve() {
      const h = this._hass, reg = h.entities || {}, c = this._c;
      if (this._ids && this._reg === reg) return;
      this._reg = reg;
      const list = Object.values(reg).filter((e) => DOMAINS.includes(e.platform) && e.device_id), manual = Object.keys(OPTIONS).map((k) => c[k]).filter(Boolean);
      const candidates = new Set(list.filter(e => !manual.length || manual.includes(e.entity_id)).map(e => e.device_id));
      const dev = c.device || (candidates.size === 1 ? [...candidates][0] : undefined);
      const mine = dev ? list.filter((e) => e.device_id === dev) : [];
      const map = MAPS.find((m) => mine.some((e) => e.platform === m.domain));
      const find = ([dom, ...keys] = []) => keys.map((k) => mine.find((e) => e.entity_id.startsWith(`${dom}.`)
        && (k.startsWith('dc:') ? h.states[e.entity_id]?.attributes?.device_class === k.slice(3) : e.translation_key === k))).find(Boolean)?.entity_id;
      this._ids = {}; this._btn = {};
      for (const k of Object.keys(OPTIONS)) { const id = c[k] || (map && map.options[k] && find(map.options[k])); if (id) this._ids[k] = id; }
      // Only a user-selected device may supply automatic command targets.
      for (const b of BUTTONS) {
        const lock = b === 'lock' || b === 'unlock';
        const explicit = lock ? c.entity_lock : c[`entity_btn_${b}`];
        const spec = map && (lock ? map.options.entity_lock : map.buttons[b]);
        const matches = c.device && spec && b !== 'unlock' ? mine.filter(e =>
          e.entity_id.startsWith(spec[0] + '.') && spec.slice(1).includes(e.translation_key)) : [];
        const id = explicit || (matches.length === 1 ? matches[0].entity_id : undefined);
        const owner = id && reg[id]?.device_id;
        if (id && !(owner && dev && owner !== dev)) this._btn[b] = id;
      }
      this._map = map;
      this._dev = dev && h.devices && h.devices[dev];
      const name = String((this._dev && this._dev.model) || '').toUpperCase();
      this._key = c.model || Object.keys(CARS).find((k) => new RegExp(CARS[k].match).test(name)) || 'ex40';
      const fuel = /PETROL|DIESEL|GASOLINE/.test(name) || this._ids.entity_fuel || this._ids.entity_fuel_range, elec = /ELECTRIC|RECHARGE/.test(name) || this._ids.entity_battery || this._ids.entity_range || this._ids.entity_charging;
      const p = CARS[this._key].power;
      this._pw = POWER.includes(c.powertrain) ? c.powertrain : fuel && elec ? 'plug_in_hybrid' : elec && !fuel ? 'electric' : fuel ? 'combustion' : p[0];
      this._watch = { ...this._ids, ...Object.fromEntries(Object.entries(this._btn).map(([k, v]) => [`b_${k}`, v])) };
    }
    _s(k) { return this._st(this._ids[k]); }
    // 'unavailable' or 'unknown' when a configured entity gives nothing, '' otherwise
    _na(k) { if (!this._ids[k]) return ''; const s = this._s(k), v = s ? String(s.state).trim().toLowerCase() : 'unavailable'; return !NA_RE.test(v) ? '' : v === 'unavailable' ? v : 'unknown'; }
    _v(k) { const s = this._s(k); return s && !this._na(k) ? String(s.state).trim().toLowerCase() : ''; }
    _n(k) { const v = parseFloat(this._v(k).replace(',', '.')); return isFinite(v) ? v : NaN; }
    // state of an integration in the words of the card
    _m(k) {
      const v = this._v(k); if (!v) return '';
      for (const m of this._map ? [this._map] : MAPS) { const t = (m.values[k] || {})[v]; if (t !== undefined) return t; }
      return v;
    }
    _unit(k) { return this._s(k)?.attributes?.unit_of_measurement || ''; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d }); }

    _charge() {
      const cs = this._m('entity_charging'), cc = this._m('entity_charger_connection'), cp = this._m('entity_charger_status');
      const plugged = /^(plugged|on|true)$/.test(cc), out = /^(unplugged|off|false)$/.test(cc);
      if (cc === 'fault' || cs === 'fault') return 'fault';
      if (cs === 'discharging') return cs;
      if (cs === 'charging' || /^(on|true)$/.test(cs)) return cp === 'starting' ? cp : 'charging';
      if (out) return cs === 'scheduled' ? 'scheduled_out' : '';
      if (cs === 'scheduled' || cs === 'done') return cs;
      if (cp === 'charging' && cs) return plugged ? 'plugged' : '';
      if (/^(power_fault|starting|ready|no_power|charging)$/.test(cp) && (plugged || !cc)) return cp;
      return plugged ? 'plugged' : '';
    }

    // everything the drawing and the texts need, read once
    _read() {
      const ids = Object.keys(this._ids), na = ids.map((k) => this._na(k)), r = { on: {}, open: [], warn: [] };
      const all = ids.length > 0 && na.every(Boolean), conn = this._m('entity_connection'), run = this._v('entity_engine'), drv = this._v('entity_driving');
      r.charge = this._pw === 'combustion' ? '' : this._charge();
      const using = conn === 'in_use' || /^(on|true|driving|d|r)$/.test(drv), engine = OPEN_RE.test(run) || run === 'running';
      r.sign = all ? (na.includes('unknown') ? 'unknown' : 'unavailable') : using ? 'in_use' : /^(asleep|offline|updating)$/.test(conn) ? conn : '';
      r.gone = all; r.engine = engine; r.using = using;
      r.connNa = !all && this._na('entity_connection');
      r.main = all ? r.sign : using ? 'driving' : r.sign || (engine ? 'engine_on' : r.charge === 'scheduled_out' ? 'scheduled' : r.charge || 'parked');
      return r;
    }

    _build() {
      const c = this._c, m = CARS[this._key], root = this._ensureRoot(), e = (k) => esc(window.applianceIcon(c, k, TILES[k] || ICONS[k]));
      const tiles = (Array.isArray(c.tiles) ? c.tiles : Object.keys(TILES)).filter((k) => TILES[k] && this._ids[`entity_${k}`] && !(this._pw === 'electric' && /^fuel/.test(k)) && !(this._pw === 'combustion' && /^(battery|range|charging)/.test(k)));
      const btns = (Array.isArray(c.controls) ? c.controls : []).filter((b) => BUTTONS.includes(b) && this._btn[b]);
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="head"><div class="title"></div><div class="badge"></div></div>
        <div class="stage">${drawing(m, this._pw, c.name || m.name).replace(/ID-/g, 'vh').replace('<svg ', '<svg class="veh" ')}</div><div class="alert"></div>
        <div class="tiles">${tiles.map((k) => `<div class="tile" data-k="${k}"><div class="l"><ha-icon icon="${e(k)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        <div class="btns">${btns.map((b) => `<button type="button" data-b="${b}"><ha-icon icon="${e(b)}"></ha-icon><span></span></button>`).join('')}</div></ha-card>`;
      this._card = root.querySelector('ha-card'); this._svg = root.querySelector('svg.veh');
      this._layers = {}; this._refs = {};
      this._svg.querySelectorAll('[data-l]').forEach((el) => { this._layers[el.dataset.l] = el; });
      this._svg.querySelectorAll('[data-r]').forEach((el) => { this._refs[el.dataset.r] = el; });
      const paint = PAINTS[m.colors.includes(c.car_color) || PAINTS[c.car_color] ? c.car_color : m.colors[0]], [, hex, metal] = paint, k = metal ? 1 : .7;
      [mix(hex, .26 * k), hex, mix(hex, -.16 * k), mix(hex, -.40 * k)].forEach((v, i) => this._svg.style.setProperty(`--vp${i}`, v));
      window.applianceBindIllus(this, this._svg, () => this._more(this._ids.entity_battery || this._ids.entity_fuel || this._ids.entity_lock || Object.values(this._ids)[0]));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._ids[`entity_${el.dataset.k}`])));
      root.querySelectorAll('.btns button').forEach((el) => el.addEventListener('click', (ev) => { ev.stopPropagation(); this._press(el.dataset.b); }));
    }

    _press(b) {
      const id = this._btn[b];
      if (!this.isConnected || !this._hass || !this._available(b)) { this._cancelArm(); return; }
      if (this._arm !== b || this._armedId !== id || Date.now() >= this._armedUntil) this._cancelArm();
      if (GUARDED.includes(b) && this._c.confirm !== false && this._arm !== b) {
        this._arm = b; this._armedId = id; this._armedState = this._hass.states[id].state;
        this._armedUntil = Date.now() + 4000;
        this._armT = setTimeout(() => { this._arm = null; this._render(); }, 4000);
        this._render(); return;
      }
      this._cancelArm();
      const pending = this._pending = {}, state = this._hass.states[id].state;
      const act = { action: 'toggle', entity: id };
      window.applianceConfirm(this, act, () => {
        if (!this.isConnected || this._pending !== pending || this._btn[b] !== id || !this._available(b) || this._hass.states[id]?.state !== state) return;
        this._pending = null;
        if (b === 'lock' || b === 'unlock') this._hass.callService('lock', b, { entity_id: id });
        else window.applianceToggle(this._hass, id);
      });
      this._render();
    }

    _render() {
      this._resolve();
      const sig = [this._key, this._pw, this._lang(T), ...Object.keys(this._ids), ...Object.keys(this._btn).filter((b) => this._btn[b])].join();
      if (this._sig !== sig) { this._build(); this._sig = sig; }
      const r = this._read(); this._draw(r); this._text(r);
    }

    _draw(r) {
      const on = {}, set = (k, tone) => { on[k] = tone || true; }, ids = this._ids, m = CARS[this._key], $ = this._refs, elec = this._pw !== 'combustion', burn = this._pw !== 'electric';
      const miss = (slot, ...keys) => { const n = keys.map((k) => this._na(k)); if (n.includes('unknown')) set(`w-${slot}-q`); else if (n.includes('unavailable')) set(`w-${slot}-x`); };
      const gap = (l, k) => { const n = this._na(k); if (n) set(`${l}-${n === 'unknown' ? 'q' : 'x'}`); };
      if (r.sign) set(`s-${r.sign}`); else if (r.connNa) set(`s-${r.connNa}`);
      if (r.gone) { set(r.sign === 'unknown' ? 'fog' : 'ghost'); set(r.sign === 'unknown' ? 'fog2' : 'ghost2'); }
      else {
        for (const p of PARTS) {
          const k = `entity_${p}`, v = this._v(k), na = this._na(k); if (!ids[k]) continue;
          if (na) { set(`n-${p}`, na); continue; }
          if (!OPEN_RE.test(v)) continue;
          if (p.startsWith('tire_')) { r.warn.push(p); set(`t-${p}`); set(p); set('w-tire', 'bad'); continue; }
          r.open.push(p);
          const aj = v === 'ajar' && p.startsWith('window_') ? '-ajar' : '';
          if (p === 'charge_flap') { set('port', 'warn'); set('t-port', 'warn'); } else { set(p + aj); set(`t-${p}${aj}`); }
        }
        for (const f of FLUIDS) if (OPEN_RE.test(this._v(`entity_${f}`))) { r.warn.push(f); set(`t-${f}`); set(`w-${f}`, f === 'washer_fluid' ? 'info' : f === 'brake_fluid' ? 'bad' : 'mid'); }
        for (const b of BULBS) if (OPEN_RE.test(this._v(`entity_bulb_${b}`))) { r.warn.push(`bulb_${b}`); set(`b-${b}`); set('w-bulb', 'mid'); } else if (this._na(`entity_bulb_${b}`)) set(`n-bulb_${b}`, this._na(`entity_bulb_${b}`));
        const sv = this._m('entity_service'), lvl = OPEN_RE.test(sv) ? 'due' : sv;
        if (/^(soon|due|overdue|check)$/.test(lvl)) { r.warn.push(`service_${lvl}`); set(`t-service-${lvl}`); set('w-service', lvl === 'overdue' ? 'bad' : 'mid'); }
        const lk = this._v('entity_lock');
        if (/^(locked|unlocked|locking|unlocking|jammed)$/.test(lk)) { const t = { locked: 'ok', unlocked: 'mid', jammed: 'bad' }[lk] || 'info'; set(`t-${lk}`); set('h-lock', t); set(/^unlock/.test(lk) ? 'w-unlock' : 'w-lock', t); }
        r.lock = lk;
        // moving, engine, cabin
        if (r.using) { set('road'); set('w-engine', 'ok'); set('lights'); set('lights2'); }
        if (r.engine) { set(burn ? 'exhaust' : 'ready'); set('w-engine', 'ok'); set('beam'); set('beam2'); set('lights'); set('lights2'); }
        const cl = this._v('entity_climate'), ca = String(this._s('entity_climate')?.attributes?.hvac_action || cl).toLowerCase();
        if (cl && !/^(off|false|0|idle|inactive|not_active)$/.test(cl)) { const t = /heat/.test(ca) ? 'mid' : /cool/.test(ca) ? 'info' : 'ok'; set('clim', t); r.clim = true; set('w-climate', t); }
        // charging
        const ch = r.charge;
        if (elec && ch) {
          const tone = /fault/.test(ch) ? 'bad' : /^(charging|done)$/.test(ch) ? 'ok' : ch === 'discharging' ? 'mid' : 'info';
          if (ch === 'scheduled_out') set('ch-scheduled');
          else {
            set('cable'); set(`ch-${ch}`); set('port', tone); set('t-port', tone); set('t-port-lit', tone); set(ch === 'charging' ? 'w-bolt' : 'w-plug', tone);
            const ty = this._m('entity_charging_type'); if (ty === 'dc' || ty === 'ac') set(ty); else gap('type', 'entity_charging_type');
            if (ch === 'charging') { set('flow-in'); set('soc-run'); } if (ch === 'discharging') { set('flow-out'); set('soc-run'); } if (ch === 'fault') set('car-fault');
          }
        }
        const lo = this._v('entity_location');
        if (lo) set(lo === 'home' ? 'home' : /^(not_home|away)$/.test(lo) ? 'away' : 'zone'); else if (this._na('entity_location')) set(this._na('entity_location') === 'unknown' ? 'loc-q' : 'loc-x');
        const dir = this._n('entity_direction'); if (!isNaN(dir)) { set('compass'); $.dir.style.transform = `rotate(${dir}deg)`; } else gap('dir', 'entity_direction');
        // warning strip: what the car does not say
        miss('lock', 'entity_lock'); miss('tire', ...CORNERS.map((x) => `entity_tire_${x}`)); FLUIDS.forEach((f) => miss(f, `entity_${f}`)); miss('service', 'entity_service'); miss('bulb', ...BULBS.map((b) => `entity_bulb_${b}`));
        miss('engine', 'entity_engine', 'entity_driving'); miss('climate', 'entity_climate'); if (elec) miss('plug', 'entity_charging', 'entity_charger_connection', 'entity_charger_status');
      }
      // levels
      const pct = (v) => Math.max(0, Math.min(100, v)), soc = this._n('entity_battery'), tone = (v) => (v <= 10 ? 'var(--veh-bad)' : v <= 20 ? 'var(--veh-mid)' : '');
      if (elec) {
        const w = +$.soc.dataset.w, x = +$.soc.getAttribute('x'), tg = this._n('entity_charge_target');
        $.soc.setAttribute('width', isNaN(soc) || r.gone ? 0 : f1(pct(soc) / 100 * w)); $.soc.style.fill = tone(soc);
        $.run.setAttribute('d', $.run.dataset.d + f1(Math.max(8, pct(soc || 0) / 100 * w - 4)));
        if (!r.gone && this._na('entity_battery')) set(this._na('entity_battery') === 'unknown' ? 'soc-q' : 'soc-x');
        if (!isNaN(tg)) { set('soc-target'); $.target.setAttribute('transform', `translate(${f1(x + pct(tg) / 100 * w)} 0)`); } else if (!r.gone) gap('tgt', 'entity_charge_target');
      }
      const fu = this._n('entity_fuel'), un = this._unit('entity_fuel'), cap = Number(this._c.tank_capacity) || (this._pw === 'plug_in_hybrid' && m.tank_phev) || m.tank || 60;
      r.fuel = isNaN(fu) ? NaN : pct(un === '%' ? fu : (/gal/i.test(un) ? fu * 3.785 : fu) / cap * 100);
      if (burn) {
        const h = +$.fuel.dataset.h * (isNaN(r.fuel) || r.gone ? 0 : r.fuel) / 100;
        $.fuel.setAttribute('height', f1(h)); $.fuel.setAttribute('y', f1(+$.fuel.dataset.y - h)); $.fuel.style.fill = tone(r.fuel);
        if (!r.gone) { if (r.fuel <= 12) set('w-fuel', 'mid'); miss('fuel', 'entity_fuel'); if (this._na('entity_fuel')) set(this._na('entity_fuel') === 'unknown' ? 'fuel-q' : 'fuel-x'); }
      }
      // range: electric part, then fuel part
      const re = elec ? this._n('entity_range') : NaN, rf = burn ? this._n('entity_fuel_range') : NaN, mi = /^mi/i.test(this._unit('entity_range') || this._unit('entity_fuel_range'));
      const max = Number(this._c.range_max) || (burn ? (mi ? 600 : 1000) : mi ? 400 : 700), W = VW - 16, wd = (v) => (isNaN(v) || r.gone ? 0 : Math.max(0, Math.min(1, v / max)) * W), a = wd(re), b = Math.min(W - a, wd(rf));
      $.rng.setAttribute('width', f1(a)); $.rng.style.fill = tone(isNaN(soc) ? re / max * 200 : soc); $.rngf.setAttribute('width', f1(b)); $.rngf.setAttribute('x', f1(8 + a)); $.rngf.style.fill = tone(r.fuel);
      const rn = [elec && this._na('entity_range'), burn && this._na('entity_fuel_range')]; if (!r.gone && (rn[0] || rn[1])) set(rn.includes('unknown') ? 'rng-q' : 'rng-x');
      if (this._max !== `${max}${mi}` || !$.ticks.firstChild) { this._max = `${max}${mi}`; $.ticks.innerHTML = [0, .25, .5, .75, 1].map((q) => `<text x="${f1(8 + q * W)}" y="472" text-anchor="${q === 0 ? 'start' : q === 1 ? 'end' : 'middle'}">${esc(this._fmt(max * q))}${q === 1 ? (mi ? ' mi' : ' km') : ''}</text>`).join(''); }
      for (const [k, el] of Object.entries(this._layers)) {
        const v = on[k]; el.style.display = v ? '' : 'none';
        if (typeof v === 'string') { if (k.startsWith('n-')) el.setAttribute('class', v === 'unknown' ? 'nu' : 'nx'); else el.style.color = `var(--veh-${v})`; }
      }
      this._card.className = `${r.sign ? `s-${r.sign}` : ''}${this._c.animations === false ? ' noanim' : ''}`.trim();
    }

    _text(r) {
      const root = this._root, c = this._c, q = (s) => root.querySelector(s), title = c.name || (this._dev && (this._dev.name_by_user || this._dev.name)) || CARS[this._key].name;
      const none = !Object.keys(this._ids).length, main = none ? this._t('no_vehicle') : this._l(r.main);
      q('.title').textContent = title; const bd = q('.badge'); bd.textContent = main; bd.title = main; bd.style.setProperty('--bc', `var(--veh-${TONE[r.main] || 'dim'})`);
      this._svg.setAttribute('aria-label', `${title}: ${main}`);
      const parts = [], sep = /^fr/.test(this._lang(T)) ? ' : ' : ': ';
      const bulbs = r.warn.filter((k) => k.startsWith('bulb_'));
      parts.push(...r.warn.filter((k) => !bulbs.includes(k)).map((k) => this._l(k)));
      if (bulbs.length) parts.push(`${this._t('bulb')}${sep}${bulbs.map((k) => this._l(k)).join('; ')}`);
      if (r.open.length) parts.push(`${this._t('open')}${sep}${r.open.map((k) => this._l(k)).join('; ')}`);
      if (!r.gone && r.main !== r.charge && r.charge && r.charge !== 'scheduled_out') parts.push(this._l(r.charge));
      if (r.clim) parts.push(this._l('climate_on'));
      const al = q('.alert'); al.textContent = parts.join(' · '); al.title = al.textContent; al.classList.toggle('on', r.warn.length + r.open.length > 0);
      const num = (k, d) => { const n = this._n(`entity_${k}`); return [this._fmt(n, d), isNaN(n) ? '' : this._unit(`entity_${k}`)]; };
      const VAL = {
        charging_power: () => { const w = window.applianceWatts(this._s('entity_charging_power')); return this._v('entity_charging_power') && isFinite(w) ? [this._fmt(w / 1000, 1), 'kW'] : ['--', '']; },
        charging_time: () => { const n = this._n('entity_charging_time') * (/^h/.test(this._unit('entity_charging_time')) ? 60 : 1); return isNaN(n) ? ['--', ''] : n < 60 ? [this._fmt(n), 'min'] : [`${Math.floor(n / 60)} h ${String(Math.round(n % 60)).padStart(2, '0')}`, '']; },
        lock: () => [r.lock ? this._l(r.lock) : '--', ''],
        location: () => { const s = this._s('entity_location'), v = this._v('entity_location'); return [!v ? '--' : v === 'home' ? this._l('home') : /^(not_home|away)$/.test(v) ? this._l('away') : s.state, '']; },
      };
      root.querySelectorAll('.tile[data-k]').forEach((el) => {
        const k = el.dataset.k, [v, u] = VAL[k] ? VAL[k]() : num(k, 0);
        el.querySelector('.lbl').textContent = this._l(k);
        const sm = document.createElement('small'); sm.textContent = u; el.querySelector('.v').replaceChildren(String(v), sm);
      });
      root.querySelectorAll('.btns button').forEach((el) => {
        const b = el.dataset.b, arm = this._arm === b;
        el.disabled = !this._available(b); el.classList.toggle('arm', arm);
        el.querySelector('span').textContent = arm ? this._t('confirm') : this._l(`btn_${b}`); el.title = this._l(`btn_${b}`);
      });
    }
  }

  // text of a part (door_fl, bulb_low_beam_left…) from the words of the language; anything else is a key of its own
  function partLabel(k, t) {
    const b = k.replace(/^bulb_/, ''), m = b.match(/^(.+)_(fl|fr|rl|rr|left|right|center|front|rear)$/), n = m && NOUN[m[1]];
    if (n) return `${t(n)}, ${t(`pos_${m[2]}`)}`;
    return k.startsWith('bulb_') && NOUN[b] ? t(NOUN[b]) : t(k);
  }

  /* ---- visual editor ---- */
  class ApplianceVehicleCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = e.detail.value;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
          this._draw();
        });
        this.appendChild(this._form);
      }
      const l = window.applianceLang(T, this._c, this._hass), t = (k) => (T[l] || {})[k] ?? T.en[k] ?? k, sel = (options, multiple) => ({ select: { mode: multiple ? 'list' : 'dropdown', ...(multiple ? { multiple: true } : {}), options } });
      const car = CARS[this._c.model], cols = car ? car.colors : Object.keys(PAINTS), ent = (name, domain) => ({ name, selector: { entity: { domain } } });
      const box = (title, icon, names) => ({ type: 'expandable', name: '', flatten: true, title, icon, schema: names.map((k) => ent(k, OPTIONS[k])) });
      const has = (re) => Object.keys(OPTIONS).filter((k) => re.test(k)), P1 = /_(door|window|hood|tailgate|sunroof|tank_lid|charge_flap|lock)/, P2 = /_(tire|brake_fluid|oil|coolant|washer|service)/, P3 = /_bulb_/;
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { filter: DOMAINS.map((integration) => ({ integration })) } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: sel(Object.entries(CARS).map(([value, m]) => ({ value, label: `${m.make} ${m.name}` }))) },
        { name: 'car_color', selector: sel(cols.map((value) => ({ value, label: PAINTS[value][0] }))) },
        { name: 'powertrain', selector: sel(POWER.map((value) => ({ value, label: t(value) }))) },
        { type: 'grid', name: '', schema: [{ name: 'tank_volume_l', selector: { number: { min: 10, max: 150, step: 1, mode: 'box', unit_of_measurement: 'L' } } }, { name: 'range_max', selector: { number: { min: 50, max: 2000, step: 50, mode: 'box' } } }].map((x) => (x.name === 'tank_volume_l' ? { ...x, name: 'tank_capacity' } : x)) },
        { name: 'controls', selector: sel(BUTTONS.map((value) => ({ value, label: t(`btn_${value}`) })), true) },
        { name: 'confirm', selector: { boolean: {} }, default: true },
        { name: 'tiles', selector: sel(Object.keys(TILES).map((value) => ({ value, label: t(value) })), true) },
        box(t('sec_general'), 'mdi:car', has(/./).filter((k) => !P1.test(k) && !P2.test(k) && !P3.test(k))),
        box(t('sec_openings'), 'mdi:car-door', has(P1)), box(t('sec_warnings'), 'mdi:car-tire-alert', has(P2)), box(t('bulb'), 'mdi:car-light-alert', has(P3)),
        { type: 'expandable', name: '', flatten: true, title: t('sec_buttons'), icon: 'mdi:gesture-tap-button', schema: BUTTONS.slice(2).map((b) => ent(`entity_btn_${b}`, ['button', 'switch', 'script', 'input_button'])) },
        { name: 'labels', selector: { object: {} } }, { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } }, ...(window.applianceControlFields || []),
        ...window.applianceActionFields, window.applianceLanguageField(T),
        { name: 'animations', selector: { boolean: {} }, default: true },
      ];
      const REN = { model: 'car_model', tank_capacity: 'tank_volume', controls: 'vehicle_controls', confirm: 'vehicle_confirm', tiles: 'vehicle_tiles', range_max: 'vehicle_range_max', powertrain: 'vehicle_powertrain' };
      this._form.computeLabel = (s) => {
        const k = s.name.replace(/^entity_/, '');
        if (s.name.startsWith('entity_')) return partLabel({ charging: 'charging_state', driving: 'driving_state' }[k] || k, t);
        return window.applianceEditorLabel(REN[s.name] || s.name, this._hass);
      };
    }
  }
  if (!(window.__acHasReal||customElements.get.bind(customElements))(TAG + '-editor')) (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceVehicleCardEditor);

  window.applianceDefine(TAG, ApplianceVehicleCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Car seen from the side and from above: doors, windows, lights, tires, fluids, charging, battery, fuel, range (Volvo).',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/vehicle.md',
  });
})();
