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

  const T = {"en":{"name":"Mini PC","off":"Off","idle":"Idle","running":"Running","busy":"Busy","hot":"Overheating","unavailable":"Unavailable","cpu":"CPU","temp":"CPU temp.","ram":"RAM","disk":"Disk","down":"Download","up":"Upload","uptime":"Uptime","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Power","energy":"Energy","overheating":"Overheating","disk_full":"Disk almost full","ram_full":"Memory saturated","d":"d","model_rack_4u":"4U rack server (24 bays)","space_used":"{v} used","space_free":"{v} free","space_total":"{v} total","byte":"B"},"cs":{"name":"Mini PC","off":"Vypnuto","idle":"Nečinný","running":"Běží","busy":"Vytížený","hot":"Přehřívá se","unavailable":"Nedostupné","cpu":"CPU","temp":"Tepl. CPU","ram":"RAM","disk":"Disk","down":"Stahování","up":"Odesílání","uptime":"Doba běhu","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Výkon","energy":"Energie","overheating":"Přehřívání","disk_full":"Disk téměř plný","ram_full":"Paměť je plná","d":"d","model_rack_4u":"Rackový server 4U (24 pozic)","space_used":"využito {v}","space_free":"volno {v}","space_total":"celkem {v}","byte":"B"},"da":{"name":"Mini-PC","off":"Slukket","idle":"Inaktiv","running":"Kører","busy":"Travl","hot":"Overophedet","unavailable":"Utilgængelig","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Disk","down":"Download","up":"Upload","uptime":"Oppetid","model_minisforum_x1":"Minisforum X1 (mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Effekt","energy":"Energi","overheating":"Overophedning","disk_full":"Disken er næsten fuld","ram_full":"Hukommelsen er fuld","d":"d","model_rack_4u":"4U-rackserver (24 pladser)","space_used":"{v} brugt","space_free":"{v} ledig","space_total":"{v} i alt","byte":"B"},"de":{"name":"Mini-PC","off":"Aus","idle":"Leerlauf","running":"Läuft","busy":"Ausgelastet","hot":"Überhitzung","unavailable":"Nicht verfügbar","cpu":"CPU","temp":"CPU-Temp.","ram":"RAM","disk":"Festplatte","down":"Download","up":"Upload","uptime":"Laufzeit","model_minisforum_x1":"Minisforum X1 (Mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (Mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Leistung","energy":"Energie","overheating":"Überhitzung","disk_full":"Festplatte fast voll","ram_full":"Speicher ausgelastet","d":"T","model_rack_4u":"4-HE-Rackserver (24 Schächte)","space_used":"{v} belegt","space_free":"{v} frei","space_total":"{v} gesamt","byte":"B"},"es":{"name":"Mini PC","off":"Apagado","idle":"Inactivo","running":"En marcha","busy":"Ocupado","hot":"Sobrecalentamiento","unavailable":"No disponible","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Descarga","up":"Subida","uptime":"Tiempo en marcha","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potencia","energy":"Energía","overheating":"Sobrecalentamiento","disk_full":"Disco casi lleno","ram_full":"Memoria saturada","d":"d","model_rack_4u":"Servidor rack 4U (24 bahías)","space_used":"{v} usados","space_free":"{v} libres","space_total":"{v} en total","byte":"B"},"fr":{"name":"Mini PC","off":"Éteint","idle":"Au repos","running":"En marche","busy":"Très sollicité","hot":"Surchauffe","unavailable":"Indisponible","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disque","down":"Réception","up":"Envoi","uptime":"Allumé depuis","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Puissance","energy":"Énergie","overheating":"Surchauffe","disk_full":"Disque presque plein","ram_full":"Mémoire saturée","d":"j","model_rack_4u":"Serveur rack 4U (24 baies)","space_used":"{v} utilisés","space_free":"{v} libres","space_total":"{v} au total","byte":"o"},"hu":{"name":"Mini PC","off":"Ki","idle":"Tétlen","running":"Fut","busy":"Elfoglalt","hot":"Túlmelegedés","unavailable":"Nem elérhető","cpu":"CPU","temp":"CPU hőm.","ram":"RAM","disk":"Lemez","down":"Letöltés","up":"Feltöltés","uptime":"Üzemidő","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Teljesítmény","energy":"Energia","overheating":"Túlmelegedés","disk_full":"Lemez majdnem tele","ram_full":"Memória telített","d":"n","model_rack_4u":"4U rackszerver (24 rekesz)","space_used":"{v} foglalt","space_free":"{v} szabad","space_total":"{v} összesen","byte":"B"},"it":{"name":"Mini PC","off":"Spento","idle":"Inattivo","running":"In funzione","busy":"Sotto carico","hot":"Surriscaldamento","unavailable":"Non disponibile","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Download","up":"Upload","uptime":"Uptime","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potenza","energy":"Energia","overheating":"Surriscaldamento","disk_full":"Disco quasi pieno","ram_full":"Memoria satura","d":"g","model_rack_4u":"Server rack 4U (24 vani)","space_used":"{v} usati","space_free":"{v} liberi","space_total":"{v} totali","byte":"B"},"nb":{"name":"Mini-PC","off":"Av","idle":"Inaktiv","running":"Kjører","busy":"Høy belastning","hot":"Overoppheting","unavailable":"Utilgjengelig","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Disk","down":"Ned","up":"Opp","uptime":"Oppetid","model_minisforum_x1":"Minisforum X1 (mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH …)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Effekt","energy":"Energi","overheating":"Overoppheting","disk_full":"Disken er nesten full","ram_full":"Minnet er fullt","d":"d","model_rack_4u":"4U-rackserver (24 plasser)","space_used":"{v} brukt","space_free":"{v} ledig","space_total":"{v} totalt","byte":"B"},"nl":{"name":"Mini-pc","off":"Uit","idle":"Inactief","running":"Actief","busy":"Zwaar belast","hot":"Oververhit","unavailable":"Niet beschikbaar","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Schijf","down":"Download","up":"Upload","uptime":"Uptime","model_minisforum_x1":"Minisforum X1 (mini-pc)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-pc)","model_home_assistant_green":"Home Assistant Green","power":"Vermogen","energy":"Energie","overheating":"Oververhitting","disk_full":"Schijf bijna vol","ram_full":"Geheugen vol","d":"d","model_rack_4u":"4U-rackserver (24 bays)","space_used":"{v} gebruikt","space_free":"{v} vrij","space_total":"{v} totaal","byte":"B"},"pl":{"name":"Mini PC","off":"Wył.","idle":"Bezczynny","running":"Pracuje","busy":"Zajęty","hot":"Przegrzanie","unavailable":"Niedostępny","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Dysk","down":"Pobieranie","up":"Wysyłanie","uptime":"Czas działania","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Moc","energy":"Energia","overheating":"Przegrzanie","disk_full":"Dysk prawie pełny","ram_full":"Pamięć przepełniona","d":"d","model_rack_4u":"Serwer rack 4U (24 zatoki)","space_used":"zajęte {v}","space_free":"wolne {v}","space_total":"łącznie {v}","byte":"B"},"pt-BR":{"name":"Mini PC","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Atividade elevada","hot":"Superaquecimento","unavailable":"Indisponível","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Download","up":"Upload","uptime":"Tempo de atividade","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potência","energy":"Energia","overheating":"Superaquecimento","disk_full":"Disco quase cheio","ram_full":"Memória saturada","d":"d","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_rack_4u":"Servidor rack 4U (24 baias)","space_used":"{v} usados","space_free":"{v} livres","space_total":"{v} no total","byte":"B"},"pt-PT":{"name":"Mini PC","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Atividade elevada","hot":"Sobreaquecimento","unavailable":"Indisponível","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disco","down":"Receção","up":"Envio","uptime":"Tempo de atividade","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Potência","energy":"Energia","overheating":"Sobreaquecimento","disk_full":"Disco quase cheio","ram_full":"Memória saturada","d":"d","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_rack_4u":"Servidor rack 4U (24 baías)","space_used":"{v} usados","space_free":"{v} livres","space_total":"{v} no total","byte":"B"},"ro":{"name":"Mini PC","off":"Oprit","idle":"Inactiv","running":"Pornit","busy":"Solicitat","hot":"Supraîncălzire","unavailable":"Indisponibil","cpu":"CPU","temp":"Temp. CPU","ram":"RAM","disk":"Disc","down":"Descărcare","up":"Încărcare","uptime":"Timp pornit","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Putere","energy":"Energie","overheating":"Supraîncălzire","disk_full":"Disc aproape plin","ram_full":"Memorie saturată","d":"z","model_rack_4u":"Server rack 4U (24 de locașuri)","space_used":"{v} utilizați","space_free":"{v} liberi","space_total":"{v} în total","byte":"B"},"ru":{"name":"Мини-ПК","off":"Выключен","idle":"Простой","running":"Работает","busy":"Нагружен","hot":"Перегрев","unavailable":"Недоступно","cpu":"ЦП","temp":"Темп. ЦП","ram":"ОЗУ","disk":"Диск","down":"Загрузка","up":"Отдача","uptime":"Аптайм","model_minisforum_x1":"Minisforum X1 (мини-ПК)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (мини-ПК)","model_home_assistant_green":"Home Assistant Green","power":"Мощность","energy":"Энергия","overheating":"Перегрев","disk_full":"Диск почти заполнен","ram_full":"Память переполнена","d":"д","model_rack_4u":"Стоечный сервер 4U (24 отсека)","space_used":"занято {v}","space_free":"свободно {v}","space_total":"всего {v}","byte":"B"},"sr":{"name":"Мини PC","off":"Искључено","idle":"Мировање","running":"У раду","busy":"Заузето","hot":"Прегревање","unavailable":"Недоступно","cpu":"CPU","temp":"Темп. CPU-а","ram":"RAM","disk":"Диск","down":"Преузимање","up":"Отпремање","uptime":"Време непрекидног рада","model_minisforum_x1":"Minisforum X1 (мини PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (мини PC)","model_home_assistant_green":"Home Assistant Green","power":"Снага","energy":"Енергија","overheating":"Прегревање","disk_full":"Диск скоро пун","ram_full":"Меморија попуњена","d":"д","model_rack_4u":"Рек сервер 4U (24 лежишта)","space_used":"заузето {v}","space_free":"слободно {v}","space_total":"укупно {v}","byte":"B"},"sr-Latn":{"name":"Mini PC","off":"Isključeno","idle":"Mirovanje","running":"U radu","busy":"Zauzeto","hot":"Pregrevanje","unavailable":"Nedostupno","cpu":"CPU","temp":"Temp. CPU-a","ram":"RAM","disk":"Disk","down":"Preuzimanje","up":"Otpremanje","uptime":"Vreme neprekidnog rada","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Snaga","energy":"Energija","overheating":"Pregrevanje","disk_full":"Disk skoro pun","ram_full":"Memorija popunjena","d":"d","model_rack_4u":"Rek server 4U (24 ležišta)","space_used":"zauzeto {v}","space_free":"slobodno {v}","space_total":"ukupno {v}","byte":"B"},"sv":{"name":"Mini-PC","off":"Av","idle":"Inaktiv","running":"Körs","busy":"Upptagen","hot":"Överhettning","unavailable":"Otillgänglig","cpu":"CPU","temp":"CPU-temp.","ram":"RAM","disk":"Disk","down":"Nedladdning","up":"Uppladdning","uptime":"Drifttid","model_minisforum_x1":"Minisforum X1 (mini-PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini-PC)","model_home_assistant_green":"Home Assistant Green","power":"Effekt","energy":"Energi","overheating":"Överhettning","disk_full":"Disken nästan full","ram_full":"Minnet fullt","d":"d","model_rack_4u":"4U-rackserver (24 platser)","space_used":"{v} använt","space_free":"{v} ledigt","space_total":"{v} totalt","byte":"B"},"tr":{"name":"Mini PC","off":"Kapalı","idle":"Boşta","running":"Çalışıyor","busy":"Meşgul","hot":"Aşırı ısınıyor","unavailable":"Kullanılamıyor","cpu":"CPU","temp":"CPU sıc.","ram":"RAM","disk":"Disk","down":"İndirme","up":"Yükleme","uptime":"Çalışma süresi","model_minisforum_x1":"Minisforum X1 (mini PC)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (mini PC)","model_home_assistant_green":"Home Assistant Green","power":"Güç","energy":"Enerji","overheating":"Aşırı ısınıyor","disk_full":"Disk neredeyse dolu","ram_full":"Bellek dolu","d":"g","model_rack_4u":"4U raf sunucusu (24 yuva)","space_used":"{v} kullanılan","space_free":"{v} boş","space_total":"{v} toplam","byte":"B"},"uk":{"name":"Міні-ПК","off":"Вимк.","idle":"Очікування","running":"Працює","busy":"Зайнятий","hot":"Перегрів","unavailable":"Недоступно","cpu":"ЦП","temp":"Темп. ЦП","ram":"ОЗП","disk":"Диск","down":"Завантаження","up":"Вивантаження","uptime":"Час роботи","model_minisforum_x1":"Minisforum X1 (міні-ПК)","model_mac_mini":"Mac mini","model_lenovo_m720s":"Lenovo ThinkCentre M720s SFF","model_lenovo_m920q":"Lenovo ThinkCentre M920q Tiny","model_lenovo_m715q":"Lenovo ThinkCentre M715q Tiny","model_intel_nuc":"Intel NUC 7 (NUC7i3BNH…)","model_hp_prodesk_600_g3":"HP ProDesk 600 G3 Desktop Mini","model_dell_optiplex_7060_micro":"Dell OptiPlex 7060 Micro","model_bmax_b9":"BMAX B9 Max (міні-ПК)","model_home_assistant_green":"Home Assistant Green","power":"Потужність","energy":"Енергія","overheating":"Перегрів","disk_full":"Диск майже повний","ram_full":"Пам'ять переповнена","d":"д","model_rack_4u":"Стійковий сервер 4U (24 відсіки)","space_used":"зайнято {v}","space_free":"вільно {v}","space_total":"усього {v}","byte":"B"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const IMG = window.__acImg("mini-pc",0);

  // Photo détourée du Minisforum X1 (fond transparent, 440 × 317)
  const IMG_X1 = window.__acImg("mini-pc",1);

  // Photo du Mac mini (aluminium, vue de face, fond transparent, 440 × 148)
  const IMG_MACMINI = window.__acImg("mini-pc",2);

  // Modèles : photo + géométrie dans la scène 300 × 180 (photo x, y, largeur, hauteur ; halo, ombre, câble, chaleur, air des ouïes,
  // bouton d'alimentation [cx, cy, r] ou null, voyant [cx, cy])
  const MODELS = {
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
  };
  // liste de capteurs : 'sensor.x', ['sensor.x', …] ou [{ entity, name, max }]
  const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => (typeof x === 'string' ? { entity: x } : x)).filter((x) => x && typeof x.entity === 'string' && x.entity);
  // volumes de stockage : comme asList, avec l'espace facultatif (used, available, total) ; sans capteur en %, le premier capteur d'espace sert de repère
  const asVols = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => (typeof x === 'string' ? { entity: x } : x)).filter((x) => x && typeof x === 'object')
    .map((x) => ({ ...x, pct: x.entity, entity: x.entity || x.used || x.available || x.total, space: !!(x.used || x.available || x.total) })).filter((x) => typeof x.entity === 'string');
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
`;

  /* Photo de 360 × 238 px réduite à 220 de large, posée en (30, 26) : px photo × 0,611 + décalage */
  const SVG = (label, M) => `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <defs>
  <radialGradient id="mp-aura"><stop offset="0" stop-color="#2f9bff" stop-opacity=".55"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="mp-shadow"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="mp-glint" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="mp-gcpu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#00b3ff"/><stop offset="1" stop-color="#7c4dff"/></linearGradient>
  <linearGradient id="mp-gram" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#00e5a0"/><stop offset="1" stop-color="#00b3ff"/></linearGradient>
  <linearGradient id="mp-gdsk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffc400"/><stop offset="1" stop-color="#ff6d00"/></linearGradient>
  <mask id="mp-sil" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="180"><image href="${M.img}" x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}"/></mask>
  <clipPath id="mp-gclip"><rect x="252" y="40" width="9" height="80" rx="4.5"/><rect x="268" y="40" width="9" height="80" rx="4.5"/><rect x="284" y="40" width="9" height="80" rx="4.5"/></clipPath>
 </defs>
 <ellipse class="aura" cx="${M.aura[0]}" cy="${M.aura[1]}" rx="${M.aura[2]}" ry="${M.aura[3]}" fill="url(#mp-aura)"/>
 <ellipse cx="${M.shadow[0]}" cy="${M.shadow[1]}" rx="${M.shadow[2]}" ry="${M.shadow[3]}" fill="url(#mp-shadow)"/>
 <!-- câble réseau vers Internet -->
 <path class="cable" d="${M.cable}"/>
 <path class="pk d" d="${M.cableRev}"/>
 <path class="pk u" d="${M.cable}"/>
 <g class="globe"><circle cx="214" cy="12" r="7"/><ellipse cx="214" cy="12" rx="3" ry="7"/><path d="M207 12 H221 M208.5 8 H219.5 M208.5 16 H219.5"/></g>
 <g class="heat">${M.heat.map((d) => `<path d="${d}"/>`).join('')}</g>
 <g class="air">${M.air.map((d) => `<path d="${d}"/>`).join('')}</g>
 <image class="photo" href="${M.img}" x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}"/>
 <g mask="url(#mp-sil)"><g transform="skewX(-20)"><rect class="glint" x="0" y="0" width="70" height="180" fill="url(#mp-glint)"/></g></g>
 ${M.pwr ? `<circle class="pwr" cx="${M.pwr[0]}" cy="${M.pwr[1]}" r="${M.pwr[2]}"${M.pwrColor ? ` style="--mp-blue:${M.pwrColor}"` : ''}/>` : ''}
 ${M.led ? `<circle class="led" cx="${M.led[0]}" cy="${M.led[1]}" r="1.1"/>` : ''}${M.green ? `<circle class="grn" cx="${M.green[0]}" cy="${M.green[1]}" r="1"/>` : ''}
 ${(M.bays || []).map(([x, y], i) => `<ellipse class="bay" cx="${x}" cy="${y}" rx=".8" ry="1.1" style="animation-delay:-${((i * 0.77) % 2.8).toFixed(2)}s"/>`).join('')}
 <!-- jauges -->
 <g class="gauges">
  <g class="g-cpu"><rect class="gb" x="252" y="40" width="9" height="80" rx="4.5"/><rect class="gf" x="252" y="40" width="9" height="80" rx="4.5"/></g>
  <g class="g-ram"><rect class="gb" x="268" y="40" width="9" height="80" rx="4.5"/><rect class="gf" x="268" y="40" width="9" height="80" rx="4.5"/></g>
  <g class="g-dsk"><rect class="gb" x="284" y="40" width="9" height="80" rx="4.5"/><rect class="gf" x="284" y="40" width="9" height="80" rx="4.5"/></g>
  <g clip-path="url(#mp-gclip)"><rect class="gscan" x="250" y="118" width="42" height="3"/></g>
  <text class="gl" x="256.5" y="130">CPU</text><text class="gl" x="272.5" y="130">RAM</text><text class="gl" x="288.5" y="130">SSD</text>
  <text class="gv" id="mp-vcpu" x="256.5" y="36">--</text><text class="gv" id="mp-vram" x="272.5" y="36">--</text><text class="gv" id="mp-vdsk" x="288.5" y="36">--</text>
 </g>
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
    static get deviceRules() {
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
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _watts(id) { const v = this._num(id); if (isNaN(v)) return NaN; return this._unit(id, 'W').toLowerCase() === 'kw' ? v * 1000 : v; }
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
      const u = this._unit(id, 's').toLowerCase();
      return v * (/^d/.test(u) ? 86400 : /^h/.test(u) ? 3600 : /^min/.test(u) ? 60 : 1);
    }
    _dur(sec) {
      if (isNaN(sec)) return '--';
      const d = Math.floor(sec / 86400), h = Math.floor((sec % 86400) / 3600), m = Math.floor((sec % 3600) / 60);
      return d ? `${d} ${this._t('d')} ${h} h` : h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="mptitle"></div><div class="badge" id="mpbadge"></div></div>
        ${SVG(this._c.name || this._t('name'), modelOf(this._c))}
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
      const c = this._c, s = this._st(c.entity);
      const cpu = this._num(c.entity_cpu), ram = this._num(c.entity_ram), name = (x) => { const s2 = this._st(x.entity); return String(x.name || (s2 && s2.attributes && s2.attributes.friendly_name) || x.entity); };
      // volumes : la jauge et l'alerte suivent le plus rempli
      const vols = asVols(c.entity_disk).map((x) => { const sp = this._space(x), v = this._num(x.pct); return { ...x, name: name(x), v: isNaN(v) ? sp.pct : v, text: sp.text }; }), full = vols.filter((x) => !isNaN(x.v)).sort((a, b) => b.v - a.v)[0], dsk = full ? full.v : NaN;
      // sondes : seuil propre à chacune (max, facultatif, dans l'unité d'affichage)
      const temps = asList(c.entity_temps).map((x) => { const t = this._temp(x.entity); return { ...x, name: name(x), v: t.v, unit: t.unit, bad: Number(x.max) > 0 && t.v >= Number(x.max) }; }).filter((x) => !isNaN(x.v));
      const tp = this._temp(c.entity_cpu_temp), pw = this._watts(c.entity_power);
      const raw = s ? String(s.state).toLowerCase() : '';
      let st;
      if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s && /^(off|not_home|offline|down|false|stopped)$/.test(raw)) st = 'off';
      else if (!s && !isNaN(pw) && pw < Number(c.off_threshold) && isNaN(cpu)) st = 'off';
      else if (!s && c.entity_cpu && isNaN(cpu)) st = 'unavailable';
      else st = 'running';
      const alerts = [];
      if (st === 'running') {
        if (!isNaN(tp.v) && tp.v >= this._tlim('temp_max', 85)) { st = 'hot'; alerts.push('overheating'); }
        else if (!isNaN(cpu) && cpu >= Number(c.cpu_busy)) st = 'busy';
        else if (!isNaN(cpu) && cpu < 8) st = 'idle';
      }
      if (st !== 'off' && st !== 'unavailable') {
        if (!isNaN(dsk) && dsk >= Number(c.disk_max)) alerts.push('disk_full');
        temps.filter((x) => x.bad).forEach((x) => alerts.push(`${x.name} : ${this._fmt(x.v, 0)} ${x.unit}`));
        if (!isNaN(ram) && ram >= Number(c.ram_max)) alerts.push('ram_full');
      }
      return { st, cpu, ram, dsk, tp, pw, alerts, vols, full, temps };
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, cpu, ram, dsk, tp, pw, alerts, vols, full, temps } = this._compute(), multi = vols.length > 1, bars = multi || vols.some((x) => x.space);
      const on = st !== 'off' && st !== 'unavailable';
      const clamp = (x) => Math.max(0, Math.min(1, isNaN(x) ? 0 : x));
      // débits en Mbit/s, intensité sur une échelle log (1 kbit/s → 0, 1 Gbit/s → 1)
      const dn = toMbit(this._num(c.entity_net_down), this._unit(c.entity_net_down)), upr = toMbit(this._num(c.entity_net_up), this._unit(c.entity_net_up));
      const lvl = (m) => (isNaN(m) || m <= 0.001 ? 0 : clamp((Math.log10(m) + 3) / 6));
      const nd = lvl(dn), nu = lvl(upr), net = on && (nd > 0 || nu > 0);
      card.className = `${st}${net ? ' on-net' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      const set = (k, v) => card.style.setProperty(k, v);
      set('--cpu', on ? clamp(cpu / 100).toFixed(3) : 0); set('--ram', clamp(ram / 100).toFixed(3)); set('--dsk', clamp(dsk / 100).toFixed(3));
      set('--spd', `${(2.4 - clamp(cpu / 100) * 1.9).toFixed(2)}s`);
      set('--net-d', nd.toFixed(2)); set('--net-u', nu.toFixed(2));
      set('--sd', `${(2.2 - nd * 1.8).toFixed(2)}s`); set('--su', `${(2.2 - nu * 1.8).toFixed(2)}s`);
      const pct = (v) => (isNaN(v) ? '--' : `${Math.round(v)}`);
      r.getElementById('mp-vcpu').textContent = pct(cpu); r.getElementById('mp-vram').textContent = pct(ram); r.getElementById('mp-vdsk').textContent = pct(dsk);
      r.querySelector('.g-ram .gf').classList.toggle('bad', alerts.includes('ram_full'));
      r.querySelector('.g-dsk .gf').classList.toggle('bad', alerts.includes('disk_full'));
      r.querySelector('.g-cpu .gf').classList.toggle('bad', st === 'hot');

      r.getElementById('mptitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('mpbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('mpalert'); al.textContent = alerts.map((a) => this._t(a) + (a === 'disk_full' && multi ? ` : ${full.name}` : '')).join(' · '); al.classList.toggle('on', alerts.length > 0);

      const fmtNet = (id) => fmtRate(this._num(id), this._unit(id, ''), window.applianceLocale(this._c, this._hass));
      const V = {
        cpu: [this._fmt(cpu, 0), '%'], temp: [this._fmt(tp.v, 0), tp.unit], ram: [this._fmt(ram, 0), '%'], disk: [this._fmt(dsk, 0), '%'],
        down: fmtNet(c.entity_net_down), up: fmtNet(c.entity_net_up), uptime: [this._dur(this._uptimeSec(c.entity_uptime)), ''],
        power: [this._fmt(pw, 0), 'W'], energy: [this._fmt(this._num(c.entity_energy), 2), this._unit(c.entity_energy, 'kWh')],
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
          this._c = e.detail.value;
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
        ent('entity'), ent('entity_cpu', 'sensor'), ent('entity_cpu_temp', 'sensor'), ent('entity_ram', 'sensor'),
        // un ou plusieurs volumes ; avec des noms ou l'espace ({ entity, name, used, available, total }), la liste s'édite en YAML
        { name: 'entity_disk', selector: [].concat(this._c.entity_disk || []).some((x) => typeof x !== 'string') ? { object: {} } : { entity: { domain: 'sensor', multiple: true } } },
        { name: 'entity_temps', selector: { object: {} } },
        ent('entity_net_down', 'sensor'), ent('entity_net_up', 'sensor'), ent('entity_uptime', 'sensor'), ent('entity_power', 'sensor'), ent('entity_energy', 'sensor'),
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
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name, this._hass);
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
