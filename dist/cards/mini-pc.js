/* Carte « Mini PC » — custom:appliance-mini-pc-card (photo détourée du BMAX B9 Max)
 * Serveur domestique (Home Assistant, Proxmox, Jellyfin…) suivi par Glances ou System Monitor.
 * Animations : bouton d'alimentation qui respire, reflet qui balaie le boîtier, air chaud qui sort des
 * ouïes (vitesse selon le CPU), chaleur qui monte au-dessus du capot (rouge en surchauffe), paquets
 * réseau qui montent / descendent selon le débit, jauges CPU / RAM / disque en néon sur le côté.
 * États : off, idle, running, busy, hot, unavailable.
 */
(() => {
  const TAG = 'appliance-mini-pc-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Mini PC","off":"Off","idle":"Idle","running":"Running","busy":"Busy","hot":"Overheating","unavailable":"Unavailable","cpu":"CPU","temp":"CPU temp.","ram":"RAM","disk":"Disk","down":"Download","up":"Upload","uptime":"Uptime","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Power","energy":"Energy","overheating":"Overheating","disk_full":"Disk almost full","ram_full":"Memory saturated","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4U rack server (24 bays)","space_used":"{v} used","space_free":"{v} free","space_total":"{v} total","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetry available","online":"Online","offline":"Offline","hp_temp_limit":"Temperature above limit","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Front orientation","dell_upright":"Upright","dell_horizontal":"Horizontal","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Network reachable","apple_unreachable":"Network unreachable","apple_telemetry":"Telemetry available","apple_reachability":"Network reachability (Ping)","apple_cpu":"CPU utilisation (%)","apple_temp":"CPU temperature","apple_power":"Measured input power"},"cs":{"name":"Mini PC","off":"Vypnuto","idle":"Nečinný","running":"Běží","busy":"Vytížený","hot":"Přehřívá se","unavailable":"Nedostupné","cpu":"CPU","temp":"Tepl. CPU","ram":"RAM","disk":"Disk","down":"Stahování","up":"Odesílání","uptime":"Doba běhu","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Výkon","energy":"Energie","overheating":"Přehřívání","disk_full":"Disk téměř plný","ram_full":"Paměť je plná","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Rackový server 4U (24 pozic)","space_used":"využito {v}","space_free":"volno {v}","space_total":"celkem {v}","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetrie dostupná","online":"Online","offline":"Offline","hp_temp_limit":"Teplota nad limitem","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientace čela","dell_upright":"Svisle","dell_horizontal":"Vodorovně","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Síť dostupná","apple_unreachable":"Síť nedostupná","apple_telemetry":"Telemetrie dostupná","apple_reachability":"Dostupnost sítě (Ping)","apple_cpu":"Vytížení CPU (%)","apple_temp":"Teplota CPU","apple_power":"Měřený příkon"},"da":{"name":"Mini-PC","off":"Slukket","idle":"Inaktiv","running":"Kører","busy":"Travl","hot":"Overophedet","unavailable":"Utilgængelig","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Disk","down":"Download","up":"Upload","uptime":"Oppetid","model_minisforum_x1":"Minisforum X1 (mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Effekt","energy":"Energi","overheating":"Overophedning","disk_full":"Disken er næsten fuld","ram_full":"Hukommelsen er fuld","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4U-rackserver (24 pladser)","space_used":"{v} brugt","space_free":"{v} ledig","space_total":"{v} i alt","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetri tilgængelig","online":"Online","offline":"Offline","hp_temp_limit":"Temperatur over grænsen","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Frontretning","dell_upright":"Lodret","dell_horizontal":"Vandret","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Netværk tilgængeligt","apple_unreachable":"Netværk utilgængeligt","apple_telemetry":"Telemetri tilgængelig","apple_reachability":"Netværkstilgængelighed (Ping)","apple_cpu":"CPU-forbrug (%)","apple_temp":"CPU-temperatur","apple_power":"Målt effekt"},"de":{"name":"Mini-PC","off":"Aus","idle":"Leerlauf","running":"Läuft","busy":"Ausgelastet","hot":"Überhitzung","unavailable":"Nicht verfügbar","cpu":"CPU","temp":"CPU-Temp.","ram":"RAM","disk":"Festplatte","down":"Download","up":"Upload","uptime":"Laufzeit","model_minisforum_x1":"Minisforum X1 (Mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (Mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Leistung","energy":"Energie","overheating":"Überhitzung","disk_full":"Festplatte fast voll","ram_full":"Speicher ausgelastet","d":"T","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4-HE-Rackserver (24 Schächte)","space_used":"{v} belegt","space_free":"{v} frei","space_total":"{v} gesamt","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetrie verfügbar","online":"Online","offline":"Offline","hp_temp_limit":"Temperatur über Grenzwert","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Frontausrichtung","dell_upright":"Hochkant","dell_horizontal":"Horizontal","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Netzwerk erreichbar","apple_unreachable":"Netzwerk nicht erreichbar","apple_telemetry":"Telemetrie verfügbar","apple_reachability":"Netzwerkerreichbarkeit (Ping)","apple_cpu":"CPU-Auslastung (%)","apple_temp":"CPU-Temperatur","apple_power":"Gemessene Leistung"},"es":{"name":"Mini PC","off":"Apagado","idle":"Inactivo","running":"En marcha","busy":"Ocupado","hot":"Sobrecalentamiento","unavailable":"No disponible","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Descarga","up":"Subida","uptime":"Tiempo en marcha","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potencia","energy":"Energía","overheating":"Sobrecalentamiento","disk_full":"Disco casi lleno","ram_full":"Memoria saturada","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Servidor rack 4U (24 bahías)","space_used":"{v} usados","space_free":"{v} libres","space_total":"{v} en total","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetría disponible","online":"En línea","offline":"Sin conexión","hp_temp_limit":"Temperatura sobre el límite","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientación frontal","dell_upright":"Vertical","dell_horizontal":"Horizontal","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Red accesible","apple_unreachable":"Red inaccesible","apple_telemetry":"Telemetría disponible","apple_reachability":"Conectividad de red (Ping)","apple_cpu":"Uso de CPU (%)","apple_temp":"Temperatura CPU","apple_power":"Potencia medida"},"fr":{"name":"Mini PC","off":"Éteint","idle":"Au repos","running":"En marche","busy":"Très sollicité","hot":"Surchauffe","unavailable":"Indisponible","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disque","down":"Réception","up":"Envoi","uptime":"Allumé depuis","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Puissance","energy":"Énergie","overheating":"Surchauffe","disk_full":"Disque presque plein","ram_full":"Mémoire saturée","d":"j","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Serveur rack 4U (24 baies)","space_used":"{v} utilisés","space_free":"{v} libres","space_total":"{v} au total","byte":"o","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Télémétrie disponible","online":"En ligne","offline":"Hors ligne","hp_temp_limit":"Température au-dessus du seuil","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientation de face","dell_upright":"Verticale","dell_horizontal":"Horizontale","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Réseau accessible","apple_unreachable":"Réseau inaccessible","apple_telemetry":"Télémétrie disponible","apple_reachability":"Accessibilité réseau (Ping)","apple_cpu":"Utilisation CPU (%)","apple_temp":"Température CPU","apple_power":"Puissance mesurée"},"hu":{"name":"Mini PC","off":"Ki","idle":"Tétlen","running":"Fut","busy":"Elfoglalt","hot":"Túlmelegedés","unavailable":"Nem elérhető","cpu":"CPU","temp":"CPU hőm.","ram":"RAM","disk":"Lemez","down":"Letöltés","up":"Feltöltés","uptime":"Üzemidő","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Teljesítmény","energy":"Energia","overheating":"Túlmelegedés","disk_full":"Lemez majdnem tele","ram_full":"Memória telített","d":"n","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4U rackszerver (24 rekesz)","space_used":"{v} foglalt","space_free":"{v} szabad","space_total":"{v} összesen","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetria elérhető","online":"Online","offline":"Offline","hp_temp_limit":"Hőmérséklet a határérték felett","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Előlap tájolása","dell_upright":"Álló","dell_horizontal":"Vízszintes","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Hálózat elérhető","apple_unreachable":"Hálózat nem elérhető","apple_telemetry":"Telemetria elérhető","apple_reachability":"Hálózati elérhetőség (Ping)","apple_cpu":"CPU-kihasználtság (%)","apple_temp":"CPU-hőmérséklet","apple_power":"Mért teljesítmény"},"it":{"name":"Mini PC","off":"Spento","idle":"Inattivo","running":"In funzione","busy":"Sotto carico","hot":"Surriscaldamento","unavailable":"Non disponibile","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Download","up":"Upload","uptime":"Uptime","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potenza","energy":"Energia","overheating":"Surriscaldamento","disk_full":"Disco quasi pieno","ram_full":"Memoria satura","d":"g","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Server rack 4U (24 vani)","space_used":"{v} usati","space_free":"{v} liberi","space_total":"{v} totali","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetria disponibile","online":"Online","offline":"Offline","hp_temp_limit":"Temperatura oltre il limite","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientamento frontale","dell_upright":"Verticale","dell_horizontal":"Orizzontale","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Rete raggiungibile","apple_unreachable":"Rete non raggiungibile","apple_telemetry":"Telemetria disponibile","apple_reachability":"Raggiungibilità di rete (Ping)","apple_cpu":"Utilizzo CPU (%)","apple_temp":"Temperatura CPU","apple_power":"Potenza misurata"},"nb":{"name":"Mini-PC","off":"Av","idle":"Inaktiv","running":"Kjører","busy":"Høy belastning","hot":"Overoppheting","unavailable":"Utilgjengelig","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Disk","down":"Ned","up":"Opp","uptime":"Oppetid","model_minisforum_x1":"Minisforum X1 (mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH …)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Effekt","energy":"Energi","overheating":"Overoppheting","disk_full":"Disken er nesten full","ram_full":"Minnet er fullt","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4U-rackserver (24 plasser)","space_used":"{v} brukt","space_free":"{v} ledig","space_total":"{v} totalt","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetri tilgjengelig","online":"Tilkoblet","offline":"Frakoblet","hp_temp_limit":"Temperatur over grensen","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Frontretning","dell_upright":"Stående","dell_horizontal":"Vannrett","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Nettverk tilgjengelig","apple_unreachable":"Nettverk utilgjengelig","apple_telemetry":"Telemetri tilgjengelig","apple_reachability":"Nettverkstilgjengelighet (Ping)","apple_cpu":"CPU-bruk (%)","apple_temp":"CPU-temperatur","apple_power":"Målt effekt"},"nl":{"name":"Mini-pc","off":"Uit","idle":"Inactief","running":"Actief","busy":"Zwaar belast","hot":"Oververhit","unavailable":"Niet beschikbaar","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Schijf","down":"Download","up":"Upload","uptime":"Uptime","model_minisforum_x1":"Minisforum X1 (mini-pc)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-pc)","model_home_assistant_green":"Home Assistant Green","power":"Vermogen","energy":"Energie","overheating":"Oververhitting","disk_full":"Schijf bijna vol","ram_full":"Geheugen vol","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4U-rackserver (24 bays)","space_used":"{v} gebruikt","space_free":"{v} vrij","space_total":"{v} totaal","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetrie beschikbaar","online":"Online","offline":"Offline","hp_temp_limit":"Temperatuur boven grens","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Voororiëntatie","dell_upright":"Staand","dell_horizontal":"Horizontaal","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Netwerk bereikbaar","apple_unreachable":"Netwerk onbereikbaar","apple_telemetry":"Telemetrie beschikbaar","apple_reachability":"Netwerkbereikbaarheid (Ping)","apple_cpu":"CPU-gebruik (%)","apple_temp":"CPU-temperatuur","apple_power":"Gemeten vermogen"},"pl":{"name":"Mini PC","off":"Wył.","idle":"Bezczynny","running":"Pracuje","busy":"Zajęty","hot":"Przegrzanie","unavailable":"Niedostępny","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Dysk","down":"Pobieranie","up":"Wysyłanie","uptime":"Czas działania","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Moc","energy":"Energia","overheating":"Przegrzanie","disk_full":"Dysk prawie pełny","ram_full":"Pamięć przepełniona","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Serwer rack 4U (24 zatoki)","space_used":"zajęte {v}","space_free":"wolne {v}","space_total":"łącznie {v}","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetria dostępna","online":"Online","offline":"Offline","hp_temp_limit":"Temperatura powyżej limitu","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientacja frontu","dell_upright":"Pionowa","dell_horizontal":"Pozioma","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Sieć osiągalna","apple_unreachable":"Sieć nieosiągalna","apple_telemetry":"Telemetria dostępna","apple_reachability":"Dostępność sieci (Ping)","apple_cpu":"Użycie CPU (%)","apple_temp":"Temperatura CPU","apple_power":"Zmierzona moc"},"pt-BR":{"name":"Mini PC","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Atividade elevada","hot":"Superaquecimento","unavailable":"Indisponível","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Download","up":"Upload","uptime":"Tempo de atividade","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potência","energy":"Energia","overheating":"Superaquecimento","disk_full":"Disco quase cheio","ram_full":"Memória saturada","d":"d","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Servidor rack 4U (24 baias)","space_used":"{v} usados","space_free":"{v} livres","space_total":"{v} no total","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetria disponível","online":"Online","offline":"Offline","hp_temp_limit":"Temperatura acima do limite","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientação frontal","dell_upright":"Vertical","dell_horizontal":"Horizontal","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Rede acessível","apple_unreachable":"Rede inacessível","apple_telemetry":"Telemetria disponível","apple_reachability":"Acessibilidade de rede (Ping)","apple_cpu":"Uso da CPU (%)","apple_temp":"Temperatura da CPU","apple_power":"Potência medida"},"pt-PT":{"name":"Mini PC","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Atividade elevada","hot":"Sobreaquecimento","unavailable":"Indisponível","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Receção","up":"Envio","uptime":"Tempo de atividade","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potência","energy":"Energia","overheating":"Sobreaquecimento","disk_full":"Disco quase cheio","ram_full":"Memória saturada","d":"d","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Servidor rack 4U (24 baías)","space_used":"{v} usados","space_free":"{v} livres","space_total":"{v} no total","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetria disponível","online":"Online","offline":"Offline","hp_temp_limit":"Temperatura acima do limite","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientação frontal","dell_upright":"Vertical","dell_horizontal":"Horizontal","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Rede acessível","apple_unreachable":"Rede inacessível","apple_telemetry":"Telemetria disponível","apple_reachability":"Acessibilidade da rede (Ping)","apple_cpu":"Utilização da CPU (%)","apple_temp":"Temperatura da CPU","apple_power":"Potência medida"},"ro":{"name":"Mini PC","off":"Oprit","idle":"Inactiv","running":"Pornit","busy":"Solicitat","hot":"Supraîncălzire","unavailable":"Indisponibil","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disc","down":"Descărcare","up":"Încărcare","uptime":"Timp pornit","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Putere","energy":"Energie","overheating":"Supraîncălzire","disk_full":"Disc aproape plin","ram_full":"Memorie saturată","d":"z","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Server rack 4U (24 de locașuri)","space_used":"{v} utilizați","space_free":"{v} liberi","space_total":"{v} în total","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetrie disponibilă","online":"Online","offline":"Offline","hp_temp_limit":"Temperatură peste limită","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orientare frontală","dell_upright":"Verticală","dell_horizontal":"Orizontală","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Rețea accesibilă","apple_unreachable":"Rețea inaccesibilă","apple_telemetry":"Telemetrie disponibilă","apple_reachability":"Accesibilitate rețea (Ping)","apple_cpu":"Utilizare CPU (%)","apple_temp":"Temperatura CPU","apple_power":"Putere măsurată"},"ru":{"name":"Мини-ПК","off":"Выключен","idle":"Простой","running":"Работает","busy":"Нагружен","hot":"Перегрев","unavailable":"Недоступно","cpu":"ЦП","temp":"Темп. ЦП","ram":"ОЗУ","disk":"Диск","down":"Загрузка","up":"Отдача","uptime":"Аптайм","model_minisforum_x1":"Minisforum X1 (мини-ПК)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (мини-ПК)","model_home_assistant_green":"Home Assistant Green","power":"Мощность","energy":"Энергия","overheating":"Перегрев","disk_full":"Диск почти заполнен","ram_full":"Память переполнена","d":"д","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Стоечный сервер 4U (24 отсека)","space_used":"занято {v}","space_free":"свободно {v}","space_total":"всего {v}","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Телеметрия доступна","online":"В сети","offline":"Не в сети","hp_temp_limit":"Температура выше порога","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Ориентация передней панели","dell_upright":"Вертикально","dell_horizontal":"Горизонтально","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Сеть доступна","apple_unreachable":"Сеть недоступна","apple_telemetry":"Телеметрия доступна","apple_reachability":"Доступность сети (Ping)","apple_cpu":"Загрузка CPU (%)","apple_temp":"Температура CPU","apple_power":"Измеренная мощность"},"sr":{"name":"Мини PC","off":"Искључено","idle":"Мировање","running":"У раду","busy":"Заузето","hot":"Прегревање","unavailable":"Недоступно","cpu":"CPU","temp":"Темп. CPU-а","ram":"RAM","disk":"Диск","down":"Преузимање","up":"Отпремање","uptime":"Време непрекидног рада","model_minisforum_x1":"Minisforum X1 (мини PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (мини PC)","model_home_assistant_green":"Home Assistant Green","power":"Снага","energy":"Енергија","overheating":"Прегревање","disk_full":"Диск скоро пун","ram_full":"Меморија попуњена","d":"д","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Рек сервер 4U (24 лежишта)","space_used":"заузето {v}","space_free":"слободно {v}","space_total":"укупно {v}","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Телеметрија доступна","online":"На мрежи","offline":"Ван мреже","hp_temp_limit":"Температура изнад границе","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Оријентација предње стране","dell_upright":"Усправно","dell_horizontal":"Хоризонтално","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Мрежа доступна","apple_unreachable":"Мрежа недоступна","apple_telemetry":"Телеметрија доступна","apple_reachability":"Доступност мреже (Ping)","apple_cpu":"Употреба CPU (%)","apple_temp":"Температура CPU","apple_power":"Измерена снага"},"sr-Latn":{"name":"Mini PC","off":"Isključeno","idle":"Mirovanje","running":"U radu","busy":"Zauzeto","hot":"Pregrevanje","unavailable":"Nedostupno","cpu":"CPU","temp":"Temp. CPU-a","ram":"RAM","disk":"Disk","down":"Preuzimanje","up":"Otpremanje","uptime":"Vreme neprekidnog rada","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Snaga","energy":"Energija","overheating":"Pregrevanje","disk_full":"Disk skoro pun","ram_full":"Memorija popunjena","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Rek server 4U (24 ležišta)","space_used":"zauzeto {v}","space_free":"slobodno {v}","space_total":"ukupno {v}","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetrija dostupna","online":"Na mreži","offline":"Van mreže","hp_temp_limit":"Temperatura iznad granice","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Orijentacija prednje strane","dell_upright":"Uspravno","dell_horizontal":"Horizontalno","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Mreža dostupna","apple_unreachable":"Mreža nedostupna","apple_telemetry":"Telemetrija dostupna","apple_reachability":"Dostupnost mreže (Ping)","apple_cpu":"Upotreba CPU (%)","apple_temp":"Temperatura CPU","apple_power":"Izmerena snaga"},"sv":{"name":"Mini-PC","off":"Av","idle":"Inaktiv","running":"Körs","busy":"Upptagen","hot":"Överhettning","unavailable":"Otillgänglig","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Disk","down":"Nedladdning","up":"Uppladdning","uptime":"Drifttid","model_minisforum_x1":"Minisforum X1 (mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Effekt","energy":"Energi","overheating":"Överhettning","disk_full":"Disken nästan full","ram_full":"Minnet fullt","d":"d","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4U-rackserver (24 platser)","space_used":"{v} använt","space_free":"{v} ledigt","space_total":"{v} totalt","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetri tillgänglig","online":"Online","offline":"Offline","hp_temp_limit":"Temperatur över gränsen","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Frontorientering","dell_upright":"Stående","dell_horizontal":"Horisontell","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Nätverk tillgängligt","apple_unreachable":"Nätverk otillgängligt","apple_telemetry":"Telemetri tillgänglig","apple_reachability":"Nätverkstillgänglighet (Ping)","apple_cpu":"CPU-användning (%)","apple_temp":"CPU-temperatur","apple_power":"Uppmätt effekt"},"tr":{"name":"Mini PC","off":"Kapalı","idle":"Boşta","running":"Çalışıyor","busy":"Meşgul","hot":"Aşırı ısınıyor","unavailable":"Kullanılamıyor","cpu":"CPU","temp":"CPU sıc.","ram":"RAM","disk":"Disk","down":"İndirme","up":"Yükleme","uptime":"Çalışma süresi","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Güç","energy":"Enerji","overheating":"Aşırı ısınıyor","disk_full":"Disk neredeyse dolu","ram_full":"Bellek dolu","d":"g","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"4U raf sunucusu (24 yuva)","space_used":"{v} kullanılan","space_free":"{v} boş","space_total":"{v} toplam","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Telemetri mevcut","online":"Çevrimiçi","offline":"Çevrimdışı","hp_temp_limit":"Sıcaklık sınırı aşıldı","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Ön görünüm yönü","dell_upright":"Dikey","dell_horizontal":"Yatay","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Ağa erişilebilir","apple_unreachable":"Ağa erişilemiyor","apple_telemetry":"Telemetri mevcut","apple_reachability":"Ağ erişilebilirliği (Ping)","apple_cpu":"CPU kullanımı (%)","apple_temp":"CPU sıcaklığı","apple_power":"Ölçülen güç"},"uk":{"name":"Міні-ПК","off":"Вимк.","idle":"Очікування","running":"Працює","busy":"Зайнятий","hot":"Перегрів","unavailable":"Недоступно","cpu":"ЦП","temp":"Темп. ЦП","ram":"ОЗП","disk":"Диск","down":"Завантаження","up":"Вивантаження","uptime":"Час роботи","model_minisforum_x1":"Minisforum X1 (міні-ПК)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (міні-ПК)","model_home_assistant_green":"Home Assistant Green","power":"Потужність","energy":"Енергія","overheating":"Перегрів","disk_full":"Диск майже повний","ram_full":"Пам'ять переповнена","d":"д","model_pi4":"Raspberry Pi 4","model_pi5":"Raspberry Pi 5","model_pi3":"Raspberry Pi 3 Model B","model_pi3_plus":"Raspberry Pi 3 Model B+","model_pi_zero_2w":"Raspberry Pi Zero 2 W","model_rack_4u":"Стійковий сервер 4U (24 відсіки)","space_used":"зайнято {v}","space_free":"вільно {v}","space_total":"усього {v}","byte":"B","model_hp_elitedesk_800_g3":"HP EliteDesk 800 G3 Desktop Mini","model_hp_elitedesk_800_g4":"HP EliteDesk 800 G4 Desktop Mini","model_hp_elitedesk_800_g5":"HP EliteDesk 800 G5 Desktop Mini","model_hp_elitedesk_800_g6":"HP EliteDesk 800 G6 Desktop Mini","model_hp_elitedesk_800_g8":"HP EliteDesk 800 G8 Desktop Mini","model_hp_prodesk_400_g3":"HP ProDesk 400 G3 Desktop Mini","model_hp_prodesk_400_g4":"HP ProDesk 400 G4 Desktop Mini","model_hp_prodesk_400_g5":"HP ProDesk 400 G5 Desktop Mini","model_hp_prodesk_600_g4":"HP ProDesk 600 G4 Desktop Mini","model_hp_prodesk_600_g5":"HP ProDesk 600 G5 Desktop Mini","model_hp_prodesk_600_g6":"HP ProDesk 600 G6 Desktop Mini","monitoring":"Телеметрія доступна","online":"У мережі","offline":"Не в мережі","hp_temp_limit":"Температура вище порога","model_dell_optiplex_3050_micro":"Dell OptiPlex 3050 Micro","model_dell_optiplex_3060_micro":"Dell OptiPlex 3060 Micro","model_dell_optiplex_3070_micro":"Dell OptiPlex 3070 Micro","model_dell_optiplex_3080_micro":"Dell OptiPlex 3080 Micro","model_dell_optiplex_3090_micro":"Dell OptiPlex 3090 Micro","model_dell_optiplex_7000_micro":"Dell OptiPlex 7000 Micro","dell_orientation":"Орієнтація передньої панелі","dell_upright":"Вертикальна","dell_horizontal":"Горизонтальна","model_lenovo_m710q":"Lenovo ThinkCentre M710q Tiny","model_lenovo_m720q":"Lenovo ThinkCentre M720q Tiny","model_lenovo_m75q_gen1":"Lenovo ThinkCentre M75q Gen 1 Tiny","model_lenovo_m75q_gen2":"Lenovo ThinkCentre M75q Gen 2 Tiny","model_lenovo_m75q_gen5":"Lenovo ThinkCentre M75q Gen 5 Tiny","model_lenovo_m90q_gen1":"Lenovo ThinkCentre M90q Gen 1 Tiny","model_lenovo_m90q_gen2":"Lenovo ThinkCentre M90q Gen 2 Tiny","model_lenovo_m90q_gen3":"Lenovo ThinkCentre M90q Gen 3 Tiny","model_lenovo_m90q_gen4":"Lenovo ThinkCentre M90q Gen 4 Tiny","model_lenovo_m90q_gen5":"Lenovo ThinkCentre M90q Gen 5 Tiny","model_apple_mini_intel_2018":"Mac mini Intel (2018) · Space Grey","model_apple_mini_m1_2020":"Mac mini M1 (2020) · Silver","model_apple_mini_m2_2023":"Mac mini M2 (2023) · Silver","model_apple_mini_m2_pro_2023":"Mac mini M2 Pro (2023) · Silver","model_apple_mini_m4_2024":"Mac mini M4 (2024) · Silver","model_apple_mini_m4_pro_2024":"Mac mini M4 Pro (2024) · Silver","model_apple_mini_m6_2026":"Mac mini M6 (2026) · Silver","model_apple_mini_m5_pro_2026":"Mac mini M5 Pro (2026) · Silver","model_apple_studio_m1_max_2022":"Mac Studio M1 Max (2022) · Silver","model_apple_studio_m1_ultra_2022":"Mac Studio M1 Ultra (2022) · Silver","model_apple_studio_m2_max_2023":"Mac Studio M2 Max (2023) · Silver","model_apple_studio_m2_ultra_2023":"Mac Studio M2 Ultra (2023) · Silver","model_apple_studio_m4_max_2025":"Mac Studio M4 Max (2025) · Silver","model_apple_studio_m3_ultra_2025":"Mac Studio M3 Ultra (2025) · Silver","model_apple_studio_m5_max_2026":"Mac Studio M5 Max (2026) · Silver","model_apple_studio_m5_ultra_2026":"Mac Studio M5 Ultra (2026) · Silver","apple_reachable":"Мережа доступна","apple_unreachable":"Мережа недоступна","apple_telemetry":"Телеметрія доступна","apple_reachability":"Доступність мережі (Ping)","apple_cpu":"Завантаження CPU (%)","apple_temp":"Температура CPU","apple_power":"Виміряна потужність"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const IMG = window.__acImg("mini-pc",0);

  // Photo détourée du Minisforum X1 (fond transparent, 440 × 317)
  const IMG_X1 = window.__acImg("mini-pc",1);

  // Photo du Mac mini (aluminium, vue de face, fond transparent, 440 × 148)
  const IMG_MACMINI = window.__acImg("mini-pc",2);

  // Modèles : photo + géométrie dans la scène 300 × 180 (photo x, y, largeur, hauteur ; halo, ombre, câble, chaleur, air des ouïes,
  // bouton d'alimentation [cx, cy, r] ou null, voyant [cx, cy])
  const MODELS = {
    apple_mini_intel_2018: { apple: 'old', finish: 'grey', identifier: 'Macmini8,1' },
    apple_mini_m1_2020: { apple: 'old', finish: 'silver', identifier: 'Macmini9,1' },
    apple_mini_m2_2023: { apple: 'old', finish: 'silver', identifier: 'Mac14,3' },
    apple_mini_m2_pro_2023: { apple: 'old', finish: 'silver', identifier: 'Mac14,12' },
    apple_mini_m4_2024: { apple: 'compact', finish: 'silver', identifier: 'Mac16,10' },
    apple_mini_m4_pro_2024: { apple: 'compact', finish: 'silver', identifier: 'Mac16,11' },
    apple_mini_m6_2026: { apple: 'compact', finish: 'silver', identifier: 'Mac18,5' },
    apple_mini_m5_pro_2026: { apple: 'compact', finish: 'silver', identifier: 'Mac17,16' },
    apple_studio_m1_max_2022: { apple: 'studio', finish: 'silver', identifier: 'Mac13,1' },
    apple_studio_m1_ultra_2022: { apple: 'studio', finish: 'silver', identifier: 'Mac13,2' },
    apple_studio_m2_max_2023: { apple: 'studio', finish: 'silver', identifier: 'Mac14,13' },
    apple_studio_m2_ultra_2023: { apple: 'studio', finish: 'silver', identifier: 'Mac14,14' },
    apple_studio_m4_max_2025: { apple: 'studio', finish: 'silver', identifier: 'Mac16,9' },
    apple_studio_m3_ultra_2025: { apple: 'studio', finish: 'silver', identifier: 'Mac15,14' },
    apple_studio_m5_max_2026: { apple: 'studio', finish: 'silver', identifier: 'Mac17,14' },
    apple_studio_m5_ultra_2026: { apple: 'studio', finish: 'silver', identifier: 'Mac17,15' },

    bmax_b9: { img: IMG, x: 30, y: 26, w: 220, h: 145.4, aura: [140, 100, 125, 70], shadow: [142, 170, 112, 7],
      cable: 'M232 52 C 244 40 236 18 222 14', cableRev: 'M222 14 C 236 18 244 40 232 52',
      heat: ['M110 40 q-4 -6 0 -12 t0 -12', 'M140 34 q-4 -6 0 -12 t0 -12', 'M170 32 q-4 -6 0 -12 t0 -12'],
      air: ['M34 108 C 24 106 14 110 4 106', 'M36 120 C 26 118 16 122 6 118', 'M38 132 C 28 130 18 134 8 130', 'M40 144 C 30 142 20 146 10 142'],
      pwr: [223.1, 127.4, 8.4], led: [209, 120.1] },
    // minisforum_x1 : photo détourée (vue de face, bouton bleu en bas à gauche, voyant à sa gauche)
    minisforum_x1: { img: IMG_X1, x: 40, y: 14, w: 220, h: 158.5, aura: [150, 96, 130, 66], shadow: [152, 168, 112, 7],
      cable: 'M250 60 C 266 48 262 26 248 20', cableRev: 'M248 20 C 262 26 266 48 250 60',
      heat: ['M110 28 q-4 -5 0 -10 t0 -10', 'M140 24 q-4 -5 0 -10 t0 -10', 'M170 24 q-4 -5 0 -10 t0 -10'],
      air: ['M38 108 C 28 106 18 110 8 106', 'M40 120 C 30 118 20 122 10 118', 'M42 132 C 32 130 22 134 12 130', 'M44 144 C 34 142 24 146 14 142'],
      pwr: [173, 136, 6], led: [163, 142] },
    // mac_mini : photo de face (pas de bouton visible : seul le voyant, à droite de la façade)
    mac_mini: { img: IMG_MACMINI, x: 40, y: 62, w: 220, h: 74, aura: [150, 98, 130, 52], shadow: [150, 140, 112, 6],
      cable: 'M248 70 C 264 60 260 40 246 34', cableRev: 'M246 34 C 260 40 264 60 248 70',
      heat: ['M110 58 q-4 -6 0 -12 t0 -12', 'M150 56 q-4 -6 0 -12 t0 -12', 'M190 58 q-4 -6 0 -12 t0 -12'],
      air: ['M44 96 C 34 94 24 98 14 94', 'M44 108 C 34 106 24 110 14 106', 'M44 120 C 34 118 24 122 14 118'],
      pwr: null, led: [224, 106] },
    // lenovo_m720s : photo détourée du ThinkCentre M720s SFF (tour fine, vue de trois quarts), bouton rond en haut de la façade, voyant juste dessous
    lenovo_m720s: { img: window.__acImg("mini-pc",3), x: 100, y: 14, w: 80.7, h: 152, aura: [140, 90, 70, 85], shadow: [140, 168, 50, 6],
      cable: 'M178 44 C 204 44 214 34 214 20', cableRev: 'M214 20 C 214 34 204 44 178 44',
      heat: ['M122 14 q-3 -4 0 -7 t0 -7', 'M140 14 q-3 -4 0 -7 t0 -7', 'M158 14 q-3 -4 0 -7 t0 -7'],
      air: ['M98 110 C 88 108 78 112 68 108', 'M98 122 C 88 120 78 124 68 120', 'M98 134 C 88 132 78 136 68 132', 'M98 146 C 88 144 78 148 68 144'],
      pwr: [127.6, 24.6, 3.2], led: [126.5, 30.1] },
    // hp_prodesk_600_g3 : photo détourée (vue de face) du HP ProDesk 600 G3 Desktop Mini, bouton d'alimentation à droite, voyant disque à sa gauche
    hp_prodesk_600_g3: { img: window.__acImg("mini-pc",4), x: 36, y: 66.5, w: 200, h: 47.1, aura: [136, 90, 118, 42], shadow: [136, 117, 100, 6],
      cable: 'M230 68 C 244 58 240 38 226 32', cableRev: 'M226 32 C 240 38 244 58 230 68',
      heat: ['M100 58 q-4 -6 0 -12 t0 -12', 'M136 56 q-4 -6 0 -12 t0 -12', 'M172 58 q-4 -6 0 -12 t0 -12'],
      air: ['M40 78 C 30 76 20 80 10 76', 'M40 88 C 30 86 20 90 10 86', 'M40 98 C 30 96 20 100 10 96', 'M40 108 C 30 106 20 110 10 106'],
      pwr: [223.5, 103.2, 3], led: [202.1, 103.2] },
    // lenovo_m920q : photo détourée du ThinkCentre M920q Tiny (1 litre, vue de face debout), gros bouton rond en haut, voyant dessous
    // intel_nuc : photo détourée de l'Intel NUC 7 (boîtier carré vu de trois quarts), bouton marche carré à droite de la façade (voyant intégré)
    intel_nuc: { img: window.__acImg("mini-pc",5), x: 30, y: 58, w: 190, h: 90.2, aura: [125, 103, 108, 52], shadow: [125, 149, 98, 6],
      cable: 'M214 70 C 230 60 226 40 212 34', cableRev: 'M212 34 C 226 40 230 60 214 70',
      heat: ['M90 52 q-4 -6 0 -12 t0 -12', 'M125 50 q-4 -6 0 -12 t0 -12', 'M160 52 q-4 -6 0 -12 t0 -12'],
      air: ['M34 90 C 24 88 14 92 4 88', 'M34 102 C 24 100 14 104 4 100', 'M34 114 C 24 112 14 116 4 112', 'M34 126 C 24 124 14 128 4 124'],
      pwr: [196.5, 97.6, 4.3], led: [196.5, 97.6] },
    lenovo_m920q: { img: window.__acImg("mini-pc",6), x: 135, y: 15, w: 30.3, h: 150, aura: [150, 90, 50, 80], shadow: [150, 168, 30, 5],
      cable: 'M166 50 C 196 50 214 40 214 20', cableRev: 'M214 20 C 214 40 196 50 166 50',
      heat: ['M142 16 q-3 -4 0 -7 t0 -7', 'M150 16 q-3 -4 0 -7 t0 -7', 'M158 16 q-3 -4 0 -7 t0 -7'],
      air: ['M133 100 C 123 98 113 102 103 98', 'M133 112 C 123 110 113 114 103 110', 'M133 124 C 123 122 113 126 103 122', 'M133 136 C 123 134 113 138 103 134'],
      pwr: [146.1, 27.5, 4.7], led: [146.1, 37.2] },
    // lenovo_m715q : photo détourée du ThinkCentre M715q Tiny (vue de trois quarts, debout), gros bouton rond en haut de la façade, voyant dessous
    lenovo_m715q: { img: window.__acImg("mini-pc",7), x: 120, y: 15, w: 60.2, h: 150, aura: [150, 90, 55, 80], shadow: [150, 168, 32, 5],
      cable: 'M178 50 C 200 50 214 40 214 20', cableRev: 'M214 20 C 214 40 200 50 178 50',
      heat: ['M130 12 q-3 -4 0 -7 t0 -7', 'M142 12 q-3 -4 0 -7 t0 -7', 'M154 12 q-3 -4 0 -7 t0 -7'],
      air: ['M122 108 C 112 106 102 110 92 106', 'M122 120 C 112 118 102 122 92 118', 'M122 132 C 112 130 102 134 92 130', 'M122 144 C 112 142 102 146 92 142'],
      pwr: [129.8, 28.8, 4.8], led: [129.8, 37.8] },
    // dell_optiplex_7060_micro (#995) : photo détourée (1 litre, vue de trois quarts, debout), bouton rond en haut à voyant blanc (pwrColor), voyant disque dessous
    dell_optiplex_7060_micro: { img: window.__acImg("mini-pc",8), x: 110, y: 15, w: 63.1, h: 158, aura: [142, 96, 96, 76], shadow: [142, 171, 52, 6],
      cable: 'M173 50 C 198 50 214 40 214 20', cableRev: 'M214 20 C 214 40 198 50 173 50',
      heat: ['M130 18 q-3 -4 0 -7 t0 -7', 'M145 14 q-3 -4 0 -7 t0 -7', 'M160 14 q-3 -4 0 -7 t0 -7'],
      air: ['M108 104 C 98 102 88 106 78 102', 'M108 116 C 98 114 88 118 78 114', 'M108 128 C 98 126 88 130 78 126', 'M108 140 C 98 138 88 142 78 138'],
      pwr: [153.1, 22.7, 5.3], pwrColor: '#fff', led: [152.5, 38.5] },
    // home_assistant_green : photo détourée (capot transparent sur radiateur à ailettes), pas de bouton : voyant à l'angle avant
    home_assistant_green: { img: window.__acImg("mini-pc",9), x: 24, y: 40, w: 200, h: 113, aura: [124, 100, 118, 62], shadow: [124, 154, 100, 6],
      cable: 'M220 72 C 240 58 238 26 222 16', cableRev: 'M222 16 C 238 26 240 58 220 72',
      heat: ['M100 38 q-4 -6 0 -12 t0 -12', 'M126 34 q-4 -6 0 -12 t0 -12', 'M152 40 q-4 -6 0 -12 t0 -12'],
      air: ['M36 113 C 26 112 16 116 6 112', 'M54 122 C 44 121 34 125 24 121', 'M72 131 C 62 130 52 134 42 130', 'M91 140 C 81 139 71 143 61 139'],
      pwr: null, led: [120.4, 128.5] },
    // rack_4u : serveur rack 4U à 24 baies (photo détourée de cocolabombe0, #1087), voyants des disques (bays) redessinés pour clignoter, voyant vert (green)
    rack_4u: { img: {"img": window.__acImg("mini-pc",10)}.img, x: 14, y: 56, w: 222, h: 105.4, aura: [125, 108, 128, 66], shadow: [125, 161, 104, 6],
      cable: 'M166 59 C 194 56 214 42 214 20', cableRev: 'M214 20 C 214 42 194 56 166 59',
      heat: ['M104 56 q-4 -6 0 -12 t0 -12', 'M126 54 q-4 -6 0 -12 t0 -12', 'M148 56 q-4 -6 0 -12 t0 -12'],
      air: ['M78 62 C 68 60 58 64 48 60', 'M66 71 C 56 69 46 73 36 69', 'M54 80 C 44 78 34 82 24 78', 'M42 89 C 32 87 22 91 12 87'],
      pwr: [26.1, 134.8, 2.2], green: [20.9, 122.5],
      bays: [[79.4, 108.5], [126.3, 108.3], [172.2, 108.1], [217.8, 108.2], [81.2, 119.7], [126.5, 119.3], [170.4, 119.2], [214.6, 118.7], [82.6, 129.7], [126.3, 129.2], [87, 156.2], [126.4, 155.7], [165.2, 155.3]] },
    // Raspberry Pi (#1112): the drawings of the Raspberry Pi card (PI below), with their own lights; only the network cable is given here (none on the Zero 2 W: radio waves)
    pi4: { pi: 'pi4', cable: 'M228 71 C 246 71 248 18 222 13', cableRev: 'M222 13 C 248 18 246 71 228 71' },
    pi5: { pi: 'pi5', cable: 'M226 144 C 252 144 250 20 222 13', cableRev: 'M222 13 C 250 20 252 144 226 144' },
    pi3: { pi: 'pi3', cable: 'M226 144 C 252 144 250 20 222 13', cableRev: 'M222 13 C 250 20 252 144 226 144' },
    pi3_plus: { pi: 'pi3_plus', cable: 'M226 144 C 252 144 250 20 222 13', cableRev: 'M222 13 C 250 20 252 144 226 144' },
    pi_zero_2w: { pi: 'pi_zero_2w' },
  };
  // Raspberry Pi boards: drawing and style shared with src/cards/raspberry-pi.js, put in by build.js
  const PI = (() => {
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
  // 20 broches du connecteur GPIO (2 rangées de 20) : repères de la carte 300 × 190
  const PINS = Array.from({ length: 20 }, (_, i) => `<rect x="${72 + i * 8}" y="30" width="4" height="4" rx=".6"/><rect x="${72 + i * 8}" y="36" width="4" height="4" rx=".6"/>`).join('');

  // logo Home Assistant stylisé (maison et réseau de nœuds), centré sur (x, y), taille s (≈ demi-largeur)
  const HALOGO = (x, y, s, extra = '') => `<g class="halogo" transform="translate(${x} ${y}) scale(${(s / 10).toFixed(3)})" ${extra}>
    <path d="M-10 9V-1L0 -10L10 -1V9Z"/><path d="M0 9V-2M0 3L-4.5 -1M0 0.5L4.5 -3.5"/>
    <circle cx="0" cy="-2" r="1.9"/><circle cx="-4.5" cy="-1" r="1.6"/><circle cx="4.5" cy="-3.5" r="1.6"/></g>`;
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
    // the scene inside the <svg>, without the cable of the other card
    const scene = (s) => s.replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g, '').replace(/<path class="(?:cable|pk [du])"[^>]*\/>/g, '');
    return { css: CSS_BOARD + CSS_SMALL, pi4: () => scene(SVG('', false)) + '<ellipse class="glow" cx="136" cy="92" rx="46" ry="46" fill="url(#rp-glow)" pointer-events="none"/>', pi5: () => scene(SVG_PI5('', false, false)), pi3: () => scene(SVG_PI3('', false, false)), pi3_plus: () => scene(SVG_PI3('', false, true)), pi_zero_2w: () => scene(SVG_ZERO2('', false)) };
  })();
  // liste de capteurs : 'sensor.x', ['sensor.x', …] ou [{ entity, name, max }]
  const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => (typeof x === 'string' ? { entity: x } : x)).filter((x) => x && typeof x.entity === 'string' && x.entity);
  // volumes de stockage : comme asList, avec l'espace facultatif (used, available, total) ; sans capteur en %, le premier capteur d'espace sert de repère
  const asVols = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => (typeof x === 'string' ? { entity: x } : x)).filter((x) => x && typeof x === 'object')
    .map((x) => ({ ...x, pct: x.entity, entity: x.entity || x.used || x.available || x.total, space: !!(x.used || x.available || x.total) })).filter((x) => typeof x.entity === 'string');
  // Independently verified HP Desktop Mini fronts, not a new HP-specific integration.
  // G3/4/5 share the OEM diagonal-grille and silver-bezel design; G6/8 use horizontal black ribs.
  const HP_NATIVE=Object.freeze({
    hp_elitedesk_800_g3:['EliteDesk 800 G3','classic','ELITEDESK',true,2],
    hp_elitedesk_800_g4:['EliteDesk 800 G4','classic','ELITEDESK',true,2],
    hp_elitedesk_800_g5:['EliteDesk 800 G5','classic','ELITEDESK',true,2],
    hp_elitedesk_800_g6:['EliteDesk 800 G6','modern','ELITEDESK',true,1],
    hp_elitedesk_800_g8:['EliteDesk 800 G8','modern','ELITEDESK',true,1],
    hp_prodesk_400_g3:['ProDesk 400 G3','classic','PRODESK',false,2],
    hp_prodesk_400_g4:['ProDesk 400 G4','classic','PRODESK',false,2],
    hp_prodesk_400_g5:['ProDesk 400 G5','classic','PRODESK',false,2],
    hp_prodesk_600_g4:['ProDesk 600 G4','classic','PRODESK',true,2],
    hp_prodesk_600_g5:['ProDesk 600 G5','classic','PRODESK',true,2],
    hp_prodesk_600_g6:['ProDesk 600 G6','modern','PRODESK',true,1],
  });
  Object.entries(HP_NATIVE).forEach(([key,hp])=>MODELS[key]={hp,key});
  // Dell OEM front references, exact Micro editions: three diamond, three diagonal port variants.
  const DELL_NATIVE=Object.freeze({
    dell_optiplex_3050_micro:['3050','diamond','a','a'],
    dell_optiplex_3060_micro:['3060','diamond','a','a'],
    dell_optiplex_3070_micro:['3070','diamond','a','a'],
    dell_optiplex_3080_micro:['3080','diagonal','a','a'],
    dell_optiplex_3090_micro:['3090','diagonal','blank','a'],
    dell_optiplex_7000_micro:['7000','diagonal','a','c'],
  });
  Object.entries(DELL_NATIVE).forEach(([key,dell])=>MODELS[key]={dell,key});
  // OEM Lenovo Tiny front layouts. Share strict read-only host telemetry, not physical indicators.
  const LENOVO_NATIVE=Object.freeze({
    lenovo_m710q: ['M710q','legacy_a',2,0,2],
    lenovo_m720q: ['M720q','legacy_end',1,1,2],
    lenovo_m75q_gen1: ['M75q Gen 1','legacy_c',1,1,2],
    lenovo_m75q_gen2: ['M75q Gen 2','rib_single',1,1,1],
    lenovo_m75q_gen5: ['M75q Gen 5','rib_double',2,1,1],
    lenovo_m90q_gen1: ['M90q Gen 1','rib_single',1,1,1],
    lenovo_m90q_gen2: ['M90q Gen 2','rib_single',1,1,1],
    lenovo_m90q_gen3: ['M90q Gen 3','rib_double',2,1,1],
    lenovo_m90q_gen4: ['M90q Gen 4','rib_double',2,1,1],
    lenovo_m90q_gen5: ['M90q Gen 5','rib_double',2,1,1],
  });
  Object.entries(LENOVO_NATIVE).forEach(([key,lenovo])=>MODELS[key]={hp:lenovo,lenovo,key});
  const nativeHost=cfg=>Object.hasOwn(HP_NATIVE,cfg?.model)||Object.hasOwn(DELL_NATIVE,cfg?.model)||Object.hasOwn(LENOVO_NATIVE,cfg?.model);
  const dellOrientation=cfg=>['upright','horizontal'].includes(cfg?.front_orientation)?cfg.front_orientation:cfg?.compact?'horizontal':'upright';
  const hpAvailable=(cfg,hass)=>!cfg.entity||['on','online','connected','home','running','up','true'].includes(String(hass.states?.[cfg.entity]?.state??'').trim().toLowerCase());
  const hpNumber=(state,units,min=-Infinity,max=Infinity)=>{
    const raw=String(state?.state??'').trim(),u=String(state?.attributes?.unit_of_measurement??'').trim();
    if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw)||units&&!units.includes(u))return NaN;
    const n=Number(raw);return Number.isFinite(n)&&n>=min&&n<=max?n:NaN;
  };
  const hpRate=(value,unit)=>{
    const m=String(unit||'').replace(/\s/g,'').match(/^([kKMGT]?)(i?)(B|b|bit|byte|bps|Bps)(\/s|ps)?$/);
    if(!m||!Number.isFinite(value)||value<0||(!m[4]&&!/ps$/.test(m[3])))return NaN;
    const exponent=m[1]?'kMGT'.indexOf(m[1].replace('K','k'))+1:0,base=m[2]?1024:1000;
    return value*base**exponent*(/^(B|byte|Bps)$/.test(m[3])?8:1)/1e6;
  };
  const modelOf = (c) => MODELS[c && c.model] || MODELS.bmax_b9;

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --mp-ok:var(--appliance-ok-color,#43a047);--mp-warn:#ffa31a;--mp-alert:var(--appliance-alert-color,#db4437);--mp-blue:#2f9bff;
  --cpu:0;--ram:0;--dsk:0;--spd:2s;--net-d:0;--net-u:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.idle .badge,.running .badge{background:color-mix(in srgb,var(--mp-ok) 22%,transparent);color:var(--mp-ok)}
.busy .badge{background:color-mix(in srgb,var(--mp-warn) 22%,transparent);color:var(--mp-warn)}
.hot .badge{background:color-mix(in srgb,var(--mp-alert) 22%,transparent);color:var(--mp-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--mp-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--mp-alert)}

/* ---- illustration ---- */
.photo{transition:filter .6s}
.off .photo,.unavailable .photo{filter:grayscale(.5) brightness(.62)}
/* halo derrière le boîtier : bleu en marche, rouge qui pulse en surchauffe */
.aura{opacity:0;transition:opacity .8s}
.idle .aura,.running .aura,.busy .aura{opacity:calc(.25 + var(--cpu) * .5)}
.hot .aura{opacity:.9;animation:mpaura 1.4s ease-in-out infinite}
.aura stop{transition:stop-color .6s}
.hot .aura stop{stop-color:#ff3b30}
@keyframes mpaura{50%{opacity:.35}}
/* bouton d'alimentation : anneau bleu qui respire */
.pwr{fill:none;stroke:var(--mp-blue);stroke-width:1.6;opacity:0;filter:drop-shadow(0 0 3px var(--mp-blue))}
.idle .pwr,.running .pwr,.busy .pwr,.hot .pwr{opacity:1;animation:mpbreath 3s ease-in-out infinite}
.hot .pwr{stroke:#ff3b30;filter:drop-shadow(0 0 3px #ff3b30);animation-duration:.8s}
@keyframes mpbreath{50%{opacity:.35}}
.led{fill:#fff;opacity:0}
.idle .led,.running .led,.busy .led,.hot .led{opacity:1;filter:drop-shadow(0 0 2px #fff)}
.busy .led,.hot .led{animation:mpblink .25s steps(2) infinite}
@keyframes mpblink{50%{opacity:.25}}
/* reflet qui balaie le boîtier (masqué par la silhouette de la photo) */
.glint{opacity:0}
.idle .glint,.running .glint,.busy .glint,.hot .glint{opacity:1;animation:mpglint 5s ease-in-out infinite}
@keyframes mpglint{0%,55%{transform:translateX(-140px)}100%{transform:translateX(260px)}}
/* air chaud qui sort des ouïes latérales */
.air path{fill:none;stroke:#9fd2ff;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:3 9;opacity:0}
.running .air path,.busy .air path,.hot .air path{opacity:calc(.35 + var(--cpu) * .6);animation:mpair var(--spd) linear infinite}
.hot .air path{stroke:#ff8a65}
.air path:nth-child(2){animation-delay:-.3s}.air path:nth-child(3){animation-delay:-.6s}.air path:nth-child(4){animation-delay:-.9s}
@keyframes mpair{to{stroke-dashoffset:24}}
/* chaleur au-dessus du capot */
.heat path{fill:none;stroke:#ffb74d;stroke-width:1.5;stroke-linecap:round;opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.busy .heat path,.hot .heat path{animation:mpheat 2.2s ease-in infinite}
.hot .heat path{stroke:#ff5252}
.heat path:nth-child(2){animation-delay:-.7s}.heat path:nth-child(3){animation-delay:-1.4s}
@keyframes mpheat{0%{opacity:0;transform:translateY(6px) scaleY(.6)}35%{opacity:.85}100%{opacity:0;transform:translateY(-14px) scaleY(1.1)}}
/* réseau : paquets qui descendent (bleu) et montent (vert) le long du câble */
.cable{fill:none;stroke:#3a4148;stroke-width:2.4;stroke-linecap:round}
.pk{fill:none;stroke-width:2.6;stroke-linecap:round;opacity:0}
.pk.d{stroke:#4fc3ff;stroke-dasharray:.1 12}.pk.u{stroke:#5df28a;stroke-dasharray:.1 16}
.on-net .pk.d{opacity:calc(.25 + var(--net-d) * .75);animation:mpdown var(--sd,1.6s) linear infinite}
.on-net .pk.u{opacity:calc(.25 + var(--net-u) * .75);animation:mpup var(--su,1.6s) linear infinite}
@keyframes mpdown{to{stroke-dashoffset:-24}}@keyframes mpup{to{stroke-dashoffset:32}}
.globe{fill:none;stroke:#7d8791;stroke-width:1.1}
.on-net .globe{stroke:#4fc3ff;animation:mpglobe 4s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes mpglobe{50%{stroke:#5df28a}}
/* jauges néon CPU / RAM / disque */
.gb{fill:#1d2126;stroke:#2c333a}
.gf{transform-box:fill-box;transform-origin:50% 100%;transition:transform 1s cubic-bezier(.3,1.4,.5,1),fill .4s}
.g-cpu .gf{transform:scaleY(var(--cpu));fill:url(#mp-gcpu)}.g-ram .gf{transform:scaleY(var(--ram));fill:url(#mp-gram)}.g-dsk .gf{transform:scaleY(var(--dsk));fill:url(#mp-gdsk)}
.gf.bad{fill:#ff3b30!important}
.busy .g-cpu .gf,.hot .g-cpu .gf{animation:mpjit .45s steps(3) infinite}
@keyframes mpjit{33%{opacity:.75}66%{opacity:1}}
.gl{fill:var(--secondary-text-color);font:600 5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.gv{fill:var(--primary-text-color);font:700 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.gscan{fill:#fff;opacity:0}
.idle .gscan,.running .gscan,.busy .gscan,.hot .gscan{animation:mpscan 2.6s linear infinite;opacity:.25}
@keyframes mpscan{from{transform:translateY(0)}to{transform:translateY(-78px)}}
.off .gauges,.unavailable .gauges{opacity:.35}
/* rack 4U : voyants des disques, plus vifs avec la charge ; voyant de marche vert */
.bay,.grn{opacity:0}.bay{fill:#5aa2ff}.grn{fill:#7dff6a}
.idle .bay,.running .bay,.busy .bay,.hot .bay{opacity:1;filter:drop-shadow(0 0 1.6px #2f7bff);animation:mpbay 2.8s steps(1) infinite}
.running .bay{animation-duration:1.7s}.busy .bay,.hot .bay{animation-duration:.8s}
.idle .grn,.running .grn,.busy .grn,.hot .grn{opacity:1;filter:drop-shadow(0 0 1.6px #4cff3a)}
@keyframes mpbay{0%,54%,66%,78%{opacity:1}48%,60%,72%{opacity:.2}}
/* plusieurs volumes : une barre par volume ; plusieurs sondes : une pastille par sonde, la plus chaude entourée */
.vols{display:grid;gap:5px;margin-top:8px}.vols:empty,.temps:empty{display:none}
.vol{display:grid;grid-template-columns:minmax(0,34%) 1fr 40px;align-items:center;gap:1px 8px;font-size:12px;color:var(--secondary-text-color);cursor:pointer}
.vol small{grid-column:1/-1;text-align:right;font-size:.88em;line-height:1.3}
.vol span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vol b{text-align:right;font-weight:600;color:var(--primary-text-color)}
.vb{height:7px;border-radius:4px;background:rgba(127,127,127,.2);overflow:hidden}.vb i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#ffc400,#ff6d00);transition:width .8s}
.vol.bad b,.tp.bad b{color:var(--mp-alert)}.vol.bad .vb i{background:#ff3b30}
.temps{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:5px;margin-top:8px}
.tp{display:flex;justify-content:space-between;align-items:baseline;gap:5px;min-width:0;padding:3px 7px;border-radius:8px;border:1px solid transparent;background:var(--ac-tile-bg,rgba(127,127,127,.09));font-size:11px;color:var(--secondary-text-color);cursor:pointer}
.tp span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp b{flex:none;font-weight:600;color:var(--primary-text-color)}
.tp.top{border-color:var(--mp-warn)}.tp.bad{border-color:var(--mp-alert)}
.compact .vols,.compact .temps{flex:none;gap:3px;margin-top:4px}.compact .vol{font-size:10px}.compact .tp{font-size:10px;padding:1px 6px}
:is(.hp-native,.dell-native) .gscan,:is(.hp-native,.dell-native) .g-cpu .gf {animation:none!important}
:is(.hp-native,.dell-native) .gscan{opacity:0!important}
:is(.hp-native,.dell-native).hp-active .hp-activity{opacity:1;animation:hp-report 1.4s linear infinite}
:is(.hp-native,.dell-native).offline .gauges {opacity:.35}
:is(.hp-native,.dell-native).hot .hp-activity {stroke:var(--mp-alert)}
:is(.hp-native,.dell-native).online .badge,:is(.hp-native,.dell-native).monitoring .badge{background:color-mix(in srgb,var(--mp-ok) 22%,transparent);color:var(--mp-ok)}
@keyframes hp-report{to{stroke-dashoffset:-15}}
@media(prefers-reduced-motion:reduce){:is(.hp-native,.dell-native) * {animation:none!important;transition:none!important}}
.noanim *{animation:none!important;transition:none!important}

/* ---- compact : petits emplacements fixes ; l'illustration prend la hauteur restante (même règles que les autres cartes) ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .alert,.compact .info,.compact .goal{flex:none;font-size:10px;margin-top:2px}
.compact .tiles{flex:none;gap:4px;margin-top:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .l ha-icon{--mdc-icon-size:12px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact > svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1, var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
/* Keep the low-profile exact HP front readable at compact dashboard widths. */
:is(.hp-native,.dell-native).compact > svg{flex:1 1 86px;min-height:86px;}
`;

  // parts of the scene shared by the photos and the Raspberry Pi boards
  const GAUGE_DEFS = `  <linearGradient id="mp-gcpu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#00b3ff"/><stop offset="1" stop-color="#7c4dff"/></linearGradient>
  <linearGradient id="mp-gram" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#00e5a0"/><stop offset="1" stop-color="#00b3ff"/></linearGradient>
  <linearGradient id="mp-gdsk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffc400"/><stop offset="1" stop-color="#ff6d00"/></linearGradient>`;
  const GAUGE_CLIP = `  <clipPath id="mp-gclip"><rect x="252" y="40" width="9" height="80" rx="4.5"/><rect x="268" y="40" width="9" height="80" rx="4.5"/><rect x="284" y="40" width="9" height="80" rx="4.5"/></clipPath>`;
  const GLOBE = ` <g class="globe"><circle cx="214" cy="12" r="7"/><ellipse cx="214" cy="12" rx="3" ry="7"/><path d="M207 12 H221 M208.5 8 H219.5 M208.5 16 H219.5"/></g>`;
  const GAUGES = ` <!-- jauges -->
 <g class="gauges">
  <g class="g-cpu"><rect class="gb" x="252" y="40" width="9" height="80" rx="4.5"/><rect class="gf" x="252" y="40" width="9" height="80" rx="4.5"/></g>
  <g class="g-ram"><rect class="gb" x="268" y="40" width="9" height="80" rx="4.5"/><rect class="gf" x="268" y="40" width="9" height="80" rx="4.5"/></g>
  <g class="g-dsk"><rect class="gb" x="284" y="40" width="9" height="80" rx="4.5"/><rect class="gf" x="284" y="40" width="9" height="80" rx="4.5"/></g>
  <g clip-path="url(#mp-gclip)"><rect class="gscan" x="250" y="118" width="42" height="3"/></g>
  <text class="gl" x="256.5" y="130">CPU</text><text class="gl" x="272.5" y="130">RAM</text><text class="gl" x="288.5" y="130">SSD</text>
  <text class="gv" id="mp-vcpu" x="256.5" y="36">--</text><text class="gv" id="mp-vram" x="272.5" y="36">--</text><text class="gv" id="mp-vdsk" x="288.5" y="36">--</text>
 </g>`;

  /* Photo de 360 × 238 px réduite à 220 de large, posée en (30, 26) : px photo × 0,611 + décalage */
  const SVG = (label, M) => `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <defs>
  <radialGradient id="mp-aura"><stop offset="0" stop-color="#2f9bff" stop-opacity=".55"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="mp-shadow"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="mp-glint" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
${GAUGE_DEFS}
  <mask id="mp-sil" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="180"><image href="${M.img}" x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}"/></mask>
${GAUGE_CLIP}
 </defs>
 <ellipse class="aura" cx="${M.aura[0]}" cy="${M.aura[1]}" rx="${M.aura[2]}" ry="${M.aura[3]}" fill="url(#mp-aura)"/>
 <ellipse cx="${M.shadow[0]}" cy="${M.shadow[1]}" rx="${M.shadow[2]}" ry="${M.shadow[3]}" fill="url(#mp-shadow)"/>
 <!-- câble réseau vers Internet -->
 <path class="cable" d="${M.cable}"/>
 <path class="pk d" d="${M.cableRev}"/>
 <path class="pk u" d="${M.cable}"/>
${GLOBE}
 <g class="heat">${M.heat.map((d) => `<path d="${d}"/>`).join('')}</g>
 <g class="air">${M.air.map((d) => `<path d="${d}"/>`).join('')}</g>
 <image class="photo" href="${M.img}" x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}"/>
 <g mask="url(#mp-sil)"><g transform="skewX(-20)"><rect class="glint" x="0" y="0" width="70" height="180" fill="url(#mp-glint)"/></g></g>
 ${M.pwr ? `<circle class="pwr" cx="${M.pwr[0]}" cy="${M.pwr[1]}" r="${M.pwr[2]}"${M.pwrColor ? ` style="--mp-blue:${M.pwrColor}"` : ''}/>` : ''}
 ${M.led ? `<circle class="led" cx="${M.led[0]}" cy="${M.led[1]}" r="1.1"/>` : ''}${M.green ? `<circle class="grn" cx="${M.green[0]}" cy="${M.green[1]}" r="1"/>` : ''}
 ${(M.bays || []).map(([x, y], i) => `<ellipse class="bay" cx="${x}" cy="${y}" rx=".8" ry="1.1" style="animation-delay:-${((i * 0.77) % 2.8).toFixed(2)}s"/>`).join('')}
${GAUGES}
</svg>`;

  // Neutral physical ports/lamps; separate abstract CPU activity cue uses valid host telemetry.
  const SVG_HP=(label,M)=>{
    const [name,shape,brand,usbC,audio]=M.hp,modern=shape==='modern',x=12,y=67,w=226,h=w*34/177;
    const rib=modern?Array.from({length:3},(_,i)=>`<rect x="15" y="${71+i*9}" width="220" height="7.4" rx="2" fill="url(#hp-rib)"/>`).join(''):Array.from({length:29},(_,i)=>`<path d="M${18+i*7.4} 86l13-16" stroke="#0b0d0f" stroke-width="3.6" stroke-linecap="round"/>`).join('');
    const jack=(p)=>`<circle cx="${p}" cy="98.8" r="2.7" fill="#0a0c0e" stroke="#8c9194" stroke-width=".55" data-port="audio"/>`;
    const ua=p=>`<rect x="${p}" y="95.8" width="14.5" height="6" rx=".55" fill="#090b0d" stroke="#676d70" stroke-width=".6" data-port="usb-a"/><path d="M${p+2} 98.6h10.5" stroke="#555f65" stroke-width="1.15"/>`;
    return `<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
    <defs>${GAUGE_DEFS}${GAUGE_CLIP}
    <linearGradient id="hp-rib" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#33383d"/><stop offset=".7" stop-color="#13171a"/><stop offset="1" stop-color="#0a0c0e"/></linearGradient>
    <linearGradient id="hp-silver" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#b8babd"/><stop offset=".45" stop-color="#dddfe0"/><stop offset="1" stop-color="#959b9e"/></linearGradient>
    <linearGradient id="hp-dark" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#54585b"/><stop offset=".65" stop-color="#34383b"/><stop offset="1" stop-color="#202325"/></linearGradient>
    <clipPath id="hp-case"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/></clipPath></defs>
    <g class="hp-front" data-model="${M.key}" data-view="front" data-chassis="${shape}" data-finish="${modern?'black':'silver_black'}" data-usb-c="${usbC?1:0}" data-audio="${audio}">
      <ellipse cx="125" cy="114" rx="108" ry="4" opacity=".13" fill="#000"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#171a1c" stroke="#44484b" stroke-width=".8"/>
      <g clip-path="url(#hp-case)">${rib}
      ${modern?`<path d="M29 91H220L229 111H21Z" fill="url(#hp-dark)" stroke="#4c5053" stroke-width=".55"/>`:`<rect x="12" y="89" width="226" height="22" fill="url(#hp-silver)"/>`}
      <circle cx="31" cy="99" r="7" fill="${modern?'#71777c':'#f0f2f3'}" stroke="#73787a" stroke-width=".4"/>
      <text x="31" y="101.5" font-style="italic" font-weight="800" font-size="7" text-anchor="middle" fill="${modern?'#252729':'#747a7e'}">hp</text>
      <text x="43" y="101" font-size="4.4" font-weight="600" letter-spacing=".6" fill="${modern?'#969c9f':'#343a3d'}">${brand}</text>
      ${usbC?`<rect x="${modern?101:98}" y="96.8" width="10.3" height="4" rx="2" fill="#101214" stroke="#737a7e" stroke-width=".5" data-port="usb-c"/>`:''}
      ${ua(120)}${ua(147)}${jack(modern?181:169.7)}${audio===2?jack(186):''}
      ${modern?`<rect x="198" y="95.4" width="15" height="7" rx="1" fill="#25292b" stroke="#92979a" stroke-width=".65" data-port="power-button"/><circle cx="219" cy="99" r=".9" fill="#666b70" data-port="drive-light"/>`:`<circle cx="196" cy="99" r=".9" fill="#646b70" data-port="drive-light"/><rect x="203" y="95.4" width="19" height="7" rx="2" fill="#a4a9ad" stroke="#62686c" stroke-width=".65" data-port="power-button"/>`}
      </g>
      <path d="M${x+5} ${y+1}h${w-10}" stroke="#6b7073" stroke-opacity=".55" stroke-width=".5"/>
    </g>
    <g class="hp-workload" transform="translate(125 139)" aria-hidden="true"><circle r="9" fill="none" stroke="var(--secondary-text-color)" opacity=".16" stroke-width="1.8"/><circle class="hp-activity" r="9" fill="none" stroke="#2f9bff" opacity="0" stroke-width="1.8" stroke-dasharray="7 8"/></g>
    ${GAUGES.replace('>SSD<','>DSK<')}
    </svg>`;
  };

  // True frontal geometry (rotated only if horizontal front requested). No hardware
  // status is inferred from host telemetry; workload cue remains outside the enclosure.
  const SVG_DELL=(label,M,cfg)=>{
    const [sku,shape,upper,lower]=M.dell,legacy=shape==='diamond',orientation=dellOrientation(cfg);
    const base=orientation==='horizontal'?'translate(125 89) rotate(-90) scale(1.17) translate(-18 -91)':'translate(125 84) scale(.77) translate(-18 -91)';
    const port=(type,y)=>type==='blank'?`<rect data-port="dummy" x="8.4" y="${y}" width="5.5" height="13.2" rx=".25" fill="#34373a" stroke="#4a4e51" stroke-width=".23"/>`:type==='c'?`<rect data-port="usb-c" x="9.4" y="${y+1.8}" width="3.6" height="9.5" rx="1.65" fill="#080a0b" stroke="#a2a8ac" stroke-width=".45"/>`:`<rect data-port="usb-a" x="8.4" y="${y}" width="5.5" height="13.2" rx=".4" fill="#0a0d10" stroke="#6e787e" stroke-width=".45"/><rect x="9.7" y="${y+1.1}" width="2" height="10.9" rx=".25" fill="#186caa"/>`;
    const audio=y=>`<circle data-port="audio" cx="11" cy="${y}" r="3" fill="#090a0c" stroke="#7b8185" stroke-width=".5"/><circle cx="11" cy="${y}" r="1.8" fill="#1b1e21"/>`;
    const ys=legacy?[34,46,61,80]:[39,51,62,82];
    const grille=legacy?`<pattern id="dell-grille" patternUnits="userSpaceOnUse" width="10" height="10"><rect width="10" height="10" fill="#090b0d"/><path d="M-5 0L15 10M5 0L-5 5M5 10L15 5M-5 10L15 0" stroke="#505457" stroke-width="1.2"/></pattern>`:`<pattern id="dell-grille" patternUnits="userSpaceOnUse" width="10" height="10"><rect width="10" height="10" fill="#090b0d"/><path d="M0 8L10 2" stroke="#44494d" stroke-width="1.7" stroke-linecap="round"/><path d="M.5 7.5L9.5 2" stroke="#696e71" stroke-opacity=".55" stroke-width=".45"/></pattern>`;
    return `<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}"><defs>${GAUGE_DEFS}${GAUGE_CLIP}${grille}<linearGradient id="dell-dark" x1="0" y1="0" x2="1" y2=".3"><stop stop-color="#55585a"/><stop offset=".3" stop-color="#343638"/><stop offset="1" stop-color="#202224"/></linearGradient><linearGradient id="dell-button" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5a5e61"/><stop offset="1" stop-color="#232628"/></linearGradient></defs>
    <ellipse cx="125" cy="${orientation==='horizontal'?114:157}" rx="${orientation==='horizontal'?108:21}" ry="3" opacity=".16" fill="#000"/>
    <g class="dell-front" transform="${base}" data-model="${M.key}" data-view="front" data-orientation="${orientation}" data-chassis="${shape}" data-finish="black">
      <rect x="0" y="0" width="36" height="182" rx="2.1" fill="url(#dell-dark)" stroke="#545759" stroke-width=".45"/>
      <rect x="2" y="2" width="32" height="178" rx="1.3" fill="url(#dell-grille)" stroke="#383c3e" stroke-width=".4"/>
      ${!legacy?`<path d="M13 101v77M23 4v174" stroke="#202326" stroke-width="1.25"/>`:''}
      <rect x=".65" y=".65" width="${legacy?22.6:21.5}" height="${legacy?122:102}" rx=".6" fill="url(#dell-dark)" stroke="#303335" stroke-width=".3"/>
      <circle data-port="power-button" cx="11" cy="9.5" r="6" fill="url(#dell-button)" stroke="#111315" stroke-width=".5"/>
      <path d="M11 4.6v5" stroke="#7c8185" stroke-width="1.3" stroke-linecap="round"/>
      ${legacy?`<path d="M1 19h21" stroke="#242729" stroke-width=".5"/><text x="11.2" y="23" text-anchor="middle" fill="#cdd0d2" font-size="2.7" font-weight="600">OptiPlex ${sku}</text>`:''}
      <circle data-port="drive-light" cx="11" cy="${legacy?26.7:27}" r=".55" fill="#737a7e"/>
      ${audio(ys[0])}${audio(ys[1])}${port(upper,ys[2])}${port(lower,ys[3])}
      ${!legacy?`<rect x="2.4" y="98.7" width="19.4" height="6.3" rx=".35" fill="${sku==='7000'?'#a6aaad':'#34383b'}"/><text x="12.1" y="102.8" text-anchor="middle" fill="${sku==='7000'?'#17191b':'#d3d5d6'}" font-size="2.45" font-weight="600">OptiPlex ${sku}</text>`:''}
      <circle cx="${legacy?11.5:18}" cy="${legacy?111.2:139}" r="${legacy?8.1:9.9}" fill="none" stroke="#a2a7aa" stroke-width=".8"/>
      <text x="${legacy?11.5:18}" y="${legacy?112.8:141}" font-size="${legacy?3.9:5}" font-weight="700" letter-spacing=".06" fill="#c6cacc" text-anchor="middle">DELL</text>
      <path d="M2 1h32" stroke="#92979a" stroke-opacity=".38" stroke-width=".35"/>
    </g>
    <g class="hp-workload" transform="translate(${orientation==='horizontal'?125:178} ${orientation==='horizontal'?139:84})" aria-hidden="true"><circle r="9" fill="none" stroke="var(--secondary-text-color)" opacity=".16" stroke-width="1.8"/><circle class="hp-activity" r="9" fill="none" stroke="#2f9bff" opacity="0" stroke-width="1.8" stroke-dasharray="7 8"/></g>
    ${GAUGES.replace('>SSD<','>DSK<')}</svg>`;
  };

  // Native straight-on black front face. All port symbols and physical indicator marks are neutral.
  const SVG_LENOVO=(label,M)=>{
    const [name,style,a,c,j]=M.lenovo,legacy=style.startsWith('legacy'),x=12,y=67,w=226,h=w*34.5/179;
    const usbA=p=>`<rect x="${p}" y="97" width="15" height="6.2" rx=".9" fill="#07090b" stroke="#494f53" stroke-width=".6" data-port="usb-a"/><path d="M${p+2} 100h11" stroke="#526168" stroke-width="1.2"/>`;
    const usbC=p=>`<rect x="${p}" y="98.2" width="11" height="4" rx="2" fill="#07090b" stroke="#687074" stroke-width=".55" data-port="usb-c"/>`;
    const jack=p=>`<circle cx="${p}" cy="100" r="2.9" fill="#090b0c" stroke="#687074" stroke-width=".55" data-port="audio"/>`;
    const grille=legacy?Array.from({length:5},(_,r)=>Array.from({length:42},(_,i)=>`<circle cx="${16+i*5.3+(r%2)*2.65}" cy="${72+r*5.8}" r="1.7" fill="#060809" stroke="#45484a" stroke-width=".25"/>`).join('')).join(''):Array.from({length:4},(_,i)=>`<rect x="15" y="${71+i*7}" width="220" height="5" rx="1" fill="url(#lenovo-rib)"/>`).join('');
    return `<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
      <defs>${GAUGE_DEFS}${GAUGE_CLIP}<linearGradient id="lenovo-rib" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#414548"/><stop offset=".42" stop-color="#222527"/><stop offset="1" stop-color="#0a0c0e"/></linearGradient><linearGradient id="lenovo-case" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#35393b"/><stop offset=".65" stop-color="#25292b"/><stop offset="1" stop-color="#16191b"/></linearGradient><clipPath id="lenovo-clip"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath></defs>
      <g class="lenovo-front" data-model="${M.key}" data-view="front" data-chassis="${style}" data-finish="black">
      <ellipse cx="125" cy="114" rx="105" ry="3.3" opacity=".14" fill="#000"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#lenovo-case)" stroke="#626669" stroke-width=".65"/>
      <g clip-path="url(#lenovo-clip)">${grille}
      ${legacy?`<rect x="16" y="${style==='legacy_a'?69:90}" width="${style==='legacy_end'?218:135}" height="${style==='legacy_a'?42:20}" fill="#242729"/>
      <circle cx="31" cy="100" r="5.8" fill="#171a1c" stroke="#62676b" stroke-width=".75" data-port="power-button"/>
      <circle cx="48" cy="100" r="1.15" fill="#5e656a" data-port="drive-light"/>
      ${jack(63)}${jack(82)}${c?usbC(95)+usbA(115):usbA(94)+usbA(116)}
      <rect x="${style==='legacy_end'?220:146}" y="89" width="10" height="22" rx=".3" fill="#bf222a"/><text x="${style==='legacy_end'?225:151}" y="106" fill="#eee" text-anchor="middle" font-size="5" font-weight="600" transform="rotate(-90 ${style==='legacy_end'?225:151} 106)">Lenovo</text>
      ${style==='legacy_end'?'':`<text x="213" y="82" fill="#bfc4c6" font-size="6.7" font-weight="700" text-anchor="middle">ThinkCentre</text>`}`:
      `<rect x="16" y="90" width="218" height="20" fill="#272a2c"/><rect x="20" y="96" width="33" height="10" rx="1" fill="#b7bbbe"/><text x="36.5" y="103" fill="#303336" font-size="7" text-anchor="middle" font-weight="700">Lenovo</text>
      ${jack(a===2?130:147)}${a===2?usbA(141)+usbA(162):usbA(161)}${usbC(186)}<circle cx="219" cy="100" r="5.8" fill="#101214" stroke="#777e81" stroke-width=".6" data-port="power-button"/>
      <text x="213" y="82" fill="#c1c5c7" font-size="6.7" font-weight="700" text-anchor="middle">ThinkCentre</text>`}
      </g><path d="M17 68h216" stroke="#777e81" stroke-opacity=".6" stroke-width=".5"/>
      </g><g class="hp-workload" transform="translate(125 139)" aria-hidden="true"><circle r="9" fill="none" stroke="var(--secondary-text-color)" opacity=".16" stroke-width="1.8"/><circle class="hp-activity" r="9" fill="none" stroke="#2f9bff" opacity="0" stroke-width="1.8" stroke-dasharray="7 8"/></g>
      ${GAUGES.replace('>SSD<','>DSK<')}</svg>`;
  };

  // Raspberry Pi: the board in place of the photo. Its lights replace the power ring, and it has no vents, so no air streams.
  const SVG_PI = (label, M) => `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <defs>
${GAUGE_DEFS}
${GAUGE_CLIP}
 </defs>
 <g transform="translate(-8 18) scale(.86)">${PI[M.pi]()}</g>
 ${M.cable ? `<path class="cable" d="${M.cable}"/><path class="pk d" d="${M.cableRev}"/><path class="pk u" d="${M.cable}"/>` : ''}
${GLOBE}
${GAUGES}
</svg>`;

  const TILES = [
    ['cpu', 'mdi:cpu-64-bit', 'show_cpu', 'entity_cpu'],
    ['temp', 'mdi:thermometer', 'show_temp', 'entity_cpu_temp'],
    ['ram', 'mdi:memory', 'show_ram', 'entity_ram'],
    ['disk', 'mdi:harddisk', 'show_disk', 'entity_disk'],
    ['down', 'mdi:download-network', 'show_down', 'entity_net_down'],
    ['up', 'mdi:upload-network', 'show_up', 'entity_net_up'],
    ['uptime', 'mdi:timer-outline', 'show_uptime', 'entity_uptime'],
    ['power', 'mdi:flash', 'show_power', 'entity_power'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy', 'entity_energy'],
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
  // débit → Mbit/s, quelle que soit l'unité (B/s, kB/s, KiB/s, MB/s, Mbit/s, kbps…)
  const toMbit = (v, unit) => {
    if (isNaN(v)) return NaN;
    const u = String(unit || '').replace(/\s/g, '');
    const m = u.match(/^([kKMGT]?)(i?)(B|b|bit|byte|bps|Bps)/);
    if (!m) return v;
    const mul = { '': 1, k: 1e3, K: 1e3, M: 1e6, G: 1e9, T: 1e12 }[m[1]] * (m[2] ? 1.024 : 1);
    const bits = /^(B|byte|Bps)$/.test(m[3]) ? 8 : 1;
    return (v * mul * bits) / 1e6;
  };

  // taille → octets, avec la famille de l'unité (décimale : GB, binaire : GiB) ; unité inconnue : valeur et unité gardées telles quelles
  const POW = ['', 'k', 'M', 'G', 'T', 'P', 'E'];
  const toSize = (v, unit) => {
    const u = String(unit || '').replace(/\s/g, ''), m = u.match(/^([kKMGTPE]?)(i?)(?:B|o|bytes?)$/);
    if (isNaN(v)) return null;
    return m ? { v: v * (m[2] ? 1024 : 1000) ** POW.indexOf(m[1].replace('K', 'k')), fam: m[2] || (m[1] ? 'd' : '') } : { v, raw: u };
  };
  const fmtSize = (v, fam, raw, loc, byte) => {
    const n = (x) => x.toLocaleString(loc, { maximumFractionDigits: x < 100 ? 1 : 0 });
    if (raw != null) return `${n(v)} ${raw}`.trim();
    const k = fam === 'd' ? 1000 : 1024; let i = 0;
    while (v >= k && i < POW.length - 1) { v /= k; i++; }
    return `${n(v)} ${i && k === 1024 ? `${POW[i].toUpperCase()}i` : POW[i]}${byte}`;
  };

  class ApplianceMiniPcCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(cfg) {
      if(nativeHost(cfg)||modelOf(cfg).apple)return null; // explicitly map the monitored machine, not generic registry neighbours
      return {
        _: 'energy', entity_power: 'sensor@power!cpu|gpu|package+one', entity: 'binary_sensor@running:status', entity_cpu: 'sensor:processor_use|cpu_usage|load|node_cpu|cpu_total_load',
        entity_cpu_temp: 'sensor@temperature:processor_temperature|cpu_temperature', entity_ram: 'sensor:memory_use_percent|memory_usage|memory_used_percentage|node_memory_percentage',
        entity_disk: 'sensor:disk_use_percent|disk_usage+all', entity_net_down: 'sensor:network_download_rate|throughput_network_in|network_rx',
        entity_net_up: 'sensor:network_upload_rate|throughput_network_out|network_tx', entity_uptime: 'sensor:uptime|boot_time|last_boot|node_uptime;sensor@uptime',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity_cpu: f(/(processor_use|cpu_(use|usage|load|percent)|cpu_utili[sz]ation)/i, 'sensor'),
        entity_cpu_temp: f(/(cpu|processor|package).*temp/i, 'sensor'),
        entity_ram: f(/(memory_use_percent|memory_usage|ram_(used_)?percent|ram_use)/i, 'sensor'),
        entity_disk: f(/disk_use_percent|disk_usage|(root|disk).*used_percent/i, 'sensor'),
        entity_uptime: f(/last_boot|uptime/i, 'sensor'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_cpu: true, show_temp: true, show_ram: true, show_disk: true, show_network: true, show_uptime: true, show_power: true, show_energy: true,
        cpu_busy: 70, ram_max: 90, disk_max: 90, off_threshold: 3, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; if(nativeHost(this._c))return hpAvailable(this._c,this._hass)?hpNumber(s):NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _hpPct(id){return hpAvailable(this._c,this._hass)?hpNumber(this._st(id),['%'],0,100):NaN;}
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _watts(id) { if(nativeHost(this._c)){const n=hpAvailable(this._c,this._hass)?hpNumber(this._st(id),['W','kW','MW'],0):NaN;return n*({W:1,kW:1000,MW:1000000}[this._unit(id)]||1);} const v = this._num(id); if (isNaN(v)) return NaN; return this._unit(id, 'W').toLowerCase() === 'kw' ? v * 1000 : v; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }
    // seuil de température saisi dans l'unité d'affichage ; valeur par défaut écrite en °C, convertie (°F)
    _tlim(k, defC) { const v = this._c[k]; return v != null && v !== '' ? Number(v) : window.applianceTemp ? window.applianceTemp(this._hass, this._c).c(defC) : defC; }
    _temp(id) {
      const s = this._st(id), native=nativeHost(this._c), v=native&&(!hpAvailable(this._c,this._hass)||!['°C','°F'].includes(this._unit(id)))?NaN:this._num(id);
      if (!window.applianceTemp) return { v, unit: '°C' };
      const tt = window.applianceTemp(this._hass, this._c);
      return { v: tt.conv(v, s), unit: tt.unit };
    }
    // temps écoulé depuis le démarrage : capteur horodaté (« Last boot ») ou durée (s, min, h, d)
    _uptimeSec(id) {
      const s = this._st(id); if (!s||nativeHost(this._c)&&!hpAvailable(this._c,this._hass)) return NaN;
      const raw = String(s.state);
      if (/^\d{4}-\d\d-\d\d/.test(raw)) { const t = Date.parse(raw); return isNaN(t)||nativeHost(this._c)&&t>Date.now() ? NaN : Math.max(0, (Date.now() - t) / 1000); }
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = this._unit(id, nativeHost(this._c)?'':'s').toLowerCase();
      if(nativeHost(this._c)&&(v<0||!['s','min','h','d'].includes(u)))return NaN;
      return v * (/^d/.test(u) ? 86400 : /^h/.test(u) ? 3600 : /^min/.test(u) ? 60 : 1);
    }
    _dur(sec) {
      if (isNaN(sec)) return '--';
      const d = Math.floor(sec / 86400), h = Math.floor((sec % 86400) / 3600), m = Math.floor((sec % 3600) / 60);
      return d ? `${d} ${this._t('d')} ${h} h` : h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`;
    }

    // Apple fronts: original orthographic artwork from Apple model identification/specification
    // geometry. The hardware indicator is deliberately static; host telemetry is a separate gauge.
    _appleSvg(M) {
      const old = M.apple === 'old', studio = M.apple === 'studio';
      const w = studio || old ? 218 : 168, h = studio ? 100 : old ? 35 : 59;
      const x = (300 - w) / 2, y = 91 - h / 2;
      const silver = M.finish !== 'grey';
      const c = silver ? ['#91959a','#e3e5e7','#bdbfc3','#f1f1f3','#85898d'] : ['#45484d','#81858a','#63666c','#a1a4a9','#414449'];
      const port = (px, py) => `<rect x="${px}" y="${py}" width="4.2" height="12" rx="2.1" fill="#191b1e" stroke="#8a8e93" stroke-width=".65"/><path d="M${px+2.1} ${py+3}v6" stroke="#575c60" stroke-width=".65"/>`;
      const py = y + h * .68, base = y + h;
      return `<svg viewBox="0 0 300 180" role="img" aria-label="${esc(this._c.name || this._t('model_'+this._c.model))}">
      <defs><linearGradient id="ap-mac-metal"><stop stop-color="${c[0]}"/><stop offset=".065" stop-color="${c[3]}"/><stop offset=".13" stop-color="${c[1]}"/><stop offset=".45" stop-color="${c[2]}"/><stop offset=".87" stop-color="${c[1]}"/><stop offset=".95" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[4]}"/></linearGradient><linearGradient id="ap-mac-depth" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".17"/><stop offset="1" stop-color="#121519" stop-opacity=".14"/></linearGradient><radialGradient id="ap-mac-shadow"><stop stop-color="#000" stop-opacity=".26"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <g class="apple-hardware" data-profile="${M.apple}" data-finish="${M.finish}" data-identifier="${esc(M.identifier)}">
      <ellipse cx="150" cy="${base+8}" rx="${w*.56}" ry="8" fill="url(#ap-mac-shadow)"/>
      <path d="M${x+5} ${base-2}H${x+w-5}l-9 ${old?5:9}H${x+14}z" fill="#24262a"/>
      ${old?'':Array.from({length:studio?42:31},(_,i)=>`<path d="M${x+15+i*(w-30)/(studio?41:30)} ${base}v5" stroke="#838487" stroke-width=".7"/>`).join('')}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${old?4:2}" fill="url(#ap-mac-metal)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#ap-mac-depth)"/>
      <path d="M${x+3} ${y+1}H${x+w-3}" stroke="#fff" stroke-opacity=".55"/>
      ${old?'':port(x+w*.18,py-6)+port(x+w*.30,py-6)}
      ${studio?`<rect x="${x+w*.36}" y="${py-1.5}" width="${w*.136}" height="3" rx="1" fill="#202226" stroke="#84878a" stroke-width=".5"/>`:old?'':`<circle cx="${x+w*.79}" cy="${py}" r="2.45" fill="#191a1e" stroke="#777b7e" stroke-width=".5"/>`}
      <circle class="apple-static-led" cx="${x+w*(studio||old?.83:.695)}" cy="${old?base-6:py}" r="${old?1:1.4}" fill="#777c7f"/>
      </g>
      <g class="apple-meter"><text x="26" y="163" class="apple-meter-text">CPU</text><rect x="58" y="155" rx="4" width="184" height="9" fill="#8b929a" opacity=".25"/><rect class="apple-cpu-bar" x="58" y="155" rx="4" width="184" height="9"/><rect class="apple-cpu-pulse" x="58" y="155" width="184" height="9" rx="4"/><text class="apple-meter-text" id="apple-cpu-value" x="248" y="163">--</text></g></svg>`;
    }
    _appleSensor(id, units, min, max) {
      const state = this._st(id);
      if (!String(id || '').startsWith('sensor.') || !state || !units.includes(state.attributes?.unit_of_measurement)) return NaN;
      return hpNumber(state,units,min,max);
    }
    _appleState() {
      const c = this._c, s = this._st(c.entity_apple_reachability);
      const reach = c.entity_apple_reachability && String(c.entity_apple_reachability).startsWith('binary_sensor.') && s?.attributes?.device_class === 'connectivity' && ['on','off'].includes(s.state) ? s.state : null;
      const cpu = this._appleSensor(c.entity_apple_cpu, ['%'], 0, 100);
      const rawPower = this._appleSensor(c.entity_apple_power, ['W','kW'], 0, Infinity);
      const power = this._unit(c.entity_apple_power) === 'kW' ? rawPower*1000 : rawPower;
      const rawTemp = this._appleSensor(c.entity_apple_temp, ['°C','°F'], -100, 300);
      const temp = Number.isFinite(rawTemp) ? this._temp(c.entity_apple_temp) : {v:NaN,unit:'°C'};
      const allowed = !c.entity_apple_reachability || reach === 'on';
      return {reach, cpu:allowed ? cpu : NaN, power, temp:allowed ? temp : {v:NaN,unit:temp.unit}, allowed};
    }
    _buildApple() {
      const root = this.shadowRoot || this.attachShadow({mode:'open'}), M = modelOf(this._c);
      root.innerHTML = `<style>${CSS}
      .apple-hardware{pointer-events:none}.apple-meter-text{font:600 10px system-ui;fill:var(--secondary-text-color,#5e6775)}
      .apple-cpu-bar,.apple-cpu-pulse{fill:#2585d6;transform-box:fill-box;transform-origin:left;transform:scaleX(var(--apple-cpu,0));transition:transform .35s ease}
      .apple-cpu-pulse{fill:#73ccff;opacity:0}.apple-active .apple-cpu-pulse{animation:apple-meter-pulse 1.6s ease-in-out infinite}
      .apple-busy .apple-cpu-bar{fill:#ce8c2d}.apple-busy .apple-cpu-pulse{fill:#ffe2a1}
      @keyframes apple-meter-pulse{0%,100%{opacity:0}50%{opacity:.64}}
      .apple-muted .apple-meter{opacity:.5}.apple .badge{white-space:normal;text-align:center;line-height:1.15}
      @media(prefers-reduced-motion:reduce){.apple *{animation:none!important;transition:none!important}}
      </style><ha-card class="apple"><div class="head"><div class="title" id="mptitle"></div><div class="badge" id="mpbadge"></div></div>${this._appleSvg(M)}
      <div class="tiles">${[['cpu','mdi:cpu-64-bit'],['temp','mdi:thermometer'],['power','mdi:flash']].map(([k,ic])=>`<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></ha-card>`;
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;
      window.applianceBindIllus(this,root.querySelector('svg'),()=>this._more(this._c.entity_apple_reachability||this._c.entity_apple_cpu));
      const fields={cpu:'entity_apple_cpu',temp:'entity_apple_temp',power:'entity_apple_power'};
      root.querySelectorAll('.tile').forEach(el=>el.addEventListener('click',()=>this._more(this._c[fields[el.dataset.k]])));
    }
    _renderApple() {
      if(!this._built)this._buildApple();
      const c=this._c,r=this._root,card=this._card,v=this._appleState(),valid=Number.isFinite(v.cpu);
      const busy=valid&&v.cpu>=Number(c.cpu_busy),moving=valid&&v.cpu>=8;
      card.className='apple'+(valid?(moving?' apple-active':'')+(busy?' apple-busy':''):' apple-muted')+(c.animations===false?' noanim':'')+(c.compact===true?' compact':'');
      card.style.setProperty('--apple-cpu',valid?v.cpu/100:0);
      r.getElementById('mptitle').textContent=c.name||this._t('model_'+c.model);
      const badge=r.getElementById('mpbadge');badge.textContent=this._t(v.reach==='off'?'apple_unreachable':v.reach==='on'?'apple_reachable':c.entity_apple_reachability?'unavailable':valid||Number.isFinite(v.temp.v)?'apple_telemetry':'unavailable');badge.style.display=c.show_status===false?'none':'';
      r.getElementById('apple-cpu-value').textContent=valid?this._fmt(v.cpu)+'%':'--';
      const values={cpu:[v.cpu,'%'],temp:[v.temp.v,v.temp.unit],power:[v.power,'W']};
      Object.entries(values).forEach(([key,[value,unit]])=>{const el=r.querySelector('.tile[data-k="'+key+'"]');el.classList.toggle('hide',!c['entity_apple_'+key]||c['show_'+key]===false);el.querySelector('.lbl').textContent=this._l(key);const small=document.createElement('small');small.textContent=unit;el.querySelector('.v').replaceChildren(this._fmt(value),small)});
      window.applianceExtraTiles(this,r.querySelector('.tiles'),c.extra_tiles,this._hass,c);
    }
    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const M = modelOf(this._c);
      root.innerHTML = `<style>${CSS}${M.pi ? PI.css : ''}</style><ha-card>
        <div class="head"><div class="title" id="mptitle"></div><div class="badge" id="mpbadge"></div></div>
        ${(M.dell?SVG_DELL:M.lenovo?SVG_LENOVO:M.hp?SVG_HP:M.pi ? SVG_PI : SVG)(this._c.name || this._t('name'), M,this._c)}
        <div class="alert" id="mpalert"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        <div class="vols"></div><div class="temps"></div>
      </ha-card>`;
      ['.vols', '.temps'].forEach((q) => root.querySelector(q).addEventListener('click', (ev) => { const el = ev.target.closest('[data-id]'); if (el) this._more(el.dataset.id); }));
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_cpu));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const t = TILES.find((x) => x[0] === el.dataset.k); this._more(t[0] === 'disk' ? (asVols(this._c.entity_disk)[0] || {}).entity : this._c[t[3]]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // espace d'un volume : deux valeurs suffisent, la troisième est calculée
    _space(x) {
      const g = (id) => (typeof id === 'string' && id ? toSize(this._num(id), this._unit(id)) : null);
      let u = g(x.used), a = g(x.available), t = g(x.total);
      const ref = u || a || t; if (!ref) return { pct: NaN, text: '' };
      const calc = (p, q, f) => { if (!p || !q || p.raw !== q.raw) return null; const v = f(p.v, q.v); return v >= 0 ? { v, raw: p.raw } : null; };
      t = t || calc(u, a, (p, q) => p + q); u = u || calc(t, a, (p, q) => p - q); a = a || calc(t, u, (p, q) => p - q);
      const fam = ([u, a, t].find((y) => y && y.fam) || {}).fam || '', loc = window.applianceLocale(this._c, this._hass);
      const w = (k, y) => this._t(k).replace('{v}', fmtSize(y.v, fam, y.raw, loc, this._t('byte')));
      const text = [u && w('space_used', u), a && w('space_free', a)].filter(Boolean).join(' · ') || w('space_total', t);
      return { pct: u && t && t.v > 0 && u.raw === t.raw ? (u.v / t.v) * 100 : NaN, text };
    }
    _compute() {
      const c = this._c, s = this._st(c.entity),native=nativeHost(c);
      const cpu = native?this._hpPct(c.entity_cpu):this._num(c.entity_cpu), ram = native?this._hpPct(c.entity_ram):this._num(c.entity_ram), name = (x) => { const s2 = this._st(x.entity); return String(x.name || (s2 && s2.attributes && s2.attributes.friendly_name) || x.entity); };
      // volumes : la jauge et l'alerte suivent le plus rempli
      const vols = asVols(c.entity_disk).map((x) => { const sp = native?{pct:NaN,text:''}:this._space(x), v = native?this._hpPct(x.pct):this._num(x.pct); return { ...x, name: name(x), v: isNaN(v) ? sp.pct : v, text: sp.text }; }), full = vols.filter((x) => !isNaN(x.v)).sort((a, b) => b.v - a.v)[0], dsk = full ? full.v : NaN;
      // sondes : seuil propre à chacune (max, facultatif, dans l'unité d'affichage)
      const temps = asList(c.entity_temps).map((x) => { const t = this._temp(x.entity); return { ...x, name: name(x), v: t.v, unit: t.unit, bad: Number(x.max) > 0 && t.v >= Number(x.max) }; }).filter((x) => !isNaN(x.v));
      const tp = this._temp(c.entity_cpu_temp), pw = this._watts(c.entity_power);
      const raw = s ? String(s.state).trim().toLowerCase() : '';
      let st;
      if(native){
        if(c.entity&&!hpAvailable(c,this._hass))st=/^(off|not_home|offline|down|false|stopped|disconnected)$/.test(raw)?'offline':'unavailable';
        else if(c.entity)st='online';
        else st=[cpu,ram,dsk,tp.v].some(Number.isFinite)?'monitoring':'unavailable';
      }
      else if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s && /^(off|not_home|offline|down|false|stopped)$/.test(raw)) st = 'off';
      else if (!s && !isNaN(pw) && pw < Number(c.off_threshold) && isNaN(cpu)) st = 'off';
      else if (!s && c.entity_cpu && isNaN(cpu)) st = 'unavailable';
      else st = 'running';
      const alerts = [];
      if (st === 'running'||native&&['online','monitoring'].includes(st)) {
        if (!isNaN(tp.v) && tp.v >= this._tlim('temp_max', 85)) { st = 'hot'; alerts.push(native?'hp_temp_limit':'overheating'); }
        else if (!isNaN(cpu) && cpu >= Number(c.cpu_busy)) st = 'busy';
        else if (!isNaN(cpu) && cpu < 8) st = 'idle';
        else if(native&&!isNaN(cpu))st='running';
      }
      if (!['off','offline','unavailable'].includes(st)) {
        if (!isNaN(dsk) && dsk >= Number(c.disk_max)) alerts.push('disk_full');
        temps.filter((x) => x.bad).forEach((x) => alerts.push(`${x.name} : ${this._fmt(x.v, 0)} ${x.unit}`));
        if (!isNaN(ram) && ram >= Number(c.ram_max)) alerts.push('ram_full');
      }
      return { st, cpu, ram, dsk, tp, pw, alerts, vols, full, temps };
    }

    _render() {
      if (modelOf(this._c).apple) { this._renderApple(); return; }
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, cpu, ram, dsk, tp, pw, alerts, vols, full, temps } = this._compute(), multi = vols.length > 1, bars = multi || vols.some((x) => x.space);
      const native=nativeHost(c),on = !['off','offline','unavailable'].includes(st);
      const clamp = (x) => Math.max(0, Math.min(1, isNaN(x) ? 0 : x));
      // débits en Mbit/s, intensité sur une échelle log (1 kbit/s → 0, 1 Gbit/s → 1)
      const convert=native?hpRate:toMbit,dn=convert(this._num(c.entity_net_down),this._unit(c.entity_net_down)),upr=convert(this._num(c.entity_net_up),this._unit(c.entity_net_up));
      const lvl = (m) => (isNaN(m) || m <= 0.001 ? 0 : clamp((Math.log10(m) + 3) / 6));
      const nd = lvl(dn), nu = lvl(upr), net = on && (nd > 0 || nu > 0);
      card.className = `${st}${native?(modelOf(c).dell?' dell-native':' hp-native')+(on&&Number.isFinite(cpu)&&cpu>=8?' hp-active':''):''}${net ? ' on-net' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      const set = (k, v) => card.style.setProperty(k, v);
      set('--cpu', on ? clamp(cpu / 100).toFixed(3) : 0); set('--ram', clamp(ram / 100).toFixed(3)); set('--dsk', clamp(dsk / 100).toFixed(3));
      set('--spd', `${(2.4 - clamp(cpu / 100) * 1.9).toFixed(2)}s`);
      set('--net-d', nd.toFixed(2)); set('--net-u', nu.toFixed(2));
      set('--sd', `${(2.2 - nd * 1.8).toFixed(2)}s`); set('--su', `${(2.2 - nu * 1.8).toFixed(2)}s`);
      if (modelOf(c).pi) { // Raspberry Pi: pace of the activity light and colour of the processor, as on the Raspberry Pi card (40 °C = cold, temp_max = hot)
        const tt = window.applianceTemp ? window.applianceTemp(this._hass, c) : { toC: (v) => v }, max = tt.toC(this._tlim('temp_max', 85));
        const heat = isNaN(tp.v) ? clamp(cpu / 100) * 0.6 : clamp((tt.toC(tp.v) - 40) / (max - 40));
        set('--act', `${(1.2 - clamp(cpu / 100) * 1.05).toFixed(2)}s`); set('--heat', on ? heat.toFixed(3) : 0);
      }
      const pct = (v) => (isNaN(v) ? '--' : `${Math.round(v)}`);
      r.getElementById('mp-vcpu').textContent = pct(cpu); r.getElementById('mp-vram').textContent = pct(ram); r.getElementById('mp-vdsk').textContent = pct(dsk);
      r.querySelector('.g-ram .gf').classList.toggle('bad', alerts.includes('ram_full'));
      r.querySelector('.g-dsk .gf').classList.toggle('bad', alerts.includes('disk_full'));
      r.querySelector('.g-cpu .gf').classList.toggle('bad', st === 'hot');

      r.getElementById('mptitle').textContent = c.name || (native?(modelOf(c).dell?'Dell OptiPlex '+modelOf(c).dell[0]+' Micro':modelOf(c).lenovo?'Lenovo ThinkCentre '+modelOf(c).lenovo[0]+' Tiny':'HP '+modelOf(c).hp[0]+' Desktop Mini'):this._t('name'));
      const badge = r.getElementById('mpbadge'); badge.textContent = this._t(native&&st==='hot'?'hp_temp_limit':st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('mpalert'); al.textContent = alerts.map((a) => this._t(a) + (a === 'disk_full' && multi ? ` : ${full.name}` : '')).join(' · '); al.classList.toggle('on', alerts.length > 0);

      const fmtNet = (id) => native?(Number.isFinite(hpRate(this._num(id),this._unit(id)))?[this._fmt(this._num(id),2),this._unit(id)]:['--','']):fmtRate(this._num(id), this._unit(id, ''), window.applianceLocale(this._c, this._hass));
      const V = {
        cpu: [this._fmt(cpu, 0), '%'], temp: [this._fmt(tp.v, 0), tp.unit], ram: [this._fmt(ram, 0), '%'], disk: [this._fmt(dsk, 0), '%'],
        down: fmtNet(c.entity_net_down), up: fmtNet(c.entity_net_up), uptime: [this._dur(this._uptimeSec(c.entity_uptime)), ''],
        power: [this._fmt(pw, 0), 'W'], energy: native?[this._fmt(hpAvailable(c,this._hass)?hpNumber(this._st(c.entity_energy),['Wh','kWh','MWh'],0):NaN,2),this._unit(c.entity_energy,'')]:[this._fmt(this._num(c.entity_energy), 2), this._unit(c.entity_energy, 'kWh')],
      };
      const bad = { temp: st === 'hot', ram: alerts.includes('ram_full'), disk: alerts.includes('disk_full') };
      TILES.forEach(([k, , opt, ent]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = V[k];
        el.classList.toggle('hide', !c[ent] || c[opt] === false || (k === 'disk' && bars) || (c.show_network === false && (k === 'down' || k === 'up')));
        el.classList.toggle('bad', !!bad[k]);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
      r.querySelector('.vols').innerHTML = bars && c.show_disk !== false ? vols.map((x) => `<div class="vol${x.v >= Number(c.disk_max) ? ' bad' : ''}" data-id="${esc(x.entity)}" title="${esc(x.name)}"><span>${esc(x.name)}</span><div class="vb"><i style="width:${(clamp(x.v / 100) * 100).toFixed(1)}%"></i></div><b>${isNaN(x.v) ? '--' : `${this._fmt(x.v, 0)} %`}</b>${x.text ? `<small>${esc(x.text)}</small>` : ''}</div>`).join('') : '';
      const top = temps.length > 1 ? temps.reduce((a, b) => (b.v > a.v ? b : a)) : null;
      r.querySelector('.temps').innerHTML = c.show_temp !== false ? temps.map((x) => `<div class="tp${x.bad ? ' bad' : x === top ? ' top' : ''}" data-id="${esc(x.entity)}" title="${esc(x.name)}"><span>${esc(x.name)}</span><b>${this._fmt(x.v, 0)}°</b></div>`).join('') : '';
      window.applianceExtraTiles(this, r.querySelector('.tiles'), c.extra_tiles, this._hass, c);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceMiniPcCard);

  /* ---- éditeur visuel ---- */
  class ApplianceMiniPcCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const changedModel = this._c.model !== e.detail.value.model;
          this._c = e.detail.value;
          if (changedModel) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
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
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'model', selector: { select: { mode: 'dropdown', options: Object.keys(MODELS).map((value) => ({ value, label: tr[`model_${value}`] || T.en[`model_${value}`] || value })) } } },
        ...(modelOf(this._c).dell?[{name:'front_orientation',selector:{select:{mode:'dropdown',options:['upright','horizontal'].map(value=>({value,label:tr['dell_'+value]}))}}}]:[]),
        ...(modelOf(this._c).apple ? [ent('entity_apple_reachability','binary_sensor'),ent('entity_apple_cpu','sensor'),ent('entity_apple_temp','sensor'),ent('entity_apple_power','sensor')] : [ent('entity'), ent('entity_cpu', 'sensor'), ent('entity_cpu_temp', 'sensor'), ent('entity_ram', 'sensor'),
        // un ou plusieurs volumes ; avec des noms ou l'espace ({ entity, name, used, available, total }), la liste s'édite en YAML
        { name: 'entity_disk', selector: [].concat(this._c.entity_disk || []).some((x) => typeof x !== 'string') ? { object: {} } : { entity: { domain: 'sensor', multiple: true } } },
        { name: 'entity_temps', selector: { object: {} } },
        ent('entity_net_down', 'sensor'), ent('entity_net_up', 'sensor'), ent('entity_uptime', 'sensor'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor')]),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('cpu_busy', 10, 100, 1, 70, '%'), tnum('temp_max', 40, 110, 1, 85), num('ram_max', 10, 100, 1, 90, '%'), num('disk_max', 10, 100, 1, 90, '%')] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('compact', false), bool('show_cpu'), bool('show_temp'), bool('show_ram'), bool('show_disk'), bool('show_down'), bool('show_up'), bool('show_uptime'), bool('show_power'), bool('show_energy'), bool('animations'),
        ] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name==='front_orientation'?tr.dell_orientation:s.name.startsWith('entity_apple_') ? tr[s.name.replace('entity_', '')] || tr[s.name] || s.name : window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceMiniPcCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Mini PC BMAX B9 Max en photo : bouton qui respire, air chaud des ouïes, paquets réseau, jauges CPU / RAM / disque (Glances, System Monitor).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
