/* Carte « NAS » — custom:appliance-nas-card (photos détourées : Synology DS423+ / DS925+, TerraMaster F4-423 / F4-425, UGREEN DXP4800 Plus / iDX6011 Pro / DH2300 / DXP2800, QNAP TS-251+ / TS-253, Synology DS223 / DS224+ / DS1525+, Asustor 2 / 4 / 6 baies, WD My Cloud EX2 Ultra)
 * Intégrations Synology DSM, TerraMaster TNAS et Unraid (UGREEN) : un ou plusieurs volumes, 4 ou 6 disques (état ou capteur « problème » + température),
 * 2 SSD NVMe facultatifs, CPU, RAM, température, débits,
 * sécurité, mise à jour DSM. Animations : LED des disques qui clignotent selon l'activité, faisceau
 * de lecture qui balaie les baies, paquets qui volent vers l'anneau du volume (écriture) ou en
 * repartent (lecture), baie en défaut qui pulse en rouge, LED STATUS orange qui clignote en alerte,
 * bouton bleu qui respire, chaleur au-dessus du boîtier en surchauffe.
 * États : off, idle, running, busy, warning, unavailable.
 */
(() => {
  const TAG = 'appliance-nas-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"model_generic_1":"Generic NAS (1 bay)","model_generic_2":"Generic NAS (2 bays)","model_generic_4":"Generic NAS (4 bays)","model_generic_5":"Generic NAS (5 bays)","model_generic_6":"Generic NAS (6 bays)","model_generic_8":"Generic NAS (8 bays)","model_generic_12":"Generic NAS (12 bays)","name":"NAS","off":"Off","idle":"Idle","running":"Running","busy":"Active","warning":"Warning","unavailable":"Unavailable","volume":"Volume","free":"Free space","go":"GB","to":"TB","uptime":"Uptime","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperature","disks":"Disks","disk":"Disk","down":"Download","up":"Upload","power":"Power","volume_alert":"Volume degraded","drive_alert":"Disk {n}: problem","hot":"Overheating","volume_full":"Volume almost full","security":"Security warning","update":"⬆ DSM update available","model_synology_ds423":"Synology DS423+ (4 bays)","model_synology_ds925":"Synology DS925+ (4 bays)","model_terramaster_f4_423":"TerraMaster F4-423 (4 bays)","model_terramaster_f4_425":"TerraMaster F4-425 (4 bays)","model_terramaster_f6_424":"TerraMaster F6-424 (6 bays)","model_qnap_ts251":"QNAP TS-251+ (2 bays)","model_qnap_ts253":"QNAP TS-253 (2 bays)","model_qnap_ts453b":"QNAP TS-453B (4 bays)","model_asustor_2bay":"Asustor NAS (2 bays)","model_asustor_4bay":"Asustor NAS (4 bays)","model_asustor_6bay":"Asustor NAS (6 bays)","model_synology_ds1525":"Synology DS1525+ (5 bays)","model_synology_ds223":"Synology DS223 (2 bays)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 bays)","model_synology_ds211j":"Synology DS211j (2 bays)","model_ugreen_dh2300":"UGREEN DH2300 (2 bays)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 bays)","model_synology_ds224":"Synology DS224+ (2 bays)","model_synology_ds1812":"Synology DS1812+ (8 bays)","model_synology_ds2419":"Synology DS2419+II (12 bays)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 bays)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 bays)","model_ugreen_idx6011":"UGREEN iDX6011 (6 bays)","parity_alert":"Parity invalid","flash_alert":"USB flash: problem","nvme_alert":"SSD {n}: problem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 bays)","pool_error":"Storage error","pool_filesystem":"File system problem","pool_bad_blocks":"Bad blocks on the disks","pool_at_risk":"Data at risk"},"cs":{"model_generic_1":"Obecné NAS (1 pozice)","model_generic_2":"Obecné NAS (2 pozice)","model_generic_4":"Obecné NAS (4 pozice)","model_generic_5":"Obecné NAS (5 pozic)","model_generic_6":"Obecné NAS (6 pozic)","model_generic_8":"Obecné NAS (8 pozic)","model_generic_12":"Obecné NAS (12 pozic)","name":"NAS","off":"Vypnuto","idle":"Nečinný","running":"Běží","busy":"Aktivní","warning":"Varování","unavailable":"Nedostupné","volume":"Svazek","free":"Volné místo","go":"GB","to":"TB","uptime":"Doba běhu","d":"d","cpu":"CPU","ram":"RAM","temp":"Teplota","disks":"Disky","disk":"Disk","down":"Stahování","up":"Odesílání","power":"Výkon","volume_alert":"Svazek je degradovaný","drive_alert":"Disk {n}: problém","hot":"Přehřívání","volume_full":"Svazek téměř plný","security":"Varování zabezpečení","update":"⬆ K dispozici aktualizace DSM","model_synology_ds423":"Synology DS423+ (4 pozice)","model_synology_ds925":"Synology DS925+ (4 pozice)","model_terramaster_f4_423":"TerraMaster F4-423 (4 pozice)","model_terramaster_f4_425":"TerraMaster F4-425 (4 pozice)","model_terramaster_f6_424":"TerraMaster F6-424 (6 pozic)","model_qnap_ts251":"QNAP TS-251+ (2 pozice)","model_qnap_ts253":"QNAP TS-253 (2 pozice)","model_qnap_ts453b":"QNAP TS-453B (4 pozice)","model_asustor_2bay":"Asustor NAS (2 pozice)","model_asustor_4bay":"Asustor NAS (4 pozice)","model_asustor_6bay":"Asustor NAS (6 pozic)","model_synology_ds1525":"Synology DS1525+ (5 pozic)","model_synology_ds223":"Synology DS223 (2 pozice)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 pozice)","model_synology_ds211j":"Synology DS211j (2 pozice)","model_ugreen_dh2300":"UGREEN DH2300 (2 pozice)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 pozice)","model_synology_ds224":"Synology DS224+ (2 pozice)","model_synology_ds1812":"Synology DS1812+ (8 pozic)","model_synology_ds2419":"Synology DS2419+II (12 pozic)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 pozice)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 pozic)","model_ugreen_idx6011":"UGREEN iDX6011 (6 pozic)","parity_alert":"Neplatná parita","flash_alert":"USB flash: problém","nvme_alert":"SSD {n}: problém","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 pozice)","pool_error":"Chyba úložiště","pool_filesystem":"Problém souborového systému","pool_bad_blocks":"Vadné bloky na discích","pool_at_risk":"Data v ohrožení"},"da":{"model_generic_1":"Generisk NAS (1 slot)","model_generic_2":"Generisk NAS (2 slots)","model_generic_4":"Generisk NAS (4 slots)","model_generic_5":"Generisk NAS (5 slots)","model_generic_6":"Generisk NAS (6 slots)","model_generic_8":"Generisk NAS (8 slots)","model_generic_12":"Generisk NAS (12 slots)","name":"NAS","off":"Slukket","idle":"Inaktiv","running":"Kører","busy":"Aktiv","warning":"Advarsel","unavailable":"Utilgængelig","volume":"Volumen","free":"Ledig plads","go":"GB","to":"TB","uptime":"Oppetid","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatur","disks":"Diske","disk":"Disk","down":"Download","up":"Upload","power":"Effekt","volume_alert":"Volumen degraderet","drive_alert":"Disk {n}: problem","hot":"Overophedning","volume_full":"Volumen næsten fuld","security":"Sikkerhedsadvarsel","update":"⬆ DSM-opdatering tilgængelig","model_synology_ds423":"Synology DS423+ (4 båse)","model_synology_ds925":"Synology DS925+ (4 båse)","model_terramaster_f4_423":"TerraMaster F4-423 (4 båse)","model_terramaster_f4_425":"TerraMaster F4-425 (4 båse)","model_terramaster_f6_424":"TerraMaster F6-424 (6 båse)","model_qnap_ts251":"QNAP TS-251+ (2 båse)","model_qnap_ts253":"QNAP TS-253 (2 båse)","model_qnap_ts453b":"QNAP TS-453B (4 båse)","model_asustor_2bay":"Asustor NAS (2 slots)","model_asustor_4bay":"Asustor NAS (4 slots)","model_asustor_6bay":"Asustor NAS (6 slots)","model_synology_ds1525":"Synology DS1525+ (5 slots)","model_synology_ds223":"Synology DS223 (2 båse)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 båse)","model_synology_ds211j":"Synology DS211j (2 båse)","model_ugreen_dh2300":"UGREEN DH2300 (2 båse)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 båse)","model_synology_ds224":"Synology DS224+ (2 båse)","model_synology_ds1812":"Synology DS1812+ (8 båse)","model_synology_ds2419":"Synology DS2419+II (12 båse)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 båse)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 båse)","model_ugreen_idx6011":"UGREEN iDX6011 (6 båse)","parity_alert":"Paritet ugyldig","flash_alert":"USB-flash: problem","nvme_alert":"SSD {n}: problem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 båse)","pool_error":"Lagerfejl","pool_filesystem":"Problem med filsystemet","pool_bad_blocks":"Dårlige blokke på diskene","pool_at_risk":"Data i fare"},"de":{"model_generic_1":"Allgemeines NAS (1 Schacht)","model_generic_2":"Allgemeines NAS (2 Schächte)","model_generic_4":"Allgemeines NAS (4 Schächte)","model_generic_5":"Allgemeines NAS (5 Schächte)","model_generic_6":"Allgemeines NAS (6 Schächte)","model_generic_8":"Allgemeines NAS (8 Schächte)","model_generic_12":"Allgemeines NAS (12 Schächte)","name":"NAS","off":"Aus","idle":"Leerlauf","running":"Läuft","busy":"Sehr aktiv","warning":"Warnung","unavailable":"Nicht verfügbar","volume":"Volume","free":"Freier Speicher","go":"GB","to":"TB","uptime":"Laufzeit","d":"T","cpu":"CPU","ram":"RAM","temp":"Temperatur","disks":"Festplatten","disk":"Festplatte","down":"Download","up":"Upload","power":"Leistung","volume_alert":"Volume beeinträchtigt","drive_alert":"Festplatte {n}: Problem","hot":"Überhitzung","volume_full":"Volume fast voll","security":"Sicherheitswarnung","update":"⬆ DSM-Update verfügbar","model_synology_ds423":"Synology DS423+ (4 Schächte)","model_synology_ds925":"Synology DS925+ (4 Schächte)","model_terramaster_f4_423":"TerraMaster F4-423 (4 Schächte)","model_terramaster_f4_425":"TerraMaster F4-425 (4 Schächte)","model_terramaster_f6_424":"TerraMaster F6-424 (6 Schächte)","model_qnap_ts251":"QNAP TS-251+ (2 Schächte)","model_qnap_ts253":"QNAP TS-253 (2 Schächte)","model_qnap_ts453b":"QNAP TS-453B (4 Schächte)","model_asustor_2bay":"Asustor-NAS (2 Schächte)","model_asustor_4bay":"Asustor-NAS (4 Schächte)","model_asustor_6bay":"Asustor-NAS (6 Schächte)","model_synology_ds1525":"Synology DS1525+ (5 Schächte)","model_synology_ds223":"Synology DS223 (2 Schächte)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 Schächte)","model_synology_ds211j":"Synology DS211j (2 Schächte)","model_ugreen_dh2300":"UGREEN DH2300 (2 Schächte)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 Schächte)","model_synology_ds224":"Synology DS224+ (2 Schächte)","model_synology_ds1812":"Synology DS1812+ (8 Schächte)","model_synology_ds2419":"Synology DS2419+II (12 Schächte)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 Schächte)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 Schächte)","model_ugreen_idx6011":"UGREEN iDX6011 (6 Schächte)","parity_alert":"Parität ungültig","flash_alert":"USB-Stick: Problem","nvme_alert":"SSD {n}: Problem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 Schächte)","pool_error":"Speicherfehler","pool_filesystem":"Problem mit dem Dateisystem","pool_bad_blocks":"Defekte Blöcke auf den Festplatten","pool_at_risk":"Daten gefährdet"},"es":{"model_generic_1":"NAS genérico (1 bahía)","model_generic_2":"NAS genérico (2 bahías)","model_generic_4":"NAS genérico (4 bahías)","model_generic_5":"NAS genérico (5 bahías)","model_generic_6":"NAS genérico (6 bahías)","model_generic_8":"NAS genérico (8 bahías)","model_generic_12":"NAS genérico (12 bahías)","name":"NAS","off":"Apagado","idle":"Inactivo","running":"En marcha","busy":"Activo","warning":"Aviso","unavailable":"No disponible","volume":"Volumen","free":"Espacio libre","go":"GB","to":"TB","uptime":"Tiempo en marcha","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatura","disks":"Discos","disk":"Disco","down":"Descarga","up":"Subida","power":"Potencia","volume_alert":"Volumen degradado","drive_alert":"Disco {n}: problema","hot":"Sobrecalentamiento","volume_full":"Volumen casi lleno","security":"Aviso de seguridad","update":"⬆ Actualización de DSM disponible","model_synology_ds423":"Synology DS423+ (4 bahías)","model_synology_ds925":"Synology DS925+ (4 bahías)","model_terramaster_f4_423":"TerraMaster F4-423 (4 bahías)","model_terramaster_f4_425":"TerraMaster F4-425 (4 bahías)","model_terramaster_f6_424":"TerraMaster F6-424 (6 bahías)","model_qnap_ts251":"QNAP TS-251+ (2 bahías)","model_qnap_ts253":"QNAP TS-253 (2 bahías)","model_qnap_ts453b":"QNAP TS-453B (4 bahías)","model_asustor_2bay":"NAS Asustor (2 bahías)","model_asustor_4bay":"NAS Asustor (4 bahías)","model_asustor_6bay":"NAS Asustor (6 bahías)","model_synology_ds1525":"Synology DS1525+ (5 bahías)","model_synology_ds223":"Synology DS223 (2 bahías)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 bahías)","model_synology_ds211j":"Synology DS211j (2 bahías)","model_ugreen_dh2300":"UGREEN DH2300 (2 bahías)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 bahías)","model_synology_ds224":"Synology DS224+ (2 bahías)","model_synology_ds1812":"Synology DS1812+ (8 bahías)","model_synology_ds2419":"Synology DS2419+II (12 bahías)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 bahías)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 bahías)","model_ugreen_idx6011":"UGREEN iDX6011 (6 bahías)","parity_alert":"Paridad no válida","flash_alert":"USB flash: problema","nvme_alert":"SSD {n}: problema","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 bahías)","pool_error":"Error de almacenamiento","pool_filesystem":"Problema del sistema de archivos","pool_bad_blocks":"Bloques defectuosos en los discos","pool_at_risk":"Datos en riesgo"},"fr":{"model_generic_1":"NAS générique (1 baie)","model_generic_2":"NAS générique (2 baies)","model_generic_4":"NAS générique (4 baies)","model_generic_5":"NAS générique (5 baies)","model_generic_6":"NAS générique (6 baies)","model_generic_8":"NAS générique (8 baies)","model_generic_12":"NAS générique (12 baies)","name":"NAS","off":"Éteint","idle":"Au repos","running":"En marche","busy":"Très actif","warning":"Alerte","unavailable":"Indisponible","volume":"Volume","free":"Espace libre","go":"Go","to":"To","uptime":"Allumé depuis","d":"j","cpu":"CPU","ram":"RAM","temp":"Température","disks":"Disques","disk":"Disque","down":"Réception","up":"Envoi","power":"Puissance","volume_alert":"Volume dégradé","drive_alert":"Disque {n} : problème","hot":"Surchauffe","volume_full":"Volume presque plein","security":"Alerte de sécurité","update":"⬆ Mise à jour DSM disponible","model_synology_ds423":"Synology DS423+ (4 baies)","model_synology_ds925":"Synology DS925+ (4 baies)","model_terramaster_f4_423":"TerraMaster F4-423 (4 baies)","model_terramaster_f4_425":"TerraMaster F4-425 (4 baies)","model_terramaster_f6_424":"TerraMaster F6-424 (6 baies)","model_qnap_ts251":"QNAP TS-251+ (2 baies)","model_qnap_ts253":"QNAP TS-253 (2 baies)","model_qnap_ts453b":"QNAP TS-453B (4 baies)","model_asustor_2bay":"NAS Asustor (2 baies)","model_asustor_4bay":"NAS Asustor (4 baies)","model_asustor_6bay":"NAS Asustor (6 baies)","model_synology_ds1525":"Synology DS1525+ (5 baies)","model_synology_ds223":"Synology DS223 (2 baies)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 baies)","model_synology_ds211j":"Synology DS211j (2 baies)","model_ugreen_dh2300":"UGREEN DH2300 (2 baies)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 baies)","model_synology_ds224":"Synology DS224+ (2 baies)","model_synology_ds1812":"Synology DS1812+ (8 baies)","model_synology_ds2419":"Synology DS2419+II (12 baies)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 baies)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 baies)","model_ugreen_idx6011":"UGREEN iDX6011 (6 baies)","parity_alert":"Parité invalide","flash_alert":"Clé USB flash : problème","nvme_alert":"SSD {n} : problème","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 baies)","pool_error":"Erreur de stockage","pool_filesystem":"Problème du système de fichiers","pool_bad_blocks":"Secteurs défectueux sur les disques","pool_at_risk":"Données en danger"},"hu":{"model_generic_1":"Általános NAS (1 helyes)","model_generic_2":"Általános NAS (2 helyes)","model_generic_4":"Általános NAS (4 helyes)","model_generic_5":"Általános NAS (5 helyes)","model_generic_6":"Általános NAS (6 helyes)","model_generic_8":"Általános NAS (8 helyes)","model_generic_12":"Általános NAS (12 helyes)","name":"NAS","off":"Ki","idle":"Tétlen","running":"Fut","busy":"Aktív","warning":"Figyelmeztetés","unavailable":"Nem elérhető","volume":"Kötet","free":"Szabad hely","go":"GB","to":"TB","uptime":"Üzemidő","d":"n","cpu":"CPU","ram":"RAM","temp":"Hőmérséklet","disks":"Lemezek","disk":"Lemez","down":"Letöltés","up":"Feltöltés","power":"Teljesítmény","volume_alert":"Kötet sérült","drive_alert":"Lemez {n}: probléma","hot":"Túlmelegedés","volume_full":"Kötet majdnem tele","security":"Biztonsági figyelmeztetés","update":"⬆ DSM frissítés elérhető","model_synology_ds423":"Synology DS423+ (4 rekesz)","model_synology_ds925":"Synology DS925+ (4 rekesz)","model_terramaster_f4_423":"TerraMaster F4-423 (4 rekesz)","model_terramaster_f4_425":"TerraMaster F4-425 (4 rekesz)","model_terramaster_f6_424":"TerraMaster F6-424 (6 rekesz)","model_qnap_ts251":"QNAP TS-251+ (2 rekesz)","model_qnap_ts253":"QNAP TS-253 (2 rekesz)","model_qnap_ts453b":"QNAP TS-453B (4 rekesz)","model_asustor_2bay":"Asustor NAS (2 helyes)","model_asustor_4bay":"Asustor NAS (4 helyes)","model_asustor_6bay":"Asustor NAS (6 helyes)","model_synology_ds1525":"Synology DS1525+ (5 helyes)","model_synology_ds223":"Synology DS223 (2 rekesz)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 rekesz)","model_synology_ds211j":"Synology DS211j (2 rekesz)","model_ugreen_dh2300":"UGREEN DH2300 (2 rekesz)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 rekesz)","model_synology_ds224":"Synology DS224+ (2 rekesz)","model_synology_ds1812":"Synology DS1812+ (8 rekesz)","model_synology_ds2419":"Synology DS2419+II (12 rekesz)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 rekesz)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 rekesz)","model_ugreen_idx6011":"UGREEN iDX6011 (6 rekesz)","parity_alert":"Paritás érvénytelen","flash_alert":"USB flash: probléma","nvme_alert":"SSD {n}: probléma","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 rekesz)","pool_error":"Tárhelyhiba","pool_filesystem":"Fájlrendszerhiba","pool_bad_blocks":"Hibás blokkok a lemezeken","pool_at_risk":"Veszélyben lévő adatok"},"it":{"model_generic_1":"NAS generico (1 alloggiamento)","model_generic_2":"NAS generico (2 alloggiamenti)","model_generic_4":"NAS generico (4 alloggiamenti)","model_generic_5":"NAS generico (5 alloggiamenti)","model_generic_6":"NAS generico (6 alloggiamenti)","model_generic_8":"NAS generico (8 alloggiamenti)","model_generic_12":"NAS generico (12 alloggiamenti)","name":"NAS","off":"Spento","idle":"Inattivo","running":"In funzione","busy":"Molto attivo","warning":"Avviso","unavailable":"Non disponibile","volume":"Volume","free":"Spazio libero","go":"GB","to":"TB","uptime":"Uptime","d":"g","cpu":"CPU","ram":"RAM","temp":"Temperatura","disks":"Dischi","disk":"Disco","down":"Download","up":"Upload","power":"Potenza","volume_alert":"Volume degradato","drive_alert":"Disco {n}: problema","hot":"Surriscaldamento","volume_full":"Volume quasi pieno","security":"Avviso di sicurezza","update":"⬆ Aggiornamento DSM disponibile","model_synology_ds423":"Synology DS423+ (4 alloggiamenti)","model_synology_ds925":"Synology DS925+ (4 alloggiamenti)","model_terramaster_f4_423":"TerraMaster F4-423 (4 alloggiamenti)","model_terramaster_f4_425":"TerraMaster F4-425 (4 alloggiamenti)","model_terramaster_f6_424":"TerraMaster F6-424 (6 alloggiamenti)","model_qnap_ts251":"QNAP TS-251+ (2 alloggiamenti)","model_qnap_ts253":"QNAP TS-253 (2 alloggiamenti)","model_qnap_ts453b":"QNAP TS-453B (4 alloggiamenti)","model_asustor_2bay":"NAS Asustor (2 alloggiamenti)","model_asustor_4bay":"NAS Asustor (4 alloggiamenti)","model_asustor_6bay":"NAS Asustor (6 alloggiamenti)","model_synology_ds1525":"Synology DS1525+ (5 alloggiamenti)","model_synology_ds223":"Synology DS223 (2 alloggiamenti)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 alloggiamenti)","model_synology_ds211j":"Synology DS211j (2 alloggiamenti)","model_ugreen_dh2300":"UGREEN DH2300 (2 alloggiamenti)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 alloggiamenti)","model_synology_ds224":"Synology DS224+ (2 alloggiamenti)","model_synology_ds1812":"Synology DS1812+ (8 alloggiamenti)","model_synology_ds2419":"Synology DS2419+II (12 alloggiamenti)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 alloggiamenti)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 alloggiamenti)","model_ugreen_idx6011":"UGREEN iDX6011 (6 alloggiamenti)","parity_alert":"Parità non valida","flash_alert":"Chiavetta USB: problema","nvme_alert":"SSD {n}: problema","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 alloggiamenti)","pool_error":"Errore di archiviazione","pool_filesystem":"Problema del file system","pool_bad_blocks":"Blocchi danneggiati sui dischi","pool_at_risk":"Dati a rischio"},"nb":{"model_generic_1":"Generisk NAS (1 disksted)","model_generic_2":"Generisk NAS (2 disksteder)","model_generic_4":"Generisk NAS (4 disksteder)","model_generic_5":"Generisk NAS (5 disksteder)","model_generic_6":"Generisk NAS (6 disksteder)","model_generic_8":"Generisk NAS (8 disksteder)","model_generic_12":"Generisk NAS (12 disksteder)","name":"NAS","off":"Av","idle":"Inaktiv","running":"Kjører","busy":"Svært aktiv","warning":"Varsel","unavailable":"Utilgjengelig","volume":"Volum","free":"Ledig plass","go":"GB","to":"TB","uptime":"Oppetid","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatur","disks":"Disker","disk":"Disk","down":"Ned","up":"Opp","power":"Effekt","volume_alert":"Volumet er degradert","drive_alert":"Disk {n}: problem","hot":"Overoppheting","volume_full":"Volumet er nesten fullt","security":"Sikkerhetsvarsel","update":"⬆ DSM-oppdatering tilgjengelig","model_synology_ds423":"Synology DS423+ (4 disksteder)","model_synology_ds925":"Synology DS925+ (4 disksteder)","model_terramaster_f4_423":"TerraMaster F4-423 (4 disksteder)","model_terramaster_f4_425":"TerraMaster F4-425 (4 disksteder)","model_terramaster_f6_424":"TerraMaster F6-424 (6 disksteder)","model_qnap_ts251":"QNAP TS-251+ (2 disksteder)","model_qnap_ts253":"QNAP TS-253 (2 disksteder)","model_qnap_ts453b":"QNAP TS-453B (4 disksteder)","model_asustor_2bay":"Asustor NAS (2 disksteder)","model_asustor_4bay":"Asustor NAS (4 disksteder)","model_asustor_6bay":"Asustor NAS (6 disksteder)","model_synology_ds1525":"Synology DS1525+ (5 disksteder)","model_synology_ds223":"Synology DS223 (2 disksteder)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 disksteder)","model_synology_ds211j":"Synology DS211j (2 disksteder)","model_ugreen_dh2300":"UGREEN DH2300 (2 disksteder)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 disksteder)","model_synology_ds224":"Synology DS224+ (2 disksteder)","model_synology_ds1812":"Synology DS1812+ (8 disksteder)","model_synology_ds2419":"Synology DS2419+II (12 disksteder)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 disksteder)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 disksteder)","model_ugreen_idx6011":"UGREEN iDX6011 (6 disksteder)","parity_alert":"Ugyldig paritet","flash_alert":"USB-flash: problem","nvme_alert":"SSD {n}: problem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 disksteder)","pool_error":"Lagringsfeil","pool_filesystem":"Problem med filsystemet","pool_bad_blocks":"Dårlige blokker på diskene","pool_at_risk":"Data i fare"},"nl":{"model_generic_1":"Generieke NAS (1 bay)","model_generic_2":"Generieke NAS (2 bays)","model_generic_4":"Generieke NAS (4 bays)","model_generic_5":"Generieke NAS (5 bays)","model_generic_6":"Generieke NAS (6 bays)","model_generic_8":"Generieke NAS (8 bays)","model_generic_12":"Generieke NAS (12 bays)","name":"NAS","off":"Uit","idle":"Inactief","running":"Actief","busy":"Zeer actief","warning":"Waarschuwing","unavailable":"Niet beschikbaar","volume":"Volume","free":"Vrije ruimte","go":"GB","to":"TB","uptime":"Uptime","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatuur","disks":"Schijven","disk":"Schijf","down":"Download","up":"Upload","power":"Vermogen","volume_alert":"Volume gedegradeerd","drive_alert":"Schijf {n}: probleem","hot":"Oververhitting","volume_full":"Volume bijna vol","security":"Beveiligingswaarschuwing","update":"⬆ DSM-update beschikbaar","model_synology_ds423":"Synology DS423+ (4 bays)","model_synology_ds925":"Synology DS925+ (4 bays)","model_terramaster_f4_423":"TerraMaster F4-423 (4 bays)","model_terramaster_f4_425":"TerraMaster F4-425 (4 bays)","model_terramaster_f6_424":"TerraMaster F6-424 (6 bays)","model_qnap_ts251":"QNAP TS-251+ (2 bays)","model_qnap_ts253":"QNAP TS-253 (2 bays)","model_qnap_ts453b":"QNAP TS-453B (4 bays)","model_asustor_2bay":"Asustor NAS (2 bays)","model_asustor_4bay":"Asustor NAS (4 bays)","model_asustor_6bay":"Asustor NAS (6 bays)","model_synology_ds1525":"Synology DS1525+ (5 bays)","model_synology_ds223":"Synology DS223 (2 bays)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 bays)","model_synology_ds211j":"Synology DS211j (2 bays)","model_ugreen_dh2300":"UGREEN DH2300 (2 bays)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 bays)","model_synology_ds224":"Synology DS224+ (2 bays)","model_synology_ds1812":"Synology DS1812+ (8 bays)","model_synology_ds2419":"Synology DS2419+II (12 bays)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 bays)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 bays)","model_ugreen_idx6011":"UGREEN iDX6011 (6 bays)","parity_alert":"Pariteit ongeldig","flash_alert":"USB-flash: probleem","nvme_alert":"SSD {n}: probleem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 bays)","pool_error":"Opslagfout","pool_filesystem":"Probleem met het bestandssysteem","pool_bad_blocks":"Slechte blokken op de schijven","pool_at_risk":"Gegevens lopen risico"},"pl":{"model_generic_1":"Ogólny NAS (1 zatoka)","model_generic_2":"Ogólny NAS (2 zatoki)","model_generic_4":"Ogólny NAS (4 zatoki)","model_generic_5":"Ogólny NAS (5 zatok)","model_generic_6":"Ogólny NAS (6 zatok)","model_generic_8":"Ogólny NAS (8 zatok)","model_generic_12":"Ogólny NAS (12 zatok)","name":"NAS","off":"Wył.","idle":"Bezczynny","running":"Pracuje","busy":"Czynna","warning":"Ostrzeżenie","unavailable":"Niedostępny","volume":"Głośność","free":"Wolne miejsce","go":"GB","to":"TB","uptime":"Czas działania","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatura","disks":"Dyski","disk":"Dysk","down":"Pobieranie","up":"Wysyłanie","power":"Moc","volume_alert":"Wolumin uszkodzony","drive_alert":"Dysk {n}: problem","hot":"Przegrzanie","volume_full":"Wolumin prawie pełny","security":"Ostrzeżenie bezpieczeństwa","update":"⬆ Dostępna aktualizacja DSM","model_synology_ds423":"Synology DS423+ (4 zatoki)","model_synology_ds925":"Synology DS925+ (4 zatoki)","model_terramaster_f4_423":"TerraMaster F4-423 (4 zatoki)","model_terramaster_f4_425":"TerraMaster F4-425 (4 zatoki)","model_terramaster_f6_424":"TerraMaster F6-424 (6 zatoki)","model_qnap_ts251":"QNAP TS-251+ (2 zatoki)","model_qnap_ts253":"QNAP TS-253 (2 zatoki)","model_qnap_ts453b":"QNAP TS-453B (4 zatoki)","model_asustor_2bay":"Asustor NAS (2 zatoki)","model_asustor_4bay":"Asustor NAS (4 zatoki)","model_asustor_6bay":"Asustor NAS (6 zatok)","model_synology_ds1525":"Synology DS1525+ (5 zatok)","model_synology_ds223":"Synology DS223 (2 zatoki)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 zatoki)","model_synology_ds211j":"Synology DS211j (2 zatoki)","model_ugreen_dh2300":"UGREEN DH2300 (2 zatoki)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 zatoki)","model_synology_ds224":"Synology DS224+ (2 zatoki)","model_synology_ds1812":"Synology DS1812+ (8 zatoki)","model_synology_ds2419":"Synology DS2419+II (12 zatok)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 zatoki)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 zatok)","model_ugreen_idx6011":"UGREEN iDX6011 (6 zatok)","parity_alert":"Parzystość niepoprawna","flash_alert":"Pendrive flash: problem","nvme_alert":"SSD {n}: problem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 zatoki)","pool_error":"Błąd pamięci masowej","pool_filesystem":"Problem z systemem plików","pool_bad_blocks":"Uszkodzone bloki na dyskach","pool_at_risk":"Dane zagrożone"},"pt-BR":{"model_generic_1":"NAS genérico (1 baia)","model_generic_2":"NAS genérico (2 baias)","model_generic_4":"NAS genérico (4 baias)","model_generic_5":"NAS genérico (5 baias)","model_generic_6":"NAS genérico (6 baias)","model_generic_8":"NAS genérico (8 baias)","model_generic_12":"NAS genérico (12 baias)","name":"NAS","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Ativo","warning":"Aviso","unavailable":"Indisponível","volume":"Volume","free":"Espaço livre","go":"GB","to":"TB","uptime":"Tempo de atividade","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatura","disks":"Discos","disk":"Disco","down":"Download","up":"Upload","power":"Potência","volume_alert":"Volume degradado","drive_alert":"Disco {n}: problema","hot":"Superaquecimento","volume_full":"Volume quase cheio","security":"Aviso de segurança","update":"⬆ Atualização do DSM disponível","model_synology_ds423":"Synology DS423+ (4 baias)","model_synology_ds925":"Synology DS925+ (4 baias)","model_terramaster_f4_423":"TerraMaster F4-423 (4 baias)","model_terramaster_f4_425":"TerraMaster F4-425 (4 baias)","model_terramaster_f6_424":"TerraMaster F6-424 (6 baias)","model_qnap_ts251":"QNAP TS-251+ (2 baias)","model_qnap_ts253":"QNAP TS-253 (2 baias)","model_qnap_ts453b":"QNAP TS-453B (4 baias)","model_synology_ds223":"Synology DS223 (2 baias)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 baias)","model_synology_ds211j":"Synology DS211j (2 baias)","model_ugreen_dh2300":"UGREEN DH2300 (2 baias)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 baias)","model_synology_ds224":"Synology DS224+ (2 baias)","model_synology_ds1812":"Synology DS1812+ (8 baias)","model_synology_ds2419":"Synology DS2419+II (12 baias)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 baias)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 baias)","model_ugreen_idx6011":"UGREEN iDX6011 (6 baias)","parity_alert":"Paridade inválida","flash_alert":"Pendrive: problema","nvme_alert":"SSD {n}: problema","model_asustor_2bay":"NAS Asustor (2 baias)","model_asustor_4bay":"NAS Asustor (4 baias)","model_asustor_6bay":"NAS Asustor (6 baias)","model_synology_ds1525":"Synology DS1525+ (5 baias)","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 baias)","pool_error":"Erro de armazenamento","pool_filesystem":"Problema no sistema de arquivos","pool_bad_blocks":"Blocos defeituosos nos discos","pool_at_risk":"Dados em risco"},"pt-PT":{"model_generic_1":"NAS genérico (1 baia)","model_generic_2":"NAS genérico (2 baias)","model_generic_4":"NAS genérico (4 baias)","model_generic_5":"NAS genérico (5 baias)","model_generic_6":"NAS genérico (6 baias)","model_generic_8":"NAS genérico (8 baias)","model_generic_12":"NAS genérico (12 baias)","name":"NAS","off":"Desligado","idle":"Inativo","running":"Em funcionamento","busy":"Ativo","warning":"Aviso","unavailable":"Indisponível","volume":"Volume","free":"Espaço livre","go":"GB","to":"TB","uptime":"Tempo de atividade","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatura","disks":"Discos","disk":"Disco","down":"Receção","up":"Envio","power":"Potência","volume_alert":"Volume degradado","drive_alert":"Disco {n}: problema","hot":"Sobreaquecimento","volume_full":"Volume quase cheio","security":"Aviso de segurança","update":"⬆ Atualização do DSM disponível","model_synology_ds423":"Synology DS423+ (4 baias)","model_synology_ds925":"Synology DS925+ (4 baias)","model_terramaster_f4_423":"TerraMaster F4-423 (4 baias)","model_terramaster_f4_425":"TerraMaster F4-425 (4 baias)","model_terramaster_f6_424":"TerraMaster F6-424 (6 baias)","model_qnap_ts251":"QNAP TS-251+ (2 baias)","model_qnap_ts253":"QNAP TS-253 (2 baias)","model_qnap_ts453b":"QNAP TS-453B (4 baias)","model_synology_ds223":"Synology DS223 (2 baias)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 baias)","model_synology_ds211j":"Synology DS211j (2 baias)","model_ugreen_dh2300":"UGREEN DH2300 (2 baias)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 baias)","model_synology_ds224":"Synology DS224+ (2 baias)","model_synology_ds1812":"Synology DS1812+ (8 baias)","model_synology_ds2419":"Synology DS2419+II (12 baias)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 baias)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 baias)","model_ugreen_idx6011":"UGREEN iDX6011 (6 baias)","parity_alert":"Paridade inválida","flash_alert":"Pen USB: problema","nvme_alert":"SSD {n}: problema","model_asustor_2bay":"NAS Asustor (2 baias)","model_asustor_4bay":"NAS Asustor (4 baias)","model_asustor_6bay":"NAS Asustor (6 baias)","model_synology_ds1525":"Synology DS1525+ (5 baias)","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 baias)","pool_error":"Erro de armazenamento","pool_filesystem":"Problema no sistema de ficheiros","pool_bad_blocks":"Blocos danificados nos discos","pool_at_risk":"Dados em risco"},"ro":{"model_generic_1":"NAS generic (1 slot)","model_generic_2":"NAS generic (2 sloturi)","model_generic_4":"NAS generic (4 sloturi)","model_generic_5":"NAS generic (5 sloturi)","model_generic_6":"NAS generic (6 sloturi)","model_generic_8":"NAS generic (8 sloturi)","model_generic_12":"NAS generic (12 sloturi)","name":"NAS","off":"Oprit","idle":"Inactiv","running":"Pornit","busy":"Foarte activ","warning":"Avertizare","unavailable":"Indisponibil","volume":"Volum","free":"Spațiu liber","go":"GB","to":"TB","uptime":"Timp pornit","d":"z","cpu":"CPU","ram":"RAM","temp":"Temperatură","disks":"Discuri","disk":"Disc","down":"Descărcare","up":"Încărcare","power":"Putere","volume_alert":"Volum degradat","drive_alert":"Disc {n}: problemă","hot":"Supraîncălzire","volume_full":"Volum aproape plin","security":"Avertizare de securitate","update":"⬆ Actualizare DSM disponibilă","model_synology_ds423":"Synology DS423+ (4 sloturi)","model_synology_ds925":"Synology DS925+ (4 sloturi)","model_terramaster_f4_423":"TerraMaster F4-423 (4 sloturi)","model_terramaster_f4_425":"TerraMaster F4-425 (4 sloturi)","model_terramaster_f6_424":"TerraMaster F6-424 (6 sloturi)","model_qnap_ts251":"QNAP TS-251+ (2 sloturi)","model_qnap_ts253":"QNAP TS-253 (2 sloturi)","model_qnap_ts453b":"QNAP TS-453B (4 sloturi)","model_asustor_2bay":"NAS Asustor (2 sloturi)","model_asustor_4bay":"NAS Asustor (4 sloturi)","model_asustor_6bay":"NAS Asustor (6 sloturi)","model_synology_ds1525":"Synology DS1525+ (5 sloturi)","model_synology_ds223":"Synology DS223 (2 sloturi)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 sloturi)","model_synology_ds211j":"Synology DS211j (2 sloturi)","model_ugreen_dh2300":"UGREEN DH2300 (2 sloturi)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 sloturi)","model_synology_ds224":"Synology DS224+ (2 sloturi)","model_synology_ds1812":"Synology DS1812+ (8 sloturi)","model_synology_ds2419":"Synology DS2419+II (12 sloturi)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 sloturi)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 sloturi)","model_ugreen_idx6011":"UGREEN iDX6011 (6 sloturi)","parity_alert":"Paritate invalidă","flash_alert":"Flash USB: problemă","nvme_alert":"SSD {n}: problemă","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 sloturi)","pool_error":"Eroare de stocare","pool_filesystem":"Problemă la sistemul de fișiere","pool_bad_blocks":"Blocuri defecte pe discuri","pool_at_risk":"Date în pericol"},"ru":{"model_generic_1":"Обычный NAS (1 отсек)","model_generic_2":"Обычный NAS (2 отсека)","model_generic_4":"Обычный NAS (4 отсека)","model_generic_5":"Обычный NAS (5 отсеков)","model_generic_6":"Обычный NAS (6 отсеков)","model_generic_8":"Обычный NAS (8 отсеков)","model_generic_12":"Обычный NAS (12 отсеков)","name":"NAS","off":"Выключен","idle":"Простой","running":"Работает","busy":"Активен","warning":"Предупреждение","unavailable":"Недоступно","volume":"Том","free":"Свободно","go":"ГБ","to":"ТБ","uptime":"Аптайм","d":"д","cpu":"ЦП","ram":"ОЗУ","temp":"Температура","disks":"Диски","disk":"Диск","down":"Загрузка","up":"Отдача","power":"Мощность","volume_alert":"Том деградирован","drive_alert":"Диск {n}: проблема","hot":"Перегрев","volume_full":"Том почти заполнен","security":"Предупреждение безопасности","update":"⬆ Доступно обновление DSM","model_synology_ds423":"Synology DS423+ (4 отсека)","model_synology_ds925":"Synology DS925+ (4 отсека)","model_terramaster_f4_423":"TerraMaster F4-423 (4 отсека)","model_terramaster_f4_425":"TerraMaster F4-425 (4 отсека)","model_terramaster_f6_424":"TerraMaster F6-424 (6 отсеков)","model_qnap_ts251":"QNAP TS-251+ (2 отсека)","model_qnap_ts253":"QNAP TS-253 (2 отсека)","model_qnap_ts453b":"QNAP TS-453B (4 отсека)","model_asustor_2bay":"Asustor NAS (2 отсека)","model_asustor_4bay":"Asustor NAS (4 отсека)","model_asustor_6bay":"Asustor NAS (6 отсеков)","model_synology_ds1525":"Synology DS1525+ (5 отсеков)","model_synology_ds223":"Synology DS223 (2 отсека)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 отсека)","model_synology_ds211j":"Synology DS211j (2 отсека)","model_ugreen_dh2300":"UGREEN DH2300 (2 отсека)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 отсека)","model_synology_ds224":"Synology DS224+ (2 отсека)","model_synology_ds1812":"Synology DS1812+ (8 отсеков)","model_synology_ds2419":"Synology DS2419+II (12 отсеков)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 отсека)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 отсеков)","model_ugreen_idx6011":"UGREEN iDX6011 (6 отсеков)","parity_alert":"Ошибка чётности","flash_alert":"USB-флешка: проблема","nvme_alert":"SSD {n}: проблема","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 отсека)","pool_error":"Ошибка хранилища","pool_filesystem":"Проблема файловой системы","pool_bad_blocks":"Сбойные блоки на дисках","pool_at_risk":"Данные под угрозой"},"sr":{"model_generic_1":"Општи NAS (лежишта: 1)","model_generic_2":"Општи NAS (лежишта: 2)","model_generic_4":"Општи NAS (лежишта: 4)","model_generic_5":"Општи NAS (лежишта: 5)","model_generic_6":"Општи NAS (лежишта: 6)","model_generic_8":"Општи NAS (лежишта: 8)","model_generic_12":"Општи NAS (лежишта: 12)","name":"NAS","off":"Искључено","idle":"Мировање","running":"У раду","busy":"Активно","warning":"Упозорење","unavailable":"Недоступно","volume":"Волумен","free":"Слободан простор","go":"GB","to":"TB","uptime":"Време непрекидног рада","d":"д","cpu":"CPU","ram":"RAM","temp":"Температура","disks":"Дискови","disk":"Диск","down":"Преузимање","up":"Отпремање","power":"Снага","volume_alert":"Волумен деградиран","drive_alert":"Диск {n}: проблем","hot":"Прегревање","volume_full":"Волумен скоро пун","security":"Безбедносно упозорење","update":"⬆ Доступно је ажурирање DSM-а","model_synology_ds423":"Synology DS423+ (лежишта: 4)","model_synology_ds925":"Synology DS925+ (лежишта: 4)","model_terramaster_f4_423":"TerraMaster F4-423 (лежишта: 4)","model_terramaster_f4_425":"TerraMaster F4-425 (лежишта: 4)","model_terramaster_f6_424":"TerraMaster F6-424 (лежишта: 6)","model_qnap_ts251":"QNAP TS-251+ (лежишта: 2)","model_qnap_ts253":"QNAP TS-253 (лежишта: 2)","model_qnap_ts453b":"QNAP TS-453B (лежишта: 4)","model_asustor_2bay":"Asustor NAS (лежишта: 2)","model_asustor_4bay":"Asustor NAS (лежишта: 4)","model_asustor_6bay":"Asustor NAS (лежишта: 6)","model_synology_ds1525":"Synology DS1525+ (лежишта: 5)","model_synology_ds223":"Synology DS223 (лежишта: 2)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (лежишта: 2)","model_synology_ds211j":"Synology DS211j (лежишта: 2)","model_ugreen_dh2300":"UGREEN DH2300 (лежишта: 2)","model_ugreen_dxp2800":"UGREEN DXP2800 (лежишта: 2)","model_synology_ds224":"Synology DS224+ (лежишта: 2)","model_synology_ds1812":"Synology DS1812+ (лежишта: 8)","model_synology_ds2419":"Synology DS2419+II (лежишта: 12)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (лежишта: 4)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (лежишта: 6)","model_ugreen_idx6011":"UGREEN iDX6011 (лежишта: 6)","parity_alert":"Парност неисправна","flash_alert":"USB флеш меморија: проблем","nvme_alert":"SSD {n}: проблем","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (лежишта: 2)","pool_error":"Грешка складишта","pool_filesystem":"Проблем са системом датотека","pool_bad_blocks":"Оштећени блокови на дисковима","pool_at_risk":"Подаци су угрожени"},"sr-Latn":{"model_generic_1":"Opšti NAS (ležišta: 1)","model_generic_2":"Opšti NAS (ležišta: 2)","model_generic_4":"Opšti NAS (ležišta: 4)","model_generic_5":"Opšti NAS (ležišta: 5)","model_generic_6":"Opšti NAS (ležišta: 6)","model_generic_8":"Opšti NAS (ležišta: 8)","model_generic_12":"Opšti NAS (ležišta: 12)","name":"NAS","off":"Isključeno","idle":"Mirovanje","running":"U radu","busy":"Aktivno","warning":"Upozorenje","unavailable":"Nedostupno","volume":"Volumen","free":"Slobodan prostor","go":"GB","to":"TB","uptime":"Vreme neprekidnog rada","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatura","disks":"Diskovi","disk":"Disk","down":"Preuzimanje","up":"Otpremanje","power":"Snaga","volume_alert":"Volumen degradiran","drive_alert":"Disk {n}: problem","hot":"Pregrevanje","volume_full":"Volumen skoro pun","security":"Bezbednosno upozorenje","update":"⬆ Dostupno je ažuriranje DSM-a","model_synology_ds423":"Synology DS423+ (ležišta: 4)","model_synology_ds925":"Synology DS925+ (ležišta: 4)","model_terramaster_f4_423":"TerraMaster F4-423 (ležišta: 4)","model_terramaster_f4_425":"TerraMaster F4-425 (ležišta: 4)","model_terramaster_f6_424":"TerraMaster F6-424 (ležišta: 6)","model_qnap_ts251":"QNAP TS-251+ (ležišta: 2)","model_qnap_ts253":"QNAP TS-253 (ležišta: 2)","model_qnap_ts453b":"QNAP TS-453B (ležišta: 4)","model_asustor_2bay":"Asustor NAS (ležišta: 2)","model_asustor_4bay":"Asustor NAS (ležišta: 4)","model_asustor_6bay":"Asustor NAS (ležišta: 6)","model_synology_ds1525":"Synology DS1525+ (ležišta: 5)","model_synology_ds223":"Synology DS223 (ležišta: 2)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (ležišta: 2)","model_synology_ds211j":"Synology DS211j (ležišta: 2)","model_ugreen_dh2300":"UGREEN DH2300 (ležišta: 2)","model_ugreen_dxp2800":"UGREEN DXP2800 (ležišta: 2)","model_synology_ds224":"Synology DS224+ (ležišta: 2)","model_synology_ds1812":"Synology DS1812+ (ležišta: 8)","model_synology_ds2419":"Synology DS2419+II (ležišta: 12)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (ležišta: 4)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (ležišta: 6)","model_ugreen_idx6011":"UGREEN iDX6011 (ležišta: 6)","parity_alert":"Parnost neispravna","flash_alert":"USB fleš memorija: problem","nvme_alert":"SSD {n}: problem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (ležišta: 2)","pool_error":"Greška skladišta","pool_filesystem":"Problem sa sistemom datoteka","pool_bad_blocks":"Oštećeni blokovi na diskovima","pool_at_risk":"Podaci su ugroženi"},"sv":{"model_generic_1":"Generisk NAS (1 fack)","model_generic_2":"Generisk NAS (2 fack)","model_generic_4":"Generisk NAS (4 fack)","model_generic_5":"Generisk NAS (5 fack)","model_generic_6":"Generisk NAS (6 fack)","model_generic_8":"Generisk NAS (8 fack)","model_generic_12":"Generisk NAS (12 fack)","name":"NAS","off":"Av","idle":"Inaktiv","running":"Körs","busy":"Aktiv","warning":"Varning","unavailable":"Otillgänglig","volume":"Volym","free":"Ledigt utrymme","go":"GB","to":"TB","uptime":"Drifttid","d":"d","cpu":"CPU","ram":"RAM","temp":"Temperatur","disks":"Diskar","disk":"Disk","down":"Nedladdning","up":"Uppladdning","power":"Effekt","volume_alert":"Volymen är försämrad","drive_alert":"Disk {n}: problem","hot":"Överhettning","volume_full":"Volymen nästan full","security":"Säkerhetsvarning","update":"⬆ DSM-uppdatering tillgänglig","model_synology_ds423":"Synology DS423+ (4 fack)","model_synology_ds925":"Synology DS925+ (4 fack)","model_terramaster_f4_423":"TerraMaster F4-423 (4 fack)","model_terramaster_f4_425":"TerraMaster F4-425 (4 fack)","model_terramaster_f6_424":"TerraMaster F6-424 (6 fack)","model_qnap_ts251":"QNAP TS-251+ (2 fack)","model_qnap_ts253":"QNAP TS-253 (2 fack)","model_qnap_ts453b":"QNAP TS-453B (4 fack)","model_asustor_2bay":"Asustor NAS (2 fack)","model_asustor_4bay":"Asustor NAS (4 fack)","model_asustor_6bay":"Asustor NAS (6 fack)","model_synology_ds1525":"Synology DS1525+ (5 fack)","model_synology_ds223":"Synology DS223 (2 fack)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 fack)","model_synology_ds211j":"Synology DS211j (2 fack)","model_ugreen_dh2300":"UGREEN DH2300 (2 fack)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 fack)","model_synology_ds224":"Synology DS224+ (2 fack)","model_synology_ds1812":"Synology DS1812+ (8 fack)","model_synology_ds2419":"Synology DS2419+II (12 fack)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 fack)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 fack)","model_ugreen_idx6011":"UGREEN iDX6011 (6 fack)","parity_alert":"Ogiltig paritet","flash_alert":"USB-flashminne: problem","nvme_alert":"SSD {n}: problem","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 fack)","pool_error":"Lagringsfel","pool_filesystem":"Problem med filsystemet","pool_bad_blocks":"Dåliga block på diskarna","pool_at_risk":"Data i fara"},"tr":{"model_generic_1":"Genel NAS (1 yuva)","model_generic_2":"Genel NAS (2 yuva)","model_generic_4":"Genel NAS (4 yuva)","model_generic_5":"Genel NAS (5 yuva)","model_generic_6":"Genel NAS (6 yuva)","model_generic_8":"Genel NAS (8 yuva)","model_generic_12":"Genel NAS (12 yuva)","name":"NAS","off":"Kapalı","idle":"Boşta","running":"Çalışıyor","busy":"Etkin","warning":"Uyarı","unavailable":"Kullanılamıyor","volume":"Birim","free":"Boş alan","go":"GB","to":"TB","uptime":"Çalışma süresi","d":"g","cpu":"CPU","ram":"RAM","temp":"Sıcaklık","disks":"Diskler","disk":"Disk","down":"İndirme","up":"Yükleme","power":"Güç","volume_alert":"Birim bozulmuş","drive_alert":"Disk {n}: sorun","hot":"Aşırı ısınıyor","volume_full":"Birim neredeyse dolu","security":"Güvenlik uyarısı","update":"⬆ DSM güncellemesi var","model_synology_ds423":"Synology DS423+ (4 yuva)","model_synology_ds925":"Synology DS925+ (4 yuva)","model_terramaster_f4_423":"TerraMaster F4-423 (4 yuva)","model_terramaster_f4_425":"TerraMaster F4-425 (4 yuva)","model_terramaster_f6_424":"TerraMaster F6-424 (6 yuva)","model_qnap_ts251":"QNAP TS-251+ (2 yuva)","model_qnap_ts253":"QNAP TS-253 (2 yuva)","model_qnap_ts453b":"QNAP TS-453B (4 yuva)","model_asustor_2bay":"Asustor NAS (2 yuva)","model_asustor_4bay":"Asustor NAS (4 yuva)","model_asustor_6bay":"Asustor NAS (6 yuva)","model_synology_ds1525":"Synology DS1525+ (5 yuva)","model_synology_ds223":"Synology DS223 (2 yuva)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 yuva)","model_synology_ds211j":"Synology DS211j (2 yuva)","model_ugreen_dh2300":"UGREEN DH2300 (2 yuva)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 yuva)","model_synology_ds224":"Synology DS224+ (2 yuva)","model_synology_ds1812":"Synology DS1812+ (8 yuva)","model_synology_ds2419":"Synology DS2419+II (12 yuva)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 yuva)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 yuva)","model_ugreen_idx6011":"UGREEN iDX6011 (6 yuva)","parity_alert":"Parite geçersiz","flash_alert":"USB bellek: sorun","nvme_alert":"SSD {n}: sorun","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 yuva)","pool_error":"Depolama hatası","pool_filesystem":"Dosya sistemi sorunu","pool_bad_blocks":"Disklerde bozuk bloklar","pool_at_risk":"Veriler risk altında"},"uk":{"model_generic_1":"Універсальний NAS (1 відсік)","model_generic_2":"Універсальний NAS (2 відсіків)","model_generic_4":"Універсальний NAS (4 відсіків)","model_generic_5":"Універсальний NAS (5 відсіків)","model_generic_6":"Універсальний NAS (6 відсіків)","model_generic_8":"Універсальний NAS (8 відсіків)","model_generic_12":"Універсальний NAS (12 відсіків)","name":"NAS","off":"Вимк.","idle":"Очікування","running":"Працює","busy":"Активний","warning":"Попередження","unavailable":"Недоступно","volume":"Том","free":"Вільне місце","go":"ГБ","to":"ТБ","uptime":"Час роботи","d":"д","cpu":"ЦП","ram":"ОЗП","temp":"Температура","disks":"Диски","disk":"Диск","down":"Завантаження","up":"Вивантаження","power":"Потужність","volume_alert":"Том деградовано","drive_alert":"Диск {n}: проблема","hot":"Перегрів","volume_full":"Том майже повний","security":"Попередження безпеки","update":"⬆ Доступне оновлення DSM","model_synology_ds423":"Synology DS423+ (4 відсіки)","model_synology_ds925":"Synology DS925+ (4 відсіки)","model_terramaster_f4_423":"TerraMaster F4-423 (4 відсіки)","model_terramaster_f4_425":"TerraMaster F4-425 (4 відсіки)","model_terramaster_f6_424":"TerraMaster F6-424 (6 відсіків)","model_qnap_ts251":"QNAP TS-251+ (2 відсіки)","model_qnap_ts253":"QNAP TS-253 (2 відсіки)","model_qnap_ts453b":"QNAP TS-453B (4 відсіки)","model_asustor_2bay":"NAS Asustor (2 відсіки)","model_asustor_4bay":"NAS Asustor (4 відсіки)","model_asustor_6bay":"NAS Asustor (6 відсіків)","model_synology_ds1525":"Synology DS1525+ (5 відсіків)","model_synology_ds223":"Synology DS223 (2 відсіки)","model_synology_ds218j":"Synology DS218j / DS216j / DS215j / DS220j / DS223j (2 відсіки)","model_synology_ds211j":"Synology DS211j (2 відсіки)","model_ugreen_dh2300":"UGREEN DH2300 (2 відсіки)","model_ugreen_dxp2800":"UGREEN DXP2800 (2 відсіки)","model_synology_ds224":"Synology DS224+ (2 відсіки)","model_synology_ds1812":"Synology DS1812+ (8 відсіки)","model_synology_ds2419":"Synology DS2419+II (12 відсіків)","model_ugreen_dxp4800_plus":"UGREEN DXP4800 Plus (4 відсіки)","model_ugreen_idx6011_pro":"UGREEN iDX6011 Pro (6 відсіків)","model_ugreen_idx6011":"UGREEN iDX6011 (6 відсіків)","parity_alert":"Парність недійсна","flash_alert":"USB-флешка: проблема","nvme_alert":"SSD {n}: проблема","model_wd_ex2_ultra":"WD My Cloud EX2 Ultra (2 відсіки)","pool_error":"Помилка сховища","pool_filesystem":"Проблема файлової системи","pool_bad_blocks":"Пошкоджені блоки на дисках","pool_at_risk":"Дані під загрозою"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const IMG = window.__acImg("nas",0);
  const BAD = /crash|fail|degrad|warn|attention|critical|abnormal|danger|broken|error/i; // états DSM d'un disque / volume en défaut
  const EMPTY = /not_?use|not_?insert|none|empty|absent/i;

  const UF = window.applianceUnifi; // states of the UniFi devices (card-helpers.js)
  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --ns-ok:var(--appliance-ok-color,#43a047);--ns-warn:#ffa31a;--ns-alert:var(--appliance-alert-color,#db4437);--ns-blue:#2f9bff;
  --vol:0;--act:0;--blink:1s;--net-d:0;--net-u:0;--tmp:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.idle .badge,.running .badge{background:color-mix(in srgb,var(--ns-ok) 22%,transparent);color:var(--ns-ok)}
.busy .badge{background:color-mix(in srgb,var(--ns-blue) 22%,transparent);color:var(--ns-blue)}
.warning .badge{background:color-mix(in srgb,var(--ns-alert) 22%,transparent);color:var(--ns-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--ns-alert);font-weight:500;text-align:center}
.alert.on{display:block}
.info{display:none;margin-top:2px;font-size:11px;color:var(--ns-blue);font-weight:500;text-align:center;cursor:pointer}
.info.on{display:block}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.long .v{font-size:12px;letter-spacing:-.3px}.tile.long .v small{font-size:9px;margin-left:1px} /* « 12/12 41°C » tient dans la tuile */
.tile.hide{display:none}.tile.bad .v{color:var(--ns-alert)}

/* ---- illustration ---- */
.photo{transition:filter .6s}
.off .photo,.unavailable .photo{filter:grayscale(.5) brightness(.6)}
.aura{opacity:0;transition:opacity .8s}
.idle .aura,.running .aura,.busy .aura{opacity:calc(.2 + var(--act) * .6)}
.warning .aura{opacity:.85;animation:nsaura 1.6s ease-in-out infinite}
.warning .aura stop{stop-color:#ff3b30}
@keyframes nsaura{50%{opacity:.3}}
/* LED : on masque les LED vertes de la photo puis on les rallume selon l'état */
.ledmask{fill:#17191c}
.led{opacity:0;fill:var(--ledc,#3ddc5a);filter:drop-shadow(0 0 1.6px var(--ledc,#3ddc5a))}
.on .led{opacity:1}
.on .led.dk{animation:nsblink var(--blink) steps(2) infinite;animation-delay:var(--dl,0s)}
.idle .led.dk{animation:none}
.led.bad{fill:#ff9800;filter:drop-shadow(0 0 2px #ff9800);animation:nsblink .7s steps(2) infinite!important}
.led.empty{opacity:0!important}
.warning .led.st{fill:#ff9800;filter:drop-shadow(0 0 2px #ff9800);animation:nsblink 1s steps(2) infinite}
/* voyant ALERT : allumé seulement en alerte ; plusieurs voyants LAN : ils clignotent avec l'activité */
.led.al{opacity:0!important}.warning .led.al{opacity:1!important;fill:#ff9800;filter:drop-shadow(0 0 2px #ff9800)}
.on .led.net{animation:nsblink calc(var(--blink) * 1.4) steps(2) infinite;animation-delay:var(--dl,0s)}
.idle .led.net{animation:none}
@keyframes nsblink{50%{opacity:.15}}
.pwr{fill:none;stroke:var(--ns-blue);stroke-width:1.3;opacity:0;filter:drop-shadow(0 0 2.5px var(--ns-blue))}
.on .pwr{opacity:1;animation:nsbreath 3.2s ease-in-out infinite}
@keyframes nsbreath{50%{opacity:.35}}
/* faisceau de lecture qui balaie les baies */
.beam{opacity:0}
.busy .beam,.running .beam{opacity:calc(.25 + var(--act) * .75);animation:nsbeam calc(3.4s - var(--act) * 1.8s) ease-in-out infinite}
@keyframes nsbeam{0%{transform:translateX(0)}50%{transform:translateX(var(--bw,100px))}100%{transform:translateX(0)}}
.bay{fill:#ff3b30;opacity:0}.bay.cov{display:none}
.bay.bad{animation:nsbay 1.2s ease-in-out infinite}
@keyframes nsbay{50%{opacity:.38}}
.bayhit{fill:transparent}
/* chaleur au-dessus du boîtier */
.heat path{fill:none;stroke:#ff6e40;stroke-width:1.5;stroke-linecap:round;opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.hot .heat path{animation:nsheat 2s ease-in infinite}
.heat path:nth-child(2){animation-delay:-.65s}.heat path:nth-child(3){animation-delay:-1.3s}
@keyframes nsheat{0%{opacity:0;transform:translateY(6px) scaleY(.6)}35%{opacity:.85}100%{opacity:0;transform:translateY(-14px) scaleY(1.1)}}
/* flux de données : vers l'anneau (téléversement) et depuis l'anneau (téléchargement) */
.flow{fill:none;stroke-width:2.4;stroke-linecap:round;opacity:0}
.flow.d{stroke:#4fc3ff;stroke-dasharray:.1 11}.flow.u{stroke:#5df28a;stroke-dasharray:.1 14}
.on .flow.d{opacity:calc(var(--net-d) * 1);animation:nsfd var(--sd,1.6s) linear infinite}
.on .flow.u{opacity:calc(var(--net-u) * 1);animation:nsfu var(--su,1.6s) linear infinite}
@keyframes nsfd{to{stroke-dashoffset:-22}}@keyframes nsfu{to{stroke-dashoffset:28}}
/* anneau du volume */
.ring-bg{fill:none;stroke:color-mix(in srgb,var(--primary-text-color) 12%,transparent);stroke-width:6}
.ring{fill:none;stroke:url(#ns-ring);stroke-width:6;stroke-linecap:round;stroke-dasharray:0 100;transition:stroke-dasharray 1.2s cubic-bezier(.3,1.3,.5,1);transform:rotate(-90deg);transform-origin:262px 60px}
.ring.full{stroke:#ff3b30}
.ring-glow{fill:none;stroke:#7c4dff;stroke-width:1;opacity:0;transform-origin:262px 60px}
.on .ring-glow{animation:nsspin 6s linear infinite;opacity:.6}
@keyframes nsspin{to{transform:rotate(360deg)}}
.rv{fill:var(--primary-text-color);font:700 11px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.rl{fill:var(--secondary-text-color);font:600 6px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;letter-spacing:.06em}
/* mini barres réseau et température */
.mb{fill:color-mix(in srgb,var(--primary-text-color) 10%,transparent)}
.mf{transform-box:fill-box;transform-origin:0 50%;transition:transform 1s cubic-bezier(.3,1.3,.5,1)}
.mf.d{fill:#4fc3ff;transform:scaleX(var(--net-d))}.mf.u{fill:#5df28a;transform:scaleX(var(--net-u))}.mf.t{fill:url(#ns-temp);transform:scaleX(var(--tmp))}
.hot .mf.t{animation:nsblink .8s steps(2) infinite}
.mi{fill:var(--secondary-text-color);font:600 6.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.off .hud,.unavailable .hud{opacity:.4}
.ds ellipse[cy="171"],.ds .beam,.ds .ring-glow,.ds .pwr{display:none}
.ds .led.dk,.ds.idle *,.ds.off *,.ds.unavailable *{animation:none!important;transition:none!important}
.ds.off .hud,.ds.unavailable .hud,.ds.off .tile,.ds.unavailable .tile,.ds:not(.warning) .led.st{visibility:hidden}
.ds.warning .led.st{visibility:visible}
.rackstation .led.st,.rackstation .aura,.qnap-smart .led.st,.qnap-smart .aura{display:none}
@media(prefers-reduced-motion:reduce){.ds *{animation:none!important;transition:none!important}}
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
${UF.css}/* UniFi UNAS: state of the pool, of each drive, of the backup and of the fans */
.uf .bay{transition:opacity .4s}.uf .bay.bad{opacity:.38}.uf .bay.warn{fill:#ffa31a;opacity:.32}.uf .bay.empty{fill:#05070a;opacity:.62}.uf .bay.nod{fill:#8d97a3;opacity:.3}
.bm{display:none}.bm path{display:none;fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.bm circle{stroke:#fff;stroke-width:.6}.bm.bad,.bm.warn,.bm.nod{display:inline}.bm.bad circle{fill:var(--ns-alert)}.bm.warn circle{fill:#e08a00}.bm.nod circle{fill:#7b858f}
.bm.bad .m-bad,.bm.warn .m-warn,.bm.nod:not(.gone) .m-nod,.bm.gone .m-gone{display:inline}.uf .led.warn{--ledc:#ffa31a}
.lcdt{fill:#fff;font:700 4.4px/1 system-ui,-apple-system,sans-serif;text-anchor:middle}:is(.lcdn,.ufs,.off,.unavailable) .lcdt{display:none}
/* rack models: white light on each drive; the lines on the screen of the UNAS Pro are its status light */
.ur .led.dk:not(.warn){--ledc:#fff;filter:drop-shadow(0 0 1px #4a5560)}.ur path.led{fill:none;stroke:var(--ledc);stroke-width:.7;filter:none}.ur path.ledglow{fill:none;stroke:var(--ledc);stroke-width:1.6;filter:blur(1px)}.lcdn .ur path:is(.led,.ledglow){opacity:0!important}.uf .ur .ledglow{filter:blur(1.3px)}
.uf .led.st{--ledc:#2f9bff}.uf.warning .led.st{animation:none}.uf .ledglow{fill:var(--ledc,#2f9bff);opacity:0;filter:blur(1.8px)}.uf.on .ledglow{opacity:.7}.uf.warning .ledglow{--ledc:#ff9800}
.pchip,.bkc,.fanc{display:none}.poolon .pchip,.bkon .bkc,.fanon .fanc{display:inline}
.pchip circle,.bkc circle{fill:var(--pc,#8d97a3);stroke:var(--card-background-color,#fff);stroke-width:1.4}.pchip path,.bkc path{fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.pchip .arc{fill:none;stroke:var(--pc);stroke-width:2.6;stroke-linecap:round}.pchip .arc0{fill:none;stroke:color-mix(in srgb,var(--primary-text-color) 14%,transparent);stroke-width:2.6}.noprog .arc,.noprog .arc0,.noprog .prt{display:none}
.prt{fill:var(--primary-text-color);font:700 8.5px/1 system-ui,-apple-system,sans-serif;text-anchor:middle}
.p-run .ring{stroke:var(--pc)}.p-run .pchip .sy{animation:nsblink 1.4s steps(2) infinite}.p-bad .ring{stroke:var(--pc)}
.fanc .bl{fill:#4fc3ff;transform-box:fill-box;transform-origin:center;animation:nsspin 2.4s linear infinite}.fanc .hs{fill:none;stroke:#8d97a3;stroke-width:1.4}.fanc .fm{fill:none;stroke:var(--fc);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.f-overheat,.f-cpu_overheat{--fc:var(--ns-alert)}.f-cpu_floor,.f-no_temperature_data{--fc:#e08a00}.f-unknown{--fc:#8d97a3}:is(.f-overheat,.f-cpu_overheat,.f-cpu_floor,.f-no_temperature_data,.f-unknown) .bl{fill:var(--fc)}.f-cpu_overheat .bl{animation-duration:.5s}.f-cpu_floor .bl{animation-duration:1.1s}
/* their warning and firmware texts share one line, kept when there is nothing to say: the card never changes height */
.uf .msg{display:flex;justify-content:center;gap:8px;height:17px;margin-top:4px;flex:none;overflow:hidden}.uf .msg>div{margin:0;font-size:11px;line-height:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.uf .msg .info{flex:none;max-width:50%}.uf.compact .msg{height:14px;margin-top:2px}.uf.compact .msg>div{font-size:10px;line-height:14px}
/* UNAS 2 and UNAS 4: the content of their screen, small on the device and large beside it */
.u2sh{fill:#000;opacity:.55;filter:blur(1.6px)}.u2sh.soft{opacity:.22;filter:blur(5px)}.ledglow.floor.floor{filter:blur(2.4px)}.u2 .rv{fill:#fff;font-size:21px}.u2 .prt{fill:#fff;font-size:10.5px}
.u2 .ring-bg{stroke:#2b3357;stroke-width:4;stroke-linecap:round}.u2 .ring{stroke-width:4;transform:none}.dn{fill:#fff;font:700 10px/1 system-ui,-apple-system,sans-serif;text-anchor:middle}.dn.empty{fill:#6d7799}
.u2 .bay.bad,.u2 .bay.warn,.u2 .bay.nod{opacity:1}.u2 .bay.bad{fill:#c8261c}.u2 .bay.warn{fill:#a86400}.u2 .bay.nod{fill:#4a5262}.u2 .bay.empty{fill:#0d1226;stroke:#4a5580;stroke-width:.9;opacity:1}
.u2 .led.dk{--ledc:#fff}.u2 .led.dk:is(.bad,.warn,.nod){opacity:0!important}.rate{display:none}.rate.has{display:inline}.rate text{fill:#fff;font:600 8.4px/1 system-ui,-apple-system,sans-serif;text-anchor:end}.ar.u{fill:#7c8cff}.ar.d{fill:#22b8ff}
.on .ar.u{animation:nsarr var(--su,1.6s) ease-in-out infinite}.on .ar.d{animation:nsarr var(--sd,1.6s) ease-in-out infinite reverse}@keyframes nsarr{50%{transform:translateY(-1.6px)}}
.u2 .arc0{stroke:#2b3357}.u2 :is(.pchip,.bkc) circle{stroke:none}.u2 .fanc .hs{stroke:#59658f}.u2 .p-run .ring{stroke:url(#ns-ring)}
.off .u2 .photo,.unavailable .u2 .photo{filter:grayscale(.5) brightness(.74)}.lcdn .mini,.off .mini,.unavailable .mini{visibility:hidden}.lcdn .u2 .hud{opacity:.5}
/* off the network: case dark, lights and screen out, red cross; the other faults leave it lit */
.lit.lit .photo{filter:none}.lit .mini{visibility:visible}.dead.dead .photo{filter:saturate(.5) brightness(.36)}.dead.dead.ink .photo{filter:saturate(.5) brightness(.3) drop-shadow(0 0 .5px #aeb3b8)}.dead.dead.dead.dead :is(.led,.ledglow,.mini,.lcdt,#ns-scr>:not(:first-child)){opacity:0!important;animation:none!important}
.uf.off .hud :is(.pchip,.bkc,.fanc),.uf.unavailable .hud :is(.pchip,.bkc,.fanc){opacity:.45}
`;

  const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []);
  // Modèles : photo + géométrie dans la scène 300 × 180 (baies, LED à masquer puis rallumer, bouton), couleur des LED
  const MODELS = {
    synology_ds423: { img: IMG, x: 12, y: 22, w: 200, h: 149.5, bays: [[32.5, 21.5], [58, 22], [83.5, 22], [109, 24]], by: 47, bh: 94,
      leds: [70, 79, 88, 97.5].map((y) => ({ x: 164.5, y, m: '#17191c' })), st: { x: 164.5, y: 61, m: '#17191c' }, link: null, pwr: [157, 150.5, 5.6], col: '#3ddc5a' },
    // synology_ds925
    synology_ds925: { img: window.__acImg("nas",1), x: 33.9, y: 22, w: 156.3, h: 149.5, bays: [[57.9, 22.1], [82.3, 21.5], [106.6, 21.5], [130.7, 21.5]], by: 44.4, bh: 99.4,
      leds: [{x: 185.1, y: 66.3, m: "#363838"}, {x: 185.1, y: 76.0, m: "#363636"}, {x: 185.1, y: 85.8, m: "#353636"}, {x: 185.1, y: 95.2, m: "#343637"}], st: {x: 185.1, y: 56.8, m: "#393b3a"}, link: null, pwr: [176.8, 145.7, 5.7], col: '#3ddc5a' },
    // terramaster_f4_423
    terramaster_f4_423: { img: window.__acImg("nas",2), x: 33.4, y: 22, w: 157.1, h: 149.5, bays: [[70.6, 22.5], [96.5, 22.0], [122.4, 22.0], [148.0, 22.2]], by: 42.6, bh: 110.9,
      leds: [{x: 44.2, y: 112.4, m: "#bebdc0"}, {x: 44.2, y: 120.3, m: "#bbbbbd"}, {x: 44.2, y: 128.1, m: "#b9b9bc"}, {x: 44.2, y: 136.0, m: "#b8b8ba"}], st: {x: 44.4, y: 96.3, m: "#c6c6c7"}, link: {x: 44.2, y: 104.2, m: "#c2c0c3"}, pwr: [49.8, 148.4, 6.8], col: '#3aa0ff' },
    // terramaster_f4_425
    terramaster_f4_425: { img: window.__acImg("nas",3), x: 33.5, y: 22, w: 157.1, h: 149.5, bays: [[73.6, 23.0], [99.7, 23.0], [125.7, 23.0], [151.8, 23.0]], by: 43.0, bh: 110.5,
      leds: [{x: 45.0, y: 105.6, m: "#313133"}, {x: 45.0, y: 113.7, m: "#302f31"}, {x: 45.0, y: 121.9, m: "#2f2f30"}, {x: 45.0, y: 130.0, m: "#2f2e31"}], st: {x: 45.0, y: 89.2, m: "#323234"}, link: {x: 45.0, y: 97.4, m: "#323234"}, pwr: [51.1, 144.0, 6.7], col: '#3aa0ff' },
    // ugreen_dxp4800_plus : photo officielle détourée (4 baies), LED blanches
    ugreen_dxp4800_plus: { img: window.__acImg("nas",4), x: 12, y: 22, w: 200, h: 147.1, bays: [[20.7, 20.9], [43.7, 21.1], [67.2, 21.6], [91.1, 21.6]], by: 45.4, bh: 84.1,
      leds: [{x: 44.2, y: 147.3, m: "#6c6e74"}, {x: 48.1, y: 147.7, m: "#6c6d73"}, {x: 52.0, y: 148.2, m: "#6a6c71"}, {x: 55.9, y: 148.4, m: "#6e7075"}], st: {x: 28.8, y: 146.1, m: "#75767c"}, link: {x: 40.3, y: 147.1, m: "#6c6e74"}, pwr: [28.8, 146.1, 5.2], col: '#f2f6ff' },
    // ugreen_idx6011_pro : photo détourée (6 baies), LED blanches
    ugreen_idx6011_pro: { img: window.__acImg("nas",5), x: 12, y: 22, w: 200, h: 112.2, bays: [[45.3, 18.8], [66.9, 19.1], [88.9, 19.0], [110.7, 19.0], [132.5, 19.0], [154.4, 19.0]], by: 39.6, bh: 64.8,
      leds: [{x: 70.0, y: 125.5, m: "#545b63"}, {x: 76.2, y: 125.5, m: "#545a65"}, {x: 82.3, y: 125.5, m: "#505862"}, {x: 88.5, y: 125.7, m: "#505963"}, {x: 94.8, y: 125.7, m: "#4f5661"}, {x: 100.9, y: 125.7, m: "#4f5762"}], st: {x: 47.5, y: 125.5, m: "#4b5861"}, link: {x: 57.5, y: 125.5, m: "#505761"}, pwr: [47.5, 125.5, 4.8], col: '#f2f6ff' },
    // ugreen_idx6011 : UGREEN iDX6011 (sans écran) : photo officielle 3/4 redressée en vue de face (6 baies), LED blanches
    ugreen_idx6011: { img: window.__acImg("nas",6), x: 12.4, y: 22, w: 199.2, h: 149.5, bays: [[34.0, 24.6], [62.3, 22.5], [88.4, 22.7], [114.8, 22.5], [141.1, 22.5], [167.5, 22.7]], by: 35.1, bh: 96.0, lr: .9,
      leds: [{x: 60.8, y: 147.2, m: "#1e1e1d"}, {x: 66.5, y: 147.2, m: "#1e1e1d"}, {x: 72.3, y: 147.2, m: "#1e1e1d"}, {x: 77.9, y: 147.2, m: "#1e1e1d"}, {x: 83.7, y: 147.2, m: "#1e1e1d"}, {x: 89.4, y: 147.2, m: "#1e1e1d"}], st: {x: 42.0, y: 147.4, m: "#161616"}, link: {x: 55.1, y: 147.2, m: "#161616"}, pwr: [42.0, 147.4, 3.2], col: '#f2f6ff' },
    // terramaster_f6_424 : photo détourée (6 baies), LED vertes
    terramaster_f6_424: { img: window.__acImg("nas",7), x: 12, y: 22, w: 200, h: 135.4, bays: [[28.7, 21.9], [53.2, 21.9], [78.0, 21.9], [102.8, 21.9], [127.6, 21.9], [152.3, 22.2]], by: 49.1, bh: 92.2,
      leds: [{x: 199.0, y: 100.4, m: "#2c2c2c"}, {x: 199.0, y: 106.1, m: "#292927"}, {x: 199.0, y: 112.5, m: "#31312f"}, {x: 199.0, y: 118.8, m: "#242422"}, {x: 199.0, y: 124.6, m: "#2a2a28"}, {x: 199.0, y: 130.4, m: "#22231e"}], st: {x: 199.0, y: 140.2, m: "#242426"}, link: null, pwr: [199.0, 140.2, 4.6], col: '#3ddc5a' },
    // qnap_ts251 : QNAP TS-251+ : photo détourée (2 baies), LED verte, sans la télécommande
    qnap_ts251: { img: window.__acImg("nas",8), x: 67.5, y: 22, w: 89.0, h: 149.5, bays: [[95.0, 22.2], [120.4, 22.5]], by: 61.7, bh: 95.9,
      leds: [{x: 81.1, y: 65.7, m: "#7a7882"}, {x: 81.1, y: 73.6, m: "#797781"}], st: {x: 81.1, y: 42.9, m: "#7f7c86"}, link: {x: 81.4, y: 50.5, m: "#8a8891"}, pwr: [80.7, 118.2, 5.6], col: '#3ddc5a' },
    // qnap_ts253 : QNAP TS-253 : photo détourée (2 baies), LED vertes
    qnap_ts253: { img: window.__acImg("nas",9), x: 67.2, y: 22, w: 89.6, h: 149.5, bays: [[94.3, 22.9], [120.0, 22.7]], by: 57.9, bh: 97.8,
      leds: [{x: 80.8, y: 62.5, m: "#646465"}, {x: 80.8, y: 70.5, m: "#646465"}], st: {x: 80.7, y: 38.7, m: "#646465"}, link: {x: 80.8, y: 46.7, m: "#646465"}, pwr: [81.1, 116.0, 5.5], col: '#3ddc5a' },
    // qnap_ts453b : QNAP TS-453B : photo officielle détourée (4 baies sous le cache aimanté), sans la télécommande ;
    // voyants USB et SD de la photo effacés, STATUS, LAN et DISK 1-4 (sous l'écran OLED) masqués puis redessinés
    qnap_ts453b: { img: window.__acImg("nas",10), x: 40.0, y: 22, w: 144.2, h: 149.5, bays: [[42.9, 29.2], [72.1, 29.2], [101.3, 29.2], [130.5, 29.2]], by: 61.8, bh: 105.8, lr: 1,
      leds: [{x: 132.6, y: 57.9, m: "#0e0e0d"}, {x: 135.6, y: 57.9, m: "#0e0e0d"}, {x: 138.6, y: 57.9, m: "#0e0e0d"}, {x: 141.6, y: 57.9, m: "#0e0e0d"}], st: {x: 176.1, y: 66.1, m: "#668fab"}, link: {x: 176.2, y: 72.7, m: "#648aa7"}, pwr: [170.4, 48.8, 5.2], col: '#3ddc5a' },
    // synology_ds1812 : photo détourée (8 baies, vue de face), voyants jaune-vert de la photo effacés puis redessinés
    synology_ds1812: { img: window.__acImg("nas",11), x: 12, y: 42, w: 200, h: 93.9, bays: [[40.1, 15.5], [58.5, 15.5], [76.6, 15.5], [95.0, 15.5], [113.0, 15.9], [131.5, 15.5], [149.9, 15.5], [168.0, 15.9]], by: 62.1, bh: 63.3,
      leds: [{x: 47.6, y: 64.4, m: "#353532"}, {x: 66.1, y: 64.4, m: "#353432"}, {x: 84.5, y: 64.4, m: "#343432"}, {x: 103.0, y: 64.4, m: "#353534"}, {x: 121.4, y: 64.4, m: "#343433"}, {x: 139.5, y: 64.4, m: "#333331"}, {x: 157.9, y: 64.4, m: "#323230"}, {x: 176.4, y: 64.4, m: "#303030"}], st: {x: 73.0, y: 53.9, m: "#484849"}, link: {x: 133.0, y: 53.9, m: "#464747"}, pwr: [111.4, 53.9, 4.2], col: '#b6e51d', lr: 2.1 },
    // synology_ds2419 : Synology DS2419+II (12 baies horizontales, 2 colonnes × 6 rangées, numérotées 1-2 en haut … 11-12 en bas, #1148), photo détourée, voyants verts de la photo éteints puis redessinés
    synology_ds2419: { img: {"img": window.__acImg("nas",12)}.img, x: 31.8, y: 22, w: 160.4, h: 149.5, bays: [[47.7, 61.4, 61.1, 14.5], [115.1, 61.4, 61.1, 14.5], [47.7, 61.4, 77.7, 14.5], [115.1, 61.4, 77.7, 14.5], [47.7, 61.4, 94.0, 14.5], [115.1, 61.4, 94.0, 14.5], [47.7, 61.4, 110.6, 14.3], [115.1, 61.4, 110.6, 14.3], [47.7, 61.4, 126.9, 14.5], [115.1, 61.4, 126.9, 14.5], [47.7, 61.4, 143.3, 14.5], [115.1, 61.4, 143.3, 14.5]], by: 61.1, bh: 96.7, lr: .95, mr: .95,
      leds: [{ x: 49.3, y: 68.4, m: "#0d110f" }, { x: 116.8, y: 68.5, m: "#0d110f" }, { x: 49.3, y: 84.8, m: "#0d110f" }, { x: 116.8, y: 84.9, m: "#0d110f" }, { x: 49.4, y: 101.4, m: "#0d110f" }, { x: 116.9, y: 101.5, m: "#0d110f" }, { x: 49.5, y: 117.9, m: "#0d110f" }, { x: 116.9, y: 118.0, m: "#0d110f" }, { x: 49.5, y: 134.3, m: "#0d110f" }, { x: 116.9, y: 134.5, m: "#0d110f" }, { x: 49.6, y: 150.7, m: "#0d110f" }, { x: 116.9, y: 150.7, m: "#0d110f" }], st: { x: 78.1, y: 41.1, m: "#0d110f" }, al: { x: 92.7, y: 41.1, m: "#0d110f" }, link: [{ x: 128.9, y: 41.0, m: "#0d110f" }, { x: 139.2, y: 41.0, m: "#0d110f" }, { x: 149.4, y: 41.0, m: "#0d110f" }, { x: 159.4, y: 41.0, m: "#0d110f" }], pwrBox: [106.2, 38.8, 11.9, 4.9, .8], col: '#3ddc5a' },
    // synology_ds223 : Synology DS223 : photo officielle détourée (2 baies sous la façade, vue 3/4), voyants STATUS, LAN et DISK 1-2 de la photo effacés puis redessinés
    synology_ds223: { img: window.__acImg("nas",13), x: 52.0, y: 22, w: 120.0, h: 149.5, bays: [[53.9, 43.8], [97.6, 43.8]], by: 23.6, bh: 137.6,
      leds: [{x: 146.2, y: 60.0, m: "#262828"}, {x: 146.2, y: 70.2, m: "#262828"}], st: {x: 146.2, y: 39.8, m: "#262828"}, link: {x: 146.2, y: 49.9, m: "#262828"}, pwr: [140.9, 139.6, 5.5], col: '#9be04a' },
    // synology_ds218j : Synology DS218j (blanc, même boîtier que DS216j / DS220j / DS223j) : photo officielle détourée (2 baies sous la façade,
    // vue 3/4), voyants STATUS, LAN et DISK 1-2 de la photo masqués puis redessinés
    synology_ds218j: { img: window.__acImg("nas",14), x: 48.3, y: 22, w: 127.4, h: 149.5, bays: [[49.5, 34.6], [86.2, 34.6]], by: 28.6, bh: 133.1,
      leds: [{x: 128.4, y: 69.7, m: "#7b8082"}, {x: 128.4, y: 78.8, m: "#757b7d"}], st: {x: 128.4, y: 51.9, m: "#828889"}, link: {x: 128.4, y: 60.7, m: "#7f8587"}, pwr: [117.1, 128.1, 4.4], col: '#9be04a' },
    // synology_ds211j : Synology DS211j (2010, blanc) : photo détourée (vue 3/4, baies internes), voyants en barrettes inclinées
    // STATUS, LAN et DISK 1-2 masqués puis redessinés (bar : largeur, hauteur, angle)
    synology_ds211j: { img: window.__acImg("nas",15), x: 56.3, y: 22, w: 111.3, h: 149.5, bays: [[58.2, 11.9], [72.2, 11.9]], by: 56.7, bh: 108.8, bar: [10.4, 1.5, 15],
      leds: [{x: 93.4, y: 93.3, m: "#5c5b59"}, {x: 93.4, y: 101.1, m: "#5f5e5c"}], st: {x: 93.4, y: 77.7, m: "#4e4c4d"}, link: {x: 93.4, y: 85.4, m: "#535353"}, pwr: [97.5, 153.0, 5.2], col: '#9be04a' },
    // ugreen_dh2300 : UGREEN NASync DH2300 : photo détourée (2 baies sous le capot, vue 3/4), voyants LAN et DISK 1-2 et barre du bouton marche
    // effacés sur la photo puis redessinés (LED blanches)
    ugreen_dh2300: { img: window.__acImg("nas",16), x: 68.2, y: 22, w: 87.6, h: 149.5, bays: [[70, 30.5], [101.6, 30.5]], by: 68, bh: 84, lr: .9,
      leds: [{x: 103.2, y: 157.4, m: "#828594"}, {x: 109.4, y: 157.4, m: "#828594"}], st: {x: 85.6, y: 157.1, m: "#888b97"}, link: {x: 96.9, y: 157.4, m: "#828594"}, pwr: [85.6, 157.1, 4.6], col: '#f2f6ff' },
    // ugreen_dxp2800 : UGREEN NASync DXP2800 : photo détourée (2 baies, vue 3/4), voyants LAN et DISK 1-2 et barre du bouton marche effacés
    // sur la photo puis redessinés (LED blanches) ; stBar : voyant STATUS en barrette, pwrBox : contour du bouton rectangulaire
    ugreen_dxp2800: { img: {"img": window.__acImg("nas",17)}.img, x: 27.5, y: 22, w: 169.1, h: 149.5, bays: [[41, 21.6], [67.3, 21.9]], by: 38.9, bh: 95.5, lr: .85,
      leds: [{x: 59.6, y: 150.1, m: "#5b5d62"}, {x: 63.7, y: 150.3, m: "#5c5d63"}], st: {x: 44.3, y: 149, m: "#5f6164"}, link: {x: 55.2, y: 149.8, m: "#5a5c61"}, stBar: [3.2, 1.1, 2], pwrBox: [39.7, 145.7, 10, 6, 1.3], pwr: [44.3, 149, 5], col: '#f2f6ff' },
    // synology_ds224 : photo détourée (2 baies, vue 3/4), LED vertes
    synology_ds224: { img: window.__acImg("nas",18), x: 41.1, y: 22, w: 141.7, h: 149.5, bays: [[49.9, 33.0], [84.8, 33.0]], by: 28.8, bh: 127.2,
      leds: [{x: 128.4, y: 69.0, m: "#424245"}, {x: 128.5, y: 80.2, m: "#464849"}], st: {x: 128.5, y: 39.4, m: "#545356"}, link: {x: 128.0, y: 49.3, m: "#4b4a4a"}, pwr: [125.6, 141.4, 6.8], col: '#9be04a' },
    // synology_ds1525 : Synology DS1525+ : photo détourée (5 baies, vue 3/4), voyants STATUS et DISK 1 à 5 verts
    synology_ds1525: { img: window.__acImg("nas",19), x: 12, y: 32, w: 200, h: 128.7, bays: [[31.3, 18.7], [52.7, 18.0], [73.3, 19.3], [95.3, 19.3], [117.3, 19.3]], by: 50.0, bh: 86.7,
      leds: [{x: 170.7, y: 62.0, m: "#2d2d2d"}, {x: 170.7, y: 70.0, m: "#2d2d2d"}, {x: 170.7, y: 78.0, m: "#2e2e2e"}, {x: 170.7, y: 85.3, m: "#303030"}, {x: 170.7, y: 93.3, m: "#2d2d2d"}], st: {x: 170.7, y: 54.0, m: "#2c2c2c"}, link: null, pwr: [160.0, 142.0, 4.0], col: '#b6e51d' },
    // wd_ex2_ultra : WD My Cloud EX2 Ultra : photo officielle détourée (2 baies derrière la façade, vue de face), voyants bleus en barrettes
    // (alimentation, disques 1 et 2) de la photo masqués puis redessinés ; covered : baies cachées derrière la façade pleine, donc ni
    // rectangle rouge sur la baie d'un disque en panne ni faisceau de lecture (seul le voyant du disque clignote en orange)
    wd_ex2_ultra: { img: window.__acImg("nas",20), x: 56, y: 22, w: 112.5, h: 150, bays: [[63.5, 48.8], [112.2, 48.8]], by: 37, bh: 120,
      leds: [{x: 129.3, y: 130.6, m: "#252429"}, {x: 129.3, y: 136.4, m: "#252429"}], st: {x: 129.3, y: 124.6, m: "#252429"}, link: null, pwr: [123.9, 124.6, 2.6], col: '#3d8bff', bar: [4.4, 1.3, 0], covered: true },
    // asustor_6bay : NAS Asustor (6 bays), photo détourée, LED vertes des disques ; voyants bleus de la façade
    asustor_6bay: { img: window.__acImg("nas",21), x: 14, y: 22, w: 200.0, h: 144.4, bays: [[93.9, 19.8], [114.8, 18.7], [134.7, 17.1], [152.3, 17.1], [169.9, 17.1], [188.1, 16.0]], by: 71.6, bh: 83.7,
      leds: [{x: 99.4, y: 74.3, m: "#7f7f7f"}, {x: 120.3, y: 74.3, m: "#5c5c5c"}, {x: 139.6, y: 74.3, m: "#555b59"}, {x: 158.4, y: 74.3, m: "#595959"}, {x: 176.5, y: 74.3, m: "#0e0e0e"}, {x: 193.6, y: 74.3, m: "#232323"}], st: {x: 63.6, y: 123.9, m: "#475175"}, link: {x: 63.6, y: 130.0, m: "#7887ae"}, pwr: [70.7, 41.8, 2.8], col: '#3ddc5a' },
    // asustor_4bay : NAS Asustor (4 bays), photo détourée, LED vertes des disques ; voyants bleus de la façade
    asustor_4bay: { img: window.__acImg("nas",22), x: 30, y: 22, w: 163.0, h: 149.5, bays: [[113.4, 17.4], [133.4, 17.4], [152.6, 15.6], [169.9, 15.6]], by: 71.1, bh: 83.0,
      leds: [{x: 120.0, y: 74.6, m: "#5c605f"}, {x: 139.5, y: 74.6, m: "#2e2e2e"}, {x: 158.6, y: 74.6, m: "#646d6a"}, {x: 175.6, y: 74.6, m: "#6b6b6b"}], st: {x: 81.3, y: 123.7, m: "#bfcbf3"}, link: {x: 81.3, y: 128.9, m: "#cbd3f8"}, pwr: [90.8, 41.6, 2.6], col: '#3ddc5a' },
    // asustor_2bay : NAS Asustor (2 bays), photo détourée, LED vertes des disques ; voyants bleus de la façade
    asustor_2bay: { img: window.__acImg("nas",23), x: 45, y: 22, w: 127.7, h: 149.5, bays: [[120.0, 21.4], [142.6, 21.4]], by: 57.7, bh: 97.2,
      leds: [{x: 127.4, y: 63.8, m: "#69796c"}, {x: 150.9, y: 63.8, m: "#838f8b"}], st: {x: 87.7, y: 120.1, m: "#7494cd"}, link: {x: 87.7, y: 126.2, m: "#7f94c3"}, pwr: [95.1, 39.4, 2.6], col: '#3ddc5a' },
  };
  // NAS générique de 12 baies : 6 colonnes × 2 rangées (1 à 6 en haut, 7 à 12 en bas), LED de chaque disque sous sa baie (#1148)
  const genericNas12 = () => {
    const W = 200, x0 = 12, bw = 28.5, bh = 50, px = (v) => +v.toFixed(1), rows = [40, 100];
    const bays = rows.flatMap((y) => Array.from({ length: 6 }, (_, i) => [px(x0 + 7 + i * (bw + 3)), bw, y, bh]));
    const tray = bays.map(([x, w, y, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#14161a" stroke="#383d45" stroke-width=".8"/>`
      + Array.from({ length: 5 }, (_, k) => `<rect x="${px(x + 3)}" y="${px(y + 5 + k * 3.2)}" width="${px(w - 6)}" height="1.1" rx=".5" fill="#23272d"/>`).join('')
      + `<rect x="${px(x + w * 0.2)}" y="${y + h - 9}" width="${px(w * 0.6)}" height="4" rx="2" fill="#3b4048"/>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" width="300" height="180">
<rect x="${x0}" y="22" width="${W}" height="142" rx="8" fill="#202328" stroke="#4a5059" stroke-width="1.2"/>
<rect x="${x0 + 2}" y="23" width="${W - 4}" height="4" rx="2" fill="#2f343b"/>${tray}
<circle cx="199" cy="33" r="4.6" fill="#15171a" stroke="#4a5059" stroke-width="1"/></svg>`;
    return { img: 'data:image/svg+xml;utf8,' + encodeURIComponent(svg), x: 0, y: 0, w: 300, h: 180, bays, by: 40, bh: 110,
      leds: bays.map(([x, w, y, h]) => ({ x: px(x + w / 2), y: y + h + 4.5, m: '#202328' })), st: { x: 24, y: 33, m: '#202328' }, link: null, pwr: [199, 33, 3.6], col: '#3ddc5a' };
  };
  // NAS générique de 1, 2, 4, 5, 6 ou 8 baies : dessiné en SVG (pas de photo), mêmes calques animés que les modèles photo.
  // Le dessin occupe toute la scène 300 × 180 : ses coordonnées sont celles de la scène (baies côte à côte, LED des disques sous chaque baie).
  const genericNas = (n) => {
    if (n === 12) return genericNas12();
    const W = { 1: 66, 2: 100, 4: 152, 5: 178, 6: 196, 8: 200 }[n], x0 = 112 - W / 2, m = n === 8 ? 7 : 9, g = n === 8 ? 2 : 3, by = 44, bh = 84, ly = 142;
    const bw = (W - 2 * m - g * (n - 1)) / n, bays = Array.from({ length: n }, (_, i) => [+(x0 + m + i * (bw + g)).toFixed(1), +bw.toFixed(1)]);
    const px = (v) => +v.toFixed(1), leds = bays.map(([x, w]) => ({ x: px(x + w / 2), y: ly, m: '#202328' }));
    const st = { x: px(x0 + 13), y: 36, m: '#202328' }, pwr = [px(x0 + W - 13), ly, 5];
    const tray = bays.map(([x, w]) => `<rect x="${x}" y="${by}" width="${w}" height="${bh}" rx="2" fill="#14161a" stroke="#383d45" stroke-width=".8"/>`
      + Array.from({ length: 6 }, (_, k) => `<rect x="${px(x + 3)}" y="${by + 5 + k * 3.2}" width="${px(w - 6)}" height="1.1" rx=".5" fill="#23272d"/>`).join('')
      + `<rect x="${px(x + w * 0.2)}" y="${by + bh - 11}" width="${px(w * 0.6)}" height="4" rx="2" fill="#3b4048"/>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" width="300" height="180">
<rect x="${px(x0)}" y="28" width="${W}" height="132" rx="8" fill="#202328" stroke="#4a5059" stroke-width="1.2"/>
<rect x="${px(x0 + 2)}" y="29" width="${W - 4}" height="5" rx="2.5" fill="#2f343b"/>${tray}
<circle cx="${pwr[0]}" cy="${pwr[1]}" r="6.4" fill="#15171a" stroke="#4a5059" stroke-width="1"/></svg>`;
    return { img: 'data:image/svg+xml;utf8,' + encodeURIComponent(svg), x: 0, y: 0, w: 300, h: 180, bays, by, bh, leds, st, link: null, pwr, col: '#3ddc5a' };
  };
  [1, 2, 4, 5, 6, 8, 12].forEach((n) => { MODELS[`generic_${n}`] = genericNas(n); });
  /* UniFi UNAS (Ubiquiti), drawn from the front in the 300 × 180 scene. bays: [x, width, y, height]; lcd: screen [x, y, width, height]; light: status light.
     The rack models take the whole width, with the ring and the bars above */
  // UNAS 2: its drives are not visible from the front, its own screen shows them (see UNAS2)
  const unas2 = (label, black) => ({ label, unas: true, own: black ? 'black' : 'white', wide: 135, bays: [[7, 28, 72, 17], [37, 28, 72, 17]], col: '#2f9bff' });
  // UNAS 4: the same front, 6 mm narrower, with four drives on the screen
  const unas4 = (label, black) => ({ ...unas2(label, black), wide: 129, bays: [[7, 28, 68, 12], [37, 28, 68, 12], [7, 28, 81.5, 12], [37, 28, 81.5, 12]] });
  // UNAS Pro (442.4 × 87.4 mm), Pro 4 (43.7 mm high) and Pro 8 (87.4 mm), from the front, measured in mm from its upper left corner. doors: drives [x, y], 105.5 × h, r: the black openings behind them,
  // name: [x, y, middle], slits: rows of air slits. scr: the screen of the Pro; bar: the light bar of the Pro 4 and Pro 8, which have no screen
  const unasRack = (label, u, { doors, h, r, name, no, slits, scr, bar, reset, extra = '' }) => {
    const K = 290 / 442.4, H = u * 43.7, X = 5, Y = +(166 - H * K).toFixed(1), f = (v) => +v.toFixed(2), at = (x, y) => [f(X + x * K), f(Y + y * K)], F = 'font-family="system-ui,-apple-system,sans-serif"';
    const front = `<g class="photo" transform="translate(${X} ${Y}) scale(${K.toFixed(5)})"><defs><linearGradient id="ns-us" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cacbcd"/><stop offset=".6" stop-color="#c5c6c8"/><stop offset="1" stop-color="#bcbdbf"/></linearGradient><linearGradient id="ns-ud" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cacbcc"/><stop offset="1" stop-color="#bfc0c2"/></linearGradient><linearGradient id="ns-uc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d747b"/><stop offset=".5" stop-color="#8d949b"/><stop offset="1" stop-color="#4d545b"/></linearGradient></defs>
<rect width="442.4" height="${H}" rx="1.2" fill="#7f8183"/><rect x=".4" y=".35" width="441.6" height="${H - .7}" rx="1" fill="url(#ns-us)"/><path d="M1.2 .95H441.2" stroke="#fff" stroke-width=".8" opacity=".9"/><path d="M1 ${H - .7}H441.4" stroke="#77797b" stroke-width=".7" opacity=".7"/>
${slits.map((y) => [0, 1, 2, 3, 4].map((i) => `<rect x="${f(36.4 + i * 77.5)}" y="${y}" width="74.4" height="1.4" rx=".4" fill="#1b1c1d"/><path d="M${f(36.9 + i * 77.5)} ${y + 1.5}h73.4" stroke="#e4e5e6" stroke-width=".25"/>`).join('')).join('')}
${r.map(([x, y, w, q]) => `<rect x="${x}" y="${y}" width="${w}" height="${q}" rx=".5" fill="#0c0d0e"/><path d="M${x} ${f(y + q + .15)}h${w}" stroke="#e2e3e4" stroke-width=".3"/><path d="M${x + 1} ${y + 3.2}v${f(q - 6.4)}" stroke="#77797b" stroke-width=".7"/>`).join('')}
${doors.map(([x, y], i) => `<rect x="${f(x - .7)}" y="${y}" width="1.2" height="${h}" fill="#5c5e60"/><rect x="${x}" y="${y}" width="105.4" height="${h}" rx=".5" fill="url(#ns-ud)"/><path d="M${f(x + .4)} ${y + .25}h104.6" stroke="#ececed" stroke-width=".4"/><path d="M${f(x + 105.2)} ${y + .4}v${h - .8}" stroke="#909294" stroke-width=".4"/><circle cx="${f(x + 95.8)}" cy="${f(y + h / 2)}" r="1.5" fill="#a5a7a9"/><text x="${f(x + 52)}" y="${f(y + h + no)}" font-size="2.7" text-anchor="middle" fill="#3b3d3f" ${F}>${i + 1}</text>`).join('')}
<text x="${name[0]}" y="${name[1]}" font-size="3" font-weight="700" fill="#232527"${name[2] ? ' text-anchor="middle"' : ''} ${F}>UNAS<tspan font-weight="400"> ${label.slice(11)}</tspan></text>${bar ? `<rect x="${bar[0]}" y="${bar[1]}" width="23.3" height="1.4" rx=".4" fill="#77797b"/>` : ''}${scr ? `<rect x="${scr[0]}" y="${scr[1]}" width="23.2" height="23.2" rx="2.4" fill="#05060b"/>` : ''}<circle cx="${reset[0]}" cy="${reset[1]}" r=".5" fill="#2a2b2c"/><text x="${reset[0] + 1.8}" y="${reset[1] + .6}" font-size="1.7" fill="#5c5e60" ${F}>RESET</text>${extra}</g>`;
    const [sx, sy] = scr ? at(scr[0] + 11.6, scr[1] + 11.6) : [], S = 11.6 * K, c = 7.4 * K; // the lines of the screen carry the colour of the state
    return { label, unas: true, rack: true, front, bays: doors.map(([x, y]) => [...at(x, y), f(105.4 * K), f(h * K)]).map(([x, y, w, q]) => [x, w, y, q]), by: Y, bh: H * K, leds: doors.map(([x, y]) => ({ x: at(x + 95.8, 0)[0], y: at(0, y + h / 2)[1], m: 'none' })), col: '#2f9bff', lr: .95,
      st: bar ? { x: at(bar[0] + 11.65, 0)[0], y: at(0, bar[1] + .7)[1] } : { x: sx, y: sy }, stBar: bar && [f(24 * K), 1.3, 0], lines: scr && `M${f(sx - S)} ${sy}H${f(sx - c)}M${f(sx + c)} ${sy}H${f(sx + S)}M${sx} ${f(sy - S)}V${f(sy - c)}M${sx} ${f(sy + c)}V${f(sy + S)}M${f(sx - c)} ${sy}a${f(c)} ${f(c)} 0 1 0 ${f(2 * c)} 0a${f(c)} ${f(c)} 0 1 0 ${f(-2 * c)} 0Z`, chip: [288, Y, 12, Y, .8], pool: [116, 66], back: [246, 34], fan: [270, 34] };
  };
  // the two network ports of the UNAS Pro
  const unasPorts = '<rect x="386.6" y="20.9" width="16.8" height="13.7" fill="#cfd0d1" stroke="#17181a" stroke-width=".35"/><path d="M388.5 24.6H391V22.3H392.4V21.4H397.4V22.3H398.8V24.6H401.3V32.4H388.5Z" fill="#090a0a" stroke="#3a3b3c" stroke-width=".4"/><path d="M390 29.6l.8 2.4M391 29.6l.8 2.4M392 29.6l.8 2.4M393 29.6l.8 2.4M394 29.6l.8 2.4M395 29.6l.8 2.4M396 29.6l.8 2.4M397 29.6l.8 2.4" stroke="#6b6a3c" stroke-width=".25"/><rect x="399" y="22.4" width="3.5" height="2.1" fill="#fff"/><rect x="406.1" y="24.8" width="15" height="9.8" rx=".3" fill="#e1e2e3" stroke="#17181a" stroke-width=".35"/><rect x="406.7" y="25.4" width="13.8" height="8.6" fill="url(#ns-uc)"/><path d="M406.9 25.6H420.3M408 26H411.6" stroke="#111" stroke-width=".5"/><path d="M409.6 26.8H413.8V30.6H412L410.6 29H409.6Z" fill="#a9b0b7"/><path d="M413.7 25.5V34" stroke="#14171a" stroke-width=".4"/><path d="M410.4 34.2H416.8V35.6Q416.8 36.2 416.2 36.2H411Q410.4 36.2 410.4 35.6Z" fill="#0b0c0c"/><path d="M411 33.7H416" stroke="#fff" stroke-width=".5"/><rect x="412.3" y="19.5" width="2.5" height="2.4" rx=".3" fill="#fff" stroke="#17181a" stroke-width=".25"/><rect x="406" y="38" width="15.1" height="2.6" rx=".4" fill="#8f9193"/><g font-family="system-ui,-apple-system,sans-serif" text-anchor="middle"><text x="394.9" y="18" font-size="2.7" fill="#3b3d3f">1</text><text x="413.5" y="18" font-size="2.7" fill="#3b3d3f">2</text><text x="413.5" y="40.1" font-size="2.1" font-weight="600" fill="#dcdddd">10G</text></g>';
  Object.assign(MODELS, {
    unifi_unas_2: unas2('UniFi UNAS 2'), unifi_unas_2_black: unas2('UniFi UNAS 2 (black)', true), unifi_unas_4: unas4('UniFi UNAS 4'), unifi_unas_4_black: unas4('UniFi UNAS 4 (black)', true),
    unifi_unas_pro: unasRack('UniFi UNAS Pro', 2, { doors: [...[39.1, 147.7, 256.3].map((x) => [x, 11]), ...[6.8, 115.3, 223.8, 332.3].map((x) => [x, 48.2])], h: 28.4, no: 3.8, r: [[36.5, 10.4, 326, 29.2], [4.7, 47.7, 433.6, 29.3]], slits: [2.9, 83.5], scr: [5.1, 13.4], name: [16.7, 41.7, 1], reset: [428, 83.9], extra: unasPorts }),
    unifi_unas_pro_4: unasRack('UniFi UNAS Pro 4', 1, { doors: [0, 1, 2, 3].map((i) => [7 + i * 108.1, 8.4]), h: 27.8, no: 4.4, r: [[3.9, 7.8, 434.5, 28.7]], slits: [2.7], bar: [4.9, 2.7], name: [9, 40.7], reset: [427.2, 40.5] }),
    unifi_unas_pro_8: unasRack('UniFi UNAS Pro 8', 2, { doors: [10.6, 48].flatMap((y) => [0, 1, 2, 3].map((i) => [6.5 + i * 108.2, y])), h: 28.6, no: 3.5, r: [[4, 10, 434.4, 29.7], [4, 47.4, 434.4, 29.7]], slits: [3.2, 83.6], bar: [4.7, 3.2], name: [9, 8.2], reset: [427, 83.6] }),
  });
  const unasKey = (m) => { const n = String(m || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^unifi/, ''); return /^unas/.test(n) ? Object.keys(MODELS).find((k) => MODELS[k].unas && k.replace(/^unifi|_/g, '') === n) : undefined; };
  /* state of the storage, under the names of the different integrations → what is drawn: [colour, run (work in progress) or bad, symbol (22 × 22, centred on 0)], the most serious first */
  const POOL = {
    error: ['var(--ns-alert)', 'bad', 'M-3.6 -3.6L3.6 3.6M3.6 -3.6L-3.6 3.6'], filesystem: ['var(--ns-alert)', 'bad', 'M-3.8 -5.4H1.4L4.2 -2.6V5.4H-3.8ZM-1.6 -.6L2 3M2 -.6L-1.6 3'], bad_blocks: ['var(--ns-alert)', 'bad', 'M-4.6 -4.6H4.6V4.6H-4.6ZM0 -4.6V4.6M-4.6 0H4.6M1.4 1.4L3.4 3.4M3.4 1.4L1.4 3.4'],
    degraded: ['#ff7a1a', 'bad', 'M0 -5.5L6 4.5H-6ZM0 -2V1M0 2.8V2.9'], bad_blocks_risk: ['#e08a00', 'bad', 'M-4.6 -4.6H4.6V4.6H-4.6ZM0 -4.6V4.6M-4.6 0H4.6'], at_risk: ['#e08a00', 'bad', 'M0 -5.8L4.8 -4V.4C4.8 3.4 2.6 5 0 6C-2.6 5 -4.8 3.4 -4.8 .4V-4ZM0 -2.6V1M0 3V3.1'], problem: ['var(--ns-alert)', 'bad', 'M0 -5V1.2M0 4.4V4.5'],
    maintenance: ['#7c4dff', 'run', 'M-4.6 4.6L.4 -.4M1 -5A3.4 3.4 0 0 0 5 -1L2.6 -1.4L1.4 -2.6Z'], repairing: ['#2f9bff', 'run', 'M-5 0H-2M2 0H5M0 -5V-2M0 2V5M-2 -2H2V2H-2Z'], replacing: ['#2f9bff', 'run', 'M-5 -2.4H4.4M2 -5L4.6 -2.4L2 .2M5 2.6H-4.4M-2 0L-4.6 2.6L-2 5.2'], expanding: ['#2f9bff', 'run', 'M-5.4 0H5.4M-3 -2.6L-5.6 0L-3 2.6M3 -2.6L5.6 0L3 2.6'],
    syncing: ['#2f9bff', 'run', 'M-4.8 -1.4A5 5 0 0 1 4 -3.2M4.4 -5.8V-2.8H1.4M4.8 1.4A5 5 0 0 1 -4 3.2M-4.4 5.8V2.8H-1.4'], initializing: ['#2f9bff', 'run', 'M-3.8 -5.5H3.8M-3.8 5.5H3.8M-3 -5.5C-3 -2 0 -1.2 0 0S-3 2 -3 5.5M3 -5.5C3 -2 0 -1.2 0 0S3 2 3 5.5'], scrubbing: ['#17a2a2', 'run', 'M-1.2 -5A3.8 3.8 0 1 0 -1.1 -5ZM1.6 1.6L5.2 5.2'], scrub_paused: ['#17a2a2', '', 'M-2.4 -4V4M2.4 -4V4'],
    unknown: ['#8d97a3', '', 'M-2.5 -2.5A2.6 2.6 0 1 1 0 .8V1.5M0 4.7V4.8'], unavailable: ['#8d97a3', '', 'M0 -5.5A5.5 5.5 0 1 0 .1 -5.5ZM-3.7 3.7L3.7 -3.7'], unprotected: ['#1f9d55', '', 'M0 -5.8L4.8 -4V.4C4.8 3.4 2.6 5 0 6C-2.6 5 -4.8 3.4 -4.8 .4V-4Z'], healthy: ['#1f9d55', '', 'M-4.4 .2L-1.4 3.4L4.6 -3.4'],
  };
  const POOL_RE = [['filesystem', /filesystem/], ['bad_blocks', /badblocksdetected/], ['bad_blocks_risk', /badblocks/], ['at_risk', /atrisk/], ['unprotected', /nodataprotection/], ['degraded', /degrad/], ['error', /error|fail|crash/], ['maintenance', /maintenance/], ['scrub_paused', /scrub.*paus|^paused$/], ['scrubbing', /scrub|^inprogress$/], ['replacing', /replac/], ['expanding', /expand/], ['repairing', /repair|rebuild/], ['syncing', /sync/], ['initializing', /init|creat/], ['healthy', /^(healthy|fullyoperational|optimal|ok|good|normal|online|idle)$/], ['unavailable', /^unavailable$/]];
  const BACK = { running: ['#2f9bff', 'M-3.5 1.5A3 3 0 0 1 -3 -4A4 4 0 0 1 4 -3.6A2.7 2.7 0 0 1 4 1.5M0 5.5V-1.2M-2.4 1L0 -1.4L2.4 1'], done: ['#1f9d55', 'M-3.5 .5A3 3 0 0 1 -3 -5A4 4 0 0 1 4 -4.6A2.7 2.7 0 0 1 4 .5M-2.4 3.4L-.4 5.4L3.4 1.6'], failed: ['var(--ns-alert)', 'M-3.5 .5A3 3 0 0 1 -3 -5A4 4 0 0 1 4 -4.6A2.7 2.7 0 0 1 4 .5M-2 1.8L2 5.4M2 1.8L-2 5.4'], cancelled: ['#e08a00', 'M-3.5 .5A3 3 0 0 1 -3 -5A4 4 0 0 1 4 -4.6A2.7 2.7 0 0 1 4 .5M-2.6 3.8H2.6'], idle: ['#8d97a3', 'M-3.5 3A3 3 0 0 1 -3 -2.5A4 4 0 0 1 4 -2.1A2.7 2.7 0 0 1 4 3Z'], unknown: ['#8d97a3', POOL.unknown[2]] };
  const FANS = { overheat: 'M9 -5V1M9 4.6V4.7', cpu_floor: 'M9 5V-4M6 -1L9 -4.4L12 -1', cpu_overheat: 'M9 6V-5M6 0L9 -3.4L12 0M6 -3.6L9 -7L12 -3.6', no_temperature_data: 'M7 -3A2.4 2.4 0 1 1 9.4 .4V1.4M9.4 4.6V4.7', unknown: 'M7 0H11', none: '' };
  // alias : modèles au même boîtier qu'un modèle dessiné, acceptés dans model mais absents de la liste de l'éditeur
  // Orthographic front elevations and the preserved optional angled view. Positions also drive the hit targets.
  const diskStation = (model, n, side = false) => {
    const wide = n > 4, covered = model === 'DS220';
    // OEM front-width/height ratios: 108/165, 106/166, 199/166, 282/166, 343/166.
    const h = wide ? (n === 8 ? 96 : 112) : 136;
    const w = Math.round(h * (covered ? 108 / 165 : [0, 0, 106 / 166, 0, 199 / 166, 0, 282 / 166, 0, 343 / 166][n]));
    const x = 112 - w / 2 - (side ? 7 : 0), y = 97 - h / 2, dx = side ? (wide ? 15 : 24) : 0;
    const rail = w - 17, inset = wide ? 22 : (covered ? 4 : 10);
    const bw = (w - inset - (wide ? inset : 21)) / n, by = wide ? 15 : 12, bh = h - by - 18;
    const bays = Array.from({ length: n }, (_, i) => [x + inset + i * bw, bw, y + by, bh]);
    const point = (a, b) => ({ x: x + a, y: y + b, m: '#0a0c0e' });
    const leds = bays.map((_, i) => wide ? point(inset + (i + .5) * bw, by + 4) : point(w - 2, 23 + (covered ? 20 : 0) + i * 10));
    const st = wide ? point(w / 2 - 32, 7) : point(w - 2, 13);
    const grad = (id, colors, vertical = false) => `<linearGradient id="ds-${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${colors.split(' ').map((v, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="#${v}"/>`).join('')}</linearGradient>`;
    const tray = bays.map(([left], i) => `
      <g transform="translate(${left - x} ${by})">
        <rect x=".9" y="2" width="${bw - 1}" height="${bh}" rx="2" fill="#030406"/>
        <rect x=".7" width="${bw - 1.8}" height="${bh}" rx="2" fill="url(#ds-tray)" stroke="#0d0e10" stroke-width=".55"/>
        <path d="M1.7 ${bh - 2}V2Q1.7 1 3 1H${bw - 3}" stroke="#fff" stroke-opacity=".14" fill="none" stroke-width=".6"/>
        <g transform="translate(${bw / 2} ${bh * .79})">
          <circle r="${wide ? 2.65 : 3.85}" fill="url(#ds-rim)"/><circle r="${wide ? 2.1 : 3.1}" fill="#050508"/>
          <path d="M-1.6 0H1.6M0 0V1.1" stroke="#39383a" stroke-width=".7"/>
          <text y="11" text-anchor="middle" fill="#161718" font-size="3">${i + 1}</text>
        </g>
      </g>`).join('');
    const button = (a, b) => `<g transform="translate(${a} ${b})"><rect width="13" height="9" rx="1" fill="#060709"/><rect x=".6" y=".6" width="11.8" height="7.8" rx=".9" fill="url(#ds-key)"/><path d="M6.5 2v2.7M5.3 3a2.1 2.1 0 1 0 2.4 0" fill="none" stroke="#82919c" stroke-width=".6"/></g>`;
    const usb = `<rect width="5" height="12" rx=".6" fill="#070708" stroke="#838384" stroke-width=".5"/><rect x="1" y="1.2" width="1.4" height="9.6" fill="#25589c"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" width="300" height="180" data-view="${side ? 'side' : 'front'}">
      <defs>
        ${grad('rim', '131313 343536 a4a5a6', true)}
        ${grad('case', '494b4c 313335 27292b 3b3d3f 222425')}
        ${grad('side', '171719 232326 101114', true)}
        ${grad('tray', '404143 353638 303133 242528', true)}
        ${grad('key', '404245 18191b', true)}
        ${grad('cover', '555759 303133 191a1d')}
      </defs>
      <g transform="translate(${x} ${y})" font-family="Arial,sans-serif">
        <ellipse cx="${w / 2 + (side ? 6 : 0)}" cy="${h + 4}" rx="${w / 2 + (side ? 10 : 2)}" ry="2.6" fill="#000" opacity=".25"/>
        <path d="M7 ${h}v4h12v-4m${w - 40} 0v4h13v-4${side ? 'm11 0v3h10v-9' : ''}" fill="#121214"/>
        ${side ? `<g data-side-panel=""><path d="M${w - 7} 0Q${w} -1 ${w + 3} 4L${w + dx} 28V${h - 7}Q${w + dx} ${h} ${w + dx - 6} ${h}H${w - 8}Z" fill="url(#ds-side)"/>
        <text transform="translate(${w + 1} ${h * .54}) skewY(19) scale(${dx / 47} 1)" font-size="10" font-weight="bold" fill="#080809" stroke="#414143" stroke-width=".22">Synology</text></g>` : ''}
        <rect width="${w}" height="${h}" rx="5" fill="url(#ds-case)" stroke="#18191b" stroke-width=".65"/>
        <path d="M.6 ${h - 6}V6Q.6 .5 6 .5H${w - 6}" stroke="#fff" opacity=".24" fill="none"/>
        <rect x="${inset - 4}" y="${by - 4}" width="${bw * n + 8}" height="${bh + 14}" rx="4" fill="url(#ds-key)" stroke="#202023"/>
        <rect x="${inset - 1}" y="${by - 1}" width="${bw * n + 2}" height="${bh + 4}" rx="2" fill="#09090b"/>
        ${covered ? `<path d="M0 3L57 0H63Q72 0 72 8V70L61 78V121L55 128H0Z" fill="#090a0c"/>
          <path d="M0 3L57 0H62Q71 0 71 8V68L60 76V119L54 125H0Z" fill="url(#ds-cover)"/>
          <path d="M57 0H62Q71 0 71 8V68L60 76V119L54 125L57 119Z" fill="url(#ds-rim)" opacity=".52"/>
          <path d="M0 3L6 1V120L0 125Z" fill="#18191a"/>` : tray}
        ${wide ? `<text x="4" y="8" font-size="4.4" fill="#ddd">Synology</text>${button(w / 2 - 6, 2)}
          <text x="${w / 2 - 29}" y="8" font-size="2.6" fill="#ccc">STATUS</text>
          ${[1,2,3,4].map(k => `<circle cx="${w / 2 + 9 + k * 7}" cy="7" r="1" fill="#111"/>`).join('')}
          <g transform="translate(${w - 17} ${h - 1}) rotate(-90) scale(.78)">${usb}</g>` :
          `<path d="M${rail} 0v${h}" stroke="#141416" opacity=".6"/>
          ${['STATUS', ...(covered ? ['LAN 1','LAN 2'] : []), ...bays.map((_, i) => 'DISK ' + (i + 1))].map((t, i) =>
            `<text x="${w - 5}" y="${14 + i * 10}" font-size="2.6" fill="#c6c6c6" text-anchor="end">${t}</text>`).join('')}
          <g transform="translate(${rail + 4} ${h - (covered ? 55 : 45)})">${usb}<text x="6" y="7" font-size="2.5" fill="#ccc">SS</text></g>
          ${covered ? '<rect x="79" y="96" width="10" height="5" rx="2" fill="#141416"/><text x="81" y="100" fill="#aaa" font-size="4">C</text>' : ''}
          ${button(rail + 2, h - (covered ? 28 : 21))}`}
        <text x="${covered ? 9 : w - (wide ? 34 : 16)}" y="${h - (covered ? 16 : 5)}" font-size="3.35" fill="#d1d1d1">${model}+</text>
      </g></svg>`;
    return { ds: true, view: side ? 'side' : 'front', label: `Synology ${model}+`, img: 'data:image/svg+xml;utf8,' + encodeURIComponent(svg),
      x: 0, y: 0, w: 300, h: 180, covered, bays, by: y + by, bh, leds, st, pwr: [0, 0, 0], col: '#a4df52' };
  };
  for (const [model, n] of Object.entries({ DS220: 2, DS720: 2, DS920: 4, DS923: 4, DS1621: 6, DS1821: 8 })) {
    MODELS[`synology_${model.toLowerCase()}_plus`] = { ...diskStation(model, n), angled: diskStation(model, n, true) };
  }

  // QNAP TS-x64 and TS-873A. ds opts into measured drive status. Closed fronts retain individual bay targets.
  const qnapPlus = (model, n, side = false) => {
    const covered = n !== 8, h = covered ? 138 : 105, w = covered ? (40 + 32.5 * n) * h / 165 : 192;
    const depth = side ? (covered ? 29 : 22) : 0, x = 112 - (w + depth) / 2, y = 96 - h / 2;
    const rail = w - (covered ? 24 : 30), by = covered ? 14 : 32;
    const bh = h - by - 6, pitch = (rail - 8) / n;
    const bays = Array.from({ length: n }, (_, i) => [x + 5 + i * pitch, pitch - .6, y + by, bh]);
    const lamp = (a, b) => ({ x: x + a, y: y + b, m: '#252426' });
    const st = covered ? lamp(rail + 14, 30) : lamp(9, 10);
    const leds = bays.map(([a, b], i) => covered ? lamp(rail + 14, 51 + i * 7) : lamp(a + b / 2 - x, 29));
    const gradient = (id, colors, vertical = false) => `<linearGradient id="q-${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${colors.split(' ').map((v, i, a) =>
      `<stop offset="${i / (a.length - 1)}" stop-color="#${v}"/>`).join('')}</linearGradient>`;
    const logo = (a, b) => `<text x="${a}" y="${b}" font-family="Arial,sans-serif" font-size="6" font-weight="900" fill="#eee" textLength="21" lengthAdjust="spacingAndGlyphs">QNAP</text>`;
    const usb = `<rect width="5" height="12" rx=".5" fill="#070709" stroke="#888" stroke-width=".45"/><path d="M2 1v10" stroke="#ab2718" stroke-width="1.7"/><path d="M.5 1v10" stroke="#e4dedd" stroke-width=".42"/>`;
    const power = `<path d="M0 -2v2.1M-1 -1a1.75 1.75 0 1 0 2 0" fill="none" stroke="currentColor" stroke-width=".5"/>`;
    const round = (b, icon) => `<g transform="translate(${rail + 10} ${b})" color="#796449">
      <circle r="5.8" fill="url(#q-key)" stroke="#57462f" stroke-width=".76"/><path d="M-5 0a5 5 0 0 1 10 0" stroke="#f9edcd" fill="none" stroke-width=".6"/>${icon}</g>`;
    const door = `<rect width="${w}" height="${h}" rx="11" fill="url(#q-gold)"/>
      <path d="M${rail} 0V${h}H11Q0 ${h} 0 ${h - 11}V11Q0 0 11 0Z" fill="url(#q-glass)" stroke="#626265" stroke-width=".8"/>
      <path d="M2 ${h - 12}V11Q2 2 11 2H${rail - 1}" stroke="#49494b" fill="none" stroke-width=".55"/>
      <path d="M${rail} 0L1 52V12Q1 1 11 1Z" fill="#fff" opacity=".036"/>
      <path d="M${rail} 0h10q10 0 10 11v${h - 22}q0 11 -10 11h-10Z" fill="url(#q-face)" stroke="#fff" stroke-opacity=".46" stroke-width=".5"/>
      ${logo(7, 14)}${round(12, power)}
      ${Array.from({ length: n + 3 }, (_, i) => `<g transform="translate(${rail + 9} ${30 + i * 7})">
        <rect x="-1.7" y="-1.7" width="3" height="3.4" rx=".35" fill="${i < 3 ? '#988869' : '#5e594f'}"/>
        <text x="-.2" y="1" text-anchor="middle" font-size="2.8" fill="#fff">${i < 3 ? ['i','↔','U'][i] : i - 2}</text>
        ${i === 1 || i === 2 ? '<circle cx="5" r="1" fill="#575042"/>' : ''}</g>`).join('')}
      <g transform="translate(${rail + 7.5} 102)">${usb}</g>
      ${round(124, '<path d="M-2 -2h3v3h-3zM0 2h2v-3" fill="none" stroke="currentColor" stroke-width=".5"/>')}`;
    const open = `<rect width="${w}" height="${h}" rx="2" fill="url(#q-body)"/>
      <path d="M1 2H${rail}V30H1Z" fill="#0f1012"/><path d="M1 30H${rail}" stroke="#55565a" stroke-width=".5"/>
      ${[15,19,23].map(b => `<rect x="7" y="${b}" width="4" height="1.4" fill="#434345"/>`).join('')}
      ${logo(rail + 4, 12)}<rect x="${rail + 3}" y="15" width="24" height="18" rx=".6" fill="#df5738"/>
      <text x="${rail + 5}" y="20" font-size="4" font-weight="bold" fill="white">TS-873A</text>
      <rect x="${rail + 4}" y="22" width="22" height="10" fill="#f7f4f0"/>
      <path d="M${rail + 6} 24h14m-14 2h17m-17 2h10" stroke="#a89b96" stroke-width=".5"/>
      <rect x="3" y="31" width="${rail - 4}" height="69" fill="#080809"/>
      ${bays.map(([a,b]) => `<g transform="translate(${a - x} 32)">
        <rect width="${b}" height="66" rx="1" fill="url(#q-tray)"/>
        <rect x="1" y=".4" width="${b - 4}" height="51" rx=".9" fill="url(#q-tab)" stroke="#141416" stroke-width=".5"/>
        <path d="M1 50V1H${b - 4}" stroke="#777" fill="none" stroke-width=".5"/>
        <circle cx="7" cy="44" r="2.65" fill="#151517" stroke="#565659" stroke-width=".48"/>
        <path d="M7 42.5v3" stroke="#69696b" stroke-width=".8"/>
        <path d="M0 52H${b}M0 57H${b}" stroke="#09090a" stroke-width="1.4"/>
        <rect x="1" y="58" width="${b - 3}" height="7" fill="url(#q-tab)"/></g>`).join('')}
      <g transform="translate(${rail + 6} 64)" color="#ccc"><rect width="17" height="9" rx="1" fill="#19191b" stroke="#414244"/>
        <g transform="translate(8 4)">${power}</g><rect y="11" width="17" height="14" rx="1" fill="#19191b" stroke="#444"/>
        <g transform="translate(3 12)">${usb}</g><path d="M11 16h3v3h-3z" stroke="#aaa" stroke-width=".6" fill="none"/></g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" width="300" height="180" data-view="${side ? 'side' : 'front'}">
      <defs>${gradient('body','39393b 262628 242426 2f2f31') + gradient('side','545456 2f2f31 19191b',true) +
        gradient('glass','080809 111114 070709 020203') + gradient('gold','968164 fef2d7 b6a082 706351',true) +
        gradient('face','d5bd98 f6e6c9 e2cfab fae9c9') + gradient('key','fff2d5 d6bd99',true) +
        gradient('tab','454547 363638 313133') + gradient('tray','232325 39393a 141416')}</defs>
      <g transform="translate(${x} ${y})" font-family="Arial,sans-serif">
        <ellipse cx="${(w + depth) / 2}" cy="${h + 3}" rx="${(w + depth) / 2}" ry="3" fill="black" opacity=".18"/>
        <path d="M12 ${h}v4h13v-4m${w - 42} 0v4h13v-4${side ? 'm11 0v3h10v-6' : ''}" fill="#161617"/>
        ${side ? `<g data-side-panel=""><path d="M${w - 11} 0H${w}L${w + depth - 3} 19Q${w + depth} 21 ${w + depth} 27V${h - 8}Q${w + depth} ${h} ${w + depth - 7} ${h}H${w - 12}Z" fill="url(#q-side)"/>
        ${covered ? `<path d="M${w - 2} 3l${depth} 20" stroke="#77777a" stroke-width="1.1"/>` :
          Array.from({length: 31}, (_, i) => `<path d="M${w + 4} ${17 + i * 2.45}l8 3" stroke="#101011" stroke-width=".9"/>`).join('')}</g>` : ''}
        ${covered ? door : open}
      </g></svg>`;
    return { ds: true, qnap: true, view: side ? 'side' : 'front', label: `QNAP ${model}`, img: 'data:image/svg+xml;utf8,' + encodeURIComponent(svg),
      x: 0, y: 0, w: 300, h: 180, covered, bays, by: y + by, bh, leds, st, pwr: [0, 0, 0], col: '#a4df52' };
  };
  for (const [model, n] of Object.entries({ 'TS-264': 2, 'TS-464': 4, 'TS-664': 6, 'TS-873A': 8 })) {
    MODELS[`qnap_${model.toLowerCase().replace('-', '')}`] = { ...qnapPlus(model, n), angled: qnapPlus(model, n, true) };
  }

  // RackStation 1U and 2U fronts. RP variants share the face, with a different model marking.
  const rackStation = (model, side = false) => {
    const tall = model.startsWith('RS1221'), rows = tall ? 2 : 1;
    const w = side ? 194 : 216, h = tall ? 39 : 20, x = side ? 6 : 4, y = 95 - h / 2;
    const rail = tall ? 13 : 11, top = tall ? 13 : 7.6, bw = (w - rail * 2) / 4, bh = (h - top - 1) / rows;
    const bays = Array.from({length: 4 * rows}, (_, i) => [x + rail + i % 4 * bw, bw, y + top + Math.floor(i / 4) * bh, bh]);
    const lamp = (a, b) => ({x: x + a, y: y + b, m: '#131517'});
    const leds = bays.map((_, i) => lamp((tall ? 45 : w / 2 + 10) + i * 3.2, tall ? 10 : 4.8));
    const st = lamp(tall ? 18 : w / 2 - 15, tall ? 10 : 4.8);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" data-view="${side ? 'side' : 'front'}">
      <defs>
        <linearGradient id="rs-face" x2="0" y2="1"><stop stop-color="#505359"/><stop offset=".42" stop-color="#303236"/><stop offset="1" stop-color="#17181a"/></linearGradient>
        <linearGradient id="rs-tray"><stop stop-color="#292a2c"/><stop offset=".62" stop-color="#44464a"/><stop offset="1" stop-color="#343538"/></linearGradient>
        <linearGradient id="rs-lid" x2="1" y2=".2"><stop stop-color="#8b959f"/><stop offset=".42" stop-color="#dde3e7"/><stop offset="1" stop-color="#abb3ba"/></linearGradient>
      </defs>
      <g transform="translate(${x} ${y})" font-family="Arial,sans-serif">
        <ellipse cx="${w/2}" cy="${h+1.2}" rx="${w/2}" ry="2.2" opacity=".15"/>
        ${side ? `<g data-side-panel=""><path d="M8 0l23 -24h${w-16}L${w-8} 0Z" fill="url(#rs-lid)"/>
          <path d="M${w-8} 0l23 -24v${h}l-23 24Z" fill="#71777d"/></g>` : ''}
        <rect width="${w}" height="${h}" rx="1.4" fill="url(#rs-face)"/>
        ${[0,w-10].map(a=>`<g transform="translate(${a} 0)">
          <rect width="10" height="${h}" rx="1.5" fill="#17181b"/>
          <path d="M2 2h2m-2 ${h-4}h2" stroke="#90949a" stroke-width="1.6" stroke-linecap="round"/>
          <rect x="3" y="4" width="4" height="${h-8}" rx="1" fill="url(#rs-face)" stroke="#08090b"/>
        </g>`).join('')}
        ${(tall ? [71,114,157] : [19,w-57]).map(a=>`<path d="M${a} ${tall?7:2}h37m-37 2h37" stroke="#101113" stroke-width="1.25"/>`).join('')}
        <g fill="#e1e3e4"><text x="${tall?14:w/2-40}" y="${tall?5:5.1}" font-size="3.2">Synology</text>
          <text x="${tall?w-29:w/2-28}" y="${tall?5:5.1}" font-size="2.2">${model}+</text></g>
        ${[4,12,39].map(a=>`<circle cx="${st.x-x+a}" cy="${st.y-y}" r="1.1" fill="#0b0d0f" stroke="#68696c" stroke-width=".35"/>`).join('')}
        ${bays.map(([a,b,c,d])=>`<g transform="translate(${a-x} ${c-y})">
          <rect width="${b}" height="${d}" rx="1" fill="#0b0b0d" stroke="#494a4d" stroke-width=".45"/>
          <rect x="1" y="1" width="${b-2}" height="${d-2}" rx="1" fill="#191a1c"/>
          <path d="M4 3h9m-9 2.5h9m-9 2.5h9" stroke="#08090a" stroke-width="1.3"/>
          <rect x="12" y="1.3" width="${b-14}" height="${d-2.6}" rx="1.1" fill="url(#rs-tray)" stroke="#545558" stroke-width=".35"/>
          <circle cx="${b/2}" cy="${d/2}" r="2" fill="#090a0b" stroke="#777" stroke-width=".45"/>
          <path d="M${b/2} ${d/2-1.2}v2.4" stroke="#555" stroke-width=".7"/>
        </g>`).join('')}
      </g></svg>`;
    return { ds: true, rackStation: true, label: 'Synology ' + model + '+', view: side ? 'side' : 'front',
      img: 'data:image/svg+xml;utf8,' + encodeURIComponent(svg), x:0, y:0, w:300, h:180, bays, by:y+top, bh, leds, st,
      lr:.85, mr:1.1, pwr:[0,0,0], col:'#a4df52' };
  };
  for (const model of ['RS422','RS822','RS822RP','RS1221','RS1221RP']) {
    MODELS[`synology_${model.toLowerCase()}_plus`] = { ...rackStation(model), angled: rackStation(model, true) };
  }

  // Four exposed trays. SMART markers are separate from the static hardware lights.
  const qnapFour = (rack, side = false) => {
    const w = rack ? (side ? 190 : 208) : 134, h = rack ? w * 43.3 / 430 : 138;
    const x = 112 - w / 2 - (side ? 10 : 0), y = 96 - h / 2;
    const by = rack ? 6 : 30, bh = h - by - (rack ? .8 : 11), bw = rack ? w / 4 : 25;
    const bays = Array.from({length:4}, (_,i) => [x + (rack ? 0 : 24) + bw*i, bw, y+by, bh]);
    const point = (a,b) => ({x:x+a, y:y+b, m:'#252629'});
    const leds = bays.map((_,i) => rack ? point(w-43+i*5,3) : point(12,36+i*7));
    const st = rack ? point(w-48,3) : point(12,12);
    const trays = bays.map(([a],i) => rack ?
      `<g transform="translate(${a-x} 6)">
        <rect width="${bw}" height="${bh}" fill="#111112" stroke="#666" stroke-width=".4"/>
        <rect x="1" y="1" width="${bw-2}" height="${bh-2}" rx=".8" fill="url(#q-metal)"/>
        <rect x="2" y="1" width="${bw*.7}" height="${bh-2}" fill="url(#q-mesh)"/>
        <path d="M${bw*.75} 1v${bh-2}" stroke="#151515" stroke-width="1.5"/>
      </g>` :
      `<g transform="translate(${24+i*25} 30)">
        <rect width="23.8" height="97" rx=".8" fill="url(#q-white)"/>
        <circle cx="12" cy="58" r="3.3" fill="#949494"/><circle cx="12" cy="58" r="2.6" fill="#eee"/>
        <path d="M11 58h2" stroke="#666" stroke-width=".6"/>
        <rect x="1" y="74" width="21.8" height="21" fill="url(#q-grip)"/>
        <path d="M1 94h22" stroke="#aaa"/>
      </g>`).join('');
    const face = rack ? `
      ${[-6,w+1].map(a=>`<rect x="${a}" y="1" width="5" height="${h-2}" rx="1.5" fill="url(#q-metal)" stroke="#9fa0a1"/>`).join('')}
      <rect width="${w}" height="${h}" fill="#202123" stroke="#676767" stroke-width=".6"/>
      <text x="5" y="4.4" font-size="4.4" fill="#eee">QNAP</text>
      <circle cx="${w-10}" cy="3" r="1.2" fill="#111" stroke="#666" stroke-width=".5"/>` : `
      <rect width="134" height="138" rx="4" fill="url(#q-white)" stroke="#b8b8ba"/>
      <path d="M4 0h20v138H4Q0 138 0 134V4Q0 0 4 0" fill="url(#q-metal)"/>
      <text x="27" y="15" font-size="6" fill="#939398">QNAP</text>
      <rect x="23" y="29" width="102" height="99" rx="1.5" fill="#222"/>
      ${[71,86].map(a=>`<rect x="6" y="${a}" width="11" height="11" rx="1.4" fill="#4d5054" stroke="#202124"/>`).join('')}
      <path d="M11.5 74v2m-1-1a2 2 0 1 0 2 0M10 90h3v3h-3z" fill="none" stroke="#eee" stroke-width=".7"/>
      <rect x="8" y="102" width="6" height="13" rx="1" fill="#181818"/><path d="M11 103v11" stroke="#287cbe" stroke-width="2"/>
      <path d="M5 139h10m106 0h10" stroke="#1e1e1e" stroke-width="2"/>
      ${[19,26].map(a=>`<circle cx="12" cy="${a}" r="1.3" fill="#252629"/>`).join('')}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" data-view="${side?'side':'front'}">
      <defs>
        <linearGradient id="q-white"><stop stop-color="#dfdfe0"/><stop offset=".65" stop-color="#f9f9fa"/><stop offset="1" stop-color="#e7e7e8"/></linearGradient>
        <linearGradient id="q-metal" x2=".2" y2="1"><stop stop-color="#56575a"/><stop offset="1" stop-color="#262628"/></linearGradient>
        <linearGradient id="q-grip" x2=".4" y2="1"><stop stop-color="#737477"/><stop offset="1" stop-color="#ddd"/></linearGradient>
        <pattern id="q-mesh" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><circle cx=".8" cy=".8" r=".4" fill="#101012"/></pattern>
      </defs>
      <g transform="translate(${x} ${y})" font-family="Arial,sans-serif" font-weight="bold">
        <ellipse cx="${w/2}" cy="${h+2}" rx="${w/2}" ry="2" opacity=".13"/>
        ${side ? `<g data-side-panel="" transform="scale(1 ${rack?1:.48})"><path d="M0 0l22 -22h${w}L${w} 0Z" fill="url(#q-white)" stroke="#ccc" stroke-width=".6"/>
          <path d="M${w} 0l22 -22v${rack?h:h/.48}l-22 22Z" fill="#b2b4b7"/></g>` : ''}
        ${face}${trays}
      </g></svg>`;
    return { ds:true, qnap:true, smartOnly:true, label:rack?'QNAP TS-464U':'QNAP TS-433', view:side?'side':'front',
      img:'data:image/svg+xml;utf8,'+encodeURIComponent(svg), x:0,y:0,w:300,h:180,bays,by:y+by,bh,leds,st,
      lr:rack ? .85:1.3,mr:rack?1:1.5,pwr:[0,0,0],col:'#69d7ad' };
  };
  for (const [key,rack] of [['qnap_ts433',false],['qnap_rack_ts464u',true]]) {
    MODELS[key] = { ...qnapFour(rack), angled:qnapFour(rack,true) };
  }

  // Black DiskStation fronts, in millimetres. The marks on the enclosure never indicate state.
  const DSM_FRONTS = {
    synology_ds124: ['DS124',71,166,1],
    synology_ds225_plus: ['DS225+',108,165,2],
    synology_ds425_plus: ['DS425+',199,166,4],
    synology_ds725_plus: ['DS725+',106,166,2],
    synology_ds1825_plus: ['DS1825+',343,166,8],
    synology_ds2422_plus: ['DS2422+',300,270,12]
  };
  for(const [key,[code,width,height,count]] of Object.entries(DSM_FRONTS)){
    MODELS[key]={label:'Synology '+code,dsmFront:true,code,width,height,count,bays:[]};
  }
  function dsmRuntimeConfig(c){
    const out={};
    for(const k of ['model','name','labels','entity_cpu','entity_ram','show_cpu','show_ram','language','compact','animations','illustration_size','transparent']){
      if(Object.hasOwn(c,k))out[k]=c[k];
    }
    return out;
  }
  function dsmFront({code,width:w,height:h,count:n}){
    const rect=(x,y,width,height,fill,r=0)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${fill}"/>`;
    const row=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
    const shell='url(#ds-shell)',tray='url(#ds-tray)',ink='#101113',grey='#73767a';
    const text=(x,y,t,size=4)=>`<text x="${x}" y="${y}" fill="#bfc2c4" font-family="sans-serif" font-size="${size}">${t}</text>`;
    const lock=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${ink}" stroke="#55575b"/>`+rect(x-2,y-.5,4,1,grey);
    const button=(x,y)=>rect(x,y,16,10,ink,2)+rect(x+3,y+2,2,6,'#494e55',1)+rect(x+7,y+2,6,6,'#303337',1);
    const wide=n>=8,covered=n===1||code==='DS225+';
    let art=rect(0,0,w,h,shell,7)+rect(4,h-4,w-8,4,ink,2);
    if(wide){
      const top=n===8?22:48, left=n===8?42:19;
      art+=text(13,14,'Synology',8)+button(w/2-8,7)+text(w-39,h-8,code,6)
        +row(n,i=>rect(w/2+(i<n/2?-18-n/2*10:18)+(i%(n/2))*10,11,6,2,grey,1))
        +rect(left-3,top-3,w-2*left+6,h-top-16,ink,3);
      if(n===8){
        art+=row(n,i=>rect(left+i*32.4,top,30.5,122,tray,2)+lock(left+i*32.4+15,128));
      }else{
        art+=row(n,i=>{
          const x=left+(i%2)*133,y=top+Math.floor(i/2)*34;
          return rect(x,y,129,31,tray,3)+lock(x+112,y+15)+rect(x+5,y+24,119,2,ink,1);
        });
      }
    }else{
      const rail=w-22;
      art+=rect(5,9,rail-4,h-19,ink,4);
      if(covered){
        art+=rect(4,6,rail-1,h-15,tray,4)+text(10,h-15,code);
      }else{
        const pitch=(rail-13)/n;
        art+=row(n,i=>rect(12+i*pitch,15,pitch-2,h-39,tray,2)+lock(11+(i+.5)*pitch,h-48))
          +text(rail+2,h-8,code);
      }
      art+=row(n+(n===1?2:1),i=>rect(w-12,31+i*10,9,2,grey,1))
        +button(rail+3,n===1?118:100);
      if(n>1){
        art+=rect(rail+4,135,14,8,ink,1)+rect(rail+5,139,12,2,'#315371');
        if(code==='DS225+')art+=rect(rail+6,118,10,8,ink,2);
      }
    }
    return `<svg class="dsm-front" data-code="${code}" data-finish="black" role="img" aria-label="Synology ${code}" viewBox="-6 -6 ${w+12} ${h+12}">
      <defs><linearGradient id="ds-shell" x2="0" y2="1"><stop stop-color="#47494b"/><stop offset="1" stop-color="#202224"/></linearGradient>
      <linearGradient id="ds-tray" x2=".8" y2="1"><stop stop-color="#505254"/><stop offset=".6" stop-color="#353638"/><stop offset="1" stop-color="#292a2d"/></linearGradient></defs>
      ${art}</svg>`;
  }
  const DSM_CSS=`
    .dsm .title,.dsm .tile .v,.dsm .tile .l{display:block;white-space:normal;overflow-wrap:anywhere;text-overflow:clip}
    .dsm .title{min-width:0}
    .dsm .tile,.dsm>svg.dsm-front{cursor:default}
    .dsm>svg.dsm-front{height:calc(148px * var(--illus-scale,1));margin:8px auto}
    .dsm.compact>svg.dsm-front{height:84px;flex:none;margin:4px auto}
    .dsm .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
    .dsm .tile::after{content:"";display:block;height:3px;border-radius:2px;width:var(--usage,0%);margin-top:4px;background:var(--ns-blue)}
    @media(prefers-reduced-motion:no-preference){.dsm:not(.noanim) .tile.measured::after{transition:width .3s ease-out}}
  `;

  const ALIAS = { synology_ds215j: 'synology_ds218j', synology_ds216j: 'synology_ds218j', synology_ds220j: 'synology_ds218j', synology_ds223j: 'synology_ds218j' };
  const modelOf = (c) => {
    const M = MODELS[c && c.model] || MODELS[ALIAS[c && c.model]] || MODELS[unasKey(c && c.model)] || MODELS.synology_ds423;
    return c?.view === 'side' && M.angled ? M.angled : M;
  };
  const SVG = (label, M) => {
    // baie : [x, largeur] sur une seule rangée (y et hauteur communs : by, bh), ou [x, largeur, y, hauteur] sur plusieurs rangées
    const bayRect = ([x, w, y = M.by, h = M.bh]) => `x="${x}" y="${y}" width="${w}" height="${h}"`, links = [].concat(M.link || []);
    // voyant : rond (rayon lr, 1,3 par défaut ; masque 1,9) ou barrette inclinée pour les modèles qui ont bar: [largeur, hauteur, angle]
    // (stBar : même chose pour le seul voyant STATUS)
    const ledEl = (cls, l, extra = '', mask = false) => {
      const bar = M.bar || (l === M.st && M.stBar);
      if (!bar) return `<circle class="${cls}" cx="${l.x}" cy="${l.y}" r="${mask ? M.mr || 1.9 : M.lr || 1.3}" ${extra}/>`;
      const [bw, bh, ang] = bar, w = mask ? bw + 1.6 : bw, h = mask ? bh + 2 : bh;
      return `<rect class="${cls}" x="${(l.x - w / 2).toFixed(2)}" y="${(l.y - h / 2).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" rx="${(h / 2).toFixed(2)}" transform="rotate(${ang} ${l.x} ${l.y})" ${extra}/>`;
    };
    if (M.own) return UNAS2(label, M);
    if (M.unas) return UNAS(label, M, ledEl);
    return `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}" style="--ledc:${M.col}">
 <defs>
  <radialGradient id="ns-aura"><stop offset="0" stop-color="#2f9bff" stop-opacity=".5"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="ns-shadow"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="ns-beam" x1="0" x2="1"><stop offset="0" stop-color="#8fd3ff" stop-opacity="0"/><stop offset=".5" stop-color="#8fd3ff" stop-opacity=".45"/><stop offset="1" stop-color="#8fd3ff" stop-opacity="0"/></linearGradient>
  <linearGradient id="ns-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00e5ff"/><stop offset="1" stop-color="#7c4dff"/></linearGradient>
  <linearGradient id="ns-temp" x1="0" x2="1"><stop offset="0" stop-color="#4fc3ff"/><stop offset=".6" stop-color="#ffc400"/><stop offset="1" stop-color="#ff3b30"/></linearGradient>
  <clipPath id="ns-bays">${M.bays.map((b) => `<rect ${bayRect(b)} rx="1.5"/>`).join('')}</clipPath>
 </defs>
 <ellipse class="aura" cx="112" cy="96" rx="112" ry="78" fill="url(#ns-aura)"/>
 <ellipse cx="112" cy="171" rx="100" ry="6" fill="url(#ns-shadow)"/>
 <g class="heat"><path d="M70 22 q-4 -6 0 -12 t0 -12"/><path d="M110 20 q-4 -6 0 -12 t0 -12"/><path d="M150 20 q-4 -6 0 -12 t0 -12"/></g>
 <path class="flow d" d="M236 60 C 210 20 170 10 140 28"/>
 <path class="flow u" d="M140 28 C 170 10 210 20 236 60"/>
 <image class="photo" href="${M.img}" x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}"/>
 ${M.bays.map((b, i) => `<rect class="bay${M.covered ? ' cov' : ''}" data-i="${i}" ${bayRect(b)} rx="1.5"/>`).join('')}
 <g clip-path="url(#ns-bays)"${M.covered ? ' style="display:none"' : ''}><rect class="beam" x="${M.bays[0][0] - 13}" y="${M.by - 2}" width="26" height="${M.bh + 6}" fill="url(#ns-beam)" style="--bw:${(M.bays[M.bays.length - 1][0] + M.bays[M.bays.length - 1][1] - M.bays[0][0]).toFixed(1)}px"/></g>
 <g>${[M.st, ...(M.al ? [M.al] : []), ...links, ...M.leds].map((l) => ledEl('ledmask', l, `style="fill:${l.m}"`, true)).join('')}</g>
 ${ledEl('led st', M.st)}
 ${M.al ? ledEl('led al', M.al) : ''}
 ${links.map((l, i) => ledEl(`led lk${links.length > 1 ? ' net' : ''}`, l, links.length > 1 ? `style="--dl:-${(i * 0.29).toFixed(2)}s"` : '')).join('')}
 ${M.leds.map((l, i) => ledEl('led dk', l, `data-i="${i}" style="--dl:-${(i * 0.37).toFixed(2)}s"`)).join('')}
 ${M.pwrBox ? `<rect class="pwr" x="${M.pwrBox[0]}" y="${M.pwrBox[1]}" width="${M.pwrBox[2]}" height="${M.pwrBox[3]}" rx="${M.pwrBox[4]}"/>` : `<circle class="pwr" cx="${M.pwr[0]}" cy="${M.pwr[1]}" r="${M.pwr[2]}"/>`}
 ${M.bays.map((b, i) => `<rect class="bayhit" data-i="${i}" ${bayRect(b)}><title></title></rect>`).join('')}
 <!-- volume et barres -->
 <g class="hud">
  <circle class="ring-bg" cx="262" cy="60" r="26"/>
  <circle class="ring" cx="262" cy="60" r="26" pathLength="100"/>
  <circle class="ring-glow" cx="262" cy="60" r="32" stroke-dasharray="6 14"/>
  <text class="rv" id="ns-vol" x="262" y="62">--</text>
  <text class="rl" id="ns-voll" x="262" y="71">VOLUME</text>
  <text class="mi" x="226" y="112">↓</text><rect class="mb" x="234" y="107" width="62" height="5" rx="2.5"/><rect class="mf d" x="234" y="107" width="62" height="5" rx="2.5"/>
  <text class="mi" x="226" y="127">↑</text><rect class="mb" x="234" y="122" width="62" height="5" rx="2.5"/><rect class="mf u" x="234" y="122" width="62" height="5" rx="2.5"/>
  <text class="mi" x="225" y="142">°</text><rect class="mb" x="234" y="137" width="62" height="5" rx="2.5"/><rect class="mf t" x="234" y="137" width="62" height="5" rx="2.5"/>
 </g>
</svg>`;
  };

  /* UniFi UNAS 2: 135 mm wide, 223.7 mm high, UNAS 4: 129 × 224.5 mm, upright edges of 22 mm, foot 7.4 mm narrower on each side. Their 1.47" screen (18 × 32 mm) shows the pool,
     the drives and the network; the same screen stands larger beside it. The status light is set in the foot */
  const UNAS2 = (label, M) => {
    const W = M.wide, C = W / 2, black = M.own === 'black', s = .87, X = 98 - C * s, Y = 16, at = (x, y) => [+(X + x * s).toFixed(1), +(Y + y * s).toFixed(1)];
    const box = window.applianceFront('ns-u2', { size: [W, 212, 222.2], r: 22, inset: 7.4, dip: 1.7, shade: black ? [.03, .1] : [.15, .03], ...(black ? { col: ['#464747', ['#2d2d2d', '#3b3c3c'], ['#2a2a2a', '#393a3a']], foot: ['#3b3c3c', '#2d2e2e'], rim: ['#77797a', .6] } : { col: ['#ebeced', ['#b6b9ba', '#e1e3e4'], ['#abaeaf', '#dcdedf']], foot: ['#cdd0d0', '#c3c6c6'], rim: ['#fff', .8] }) });
    const P = 214, Q = 38, K = 1.13;
    const lit = `M${C - 10} 216.3H${C + 10}Q${C + 10} 218.1 ${C + 7.6} 218.1H${C - 7.6}Q${C - 10} 218.1 ${C - 10} 216.3Z`;
    return `
<svg viewBox="0 0 300 218" role="img" aria-label="${esc(label)}" class="u2" text-rendering="geometricPrecision" style="--ledc:${M.col}">
 <defs>
  <linearGradient id="ns-u2l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#171b3a"/><stop offset=".55" stop-color="#0a0d22"/><stop offset="1" stop-color="#05060f"/></linearGradient>
  <linearGradient id="ns-ring" gradientUnits="userSpaceOnUse" x1="9" x2="63"><stop offset="0" stop-color="#22b8ff"/><stop offset="1" stop-color="#2f7dff"/></linearGradient>
  <clipPath id="ns-u2c"><rect width="72" height="128" rx="13"/></clipPath>
 </defs>
 <ellipse class="u2sh soft" cx="98" cy="211" rx="${(C * s + 6).toFixed(1)}" ry="4.5"/><ellipse class="u2sh" cx="98" cy="211" rx="${(C * s - 8).toFixed(1)}" ry="1.8"/><g opacity=".7"><ellipse class="ledglow floor" cx="98" cy="212.5" rx="15" ry="2"/></g>
 <g class="heat" transform="translate(26 1) scale(.65)"><path d="M70 22 q-4 -6 0 -12 t0 -12"/><path d="M110 20 q-4 -6 0 -12 t0 -12"/><path d="M150 20 q-4 -6 0 -12 t0 -12"/></g>
 <g transform="translate(${X.toFixed(2)} ${Y}) scale(${s})"><g class="photo"><path d="M18.5 221.5H${W - 18.5}V224H18.5Z" fill="${black ? '#1c1d1d' : '#a4a8a8'}"/>${box}
  <g transform="translate(${C - 67.5})"><rect x="58" y="91.5" width="19" height="33" rx="3.9" fill="${black ? '#2a2b2d' : '#c3c5c8'}"/><rect x="58.5" y="92" width="18" height="32" rx="3.4" fill="#070918"/><text x="67.5" y="132" text-anchor="middle" style="font:500 4px/1 system-ui,-apple-system,sans-serif" fill="${black ? '#6d6f71' : '#b9bbbf'}">${label.replace(/^UniFi | \(.*/g, '')}</text>
   <rect x="62.3" y="201" width="10.4" height="4.2" rx="2.1" fill="${black ? '#77787b' : '#fff'}"/><rect x="62.7" y="201.4" width="9.6" height="3.4" rx="1.7" fill="#0b0c0e"/><rect x="64.6" y="202.7" width="5.8" height=".9" rx=".4" fill="#5b5e63"/></g></g>
  <path class="ledglow" d="${lit}"/><path class="led st" d="${lit}"/><g class="mini hud" transform="translate(${C - 9} 92) scale(.25)"></g><path transform="translate(${C - 67.5})" d="M58.5 109V95.4A3.4 3.4 0 0 1 61.9 92H70.5Z" fill="#fff" opacity=".09"/></g>
 <g transform="translate(${P} ${Q}) scale(${K})"><rect x="-1.2" y="-1.2" width="74.4" height="130.4" rx="14.2" fill="#7d8289" opacity=".55"/><rect width="72" height="128" rx="13" fill="url(#ns-u2l)"/>
  <g id="ns-scr" class="hud"><rect width="72" height="128" rx="13" fill="url(#ns-u2l)"/>
   <g class="pchip"><title id="ns-pt"></title><g transform="translate(17 21)"><circle r="8.4"/><path class="sy" id="ns-pool" transform="scale(.88)"/><path class="arc0" d="M0 -11A11 11 0 1 1 -.1 -11"/><path class="arc" id="ns-arc" pathLength="100" d="M0 -11A11 11 0 1 1 -.1 -11"/></g><text class="prt" id="ns-prog" x="41" y="25"></text></g>
   <g class="bkc"><title id="ns-bt"></title><g transform="translate(60 13.5) scale(.6)"><circle r="9"/><path id="ns-back"/></g></g>
   <g class="fanc"><title id="ns-ft"></title><g transform="translate(60 29) scale(.6)"><circle class="hs" r="9"/><path class="bl" d="M0 -1C-3.4 -2.4 -3 -7.4 .4 -7.4C3 -7.4 3 -3.4 1 0ZM.9 .5C3.8 -1.7 7.9 1.1 6.2 4.1C4.9 6.3 1.5 4.3 -.5 .9ZM-.9 .5C-.4 4.1 -5 6.2 -6.6 3.3C-7.9 1 -4.4 -.9 -.5 -.9Z"/><g transform="translate(5 0)"><path class="fm" id="ns-fan"/></g></g></g>
   <text class="rv" id="ns-vol" x="36" y="55">--</text><text id="ns-voll" style="display:none"></text><path class="ring-bg" d="M9 63.5H63"/><path class="ring" d="M9 63.5H63" pathLength="100"/>
   ${M.bays.map(([x, w, y, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.4" fill="#1c5fe0"/><rect class="bay" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.4"/><text class="dn" data-i="${i}" x="${x + 9}" y="${y + h / 2 + 3.5}">${i + 1}</text><circle class="led dk ll" data-i="${i}" cx="${x + 21}" cy="${y + h / 2}" r="2" style="--dl:-${(i * .37).toFixed(2)}s"/><g class="bm" data-i="${i}" transform="translate(${x + 20.5} ${y + h / 2}) scale(${h > 14 ? .95 : .8})"><circle r="6.4"/><path class="m-bad" d="M-2.4 -2.4L2.4 2.4M2.4 -2.4L-2.4 2.4"/><path class="m-warn" d="M0 -3.4V.8M0 3.2V3.3"/><path class="m-nod" d="M-2 -1.9A2 2 0 1 1 0 .6V1M0 3.4V3.5"/><path class="m-gone" d="M-2.6 2.6L2.6 -2.6"/></g>`).join('')}
   <path d="M8 ${M.bays.length > 2 ? 96.2 : 94.5}H64" stroke="#2a3566" stroke-width=".8"/>
   <g class="rate" id="ns-ru"><path class="ar u" d="M10 105.4L13 100.6L16 105.4Z"/><text x="62" y="106.4"></text></g><g class="rate" id="ns-rd"><path class="ar d" d="M10 111.4L13 116.2L16 111.4Z"/><text x="62" y="117"></text></g></g>
  <g clip-path="url(#ns-u2c)"><path d="M0 0H50L0 86Z" fill="#fff" opacity=".07"/></g>
  ${M.bays.map(([x, w, y, h], i) => `<rect class="bayhit" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}"><title></title></rect>`).join('')}</g>
 ${UF.chip(...at(W - 7, 9), ...at(8, 9), .85)}
</svg>`;
  };

  // UniFi UNAS for a rack: the drawing, its lights and marks, then the ring and the bars above it
  const UNAS = (label, M, ledEl) => {
    const bars = [['↓', 107, 'd'], ['↑', 122, 'u'], ['°', 137, 't']];
    const last = M.bays.reduce((a, b) => Math.max(a, b[0] + b[1]), 0), first = Math.min(...M.bays.map((b) => b[0]));
    return `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}" class="ur" text-rendering="geometricPrecision" style="--ledc:${M.col}">
 <defs>
  <radialGradient id="ns-aura"><stop offset="0" stop-color="#2f9bff" stop-opacity=".5"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient>
  <radialGradient id="ns-shadow"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="ns-beam" x1="0" x2="1"><stop offset="0" stop-color="#2f9bff" stop-opacity="0"/><stop offset=".5" stop-color="#2f9bff" stop-opacity=".45"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></linearGradient>
  <linearGradient id="ns-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00e5ff"/><stop offset="1" stop-color="#7c4dff"/></linearGradient>
  <linearGradient id="ns-temp" x1="0" x2="1"><stop offset="0" stop-color="#4fc3ff"/><stop offset=".6" stop-color="#ffc400"/><stop offset="1" stop-color="#ff3b30"/></linearGradient>
  <clipPath id="ns-bays">${M.bays.map(([x, w, y, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>`).join('')}</clipPath>
 </defs>
 <ellipse class="aura" cx="${M.rack ? 150 : 112}" cy="${M.bh > 40 ? 140 : 152}" rx="146" ry="${M.bh > 40 ? 38 : 24}" fill="url(#ns-aura)"/>
 <ellipse cx="${M.rack ? 150 : 112}" cy="169" rx="${M.rack ? 146 : 80}" ry="5" fill="url(#ns-shadow)"/>
 <g class="heat" transform="translate(${M.rack ? `100 ${M.by - 26}` : '0 0'})"><path d="M70 22 q-4 -6 0 -12 t0 -12"/><path d="M110 20 q-4 -6 0 -12 t0 -12"/><path d="M150 20 q-4 -6 0 -12 t0 -12"/></g>
 <path class="flow d" d="${M.rack ? `M86 76V${M.by}` : 'M236 60 C 210 20 180 10 160 26'}"/><path class="flow u" d="${M.rack ? `M94 ${M.by}V76` : 'M160 26 C 180 10 210 20 236 60'}"/>
 ${M.front}
 ${M.bays.map(([x, w, y, h], i) => `<rect class="bay" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>`).join('')}
 <g clip-path="url(#ns-bays)"><rect class="beam" x="${first - 13}" y="${M.by - 2}" width="26" height="${M.rack ? M.bh + 6 : 70}" fill="url(#ns-beam)" style="--bw:${(last - first).toFixed(1)}px"/></g>
 ${M.lines ? `<path class="ledglow" d="${M.lines}"/><path class="led st" d="${M.lines}"/><text class="lcdt" id="ns-lcd" x="${M.st.x}" y="${(M.st.y + 1).toFixed(1)}"></text><g class="lcdt" transform="translate(${M.st.x - 2.8} ${(M.st.y + 1.9).toFixed(1)})"><rect width="5.6" height=".9" rx=".45" opacity=".3"/><rect id="ns-lcdb" width="0" height=".9" rx=".45"/></g>` : `<rect class="ledglow" x="${(M.st.x - M.stBar[0] / 2 - 1.4).toFixed(1)}" y="${(M.st.y - 2.2).toFixed(1)}" width="${(M.stBar[0] + 2.8).toFixed(1)}" height="4.4" rx="2.2"/>${ledEl('led st', M.st)}`}
 ${M.leds.map((l, i) => ledEl('led dk ll', l, `data-i="${i}" style="--dl:-${(i * 0.37).toFixed(2)}s"`)).join('')}
 ${M.bays.map(([x, w, y, h], i) => `<g class="bm" data-i="${i}" transform="translate(${(x + w / 2).toFixed(1)} ${y + h / 2}) scale(${M.rack ? .8 : .9})"><circle r="6.4"/><path class="m-bad" d="M-2.4 -2.4L2.4 2.4M2.4 -2.4L-2.4 2.4"/><path class="m-warn" d="M0 -3.4V.8M0 3.2V3.3"/><path class="m-nod" d="M-2 -1.9A2 2 0 1 1 0 .6V1M0 3.4V3.5"/><path class="m-gone" d="M-2.6 2.6L2.6 -2.6"/></g><rect class="bayhit" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}"><title></title></rect>`).join('')}
 <g class="hud">
  <g transform="translate(${M.rack ? '-172 -14' : '0 0'})"><circle class="ring-bg" cx="262" cy="60" r="26"/><circle class="ring" cx="262" cy="60" r="26" pathLength="100"/><circle class="ring-glow" cx="262" cy="60" r="32" stroke-dasharray="6 14"/>
  <text class="rv" id="ns-vol" x="262" y="62">--</text><text class="rl" id="ns-voll" x="262" y="71">VOLUME</text></g>
  <g transform="translate(${M.rack ? '-66 -79' : '0 0'})">${bars.map(([t, y, k]) => `<text class="mi" x="226" y="${y + 5}">${t}</text><rect class="mb" x="234" y="${y}" width="62" height="5" rx="2.5"/><rect class="mf ${k}" x="234" y="${y}" width="62" height="5" rx="2.5"/>`).join('')}</g>
  <g class="pchip"><title id="ns-pt"></title><g transform="translate(${M.pool.join(' ')})"><circle r="9.6"/><path class="sy" id="ns-pool"/><g transform="translate(${M.rack ? '0 0' : '0 0'})"><path class="arc0" d="M0 -12.4A12.4 12.4 0 1 1 -.1 -12.4"/><path class="arc" id="ns-arc" pathLength="100" d="M0 -12.4A12.4 12.4 0 1 1 -.1 -12.4"/></g><text class="prt" id="ns-prog" x="${M.rack ? 26 : -22}" y="${M.rack ? 3 : 15.5}"></text></g></g>
  <g class="bkc"><title id="ns-bt"></title><g transform="translate(${M.back.join(' ')})"><circle r="9"/><path id="ns-back"/></g></g>
  <g class="fanc"><title id="ns-ft"></title><g transform="translate(${M.fan.join(' ')})"><circle class="hs" r="9"/><path class="bl" d="M0 -1C-3.4 -2.4 -3 -7.4 .4 -7.4C3 -7.4 3 -3.4 1 0ZM.9 .5C3.8 -1.7 7.9 1.1 6.2 4.1C4.9 6.3 1.5 4.3 -.5 .9ZM-.9 .5C-.4 4.1 -5 6.2 -6.6 3.3C-7.9 1 -4.4 -.9 -.5 -.9Z"/><g transform="translate(${M.rack ? 5 : 5} 0)"><path class="fm" id="ns-fan"/></g></g></g>
 </g>${UF.chip(...M.chip)}
</svg>`;
  };

  const TILES = [
    ['volume', 'mdi:database', 'show_volume', 'entity_volume_used'],
    ['free', 'mdi:database-outline', 'show_free', 'entity_volume_free'],
    ['cpu', 'mdi:cpu-64-bit', 'show_cpu', 'entity_cpu'],
    ['ram', 'mdi:memory', 'show_ram', 'entity_ram'],
    ['temp', 'mdi:thermometer', 'show_temp', 'entity_temp'],
    ['disks', 'mdi:harddisk', 'show_disks', '_disks'],
    ['down', 'mdi:download-network', 'show_down', 'entity_net_down'],
    ['up', 'mdi:upload-network', 'show_up', 'entity_net_up'],
    ['uptime', 'mdi:timer-outline', 'show_uptime', 'entity_uptime'],
    ['power', 'mdi:flash', 'show_power', 'entity_power'],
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
  const toMbit = (v, unit) => {
    if (isNaN(v)) return NaN;
    const u = String(unit || '').replace(/\s/g, '');
    const m = u.match(/^([kKMGT]?)(i?)(B|b|bit|byte|bps|Bps)/);
    if (!m) return v;
    const mul = { '': 1, k: 1e3, K: 1e3, M: 1e6, G: 1e9, T: 1e12 }[m[1]] * (m[2] ? 1.024 : 1);
    return (v * mul * (/^(B|byte|Bps)$/.test(m[3]) ? 8 : 1)) / 1e6;
  };

  class ApplianceNasCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_volume: 'sensor:volume_status+all+kids;unraid.sensor:array_state', entity_volume_used: 'sensor:volume_percentage_used|volume_usage+all+kids;unraid.sensor:array_usage',
        entity_volume_free: 'sensor@data_size:volume_free|volume_size_free+all+kids', entity_cpu: 'sensor:cpu_total_load|cpu_usage',
        entity_ram: 'sensor:memory_real_usage|memory_percent_used|memory_usage|ram_usage!container',
        entity_temp: 'sensor@temperature:system_temp|system_temperature;sensor@temperature:cpu_temperature|cpu_temp;synology_dsm.sensor@temperature+one',
        entity_net_down: 'sensor@data_rate:network_down|network_rx|if_receive_rate+kids', entity_net_up: 'sensor@data_rate:network_up|network_tx|if_transmit_rate+kids',
        entity_uptime: 'sensor:uptime;sensor@uptime', entity_security: 'synology_dsm.binary_sensor:status', entity_update: 'synology_dsm.update:update!package;asustor.update:adm',
        // the drives of a Synology are devices of their own, named "Drive 1", "Drive 2"…
        ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => [[`entity_drive_${n}`, `synology_dsm.sensor:disk_status!m_2~drive_${n}+kids`], [`entity_drive_${n}_temp`, `synology_dsm.sensor@temperature!m_2~drive_${n}+kids`]])),
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      const o = {
        entity_volume: f(/volume_1_status|volume_1_etat/i, 'sensor'),
        entity_volume_used: f(/volume_1_volume_used|volume_1_.*used.*percent|volume_usage$|volume_1_utilisation$/i, 'sensor'),
        entity_cpu: f(/cpu_utili[sz]ation_total|cpu_load_total|cpu_usage$|utilisation_cpu$/i, 'sensor'),
        entity_ram: f(/memory_usage_real|memory_usage|utilisation_memoire$/i, 'sensor'),
        entity_temp: f(/(ds\d|nas|synology|diskstation).*_temperature$|(system|cpu)_temperature$|temperature_(cpu|systeme)$/i, 'sensor'),
        entity_net_down: f(/download_throughput|eth0_debit_en_reception/i, 'sensor'),
        entity_net_up: f(/upload_throughput|eth0_debit_en_emission/i, 'sensor'),
      };
      for (let i = 1; i <= 4; i++) {
        o[`entity_drive_${i}`] = f(new RegExp(`(drive|disk)_${i}_status`, 'i'), 'sensor') || f(new RegExp(`hdd_${i}_problem`, 'i'), 'binary_sensor') || f(new RegExp(`disk${i - 1}_probleme`, 'i'), 'binary_sensor');
        o[`entity_drive_${i}_temp`] = f(new RegExp(`(drive|disk)_${i}_temperature|hdd_${i}_temperature|disk${i - 1}_temperature`, 'i'), 'sensor');
      }
      for (let i = 1; i <= 2; i++) {
        o[`entity_nvme_${i}`] = f(new RegExp(`nvme_${i}_problem`, 'i'), 'binary_sensor');
        o[`entity_nvme_${i}_temp`] = f(new RegExp(`nvme_${i}_temperature`, 'i'), 'sensor');
      }
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'synology_ds423', show_status: true, show_volume: true, show_cpu: true, show_ram: true, show_temp: true, show_disks: true, show_network: true, show_power: true,
        cpu_busy: 60, volume_max: 85, ...c };
      if(modelOf(c).dsmFront)this._c=dsmRuntimeConfig(this._dvIn||c);
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch || this._c && modelOf(this._c).dsmFront) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { const l = this._lang(); return T[l][k] ?? T.en[k] ?? UF.t(l, k) ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) {
      const e = id && this._hass.states[id], c = this._c;
      if (!e || !(modelOf(c).rackStation || modelOf(c).smartOnly)) return e;
      const a = e.attributes || {};
      if (a.restored || a.assumed_state) return undefined;
      const numeric = /^\d+(?:\.\d+)?$/.test(e.state) && Number.isFinite(Number(e.state));
      if (id === c.entity_power && (!numeric || !['W','kW'].includes(a.unit_of_measurement) ||
          !id.startsWith('sensor.') || (a.device_class && a.device_class !== 'power'))) return undefined;
      if ([c.entity_cpu, c.entity_ram, ...asList(c.entity_volume_used)].includes(id) &&
          (!numeric || Number(e.state) > 100 || a.unit_of_measurement !== '%')) return undefined;
      if (id === c.entity_net_down || id === c.entity_net_up) {
        if (modelOf(c).smartOnly) {
          const entry = this._hass.entities?.[id], direction = id === c.entity_net_down ? 'network_rx' : 'network_tx';
          if (c.entity_net_down === c.entity_net_up || (entry?.platform && entry.platform !== 'qnap') ||
              (entry?.translation_key && entry.translation_key !== direction)) return undefined;
        }
        if (!id.startsWith('sensor.') || (a.device_class && a.device_class !== 'data_rate') ||
            !/^([kKMGT]i?)?(B|bit|b)\/s$/.test(a.unit_of_measurement) ||
            !numeric) return undefined;
      }
      return e;
    }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _watts(id) { const v = this._num(id); if (isNaN(v)) return NaN; return this._unit(id, 'W').toLowerCase() === 'kw' ? v * 1000 : v; }
    // temps écoulé depuis le démarrage : capteur horodaté (« Last boot ») ou durée (s, min, h, d) ; même logique que la carte mini PC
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
    // espace libre : somme des volumes, chaque capteur dans son unité (o / B, ko, Mo, Go, To, Kio...), affichée en Go ou To
    _freeBytes(ids) {
      const f = { '': 1, b: 1, o: 1, kb: 1e3, ko: 1e3, mb: 1e6, mo: 1e6, gb: 1e9, go: 1e9, tb: 1e12, to: 1e12, pb: 1e15, po: 1e15,
        kib: 1024, mib: 1024 ** 2, gib: 1024 ** 3, tib: 1024 ** 4, kio: 1024, mio: 1024 ** 2, gio: 1024 ** 3, tio: 1024 ** 4 };
      let tot = 0, n = 0;
      ids.forEach((id) => { const v = this._num(id); if (isNaN(v)) return; const k = f[this._unit(id, 'GB').toLowerCase().replace(/\s/g, '')]; if (k) { tot += v * k; n++; } });
      return n ? tot : NaN;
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

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="nstitle"></div><div class="badge" id="nsbadge"></div></div>
        ${SVG(this._c.name || modelOf(this._c).label || this._t('name'), modelOf(this._c))}
        ${modelOf(this._c).unas ? '<div class="msg">' : ''}<div class="alert" id="nsalert"></div><div class="info" id="nsinfo"></div>${modelOf(this._c).unas ? '</div>' : ''}
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      const svg = root.querySelector('svg');
      // clic sur une baie : fiche du disque ; ailleurs : action de l'illustration
      svg.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('.bayhit'); if (!b) return;
        const id = this._c[`entity_drive_${+b.dataset.i + 1}`]; if (id) { e.stopImmediatePropagation(); this._more(id); }
      }, true);
      window.applianceBindIllus(this, svg, () => this._more(this._c.entity || asList(this._c.entity_volume)[0] || asList(this._c.entity_volume_used)[0] || this._c.entity_cpu));
      root.getElementById('nsinfo').addEventListener('click', () => this._more(asList(this._c.entity_update)[0]));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const t = TILES.find((x) => x[0] === el.dataset.k);
        this._more(t[3] === '_disks' ? this._drives().map((d) => d.id).find(Boolean) : asList(this._c[t[3]])[0]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // 4 baies (entity_drive_N) puis 2 SSD NVMe facultatifs (entity_nvme_N) : état texte (DSM) ou binary_sensor « problème » (TerraMaster)
    _drives() {
      const c = this._c;
      return [...Array(modelOf(c).bays.length).keys()].map((n) => ['drive', n + 1]).concat([['nvme', 1], ['nvme', 2]]).map(([kind, i]) => {
        const key = kind === 'drive' ? `entity_drive_${i}` : `entity_nvme_${i}`;
        const id = c[key], s = this._st(id), raw = s ? String(s.state) : '';
        const tp = this._temp(c[`${key}_temp`]);
        // Core QNAP drive_temp returns zero when temperature is missing.
        if (modelOf(c).qnap && tp.v === (tp.unit === '°F' ? 32 : 0)) tp.v = NaN;
        const isBin = !!id && /^binary_sensor\./.test(id);
        if (modelOf(c).smartOnly) {
          // Core passes qnapstats Health through unchanged. Only OK is verified in its drive fixtures.
          const matches = (entity, field) => {
            const entry = this._hass.entities?.[entity], a = this._st(entity)?.attributes;
            return kind === 'drive' && entity?.startsWith('sensor.') && String(a?.Drive) === String(i) &&
              (!entry?.platform || entry.platform === 'qnap') && (!entry?.translation_key || entry.translation_key === field);
          };
          if (!matches(c[key+'_temp'], 'drive_temp') || !['°C','°F'].includes(this._unit(c[key+'_temp'], ''))) tp.v = NaN;
          const known = raw === 'OK' && matches(id, 'drive_smart_status');
          return { i, nvme: kind === 'nvme', id, raw, tp, empty: false, bad: false, known };
        }
        if (modelOf(c).rackStation && s) {
          const entry = this._hass.entities?.[id];
          if (!id.startsWith('sensor.') || (entry?.platform && entry.platform !== 'synology_dsm') ||
              (entry?.translation_key && entry.translation_key !== 'disk_status')) {
            return { i, nvme: kind === 'nvme', id, raw: '', tp, empty: false, bad: false, known: false };
          }
        }
        const empty = !!s && !isBin && EMPTY.test(raw);
        const fault = isBin ? /^(on|true|problem)$/i.test(raw) : BAD.test(raw) || (modelOf(c).qnap && /^bad$/i.test(raw));
        const heat = !isNaN(tp.v) && tp.v >= this._tlim('disk_temp_max', 50);
        const bad = modelOf(c).rackStation ? !!s && !!fault && !empty : !empty && ((!!s && ((fault && !(modelOf(c).unas && !isBin && /^warning$/i.test(raw))) || heat)) || (!!modelOf(c).ds && heat));
        return { i, nvme: kind === 'nvme', id, raw, tp, empty, bad, known: modelOf(c).ds ? bad || (!!s && (isBin ? /^(off|false)$/i : /^(normal|ok|healthy|good)$/i).test(raw)) : !!s };
      });
    }

    _compute() {
      const c = this._c, s = this._st(c.entity), raw = s ? String(s.state).toLowerCase().trim() : '';
      const cpu = this._num(c.entity_cpu), ram = this._num(c.entity_ram);
      // plusieurs volumes : l'anneau et l'alerte suivent le plus rempli
      const vols = asList(c.entity_volume_used).map((id) => this._num(id)).filter((v) => !isNaN(v)), vol = vols.length ? Math.max(...vols) : NaN;
      const tp = this._temp(c.entity_temp), pw = this._watts(c.entity_power);
      const dn = toMbit(this._num(c.entity_net_down), this._unit(c.entity_net_down, 'kB/s')), up = toMbit(this._num(c.entity_net_up), this._unit(c.entity_net_up, 'kB/s'));
      const drives = this._drives();
      let st;
      const uf = modelOf(c).unas ? this._ufKey() : '';
      if (modelOf(c).ds && c.entity && (!s || !raw || /^(offline|down|not_home|unknown|unavailable|false|off|disconnected|unreachable|not[ _-](connected|reachable))$/.test(raw))) {
        st = raw === 'off' && c.entity.startsWith('switch.') ? 'off' : 'unavailable';
      } else if (modelOf(c).ds && !c.entity) {
        const data = [cpu, ram, vol, tp.v, dn, up].some(Number.isFinite) || drives.some(d => d.known || Number.isFinite(d.tp.v)) ||
          asList(c.entity_volume).some(id => /^(normal|healthy|ok)$/i.test(this._st(id)?.state) || BAD.test(this._st(id)?.state));
        st = data ? 'running' : 'unavailable';
      } else if (uf) st = { offline: 'off', unavailable: 'unavailable' }[UF.base(uf)] || (uf === 'restarting' ? 'off' : 'running');
      else if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s && /^(off|not_home|offline|down|false)$/.test(raw)) st = 'off';
      else if (!s && c.entity_cpu && isNaN(cpu) && isNaN(vol)) st = 'unavailable';
      else st = 'running';
      const alerts = [];
      if (st === 'running') {
        if (uf) { const k = this._pool(); if (POOL[k]?.[1] === 'bad') alerts.push(this._t({ problem: 'volume_alert', degraded: 'volume_alert', bad_blocks_risk: 'pool_bad_blocks' }[k] || 'pool_' + k)); }
        else if (asList(c.entity_volume).some((id) => { const vs = this._st(id); return vs && BAD.test(String(vs.state)); })) alerts.push(this._t('volume_alert'));
        drives.filter((d) => d.bad).forEach((d) => alerts.push(this._t(d.nvme ? 'nvme_alert' : 'drive_alert').replace('{n}', d.i)));
        if (!isNaN(tp.v) && tp.v >= this._tlim('temp_max', 60)) alerts.push(this._t('hot'));
        if (!isNaN(vol) && vol >= Number(c.volume_max)) alerts.push(this._t('volume_full'));
        // Unraid : parité (binary_sensor « valide » : off = invalide) et clé USB flash (binary_sensor « problème »), cochables dans l'éditeur
        const par = this._st(c.entity_parity), fl = this._st(c.entity_flash);
        if (c.show_parity !== false && par && /^(off|false|invalid|problem|failed)$/i.test(String(par.state))) alerts.push(this._t('parity_alert'));
        if (c.show_flash !== false && fl && (fl.state === 'on' || BAD.test(String(fl.state)))) alerts.push(this._t('flash_alert'));
        const sec = this._st(c.entity_security);
        if (sec && (sec.state === 'on' || BAD.test(String(sec.state)) || /outofdate|risk/i.test(String(sec.state)))) alerts.push(this._t('security'));
      }
      const lvl = (m) => (isNaN(m) || m <= 0.001 ? 0 : Math.max(0, Math.min(1, (Math.log10(m) + 3) / 6)));
      const nd = lvl(dn), nu = lvl(up);
      const act = Math.max(isNaN(cpu) ? 0 : cpu / 100, nd, nu);
      if (st === 'running') {
        if (alerts.length) st = 'warning';
        else if ((!isNaN(cpu) && cpu >= Number(c.cpu_busy)) || Math.max(nd, nu) > 0.7) st = 'busy';
        else if (act < 0.2 && (!modelOf(c).ds || [cpu, dn, up].some(Number.isFinite))) st = 'idle';
      }
      const hot = !isNaN(tp.v) && tp.v >= this._tlim('temp_max', 60);
      return { st, cpu, ram, vol, tp, pw, nd, nu, act, drives, alerts, hot };
    }

    // UniFi UNAS: state of the device (UniFi states, online / offline, or the REST integrations' « setup » and « update_available »)
    _ufKey() {
      const c = this._c, s = this._st(c.entity), ups = asList(c.entity_update).map((id) => this._st(id)), busy = ups.find((u) => u && u.attributes && u.attributes.in_progress);
      if (!c.entity) { const any = [...asList(c.entity_volume), ...asList(c.entity_volume_used), c.entity_cpu].some((id) => { const e = this._st(id); return e && !/^(unavailable|unknown)$/.test(String(e.state)); }); return any ? (busy ? 'upgrading' : 'connected') : 'unavailable'; }
      return s && String(s.state).toLowerCase() === 'setup' ? 'provisioning' : UF.key(s, this._st(c.entity_reboot), busy);
    }
    // state of the storage: the most serious of the pools, problem sensors (on = problem) and of the scrub sensor
    _pool() {
      const c = this._c, kind = (id, scrub) => {
        const s = this._st(id); if (!s) return 'unavailable';
        const v = String(s.state).toLowerCase(), bin = id.startsWith('binary_sensor.'), n = v.replace(/[^a-z0-9]/g, '');
        if (bin && /^(on|off)$/.test(v)) return v === 'off' ? 'healthy' : scrub ? 'scrubbing' : 'problem';
        return (POOL_RE.find(([, re]) => re.test(n)) || ['unknown'])[0];
      };
      const all = [...asList(c.entity_volume).map((id) => kind(id)), ...asList(c.entity_scrub).map((id) => kind(id, true))];
      return all.length ? Object.keys(POOL).find((k) => all.includes(k)) : '';
    }
    _unas(drives, vol) {
      const c = this._c, r = this._root, card = this._card, key = this._ufKey(), M = modelOf(c), set = (n, on) => card.classList.toggle(n, !!on), low = (id) => { const s = this._st(id); return s ? String(s.state).toLowerCase() : 'unavailable'; };
      card.classList.add('uf'); UF.show(card, key); UF.led(card, this._st(c.entity_led));
      set('dead', key === 'disconnected'); set('lit', UF.base(key) === 'offline' && key !== 'disconnected'); set('ink', M.own === 'black');
      set('fwnew', asList(c.entity_update).some((id) => low(id) === 'on') || low(c.entity) === 'update_available');
      set('lcdn', c.entity_display && low(c.entity_display) === 'off'); const lcd = r.getElementById('ns-lcd'); if (lcd) { lcd.textContent = isNaN(vol) ? '' : `${Math.round(vol)}%`; r.getElementById('ns-lcdb').setAttribute('width', isNaN(vol) ? 0 : (Math.min(100, Math.max(0, vol)) * .056).toFixed(2)); }
      if (M.own) [['ns-ru', c.entity_net_up], ['ns-rd', c.entity_net_down]].forEach(([id, e]) => { const g = r.getElementById(id); g.classList.toggle('has', !!this._st(e)); g.querySelector('text').textContent = fmtRate(this._num(e), this._unit(e, ''), window.applianceLocale(this._c, this._hass)).join(' '); });
      const pool = this._pool(), P = POOL[pool]; set('poolon', pool); set('p-run', P && P[1] === 'run'); set('p-bad', P && P[1] === 'bad');
      if (P) { card.style.setProperty('--pc', P[0]); r.getElementById('ns-pool').setAttribute('d', P[2]); }
      const pr = this._num(c.entity_pool_progress), run = !isNaN(pr) && P && P[1] === 'run'; set('noprog', !run);
      if (run) { r.getElementById('ns-arc').style.strokeDasharray = `${Math.max(0, Math.min(100, pr)).toFixed(1)} 100`; r.getElementById('ns-prog').textContent = `${Math.round(pr)}%`; }
      if (c.entity_backup_status) {
        const v = low(c.entity_backup_status), k = /progress|running|pending/.test(v) ? 'running' : /fail|error/.test(v) ? 'failed' : /cancel|stop|abort/.test(v) ? 'cancelled' : /succ|complet|done|finish|^ok$/.test(v) ? 'done' : v === 'idle' ? 'idle' : 'unknown', g = r.querySelector('.bkc');
        g.style.setProperty('--pc', BACK[k][0]); r.getElementById('ns-back').setAttribute('d', BACK[k][1]);
      }
      set('bkon', c.entity_backup_status);
      const ff = low(c.entity_fan_fault), f = FANS[ff] != null ? ff : ff === 'off' ? 'none' : ff === 'on' ? 'overheat' : 'unknown', fan = r.querySelector('.fanc'); set('fanon', c.entity_fan_fault);
      fan.setAttribute('class', `fanc f-${f}`); r.getElementById('ns-fan').setAttribute('d', FANS[f]);
      const say = (id, list) => { r.getElementById(id).textContent = asList(list).map((e) => this._st(e)).filter(Boolean).map((s) => `${s.attributes.friendly_name || s.entity_id}: ${this._hass.formatEntityState ? this._hass.formatEntityState(s) : s.state}`).join(' · '); };
      say('ns-pt', [...asList(c.entity_volume), ...asList(c.entity_scrub)]); say('ns-bt', c.entity_backup_status); say('ns-ft', c.entity_fan_fault);
      drives.filter((d) => !d.nvme).forEach((d) => {
        const warn = !d.bad && !d.empty && d.known && /warn|risk|^check$/i.test(d.raw), gone = !!d.id && (!d.known || /^unavailable$/i.test(d.raw)), nod = gone || (!!d.id && /^unknown$/i.test(d.raw));
        r.querySelectorAll(`:is(.bay,.bm,.led.dk,.dn)[data-i="${d.i - 1}"]`).forEach((el) => { el.classList.toggle('bad', d.bad); el.classList.toggle('warn', warn); el.classList.toggle('empty', d.empty); el.classList.toggle('nod', nod); el.classList.toggle('gone', gone); });
      });
      const mini = r.querySelector('.mini'), scr = mini && r.getElementById('ns-scr').cloneNode(true); // same picture on the screen of the device
      if (mini) { scr.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); mini.replaceChildren(...scr.childNodes); }
      return key === 'connected' ? '' : key === 'disconnected' ? UF.t(this._lang(), 'offline') : this._t(key);
    }

    _renderDsm(m){
      const c=this._c,h=this._hass;
      if(!this._built){
        this._root=this.shadowRoot||this.attachShadow({mode:'open'});
        this._root.innerHTML=`<style>${CSS}${DSM_CSS}</style><ha-card>
          <div class="head"><div class="title"></div></div>${dsmFront(m)}
          <div class="tiles">${['cpu','ram'].map(k=>`<div class="tile" data-k="${k}"><div class="l"></div><div class="v"></div></div>`).join('')}</div></ha-card>`;
        this._card=this._root.querySelector('ha-card');
        this._built=true;
      }
      this._card.className='dsm'+(c.compact?' compact':'')+(c.animations===false?' noanim':'');
      this._root.querySelector('.title').textContent=c.name||m.label;
      const a=h.entities?.[c.entity_cpu]?.device_id,b=h.entities?.[c.entity_ram]?.device_id;
      for(const [k,role] of [['cpu','cpu_total_load'],['ram','memory_real_usage']]){
        const id=c['entity_'+k],meta=h.entities?.[id],s=h.states?.[id],attrs=s?.attributes;
        const valid=c.entity_cpu!==c.entity_ram&&(!a||!b||a===b)&&typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)
          &&s?.entity_id===id&&(!meta?.platform||meta.platform==='synology_dsm')&&(!meta?.translation_key||meta.translation_key===role)
          &&attrs?.unit_of_measurement==='%'&&!attrs.device_class&&!attrs.restored&&!attrs.assumed_state
          &&(!attrs.state_class||attrs.state_class==='measurement')&&typeof s.state==='string'&&/^\d+(?:\.\d+)?$/.test(s.state)&&Number(s.state)<=100;
        const tile=this._root.querySelector('.tile[data-k="'+k+'"]');
        tile.classList.toggle('hide',!id||c['show_'+k]===false);
        tile.querySelector('.l').textContent=this._l(k);
        tile.querySelector('.v').textContent=valid?this._fmt(Number(s.state),2)+' %':'—';
        tile.style.setProperty('--usage',valid?s.state+'%':'0%');
        tile.classList.toggle('measured',valid);
      }
    }
    _render() {
      if(modelOf(this._c).dsmFront)return this._renderDsm(modelOf(this._c));
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, cpu, ram, vol, tp, pw, nd, nu, act, drives, alerts, hot } = this._compute();
      const on = st !== 'off' && st !== 'unavailable';
      const clamp = (x) => Math.max(0, Math.min(1, isNaN(x) ? 0 : x));
      card.className = `${st}${on ? ' on' : ''}${hot && on ? ' hot' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      const ds = modelOf(c).ds;
      if (ds) {
        card.classList.add('ds');
        if (modelOf(c).rackStation) card.classList.add('rackstation');
        if (modelOf(c).smartOnly) card.classList.add('qnap-smart');
        r.querySelector('.flow.d').style.display = nd ? '' : 'none';
        r.querySelector('.flow.u').style.display = nu ? '' : 'none';
      }
      const set = (k, v) => card.style.setProperty(k, v);
      set('--vol', clamp(vol / 100).toFixed(3)); set('--act', on ? act.toFixed(2) : 0);
      set('--blink', `${(1.1 - act * 0.9).toFixed(2)}s`);
      set('--net-d', on ? nd.toFixed(2) : 0); set('--net-u', on ? nu.toFixed(2) : 0);
      set('--sd', `${(2.2 - nd * 1.8).toFixed(2)}s`); set('--su', `${(2.2 - nu * 1.8).toFixed(2)}s`);
      // barre de température : 20 °C → vide, temp_max → pleine (échelle dans l'unité d'affichage)
      const tmax = this._tlim('temp_max', 60), tmin = tp.unit === '°F' ? 68 : 20;
      set('--tmp', clamp((tp.v - tmin) / (tmax - tmin)).toFixed(3));
      const ring = r.querySelector('.ring');
      ring.classList.toggle('full', !isNaN(vol) && vol >= Number(c.volume_max));
      ring.style.strokeDasharray = `${(clamp(vol / 100) * 100).toFixed(1)} 100`;
      r.getElementById('ns-vol').textContent = isNaN(vol) ? '--' : `${Math.round(vol)}%`;
      r.getElementById('ns-voll').textContent = this._l('volume').toUpperCase();
      drives.filter((d) => !d.nvme).forEach((d) => {
        const led = r.querySelector(`.led.dk[data-i="${d.i - 1}"]`);
        led.classList.toggle('bad', on && d.bad); led.classList.toggle('empty', d.empty || (ds && !d.known));
        r.querySelector(`.bay[data-i="${d.i - 1}"]`).classList.toggle('bad', on && d.bad);
        const tip = r.querySelector(`.bayhit[data-i="${d.i - 1}"] title`);
        if (ds && !on) { tip.textContent = this._t(st); return; }
        tip.textContent = `${this._t('disk')} ${d.i}${d.known ? ` · ${d.raw}` : ''}${isNaN(d.tp.v) ? '' : ` · ${this._fmt(d.tp.v, 0)} ${d.tp.unit}`}`;
      });

      const M = modelOf(c), uf = M.unas ? this._unas(drives, vol) : '';
      r.getElementById('nstitle').textContent = c.name || M.label || this._t('name');
      const badge = r.getElementById('nsbadge'); badge.textContent = uf || this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('nsalert'); al.textContent = alerts.join(' · '); if (M.unas) al.title = al.textContent; al.classList.toggle('on', alerts.length > 0);
      const upd = asList(c.entity_update).map((id) => this._st(id)).find((u) => u && u.state === 'on');
      const info = r.getElementById('nsinfo'); info.textContent = !M.unas ? this._t('update') : upd ? `${this._t('firmware')} ${UF.firmware(upd)[1]}` : ''; info.classList.toggle('on', !!upd && upd.state === 'on' && (!M.ds || on));

      const freeB = this._freeBytes(asList(c.entity_volume_free));
      const fmtNet = (id) => fmtRate(this._num(id), this._unit(id, ''), window.applianceLocale(this._c, this._hass));
      const known = drives.filter((d) => d.known && !d.empty), ok = known.filter((d) => !d.bad).length;
      const temps = drives.map((d) => d.tp.v).filter((v) => !isNaN(v));
      const V = {
        volume: [this._fmt(vol, 0), '%'], cpu: [this._fmt(cpu, 0), '%'], ram: [this._fmt(ram, 0), '%'], temp: [this._fmt(tp.v, 0), tp.unit],
        disks: known.length ? [`${ok}/${known.length}`, temps.length ? `${this._fmt(Math.max(...temps), 0)}${tp.unit}` : ''] : ['--', ''],
        free: isNaN(freeB) ? ['--', ''] : freeB >= 1e12 ? [this._fmt(freeB / 1e12, 1), this._t('to')] : [this._fmt(freeB / 1e9, freeB >= 1e11 ? 0 : 1), this._t('go')],
        uptime: [this._dur(this._uptimeSec(c.entity_uptime)), ''],
        down: fmtNet(c.entity_net_down), up: fmtNet(c.entity_net_up), power: [this._fmt(pw, 0), 'W'],
      };
      const bad = { volume: !isNaN(vol) && vol >= Number(c.volume_max), temp: hot, disks: ok < known.length };
      TILES.forEach(([k, , opt, ent]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = V[k];
        const has = ent === '_disks' ? known.length > 0 : asList(c[ent]).length > 0;
        el.classList.toggle('hide', !has || c[opt] === false || (c.show_network === false && (k === 'down' || k === 'up')));
        el.classList.toggle('bad', !!bad[k]); el.classList.toggle('long', k === 'disks' && known.length > 9);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceNasCard);

  /* ---- éditeur visuel ---- */
  class ApplianceNasCardEditor extends HTMLElement {
    setConfig(c) { this._c = { ...c }; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const value = e.detail.value;
          const switching = value.model !== this._c.model;
          // Only the renderer filters unsupported settings. Keep Lovelace metadata and
          // inactive profile fields even when ha-form returns just its visible fields.
          const retained = { ...this._c };
          if (!switching) {
            for (const field of this._form.schema) {
              for (const item of field.schema || [field]) if (item.name) delete retained[item.name];
            }
          }
          this._c = { ...retained, ...value };
          // Every model change refreshes the form, including equal bay counts.
          if (switching) this._draw();
          else this._form.data = { ...this._c };
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain, multiple) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple: true } : {}) } } });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      // seuils de température dans l'unité d'affichage (bornes et valeur par défaut données en °C)
      const tc = window.applianceTemp(this._hass, this._c);
      const tnum = (name, min, max, step, def) => ({ name, default: Math.round(tc.c(def)), selector: { number: { ...tc.range(min, max), step, mode: 'box', unit_of_measurement: tc.unit } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { name: 'model', selector: { select: { mode: 'dropdown', options: Object.keys(MODELS).map((value) => ({ value, label: tr[`model_${value}`] || MODELS[value].label || value })) } } },
        ...(modelOf(this._c).ds ? [{ name: 'view', default: 'front', selector: { select: { mode: 'dropdown', options: [{ value: 'front', label: 'Vue de face / Front view' }, { value: 'side', label: 'Vue de côté / Angled side view' }] } } }] : []),
        ent('entity'), ent('entity_volume', 'sensor', true), ent('entity_volume_used', 'sensor', true), ent('entity_volume_free', 'sensor', true), ent('entity_cpu', 'sensor'), ent('entity_ram', 'sensor'), ent('entity_temp', 'sensor'),
        ent('entity_net_down', 'sensor'), ent('entity_net_up', 'sensor'), ent('entity_uptime', 'sensor'),
        { type: 'grid', name: '', schema: [...Array(modelOf(this._c).bays.length).keys()].map((n) => n + 1).flatMap((i) => [ent(`entity_drive_${i}`, ['sensor', 'binary_sensor']), ent(`entity_drive_${i}_temp`, 'sensor')]) },
        { type: 'grid', name: '', schema: [1, 2].flatMap((i) => [ent(`entity_nvme_${i}`, ['sensor', 'binary_sensor']), ent(`entity_nvme_${i}_temp`, 'sensor')]) },
        ent('entity_parity', 'binary_sensor'), ent('entity_flash', 'binary_sensor'),
        ent('entity_security', 'binary_sensor'), ent('entity_update', 'update', modelOf(this._c).unas), ent('entity_power', 'sensor'),
        ...(modelOf(this._c).unas ? [ent('entity_scrub'), ent('entity_pool_progress', 'sensor'), ent('entity_backup_status', 'sensor'), ent('entity_fan_fault'), ent('entity_led', 'light'), ent('entity_display', 'light'), ent('entity_reboot', 'button')] : []),
        { type: 'grid', name: '', schema: [num('cpu_busy', 10, 100, 1, 60, '%'), num('volume_max', 10, 100, 1, 85, '%'), tnum('temp_max', 30, 100, 1, 60), tnum('disk_temp_max', 30, 80, 1, 50)] },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('compact', false), bool('show_volume'), bool('show_free'), bool('show_cpu'), bool('show_ram'), bool('show_temp'), bool('show_disks'), bool('show_down'), bool('show_up'), bool('show_uptime'), bool('show_power'), bool('show_parity'), bool('show_flash'), bool('animations'),
        ] },
      ];
      if(modelOf(this._c).dsmFront){
        const fields=['model','name','language','labels','entity_cpu','entity_ram','illustration_size','controls_size','transparent'];
        this._form.schema=this._form.schema.filter(f=>fields.includes(f.name));
        this._form.schema.push({type:'grid',name:'',schema:[bool('compact',false),bool('animations'),bool('show_cpu'),bool('show_ram')]});
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'nas_model' : s.name === 'entity_update' && modelOf(this._c).unas ? 'entity_firmware' : s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceNasCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'NAS en photo (Synology DS423+ / DS925+, TerraMaster F4-423 / F4-425) : LED des 4 disques selon l\'activité, faisceau sur les baies, disque ou SSD en défaut, anneau du volume (un ou plusieurs volumes), flux réseau (Synology DSM, TerraMaster TNAS).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
