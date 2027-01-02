/* Carte « Box internet » — custom:appliance-internet-box-card
 * Photos détourées : Freebox Pop (model: freebox_pop), Freebox Ultra (freebox_ultra), Freebox Delta (freebox_delta), Freebox Révolution (freebox_revolution), SFR Box (model: sfr_box), Orange Livebox fibre (model: livebox), ASUS GT-BE98 (asus_gt_be98), ASUS RT-AC88U
 * (asus_rt_ac88u), ASUS RT-BE92U (asus_rt_be92u), ASUS RT-AC68U (asus_rt_ac68u), Xiaomi AX3000 NE (xiaomi_ax3000), TP-Link Deco M4 mesh (tplink_deco_m4), BT Whole Home Wi-Fi (bt_whole_home), AVM FRITZ!Box 7590 / 7530 (fritzbox) et routeur générique à antennes dessiné (router), chacune avec son dessin SVG
 * vectoriel (illustration: svg) à la place de la photo.
 * Entités : état de la connexion (binary_sensor connectivity, sensor, device_tracker…), débit descendant / montant,
 * nombre d'appareils connectés, interrupteur Wi-Fi et bouton de redémarrage (tous facultatifs).
 * Animations : ondes Wi-Fi émises par la box, paquets qui descendent vers la box (téléchargement) et en repartent
 * (envoi) à la vitesse du débit, LED de la box (blanche en ligne, rouge qui clignote hors ligne), tuile Wi-Fi allumée
 * sur l'écran de la SFR Box, nuage « Internet » barré en cas de coupure.
 * États : online, offline, unavailable.
 */
(() => {
  const TAG = 'appliance-internet-box-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"today":"Today","name":"Internet box","online":"Online","offline":"Offline","unavailable":"Unavailable","download":"Download","upload":"Upload","devices":"Devices","wifi":"Wi-Fi","on":"On","off":"Off","reboot":"Restart","reboot_confirm":"Restart the box? The internet connection will be cut for a few minutes.","ping":"Ping","wan_ip":"WAN IP","uptime":"Uptime","cpu":"CPU","memory":"Memory","wifi_24":"Wi-Fi 2.4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Guest Wi-Fi","wifi_iot":"IoT Wi-Fi","cpu_temp":"CPU temp.","signal":"Signal","data_received":"Received","data_sent":"Sent","no_internet":"No internet","backup_line":"Backup line","disk_problem":"Disk problem","disk_used":"Disk used","capacity":"Recording time","f_entity_wan":"Internet line 1: connected, or a number","f_entity_wan2":"Internet line 2: connected, or a number","f_entity_wan3":"Internet line 3: connected, or a number","f_entity_active_wan":"Internet line in use (WAN1, WAN2…)","f_entity_ping":"Latency of line 1 (ms)","f_entity_ping2":"Latency of line 2 (ms)","f_entity_ping3":"Latency of line 3 (ms)","f_wan_ports":"Ports of the internet lines, e.g. [9, 10]","f_entity_disk_used":"Disk used","f_disks":"Disks","f_entity_disk_problem":"Disk problem","f_entity_capacity":"Recording time","no_link":"No link","link_capacity":"Capacity","capacity_down":"Download capacity","capacity_up":"Upload capacity","distance":"Distance","frequency":"Frequency","ssid":"SSID","antenna_gain":"Antenna gain","network_role":"Network role","radio_role":"Wireless role","radio_mode":"Wireless mode","dhcp_client":"DHCP client","dhcp_server":"DHCP server","dhcp6_server":"DHCPv6 server","pppoe":"PPPoE","port_forwarding":"Port forwarding","link":"Link: connected or not","view":"View","v_front":"Front","v_side":"Side","air_entity":"Any entity of the radio: the card finds the others","more":"Other entities, when the card should use different ones","v_top":"Top","v_rear":"Rear","omada_managed_externally":"Managed externally","omada_wan":"Mapped WAN online detection"},"cs":{"today":"Dnes","name":"Internetový box","online":"Online","offline":"Offline","unavailable":"Nedostupné","download":"Stahování","upload":"Odesílání","devices":"Zařízení","wifi":"Wi-Fi","on":"Zapnuto","off":"Vypnuto","reboot":"Restartovat","reboot_confirm":"Restartovat box? Internetové připojení bude na několik minut přerušeno.","ping":"Ping","wan_ip":"WAN IP","uptime":"Doba provozu","cpu":"CPU","memory":"Paměť","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi pro hosty","wifi_iot":"Wi-Fi IoT","cpu_temp":"Teplota CPU","signal":"Signál","data_received":"Přijato","data_sent":"Odesláno","no_internet":"Bez internetu","backup_line":"Záložní linka","disk_problem":"Problém s diskem","disk_used":"Využitý disk","capacity":"Délka záznamu","f_entity_wan":"Internetová linka 1: připojeno, nebo číslo","f_entity_wan2":"Internetová linka 2: připojeno, nebo číslo","f_entity_wan3":"Internetová linka 3: připojeno, nebo číslo","f_entity_active_wan":"Používaná internetová linka (WAN1, WAN2…)","f_entity_ping":"Odezva linky 1 (ms)","f_entity_ping2":"Odezva linky 2 (ms)","f_entity_ping3":"Odezva linky 3 (ms)","f_wan_ports":"Porty internetových linek, např. [9, 10]","f_entity_disk_used":"Využitý disk","f_disks":"Disky","f_entity_disk_problem":"Problém s diskem","f_entity_capacity":"Délka záznamu","no_link":"Bez spojení","link_capacity":"Kapacita","capacity_down":"Kapacita stahování","capacity_up":"Kapacita odesílání","distance":"Vzdálenost","frequency":"Frekvence","ssid":"SSID","antenna_gain":"Zisk antény","network_role":"Role v síti","radio_role":"Role rádia","radio_mode":"Režim rádia","dhcp_client":"Klient DHCP","dhcp_server":"Server DHCP","dhcp6_server":"Server DHCPv6","pppoe":"PPPoE","port_forwarding":"Přesměrování portů","link":"Spoj: připojen, nebo ne","view":"Pohled","v_front":"Zepředu","v_side":"Z boku","air_entity":"Libovolná entita rádia: karta najde ostatní","more":"Další entity, pokud má karta použít jiné","v_top":"Pohled shora","v_rear":"Zadní","omada_managed_externally":"Spravováno externě","omada_wan":"Přiřazená detekce online WAN"},"da":{"today":"I dag","name":"Router","online":"Online","offline":"Offline","unavailable":"Utilgængelig","download":"Download","upload":"Upload","devices":"Enheder","wifi":"Wi-Fi","on":"Til","off":"Fra","reboot":"Genstart","reboot_confirm":"Genstart routeren? Internetforbindelsen afbrydes i nogle minutter.","ping":"Ping","wan_ip":"WAN-IP","uptime":"Oppetid","cpu":"CPU","memory":"Hukommelse","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Gæste-Wi-Fi","wifi_iot":"IoT-Wi-Fi","cpu_temp":"CPU-temp.","signal":"Signal","data_received":"Modtaget","data_sent":"Sendt","no_internet":"Intet internet","backup_line":"Reservelinje","disk_problem":"Diskproblem","disk_used":"Brugt disk","capacity":"Optagetid","f_entity_wan":"Internetlinje 1: forbundet, eller et tal","f_entity_wan2":"Internetlinje 2: forbundet, eller et tal","f_entity_wan3":"Internetlinje 3: forbundet, eller et tal","f_entity_active_wan":"Internetlinje i brug (WAN1, WAN2…)","f_entity_ping":"Svartid for linje 1 (ms)","f_entity_ping2":"Svartid for linje 2 (ms)","f_entity_ping3":"Svartid for linje 3 (ms)","f_wan_ports":"Porte til internetlinjerne, f.eks. [9, 10]","f_entity_disk_used":"Brugt disk","f_disks":"Diske","f_entity_disk_problem":"Diskproblem","f_entity_capacity":"Optagetid","no_link":"Ingen forbindelse","link_capacity":"Kapacitet","capacity_down":"Downloadkapacitet","capacity_up":"Uploadkapacitet","distance":"Afstand","frequency":"Frekvens","ssid":"SSID","antenna_gain":"Antenneforstærkning","network_role":"Netværksrolle","radio_role":"Trådløs rolle","radio_mode":"Trådløs tilstand","dhcp_client":"DHCP-klient","dhcp_server":"DHCP-server","dhcp6_server":"DHCPv6-server","pppoe":"PPPoE","port_forwarding":"Portviderestilling","link":"Forbindelse: forbundet eller ej","view":"Visning","v_front":"Forfra","v_side":"Fra siden","air_entity":"En vilkårlig entitet fra radioen: kortet finder de andre","more":"Andre entiteter, hvis kortet skal bruge andre","v_top":"Ovenfra","v_rear":"Bagside","omada_managed_externally":"Eksternt administreret","omada_wan":"Tilknyttet WAN-onlinekontrol"},"de":{"today":"Heute","name":"Internet-Box","online":"Online","offline":"Offline","unavailable":"Nicht verfügbar","download":"Download","upload":"Upload","devices":"Geräte","wifi":"WLAN","on":"Ein","off":"Aus","reboot":"Neustart","reboot_confirm":"Box neu starten? Die Internetverbindung ist einige Minuten unterbrochen.","ping":"Ping","wan_ip":"WAN-IP","uptime":"Betriebszeit","cpu":"CPU","memory":"Speicher","wifi_24":"WLAN 2,4 GHz","wifi_5":"WLAN 5 GHz","wifi_6":"WLAN 6 GHz","wifi_guest":"Gast-WLAN","wifi_iot":"IoT-WLAN","cpu_temp":"CPU-Temp.","signal":"Signal","data_received":"Empfangen","data_sent":"Gesendet","no_internet":"Kein Internet","backup_line":"Ersatzleitung","disk_problem":"Festplattenproblem","disk_used":"Belegter Plattenplatz","capacity":"Aufnahmedauer","f_entity_wan":"Internetleitung 1: verbunden, oder eine Zahl","f_entity_wan2":"Internetleitung 2: verbunden, oder eine Zahl","f_entity_wan3":"Internetleitung 3: verbunden, oder eine Zahl","f_entity_active_wan":"Genutzte Internetleitung (WAN1, WAN2…)","f_entity_ping":"Latenz der Leitung 1 (ms)","f_entity_ping2":"Latenz der Leitung 2 (ms)","f_entity_ping3":"Latenz der Leitung 3 (ms)","f_wan_ports":"Ports der Internetleitungen, z. B. [9, 10]","f_entity_disk_used":"Belegter Plattenplatz","f_disks":"Festplatten","f_entity_disk_problem":"Festplattenproblem","f_entity_capacity":"Aufnahmedauer","no_link":"Keine Verbindung","link_capacity":"Kapazität","capacity_down":"Download-Kapazität","capacity_up":"Upload-Kapazität","distance":"Entfernung","frequency":"Frequenz","ssid":"SSID","antenna_gain":"Antennengewinn","network_role":"Netzwerkrolle","radio_role":"Funkrolle","radio_mode":"Funkmodus","dhcp_client":"DHCP-Client","dhcp_server":"DHCP-Server","dhcp6_server":"DHCPv6-Server","pppoe":"PPPoE","port_forwarding":"Portweiterleitung","link":"Funkstrecke: verbunden oder nicht","view":"Ansicht","v_front":"Vorne","v_side":"Seite","air_entity":"Eine beliebige Entität des Funkgeräts: die Karte findet die übrigen","more":"Weitere Entitäten, wenn die Karte andere verwenden soll","v_top":"Draufsicht","v_rear":"Hinten","omada_managed_externally":"Extern verwaltet","omada_wan":"Zugeordnete WAN-Online-Erkennung"},"es":{"today":"Hoy","name":"Router de internet","online":"En línea","offline":"Desconectado","unavailable":"No disponible","download":"Descarga","upload":"Subida","devices":"Dispositivos","wifi":"Wi-Fi","on":"Activado","off":"Desactivado","reboot":"Reiniciar","reboot_confirm":"¿Reiniciar el router? La conexión a internet se cortará durante unos minutos.","ping":"Ping","wan_ip":"IP WAN","uptime":"Tiempo en marcha","cpu":"CPU","memory":"Memoria","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi de invitados","wifi_iot":"Wi-Fi IoT","cpu_temp":"Temp. CPU","signal":"Señal","data_received":"Recibido","data_sent":"Enviado","no_internet":"Sin internet","backup_line":"Línea de respaldo","disk_problem":"Problema de disco","disk_used":"Disco usado","capacity":"Tiempo de grabación","f_entity_wan":"Línea de internet 1: conectada, o un número","f_entity_wan2":"Línea de internet 2: conectada, o un número","f_entity_wan3":"Línea de internet 3: conectada, o un número","f_entity_active_wan":"Línea de internet en uso (WAN1, WAN2…)","f_entity_ping":"Latencia de la línea 1 (ms)","f_entity_ping2":"Latencia de la línea 2 (ms)","f_entity_ping3":"Latencia de la línea 3 (ms)","f_wan_ports":"Puertos de las líneas de internet, p. ej. [9, 10]","f_entity_disk_used":"Disco usado","f_disks":"Discos","f_entity_disk_problem":"Problema de disco","f_entity_capacity":"Tiempo de grabación","no_link":"Sin enlace","link_capacity":"Capacidad","capacity_down":"Capacidad de bajada","capacity_up":"Capacidad de subida","distance":"Distancia","frequency":"Frecuencia","ssid":"SSID","antenna_gain":"Ganancia de antena","network_role":"Función de red","radio_role":"Función inalámbrica","radio_mode":"Modo inalámbrico","dhcp_client":"Cliente DHCP","dhcp_server":"Servidor DHCP","dhcp6_server":"Servidor DHCPv6","pppoe":"PPPoE","port_forwarding":"Redirección de puertos","link":"Enlace: conectado o no","view":"Vista","v_front":"Frente","v_side":"Lateral","air_entity":"Cualquier entidad de la radio: la tarjeta encuentra las demás","more":"Otras entidades, si la tarjeta debe usar otras distintas","v_top":"Vista superior","v_rear":"Trasera","omada_managed_externally":"Gestionado externamente","omada_wan":"Detección en línea WAN asignada"},"fr":{"today":"Aujourd'hui","name":"Box internet","online":"En ligne","offline":"Hors ligne","unavailable":"Indisponible","download":"Descendant","upload":"Montant","devices":"Appareils","wifi":"Wi-Fi","on":"Activé","off":"Coupé","reboot":"Redémarrer","reboot_confirm":"Redémarrer la box ? La connexion internet sera coupée quelques minutes.","ping":"Ping","wan_ip":"IP WAN","uptime":"Disponibilité","cpu":"Processeur","memory":"Mémoire","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi invités","wifi_iot":"Wi-Fi objets connectés","cpu_temp":"Temp. CPU","signal":"Signal","data_received":"Reçu","data_sent":"Envoyé","no_internet":"Pas d'internet","backup_line":"Ligne de secours","disk_problem":"Problème de disque","disk_used":"Disque utilisé","capacity":"Durée d’enregistrement","f_entity_wan":"Ligne internet 1 : connectée, ou un nombre","f_entity_wan2":"Ligne internet 2 : connectée, ou un nombre","f_entity_wan3":"Ligne internet 3 : connectée, ou un nombre","f_entity_active_wan":"Ligne internet utilisée (WAN1, WAN2…)","f_entity_ping":"Latence de la ligne 1 (ms)","f_entity_ping2":"Latence de la ligne 2 (ms)","f_entity_ping3":"Latence de la ligne 3 (ms)","f_wan_ports":"Ports des lignes internet, ex. [9, 10]","f_entity_disk_used":"Disque utilisé","f_disks":"Disques","f_entity_disk_problem":"Problème de disque","f_entity_capacity":"Durée d’enregistrement","no_link":"Pas de liaison","link_capacity":"Capacité","capacity_down":"Capacité descendante","capacity_up":"Capacité montante","distance":"Distance","frequency":"Fréquence","ssid":"SSID","antenna_gain":"Gain d'antenne","network_role":"Rôle réseau","radio_role":"Rôle radio","radio_mode":"Mode radio","dhcp_client":"Client DHCP","dhcp_server":"Serveur DHCP","dhcp6_server":"Serveur DHCPv6","pppoe":"PPPoE","port_forwarding":"Redirection de ports","link":"Liaison : connectée ou non","view":"Vue","v_front":"Face","v_side":"Côté","air_entity":"N'importe quelle entité de la radio : la carte trouve les autres","more":"Autres entités, si la carte doit en utiliser de différentes","v_top":"Dessus","v_rear":"Arrière","omada_managed_externally":"Géré en externe","omada_wan":"Détection en ligne WAN associée"},"hu":{"today":"Ma","name":"Internet box","online":"Online","offline":"Offline","unavailable":"Nem elérhető","download":"Letöltés","upload":"Feltöltés","devices":"Eszközök","wifi":"Wi-Fi","on":"Be","off":"Ki","reboot":"Újraindítás","reboot_confirm":"Újraindítod a boxot? Az internetkapcsolat néhány percre megszakad.","ping":"Ping","wan_ip":"WAN IP","uptime":"Üzemidő","cpu":"CPU","memory":"Memória","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Vendég Wi-Fi","wifi_iot":"IoT Wi-Fi","cpu_temp":"CPU hőm.","signal":"Jel","data_received":"Fogadott","data_sent":"Küldött","no_internet":"Nincs internet","backup_line":"Tartalék vonal","disk_problem":"Lemezprobléma","disk_used":"Használt lemezhely","capacity":"Felvételi idő","f_entity_wan":"1. internetvonal: csatlakozva, vagy egy szám","f_entity_wan2":"2. internetvonal: csatlakozva, vagy egy szám","f_entity_wan3":"3. internetvonal: csatlakozva, vagy egy szám","f_entity_active_wan":"Használt internetvonal (WAN1, WAN2…)","f_entity_ping":"1. vonal késleltetése (ms)","f_entity_ping2":"2. vonal késleltetése (ms)","f_entity_ping3":"3. vonal késleltetése (ms)","f_wan_ports":"Az internetvonalak portjai, pl. [9, 10]","f_entity_disk_used":"Használt lemezhely","f_disks":"Lemezek","f_entity_disk_problem":"Lemezprobléma","f_entity_capacity":"Felvételi idő","no_link":"Nincs kapcsolat","link_capacity":"Kapacitás","capacity_down":"Letöltési kapacitás","capacity_up":"Feltöltési kapacitás","distance":"Távolság","frequency":"Frekvencia","ssid":"SSID","antenna_gain":"Antennanyereség","network_role":"Hálózati szerep","radio_role":"Rádiós szerep","radio_mode":"Rádiós mód","dhcp_client":"DHCP-kliens","dhcp_server":"DHCP-kiszolgáló","dhcp6_server":"DHCPv6-kiszolgáló","pppoe":"PPPoE","port_forwarding":"Porttovábbítás","link":"Kapcsolat: él vagy sem","view":"Nézet","v_front":"Elölről","v_side":"Oldalról","air_entity":"A rádió bármelyik entitása: a kártya megtalálja a többit","more":"További entitások, ha a kártya másokat használjon","v_top":"Felülnézet","v_rear":"Hátul","omada_managed_externally":"Külső kezelésű","omada_wan":"Hozzárendelt WAN online észlelés"},"it":{"today":"Oggi","name":"Box internet","online":"Online","offline":"Offline","unavailable":"Non disponibile","download":"Download","upload":"Upload","devices":"Dispositivi","wifi":"Wi-Fi","on":"Acceso","off":"Spento","reboot":"Riavvia","reboot_confirm":"Riavviare la box? La connessione internet sarà interrotta per alcuni minuti.","ping":"Ping","wan_ip":"IP WAN","uptime":"Tempo di attività","cpu":"CPU","memory":"Memoria","wifi_24":"Wi-Fi 2.4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi ospiti","wifi_iot":"Wi-Fi IoT","cpu_temp":"Temp. CPU","signal":"Segnale","data_received":"Ricevuti","data_sent":"Inviati","no_internet":"Niente internet","backup_line":"Linea di riserva","disk_problem":"Problema al disco","disk_used":"Disco usato","capacity":"Tempo di registrazione","f_entity_wan":"Linea internet 1: connessa, o un numero","f_entity_wan2":"Linea internet 2: connessa, o un numero","f_entity_wan3":"Linea internet 3: connessa, o un numero","f_entity_active_wan":"Linea internet in uso (WAN1, WAN2…)","f_entity_ping":"Latenza della linea 1 (ms)","f_entity_ping2":"Latenza della linea 2 (ms)","f_entity_ping3":"Latenza della linea 3 (ms)","f_wan_ports":"Porte delle linee internet, es. [9, 10]","f_entity_disk_used":"Disco usato","f_disks":"Dischi","f_entity_disk_problem":"Problema al disco","f_entity_capacity":"Tempo di registrazione","no_link":"Nessun collegamento","link_capacity":"Capacità","capacity_down":"Capacità in download","capacity_up":"Capacità in upload","distance":"Distanza","frequency":"Frequenza","ssid":"SSID","antenna_gain":"Guadagno d'antenna","network_role":"Ruolo di rete","radio_role":"Ruolo radio","radio_mode":"Modalità radio","dhcp_client":"Client DHCP","dhcp_server":"Server DHCP","dhcp6_server":"Server DHCPv6","pppoe":"PPPoE","port_forwarding":"Inoltro delle porte","link":"Collegamento: connesso o no","view":"Vista","v_front":"Fronte","v_side":"Lato","air_entity":"Un'entità qualsiasi della radio: la scheda trova le altre","more":"Altre entità, se la scheda deve usarne di diverse","v_top":"Vista dall’alto","v_rear":"Posteriore","omada_managed_externally":"Gestito esternamente","omada_wan":"Rilevamento online WAN associato"},"nb":{"today":"I dag","name":"Internettboks","online":"Online","offline":"Offline","unavailable":"Utilgjengelig","download":"Nedlasting","upload":"Opplasting","devices":"Enheter","wifi":"Wi-Fi","on":"På","off":"Av","reboot":"Start på nytt","reboot_confirm":"Starte boksen på nytt? Internettforbindelsen blir brutt i noen minutter.","ping":"Ping","wan_ip":"WAN-IP","uptime":"Oppetid","cpu":"CPU","memory":"Minne","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Gjeste-Wi-Fi","wifi_iot":"IoT-Wi-Fi","cpu_temp":"CPU-temp.","signal":"Signal","data_received":"Mottatt","data_sent":"Sendt","no_internet":"Ingen internett","backup_line":"Reservelinje","disk_problem":"Diskproblem","disk_used":"Disk brukt","capacity":"Opptakstid","f_entity_wan":"Internettlinje 1: tilkoblet, eller et tall","f_entity_wan2":"Internettlinje 2: tilkoblet, eller et tall","f_entity_wan3":"Internettlinje 3: tilkoblet, eller et tall","f_entity_active_wan":"Internettlinje i bruk (WAN1, WAN2…)","f_entity_ping":"Svartid for linje 1 (ms)","f_entity_ping2":"Svartid for linje 2 (ms)","f_entity_ping3":"Svartid for linje 3 (ms)","f_wan_ports":"Porter for internettlinjene, f.eks. [9, 10]","f_entity_disk_used":"Disk brukt","f_disks":"Disker","f_entity_disk_problem":"Diskproblem","f_entity_capacity":"Opptakstid","no_link":"Ingen forbindelse","link_capacity":"Kapasitet","capacity_down":"Nedlastingskapasitet","capacity_up":"Opplastingskapasitet","distance":"Avstand","frequency":"Frekvens","ssid":"SSID","antenna_gain":"Antenneforsterkning","network_role":"Nettverksrolle","radio_role":"Trådløs rolle","radio_mode":"Trådløs modus","dhcp_client":"DHCP-klient","dhcp_server":"DHCP-server","dhcp6_server":"DHCPv6-server","pppoe":"PPPoE","port_forwarding":"Portvideresending","link":"Forbindelse: tilkoblet eller ikke","view":"Visning","v_front":"Forfra","v_side":"Fra siden","air_entity":"En hvilken som helst entitet fra radioen: kortet finner de andre","more":"Andre entiteter, hvis kortet skal bruke andre","v_top":"Ovenfra","v_rear":"Bak","omada_managed_externally":"Administrert eksternt","omada_wan":"Tilknyttet WAN-nettdeteksjon"},"nl":{"today":"Vandaag","name":"Internetbox","online":"Online","offline":"Offline","unavailable":"Niet beschikbaar","download":"Download","upload":"Upload","devices":"Apparaten","wifi":"Wifi","on":"Aan","off":"Uit","reboot":"Herstarten","reboot_confirm":"De box herstarten? De internetverbinding valt enkele minuten weg.","ping":"Ping","wan_ip":"WAN-IP","uptime":"Uptime","cpu":"CPU","memory":"Geheugen","wifi_24":"Wifi 2,4 GHz","wifi_5":"Wifi 5 GHz","wifi_6":"Wifi 6 GHz","wifi_guest":"Gastenwifi","wifi_iot":"IoT-wifi","cpu_temp":"CPU-temp.","signal":"Signaal","data_received":"Ontvangen","data_sent":"Verzonden","no_internet":"Geen internet","backup_line":"Reservelijn","disk_problem":"Schijfprobleem","disk_used":"Schijf gebruikt","capacity":"Opnametijd","f_entity_wan":"Internetlijn 1: verbonden, of een getal","f_entity_wan2":"Internetlijn 2: verbonden, of een getal","f_entity_wan3":"Internetlijn 3: verbonden, of een getal","f_entity_active_wan":"Internetlijn in gebruik (WAN1, WAN2…)","f_entity_ping":"Latentie van lijn 1 (ms)","f_entity_ping2":"Latentie van lijn 2 (ms)","f_entity_ping3":"Latentie van lijn 3 (ms)","f_wan_ports":"Poorten van de internetlijnen, bijv. [9, 10]","f_entity_disk_used":"Schijf gebruikt","f_disks":"Schijven","f_entity_disk_problem":"Schijfprobleem","f_entity_capacity":"Opnametijd","no_link":"Geen verbinding","link_capacity":"Capaciteit","capacity_down":"Downloadcapaciteit","capacity_up":"Uploadcapaciteit","distance":"Afstand","frequency":"Frequentie","ssid":"SSID","antenna_gain":"Antenneversterking","network_role":"Netwerkrol","radio_role":"Draadloze rol","radio_mode":"Draadloze modus","dhcp_client":"DHCP-client","dhcp_server":"DHCP-server","dhcp6_server":"DHCPv6-server","pppoe":"PPPoE","port_forwarding":"Port forwarding","link":"Verbinding: verbonden of niet","view":"Aanzicht","v_front":"Voorkant","v_side":"Zijkant","air_entity":"Een willekeurige entiteit van de radio: de kaart vindt de andere","more":"Andere entiteiten, als de kaart andere moet gebruiken","v_top":"Bovenaanzicht","v_rear":"Achter","omada_managed_externally":"Extern beheerd","omada_wan":"Gekoppelde WAN-onlinedetectie"},"pl":{"today":"Dzisiaj","name":"Modem internetowy","online":"Online","offline":"Offline","unavailable":"Niedostępny","download":"Pobieranie","upload":"Wysyłanie","devices":"Urządzenia","wifi":"Wi-Fi","on":"Włączone","off":"Wyłączone","reboot":"Restart","reboot_confirm":"Zrestartować modem? Połączenie z internetem zostanie przerwane na kilka minut.","ping":"Ping","wan_ip":"IP WAN","uptime":"Czas pracy","cpu":"CPU","memory":"Pamięć","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi dla gości","wifi_iot":"Wi-Fi IoT","cpu_temp":"Temp. CPU","signal":"Sygnał","data_received":"Odebrane","data_sent":"Wysłane","no_internet":"Brak internetu","backup_line":"Łącze zapasowe","disk_problem":"Problem z dyskiem","disk_used":"Zajęty dysk","capacity":"Czas nagrywania","f_entity_wan":"Łącze internetowe 1: połączone lub liczba","f_entity_wan2":"Łącze internetowe 2: połączone lub liczba","f_entity_wan3":"Łącze internetowe 3: połączone lub liczba","f_entity_active_wan":"Używane łącze internetowe (WAN1, WAN2…)","f_entity_ping":"Opóźnienie łącza 1 (ms)","f_entity_ping2":"Opóźnienie łącza 2 (ms)","f_entity_ping3":"Opóźnienie łącza 3 (ms)","f_wan_ports":"Porty łączy internetowych, np. [9, 10]","f_entity_disk_used":"Zajęty dysk","f_disks":"Dyski","f_entity_disk_problem":"Problem z dyskiem","f_entity_capacity":"Czas nagrywania","no_link":"Brak łącza","link_capacity":"Pojemność","capacity_down":"Przepustowość pobierania","capacity_up":"Przepustowość wysyłania","distance":"Odległość","frequency":"Częstotliwość","ssid":"SSID","antenna_gain":"Zysk anteny","network_role":"Rola w sieci","radio_role":"Rola radiowa","radio_mode":"Tryb radiowy","dhcp_client":"Klient DHCP","dhcp_server":"Serwer DHCP","dhcp6_server":"Serwer DHCPv6","pppoe":"PPPoE","port_forwarding":"Przekierowanie portów","link":"Łącze: połączone lub nie","view":"Widok","v_front":"Przód","v_side":"Bok","air_entity":"Dowolna encja radia: karta znajdzie pozostałe","more":"Inne encje, jeśli karta ma używać innych","v_top":"Widok z góry","v_rear":"Tył","omada_managed_externally":"Zarządzane zewnętrznie","omada_wan":"Przypisane wykrywanie online WAN"},"pt-BR":{"today":"Hoje","name":"Roteador de Internet","online":"Online","offline":"Offline","unavailable":"Indisponível","download":"Download","upload":"Upload","devices":"Dispositivos","wifi":"Wi-Fi","on":"Ligado","off":"Desligado","reboot":"Reiniciar","reboot_confirm":"Reiniciar o roteador? A conexão com a Internet será interrompida durante alguns minutos.","ping":"Ping","wan_ip":"IP WAN","uptime":"Tempo de atividade","cpu":"CPU","memory":"Memória","wifi_24":"Wi-Fi 2.4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi de convidados","wifi_iot":"Wi-Fi IoT","cpu_temp":"Temp. CPU","signal":"Sinal","data_received":"Recebido","data_sent":"Enviado","no_internet":"Sem internet","backup_line":"Linha de reserva","disk_problem":"Problema no disco","disk_used":"Disco usado","capacity":"Tempo de gravação","f_entity_wan":"Linha de internet 1: conectada, ou um número","f_entity_wan2":"Linha de internet 2: conectada, ou um número","f_entity_wan3":"Linha de internet 3: conectada, ou um número","f_entity_active_wan":"Linha de internet em uso (WAN1, WAN2…)","f_entity_ping":"Latência da linha 1 (ms)","f_entity_ping2":"Latência da linha 2 (ms)","f_entity_ping3":"Latência da linha 3 (ms)","f_wan_ports":"Portas das linhas de internet, ex.: [9, 10]","f_entity_disk_used":"Disco usado","f_disks":"Discos","f_entity_disk_problem":"Problema no disco","f_entity_capacity":"Tempo de gravação","no_link":"Sem link","link_capacity":"Capacidade","capacity_down":"Capacidade de download","capacity_up":"Capacidade de upload","distance":"Distância","frequency":"Frequência","ssid":"SSID","antenna_gain":"Ganho da antena","network_role":"Função na rede","radio_role":"Função sem fio","radio_mode":"Modo sem fio","dhcp_client":"Cliente DHCP","dhcp_server":"Servidor DHCP","dhcp6_server":"Servidor DHCPv6","pppoe":"PPPoE","port_forwarding":"Redirecionamento de portas","link":"Link: conectado ou não","view":"Vista","v_front":"Frente","v_side":"Lateral","air_entity":"Qualquer entidade do rádio: o cartão encontra as outras","more":"Outras entidades, se o cartão precisar usar outras","v_top":"Vista superior","v_rear":"Traseira","omada_managed_externally":"Gerenciado externamente","omada_wan":"Detecção online WAN mapeada"},"pt-PT":{"today":"Hoje","name":"Router de Internet","online":"Online","offline":"Offline","unavailable":"Indisponível","download":"Receção","upload":"Envio","devices":"Dispositivos","wifi":"Wi-Fi","on":"Ligado","off":"Desligado","reboot":"Reiniciar","reboot_confirm":"Reiniciar o router? A ligação à Internet será interrompida durante alguns minutos.","ping":"Ping","wan_ip":"IP WAN","uptime":"Tempo de atividade","cpu":"CPU","memory":"Memória","wifi_24":"Wi-Fi 2.4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi de convidados","wifi_iot":"Wi-Fi IoT","cpu_temp":"Temp. CPU","signal":"Sinal","data_received":"Recebido","data_sent":"Enviado","no_internet":"Sem internet","backup_line":"Linha de reserva","disk_problem":"Problema no disco","disk_used":"Disco usado","capacity":"Tempo de gravação","f_entity_wan":"Linha de internet 1: ligada, ou um número","f_entity_wan2":"Linha de internet 2: ligada, ou um número","f_entity_wan3":"Linha de internet 3: ligada, ou um número","f_entity_active_wan":"Linha de internet em utilização (WAN1, WAN2…)","f_entity_ping":"Latência da linha 1 (ms)","f_entity_ping2":"Latência da linha 2 (ms)","f_entity_ping3":"Latência da linha 3 (ms)","f_wan_ports":"Portas das linhas de internet, p. ex. [9, 10]","f_entity_disk_used":"Disco usado","f_disks":"Discos","f_entity_disk_problem":"Problema no disco","f_entity_capacity":"Tempo de gravação","no_link":"Sem ligação","link_capacity":"Capacidade","capacity_down":"Capacidade de transferência","capacity_up":"Capacidade de envio","distance":"Distância","frequency":"Frequência","ssid":"SSID","antenna_gain":"Ganho da antena","network_role":"Função na rede","radio_role":"Função sem fios","radio_mode":"Modo sem fios","dhcp_client":"Cliente DHCP","dhcp_server":"Servidor DHCP","dhcp6_server":"Servidor DHCPv6","pppoe":"PPPoE","port_forwarding":"Reencaminhamento de portas","link":"Ligação: ativa ou não","view":"Vista","v_front":"Frente","v_side":"Lado","air_entity":"Qualquer entidade do rádio: o cartão encontra as restantes","more":"Outras entidades, se o cartão dever usar outras","v_top":"Vista superior","v_rear":"Traseira","omada_managed_externally":"Gerido externamente","omada_wan":"Deteção online WAN associada"},"ro":{"today":"Azi","name":"Router internet","online":"Conectat","offline":"Deconectat","unavailable":"Indisponibil","download":"Descărcare","upload":"Încărcare","devices":"Dispozitive","wifi":"Wi-Fi","on":"Pornit","off":"Oprit","reboot":"Repornire","reboot_confirm":"Repornești routerul? Conexiunea la internet va fi întreruptă câteva minute.","ping":"Ping","wan_ip":"IP WAN","uptime":"Timp de funcționare","cpu":"CPU","memory":"Memorie","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi invitați","wifi_iot":"Wi-Fi IoT","cpu_temp":"Temp. CPU","signal":"Semnal","data_received":"Primite","data_sent":"Trimise","no_internet":"Fără internet","backup_line":"Linie de rezervă","disk_problem":"Problemă disc","disk_used":"Disc utilizat","capacity":"Timp de înregistrare","f_entity_wan":"Linia de internet 1: conectată sau un număr","f_entity_wan2":"Linia de internet 2: conectată sau un număr","f_entity_wan3":"Linia de internet 3: conectată sau un număr","f_entity_active_wan":"Linia de internet folosită (WAN1, WAN2…)","f_entity_ping":"Latența liniei 1 (ms)","f_entity_ping2":"Latența liniei 2 (ms)","f_entity_ping3":"Latența liniei 3 (ms)","f_wan_ports":"Porturile liniilor de internet, de ex. [9, 10]","f_entity_disk_used":"Disc utilizat","f_disks":"Discuri","f_entity_disk_problem":"Problemă disc","f_entity_capacity":"Timp de înregistrare","no_link":"Fără legătură","link_capacity":"Capacitate","capacity_down":"Capacitate de descărcare","capacity_up":"Capacitate de încărcare","distance":"Distanță","frequency":"Frecvență","ssid":"SSID","antenna_gain":"Câștigul antenei","network_role":"Rol în rețea","radio_role":"Rol radio","radio_mode":"Mod radio","dhcp_client":"Client DHCP","dhcp_server":"Server DHCP","dhcp6_server":"Server DHCPv6","pppoe":"PPPoE","port_forwarding":"Redirecționare porturi","link":"Legătură: conectată sau nu","view":"Vedere","v_front":"Față","v_side":"Lateral","air_entity":"Orice entitate a radioului: cardul le găsește pe celelalte","more":"Alte entități, dacă trebuie folosite altele","v_top":"Vedere de sus","v_rear":"Spate","omada_managed_externally":"Gestionat extern","omada_wan":"Detectare online WAN asociată"},"ru":{"today":"Сегодня","name":"Роутер","online":"В сети","offline":"Не в сети","unavailable":"Недоступно","download":"Скачивание","upload":"Отдача","devices":"Устройства","wifi":"Wi-Fi","on":"Вкл","off":"Выкл","reboot":"Перезагрузить","reboot_confirm":"Перезагрузить роутер? Интернет-соединение прервётся на несколько минут.","ping":"Пинг","wan_ip":"WAN IP","uptime":"Время работы","cpu":"ЦП","memory":"Память","wifi_24":"Wi-Fi 2.4 ГГц","wifi_5":"Wi-Fi 5 ГГц","wifi_6":"Wi-Fi 6 ГГц","wifi_guest":"Гостевой Wi-Fi","wifi_iot":"IoT Wi-Fi","cpu_temp":"Темп. ЦП","signal":"Сигнал","data_received":"Получено","data_sent":"Отправлено","no_internet":"Нет интернета","backup_line":"Резервная линия","disk_problem":"Проблема с диском","disk_used":"Занято на диске","capacity":"Время записи","f_entity_wan":"Интернет-линия 1: подключена или число","f_entity_wan2":"Интернет-линия 2: подключена или число","f_entity_wan3":"Интернет-линия 3: подключена или число","f_entity_active_wan":"Используемая интернет-линия (WAN1, WAN2…)","f_entity_ping":"Задержка линии 1 (мс)","f_entity_ping2":"Задержка линии 2 (мс)","f_entity_ping3":"Задержка линии 3 (мс)","f_wan_ports":"Порты интернет-линий, напр. [9, 10]","f_entity_disk_used":"Занято на диске","f_disks":"Диски","f_entity_disk_problem":"Проблема с диском","f_entity_capacity":"Время записи","no_link":"Нет связи","link_capacity":"Ёмкость","capacity_down":"Ёмкость загрузки","capacity_up":"Ёмкость отдачи","distance":"Расстояние","frequency":"Частота","ssid":"SSID","antenna_gain":"Усиление антенны","network_role":"Роль в сети","radio_role":"Роль радио","radio_mode":"Режим радио","dhcp_client":"DHCP-клиент","dhcp_server":"DHCP-сервер","dhcp6_server":"DHCPv6-сервер","pppoe":"PPPoE","port_forwarding":"Проброс портов","link":"Связь: есть или нет","view":"Вид","v_front":"Спереди","v_side":"Сбоку","air_entity":"Любой объект радиомоста: карточка найдёт остальные","more":"Другие объекты, если карточка должна использовать иные","v_top":"Вид сверху","v_rear":"Задняя","omada_managed_externally":"Управляется извне","omada_wan":"Сопоставленное обнаружение WAN онлайн"},"sr":{"today":"Данас","name":"Интернет рутер","online":"На мрежи","offline":"Ван мреже","unavailable":"Недоступно","download":"Преузимање","upload":"Отпремање","devices":"Уређаји","wifi":"Wi-Fi","on":"Укључено","off":"Искључено","reboot":"Поново покрени","reboot_confirm":"Поново покренути рутер? Интернет веза ће бити прекинута на неколико минута.","ping":"Пинг","wan_ip":"WAN IP","uptime":"Време непрекидног рада","cpu":"CPU","memory":"Меморија","wifi_24":"Wi-Fi 2.4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi за госте","wifi_iot":"IoT Wi-Fi","cpu_temp":"Темп. CPU-а","signal":"Сигнал","data_received":"Примљено","data_sent":"Послато","no_internet":"Нема интернета","backup_line":"Резервна линија","disk_problem":"Проблем са диском","disk_used":"Заузеће диска","capacity":"Време снимања","f_entity_wan":"Интернет линија 1: повезана или број","f_entity_wan2":"Интернет линија 2: повезана или број","f_entity_wan3":"Интернет линија 3: повезана или број","f_entity_active_wan":"Интернет линија у употреби (WAN1, WAN2…)","f_entity_ping":"Кашњење линије 1 (ms)","f_entity_ping2":"Кашњење линије 2 (ms)","f_entity_ping3":"Кашњење линије 3 (ms)","f_wan_ports":"Портови интернет линија, нпр. [9, 10]","f_entity_disk_used":"Заузеће диска","f_disks":"Дискови","f_entity_disk_problem":"Проблем са диском","f_entity_capacity":"Време снимања","no_link":"Нема везе","link_capacity":"Капацитет","capacity_down":"Капацитет преузимања","capacity_up":"Капацитет слања","distance":"Удаљеност","frequency":"Фреквенција","ssid":"SSID","antenna_gain":"Појачање антене","network_role":"Улога у мрежи","radio_role":"Улога радија","radio_mode":"Режим радија","dhcp_client":"DHCP клијент","dhcp_server":"DHCP сервер","dhcp6_server":"DHCPv6 сервер","pppoe":"PPPoE","port_forwarding":"Прослеђивање портова","link":"Веза: успостављена или не","view":"Поглед","v_front":"Спреда","v_side":"Са стране","air_entity":"Било који ентитет радија: картица налази остале","more":"Остали ентитети, ако картица треба да користи друге","v_top":"Поглед одозго","v_rear":"Задња страна","omada_managed_externally":"Спољно управљање","omada_wan":"Повезана WAN провера на мрежи"},"sr-Latn":{"today":"Danas","name":"Internet ruter","online":"Na mreži","offline":"Van mreže","unavailable":"Nedostupno","download":"Preuzimanje","upload":"Otpremanje","devices":"Uređaji","wifi":"Wi-Fi","on":"Uključeno","off":"Isključeno","reboot":"Ponovo pokreni","reboot_confirm":"Ponovo pokrenuti ruter? Internet veza će biti prekinuta na nekoliko minuta.","ping":"Ping","wan_ip":"WAN IP","uptime":"Vreme neprekidnog rada","cpu":"CPU","memory":"Memorija","wifi_24":"Wi-Fi 2.4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Wi-Fi za goste","wifi_iot":"IoT Wi-Fi","cpu_temp":"Temp. CPU-a","signal":"Signal","data_received":"Primljeno","data_sent":"Poslato","no_internet":"Nema interneta","backup_line":"Rezervna linija","disk_problem":"Problem sa diskom","disk_used":"Zauzeće diska","capacity":"Vreme snimanja","f_entity_wan":"Internet linija 1: povezana ili broj","f_entity_wan2":"Internet linija 2: povezana ili broj","f_entity_wan3":"Internet linija 3: povezana ili broj","f_entity_active_wan":"Internet linija u upotrebi (WAN1, WAN2…)","f_entity_ping":"Kašnjenje linije 1 (ms)","f_entity_ping2":"Kašnjenje linije 2 (ms)","f_entity_ping3":"Kašnjenje linije 3 (ms)","f_wan_ports":"Portovi internet linija, npr. [9, 10]","f_entity_disk_used":"Zauzeće diska","f_disks":"Diskovi","f_entity_disk_problem":"Problem sa diskom","f_entity_capacity":"Vreme snimanja","no_link":"Nema veze","link_capacity":"Kapacitet","capacity_down":"Kapacitet preuzimanja","capacity_up":"Kapacitet slanja","distance":"Udaljenost","frequency":"Frekvencija","ssid":"SSID","antenna_gain":"Pojačanje antene","network_role":"Uloga u mreži","radio_role":"Uloga radija","radio_mode":"Režim radija","dhcp_client":"DHCP klijent","dhcp_server":"DHCP server","dhcp6_server":"DHCPv6 server","pppoe":"PPPoE","port_forwarding":"Prosleđivanje portova","link":"Veza: uspostavljena ili ne","view":"Pogled","v_front":"Spreda","v_side":"Sa strane","air_entity":"Bilo koji entitet radija: kartica nalazi ostale","more":"Ostali entiteti, ako kartica treba da koristi druge","v_top":"Pogled odozgo","v_rear":"Zadnja strana","omada_managed_externally":"Spoljno upravljanje","omada_wan":"Povezana WAN provera na mreži"},"sv":{"today":"Idag","name":"Internetbox","online":"Online","offline":"Offline","unavailable":"Otillgänglig","download":"Nedladdning","upload":"Uppladdning","devices":"Enheter","wifi":"Wi-Fi","on":"På","off":"Av","reboot":"Starta om","reboot_confirm":"Starta om boxen? Internetanslutningen bryts i några minuter.","ping":"Ping","wan_ip":"WAN-IP","uptime":"Drifttid","cpu":"CPU","memory":"Minne","wifi_24":"Wi-Fi 2,4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Gäst-Wi-Fi","wifi_iot":"IoT-Wi-Fi","cpu_temp":"CPU-temp.","signal":"Signal","data_received":"Mottaget","data_sent":"Skickat","no_internet":"Inget internet","backup_line":"Reservlinje","disk_problem":"Diskproblem","disk_used":"Disk använd","capacity":"Inspelningstid","f_entity_wan":"Internetlinje 1: ansluten, eller ett tal","f_entity_wan2":"Internetlinje 2: ansluten, eller ett tal","f_entity_wan3":"Internetlinje 3: ansluten, eller ett tal","f_entity_active_wan":"Internetlinje som används (WAN1, WAN2…)","f_entity_ping":"Svarstid för linje 1 (ms)","f_entity_ping2":"Svarstid för linje 2 (ms)","f_entity_ping3":"Svarstid för linje 3 (ms)","f_wan_ports":"Portar för internetlinjerna, t.ex. [9, 10]","f_entity_disk_used":"Disk använd","f_disks":"Diskar","f_entity_disk_problem":"Diskproblem","f_entity_capacity":"Inspelningstid","no_link":"Ingen länk","link_capacity":"Kapacitet","capacity_down":"Nedladdningskapacitet","capacity_up":"Uppladdningskapacitet","distance":"Avstånd","frequency":"Frekvens","ssid":"SSID","antenna_gain":"Antennförstärkning","network_role":"Nätverksroll","radio_role":"Trådlös roll","radio_mode":"Trådlöst läge","dhcp_client":"DHCP-klient","dhcp_server":"DHCP-server","dhcp6_server":"DHCPv6-server","pppoe":"PPPoE","port_forwarding":"Portvidarebefordran","link":"Länk: ansluten eller inte","view":"Vy","v_front":"Framifrån","v_side":"Från sidan","air_entity":"Valfri entitet från radion: kortet hittar de andra","more":"Andra entiteter, om kortet ska använda andra","v_top":"Ovanifrån","v_rear":"Bak","omada_managed_externally":"Externt hanterad","omada_wan":"Kopplad WAN-onlinedetektering"},"tr":{"today":"Bugün","name":"İnternet modemi","online":"Çevrimiçi","offline":"Çevrimdışı","unavailable":"Kullanılamıyor","download":"İndirme","upload":"Yükleme","devices":"Cihazlar","wifi":"Wi-Fi","on":"Açık","off":"Kapalı","reboot":"Yeniden başlat","reboot_confirm":"Modem yeniden başlatılsın mı? İnternet bağlantısı birkaç dakika kesilecek.","ping":"Ping","wan_ip":"WAN IP","uptime":"Çalışma süresi","cpu":"CPU","memory":"Bellek","wifi_24":"Wi-Fi 2.4 GHz","wifi_5":"Wi-Fi 5 GHz","wifi_6":"Wi-Fi 6 GHz","wifi_guest":"Misafir Wi-Fi","wifi_iot":"IoT Wi-Fi","cpu_temp":"CPU sıc.","signal":"Sinyal","data_received":"Alınan","data_sent":"Gönderilen","no_internet":"İnternet yok","backup_line":"Yedek hat","disk_problem":"Disk sorunu","disk_used":"Kullanılan disk","capacity":"Kayıt süresi","f_entity_wan":"İnternet hattı 1: bağlı ya da bir sayı","f_entity_wan2":"İnternet hattı 2: bağlı ya da bir sayı","f_entity_wan3":"İnternet hattı 3: bağlı ya da bir sayı","f_entity_active_wan":"Kullanılan internet hattı (WAN1, WAN2…)","f_entity_ping":"1. hattın gecikmesi (ms)","f_entity_ping2":"2. hattın gecikmesi (ms)","f_entity_ping3":"3. hattın gecikmesi (ms)","f_wan_ports":"İnternet hatlarının bağlantı noktaları, örn. [9, 10]","f_entity_disk_used":"Kullanılan disk","f_disks":"Diskler","f_entity_disk_problem":"Disk sorunu","f_entity_capacity":"Kayıt süresi","no_link":"Bağlantı yok","link_capacity":"Kapasite","capacity_down":"İndirme kapasitesi","capacity_up":"Yükleme kapasitesi","distance":"Mesafe","frequency":"Frekans","ssid":"SSID","antenna_gain":"Anten kazancı","network_role":"Ağ rolü","radio_role":"Kablosuz rolü","radio_mode":"Kablosuz modu","dhcp_client":"DHCP istemcisi","dhcp_server":"DHCP sunucusu","dhcp6_server":"DHCPv6 sunucusu","pppoe":"PPPoE","port_forwarding":"Port yönlendirme","link":"Bağlantı: var veya yok","view":"Görünüm","v_front":"Önden","v_side":"Yandan","air_entity":"Telsizin herhangi bir varlığı: kart diğerlerini bulur","more":"Kart farklı varlıklar kullanacaksa diğer varlıklar","v_top":"Üstten görünüm","v_rear":"Arka","omada_managed_externally":"Harici yönetiliyor","omada_wan":"Eşlenen WAN çevrimiçi algılama"},"uk":{"today":"Сьогодні","name":"Інтернет-роутер","online":"У мережі","offline":"Не в мережі","unavailable":"Недоступно","download":"Завантаження","upload":"Вивантаження","devices":"Пристрої","wifi":"Wi-Fi","on":"Увімк.","off":"Вимк.","reboot":"Перезапустити","reboot_confirm":"Перезапустити роутер? Інтернет-з'єднання зникне на кілька хвилин.","ping":"Пінг","wan_ip":"WAN IP","uptime":"Час роботи","cpu":"ЦП","memory":"Пам'ять","wifi_24":"Wi-Fi 2,4 ГГц","wifi_5":"Wi-Fi 5 ГГц","wifi_6":"Wi-Fi 6 ГГц","wifi_guest":"Гостьовий Wi-Fi","wifi_iot":"Wi-Fi для IoT","cpu_temp":"Темп. ЦП","signal":"Сигнал","data_received":"Отримано","data_sent":"Надіслано","no_internet":"Немає інтернету","backup_line":"Резервна лінія","disk_problem":"Проблема з диском","disk_used":"Зайнято на диску","capacity":"Час запису","f_entity_wan":"Інтернет-лінія 1: підключена або число","f_entity_wan2":"Інтернет-лінія 2: підключена або число","f_entity_wan3":"Інтернет-лінія 3: підключена або число","f_entity_active_wan":"Інтернет-лінія, що використовується (WAN1, WAN2…)","f_entity_ping":"Затримка лінії 1 (мс)","f_entity_ping2":"Затримка лінії 2 (мс)","f_entity_ping3":"Затримка лінії 3 (мс)","f_wan_ports":"Порти інтернет-ліній, напр. [9, 10]","f_entity_disk_used":"Зайнято на диску","f_disks":"Диски","f_entity_disk_problem":"Проблема з диском","f_entity_capacity":"Час запису","no_link":"Немає зв’язку","link_capacity":"Ємність","capacity_down":"Ємність завантаження","capacity_up":"Ємність вивантаження","distance":"Відстань","frequency":"Частота","ssid":"SSID","antenna_gain":"Підсилення антени","network_role":"Роль у мережі","radio_role":"Роль радіо","radio_mode":"Режим радіо","dhcp_client":"DHCP-клієнт","dhcp_server":"DHCP-сервер","dhcp6_server":"DHCPv6-сервер","pppoe":"PPPoE","port_forwarding":"Переспрямування портів","link":"Зв’язок: є чи немає","view":"Вигляд","v_front":"Спереду","v_side":"Збоку","air_entity":"Будь-яка сутність радіомоста: картка знайде решту","more":"Інші сутності, якщо картка має використовувати інші","v_top":"Вигляд зверху","v_rear":"Задні","omada_managed_externally":"Зовнішнє керування","omada_wan":"Зіставлене виявлення WAN онлайн"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* Routeur générique à antennes : bloc graphite, 4 antennes articulées, voyants à l'avant (repère 300 × 200). */
  const ROUTER_SVG = `
        <defs>
          <linearGradient id="ib-rtbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4f58"/><stop offset=".45" stop-color="#2a2d33"/><stop offset="1" stop-color="#17191d"/></linearGradient>
          <linearGradient id="ib-rtant" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#15171a"/><stop offset=".35" stop-color="#4b505a"/><stop offset="1" stop-color="#1b1d21"/></linearGradient>
        </defs>
        ${[[62, -14], [112, -5], [188, 5], [238, 14]].map(([x, a]) => `<g transform="rotate(${a} ${x} 146)"><rect x="${x - 7}" y="14" width="14" height="136" rx="7" fill="url(#ib-rtant)"/><rect x="${x - 4.5}" y="18" width="3" height="120" rx="1.5" fill="#fff" opacity=".18"/><rect x="${x - 9}" y="138" width="18" height="12" rx="3" fill="#202226"/></g>`).join('')}
        <path d="M30 156 L48 128 H252 L270 156 V176 Q270 186 258 186 H42 Q30 186 30 176 Z" fill="url(#ib-rtbody)"/>
        <path d="M48 128 H252 L270 156 H30 Z" fill="#fff" opacity=".08"/>
        <path d="M30 156 H270" stroke="#000" stroke-opacity=".5" stroke-width="1.2"/>
        <g stroke="#0c0d0f" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M92 140 H208"/><path d="M92 146 H208"/></g>
        <g fill="#7b818c"><circle cx="76" cy="172" r="2.4"/><circle cx="92" cy="172" r="2.4"/><circle cx="108" cy="172" r="2.4"/></g>
        ${[[30.1, 18, 0], [100.5, 14.5, .45], [199.5, 14.5, .9], [269.9, 18, 1.35]].map(([x, y, d]) => `<circle class="anttip" cx="${x}" cy="${y}" r="3.4" style="animation-delay:${d}s"/>`).join('')}
        <text x="204" y="176" fill="#9aa0aa" font-family="system-ui,sans-serif" font-size="9" font-weight="600" letter-spacing="1.6">WI-FI</text>`;
  const ROUTER_LED = `<ellipse class="ledglow" cx="150" cy="172" rx="22" ry="8"/><circle class="led" cx="150" cy="172" r="3.6"/>`;
  // dessin générique ramené dans le repère d'une photo (pw × ph), pour « illustration: svg » sur les modèles en photo
  const ROUTER_FOR = (pw, ph) => { const s = Math.min(pw / 300, ph / 200); return `<g transform="translate(${((pw - 300 * s) / 2).toFixed(1)} ${((ph - 200 * s) / 2).toFixed(1)}) scale(${s.toFixed(4)})">${ROUTER_SVG}</g>`; };

  /* Chaque modèle : photo (px de la photo = repère du dessin), emplacement dans la carte (box = x, y, w, h sur 300 × 180),
     point d'émission des ondes Wi-Fi, LED, et dessin SVG vectoriel dans le même repère que la photo. */
  // afficheur à points de la Freebox Delta : l'heure réelle (fuseau de Home Assistant), police 3 × 5 points
  const DOTS = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001001010010', 8: '111101111101111', 9: '111101111001111' };
  const clockDots = (txt, cx, cy, p, r = 2.3) => {
    const cols = [], col = (bits) => cols.push(bits); // une colonne = 5 bits (haut → bas)
    [...txt].forEach((ch, i) => {
      if (ch === ':') { cols.push(0, 0); col(0b01010); cols.push(0, 0); return; }
      const g = DOTS[ch]; if (!g) return;
      for (let x = 0; x < 3; x++) { let b = 0; for (let y = 0; y < 5; y++) if (g[y * 3 + x] === '1') b |= 1 << (4 - y); col(b); }
      if (i < txt.length - 1 && txt[i + 1] !== ':' && ch !== ':') cols.push(0);
    });
    const x0 = cx - (cols.length - 1) * p / 2, y0 = cy - 2 * p;
    return cols.map((b, i) => [0, 1, 2, 3, 4].filter((y) => b & (1 << (4 - y))).map((y) => `<circle cx="${(x0 + i * p).toFixed(1)}" cy="${(y0 + y * p).toFixed(1)}" r="${r}"/>`).join('')).join('');
  };

  /* UniFi (Ubiquiti): one drawing per shape, then one line per product (UNIFI below). Sizes in mm from Ubiquiti's data sheets, drawn at 2 units per mm.
     uf: also reads the device states of Home Assistant's UniFi Network integration. */
  const UFC = { // cases: face from the top left to the bottom right, outline, strength of the highlight, colour of an unlit light
    white: { f: ['#ffffff', '#f4f5f7', '#dfe3e7', '#c3c9d0'], l: '#b3bac2', hi: .8, off: '#bcc3cc' },
    black: { f: ['#4a4b4d', '#38393b', '#2c2d2f', '#1c1d1f'], l: '#141516', hi: .16, off: '#1b1c1e' },
  };
  const ufGrad = (c, r = .78) => `<radialGradient id="ib-ufdisc" cx=".42" cy=".3" r="${r}">${[0, .55, .85, 1].map((o, i) => `<stop offset="${o}" stop-color="${c.f[i]}"/>`).join('')}</radialGradient>`;
  const ufBox = (W, H, hmax = 132, wmax = 176) => { const k = Math.min(hmax / H, wmax / W), w = W * k, h = H * k; return { pw: W, ph: H, box: [150 - w / 2, 171.3 - h, w, h], wave: [150, 168.3 - h], img: null, uf: true }; };
  // outline with soft corners: r at the top, rb at the bottom, b = how far the sides bulge
  const ufPath = (x, y, w, h, r, rb = r, b = 0) => `M${x + r} ${y}Q${x + w / 2} ${y - b} ${x + w - r} ${y}c${r * .58} 0 ${r} ${r * .42} ${r} ${r}Q${x + w + b} ${y + h / 2} ${x + w} ${y + h - rb}c0 ${rb * .58} ${-rb * .42} ${rb} ${-rb} ${rb}Q${x + w / 2} ${y + h + b} ${x + rb} ${y + h}c${-rb * .58} 0 ${-rb} ${-rb * .42} ${-rb} ${-rb}Q${x - b} ${y + h / 2} ${x} ${y + r}c0 ${-r * .58} ${r * .42} ${-r} ${r} ${-r}Z`;
  const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const ufLed = (glow, light) => `<path class="ledglow bt" fill-rule="evenodd" d="${glow}"/><path class="led bt breath" fill-rule="evenodd" d="${light}"/>`;
  // flat plate with a small light [x, y, width, height]. lip: the face of the In-Wall and Mesh Pro cases folds over at the top
  const ufPlate = (label, w, h, r, light, { rb = r, lip, hmax, c = UFC.white } = {}) => {
    const W = w * 2, H = h * 2, [x, y, lw, lh] = light.map((v) => v * 2), g = Math.max(8, lh * 2.6);
    const lamp = (cls, q, fill = '') => `<rect class="${cls}" x="${W / 2 + x - lw / 2 - q}" y="${y - lh / 2 - q}" width="${lw + 2 * q}" height="${lh + 2 * q}" rx="${lh / 2 + q}"${fill}/>`;
    return { label, ...ufBox(W, H + 6, hmax), led: lamp('ledglow bt', g) + lamp('led bt breath', 0),
      svg: `<defs><linearGradient id="ib-ufiw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.f[0]}"/><stop offset=".55" stop-color="${c.f[1]}"/><stop offset="1" stop-color="${c.f[2]}"/></linearGradient></defs>
        <path d="${ufPath(2, 7, W - 4, H - 2, r * 2, rb * 2)}" fill="#98a0aa"/><path d="${ufPath(1, 1, W - 2, H - 2, r * 2, rb * 2)}" fill="url(#ib-ufiw)" stroke="${c.l}" stroke-width="1.6"/>
        ${lip ? `<path d="M3 ${W * .055} H${W - 3}" stroke="#c9ced5" stroke-width="2.2"/><path d="M8 ${W * .028} H${W - 8}" stroke="#fff" stroke-width="${W * .035}" stroke-linecap="round"/><path d="M3 ${W * .06} V${H - rb * 2} M${W - 3} ${W * .06} V${H - rb * 2}" stroke="#a5adb6" stroke-width="3" opacity=".7"/>`
    : `<path d="M${W * .05} ${H * .8} V${r * 2} Q${W * .05} ${W * .05} ${r * 2} ${W * .05} H${W * .72}" fill="none" stroke="#fff" stroke-width="${W * .02}" stroke-linecap="round" opacity="${c.hi}"/>`}
        ${lamp('', 0, ` fill="${UFC.white.off}"`)}` };
  };
  // the models below are drawn in millimetres. Their light [y, width, height] is a little larger than the real one, which would be lost on a phone
  const ufSmall = (w, [y, lw, lh, k = 1]) => { const lamp = (c, q, b) => `<rect class="${c}" style="filter:${b}" x="${w / 2 - lw / 2 - q}" y="${y - lh / 2 - q}" width="${lw + 2 * q}" height="${lh + 2 * q}" rx="${lh / 2 + q}"/>`; return { led: lamp('ledglow bt', 1.7 * k, `blur(${1.3 * k}px)`) + lamp('led bt breath', 0, 'none'), off: lamp('', 0, 'none').replace('class=""', 'fill="#cfd4d9"') }; };
  const ufStops = (a) => a.map(([o, c, q]) => `<stop offset="${o}" stop-color="${c}"${q === undefined ? '' : ` stop-opacity="${q}"`}/>`).join('');
  // In-Wall cases: a white face that folds over at the top, in a steel frame t wide which turns in at the top corners. rb: bottom corners, bend: [height, thickness] of the reflection on the fold, c: face at the edges and in the middle
  const ufWall = (label, w, h, t, rb, bend, light, c, hmax) => {
    const lamp = ufSmall(w, light), [by, bt] = bend, q = rb - t;
    const steel = `M0 4.6C0 2.2 .3 0 1.3 0H${w - 1.3}C${w - .3} 0 ${w} 2.2 ${w} 4.6V${h - rb}C${w} ${h - rb * .42} ${w - rb * .42} ${h} ${w - rb} ${h}H${rb}C${rb * .42} ${h} 0 ${h - rb * .42} 0 ${h - rb}Z`;
    const face = `M${w - t - .9} 0C${w - t - .2} .7 ${w - t} 2.6 ${w - t} 4.8V${h - rb}C${w - t} ${h - t - q * .42} ${w - t - q * .42} ${h - t} ${w - rb} ${h - t}H${rb}C${t + q * .42} ${h - t} ${t} ${h - t - q * .42} ${t} ${h - rb}V4.8C${t} 2.6 ${t + .2} .7 ${t + .9} 0`; // open along the top: no line there
    return { label, ...ufBox(w, h, hmax), led: lamp.led,
      svg: `<defs><linearGradient id="ib-ufws" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${h}">${ufStops([[0, '#58595b'], [1.5 / h, '#77797b'], [2.6 / h, '#eceded'], [3.2 / h, '#ffffff'], [4.2 / h, '#ffffff'], [5.2 / h, '#b4b5b8'], [.8, '#bfc0c3'], [.94, '#cbccce'], [1, '#d2d3d5']])}</linearGradient><linearGradient id="ib-ufiw" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, c[0]], [.05, c[1]], [.3, c[2]], [.7, c[2]], [.95, c[1]], [1, c[0]]])}</linearGradient><linearGradient id="ib-ufwf" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${h}">${ufStops([[0, '#c9cbce', .8], [.5 / h, '#fff', .35], [(by - bt - 1.2) / h, '#fff', .3], [(by - bt / 2) / h, '#fff', 1], [(by + bt / 2) / h, '#fff', 1], [(by + bt / 2 + .3) / h, '#fff', .45], [(by + 3) / h, '#fff', 0], [.6, '#8b9097', 0], [.96, '#8b9097', .06], [1, '#8b9097', .16]])}</linearGradient></defs>
        <path d="${steel}" fill="url(#ib-ufws)" stroke="#8a8c8f" stroke-width=".3"/><path d="${face}" fill="url(#ib-ufiw)"/><path d="${face}" fill="url(#ib-ufwf)" stroke="#898b8e" stroke-width=".35"/>${lamp.off}` };
  };
  // smooth plastic cases without a frame. body: outline, sh: [thickness, blur, move, strength] of the shade along the edge, more: what lies on the case
  const ufSoft = (label, w, h, body, light, c, sh, hmax, more = '') => { const lamp = ufSmall(w, light), [st, bl, mv, op] = sh;
    return { label, ...ufBox(w, h, hmax), led: lamp.led,
      svg: `<defs><linearGradient id="ib-ufiw" x1="0" y1="0" x2=".25" y2="1">${ufStops([[0, c[0]], [.45, c[1]], [1, c[2]]])}</linearGradient><clipPath id="ib-ufwc"><path d="${body}"/></clipPath><filter id="ib-ufwb" filterUnits="userSpaceOnUse" x="-20" y="-20" width="${w + 40}" height="${h + 40}"><feGaussianBlur stdDeviation="${bl}"/></filter></defs>
        <path d="${body}" fill="url(#ib-ufiw)"/><g clip-path="url(#ib-ufwc)">${more}<path d="${body}" transform="translate(${-mv} ${-mv})" fill="none" stroke="#7d8583" stroke-width="${st}" opacity="${op}" filter="url(#ib-ufwb)"/></g><path d="${body}" fill="none" stroke="#aeb4b7" stroke-width=".4"/>${lamp.off}` }; };
  // corners that start softly, as on the U7 In-Wall and U7 Pro XG Wall
  const ufEase = (w, h, r) => { const a = r * .4; return `M${r} 0H${w - r}C${w - a} 0 ${w} ${a} ${w} ${r}V${h - r}C${w} ${h - a} ${w - a} ${h} ${w - r} ${h}H${r}C${a} ${h} 0 ${h - a} 0 ${h - r}V${r}C0 ${a} ${a} 0 ${r} 0Z`; };
  // U7 Outdoor and U7 Pro Outdoor: the same case (170 × 208 mm) seen from the front. The rear shell shows as a low step along the top
  const UOUT = ufSoft('UniFi U7 Outdoor', 170, 208, 'M0 39C0 19 7.5 7.6 20.4 2.9L22 2.6C27 .8 34 0 43 0H127C136 0 143 .8 148 2.6L149.6 2.9C162.5 7.6 170 19 170 39V170C170 195 157 208 135 208H35C13 208 0 195 0 170Z', [169, 3.8, 3.8], ['#f0f2f2', '#edefef', '#eaecec'], [8, 4.6, 3.2, .4], 132,
    '<path d="M24 22C32 15 44 13.5 60 13.5H110C126 13.5 138 15 146 22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9" filter="url(#ib-ufwb)"/><path d="M20.4 2.9C28 6 38 5 47 .3M149.6 2.9C142 6 132 5 123 .3" fill="none" stroke="#c9cecf" stroke-width=".5" opacity=".45"/>');
  // Mesh Pro cases (181.2 × 343.2 mm): flat, rounded over at the top and the bottom. c: face at the left edge, in the middle and at the right edge, hi: reflection at the top
  const ufSlab = (label, c, hi, y) => { const w = 181.2, h = 343.2, lamp = ufSmall(w, [y, 21, 4, 2]), body = 'M0 8.5C0 3.6 1.6 0 6 0H175.2C179.6 0 181.2 3.6 181.2 8.5V334.7C181.2 339.6 179.6 343.2 175.2 343.2H6C1.6 343.2 0 339.6 0 334.7Z';
    return { label, ...ufBox(w, h), led: lamp.led,
      svg: `<defs><linearGradient id="ib-ufiw" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, c[0]], [.016, c[0]], [.04, c[1]], [.955, c[1]], [.985, c[2]], [1, c[2]]])}</linearGradient><linearGradient id="ib-ufwf" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${h}">${ufStops([[0, '#aeb3b3', .5], [.008, '#fff', hi * .3], [.027, '#fff', hi * .7], [.031, '#fff', hi], [.034, '#fff', hi * .6], [.042, '#fff', 0], [.945, '#757a7c', 0], [.965, '#757a7c', .12], [.985, '#757a7c', .34], [1, '#6a6f71', .6]])}</linearGradient></defs>
        <path d="${body}" fill="url(#ib-ufiw)"/><path d="${body}" fill="url(#ib-ufwf)" stroke="#aeb4b7" stroke-width=".9"/>${lamp.off}` }; };
  /* Cases with a ring of light around their edge. On the BaseStation XG it is on the front, on the others it sits just behind the edge, on the side or towards the wall: the card lights the edge itself.
     p(i): outline moved in by i mm, u: millimetres for one unit of the card, box: size with what stands below the case */
  const ufRing = (label, w, h, p, u, c, sh, { H = h, foot = '', hmax, rim = '#c3c9ce', dark = '#777d80' } = {}) => { const t = 1.7 * u;
    return { label, ...ufBox(w, H, hmax), led: ['ledglow bt', 'led bt breath'].map((k, i) => `<path class="${k}" style="filter:${i ? 'none' : `blur(${(1.1 * u).toFixed(2)}px)`}" fill-rule="evenodd" d="${i ? p(.3 * u) + p(t) : p(1.7 * u) + p(3 * u)}"/>`).join(''),
      svg: `<defs><linearGradient id="ib-ufiw" x1=".15" y1="0" x2=".5" y2="1">${ufStops([[0, c[0]], [.5, c[1]], [1, c[2]]])}</linearGradient><clipPath id="ib-ufwc"><path d="${p(t)}"/></clipPath><filter id="ib-ufwb" filterUnits="userSpaceOnUse" x="-20" y="-20" width="${w + 40}" height="${h + 40}"><feGaussianBlur stdDeviation="${sh[1]}"/></filter></defs>${foot}
        <path d="${p(0)}" fill="${rim}"/><path d="${p(t)}" fill="url(#ib-ufiw)"/><g clip-path="url(#ib-ufwc)"><path d="${p(t)}" transform="translate(-${sh[2]} -${sh[2]})" fill="none" stroke="${dark}" stroke-width="${sh[0]}" opacity="${sh[3]}" filter="url(#ib-ufwb)"/></g>` }; };
  /* Ceiling discs, d mm across, straight from below. All are drawn to the same scale. The ring of light runs from ri to ro (radius, mm).
     On most of them it is a groove around the middle, brightest along its inner edge; on the XG and XGS (flat) it lies level with the face.
     t: [face from the left to the right (or from the top on the flat ones), shade towards the bottom, middle, groove or ring without light, outline] */
  const DISC = {
    satin: { x: [[0, '#f8f9f9'], [.12, '#f4f4f5'], [.24, '#ececed'], [.36, '#e4e4e5'], [.48, '#dfdfe0'], [.58, '#e0e0e1'], [.7, '#e7e7e8'], [.84, '#f1f1f2'], [1, '#f9f9f9']], sh: .27, mid: ['#e1e1e2', '#d9d9da'], off: ['#bdc1c5', '#e0e3e5'], l: '#bfc4c8' },
    white: { r: [[0, '#fdfefe'], [.45, '#f9fbfb'], [.75, '#eff2f2'], [1, '#e0e4e4']], sh: .17, mid: ['#fdfefe', '#f8fafb'], off: ['#c3c9cf', '#e6eaed'], l: '#bcc2c5' },
    flat: { y: [[0, '#f4f5f6'], [.1, '#eaecee'], [.3, '#e5e7e9'], [.7, '#e7e9eb'], [.86, '#e5e7e9'], [1, '#dbdee0']], off: ['#c6cbd0', '#c6cbd0'], l: '#b9bfc4' },
    black: { y: [[0, '#5a5b5b'], [.06, '#464747'], [.22, '#3a3b3b'], [.7, '#363737'], [1, '#2c2c2d']], off: ['#232425', '#232425'], l: '#606263' },
  };
  const ufDome = (label, d, ri, ro, tone) => { const c = DISC[tone], r = d / 2, g = ro - ri, lit = (k, q, a, b) => `<path class="${k}" style="filter:${q}" fill-rule="evenodd" d="${ring(r, r, b) + ring(r, r, a)}"/>`;
    return { label, ...ufBox(d, d, 132 * d / 206), led: c.y ? lit('ledglow bt', 'blur(1.3px);fill-opacity:.6', ri - 1.3, ro + 1.3) + lit('led bt breath', 'none', ri - .2, ro + .2) : lit('ledglow bt', 'blur(.8px);fill-opacity:.5', ri + .3, ro - .6) + lit('led bt breath', 'none', ri, ri + Math.max(2.2, g * .5)),
      svg: `<defs>${c.r ? `<radialGradient id="ib-ufdisc" cx=".45" cy=".42" r=".6">${ufStops(c.r)}</radialGradient>` : `<linearGradient id="ib-ufdisc" x1="0" y1="0" x2="${c.x ? 1 : 0}" y2="${c.x ? 0 : 1}">${ufStops(c.x || c.y)}</linearGradient>`}${c.sh ? `<linearGradient id="ib-ufdsh" x1="0" y1="0" x2=".08" y2="1">${ufStops([[0, '#8a8d90', .06], [.2, '#8a8d90', 0], [.5, '#8a8d90', 0], [.8, '#808386', c.sh * .5], [1, '#75787b', c.sh]])}</linearGradient><linearGradient id="ib-ufcap" x1="0" y1="0" x2="0" y2="1">${ufStops([[0, c.mid[0]], [1, c.mid[1]]])}</linearGradient>` : ''}<radialGradient id="ib-ufgrv" gradientUnits="userSpaceOnUse" cx="${r}" cy="${r}" r="${ro}">${ufStops([[+(ri / ro).toFixed(3), c.off[0]], [1, c.off[1]]])}</radialGradient></defs>
        <circle cx="${r}" cy="${r}" r="${r}" fill="url(#ib-ufdisc)"/>${c.sh ? `<circle cx="${r}" cy="${r}" r="${r}" fill="url(#ib-ufdsh)"/>` : ''}<circle cx="${r}" cy="${r}" r="${r - .3}" fill="none" stroke="${c.l}" stroke-width=".6"/>
        <path fill="url(#ib-ufgrv)" fill-rule="evenodd" d="${ring(r, r, ro) + ring(r, r, ri)}"/>${c.sh ? `<circle cx="${r}" cy="${r}" r="${ri}" fill="url(#ib-ufcap)"/>` : ''}` }; };
  const ufIn = (w, h, r, b = 0) => (i) => { const k = r - i * .5, a = k * .4, x = w - i, y = h - i, d = b && b + .2; return b // b: how far the sides bulge
    ? `M${i + b} ${i + k}C${i + b + .3} ${i + a} ${i + a} ${i + b * 2.4} ${i + k} ${i + b * 1.6}Q${w / 2} ${i - b * 1.6} ${x - k} ${i + b * 1.6}C${x - a} ${i + b * 2.4} ${x - b - .3} ${i + a} ${x - b} ${i + k}Q${x + b} ${h / 2} ${x - b} ${y - k}C${x - b - .3} ${y - a} ${x - a} ${y - b * 2.4} ${x - k} ${y - b * 1.6}Q${w / 2} ${y + b * 1.6} ${i + k} ${y - b * 1.6}C${i + a} ${y - b * 2.4} ${i + b + .3} ${y - a} ${i + b} ${y - k}Q${i - b} ${h / 2} ${i + b} ${i + k}Z`
    : `M${i + k} ${i}H${x - k}C${x - a} ${i} ${x} ${i + a} ${x} ${i + k}V${y - k}C${x} ${y - a} ${x - a} ${y} ${x - k} ${y}H${i + k}C${i + a} ${y} ${i} ${y - a} ${i} ${y - k}V${i + k}C${i} ${i + a} ${i + a} ${i} ${i + k} ${i}Z`; };
  // below the wide cases: two cable glands 51 mm from the middle and a small display between them. g: shades of a gland, m: its lines, k: holder, txt: what the display shows
  const ufGlands = (w, h, g, m, k, txt = '') => `<defs><linearGradient id="ib-ufgl" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, g[0]], [.12, g[1]], [.4, g[2]], [.72, g[1]], [1, g[0]]])}</linearGradient></defs>${[-51, 51].map((x) => `<g transform="translate(${w / 2 + x} ${h - 2})"><path d="M-15 5H15V10.6H-15Z" fill="url(#ib-ufgl)"/><path d="M-12.4 10.6H12.4V21.8H-12.4Z" fill="url(#ib-ufgl)"/><path d="M-12.4 12.6H12.4M-12.4 14.8H12.4M-12.4 17H12.4M-12.4 19.2H12.4" stroke="${m}" stroke-width=".9"/><path d="M-15 21.8H15Q15.9 21.8 15.9 23V40.5L14 42.4C14 45 12.4 46.5 10 46.5H-10C-12.4 46.5 -14 45 -14 42.4L-15.9 40.5V23Q-15.9 21.8 -15 21.8Z" fill="url(#ib-ufgl)" stroke="${m}" stroke-width=".6"/><path d="M-8.6 23V40.5M8.6 23V40.5M-14 42.2H14" stroke="${m}" stroke-width=".8"/><path d="M-16 3.4H16V5.6H-16Z" fill="#1d1f24"/></g>`).join('')}
    <path d="M${w / 2 - 34} ${h - 1}C${w / 2 - 28} ${h + .5} ${w / 2 - 27.6} ${h + 3} ${w / 2 - 27.2} ${h + 9}Q${w / 2 - 26.8} ${h + 15} ${w / 2 - 22} ${h + 15}H${w / 2 + 22}Q${w / 2 + 26.8} ${h + 15} ${w / 2 + 27.2} ${h + 9}C${w / 2 + 27.6} ${h + 3} ${w / 2 + 28} ${h + .5} ${w / 2 + 34} ${h - 1}Z" fill="${k}" stroke="${m}" stroke-width=".6"/><rect x="${w / 2 - 21.5}" y="${h + 1}" width="43" height="11.6" rx="5" fill="#17181b"/>${txt}`;
  // 48.5 × 159.5 mm tube, straight from the side: of the ring of light on its top, the edge is what one sees. side: shades from the left to the right
  const ufTube = (label, side) => ({ label, ...ufBox(48.5, 160, 136), led: '<path class="ledglow bt" style="filter:blur(1.6px)" d="M3 2.6Q24.25 -.6 45.5 2.6Q24.25 4.6 3 2.6Z"/><path class="led bt breath" style="filter:none" d="M3 2.3Q24.25 -1 45.5 2.3Q24.25 1.8 3 2.3Z"/>',
    svg: `<defs><linearGradient id="ib-uftube" x1="0" y1="0" x2="1" y2="0">${side.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><linearGradient id="ib-uftubb" x1="0" y1="0" x2="0" y2="1"><stop offset=".95" stop-color="#6d7376" stop-opacity="0"/><stop offset="1" stop-color="#6d7376" stop-opacity=".24"/></linearGradient></defs>
      ${['ib-uftube', 'ib-uftubb'].map((c) => `<path d="M0 6.4C0 3.8 1.4 3 3.4 2Q24.25 -.8 45.1 2C47.1 3 48.5 3.8 48.5 6.4V153.5C48.5 156.8 46 158 43.5 158.4Q24.25 160.6 5 158.4C2.5 158 0 156.8 0 153.5Z" fill="url(#${c})"${c === 'ib-uftube' ? ' stroke="#aeb4b7" stroke-width=".4"' : ''}/>`).join('')}
      <path d="M1.2 5Q24.25 2.2 47.3 5L45.1 2Q24.25 -.8 3.4 2Z" fill="#fff" opacity=".65"/><path d="M.4 154.8Q24.25 157.6 48.1 154.8" fill="none" stroke="#8d9396" stroke-width=".35" opacity=".4"/><path d="M3 2.3Q24.25 -1 45.5 2.3Q24.25 1.8 3 2.3Z" fill="#bcc3c8"/>` });
  const TUBE = [[0, '#c3c7c6'], [.07, '#d9dcdb'], [.24, '#eceeee'], [.44, '#fbfcfd'], [.62, '#f3f4f5'], [.84, '#dbdddc'], [.94, '#c8cbca'], [1, '#b9bdbc']];
  const UNIFI_AP = {
    // ceiling. Those on one line are the same case
    ...Object.fromEntries([
      [206, 38.3, 43, 'satin', ['unifi_u7_pro_max', 'U7 Pro Max'], ['unifi_u7_pro', 'U7 Pro']],
      [215, 36.3, 38.9, 'flat', ['unifi_u7_pro_xgs', 'U7 Pro XGS']], [215, 36.3, 38.9, 'black', ['unifi_u7_pro_xgs_black', 'U7 Pro XGS (black)']],
      [206, 36.2, 38.8, 'flat', ['unifi_u7_pro_xg', 'U7 Pro XG']], [206, 36.2, 38.8, 'black', ['unifi_u7_pro_xg_black', 'U7 Pro XG (black)']],
      [175.7, 30.7, 34, 'white', ['unifi_u7_lr', 'U7 Long-Range']], [175.7, 34.1, 37.5, 'satin', ['unifi_ac_lr', 'AC Long-Range']],
      [171.5, 32.1, 35.8, 'white', ['unifi_u7_lite', 'U7 Lite']],
      [220, 42, 46.3, 'satin', ['unifi_u6_enterprise', 'U6 Enterprise'], ['unifi_u6_lr', 'U6 Long-Range'], ['unifi_ac_hd', 'AC HD']],
      [197, 36.5, 41.1, 'satin', ['unifi_u6_pro', 'U6 Pro'], ['unifi_ac_pro', 'AC Pro']],
      [160, 30.2, 35.1, 'satin', ['unifi_u6_plus', 'U6+'], ['unifi_u6_lite', 'U6 Lite'], ['unifi_ac_lite', 'AC Lite'], ['unifi_nanohd', 'nanoHD']],
      [228, 47.9, 52.3, 'white', ['unifi_xg', 'AP XG']],
    ].flatMap(([d, ri, ro, tone, ...keys]) => keys.map(([k, label]) => [k, ufDome('UniFi ' + label, d, ri, ro, tone)]))),
    // E7: square case, or the wide Audience and BaseStation cases on their bracket
    ...Object.fromEntries([['unifi_e7', 'UniFi E7'], ['unifi_e7_campus', 'UniFi E7 Campus']].map(([k, label]) => [k, ufRing(label, 250, 250, ufIn(250, 250, 56.5), 1.89, ['#f3f5f5', '#edefef', '#e6e9e9'], [5, 4, 1.4, .3])])),
    unifi_e7_audience: ufRing('UniFi E7 Audience', 474.1, 221, ufIn(474.1, 221, 41, .8), 2.69, ['#f4f3f4', '#efedef', '#ebe9eb'], [7, 6, 2, .24], { H: 265.5, foot: ufGlands(474.1, 221, ['#a3a3ab', '#d3d2d8', '#eeedf1'], '#96969e', '#b3b2b8', '<path d="M218.5 226H233M248 226H255.6M218.5 231H255.6" transform="translate(0 -1)" stroke="#c9ccd2" stroke-width="1.3" opacity=".8"/>') }),
    unifi_basestation_xg: ufRing('UniFi WiFi BaseStation XG', 471.1, 222.4, ufIn(471.1, 222.4, 40, 1.6), 2.68, ['#f8f8f8', '#f0f0f0', '#e7e7e8'], [7, 6, 2, .24], { H: 267.5, foot: ufGlands(471.1, 222.4, ['#cfd1d5', '#f0f0f2', '#ffffff'], '#c6c8cc', '#dedee0') }),
    unifi_basestation_xg_black: ufRing('UniFi WiFi BaseStation XG (black)', 471.1, 222.4, ufIn(471.1, 222.4, 40, 1.6), 2.68, ['#3f3e40', '#363537', '#2f2e30'], [7, 6, 2, .4], { H: 267.5, rim: '#59595d', dark: '#0f0f10', foot: ufGlands(471.1, 222.4, ['#161618', '#303034', '#4b4b50'], '#0f0f11', '#2b2b2f') }),
    // wall
    unifi_u7_pro_xg_wall: ufSoft('UniFi U7 Pro XG Wall', 108, 155, ufEase(108, 155, 21), [27.7, 5.6, 2.2], ['#f8f9fa', '#f4f5f7', '#eef0f2'], [2.4, 1.6, .5, .26], 129),
    unifi_u7_pro_wall: ufWall('UniFi U7 Pro Wall', 103, 150, 1.3, 12, [3.8, 1.8], [20.8, 12, 2.2], ['#e0e1e4', '#e9eaed', '#eff0f2'], 127),
    unifi_u7_iw: ufSoft('UniFi U7 In-Wall', 98.7, 137, ufEase(98.7, 137, 18.5), [20.4, 2.4, 2.4], ['#f5f6f6', '#f1f3f3', '#ebeeee'], [2.4, 1.6, .5, .3], 122),
    unifi_u6_enterprise_iw: ufWall('UniFi U6 Enterprise In-Wall', 156.7, 159.7, 1.35, 11.5, [4.6, .7], [20.8, 11.5, 1.9], ['#e8e9ed', '#f0f1f4', '#f5f6f8'], 132),
    unifi_u6_iw: ufWall('UniFi U6 In-Wall', 96, 139.7, 1.25, 11, [4.2, 1.2], [20.9, 11.7, 1.9], ['#e1e2e4', '#e9eaec', '#eeeff1'], 124),
    // the same case and front, see their pages in the shop
    ...Object.fromEntries([['unifi_iw_hd', 'UniFi In-Wall HD'], ['unifi_ac_iw', 'UniFi AC In-Wall']].map(([k, label]) => [k, ufWall(label, 86.7, 139.7, 1.15, 12, [4.2, .6], [20.8, 11.1, 1.8], ['#e2e3e6', '#eaebee', '#eff0f3'], 124)])),
    // plugged into a wall outlet: the same case three times
    ...Object.fromEntries([['unifi_u7_mesh_wall', 'UniFi U7 Mesh Wall'], ['unifi_u6_extender', 'UniFi U6 Extender'], ['unifi_beaconhd', 'UniFi BeaconHD']].map(([k, label]) => [k, ufRing(label, 112.2, 169.7, ufIn(112.2, 169.7, 27, 1), 1.29, ['#f7f8f9', '#f1f2f3', '#e4e6e7'], [13, 7, 3.5, .34])])),
    // outdoor and mesh
    unifi_u7_pro_outdoor: { ...UOUT, label: 'UniFi U7 Pro Outdoor' }, unifi_u7_outdoor: UOUT,
    unifi_swiss_army_knife: ufSoft('UniFi Swiss Army Knife', 84, 137, ufEase(84, 137, 20.5), [115.3, 2.6, 2.6], ['#f1f3f3', '#eef0f0', '#eaecec'], [6, 3.6, 2, .32], 122,
      '<path d="M13 14C17 9.6 23 8.6 30 8.6H54C61 8.6 67 9.6 71 14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9" filter="url(#ib-ufwb)"/>'),
    unifi_u7_mesh: ufTube('UniFi U7 Mesh', [[0, '#c9cbcd'], [.06, '#dddfe1'], [.18, '#eceef0'], [.5, '#f3f4f6'], [.74, '#ebecee'], [.92, '#d3d5d7'], [1, '#bfc1c4']]), unifi_u6_mesh: ufTube('UniFi U6 Mesh', TUBE), unifi_flexhd: ufTube('UniFi FlexHD', TUBE),
    unifi_u6_mesh_pro: ufSlab('UniFi U6 Mesh Pro', ['#d6dad9', '#e8ebea', '#c5c9c8'], .9, 252), unifi_ac_mesh_pro: ufSlab('UniFi AC Mesh Pro', ['#eef0f2', '#e9ebee', '#c7c9cc'], .5, 251),
    // AC Mesh: a stick with two antennas. Its data sheet lists no light: the card lights the joint above its foot
    // 46 mm wide, with its two antennas spread as the maker shows it. Its light is a strip on the right side: the card lights the edge there
    unifi_ac_mesh: { label: 'UniFi AC Mesh', ...ufBox(218, 334, 136), stand: 30, chip: [162, 134, 138, 134], led: '<path class="ledglow bt" style="filter:blur(1.6px);fill-opacity:.5" d="M132 141V185H124Q121 163 124 141Z"/><path class="led bt breath" style="filter:none" d="M132 141V185H129.6Q128.4 185 128.4 183V143Q128.4 141 129.6 141Z"/>',
      svg: `<defs><linearGradient id="ib-ufrod" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, '#e2e3e5'], [.22, '#f4f4f5'], [.5, '#ebebed'], [.8, '#dedfe1'], [1, '#cfd1d4']])}</linearGradient><linearGradient id="ib-ufbdy" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, '#e4e5e7'], [.1, '#f3f3f4'], [.45, '#f1f1f2'], [.85, '#e9e9eb'], [1, '#d6d8da']])}</linearGradient><linearGradient id="ib-ufarc" x1="0" y1="0" x2="0" y2="1">${ufStops([[0, '#fafafb'], [.4, '#fafafb', .8], [1, '#fafafb', 0]])}</linearGradient><linearGradient id="ib-ufbot" gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="334">${ufStops([[0, '#8b8f94', 0], [.45, '#8b8f94', .04], [1, '#7d8186', .4]])}</linearGradient></defs>
        ${['', ' transform="translate(218 0) scale(-1 1)"'].map((t) => `<g${t}><g transform="translate(92.7 92.5) rotate(-45)" stroke="#a3a7ad" stroke-width=".8"><path d="M-4.8 -119.4a4.8 4.8 0 0 1 9.6 0V-30H-4.8Z" fill="url(#ib-ufrod)"/><path d="M-5.8 -34Q-5.8 -36 -4 -36H4Q5.8 -36 5.8 -34V-12H-5.8Z" fill="url(#ib-ufrod)"/><path d="M-3 -36V-19a3 3 0 0 0 6 0V-36" fill="#f6f6f7" stroke="#cfd1d5"/><path d="M-6.2 -12H6.2V1.5L3.4 5.6H-3.4L-6.2 1.5Z" fill="url(#ib-ufrod)"/><circle r="1.5" fill="#dcdde0"/></g><path d="M88.4 96H97.2V101H88.4Z" fill="#d3d5d8"/><path d="M86 100.1H99.7V124H86Z" fill="url(#ib-ufrod)" stroke="#b6b9be" stroke-width=".7"/><path d="M85.7 115.5H100V124.5H85.7Z" fill="#dcdde0"/><path d="M87.4 115.5V124.5M89.4 115.5V124.5M91.4 115.5V124.5M93.4 115.5V124.5M95.4 115.5V124.5M97.4 115.5V124.5" stroke="#b9bcc1" stroke-width=".8"/></g>`).join('')}
        <path d="M86 125H99.7C99.7 129 100.8 130.2 103 130.1Q109 128.4 115 130.1C117.2 130.2 118.3 129 118.3 125H132V311C132 325 121.5 333.7 109 333.7S86 325 86 311Z" fill="url(#ib-ufbdy)"/><path d="M90.4 154C93.5 143 98 132 103 130.6Q109 128.9 115 130.6C120 132 124.5 143 127.6 154" fill="url(#ib-ufarc)"/><path d="M90.4 154C93.5 143 98 132 103 130.6M127.6 154C124.5 143 120 132 115 130.6" fill="none" stroke="#c3c6ca" stroke-width=".8"/><path d="M86 290H132V311C132 325 121.5 333.7 109 333.7S86 325 86 311Z" fill="url(#ib-ufbot)"/>
        <path d="M86 125V311C86 325 96.5 333.7 109 333.7S132 325 132 311V125M99.7 125C99.7 129 100.8 130.2 103 130.1Q109 128.4 115 130.1C117.2 130.2 118.3 129 118.3 125" fill="none" stroke="#b6b9be" stroke-width=".7"/><path d="M86 297H132" stroke="#a9acb1" stroke-width=".9"/><path d="M100.5 297.4Q101 300 103.5 300H114.5Q117 300 117.5 297.4" fill="#e4e5e7" stroke="#bcbfc4" stroke-width=".7"/><path d="M129.6 141Q128.4 141 128.4 143V183Q128.4 185 129.6 185H132V141Z" fill="#cdd0d4"/>` },
    // the 170 × 103 mm case in its frame, with the reflectors open as the maker shows it
    unifi_u7_industrial: { label: 'UniFi U7 Industrial', ...ufBox(232, 178.2), led: '<rect class="ledglow bt" style="filter:blur(1px);fill-opacity:.55" x="110.4" y="162.2" width="11.2" height="5.6" rx="2.8"/><rect class="led bt breath" style="filter:none" x="112.4" y="163.7" width="7.2" height="2.6" rx="1.3"/>',
      svg: `<defs>${[['ib-ufrug', [[0, '#525454'], [.5, '#454646'], [1, '#383939']]], ['ib-ufwing', [[0, '#464848'], [.5, '#353636'], [1, '#222323']]], ['ib-ufpan', [[0, '#474848'], [1, '#393a3a']]], ['ib-ufedge', [[0, '#7c7f7f'], [.5, '#626565'], [1, '#4b4d4d']]]].map(([id, l]) => `<linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1">${ufStops(l)}</linearGradient>`).join('')}<linearGradient id="ib-ufrsh" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, '#000', 0], [.45, '#000', 0], [1, '#000', .34]])}</linearGradient><pattern id="ib-ufrib" width="4" height="2.5" patternUnits="userSpaceOnUse" patternTransform="skewY(28)"><path d="M0 0H4V2.5H0Z" fill="#565858"/><path d="M0 .5H4" stroke="#222323" stroke-width=".9"/></pattern></defs>
        ${['', ' transform="translate(232 0) scale(-1 1)"'].map((t) => `<g${t}><path d="M53.4 27.4H61Q62.8 27.4 62.8 29V54.7H53.4Z" fill="#3b3d3d" stroke="#1b1c1c" stroke-width=".5"/><path d="M53.4 54.7H66.2V80.8L53.4 76.6Z" fill="#434545" stroke="#1b1c1c" stroke-width=".5"/>
          <path d="M.2 21.2Q.2 17 2.7 14.6Q4 13.2 5.6 12.4L22.6 1.2Q25 .1 27.6 .2L39.5 1.3Q41.2 1.6 42.2 3.2L53.7 23.4V76.8Q53.7 78.8 51.8 80.6L30.9 101Q29.1 103 28.7 106L25.8 143.6Q25.4 146.6 21.8 149Q19.6 150.2 17.4 149.3L5.4 142Q1.6 139.4 .7 131.6Q.2 128 .2 124Z" fill="url(#ib-ufwing)" stroke="#191a1a" stroke-width=".6"/><path d="M.6 21.2Q.6 17 3 14.9L6 12.7L22.6 1.6L25.6 4.2L8.2 15.8Q4.2 18.6 4.2 23V126Q4.2 134 7.4 137.6L5.6 141.7Q1.8 139 1 131.6Q.6 128 .6 124Z" fill="url(#ib-ufedge)" opacity=".8"/></g>`).join('')}
        <path d="M62.6 21.2Q62.7 18.4 64.2 16.6L74 4.2Q75.6 1.9 78.4 1.9H153.6Q156.4 1.9 158 4.2L167.8 16.6Q169.3 18.4 169.4 21.2V157Q169.3 160 167.8 162L158.4 175Q156.6 178 153.6 178H78.4Q75.4 178 73.6 175L64.2 162Q62.7 160 62.6 157Z" fill="#404242" stroke="#161717" stroke-width=".7"/>
        <path d="M65.6 20.2L75.6 7.2Q77 5.3 79.4 5.3H105.9L109.5 9.4H122.5L126.1 5.3H152.6Q155 5.3 156.4 7.2L166.4 20.2V158L156.8 172.6Q155.4 174.8 152.6 174.8H124.6L121.8 172H110.2L107.4 174.8H79.4Q76.6 174.8 75.2 172.6L65.6 158Z" fill="url(#ib-ufrug)" stroke="#0c0d0d" stroke-width="1.3"/>
        ${['', ' transform="translate(232 0) scale(-1 1)"'].map((t) => `<g${t}><path d="M66.3 20.4L75.4 8.6L78.6 10.8L71.3 20.6V40.2L66.3 37.4Z" fill="url(#ib-ufedge)" opacity=".75"/><path d="M66.3 37.6L77.6 44.1Q80 45.6 80 48.6V130Q80 132.8 77.6 134.4L66.3 141.4Z" fill="url(#ib-ufrib)" stroke="#141515" stroke-width=".9"/><path d="M71.3 20.6L85 29.9L90.8 24.4L82 6H79.4Z" fill="#fff" opacity=".035"/><path d="M99.7 6H104.6L111.4 24.4Q111.8 26 113.4 26.4H107.4Q105.8 25.6 105.4 24.2Z" fill="#1f2020"/>
          <path d="M77.8 9.7L71.3 18.3L79 21A3.1 3.1 0 0 0 82.6 18.2Z" fill="#2c2d2d" stroke="#1a1b1b" stroke-width=".4"/><circle cx="79.6" cy="17.9" r="2.9" fill="#262727" stroke="#111" stroke-width=".5"/><circle cx="79.6" cy="17.9" r="1.1" fill="#0d0e0e"/><path d="M77.6 170.2L71.6 161L79 159.2A3.1 3.1 0 0 1 82.6 162Z" fill="#2c2d2d" stroke="#1a1b1b" stroke-width=".4"/><circle cx="79.6" cy="162.2" r="2.9" fill="#262727" stroke="#111" stroke-width=".5"/><circle cx="79.6" cy="162.2" r="1.1" fill="#0d0e0e"/></g>`).join('')}
        <path d="M85 32Q85 30.4 86.2 29.2L89.8 25.6Q91 24.4 92.8 24.4H139.2Q141 24.4 142.2 25.6L145.8 29.2Q147 30.4 147 32V149Q147 150.6 145.8 151.8L142.2 155.4Q141 156.6 139.2 156.6H92.8Q91 156.6 89.8 155.4L86.2 151.8Q85 150.6 85 149Z" fill="url(#ib-ufpan)"/><path d="M85 149V32Q85 30.4 86.2 29.2L89.8 25.6Q91 24.4 92.8 24.4H139.2" fill="none" stroke="#6a6c6c" stroke-width=".6" opacity=".35"/><path d="M139.2 24.4Q141 24.4 142.2 25.6L145.8 29.2Q147 30.4 147 32V149Q147 150.6 145.8 151.8L142.2 155.4Q141 156.6 139.2 156.6H92.8Q91 156.6 89.8 155.4L86.2 151.8Q85 150.6 85 149" fill="none" stroke="#1b1c1c" stroke-width=".9" opacity=".55"/>
        <path d="M65.6 20.2L75.6 7.2Q77 5.3 79.4 5.3H152.6Q155 5.3 156.4 7.2L166.4 20.2V158L156.8 172.6Q155.4 174.8 152.6 174.8H79.4Q76.6 174.8 75.2 172.6L65.6 158Z" fill="url(#ib-ufrsh)"/><path d="M103.6 174.2L108.6 157Q109.8 152.6 113 152.6H119Q122.2 152.6 123.4 157L128.4 174.2H124.6L121.8 171.4H110.2L107.4 174.2Z" fill="#1c1d1d"/><path d="M108.6 171.4L112 158.6Q112.6 156.6 114.4 156.6H117.6Q119.4 156.6 120 158.6L123.4 171.4Z" fill="#303131"/><rect x="112.4" y="163.7" width="7.2" height="2.6" rx="1.3" fill="#0b0c0c"/>
        ${['', ' transform="translate(232 0) scale(-1 1)"'].map((t) => `<g${t}><path d="M62.9 76L66.2 76.4L72.2 81.4Q73.9 83 73.9 85.4V94.6H67.4L62.9 86Z" fill="#454747" stroke="#191a1a" stroke-width=".5"/><path d="M67.2 94.6H73.9V147.6L67.2 149.6Z" fill="#333535" stroke="#141515" stroke-width=".5"/><path d="M67.2 119.8H73.9" stroke="#111212" stroke-width=".6"/><path d="M50.9 91Q50.9 88.6 52.4 87L55.4 84.4Q57 83.1 59 83H61Q62.6 83.1 63.4 84.4L67.2 91.4V169.4Q67.2 172 65.8 173.4Q64.4 174.8 62 174.4Q60 174 58.6 173L53.2 168.6Q50.9 166.6 50.9 162.6Z" fill="url(#ib-ufwing)" stroke="#151616" stroke-width=".6"/><path d="M51.3 91Q51.3 88.8 52.8 87.2L55.6 84.8L57.4 87Q54.4 89 54.4 92V162.6Q54.4 165.6 55.6 167.2L53.6 168.4Q51.3 166.4 51.3 162.6Z" fill="url(#ib-ufedge)" opacity=".7"/></g>`).join('')}` },
  };
  /* UniFi gateways and Dream machines. Screens (iblcd): [data-lcd] texts are the devices (cl), download (dn) and upload (up); without data-lcd,
     the most useful of them with its icon. wired: no Wi-Fi of their own. dark: a dark case, veiled when off the network. */
  /* The round Dream models, 110 × 184.1 mm, straight from the front: one case for the three, the Dream Machine without a screen. The light shines in the groove under the lid */
  const ufDream = (label, scr) => { const body = 'M2.2 27.4C1.2 32 .1 38 .1 46V148C.1 160 3 174 17.8 183.5H92.2C107 174 109.9 160 109.9 148V46C109.9 38 108.8 32 107.8 27.4Q55 27 2.2 27.4Z', lid = 'M3.2 24.4C4.4 10 25 .1 55 .1S105.6 10 106.8 24.4Q55 23.4 3.2 24.4Z';
    return { label, ...ufBox(110, 185.4), led: `<path class="ledglow bt" style="filter:blur(.9px);fill-opacity:.6" d="M3.4 23.6H106.6L105 28.9H5Z"/><path class="led bt breath" style="filter:none" d="M3.6 24.5Q55 23.6 106.4 24.5L103.7 27.2Q55 26.8 6.3 27.2Z"/>${scr ? `<g clip-path="url(#ib-ufscc)"><g class="lcd"><path d="M49 101c1.6 -1.1 2.6 -.8 3.8 .3s2.6 -1.2 4 -.6 2.4 .9 4.2 -.2V107H49Z" fill="#2f86ee" opacity=".85"/></g>${ufLcd('translate(55 89) scale(.36) translate(-110 -173)').replace('id="iblcd"', `id="iblcd" data-cl="${DEV_CL}"`).replace('class="lcdi"', 'class="lcdi" transform="translate(22 32) scale(.8)"')}</g><g class="lcdx"><rect x="54.1" y="89.6" width="1.8" height="7.4" rx=".9"/><circle cx="55" cy="99.6" r="1.15"/></g>` : ''}`,
      svg: `<defs><linearGradient id="ib-ufbody" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="110" y2="0">${ufStops([[0, '#e6e8e8'], [.06, '#edefef'], [.13, '#f0f1f2'], [.3, '#f5f6f7'], [.46, '#f7f8f8'], [.63, '#f4f5f6'], [.8, '#ebeded'], [.91, '#e2e4e4'], [1, '#dbdddd']])}</linearGradient><linearGradient id="ib-uflow" gradientUnits="userSpaceOnUse" x1="0" y1="148" x2="0" y2="184">${ufStops([[0, '#6d7172', 0], [.4, '#6d7172', .06], [.75, '#6d7172', .15], [1, '#6d7172', .3]])}</linearGradient><linearGradient id="ib-ufgrv" x1="0" y1="0" x2="0" y2="1">${ufStops([[0, '#a9aeb2'], [1, '#d3d6d8']])}</linearGradient>${scr ? `<linearGradient id="ib-ufscr" x1="0" y1="0" x2=".5" y2="1">${ufStops([[0, '#14142c'], [1, '#03033c']])}</linearGradient><clipPath id="ib-ufscc"><path d="${ufPath(50.1, 84.5, 9.8, 20.8, 4.9)}"/></clipPath>` : ''}</defs>
        <path d="M22 183H88V184.6Q88 185.3 87 185.3H23Q22 185.3 22 184.6Z" fill="#8f9394"/><path d="M3.2 24.2H106.8L103.7 27.6H6.3Z" fill="url(#ib-ufgrv)"/>
        <path d="${body}" fill="url(#ib-ufbody)"/><path d="${body}" fill="url(#ib-uflow)"/><path d="${lid}" fill="url(#ib-ufbody)"/>
        <path d="${body}${lid}" fill="none" stroke="#c6cacc" stroke-width=".6"/>${scr ? `<path d="${ufPath(49.8, 84.2, 10.4, 21.4, 5.2)}" fill="#0a0b12"/><path d="${ufPath(50.1, 84.5, 9.8, 20.8, 4.9)}" fill="url(#ib-ufscr)"/><path clip-path="url(#ib-ufscc)" d="M49 84H60V88L49 101Z" fill="#fff" opacity=".1"/>` : ''}` }; };
  // the 4.7" touchscreen of the Dream Router 5G Max and the Dream Wall, 25.6 × 116.8 mm, its top left corner at (x, y): [drawing, state texts]. d: its outline
  const ufTouch = (x, y, d) => [`<g transform="translate(${x} ${y})"><defs><linearGradient id="ib-ufscr" x1="0" y1="0" x2="1" y2=".3">${ufStops([[0, '#07073a'], [1, '#03031f']])}</linearGradient><clipPath id="ib-ufscc"><path d="${d}"/></clipPath></defs><path d="${d}" fill="url(#ib-ufscr)" stroke="#16171d" stroke-width=".9"/><path clip-path="url(#ib-ufscc)" d="M0 0H24.6L1.6 117H0Z" fill="#fff" opacity=".12"/></g>`,
    `<g transform="translate(${x} ${y})"><g clip-path="url(#ib-ufscc)"><g class="lcd" id="iblcd" text-rendering="geometricPrecision" data-tall="1" data-cl="${DEV_CL}"><path class="lcdi" transform="translate(12.8 17.4) scale(.46) translate(-110 -173)"/><text class="lcdv" data-lcd="cl" x="12.8" y="34.4" font-size="10.4" text-anchor="middle"></text>${[['dn', 47.4, '#4db2ff', 'v3.6h1.6l-2.4 3 -2.4 -3h1.6v-3.6z'], ['up', 56.6, '#ff9f1a', 'v-3.6h1.6l-2.4 -3 -2.4 3h1.6v3.6z']].map(([k, v, c, p]) => `<path d="M4 ${v + (k === 'dn' ? -3.3 : 3.3)}${p}" fill="${c}"/><text class="lcdv" data-lcd="${k}" x="23.6" y="${v + 2.9}" font-size="8" text-anchor="end"></text>`).join('')}<text class="lcdv" data-lcd="un" x="23.6" y="66" font-size="5" text-anchor="end" opacity=".75"></text>
        <circle cx="12.8" cy="5" r="1.9" fill="#e6e8f4"/><path d="M0 9.6H25.6M0 39.4H25.6M0 107.4H25.6" stroke="#3443b8" stroke-width=".5"/><path d="M0 70C7 70 10 84 15 90C19 94 22 92.6 25.6 93.4V107.4H0Z" fill="#4456d8" opacity=".75"/><path d="M0 98C8 101 14 82 25.6 82V107.4H0Z" fill="#3f8fc4" opacity=".45"/><circle cx="12.8" cy="112" r="1.5" fill="none" stroke="#dfe3f8" stroke-width=".7"/><circle cx="12.8" cy="112" r="2.2" fill="none" stroke="#dfe3f8" stroke-width=".6" stroke-dasharray=".85 .88"/></g></g><g class="lcdx"><rect x="11" y="42" width="3.6" height="19" rx="1.8"/><circle cx="12.8" cy="68" r="2.4"/></g></g>`];
  const ufLcd = (t, x = 110, y = 195, a = 'middle') => `<g class="lcd" id="iblcd" transform="${t}"><path class="lcdi"/><text class="lcdv" x="${x}" data-y="${y}" text-anchor="${a}"></text></g>`;
  const DEV_CL = 'M101 165H118V171H116V167H103V178H109V180H99V178H101ZM111 172H120V183H111ZM113 174V181H118V174Z';
  // 0.96" screen of the desk models, 21.6 × 10.3 mm around (x, y), in millimetres: [drawing, state light and texts]
  const ufScreen = (x, y, back) => { const cap = (g) => ufPath(x - 10.8 - g, y - 5.15 - g, 21.6 + 2 * g, 10.3 + 2 * g, 5.15 + g);
    return [`<defs><linearGradient id="ib-ufscr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${back[0]}"/><stop offset="1" stop-color="${back[1]}"/></linearGradient><clipPath id="ib-ufscc"><path d="${cap(-.3)}"/></clipPath></defs><path d="${cap(.25)}" fill="#fff" opacity=".35"/><path d="${cap(0)}" fill="#05060c"/><path d="${cap(-.3)}" fill="url(#ib-ufscr)"/>
        <path clip-path="url(#ib-ufscc)" d="M${x - 11} ${y - 6}H${x + 7.5}L${x - 11} ${y + 4.6}Z" fill="#fff" opacity=".13"/>`,
    `<path class="ledglow bt" style="filter:blur(1px)" fill-rule="evenodd" d="${cap(1.3)}${cap(-.2)}"/><path class="led bt breath" style="filter:none" fill-rule="evenodd" d="${cap(.35)}${cap(-.25)}"/><g class="lcd" clip-path="url(#ib-ufscc)"><path d="M${x - 11} ${y + 3.1}c2 -.9 3.4 -.5 4.8 .5s3.6 -1.7 6 -1.3 3 1.6 5 .6 3.6 -1.3 6.2 .2V${y + 6}H${x - 11}Z" fill="#2563e8" opacity=".75"/></g>
        ${ufLcd(`translate(${x - 4.4} ${y - .7}) scale(.33) translate(-110 -173)`, 124, 173, 'start').replace('id="iblcd"', `id="iblcd" data-wide data-cl="${DEV_CL}"`)}`]; };
  const ufSign = (x, y, w, h, c, bold, thin = '') => `<text x="${x}" y="${y + h * .36}" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-weight="700" font-size="${h}" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${c}">${bold}${thin && `<tspan font-weight="300"> ${thin}</tspan>`}</text>`;
  // desk gateways, straight from the front, in millimetres: w wide, the case h and with its foot f high; z = middle of the screen, or of the small light; wide = their width in the scene
  const ufDesk = (label, w, wide, { h = 23.8, f = 30, z = 11.9, name, ny = 20.6, wired } = {}) => {
    const k = wide / w, top = 169 - f * k, [scr, on] = name ? ufScreen(w / 2, z, ['#15151f', '#03033a']) : [`<circle cx="${w / 2}" cy="${z}" r=".9" fill="#b9bfc5"/>`, `<circle class="ledglow bt" style="filter:blur(1px)" cx="${w / 2}" cy="${z}" r="2.6"/><circle class="led bt breath" style="filter:none" cx="${w / 2}" cy="${z}" r=".9"/>`];
    return { label, pw: w, ph: f, box: [150 - wide / 2, top, wide, f * k], wave: [150, top - 4], chip: [150 + wide / 2 - 9, top, 150 - wide / 2 + 9, top], desk: true, img: null, uf: true, wired, led: on,
      svg: `${window.applianceFront('ib-ufd', { size: [w, h, f], r: 13, inset: 10.4, dip: .35, col: ['#f3f4f5', ['#bfc3c2', '#e4e6e6'], ['#acb0af', '#dadddc']], foot: ['#959796', '#8a8c8b'], rim: ['#fff', .9], shade: [.2, .03] })}
        ${scr}${name ? ufSign(w / 2, ny, name[0], 2.9, name[1], name[2], name[3]) : ''}` };
  };
  /* Fronts of UniFi switches and gateways, seen straight from the front and drawn in millimetres. build.js pastes this file into poe-switch.js and internet-box.js.
   * UFR.front(D, C) → svg. D: the model, its options are listed above DESK in poe-switch.js. C: what the card gives: id (prefix of the ids), ports [{ n, key, kind: 'poe' or 'lan', sfp }],
   * name(port), title, eth (sockets lit from inside), ups and bat (back of the Mission Critical), sn (names of the SFP ports), uplink; sky and top: a scene above the case and its height.
   * Gateways only, in D: wan: ports marked with a globe · net: the screen with the blue ring, its number is that of the element <id>up · disc: a white disc in the middle of the other screen, while it has no number · gloss: a reflection on the screen · sy: upper edge of the air slots · edge: colour of the lower edge · blind: colour of the light window that has no light · eth: the ports of an EdgeRouter are counted from 0 and carry no globe · sysc: colour of the status light while all is well · pale: stacked cages with light metal inside
   * Original drawings, no logo. */
  const UFR = (() => {
    const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const pill = (x, y, w, h, t, at = x + w / 2, c = '#a7abae') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="${c}"/>${mark(at, y + h * .8, h * .84, t, '#fff')}`, mark = (x, y, s, t, f = '#a9adb0', a = 'middle') => `<text x="${x}" y="${y}" font-family="system-ui,-apple-system,sans-serif" font-size="${s}" font-weight="600" text-anchor="${a}" fill="${f}">${t}</text>`;
    const poeIn = (x, y, w, h, at) => `${pill(x, y, w, h, 'PoE IN', at - 1)}<path d="M${at + h * 1.35 + 1} ${y + h * .15}l-${h * .3} ${h * .4}h${h * .22}l-${h * .1} ${h * .32} ${h * .36} -${h * .42}h-${h * .24}z" fill="#fff"/>`;
    const usb = (x, y) => `<rect x="${x}" y="${y}" width="9.2" height="3.3" rx="1.65" fill="#8e9396"/><rect x="${x + .35}" y="${y + .35}" width="8.5" height="2.6" rx="1.3" fill="#0c0d0e"/><rect x="${x + 1.6}" y="${y + 1.35}" width="6" height=".7" rx=".2" fill="#3b3f42"/>`, usbc = (x, y) => `${usb(x, y)}<circle cx="${x + 4.6}" cy="${y + 6.4}" r="1.5" fill="#a7abae"/><path d="M${x + 4.9} ${y + 5.4}l-1.2 1.2h.8l-.3 .9 1.2 -1.2h-.8z" fill="#fff"/>`;
    const jack = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#9ca1a5"/><circle cx="${x}" cy="${y}" r="${r - .35}" fill="#0b0c0d"/><path d="M${x - r * .55} ${y + r * .62}A${r * .8} ${r * .8} 0 0 0 ${x + r * .55} ${y + r * .62}L${x} ${y}Z" fill="#4b5054"/><circle cx="${x}" cy="${y}" r="${r * .27}" fill="#c4c9cd"/><circle cx="${x - .2}" cy="${y - .25}" r="${r * .1}" fill="#fff"/>`;
    // the key of the port lights printed beside the sockets: y of its two parts, colour names
    const key = (x, y, s, parts, k = '#a9adb0', gap = 0) => parts.map(([dy, side, t, rows]) => `<path d="M${x} ${y + dy + .9 * s}h${1.1 * s}v-${.5 * s}h${1.7 * s}v${.5 * s}h${1.1 * s}v${1.9 * s}h-${3.9 * s}z" fill="none" stroke="${k}" stroke-width=".25"/><rect x="${x + (side ? 2.3 * s : .2)}" y="${y + dy + .95 * s}" width="${1.4 * s}" height="${.7 * s}" fill="${k}"/>${mark(x + .7 * s, y + dy + (4.6 + gap / 2) * s, 1.35 * s, t, k, 'start')}${rows.map(([c, n], i) => `<rect x="${x}" y="${y + dy + (5.4 + gap + i * 1.95) * s}" width="${1.7 * s}" height="${1.1 * s}" rx=".25" fill="${c}"${c === 'none' ? ` stroke="${k}" stroke-width=".22"` : ''}/>${mark(x + 2.3 * s, y + dy + (6.45 + gap + i * 1.95) * s, 1.4 * s, n, k, 'start')}`).join('')}`).join('');
    // lettering under the screen, with the round bolt of the PoE models
    const name = (x, w, y, a, b, poe, c, d = '#eef0f1') => `<text x="${x}" y="${y}" font-family="system-ui,-apple-system,sans-serif" font-size="2.75" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${c}">${a ? `<tspan font-weight="700">${a}</tspan> ` : ''}${b}</text>${poe ? `<circle cx="${poe}" cy="${y - .95}" r="1.65" fill="${c}"/><path d="M${poe + .35} ${y - 2.2}l-1.25 1.45h.85l-.3 1.1 1.25 -1.45h-.85z" fill="${d}"/>` : ''}`;
    // sheet metal cases of the Pro Max and Pro XG range: sockets lit from inside, dark lettering
    const STEEL = { steel: true, r: .9, face: ['#c1c3c5', '#b3b5b7'], met: ['#a6a9ac', '#9b9ea1'], lcd: [5, 10.2, 23.1] }, GREY = ['#64686b', '#2a2d30', '#83888c'], dark = (x, y, w, t, c = '#888b8e') => pill(x, y, w, 1.8, t, undefined, c);
    const front = (D, C) => {
      const I = C.id;
      // one socket: its opening is 13.4 wide and 11 high, from (0, 0); lights: see DESK
      const rj = (o, l, pin) => {
        const lamp = (x, k, b = 3.8) => `<rect x="${x - .25}" y=".7" width="${b + .5}" height="2.3" rx=".35" fill="#2b2d2e"/><rect class="${k ? 'led ' + k : ''}" x="${x}" y=".9" width="${b}" height="1.9" rx=".3"${k ? '' : ` fill="${D.blind || (D.tone ? '#36383a' : '#74787b')}"`}/><rect x="${x + .3}" y="1.05" width="${+(b - .6).toFixed(1)}" height=".6" rx=".3" fill="#fff" opacity=".28"/>`;
        const eth = C.eth && l !== 1; // clear plastic, lit from inside while the link is up
        const lens = (x, k) => `<rect class="led ${k} lens" x="${x}" y=".3" width="3.4" height="2.2" rx=".35"/>`;
        return `${eth ? `<path d="M0 0H13.4V11H0Z" fill="#74787c" stroke="#55595d" stroke-width=".3"/><path d="M0 0H4V1.4H2.8V3.2H0ZM9.4 0H13.4V3.2H10.6V1.4H9.4Z" fill="#5c6064"/><path class="eth" d="M.9 10.8V4.4H2.6V3H3.7V1.7H4.8V.3H8.6V1.7H9.7V3H10.8V4.4H12.5V10.8Z"/><path class="eth" d="M0 5.4H1V7.4H0ZM12.4 5.4H13.4V7.4H12.4Z"/>${pin ? '<path d="M2.6 4.4H10.8V6H2.6ZM.9 9.7H12.5V10.8H.9ZM.9 4.4H1.9V10.8H.9ZM11.5 4.4H12.5V10.8H11.5Z" opacity=".13"/><path d="M2.6 4.4H10.8M3.7 3H9.7" stroke="#6c7175" stroke-width=".2" opacity=".55"/>' : ''}<path d="${rep(8, (i) => `M${(3.3 + i * .92).toFixed(2)} 10.6L${((pin ? 4.1 : 3.7) + i * .9).toFixed(2)} ${pin ? 5.6 : 7}`).join('')}" stroke="${pin || '#b98f6e'}" stroke-width="${pin ? .44 : .34}"/>` : `<path d="M0 2.9H2.5V1H4.1V0H9.3V1H10.9V2.9H13.4V11H0Z" fill="#111213" stroke="#2e3031" stroke-width=".35"/><path d="M4.5 .3H8.9V3.4H4.5Z" fill="#1c1d1f"/><path d="M2.8 3.2H10.6V7H2.8Z" fill="#1f2022"/><path d="M2.4 7H11V10.4H2.4Z" fill="#2a2b2d"/><path d="M0 5.6H1.7V7.6H0ZM11.7 5.6H13.4V7.6H11.7Z" fill="#3c3e40"/>
          <path d="${rep(8, (i) => `M${(3.2 + i * .92).toFixed(2)} 10.4L${(3.6 + i * .9).toFixed(2)} ${pin ? 4.4 : 7.6}`).join('')}" stroke="${pin || '#574539'}" stroke-width=".38"/><path d="M.2 10.9H13.2" stroke="#8b8f92" stroke-width=".25" opacity=".7"/>`}
          <g class="plug"><path d="M4.8 .5H8.6V3.6H4.8Z" fill="#dfe4e8" stroke="#9aa1a7" stroke-width=".2"/><rect x=".9" y="3.1" width="11.6" height="7.5" rx=".5" fill="url(#${I}-ufplug)" stroke="#8d949b" stroke-width=".25"/><path d="M6 .8V3.2M7.4 .8V3.2" stroke="#aab1b7" stroke-width=".2"/><rect x="2.4" y="3.8" width="8.6" height="6.2" rx="1.3" fill="#fbfcfc" stroke="#a7aeb4" stroke-width=".28"/><rect x="3.7" y="4.6" width="6" height="4.7" rx="1.9" fill="#e9ecee" stroke="#b9bfc4" stroke-width=".22"/><circle cx="6.7" cy="6.95" r="1.75" fill="#c9ced2" stroke="#8f969c" stroke-width=".28"/><path d="M5.7 6.2A1.3 1.3 0 0 1 7.3 5.9" fill="none" stroke="#fff" stroke-width=".35" stroke-linecap="round"/></g>
          ${eth ? `${o.kind === 'poe' ? lens(.15, 'pl') : ''}${lens(9.85, 'll')}` : l === 2 ? lamp(-.75, o.kind === 'poe' ? 'pl' : '') : l === 4 ? lamp(.1, o.kind === 'poe' ? 'pl' : '', 3) : l === 5 && o.kind === 'poe' ? `<g class="gh">${lamp(.1, 'pl', 3)}</g>` : l === 6 ? `<g transform="translate(-.8 -1.4)">${lamp(.1, 'pl', 3)}</g>` : ''}${eth || l === 7 ? '' : l === 3 ? '<rect class="led ll" x="10.5" y=".9" width="2.5" height="1.6" rx=".6"/>' : l === 6 ? `<g transform="translate(.8 -1.4)">${lamp(10.3, 'll', 3)}</g>` : l > 3 ? lamp(10.3, 'll', 3) : l ? lamp(10.35, 'll') : ''}<g class="shut"><circle cx="6.7" cy="6.4" r="4.1" fill="#59626d" stroke="#fff" stroke-width=".8"/><path d="M4.2 8.9L9.2 3.9" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></g>`;
      };
      const [w, h] = D.size, R = D.r, [ax, ay, bx, by] = D.cor || [R, R, R, R], lip = D.lip || h, [lx, ly, lw, lh] = D.led || [], ring = lx === 'ring' && D.led.slice(1), f = (v) => +v.toFixed(2);
      const case_ = D.shape || (R ? `M0 ${R}A${R} ${R} 0 0 1 ${R} 0H${w - R}A${R} ${R} 0 0 1 ${w} ${R}V${h - R}A${R} ${R} 0 0 1 ${w - R} ${h}H${R}A${R} ${R} 0 0 1 0 ${h - R}Z` : `M0 ${ay}A${ax} ${ay} 0 0 1 ${ax} 0H${w - ax}A${ax} ${ay} 0 0 1 ${w} ${ay}V${f(h - by)}C${f(w - bx * .1)} ${f(h - by * .66)} ${f(w - bx * .38)} ${h} ${w - bx} ${h}H${bx}C${f(bx * .38)} ${h} ${f(bx * .1)} ${f(h - by * .66)} 0 ${f(h - by)}Z`) + (D.ears || []).map(([x, y]) => `M${x + 3.35} ${y}a3.35 3.35 0 0 0 0 6.7h5a3.35 3.35 0 0 0 0 -6.7Z`).join('');
      const face = R ? case_ : `M0 ${ay}C${f(ax * .12)} ${f(ay * .5)} ${f(ax * .55)} 1.3 ${ax * 1.2} 1.3H${f(w - ax * 1.2)}C${f(w - ax * .55)} 1.3 ${f(w - ax * .12)} ${f(ay * .5)} ${w} ${ay}V${f(h - by)}C${f(w - bx * .2)} ${f(lip - (lip - h + by) * .3)} ${f(w - bx * .5)} ${lip} ${f(w - bx * 1.05)} ${lip}H${f(bx * 1.05)}C${f(bx * .5)} ${lip} ${f(bx * .2)} ${f(lip - (lip - h + by) * .3)} 0 ${f(h - by)}Z`;
      // an SFP socket and, in use, its module with two fibre plugs
      const sfp = (x, y, [c, d, e], bl) => { const a = f(x - 7.6); return `${bl ? '' : `<rect class="led ll sq" x="${f(x - 1.3)}" y="${f(y - 5.4)}" width="2.6" height="2.6" rx=".35"/>`}<g transform="translate(${a} ${y})"><rect width="15.2" height="10.3" rx=".4" fill="${D.steel ? '#9ea2a5' : '#d6d9dc'}" stroke="#0d0e0f" stroke-width=".35"/><rect x=".6" y=".6" width="14" height="9.1" fill="${c}"/><path d="M.6 .6h2.2v2.2l-1 1.2H.6zM7.8 .6h4v3.6h-2.4l-1.6 -1.6z" fill="${e}"/><path d="M11.6 .6h.5v9h-.5zM.9 8.2h2.8v1.3H.9zM4.6 7.8h5v1.7h-5z" fill="${d}"/><path d="M12.4 1v8.2h1.9V1z" fill="${e}" opacity=".6"/>
        <g class="plug"><rect x=".9" y=".9" width="13.4" height="8.6" rx=".4" fill="url(#${I}-ufplug)" stroke="#80878e" stroke-width=".25"/>${[1.9, 8].map((b) => `<rect x="${b}" y="2.2" width="5.3" height="5.9" rx=".6" fill="#23272b"/><rect x="${b + .6}" y="2.8" width="4.1" height="4.7" rx=".5" fill="#5fb7d6"/><circle cx="${b + 2.65}" cy="5.2" r="1.25" fill="#e9f5fa"/>`).join('')}</g><path d="M4.3 9.6h6.6v1.6q0 .6 -.6 .6H4.9q-.6 0 -.6 -.6z" fill="#17191a"/><path d="M5 9.9h5.2" stroke="#dfe3e6" stroke-width=".5"/><g class="shut"><circle cx="7.6" cy="5.1" r="4.1" fill="#59626d" stroke="#fff" stroke-width=".8"/><path d="M5.1 7.6L10.1 2.6" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></g></g>`; };
      const two = (x, y, low, { big, of, latch, solo, pale, tile, dot, m = of === 'q' ? 5 : 4.65, ay = 20.6, flip }) => { const W = of === 'q' ? 18.6 : 14, a = f(x - W / 2), t = (d) => `<path class="led ll sq" d="${d}"/>`; return `${tile || dot ? '' : flip ? t(low ? `M${f(x - 5.6)} ${f(ay + .1)}h2l-1 1.8z` : `M${f(x + 3.6)} ${f(ay + 1.8)}h2l-1 -1.8z`) : big ? t(low ? `M${f(x + m - 1.25)} ${big}h2.5l-1.25 2.8z` : `M${f(x - m - 1.25)} ${f(big + 2.8)}h2.5l-1.25 -2.8z`) : low ? t(`M${f(x + 2.75)} ${f(ay + .1)}h2l-1 1.8z`) : t(`M${f(x - 4.8)} ${f(ay + 1.8)}h2l-1 -1.8z`)}<g transform="translate(${a} ${low ? y + 9.3 : y}) scale(1 ${low ? -1 : 1})">${of === 'cap' ? `<rect width="14" height="9.3" rx=".3" fill="#505152" stroke="#1b1c1d" stroke-width=".3"/><path d="M.5 8.9H13.5" stroke="#3a3b3c" stroke-width=".5"/><path d="M2.3 .3H11.7" stroke="#e6e8e9" stroke-width=".25"/><path d="M.35 .5V8.9" stroke="#8b8e90" stroke-width=".2"/><path d="M5.9 2.2h2.2l-1.1 -1.2zM5.9 6.9h2.2l-1.1 1.2z" fill="#363738"/><path d="M4.1 9.3h5.8v${latch}h-5.8z" fill="#17181a"/>` : solo ? `<rect width="18.6" height="9.3" rx=".2" fill="#0a0b0c" stroke="#b4b7b8" stroke-width=".3"/><path d="M.4 5H18.2V9H.4Z" fill="#131415"/><rect x="2.9" y=".8" width="12.8" height="3.2" fill="#050506" stroke="#3d4042" stroke-width=".25"/><path d="M3.7 2.4h11.2" stroke="#4a4e50" stroke-width=".7" stroke-dasharray=".45 .4"/><path d="M11 8.4h7" stroke="#5b5f61" stroke-width=".25"/><path d="M1.6 2v1.2M1.6 5.4v1.2" stroke="#55595b" stroke-width=".2"/>` : of ? `<rect width="${W}" height="9.3" rx=".2" fill="#2b2c2d" stroke="#aeb1b2" stroke-width=".3"/><path d="M.3 4.8H${W - .3}V9.1H.3Z" fill="#37383a"/><rect x="${W / 2 - (W > 14 ? 6.4 : 5.1)}" y=".7" width="${W > 14 ? 12.8 : 10.2}" height="3.3" fill="#191a1b" stroke="#66696b" stroke-width=".3"/><path d="M${W / 2 - (W > 14 ? 5.6 : 4.3)} 2.3h${W > 14 ? 11.2 : 8.6}" stroke="#73777a" stroke-width=".8" stroke-dasharray=".45 .4"/>${W > 14 ? '<path d="M2.9 7h12.8v.9H2.9z" fill="#141516"/>' : '<path d="M3.5 4.5h7v.9h-7z" fill="#141516"/><path d="M3.9 8.2h6.2v2.1H3.9z" fill="#161718"/><path d="M4.6 8.4h4.8v.8H4.6z" fill="#d9dbdd"/>'}` : `<rect width="14" height="9.3" rx=".3" fill="#101213" stroke="#e8eaeb" stroke-width=".2"/><path d="M0 1.1H7.4V3.7H0Z" fill="#54585b"/><path d="M.3 1.6H6.9V2.8H.3Z" fill="#17191a"/><path d="M.6 2.2H6.6" stroke="#7b8083" stroke-width=".7" stroke-dasharray=".4 .4"/><path d="M0 3.7H7.4L8.8 6.4L7.6 9.2H0Z" fill="#34383a"/><path d="M8.8 .3H13.8V9H7.8L9 6.4Z" fill="#1d2022"/><path d="M10.6 3.3v.9M11.8 4.4v1M12.8 6v1M2 7.2h.8M4.4 6.8h.8M6 7.6h.8" stroke="#8d9295" stroke-width=".3"/>`}
        ${pale ? '<path d="M.5 .5H13.5V8.8H.5Z" fill="#d3d6d8" opacity=".3"/>' : ''}<g class="plug"><rect x=".4" y=".4" width="${W - .8}" height="8.3" rx=".4" fill="url(#${I}-ufplug)" stroke="#80878e" stroke-width=".25"/>${(W > 14 ? [2.7, 10.7] : [1.4, 7.4]).map((b) => `<rect x="${b}" y="1.6" width="5.2" height="5.9" rx=".6" fill="#23272b"/><rect x="${b + .55}" y="2.2" width="4.1" height="4.7" rx=".5" fill="#5fb7d6"/><circle cx="${b + 2.6}" cy="4.6" r="1.25" fill="#e9f5fa"/>`).join('')}</g>${of ? '' : '<path d="M3.9 8.6h6.3v.9q0 .4 -.4 .4H4.3q-.4 0 -.4 -.4z" fill="#17191a"/><path d="M4.6 8.8h4.6" stroke="#c9cdd0" stroke-width=".4"/>'}<g class="shut"${W > 14 ? ' transform="translate(2.3 0)"' : ''}><circle cx="7" cy="4.6" r="4" fill="#59626d" stroke="#fff" stroke-width=".8"/><path d="M4.6 ${low ? 2.2 : 7}L9.4 ${low ? 7 : 2.2}" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></g></g>`; };
      // one row of cages seen level (EAV Fiber): SFP+, or QSFP28 when wide
      const level = (x, y, W) => { const q = W > 15; return `<rect class="led ll sq" x="${f(x - 1.25)}" y="${f(y - 5.2)}" width="2.5" height="2.5" rx=".35"/><g transform="translate(${f(x - W / 2)} ${y})"><rect width="${W}" height="9.7" rx=".3" fill="#7e8082" stroke="#e3e5e6" stroke-width=".4"/><path d="M.4 5.4H${W - .4}V9.3H.4Z" fill="#96989a"/>${q ? '<path d="M.4 .5H18.5V1.1H.4ZM.4 8.6H9V9.2H.4Z" fill="#0f1011"/><path d="M11.7 1.1H18.5V9.2H11.7Z" fill="#55575a"/><path d="M1.3 3.6v-1.4h2.5v1.4M8.2 1.2h1.6v.6a.8 .8 0 0 1 -1.6 0zM7.6 5.7h1.4v1H7.6zM16 2.6h1.3v1.9H16zM11.5 2.6h.3v5.6h-.3z" fill="#141516" stroke="#141516" stroke-width=".25"/><path d="M17.9 .5h.6v8.7h-.6z" fill="#17181a"/>' : '<path d="M.4 .5H4.2V9.2H.4Z" fill="#535557"/><path d="M.4 .5H4.2V3.4H.4Z" fill="#38393b"/><path d="M1 4.2v1.3M1.8 4.2v1.3M2.6 4.2v1.3M3.4 4.2v1.3" stroke="#a9acad" stroke-width=".25"/><path d="M4 .5H12.6V1.3H4Z" fill="#111213"/><path d="M5.7 1.3H13.7V2.9L11 2.4 5.7 3.3Z" fill="#2c2d2e"/><path d="M4.1 2.6h.3v4.2h-.3z" fill="#1a1b1c"/><path d="M4.2 8.9h6v2q0 .4 -.4 .4H4.6q-.4 0 -.4 -.4z" fill="#0b0c0d"/><path d="M5 9.3h4.4" stroke="#d9dbdd" stroke-width=".45"/>'}
        <g class="plug"><rect x=".5" y=".5" width="${W - 1}" height="8.7" rx=".4" fill="url(#${I}-ufplug)" stroke="#80878e" stroke-width=".25"/>${(q ? [2.9, 10.8] : [1.5, 7.4]).map((b) => `<rect x="${b}" y="1.9" width="5.2" height="5.9" rx=".6" fill="#23272b"/><rect x="${b + .55}" y="2.5" width="4.1" height="4.7" rx=".5" fill="#5fb7d6"/><circle cx="${b + 2.6}" cy="4.9" r="1.25" fill="#e9f5fa"/>`).join('')}</g><g class="shut" transform="translate(${W / 2 - 7} .2)"><circle cx="7" cy="4.6" r="4" fill="#59626d" stroke="#fff" stroke-width=".8"/><path d="M4.6 7L9.4 2.2" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></g></g>`; };
      const cell = (o, x, y, low, g, p, top, end, ny) => { const s = g.s || 1, q = g.of === 'q', Q = q && !g.solo, sw = q || g.w ? Math.min(19, p) - .3 : Math.min(16.8, p - .3), n = g.n || 3.9, W = !D.names && !D.eth && D.wan && D.wan.includes(o.n), nx = g.at || x - (W ? 1.7 : 0) + (Q ? (low ? 5.1 : -4.9) : g.dx || 0), B = g.bolt || 0, b = o.kind === 'poe' && (B.map ? (B.find(([c, d]) => o.n >= c && o.n <= d) || [])[2] : B);
        const cage = g.combo && (([a, t, d]) => `<rect ${g.far ? 'fill="#2b2c2d"' : 'class="led ll"'} x="${a + 6.3}" y="${t - 5.6}" width="2.6" height="2.6" rx=".3"/><rect x="${a - .4}" y="${t - .4}" width="15.6" height="10.4" rx=".4" fill="#1a1c1d"/><rect x="${a}" y="${t}" width="14.8" height="9.6" fill="${d ? '#55585b' : '#aab0b3'}"/><path d="M${a + .8} ${t + 1.4}h2v2.4l-1.2 1.4h-.8zM${a + 7} ${t + 1.4}h4.4v3.6h-2.6l-1.8 -1.6z" fill="${d ? '#1a1b1c' : '#7d8387'}"/><path d="M${a + .8} ${t + 5.6}h13.2v2.2h-13.2z" fill="${d ? '#46494b' : '#8b9194'}"/><path d="M${a + 11.4} ${t + .6}h2.6v8h-2.6z" fill="${d ? '#7c8083' : '#969ca0'}"/><path d="M${a + 1} ${t + 7.9}h3.2v1.2h-3.2zM${a + 5} ${t + 7.9}h4.6v1.2h-4.6z" fill="#101213"/><rect x="${a + 4}" y="${t + 9.2}" width="6.4" height="2" rx=".4" fill="#1b1d1e"/><path d="M${a + 4.8} ${t + 9.6}h4.8" stroke="#d9dde0" stroke-width=".5"/>`)(g.combo);
        const at = (() => { if (!g.pair) return []; const q = low ? o.n - 1 : o.n, m = n * .57, a = String(q).length * m, z = String(q + 1).length * m, c = x - (a + z + n * .42 + (B ? n * (.1 + 1.82) : 0)) / 2; return [low ? c + a + n * .42 : c + a, c + a + n * .21, c + a + n * .42 + z + n * .16]; })();
        const x0 = g.combo && !g.far ? x - p / 2 + 9 : x - p / 2 - (g.left || 0); // under the finger: the whole height of the case, up to the next socket
        return `<g class="port ${o.kind}" data-k="${o.key}"><title>${C.name(o)}</title>${g.stack ? two(x, y, low, g) : g.w ? level(x, y, g.w) : g.cage ? sfp(x, y, g.cage, g.bl || g.dot) : `<g transform="translate(${f(x - 6.7 * s)} ${y}) scale(${s} ${low ? -s : s})">${rj(o, g.l, g.pin)}</g>`}${cage || ''}
          ${g.bl ? `<rect class="led ll" x="${f(x - g.bw / 2)}" y="${g.bl}" width="${g.bw}" height="1.2" rx=".4"/>` : ''}${g.dot ? (([a, t, e = 2, u = 2.5, c = '']) => `<rect class="led ll dot${c}" x="${f(a - e / 2)}" y="${f(t - u / 2)}" width="${e}" height="${u}" rx=".45"/>`)(g.dot(o.n)) : ''}${g.l || g.cage || g.stack || g.bl ? '' : `${o.kind === 'poe' ? `<rect class="led pl" x="${f(x - 4.6)}" y="4.9" width="3.8" height="1.7" rx=".5"/>` : ''}<rect class="led ll" x="${f(x + .8)}" y="4.9" width="3.8" height="1.7" rx=".5"/>`}
          <text class="num${g.white ? ' w' : ''}" x="${f(g.pair ? at[0] : b ? nx - n * .42 : nx)}" y="${g.pair ? g.ny2 : ny}"${n === 3.9 ? '' : ` style="--psn:${n}px${g.ink && g.ink(o.n) ? `;fill:${g.ink(o.n)}` : ''}${g.pair ? `;text-anchor:${low ? 'start' : 'end'}` : ''}"`}>${D.names ? D.names[o.n - 1] : g.tag ? (C.sn ? C.sn[o.sfp - 1] : g.tag + o.sfp) : g.say ? g.say(o.n) : o.n}</text>${W ? `<g transform="translate(${f(x + (o.n > 9 ? 1.5 : .8))} ${f((low ? g.ny2 : ny) - n * .36)})" fill="#e6ecfa" stroke="#3f6fc4" stroke-width=".28"><circle r="1.3"/><path d="M-1.3 0H1.3M0 -1.3V1.3M-.95 -.8Q0 -.3 .95 -.8M-.95 .8Q0 .3 .95 .8" fill="none"/><ellipse rx=".6" ry="1.3" fill="none"/></g>` : ''}${Q ? `<path d="M${f(nx - .55)} ${low ? '7.5h1.1l-.55 .6z' : '8.1h1.1l-.55 -.6z'}" fill="#33373a"/>` : ''}${g.pair && low ? `<path d="M${f(at[1] - n * .13)} ${f(ny + n * .06)}l${f(n * .26)} ${f(-n * .84)}" stroke="#2f3235" stroke-width=".3"/>` : ''}${b && !(g.pair && !low) ? `<g transform="translate(${f(g.pair ? at[2] : nx + n * (o.n > 9 ? .35 : .1))} ${f(ny - n * .76)}) scale(${n / 3.9})">${g.one ? '<path class="led pl pb" d="M1.7 -.3L-.3 2.1H.9L.5 3.7L2.6 1.3H1.4Z"/>' : ''}<path class="bolt" d="${g.one ? '' : 'M1.5 0L0 1.9H1L.6 3.3L2.2 1.3H1.2Z'}${rep(b, (i) => `M${f(2.7 + i * 1.6)} .5h1.2M${f(3.3 + i * 1.6)} -.1v1.2`).join('')}"/></g>` : ''}
          <rect class="selr" x="${f(x - sw / 2)}" y="${f(g.stack ? (low ? y - 4.3 : y - .8) : low ? y - 11.7 * s : g.bl ? g.bl - .8 : g.cage ? y - 6.2 : g.l ? y - .8 : 4)}" width="${f(sw)}" height="${f(g.stack ? 14.4 : g.bl ? y + 12.4 - g.bl : g.cage ? 18.6 : g.l ? 12.5 * s : y + 11.7 * s - 4)}" rx="1"/>${g.combo ? `<rect class="selr" x="${g.combo[0] - .9}" y="${g.combo[1] - 6.2}" width="16.6" height="17.6" rx="1"/>` : ''}<rect class="hit" x="${f(x0)}" y="${top}" width="${f(p + (g.left || 0))}" height="${f(end - top)}" fill="transparent"/>${g.far ? `<rect x="${f(g.combo[0] - 4.4)}" width="23.6" height="${h}" fill="transparent"/>` : ''}${g.tile ? (([X, Y, a, b]) => `<g class="lcd tl"><rect x="${X}" y="${Y}" width="${a}" height="${b}" fill="#1b2f34"/><rect class="led ll" x="${X}" y="${Y}" width="${a}" height="${b}"/><path class="tx" d="M${X} ${Y}l${a} ${b}m0 -${b}l-${a} ${b}"/>${mark(X + 1.9, Y + 3.2, 3, D.names[o.n - 1], '#fff')}<g class="tu"><circle cx="${f(X + 5)}" cy="${f(Y + 4.7)}" r=".7" fill="#59b7ff"/><circle cx="${f(X + 5)}" cy="${f(Y + 8)}" r=".7" fill="#8dff9b"/><path d="M${f(X + 7.4)} ${f(Y + 4.7)}h${f(a - 9.6)}M${f(X + 7.4)} ${f(Y + 8)}h${f(a - 9.6)}" stroke="#e6f4f4" stroke-width="1" stroke-dasharray="1.5 .5" opacity=".75"/></g></g>`)(g.tile(o.n)) : ''}${Q && low ? `<rect x="${f(x)}" width="${p / 2}" height="8.3" fill="transparent"/>` : ''}</g>`; };
      // a socket lying on its side, its top outwards (DIN rail switches): x left edge of the left ones, g.x2 right edge of the right ones, g.nx and g.ny place of the number, g.lamp: path of the link light of an SFP port
      const lie = (o, i, [, c, , x, y, p, g]) => { const right = c > 1 && i % 2 === 1, Y = f(y + (c > 1 ? i >> 1 : i) * p), a = o.sfp ? 15.2 : 13.4 * g.s, d = o.sfp ? 10.3 : 11 * g.s, X = right ? g.x2 : x, back = o.sfp && c < 2, nx = right ? w - g.nx : g.nx, k = o.sfp ? 1 : g.s;
        return `<g class="port ${o.kind}" data-k="${o.key}"><title>${C.name(o)}</title><g transform="matrix(0 ${k} ${right || back ? -k : k} 0 ${back ? x + d : X} ${Y})">${o.sfp ? sfp(7.6, 0, g.cage, 1) : rj(o, g.l)}</g>${o.sfp ? `<path class="led ll" d="${g.lamp(i, Y)}"/>` : ''}
          <text class="num" x="${nx}" y="${f(Y + g.ny)}" style="--psn:${g.n}px">${o.n}</text>${g.bolt && o.kind === 'poe' ? `<g transform="translate(${f(nx - 2.3)} ${f(Y + g.ny + 1.1)}) scale(.78)"><path class="bolt" d="M1.5 0L0 1.9H1L.6 3.3L2.2 1.3H1.2Z${rep(g.bolt, (j) => `M${f(2.7 + j * 1.6)} .5h1.2M${f(3.3 + j * 1.6)} -.1v1.2`).join('')}"/></g>` : ''}
          <rect class="selr" x="${f((right ? X - d : x) - .7)}" y="${f(Y - .6)}" width="${f(d + 1.4)}" height="${f(a + 1.2)}" rx="1"/><rect class="hit" x="${right ? w / 2 : 0}" y="${f(Y - (p - a) / 2)}" width="${c > 1 ? w / 2 : w}" height="${p}" fill="transparent"/></g>`; };
      const ports = (l) => l.map(([n, c, r, x, y, p, g]) => rep(c * r, (i) => { if (g.lie) return lie(C.ports[n - 1 + i], i, [n, c, r, x, y, p, g]); const low = r === 2 && i % 2 === 1; return cell(C.ports[n - 1 + i], x + (r === 2 ? i >> 1 : i) * p, low ? g.y2 : y, low, g, p, low ? g.mid || h / 2 : 0, r === 2 && !low ? g.mid || h / 2 : h, low ? g.ny2 : g.ny); }).join('')).join('');
      const metal = (l) => l.map(([x, y, fw, fh]) => `<rect x="${x}" y="${y}" width="${fw}" height="${fh}" rx=".35" fill="url(#${I}-ufmet)" stroke="#0d0e0f" stroke-width=".32"/><path d="M${f(x + .4)} ${f(y + .5)}h${f(fw - .8)}M${f(x + .4)} ${f(y + fh - .8)}h${f(fw - .8)}" stroke="#fff" stroke-width=".25" opacity=".65"/>`).join('');
      const night = D.tone === 'night', old = D.tone === 'old', flat = (slots) => `<path d="${case_}" fill="url(#${I}-uface)"/><path d="M${R} .55H${w - R}" stroke="#fff" stroke-width=".5" opacity="${night ? .14 : D.steel ? .55 : .9}"/><path d="M${R} ${h - .45}H${w - R}" stroke="${night ? '#232425' : old ? '#a3a4a6' : D.edge || (D.steel ? '#6e7275' : '#c3c6c9')}" stroke-width=".6"/>${(slots || []).map(([x, b]) => `<rect x="${x}" y="${D.sy || 2.8}" width="${b}" height="1.5" rx=".5" fill="${D.steel ? '#101214' : '#4b4d50'}"/><path d="M${x + .5} ${f((D.sy || 2.8) + 1.65)}h${b - 1}" stroke="#fff" stroke-width=".2" opacity="${night ? '.15' : '.6'}"/>${D.webs && slots === D.slots ? `<path d="${(D.webs[1] ? D.webs : [23.8, 49.2]).map((v) => `M${x + v} 2.8h1.2v1.5h-1.2z`).join('')}" fill="#6f7376"/>` : ''}`).join('')}`;
      const shell = (slots = D.slots) => `<ellipse cx="${w / 2}" cy="${h + 1.2}" rx="${w / 2 - 3}" ry="1.5" fill="#000" opacity=".3" style="filter:blur(.9px)"/>${(D.steel || D.body) && !D.foot ? '' : `<path d="${(D.foot || [[w * .12, w * .1], [w * .78, w * .1]]).map(([x, b]) => D.dome ? `M${x} ${h - .4}h${b}q-.6 ${D.fh + .4} -${b / 2} ${D.fh + .4}t-${b / 2} -${D.fh + .4}z` : `M${x} ${h - .5}h${b}v${D.fh ? f(D.fh + .5) : 1.2}h-${b}z`).join('')}" fill="${D.steel ? '#1b1b1d' : '#8f9394'}"/>`}
        ${D.body || (R ? flat(slots) : `<path d="${case_}" fill="url(#${I}-ufrim)"/><path d="M0 ${ay}A${ax} ${ay} 0 0 1 ${ax} 0H${w - ax}A${ax} ${ay} 0 0 1 ${w} ${ay}V${ay + 1}H0Z" fill="url(#${I}-ufbev)"/><path d="${face}" fill="url(#${I}-uface)"/>`)}<path d="${case_}" fill="none" stroke="${night ? '#2b2c2d' : old ? '#a0a2a4' : D.steel ? '#7f8386' : '#b4babf'}" stroke-width="${D.steel ? .4 : .22}"/>`;
      const [mid, left, right = left] = D.face, stop = (o, c) => `<stop offset="${+o.toFixed(3)}" stop-color="${c}"/>`, mix = (c) => `color-mix(in srgb,${c} 45%,${mid})`, lamp = (c) => (ring ? (([x, y, s, b, r = 2.6]) => { const i = s - 2 * b, e = f(s - 2 * r); return `<path class="${c}" fill-rule="evenodd" d="M${f(x + r)} ${y}h${e}a${r} ${r} 0 0 1 ${r} ${r}v${e}a${r} ${r} 0 0 1 -${r} ${r}h-${e}a${r} ${r} 0 0 1 -${r} -${r}v-${e}a${r} ${r} 0 0 1 ${r} -${r}ZM${f(x + b + 1)} ${f(y + b)}a1 1 0 0 0 -1 1v${f(i - 2)}a1 1 0 0 0 1 1h${f(i - 2)}a1 1 0 0 0 1 -1v-${f(i - 2)}a1 1 0 0 0 -1 -1Z"/>`; })(ring) : lh ? `<rect class="${c}" x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="${Math.min(lw, lh) / 2}"/>` : `<circle class="${c}" cx="${lx}" cy="${ly}" r="${lw}"/>`);
      const lcd = D.lcd && (([x, y, s]) => { const c = f(x + s / 2), d = f(y + s / 2), q = s / 2 - 5.2;
        return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="2" fill="${D.glass || '#0a0b18'}" stroke="#24262e" stroke-width=".3"/><path d="M${x + s - .3} ${y + 2}V${y + s - 2}q0 1.7 -1.7 1.7H${x + 2}z" fill="#fff" opacity=".05"/>
          ${D.net ? `<g class="lcd">${mark(c, y + 4.2, 2.2, 'Network', '#eef1f6')}<circle cx="${c}" cy="${f(d + .9)}" r="6.4" fill="none" stroke="#2a74e6" stroke-width=".55"/><g class="disc"><circle cx="${c}" cy="${f(d + .9)}" r="2.7" fill="#eef1f5"/><circle cx="${c}" cy="${f(d + .9)}" r="1.05" fill="none" stroke="#6f9df0" stroke-width=".3"/></g><text id="${I}up" x="${c}" y="${f(d + 3.7)}" text-anchor="middle" fill="#fff" font-family="system-ui,-apple-system,sans-serif" font-weight="700" font-size="7.6"></text><path d="M${f(c - 2.4)} ${f(y + s - 2.2)}H${f(c + 4.2)}" stroke="#8089a0" stroke-width=".45" stroke-linecap="round" stroke-dasharray="0 1.3"/><circle cx="${f(c - 3.8)}" cy="${f(y + s - 2.2)}" r=".5" fill="#fff"/></g>` : `<g class="lcd">${D.disc ? `<path d="M${c} ${d}H${x + s - .6}V${y + s - 2}q0 1.4 -1.4 1.4H${c}Z" fill="#0b2a6b" opacity=".75"/>` : ''}<path d="M${c} ${y + .5}v${f(s / 2 - 7.3)}m0 13.6V${y + s - .5}M${x + .5} ${d}h${f(s / 2 - 7.3)}m13.6 0H${x + s - .5}" stroke="#1f63d6" stroke-width=".35"/><circle cx="${c}" cy="${d}" r="6.8" fill="${D.glass || '#0d1030'}" stroke="#2f7dff" stroke-width=".45"/>${C.bat ? `<circle class="chg" cx="${c}" cy="${d}" r="6.8" pathLength="100" transform="rotate(-90 ${c} ${d})"/>` : ''}
            <path d="M${f(c - q - 1.6)} ${f(d - q - 1.4)}h3.2v2.8h-3.2z" fill="#dfe6f2"/><path d="M${f(c - q - 1.1)} ${f(d - q + .9)}v-1.2h.5v-.6h1.2v.6h.5v1.2z" fill="#15307a"/><path d="M${f(c + q - 1.5)} ${f(d - q + 1.4)}v-1.8h.9v1.8zM${f(c + q + .6)} ${f(d - q + 1.4)}v-1.8h.9v1.8z" fill="#e6ecf6"/><path d="M${f(c + q - .5)} ${f(d - q + 1.4)}v-3h1v3z" fill="#3f8cff"/>
            <circle cx="${f(c - q)}" cy="${f(d + q)}" r="1.5" fill="none" stroke="#cfd8e8" stroke-width=".35"/><path d="M${f(c - q)} ${f(d + q - .3)}v1.1m0 -1.9v.3" stroke="#4d93ff" stroke-width=".5"/><circle cx="${f(c + q)}" cy="${f(d + q)}" r="1.2" fill="none" stroke="#8fb4ee" stroke-width=".7" stroke-dasharray=".5 .44"/><circle cx="${f(c + q)}" cy="${f(d + q)}" r=".7" fill="#2f7dff"/>
            ${D.disc ? `<g class="disc"><circle cx="${c}" cy="${d}" r="2.7" fill="#eef1f5"/><circle cx="${c}" cy="${d}" r="1.05" fill="none" stroke="#6f9df0" stroke-width=".3"/></g>` : ''}<text id="${I}up" x="${c}" y="${f(d + 3)}" text-anchor="middle" fill="#fff" font-family="system-ui,-apple-system,sans-serif" font-weight="700" font-size="8.4"></text></g>`}${D.gloss ? `<path d="M${x + 1.2} ${y + s - .6}H${f(x + s * .3)}L${f(x + s - .6)} ${f(y + s * .22)}V${y + 1.4}q0 -.9 -.9 -.9H${x + 1.4}q-.9 0 -.9 .9V${f(y + s - 1.4)}q0 .8 .7 .8Z" fill="#fff" opacity=".07"/>` : ''}
          <g class="lcdx"><rect x="${f(c - 1.3)}" y="${f(d - 7)}" width="2.6" height="9" rx="1.3"/><circle cx="${c}" cy="${f(d + 5.4)}" r="1.6"/></g>
          <path class="sys edge" fill-rule="evenodd" d="M${x + 2} ${y}h${f(s - 4)}a2 2 0 0 1 2 2v${f(s - 4)}a2 2 0 0 1 -2 2h-${f(s - 4)}a2 2 0 0 1 -2 -2v-${f(s - 4)}a2 2 0 0 1 2 -2ZM${x + 2} ${y + .7}a1.3 1.3 0 0 0 -1.3 1.3v${f(s - 4)}a1.3 1.3 0 0 0 1.3 1.3h${f(s - 4)}a1.3 1.3 0 0 0 1.3 -1.3v-${f(s - 4)}a1.3 1.3 0 0 0 -1.3 -1.3Z"/>`; })(D.lcd);
      // the small wide screen of the Device Bridge Switch: ports in use beside a radio sign, its edge in the colour of the state
      const oled = D.oled && (([x, y, a, b]) => { const c = x + a / 2, d = y + b / 2, r = b / 2; return `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" fill="#0c0d2c" stroke="#8d9296" stroke-width=".3"/><path d="M${f(x + r)} ${f(y + .3)}h${f(a * .42)}L${f(x + a * .4)} ${f(y + b - .3)}H${f(x + r)}a${f(r - .3)} ${f(r - .3)} 0 0 1 0 -${f(b - .6)}z" fill="#fff" opacity=".09"/><g class="lcd"><path d="M${f(x + 4.2)} ${f(d - .7)}a4 4 0 0 1 5.6 0M${f(x + 5.4)} ${f(d + .6)}a2.3 2.3 0 0 1 3.2 0" fill="none" stroke="#4fd08a" stroke-width=".8" stroke-linecap="round"/><circle cx="${f(x + 7)}" cy="${f(d + 2)}" r=".65" fill="#4fd08a"/><text id="${I}up" x="${f(c + 3)}" y="${f(d + 2.3)}" text-anchor="middle" fill="#fff" font-family="system-ui,-apple-system,sans-serif" font-weight="700" font-size="6.4"></text></g><g class="lcdx"><rect x="${f(c - .7)}" y="${f(d - 3.4)}" width="1.4" height="4.4" rx=".7"/><circle cx="${f(c)}" cy="${f(d + 2.6)}" r=".9"/></g><rect class="sys edge" x="${f(x + .3)}" y="${f(y + .3)}" width="${f(a - .6)}" height="${f(b - .6)}" rx="${f(r - .3)}" style="fill:none;stroke:var(--ledc,#2f9bff);stroke-width:.7"/>`; })(D.oled);
      const k = Math.min(.8, (w + 12) / 400), veil = `<path class="veil" d="${case_}"/>`, B = D.back && (!C.ups || C.bat) && D.back, by2 = h + (C.ups ? 6 : 13), H = B ? by2 + h : h, top = (C.top || 0) + (D.up || 0);
      return `<svg class="desk${D.steel ? ' steel' : ''}${D.tone ? ' ' + D.tone : ''}${D.kind ? ` ${D.kind}" style="--dw:${f((w + 6) * 1.95)}px${D.sysc ? `;--sysc:${D.sysc}` : ''}` : ''}" viewBox="-3 ${-5.5 - top} ${w + 6} ${f(H + 9 + top)}" text-rendering="geometricPrecision" role="img" aria-label="${C.title}">
        <defs>${R ? `<linearGradient id="${I}-uface" x1="0" y1="0" x2="0" y2="1">${(D.grad || [[0, mid], [1, left]]).map((s) => stop(...s)).join('')}</linearGradient>` : `<linearGradient id="${I}-uface" x1="0" y1="0" x2="1" y2="0">${stop(0, left)}${stop(2.6 / w, mix(left))}${stop(9 / w, mid)}${stop(1 - 9 / w, mid)}${stop(1 - 2.6 / w, mix(right))}${stop(1, right)}</linearGradient><linearGradient id="${I}-ufrim" gradientUnits="userSpaceOnUse" x1="0" y1="${lip - 1}" x2="0" y2="${h}">${stop(0, D.rim[0])}${stop(1, D.rim[1])}</linearGradient>`}
          <linearGradient id="${I}-ufbev" x1="0" y1="0" x2="1" y2="0">${stop(0, '#dfe2e4')}${stop(ax * .5 / w, '#f3f5f6')}${stop(ax / w, '#fcfdfd')}${stop(1 - ax / w, '#fcfdfd')}${stop(1 - ax * .5 / w, '#f3f5f6')}${stop(1, '#dfe2e4')}</linearGradient><linearGradient id="${I}-ufmet" x1="0" y1="0" x2="0" y2="1">${stop(0, D.met[0])}${stop(1, D.met[1])}</linearGradient><linearGradient id="${I}-ufplug" x1="0" y1="0" x2="0" y2="1">${stop(0, '#eef2f5')}${stop(1, '#b9c3cc')}</linearGradient>${lcd || oled ? '' : `<clipPath id="${I}-ufclip"><path d="${case_}"/></clipPath>`}</defs>
        ${C.sky || ''}${shell()}${D.hole ? (([x, y, a, b]) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="1" fill="#c9cacc" stroke="#a5a7a9" stroke-width=".35"/><path d="M${x} ${y + 1}q0 -1 1 -1H${x + a - 1}q1 0 1 1L${x + a - 3} ${y + 5}H${x + 3}Z" fill="#b4b6b7"/><path d="M${x + 3} ${y + 5}V${y + b - 2}L${x + .4} ${y + b - .5}V${y + 1}ZM${x + a - 3} ${y + 5}V${y + b - 2}L${x + a - .4} ${y + b - .5}V${y + 1}Z" fill="#b9bbbc"/>`)(D.hole) : ''}
        ${metal(D.fr)}${D.art || ''}${D.reset ? (([x, y]) => `<circle cx="${x}" cy="${y}" r=".95" fill="#17191a"/>${D.steel ? mark(x + 1.9, y + .85, 2.4, 'RESET', night ? '#a9acb6' : '#33373a', 'start') : `<path d="M${x + 5.2} ${y + .7}a1.35 1.35 0 1 1 .1 -1M${x + 5.9} ${y - 1}l-.5 1.2 -1.1 -.5" fill="none" stroke="#a7abae" stroke-width=".32" ${D.under ? `transform="translate(-4 3.6)"` : ''}/>`}`)(D.reset) : ''}
        ${lcd || oled || `${lamp('sysx')}<g clip-path="url(#${I}-ufclip)">${lamp('sys')}</g>`}${ports(D.ports)}${veil}${lcd || ring ? (([x, y, s]) => UF.chip(x + s / 2, y + s / 2, x + s, y, .8))(D.lcd || ring) : D.chip ? UF.chip(...D.chip) : UF.chip(w - 12 * k, 3 * k, w - 36 * k, 3 * k, k)}
        ${B ? `${B.ports ? `<text class="num" x="${w - 13}" y="${h + 9.5}" style="text-anchor:end;--psn:4.6px">${C.uplink}</text>` : ''}<g transform="translate(0 ${by2})">${shell(B.slots)}${metal(B.fr || [])}${B.art}${ports(B.ports || [])}${veil}</g>` : ''}</svg>`;
    };
    return { front, pill, mark, poeIn, usb, usbc, jack, key, name, STEEL, GREY, dark, css: `.desk .num{font-family:'Helvetica Neue',Arial,sans-serif;font-size:var(--psn,3.9px);font-weight:700;fill:#7f868c}.desk .num.w{fill:#fff}.desk .bolt{fill:none;stroke:#9aa0a5;stroke-width:.32;stroke-linejoin:round}.desk .led{fill:#74787b}.desk .port .led{filter:none}.old .led,.din .led,.ind .led{fill:#36383a}
.desk .up .ll{fill:#4fe85a;filter:drop-shadow(0 0 .8px #2fe06a)}.desk .poe .pl{fill:#a06a1c}.desk .act .pl{fill:#ffb02e;filter:drop-shadow(0 0 .8px #ff9d1f)}.desk .up.slow .ll{fill:#ff9f1a;filter:drop-shadow(0 0 .8px #ff9f1a)}.desk .up.fast .ll{fill:#38b6ff;filter:drop-shadow(0 0 .8px #38b6ff)}
.desk .sys.edge{filter:none}.desk .lens{fill:#4d5154}.desk .pb{fill:#a3a8ad}.desk .sq{fill:#eceeef;stroke:#7b8084;stroke-width:.3}.desk path.sq{fill:#fff;stroke-width:.1}.old .sq,.old path.sq{fill:#3b3c3e}.er .dot,.er .led.sq{fill:#5a5d61}.er .sq{stroke:#8b8f94}.er .up .ll.dot,.er .up .ll.sq{fill:#4fe85a}.er .up .ll.wh{fill:#f7fbff;filter:drop-shadow(0 0 .8px #cfe6ff)}.er .sysx{fill:#4c4f53;stroke:#6c7074;stroke-width:.25}.old .dot{fill:#a6a7aa;stroke:#77797c;stroke-width:.25}.desk .eth{fill:#a9aeb2}.desk .up .eth{fill:#fdfeff}
.steel .num,.steel .num:not(.w){fill:#33373a}.steel .bolt{stroke:#4b5054}.old .num{font-weight:600}.night .num,.night .num:not(.w){fill:#a9acb6}.night .bolt{stroke:#a9acb6}.desk .sel .selr{stroke-width:.9;stroke-dasharray:none}.desk .sel .num:not(.w){fill:var(--primary-color,#03a9f4)}.desk .sysx{stroke:#7f878e;stroke-width:.45}.desk .sys{filter:drop-shadow(0 0 1.4px var(--ledc,var(--sysc,#2f9bff)))}`, dead: `/* off the network: the case dark, screen and lights out, only its mark in colour; a switch that is still running keeps its screen */
.tx{stroke:#8b9699;stroke-width:.25}.desk .tl .ll{fill:none;opacity:.5;filter:none}.desk .up .tl .ll{fill:#1fb8a8}.desk .up.slow .tl .ll{fill:#ff9f1a}.desk .up.fast .tl .ll{fill:#38b6ff}.desk .up .tx,.desk .tu{opacity:0}.desk .up .tu{opacity:1}.desk .gh{opacity:0}.desk .poe .gh{opacity:1}.veil{fill:#0b0d10;opacity:0;pointer-events:none}.dead .veil{opacity:.58}.dead .night .veil{opacity:.86;stroke:#8d9197;stroke-width:.6}.dead .desk .sys{opacity:0!important;animation:none!important}.lit .desk .lcd{opacity:1}` };
  })();
  /* airMAX radios (airOS integration of Home Assistant), seen straight from the front; those with a dish or a round lens also from the side (`view: side`).
   * build.js pastes this file into internet-box.js. Units: the LiteBeam in millimetres, the others as the maker's pictures were measured (AIR.box scales them).
   * No light of these radios faces forwards: the card lights the part of the edge nearest to it. Original drawings, no logo. */
  const AIR = (() => {
    const stops = (l) => l.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('');
    const lin = (id, l, d = 'x2="1" y2="0"', x = '') => `<linearGradient id="${id}" x1="0" y1="0" ${d}${x}>${stops(l)}</linearGradient>`, down = 'x2="0" y2="1"', EDGE = '#acaeb0';
    // light on the edge: a path that is stroked, in the units of the drawing
    const edge = (d, w) => `<path class="ledglow bt ufarc" style="filter:blur(${w * .55}px)" stroke-width="${w * 2.4}" stroke-linecap="round" d="${d}"/><path class="led bt breath ufarc" style="filter:none" stroke-width="${w}" stroke-linecap="round" d="${d}"/>`;
    // the drawing in its scene: 212 or 184 high, its foot at 160, on a mast of 48 mm whose middle is at x = pole
    const box = (label, W, H, mm, svg, led, o = {}) => { const k = Math.min(134 / H, (o.wmax || 146) / W), w = W * k, h = H * k; return { label, pw: W, ph: H, box: [150 - w / 2, 160 - h, w, h], img: null, uf: true, air: true, svg, led, mast: Math.min(48 * mm * k, w * .34), pole: 150 - w / 2 + (o.pole == null ? W / 2 : o.pole) * k, ...o.m }; };

    /* ---- LiteBeam 5AC, 358 × 268 mm: a reflector in three parts, its two wings perforated, and the feed before it ---- */
    const liteBeam = () => {
      const wing = 'M113.6 5.5Q113.4 2.6 109 2.2L63 0C28 0 1 27 .3 60Q0 72 2 110Q2.6 134 2 158Q0 196 .3 208C1 241 28 268 63 268.3L109 266.2Q113.4 265.8 113.6 263Q115.8 190 115.8 134T113.6 5.5Z', mid = 'M114.6 5.5Q115 2.8 119 2.4Q179 3.8 239 2.4Q243 2.8 243.4 5.5Q242.2 78 242.2 134T243.4 263Q243 265.8 239 266.1Q179 264.6 119 266.1Q115 265.8 114.6 263Q115.8 190 115.8 134T114.6 5.5Z';
      // holes: closer together towards the feed, their rows bent around it
      let holes = ''; const inside = (x, y) => x > 7.5 && x < 110 && y > 7 && y < 261 && (x > 62 || (y > 62 && y < 206) || Math.hypot((x - 62) / 55, (y - (y < 134 ? 62 : 206)) / 55) < 1);
      for (let c = 0; c < 21; c++) { const x = 109 - c * 3.8 - c * c * .068; for (let r = -29; r <= 29; r++) { const y = 134 + (r + (c % 2) / 2) * (4.5 + c * .1) * (1 + (r * r) / 9000), X = x + Math.sin(y / 23) * .7; if (inside(X, y)) holes += `M${X.toFixed(1)} ${y.toFixed(1)}h0`; } }
      const side = `<path d="${wing}" fill="url(#ib-amw)" mask="url(#ib-amh)"/><path d="${wing}" fill="none" stroke="${EDGE}" stroke-width=".8"/><path d="M110 4.6L63 2.6C30 2.6 3.6 28 2.9 60Q2.6 72 4.5 110Q5 134 4.5 158Q2.6 196 2.9 208" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/><path d="M4 215C8 245 31 265 63 265.6L110 263.6" fill="none" stroke="#939697" stroke-width="3" opacity=".32" style="filter:blur(1.2px)"/>`;
      const slot = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="3" rx="1.3" fill="#717374"/><rect x="${x + 1.6}" y="${y + .5}" width="${w - 3.2}" height="1.8" rx=".6" fill="#dbdcdc"/>`;
      return box('airMAX LiteBeam 5AC', 358, 268.3, 1, `<defs>${lin('ib-amw', [[0, '#f0f1f1'], [.5, '#f4f5f5'], [1, '#e7e8e8']], 'x2="1" y2="-.25"')}${lin('ib-amr', [[0, '#bbbcbc', .72], [.4, '#c5c6c6', .5], [.75, '#d6d7d7', .22], [1, '#fff', 0]], 'x2=".25" y2="1"')}${lin('ib-amc', [[0, '#e7e7e7'], [.35, '#eeefef'], [1, '#f6f7f7']], down)}${lin('ib-amf', [[0, '#fbfcfc'], [.6, '#f4f4f4'], [1, '#e4e5e5']], down)}<mask id="ib-amh" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="270"><rect width="120" height="270" fill="#fff"/><path d="${holes}" stroke="#4a4a4a" stroke-width="1.9" stroke-linecap="round"/></mask>
        <radialGradient id="ib-amd" gradientUnits="userSpaceOnUse" cx="160" cy="170" r="58">${stops([[0, '#727374', .55], [.4, '#909192', .27], [1, '#909192', 0]])}</radialGradient></defs>
        <g>${side}</g><g transform="matrix(-1 0 0 1 358 0)">${side}<path d="${wing}" fill="url(#ib-amr)" mask="url(#ib-amh)"/></g>
        <path d="${mid}" fill="url(#ib-amc)"/><path d="M119 4.6Q179 6 239 4.6" fill="none" stroke="#fff" stroke-width="2.6" opacity=".8"/><path d="M114.1 5Q115.8 78 115.8 134T114.1 263.4M243.9 5Q242.2 78 242.2 134T243.9 263.4" fill="none" stroke="#818486" stroke-width="1"/><path d="M119 265Q179 263.5 239 265" fill="none" stroke="#939697" stroke-width="2" opacity=".4" style="filter:blur(.8px)"/>
        <path d="M149 148L194 158Q196 190 176 222Q136 238 118 212Q138 182 149 148Z" fill="url(#ib-amd)" style="filter:blur(4px)"/>
        ${slot(170, 82, 17.6)}${slot(160, 184, 13)}${slot(184.6, 184, 13)}${[131, 226.6].map((x) => `<circle cx="${x}" cy="134.4" r="2.3" fill="#c8c9ca"/><circle cx="${x}" cy="134" r="1.1" fill="#515354"/>`).join('')}
        <path d="M163.6 156H193.4V160.6Q193.2 163.4 190.4 163.4H166.6Q163.8 163.4 163.6 160.6Z" fill="#cccdce" stroke="#838687" stroke-width=".6"/>
        <path d="M178.8 107.4C202 107.4 209.8 112.4 209.8 134.4S202 161.6 178.8 161.6S147.6 156.4 147.6 134.4S155.6 107.4 178.8 107.4Z" fill="url(#ib-amf)" stroke="#aeb0b1" stroke-width=".7"/><path d="M155 113.6Q162 109 178.8 109T202.6 113.6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
      edge('M128 2.6Q179 3.9 230 2.6', 4.6));
    };
    const liteBeamSide = () => {
      const half = (t) => `${t}<g transform="matrix(1 0 0 -1 0 284.4)">${t}</g>`, wide = 'M73 .2C56 1.6 49.4 12 49.2 28C49.4 48 56 72 61.4 96Q66.6 118 66.8 142.2', back = 'M73 .2L96 6L107.6 12Q112.4 17 116 26Q139 82 139 142.2';
      let dots = ''; for (let c = 0; c < 16; c++) for (let r = -25; r <= 25; r++) { const y = 142.2 + (r + (c % 2) / 2) * 5, u = Math.abs(y - 142.2), lo = 72.5 - Math.pow(u / 125, 2) * 21 + (u > 104 ? (u - 104) * .8 : 0), hi = 123 - Math.pow(u / 134, 2.1) * 33, x = lo + 3 + c * 3.3; if (x < hi - 2 && u < 124) dots += `M${x.toFixed(1)} ${y.toFixed(1)}h0`; }
      const screw = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#c6c8c9" stroke="#999b9c" stroke-width=".7"/><path d="M${x - 1.2} ${y - 1.2}l2.4 2.4m0 -2.4l-2.4 2.4" stroke="#7e8284" stroke-width=".7"/>`;
      return box('airMAX LiteBeam 5AC', 253, 284.4, 1, `<defs>${lin('ib-asr', [[0, '#eceded'], [.3, '#f7f8f8'], [1, '#ebecec']])}${lin('ib-asi', [[0, '#d0d1d1'], [.5, '#c0c1c1'], [1, '#b8b9b9']], down)}${lin('ib-asf', [[0, '#f0f1f1'], [.3, '#fafafa'], [.75, '#e4e5e5'], [1, '#bbbcbd']], down)}${lin('ib-ask', [[0, '#b7b9ba'], [.2, '#dededf'], [.5, '#f1f2f2'], [.85, '#d5d5d6'], [1, '#adafb0']])}</defs>
        <path d="M6.4 117.6L64 119.6Q67 142 64 164.6L6.4 168.4Z" fill="url(#ib-asf)"/><path d="M6.4 117.4Q.8 117.6 .5 122Q0 143 .5 163.6Q.8 168.2 6.4 168.6Z" fill="url(#ib-asf)" stroke="#a9abac" stroke-width=".5"/><path d="M6.4 117.4V168.6" stroke="#919495" stroke-width=".7"/>
        <path d="M139 171H178.4V191.6Q178.4 194.2 175.8 194.2H142.2Q139.6 194.2 139.6 191.6Z" fill="url(#ib-ask)" stroke="#a6a8a9" stroke-width=".6"/><path d="M140 163H178V171H140Z" fill="#c6c7c8"/><path d="M139.6 174.4H178.4M139.6 177.6H178.4" stroke="#8e9091" stroke-width="1"/><path d="${Array.from({ length: 18 }, (_, i) => `M${141.6 + i * 2.1} 180V191.6`).join('')}" stroke="#a3a5a6" stroke-width=".6" opacity=".7"/><path d="M178.4 166.6H184.6Q187 166.6 187 169V177Q187 179.4 184.6 179.4H178.4" fill="none" stroke="#babbbc" stroke-width="1.6"/>
        <path d="M196 160H225L246 161.4Q253 162.6 253 169.6V189.4Q253 196 246 196.8L212 197.8Q203 197.6 197 193.4Q191.4 188 191.4 178.4T196 160Z" fill="url(#ib-ask)" stroke="#a6a8a9" stroke-width=".6"/><path d="M245 164.4V173H249V185H245V193.6" fill="none" stroke="#a4aaac" stroke-width="1.2"/><path d="M214 170H242M212 179H243M214 188H240" stroke="#b7b9ba" stroke-width="3.4" stroke-linecap="round" opacity=".75"/><path d="M214 171.4H242M212 180.4H243M214 189.4H240" stroke="#f2f3f3" stroke-width=".9" stroke-linecap="round"/><ellipse cx="198.4" cy="180" rx="6" ry="8.6" fill="#7e8284" stroke="#dbdcdd" stroke-width="1"/>
        <path d="M140 119Q141 115.4 144.6 115.4T149 119V121H178Q181 121 182 124H228Q240.6 125 240.6 142.4T228 161.6H160Q141.6 160 141.6 142T146 124H140Z" fill="url(#ib-asf)" stroke="#acaeaf" stroke-width=".7"/><path d="M219 124.6V161M182.4 124V130" stroke="#aeb0b1" stroke-width=".7"/><path d="M181 130Q185.4 126.6 189 131V136H181ZM181 151H189V158Q185 162 181 157Z" fill="#7e8284"/><circle cx="186" cy="142.4" r="7" fill="#e8e8e9" stroke="#b7b8b9" stroke-width=".7"/><path d="${Array.from({ length: 13 }, (_, i) => { const a = (i - 6) * .15; return `M${(186 + 11 * Math.cos(a)).toFixed(1)} ${(142.4 + 11.4 * Math.sin(a)).toFixed(1)}L${(186 + (i % 3 ? 14 : 16.6) * Math.cos(a)).toFixed(1)} ${(142.4 + (i % 3 ? 14.4 : 17) * Math.sin(a)).toFixed(1)}`; }).join('')}" stroke="#7f8283" stroke-width=".5"/>
        <circle cx="150.8" cy="142.4" r="4.4" fill="#d5d6d7" stroke="#999b9c" stroke-width=".7"/><circle cx="150.8" cy="142.4" r="2.2" fill="#7e8284"/><path d="M212.6 142.4L220 137.6Q223 134.4 226.4 137.6L234 142.4L226.4 147.4Q223 150.6 220 147.4Z" fill="#e1e2e2" stroke="#a7a9aa" stroke-width=".7"/><path d="M219.6 142.4L221.4 139.2H225L226.8 142.4L225 145.6H221.4Z" fill="#7e8284"/>
        <path d="M99 5.6Q105 7.4 107.6 11L108.4 16L101 12ZM99 278.8Q105 277 107.6 273.4L108.4 268.4L101 272.4Z" fill="#7e8284"/>
        <path d="${back}Q139 202.4 116 258.4Q112.4 267.4 107.6 272.4L96 278.4L73 284.2C56 282.8 49.4 272.4 49.2 256.4C49.4 236.4 56 212.4 61.4 188.4Q66.6 166.4 66.8 142.2Q66.6 118 61.4 96C56 72 49.4 48 49.2 28C49.4 12 56 1.6 73 .2Z" fill="url(#ib-asr)" stroke="${EDGE}" stroke-width=".8"/>
        <path d="M64 11.6Q57.4 18 57 28C57.4 48 63.6 72 69 97Q73.4 120 73.4 142.2T69 187.4C63.6 212.4 57.4 236.4 57 256.4Q57.4 266.4 64 272.8L90.4 270.6Q99 258 113 220Q123.6 184 123.6 142.2T113 64.4Q99 26.4 90.4 13.8Z" fill="url(#ib-asi)"/><path d="${dots}" stroke="#eaebeb" stroke-width="1.5" stroke-linecap="round" opacity=".55"/><path d="M64 11.6L90.4 13.8L98 6.4L73 .4Q60 3 53.6 13.6Z" fill="#fff" opacity=".35"/>
        ${half(`<path d="${wide}" fill="none" stroke="#fff" stroke-width="2.2" opacity=".85"/>${screw(104.4, 22)}${screw(131, 97.4)}<circle cx="115" cy="51" r="2.5" fill="#eff0f0" stroke="#b7b9ba" stroke-width=".6"/>`)}<path d="M132 118H138.6V166H132M136 126.6H141M136 158H141" fill="none" stroke="#a7a9aa" stroke-width=".9"/>`,
      edge('M140.4 108Q142.2 118 142.4 122', 5), { pole: 222, wmax: 150 });
    };

    /* ---- NanoBeam 5AC Gen2, a glossy lens of 189 mm. Seen from the side it shows its six lights ---- */
    const nano = () => box('airMAX NanoBeam 5AC', 1160, 1160, 6.12, `<defs>${lin('ib-anb', [[0, '#eaebeb'], [.3, '#e9eaea'], [.55, '#e1e2e3'], [1, '#d8d9db']], down)}<radialGradient id="ib-anr">${stops([[.9, '#858a8d', 0], [.97, '#858a8d', .13], [1, '#7b8184', .34]])}</radialGradient>${lin('ib-anh', [[0, '#fff', 0], [.3, '#fff', .35], [.62, '#fff', .75], [.9, '#fff', 1], [1, '#fff', .6]])}${lin('ib-ang', [[0, '#fff', 0], [.25, '#fff', .55], [.7, '#fff', .5], [1, '#fff', .75]], down)}</defs>
        <circle cx="580" cy="580" r="577" fill="url(#ib-anb)" stroke="${EDGE}" stroke-width="2.6"/><circle cx="580" cy="580" r="577" fill="url(#ib-anr)"/>
        <path d="M424 262C440 150 520 70 690 66C850 70 940 190 980 286Q900 214 740 200T424 262Z" fill="url(#ib-ang)" style="filter:blur(12px)"/><path d="M440 262Q560 196 720 196Q890 206 984 292Q880 238 730 230T440 262Z" fill="url(#ib-anh)" style="filter:blur(5px)"/>
        <path d="M62 380A556 556 0 0 0 62 780" fill="none" stroke="#fff" stroke-width="10" opacity=".45" style="filter:blur(4px)"/>`,
      edge('M906 118A566 566 0 0 1 1042 254', 19));
    const nanoSide = () => {
      const lens = 'M192 2Q160 0 128 48C50 164 2 366 2 583S50 1000 128 1116Q160 1166 192 1165Z', dots = [114, 132, 150, 168, 208, 230];
      return box('airMAX NanoBeam 5AC', 458, 1167, 6.12, `<defs>${lin('ib-ans', [[0, '#d2d4d5'], [.22, '#e3e4e5'], [.6, '#ebecec'], [1, '#ececed']])}${lin('ib-ant', [[0, '#efefef'], [.22, '#ebebec'], [.32, '#dfe0e0'], [.42, '#e9e9ea'], [.8, '#dcddde'], [1, '#c9cacb']])}${lin('ib-anv', [[0, '#fff', .55], [.3, '#fff', .1], [.6, '#777a7c', 0], [1, '#777a7c', .3]], down)}${lin('ib-ank', [[0, '#d3d4d5'], [.35, '#eeeeef'], [.8, '#e6e7e7'], [1, '#c6c8c9']])}${lin('ib-anx', [[0, '#f6f6f6'], [.5, '#e9e9ea'], [1, '#cfd0d1']], down)}<clipPath id="ib-anc"><path d="M192 2C226 2 250 26 254 78L258 292Q272 322 300 334Q318 342 346 343V820Q318 824 314 850V1036Q312 1082 292 1104Q244 1162 192 1165Z"/></clipPath></defs>
        <path d="M356 354H424Q446 354 445 378Q443 392 434 402Q428 412 434 428L446 462V556L444 640Q440 720 432 746Q430 756 440 766Q450 780 444 796Q438 808 424 810H356Z" fill="url(#ib-ank)" stroke="#b9bbbc" stroke-width="2.4"/><path d="M364 364H420Q434 366 436 380" fill="none" stroke="#fff" stroke-width="7" opacity=".9"/><path d="M434 402Q424 414 430 432L440 466V552" fill="none" stroke="#b4b6b7" stroke-width="4" opacity=".7"/><path d="M362 420H424" stroke="#c3c5c6" stroke-width="4" opacity=".6"/>
        <path d="M366 604H436L430 650Q424 700 412 742L404 770H362V604Z" fill="#cbcccd"/><path d="M370 610H424Q420 640 404 656H370Z" fill="#dcddde"/><path d="M374 656H404Q414 658 410 672Q404 682 392 682H374Z" fill="#888b8d"/><path d="M378 684H396Q418 682 420 650L430 640Q430 712 404 744L392 756H372V700Z" fill="#eeeeef" stroke="#b9bbbc" stroke-width="2"/><path d="M372 722H392M372 732H392M372 742H390" stroke="#b2b4b5" stroke-width="3"/><path d="M362 762H404L424 770Q440 776 440 786Q440 798 424 800H362Z" fill="#ececed" stroke="#bfc1c2" stroke-width="2"/>
        <path d="M364 556H450Q456 557 456 563V596Q456 603 450 603H364Z" fill="url(#ib-anx)" stroke="#b9bbbc" stroke-width="2.4"/>
        <g clip-path="url(#ib-anc)"><rect x="180" width="170" height="1167" fill="url(#ib-ant)"/><rect x="180" width="170" height="1167" fill="url(#ib-anv)"/><path d="M258 292Q272 322 300 334Q318 342 346 343" fill="none" stroke="#fff" stroke-width="16" opacity=".6" style="filter:blur(5px)"/><path d="M256 300C262 520 276 700 262 860S250 1090 206 1160" fill="none" stroke="#c6c8c9" stroke-width="16" opacity=".5" style="filter:blur(8px)"/><path d="M310 850V1040Q300 1090 230 1150" fill="none" stroke="#a2a5a7" stroke-width="14" opacity=".45" style="filter:blur(7px)"/></g>
        <path d="M192 2C226 2 250 26 254 78L258 292Q272 322 300 334Q318 342 346 343V820Q318 824 314 850V1036Q312 1082 292 1104Q244 1162 192 1165" fill="none" stroke="#b3b5b7" stroke-width="2.4"/><path d="M346 343H354Q360 344 360 352V810Q360 819 354 820H346Z" fill="#e6e7e7" stroke="#a6a9ab" stroke-width="2.4"/><path d="M310 338V822" stroke="#c1c3c4" stroke-width="3"/><path d="M314 958H320Q327 960 327 970V1030Q326 1040 314 1041" fill="#e2e3e3" stroke="#a6a9ab" stroke-width="2.4"/><path d="M254 112Q264 112 264 128T256 148Z" fill="#a9acae" stroke="#85898b" stroke-width="2"/>
        <path d="${lens}" fill="url(#ib-ans)" stroke="#b7b9bb" stroke-width="2.4"/><path d="${lens}" fill="url(#ib-anv)"/><path d="M192 4V1163" stroke="#a7aaac" stroke-width="2.6"/><path d="M182 330V440" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".9" style="filter:blur(4px)"/><path d="M128 180C84 320 66 500 74 700" fill="none" stroke="#fff" stroke-width="20" opacity=".35" style="filter:blur(9px)"/>
        <path d="M224 214L228 116" stroke="#b7babb" stroke-width="4"/>${dots.map((y) => `<ellipse cx="209" cy="${y}" rx="7" ry="5" fill="#9b9ea0"/>`).join('')}`,
      dots.map((y) => `<ellipse class="ledglow bt" style="filter:blur(4px)" cx="209" cy="${y}" rx="15" ry="12"/><ellipse class="led bt breath" style="filter:none" cx="209" cy="${y}" rx="8.4" ry="6.4"/>`).join(''), { pole: 440 });
    };

    /* ---- PowerBeam 5AC Gen2 (420 mm) and PowerBeam 5AC 620 (620 mm): a deep round dish, the feed in its middle ---- */
    const dish = (id, rim, a, x, w) => { const r = 577 - rim; return `<defs>${lin(id + 'b', [[0, '#cbccce'], [.22, '#d4d5d7'], [.5, '#e4e5e6'], [.78, '#eff0f1'], [1, '#f3f4f5']], 'x2="0" y2="1"', ' gradientTransform="rotate(28 .5 .5)"')}${lin(id + 'r', [[0, '#f1f2f2'], [.4, '#f7f7f7'], [1, '#e1e2e3']], 'x2="1" y2="1"')}${lin(id + 'c', [[0, '#fafafa'], [1, '#e9eaeb']], down)}${lin(id + 'e', [[0, '#8e9294', .1], [.35, '#8e9294', .2], [.65, '#83878a', .45], [1, '#83878a', .85]], 'x2="-.35" y2="1"')}${lin(id + 'g', [[0, '#8d9194', .5], [.45, '#8d9194', .3], [.75, '#8d9194', 0], [1, '#8d9194', 0]], 'x2="-.35" y2="1"')}
          <linearGradient id="${id}d" gradientUnits="userSpaceOnUse" x1="${580 - w * .1}" y1="640" x2="${580 - w * 1.35}" y2="${640 + w * 2.6}">${stops([[0, '#6d7174', .75], [.3, '#7d8184', .42], [.7, '#8d9194', .16], [1, '#8d9194', 0]])}</linearGradient></defs>
        <circle cx="580" cy="580" r="577" fill="url(#${id}r)" stroke="#b9bcbe" stroke-width="2.6"/><circle cx="580" cy="580" r="${577 - rim * .42}" fill="none" stroke="#dfe0e1" stroke-width="3"/><circle cx="580" cy="580" r="${r}" fill="url(#${id}b)"/><circle cx="580" cy="580" r="${r}" fill="none" stroke="url(#${id}g)" stroke-width="4"/><circle cx="580" cy="580" r="${r}" fill="none" stroke="url(#${id}e)" stroke-width="7"/>
        <path d="M${580 - w} 620Q${580 - w * 1.3} ${600 + w * 1.6} ${580 - w * 3} ${600 + w * 2.6}Q${580 - w * .8} ${600 + w * 3.6} ${580 + w * .5} ${600 + w * 2.2}Q${580 + w * .6} ${600 + w} ${580 + w * .85} 620Z" fill="url(#${id}d)" style="filter:blur(${w * .2}px)"/>${a}
        <circle cx="580" cy="583" r="${w}" fill="#d9dadb" stroke="#aeb1b3" stroke-width="2.6"/><circle cx="580" cy="579" r="${w - 5}" fill="#eeefef"/><circle cx="${x[0]}" cy="${x[1]}" r="${x[2] + 2}" fill="#a3a6a8"/><circle cx="580" cy="577" r="${x[2]}" fill="url(#${id}c)" stroke="#d3d4d5" stroke-width="2"/><path d="M${580 - x[2] * .72} ${577 - x[2] * .6}A${x[2] * .94} ${x[2] * .94} 0 0 1 ${580 + x[2] * .72} ${577 - x[2] * .6}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`; };
    const RIM = 'M452 24.6A570 570 0 0 1 708 24.6';
    const ears = (r) => [580 - r, 580 + r].map((x) => `<circle cx="${x}" cy="580" r="9" fill="#eceded" stroke="#a5a8aa" stroke-width="2.6"/><circle cx="${x}" cy="580" r="3.4" fill="#6e7274"/>`).join('');
    const clip = (a) => `<g transform="rotate(${a} 580 580)"><path d="M532 470Q546 462 562 466" fill="none" stroke="#a5a8aa" stroke-width="3"/><rect x="564" y="462" width="36" height="11" rx="3" fill="#f6f6f6" stroke="#a5a8aa" stroke-width="2"/><path d="M566 472H598" stroke="#85898b" stroke-width="3"/></g>`;
    const power = () => box('airMAX PowerBeam 5AC', 1160, 1160, 2.76, dish('ib-ap', 21, clip(0) + clip(116) + clip(238) + ears(97), [583, 580.4, 80], 93), edge(RIM, 19));
    const power620 = () => box('airMAX PowerBeam 5AC 620', 1160, 1160, 1.87, dish('ib-aq', 19, [[-74, -177], [74, -177], [-178, -72], [178, -72], [-178, 74], [178, 74], [-74, 178], [74, 178]].map(([x, y]) => `<circle cx="${580 + x}" cy="${580 + y}" r="7.5" fill="#eeefef" stroke="#a9acae" stroke-width="2.6"/>`).join('') + ears(63), [582, 579.4, 50], 58), edge(RIM, 19));
    // side: x of the front lip, of the back of the bowl and its half height there, the point the curve bends towards
    const bowl = (id, lip, bx, bh, [qx, qy], before, after) => { const x = lip + 32, d = `M${x} 44Q${qx} ${qy} ${bx} ${580 - bh}V${580 + bh}Q${qx} ${1160 - qy} ${x} 1116Z`; return `<defs>${lin(id + 's', [[0, '#e6e7e7'], [.3, '#dedfe0'], [.65, '#d2d3d4'], [1, '#b9bbbc']], down)}${lin(id + 'x', [[0, '#8d9194', .22], [.18, '#8d9194', 0], [.7, '#7d8184', 0], [1, '#7d8184', .3]])}${lin(id + 'l', [[0, '#fafafa'], [.55, '#eeefef'], [1, '#d6d7d8']])}${lin(id + 'f', [[0, '#e4e5e5'], [.3, '#f8f8f8'], [.7, '#e6e7e7'], [1, '#c3c5c6']], down)}<clipPath id="${id}c"><path d="${d}"/></clipPath></defs>${before}
        <path d="${d}" fill="url(#${id}s)"/><path d="${d}" fill="url(#${id}x)"/><g clip-path="url(#${id}c)"><path d="M${x} 44Q${qx} ${qy} ${bx} ${580 - bh}" fill="none" stroke="#fff" stroke-width="26" opacity=".5" style="filter:blur(8px)"/><path d="M${x} 1116Q${qx} ${1160 - qy} ${bx} ${580 + bh}" fill="none" stroke="#7d8184" stroke-width="22" opacity=".4" style="filter:blur(9px)"/></g><path d="${d}" fill="none" stroke="#b5b8ba" stroke-width="2.4"/>
        <path d="M${lip + 26} 4Q${lip + 40} 6 ${lip + 40} 30V50H${lip + 30}V1110H${lip + 40}V1130Q${lip + 40} 1154 ${lip + 26} 1156Z" fill="#b0b3b5"/><path d="M${lip + 26} 4Q${lip + 8} 6 ${lip + 7} 60L${lip} 420V740L${lip + 7} 1100Q${lip + 8} 1154 ${lip + 26} 1156Q${lip + 32} 1156 ${lip + 32} 1140V20Q${lip + 32} 4 ${lip + 26} 4Z" fill="url(#${id}l)" stroke="#b9bcbe" stroke-width="2.4"/><path d="M${lip + 21} 14V1146" stroke="#c9cbcc" stroke-width="2.4"/>${after}`; };
    const powerSide = () => box('airMAX PowerBeam 5AC', 520, 1160, 2.76, bowl('ib-at', 134, 366, 160, [328, 196], `<path d="M56 500L138 516V648L56 660Z" fill="url(#ib-atf)" stroke="#bfc1c2" stroke-width="2.4"/><path d="M60 552L138 548M60 606L138 612" stroke="#c6c8c9" stroke-width="3"/><path d="M8 488H48Q58 490 58 502V650Q58 660 48 662H8Q0 660 0 650V500Q0 490 8 488Z" fill="url(#ib-atf)" stroke="#bbbdbf" stroke-width="2.4"/><path d="M12 489V661M44 489V661" stroke="#b9bcbe" stroke-width="2.4"/>
        <path d="M384 404L468 314" stroke="#aaadaf" stroke-width="18" stroke-linecap="round"/><path d="M383 402L467 312" stroke="#eeefef" stroke-width="13" stroke-linecap="round"/><path d="M490 526H512Q519 527 519 536V612Q519 618 510 618V650Q508 664 490 668Z" fill="url(#ib-atf)" stroke="#a9acae" stroke-width="2.4"/>`, `<path d="M366 418L390 420V416H452Q490 420 490 456V700Q490 730 452 734H392L366 728Z" fill="url(#ib-atl)" stroke="#aeb1b3" stroke-width="2.4"/><path d="M367 420V728" stroke="#8d9194" stroke-width="5"/><path d="M374 436H418V460H374M374 690H418V714H374" fill="none" stroke="#ced0d1" stroke-width="4"/>${[468, 680].map((y) => `<circle cx="458" cy="${y}" r="9.5" fill="#a5a8aa"/><path d="M450 ${y + 3}a8.4 8.4 0 0 0 16 0" fill="#eeefef"/>`).join('')}<path d="M446 578V588Q446 604 462 604H490V588H470V576Q468 564 458 564T446 578Z" fill="#909496"/>`),
      edge('M500 536V640', 15), { pole: 470 });
    const power620Side = () => box('airMAX PowerBeam 5AC 620', 402, 1160, 1.87, bowl('ib-au', 18, 270, 222, [212, 178], '<path d="M8 522H26V638H8Q0 636 0 626V534Q0 524 8 522Z" fill="url(#ib-auf)" stroke="#bbbdbf" stroke-width="2.4"/><path d="M9 523V637" stroke="#b9bcbe" stroke-width="2.4"/>', `<path d="M283 352H366Q383 354 383 372V440Q401 510 401 580T383 720V790Q383 806 366 808H283Z" fill="url(#ib-aul)" stroke="#b5b8ba" stroke-width="2.4"/><path d="M308 484H360Q371 486 371 500V656Q371 672 360 674H320Q302 672 302 650V500Q302 486 308 484Z" fill="#c9cbcc" stroke="#a5a8aa" stroke-width="3"/><path d="M308 490H346Q340 506 350 522L340 540Q326 534 318 548L306 540Z" fill="#fff"/><path d="M362 500V655" stroke="#fff" stroke-width="7"/><path d="M304 640Q322 652 340 640L356 660V668H320Q306 664 304 650Z" fill="#f3f3f3"/><path d="M318 556H352V622Q336 634 318 620Z" fill="#b3b6b7"/><path d="M322 562H350V590H322Z" fill="#d9dadb"/>${[390, 770].map((y) => `<circle cx="356" cy="${y}" r="9" fill="#a5a8aa"/><path d="M348 ${y + 3}a8.4 8.4 0 0 0 16 0" fill="#f3f3f3"/>`).join('')}<rect x="270" y="328" width="13" height="504" rx="5" fill="#e4e5e5" stroke="#a9acae" stroke-width="2.4"/><path d="M271 362V798" stroke="#8d9194" stroke-width="5" opacity=".6"/>`),
      edge('M391 480V680', 15), { pole: 372 });

    /* ---- panels, from the front only ---- */
    const seam = (l, r, y, b, x) => `<path d="M${l} ${y}Q${(l + r) / 2} ${y + b} ${r} ${y}" fill="none" stroke="#a0a3a5" stroke-width="2.6"/><path d="M${l + 2} ${y + 4}Q${(l + r) / 2} ${y + b + 4} ${r - 2} ${y + 4}" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M${x[0]} ${x[1]}V${x[1] + 5}Q${x[0]} ${x[1] + 10} ${x[0] + 6} ${x[1] + 10}H${x[2] - 6}Q${x[2]} ${x[1] + 10} ${x[2]} ${x[1] + 5}V${x[1]}" fill="none" stroke="#d3d4d5" stroke-width="3"/><path d="M${x[0] + 4} ${x[1] + 13}H${x[2] - 4}" stroke="#fff" stroke-width="3" opacity=".8"/>`;
    const soft = (id) => `<defs>${lin(id + 'h', [[0, '#cfd1d2'], [.02, '#dedfe0'], [.08, '#e6e7e8'], [.2, '#eaebec'], [.8, '#ebeced'], [.92, '#e5e6e7'], [.98, '#dadbdc'], [1, '#c6c8c9']])}${lin(id + 'v', [[0, '#fff', .15], [.05, '#fff', .55], [.13, '#fff', .3], [.22, '#fff', 0], [.88, '#7d8184', 0], [.96, '#7d8184', .1], [1, '#7d8184', .3]], down)}</defs>`;
    const pill = (id, d, extra) => `${soft(id)}<path d="${d}" fill="url(#${id}h)" stroke="#b9bcbe" stroke-width="2.4"/><path d="${d}" fill="url(#${id}v)"/>${extra}`;
    // NanoStation 5AC, 84 × 257 mm: its lights are on its right edge
    const ns5 = () => box('airMAX NanoStation 5AC', 380, 1163, 4.52, pill('ib-as', 'M1 144C1 56 82 1 190 1S379 56 379 144V1022C379 1108 300 1162 190 1162S1 1108 1 1022Z', seam(2, 378, 1006, 9, [159, 1016, 222])), edge('M377 338V662', 13));
    const loco5 = () => box('airMAX NanoStation 5AC Loco', 638, 1160, 6.47, pill('ib-al', 'M1 262C1 100 130 1 319 1S637 100 637 262V900C637 1062 510 1159 319 1159S1 1062 1 900Z', seam(2, 636, 896, 13, [264, 914, 374])), edge('M236 6Q319 -2 402 6', 15));
    // LiteAP GPS, 129.6 × 361 mm: a bent face, its two sides turned back
    const lap = () => { const d = 'M1 92Q1 38 60 20Q124 1 209 1T358 20Q417 38 417 92V1068Q417 1122 358 1140Q294 1158 209 1158T60 1140Q1 1122 1 1068Z'; return box('airMAX LiteAP GPS', 418, 1159, 3.21, `<defs>${lin('ib-aah', [[0, '#d2d6d7'], [.02, '#e4e8e9'], [.06, '#eef1f2'], [.15, '#edf1f2'], [.205, '#dee3e5'], [.27, '#e9edee'], [.36, '#f2f4f5'], [.55, '#f4f6f7'], [.7, '#eff2f3'], [.8, '#e3e8e9'], [.86, '#eaeeef'], [.95, '#edf0f1'], [.985, '#dfe3e4'], [1, '#ccd0d2']])}${lin('ib-aav', [[0, '#fff', .3], [.02, '#fff', .8], [.05, '#fff', .3], [.075, '#fff', 0], [.945, '#7d8184', 0], [.98, '#7d8184', .1], [1, '#7d8184', .34]], down)}</defs><path d="${d}" fill="url(#ib-aah)" stroke="#b9bdbf" stroke-width="2.4"/><path d="${d}" fill="url(#ib-aav)"/>`, edge('M130 1150Q209 1154 288 1150', 13)); };
    // NanoStation M5 and M5 loco: a bright ridge near the top, the flap at the foot with the openings for the cables. c: the bend of the corners, wide and high
    const stationM = (label, id, W, H, mm, [cx, cy], ridge, flap, notch) => {
      const ring = (i) => `M${i} ${cy}C${i} ${cy * .24} ${i + cx * .26} ${i} ${cx + i * .6} ${i}H${W - cx - i * .6}C${W - i - cx * .26} ${i} ${W - i} ${cy * .24} ${W - i} ${cy}V${H - cy}C${W - i} ${H - cy * .24} ${W - i - cx * .26} ${H - i} ${W - cx - i * .6} ${H - i}H${cx + i * .6}C${i + cx * .26} ${H - i} ${i} ${H - cy * .24} ${i} ${H - cy}Z`, d = ring(1), i = W * .024;
      return box(label, W, H, mm, `<defs>${lin(id + 'h', [[0, '#d6d8d9'], [.015, '#e8e9ea'], [.03, '#e2e3e4'], [.97, '#e2e3e4'], [.985, '#eaebec'], [1, '#d3d5d6']])}${lin(id + 'v', [[0, '#fff', .45], [(ridge / H - .025).toFixed(3), '#fff', .1], [(ridge / H - .004).toFixed(3), '#fff', .85], [(ridge / H + .004).toFixed(3), '#fff', .9], [(ridge / H + .022).toFixed(3), '#fff', 0], [.89, '#8d9091', 0], [.96, '#8d9091', .42], [1, '#8d9091', .62]], down)}<clipPath id="${id}c"><path d="${ring(i)}"/></clipPath></defs><path d="${d}" fill="url(#${id}h)" stroke="#bbbdbf" stroke-width="2.4"/><path d="${d}" fill="url(#${id}v)"/>
        <path d="M${i} ${ridge + 11}H${W - i}" stroke="#c6c8c9" stroke-width="2" opacity=".7"/><path d="${ring(i)}" fill="none" stroke="#c6c8c9" stroke-width="2.4"/><g clip-path="url(#${id}c)"><path d="M${i} ${H}V${flap}H${W - i}V${H}" fill="none" stroke="#b1b4b5" stroke-width="3.4"/><path d="M${i} ${H - cy * 1.3}V${H - cy}C${i} ${H - cy * .24} ${i + cx * .26} ${H - i} ${cx + i * .6} ${H - i}M${W - i} ${H - cy * 1.3}V${H - cy}C${W - i} ${H - cy * .24} ${W - i - cx * .26} ${H - i} ${W - cx - i * .6} ${H - i}" fill="none" stroke="#86898b" stroke-width="5"/></g>
        ${notch.map(([x, w]) => `<path d="M${x} ${H - 1}V${H - 17}Q${x} ${H - 26} ${x + 8} ${H - 26}H${x + w - 8}Q${x + w} ${H - 26} ${x + w} ${H - 17}V${H - 1}Z" fill="#8f9294"/><path d="M${x + 6} ${H - 1}V${H - 15}Q${x + 6} ${H - 20} ${x + 11} ${H - 20}H${x + w - 11}Q${x + w - 6} ${H - 20} ${x + w - 6} ${H - 15}V${H - 1}Z" fill="#d9dadb"/>`).join('')}`, edge(`M${W * .32} 5H${W * .68}`, 13)); };
    const MODELS = {
      airmax_litebeam_5ac: liteBeam, airmax_nanobeam_5ac: nano, airmax_powerbeam_5ac: power, airmax_powerbeam_5ac_620: power620, airmax_nanostation_5ac: ns5, airmax_nanostation_5ac_loco: loco5, airmax_liteap_gps: lap,
      airmax_nanostation_m5: () => stationM('airMAX NanoStation M5 / M2', 'ib-am5', 344, 1165, 3.96, [128, 104], 74, 998, [[107, 29], [208, 29]]), airmax_nanostation_m5_loco: () => stationM('airMAX NanoStation M5 loco / M2 loco', 'ib-aml', 526, 1147, 7.12, [180, 150], 117, 890, [[156, 50]]),
    };
    const SIDES = { airmax_litebeam_5ac: liteBeamSide, airmax_nanobeam_5ac: nanoSide, airmax_powerbeam_5ac: powerSide, airmax_powerbeam_5ac_620: power620Side };

    /* ---- the scene: far end of the link on the left (several for point to multipoint), the wired side on the right, the services of the radio below ---- */
    // option → sensor of the airOS integration (its translation key). The last ones have no tile, only their place in the drawing
    const KEYS = { download: 'wireless_throughput_rx', upload: 'wireless_throughput_tx', capacity_down: 'wireless_polling_dl_capacity', capacity_up: 'wireless_polling_ul_capacity', distance: 'wireless_distance', frequency: 'wireless_frequency', ssid: 'wireless_essid', antenna_gain: 'wireless_antenna_gain', uptime: 'host_uptime', cpu: 'host_cpuload',
      network_role: 'host_netrole', radio_role: 'wireless_role', radio_mode: 'wireless_mode', dhcp_client: 'dhcp_client', dhcp_server: 'dhcp_server', dhcp6_server: 'dhcp6_server', pppoe: 'pppoe', port_forwarding: 'port_forwarding' };
    const CAP = { capacity_down: '↓', capacity_up: '↑' }; // short names of their tiles
    const TILES = { capacity_down: 'download-network-outline', capacity_up: 'upload-network-outline', distance: 'map-marker-distance', frequency: 'sine-wave', ssid: 'access-point-network', antenna_gain: 'satellite-uplink' }, TAGS = { dhcp_client: ['DHCP', 'M3.4 -4V2M.6 -.6L3.4 2.4L6.2 -.6'], dhcp_server: ['DHCP', 'M3.4 4V-2M.6 .6L3.4 -2.4L6.2 .6'], dhcp6_server: ['DHCPv6', 'M3.4 4V-2M.6 .6L3.4 -2.4L6.2 .6'], pppoe: ['PPPoE', 'M0 0H6.8M1.6 -2.6L-.6 0L1.6 2.6M5.2 -2.6L7.4 0L5.2 2.6'], port_forwarding: ['', 'M-2 -3.4V3.4M1 0H8.6M6 -2.8L8.8 0L6 2.8'] };
    const dishIcon = 'M-6.4 -10.4A12.4 12.4 0 0 0 7.6 3.6ZM-.4 -4.4L6.6 -11.4M0 2.4L-4.6 13H7L3.2 3.8';
    const SVG = (label, m, c, esc, chip) => {
      const [bx, by, bw, bh] = m.box, mid = by + bh / 2, k = bw / m.pw, tags = Object.keys(TAGS).filter((t) => c['entity_' + t]), W = (t) => (TAGS[t][0] ? TAGS[t][0].length * 6.6 + 22 : 24), all = tags.reduce((s, t) => s + W(t) + 5, -5);
      let x = 150 - all / 2; const a = 50, b = bx - 3, at = (a + b) / 2, e = bx + bw + 3;
      return `
<svg viewBox="0 0 300 ${tags.length ? 208 : 184}" role="img" aria-label="${esc(label)}" class="air" text-rendering="geometricPrecision">
 <defs>${lin('ib-apole', [[0, '#7c868f'], [.3, '#c9d0d6'], [.55, '#dde2e6'], [1, '#79838c']])}</defs>
 <g class="net"><path class="line dn" d="M${a} ${mid - 3.5}H${b}"/><path class="line up" d="M${b} ${mid + 3.5}H${a}"/><path class="line" stroke="var(--secondary-text-color)" d="M${e} ${mid}H246"/>
  <g class="lk"><path class="pk dn" d="M${a} ${mid - 3.5}H${b}"/><path class="pk up" d="M${b} ${mid + 3.5}H${a}"/><path class="pk dn" d="M${e} ${mid - 3.5}H246"/><path class="pk up" d="M246 ${mid + 3.5}H${e}"/></g>
  <g class="arc st" transform="translate(${a} ${mid}) rotate(90)"><path d="M-6 -3q6 -5 12 0"/><path d="M-10 -7q10 -9 20 0"/><path d="M-14 -11q14 -13 28 0"/></g><g class="arc ap" transform="translate(${b} ${mid}) rotate(-90)"><path d="M-6 -3q6 -5 12 0"/><path d="M-10 -7q10 -9 20 0"/><path d="M-14 -11q14 -13 28 0"/></g>
  <text class="gen" id="ibdist" x="31" y="${mid - 41}"></text><text class="gen fr" id="ibfreq" x="31" y="${mid + 47}"></text>
  <g class="far"><path class="fd m" transform="translate(16 ${mid - 23}) scale(.72)" d="${dishIcon}"/><path class="fd" transform="translate(30 ${mid})" d="${dishIcon}"/><path class="fd m" transform="translate(16 ${mid + 22}) scale(.72)" d="${dishIcon}"/></g>
  <g class="bars" transform="translate(9 ${mid + 16}) scale(.8)">${[5, 9, 13, 17].map((h, i) => `<rect class="b${i + 1}" x="${21 + i * 5}" y="${20 - h}" width="3.6" height="${h}" rx="1"/>`).join('')}<path class="nosig" d="M24 8l9 9m0 -9l-9 9"/></g>
  <path class="cut" d="M${at - 7} ${mid - 7}L${at + 7} ${mid + 7}M${at + 7} ${mid - 7}L${at - 7} ${mid + 7}"/>
  <g class="role" transform="translate(268 ${mid})"><g class="r-none"><rect class="dev" x="-14" y="-12" width="18" height="12" rx="1.5"/><rect class="dev" x="-17" y="1" width="24" height="2.4" rx="1"/><rect class="dev" x="10" y="-9" width="8" height="14" rx="2"/></g>
   <g class="r-bridge"><rect class="nrb" x="-17" y="-10.5" width="34" height="21" rx="4"/><path class="nra" d="M-11 -3.6H9M5.6 -7L9.4 -3.6M11 3.6H-9M-5.6 7L-9.4 3.6"/></g><g class="r-router"><circle class="nrb" r="15.5"/><path class="nra" d="M-3 0H-11.4M-5.6 -3L-2.6 0L-5.6 3M3 0H11.4M5.6 -3L2.6 0L5.6 3M0 -3V-11.4M-3 -8.8L0 -11.8L3 -8.8M0 3V11.4M-3 8.8L0 11.8L3 8.8"/></g><g class="r-na"><rect class="nrb" x="-17" y="-10.5" width="34" height="21" rx="4"/><path class="nra" d="M-6 0H6"/></g></g></g>
 <g class="box"><ellipse class="umsh soft" cx="${m.pole.toFixed(1)}" cy="180" rx="${(m.mast * 1.5).toFixed(1)}" ry="2.6"/><rect class="pole" x="${(m.pole - m.mast / 2).toFixed(1)}" y="${(by + bh * .42).toFixed(1)}" width="${m.mast.toFixed(1)}" height="${(180 - by - bh * .42).toFixed(1)}" fill="url(#ib-apole)"/>
  <g transform="translate(${bx.toFixed(2)} ${by.toFixed(2)}) scale(${k.toFixed(5)})"><g class="photo">${m.svg}</g>${m.led}</g></g>
 ${tags.map((t) => { const w = W(t), g = `<g class="tg" data-k="${t}" transform="translate(${x.toFixed(1)} 188)"><title></title><rect width="${w}" height="17" rx="8.5"/>${TAGS[t][0] ? `<text x="7" y="12.2">${TAGS[t][0]}</text>` : ''}<path class="ta" transform="translate(${w - (TAGS[t][0] ? 13 : 15.4)} 8.5)" d="${TAGS[t][1]}"/><path class="sx" d="M4 14.5L${w - 4} 2.5"/></g>`; x += w + 5; return g; }).join('')}
 ${chip}
</svg>`;
    };
    // names as the radios and the shop write them, with their part numbers
    const ALIAS = Object.fromEntries(Object.entries({ litebeam_5ac: 'litebeam5ac litebeamac lbe5acgen2', nanobeam_5ac: 'nanobeam5ac nanobeamac nbe5acgen2', powerbeam_5ac: 'powerbeam5ac powerbeamac pbe5acgen2', powerbeam_5ac_620: 'powerbeam5ac620 powerbeamac620 pbe5ac620', nanostation_5ac: 'nanostation5ac nanostationac ns5ac', nanostation_5ac_loco: 'nanostation5acloco nanostationloco5ac nanostationacloco loco5ac', liteap_gps: 'liteapgps litegps lapgps', nanostation_m5: 'nanostationm5 nanostationm2 airmaxnanostationm5 airmaxnanostationm2 nsm5 nsm2', nanostation_m5_loco: 'nanostationm5loco nanostationm2loco nanostationlocom5 nanostationlocom2 airmaxnanostationm5loco airmaxnanostationm2loco locom5 locom2' }).flatMap(([k, v]) => v.split(' ').map((n) => [n, 'airmax_' + k])));
    // the entities of the radio that `id` belongs to, as options of the card
    const find = (h, id) => {
      const reg = (h && h.entities) || {}, me = reg[id]; if (!me || me.platform !== 'airos' || !me.device_id) return null;
      const all = Object.values(reg).filter((e) => e.device_id === me.device_id && e.platform === 'airos'), one = (f) => (all.find(f) || {}).entity_id, r = {};
      for (const [k, t] of [...Object.entries(KEYS).map(([k, t]) => [k, (e) => e.translation_key === t]), ['firmware', (e) => /^update\./.test(e.entity_id)], ['reboot', (e) => /^button\./.test(e.entity_id)]]) { const i = one(t); if (i) r['entity_' + k] = i; }
      return r;
    };
    const css = `
.air .arc path{fill:none;stroke:var(--wifi);stroke-width:1.8;stroke-linecap:round;opacity:0}.air .arc{display:none}.online.apx .arc.ap,.online.stx .arc.st{display:inline}.online:not(.nolink) .arc path{animation:ibwave 2.2s ease-out infinite;opacity:.6}.noanim.online:not(.nolink) .arc path{opacity:.75}.air .arc path:nth-child(2){animation-delay:.35s!important}.air .arc path:nth-child(3){animation-delay:.7s!important}
.fd{fill:none;stroke:var(--secondary-text-color);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:.7}.online:not(.nolink) .fd{stroke:var(--dn);opacity:.95}.fd.m{display:none}.ptmp .fd.m{display:inline}.offline .fd,.nolink .fd{stroke:var(--ib-alert)}
.air .gen{font-size:12px}.air .fr{font-weight:500;fill:var(--secondary-text-color);font-size:10.5px}
.nolink .cut{opacity:1}.nolink .lk{display:none}.nolink .badge{background:color-mix(in srgb,var(--ib-alert) 22%,transparent);color:var(--ib-alert)}
.role>g{display:none}.r0 .r-none,.rbr .r-bridge,.rro .r-router,.rna .r-na{display:inline}.nrb{fill:color-mix(in srgb,var(--wifi) 16%,transparent);stroke:var(--secondary-text-color);stroke-width:1.8}.nra{fill:none;stroke:var(--secondary-text-color);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.online .nrb,.online .nra{stroke:var(--wifi)}.online.rro .role{--wifi:#2fb38c}
.pole{opacity:.75}.dead .pole{filter:brightness(.45)}
.tg rect{fill:none;stroke:var(--secondary-text-color);stroke-width:1.3;opacity:.55}.tg text{font:600 10px/1 system-ui,-apple-system,sans-serif;fill:var(--secondary-text-color)}.ta,.sx{fill:none;stroke:var(--secondary-text-color);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.sx{opacity:0}.tg.on rect{fill:#1f9d55;stroke:#1f9d55;opacity:1}.tg.on text{fill:#fff}.tg.on .ta{stroke:#fff}.tg.na{opacity:.45}.tg.na rect{stroke-dasharray:2.5 2.5}.tg.off .sx{opacity:.6;stroke-width:1.2}.tg.off :is(text,.ta){opacity:.6}.offline .tg,.unavailable .tg{opacity:.4}
`;
    return { MODELS: Object.fromEntries(Object.entries(MODELS).map(([k, f]) => [k, SIDES[k] ? { ...f(), side: SIDES[k]() } : f()])), KEYS, CAP, TILES, TAGS, ALIAS, find, SVG, css };
  })();
  /* rack gateways (442 × 44 mm), straight from the front, after the dimensions and front pictures of store.ui.com. Their options are explained above DESK in poe-switch.js.
     wan: the ports with the globe of an internet line · bays: doors of the drive bays [from, to], their light */
  const GSLOT = [36.6, 114.1, 191.6, 269, 346.4].map((x) => [x, 74.5]), INK = '#33363a', cage = (x, y, w = 15) => [+(x - w / 2).toFixed(2), y, w, 25.7];
  const sfs = (n, x, y, ny, o) => [n, 1, 2, x, y + .5, 15.1, { stack: 1, y2: +(y + 16).toFixed(2), ny, ny2: ny + 30.5, n: 2.9, ...o }], fast = { pale: 1, big: 20.3, m: 4.8 };
  const gate = (o) => ({ ...UFR.STEEL, size: [442.4, 43.7], sy: 2.2, blind: '#4b4e51', disc: 1, glass: '#04041d', slots: GSLOT, lcd: [5.2, 9.4, 23.1], reset: [427.5, 37.1], ...o, art: (o.art || '') + (o.bays || []).map((b, i) => bay(b, i, o)).join('') });
  // drive bay: frame, door with its latch and light; the light, a mark and the reading on the door follow Home Assistant
  const bay = ([a, b, lx, no], i, { gap, latch }) => { const y = 21.3, w = b - a; return `<rect x="${a - 2.6}" y="6.8" width="${w + 3.9}" height="28.8" rx=".5" fill="${gap || '#111315'}"/><g class="bay" data-i="${i}"><rect class="door" x="${a}" y="7.5" width="${w}" height="27.4" rx=".6" fill="url(#ib-uface)" stroke="#8a8d90" stroke-width=".25"/><path d="M${a + .7} 8.1H${b - .7}" stroke="#fff" stroke-width=".3" opacity=".5"/><rect class="tint" x="${a}" y="7.5" width="${w}" height="27.4" rx=".6"/>
      <rect x="${a - 2.3}" y="7.2" width="1.2" height="28" rx=".4" fill="${latch || '#5a5c60'}"/><circle class="dl" cx="${lx}" cy="${y}" r=".9"/><circle class="dh" cx="${lx}" cy="${y}" r="2.7"/>
      <g class="ds" transform="translate(${lx - 3} ${y})"><path class="s-bad" d="M0 -7.6L8.4 6.6H-8.4ZM0 -2.4V1.9M0 4V4.2"/><path class="s-na" d="M-5 -5L5 5M5 -5L-5 5"/><path class="s-unk" d="M-3 -3.4A3.2 3.2 0 1 1 0 1V2.8M0 5.8V6"/></g>
      <g class="rd" data-x="${a}" data-w="${w}"></g></g>${no ? UFR.mark(no, 39.6, 2.6, i + 1, INK) : ''}`; };
  const udm = (o) => gate({ wan: [9, 10], fr: [[308, 8.3, 63.9, 25.5], [386.5, 20.1, 16.7, 13.8], cage(413.4, 8.1)], ...o,
    ports: [[1, 4, 2, 316.3, 8.8, 15.78, { s: .95, l: 2, y2: 33.5, ny: 6.85, ny2: 37.2, n: 2.9, ...o.g }], [9, 1, 1, 394.9, 20.8, 16.7, { s: 1.02, l: 1, ny: 37.2, n: 2.9 }], sfs(10, 413.4, 8.1, 6.7, {})] });
  // Shadow Mode: the plate around port 2
  const shadow = (x, w) => `<path fill-rule="evenodd" d="M${x} 21.3h${w}v16.1h-${w}ZM${x + .5} 21.3h${w - 1}v12.4h-${w - 1}Z" fill="#2553a8"/>${UFR.mark(x + w / 2, 36.3, 1.9, 'Shadow Mode', '#fff')}`;
  const pairs = (c, y, g) => c.map((x, i) => [1 + i * 2, 1, 2, x, y + .5, 17.6, { s: 1, l: i ? 4 : 1, y2: y + 25, ny: y - 1.7, ny2: y + 28, n: 2.9, ...(i ? {} : g) }]), plate = '#8f9193';
  const efg = (art, o) => gate({ face: ['#bcbdbf', '#b4b5b7'], met: ['#a0a2a5', '#929497'], edge: '#838486', gloss: 1, wan: [1, 5], third: 3, reset: [427.4, 33.3], fr: [[366.8, 9.4, 16.9, 25.7], cage(394.7, 9.4, 14.8), cage(413.3, 9.4)],
    ports: [...pairs([375.2], 9.5, { ny: 8, ny2: 37.8 }), sfs(3, 394.7, 9.4, 8, { ny2: 37.8 }), sfs(5, 413.3, 9.4, 8, { ...fast, ny2: 37.8, big: 21.2 })], art: `${UFR.name(...art, INK)}${UFR.dark(366.8, 38.8, 16.9, '2.5G', plate)}${UFR.dark(387.3, 38.8, 14.8, '10G', plate)}${UFR.dark(405.8, 38.8, 15, '25G', plate)}`, ...o });
  const quad = (x) => [[15, 1, 2, x, 8.6, 19], [17, 1, 2, x + 19, 8.6, 19]].map((p) => [...p, { stack: 1, of: 'q', solo: 1, m: 6.75, big: 19.6, y2: 24.2, ny: 6.5, ny2: 36.3, n: 2.8 }]);
  // USG-PRO-4: one plate, 484 mm wide with its ears. WAN 1 and SFP 1 are one port, WAN 2 and SFP 2 too: the socket that is not in use stays empty
  const EARS = [5.6, 466.9].flatMap((x) => [2.5, 34.6].map((y) => [x, y])), old = { tone: 'old', met: ['#b9b7b2', '#8f8d88'], lcd: undefined, slots: undefined, disc: 0 }, say = (x, y, t, s, a = 'start') => UFR.mark(x, y, s, t, INK, a);
  const socket = (x, y, w = 16.6, h = 13.8) => `<g transform="translate(${x - w / 2} ${y})"><rect width="${w}" height="${h}" rx=".35" fill="url(#ib-ufmet)" stroke="#0d0e0f" stroke-width=".32"/><path d="M1.6 3.9H4.4V1.2H${w - 4.4}V3.9H${w - 1.6}V${h - 1.7}H1.6Z" fill="#131415"/><path d="M1.2 1.2H4V3.2H1.2ZM${w - 4} 1.2H${w - 1.2}V3.2H${w - 4}Z" fill="#8f9091"/><path d="M3 ${h - 4}H${w - 3}V${h - 2.2}H3Z" fill="#2a2b2c"/></g>`;
  const usgPro = gate({ ...old, size: [484, 44], r: 2.4, ears: EARS, face: ['#c6c7c7', '#bfc0c0'], grad: [[0, '#dcdddd'], [.05, '#c8c9c9'], [.94, '#bebfbf'], [1, '#939494']], led: ['ring', 24, 9.3, 25.1, 1.8, 2], reset: undefined, wan: [3, 4], third: 2, names: ['LAN1', 'LAN2', 'WAN1', 'WAN2'],
    fr: [[250.1, 13.8, 16.6, 13.9], [278.1, 13.8, 16.6, 13.9], [306.1, 13.8, 16.6, 13.9], [334.1, 13.8, 16.6, 13.9]],
    ports: [[1, 2, 1, 258.4, 14.8, 28, { s: .98, l: 2, ny: 31.7, n: 2.9 }], ...[395.6, 419.4].map((x, i) => [3 + i, 1, 1, 314.4 + i * 28, 14.8, 28, { s: .98, l: 2, ny: 31.7, n: 2.9, combo: [x, 18, 1], far: 1 }])],
    art: `<rect x="25.6" y="10.9" width="21.9" height="21.9" rx="1" fill="#c9caca"/>${socket(99.2, 13.9)}${say(99.2, 31.7, 'CONSOLE', 2.9, 'middle')}<rect x="118.9" y="13.3" width="7.5" height="14.7" rx=".5" fill="url(#ib-ufmet)" stroke="#0d0e0f" stroke-width=".3"/><path d="M120.2 14.8H125.2V26.6H120.2Z" fill="#2c2c2a"/><path d="M120.7 15.3H122.2V26.1H120.7Z" fill="#e9e9e6"/><path d="M123.2 17.2h1v1.3h-1zM123.2 19.6h1v1.3h-1zM123.2 22h1v1.3h-1zM123.2 24.2h1v1.3h-1z" fill="#6b6b66"/><path d="M122.6 33V29.9M122.6 32.3L121.4 31.3V30.7M122.6 31.8L123.8 30.9V30.4" fill="none" stroke="${INK}" stroke-width=".35"/><path d="M122 30h1.2l-.6 -1z" fill="${INK}"/><circle cx="122.6" cy="33.2" r=".5" fill="${INK}"/>
      ${say(155.5, 21.7, 'SECURITY', 2.1)}${say(155.5, 23.9, 'GATEWAY', 2.1)}<rect x="167.4" y="20.2" width="5.6" height="3.7" rx=".5" fill="${INK}"/>${UFR.mark(170.2, 23, 2.6, 'PRO', '#d6d7d7')}
      <path d="M314.4 12.2V9.3H402.8V11.2M342.4 32.5V34.4H426.7V32.5" fill="none" stroke="${INK}" stroke-width=".3"/>${UFR.key(355.9, 12.9, 1.3, [[0, 1, 'SPEED', [['#f0f0f0', 'DOWN'], ['#f0a94a', '10/100'], ['#8cc63f', '1000']]]], INK, 1.05)}
      <path d="M384.3 14.7h5.4v2.9h-5.4z" fill="none" stroke="${INK}" stroke-width=".25"/><rect x="386.5" y="12.8" width="1" height="1" fill="${INK}"/>${say(389.6, 20.2, 'SPEED', 1.75, 'end')}${[['#f0f0f0', 'DOWN'], ['#f0a94a', '10/100'], ['#8cc63f', '1000']].map(([c, t], i) => `<rect x="386.9" y="${21.3 + i * 2.45}" width="2.8" height="1.4" rx=".25" fill="${c}" stroke="${INK}" stroke-width=".12"/>${say(385.9, 22.7 + i * 2.45, t, 1.8, 'end')}`).join('')}
      ${say(403, 32.3, 'SFP1', 2.9, 'middle')}${say(426.8, 32.3, 'SFP2', 2.9, 'middle')}<circle cx="445" cy="23.2" r=".95" fill="#17191a"/>${say(448.6, 24, 'RESET', 2)}` });
  // USG-XG-8: its wide screen shows one field per port; the light of an SFP+ port is its field there. Port 9 here is the socket with the number 0
  const FIELD = { 1: [57.9, 12.1], 2: [57.9, 23.2], 3: [77.2, 12.1], 4: [77.2, 23.2], 5: [96.7, 12.1], 6: [96.7, 23.2], 7: [116, 12.1], 8: [116, 23.2], 9: [135.4, 23.2] }, tile = (n) => [...FIELD[n], 18.8, 10.7];
  const HEX = [0, 28.07, 56.14, 84.2, 112.3].flatMap((d) => [[279, 11.3], [282.6, 9.5]].flatMap(([x, y]) => [0, 1, 2, 3, 4, 5].map((i) => `M${(x + d).toFixed(1)} ${(y + i * 4.14 - 1.72).toFixed(2)}l1.5 .86v1.72l-1.5 .86 -1.5 -.86v-1.72z`))).join(''); // air holes between the cages, on the EdgeRouter Infinity too
  const usgXg = gate({ ...old, face: ['#dddede', '#d3d4d4'], edge: '#8f9191', met: ['#b4b5b6', '#8d8f90'], led: ['ring', 4.2, 9.1, 25.2, 1.5, 2], reset: undefined, wan: [1, 2], third: 3, names: [1, 2, 3, 4, 5, 6, 7, 8, 0], fr: [294.8, 322.7, 351, 378.9].map((x) => [x - 7.5, 7.6, 15, 25.4]).concat([[399.9, 19.5, 16.7, 13.8]]),
    ports: [...[294.8, 322.7, 351, 378.9].map((x, i) => [1 + i * 2, 1, 2, x, 8, 28, { stack: 1, y2: 23.3, ny: 6.1, ny2: 38.2, n: 3, tile }]), [9, 1, 1, 408.3, 20.4, 22, { s: .98, l: 2, ny: 38.2, n: 3, tile }]],
    art: `<rect x="5.6" y="10.5" width="22.4" height="22.4" rx="1" fill="#e2e3e3"/><rect x="56.7" y="6.8" width="118.9" height="28.1" rx=".4" fill="#18191b" stroke="#5d6062" stroke-width=".3"/><g class="lcd"><path d="M57.9 7.7H96V11.2H57.9Z" fill="#2aa5a5"/><path d="M96.7 7.7H134.8V11.2H96.7Z" fill="#4accdf"/><path d="M135.4 7.7H174.4V22.8H135.4Z" fill="#3a3435"/><path d="M155.2 23.2H174.4V33.9H155.2Z" fill="#3dbb6e"/>${UFR.mark(156.9, 26.6, 2.7, 'USG-XG', '#fff', 'start')}<g fill="none" stroke="#dfe6e6" stroke-width=".8"><circle cx="142" cy="12.9" r="1.9"/><path d="M138.2 19.6q.4 -3.6 3.8 -3.6t3.8 3.6"/></g><path d="M156.9 30.6H168" stroke="#fff" stroke-width=".9" stroke-dasharray="1.4 .5" opacity=".8"/><text id="ibup" x="172.2" y="18.2" text-anchor="end" fill="#fff" font-family="system-ui,-apple-system,sans-serif" font-weight="600" font-size="8.4"></text></g>
      <path d="M57 7.1H112L96 34.6H57Z" fill="#fff" opacity=".04"/><rect x="225.6" y="31.1" width="15.2" height="2.5" rx=".4" fill="#1b1c1d"/><path d="M226.2 33.2H240.2" stroke="#8d9091" stroke-width=".3"/><path d="M231.7 36.4h2.6l.8 .8v2.4h-3.4zM232.7 38h1.4M233.4 37.3v1.4" fill="none" stroke="${INK}" stroke-width=".25"/>
      <rect x="245.1" y="18.2" width="8.4" height="15.4" rx=".8" fill="#9b9d9e" stroke="#2a2b2c" stroke-width=".5"/><rect x="246.6" y="19.9" width="5.4" height="12" fill="#0f1b3c"/><path d="M249.4 20.4H251.1V31.4H249.4Z" fill="#3d9bee"/><path d="M249.3 40V36.6M249.3 39.2L248 38.2V37.5M249.3 38.6L250.6 37.7V37.1" fill="none" stroke="${INK}" stroke-width=".35"/><path d="M248.7 36.8h1.2l-.6 -1z" fill="${INK}"/>${socket(266, 19.5, 17)}${say(266, 38.1, 'CONSOLE', 2.6, 'middle')}
      <path d="${HEX}" fill="#151617"/>${[286.4, 342.3].map((x) => `<rect x="${x}" y="2.3" width="46" height="37.2" rx="1.6" fill="none" stroke="#a9acad" stroke-width=".3"/>`).join('')}
      <rect x="422.9" y="8.2" width="9.8" height="25.4" rx=".7" fill="#e3e4e4" stroke="#b3b5b6" stroke-width=".35"/><circle cx="427.8" cy="29.2" r=".95" fill="#17191a"/>${say(427.8, 38, 'RESET', 2.3, 'middle')}` });
  /* EdgeRouters (EdgeOS), after the front pictures of their quick start guides (dl.ui.com) and of store.ui.com, sizes from the guides. Ports are counted from 0, as eth0 …
     Home Assistant cannot tell the PoE of a port, so the PoE light stays dark. The X models have their lights on the top: here they glow on the upper edge, each above its true place */
  const ERW = '#eceded', ERG = '#a3a6a9', GRN = '#4fe85a', er = (o) => ({ ...UFR.STEEL, size: [229, 31.1], r: .7, tone: 'night', kind: 'er', eth: true, sysc: '#f4fbff', disc: 0, lcd: undefined, slots: [], blind: '#3f4245', met: ['#c9c9c6', '#a3a3a0'], face: ['#2e2e2f', '#272728'], grad: [[0, '#4a4a4b'], [.05, '#363637'], [.12, '#2e2e2f'], [.9, '#282829'], [1, '#1c1c1d']], wan: [0, 1], third: 2, fh: 1.4, ...o });
  const erT = (x, y, t, s = 2.4, c = ERW, a = 'middle') => UFR.mark(x, y, s, t, c, a), erBox = (x, y, w = 16.2, h = 13.3) => [+(x - w / 2).toFixed(2), y, w, h], hole = (x, y) => `<circle cx="${x}" cy="${y}" r=".9" fill="#0b0b0c" stroke="#4a4b4d" stroke-width=".2"/>`;
  const erName = (x, y, s, t) => `<text x="${x}" y="${y}" font-family="system-ui,-apple-system,sans-serif" font-size="${s}" font-weight="600" fill="${ERW}"><tspan font-style="italic">Edge</tspan>Router${t && ` ${t}`}</text>`;
  const erUsb = (x, y, blue = 1, h = 14.4) => `<rect x="${x - 3.6}" y="${y}" width="7.2" height="${h}" rx="1.1" fill="#c3c5c7" stroke="#0c0c0d" stroke-width=".5"/><rect x="${x - 2.8}" y="${y + .9}" width="5.6" height="${h - 1.8}" rx=".4" fill="${blue ? '#152a63' : '#17181a'}"/><rect x="${x + (blue ? .1 : -2)}" y="${y + 1.4}" width="${blue ? 1.9 : 1.6}" height="${h - 2.8}" fill="${blue ? '#2f8df0' : '#e4e5e6'}"/><path d="M${x + (blue ? -1.9 : 1)} ${y + 3}v1.4m0 1.3v1.4m0 1.3v1.4" stroke="${blue ? '#c98a4a' : '#b98a55'}" stroke-width=".7"/>`;
  const erTrident = (x, y, c = ERW, turn = '') => `<g transform="translate(${x} ${y})${turn}" fill="none" stroke="${c}" stroke-width=".32"><path d="M0 2.2V-1.8M0 1.4L-1.1 .5V-.2M0 .8L1.1 0V-.8"/><path d="M-.6 -1.7h1.2l-.6 -1z" fill="${c}" stroke="none"/><circle cy="2.3" r=".5" fill="${c}" stroke="none"/></g>`;
  const erKey = (x, y, side, t, rows, s = 1.05) => UFR.key(x, y, s, [[0, side, t, rows]], ERW, .6), LK = [['none', 'DOWN'], ['#f07a22', '10/100'], ['#8cc63f', '1000']];
  // the same key in one line, under the sockets of the ER-10X and ER-12
  const erLine = (x, side, t, rows) => { let at = x + 5.4 + t.length * 1.32; return `<path d="M${x} 24.7h1.1v-.5h1.4v.5h1.1v2h-3.6z" fill="none" stroke="${ERW}" stroke-width=".25"/><rect x="${x + (side ? 2 : .2)}" y="24.75" width="1.4" height=".7" fill="${ERW}"/>${erT(x + 4.2, 26.6, t, 1.8, ERW, 'start')}${rows.map(([c, n]) => { const a = at; at += 5 + n.length * 1.3; return `<rect x="${a.toFixed(1)}" y="25.1" width="2.7" height="1.4" rx=".25" fill="${c}" stroke="${ERW}" stroke-width=".2"/>${erT(+(a + 3.4).toFixed(1), 26.6, n, 1.8, ERW, 'start')}`; }).join('')}`; };
  const vents = (a, b) => `<path d="${Array.from({ length: Math.round((b - a) / 2.705) + 1 }, (_, i) => `M${(a + i * 2.705 - .72).toFixed(2)} 4.4a.72 .72 0 1 0 1.44 0a.72 .72 0 1 0 -1.44 0Z`).join('')}" fill="#0a0a0b"/>`, erCage = ['#5d6064', '#17181a', '#8b8f94'];
  const eth = (n) => 'eth' + n, erMid = { foot: [[16.7, 12.4], [198.5, 12.4]] };
  const ER = {
    // 110 × 22 mm: the first socket takes PoE, the last one passes it on
    edgerouter_x: ['Ubiquiti EdgeRouter X', 5, 99, er({ size: [110, 22], r: .5, sysc: GRN, foot: [[9, 10], [91, 10]], fh: .7, face: ['#343436', '#2b2b2d'], grad: [[0, '#5b5c5e'], [.04, '#3b3b3d'], [.5, '#343436'], [1, '#262628']], led: [20.4, .15, 3.4, .95], fr: [17.3, 36, 54.9, 73.7].map((x) => erBox(x, 3.7, 15.3, 12.3)),
      ports: [17.3, 36, 54.9, 73.7, 92.7].map((x, i) => [i + 1, 1, 1, x, 4.5, 18.8, { s: .95, l: 7, ny: 19.6, n: i % 4 ? 2.5 : 2.25, white: i < 4, ink: (n) => (n > 3 ? '#2b2c2e' : ''), say: (n) => eth(n) + (i ? (i > 3 ? ' / PoE OUT' : '') : ' / PoE IN'), dot: (n) => [35.1 + n * 10.05, .62, 3.4, .95] }]),
      art: '<rect x="8" y="1.8" width="18.6" height="19" rx=".9" fill="none" stroke="#dcdddd" stroke-width=".3"/><rect x="83.4" y="1.8" width="18.6" height="19" rx=".9" fill="#d5d6d7"/><rect x="85.05" y="3.7" width="15.3" height="12.3" rx=".35" fill="url(#ib-ufmet)" stroke="#0d0e0f" stroke-width=".32"/>' })],
    // 142 × 23 mm
    edgerouter_x_sfp: ['Ubiquiti EdgeRouter X SFP', 6, 6, er({ size: [142, 23], r: .5, sysc: GRN, foot: [[10, 11], [121, 11]], fh: .7, face: ['#3a3b3c', '#323334'], grad: [[0, '#5e5f61'], [.04, '#414243'], [.5, '#3a3b3c'], [1, '#2b2c2d']], led: [40.4, .15, 3.4, .95], fr: [48.9, 67.9, 86.9, 105.8, 124.7].map((x) => erBox(x, 3.3, 16, 13)),
      ports: [[1, 5, 1, 48.9, 4.2, 18.95, { s: 1, l: 7, ny: 19.9, n: 2.5, dot: (n) => [65.1 + n * 10.05, .62, 3.4, .95] }], [6, 1, 1, 21.7, 6.4, 20, { cage: erCage, ny: 5.1, n: 2.5, dot: () => [55, .62, 3.4, .95] }]] })],
    // 229 × 31 mm: the lights stand in a row of their own
    edgerouter_4: ['Ubiquiti EdgeRouter 4', 4, 4, er({ ...erMid, led: [16.4, 15.2, 1.5], fr: [147.1, 166.1, 185.1].map((x) => erBox(x, 8.9)),
      ports: [[1, 3, 1, 147.1, 9.9, 19, { s: 1, l: 7, ny: 26.3, n: 2.8, white: 1, say: eth, dot: (n) => [54.7 + n * 5.5, 15.1, 1.7, 1.7] }], [4, 1, 1, 203.6, 12.2, 17, { cage: erCage, ny: 26.3, n: 2.8, white: 1, say: eth, dot: () => [76.7, 15.1, 1.7, 1.7] }]],
      art: `${vents(111.5, 208.9)}${erName(28.4, 7.8, 5.2, '4')}${[0, 1, 2].map((n) => erT(54.7 + n * 5.5, 19.4, n, 2.6)).join('')}${erT(76.7, 19.4, 3, 2.6)}${erT(81.3, 13.4, 'LINK', 1.8, ERW, 'start')}${[['none', 'DOWN'], ['#f07a22', '100'], ['#5fc24a', '1000']].map(([c, t], i) => `<circle cx="79.6" cy="${15.2 + i * 2.25}" r=".7" fill="${c}"${i ? '' : ` stroke="${ERW}" stroke-width=".25"`}/>${erT(81.3, 15.9 + i * 2.25, t, 1.8, ERW, 'start')}`).join('')}${socket(118, 8.9, 16.2, 13.3)}${erT(118, 26.3, 'CONSOLE', 2.6)}${erUsb(132.7, 8.4)}${erTrident(132.7, 25.6)}<rect x="214.8" y="2.7" width="10.2" height="25.6" rx=".5" fill="none" stroke="#47484a" stroke-width=".3"/>${erT(219.7, 22.2, 'RESET', 2)}${hole(219.7, 24.7)}` })],
    edgerouter_6p: ['Ubiquiti EdgeRouter 6P', 6, 6, er({ ...erMid, face: ['#3b3b3c', '#343435'], grad: [[0, '#58585a'], [.05, '#444445'], [.12, '#3b3b3c'], [.9, '#353536'], [1, '#262627']], met: ['#8f9194', '#7c7e81'], led: [16.7, 15.4, 1.5], fr: [109.1, 128.1, 147.1, 166.1, 185.1].map((x) => erBox(x, 8.9)),
      ports: [[1, 5, 1, 109.1, 9.9, 19, { s: 1, l: 7, ny: 25.9, n: 2.5, dot: (n) => [29.6 + n * 5.5, 18.1, 1.5, 1.5] }], [6, 1, 1, 203.5, 12.2, 17, { cage: erCage, ny: 25.9, n: 2.5, dot: () => [62.7, 18.1, 1.5, 1.5] }]],
      art: `${vents(73.8, 208.9)}${erT(16.7, 20.3, 'EdgeRouter', 2.75, ERG)}${[0, 1, 2, 3, 4].map((n) => `<circle cx="${29.6 + n * 5.5}" cy="12.6" r=".75" fill="#5a5d61"/>${erT(29.6 + n * 5.5, 22, n, 2.2, ERG)}`).join('')}${erT(62.7, 22, 5, 2.2, ERG)}${[[54.4, 11, 'PoE', [['#8b8e91', 'OFF'], ['#6fd65a', '24V'], ['#22b4d8', '24V-4']]], [65.3, 16.5, 'LINK', [['#8b8e91', 'DOWN'], ['#f07a22', '10/100'], ['#6fd65a', '1G']]]].map(([x, y, t, l]) => erT(x + 1.2, y, t, 1.75, ERG, 'start') + l.map(([c, n], i) => `<circle cx="${x}" cy="${(y + 1.6 + i * 2.2).toFixed(1)}" r=".65" fill="${c}"/>${erT(x + 1.2, +(y + 2.2 + i * 2.2).toFixed(1), n, 1.75, ERG, 'start')}`).join('')).join('')}${socket(81, 8.9, 16.2, 13.3)}${erT(81, 25.9, 'CONSOLE', 2.2, ERG)}${erUsb(95.4, 7.9)}${erTrident(95.4, 25.2, ERG, ' rotate(90)')}<path d="M220.8 21.3a1.25 1.25 0 1 1 .1 -1M221.4 19.3l-.4 1.1 -1.1 -.4" fill="none" stroke="${ERG}" stroke-width=".3"/>${hole(219.8, 24.6)}` })],
    // 268 × 31 mm
    ...Object.fromEntries([['10x', '10X'], ['12', '12'], ['12p', '12P']].map(([k, t]) => { const sfp = k !== '10x', p = k === '12p', X = [61.8, 204.9];
      return ['edgerouter_' + k, ['Ubiquiti EdgeRouter ' + t, sfp ? 12 : 10, sfp ? 11 : 99, er({ size: [268.1, 31.1], foot: [[33.4, 12.6], [220.4, 12.6]], led: [16.5, 14.9, 1.35], fr: [erBox(X[0], 8.4, 15.9), [69.9, 8.4, 64, 13.3], [133.9, 8.4, 63, 13.3], erBox(X[1], 8.4, 15.9)],
        ports: [[1, 1, 1, X[0], 9.3, 15.9, { s: .98, l: 4, ny: 6.3, n: 2.7, white: 1 }], [2, 8, 1, 78.2, 9.3, 15.72, { s: .98, l: p ? 4 : 5, ny: 6.3, n: 2.7, white: 1 }], [10, 1, 1, X[1], 9.3, 15.9, { s: .98, l: 4, ny: 6.3, n: 2.7, white: 1 }], ...(sfp ? [[11, 2, 1, 223.7, 11.5, 17.8, { cage: erCage, ny: 5.4, n: 2.7, white: 1 }]] : [])],
        art: `${erT(32.5, 6.3, 'CONSOLE', 2.6)}${socket(32.5, 8.4, 16.1, 13.3)}${erTrident(47.2, 5.4, ERW, ' rotate(90) scale(.8)')}${erUsb(47.2, 7.8, sfp, 13.9)}${sfp ? `<path d="M${X[0]} 3.4V2.6q0 -.6 .6 -.6H${171.8}q.6 0 .6 .6V3.4" fill="none" stroke="${ERW}" stroke-width=".3"/>` : ''}${p ? '' : `<rect x="55.4" y="24" width="13.2" height="3.6" rx="1.2" fill="none" stroke="${ERW}" stroke-width=".3"/>${erT(62, 26.7, 'PoE IN', 2.3)}<rect x="198.3" y="24" width="13.2" height="3.6" rx="1.2" fill="#e8e9ea"/>${erT(204.9, 26.7, 'PoE OUT', 2.3, '#222324')}`}${erLine(100.5, 0, 'PoE', [['none', 'OFF'], ['#8cc63f', '24V']])}${erLine(134, 1, 'LINK', sfp ? LK : [['none', 'DOWN'], ['#8cc63f', '10/100/1000']])}${hole(257.3, 17.6)}${erT(257.3, 21.6, 'RESET', 2.1)}` })]]; })),
    // 200 × 30 mm with its feet; its power light is the right one of the console socket
    edgerouter_lite: ['Ubiquiti EdgeRouter Lite', 3, 99, er({ size: [200, 28], r: .3, sysc: GRN, foot: [[29, 8], [162.8, 8]], fh: 2, dome: 1, face: ['#383839', '#323233'], grad: [[0, '#4e4e50'], [.04, '#3a3a3b'], [1, '#2e2e2f']], led: [43.1, 7.6, 3.2, 1.9], fr: [82.4, 109.3, 136].map((x) => erBox(x, 7, 17.2, 13.4)),
      ports: [82.4, 109.3, 136].map((x, i) => [i + 1, 1, 1, x, 7.9, 26.8, { s: 1.03, l: 4, ny: 24, n: 2.6, white: 1, say: eth }]), art: `${socket(39.8, 7, 17.2, 13.4)}${erT(39.8, 24.1, 'CONSOLE', 2.5)}${erKey(147.9, 6.4, 1, 'LINK', LK)}${hole(183.9, 16.3)}${erT(183.7, 20.2, 'RESET', 2.2)}` })],
    edgerouter_poe: ['Ubiquiti EdgeRouter PoE', 5, 99, er({ size: [200, 28], r: .3, sysc: GRN, foot: [[30.3, 7], [162.8, 7]], fh: 2, dome: 1, face: ['#39393a', '#333334'], grad: [[0, '#4f4f51'], [.04, '#3b3b3c'], [1, '#2f2f30']], led: [24.9, 7.9, 3.2, 1.9], fr: [64, 85.4, 107.3, 129, 151].map((x) => erBox(x, 7.4, 16.2, 13)),
      ports: [64, 85.4, 107.3, 129, 151].map((x, i) => [i + 1, 1, 1, x, 8.3, 21.4, { s: .98, l: 4, ny: 24.8, n: 2.6, white: 1, say: eth }]), art: `${socket(21.7, 7.4, 16.2, 13)}${erT(21.7, 24.8, 'CONSOLE', 2.5)}<path d="M107.4 5.2V4q0 -.8 .8 -.8H150.2q.8 0 .8 .8V5.2" fill="none" stroke="${ERW}" stroke-width=".3"/>${erKey(46.6, 6.5, 0, 'PoE', [['none', 'OFF'], ['#f07a22', '48V'], ['#8cc63f', '24V']])}${erKey(162.6, 6.5, 1, 'LINK', LK)}${hole(183.9, 16.8)}${erT(183.7, 20.8, 'RESET', 2.2)}` })],
    // rack plates
    edgerouter_8: ['Ubiquiti EdgeRouter 8', 8, 99, er({ size: [484, 44], r: 1.4, kind: 'er wide', ears: [5.6, 464.6].flatMap((x) => [2.9, 34.4].map((y) => [x, y])), foot: [], face: ['#2f2f30', '#29292a'], grad: [[0, '#49494b'], [.03, '#333334'], [1, '#262627']], led: [442.8, 18, 1.4], fr: Array.from({ length: 8 }, (_, i) => erBox(136.3 + i * 28.82, 14.8, 15.8, 13)),
      ports: [[1, 8, 1, 136.3, 15.6, 28.82, { s: .98, l: 4, ny: 32.4, n: 2.7, white: 1, say: eth }]], art: `${erName(31.4, 23.8, 5.6, '')}${socket(88.2, 14.8, 15.8, 13)}${erT(88.2, 32.4, 'CONSOLE', 2.6)}${erUsb(112, 14, 0)}${erTrident(112, 31.7)}${erKey(351.6, 12.9, 1, 'LINK', LK)}${erT(448, 18.9, 'POWER', 2.2, ERW, 'start')}${hole(442.8, 24.2)}${erT(448, 25, 'RESET', 2.2, ERW, 'start')}` })],
    edgerouter_infinity: ['Ubiquiti EdgeRouter Infinity (ER-8-XG)', 9, 2, er({ third: 3, size: [442.4, 43.7], r: .9, kind: 'er wide', foot: [], face: ['#3b3b3b', '#343435'], grad: [[0, '#58585a'], [.03, '#404041'], [.5, '#3b3b3b'], [1, '#2f2f30']], met: ['#8f9194', '#7c7e81'], led: [16.6, 21.6, 1.45], fr: [[399.8, 20.6, 16.4, 13.4]].concat([294.8, 322.7, 350.8, 378.8].map((x) => [x - 7.5, 7.9, 15, 25.4])),
      ports: [[1, 1, 1, 408, 21.5, 22, { s: .99, l: 7, ny: 37.4, n: 2.4, dot: () => [130.4, 21.6, 1.5, 1.5] }], ...[294.8, 322.7, 350.8, 378.8].map((x, i) => [2 + i * 2, 1, 2, x, 8.3, 28, { stack: 1, y2: 23.6, ny: 6.5, ny2: 37.3, n: 2.4, dot: (n) => [86.2 + (n - 1) * 5.53, 21.6, 1.5, 1.5, ' wh'] }])],
      art: `<path d="${HEX}" fill="#0f0f10"/>${erT(19.6, 22.6, 'EdgeRouter', 2.75, ERG, 'start')}${Array.from({ length: 9 }, (_, i) => erT(86.2 + i * 5.525, 25.4, (i + 1) % 9, 2.1, ERG)).join('')}<rect x="225.6" y="31.9" width="15" height="2.4" rx=".4" fill="#0d0d0e" stroke="#5b5d60" stroke-width=".25"/><path d="M226.4 33.1h11" stroke="#46484b" stroke-width=".7"/><path d="M231.6 35.7h2.6l.8 .8v1.5h-3.4z" fill="none" stroke="${ERG}" stroke-width=".28"/>${erUsb(249, 19.2)}${erTrident(249, 36.6, ERG, ' rotate(90)')}${socket(265.7, 20.6, 16.4, 13.4)}${erT(265.7, 37.4, 'CONSOLE', 2.2, ERG)}<rect x="287.2" y="38.7" width="99" height="1.9" rx=".5" fill="#8d8f93"/>${erT(336.8, 40.3, '10G', 1.8, '#fff')}${hole(427.5, 30)}${erT(429.6, 30.8, 'RESET', 2.1, ERG, 'start')}` })],
  };
  const UNIFI_RACK = {
    unifi_udm_pro: ['UniFi Dream Machine Pro', 11, 10, udm({ net: 1, face: ['#d3d3d6', '#c9cacc'], met: ['#d2d3d5', '#c4c5c7'], edge: '#a3a2a4', latch: '#80667b', bays: [[187.4, 293, 283.1]], art: UFR.name(11.5, 10.8, 37.6, 'UDM', 'Pro', 0, INK) + UFR.dark(405.9, 38.3, 15, '10G') })],
    unifi_udm_se: ['UniFi Dream Machine SE', 11, 10, udm({ net: 1, face: ['#d3d3d6', '#c9cacc'], met: ['#adadaf', '#98989a'], edge: '#a3a2a4', bays: [[187.7, 292.7, 283.1]], g: { l: 5, bolt: [[1, 2, 1], [3, 8, .5]] }, art: UFR.name(3.9, 22.9, 37.5, 'Dream Machine', 'SE', 29.2, INK) + UFR.dark(386.5, 38.3, 16.7, '2.5G') + UFR.dark(405.9, 38.3, 15, '10G') }), 8],
    unifi_udm_pro_max: ['UniFi Dream Machine Pro Max', 11, 10, udm({ net: 1, face: ['#bebfc1', '#b6b6b9'], met: ['#bfc0c1', '#b0b1b2'], edge: '#8f8e90', bays: [[39.5, 144.7, 135, 91], [147.8, 253, 243.3, 199.9]], g: { l: 1 }, art: UFR.name(8.7, 15.9, 37.6, 'UDM', 'Pro Max', 0, INK) + UFR.dark(386.5, 38.3, 16.7, '2.5G') + UFR.dark(405.9, 38.3, 15, '10G') })],
    unifi_udm_beast: ['UniFi Dream Machine Beast', 14, 11, gate({ net: 1, gloss: 1, face: ['#a5a4a5', '#a09fa1'], met: ['#a8a7a9', '#98979a'], edge: '#716f71', wan: [9, 13], reset: [427.3, 37.6], bays: [[39.5, 144.7, 135, 91], [147.8, 253, 243.3, 199.9]],
      latch: '#232527', fr: [[285.8, 8.4, 16.6, 25.4], ...[313.8, 334, 354.1, 374.4].map((x) => cage(x, 8.3, 17.6)), cage(397.1, 8.1, 14.7), cage(413.4, 8.1)], ports: [...pairs([294.1, 313.8, 334, 354.1, 374.4], 8.4, { ny2: 40.4 }), sfs(11, 397.1, 8.1, 6.7, { of: 'open', ny2: 36.7 }), sfs(13, 413.4, 8.1, 6.7, { ...fast, ny2: 36.7 })],
      art: `${UFR.name(9.8, 5.6, 37.6, 'UDM', '', 0, INK)}<path transform="translate(16.6 37.7) scale(.8) translate(-16.2 -37.7)" d="M17 35.4L16.4 37.7M16.8 35.5Q18.5 35 18.3 35.9Q18.1 36.4 16.9 36.5Q18.4 36.4 18 37.1Q17.6 37.8 16.2 37.7M20.2 35.2L18.9 35.4 18.4 37.6 19.8 37.5M18.7 36.5L19.8 36.4M20.1 37.8L21.5 35 21.8 37.7M20.5 36.9L21.9 36.8M23.5 35.3Q22.5 35.1 22.6 35.8 23.2 36.4 23.1 37 22.8 37.8 22.1 37.5M23.8 35.2L25.6 34.9M24.8 35.1L24.1 37.9" fill="none" stroke="${INK}" stroke-width=".48" stroke-linecap="round" stroke-linejoin="round"/>${shadow(285.3, 17.7)}${UFR.dark(305, 38.2, 78.3, '10G', plate)}${UFR.dark(389.8, 38.2, 14.9, '10G', plate)}${UFR.dark(405.9, 38.2, 15, '25G', plate)}` })],
    unifi_efg: ['UniFi Enterprise Firewall', 6, 3, efg([8.5, 17.3, 37.6, 'Enterprise', 'FG', 0], { net: 1 })],
    unifi_uxg_enterprise: ['UniFi Gateway Enterprise', 6, 3, efg([7.3, 18.9, 37.6, 'UXG', 'Enterprise', 0], {})],
    unifi_usg_pro_4: ['UniFi Security Gateway Pro (USG-PRO-4)', 4, 5, usgPro], unifi_usg_xg_8: ['UniFi Security Gateway XG (USG-XG-8)', 9, 99, usgXg],
    unifi_uxg_pro: ['UniFi Gateway Pro', 4, 3, gate({ face: ['#dadcde', '#c7c9ca'], met: ['#b0b1b3', '#9b9c9e'], edge: '#979899', wan: [1, 3], third: 4, fr: [[386.5, 8, 16.8, 25.7], cage(413.5, 8, 14.9)], ports: [...pairs([394.9], 8.1, { ny: 6.5, ny2: 36.9 }), sfs(3, 413.5, 8, 6.5, { ny2: 36.9 })], art: UFR.name(11.4, 10.5, 37.6, 'UXG', 'Pro', 0, INK) + UFR.dark(406, 38.1, 14.9, '10G') })],
    unifi_ef_core: ['UniFi Enterprise Firewall Core', 18, 11, gate({ net: 1, gloss: 1, face: ['#a4a3a4', '#959496'], met: ['#adafb1', '#a0a2a4'], edge: '#7d7b7d', wan: [9, 13, 17], slots: [36.5, 117, 197.4, 277.9, 358.3].map((x) => [x, 77.4]), reset: [427.4, 38],
      fr: [[231.8, 8.3, 16.8, 25.4], ...[262.1, 284.5, 306.8, 329.1].map((x) => cage(x, 8.2, 17.6)), cage(350.2, 8.1, 15.1), cage(369.9, 8.1, 15.1), [396.9, 8.1, 38.9, 25.4]],
      ports: [...pairs([240.2, 262.1, 284.5, 306.8, 329.1], 8.3, { ny2: 40.6 }), sfs(11, 350.2, 8.1, 6.5, { ...fast, ny2: 36.3 }), sfs(13, 369.9, 8.1, 6.5, { ...fast, ny2: 36.3 }), ...quad(406.8)],
      art: `${UFR.name(7.3, 18.9, 37.6, 'Enterprise', 'Core', 0, INK)}${shadow(231.4, 17.7)}${UFR.dark(253.3, 39.5, 84.7, '10G', '#858487')}${UFR.dark(342.6, 39.5, 34.9, '25G', '#858487')}${UFR.dark(396.9, 39.5, 38.9, '100G', '#858487')}<path d="${[406.8, 425.8].map((x) => Array.from({ length: 8 }, (_, i) => `M${(x - 4.75 + (i >> 1) * 2.55).toFixed(2)} ${i % 2 ? 21.6 : 19.9}h1.9v1.1h-1.9z`).join('')).join('')}" fill="#0c0d0e"/>` })],
  };
  const UNIFI_GW = {
    unifi_udr7: ufDream('UniFi Dream Router 7 (UDR7)', true), unifi_udr: ufDream('UniFi Dream Router', true), unifi_udm: ufDream('UniFi Dream Machine'),
    // 110 × 110 × 250 mm: touchscreen on the front, light around its foot
    unifi_udr_5g_max: (() => { const [scr, on] = ufTouch(42.2, 66.9, 'M6.8 0H18.8C22.6 0 25.6 5 25.6 10V106.8C25.6 111.8 22.6 116.8 18.8 116.8H6.8C3 116.8 0 111.8 0 106.8V10C0 5 3 0 6.8 0Z'), body = 'M0 3.8Q.2 .8 2 .5Q55 -.4 108 .5Q109.8 .8 110 3.8V245.6Q55 246.4 0 245.6Z';
      return { label: 'UniFi Dream Router 5G Max', ...ufBox(110, 251), led: `<path class="ledglow bt" style="filter:blur(1.1px);fill-opacity:.55" d="M.6 244H109.4V250.6H.6Z"/><path class="led bt breath" style="filter:none" d="M0 245.7Q55 246.5 110 245.7V247.6Q109.8 249.2 108 249.3H2Q.2 249.2 0 247.6Z"/>${on}`,
        svg: `<defs><linearGradient id="ib-ufmax" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, '#b8baba'], [.03, '#c3c4c5'], [.09, '#d2d3d3'], [.2, '#e4e6e6'], [.35, '#f1f2f3'], [.5, '#f1f2f3'], [.65, '#eeeff0'], [.79, '#cfd0d1'], [.91, '#b3b4b4'], [.97, '#a5a6a6'], [1, '#9e9fa0']])}</linearGradient></defs>
        <path d="M3.4 248.6H106.6V250.2Q106.4 251 105.4 251H4.6Q3.6 251 3.4 250.2Z" fill="#8b8d94"/><path d="M0 245H110V247.6Q109.8 249.2 108 249.3H2Q.2 249.2 0 247.6Z" fill="#b9bdc2"/><path d="${body}" fill="url(#ib-ufmax)" stroke="#a9adaf" stroke-width=".7"/><path d="M.6 3.2Q.8 1.2 2.2 1Q55 .2 107.8 1Q109.2 1.2 109.4 3.2Q55 2.2 .6 3.2Z" fill="#fff" opacity=".62"/>${scr}${ufSign(55, 190.3, 11, 3.1, '#bfc2c7', 'UniFi', '5G')}` }; })(),
    // 342 × 549 mm, screen in its middle. Its light shines from behind on the wall, all around: the card lights the edge
    unifi_udw: (() => { const m = ufRing('UniFi Dream Wall', 342, 549, ufIn(342, 549, 36), 4, ['#f8f9fa', '#f3f4f6', '#eef0f2'], [10, 7, 4, .22]), [scr, on] = ufTouch(158.2, 216, 'M4.6 0H21C23.6 0 25.6 2 25.6 4.6V112.2C25.6 114.8 23.6 116.8 21 116.8H4.6C2 116.8 0 114.8 0 112.2V4.6C0 2 2 0 4.6 0Z'); return { ...m, svg: m.svg + scr, led: m.led + on }; })(),
    // desk
    unifi_ux: ufDesk('UniFi Express', 98, 188, { name: [10.3, '#a9abab', 'Express'] }), unifi_ux7: ufDesk('UniFi Express 7', 117, 204, { h: 36.7, f: 42.5, z: 18.4, ny: 27.3, name: [12.5, '#c3c9d2', 'Express', '7'] }),
    unifi_ucg_ultra: ufDesk('UniFi Cloud Gateway Ultra', 141.8, 236, { wired: true, name: [25.5, '#c3cad3', 'Cloud Gateway', 'Ultra'] }), unifi_ucg_max: ufDesk('UniFi Cloud Gateway Max', 141.8, 236, { wired: true, name: [25.5, '#c3cad3', 'Cloud Gateway', 'Max'] }),
    unifi_ucg_fiber: ufDesk('UniFi Cloud Gateway Fiber', 212.8, 268, { wired: true, name: [26.4, '#c3c7cd', 'Cloud Gateway', 'Fiber'] }),
    unifi_uxg_lite: ufDesk('UniFi Gateway Lite', 98, 188, { wired: true }), unifi_uxg_max: ufDesk('UniFi Gateway Max', 141.8, 236, { wired: true }), unifi_uxg_fiber: ufDesk('UniFi Gateway Fiber', 212.8, 268, { wired: true }),
    // Cloud Gateway Industrial, 307.9 × 203.5 mm with two short antennas, straight onto its finned face; the handles are open. The maker's sign on the badge is left out
    unifi_ucg_industrial: (() => {
      const f = (v) => +v.toFixed(2), slot = 'M13.5 54.2H24.6Q28.6 54.2 28.6 58.2V147Q28.6 151 24.6 151H13.5Q9.5 151 9.5 147V58.2Q9.5 54.2 13.5 54.2Z', holes = [45.7, 159.5].map((y) => `M17.3 ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z`).join('');
      const half = 'M155 0H39Q35.8 0 33.6 1.5L22.4 11Q14 18.6 7.2 28.2L2.6 35.6Q0 39.6 0 46V159.2Q0 165.6 2.6 169.6L6.6 176Q15 188.4 25 196.9L33.6 203.7Q35.4 205 38.4 205H155Z', cup = 'M26.6 13.6Q30.4 14.6 30.4 22V183Q30.4 190.6 26.4 191.6Q24.4 191.6 21.6 189.2Q13.6 182.4 6.8 171.6Q4.6 168 4.6 162V43.2Q4.6 37.2 6.8 33.8Q13.4 23.4 21.8 16.2Q24.6 13.8 26.6 13.6Z';
      const fin = (x, t, e) => { const l = (v) => f(x + v); return `M${l(2)} ${t}H${l(4.7)}Q${l(5.8)} ${t} ${l(6)} ${f(t + 2.4)}Q${l(6.7)} ${f(t + 7)} ${l(6.7)} ${f(t + 13)}V${f(e - 13)}Q${l(6.7)} ${f(e - 7)} ${l(6)} ${f(e - 1.6)}Q${l(5.8)} ${e} ${l(4.7)} ${e}H${l(2)}Q${l(.9)} ${e} ${l(.7)} ${f(e - 1.6)}Q${l(0)} ${f(e - 7)} ${l(0)} ${f(e - 13)}V${f(t + 13)}Q${l(0)} ${f(t + 7)} ${l(.7)} ${f(t + 2.4)}Q${l(.9)} ${t} ${l(2)} ${t}Z`; };
      const at = Array.from({ length: 21 }, (_, i) => 56.96 + i * 9.39), mid = (i) => i > 7 && i < 13, ramp = (x, e, k) => `M${f(x + 1.1)} ${e}L${f(x + 2.3)} ${f(e - k)}H${f(x + 4.4)}L${f(x + 5.6)} ${e}Z`;
      // the whole outline, for the veil of a gateway off the network
      const rod = (x) => `M${f(x - 5.6)} -24.6Q${f(x - 5.5)} -25.9 ${f(x - 4)} -25.9H${f(x + 4)}Q${f(x + 5.5)} -25.9 ${f(x + 5.6)} -24.6L${f(x + 6.6)} 0H${f(x - 6.6)}Z`, turn = (d) => d.replace(/([MLQ ])(-?[\d.]+) (-?[\d.]+)/g, (_, c, x, y) => `${c}${f(307.9 - x)} ${y}`).replace(/H(-?[\d.]+)/g, (_, x) => `H${f(307.9 - x)}`).replace(/a2 2 0 1 0 (-?)4 0/g, (_, s) => `a2 2 0 1 1 ${s ? '' : '-'}4 0`);
      const line = half.replace(/^M155 0/, 'M153.95 0').replace(/H155Z$/, 'H153.95Z') + slot + holes + turn(half.replace(/^M155 0/, 'M153.95 0').replace(/H155Z$/, 'H153.95Z') + slot) + holes.replace(/17\.3/g, '286.6') + rod(79) + rod(228.9);
      const both = (t) => t + `<g transform="matrix(-1 0 0 1 307.9 0)">${t}</g>`;
      return { label: 'UniFi Cloud Gateway Industrial', ...ufBox(308, 236), dark: true, led: `<g class="ufd"><rect class="ledglow bt" style="filter:blur(2.4px);fill-opacity:.75" x="145.5" y="220.2" width="16.8" height="9.8" rx="4.9"/><rect class="led bt breath" style="filter:none" x="150.4" y="223.8" width="7" height="2.7" rx="1.35"/></g><g class="night" transform="translate(0 26)"><path class="veil" style="stroke:none" fill-rule="evenodd" d="${line}"/><path class="veil" style="fill:none;stroke-width:1.3" d="${line.replace(/(H153\.95)Z/g, '$1')}"/></g>`,
        svg: `<defs><linearGradient id="ib-ufrug" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="205">${ufStops([[0, '#515352'], [.05, '#4b4c4c'], [.22, '#424343'], [.8, '#3d3e3e'], [.93, '#333434'], [1, '#262727']])}</linearGradient><linearGradient id="ib-uffin" gradientUnits="userSpaceOnUse" x1="56.96" y1="0" x2="66.35" y2="0" spreadMethod="repeat">${ufStops([[0, '#080808'], [.12, '#141515'], [.2, '#252626'], [.48, '#292a2a'], [.55, '#141515'], [.6, '#040404'], [1, '#030303']])}</linearGradient><linearGradient id="ib-ufcup" gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="31" y2="0">${ufStops([[0, '#272829'], [.2, '#131414'], [.75, '#101111'], [1, '#060606']])}</linearGradient><linearGradient id="ib-ufcap" x1="0" y1="0" x2="1" y2="0">${ufStops([[0, '#2c2d2e'], [.3, '#4a4c4d'], [.6, '#3a3b3c'], [1, '#1f2021']])}</linearGradient></defs><g transform="translate(0 26)">
          ${both(`<path d="M73.4 -24.6Q73.5 -25.9 75 -25.9H83Q84.5 -25.9 84.6 -24.6L85.6 -3H72.4Z" fill="url(#ib-ufcap)"/><path d="M74.6 -25H83.4" stroke="#606364" stroke-width=".6"/><path d="M72.4 -3H85.6V.4H72.4Z" fill="#111212"/><path d="M73.6 -2.3V0M75.4 -2.3V0M77.2 -2.3V0M79 -2.3V0M80.8 -2.3V0M82.6 -2.3V0M84.4 -2.3V0" stroke="#3b3d3e" stroke-width=".7"/><path d="M38.7 204H45.8V207.2Q45.8 208.2 44.8 208.2H39.7Q38.7 208.2 38.7 207.2Z" fill="#141515"/><path fill-rule="evenodd" d="${half}${slot}${holes}" fill="url(#ib-ufrug)"/>
          <path d="M34.6 1.6L22.8 11.6Q14.6 19 8 28.6" fill="none" stroke="#7b7f80" stroke-width="1.3" stroke-linecap="round" opacity=".7"/><path d="M1 160Q1 165.6 3.4 169.4L7.4 175.6Q15.8 188 25.6 196.2L34 203" fill="none" stroke="#1c1d1e" stroke-width="1.3" opacity=".8"/>
          <path fill-rule="evenodd" d="${cup}${slot}${holes}" fill="url(#ib-ufcup)"/><path fill-rule="evenodd" d="M25.4 27.6Q28.2 28 28.2 33V54.2H9.5V42.4Q9.5 39.6 11.4 37.4L22 29Q23.6 27.6 25.4 27.6ZM25.4 177.4Q28.2 177 28.2 172V151H9.5V162.6Q9.5 165.4 11.4 167.6L22 176Q23.6 177.4 25.4 177.4Z${holes}" fill="#262728"/><path d="M4.9 46V160M30.9 24V182" stroke="#5a5d5e" stroke-width=".6" opacity=".45"/>${[45.7, 159.5].map((y) => `<circle cx="19.3" cy="${y}" r="3" fill="none" stroke="#0c0d0d" stroke-width="2"/>`).join('')}
          <path d="M43.4 0V205" stroke="#121313" stroke-width=".6"/><path d="M44 0V205" stroke="#5c5f60" stroke-width=".3" opacity=".7"/>${[24.2, 102.5, 181].map((y) => `<circle cx="50.5" cy="${y}" r="3.1" fill="#3c3e3f" stroke="#0a0b0b" stroke-width=".7"/><path d="M48.4 ${y - 1.8}A2.8 2.8 0 0 1 52.6 ${y - 1.8}" fill="none" stroke="#6e7172" stroke-width=".35"/><circle cx="50.5" cy="${y}" r="1.3" fill="#1b1c1c" stroke="#0d0e0e" stroke-width=".3"/>`).join('')}`)}
          <path d="M39 .5H268.9" stroke="#74787a" stroke-width=".7" opacity=".7"/>
          <path d="${at.map((x, i) => (mid(i) ? fin(x, 3, i === 8 || i === 12 ? 81 : 77.4) + fin(x, i === 8 || i === 12 ? 124.4 : 128, i === 10 ? 195 : 202) : fin(x, 3, 202))).join('')}" fill="url(#ib-uffin)"/>
          <path d="${at.map((x, i) => (i === 10 ? '' : ramp(x, 201.8, 16))).join('')}" fill="#fff" opacity=".09"/><path d="${at.filter((x, i) => mid(i)).map((x, i) => ramp(x, i % 4 ? 77.2 : 80.8, 11)).join('')}${ramp(at[10], 194.8, 11)}" fill="#fff" opacity=".2"/>
          <path d="M141.4 80.4H166.6Q168 80.4 169 81.2L175.4 86Q176.3 86.8 176.3 88.2V117.4Q176.3 118.8 175.4 119.6L169 124.4Q168 125.1 166.6 125.1H141.4Q140 125.1 139 124.4L132.6 119.6Q131.7 118.8 131.7 117.4V88.2Q131.7 86.8 132.6 86L139 81.2Q140 80.4 141.4 80.4Z" fill="#404142"/><path d="M141.4 80.4H166.6Q168 80.4 169 81.2L175.4 86Q176.3 86.8 176.3 88.2V117.4Q176.3 118.8 175.4 119.6L171.2 115.4V90.4L164.6 85.3H143.4L138.4 89.2L134.4 84.7L139 81.2Q140 80.4 141.4 80.4Z" fill="#1b1c1c"/><path d="M175.4 119.6L169 124.4Q168 125.1 166.6 125.1H141.4Q140 125.1 139 124.4L132.6 119.6L136.8 115L143.4 120H164.6L171.2 115Z" fill="#555859"/>
          <path d="M143.9 85.3H164.1L171.2 90.8V114.6L164.1 120H143.9L136.8 114.6V90.8Z" fill="#434444" stroke="#2c2d2d" stroke-width=".3"/><rect x="150.4" y="197.8" width="7" height="2.7" rx="1.35" fill="#0b0c0c"/></g>` }; })(),
    // rack
    ...Object.fromEntries(Object.entries({ ...UNIFI_RACK, ...ER }).map(([k, [label, n, sfp, desk, poe = 0]]) => [k, { label, img: null, uf: true, wired: true, rack: { desk, ports: Array.from({ length: n }, (_, i) => ({ n: i + !desk.eth, key: String(i + !desk.eth), kind: i < poe ? 'poe' : 'lan', sfp: i + 1 >= sfp ? i + 2 - sfp : 0 })) } }])),
  };
  // small square screen of s units centred on (cx, cy), its edge is the status light
  const ufSq = (cx, cy, s) => { const q = s / 2, p = (g, r) => ufPath(cx - q - g, cy - q - g, s + 2 * g, s + 2 * g, r); return {
    led: ufLed(p(s * .16, s * .24), p(s * .03, s * .12) + p(-s * .03, s * .09)) + ufLcd(`translate(${cx} ${cy}) scale(${(s / 41).toFixed(3)}) translate(-110 -184)`),
    svg: `<path d="${p(s * .05, s * .14)}" fill="#8b929b"/><path d="${p(0, s * .1)}" fill="#080b13"/>` }; };
  const ufBase = (label, W, H, sq, svg, o = {}) => ({ label, ...ufBox(W, H, o.hmax), ...o, led: sq.led, svg: `<defs>${ufGrad(o.c || UFC.white, .95)}</defs>${svg}${sq.svg}` });
  const ufDot = (cx, cy, r = 4) => ({ led: `<circle class="ledglow bt" cx="${cx}" cy="${cy}" r="${r * 3.4}"/><circle class="led bt breath" cx="${cx}" cy="${cy}" r="${r}"/>`, svg: `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0a0b0c"/>` });
  /* Mobile Router Ultra, 82 × 193.5 mm with its antennas, and Mobile Router Industrial, 94 × 217 mm, from the front, in mm. k: scale; the scene is taller than the others */
  const ufTall = (W, H, k) => ({ pw: W, ph: H, box: [150 - W * k / 2, 203 - H * k, W * k, H * k], wave: [150, 201 - H * k], img: null, uf: true, cell: true, tall: true });
  // antenna of 86 mm, its foot in a knurled collar; x: its middle, c: colour of its ring
  const ufRod = (x, c, g) => `<path d="M${x - 4.5} 1.4Q${x - 4.5} 0 ${x - 3.1} 0H${x + 3.1}Q${x + 4.5} 0 ${x + 4.5} 1.4L${x + 6.4} 75H${x - 6.4}Z" fill="url(#${g})"/><path d="M${x - 4} .5H${x + 4}" stroke="#fff" stroke-width=".4" opacity=".16"/><rect x="${x - 6.5}" y="75" width="13" height="1.2" fill="${c}"/><path d="M${x - 6.4} 76.2H${x + 6.4}V85.2Q${x + 6.4} 86 ${x + 5.6} 86H${x - 5.6}Q${x - 6.4} 86 ${x - 6.4} 85.2Z" fill="url(#${g})"/><rect x="${x - 6.4}" y="76.6" width="12.8" height="9" fill="url(#ib-ufkn)"/>`;
  const ufRodDefs = (g, l, m, r) => `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${r}"/><stop offset=".12" stop-color="${l}"/><stop offset=".45" stop-color="${m}"/><stop offset=".85" stop-color="${l}"/><stop offset="1" stop-color="${r}"/></linearGradient><pattern id="ib-ufkn" width="1" height="9" patternUnits="userSpaceOnUse"><path d="M.25 0V9" stroke="#121314" stroke-width=".5" opacity=".75"/></pattern>`;
  // status light w × h around (x, y), a little larger than the real one so that a phone still shows it
  const ufBar = (x, y, w, h) => ({ led: `<rect class="ledglow bt" style="filter:blur(1.6px)" x="${x - w / 2 - 1.6}" y="${y - h / 2 - 1.6}" width="${w + 3.2}" height="${h + 3.2}" rx="${h / 2 + 1.6}"/><rect class="led bt breath" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}"/>`, svg: `<rect x="${x - w / 2 - .3}" y="${y - h / 2 - .3}" width="${w + .6}" height="${h + .6}" rx="${h / 2 + .3}" fill="#17191b" opacity=".75"/>` });
  const ufUltra = () => {
    const k = .88, l = ufBar(40.9, 141.1, 5.4, 1.7), ribs = [2.6, 5.35, 8.1, 10.85, 13.6, 16.35].map((x) => `<rect x="${x}" y="88.4" width="1.15" height="69.2" fill="#2c2d2e"/><path d="M${x + .1} 88.4V157.6" stroke="#4a4c4d" stroke-width=".22"/>`).join('');
    const side = `<path d="M1.2 88H20.3V158H1.2Z" fill="#0a0b0b"/>${ribs}<path d="M19.1 88.2V157.8" stroke="#222324" stroke-width="1.5"/>`;
    return { label: 'UniFi Mobile Router Ultra', ...ufTall(82, 193.5, k), waves: [[150 - 30.4 * k, 31], [150 + 30.3 * k, 31]], ink: true, stand: 14, stx: -30.5 * k, chip: [150 + 43 * k, 107, 150 - 43 * k, 107, .85], led: l.led, svg: `<defs>${ufRodDefs('ib-ufra', '#3d3e3f', '#4c4d4e', '#242526')}<linearGradient id="ib-ufrc" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#3b3c3d"/><stop offset="1" stop-color="#2f3031"/></linearGradient></defs>
        ${ufRod(10.6, '#4f8df0', 'ib-ufra')}${ufRod(71.3, '#4f8df0', 'ib-ufra')}<g transform="translate(0 245.6) scale(1 -1)"><path d="M4.2 76.2H17V85.2Q17 86 16.2 86H5Q4.2 86 4.2 85.2Z" fill="url(#ib-ufra)"/><rect x="4.2" y="76.6" width="12.8" height="9" fill="url(#ib-ufkn)"/><rect x="4.1" y="74.9" width="13" height="1.2" fill="#ff7a33"/><path d="M4.2 74.8H17L16.5 53.3Q16.4 52.1 15.2 52.1H6Q4.8 52.1 4.7 53.3Z" fill="url(#ib-ufra)"/></g>
        <rect y="86.3" width="82" height="73.3" rx="1.1" fill="#29292a"/><g>${side}</g><g transform="translate(82 0) scale(-1 1)">${side}</g><path d="M20.3 87.5H61.7V158.4H20.3Z" fill="url(#ib-ufrc)"/><path d="M20.5 88V158M61.5 88V158" stroke="#151616" stroke-width=".4"/>
        <path d="M1.1 86.3H80.9Q82 86.3 82 87.4V88.2H0V87.4Q0 86.3 1.1 86.3ZM0 157.8H82V158.5Q82 159.6 80.9 159.6H1.1Q0 159.6 0 158.5Z" fill="#434445"/><path d="M1 86.6H81" stroke="#6a6c6d" stroke-width=".35"/><path d="M.6 159.3H81.4" stroke="#5a5c5d" stroke-width=".3"/><path d="M.2 87.4V158.6M81.8 87.4V158.6" stroke="#4e5051" stroke-width=".4"/>${l.svg}` };
  };
  const ufIndustrial = () => {
    const k = .88, l = ufBar(47, 158.2, 5.6, 1.9), grooves = (x) => `<path d="M${x} 89.4V174.8M${x + 17.5} 89.4V174.8" stroke="#77797b" stroke-width=".5"/><path d="M${x + .7} 89.4V174.8M${x + 16.6} 89.4V174.8" stroke="#eceded" stroke-width=".7"/>${[2.7, 7.95, 13.2].map((d) => `<rect x="${x + d - 1.1}" y="89.4" width="2.2" height="85.4" fill="url(#ib-ufgv)"/><path d="M${x + d + 1.45} 89.4V174.8" stroke="#e8e9ea" stroke-width=".6"/><path d="M${x + d - 1.1} 89.4H${x + d + 1.1}L${x + d + .7} 91.2H${x + d - .7}Z" fill="#c6c8c9"/><path d="M${x + d - 1.7} 175L${x + d - 1.1} 173.4H${x + d + 1.1}L${x + d + 1.7} 175Z" fill="#55575a"/>`).join('')}`;
    return { label: 'UniFi Mobile Router Industrial', ...ufTall(94, 217, k), waves: [13.8, 46.9, 80.1].map((x) => [150 + (x - 47) * k, 11.2]), ink: true, stand: 78, chip: [150 + 49 * k, 97, 150 - 49 * k, 97, .85], led: l.led, svg: `<defs>${ufRodDefs('ib-ufrb', '#5b5c5d', '#6d6e6f', '#454647')}<linearGradient id="ib-ufal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a6a8aa"/><stop offset=".018" stop-color="#adafb1"/><stop offset=".02" stop-color="#cdced0"/><stop offset=".1" stop-color="#d0d1d3"/><stop offset=".5" stop-color="#d1d2d4"/><stop offset=".9" stop-color="#cbccce"/><stop offset=".95" stop-color="#bfc0c2"/><stop offset="1" stop-color="#cfd0d1"/></linearGradient><linearGradient id="ib-ufgv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4c4e50"/><stop offset=".35" stop-color="#6b6d6f"/><stop offset="1" stop-color="#85878a"/></linearGradient><linearGradient id="ib-ufcv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#424343"/><stop offset=".85" stop-color="#3b3c3c"/><stop offset="1" stop-color="#2b2c2c"/></linearGradient></defs>
        ${[[13.8, '#2f63d6'], [46.9, '#1fae4a'], [80.1, '#2f63d6']].map(([x, c]) => `<path d="M${x - 5} 85.8H${x + 5}V89.6H${x - 5}Z" fill="#161717"/><path d="M${x - 2.6} 86V89.2" stroke="#6b6d6e" stroke-width=".8"/>${ufRod(x, c, 'ib-ufrb')}`).join('')}
        <rect y="89.2" width="94" height="86" fill="url(#ib-ufal)"/>${grooves(10.6)}${grooves(65.9)}<path d="M0 89.4H94" stroke="#f1f2f2" stroke-width=".4"/>
        <path d="M0 174.9H94V184.8H0Z" fill="#3f4040"/><path d="M0 175.1H94" stroke="#1d1e1e" stroke-width=".4"/><path d="M-.4 186.6Q-.4 185 6 184.4H88Q94.4 185 94.4 186.6L94 191.4V196C94 210 87.4 217 77 217H17C6.6 217 0 210 0 196V191.4Z" fill="url(#ib-ufcv)"/><path d="M-.2 186.2Q0 184.9 6 184.4H88Q94 184.9 94.2 186.2" fill="none" stroke="#161717" stroke-width=".5"/><path d="M.5 187.4Q2 185.6 7 185.2H87Q92 185.6 93.5 187.4" fill="none" stroke="#5e6060" stroke-width=".35"/><path d="M4 207.6Q8.6 215 18 215.2H76Q85.4 215 90 207.6" fill="none" stroke="#585a5a" stroke-width=".4" opacity=".7"/>
        ${[196, 199.95, 203.9].map((y) => `<path d="M37.4 ${y - .5}V${y}Q37.4 ${y + .4} 37.8 ${y + .4}H56.4Q56.8 ${y + .4} 56.8 ${y}V${y - .5}" fill="none" stroke="#1b1c1c" stroke-width=".6" stroke-linecap="round"/><path d="M38 ${y + 1}H56.2" stroke="#606262" stroke-width=".3"/>`).join('')}${l.svg}` };
  };
  // 5G Max Outdoor: plain white plate of 165 × 220 mm with one small light
  const ufOut = () => {
    const k = .86, l = ufBar(82.5, 180.7, 2.6, 2.6);
    return { label: 'UniFi 5G Max Outdoor', ...ufTall(165, 220, k), wired: true, stand: 120, chip: [150 + 78 * k, 22, 150 - 78 * k, 22, .85], led: l.led, svg: `${UFPLATE('ib-ufo', 165, 220, 33, ['#fbfcfc', '#f3f4f6', '#eff1f3'])}<text x="82.5" y="202.4" font-size="4.2" text-anchor="middle" fill="#d3d7dc" font-family="system-ui,sans-serif">5G</text><circle cx="82.5" cy="180.7" r="1.7" fill="#cfd4d9"/>` };
  };
  // smooth plastic plate of w × h mm, r: how far its corners reach
  const UFPLATE = (id, w, h, r, [a, b, c]) => { const p = (i) => `M${i} ${r}C${i} ${r * .3 + i * .7} ${r * .3 + i * .7} ${i} ${r} ${i}H${w - r}C${w - r * .3 - i * .7} ${i} ${w - i} ${r * .3 + i * .7} ${w - i} ${r}V${h - r}C${w - i} ${h - r * .3 - i * .7} ${w - r * .3 - i * .7} ${h - i} ${w - r} ${h - i}H${r}C${r * .3 + i * .7} ${h - i} ${i} ${h - r * .3 - i * .7} ${i} ${h - r}Z`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#77818a" stop-opacity=".3"/><stop offset=".025" stop-color="#77818a" stop-opacity="0"/><stop offset=".975" stop-color="#77818a" stop-opacity="0"/><stop offset="1" stop-color="#77818a" stop-opacity=".34"/></linearGradient><linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".02" stop-color="#fff" stop-opacity="0"/><stop offset=".975" stop-color="#6f7a82" stop-opacity="0"/><stop offset="1" stop-color="#6f7a82" stop-opacity=".38"/></linearGradient></defs><path d="${p(0)}" fill="url(#${id})"/><path d="${p(0)}" fill="url(#${id}s)"/><path d="${p(0)}" fill="url(#${id}v)"/><path d="${p(.25)}" fill="none" stroke="#b9c0c5" stroke-width=".5" opacity=".75"/>`; };
  // mobile routers (cell: the internet comes from a mobile network mast, see CELL)
  const UNIFI_CELL = {
    // Mobile Router: seen at an angle, see UMR
    unifi_umr: { label: 'UniFi Mobile Router (UMR)', img: null, uf: true, cell: true, umr: true },
    // Mobile Router Ultra, Mobile Router Industrial and 5G Max Outdoor: from the front. 5G Max: its own screen stands larger beside it, see UMR
    unifi_umr_ultra: ufUltra(), unifi_umr_industrial: ufIndustrial(),
    unifi_u5g_max: { label: 'UniFi 5G Max', img: null, uf: true, cell: true, wired: true, umr: 'max' }, unifi_u5g_max_outdoor: ufOut(),
    // 5G Backup and LTE Backup: seen at an angle, see STICK. LTE Backup and LTE Backup Pro have the same housing, the same pictures in the shop too
    ...Object.fromEntries([['unifi_u5g', 'UniFi 5G Backup (U5G)', 'u5g'], ['unifi_u_lte', 'UniFi LTE Backup', 'lte'], ['unifi_u_lte_pro', 'UniFi LTE Backup Pro', 'lte']].map(([k, label, stick]) => [k, { label, img: null, uf: true, cell: true, wired: true, stick }])),
  };
  // small plastic cases of the bridges, in millimetres: w × h, y = room for what stands on them, x = middle of their five lights. Only the lowest light comes on: Home Assistant has no signal level for the four others
  const ufCase = (label, w, h, y, x, top) => { const lx = x + 2.1, ly = y + 15, body = `M0 ${y + 11}C0 ${y + 6} 1 ${y + 2} 1.8 ${y + .8}Q2.2 ${y + .1} 3.2 ${y}H${w - 3.2}Q${w - 2.2} ${y + .1} ${w - 1.8} ${y + .8}C${w - 1} ${y + 2} ${w} ${y + 6} ${w} ${y + 11}V${y + h - 10}C${w} ${y + h - 5} ${w - 1} ${y + h - 2} ${w - 1.8} ${y + h - .7}Q${w - 2.2} ${y + h} ${w - 3.2} ${y + h}H3.2Q2.2 ${y + h} 1.8 ${y + h - .7}C1 ${y + h - 2} 0 ${y + h - 5} 0 ${y + h - 10}Z`;
    return { label, ...ufBox(w, y + h), led: `<circle class="ledglow bt" style="filter:blur(.8px)" cx="${x}" cy="${ly + 12.3}" r="2.6"/><circle class="led bt breath" style="filter:none" cx="${x}" cy="${ly + 12.3}" r=".95"/>`,
      svg: `${top}<defs><linearGradient id="ib-ufcs" x1="0" y1="0" x2="1" y2="0">${[[0, '#bfc2c3'], [.02, '#d4d6d7'], [.08, '#e3e5e5'], [.11, '#eeeff0'], [.5, '#f1f2f3'], [.88, '#edeeef'], [.92, '#e0e2e2'], [.98, '#d3d6d6'], [1, '#bcbfc0']].map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><linearGradient id="ib-ufcv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".06" stop-color="#fff" stop-opacity=".25"/><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#7d8385" stop-opacity="0"/><stop offset=".93" stop-color="#7d8385" stop-opacity=".16"/><stop offset="1" stop-color="#7d8385" stop-opacity=".42"/></linearGradient></defs>
        <path d="${body}" fill="url(#ib-ufcs)"/><path d="${body}" fill="url(#ib-ufcv)" stroke="#b1b5b7" stroke-width=".25"/><path d="M4 ${y + .35}H${w - 4}" stroke="#fff" stroke-width=".4" opacity=".9"/>
        <g fill="#b9bfc5">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${x}" cy="${ly + i * 3.075}" r="${i < 4 ? .6 : .95}"/>`).join('')}</g><path d="M${lx} ${ly - .6}H${lx + 1.25}L${lx + .1} ${ly + 10.3}Z" fill="#c2c5c7"/>` }; };
  // USG, 135 mm square, in millimetres: the face with the square of light around its middle plate
  const USG = (() => { const sq = (h, r) => `M${67.5 - h + r} ${67.5 - h}H${67.5 + h - r}A${r} ${r} 0 0 1 ${67.5 + h} ${67.5 - h + r}V${67.5 + h - r}A${r} ${r} 0 0 1 ${67.5 + h - r} ${67.5 + h}H${67.5 - h + r}A${r} ${r} 0 0 1 ${67.5 - h} ${67.5 + h - r}V${67.5 - h + r}A${r} ${r} 0 0 1 ${67.5 - h + r} ${67.5 - h}Z`;
    return { label: 'UniFi Security Gateway (USG)', ...ufBox(135, 135), wired: true, led: `<path class="ledglow bt" style="filter:blur(1.2px)" fill-rule="evenodd" d="${sq(27.6, 5.6)}${sq(24.6, 3)}"/><path class="led bt breath" style="filter:none" fill-rule="evenodd" d="${sq(26.4, 4.6)}${sq(24.6, 3)}"/>`,
      svg: `${UFPLATE('ib-ufg', 135, 135, 11, ['#f4f5f7', '#ebecef', '#e3e4e8'])}<path fill-rule="evenodd" d="${sq(26.4, 4.6)}${sq(24.6, 3)}" fill="#c3c7cb"/><path d="${sq(24.6, 3)}" fill="#eeeff1" stroke="#fff" stroke-width=".7"/><path d="M45.6 92.1H89.4" stroke="#b9bdc2" stroke-width=".4"/>` }; })();
  // Building Bridge (UBB, and UBB-XG, whose front is the same), in millimetres: 140 mm disc edged with light
  const UBB = { label: 'UniFi Building Bridge (UBB)', ...ufBox(140, 140), led: `<path class="ledglow bt" style="filter:blur(.7px)" fill-rule="evenodd" d="${ring(70, 70, 69.4)}${ring(70, 70, 67.3)}"/><path class="led bt breath" style="filter:none" fill-rule="evenodd" d="${ring(70, 70, 69.8)}${ring(70, 70, 68.2)}"/>`,
    svg: `<defs><radialGradient id="ib-ufbb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#edeeef"/><stop offset=".74" stop-color="#eff0f1"/><stop offset=".83" stop-color="#f8f9f9"/><stop offset=".91" stop-color="#f2f3f4"/><stop offset="1" stop-color="#e2e4e6"/></radialGradient><linearGradient id="ib-ufbs" x1=".35" y1="0" x2=".65" y2="1"><stop offset=".6" stop-color="#6a7175" stop-opacity="0"/><stop offset="1" stop-color="#6a7175" stop-opacity=".2"/></linearGradient></defs>
      <circle cx="70" cy="70" r="69.8" fill="#bcc3ca"/><circle cx="70" cy="70" r="68.4" fill="url(#ib-ufbb)"/><circle cx="70" cy="70" r="68.4" fill="url(#ib-ufbs)"/>
      <g fill="none" stroke="#fff" stroke-linecap="round" style="filter:blur(.7px)"><path d="M17 49A57 57 0 0 1 92 17.4" stroke-width="2.6"/><path d="M120 40A58 58 0 0 1 128 70" stroke-width="1.8" opacity=".7"/></g>` };
  const UNIFI_BRIDGE = {
    /* Device Bridge Pro, a glossy 189.5 mm disc. Its lights look backwards from the edge at the top right (seen from the front):
       the card lights that part of the edge. Drawn at 200 units for its width */
    unifi_udb_pro: { label: 'UniFi Device Bridge Pro', ...ufBox(200, 200), led: ['ledglow bt', 'led bt breath'].map((c, i) => `<path class="${c} ufarc" style="filter:${i ? 'none' : 'blur(2px)'}" stroke-width="${i ? 3 : 8}" stroke-linecap="round" d="M${i ? '164.7 28A97 97 0 0 1 188.9 61.9' : '162.7 30.7A94 94 0 0 1 185.2 62'}"/>`).join(''),
      svg: `<defs><linearGradient id="ib-ufdo" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#e6e9e9"/><stop offset=".3" stop-color="#e2e5e5"/><stop offset=".62" stop-color="#dcdfdf"/><stop offset="1" stop-color="#cdd2d2"/></linearGradient><radialGradient id="ib-ufdr" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#fff" stop-opacity="0"/><stop offset=".97" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#c3c9c9" stop-opacity=".5"/></radialGradient><linearGradient id="ib-ufdl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f9fa" stop-opacity=".95"/><stop offset="1" stop-color="#f3f6f6" stop-opacity=".45"/></linearGradient><linearGradient id="ib-ufdn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".3" stop-color="#fff"/><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient><mask id="ib-ufdm"><rect x="150" y="44" width="44" height="114" fill="url(#ib-ufdn)"/></mask><linearGradient id="ib-ufdg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eff3f4" stop-opacity=".7"/><stop offset=".3" stop-color="#f0f4f5"/><stop offset="1" stop-color="#f7f9fa"/></linearGradient></defs>
        <circle cx="100" cy="100" r="99.6" fill="url(#ib-ufdo)"/><circle cx="100" cy="100" r="99.6" fill="url(#ib-ufdr)" stroke="#c6cbcb" stroke-width=".5"/>
        <path style="filter:blur(.8px)" d="M21.5 49A93.6 93.6 0 0 0 21.5 151Q13 100 21.5 49Z" fill="url(#ib-ufdl)"/>
        <path style="filter:blur(.7px)" d="M173 47.5A90 90 0 0 1 172 154Q163 157.5 154 152.5Q167.5 100 155.5 52Q164 44.5 173 47.5Z" fill="url(#ib-ufdg)" mask="url(#ib-ufdm)"/>
        <path style="filter:blur(2px)" d="M112 40Q152 30 182 58Q152 42 112 43Z" fill="#fff"/><path d="M178 38A99 99 0 0 1 199 100" fill="none" stroke="#fff" stroke-width=".9" opacity=".8"/>` },
    // Device Bridge Pro Sector, 129.6 × 360.2 mm. The front of the real one has no light: the card lights its foot
    unifi_udb_pro_sector: { label: 'UniFi Device Bridge Pro Sector', ...ufBox(130, 362), led: '<path class="ledglow bt" style="filter:blur(3px)" d="M26 352H104V361H26Z"/><rect class="led bt breath" style="filter:none" x="31" y="354" width="68" height="5" rx="2.5"/>',
      svg: `<defs><linearGradient id="ib-ufsec" x1="0" y1="0" x2="1" y2="0">${[[0, '#c9cfcf'], [.02, '#e6eaea'], [.05, '#f0f4f4'], [.15, '#edf1f2'], [.2, '#d9dcdc'], [.24, '#dde1e0'], [.31, '#e8edec'], [.44, '#eff3f4'], [.75, '#eff3f4'], [.8, '#e7eceb'], [.86, '#edf2f2'], [.9, '#eef2f3'], [.94, '#e5ebea'], [.985, '#d6dcdb'], [1, '#aab1b0']].map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><linearGradient id="ib-ufsef" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".022" stop-color="#f3f6f6" stop-opacity=".6"/><stop offset=".034" stop-color="#fff" stop-opacity="0"/><stop offset=".955" stop-color="#8b9392" stop-opacity="0"/><stop offset="1" stop-color="#8b9392" stop-opacity=".42"/></linearGradient></defs>
        ${['sec', 'sef'].map((g) => `<path d="M.5 25C.5 13 6 7.5 16 5Q36 .5 65 .5T114 5C124 7.5 129.5 13 129.5 25V338C129.5 348 125 354 116 356.5Q94 360.5 65 360.5T14 356.5C5 354 .5 348 .5 338Z" fill="url(#ib-uf${g})"${g === 'sef' ? ' stroke="#b4bbbb" stroke-width=".6"' : ''}/>`).join('')}<path d="M10 13C22 8 40 6.5 65 6.5S108 8 120 13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/><rect x="31" y="354" width="68" height="5" rx="2.5" fill="#c3caca"/>` },
    // Device Bridge IoT, 44.5 × 57 mm, 90 mm high with its antenna
    unifi_udb_iot: ufCase('UniFi Device Bridge IoT', 44.5, 57, 33, 22.2, `<defs><linearGradient id="ib-ufant" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c4c6c7"/><stop offset=".12" stop-color="#dfe0e1"/><stop offset=".45" stop-color="#f0f1f2"/><stop offset=".85" stop-color="#e1e2e3"/><stop offset="1" stop-color="#bfc1c2"/></linearGradient></defs>
        <path d="M25.7 2.2Q25.8 .5 27.5 .4H35.5Q37.2 .5 37.3 2.2L37.9 22.4H25.1Z" fill="url(#ib-ufant)" stroke="#b9bcbd" stroke-width=".2"/><rect x="25.3" y="22.2" width="12.4" height="1.8" fill="#c6c8c9"/><path d="M25.1 24.2Q31.5 23.3 37.9 24.2V34H25.1Z" fill="url(#ib-ufant)"/>${Array.from({ length: 17 }, (_, i) => `<path d="M${(25.9 + 5.6 - 5.6 * Math.cos((i + .5) * Math.PI / 17)).toFixed(2)} 24.8V33.5" stroke="#aeb1b3" stroke-width=".22"/>`).join('')}`),
    // AirWire, a 117 mm square Wi-Fi 7 adapter: straight from the front, its antenna panel raised
    unifi_airwire: (() => { const [scr, on] = ufScreen(58.5, 105, ['#0e1a6e', '#0b2fb4']), stops = (id, end, list) => `<linearGradient id="${id}" x1="0" y1="0" ${end}>${list.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`; return { label: 'UniFi AirWire', ...ufBox(117, 122.5, 136, 150), led: on,
      svg: `<defs>${stops('ib-ufaw', 'x2="1" y2="0"', [[0, '#202121'], [.13, '#2e2f2f'], [.16, '#343535'], [.84, '#5b5e5d'], [.9, '#666968'], [1, '#4c4f4e']])}${stops('ib-ufat', 'x2="1" y2="0"', [[0, '#2a2b2b'], [.17, '#626564'], [.75, '#7b7e7d'], [1, '#595c5b']])}${stops('ib-ufai', 'x2="1" y2="1"', [[0, '#424343'], [.5, '#4e5050'], [1, '#575a59']])}${stops('ib-ufac', 'x2="1" y2="0"', [[0, '#2c2d2d'], [.3, '#555857'], [.9, '#858887'], [1, '#4c4f4e']])}</defs>
        <rect x="13.7" y=".3" width="89.6" height="88" rx="12.5" fill="url(#ib-ufaw)"/><path d="M13.7 12.8Q13.7 .3 26.2 .3H90.8Q103.3 .3 103.3 12.8L91 16.2Q91 12.6 87.4 12.6H29.6Q26 12.6 26 16.2Z" fill="url(#ib-ufat)"/><path d="M13.7 75.8Q13.7 88.3 26.2 88.3H90.8Q103.3 88.3 103.3 75.8L91 82V88H26V82Z" fill="#161717" opacity=".45"/>
        <path d="M26 88V16.2Q26 12.6 29.6 12.6H87.4Q91 12.6 91 16.2V88Z" fill="url(#ib-ufai)" stroke="#6c6f6e" stroke-width=".35"/><rect x="46.6" y="77.6" width="23.8" height="11" rx=".8" fill="#0d0e0e"/><rect x="47.6" y="79.2" width="21.8" height="10" rx=".8" fill="#474949"/><path d="M47.8 79.7H69.2" stroke="#8b8e8d" stroke-width=".5"/>${ufSign(58.5, 65, 19.6, 3, '#1d1e1e', 'Super Antenna')}
        <path d="M0 90.4L4 88H113L117 90.4Z" fill="url(#ib-ufac)"/><g transform="translate(0 90)">${window.applianceFront('ib-ufd', { size: [117, 26.5, 32.5], r: 30, inset: 10, dip: .02, col: ['#4a4c4c', ['#1b1c1c', '#333434'], ['#4c4f4e', '#6e7170']], foot: ['#303131', '#1c1d1d'], rim: ['#9a9d9c', .5], shade: [.02, .12] })}</g>
        ${scr}${ufSign(58.5, 114, 10, 2.9, '#191a1a', 'AirWire')}` }; })(),
  };
  // Exact observed OEM FRITZ!Box front profiles. Old shared fritzbox artwork remains unchanged.
  const FRITZ_MODELS = Object.freeze({
    fritzbox_7590_ax:{fritz:true,label:'FRITZ!Box 7590 AX',code:'7590 AX',article:'20002998',w:254,h:63,d:191,finish:'white_red',profile:'desk7590',views:['front','top']},
    fritzbox_7530_ax:{fritz:true,label:'FRITZ!Box 7530 AX',code:'7530 AX',article:'20002930',w:200,h:45,d:152,finish:'white_red',profile:'desk7530',views:['front','top']},
    fritzbox_6690_cable:{fritz:true,label:'FRITZ!Box 6690 Cable',code:'6690 Cable',article:'20002965',w:85,h:209,d:273,finish:'white_red',profile:'cable6690',views:['front','side']},
    fritzbox_5690_pro:{fritz:true,label:'FRITZ!Box 5690 Pro',code:'5690 Pro',article:'20003043',w:268,h:170,d:75,finish:'white_red',profile:'wide5690',views:['front']},
    fritzbox_4060:{fritz:true,label:'FRITZ!Box 4060',code:'4060',article:'20002952',w:81,h:210,d:170,finish:'white_red_button',profile:'tower4060',views:['front','side']},
  });
  const FRITZ_ALIAS=Object.fromEntries(Object.entries(FRITZ_MODELS).flatMap(([key,m])=>[[m.article,key],[m.code.toLowerCase().replace(/[^a-z0-9]/g,''),key],[('fritzbox'+m.code).toLowerCase().replace(/[^a-z0-9]/g,''),key]]));
  const fritzView=(m,c)=>{const v=String(c?.view||'').trim().toLowerCase();return m.views.includes(v)?v:'front';};
  const fritzNumber=s=>{
    if(!/^sensor\.[a-z0-9_]+$/.test(s?.entity_id||''))return NaN;
    const raw=String(s.state??'').trim().replace(',','.');
    return /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Number.isFinite(Number(raw))?Number(raw):NaN;
  };
  const FRITZ_RATE_UNITS=Object.freeze({'bit/s':1e-6,'kbit/s':1e-3,'Mbit/s':1,'Gbit/s':1e3,'Tbit/s':1e6,'B/s':8e-6,'kB/s':.008,'MB/s':8,'GB/s':8e3,'KiB/s':.008192,'MiB/s':8.388608,'GiB/s':8589.934592,'Kibit/s':.001024,'Mibit/s':1.048576,'Gibit/s':1073.741824});
  const fritzRate=(s,registry,direction)=>{
    const n=fritzNumber(s),unit=s?.attributes?.unit_of_measurement,key=registry?.translation_key;
    // Native regional names differ; its translation keys distinguish measured traffic from link capacity.
    if(registry?.platform==='fritz'&&key&&key!==(direction==='rx'?'kb_s_received':'kb_s_sent'))return null;
    if(!key&&/(?:^|[_.])(?:max(?:imum)?|link)(?:_|$)/i.test(s?.entity_id||''))return null;
    return Number.isFinite(n)&&n>=0&&s.attributes?.device_class==='data_rate'&&typeof unit==='string'&&Object.hasOwn(FRITZ_RATE_UNITS,unit)?{raw:n,mb:n*FRITZ_RATE_UNITS[unit]}:null;
  };
  const fritzLink=s=>/^binary_sensor\.[a-z0-9_]+$/.test(s?.entity_id||'')&&s.attributes?.device_class==='connectivity'&&['on','off'].includes(s.state)?s.state==='on'?'online':'offline':'unavailable';
  const fritzWifiSwitch=s=>/^switch\.[a-z0-9_]+$/.test(s?.entity_id||'')&&['on','off'].includes(s.state)?s.state:null;
  const fritzWifi=(master,bands)=>{
    const main=fritzWifiSwitch(master);
    return main|| (bands.some(s=>fritzWifiSwitch(s)==='on')?'on':null);
  };
  const fritzClients=s=>{
    const n=fritzNumber(s),u=String(s?.attributes?.unit_of_measurement||'');
    return Number.isInteger(n)&&n>=0&&['','devices','clients'].includes(u.toLowerCase())?n:NaN;
  };
  const fritzArt=(label,m,c)=>{
    const view=fritzView(m,c),desk=m.profile.startsWith('desk'),side=view==='side',top=view==='top';
    const fw=top?m.w:side?m.d:m.w,fh=top?m.d:m.h;
    const w=Math.min(214,118*fw/fh),h=w*fh/fw,x=150-w/2,y=73-h/2,R=v=>Math.round(v*100)/100;
    const box=(a,b,ww,hh,rad,col,stroke='none')=>'<rect x="'+R(a)+'" y="'+R(b)+'" width="'+R(ww)+'" height="'+R(hh)+'" rx="'+rad+'" fill="'+col+'" stroke="'+stroke+'" stroke-width=".65"/>';
    const text=(a,b,t,sz=4.2,fill='#6f767a',anchor='middle')=>'<text x="'+R(a)+'" y="'+R(b)+'" font-family="system-ui,sans-serif" font-size="'+sz+'" fill="'+fill+'" text-anchor="'+anchor+'">'+t+'</text>';
    const brand=(a,b,sz=7,anchor='middle')=>text(a,b,'FRITZ!Box',sz,'#626a70',anchor);
    const body='url(#fritz-white)',red='url(#fritz-red)',edge='#c5cbd0',foot='#596268',unlit='#b3b9ad';
    let art='';
    if(desk&&top){
      art+=box(x,y,w,h,7,body,edge)+box(x+w*.17,y+h*.045,w*.68,h*.15,2,red,'#a12525');
      for(let i=0;i<5;i++)art+=box(x+w*.19,y+h*(.055+.026*i),w*.64,.8,.3,'#8c171c');
      art+=m.profile==='desk7530'?'<g transform="rotate(-90 '+R(x+w*.18)+' '+R(y+h*.63)+')">'+brand(x+w*.18,y+h*.63,8)+'</g>':brand(x+w*.18,y+h*.63,8);
      const labels=['Power/DSL','WLAN','Fon/DECT','Connect/WPS','Info'];
      for(let i=0;i<5;i++){
        const bx=x+w*(.48+.09*i),by=y+h*.65;
        art+=box(bx,by,w*.018,h*.14,.8,'#d8dddf','#aeb6b9')+box(bx,by,w*.018,h*.045,.4,unlit);
        art+=text(bx+w*.009,by-3,labels[i],3.5);
      }
    }else if(desk){
      // User-facing orthographic elevation; the sloping top is not a perspective rendering.
      art+=box(x,y+h*.11,w,h*.79,5,body,edge)+box(x+w*.02,y+h*.90,w*.96,h*.10,2,foot);
      art+=box(x+w*.17,y+h*.02,w*.68,h*.11,1.2,red,'#a12525');
      art+='<path d="M'+R(x+w*.018)+' '+R(y+h*.74)+'H'+R(x+w*.982)+'" stroke="#b8c0c4" stroke-width=".7"/>';
      for(let i=0;i<28;i++)art+=box(x+w*(.05+i*.032),y+h*.91,w*.013,h*.07,.6,'#30363a');
      // Printed branding and LED labels belong to the top view, not this front lip.
    }else if(m.profile==='cable6690'){
      art+=box(x,y,w,h,4,body,edge);
      if(side){
        for(let row=0;row<18;row++)for(let col=0;col<26;col++){
          if(row>=15&&col>=2&&col<=20)continue;
          const shallow=row>=7&&row<=10;
          art+='<circle cx="'+R(x+w*(.05+.9*col/25))+'" cy="'+R(y+h*(.04+.88*row/17))+'" r="'+(shallow?.65:1)+'" fill="'+(shallow?'#dadddf':'#737b80')+'"/>';
        }
        art+=box(x+w*.05,y+h*.79,w*.74,h*.19,3,body,edge)+brand(x+w*.69,y+h*.86,7)+text(x+w*.69,y+h*.92,'CABLE',5.7);
      }else{
        art+=box(x+w*.14,y+h*.025,w*.72,h*.91,2,red,'#a52a2c');
        for(const [i,t] of ['Info','Connect','Fon','WLAN','Power/Cable'].entries()){
          const ly=y+h*(.10+.11*i);art+=box(x+w*.33,ly,w*.34,1.7,.5,unlit)+text(x+w*.5,ly+5,t,3.7,'#fff');
        }
        art+=box(x+w*.29,y+h*.75,w*.42,7,1,'#dedede','#b8b8b8')+text(x+w*.5,y+h*.75+5,'Connect',3.7,'#444');
        art+=box(x+w*.29,y+h*.84,w*.42,7,1,'#dedede','#b8b8b8')+text(x+w*.5,y+h*.84+5,'WLAN',3.7,'#444');
      }
      art+=box(x+w*.10,y+h,w*.80,2,.7,foot);
    }else if(m.profile==='wide5690'){
      art+=box(x,y,w,h,4,body,edge)+box(x+w*.55,y,w*.35,h*.075,1.2,red,'#a52a2c');
      art+=text(x+w*.64,y+h*.049,'WLAN',3.8,'#fff')+text(x+w*.79,y+h*.049,'Connect',3.8,'#fff')+box(x+w*.84,y+h*.028,w*.035,1.8,.5,unlit);
      art+=brand(x+w*.07,y+h*.16,8,'start');
      for(const [i,t] of ['Info','Fon','WLAN','Power/Internet'].entries()){
        const ly=y+h*(.18+.125*i);art+=box(x+w*.82,ly,w*.057,1.8,.5,unlit)+text(x+w*.80,ly+1.5,t,3.8,'#737b80','end');
      }
      art+=box(x+w*.035,y+h*.83,w*.90,h*.17,4,body,edge)+box(x+w*.06,y+h,w*.85,2,.6,foot);
    }else{
      // 4060: its narrow indicator face, or broad vented side with original stand.
      art+=box(x,y,w,h,4,body,edge);
      if(side){
        for(let i=0;i<20;i++)art+=box(x+w*(.12+.036*i),y+h*.025,w*.012,h*.04,.6,'#aeb6ba');
        for(let i=0;i<21;i++)art+=box(x+w*(.12+.035*i),y+h*.91,w*.013,h*.045,.6,'#899298');
        art+=box(x+w*.025,y+h*.97,w*.94,h*.04,2,body,edge);
      }else{
        art+=brand(x+w*.5,y+h*.085,7);
        for(const [i,t] of ['Info','Fon','WLAN','Power/Internet'].entries()){
          const ly=y+h*(.46+.09*i);art+=box(x+w*.34,ly,w*.32,1.5,.5,unlit)+text(x+w*.5,ly+4.9,t,3.7);
        }
        art+=box(x+w*.25,y+h*.84,w*.5,h*.105,2,'#b9232b','#9e1720')+box(x+w*.30,y+h*.855,w*.40,h*.075,1,'#f2f3f2')+text(x+w*.5,y+h*.90,'Connect',4.1);
      }
      art+=box(x-w*.02,y+h,w*1.04,3,1.4,body,edge);
    }
    // Application-side indicators, strictly separate from the physical fascia.
    return '<svg viewBox="0 0 300 180" role="img" aria-label="'+esc(label)+'" data-view="'+view+'" data-model="'+m.article+'" data-finish="'+m.finish+'" class="fritz-art"><defs><linearGradient id="fritz-white" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fafbfc"/><stop offset=".75" stop-color="#eef1f3"/><stop offset="1" stop-color="#cfd5d8"/></linearGradient><linearGradient id="fritz-red" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d64342"/><stop offset="1" stop-color="#a91e24"/></linearGradient></defs>'+art+
      '<g class="fritz-cue" aria-hidden="true"><circle class="fritz-link" cx="75" cy="151" r="3.5"/><path class="fritz-wifi" d="M103 150q8-7 16 0M106 153q5-4 10 0M111 156h.5" fill="none" stroke-width="1.6" stroke-linecap="round"/><path class="fritz-wifi-off" d="M102 156l18-10" stroke-width="1.5"/><rect class="fritz-track" x="133" y="149" width="34" height="4" rx="2"/><rect class="fritz-rx-packet" x="133" y="149.5" width="7" height="3" rx="1.5"/><rect class="fritz-track" x="178" y="149" width="34" height="4" rx="2"/><rect class="fritz-tx-packet" x="205" y="149.5" width="7" height="3" rx="1.5"/>'+text(150,145,'RX',4.8,'var(--secondary-text-color)')+text(195,145,'TX',4.8,'var(--secondary-text-color)')+'</g>'+text(150,170,'FRITZ!Box '+m.code,8,'var(--secondary-text-color)')+'</svg>';
  };

  /* Exact UK OEM pictured Omada hardware revisions. Native HA device-status only, never physical LEDs or inferred traffic. */
  const OMADA_ROWS = [
    ['eap610_v3','EAP610','V3','ap',160,33.6,'white','tp-link','disk'],
    ['eap650_v120','EAP650','V1.20','ap',160,33.6,'white','tp-link','disk'],
    ['eap670_v220','EAP670','V2.20','ap',220,32.5,'white','Omada','disk_wide'],
    ['eap773_v1','EAP773','V1','ap',220,32.5,'white','tp-link','disk_rim'],
    ['er605_v230','ER605','V2.30','gateway',158,25,'charcoal','Omada','er605'],
    ['er7206_v220','ER7206','V2.20','gateway',226,35,'charcoal','tp-link','er7206'],
    ['er8411_v1','ER8411','V1','gateway',440,44,'charcoal','tp-link','er8411'],
    ['sg2008p_v330','SG2008P','V3.30','switch',209,26,'charcoal','tp-link | Omada','sg2008p',true],
    ['sg2210p_v520','SG2210P','V5.20','switch',209,26,'charcoal','tp-link | Omada','sg2210p',true],
    ['sg2428p_v520','SG2428P','V5.20','switch',440,44,'charcoal','tp-link | Omada','sg2428p',true],
    ['sg3428_v240','SG3428','V2.40','switch',440,44,'charcoal','Omada','sg3428'],
    ['oc200_v3','OC200','V3','controller',100,25,'charcoal','Omada','oc200'],
    ['oc300_v120','OC300','V1.20','controller',294,44,'charcoal','Omada','oc300']
  ];
  const OMADA_MODELS=Object.fromEntries(OMADA_ROWS.map(([id,code,revision,kind,w,h,finish,logo,profile,poe])=>['omada_'+id,{omada:true,label:'TP-Link Omada '+code+' '+revision,code,revision,kind,w,h,finish,logo,profile,poe:!!poe,views:profile==='sg2008p'||profile==='sg2210p'?['front','rear']:kind==='ap'?['front','side']:['front']} ]));
  const omadaNormal=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const OMADA_ALIASES=Object.fromEntries(Object.entries(OMADA_MODELS).flatMap(([k,m])=>[m.code+' '+m.revision,'Omada '+m.code+' '+m.revision,'TP-Link Omada '+m.code+' '+m.revision].map(a=>[omadaNormal(a),k])));
  const OMADA_STATUS=['connected','disconnected','pending','heartbeat_missed','isolated','adopt_failed','managed_externally'];
  const omadaRegistry=(h,id,key,device)=>{const r=h?.entities?.[id];return !r||r.platform==='tplink_omada'&&(key==='firmware'?/^update\./.test(id):r.translation_key===key)&&(!device||r.device_id===device);};
  const omadaStatus=(s,h,id,kind)=>s&&/^sensor\./.test(s.entity_id||'')&&s.attributes?.device_class==='enum'&&omadaRegistry(h,id,'device_status')&&OMADA_STATUS.includes(s.state)&&(kind!=='controller'||s.state==='connected')?s.state:'unavailable';
  const omadaPercent=(s,h,id,key,device)=>{if(!s||!/^sensor\./.test(s.entity_id||'')||s.attributes?.unit_of_measurement!=='%'||!omadaRegistry(h,id,key,device)||!/^\d+(?:\.\d+)?$/.test(String(s.state).trim()))return NaN;const v=Number(s.state);return v<=100?v:NaN;};
  // Explicit online-detection of a single mapped WAN port. LAN connectivity or WAN physical link are not internet detection.
  const omadaWan=(s,h,id,device)=>/^binary_sensor\./.test(s?.entity_id||'')&&s.attributes?.device_class==='connectivity'&&omadaRegistry(h,id,'online_detection',device)&&['on','off'].includes(s.state)?s.state:'unknown';
  const omadaArt=(label,m,c)=>{
    const view=m.views.includes(c.view)?c.view:'front',n=v=>Math.round(v*100)/100,rect=(x,y,w,h,rx,fill,stroke='none',sw=.55)=>'<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>',text=(x,y,t,size=3.1,fill='#c1c8ce',anchor='start')=>'<text x="'+n(x)+'" y="'+n(y)+'" text-anchor="'+anchor+'" fill="'+fill+'" font-size="'+size+'" font-family="Arial,sans-serif">'+esc(t)+'</text>',dot=(x,y,r=.85)=>'<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+r+'" fill="#819086" stroke="#272e30" stroke-width=".35"/>',dark='#2e353a',caseFill='url(#omada-dark)',port=(x,y,w=9,h=7)=>'<g data-physical-socket="rj45">'+rect(x,y,w,h,.5,'#adb3b6','#75818a')+rect(x+.85,y+1,w-1.7,h-1.65,.25,'#10171c')+rect(x+w*.27,y+h*.72,w*.46,h*.21,.1,'#3d4549')+Array.from({length:6},(_,i)=>rect(x+w*.2+i*w*.12,y+h*.18,.35,h*.32,.08,'#78806f')).join('')+'</g>',sfp=(x,y,w=9,h=5)=>'<g data-physical-socket="sfp">'+rect(x,y,w,h,.2,'#9ba3a6','#7d868a')+rect(x+.6,y+.6,w-1.2,h-1.2,.1,'#1b2024')+'</g>',usb=(x,y,w=9,h=3,blue=false)=>'<g data-physical-socket="usb">'+rect(x,y,w,h,.25,'#a9b3b7')+rect(x+.7,y+.55,w-1.4,h-1.1,.1,blue?'#267ba1':'#1a1d20')+'</g>';
    let art='';
    if(m.kind==='ap'){
      if(view==='front'){
        const rad=m.w===160?53:59; art='<circle cx="150" cy="77" r="'+rad+'" fill="url(#omada-white)" stroke="#d8dce0" stroke-width=".8"/>';
        if(m.profile==='disk_rim')art+='<circle cx="150" cy="77" r="'+(rad-2.1)+'" fill="none" stroke="#dfe4e7" stroke-width="1.1"/>';
        art+='<circle cx="150" cy="77" r="'+n(rad*.335)+'" fill="url(#omada-center)" stroke="#dce0e3" stroke-width=".8"/>'+text(150,78,m.logo,5.6,'#92999f','middle')+(m.logo==='Omada'?text(150,84,'by TP-Link',2.8,'#999fa3','middle'):'');
        art+=rect(149,77+rad*.82,2,3,.7,'#aebec2');
      } else {
        const w=166,h=w*m.h/m.w,x=150-w/2,y=78-h/2;
        art=rect(x,y,w,h/2,3,'url(#omada-white)','#d1d7da')+'<path d="M'+x+' '+n(y+h*.48)+'L'+n(x+w*.095)+' '+n(y+h)+'H'+n(x+w*.905)+'L'+n(x+w)+' '+n(y+h*.48)+'Z" fill="#d6dade" stroke="#bfc5ca" stroke-width=".45"/>';
        art+=Array.from({length:27},(_,i)=>'<path d="M'+n(x+w*.12+i*w*.029)+' '+n(y+h*.54)+'l2 '+n(h*.39)+'" stroke="#a9b0b5" stroke-width=".65"/>').join('');
      }
    }else{
      const w=m.w>=294?270:m.w>=200?244:m.w>=150?210:160,h=w*m.h/m.w,x=(300-w)/2,y=75-h/2,top=y+h*.22,ph=h*.44;
      const X=p=>x+w*p, Y=p=>y+h*p, R=(a,b,c,d,rx,f,s)=>rect(X(a),Y(b),w*c,h*d,rx,f,s),P=(a,b,width=.068,height=.53)=>port(X(a),Y(b),w*width,h*height),S=(a,b,width=.048,height=.33)=>sfp(X(a),Y(b),w*width,h*height),U=(a,b,width=.045,height=.12,blue=false)=>usb(X(a),Y(b),w*width,h*height,blue),D=(a,b)=>dot(X(a),Y(b),Math.min(1.05,h*.04)),cols=(start,count,pitch,at=.28,width=.062,height=.5)=>Array.from({length:count},(_,i)=>P(start+i*pitch,at,width,height)).join('');
      art=rect(x,y,w,h,1.2,caseFill,'#575e64')+R(.009,.06,.982,.87,1.05,'#363b40','#252c30');
      if(view==='rear'){
        art+=R(.035,.28,.05,.43,.4,'#9ea4aa')+R(.04,.32,.04,.34,.2,'#14191d')+cols(.185,8,.073,.24,.061,.57);if(m.profile==='sg2210p') art+=S(.79,.38,.065,.36)+S(.87,.38,.065,.36);
      } else if(m.profile==='er605'){
        art+=text(X(.025),Y(.24),m.logo,4.9)+text(X(.14),Y(.18),'PWR')+text(X(.14),Y(.41),'SYS')+text(X(.14),Y(.64),'USB')+D(.19,.18)+D(.19,.41)+D(.19,.64)+R(.25,.17,.035,.59,.35,'#b2b6bc','#79838a')+R(.256,.24,.023,.45,.1,'#171d22')+cols(.335,5,.101,.17,.088,.59)+D(.89,.69)+text(X(.96),Y(.14),m.code,3.2,'#d5dce2','end');
      } else if(m.profile==='er7206'){
        art+=text(X(.03),Y(.27),m.logo,5)+text(X(.035),Y(.80),m.code,4)+D(.16,.45)+D(.20,.45)+D(.16,.65)+D(.20,.65)+R(.25,.21,.035,.50,.3,'#a8b1b7')+R(.256,.26,.023,.40,.1,'#2d89b5')+S(.41,.34,.068,.36)+cols(.54,5,.076,.24,.066,.53)+D(.96,.7);
      } else if(m.profile==='er8411'){
        art+=text(X(.025),Y(.24),m.logo,4.8)+text(X(.025),Y(.78),m.code)+Array.from({length:8},(_,i)=>D(.12+.022*(i%4),.30+.3*Math.floor(i/4))).join('')+U(.31,.60,.035,.16,true)+U(.39,.60,.035,.16,true)+P(.455,.39,.038,.38)+S(.505,.49,.034,.29)+S(.55,.49,.034,.29)+S(.595,.49,.034,.29)+cols(.64,8,.043,.35,.038,.44);
      } else if(/^sg2(?:008|210)p$/.test(m.profile)){
        const nPort=m.profile==='sg2008p'?8:10;art+=text(X(.035),Y(.26),m.logo,5)+text(X(.035),Y(.56),m.code,4)+text(X(.035),Y(.76),'Gigabit Switch',3)+[.21,.37,.53,.69].map(p=>D(.26,p)).join('');
        art+=Array.from({length:nPort},(_,i)=>D(.42+i*.048,.68)).join('')+Array.from({length:m.profile==='sg2008p'?4:8},(_,i)=>D(.42+i*.048,.39)).join('')+D(.89,.67)+D(.94,.30)+D(.94,.48)+D(.94,.66);
      } else if(['sg2428p','sg3428'].includes(m.profile)){
        art+=text(X(.026),Y(.25),m.logo,4.3)+text(X(.026),Y(.72),m.code,3.4)+Array.from({length:24},(_,i)=>D(.12+.0105*(i%12),.38+.24*Math.floor(i/12))).join('');
        if(m.profile==='sg3428'){art+=P(.292,.53,.036,.33)+U(.332,.67,.028,.11);}
        else art+=R(.255,.32,.06,.42,.3,'#31393d','#707a81')+D(.34,.23)+D(.34,.46)+D(.34,.68);
        for(let g=0;g<3;g++)for(let row=0;row<2;row++)art+=cols(.375+g*.144,4,.031,.17+row*.38,.028,.34);
        art+=Array.from({length:4},(_,i)=>S(.83+i*.037,.58,.033,.24)).join('');
      } else if(m.profile==='oc200'){
        art+=D(.07,.38)+D(.07,.62)+text(X(.025),Y(.2),'Cloud',4)+text(X(.025),Y(.83),'Power',3.8)+P(.15,.17,.17,.61)+P(.36,.17,.17,.61)+U(.57,.44,.13,.19)+D(.76,.55)+text(X(.975),Y(.16),m.code,4,'#cbd0d4','end')+text(X(.975),Y(.82),m.logo,5,'#d6dce1','end');
      } else if(m.profile==='oc300'){
        art+=text(X(.035),Y(.22),m.logo,5)+text(X(.035),Y(.77),m.code,3.5)+D(.57,.70)+D(.61,.48)+D(.61,.73)+P(.65,.35,.064,.53)+P(.73,.35,.064,.53)+U(.83,.62,.065,.18,true);
      }
    }
    return '<svg viewBox="0 0 300 180" role="img" aria-label="'+esc(label)+'" data-view="'+view+'" data-model="'+m.code+'" data-revision="'+m.revision+'" data-finish="'+m.finish+'" class="omada-art"><defs><linearGradient id="omada-dark" x2="0" y2="1"><stop stop-color="#4b5156"/><stop offset="1" stop-color="#22292e"/></linearGradient><linearGradient id="omada-white" x2="0" y2="1"><stop stop-color="#fafbfc"/><stop offset="1" stop-color="#e0e4e7"/></linearGradient><radialGradient id="omada-center"><stop stop-color="#f5f6f6"/><stop offset=".88" stop-color="#e5e8ea"/><stop offset="1" stop-color="#ced4d8"/></radialGradient></defs>'+art+'<g class="omada-cue" aria-hidden="true"><circle class="omada-status-dot" cx="111" cy="147" r="4"/><circle class="omada-status-ring" cx="111" cy="147" r="6" fill="none" stroke-width="1.3"/><rect class="omada-wan-track" x="146" y="145" width="44" height="4" rx="2"/><rect class="omada-wan-fill" x="146" y="145" width="44" height="4" rx="2"/></g>'+text(150,169,m.code+' '+m.revision,8,'var(--secondary-text-color)','middle')+'</svg>';
  };

  // ASUSWRT reports software measurements, not physical lamp or port state.
  // OEM overall bounds where specified; AX88U antenna height is a manual-based drawing proportion, not a published dimension.
  const ASUS_MODELS = {
    asus_zenwifi_xt8_white: { label:'ASUS ZenWiFi XT8 (white)', profile:'xt8', finish:'white', w:160, h:161.5, d:75 },
    asus_zenwifi_xt8_black: { label:'ASUS ZenWiFi XT8 (black)', profile:'xt8', finish:'black', w:160, h:161.5, d:75 },
    asus_zenwifi_pro_xt12: { label:'ASUS ZenWiFi Pro XT12', profile:'pro12', finish:'black', w:115, h:241, d:115 },
    asus_zenwifi_pro_et12: { label:'ASUS ZenWiFi Pro ET12', profile:'pro12', finish:'black', w:115, h:241, d:115 },
    asus_zenwifi_bq16: { label:'ASUS ZenWiFi BQ16 (white)', profile:'bq16', finish:'white', w:174.2, h:214, d:72 },
    asus_rt_ax58u: { label:'ASUS RT-AX58U', profile:'ax58', finish:'black', w:224, h:160, d:129 },
    asus_rt_ax86u: { label:'ASUS RT-AX86U', profile:'ax86', finish:'black', w:242, h:325, d:100 },
    asus_rt_ax88u: { label:'ASUS RT-AX88U', profile:'ax88', finish:'black', w:300, h:200, d:188 },
  };
  for (const m of Object.values(ASUS_MODELS)) m.asus=true;
  const asusNum = s => /^sensor\.[a-z0-9_]+$/.test(s?.entity_id||'') && /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(s.state).trim()) && Number.isFinite(Number(s.state)) ? Number(s.state) : NaN;
  const asusRate=(s,e,k)=>{
    const n=asusNum(s),unit=s?.attributes?.unit_of_measurement, f={'bit/s':1e-6,'kbit/s':.001,'Mbit/s':1,'Gbit/s':1000,'B/s':8e-6,'kB/s':.008,'MB/s':8,'GB/s':8000}[unit];
    if(e?.platform==='asuswrt'&&e.translation_key&&e.translation_key!==k+'_speed')return null;
    if(/(?:^|[_.])(?:max(?:imum)?|link|capacity)(?:_|$)/i.test(s?.entity_id||'')||typeof f!=='number'||n<0||!Number.isFinite(n)||s.attributes?.device_class!=='data_rate')return null;
    return {n,unit,mb:n*f};
  };
  const asusLink=s=>/^binary_sensor\.[a-z0-9_]+$/.test(s?.entity_id||'')&&s.attributes?.device_class==='connectivity'&&['on','off'].includes(s.state)?s.state==='on'?'online':'offline':'unavailable';
  const asusArt=(m,label)=>{
    const dark=m.finish==='black', body=dark?'#282a2d':'#e6e8e9',edge=dark?'#5d6267':'#aeb6ba',ink=dark?'#b5b9bb':'#7b8285';
    const r=(x,y,w,h,rx,f,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width=".7"/>`;
    const text=(x,y,t,size=6,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}" font-family="Arial,sans-serif">${t}</text>`;
    const ant=(x,y,h,w=5)=>r(x-w/2,y,w,h,2.2,'#25272a','#55595e');
    let art='',w=m.w,h=m.h; // AX88U published body 60.5mm, antennas illustrated from its manual, not claimed dimensions.
    const s=Math.min(190/w,135/h), W=w*s,H=h*s,x=150-W/2,y=12+(135-H)/2;
    if(m.profile==='xt8'||m.profile==='bq16'){
      art+=r(x,y,W,H,Math.min(9,W*.07),body,edge)+r(x+2,y+2,W-4,H-4,7,'url(#asusface)');
      if(m.profile==='xt8'){art+=r(x+W*.08,y+H*.08,W*.84,H*.72,3,'url(#asusbrush)');art+=text(150,y+H*.82,'ASUS',8);art+=r(148,y+H*.9,4,1.2,.5,dark?'#555':'#a6abae');}
      else {art+=text(150,y+H*.88,'ASUS',8);}
    }else if(m.profile==='pro12'){
      art+=r(x,y,W,H,4,body,edge)+r(x+2,y+2,W-4,H*.24,2,'#383e45','#676f77');
      art+=r(x+5,y+5,W-10,H*.20,2,'#232b35','#515c68');
      for(let i=0;i<12;i++)art+=r(x+3+i*(W-6)/12,y+H*.27,(W-8)/24,H*.65,1,'#111417','#414649');
      art+=text(150,y+H*.15,'ASUS',6,'#9da5ab');
    }else{
      const upright=m.profile==='ax86', n=upright?3:4, bh=upright?H*.56:m.profile==='ax88'?60.5*s:H*.29, by=y+H-bh;
      for(let i=0;i<n;i++)art+=ant(x+W*(.12+i*.76/(n-1)),y,by-y+bh*.13,m.profile==='ax88'?6:5);
      art+=r(x,by,W,bh,Math.min(4,bh*.1),body,edge)+r(x+2,by+2,W-4,bh-4,2,'url(#asusface)');
      if(upright){for(let i=0;i<13;i++)art+=r(x+W*.10+i*W*.06,by+bh*.12,W*.026,bh*.57,1,'#1c1f21');art+=r(x+W*.05,by+bh*.73,W*.90,bh*.10,2,'#78302c');}
      if(m.profile==='ax88'){art+=r(x+W*.08,by+bh*.35,W*.12,bh*.38,1,'#101417','#555');art+=r(x+W*.76,by+bh*.35,W*.08,bh*.35,1,'#3b3d3f');art+=r(x+W*.86,by+bh*.35,W*.08,bh*.35,1,'#3b3d3f');}
      const count=upright?10:m.profile==='ax88'?16:8;
      for(let i=0;i<count;i++)art+=r(x+W*.26+i*W*.48/count,by+bh*.87,Math.max(1,W*.018),1,.4,'#656a6d');
    }
    return `<svg viewBox="0 0 300 170" role="img" aria-label="${esc(label)}" class="asus-art"><defs><linearGradient id="asusface"><stop stop-color="${dark?'#1b1e20':'#c7ccce'}"/><stop offset=".25" stop-color="${body}"/><stop offset=".80" stop-color="${dark?'#303235':'#f0f1f2'}"/><stop offset="1" stop-color="${edge}"/></linearGradient><pattern id="asusbrush" width="1" height="2" patternUnits="userSpaceOnUse"><path d="M0 1H1" stroke="${ink}" opacity=".11" stroke-width=".3"/></pattern></defs><g class="asus-cabinet" data-profile="${m.profile}" data-finish="${m.finish}">${art}</g><g class="asus-flow asus-rx" style="display:none"><text x="70" y="151" text-anchor="middle" font-size="6" fill="#65c4e8">RX</text><path d="M95 157H45" stroke="#65c4e8" stroke-width="1.3"/><path class="asus-packet" d="M95 157H45" stroke="#bde7f7" stroke-width="2.1" stroke-dasharray="6 44"/></g><g class="asus-flow asus-tx" style="display:none"><text x="230" y="151" text-anchor="middle" font-size="6" fill="#ebbe6d">TX</text><path d="M205 157H255" stroke="#ebbe6d" stroke-width="1.3"/><path class="asus-packet" d="M205 157H255" stroke="#ffe0a7" stroke-width="2.1" stroke-dasharray="6 44"/></g></svg>`;
  };

  // Exact indoor Deco nodes tested by tplink_deco. Legacy M4 retains its own path.
  const DECO_ROWS = [
    ['M5',120,38,'disc'], ['M9 Plus',144,46,'disc'], ['P7',120,38,'disc'],
    ['P9',90.7,190,'vent'], ['PX50',105,169,'vent'],
    ['S4',90.7,162.3,'notch'], ['S7',90.7,162.3,'notch'],
    ['X20',110,114,'curl'], ['X50',110,114,'curl'], ['X60',110,114,'curl'],
    ['X68',105,168,'vent'], ['XE75',105,169,'vent'],
    ['X73-DSL',130,210.5,'wing'], ['X90',130,210,'wing'],
  ];
  const DECO_MODELS = Object.fromEntries(DECO_ROWS.map(([code,w,h,shape])=>[
    'tplink_deco_'+code.toLowerCase().replace(/[ -]/g,'_'),
    {deco:true,code,w,h,shape,label:'TP-Link Deco '+code+(code==='X73-DSL'?' (V1.0)':'')}
  ]));
  const decoKey = name => String(name||'').trim().toLowerCase().replace(/^tp-link +/,'').replace(/^deco +/,'');
  const decoStatus = (m,s,reg) => {
    const a=s?.attributes;
    if(!/^device_tracker\.[a-z0-9_]+$/.test(s?.entity_id||'') || (reg?.platform && reg.platform!=='tplink_deco') ||
       a?.restored===true || a?.device_type!=='deco' || decoKey(a.device_model)!==m.code.toLowerCase())return 'unavailable';
    if(m.code==='X73-DSL' && !/^v?1\.0$/i.test(String(a.hw_version)))return 'unavailable';
    return s.state==='home'?'online':s.state==='not_home'?'offline':'unavailable';
  };
  const decoArt = (m,label,view) => {
    const {shape,code}=m,disc=shape==='disc',wing=shape==='wing',top=disc&&view==='top';
    const scale=Math.min(228/m.w,134/m.h),w=m.w*scale,h=m.h*scale;
    const mark=(x,y,t,size=6)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="system-ui" fill="#78818a">${t}</text>`;
    const lid=shape==='curl'?'#e3e7ea':'#292c32';
    let face='';
    if(top){
      face=`<circle r="66" fill="url(#deco-shell)" stroke="#bfc6cd"/>
        <path d="M-65 0 Q-51 -71 10 -65 Q49 -60 64 -18 Q13 -20 0 0Z" fill="#fff" opacity=".6"/>
        <path d="M-65 0 Q-44 -8 0 0" stroke="#b4bbc4" fill="none"/>
        <circle r="1.9" fill="#8d9499"/>`+mark(0,47,'tp-link',7);
    }else if(disc){
      face=`<path d="M-112 -8 Q-108 -35 -42 -35 Q-2 -38 55 -34 Q110 -32 113 -8 L109 18 Q96 34 0 35 Q-96 34 -109 18Z" fill="url(#deco-shell)" stroke="#bcc4ce"/>
        <path d="M-112 1 Q-88 17 0 17 T112 1" fill="none" stroke="#9ca5b0"/>
        <path d="M-90 -31 Q-47 -36 0 -35 L-32 -28Z" fill="#d8dce1"/>`+mark(0,3,'tp-link',9);
      face=`<g transform="scale(${w/226} ${h/70})">${face}</g>`;
    }else if(wing){
      face=`<path d="M-42 -63 Q-20 -71 42 -63 L36 61 Q0 73 -36 61Z" fill="url(#deco-shell)" stroke="#b2bac2"/>
        <path d="M-41 -63 Q-7 -55 0 -65 Q20 -72 42 -63 Q6 -54 -41 -63" fill="#f6f7f9" stroke="#c0c6ce"/>
        <path d="M-40 -62 L-34 60 L-29 63 L-32 -60Z" fill="#c1c7cf"/>
        <path d="M-32 -60 L-29 63" stroke="#fff" stroke-width="2"/>
        <path d="M-32 49v12" stroke="#949c9e" stroke-width="1.6"/>`+mark(9,53,'deco',5);
    }else{
      const notch=shape==='notch',curl=shape==='curl';
      face=`<g transform="translate(${-w/2} ${-h/2})">
        <path d="M0 5 H${w} V${h-5} Q${w/2} ${h+4} 0 ${h-5}Z" fill="url(#deco-shell)" stroke="#c1c7cc"/>
        <ellipse cx="${w/2}" cy="5" rx="${w/2}" ry="5" fill="${lid}" stroke="#adb3bb" stroke-width=".55"/>`;
      if(curl)face+=`<path d="M1 5 Q${w*.4} 0 ${w*.6} 5 T${w-1} 5 Q${w*.56} 13 1 5" fill="#fff"/>`;
      else{
        face+=Array.from({length:5},(_,i)=>`<ellipse cx="${w/2}" cy="5" rx="${w*(.2+.064*i)}" ry="${1.5+i*.65}" fill="none" stroke="#636970" stroke-width=".5"/>`).join('');
        if(notch)face+=`<path d="M${w*.34} 9h${w*.32}l-3 4h${-w*.32+6}Z" fill="#35383b"/>`;
      }
      face+=mark(curl?w*.71:w/2,h-12,notch||code==='P9'?'tp-link':code==='XE75'?'deco 6E':'deco',curl?8:6)+'</g>';
    }
    return `<svg class="deco-art" viewBox="0 0 300 174" role="img" aria-label="${esc(label)}" data-view="${top?'top':'front'}" data-model="${code}">
      <defs><linearGradient id="deco-shell"><stop stop-color="#c0c6ce"/><stop offset=".12" stop-color="#f1f3f8"/><stop offset=".43" stop-color="#fff"/><stop offset=".88" stop-color="#e7eaf0"/><stop offset="1" stop-color="#bcc3cc"/></linearGradient></defs>
      <g transform="translate(150 74)">${face}</g>
      <rect class="deco-state" x="130" y="153" width="40" height="3" rx="1.5"/>
    </svg>`;
  };

  // Original hardware only. Front-panel marks are fixed, never simulated telemetry.
  // RouterOS diagnostics are independent of physical port activity.
  const MIKROTIK = {
    mikrotik_rb4011_rm: ['RB4011iGS+RM','4011','graphite'],
    mikrotik_rb4011_wifi: ['RB4011iGS+5HacQ2HnD-IN','4011','graphite',4],
    mikrotik_rb5009ug: ['RB5009UG+S+IN','5009','graphite'],
    mikrotik_rb5009upr: ['RB5009UPr+S+IN','5009','graphite'],
    mikrotik_l009_rm: ['L009UiGS-RM','l009','red'],
    mikrotik_l009_wifi: ['L009UiGS-2HaxD-IN','l009','red',2],
    mikrotik_hex_2024: ['E50UG','hex','white',0,'hEX (2024)'],
    mikrotik_hex_s_2025: ['E60iUGS','hexs','grey',0,'hEX S (2025)'],
    mikrotik_hap_ax2: ['C52iG-5HaxD2HaxD-TC','ax2','black',0,'hAP ax²'],
    mikrotik_hap_ax3: ['C53UiG+5HPaxD2HPaxD','ax3','black',2,'hAP ax³']
  };
  // Earlier hEX enclosures have different port banks from E50UG and E60iUGS.
  const HEX_ORIGINAL = {
    mikrotik_rb750gr3: ['RB750Gr3','hex-original','white-turquoise',0,'hEX (RB750Gr3)'],
    mikrotik_rb760igs: ['RB760iGS','hex-original','graphite-orange',0,'hEX S (RB760iGS)'],
    mikrotik_rb750r2: ['RB750r2','hex-original','white-turquoise',0,'hEX lite (RB750r2)'],
    mikrotik_rb750upr2: ['RB750UPr2','hex-original','white-yellow',0,'hEX PoE lite (RB750UPr2)'],
    mikrotik_rb960pgs: ['RB960PGS','hex-original','white-yellow',0,'hEX PoE (RB960PGS)'],
  };
  const mkProfiles=rows=>Object.fromEntries(Object.entries(rows).map(([key,[code,shape,finish,antennas=0,name]])=>
    [key,{label:'MikroTik '+(name||code),mikrotik:true,code,shape,finish,antennas}]));
  const mikrotikModels=mkProfiles(MIKROTIK);
  const hexOriginalModels=mkProfiles(HEX_ORIGINAL);
  function mikrotikFront({code,shape,finish,antennas,label}){
    const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
    const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
    const ink='#13171c',steel='#b3b6b8',edge='#50565a';
    const jack=(x,y,w=20)=>`<g transform="translate(${x} ${y}) scale(${w/20})">
      ${rect(0,0,20,16,steel,1)+rect(1,1,18,13,ink)+rect(6,12,8,4,ink)}
      ${row(8,i=>rect(4+i*1.6,2,.8,3,'#b7a887'))}</g>`;
    const socket=(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="${ink}" stroke="${edge}"/><circle cx="${x}" cy="${y}" r="1" fill="${steel}"/>`;
    const sfp=(x,y)=>rect(x,y,23,13,edge)+rect(x+1,y+1,21,11,ink)+rect(x+5,y+10,13,1,steel);
    const mark=(x,y,t,color=steel)=>`<text x="${x}" y="${y}" font-family="sans-serif" font-size="5" fill="${color}">${t}</text>`;
    const red=shape==='l009', light=shape==='hex', tall=shape==='ax2';
    let art='';
    if(antennas){
      const xs=antennas===4?[55,119,181,245]:red?[39,261]:[73,227];
      art+=xs.map(x=>`<path d="M${x} 112 l${(x-150)*(red ? .15 : .42)} -102" stroke="#333538" stroke-width="${red?15:7}" stroke-linecap="round"/>`).join('');
    }
    if(shape==='hex-original'){
      const dark=code==='RB760iGS',fiber=dark||code==='RB960PGS',poe=finish==='white-yellow';
      const face=dark?'#a6a8a8':code==='RB750r2'?'#14bbbc':'#73cac9', edgeColor=dark?'#333639':'#edf0f1';
      const title=dark?'hEX S':code==='RB750Gr3'?'hEX':code==='RB750r2'?'hEX lite':fiber?'hEX PoE':'hEX PoE lite';
      art+=rect(16,65,268,67,edgeColor,4)+rect(19,69,262,59,face,1)
        +rect(26,74,27,49,dark?'#3b4043':poe&&!fiber?'#efc72b':'#d8d9d8',1)
        +mark(32,81,'Power',dark?steel:ink)+socket(39,98)
        +rect(96,75,179,48,'#d3d4d1',1)
        +(poe?rect(132,75,143,48,'#efc726'):dark?rect(239,75,36,48,'#db8b49'):'')
        +mark(58,88,title,ink)
        +(fiber?sfp(61,98):rect(59,96,4,4,ink,2)+rect(68,95,8,8,edge,1)+rect(82,95,8,8,edge,1))
        +(code==='RB750Gr3'?rect(56,116,35,2,edge):'')
        +rect(99,84,173,31,'#b9b9b6')
        +row(5,i=>mark(114+i*34,81,i+1,ink)+jack(101+i*34,87,33))
        +mark(105,121,'PoE in',ink)+mark(173,121,poe?'LAN   PoE out':'LAN',ink);
    }else if(shape==='4011'){
      art+=rect(20,103,260,30,'url(#mkHull)',2)+sfp(27,112)
        +row(10,i=>jack(54+i*21+(i>=5?11:0),111,21))+mark(125,109,'MikroTik');
    }else if(red||shape==='5009'){
      art+=rect(14,107,272,23,ink,3)+rect(21,100,258,33,'url(#mkHull)',2)
        +rect(14,109,14,6,red?'#ac3124':edge)+rect(272,109,14,6,red?'#ac3124':edge)
        +socket(37,119)+sfp(46,113)+rect(74,115,16,8,ink)+rect(76,119,12,2,'#4687ac')
        +row(8,i=>jack(95+i*21+(i>=4?3:0),108,21))+mark(32,108,'MikroTik')
        +row(8,i=>mark(104+i*21+(i>=4?3:0),130,i+1));
    }else if(light||shape==='hexs'){
      art+=rect(38,79,224,53,light?'#e3e8ed':'#41484d',3)
        +rect(41,82,218,46,light?'#96e0df':'#a0a9b0',2)+socket(54,105)
        +(light?mark(67,108,'hEX',ink):sfp(65,101)+mark(67,95,'hEX S',ink))
        +row(5,i=>jack(94+i*32,95,32)+mark(108+i*32,91,i+1,ink));
    }else if(tall){
      art+=rect(112,133,76,5,steel,2)+rect(128,5,44,128,'url(#mkHull)',5)
        +row(5,i=>`<g transform="translate(151 ${10+20*i}) rotate(90)">${jack(0,0,19)}</g>`)
        +row(18,i=>rect(157,10+i*6,9,3,ink,1))+socket(143,121);
    }else{
      art+=rect(62,104,176,27,'url(#mkHull)',5)+rect(66,116,168,3,ink,1)
        +row(8,i=>rect(127+i*6,112,3,2,'#6e747a',1));
    }
    return `<svg class="mk-front" role="img" aria-label="${label}" data-code="${code}" data-finish="${finish}" viewBox="0 ${antennas||tall?0:52} 300 ${antennas||tall?144:92}">
      <defs><linearGradient id="mkHull" x2="0" y2="1"><stop stop-color="${red?'#da5040':'#55585c'}"/><stop offset="1" stop-color="${red?'#8e241b':'#202226'}"/></linearGradient></defs>
      ${art}</svg>`;
  }

  const NETGEAR_MODELS = {
    netgear_r6300: {label:'NETGEAR R6300',netgear:true,code:'R6300'},
    netgear_wndr4500: {label:'NETGEAR WNDR4500',netgear:true,code:'WNDR4500'}
  };
  function netgearArt(m,label){
    const wide=m.code==='R6300';
    return `<svg class="ng-art" viewBox="0 0 300 174" role="img" aria-label="${esc(label)}" data-model="${m.code}">
      <defs>
        <linearGradient id="ng-gloss" x2=".45" y2="1"><stop stop-color="#65666a"/><stop offset=".42" stop-color="#38393d"/><stop offset="1" stop-color="#141517"/></linearGradient>
        <linearGradient id="ng-edge"><stop stop-color="#929399"/><stop offset=".32" stop-color="#f3f2f0"/><stop offset=".84" stop-color="#c2c1c6"/><stop offset="1" stop-color="#89898d"/></linearGradient>
      </defs>
      <ellipse cx="150" cy="158" rx="${wide?96:35}" ry="4" fill="#000" opacity=".16"/>
      ${wide?`<rect x="61" y="16" width="178" height="142" rx="2" fill="#171619" stroke="#868588"/>
        <path d="M62 142H238V157H62Z" fill="#9b5310"/><path d="M62 152H238V157H62Z" fill="#ffae34"/>
        <rect x="61" y="16" width="178" height="129" rx="2" fill="url(#ng-gloss)" stroke="#68696c"/>
        <text x="150" y="84" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="7" fill="#eee">NETGEAR</text>
        <path d="M136 136h28" stroke="#999" stroke-width="2" stroke-dasharray="4 4"/>`:
        `<path d="M153 9H163V151H181L184 158H116L119 151H153Z" fill="url(#ng-edge)" stroke="#aaa"/>
        <rect x="139" y="8" width="21" height="140" rx="2" fill="#19181a" stroke="#87878b"/>
        <rect x="140" y="17" width="18" height="122" fill="url(#ng-gloss)"/>
        <path d="M140 32h18M140 47h18" stroke="#131216"/>
        <g fill="#cdcdd0" font-family="sans-serif" font-size="5" text-anchor="middle"><text x="149" y="26">WPS</text><text x="149" y="41">WiFi</text>
        ${['⏻','◎','2.4','5','1','2','3','4','USB','USB'].map((v,i)=>`<text x="149" y="${56+i*8.6}">${v}</text>`).join('')}</g>
        <path d="M157 21v114" stroke="#797b7e" stroke-dasharray="4 5"/>`}
    </svg>`;
  }

  const MODELS = {
    ...mikrotikModels,
    ...NETGEAR_MODELS,
    ...FRITZ_MODELS,
    ...OMADA_MODELS,
    ...ASUS_MODELS,
    ...DECO_MODELS,
    freebox_pop: {
      label: 'Freebox Pop', pw: 601, ph: 335, box: [70, 56, 160, 89], wave: [150, 52],
      img: window.__acImg("internet-box",0),
      // voyant blanc sur le rebord avant
      led: `<ellipse class="ledglow" cx="300" cy="272" rx="14" ry="10"/><circle class="led" cx="300" cy="272" r="5"/>`,
      svg: `
        <path d="M8 138 V204 A292 124 0 0 0 592 204 V138 Z" fill="url(#ib-fbside)"/>
        <ellipse cx="300" cy="138" rx="292" ry="130" fill="url(#ib-fbtop)"/>
        <ellipse cx="300" cy="138" rx="292" ry="130" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
        <rect x="252" y="70" width="270" height="40" rx="20" fill="url(#ib-fbslot)"/>
        <text x="338" y="98" fill="#e8e8ea" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="30" letter-spacing="1">free</text>
        <circle cx="486" cy="90" r="22" fill="#15161a"/><circle cx="486" cy="90" r="22" fill="none" stroke="#5a5c63" stroke-width="2"/>
        <path d="M478 84 L492 90 L478 96 Z" fill="#8a8d96"/>`,
    },
    // freebox_ultra : Freebox Ultra (Free), photo détourée ; le voyant s'allume autour du bouton rond à droite de la fente
    freebox_ultra: {
      label: 'Freebox Ultra', pw: 300, ph: 140, box: [70, 70.3, 160, 74.7], wave: [150, 66.3],
      img: window.__acImg("internet-box",1),
      led: `<ellipse class="ledglow" cx="222.4" cy="34.0" rx="20.6" ry="8.7"/><circle class="led" cx="222.4" cy="34.0" r="4.4"/>`,
      svg: `
        <rect x="6" y="44" width="288" height="84" rx="41" fill="url(#ib-fbside)"/>
        <rect x="6" y="6" width="288" height="87" rx="44" fill="url(#ib-fbtop)"/>
        <rect x="6" y="6" width="288" height="87" rx="44" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
        <rect x="133" y="25" width="78" height="17" rx="9" fill="url(#ib-fbslot)"/>
        <text x="149" y="38" fill="#e8e8ea" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="14">free</text>
        <circle cx="222.4" cy="34.0" r="9.5" fill="#d5d8de" stroke="#8c8f96" stroke-width="1.5"/>`,
    },
    // freebox_revolution : Freebox Server Révolution (v6, Free), photo détourée ; l'afficheur jaune de la façade montre l'heure sur deux lignes (HH / MM)
    freebox_revolution: {
      label: 'Freebox Révolution', pw: 640, ph: 273, box: [70, 76.8, 160, 68.2], wave: [150, 74],
      img: window.__acImg("internet-box",2),
      // afficheur incliné comme la façade (vue 3/4)
      led: `<ellipse class="ledglow rv" cx="43" cy="131" rx="34" ry="32"/><g transform="translate(43 131) skewY(9) translate(-43 -131)"><g class="dclock rv" data-cx="43" data-cy="131" data-p="5" data-r="2.5" data-rows="2"></g></g>`,
      svg: `
        <path d="M3 83 L190 3 L603 45 L633 100 L553 200 Z" fill="#26272a"/>
        <path d="M3 83 L190 3 L603 45 L633 100 L553 200 Z" fill="none" stroke="#4a4c51" stroke-width="1.5"/>
        <path d="M3 83 L553 200 L547 272 L5 163 Z" fill="#3a3b3e"/>
        <path d="M553 200 L633 100 L633 157 L547 272 Z" fill="#141516"/>
        <path d="M43 167 H88 V217 H43 Z" fill="#e01b1b"/><path d="M88 167 L127 178 L127 198 L88 217 Z" fill="#a51212"/>
        <rect x="52" y="194" width="22" height="10" rx="1.5" fill="#eeeeef"/>`,
    },
    // freebox_delta : Freebox Delta (Free), photo détourée ; le voyant s'allume sur le symbole Wi-Fi du dôme
    freebox_delta: {
      label: 'Freebox Delta', pw: 600, ph: 341, box: [70, 54, 160, 91], wave: [150, 50],
      img: window.__acImg("internet-box",3),
      led: `<g class="dclock" data-cx="300" data-cy="282.8" data-p="7.4"></g><ellipse class="ledglow" cx="287.9" cy="191.0" rx="14" ry="10"/><circle class="led" cx="287.9" cy="191.0" r="4"/>`,
      svg: `
        <path d="M12 232 V262 Q12 322 80 326 H520 Q588 322 588 262 V232 Z" fill="url(#ib-fbside)"/>
        <path d="M300 14 Q420 14 520 120 Q592 188 588 238 Q580 252 520 252 H80 Q20 252 12 238 Q8 188 80 120 Q180 14 300 14 Z" fill="url(#ib-fbtop)"/>
        <path d="M300 14 Q420 14 520 120 Q592 188 588 238 Q580 252 520 252 H80 Q20 252 12 238 Q8 188 80 120 Q180 14 300 14 Z" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
        <text x="300" y="318" text-anchor="middle" fill="#5a5c63" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="15">free</text>`,
    },
    // livebox : Orange Livebox fibre (6 / 7), photo détourée ; le voyant s'allume sur le liseré orange de la tranche gauche
    livebox: {
      label: 'Orange Livebox (fibre)', pw: 214, ph: 330, box: [96, 12, 107, 165], wave: [150, 10],
      img: window.__acImg("internet-box",4),
      led: `<ellipse class="ledglow" cx="45" cy="56" rx="12" ry="26"/><path class="led" d="M36 76 L40 76 Q41 54 57 41 L54 36 Q36 48 36 76Z"/>`,
      svg: `
        <rect x="8" y="34" width="70" height="288" rx="16" fill="#15171b"/>
        <rect x="14" y="8" width="196" height="304" rx="34" fill="#2a2c31"/>
        <rect x="14" y="8" width="196" height="304" rx="34" fill="none" stroke="#4a4d54" stroke-width="2"/>
        <path d="M16 46 Q22 14 60 10 H176" fill="none" stroke="#0c0d10" stroke-opacity=".6" stroke-width="6"/>
        <path d="M36 76 L40 76 Q41 54 57 41 L54 36 Q36 48 36 76Z" fill="#ff7900"/>
        <g fill="#2f3238" stroke="#5a5e66" stroke-width="1.2"><circle cx="38" cy="168" r="8"/><circle cx="38" cy="192" r="8"/><circle cx="38" cy="216" r="8"/></g>
        <text x="22" y="250" fill="#9a9ea6" font-family="system-ui,sans-serif" font-size="9">Livebox</text>
        <rect x="150" y="176" width="28" height="28" fill="#8c8e93"/><rect x="150" y="198" width="28" height="6" fill="#d9dadd"/>`,
    },
    router: {
      label: 'Router with antennas (generic)', pw: 300, ph: 200, box: [75, 36, 150, 100], wave: [150, 34], img: null,
      waves: [[90, 43], [125, 40], [175, 40], [210, 43]],
      led: ROUTER_LED, svg: ROUTER_SVG,
    },
    asus_gt_be98: {
      label: 'ASUS ROG Rapture GT-BE98', pw: 640, ph: 450, box: [72, 36, 156, 110], wave: [150, 32],
      waves: [[90, 50], [112, 36], [189, 36], [211, 50]],
      img: window.__acImg("internet-box",5),
      // rangée de voyants blancs sur l'avant, et voyant de la prise d'alimentation
      led: `<ellipse class="rogglow" cx="392" cy="305" rx="78" ry="42"/><ellipse class="ledglow" cx="324" cy="402" rx="50" ry="13"/><circle class="led" cx="361" cy="378" r="3.4"/>`,
      svg: ROUTER_FOR(640, 450),
    },
    asus_rt_ac88u: {
      label: 'ASUS RT-AC88U', pw: 560, ph: 449, box: [80, 36, 140, 112], wave: [150, 32],
      waves: [[107, 43], [147, 39], [183, 39], [213, 36]],
      img: window.__acImg("internet-box",6),
      led: `<ellipse class="ledglow" cx="150" cy="330" rx="46" ry="11"/><circle class="led" cx="210" cy="342" r="3.4"/>`,
      svg: ROUTER_FOR(560, 449),
    },
    asus_rt_be92u: {
      label: 'ASUS RT-BE92U', pw: 420, ph: 489, box: [99, 32, 101, 118], wave: [150, 30],
      waves: [[107, 35], [135, 32], [163, 32], [191, 35]],
      img: window.__acImg("internet-box",7),
      // voyant d'état sur le panneau de gauche, et lueur de la bande rouge centrale
      led: `<rect class="rogglow" x="200" y="240" width="18" height="205" rx="9"/><ellipse class="ledglow" cx="35" cy="314" rx="12" ry="9"/><circle class="led" cx="35" cy="314" r="2.4"/>`,
      svg: ROUTER_FOR(420, 489),
    },
    asus_rt_ac68u: {
      label: 'ASUS RT-AC68U', pw: 600, ph: 830, box: [105, 30, 90, 125], wave: [300, 31],
      waves: [[60, 76], [300, 31], [575, 8]],
      img: window.__acImg("internet-box",8),
      // voyants LAN/USB/wifi/alimentation sur la facade avant
      led: `<ellipse class="ledglow" cx="366" cy="729" rx="40" ry="10"/><circle class="led" cx="396" cy="729" r="3"/>`,
      svg: ROUTER_FOR(600, 830),
    },
    xiaomi_ax3000: {
      label: 'Xiaomi Mesh System AX3000 NE', pw: 300, ph: 588, box: [118, 30, 64, 125], wave: [150, 26],
      img: window.__acImg("internet-box",9),
      // barre lumineuse verticale sur la façade
      led: `<rect class="ledglow" x="140" y="56" width="22" height="150" rx="11"/><rect class="led" x="147" y="66" width="8" height="128" rx="4"/>`,
      svg: ROUTER_FOR(300, 588),
    },
    // TP-Link Deco M4 : dessin vectoriel (la photo disponible est trop petite et blanche sur blanc pour un détourage net)
    tplink_deco_m4: {
      label: 'TP-Link Deco M4 (mesh)', pw: 240, ph: 504, box: [114, 15, 72, 151], wave: [120, 30],
      // fin anneau lumineux entre la grille noire et le corps (halo doux autour, grille non teintée)
      led: `<path class="ledglow" fill-rule="evenodd" d="M6 56a114 33 0 1 0 228 0a114 33 0 1 0 -228 0ZM20 56a100 26 0 1 1 200 0a100 26 0 1 1 -200 0Z"/><path class="led" fill-rule="evenodd" d="M16 56a104 28 0 1 0 208 0a104 28 0 1 0 -208 0ZM19 56a101 25.6 0 1 1 202 0a101 25.6 0 1 1 -202 0Z"/>`,
      svg: `<defs>
          <linearGradient id="ib-dcbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9ced4"/><stop offset=".12" stop-color="#eef0f3"/><stop offset=".38" stop-color="#ffffff"/><stop offset=".62" stop-color="#f6f7f9"/><stop offset=".88" stop-color="#dfe2e6"/><stop offset="1" stop-color="#b9bfc6"/></linearGradient>
          <linearGradient id="ib-dcrim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6e9ed"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#d3d7dc"/></linearGradient>
          <radialGradient id="ib-dcgrille" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#2b2d31"/><stop offset="1" stop-color="#0f1012"/></radialGradient>
        </defs>
        <ellipse cx="124" cy="478" rx="112" ry="22" fill="#000" opacity=".18"/>
        <path d="M10 56 V450 A110 30 0 0 0 230 450 V56 Z" fill="url(#ib-dcbody)"/>
        <path d="M10 56 V450 A110 30 0 0 0 230 450 V56" fill="none" stroke="#aeb4bb" stroke-width="1" opacity=".7"/>
        <ellipse cx="120" cy="56" rx="110" ry="30" fill="url(#ib-dcrim)"/>
        <ellipse cx="120" cy="54" rx="102" ry="26" fill="url(#ib-dcgrille)"/>
        <g fill="none" stroke="#4a4d53" stroke-width="2.6">${[92, 80, 68, 56, 44, 32, 20].map((r) => `<ellipse cx="120" cy="54" rx="${r}" ry="${(r * .255).toFixed(1)}"/>`).join('')}</g>
        <path d="M168 31 L236 44 L170 46 Z" fill="#050506" opacity=".85"/>
        <ellipse cx="120" cy="54" rx="102" ry="26" fill="none" stroke="#d8dce1" stroke-width="1.4"/>
        <path d="M22 70 V430" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>
        <g fill="#6f757d" font-family="system-ui,-apple-system,sans-serif" font-weight="600"><text x="120" y="338" font-size="19" text-anchor="middle" letter-spacing=".5">tp-link</text></g>`,
    },
    // disque BT Whole Home Wi-Fi blanc (091073) : photo détourée, voyant effacé de la photo et redessiné sous le disque (bleu en ligne, rouge hors ligne)
    bt_whole_home: {
      label: 'BT Whole Home Wi-Fi (mesh)', pw: 560, ph: 636, box: [95, 36, 111, 126], wave: [150, 33],
      img: {"img": window.__acImg("internet-box",10)}.img,
      led: `<ellipse class="ledglow bt" cx="341" cy="624" rx="52" ry="15" transform="rotate(-10 341 624)"/><path class="led bt" d="M311 624.5Q342 622.5 368 614L370 620Q342 629.5 311 631.5Z"/>`,
      svg: `<defs><linearGradient id="ib-btdisc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe1e3"/></linearGradient></defs>
        <rect x="52" y="572" width="130" height="30" rx="15" fill="#3a3c40"/>
        <ellipse cx="280" cy="318" rx="277" ry="317" transform="rotate(-8.6 280 318)" fill="#cfd2d5"/>
        <ellipse cx="288" cy="316" rx="266" ry="306" transform="rotate(-8.6 288 316)" fill="url(#ib-btdisc)" stroke="#8d9196" stroke-width="2"/>
        <g fill="none" stroke="#d3d6d9" stroke-width="5" stroke-dasharray="7 9">${[250, 232, 214, 196, 178].map((r) => `<ellipse cx="290" cy="316" rx="${r}" ry="${(r * 1.15).toFixed(0)}" transform="rotate(-8.6 290 316)"/>`).join('')}</g>
        <ellipse cx="336" cy="310" rx="32" ry="38" fill="none" stroke="#9da1a6" stroke-width="5"/><text x="336" y="322" text-anchor="middle" fill="#9da1a6" font-family="system-ui,sans-serif" font-weight="800" font-size="32">BT</text>`,
    },
    // fritzbox : AVM FRITZ!Box 7590 / 7530 (AX), photo détourée (voyants éteints sur la photo) ; les voyants verts Power/DSL, WLAN et Fon/DECT
    // s'allument en ligne (WLAN selon le Wi-Fi), Power/DSL clignote et Info passe au rouge hors ligne
    fritzbox: {
      label: 'AVM FRITZ!Box 7590 / 7530', pw: 600, ph: 291, box: [62, 60, 176, 85.3], wave: [150, 58],
      img: window.__acImg("internet-box",11),
      led: `<ellipse class="fbl fbp" cx="254.6" cy="159.7" rx="15.1" ry="3.2" transform="rotate(140.2 254.6 159.7)"/><ellipse class="fbl fbw" cx="285.1" cy="168.3" rx="14.3" ry="3.3" transform="rotate(138.6 285.1 168.3)"/><ellipse class="fbl fbf" cx="315.8" cy="177.6" rx="14.3" ry="3.5" transform="rotate(137.9 315.8 177.6)"/><ellipse class="fbl fbc" cx="347.3" cy="187.1" rx="14.2" ry="3.6" transform="rotate(137.0 347.3 187.1)"/><ellipse class="fbl fbi" cx="379.2" cy="197.3" rx="15.3" ry="3.8" transform="rotate(137.1 379.2 197.3)"/>`,
      svg: `<defs><linearGradient id="ib-fztop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4e7ea"/></linearGradient></defs>
        <path d="M30 168 L382 290 L420 288 L540 214 L540 228 L420 291 L380 291 L26 176 Z" fill="#3a3d42"/>
        <path d="M22 150 L380 270 Q400 276 420 268 L540 196 L540 214 L420 286 Q400 292 380 288 L28 168 Z" fill="#d5d9dd"/>
        <path d="M10 122 L172 6 Q180 1 192 4 L560 84 L540 196 L420 268 Q400 276 380 270 L22 150 Q6 142 10 122 Z" fill="url(#ib-fztop)"/>
        <path d="M10 122 L172 6 Q180 1 192 4 L560 84" fill="none" stroke="#c9cdd2" stroke-width="1.5"/>
        <path d="M222 14 L246 9 L546 74 L538 90 Z" fill="#d7262b"/>
        <g stroke="#9e1a1e" stroke-width="1.6"><path d="M236.0 15.0 L532.0 78.0"/><path d="M237.2 18.6 L531.2 78.6"/><path d="M238.4 22.2 L530.4 79.2"/></g>
        <ellipse cx="566" cy="140" rx="28" ry="58" fill="#eef0f2" stroke="#c4c8cd" stroke-width="1.5"/>
        <g fill="#f4f5f6" stroke="#c9cdd2" stroke-width="1.2"><rect x="235.9" y="156.2" width="37.4" height="7.0" rx="3.5" transform="rotate(140.2 254.6 159.7)"/><rect x="267.3" y="164.7" width="35.6" height="7.3" rx="3.6" transform="rotate(138.6 285.1 168.3)"/><rect x="298.0" y="173.8" width="35.6" height="7.7" rx="3.9" transform="rotate(137.9 315.8 177.6)"/><rect x="329.6" y="183.1" width="35.3" height="8.0" rx="4.0" transform="rotate(137.0 347.3 187.1)"/><rect x="360.2" y="193.1" width="37.9" height="8.4" rx="4.2" transform="rotate(137.1 379.2 197.3)"/></g>
        <text x="74" y="112" fill="#3c4046" font-family="system-ui,sans-serif" font-weight="800" font-size="19" transform="rotate(19 74 112)">FRITZ!Box</text>`,
    },
    // UniFi (Ubiquiti)
    ...UNIFI_GW,
    ...UNIFI_AP,
    ...UNIFI_BRIDGE,
    ...UNIFI_CELL,
    ...AIR.MODELS,
    // Device Bridge (UDB), 55 × 130 mm: one wired device joined to the Wi-Fi
    unifi_udb: ufCase('UniFi Device Bridge (UDB)', 55, 130, 4, 27.5, `<defs><linearGradient id="ib-ufsma" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#55595c"/><stop offset=".25" stop-color="#d9dcde"/><stop offset=".5" stop-color="#8e9396"/><stop offset=".72" stop-color="#eceeef"/><stop offset="1" stop-color="#4d5154"/></linearGradient></defs><path d="M36.6 .3H41.4V1.2H42V4.6H36V1.2H36.6Z" fill="url(#ib-ufsma)"/><path d="M36 1.8L42 1.5M36 2.7L42 2.4M36 3.6L42 3.3" stroke="#43474a" stroke-width=".3"/>`),
    unifi_usg: USG, unifi_ubb: UBB,
    // two Building Bridges facing each other: a link between two buildings (see LINK)
    unifi_ubb_link: { label: 'UniFi Building Bridge (link, both ends)', img: null, uf: true, link: true },
    sfr_box: {
      label: 'SFR Box', pw: 139, ph: 205, box: [100, 28, 99, 146], wave: [150, 24],
      img: window.__acImg("internet-box",12),
      // fente lumineuse au-dessus de l'écran tactile
      led: `<rect class="ledglow" x="25" y="52" width="16" height="9" rx="4.5"/><rect class="led" x="28" y="55" width="10" height="2.6" rx="1.3"/>
            <rect class="wifitile" x="34" y="107" width="12" height="12" rx="2.5"/>`,
      svg: `
        <path d="M10 22 Q12 8 40 7 L64 7 V197 L40 197 Q14 196 12 184 Z" fill="url(#ib-sfwhite)"/>
        <path d="M64 7 Q124 9 129 42 L131 168 Q127 197 64 197 Z" fill="#26262a"/>
        <path d="M64 7 Q124 9 129 42 L131 168 Q127 197 64 197 Z" fill="url(#ib-sffabric)"/>
        <path d="M64 7 V197" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>
        <rect x="14" y="70" width="38" height="95" rx="3.5" fill="#0b0c0e" stroke="#2a2b2f" stroke-width="1"/>
        <rect x="19" y="82" width="11" height="3" rx="1.5" fill="#8d9097"/><circle cx="46" cy="83.5" r="2.4" fill="none" stroke="#8d9097" stroke-width=".9"/>
        <g fill="#d8dadf"><rect x="19" y="107" width="12" height="12" rx="2.5"/><rect x="34" y="107" width="12" height="12" rx="2.5"/><rect x="19" y="122" width="12" height="12" rx="2.5"/><rect x="34" y="122" width="12" height="12" rx="2.5"/></g>
        <g fill="none" stroke="#2b2d33" stroke-width="1.1" stroke-linecap="round"><path d="M36.5 114.5 q3.5 -3.5 7 0 M38.4 116.4 q1.6 -1.6 3.2 0"/><path d="M23 128 l5 -4 M22 132 q3 -1 6 -6"/><path d="M40 130 q3 0 3 -4 l-1 -1 l-3 3 z"/><rect x="21.5" y="109.5" width="7" height="7" rx="1"/></g>
        <circle cx="40" cy="117.4" r=".9" fill="#2b2d33"/>
        <rect x="27" y="52" width="12" height="3.4" rx="1.7" fill="#d2d4d9" stroke="#b9bbc1" stroke-width=".5"/>`,
    },
    ...hexOriginalModels,
  };
  // interrupteurs Wi-Fi par bande : [clé = suffixe de l'option entity_…, icône, texte court du bouton, libellé]
  const BANDS = [['wifi_24', 'mdi:wifi', '2.4', 'wifi_24'], ['wifi_5', 'mdi:wifi', '5', 'wifi_5'], ['wifi_6', 'mdi:wifi', '6', 'wifi_6'], ['wifi_guest', 'mdi:account-multiple', '', 'wifi_guest'], ['wifi_iot', 'mdi:chip', '', 'wifi_iot']];
  // durée de fonctionnement : capteur en secondes / minutes / heures / jours, ou horodatage du dernier démarrage
  const ALIAS = { udr7: 'unifi_udr7', dreamrouter7: 'unifi_udr7', u7inwall: 'unifi_u7_iw', udmprose: 'unifi_udm_se', enterprisefortressgateway: 'unifi_efg', enterprisefortresscore: 'unifi_ef_core', e7campusindoor: 'unifi_e7_campus', e7audienceindoor: 'unifi_e7_audience', uwbxg: 'unifi_basestation_xg', uwbxgbk: 'unifi_basestation_xg_black', ukultra: 'unifi_swiss_army_knife', acshd: 'unifi_ac_hd', acm: 'unifi_ac_mesh', acmpro: 'unifi_ac_mesh_pro', udb: 'unifi_udb', uaccmpoeaf: 'unifi_udb', ubb: 'unifi_ubb', ubbxg: 'unifi_ubb', ubblink: 'unifi_ubb_link', uairwire: 'unifi_airwire', umr: 'unifi_umr', mobilerouter: 'unifi_umr', u5gbackup: 'unifi_u5g', ultebackup: 'unifi_u_lte', ultebackuppro: 'unifi_u_lte_pro', ultepro: 'unifi_u_lte_pro', bt: 'bt_whole_home', btwholehome: 'bt_whole_home', revolution: 'freebox_revolution', freeboxrevolution: 'freebox_revolution', freeboxv6: 'freebox_revolution', fritz: 'fritzbox', fritzbox7590: 'fritzbox', fritzbox7530: 'fritzbox', avm: 'fritzbox', generic: 'router', antennas: 'router', routeur: 'router', rog: 'asus_gt_be98', gtbe98: 'asus_gt_be98', rapture: 'asus_gt_be98', ac88u: 'asus_rt_ac88u', rtac88u: 'asus_rt_ac88u', be92u: 'asus_rt_be92u', rtbe92u: 'asus_rt_be92u', xiaomi: 'xiaomi_ax3000', deco: 'tplink_deco_m4', decom4: 'tplink_deco_m4', tplink: 'tplink_deco_m4', tplinkdeco: 'tplink_deco_m4', m4: 'tplink_deco_m4', ax3000: 'xiaomi_ax3000', freebox: 'freebox_pop', pop: 'freebox_pop', delta: 'freebox_delta', freeboxdelta: 'freebox_delta', ultra: 'freebox_ultra', freeboxultra: 'freebox_ultra', free: 'freebox_pop', sfr: 'sfr_box', sfrbox: 'sfr_box', box8: 'sfr_box', sfrbox8: 'sfr_box', orange: 'livebox', livebox6: 'livebox', livebox7: 'livebox', livebox5: 'livebox', liveboxfibre: 'livebox' };
  // UniFi product names as they are written, with or without "UniFi": « U7 Pro XG Wall », « UAP-AC-Lite »…
  for(const [key,m] of Object.entries({...mikrotikModels,...hexOriginalModels})){
    const code=m.code.toLowerCase().replace(/[^a-z0-9]/g,'');
    ALIAS[code]=ALIAS['mikrotik'+code]=key;
  }
  for(const [key,m] of Object.entries(NETGEAR_MODELS)){
    const code=m.code.toLowerCase();
    ALIAS[code]=ALIAS['netgear'+code]=key;
  }
  for(const [key,m] of Object.entries(DECO_MODELS)){
    const name='deco'+m.code.toLowerCase().replace(/[ -]/g,'');
    ALIAS[name]=ALIAS['tplink'+name]=key;
  }
  const ufName = (n) => n.toLowerCase().replace(/\+/g, 'plus').replace(/[^a-z0-9]/g, '').replace(/^(unifi|uap)/, '');
  for (const k in MODELS) if (/^unifi_(.*_black|u7_industrial|airwire)$/.test(k)) MODELS[k].ink = true; // black cases: offline they get a thin pale edge
  const UNIFI_KEYS = Object.fromEntries(Object.keys(MODELS).filter((k) => MODELS[k].uf).flatMap((k) => [[ufName(MODELS[k].label), k], [ufName(k), k]]));
  Object.assign(ALIAS, FRITZ_ALIAS, AIR.ALIAS, Object.fromEntries('erx x,erxsfp x_sfp,er4 4,er6p 6p,er10x 10x,er12 12,er12p 12p,erlite3 lite,erpoe5 poe,er8 8,er8xg infinity,edgerouter8xg infinity'.split(',').map((a) => a.split(' ')).map(([a, k]) => [a, 'edgerouter_' + k])));
  const modelKey = (m) => { const k = String(m || '').toLowerCase(); if (MODELS[k]) return k; const n = k.replace(/[^a-z0-9]/g, ''); return OMADA_ALIASES[n] || ALIAS[n] || UNIFI_KEYS[ufName(k)] || ALIAS[ufName(k)] || 'freebox_pop'; };
  // the drawing: an airMAX radio with a side view shows it with view: side
  const pick = (c) => { const m = MODELS[modelKey(c.model)]; return m.side && /^side$/i.test(String(c.view || '').trim()) ? m.side : m; };

  const ON_RE = /^(on|online|connected|connect[ée]|home|up|true|ok|available|running|active|1)$/i;
  const OFF_RE = /^(off|offline|disconnected|d[ée]connect[ée]|not_home|down|false|problem|inactive|0)$/i;
  // icons of the Dream Router screen: connected devices, download, all is well
  const LCD = { devices: 'M110 164a4 4 0 1 1 0 8a4 4 0 1 1 0 -8zM102.5 182c0 -5 3.5 -8 7.5 -8s7.5 3 7.5 8z', down: 'M108 164h4v8h5l-7 9l-7 -9h5z', ok: 'M102 186l3 -3l4 4l8.5 -9.5l3 3l-11.5 13z' };

  const UF = window.applianceUnifi; // states of the UniFi devices (card-helpers.js)
  const CSS = `
.omada-art{max-width:calc(100% * min(1,var(--illus-scale,1)))}
.omada-status-dot{fill:#71808b}.omada-status-ring{stroke:#71808b;opacity:0}
.omada-exact.omada-connected .omada-status-dot{fill:var(--ib-ok)}
.omada-exact:is(.omada-disconnected,.omada-isolated,.omada-adopt_failed,.omada-heartbeat_missed) .omada-status-dot{fill:var(--ib-alert)}
.omada-exact:is(.omada-pending,.omada-managed_externally) .omada-status-dot{fill:#e9a746}
.omada-exact.omada-pending .omada-status-ring{stroke:#e9a746;opacity:1;animation:omada-report 1.8s ease-in-out infinite}
@keyframes omada-report{0%,100%{opacity:.5;transform:scale(.9)}50%{opacity:1;transform:scale(1.5)}}
.omada-status-ring{transform-box:fill-box;transform-origin:center}
.omada-exact.noanim .omada-status-ring{animation:none!important}
@media(prefers-reduced-motion:reduce){.omada-exact .omada-status-ring{animation:none!important}}
.omada-wan-track,.omada-wan-fill{opacity:0;fill:#71808b}.omada-exact.omada-wan-visible .omada-wan-track{opacity:.38}.omada-exact.omada-wan-on .omada-wan-fill{fill:var(--ib-ok);opacity:.9}.omada-exact.omada-wan-off .omada-wan-fill{fill:var(--ib-alert);opacity:.9}
ha-card.compact.omada-exact>svg{flex:1 1 74px;min-height:74px;height:auto;width:100%;max-width:100%;margin:0 auto}
ha-card.compact.omada-exact>.tiles{flex:0 1 auto;min-height:0;max-height:65px;overflow:auto;scrollbar-width:thin}
.omada-exact:is(.omada-pending,.omada-managed_externally) .badge{background:#6f4d21;color:#ffe2b0}

.asus-art .asus-packet{animation:none}.asus-art .asus-active .asus-packet{animation:asus-traffic var(--asus-rate,2s) linear infinite}.noanim .asus-art .asus-packet{animation:none!important;display:none}@keyframes asus-traffic{to{stroke-dashoffset:-50}}@media(prefers-reduced-motion:reduce){.asus-art .asus-packet{animation:none!important;display:none}}
/* Exact FRITZ fronts use external data cues, never physical LED animation. */
.fritz-art{width:100%;max-width:calc(100% * min(1,var(--illus-scale,1)))}
.fritz-art .fritz-link{fill:#7b878c}.fritz-exact.online .fritz-link{fill:var(--ib-ok)}.fritz-exact.offline .fritz-link{fill:var(--ib-alert)}
.fritz-art .fritz-wifi{stroke:#859098;opacity:.5}.fritz-art .fritz-wifi-off{opacity:0;stroke:var(--ib-alert)}
.fritz-exact.fritz-wifi-on .fritz-wifi{stroke:var(--wifi);opacity:1}.fritz-exact.fritz-wifi-off-state .fritz-wifi-off{opacity:1}
.fritz-track{fill:#6c7b85;opacity:.28}.fritz-rx-packet,.fritz-tx-packet{opacity:0}
.fritz-exact.fritz-rx .fritz-rx-packet{opacity:.9;fill:var(--dn);animation:fritz-rx-cue var(--spd) linear infinite}
.fritz-exact.fritz-tx .fritz-tx-packet{opacity:.9;fill:var(--up);animation:fritz-tx-cue var(--spd) linear infinite}
@keyframes fritz-rx-cue{to{transform:translateX(27px)}}@keyframes fritz-tx-cue{to{transform:translateX(-27px)}}
.fritz-exact.noanim .fritz-rx-packet,.fritz-exact.noanim .fritz-tx-packet{animation:none!important}
@media(prefers-reduced-motion:reduce){.fritz-exact .fritz-rx-packet,.fritz-exact .fritz-tx-packet{animation:none!important}}
ha-card.compact.fritz-exact>svg{flex:1 1 74px;min-height:74px;height:auto;width:100%;max-width:100%;margin:0 auto}
ha-card.compact.fritz-exact>.tiles{flex:0 1 auto;min-height:0;max-height:65px;overflow:auto;scrollbar-width:thin}

:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --ib-ok:var(--appliance-ok-color,#43a047);--ib-alert:var(--appliance-alert-color,#db4437);--dn:#2f9bff;--up:#ff9f1a;--wifi:#4db2ff;--act:0;--spd:2s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.online .badge{background:color-mix(in srgb,var(--ib-ok) 22%,transparent);color:var(--ib-ok)}
.offline .badge{background:color-mix(in srgb,var(--ib-alert) 22%,transparent);color:var(--ib-alert)}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile[data-k=download] .l ha-icon{color:var(--dn)}.tile[data-k=upload] .l ha-icon{color:var(--up)}
.ctrls{display:flex;justify-content:center;gap:6px;margin-top:6px;flex-wrap:wrap}
.ctrls.hide{display:none}
.ctrls button{width:34px;height:34px;border-radius:50%;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:var(--primary-text-color);
  background:var(--secondary-background-color,rgba(127,127,127,.18));transition:transform .15s,background .3s,box-shadow .3s;--mdc-icon-size:19px;padding:0}
.ctrls button:hover{transform:scale(1.08)}.ctrls button:active{transform:scale(.92)}
.ctrls button.on{background:var(--wifi);color:#fff;box-shadow:0 0 12px color-mix(in srgb,var(--wifi) 60%,transparent)}
.ctrls button.band{width:auto;min-width:34px;padding:0 10px 0 7px;border-radius:17px;gap:3px;font:600 11px/1 var(--paper-font-body1_-_font-family,inherit)}
.ctrls button.band ha-icon{--mdc-icon-size:16px}
.tile[data-k="wan_ip"]{grid-column:span 2}
.compact .tile[data-k="wan_ip"]{grid-column:auto}.compact .tile[data-k="wan_ip"] .v{font-size:10.5px}
.ctrls button:disabled{opacity:.35;cursor:default;transform:none}

/* ---- box ---- */
.shadow{opacity:.55}
.photo{transition:filter .6s}
.offline .photo,.unavailable .photo{filter:saturate(.6) brightness(.85)}
.unavailable .box{opacity:.6}
.dclock circle{fill:#fff;filter:drop-shadow(0 0 1.2px rgba(60,66,76,.55))}
.dclock.rv circle{fill:#ffe01a;filter:drop-shadow(0 0 1.5px #ffc400)}
.online .ledglow.rv{--ledc:#ffd400;opacity:.28;animation:none}
.ledglow{fill:var(--ledc,#fff);opacity:0;filter:blur(3px);transition:opacity .6s}
.led{fill:var(--ledc,#fff);opacity:0;filter:drop-shadow(0 0 3px var(--ledc,#fff));transition:opacity .6s,fill .4s}
.online .led{--ledc:#f4fbff;opacity:1}.online .ledglow{--ledc:#7fd0ff;opacity:.85;animation:ibled 3.2s ease-in-out infinite}
.online .led.bt,.online .ledglow.bt{--ledc:#2f9bff}
.online .led.breath{animation:ibled 3.2s ease-in-out infinite}
.lcd,.lcdx{opacity:0;transition:opacity .6s}.online .lcd{opacity:1}
.lcdi{fill:#4db2ff}.lcdv{fill:#fff;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:700}
.lcdx{fill:#ff3b30}.offline .lcdx{opacity:1;animation:ibblink 1.2s steps(2) infinite}
.bld{fill:var(--secondary-text-color);opacity:.2}.beam{fill:var(--wifi);opacity:0}.online .beam{opacity:.14}
.linkv{fill:var(--primary-text-color);font:600 15px/1 system-ui,-apple-system,sans-serif;text-anchor:middle}
.offline .endon.endon .led,.offline .endon.endon .ledglow,.endon.endon .led,.endon.endon .ledglow{--ledc:#2f9bff;opacity:1;animation:none}.endon .dev{fill:var(--wifi)}
.offline .led,.offline .ledglow{--ledc:#ff3b30;opacity:1;animation:ibblink 1.2s steps(2) infinite}
.offline .ledglow{opacity:.8}
@keyframes ibled{50%{opacity:.35}}
@keyframes ibblink{50%{opacity:.1}}
.wifitile{fill:var(--wifi);opacity:0;filter:drop-shadow(0 0 3px var(--wifi))}
.online.wifion .wifitile{animation:ibtile 2.4s ease-in-out infinite}
@keyframes ibtile{0%,100%{opacity:.1}50%{opacity:.55}}
.waves path{fill:none;stroke:var(--wifi);stroke-width:1.8;stroke-linecap:round;opacity:0}
.online.wifion .waves path{animation:ibwave 2.2s ease-out infinite}
.waves path{animation-delay:var(--wd,0s)!important}.waves path:nth-child(2){animation-delay:calc(var(--wd,0s) + .35s)!important}.waves path:nth-child(3){animation-delay:calc(var(--wd,0s) + .7s)!important}
.anttip{fill:var(--wifi);opacity:0;filter:drop-shadow(0 0 3px var(--wifi))}
.online.wifion .anttip{animation:ibtip 1.8s ease-in-out infinite}
@keyframes ibtip{0%,100%{opacity:.15}50%{opacity:1}}
.rogglow{fill:#ff2a2a;opacity:0;filter:blur(7px)}
.fbl{fill:#b8ff3c;opacity:0;filter:drop-shadow(0 0 3px #a6ff22);transition:opacity .6s}
.online .fbp,.online .fbf,.online.wifion .fbw{opacity:.95}
.offline .fbp{opacity:1;animation:ibblink 1.2s steps(2) infinite}.offline .fbi{fill:#ff3b30;filter:drop-shadow(0 0 3px #ff3b30);opacity:1;animation:ibblink 1.2s steps(2) infinite}
.online .rogglow{animation:ibrog 2.6s ease-in-out infinite}
@keyframes ibrog{0%,100%{opacity:.05}50%{opacity:.45}}
@keyframes ibwave{0%{opacity:0;transform:translateY(6px)}25%{opacity:.9}100%{opacity:0;transform:translateY(-8px)}}

/* ---- ligne Internet : nuage, paquets, appareils ---- */
.line{fill:none;stroke-width:1.6;stroke-linecap:round;opacity:.22;transition:opacity .6s}
.line.dn{stroke:var(--dn)}.line.up{stroke:var(--up)}
.pk{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:0.1 11;opacity:0;transition:opacity .6s}
.pk.dn{stroke:var(--dn);filter:drop-shadow(0 0 2px var(--dn))}.pk.up{stroke:var(--up);filter:drop-shadow(0 0 2px var(--up))}
.online .pk{opacity:calc(.35 + var(--act) * .65);animation:ibpk var(--spd) linear infinite}
@keyframes ibpk{to{stroke-dashoffset:-22}}
.cloud{fill:var(--secondary-text-color);opacity:.55;transition:fill .5s,opacity .5s}
.online .cloud{fill:var(--dn);opacity:.85}
.offline .cloud{fill:var(--ib-alert);opacity:.9}
.cut{stroke:var(--ib-alert);stroke-width:2.4;stroke-linecap:round;opacity:0}
.offline .cut{opacity:1}
.dev{fill:var(--secondary-text-color);opacity:.55;transition:fill .5s,opacity .5s}
.online .dev{fill:var(--wifi);opacity:.85}
.dev.d2{animation:none}.online .dev.d2{animation:ibdev 3s ease-in-out infinite}
.online .dev.d3{animation:ibdev 3s ease-in-out infinite;animation-delay:-1.5s}
@keyframes ibdev{50%{opacity:.4}}
.noanim *{animation:none!important;transition:none!important}

/* ---- compact : petits emplacements fixes ; l'illustration prend la hauteur restante (même règles que les autres cartes) ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
/* Exact ASUS values retain units in narrow cards; compact cabinet remains legible. */
.mikrotik .title,.mikrotik .tile .l span,.mikrotik .tile .v{display:block;white-space:normal;overflow-wrap:anywhere;text-overflow:clip}
.mikrotik .title{min-width:0}
.mikrotik .mk-front,.mikrotik .tile{cursor:default}
.mikrotik.compact>svg.mk-front{height:74px;flex:none}
.mikrotik .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.mikrotik .tile::after{content:"";display:block;height:3px;border-radius:2px;width:var(--load,0%);margin-top:4px;background:var(--primary-color,#168baf)}
@media(prefers-reduced-motion:no-preference){:host(:not([mk-offscreen])) .mikrotik:not(.noanim) .tile.measured::after{transition:width .3s ease-out}}
.netgear .head{flex-wrap:wrap}
.netgear .title,.netgear .tile .v,.netgear .tile .l span{white-space:normal;overflow-wrap:anywhere;text-overflow:clip}
.netgear.compact>svg.ng-art{flex:0 0 auto;height:74px}
.deco .badge{max-width:100%;box-sizing:border-box;white-space:normal;overflow-wrap:anywhere}
.deco .deco-state{fill:#929daa}
.deco.online .deco-state{fill:var(--ib-ok)}
.deco.offline .deco-state{fill:var(--ib-alert)}
@media(prefers-reduced-motion:no-preference){.deco:not(.unavailable):not(.noanim) .deco-state{transition:fill .35s ease-in-out}}
.deco.compact>svg.deco-art{flex:0 0 auto;height:74px}
.deco .tile .v,.deco .tile .l span,.asus .tile .v,.asus .tile .l span{white-space:normal;overflow-wrap:anywhere;text-overflow:clip}
.asus.compact .tiles{grid-template-columns:repeat(auto-fit,minmax(80px,1fr))}.asus.compact>svg.asus-art{flex:0 0 auto;width:100%;height:74px;min-height:74px}
.asus.compact .tile .v small{white-space:normal;overflow-wrap:anywhere}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .tiles{flex:none;gap:4px;margin-top:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .l ha-icon{--mdc-icon-size:12px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact > svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1, var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctrls{flex:none;gap:2px;margin-top:4px;flex-wrap:nowrap}
.compact .ctrls button{width:21px;height:21px;--mdc-icon-size:13px}
.compact .ctrls button.band{width:auto;min-width:21px;padding:0 6px 0 4px;font-size:9px}
${UF.css}${UF.panelCss}.udp{margin-top:8px;padding:8px 10px;border-radius:12px;background:var(--ac-tile-bg,rgba(127,127,127,.09));font-size:12px;line-height:16px;color:var(--primary-text-color)}.udp.hide,.udr.hide{display:none}
.udr{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:8px}.udr button{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:44px;height:40px;padding:0 9px;border:0;border-radius:10px;cursor:pointer;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);font:600 13px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.udr button::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--secondary-text-color);opacity:.45}.udr .on::before{background:var(--ib-ok);opacity:1}.udr .sel{box-shadow:inset 0 0 0 2px var(--primary-color,#03a9f4)}
.uf.compact{position:relative}.compact .udr{flex:none;flex-wrap:nowrap;overflow-x:auto;justify-content:safe center;gap:3px;margin-top:4px}.compact .udr button{flex:none;min-width:30px;height:26px;font-size:11px}.compact .udp{position:absolute;inset:auto 6px 6px;z-index:3;max-height:calc(100% - 12px);box-sizing:border-box;overflow:auto;background:var(--card-background-color,#fff);box-shadow:0 2px 14px rgba(0,0,0,.4)}
.ufarc{fill:none!important}.led.ufarc,.ledglow.ufarc{stroke:var(--ledc,#fff)}
.mast path{fill:none;stroke:var(--secondary-text-color);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.mast circle{fill:var(--secondary-text-color)}.online .mast path{stroke:var(--dn)}.online .mast circle{fill:var(--dn)}.offline .mast path{stroke:var(--ib-alert)}.offline .mast circle{fill:var(--ib-alert)}
.bars rect{fill:var(--secondary-text-color);opacity:.28}.nosig,.wsrc,.nobars .bars,.w-wan .mast,.w-wan .bars,.w-wifiwan .mast,.w-wifiwan .bars,.vpn,.vm,.sim,.simno,.simlk,.simst,.simst path,.poep,.loc{display:none}
.w-wan .wsrc,.w-wifiwan .wsrc,.vpnon .vpn,.simon .sim,.simout .simno,.simlock .simlk,.poeon .poep,.locon .loc{display:inline}.w-wan .wwif,.w-wifiwan .wcab{display:none}
.wcab,.wwif{fill:none;stroke:var(--dn);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
:is(.g1,.g2,.g3,.g4) .b1,:is(.g2,.g3,.g4) .b2,:is(.g3,.g4) .b3,.g4 .b4{fill:var(--gc);opacity:1}.g1{--gc:#ff5a36}.g2{--gc:#ffa51f}.g3,.g4{--gc:#2fbf5b}
.g0 .nosig{display:inline;fill:none;stroke:var(--ib-alert);stroke-width:2.4;stroke-linecap:round}
.gen{fill:var(--primary-text-color);font:700 11px/1 system-ui,-apple-system,sans-serif;text-anchor:middle}
.vpn .shd{fill:var(--card-background-color,#fff);stroke:var(--vc);stroke-width:2;stroke-linejoin:round}.vm{fill:none;stroke:var(--vc);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.p-connected .v-connected,.p-disconnected .v-disconnected,.p-failed .v-failed,.p-connecting .v-connecting,.p-unknown .v-unknown{display:inline}
.vpnon{--vc:#8d97a3}.p-connected{--vc:#1f9d55}.p-connected .shd{fill:color-mix(in srgb,#1f9d55 25%,var(--card-background-color,#fff))}.p-failed{--vc:var(--ib-alert)}.p-connecting{--vc:#2f9bff}.p-connecting .vpn{animation:ibled 1.4s ease-in-out infinite}
.simc{fill:color-mix(in srgb,#e0b64a 30%,var(--card-background-color,#fff));stroke:#b98f22;stroke-width:1.6;stroke-linejoin:round}.simx{fill:none;stroke:#b98f22;stroke-width:1.1}
.simout .simc,.simout .simx{fill:none;stroke:var(--secondary-text-color);stroke-dasharray:2.4 2}.simno{stroke:var(--ib-alert);stroke-width:2.4;stroke-linecap:round}
.simlk circle{fill:var(--ib-alert)}.simlk path{fill:none;stroke:#fff;stroke-width:1.5;stroke-linejoin:round}
.simst path{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.a-pending .simst,.a-inactive .simst,.a-failed .simst,.a-pending .s-pending,.a-inactive .s-inactive,.a-failed .s-failed{display:inline}
.a-pending .simst circle{fill:#2f9bff}.a-inactive .simst circle{fill:#8d97a3}.a-failed .simst circle{fill:var(--ib-alert)}.a-inactive .simc,.a-failed .simc{opacity:.45}
.poep circle{fill:none;stroke:#8d97a3;stroke-width:1.6}.poep path{fill:#8d97a3}.poep.on circle{fill:color-mix(in srgb,#ffa51f 25%,transparent);stroke:#ffa51f}.poep.on path{fill:#ffa51f}
.loc path{fill:#2f9bff}.lh{fill:#fff}.lring{fill:none;stroke:#2f9bff;stroke-width:1.6;opacity:.6;transform-box:fill-box;transform-origin:center;animation:ibloc 1.6s ease-out infinite}.lring.l2{animation-delay:-.8s}@keyframes ibloc{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(1.5)}}
.unavailable :is(.vpn,.sim,.poep,.loc,.bars){opacity:.35}
.umr{--secondary-text-color:#8d97b4;--primary-text-color:#fff;--card-background-color:#0a0d22}.umr .gen{font-size:13px;text-anchor:start}.umr .lcdi{fill:#c3c9da}:is(.g3,.g4) .umr{--gc:#2fb0ff}.umr .pill{fill:none;stroke:#2fbf5b;stroke-width:1.1}.umr .mast{--dn:#37d86c}.umr .mast path{stroke-width:3.4}.w-wan .umr .pill,.w-wifiwan .umr .pill{stroke:#e8ecf5}.umr :is(.wcab,.wwif){stroke:#e8ecf5;stroke-width:1.5}.offline .umr .pill{stroke:var(--ib-alert)}.umr .cut{stroke-width:2}
.umr .rt.u{fill:#7c8cff}.umr .rt.d{fill:#22b8ff}.online .umr .rt{animation:ibled var(--spd) ease-in-out infinite}.ufs .umr .row{opacity:.28}.ufs .umr .gen{display:none}.ufs .stick :is(.row,.sep,.sp1){opacity:0}.umr .ledglow{filter:blur(1.4px)}.mastb{display:none}.nobars:not(.w-wan,.w-wifiwan) .mastb{display:inline}.stick .mast path{stroke-width:2.2}:is(.nobars,.w-wan,.w-wifiwan) .stick:not(.mono) .gen{display:none}.bare .stick .mv{transform:translateY(18px)}.bare .stick.mono .mv{transform:translateY(30px)}.bare .sep{display:none}.mono{--dn:#fff}.mono .mast{--dn:#fff}.mono .lcdi,.mono .rt{fill:#fff}:is(.g3,.g4) .mono{--gc:#fff}.umsh{fill:#000;opacity:.5;filter:blur(1.5px)}.umsh.soft{opacity:.2;filter:blur(4.5px)}.unavailable .umr .mini{opacity:.25}.unavailable .umr .photo{filter:grayscale(.5) brightness(.8)}
.uf.nodev .dev{fill:var(--secondary-text-color);opacity:.3;animation:none}.ufs .linkcut,.ufs .lcdx,.ufs .lcd{display:none}
/* rack gateways: the front of the device, its ports as on the PoE switch card */
svg.desk{max-width:calc(560px * var(--illus-scale,1))}.unavailable svg.desk{filter:grayscale(.8) opacity(.6)}.desk .port .led{opacity:1;animation:none;transition:fill .3s}.desk .num{font-family:'Helvetica Neue',Arial,sans-serif;text-anchor:middle}
.desk :is(.plug,.selr){opacity:0;transition:opacity .3s}.desk .shut{display:none}.desk .adm0 .shut{display:inline}.desk .up .plug,.desk .sel .selr{opacity:1}.selr{fill:none;stroke:var(--primary-color,#03a9f4);stroke-width:.9}
${UFR.css}
${AIR.css}${UFR.dead}.dead .ufd *,.dead .desk .port .led{opacity:0!important;animation:none!important}
/* the other UniFi devices, off the network */
.lit .photo,.offline .endon .photo{filter:none}.dim.dead .photo{filter:saturate(.5) brightness(.36)}.dim.dead.ink .photo{filter:saturate(.5) brightness(.3) drop-shadow(0 0 .5px #aeb3b8)}
.dim.dead :is(.led,.ledglow,.lcd,.lcdx){opacity:0!important;animation:none!important}.dead .umr :is(.row,.src){opacity:0}
.desk .up.traf .ll{animation:ibport 1.1s steps(1) infinite}@keyframes ibport{50%{opacity:.25}}.sys{fill:var(--ledc,var(--sysc,#2f9bff));opacity:0;transition:fill .3s}.sysx{fill:#a9b1bb}.online .sys{opacity:1}.lit .desk .lcd{display:inline}
/* above it: meters and internet lines */
.mt{color:var(--mc);--mc:#8d97a3}.mt circle{fill:none}.mt .tr{stroke:var(--secondary-text-color);stroke-opacity:.2;stroke-width:3.2}.mt .ar{stroke:var(--mc);stroke-width:3.2;stroke-dasharray:var(--v,0) 100;transition:stroke-dasharray .6s,stroke .3s}.mt .gi :is(path,circle){fill:none;stroke:var(--mc);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.mt.ok{--mc:#2fb35c}.mt.warn{--mc:#f09a1a}.mt.bad{--mc:var(--ib-alert)}.mt.new{--mc:#2f9bff}.mt.bad .gi,.mt.new .gi{animation:ibled 1.4s ease-in-out infinite}.mt:is(.na,.unk) .gi{opacity:.35}
.desk [class^="s-"]{display:none;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.ok>*>.s-ok,.bad>*>.s-bad,.na>*>.s-na,.unk>*>.s-unk{display:inline!important}.mt .ms{color:var(--primary-text-color)}.mt .s-na{transform:rotate(-45deg) scale(2.4,1)}
.wl{--wc:#8d97a3}.wp{fill:none;stroke:var(--wc);stroke-width:1.8;stroke-linejoin:round;opacity:.55;transition:stroke .3s}.wl.ok{--wc:#7fa79a}.wl.act{--wc:var(--dn)}.wl.act.over{--wc:#f09a1a}.wl.bad{--wc:var(--ib-alert)}.wl.act .wp{stroke-width:3;opacity:.8}.wl.bad .wp{opacity:.9}
.desk .pk{display:none;stroke-width:4.6;stroke-dasharray:.1 13}.wl.act .pk{display:inline}.desk .pk.up{stroke-dashoffset:6}.over .desk .pk.dn{stroke:#ffd9a0}
.wb{fill:var(--card-background-color,#fff);stroke:var(--wc);stroke-width:1.2}.wn{fill:var(--wc)}.wt,.wv{font:700 10px/1 system-ui,-apple-system,sans-serif;text-anchor:middle;fill:#fff}.wv{font-size:11.5px;text-anchor:end;fill:var(--primary-text-color)}.wv.lg{font-size:9.6px}.wv.warn{fill:#f09a1a}.wv.bad{fill:var(--ib-alert)}.wm{color:var(--wc)}.wl.lat .s-ok{display:none!important}
.nonet .cloud{fill:var(--ib-alert)}.nonet .cut{opacity:1}.nonet .badge,.disk .badge{background:color-mix(in srgb,var(--ib-alert) 22%,transparent);color:var(--ib-alert)}.over:not(.nonet,.disk) .badge{background:color-mix(in srgb,#f09a1a 22%,transparent);color:#f09a1a}
/* drive bays: a healthy disk has its white light, a bay with a problem turns red */
.dl{fill:#33363a;stroke:#1c1e20;stroke-width:.2}.dh{fill:#fff;opacity:0;filter:blur(.9px)}.tint{fill:#d8261c;opacity:0;transition:opacity .3s}.ds{color:#fff}.bay.ok .dl{fill:#fff}.bay.ok .dh{opacity:.9}.bay.bad .tint{opacity:.62}.bay.bad :is(.dl,.dh),.bay.na :is(.dl,.dh),.bay.unk :is(.dl,.dh),.dead :is(.dl,.dh){opacity:0!important}.dead .mt{filter:grayscale(1);opacity:.5}.bay.bad .ds{animation:ibled 1.4s ease-in-out infinite}.bay.na .ds{color:#5a6067}.bay.unk .ds{color:#a86a00}
.rd text{font:700 11.5px/1 system-ui,-apple-system,sans-serif;fill:#24282c}.rt{fill:#7e8286}.rb{fill:#2f7dff}.rn{stroke:#4b5055;stroke-width:1.2}.rf{fill:none;stroke:#24282c;stroke-width:1.4}.bay.bad .rd text{fill:#fff}.bay.bad .rf{stroke:#fff}.bay.bad .rb{fill:#fff}
`;

  // point-to-point link: two bridges on their masts, each straight from the front, packets both ways, a red cross on the link when it is down
  const LINK = (label) => {
    const end = (id, x) => `<g class="end" id="${id}"${x}>
   <path class="bld" d="M2 126H92V131H88V176H6V131H2Z"/>
   ${[15, 33, 51, 69].map((wx, i) => `<rect class="dev${i % 2 ? ' d2' : ''}" x="${wx}" y="139" width="10" height="9" rx="1"/><rect class="dev${i % 2 ? '' : ' d3'}" x="${wx}" y="156" width="10" height="9" rx="1"/>`).join('')}
   <g class="photo"><rect x="44.2" y="112" width="5.6" height="15" fill="url(#ib-lkmast)"/><g transform="translate(5 32) scale(.6)">${UBB.svg}</g></g>
   <g clip-path="url(#ib-lkdish)"><g transform="translate(5 32) scale(.6)">${UBB.led}</g></g></g>`;
    return `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <defs>
  <clipPath id="ib-lkdish"><circle cx="47" cy="74" r="41.9"/></clipPath>
  <linearGradient id="ib-lkmast" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f7884"/><stop offset=".4" stop-color="#c4cbd3"/><stop offset="1" stop-color="#7c8591"/></linearGradient>
 </defs>
 <path class="beam" d="M91 74C120 57 180 57 209 74C180 91 120 91 91 74Z"/>
 <path class="line dn" d="M208 69H92"/><path class="line up" d="M92 79H208"/><path class="pk dn" d="M208 69H92"/><path class="pk up" d="M92 79H208"/>
 <path class="cut linkcut" d="M142 66L158 82M158 66L142 82"/>
 <text class="linkv" id="iblinkv" x="150" y="46"></text>
 ${end('ibnear', '')}${end('ibfar', ' transform="translate(206 0)"')}
 ${UF.chip(150, 74, 150, 110)}
</svg>`;
  };

  /* above a rack gateway, in millimetres: how busy and warm it is, its devices, and one line from the internet to each of its internet ports. What is drawn depends on the options, never on the states */
  const GAUGE = { cpu: '<path d="M-4.4 -4.4H4.4V4.4H-4.4ZM-2 -4.4V-7M2 -4.4V-7M-2 4.4V7M2 4.4V7M-4.4 -2H-7M-4.4 2H-7M4.4 -2H7M4.4 2H7"/>', memory: '<path d="M-7.2 -3.8H7.2V3.8H-7.2ZM-4 -1.5V1.5M0 -1.5V1.5M4 -1.5V1.5M-5 3.8V6M0 3.8V6M5 3.8V6"/>',
    cpu_temp: '<path d="M-2 -5.8A2 2 0 0 1 2 -5.8V1.2A4 4 0 1 1 -2 1.2Z"/><circle cy="4.3" r="1.6" fill="currentColor"/>', uptime: '<path d="M0 -5.4V0L3.8 2.4"/>' };
  const SKY = (m, c, lanes) => {
    // EdgeRouters: drawn to the scale of the case; a line whose port lies to the left runs back below the scenery, the ports further left above
    const er = m.rack.desk.eth, z = er ? Math.min(1, m.rack.desk.size[0] / 442.4) : 1, home = (l) => er && l.x / z < 356, low = lanes.filter(home).length * 6.5, base = lanes.length > 2 ? 60 : 44, top = base + low, y0 = -base / 2 - 2 - low, by = [...lanes].sort((a, b) => a.x - b.x), G = Object.keys(GAUGE).filter((k) => c['entity_' + k]);
    const sign = '<path class="s-ok" d="M-4.4 .4L-1.2 3.6L4.8 -3.4"/><path class="s-bad" d="M-4 -4L4 4M4 -4L-4 4"/><path class="s-na" d="M-4.6 0H4.6"/><path class="s-unk" d="M-2.8 -3A3 3 0 1 1 0 .8V2.4M0 5V5.2"/>';
    return [`<g class="net"${z < 1 ? ` transform="scale(${z.toFixed(4)})"` : ''}>${G.map((k, i) => `<g class="mt" data-k="${k}" data-more="${esc(c['entity_' + k])}" transform="translate(${17 + i * 36} ${y0})"><circle r="17" fill="transparent"/><circle class="tr" r="12.6" pathLength="100"/><circle class="ar" r="12.6" pathLength="100" transform="rotate(-90)"/><g class="gi">${GAUGE[k]}</g><g class="ms">${sign.replace(/<path class="s-(ok|bad)"[^>]*>/g, '')}</g></g>`).join('')}
      <g transform="translate(${158} ${y0 - 19}) scale(1.25)"><rect class="dev" x="4" y="2" width="9" height="15" rx="2"/><rect class="dev d2" x="16" y="8" width="18" height="12" rx="1.5"/><rect class="dev d2" x="13" y="21" width="24" height="2.2" rx="1"/><circle class="dev d3" cx="9" cy="26" r="3"/></g>
      ${by.map((l, i) => { const y = y0 + ((by.length - 1) / 2 - i) * 18, X = +(l.x / z).toFixed(1), r = 334 + i * 8, d = -1 - (lanes.filter(home).length - i) * 6.5, p = `M243 ${y0}C254 ${y0} 252 ${y} 264 ${y}${home(l) ? `H${r - 4}Q${r} ${y} ${r} ${y + 4}V${d - 3}Q${r} ${d} ${r - 3} ${d}H${X + 3}Q${X} ${d} ${X} ${d + 3}` : `H${X - 5}Q${X} ${y} ${X} ${y + 5}`}V-1`; return `<g class="wl" data-w="${l.w}"${l.more ? ` data-more="${esc(l.more)}"` : ''}><title></title><path class="wp" d="${p}"/><path class="pk dn" d="${p}"/><path class="pk up" d="${p}"/><rect class="wb" x="266" y="${y - 8}" width="${l.ping ? 58 : 34}" height="16" rx="8"/><g transform="translate(274.6 ${y})"><circle class="wn" r="6.6"/><text class="wt" y="3.6">${l.w}</text></g><g class="wm" transform="translate(${l.ping ? 302 : 290.6} ${y})">${sign}</g>${l.ping ? `<text class="wv" x="321" y="${y + 4.2}"></text>` : ''}</g>`; }).join('')}
      <g transform="translate(203 ${y0 - 23}) scale(1.25)"><path class="cloud" d="M9 28 a7 7 0 0 1 1 -14 a10 10 0 0 1 19 -2 a8 8 0 0 1 4 16 z"/><path class="cut" d="M5 31 L35 7"/></g></g>`, +(top * z).toFixed(1)];
  };

  // mobile routers: where the internet comes from (mast with signal bars, cable or another Wi-Fi), the VPN and the SIM card on the line, PoE passthrough and the locate light
  const CELL = (bx, bw, mid) => { const x = (44 + bx) / 2, r = Math.min((bx + bw + 262) / 2, 252); return {
    src: `<g class="mast"><path d="M7 32L13 8L19 32M8.7 25H17.3M10.4 18H15.6"/><path d="M7.5 3.5A7.5 7.5 0 0 0 7.5 12.5M18.5 3.5A7.5 7.5 0 0 1 18.5 12.5"/><circle cx="13" cy="8" r="1.6"/></g>
   <g class="bars">${[7, 12, 17, 22].map((h, i) => `<rect class="b${i + 1}" x="${21 + i * 5}" y="${32 - h}" width="3.6" height="${h}" rx="1"/>`).join('')}<path class="nosig" d="M24 13l9 9m0 -9l-9 9"/></g>
   <g class="wsrc"><path class="cloud" d="M9 24a7 7 0 0 1 1 -14a10 10 0 0 1 19 -2a8 8 0 0 1 4 16z"/><path class="wcab" d="M21 27v3M16 30h10v5h-10zM19 35v2m4 -2v2"/><path class="wwif" d="M13 31q8 -7 16 0M16.5 34.5q4.5 -4 9 0M21 37.6v.1"/></g>`,
    more: `<text class="gen" id="ibgen" x="${x}" y="${mid - 16}"></text>
  <g class="vpn" transform="translate(${x} ${mid})"><path class="shd" d="M0 -11L9 -7.5V0C9 6 5 9.5 0 11.5C-5 9.5 -9 6 -9 0V-7.5Z"/><path class="vm v-connected" d="M-4 0L-1 3.2L4.4 -3"/><path class="vm v-disconnected" d="M-3.6 0H3.6"/><path class="vm v-failed" d="M-3 -3L3 3M3 -3L-3 3"/><path class="vm v-connecting" d="M-3.6 0v.1M0 0v.1M3.6 0v.1"/><path class="vm v-unknown" d="M-2 -2.5A2.2 2.2 0 1 1 0 .6V1.4M0 4.4V4.5"/></g>
  <g class="sim" transform="translate(${x} ${mid + 27})"><path class="simc" d="M-8 -10H3L8 -5V10H-8Z"/><path class="simx" d="M-4 0H4V6.5H-4ZM0 0V6.5M-4 3.2H4"/><path class="simno" d="M-11 -12L11 12"/><g class="simlk" transform="translate(9 6)"><circle r="6.4"/><path d="M-2.8 -.6H2.8V3H-2.8ZM-1.7 -.6V-2A1.7 1.7 0 0 1 1.7 -2V-.6"/></g><g class="simst" transform="translate(-9 6)"><circle r="6.4"/><path class="s-pending" d="M0 -2.6V.4L1.9 1.5"/><path class="s-inactive" d="M-2.6 0H2.6"/><path class="s-failed" d="M-2.2 -2.2L2.2 2.2M2.2 -2.2L-2.2 2.2"/></g></g>
  <g class="poep" transform="translate(${r} ${mid + 20})"><circle r="8"/><path d="M1.4 -5.4L-3.6 .9H-.4L-1.4 5.4L3.6 -.9H.4Z"/></g>
  <g class="loc" transform="translate(${r} ${mid - 24})"><circle class="lring" r="10"/><circle class="lring l2" r="10"/><path d="M0 9C-4.6 3.6 -6.4 .8 -6.4 -2A6.4 6.4 0 0 1 6.4 -2C6.4 .8 4.6 3.6 0 9Z"/><circle class="lh" cy="-2" r="2.3"/></g>` }; };

  // symbols of the screens of the mobile routers
  const SCR = {
    vpn: '<g class="vpn"><path class="shd" d="M0 -11L9 -7.5V0C9 6 5 9.5 0 11.5C-5 9.5 -9 6 -9 0V-7.5Z"/><path class="vm v-connected" d="M-4 0L-1 3.2L4.4 -3"/><path class="vm v-disconnected" d="M-3.6 0H3.6"/><path class="vm v-failed" d="M-3 -3L3 3M3 -3L-3 3"/><path class="vm v-connecting" d="M-3.6 0v.1M0 0v.1M3.6 0v.1"/><path class="vm v-unknown" d="M-2 -2.5A2.2 2.2 0 1 1 0 .6V1.4M0 4.4V4.5"/></g>',
    sim: '<g class="sim"><path class="simc" d="M-8 -10H3L8 -5V10H-8Z"/><path class="simx" d="M-4 0H4V6.5H-4ZM0 0V6.5M-4 3.2H4"/><path class="simno" d="M-11 -12L11 12"/><g class="simlk" transform="translate(9 5)"><circle r="6.4"/><path d="M-2.8 -.6H2.8V3H-2.8ZM-1.7 -.6V-2A1.7 1.7 0 0 1 1.7 -2V-.6"/></g><g class="simst" transform="translate(-9 5)"><circle r="6.4"/><path class="s-pending" d="M0 -2.6V.4L1.9 1.5"/><path class="s-inactive" d="M-2.6 0H2.6"/><path class="s-failed" d="M-2.2 -2.2L2.2 2.2M2.2 -2.2L-2.2 2.2"/></g></g>',
    poe: '<g class="poep"><circle r="8"/><path d="M1.4 -5.4L-3.6 .9H-.4L-1.4 5.4L3.6 -.9H.4Z"/></g>',
    loc: '<g class="loc"><circle class="lring" r="10"/><circle class="lring l2" r="10"/><path d="M0 9C-4.6 3.6 -6.4 .8 -6.4 -2A6.4 6.4 0 0 1 6.4 -2C6.4 .8 4.6 3.6 0 9Z"/><circle class="lh" cy="-2" r="2.3"/></g>',
    mast: '<g class="mast"><path d="M7 32L13 8L19 32M8.7 25H17.3M10.4 18H15.6"/><path d="M7.5 3.5A7.5 7.5 0 0 0 7.5 12.5M18.5 3.5A7.5 7.5 0 0 1 18.5 12.5"/><circle cx="13" cy="8" r="1.6"/></g>',
  };
  /* 5G Backup, LTE Backup and LTE Backup Pro on their stands, from the front, and their own screen, larger, beside them: signal (or a mast when no sensor gives it), network,
     devices, rates, VPN, SIM card, PoE and locate. x: middle of the device, X: left edge of the larger screen, scr: place and width of the own screen (mm) */
  const STICK = {
    // 5G Backup: white front of 24.6 × 200 mm on a black back, 38 mm wide below, with bevelled shoulders
    u5g() {
      const back = (i, t) => `M${6.7} ${93 + t}C${2.4 + i} ${96.4 + t} ${i} ${101 + t} ${i} ${111 + t}V${191.5 - i * .3}A${6.5 - i} ${6.5 - i} 0 0 0 6.5 ${198 - i}H31.5A${6.5 - i} ${6.5 - i} 0 0 0 ${38 - i} ${191.5 - i * .3}V${111 + t}C${38 - i} ${101 + t} ${35.6 - i} ${96.4 + t} 31.3 ${93 + t}Z`;
      return { x: 84, X: 143, mid: 19, scr: [11.85, 132.5, 14.3], w: 90, h: 154, r: 22, chip: [31.3, 5], chip2: [6.7, 5], foot: 23.5,
        svg: `<defs><linearGradient id="ib-u5s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17181a"/><stop offset=".35" stop-color="#26282a"/><stop offset=".84" stop-color="#1c1d1f"/><stop offset=".93" stop-color="#4b4e51"/><stop offset="1" stop-color="#25272a"/></linearGradient><linearGradient id="ib-u5k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#454847"/><stop offset=".07" stop-color="#404342"/><stop offset=".17" stop-color="#363938"/><stop offset=".83" stop-color="#3d403f"/><stop offset=".93" stop-color="#474a49"/><stop offset="1" stop-color="#4b4e4d"/></linearGradient><linearGradient id="ib-u5o" x1="0" y1="93" x2="0" y2="198" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a3d3c"/><stop offset=".12" stop-color="#6a6e6c"/><stop offset=".25" stop-color="#5a5e5c"/><stop offset="1" stop-color="#3b3e3d"/></linearGradient><linearGradient id="ib-u5p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe3e6"/><stop offset=".045" stop-color="#f6f7f9"/><stop offset=".5" stop-color="#f5f6f8"/><stop offset=".955" stop-color="#f3f5f7"/><stop offset="1" stop-color="#d9dee1"/></linearGradient><linearGradient id="ib-u5v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".03" stop-color="#fff" stop-opacity="0"/><stop offset=".97" stop-color="#7f8a92" stop-opacity="0"/><stop offset="1" stop-color="#7f8a92" stop-opacity=".2"/></linearGradient></defs>
   <path fill-rule="evenodd" d="M0 190H38V204Q38.4 232 42.5 244V247.6H-4.5V244Q-.4 232 0 204ZM19 213.5C13.6 213.5 11 217.6 11 222S13.6 231 19 231S27 226.4 27 222S24.4 213.5 19 213.5Z" fill="url(#ib-u5s)"/><path d="M11.1 223.6C11.6 227.6 14.2 231 19 231S26.4 227.6 26.9 223.6" fill="none" stroke="#55585b" stroke-width=".8"/><path d="M0 204Q-.4 232 -4.5 244M38 204Q38.4 232 42.5 244" fill="none" stroke="#5c6063" stroke-width=".4"/>
   <path d="M-4.5 247.2H42.5V248.6Q42.5 250.4 40.6 250.4H-2.6Q-4.5 250.4 -4.5 248.6Z" fill="#303336"/><path d="M-4.3 247.3H42.3" stroke="#74787b" stroke-width=".5"/>
   <path d="${back(0, 0)}" fill="url(#ib-u5o)"/><path d="${back(1.1, 9)}" fill="url(#ib-u5k)"/><path d="M5.2 104V197M32.8 104V197" stroke="#000" stroke-width="2" opacity=".2" style="filter:blur(.7px)"/>
   <rect x="6.7" width="24.6" height="200" rx="6.4" fill="url(#ib-u5p)"/><rect x="6.7" width="24.6" height="200" rx="6.4" fill="url(#ib-u5v)"/><rect x="6.85" y=".15" width="24.3" height="199.7" rx="6.2" fill="none" stroke="#c3cace" stroke-width=".3" opacity=".7"/>
   <text x="19" y="165.5" font-size="3" font-weight="600" text-anchor="middle" fill="#d3d9de" font-family="system-ui,sans-serif">UniFi 5G</text>`,
        screen: `<g class="row"><text class="gen" id="ibgen" x="11" y="25" style="font-size:17px"></text>
     <g class="bars">${[1, 1, 1, 2, 2, 3, 3, 3, 4, 4].map((b, i) => `<rect class="b${b}" x="${11 + i * 6.9}" y="34" width="5.4" height="22" rx="1.2"/>`).join('')}<path class="nosig" d="M36 36l18 18m0 -18l-18 18"/></g><g class="mastb" transform="translate(26.5 10) scale(1.42)">${SCR.mast}</g>
     <g class="wsrc" transform="translate(3 -8) scale(2)"><path class="wcab" d="M21 14v4M16 18h10v6h-10zM19 24v3m4 -3v3"/><path class="wwif" d="M12.6 17q8.4 -7.4 16.8 0M16.4 21.4q4.6 -4 9.2 0M21 25.4v.1"/></g></g>
    <g class="mv"><g class="lcd" id="iblcd" data-cl="${DEV_CL}"><path class="lcdi" fill-rule="evenodd" transform="translate(23 82) scale(1) translate(-110 -173)"/><text class="lcdv" data-lcd="cl" x="79" y="89.5" font-size="21" text-anchor="end"></text>
     <path class="rt u" d="M11 107.5L14.4 101.5L17.8 107.5Z"/><text class="lcdv" data-lcd="up" x="20.5" y="108.4" font-size="11.5"></text><path class="rt d" d="M47 102L50.4 108L53.8 102Z"/><text class="lcdv" data-lcd="dn" x="56.5" y="108.4" font-size="11.5"></text></g></g>
    <path class="sp1" d="M0 65H90" stroke="#1f4fa8" stroke-width=".8" opacity=".7"/><path class="sep" d="M0 115H90" stroke="#1f4fa8" stroke-width=".8" opacity=".7"/>
    <g class="row">${['vpn', 'sim', 'poe', 'loc'].map((k, i) => `<g transform="translate(${16.5 + i * 19.2} 129) scale(.72)">${SCR[k]}</g>`).join('')}</g>
    <path d="M13 144.5H77" stroke="#2b3357" stroke-width="3" stroke-linecap="round"/><path class="ledglow bt" d="M12 142H78V147H12Z"/><path class="led bt breath" d="M13 143A1.5 1.5 0 0 0 13 146H77A1.5 1.5 0 0 0 77 143Z"/><g class="big"><g class="ufchip" transform="translate(45 71) scale(2.3)"><circle r="11"/><path/></g></g>` };
    },
    // LTE Backup: half a cylinder of 66 × 202 mm, white, on a bent aluminium plate with a hole for the cable
    lte() {
      return { x: 92, X: 160, mid: 33, scr: [25.2, 86, 15.6], w: 78, h: 166, r: 39, mono: true, chip: [62, 6], chip2: [4, 6], foot: 33.5,
        svg: `<defs><linearGradient id="ib-lts" x1="0" y1="198" x2="0" y2="249" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#b9bcbe"/><stop offset=".1" stop-color="#d9dbdc"/><stop offset=".24" stop-color="#d3d5d6"/><stop offset=".33" stop-color="#a4a7a9"/><stop offset=".84" stop-color="#b3b5b7"/><stop offset=".91" stop-color="#f2f3f3"/><stop offset=".97" stop-color="#a9acae"/><stop offset="1" stop-color="#8f9294"/></linearGradient><linearGradient id="ib-ltm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d3d7da"/><stop offset=".05" stop-color="#e3e6e8"/><stop offset=".2" stop-color="#f1f3f5"/><stop offset=".4" stop-color="#fafbfc"/><stop offset=".62" stop-color="#f8f9fa"/><stop offset=".85" stop-color="#eaecee"/><stop offset=".96" stop-color="#dfe2e4"/><stop offset="1" stop-color="#cdd1d4"/></linearGradient><linearGradient id="ib-ltv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".035" stop-color="#fff" stop-opacity="0"/><stop offset=".965" stop-color="#6f7a82" stop-opacity="0"/><stop offset="1" stop-color="#6f7a82" stop-opacity=".3"/></linearGradient><linearGradient id="ib-ltc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd3d6"/><stop offset=".35" stop-color="#fcfcfd"/><stop offset="1" stop-color="#c5c9cc"/></linearGradient><linearGradient id="ib-ltf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#96999b"/><stop offset=".3" stop-color="#c9cbcd"/><stop offset=".55" stop-color="#dedfe0"/><stop offset="1" stop-color="#96999b"/></linearGradient></defs>
   <path fill-rule="evenodd" d="M0 196H66V212L65.2 248H.8L0 212ZM33 218.4C27.4 218.4 23.3 221.6 23.3 225.4S27.4 232.4 33 232.4S42.7 229.2 42.7 225.4S38.6 218.4 33 218.4Z" fill="url(#ib-lts)"/><path d="M23.4 226.2C24.2 229.8 28 232.4 33 232.4S41.8 229.8 42.6 226.2" fill="none" stroke="#e8eaeb" stroke-width="1"/>
   <path d="M-.4 248.4Q0 247.4 2 247.4H64Q66 247.4 66.4 248.4V250.2Q66.2 251.6 64 251.6H2Q-.2 251.6 -.4 250.2Z" fill="url(#ib-ltf)"/><path d="M.4 247.8H65.6" stroke="#fff" stroke-width=".5" opacity=".7"/><path d="M0 251.2H66" stroke="#5f6264" stroke-width=".6"/>
   <path d="M5 200H18.2V204.2Q18.2 205 17.2 205H6Q5 205 5 204.2Z" fill="url(#ib-ltc)"/><rect x="7.6" y="204.8" width="8" height="1.2" fill="#c9824e"/><path d="M7.8 206H15.4V211.2Q15.4 213.2 13.2 213.2H10Q7.8 213.2 7.8 211.2Z" fill="url(#ib-ltc)"/><path d="M0 200H66V206H0Z" fill="#000" opacity=".12" style="filter:blur(1.4px)"/>
   <rect width="66" height="202.4" rx="11" ry="4.4" fill="url(#ib-ltm)"/><rect width="66" height="202.4" rx="11" ry="4.4" fill="url(#ib-ltv)"/><rect x=".15" y=".15" width="65.7" height="202.1" rx="11" ry="4.3" fill="none" stroke="#bfc5c9" stroke-width=".3" opacity=".7"/>
   <rect x="24.25" y="85.05" width="17.5" height="35.7" rx="8.75" fill="#c9ced2"/><rect x="24.6" y="85.4" width="16.8" height="35" rx="8.4" fill="#0c0d0e"/>`,
        screen: `<g class="mv"><g class="row"><g class="bars">${[[1, 8], [2, 13], [3, 18], [3, 23], [4, 28]].map(([b, h], i) => `<rect class="b${b}" x="${19.5 + i * 8.2}" y="${50 - h}" width="6.2" height="${h}" rx="2"/>`).join('')}<path class="nosig" d="M30 24l18 18m0 -18l-18 18"/></g><g class="mastb" transform="translate(23.4 14) scale(1.2)">${SCR.mast}</g>
     <g class="wsrc" transform="translate(-1 -8) scale(1.9)"><path class="wcab" d="M21 14v4M16 18h10v6h-10zM19 24v3m4 -3v3"/><path class="wwif" d="M12.6 17q8.4 -7.4 16.8 0M16.4 21.4q4.6 -4 9.2 0M21 25.4v.1"/></g><text class="gen" id="ibgen" data-gen="LTE" x="39" y="67" style="font:700 15px/1 ui-monospace,Consolas,monospace;text-anchor:middle"></text></g>
    <g class="lcd" id="iblcd" data-cl="${DEV_CL}"><path class="lcdi" fill-rule="evenodd" transform="translate(24 82) scale(.86) translate(-110 -173)"/><text class="lcdv" data-lcd="cl" x="65" y="88.6" font-size="19" text-anchor="end"></text>
     <path class="rt u" d="M8.5 104L11.7 98.4L14.9 104Z"/><text class="lcdv" data-lcd="up" x="17" y="104.8" font-size="10.5"></text><path class="rt d" d="M41.5 98.8L44.7 104.4L47.9 98.8Z"/><text class="lcdv" data-lcd="dn" x="50" y="104.8" font-size="10.5"></text></g></g>
    <g class="row">${['vpn', 'sim', 'poe', 'loc'].map((k, i) => `<g transform="translate(${28 + i % 2 * 22} ${120 + (i >> 1) * 19}) scale(.68)">${SCR[k]}</g>`).join('')}</g>
    <path class="ledglow bt" fill-rule="evenodd" style="opacity:.55" d="${ufPath(0, 0, 78, 166, 39)}${ufPath(3, 3, 72, 160, 36)}"/><path class="led bt breath" fill-rule="evenodd" d="${ufPath(1, 1, 76, 164, 38)}${ufPath(2.4, 2.4, 73.2, 161.2, 36.6)}"/><g class="big"><g class="ufchip" transform="translate(39 83) scale(2.1)"><circle r="11"/><path/></g></g>` };
    },
  };
  const STICKS = (label, kind) => {
    const g = STICK[kind](), { w, h, r, X, scr: [sx, sy, sw] } = g, S = .79, Y = (206 - h) / 2, x0 = g.x - g.mid * S, fill = g.mono ? '#0c0d0e' : 'url(#ib-umn)', [cx, cy, dx, dy] = [...g.chip, ...g.chip2].map((n, i) => +(i % 2 ? 6 + n * S : x0 + n * S).toFixed(1));
    return `
<svg viewBox="0 0 300 212" role="img" aria-label="${esc(label)}" class="umr stick${g.mono ? ' mono' : ''}" text-rendering="geometricPrecision">
 <defs><linearGradient id="ib-umn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a1e3c"/><stop offset=".5" stop-color="#0a0c22"/><stop offset="1" stop-color="#050616"/></linearGradient><clipPath id="ib-umc"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs>
 <g class="scr" transform="translate(${X} ${Y})"><rect x="-1.4" y="-1.4" width="${w + 2.8}" height="${h + 2.8}" rx="${r + 1.4}" fill="#7d8289" opacity=".55"/><g id="ibscr"><rect width="${w}" height="${h}" rx="${r}" fill="${fill}"/>${g.screen}</g>
  <g clip-path="url(#ib-umc)"><path d="M0 0H${w * .72}L${w * .2} ${h}H0Z" fill="#fff" opacity=".05"/></g></g>
 <g class="box"><ellipse class="umsh soft" cx="${g.x}" cy="204.4" rx="${(g.foot * S + 5).toFixed(1)}" ry="4"/><ellipse class="umsh" cx="${g.x}" cy="204.4" rx="${(g.foot * S).toFixed(1)}" ry="1.4"/>
  <g transform="translate(${+x0.toFixed(2)} 6) scale(${S})"><g class="photo">${g.svg}</g><g class="mini" transform="translate(${sx} ${sy}) scale(${(sw / w).toFixed(5)})"></g></g></g>
 ${UF.chip(cx, cy, dx, dy, .85).replace(/^<g class="ufchip"[^]*?<\/g>/, '')}
</svg>`;
  };

  /* UniFi Mobile Router, from the front: body 89.8 × 79.5 mm (190 mm high with its antennas), corners of 10.5 mm, a foot narrowing to the top out of which two flat antennas of
     18 mm rise in a V, screen of 23 mm. The same screen is shown larger on the right: signal and network, source of the internet, devices, rates, VPN, SIM card, PoE and locate;
     its bar is the state light */
  const UMR = (label, max) => {
    const W = max ? 109 : 89.8, H = max ? 180 : 79.5, S = max ? 182 : 196, T = max ? 58 : 97, K = .93, X = max ? 40 : 67, Y = max ? 25.6 : 119, my = max ? 78.4 : 28, B = max ? '#c3c8cc' : '#c2c7cb';
    // antenna, from its outer foot: x along it, y towards the other one
    const ant = `<g transform="translate(18.7 -17.6) rotate(224.2)"><rect x="-20" y="15" width="58" height="5.4" rx="1" fill="#e1e4e6" stroke="#c6cbce" stroke-width=".3"/><rect x="-28" width="141" height="18.3" rx="4.4" fill="url(#ib-uma)"/><rect x="-28" y=".2" width="140.8" height="17.9" rx="4.2" fill="none" stroke="#c9ced1" stroke-width=".35"/><path d="M-6 16.6H108.4Q111.2 16.4 111.2 13.6" fill="none" stroke="#fff" stroke-width=".5" opacity=".8"/></g>`;
    return `
<svg viewBox="0 0 300 212" role="img" aria-label="${esc(label)}" class="umr" text-rendering="geometricPrecision">
 <defs><linearGradient id="ib-uma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dde0"/><stop offset=".12" stop-color="#eceef0"/><stop offset=".6" stop-color="#f1f3f4"/><stop offset="1" stop-color="#fbfcfc"/></linearGradient><linearGradient id="ib-umb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe3e5"/><stop offset=".03" stop-color="#f3f5f6"/><stop offset=".12" stop-color="#eff1f2"/><stop offset=".88" stop-color="#f0f2f3"/><stop offset=".97" stop-color="#f7f8f9"/><stop offset="1" stop-color="#dce0e2"/></linearGradient><linearGradient id="ib-umv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".05" stop-color="#fff" stop-opacity=".1"/><stop offset=".95" stop-color="#8a959c" stop-opacity="0"/><stop offset="1" stop-color="#8a959c" stop-opacity=".26"/></linearGradient>
  <linearGradient id="ib-umn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a1e3c"/><stop offset=".5" stop-color="#0a0c22"/><stop offset="1" stop-color="#050616"/></linearGradient><linearGradient id="ib-umk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafbfb"/><stop offset=".8" stop-color="#eef0f1"/><stop offset="1" stop-color="#d9dddf"/></linearGradient><clipPath id="ib-umc"><rect width="96" height="96" rx="8"/></clipPath></defs>
 <g class="scr" transform="translate(${S} ${T})"><rect x="-1.2" y="-1.2" width="98.4" height="98.4" rx="9.2" fill="#7d8289" opacity=".55"/>
  <g id="ibscr"><rect width="96" height="96" rx="8" fill="url(#ib-umn)"/>
   <g class="row"><g class="bars" transform="translate(-10 -.6) scale(.9)">${[7, 12, 17, 22].map((h, i) => `<rect class="b${i + 1}" x="${21 + i * 5}" y="${32 - h}" width="3.8" height="${h}" rx=".8"/>`).join('')}<path class="nosig" d="M24 13l9 9m0 -9l-9 9"/></g><text class="gen" id="ibgen" x="33" y="24"></text>
    <g class="src"><rect class="pill" x="8.6" y="32" width="25" height="15.6" rx="3.6"/><g transform="translate(15 33.6) scale(.38)">${SCR.mast}</g>
     <g class="wsrc"><path class="wcab" d="M21 35.4v3.2M16.5 38.6h9v4.6h-9zM19 43.2v2m4 -2v2"/><path class="wwif" d="M14.6 39.4q6.4 -5.6 12.8 0M17.6 42.4q3.4 -2.8 6.8 0M21 45v.1"/></g><path class="cut" d="M10.4 45.6L31.8 34"/></g></g>
   <g class="lcd" id="iblcd" data-cl="${DEV_CL}"><path class="lcdi" fill-rule="evenodd" transform="translate(58 39.8) scale(.72) translate(-110 -173)"/><text class="lcdv" data-lcd="cl" x="88" y="45" font-size="14.5" text-anchor="end"></text>
    <path class="rt u" d="M8.6 63.2L11.6 58.2L14.6 63.2Z"/><text class="lcdv" data-lcd="up" x="17" y="64.4" font-size="11"></text><path class="rt d" d="M41.4 58.6L44.4 63.6L47.4 58.6Z"/><text class="lcdv" data-lcd="dn" x="49.8" y="64.4" font-size="11"></text><text class="lcdv" data-lcd="un" x="89.5" y="64.2" font-size="6" text-anchor="end" opacity=".6"></text></g>
   <path d="M0 52H96M0 69.5H96" stroke="#1f4fa8" stroke-width=".8" opacity=".75"/>
   <g class="row"><g transform="translate(15.5 80) scale(.72)">${SCR.vpn}</g>
    <g transform="translate(38.5 80) scale(.72)">${SCR.sim}</g>
    <g transform="translate(60.5 80) scale(.86)">${SCR.poe}</g>
    <g transform="translate(81.5 80) scale(.78)">${SCR.loc}</g></g>
   <path d="M8.6 91.6H87.4" stroke="#2b3357" stroke-width="2.2" stroke-linecap="round"/><path class="ledglow bt" d="M8 89.4H88V93.6H8Z"/><path class="led bt breath" d="M8.6 90.5A1.1 1.1 0 0 0 8.6 92.7H87.4A1.1 1.1 0 0 0 87.4 90.5Z"/>
   <g class="big"><g class="ufchip" transform="translate(48 36) scale(2)"><circle r="11"/><path/></g></g></g>
  <g clip-path="url(#ib-umc)"><path d="M0 0H70L22 96H0Z" fill="#fff" opacity=".055"/></g></g>
 <g class="box"><ellipse class="umsh soft" cx="${X + W / 2 * K}" cy="193.4" rx="46" ry="4"/><ellipse class="umsh" cx="${X + W / 2 * K}" cy="193.2" rx="36" ry="1.4"/>
  <g transform="translate(${X} ${Y}) scale(${K})">${max ? '' : `<g class="waves" transform="translate(-60 -106) rotate(-45) scale(.6)"><path d="M-7 -4q7 -6 14 0"/><path d="M-12 -9q12 -11 24 0"/><path d="M-17 -14q17 -16 34 0"/></g><g class="waves" transform="translate(${W + 60} -106) rotate(45) scale(.6)" style="--wd:.45s"><path d="M-7 -4q7 -6 14 0"/><path d="M-12 -9q12 -11 24 0"/><path d="M-17 -14q17 -16 34 0"/></g>`}
  <g class="photo">${max ? `${UFPLATE('ib-ufm', W, H, 25, ['#f3f4f5', '#e9eaeb', '#e3e5e6'])}<text x="${W / 2}" y="109.5" font-size="4" text-anchor="middle" fill="#bcc1c6" font-family="system-ui,sans-serif">5G</text>` : `${ant}<g transform="translate(${W} 0) scale(-1 1)">${ant}</g><path d="M17 0L18.4 -16.4Q18.6 -18.8 21 -18.8H68.8Q71.2 -18.8 71.4 -16.4L72.8 0Z" fill="url(#ib-umk)" stroke="#c6cbce" stroke-width=".35"/><path d="M17 -.5H72.8V.6H17Z" fill="#83898d"/>
   <rect y="0" width="${W}" height="79.5" rx="10.5" fill="url(#ib-umb)"/><rect width="${W}" height="79.5" rx="10.5" fill="url(#ib-umv)"/><rect x=".2" y=".2" width="${W - .4}" height="79.1" rx="10.3" fill="none" stroke="#c3c9cc" stroke-width=".35"/>`}
   <rect x="${W / 2 - 11.9}" y="${my - .4}" width="23.8" height="23.8" rx="2.4" fill="${B}"/></g>
  <g class="mini" transform="translate(${W / 2 - 11.5} ${my}) scale(${(23 / 96).toFixed(5)})"></g><path transform="translate(${W / 2} ${my})" d="M-11.5 21V2A2 2 0 0 1 -9.5 0H5L-6 23H-9.5A2 2 0 0 1 -11.5 21Z" fill="#fff" opacity=".07"/></g></g>
 ${UF.chip(0, 0, S + 90, T - 9, .85).replace(/^<g class="ufchip"[^]*?<\/g>/, '')}
</svg>`;
  };

  const SVG = (label, m, drawing, c) => {
    if(m.fritz)return fritzArt(label,m,c);
    if(m.omada)return omadaArt(label,m,c);
    if(m.mikrotik)return mikrotikFront(m);
    if(m.netgear)return netgearArt(m,label);
    if(m.deco)return decoArt(m,label,c.view);
    if(m.asus)return asusArt(m,label);
    if (m.link) return LINK(label);
    if (m.air) return AIR.SVG(label, m, c, esc, UF.chip(Math.min(m.box[0] + m.box[2] - 4, 236), m.box[1] + 10, Math.max(m.box[0] + 4, 64), m.box[1] + 10));
    if (m.umr) return UMR(label, m.umr === 'max');
    if (m.stick) return STICKS(label, m.stick);
    const [bx, by, bw, bh] = m.box, k = bw / m.pw;
    const pts = m.waves || [m.wave]; // points d'émission des ondes : une par antenne si le modèle en a
    const mid = m.desk ? by - 38 : by + bh * 0.62; // hauteur de la ligne Internet
    const [dn, up, back] = m.desk ? [`M40 ${mid}H88q6 0 6 6V${by - 2}`, `M206 ${by - 2}V${mid + 6}q0 -6 6 -6H260`, `M260 ${mid}H212q-6 0 -6 6V${by - 2}`] : [`M40 ${mid} H${bx - 4}`, `M${bx + bw + 4} ${mid} H260`, `M260 ${mid} H${bx + bw + 4}`]; // desk: from above
    const cell = m.cell && CELL(bx, bw, mid), air = m.desk ? Math.floor(Math.max(0, mid - 26)) : 0; // no empty space above the flat ones
    return `
<svg viewBox="0 ${air} 300 ${(m.tall ? 212 : 180) - air}" role="img" aria-label="${esc(label)}">
 <defs>
  <radialGradient id="ib-shadow"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="ib-fbtop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eceef1"/><stop offset="1" stop-color="#d3d6db"/></linearGradient>
  <linearGradient id="ib-fbside" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd2d7"/><stop offset=".25" stop-color="#f7f8fa"/><stop offset=".6" stop-color="#e3e5e9"/><stop offset="1" stop-color="#b9bdc4"/></linearGradient>
  <linearGradient id="ib-fbslot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7178"/><stop offset=".5" stop-color="#3a3b40"/><stop offset="1" stop-color="#26272b"/></linearGradient>
  <linearGradient id="ib-sfwhite" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9eaec"/><stop offset=".6" stop-color="#fafafa"/><stop offset="1" stop-color="#dcdde0"/></linearGradient>
  <linearGradient id="ib-sffabric" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
 </defs>
 <!-- ligne Internet : nuage à gauche, appareils à droite -->
 <g class="net">
  <path class="line dn" d="${dn}"/><path class="line up" d="${up}"/>
  <path class="pk dn" d="${dn}"/><path class="pk up" d="${back}"/>
  <g transform="translate(${cell ? 3 : 8} ${mid - 17})">${cell ? cell.src : '<path class="cloud" d="M9 28 a7 7 0 0 1 1 -14 a10 10 0 0 1 19 -2 a8 8 0 0 1 4 16 z"/>'}<path class="cut" d="M5 31 L35 7"/></g>
  <g transform="translate(264 ${mid - 17})">
   <rect class="dev" x="4" y="2" width="9" height="15" rx="2"/>
   <rect class="dev d2" x="16" y="8" width="18" height="12" rx="1.5"/><rect class="dev d2" x="13" y="21" width="24" height="2.2" rx="1"/>
   <circle class="dev d3" cx="9" cy="28" r="3"/>
  </g>${cell ? cell.more : ''}
 </g>
 <g class="box">
  <ellipse class="shadow" cx="${bx + bw / 2 + (m.stx || 0)}" cy="${by + bh - 1}" rx="${(m.stand || bw) * 0.5}" ry="5" fill="url(#ib-shadow)"/>
  ${pts.map(([px, py], i) => `<g class="waves" transform="translate(${px} ${py}) scale(${pts.length > 1 ? 0.5 : 1})" style="--wd:${(i * 0.45).toFixed(2)}s"><path d="M-7 0 q7 -6 14 0"/><path d="M-12 -5 q12 -11 24 0"/><path d="M-17 -10 q17 -16 34 0"/></g>`).join('')}
  <g transform="translate(${bx} ${by}) scale(${k.toFixed(5)})">
   ${drawing ? `<g class="photo">${m.svg}</g>` : `<image class="photo" href="${m.img}" x="0" y="0" width="${m.pw}" height="${m.ph}"/>`}
   ${m.led}
  </g>
 </g>${m.uf ? UF.chip(...(m.chip || [Math.min(bx + bw - 6, 286), by + 14, Math.max(bx + 6, 14), by + 14])) : ''}
</svg>`;
  };

  // état → débit en Mb/s (pour régler la vitesse des paquets)
  const toMbps = (v, unit) => {
    const u = String(unit || '');
    let f = 1;
    if (/^g/i.test(u)) f = 1000; else if (/^k/i.test(u)) f = 0.001; else if (/^m/i.test(u)) f = 1; else if (/^t/i.test(u)) f = 1e6; else if (/^[bo]\/s|^bit/i.test(u)) f = 1e-6;
    if (/B\/s|o\/s/.test(u)) f *= 8; // octets → bits
    return v * f;
  };

  const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : [v]);

  class ApplianceInternetBoxCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity: 'binary_sensor:is_connected|wan_status;binary_sensor@connectivity+one',
        entity_download: 'sensor@data_rate:rate_down|kb_s_received|download_speed|current_download_rate|down_stream|downlink_bandwidth!max|link|limit',
        entity_upload: 'sensor@data_rate:rate_up|kb_s_sent|upload_speed|current_upload_rate|up_stream|uplink_bandwidth!max|link|limit',
        entity_devices: 'sensor:devices_connected|wifi_clients_connected|device_clients', entity_ping: 'sensor:average_ping|wan_latency',
        entity_wan_ip: 'sensor:ipv4|external_ip|external_ipv4|wan_ip_address', entity_uptime: 'sensor:connection_uptime|last_boot|sys_uptime|uptime;sensor@uptime',
        entity_cpu: 'sensor:cpu_usage|sys_cpu_usage|cpu_utilization|cpu_load|device_cpu_utilization',
        entity_memory: 'sensor:memory_usage|sys_memory_usage|memory_utilization|mem_usage|device_memory_utilization', entity_cpu_temp: 'sensor@temperature:cpu_temperature',
        entity_data_received: 'sensor@data_size:gb_received|total_download|download!today|yesterday|week|month|current|day',
        entity_data_sent: 'sensor@data_size:gb_sent|total_upload|upload!today|yesterday|week|month|current|day',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const pick = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      const entity = pick(/freebox|sfr|livebox|bbox|box|wan|internet|connectivity/i, 'binary_sensor');
      const down = pick(/(download|down|rx).*(speed|rate)|(speed|rate).*(download|down)|download/i, 'sensor');
      const up = pick(/(upload|up|tx).*(speed|rate)|(speed|rate).*(upload|up)|upload/i, 'sensor');
      return { model: /sfr/i.test(entity) ? 'sfr_box' : /livebox|orange/i.test(entity) ? 'livebox' : /ultra/i.test(entity) ? 'freebox_ultra' : /delta/i.test(entity) ? 'freebox_delta' : /revolution/i.test(entity) ? 'freebox_revolution' : 'freebox_pop', ...(entity ? { entity } : {}), ...(down ? { entity_download: down } : {}), ...(up ? { entity_upload: up } : {}) };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_download: true, show_upload: true, show_devices: true, show_wifi: true, ...c };
      if(MODELS[modelKey(this._c.model)].fritz){
        // Exact new models are read-only; keep existing legacy controls unchanged.
        this._c.show_controls=false;
        for(const k of ['entity_reboot','entity_led','prefix','ports','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action','title_tap_action','status_tap_action'])delete this._c[k];
        // Never animate a discovered rate that might be rated link capacity. Explicit mapped throughput only.
        if(this._dvIn)for(const k of ['entity_download','entity_upload','entity_devices'])if(!this._dvIn[k])delete this._c[k];
      }
      if (MODELS[modelKey(this._c.model)].omada) {
        // Keep only the explicit read-only device fields and presentation settings. No generic auto-toggles, event actions or ports.
        for(const k of Object.keys(this._c))if((/^entity_/.test(k)&&!['entity_cpu','entity_memory','entity_firmware','entity_wan'].includes(k))||['prefix','ports','extra_controls','tap_action','hold_action','double_tap_action','extra_tiles'].includes(k))delete this._c[k];
        this._c.show_controls=false;
        const m=MODELS[modelKey(this._c.model)];if(m.kind==='controller'){delete this._c.entity_cpu;delete this._c.entity_memory;}if(m.kind!=='gateway')delete this._c.entity_wan;
      }
      if (MODELS[modelKey(this._c.model)].asus) {
        // Native ASUSWRT observations are read-only and manually mapped.
        const raw=this._dvIn||c;
        this._c={show_status:true,show_controls:false,show_download:true,show_upload:true,show_devices:true,...raw};
        for(const k of ['entity_reboot','entity_led','prefix','ports','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action','title_tap_action','status_tap_action'])delete this._c[k];
      }
      if(MODELS[modelKey(c.model)].mikrotik){
        const raw=this._dvIn||c;
        this._c={show_controls:false};
        for(const k of ['type','layout','grid_options','title_layout','model','entity_cpu','entity_memory','name','language','labels','illustration_size','transparent','show_cpu','show_memory','compact','animations']){
          if(Object.hasOwn(raw,k))this._c[k]=raw[k];
        }
      }
      if(MODELS[modelKey(c.model)].netgear){
        const raw=this._dvIn||c;
        this._c={show_controls:false};
        for(const k of ['model','entity_data_received','entity_data_sent','name','language','labels','illustration_size','transparent','show_data_received','show_data_sent','compact']){
          if(Object.hasOwn(raw,k))this._c[k]=raw[k];
        }
      }
      if(MODELS[modelKey(c.model)].deco){
        const raw=this._dvIn||c;
        this._c={show_controls:false};
        for(const k of ['model','view','entity','entity_devices','entity_cpu','entity_memory','name','language','labels','illustration_size','transparent','show_status','show_devices','show_cpu','show_memory','compact','animations']){
          if(Object.hasOwn(raw,k))this._c[k]=raw[k];
        }
      }
      this._watchMkVisibility();
      // rack gateways with a prefix: the entities of their ports are followed too
      this._watch = this._c.prefix ? { ...this._c, _ports: this._keys(MODELS[modelKey(this._c.model)]).map((n) => this._port(n)) } : this._c;
      this._own = this._c; this._reg = null; this._tap = ''; this._find(this._hass);
      this._open = ''; // panel under the drawing: 'wifi' (Wi-Fi clients) or 'p' and the name of a port
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { this._find(h); const ch = this._c && window.applianceChanged(this, h, this._watch); this._hass = h; if (ch || this._c && MODELS[modelKey(this._c.model)].mikrotik) this._render(); else if (this._built && this._open) this._panel(); }
    // airMAX radio: one of its entities is enough, the others are those of the same device. That entity is no state of its own
    _find(h) {
      if(this._own&&MODELS[modelKey(this._own.model)].omada){
        if(!h||this._reg===h.entities)return;
        this._reg=h.entities;const raw=this._dvIn||this._own, own={...this._own}, m=MODELS[modelKey(own.model)], devices=Array.isArray(raw.device)?raw.device:raw.device?[raw.device]:[], entries=Object.values(h.entities||{}), anchor=entries.find(e=>e.entity_id===raw.entity&&e.platform==='tplink_omada'&&e.translation_key==='device_status'), device=anchor?.device_id||(devices.length===1?devices[0]:null);
        // Explicit mappings (including explicit false/null) win; generic picker suggestions must not override native semantics.
        for(const [k,key] of [['entity','device_status'],['entity_cpu','cpu_usage'],['entity_memory','mem_usage'],['entity_firmware','firmware']]){
          if(k!=='entity'&&m.kind==='controller'&&k!=='entity_firmware'){delete own[k];continue;}
          if(Object.hasOwn(raw,k)){own[k]=raw[k];continue;}
          delete own[k];if(device){const found=entries.filter(e=>e.device_id===device&&e.platform==='tplink_omada'&&(key==='firmware'?/^update\./.test(e.entity_id||'')&&h.states?.[e.entity_id]?.attributes?.device_class==='firmware':e.translation_key===key)&&!e.hidden&&!e.hidden_by&&!e.disabled_by);if(found.length===1)own[k]=found[0].entity_id;}
        }
        if(m.kind==='gateway'&&Object.hasOwn(raw,'entity_wan'))own.entity_wan=raw.entity_wan;else delete own.entity_wan;
        this._c=this._watch=own;this._built=false;return;
      }
      if (!this._own || !h || this._reg === h.entities || !MODELS[modelKey(this._own.model)].air) return;
      const own = this._own, raw = this._dvIn || own, devices = Array.isArray(own.device) ? own.device : own.device ? [own.device] : [];
      // The generic picker may not know airOS-specific sensor keys; use the selected device only as a discovery anchor.
      const selected = devices.flatMap((d) => Object.values(h.entities || {}).filter((e) => e && e.device_id === d && e.platform === 'airos' && !e.hidden && !e.hidden_by && !e.disabled_by)).map((e) => e.entity_id)[0];
      const first = [own.entity, ...Object.keys(own).filter((k) => /^entity_/.test(k)).map((k) => own[k]), selected].find((i) => AIR.find(h, i)), got = first && AIR.find(h, first);
      this._reg = h.entities; if (!got) return;
      const c = { ...got, ...Object.fromEntries(Object.entries(own).filter(([k, v]) => !/^entity/.test(k) || (v != null && v !== ''))) };
      if (devices.length) {
        // Device selection alone must not enable a restart button; preserve raw opt-out values (the generic resolver removes them).
        if (!raw.entity_reboot) delete c.entity_reboot;
        Object.entries(raw).forEach(([k, v]) => { if (/^entity/.test(k) && (v === false || v === null)) delete c[k]; });
      }
      if (AIR.find(h, own.entity)) { this._tap = own.entity; delete c.entity; }
      this._c = this._watch = c; this._built = false;
    }
    _watchMkVisibility() {
      this._mkObserver?.disconnect();
      if(!this.isConnected||!MODELS[modelKey(this._c?.model)]?.mikrotik||typeof IntersectionObserver==='undefined')return;
      this._mkObserver??=new IntersectionObserver(entries=>this.toggleAttribute('mk-offscreen',!entries.at(-1).isIntersecting));
      this._mkObserver.observe(this);
    }
    connectedCallback() {
      this._watchMkVisibility();
      this._clockTick = setInterval(() => this._clock(), 15000); this._clock(); }
    disconnectedCallback() { this._mkObserver?.disconnect();clearInterval(this._clockTick); }
    // heure de l'afficheur à points (modèles qui en ont un) : HH:MM, fuseau de Home Assistant
    _clock() {
      const g = this._root && this._root.querySelector('.dclock'); if (!g) return;
      let t;
      try { t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: (this._hass && this._hass.config && this._hass.config.time_zone) || undefined }).format(new Date()); }
      catch (e) { const d = new Date(); t = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
      if (g.dataset.t === t) return;
      g.dataset.t = t;
      const cx = Number(g.dataset.cx), cy = Number(g.dataset.cy), p = Number(g.dataset.p), r = Number(g.dataset.r) || undefined;
      // afficheur sur deux lignes (Freebox Révolution) : heures en haut, minutes en bas
      g.innerHTML = g.dataset.rows === '2' ? clockDots(t.slice(0, 2), cx, cy - p * 2.6, p, r) + clockDots(t.slice(3), cx, cy + p * 2.6, p, r) : clockDots(t, cx, cy, p, r);
    }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { const l = this._lang(); return T[l][k] ?? T.en[k] ?? UF.t(l, k) ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; if(MODELS[modelKey(this._c?.model)].fritz)return fritzNumber(s); const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }
    _unit(id) { return (this._st(id)?.attributes || {}).unit_of_measurement || ''; }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const m = pick(this._c);
      const drawing = !m.img || /^(svg|drawing|dessin)$/i.test(String(this._c.illustration || ''));
      this._model = m; this._drawing = drawing;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="ibtitle"></div><div class="badge" id="ibbadge"></div></div>
        ${m.rack ? this._front(m) : SVG(this._c.name || m.label, m, drawing, this._c)}
${m.uf ? '        <div class="udr hide" id="ibports"></div><div class="udp hide" id="ibpanel"></div>\n' : ''}        <div class="ctrls" id="ibctrls"></div>
        <div class="tiles">
          <div class="tile hide" data-k="download"><div class="l"><ha-icon icon="mdi:download"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="upload"><div class="l"><ha-icon icon="mdi:upload"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="devices"><div class="l"><ha-icon icon="mdi:devices"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="wifi"><div class="l"><ha-icon icon="mdi:wifi"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="ping"><div class="l"><ha-icon icon="mdi:timer-sand"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="wan_ip"><div class="l"><ha-icon icon="mdi:ip-network"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="uptime"><div class="l"><ha-icon icon="mdi:clock-outline"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="cpu"><div class="l"><ha-icon icon="mdi:cpu-64-bit"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="memory"><div class="l"><ha-icon icon="mdi:memory"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="cpu_temp"><div class="l"><ha-icon icon="mdi:thermometer"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          ${Object.entries({ link_speed: 'speedometer', disk_used: 'harddisk', capacity: 'filmstrip', firmware: 'package-up', signal: 'signal' }).map(([k, i]) => this._c['entity_' + k] ? `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="mdi:${i}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>` : '').join('')}<div class="tile hide" data-k="data_received"><div class="l"><ha-icon icon="mdi:download-network"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="data_sent"><div class="l"><ha-icon icon="mdi:upload-network"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>${m.air ? Object.entries(AIR.TILES).map(([k, i]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="mdi:${i}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('') : ''}
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      if(m.mikrotik){this._root=root;this._built=true;return;}
      const svg = root.querySelector('svg'); let port = '', more = '';
      if (m.rack) svg.addEventListener('click', (e) => { const x = e.target.closest('[data-more]'), g = !x && UF.near(svg, '.port', e, 14); more = x ? x.dataset.more : ''; port = g ? g.dataset.k : ''; }, true);
      window.applianceBindIllus(this, svg, () => {
        if (more) this._more(more);
        else if (port && this._plist().some((o) => o.k === port)) this._show('p' + port);
        else if (this._ap() && (this._mac().length || UF.seesClients(this._hass))) this._show('wifi');
        else this._more(this._tap || this._c.entity || this._c.entity_download);
      });
      root.getElementById('ibports')?.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) this._show('p' + b.dataset.p); });
      root.getElementById('ibpanel')?.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.more) this._more(b.dataset.more);
        else if (b.dataset.step) {
          const l = this._plist(), at = l.findIndex((o) => 'p' + o.k === this._open), n = l.length, step = Number(b.dataset.step);
          this._show('p' + l[(at + step + n) % n].k, true); root.querySelector(`#ibpanel [data-step="${step}"]`)?.focus({ preventScroll: true });
        } else this._show('');
      });
      const tgt = { download: 'entity_download', upload: 'entity_upload', devices: 'entity_devices', wifi: 'entity_wifi', ping: 'entity_ping', wan_ip: 'entity_wan_ip', uptime: 'entity_uptime', cpu: 'entity_cpu', memory: 'entity_memory', cpu_temp: 'entity_cpu_temp', link_speed: 'entity_link_speed', disk_used: 'entity_disk_used', capacity: 'entity_capacity', firmware: 'entity_firmware', signal: 'entity_signal', data_received: 'entity_data_received', data_sent: 'entity_data_sent' };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[tgt[el.dataset.k] || 'entity_' + el.dataset.k])));
      root.getElementById('ibctrls').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); this._cmd(b.dataset.k); } });
      this._root = root; this._built = true;
    }

    _state(id = this._c.entity) {
      const c = this._c, s = this._st(id);
      if(MODELS[modelKey(c.model)].fritz)return fritzLink(s);
      if (id) {
        if (!s) return 'unavailable';
        const raw = String(s.state).trim();
        if (/^(unavailable|unknown)$/i.test(raw)) return 'unavailable';
        if (OFF_RE.test(raw)) return 'offline';
        return 'online'; // on, connected, home… ou n'importe quel texte (type de connexion « FTTH », IP…)
      }
      // sans entité d'état : en ligne dès qu'un débit est lisible
      const d = this._st(c.entity_download) || this._st(c.entity_upload);
      return d && !/^(unavailable|unknown)$/i.test(String(d.state)) ? 'online' : 'unavailable';
    }

    // UniFi: which of the states of UF. The restart button and the firmware are those of the main entity
    _uf(id = this._c.entity) {
      const c = this._c, own = id === c.entity;
      return id ? UF.key(this._st(id), own && this._st(c.entity_reboot), own && this._st(c.entity_firmware)) : this._state('') === 'online' ? 'connected' : 'unavailable';
    }

    // airMAX radio without a connectivity entity: online as long as one of its sensors has a value
    _airkey() {
      const c = this._c, l = Object.keys(AIR.KEYS).map((k) => this._st(c['entity_' + k])).filter(Boolean).map((s) => String(s.state).toLowerCase());
      return c.entity ? this._uf() : UF.key({ state: l.some((s) => !/^(unavailable|unknown)$/.test(s)) ? 'on' : l.includes('unknown') ? 'unknown' : 'unavailable' }, null, this._st(c.entity_firmware));
    }

    // its link, roles, distance, frequency, signal and services. Returns 'no_link' for a radio that is online without a link
    _air(on) {
      const c = this._c, r = this._root, card = this._card, v = (k) => { const s = this._st(c['entity_' + k]), x = s ? String(s.state).trim().toLowerCase() : null; return x && /^(unavailable|unknown)$/.test(x) ? '' : x; }, set = (n, x) => card.classList.toggle(n, !!x);
      const link = v('link'), cap = ['capacity_down', 'capacity_up'].map((k) => this._num(c['entity_' + k])), down = on && (link ? OFF_RE.test(link) : cap.some((n) => n === 0) && cap.every((n) => !(n > 0)));
      set('nolink', down); set('apx', v('radio_role') === 'access_point'); set('stx', v('radio_role') === 'station'); set('ptmp', v('radio_mode') === 'point_to_multipoint');
      const role = v('network_role'); set('r0', role == null); set('rbr', role === 'bridge'); set('rro', role === 'router'); set('rna', role != null && role !== 'bridge' && role !== 'router');
      const n = this._num(c.entity_signal), lvl = isNaN(n) ? -1 : n < 0 ? [-85, -75, -68, -60].filter((x) => n > x).length : Math.min(4, Math.ceil(n / 25)); set('nobars', isNaN(n)); [0, 1, 2, 3, 4].forEach((i) => set('g' + i, i === lvl));
      const d = this._num(c.entity_distance), f = this._num(c.entity_frequency), fu = this._unit(c.entity_frequency), G = /^mhz$/i.test(fu) && f >= 1000;
      r.getElementById('ibdist').textContent = isNaN(d) || !on || down ? '' : `${this._fmt(d, d < 100 ? 1 : 0)} ${this._unit(c.entity_distance)}`;
      r.getElementById('ibfreq').textContent = isNaN(f) || !on ? '' : `${this._fmt(G ? f / 1000 : f, 2)} ${G ? 'GHz' : fu}`;
      r.querySelectorAll('.tg').forEach((g) => { const k = g.dataset.k, x = v(k); ['on', 'off', 'na'].forEach((s) => g.classList.toggle(s, s === (!x ? 'na' : ON_RE.test(x) ? 'on' : 'off'))); g.querySelector('title').textContent = `${this._l(k)}: ${!x ? '--' : this._t(ON_RE.test(x) ? 'on' : 'off')}`; });
      return down ? 'no_link' : '';
    }

    _cmd(k) {
      const c = this._c, hass = this._hass; if (!hass) return; const native=MODELS[modelKey(c.model)];if(native.fritz||native.omada||native.asus)return;
      if(native.mikrotik)return;
      if(native.netgear)return;
      if(native.deco)return;
      // Wi-Fi (ou une bande) : couper demande confirmation (désactivable avec confirm_actions: false), rallumer se fait d'un appui
      const wid = k === 'wifi' ? c.entity_wifi : BANDS.some((b) => b[0] === k) ? c['entity_' + k] : '';
      if (wid) {
        const run = () => this._hass && this._hass.callService('homeassistant', 'toggle', { entity_id: wid });
        const st = hass.states[wid], on = !!st && String(st.state).toLowerCase() === 'on';
        if (!on || c.confirm_actions === false || !window.applianceConfirm) run();
        else window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run);
      } else if (k === 'led' && c.entity_led) hass.callService('homeassistant', 'toggle', { entity_id: c.entity_led });
      else if (k === 'reboot' && c.entity_reboot) {
        if (!window.confirm || window.confirm(this._t('reboot_confirm'))) hass.callService(c.entity_reboot.split('.')[0], c.entity_reboot.startsWith('button.') ? 'press' : 'turn_on', { entity_id: c.entity_reboot });
      }
    }

    // point-to-point link: each end shows its own state, the link has the more serious of the two. Above it: the signal, else the download rate
    // off the network: the case goes dark, its lights and screen out (dim: by a filter; m.dark: by its own veil). The other faults leave it lit
    _off(el, key, m) {
      for (const [k, on] of [['dead', key === 'disconnected'], ['lit', key !== 'disconnected' && UF.base(key) === 'offline'], ['dim', !m.dark], ['ink', !!m.ink]]) el.classList.toggle(k, on);
    }

    _link() {
      const c = this._c, r = this._root, near = this._uf(), far = c.entity_far_end ? this._uf(c.entity_far_end) : near, a = c.entity ? near : far;
      const key = UF.worst([a, far]);
      for (const [id, k] of [['ibnear', a], ['ibfar', far]]) { const g = r.getElementById(id); g.classList.toggle('endon', k === 'connected'); UF.show(g, k); this._off(g, k, this._model); }
      const id = [c.entity_signal, c.entity_download].find((i) => !isNaN(this._num(i)));
      r.getElementById('iblinkv').textContent = UF.base(key) === 'online' && id ? `${this._fmt(this._num(id), 0)} ${this._unit(id)}` : '';
      return key;
    }

    // screens of the UniFi models: the number of connected devices, else the download rate (Mb/s, or Gb/s from 1000), else a tick. The tall ones show it all
    _lcd(dev, mb, mbUp) {
      const g = this._root.querySelector('#iblcd'); if (!g) return;
      const rate = (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}G` : `${v > 0 && v < 10 ? v.toFixed(1) : Math.round(v)}M`), all = g.querySelectorAll('[data-lcd]');
      if (all.length) {
        g.querySelector('.lcdi').setAttribute('d', isNaN(dev) ? LCD.ok : g.dataset.cl || LCD.devices);
        const v = { cl: isNaN(dev) ? '' : String(Math.round(dev)), dn: isNaN(mb) ? '' : rate(mb), up: isNaN(mbUp) ? '' : rate(mbUp) };
        if (g.dataset.cl) { // one unit for both rates: Gbps as soon as one of them has five figures
          const G = !!g.dataset.tall && Math.max(mb || 0, mbUp || 0) >= 9999.5, f = (n) => (isNaN(n) ? '' : G ? (n / 1000).toFixed(n < 100 && n > 0 ? 2 : 1) : n < 100 ? n.toFixed(1) : String(Math.round(n)));
          Object.assign(v, { dn: f(mb), up: f(mbUp), un: isNaN(mb) && isNaN(mbUp) ? '' : G ? 'Gbps' : 'Mbps' }); }
        all.forEach((t) => { t.textContent = v[t.dataset.lcd]; if (/dn|up/.test(t.dataset.lcd) && 'un' in v && g.querySelector('[data-lcd=un]')) t.setAttribute('font-size', t.textContent.length > 3 ? 9 : 11); // four figures leave room for the unit
          if (t.dataset.lcd !== 'cl') t.previousElementSibling.style.display = t.textContent ? '' : 'none'; });
        return;
      }
      const k = !isNaN(dev) ? 'devices' : mb > 0 ? 'down' : 'ok';
      const txt = k === 'devices' ? String(Math.round(dev)) : k === 'down' ? (mb >= 1000 ? `${(mb / 1000).toFixed(1)}G` : `${Math.round(mb)}M`) : '';
      const size = txt.length < 3 ? 17 : txt.length < 4 ? 12.5 : 9.5, t = g.querySelector('text');
      g.querySelector('path').setAttribute('d', (k === 'devices' && g.dataset.cl) || LCD[k]);
      if ('wide' in g.dataset) g.querySelector('path').style.transform = k === 'ok' ? 'translate(12px,-10px)' : ''; // wide screens: the tick alone stands in the middle
      t.textContent = txt; t.setAttribute('font-size', size); t.setAttribute('y', (Number(t.dataset.y || 195) + size * .36).toFixed(1));
    }

    // rack gateways: entities of a port, named by hand (`ports`) or from the `prefix`, as for the PoE switch card
    _port(n) {
      const c = this._c, own = Object((c.ports || {})[n]), p = String(c.prefix || '').trim().replace(/^(sensor|switch|binary_sensor)\./, '').replace(/_+$/, ''), eth = (MODELS[modelKey(c.model)].rack || {}).desk?.eth, e = (d, x) => (p ? `${d}.${p}_${eth ? 'interface_eth' : 'port_'}${n}_${x}` : '');
      // EdgeRouter: the custom EdgeOS integration has a device for each interface. Its switch is a binary sensor when Home Assistant signs in without administrator rights
      if (eth) return { link: own.link || e('binary_sensor', 'connected'), rx: own.rx || e('sensor', 'received_rate'), tx: own.tx || e('sensor', 'sent_rate'), port: own.port || e('switch', 'status'), port2: own.port ? '' : e('binary_sensor', 'status') };
      return { link: own.link || e('sensor', 'link_speed'), rx: own.rx || e('sensor', 'rx'), tx: own.tx || e('sensor', 'tx'), poe: own.poe || e('switch', 'poe'), power: own.power || e('sensor', 'poe_power'), port: own.port };
    }
    // ports of a UniFi model: those it draws and those named in `ports`; listed when there is something to show for them
    _keys(m) { return [...new Set([...((m.rack || {}).ports || []).map((o) => o.key), ...(m.uf ? Object.keys(Object(this._c.ports)) : [])])]; }
    // the name printed at a port whose number is not on the front (USG gateways)
    _tag(n) { const d = (this._model.rack || {}).desk, s = d && d.names && d.names[n - 1]; return s != null && String(s) !== String(n) ? ` (${s})` : ''; }
    // a port by its name: eth2 on the EdgeRouters, else its number and the lettering
    _pname(n) { return this._model.rack?.desk.eth ? `eth${n}` : `${this._t('p_port')} ${n}${this._tag(n)}`; }
    _plist() {
      const own = Object(this._c.ports);
      return this._keys(this._model).map((k) => ({ k, name: Object(own[k]).name, dev: Object(own[k]).device, ...this._port(k) })).filter((o) => o.dev || [o.link, o.rx, o.tx, o.poe, o.power, o.port, o.port2].some((i) => this._st(i)));
    }
    // link of a port: its speed, or only whether a cable is in (null: not known); shut: the port itself is switched off
    _link1(e) { const w = this._word(e.link), n = this._num(e.link), p = this._st(e.port) || this._st(e.port2); return { n, shut: !!p && p.state === 'off', on: /^(on|connected|up)$/.test(w) || n > 0 ? true : /^(off|disconnected|down)$/.test(w) || n === 0 ? false : null }; }
    // access points, and routers with Wi-Fi: not the bridges, which join a network themselves, nor the mobile routers, whose clients UniFi Network does not list
    _ap() { const m = this._model; return m.uf && !m.wired && !m.link && !m.cell && !/^unifi_(udb|ubb|airwire)/.test(modelKey(this._c.model)); }
    _mac() { const c = this._c; return UF.own(this._hass, ['', '_devices', '_uptime', '_firmware', '_led', '_reboot', '_cpu', '_memory', '_cpu_temp'].map((k) => c['entity' + k]).filter(Boolean)); }
    _show(what, keep) { this._open = this._open === what && !keep ? '' : what; this._panel(); }
    _panel() {
      const r = this._root, h = this._hass, row = r.getElementById('ibports'), box = r.getElementById('ibpanel'), loc = window.applianceLocale(this._c, h), t = (k) => this._t(k), then = () => this._panel();
      const list = this._model.uf ? this._plist() : [], put = (el, html) => { el.classList.toggle('hide', !html); if (el._html === html) return; el._html = html; const s = el.querySelector('.uds'), y = s ? s.scrollTop : 0; el.innerHTML = html; if (y) el.querySelector('.uds')?.scrollTo(0, y); };
      const up = (o) => (o.dev && UF.info(h, String(o.dev), t, loc, then).on === 'p_yes') || (this._link1(o).on && !this._link1(o).shut);
      put(row, list.some((o) => o.dev) ? list.map((o) => { const l = esc(`${this._pname(o.k)}${o.name ? ` · ${o.name}` : ''}`); return `<button type="button" class="${up(o) ? 'on' : ''}${this._open === 'p' + o.k ? ' sel' : ''}" data-p="${esc(o.k)}" title="${l}" aria-label="${l}" aria-expanded="${this._open === 'p' + o.k}">${esc(o.k)}</button>`; }).join('') : '');
      const btn = (a, k) => `<button type="button" class="udb" ${a} title="${esc(t(k))}" aria-label="${esc(t(k))}">${UF.sign(k)}</button>`, close = btn('data-close', 'p_close');
      const o = list.find((x) => 'p' + x.k === this._open);
      if (this._open === 'wifi') {
        const own = this._mac(), l = UF.clients(h, own, t, loc), all = UF.count(h, this._c.entity_devices, own), more = own.length && all > l.length ? all - l.length : 0;
        put(box, `<div class="udh"><span>${esc(t('p_clients'))}</span>${own.length ? `<i>${esc(more ? t('p_of').replace('{n}', l.length).replace('{all}', all) : l.length)}</i>` : ''}${close}</div><div class="uds">${l.length ? l.map((c) => `<button type="button" class="udc" data-more="${esc(c.id)}"><span>${esc(c.name)}<small>${esc(c.ip)}</small></span><em>${esc(c.radio)}</em></button>`).join('') : more ? '' : `<div class="ude">${esc(t(own.length ? 'p_none' : 'p_lost'))}</div>`}</div>${more ? `<div class="ude">${esc(t('p_more').replace('{n}', more))}</div>` : ''}`);
      } else if (o) {
        const ls = this._num(o.link), val = (id, l) => (this._st(id) ? `<div>${esc(l)}<b>${this._fmt(this._num(id), 1)} ${esc(this._unit(id))}</b></div>` : '');
        const read = val(o.rx, '↓ rx') + val(o.tx, '↑ tx') + val(o.power, 'PoE');
        put(box, `<div class="udh">${list.length > 1 ? btn('data-step="-1"', 'p_prev') : ''}<span>${esc(this._pname(o.k))}${o.name ? ` · ${esc(o.name)}` : ''}</span><i>${this._link1(o).shut ? esc(t('off')) : ls > 0 ? (ls >= 1000 ? `${this._fmt(ls / 1000, 1)} G` : `${this._fmt(ls)} M`) : isNaN(ls) && !o.dev && this._link1(o).on !== null ? esc(t(this._link1(o).on ? 'p_yes' : 'p_no')) : ''}</i>${list.length > 1 ? btn('data-step="1"', 'p_next') : ''}${close}</div>${o.dev ? UF.device(h, String(o.dev), t, loc, then, o.name) : ''}${read ? `<div class="udl">${read}</div>` : ''}`);
      } else { this._open = ''; put(box, ''); }
      if (this._model.rack) r.querySelectorAll('.port').forEach((g) => g.classList.toggle('sel', this._open === 'p' + g.dataset.k));
    }
    // rack gateways: the front, with the scene above it
    _front(m) {
      const [sky, top] = SKY(m, this._c, this._lanes(m)), c = this._c;
      return UFR.front(m.rack.desk, { id: 'ib', ports: m.rack.ports, name: (o) => esc(this._pname(o.n)), title: esc(c.name || m.label), sky, top })
        .replace(/class="bay" data-i="\d"/g, (x) => { const id = list(c.disks)[0] || c.entity_disk_problem || c.entity_disk_used || c.entity_capacity; return id ? `${x} data-more="${esc(id)}"` : x; });
    }
    // one line per internet connection that is set up: its number, port, entities and place
    _lanes(m) {
      const c = this._c, { desk, ports } = m.rack, own = list(c.wan_ports).map(Number), def = [...desk.wan, desk.third || 8];
      const n = c.entity_wan3 || c.entity_ping3 ? 3 : c.entity_wan2 || c.entity_ping2 ? 2 : c.entity_active_wan ? desk.wan.length : 1;
      return Array.from({ length: n }, (_, i) => {
        const e = i ? i + 1 : '', id = c['entity_wan' + e], ping = c['entity_ping' + e], p = ports.some((o) => o.n === own[i]) ? own[i] : def[i], at = p + !!desk.eth, [n0, , r, x, , w] = desk.ports.filter((g) => g[0] <= at).pop();
        return { w: i + 1, p, id, ping, solo: n < 2, more: id || ping || c.entity_active_wan, x: +(x + Math.floor((at - n0) / r) * w).toFixed(1) };
      });
    }
    _word(id) { const s = this._st(id); return s ? String(s.state).trim().toLowerCase() : 'unavailable'; }
    // up, bad (down), na, unk. A number counts as up when it is above zero, a latency from zero on. A latency alone does not say that the only line is down: that one follows the gateway
    _line(l, on) {
      const id = l.id || l.ping, v = this._word(id);
      if (!id || (!l.id && l.solo)) return on || l.w > 1 ? 'up' : 'bad';
      return v === 'unavailable' ? 'na' : v === 'unknown' || !v ? 'unk' : isFinite(v) ? (v > 0 || (!l.id && Number(v) === 0) ? 'up' : 'bad') : OFF_RE.test(v) ? 'bad' : 'up';
    }
    _rack(key) {
      const c = this._c, r = this._root, card = this._card, on = UF.base(key) !== 'offline' && UF.base(key) !== 'unavailable', mark = (el, k) => ['ok', 'warn', 'bad', 'na', 'unk', 'none', 'new'].forEach((x) => el.classList.toggle(x, x === k));
      card.classList.toggle('dead', key === 'disconnected'); card.classList.toggle('lit', key !== 'disconnected' && /^o/.test(UF.base(key)));
      // the internet lines: the one in use carries the traffic, the others stand by
      const lanes = this._lanes(this._model).map((l) => ({ ...l, st: this._line(l, on) })).map((l) => (!on && (l.st === 'up' || key === 'unavailable') ? { ...l, st: 'na' } : l)), a = this._word(c.entity_active_wan), num = Number((a.match(/\d+/) || [/^(wan|primary|main)$/.test(a) ? 1 : /backup|secondary|failover/.test(a) ? 2 : 0])[0] ?? 0);
      const use = lanes.find((l) => l.w === num && l.st !== 'bad') || lanes.find((l) => l.st === 'up'), all = /balanc/.test(a), over = on && !all && !!use && use.w > 1, nonet = on && lanes.every((l) => l.st === 'bad');
      lanes.forEach((l) => {
        const g = r.querySelector(`.wl[data-w="${l.w}"]`), act = l.st === 'up' && (all || l === use), t = g.querySelector('.wv'), ms = this._num(l.ping), none = l.st === 'up' && !l.id && l.ping && isNaN(ms) ? (this._word(l.ping) === 'unavailable' ? '–' : '?') : '';
        mark(g, l.st === 'up' ? 'ok' : l.st); g.classList.toggle('act', act && on); g.classList.toggle('over', act && over); g.classList.toggle('lat', !!none || (l.st === 'up' && !isNaN(ms)));
        if (t) { t.textContent = l.st === 'up' && !isNaN(ms) ? `${this._fmt(ms, 0)} ms` : none; t.setAttribute('class', 'wv' + (ms >= 150 ? ' bad' : ms >= 60 ? ' warn' : '') + (ms >= 99.5 ? ' lg' : '')); }
        g.querySelector('title').textContent = `WAN ${l.w} · ${this._t('p_port')} ${l.p}`;
      });
      card.classList.toggle('nonet', nonet); card.classList.toggle('over', over);
      // lights of the ports: link and its speed, traffic, PoE. An internet port whose link speed is not known follows its line
      r.querySelectorAll('.port').forEach((g) => {
        const k = g.dataset.k, e = this._port(k), ls = this._num(e.link), w = this._num(e.power), sw = this._st(e.poe), tr = (this._num(e.rx) || 0) + (this._num(e.tx) || 0), wan = lanes.find((l) => String(l.p) === k);
        const act = w > .05 || (isNaN(w) && !!sw && sw.state === 'on' && ls > 0), { shut, on: link } = this._link1(e), up = !shut && (link || act || (link === null && on && !!wan && wan.st === 'up')), set = (n, v) => g.classList.toggle(n, !!v);
        set('wan', wan); set('up', up); set('poe', sw && sw.state === 'on'); set('act', act && !(sw && sw.state === 'off')); set('traf', up && tr > 0); set('adm0', shut); set('slow', ls > 0 && ls < 1000); set('fast', ls > 1000);
      });
      // on its screen the number of devices, else the download rate, else the white disc
      const dv = this._num(c.entity_devices), dn = toMbps(this._num(c.entity_download), this._unit(c.entity_download)), up = r.getElementById('ibup');
      if (up) up.textContent = !isNaN(dv) ? Math.round(dv) : dn >= 1000 ? `${(dn / 1000).toFixed(dn < 9950 ? 1 : 0)}G` : dn > 0 ? `${Math.round(dn)}M` : '';
      if (up) up.style.fontSize = up.textContent.length > 2 ? (up.textContent.length > 3 ? '4.6px' : '5.8px') : '';
      r.querySelectorAll('.disc').forEach((d) => { d.style.display = up && up.textContent ? 'none' : ''; });
      // meters: the limits of the recorders on the camera card
      r.querySelectorAll('.mt').forEach((g) => {
        const k = g.dataset.k, id = c['entity_' + k], w = this._word(id), gone = w === 'unavailable' ? 'na' : w === 'unknown' || !w ? 'unk' : '';
        let v = k === 'uptime' ? window.applianceUptimeSeconds(this._st(id)) : this._num(id); if (k === 'cpu_temp' && /F/.test(this._unit(id))) v = (v - 32) / 1.8;
        const [lo, hi] = { cpu: [60, 85], memory: [75, 90], cpu_temp: [65, 80] }[k] || [];
        mark(g, gone || (isNaN(v) ? 'unk' : k === 'uptime' ? (v < 3600 ? 'new' : 'ok') : v >= hi ? 'bad' : v >= lo ? 'warn' : 'ok'));
        g.style.setProperty('--v', gone || isNaN(v) ? 0 : Math.max(k === 'uptime' ? 4 : 0, Math.min(100, k === 'uptime' ? v / 864 : v)).toFixed(1));
      });
      // drive bays: a disk goes to the bay in its name, else to the next free one
      const doors = [...r.querySelectorAll('.bay')], ids = Array(doors.length).fill(''), rest = [], health = (id) => { const w = this._word(id); return w === 'unavailable' ? 'na' : w === 'unknown' || !w ? 'unk' : isFinite(w) || /^(ok|good|healthy|normal|off|false)$/.test(w) ? 'ok' : 'bad'; };
      list(c.disks).forEach((id) => { const n = Number((/(\d+)\D*$/.exec(((this._st(id) || {}).attributes || {}).friendly_name || '') || /_(\d+)$/.exec(id) || [])[1]) - 1; if (ids[n] === '') ids[n] = id; else rest.push(id); });
      rest.forEach((id) => { const n = ids.indexOf(''); if (n >= 0) ids[n] = id; });
      const any = c.entity_disk_problem || c.entity_disk_used, st = ids.map((id) => (id ? health(id) : !list(c.disks).length && any ? (c.entity_disk_problem ? health(any) : { na: 'na', unk: 'unk' }[health(any)] || 'ok') : 'none')), read = [c.entity_disk_used && 'used', c.entity_capacity && 'cap'].filter(Boolean);
      doors.forEach((g, i) => {
        mark(g, st[i]);
        // a tap opens the disk of this bay, else the reading shown on it
        const own = ids[i] || (doors.length > 1 && c[read[i] === 'cap' ? 'entity_capacity' : 'entity_disk_used']); if (own) g.dataset.more = own;
        const box = g.querySelector('.rd'), x = Number(box.dataset.x) + 6, show = doors.length > 1 ? [read[i]] : read, one = show.length < 2;
        const html = show.filter(Boolean).map((k) => { const id = c[k === 'used' ? 'entity_disk_used' : 'entity_capacity'], h = health(id), gone = h === 'na' || h === 'unk', p = Math.max(0, Math.min(100, this._num(id) || 0)), t = gone ? (h === 'na' ? '–' : '?') : k === 'used' ? `${this._fmt(p, 0)} %` : window.applianceUptime(this._st(id), window.applianceLocale(c, this._hass)).split(' ').slice(0, 2).join(' ');
          return k === 'used' ? `<text x="${x}" y="20.6">${esc(t)}</text><rect class="rt" x="${x}" y="24.6" width="72" height="5.4" rx="2.7"/>${gone ? `<path class="rn" d="M${x} 27.3h72"/>` : `<rect class="rb" x="${x}" y="24.6" width="${(72 * p / 100).toFixed(1)}" height="5.4" rx="2.7"/>`}`
            : one ? `<g class="rf" transform="translate(${x + 9} 21.3)"><rect x="-8.5" y="-6.5" width="17" height="13" rx="1.6"/><path d="M-5 -6.5V6.5M5 -6.5V6.5M-8.5 -2.2H-5M-8.5 2.2H-5M5 -2.2H8.5M5 2.2H8.5"/></g><text x="${x + 23}" y="25.3">${esc(t)}</text>` : `<text x="${x + 72}" y="20.6" text-anchor="end">${esc(t)}</text>`; }).join('');
        if (box._html !== html) { box._html = html; box.innerHTML = html; }
      });
      const bad = st.includes('bad') || (c.entity_disk_problem && health(c.entity_disk_problem) === 'bad');
      card.classList.toggle('disk', on && !!bad);
      return !on ? '' : nonet ? 'no_internet' : bad ? 'disk_problem' : over ? 'backup_line' : '';
    }

    // mobile routers: signal (words of the two integrations, dBm or %), internet source, VPN, SIM card, PoE passthrough and locate light
    _cell() {
      const c = this._c, card = this._card, v = (k) => { const s = this._st(c['entity_' + k]); return s ? String(s.state).trim().toLowerCase() : null; }, set = (n, on) => card.classList.toggle(n, !!on);
      const bad = (x) => x == null || /^(unavailable|unknown|)$/.test(x), sig = v('signal'), n = this._num(c.entity_signal), words = { no_signal: 0, poor: 1, fair: 2, good: 3, strong: 4, excellent: 4 };
      const lvl = sig in words ? words[sig] : isNaN(n) ? -1 : n < 0 ? (n <= -120 ? 0 : n <= -110 ? 1 : n <= -100 ? 2 : n <= -90 ? 3 : 4) : Math.min(4, Math.ceil(n / 25));
      set('nobars', sig == null); set('bare', !['vpn', 'sim', 'sim_active', 'sim_lock', 'poe', 'locate', 'download', 'upload'].some((k) => c['entity_' + k])); [0, 1, 2, 3, 4].forEach((i) => set('g' + i, i === lvl));
      const src = v('wan_source'); set('w-wan', src === 'wan' || src === 'ethernet'); set('w-wifiwan', src === 'wifiwan' || src === 'wifi');
      const gen = this._st(c.entity_network_type); this._root.getElementById('ibgen').textContent = gen && !bad(v('network_type')) ? String(gen.state).slice(0, 9) : this._root.getElementById('ibgen').dataset.gen || '';
      const vpn = v('vpn'), vs = ['connected', 'disconnected', 'failed', 'connecting']; set('vpnon', vpn != null); [...vs, 'unknown'].forEach((k) => set('p-' + k, vpn != null && k === (vs.includes(vpn) ? vpn : vpn === 'on' ? 'connected' : vpn === 'off' ? 'disconnected' : 'unknown')));
      const act = v('sim_active'), sim = v('sim'), lock = v('sim_lock'), a = act === 'off' ? 'inactive' : act === 'on' ? 'active' : act;
      set('simon', sim != null || act != null || lock != null); set('simout', sim === 'off'); set('simlock', lock === 'on'); ['pending', 'inactive', 'failed'].forEach((k) => set('a-' + k, a === k));
      const poe = v('poe'); set('poeon', poe != null); this._root.querySelector('.poep').classList.toggle('on', poe === 'on'); set('locon', v('locate') === 'on');
    }

    _renderOmada(){
      const c=this._c,r=this._root,m=this._model,card=this._card,h=this._hass,s=this._st(c.entity),status=omadaStatus(s,h,c.entity,m.kind),device=h?.entities?.[c.entity]?.device_id,base=status==='connected'?'online':status==='unavailable'?'unavailable':['pending','managed_externally'].includes(status)?'pending':'offline';
      const wan=m.kind==='gateway'&&status==='connected'?omadaWan(this._st(c.entity_wan),h,c.entity_wan,device):'unknown';
      card.className=base+' omada-exact omada-'+status+(c.animations===false?' noanim':'')+(c.compact===true?' compact':'')+(m.kind==='gateway'&&c.entity_wan?' omada-wan-visible omada-wan-'+wan:'');
      const art=r.querySelector('.omada-art');art.dataset.reportedStatus=status;art.dataset.reportedWan=wan;
      r.getElementById('ibtitle').textContent=c.name||m.label;
      const badge=r.getElementById('ibbadge');const labels={connected:'p_yes',disconnected:'p_no',adopt_failed:'adoption_failed',managed_externally:'omada_managed_externally'};
      badge.textContent=status!=='unavailable'&&typeof h?.formatEntityState==='function'?h.formatEntityState(s):this._t(labels[status]||status);badge.style.display=c.show_status===false?'none':'';
      const ctr=r.getElementById('ibctrls');ctr.classList.add('hide');ctr.replaceChildren();
      r.querySelectorAll('.tile').forEach(t=>t.classList.add('hide'));
      const tile=(k,id,value,unit='')=>{if(!id)return;let el=r.querySelector('.tile[data-k="'+k+'"]');if(!el){el=document.createElement('div');el.className='tile';el.dataset.k=k;el.innerHTML='<div class="l"><span class="lbl"></span></div><div class="v"></div>';r.querySelector('.tiles').append(el);el.addEventListener('click',()=>this._more(id));}el.classList.remove('hide');el.querySelector('.lbl').textContent=this._l(k);const small=document.createElement('small');small.textContent=unit;el.querySelector('.v').replaceChildren(String(value),small);};
      if(m.kind!=='controller')for(const [k,key] of [['cpu','cpu_usage'],['memory','mem_usage']])if(c['show_'+k]!==false){const id=c['entity_'+k],v=status==='connected'?omadaPercent(this._st(id),h,id,key,device):NaN;tile(k,id,this._fmt(v,1),'%');}
      const fw=this._st(c.entity_firmware);if(c.entity_firmware&&/^update\./.test(fw?.entity_id||'')&&fw.attributes?.device_class==='firmware'&&omadaRegistry(h,c.entity_firmware,'firmware',device))tile('firmware',c.entity_firmware,status==='connected'&&['on','off'].includes(fw.state)&&typeof fw.attributes?.installed_version==='string'?fw.attributes.installed_version:'--');
      if(m.kind==='gateway'&&c.entity_wan){
        tile('omada_wan',c.entity_wan,wan==='unknown'?'--':this._t(wan==='on'?'on':'off'));
        const t=r.querySelector('.tile[data-k="omada_wan"]'),description=this._l('omada_wan');t.querySelector('.lbl').textContent='WAN';t.title=description+': '+t.querySelector('.v').textContent;t.setAttribute('aria-label',t.title);
      }
    }
    _renderMikrotik(){
      const c=this._c,r=this._root,h=this._hass;
      this._card.className='mikrotik'+(c.compact?' compact':'')+(c.animations===false?' noanim':'');
      r.getElementById('ibtitle').textContent=c.name||this._model.label;
      r.getElementById('ibbadge').hidden=true;
      r.getElementById('ibctrls').classList.add('hide');
      const a=h.entities?.[c.entity_cpu]?.device_id,b=h.entities?.[c.entity_memory]?.device_id;
      for(const [k,key] of [['cpu','cpu_load'],['memory','memory_usage']]){
        const id=c['entity_'+k],s=this._st(id),meta=h.entities?.[id],attrs=s?.attributes;
        const board=h.devices?.[meta?.device_id]?.model;
        const boardCode=v=>String(v).trim().replace(/^RB/i,'').toLowerCase();
        const matches=this._model.shape!=='hex-original'||!board||boardCode(board)===boardCode(this._model.code);
        const valid=matches&&!s?.restored&&!s?.assumed_state&&!attrs?.restored&&!attrs?.assumed_state&&
          c.entity_cpu!==c.entity_memory&&(!a||!b||a===b)&&typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)
          &&s?.entity_id===id&&(!meta?.platform||meta.platform==='mikrotik')&&(!meta?.translation_key||meta.translation_key===key)
          &&attrs?.unit_of_measurement==='%'&&!attrs.device_class&&(!attrs.state_class||attrs.state_class==='measurement')
          &&typeof s.state==='string'&&/^\d+(?:\.\d+)?$/.test(s.state)&&Number(s.state)<=100;
        const tile=r.querySelector('.tile[data-k="'+k+'"]');
        tile.classList.toggle('hide',!id||c['show_'+k]===false);
        tile.querySelector('.lbl').textContent=this._l(k);
        tile.querySelector('.v').textContent=valid?this._fmt(Number(s.state),2)+' %':'—';
        tile.style.setProperty('--load',valid?s.state+'%':'0%');
        tile.classList.toggle('measured',valid);
      }
    }
    _renderNetgear(){
      const c=this._c,r=this._root,h=this._hass;
      this._card.className='netgear'+(c.compact?' compact':'');
      r.getElementById('ibtitle').textContent=c.name||this._model.label;
      r.getElementById('ibbadge').textContent=this._t('today');
      r.getElementById('ibctrls').classList.add('hide');
      const rx=c.entity_data_received,tx=c.entity_data_sent;
      const a=h.entities?.[rx]?.device_id,b=h.entities?.[tx]?.device_id;
      for(const [key,direction] of [['data_received','download_today'],['data_sent','upload_today']]){
        const id=c['entity_'+key],s=this._st(id),meta=h.entities?.[id],unit=s?.attributes?.unit_of_measurement;
        const model=h.devices?.[meta?.device_id]?.model;
        const valid=rx!==tx&&(!a||!b||a===b)&&typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)&&s?.entity_id===id&&
          (!meta?.platform||meta.platform==='netgear')&&(!meta?.translation_key||meta.translation_key===direction)&&
          (!model||modelKey(model)===modelKey(c.model))&&s.attributes?.device_class==='data_size'&&
          /^(?:[kMGT]|[KMGT]i)?B$/.test(unit)&&/^\d+(?:\.\d+)?$/.test(s.state)&&Number.isFinite(Number(s.state));
        const tile=r.querySelector('.tile[data-k="'+key+'"]');
        tile.classList.toggle('hide',!id||c['show_'+key]===false);
        tile.querySelector('.lbl').textContent=this._l(key);
        tile.querySelector('.v').textContent=valid?this._fmt(Number(s.state),6)+' '+unit:'—';
      }
    }
    _renderDeco(){
      const c=this._c,r=this._root,h=this._hass,s=this._st(c.entity),reg=h?.entities?.[c.entity];
      const status=decoStatus(this._model,s,reg);
      this._card.className='deco '+status+(c.compact?' compact':'')+(c.animations===false?' noanim':'');
      r.getElementById('ibtitle').textContent=c.name||this._model.label;
      const badge=r.getElementById('ibbadge');
      badge.textContent='Mesh · '+this._t(status);
      badge.style.display=c.show_status===false?'none':'';
      r.getElementById('ibctrls').classList.add('hide');
      for(const k of ['devices','cpu','memory']){
        const id=c['entity_'+k],tile=r.querySelector('.tile[data-k="'+k+'"]');
        const count=k==='devices',node=count||s?.attributes?.master===true;
        const value=this._st(id),meta=h?.entities?.[id],unit=value?.attributes?.unit_of_measurement;
        const valid=status==='online'&&node&&typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)&&value?.entity_id===id&&
          (!meta?.platform||meta.platform==='tplink_deco')&&(!reg?.device_id||!meta?.device_id||meta.device_id===reg.device_id)&&
          (count?!unit:unit==='%')&&/^\d+(?:\.\d+)?$/.test(value.state);
        const n=valid?Number(value.state):NaN;
        tile.classList.toggle('hide',!id||c['show_'+k]===false);
        tile.querySelector('.lbl').textContent=this._l(k);
        tile.querySelector('.v').textContent=(count?Number.isSafeInteger(n):n<=100)?this._fmt(n,1)+(count?'':' %'):'—';
      }
    }
    _renderAsus() {
      const c=this._c,r=this._root,card=this._card,m=this._model,st=asusLink(this._st(c.entity));
      card.className=`asus ${c.compact===true?'compact':''} ${c.animations===false?'noanim':''}`;
      r.getElementById('ibtitle').textContent=c.name||m.label;
      const badge=r.getElementById('ibbadge');badge.textContent=this._t(st);badge.style.display=c.show_status===false||!c.entity?'none':'';
      r.getElementById('ibctrls').classList.add('hide');
      const read=k=>this._st(c['entity_'+k]);
      const reg=k=>this._hass?.entities?.[c['entity_'+k]];
      const typed=(k,key,cls,unit,min=0,max=Infinity)=>{
        const s=read(k),e=reg(k),n=asusNum(s),u=s?.attributes?.unit_of_measurement||'';
        if(e?.platform==='asuswrt'&&e.translation_key&&e.translation_key!==key)return null;
        if(cls&&s?.attributes?.device_class!==cls||unit&&!unit.includes(u)||!Number.isFinite(n)||n<min||n>max)return null;
        return {n,unit:u};
      };
      const dn=asusRate(read('download'),reg('download'),'download'),up=asusRate(read('upload'),reg('upload'),'upload');
      for(const [k,v] of [['rx',dn],['tx',up]]){
        const flow=r.querySelector('.asus-'+k),valid=v&&v.mb>0&&st!=='offline';
        flow.style.display=valid?'':'none';flow.classList.toggle('asus-active',!!valid);if(valid)flow.style.setProperty('--asus-rate',`${2.6-2.1*Math.min(1,Math.sqrt(v.mb/1000))}s`);
      }
      const uptime=read('uptime'),utreg=reg('uptime'),utc=uptime?.attributes?.device_class,okUptime=/^sensor\.[a-z0-9_]+$/.test(uptime?.entity_id||'')&&(!utreg?.translation_key||utreg.platform!=='asuswrt'||['last_boot','uptime'].includes(utreg.translation_key))&&((utc==='timestamp'&&Number.isFinite(Date.parse(uptime.state)))||(utc==='duration'&&Number.isFinite(asusNum(uptime))&&asusNum(uptime)>=0));
      const V={download:dn,upload:up,devices:typed('devices','devices_connected',null,['']),cpu:typed('cpu','cpu_usage',null,['%'],0,100),memory:typed('memory','memory_usage',null,['%'],0,100),cpu_temp:typed('cpu_temp','cpu_temperature','temperature',['°C','°F'],-100,200),data_received:typed('data_received','download','data_size',['GB','MB','TB','GiB','MiB'],0),data_sent:typed('data_sent','upload','data_size',['GB','MB','TB','GiB','MiB'],0),uptime:okUptime?{text:window.applianceUptime(uptime,window.applianceLocale(c,this._hass)),unit:''}:null};
      r.querySelectorAll('.tile[data-k]').forEach(el=>{
        const k=el.dataset.k,v=V[k],show=!!v&&c['show_'+k]!==false;el.classList.toggle('hide',!show);
        if(!show)return;el.querySelector('.lbl').textContent=this._l(k);const small=document.createElement('small');small.textContent=v.unit;el.querySelector('.v').replaceChildren(v.text??this._fmt(v.n,k==='devices'?0:2),small);
      });

    }

    _render() {
      if (!this._built || this._model !== pick(this._c) || this._drawing !== (!pick(this._c).img || /^(svg|drawing|dessin)$/i.test(String(this._c.illustration || '')))) this._build();
      const c = this._c, r = this._root, card = this._card, m = this._model;
      if(m.omada){this._renderOmada();return;}
      if(m.mikrotik){this._renderMikrotik();return;}
      if(m.netgear){this._renderNetgear();return;}
      if(m.deco){this._renderDeco();return;}
      if(m.asus){this._renderAsus();return;}
      const key = !m.uf ? '' : m.link ? this._link() : m.air ? this._airkey() : this._uf(), st = m.uf ? UF.base(key) : this._state();
      this._clock();
      const wifiS = this._st(c.entity_wifi), bandS = BANDS.map((b) => this._st(c['entity_' + b[0]])).filter(Boolean);
      const fw=m.fritz?fritzWifi(wifiS,bandS):null;
      const wifiOn = m.fritz?fw==='on':wifiS ? String(wifiS.state).toLowerCase() === 'on' : m.wired ? bandS.some((s) => String(s.state).toLowerCase() === 'on') : !bandS.length || bandS.some((s) => String(s.state).toLowerCase() === 'on');
      card.className = `${st}${m.fritz?' fritz-exact'+(fw==='on'?' fritz-wifi-on':fw==='off'?' fritz-wifi-off-state':''):''}${wifiOn ? ' wifion' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${m.uf ? ' uf' : ''}`;
      const ledS = m.uf && this._st(c.entity_led), [fwNew, fwText] = m.uf ? UF.firmware(this._st(c.entity_firmware)) : [];
      if (m.uf) { card.classList.toggle('nodev', this._num(c.entity_devices) === 0); UF.show(card, key, !m.link); UF.led(m.link ? r.getElementById('ibnear') : card, ledS); card.classList.toggle('fwnew', fwNew); if (!m.rack && !m.link) this._off(card, key, m); }

      // activité : débit cumulé / débit de référence (max_speed, 1000 Mb/s par défaut) → vitesse et visibilité des paquets
      const frx=m.fritz?fritzRate(this._st(c.entity_download),this._hass?.entities?.[c.entity_download],'rx'):null,ftx=m.fritz?fritzRate(this._st(c.entity_upload),this._hass?.entities?.[c.entity_upload],'tx'):null;
      const dn = m.fritz?frx?.raw??NaN:this._num(c.entity_download), up = m.fritz?ftx?.raw??NaN:this._num(c.entity_upload);
      const mbDn = m.fritz?frx?.mb??0:isNaN(dn) ? 0 : toMbps(dn, this._unit(c.entity_download)), mbUp = m.fritz?ftx?.mb??0:isNaN(up) ? 0 : toMbps(up, this._unit(c.entity_upload));
      if(m.fritz){card.classList.toggle('fritz-rx',st==='online'&&mbDn>0);card.classList.toggle('fritz-tx',st==='online'&&mbUp>0);const art=r.querySelector('.fritz-art');art.dataset.reportedLink=st;art.dataset.reportedWifi=fw||'unknown';}
      const ref = Number(c.max_speed) > 0 ? Number(c.max_speed) : (m.air && Math.max(...['entity_capacity_down', 'entity_capacity_up'].map((k) => toMbps(this._num(c[k]) || 0, this._unit(c[k]))))) || 1000; // a radio: what its link can carry
      const act = Math.max(0, Math.min(1, Math.sqrt((mbDn + mbUp) / ref)));
      card.style.setProperty('--act', act.toFixed(3));
      card.style.setProperty('--spd', (2.6 - act * 2.1).toFixed(2) + 's');
      const only = (cls, mb) => r.querySelectorAll(cls).forEach((el) => { el.style.animationDuration = (2.6 - Math.max(0, Math.min(1, Math.sqrt(mb / ref))) * 2.1).toFixed(2) + 's'; });
      only('.pk.dn', mbDn); only('.pk.up', mbUp);

      this._lcd(this._num(c.entity_devices), isNaN(dn) ? NaN : mbDn, isNaN(up) ? NaN : mbUp);
      if (m.uf) this._panel();
      if (m.cell) this._cell();
      if (m.umr || m.stick) { const p = r.getElementById('ibscr').cloneNode(true); p.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); r.querySelector('.mini').replaceChildren(...p.childNodes); }

      r.getElementById('ibtitle').textContent = c.name || m.label;
      const note = m.air ? this._air(st === 'online') : m.rack && this._rack(key); // what a gateway that is online still has to say: no internet, a disk problem, its backup line
      const badge = r.getElementById('ibbadge'); badge.textContent = this._t(key && !/^(connected|disconnected)$/.test(key) ? key : note || st); badge.style.display = c.show_status === false ? 'none' : '';

      // boutons : Wi-Fi (interrupteur) et redémarrage
      const ctr = r.getElementById('ibctrls');
      const btns = [
        ['wifi', wifiOn ? 'mdi:wifi' : 'mdi:wifi-off', 'wifi', wifiOn, !!wifiS],
        ...BANDS.map(([k, icon, txt]) => { const s = this._st(c['entity_' + k]), on = !!s && String(s.state).toLowerCase() === 'on'; return [k, on || !s || txt ? icon : icon, k, on, !!s, txt]; }),
        ['led', ledS && ledS.state === 'on' ? 'mdi:led-on' : 'mdi:led-off', 'led', !!ledS && ledS.state === 'on', !!ledS],
        ['reboot', 'mdi:restart', 'reboot', null, !!this._st(c.entity_reboot)],
      ].filter((b) => b[4] && c.show_controls !== false);
      ctr.classList.toggle('hide', !btns.length);
      const sig = btns.map((b) => b.join('|')).join(';') + st;
      if (ctr._sig !== sig) {
        ctr._sig = sig;
        ctr.innerHTML = btns.map(([k, icon, lbl, on, , txt]) => `<button class="${on ? 'on' : ''}${txt ? ' band' : ''}" data-k="${k}" title="${esc(this._l(lbl))}" aria-label="${esc(this._l(lbl))}"${st === 'unavailable' ? ' disabled' : ''}><ha-icon icon="${icon}"></ha-icon>${txt ? `<span>${txt}</span>` : ''}</button>`).join('');
      }

      const dv = m.fritz?fritzClients(this._st(c.entity_devices)):this._num(c.entity_devices), pg = this._num(c.entity_ping), cp = this._num(c.entity_cpu), mm = this._num(c.entity_memory);
      const ct = this._num(c.entity_cpu_temp), rx = this._num(c.entity_data_received), tx = this._num(c.entity_data_sent);
      const V = {
        download: [!!this._st(c.entity_download) && c.show_download !== false, this._fmt(dn, dn < 10 ? 1 : 0), this._unit(c.entity_download) || 'Mb/s'],
        upload: [!!this._st(c.entity_upload) && c.show_upload !== false, this._fmt(up, up < 10 ? 1 : 0), this._unit(c.entity_upload) || 'Mb/s'],
        devices: [!!this._st(c.entity_devices) && c.show_devices !== false, this._fmt(dv, 0), ''],
        wifi: [(m.fritz?!!fw||!!wifiS:!!wifiS) && c.show_wifi !== false, m.fritz&&!fw?'--':this._t(wifiOn ? 'on' : 'off'), ''],
        ping: [!!this._st(c.entity_ping) && c.show_ping !== false, this._fmt(pg, pg < 10 ? 1 : 0), this._unit(c.entity_ping) || 'ms'],
        wan_ip: [!!this._st(c.entity_wan_ip) && c.show_wan_ip !== false, /^(unavailable|unknown)$/i.test(String(this._st(c.entity_wan_ip)?.state)) ? '--' : String(this._st(c.entity_wan_ip)?.state ?? '--'), ''],
        uptime: [!!this._st(c.entity_uptime) && c.show_uptime !== false, window.applianceUptime(this._st(c.entity_uptime), window.applianceLocale(this._c, this._hass)), ''],
        cpu: [!!this._st(c.entity_cpu) && c.show_cpu !== false, this._fmt(cp, 0), this._unit(c.entity_cpu) || '%'],
        memory: [!!this._st(c.entity_memory) && c.show_memory !== false, this._fmt(mm, 0), this._unit(c.entity_memory) || '%'],
        cpu_temp: [!!this._st(c.entity_cpu_temp) && c.show_cpu_temp !== false, this._fmt(ct, ct < 10 ? 1 : 0), this._unit(c.entity_cpu_temp) || '°C'],
        link_speed: [!!this._st(c.entity_link_speed), this._fmt(this._num(c.entity_link_speed), 0), this._unit(c.entity_link_speed) || 'Mbit/s'],
        firmware: [!!(m.uf && this._st(c.entity_firmware)), fwText, ''],
        disk_used: [!!(m.rack && this._st(c.entity_disk_used)) && c.show_disk_used !== false, this._fmt(this._num(c.entity_disk_used), 0), this._unit(c.entity_disk_used) || '%'],
        capacity: [!!(m.rack && this._st(c.entity_capacity)) && c.show_capacity !== false, window.applianceUptime(this._st(c.entity_capacity), window.applianceLocale(c, this._hass)), ''],
        signal: [!!this._st(c.entity_signal) && c.show_signal !== false && !(m.cell && isNaN(this._num(c.entity_signal))), this._fmt(this._num(c.entity_signal), 0), this._unit(c.entity_signal)],
        data_received: [!!this._st(c.entity_data_received) && c.show_data_received !== false, this._fmt(rx, rx < 100 ? 1 : 0), this._unit(c.entity_data_received)],
        data_sent: [!!this._st(c.entity_data_sent) && c.show_data_sent !== false, this._fmt(tx, tx < 100 ? 1 : 0), this._unit(c.entity_data_sent)],
        ...(m.air ? Object.fromEntries(Object.keys(AIR.TILES).map((k) => { const s = this._st(c['entity_' + k]), n = this._num(c['entity_' + k]), t = k === 'ssid'; return [k, [!!s && c['show_' + k] !== false, t ? (/^(unavailable|unknown|)$/.test(s ? s.state : '') ? '--' : s.state) : this._fmt(n, n < 100 ? 1 : 0), t ? '' : this._unit(c['entity_' + k])]]; })) : {}),
      };
      Object.entries(V).forEach(([k, [show, val, unit]]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); if (!el) return; // tile of an option that is not set
        el.classList.toggle('hide', !show);
        el.querySelector('.lbl').textContent = m.air && AIR.CAP[k] && !(c.labels || {})[k] ? `${this._t('link_capacity')} ${AIR.CAP[k]}` : this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(String(val), small);
      });
      // extra_tiles : tuiles supplémentaires depuis n'importe quelle entité (température, ventilateurs, disque…)
      window.applianceExtraTiles(this, r.querySelector('.tiles'), c.extra_tiles, this._hass, c);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceInternetBoxCard);

  /* ---- éditeur visuel ---- */
  class ApplianceInternetBoxCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _own(k, p = 'f_') { const l = window.applianceLang(T, this._c, this._hass); return T[l][p + k] ?? T.en[p + k]; }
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
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      const { uf, cell, rack, air, side, fritz, views, omada, kind, asus, netgear, mikrotik, deco, shape } = MODELS[modelKey(this._c.model)] || {};
      const model = { name: 'model', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } };
      // airMAX radio: one entity is enough, the others are there to replace what the card finds
      if (omada) this._form.schema=[{name:'device',selector:{device:{multiple:false}}},{name:'name',selector:{text:{}}},model,...(views.length>1?[{name:'view',selector:{select:{mode:'dropdown',options:views.map(value=>({value,label:this._own('v_'+value,'')}))}}}]:[]),ent('entity','sensor'),...(kind==='controller'?[]:[ent('entity_cpu','sensor'),ent('entity_memory','sensor')]),ent('entity_firmware','update'),...(kind==='gateway'?[{...ent('entity_wan','binary_sensor'),label:this._own('omada_wan','')}]:[]),{name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},{name:'transparent',selector:{boolean:{}}},window.applianceLanguageField(T),{type:'grid',name:'',schema:[bool('show_status'),bool('compact',false),bool('animations')]}];
      else if(mikrotik)this._form.schema=[
        {name:'name',selector:{text:{}}},model,ent('entity_cpu','sensor'),ent('entity_memory','sensor'),
        {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        bool('transparent',false),window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('compact',false),bool('animations'),bool('show_cpu'),bool('show_memory')]}];
      else if(netgear)this._form.schema=[
        {name:'name',selector:{text:{}}},model,
        ...['data_received','data_sent'].map(k=>({...ent('entity_'+k,'sensor'),label:this._own(k,'')+' · '+this._own('today','')})),
        {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        bool('transparent',false),window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('compact',false),bool('show_data_received'),bool('show_data_sent')]}];
      else if(deco)this._form.schema=[
        {name:'name',selector:{text:{}}},model,
        ...(shape==='disc'?[{name:'view',selector:{select:{mode:'dropdown',options:['front','top'].map(value=>({value,label:this._own('v_'+value,'')}))}}}]:[]),
        ent('entity','device_tracker'),...['devices','cpu','memory'].map(k=>ent('entity_'+k,'sensor')),
        {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        bool('transparent',false),window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('compact',false),bool('show_devices'),bool('show_cpu'),bool('show_memory'),bool('animations')]}
      ];
      else if (asus) this._form.schema = [
        {name:'name',selector:{text:{}}},model,ent('entity','binary_sensor'),...['download','upload','devices','uptime','cpu','memory','cpu_temp','data_received','data_sent'].map(k=>ent('entity_'+k,'sensor')),
        {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},{name:'transparent',selector:{boolean:{}}},...window.applianceTileFields(this._hass),window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('compact',false),bool('show_download'),bool('show_upload'),bool('show_devices'),bool('show_uptime'),bool('show_cpu'),bool('show_memory'),bool('show_cpu_temp'),bool('show_data_received'),bool('show_data_sent'),bool('animations')]}
      ];
      else if(fritz)this._form.schema=[
        {name:'device',selector:{device:{multiple:true}}},{name:'name',selector:{text:{}}},model,
        ...(views.length>1?[{name:'view',selector:{select:{mode:'dropdown',options:views.map(value=>({value,label:this._own('v_'+value,'')||value}))}}}]:[]),
        {name:'entity',selector:{entity:{domain:'binary_sensor',device_class:'connectivity'}}},
        ...['entity_download','entity_upload'].map(name=>({name,selector:{entity:{domain:'sensor',device_class:'data_rate'}}})),
        ent('entity_devices','sensor'),ent('entity_wifi','switch'),...BANDS.map(([k])=>ent('entity_'+k,'switch')),
        ...['entity_ping','entity_wan_ip','entity_uptime','entity_cpu','entity_memory','entity_cpu_temp','entity_data_received','entity_data_sent'].map(k=>ent(k,'sensor')),
        {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {name:'transparent',selector:{boolean:{}}},...window.applianceTileFields(this._hass),{name:'extra_tiles',selector:{object:{}}},window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('compact',false),bool('show_download'),bool('show_upload'),bool('show_devices'),bool('show_wifi'),bool('animations')]},
      ];
      else if (air) this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } }, model, ...(side ? [{ name: 'view', selector: { select: { mode: 'dropdown', options: ['front', 'side'].map((value) => ({ value, label: this._own('v_' + value, '') })) } } }] : []), ent('entity'),
        { type: 'expandable', name: '', title: this._own('more', ''), flatten: true, schema: [ent('entity_link'), ent('entity_signal', 'sensor'), ...Object.keys(AIR.KEYS).map((k) => ent('entity_' + k, AIR.TAGS[k] ? 'binary_sensor' : 'sensor')), ent('entity_firmware', 'update'), ent('entity_reboot', 'button'), { name: 'max_speed', selector: { number: { min: 10, max: 10000, step: 10, mode: 'box', unit_of_measurement: 'Mb/s' } } }] },
        { name: 'labels', selector: { object: {} } }, { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } }, { name: 'transparent', selector: { boolean: {} } }, ...window.applianceTileFields(this._hass), { name: 'extra_tiles', selector: { object: {} } }, ...(window.applianceControlFields || []), ...window.applianceActionFields, window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_controls'), bool('animations')] },
      ];
      else this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        model,
        { name: 'illustration', selector: { select: { mode: 'dropdown', options: [{ value: 'photo', label: 'Photo' }, { value: 'svg', label: 'SVG' }] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity'), ent('entity_download', 'sensor'), ent('entity_upload', 'sensor'), ent('entity_devices', 'sensor'), ent('entity_wifi', 'switch'), ent('entity_reboot'),
        ent('entity_ping', 'sensor'), ent('entity_wan_ip', 'sensor'), ent('entity_uptime', 'sensor'), ent('entity_cpu', 'sensor'), ent('entity_memory', 'sensor'), ent('entity_cpu_temp', 'sensor'), ent('entity_signal', 'sensor'), ent('entity_far_end'), ent('entity_link_speed', 'sensor'), ent('entity_firmware', 'update'), ent('entity_led', 'light'), ...(uf ? [{ name: 'prefix', selector: { text: {} } }, { name: 'ports', selector: { object: {} } }] : []),
        ...(rack ? [ent('entity_wan'), ent('entity_wan2'), ent('entity_wan3'), ent('entity_active_wan'), ent('entity_ping2', 'sensor'), ent('entity_ping3', 'sensor'), { name: 'wan_ports', selector: { object: {} } }] : []), ...(rack && rack.desk.bays ? [ent('entity_disk_used', 'sensor'), { name: 'disks', selector: { entity: { domain: 'binary_sensor', multiple: true } } }, ent('entity_disk_problem', 'binary_sensor'), ent('entity_capacity', 'sensor')] : []), ...(cell ? ['wan_source', 'network_type', 'vpn', 'sim', 'sim_lock', 'sim_active', 'poe', 'locate'].map((k) => ent('entity_' + k)) : []), ent('entity_data_received', 'sensor'), ent('entity_data_sent', 'sensor'),
        ent('entity_wifi_24', 'switch'), ent('entity_wifi_5', 'switch'), ent('entity_wifi_6', 'switch'), ent('entity_wifi_guest', 'switch'), ent('entity_wifi_iot', 'switch'),
        { name: 'max_speed', default: 1000, selector: { number: { min: 10, max: 10000, step: 10, mode: 'box', unit_of_measurement: 'Mb/s' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_controls'), bool('show_download'), bool('show_upload'), bool('show_devices'), bool('show_wifi'), bool('show_ping'), bool('show_wan_ip'), bool('show_uptime'), bool('show_cpu'), bool('show_memory'), bool('show_cpu_temp'), bool('show_signal'), bool('show_data_received'), bool('show_data_sent'), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => rack && this._own(s.name) || air && /^(entity|view)/.test(s.name) && this._own(s.name === 'entity' ? 'air_entity' : s.name.replace(/^entity_/, ''), '') || window.applianceEditorLabel(s.name === 'model' ? 'internet_box_model' : s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceInternetBoxCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Box internet en photo ou en dessin SVG (Freebox Pop, SFR Box) : ondes Wi-Fi, paquets à la vitesse du débit, LED de la box, appareils connectés, Wi-Fi et redémarrage.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
