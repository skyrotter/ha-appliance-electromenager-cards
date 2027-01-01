/* Carte « Coordinateur Zigbee » — custom:appliance-zigbee-coordinator-card
 * Coordinateur Zigbee en photo détourée (SMLIGHT SLZB-06) avec ses LED animées : LED Zigbee2MQTT (verte quand le bridge
 * est connecté, rouge clignotante si un redémarrage est requis) et les deux LED du port Ethernet (lien / activité).
 * Boutons : autoriser l'appairage (switch, confirmation), redémarrer le cœur / Zigbee (button, confirmation).
 * Tuiles : températures (cœur, puce Zigbee), RAM, disponibilité Zigbee, version du bridge.
 */
(() => {
  const sonoffStyle = `
    ha-card.compact:has(svg.sonoff){display:flex;flex-direction:column;padding:6px;box-sizing:border-box}
    ha-card.compact svg.sonoff{flex:1 1 125px;min-height:0;max-height:140px;width:100%;margin:3px auto}
    ha-card.compact:has(svg.sonoff) .head{flex:none;gap:3px}
    ha-card.compact:has(svg.sonoff) .title{font-size:12px;line-height:15px}
    ha-card.compact:has(svg.sonoff) .badge{font-size:10px;padding:1px 5px}
    ha-card.compact:has(svg.sonoff) .tiles{grid-template-columns:repeat(auto-fit,minmax(86px,1fr));margin-top:2px;gap:3px}
    ha-card.compact:has(svg.sonoff) .tile{padding:2px}
    ha-card.compact:has(svg.sonoff) .line{margin-top:1px}

    .sonoff .signal{opacity:0;transition:opacity .32s ease}
    .motion .sonoff .signal,.online .sonoff .signal{opacity:1}
    .sonoff .magnet{transition:transform .32s ease}
    .open .sonoff .magnet,.left_open .sonoff .magnet{transform:translateX(31px)}
    .unknown .sonoff .magnet,.unavailable .sonoff .magnet{visibility:hidden}
    .unknown .sonoff *,.unavailable .sonoff *,.noanim .sonoff *{transition:none}
    @media(prefers-reduced-motion:reduce){.sonoff *{transition:none!important}}
  `;
  const sonoffArt = (label, body) => `<svg class="sonoff" data-view="front" viewBox="0 0 240 200" role="img" aria-label="SONOFF ${label}">
    <defs>
      <linearGradient id="shell"><stop stop-color="#c6c7cb"/><stop offset=".04" stop-color="#e9e9ed"/><stop offset=".22" stop-color="#fcfcfe"/><stop offset=".62" stop-color="#f1f0f4"/><stop offset=".95" stop-color="#d6d6db"/><stop offset="1" stop-color="#babcc2"/></linearGradient>
      <linearGradient id="lip" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset=".15" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-opacity="0"/><stop offset="1" stop-color="#424054" stop-opacity=".22"/></linearGradient>
      <radialGradient id="shade"><stop stop-color="#182231" stop-opacity=".31"/><stop offset="1" stop-color="#182231" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="120" cy="178" rx="82" ry="9" fill="url(#shade)"/>${body}</svg>`;
  function dongleFace(m) {
    if(m.radio){
      const twin=['M','MP10'].includes(m.radio), nano=m.radio==='LMG21', left=m.radio==='PP10';
      const [x,y,w,h]=twin?[36,139,168,31]:nano?[98,137,44,26]:[85,141,70,23];
      const finish=nano?'#28282b':m.radio.endsWith('10')?'#415952':'#50546b';
      const aerial=a=>`<g transform="translate(${a} 0)">
        <rect x="-6" y="${nano?18:11}" width="12" height="145" rx="6" fill="url(#rubber)"/>
        <rect x="-7" y="113" width="14" height="42" rx="5" fill="url(#rubber)" stroke="#1b1b1c"/>
        <rect x="-4" y="119" width="1" height="19" fill="#555"/>
        <circle cy="150" r="7" fill="#222" stroke="#454548"/><circle cy="150" r="3" fill="#17171a"/></g>`;
      return sonoffArt('Dongle-'+m.radio,`<g data-case="${m.radio}">
        <defs><linearGradient id="rubber"><stop stop-color="#101014"/><stop offset=".32" stop-color="#444347"/><stop offset=".7" stop-color="#222226"/><stop offset="1" stop-color="#111"/></linearGradient></defs>
        <g transform="${left?'translate(240 0) scale(-1 1)':''}">
          ${twin?`<rect x="15" y="142" width="210" height="16" rx="7" fill="url(#rubber)"/>${aerial(15)}`:
          `<g transform="translate(${x-36} ${y+h/2-12})"><g transform="translate(14 5) scale(.62)"><rect width="38" height="24" rx="1" fill="url(#shell)" stroke="#929598"/><rect width="38" height="24" fill="url(#lip)"/><path fill="#434449" d="M9 4h8v5H9zM9 15h8v5H9z"/></g></g>`}
          <rect x="${x+w-3}" y="142" width="26" height="16" rx="5" fill="url(#rubber)"/>${aerial(twin?225:x+w+20)}
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${nano?9:4}" fill="${finish}" stroke="#15191f"/>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#lip)"/>
          <path d="M${x+4} ${y+2}v${h-4}m${w-8} 0v-${h-4}" stroke="#131419" opacity=".65"/>
        </g></g>`);
    }
    const w = m.usb === 'P' ? 130 : 100;
    return sonoffArt(m.label,`
      <defs>
        <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#131419"/><stop offset=".12" stop-color="#55565b"/><stop offset=".38" stop-color="#222328"/><stop offset=".7" stop-color="#38383e"/><stop offset=".95" stop-color="#121316"/></linearGradient>
      </defs>
      <g transform="translate(${(190-w)/2} 73)">
        <path d="M${w} 16h23v12h-23" fill="#c39a55"/>
        <path d="M${w+8} 22h19V-41" fill="none" stroke="#16171b" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M${w+24} 18V-41" stroke="#494b50" stroke-width="2" stroke-linecap="round"/>
        <rect width="${w}" height="44" rx="3" fill="url(#metal)" stroke="#15161a"/>
        ${[3,7,11,33,37,41].map(y=>`<path d="M2 ${y}h${w-4}" stroke="#050607" stroke-width="2"/><path d="M2 ${y+1}h${w-4}" stroke="#686970"/>`).join('')}
        <text x="7" y="25" font-family="sans-serif" font-size="9" fill="#cecfd4">Sonoff</text>
        <rect x="-21" y="12" width="21" height="20" fill="url(#shell)" stroke="#8b8b8b"/>
        <path d="M-15 15h5v4h-5zm0 10h5v4h-5z" fill="#45464a"/>
      </g>
      <g transform="translate(83 131)">
        <rect width="74" height="42" rx="3" fill="url(#metal)" stroke="#17181d"/>
        ${[5,11,17,23,29,35,41,47,53,59,65].map(x=>`<path d="M${x} 1v6" stroke="#090910" stroke-width="3"/>`).join('')}
        <rect x="17" y="14" width="40" height="16" fill="#26262a" stroke="#c5c6cc" stroke-width="2"/>
        <rect x="18" y="15" width="38" height="7" fill="#e5e5e7"/>
        ${[24,32,40,48].map(x=>`<path d="M${x} 21h3" stroke="#d2b470" stroke-width="2"/>`).join('')}
      </g>
      <rect class="signal" x="87" y="187" width="66" height="3" rx="1.5" fill="#199575"/>`);
  }
  const TAG = 'appliance-zigbee-coordinator-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"unknown":"Unknown","name":"Zigbee coordinator","online":"Online","offline":"Offline","unavailable":"Unavailable","join":"Allow pairing","restart_core":"Restart core","restart_zigbee":"Restart Zigbee","join_confirm":"Allow new Zigbee devices to join the network?","restart_confirm":"Restart the coordinator? Zigbee devices will be briefly unavailable.","temp_core":"Core temp.","temp_zigbee":"Zigbee chip temp.","ram":"RAM","uptime":"Zigbee uptime","version":"Bridge version","devices":"Devices","f_model":"Coordinator model","f_entity_connection":"Zigbee2MQTT bridge connection (binary_sensor)","f_entity_restart_required":"Bridge restart required (binary_sensor, optional)","f_entity_ethernet":"Ethernet link (binary_sensor)","f_entity_permit_join":"Permit join (switch)","f_entity_restart_core":"Restart core (button)","f_entity_restart_zigbee":"Restart Zigbee (button)","f_entity_temp_core":"Core chip temperature (sensor)","f_entity_temp_zigbee":"Zigbee chip temperature (sensor)","f_entity_ram":"RAM usage (sensor, %)","f_entity_uptime":"Zigbee uptime (sensor, seconds or timestamp)","f_entity_version":"Zigbee2MQTT bridge version (sensor)","f_entity_devices":"Paired devices count (sensor, optional)"},"cs":{"unknown":"Neznámé","name":"Koordinátor Zigbee","online":"Online","offline":"Offline","unavailable":"Nedostupné","join":"Povolit párování","restart_core":"Restartovat jádro","restart_zigbee":"Restartovat Zigbee","join_confirm":"Povolit připojení nových zařízení Zigbee k síti?","restart_confirm":"Restartovat koordinátor? Zařízení Zigbee budou krátce nedostupná.","temp_core":"Teplota jádra","temp_zigbee":"Teplota čipu Zigbee","ram":"RAM","uptime":"Doba provozu Zigbee","version":"Verze bridge","devices":"Zařízení","f_model":"Model koordinátoru","f_entity_connection":"Připojení bridge Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Nutný restart bridge (binary_sensor, volitelné)","f_entity_ethernet":"Spojení Ethernet (binary_sensor)","f_entity_permit_join":"Povolit připojení (switch)","f_entity_restart_core":"Restart jádra (button)","f_entity_restart_zigbee":"Restart Zigbee (button)","f_entity_temp_core":"Teplota čipu jádra (sensor)","f_entity_temp_zigbee":"Teplota čipu Zigbee (sensor)","f_entity_ram":"Využití RAM (sensor, %)","f_entity_uptime":"Doba provozu Zigbee (sensor, sekundy nebo časové razítko)","f_entity_version":"Verze bridge Zigbee2MQTT (sensor)","f_entity_devices":"Počet spárovaných zařízení (sensor, volitelné)"},"da":{"unknown":"Ukendt","name":"Zigbee-koordinator","online":"Online","offline":"Offline","unavailable":"Utilgængelig","join":"Tillad parring","restart_core":"Genstart core","restart_zigbee":"Genstart Zigbee","join_confirm":"Tillade at nye Zigbee-enheder tilslutter sig netværket?","restart_confirm":"Genstarte koordinatoren? Zigbee-enheder bliver kortvarigt utilgængelige.","temp_core":"Core-temp.","temp_zigbee":"Zigbee-chip-temp.","ram":"RAM","uptime":"Zigbee-oppetid","version":"Bridge-version","devices":"Enheder","f_model":"Koordinatormodel","f_entity_connection":"Forbindelse til Zigbee2MQTT-bridge (binary_sensor)","f_entity_restart_required":"Genstart af bridge påkrævet (binary_sensor, valgfri)","f_entity_ethernet":"Ethernet-forbindelse (binary_sensor)","f_entity_permit_join":"Tillad tilslutning (switch)","f_entity_restart_core":"Genstart core (button)","f_entity_restart_zigbee":"Genstart Zigbee (button)","f_entity_temp_core":"Core-chippens temperatur (sensor)","f_entity_temp_zigbee":"Zigbee-chippens temperatur (sensor)","f_entity_ram":"RAM-forbrug (sensor, %)","f_entity_uptime":"Zigbee-oppetid (sensor, sekunder eller tidsstempel)","f_entity_version":"Version af Zigbee2MQTT-bridge (sensor)","f_entity_devices":"Antal parrede enheder (sensor, valgfri)"},"de":{"unknown":"Unbekannt","name":"Zigbee-Koordinator","online":"Online","offline":"Offline","unavailable":"Nicht verfügbar","join":"Anlernen erlauben","restart_core":"Core neu starten","restart_zigbee":"Zigbee neu starten","join_confirm":"Neuen Zigbee-Geräten den Beitritt zum Netzwerk erlauben?","restart_confirm":"Koordinator neu starten? Die Zigbee-Geräte sind kurzzeitig nicht verfügbar.","temp_core":"Core-Temp.","temp_zigbee":"Zigbee-Chip-Temp.","ram":"RAM","uptime":"Zigbee-Betriebszeit","version":"Bridge-Version","devices":"Geräte","f_model":"Koordinatormodell","f_entity_connection":"Verbindung der Zigbee2MQTT-Bridge (binary_sensor)","f_entity_restart_required":"Bridge-Neustart erforderlich (binary_sensor, optional)","f_entity_ethernet":"Ethernet-Verbindung (binary_sensor)","f_entity_permit_join":"Beitritt erlauben (switch)","f_entity_restart_core":"Core neu starten (button)","f_entity_restart_zigbee":"Zigbee neu starten (button)","f_entity_temp_core":"Temperatur des Core-Chips (sensor)","f_entity_temp_zigbee":"Temperatur des Zigbee-Chips (sensor)","f_entity_ram":"RAM-Nutzung (sensor, %)","f_entity_uptime":"Zigbee-Betriebszeit (sensor, Sekunden oder Zeitstempel)","f_entity_version":"Version der Zigbee2MQTT-Bridge (sensor)","f_entity_devices":"Anzahl angelernter Geräte (sensor, optional)"},"es":{"unknown":"Desconocido","name":"Coordinador Zigbee","online":"En línea","offline":"Desconectado","unavailable":"No disponible","join":"Permitir emparejar","restart_core":"Reiniciar núcleo","restart_zigbee":"Reiniciar Zigbee","join_confirm":"¿Permitir que nuevos dispositivos Zigbee se unan a la red?","restart_confirm":"¿Reiniciar el coordinador? Los dispositivos Zigbee quedarán brevemente no disponibles.","temp_core":"Temp. núcleo","temp_zigbee":"Temp. chip Zigbee","ram":"RAM","uptime":"Actividad Zigbee","version":"Versión del bridge","devices":"Dispositivos","f_model":"Modelo del coordinador","f_entity_connection":"Conexión del bridge Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Reinicio del bridge requerido (binary_sensor, opcional)","f_entity_ethernet":"Enlace Ethernet (binary_sensor)","f_entity_permit_join":"Permitir emparejar (switch)","f_entity_restart_core":"Reiniciar núcleo (button)","f_entity_restart_zigbee":"Reiniciar Zigbee (button)","f_entity_temp_core":"Temperatura del chip del núcleo (sensor)","f_entity_temp_zigbee":"Temperatura del chip Zigbee (sensor)","f_entity_ram":"Uso de RAM (sensor, %)","f_entity_uptime":"Actividad de Zigbee (sensor, segundos o fecha)","f_entity_version":"Versión del bridge Zigbee2MQTT (sensor)","f_entity_devices":"Nº de dispositivos emparejados (sensor, opcional)"},"fr":{"unknown":"Inconnu","name":"Coordinateur Zigbee","online":"En ligne","offline":"Hors ligne","unavailable":"Indisponible","join":"Autoriser l’appairage","restart_core":"Redémarrer le cœur","restart_zigbee":"Redémarrer Zigbee","join_confirm":"Autoriser de nouveaux appareils Zigbee à rejoindre le réseau ?","restart_confirm":"Redémarrer le coordinateur ? Les appareils Zigbee seront brièvement indisponibles.","temp_core":"Temp. cœur","temp_zigbee":"Temp. puce Zigbee","ram":"RAM","uptime":"Disponibilité Zigbee","version":"Version du bridge","devices":"Appareils","f_model":"Modèle du coordinateur","f_entity_connection":"Connexion du bridge Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Redémarrage du bridge requis (binary_sensor, optionnel)","f_entity_ethernet":"Liaison Ethernet (binary_sensor)","f_entity_permit_join":"Autoriser l’appairage (switch)","f_entity_restart_core":"Redémarrer le cœur (button)","f_entity_restart_zigbee":"Redémarrer Zigbee (button)","f_entity_temp_core":"Température de la puce cœur (sensor)","f_entity_temp_zigbee":"Température de la puce Zigbee (sensor)","f_entity_ram":"Utilisation RAM (sensor, %)","f_entity_uptime":"Disponibilité Zigbee (sensor, secondes ou horodatage)","f_entity_version":"Version du bridge Zigbee2MQTT (sensor)","f_entity_devices":"Nombre d’appareils appairés (sensor, optionnel)"},"hu":{"unknown":"Ismeretlen","name":"Zigbee koordinátor","online":"Online","offline":"Offline","unavailable":"Nem elérhető","join":"Párosítás engedélyezése","restart_core":"Mag újraindítása","restart_zigbee":"Zigbee újraindítása","join_confirm":"Engedélyezed új Zigbee-eszközök csatlakozását a hálózathoz?","restart_confirm":"Újraindítod a koordinátort? A Zigbee-eszközök rövid időre elérhetetlenné válnak.","temp_core":"Mag hőm.","temp_zigbee":"Zigbee-chip hőm.","ram":"RAM","uptime":"Zigbee üzemidő","version":"Bridge verziója","devices":"Eszközök","f_model":"Koordinátor típusa","f_entity_connection":"Zigbee2MQTT bridge kapcsolat (binary_sensor)","f_entity_restart_required":"Bridge-újraindítás szükséges (binary_sensor, nem kötelező)","f_entity_ethernet":"Ethernet-kapcsolat (binary_sensor)","f_entity_permit_join":"Csatlakozás engedélyezése (switch)","f_entity_restart_core":"Mag újraindítása (button)","f_entity_restart_zigbee":"Zigbee újraindítása (button)","f_entity_temp_core":"Magchip hőmérséklete (sensor)","f_entity_temp_zigbee":"Zigbee-chip hőmérséklete (sensor)","f_entity_ram":"RAM-használat (sensor, %)","f_entity_uptime":"Zigbee üzemidő (sensor, másodperc vagy időbélyeg)","f_entity_version":"Zigbee2MQTT bridge verziója (sensor)","f_entity_devices":"Párosított eszközök száma (sensor, nem kötelező)"},"it":{"unknown":"Sconosciuto","name":"Coordinatore Zigbee","online":"Online","offline":"Offline","unavailable":"Non disponibile","join":"Consenti associazione","restart_core":"Riavvia il core","restart_zigbee":"Riavvia Zigbee","join_confirm":"Consentire ai nuovi dispositivi Zigbee di unirsi alla rete?","restart_confirm":"Riavviare il coordinatore? I dispositivi Zigbee saranno brevemente non disponibili.","temp_core":"Temp. core","temp_zigbee":"Temp. chip Zigbee","ram":"RAM","uptime":"Attività Zigbee","version":"Versione bridge","devices":"Dispositivi","f_model":"Modello di coordinatore","f_entity_connection":"Connessione del bridge Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Riavvio del bridge necessario (binary_sensor, opzionale)","f_entity_ethernet":"Collegamento Ethernet (binary_sensor)","f_entity_permit_join":"Consenti associazione (switch)","f_entity_restart_core":"Riavvia il core (button)","f_entity_restart_zigbee":"Riavvia Zigbee (button)","f_entity_temp_core":"Temperatura del chip core (sensor)","f_entity_temp_zigbee":"Temperatura del chip Zigbee (sensor)","f_entity_ram":"Uso della RAM (sensor, %)","f_entity_uptime":"Tempo di attività Zigbee (sensor, secondi o timestamp)","f_entity_version":"Versione del bridge Zigbee2MQTT (sensor)","f_entity_devices":"Numero di dispositivi associati (sensor, opzionale)"},"nb":{"unknown":"Ukjent","name":"Zigbee-koordinator","online":"Online","offline":"Offline","unavailable":"Utilgjengelig","join":"Tillat paring","restart_core":"Start kjernen på nytt","restart_zigbee":"Start Zigbee på nytt","join_confirm":"Tillate at nye Zigbee-enheter kobler seg til nettverket?","restart_confirm":"Starte koordinatoren på nytt? Zigbee-enhetene blir kort utilgjengelige.","temp_core":"Kjernetemp.","temp_zigbee":"Temp. Zigbee-brikke","ram":"RAM","uptime":"Zigbee-oppetid","version":"Bridge-versjon","devices":"Enheter","f_model":"Koordinatormodell","f_entity_connection":"Tilkobling til Zigbee2MQTT-bridge (binary_sensor)","f_entity_restart_required":"Omstart av bridge kreves (binary_sensor, valgfri)","f_entity_ethernet":"Ethernet-lenke (binary_sensor)","f_entity_permit_join":"Tillat tilkobling (switch)","f_entity_restart_core":"Start kjernen på nytt (button)","f_entity_restart_zigbee":"Start Zigbee på nytt (button)","f_entity_temp_core":"Temperatur på kjernebrikken (sensor)","f_entity_temp_zigbee":"Temperatur på Zigbee-brikken (sensor)","f_entity_ram":"RAM-bruk (sensor, %)","f_entity_uptime":"Zigbee-oppetid (sensor, sekunder eller tidsstempel)","f_entity_version":"Versjon av Zigbee2MQTT-bridge (sensor)","f_entity_devices":"Antall parede enheter (sensor, valgfri)"},"nl":{"unknown":"Onbekend","name":"Zigbee-coördinator","online":"Online","offline":"Offline","unavailable":"Niet beschikbaar","join":"Koppelen toestaan","restart_core":"Core herstarten","restart_zigbee":"Zigbee herstarten","join_confirm":"Nieuwe Zigbee-apparaten toestaan het netwerk te joinen?","restart_confirm":"De coördinator herstarten? Zigbee-apparaten zijn kort niet beschikbaar.","temp_core":"Core-temp.","temp_zigbee":"Temp. Zigbee-chip","ram":"RAM","uptime":"Zigbee-uptime","version":"Bridgeversie","devices":"Apparaten","f_model":"Coördinatormodel","f_entity_connection":"Verbinding Zigbee2MQTT-bridge (binary_sensor)","f_entity_restart_required":"Herstart bridge nodig (binary_sensor, optioneel)","f_entity_ethernet":"Ethernetverbinding (binary_sensor)","f_entity_permit_join":"Koppelen toestaan (switch)","f_entity_restart_core":"Core herstarten (button)","f_entity_restart_zigbee":"Zigbee herstarten (button)","f_entity_temp_core":"Temperatuur core-chip (sensor)","f_entity_temp_zigbee":"Temperatuur Zigbee-chip (sensor)","f_entity_ram":"RAM-gebruik (sensor, %)","f_entity_uptime":"Zigbee-uptime (sensor, seconden of timestamp)","f_entity_version":"Versie Zigbee2MQTT-bridge (sensor)","f_entity_devices":"Aantal gekoppelde apparaten (sensor, optioneel)"},"pl":{"unknown":"Nieznany","name":"Koordynator Zigbee","online":"Online","offline":"Offline","unavailable":"Niedostępny","join":"Zezwól na parowanie","restart_core":"Restart rdzenia","restart_zigbee":"Restart Zigbee","join_confirm":"Zezwolić nowym urządzeniom Zigbee na dołączenie do sieci?","restart_confirm":"Zrestartować koordynator? Urządzenia Zigbee będą chwilowo niedostępne.","temp_core":"Temp. rdzenia","temp_zigbee":"Temp. układu Zigbee","ram":"RAM","uptime":"Czas pracy Zigbee","version":"Wersja mostka","devices":"Urządzenia","f_model":"Model koordynatora","f_entity_connection":"Połączenie mostka Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Wymagany restart mostka (binary_sensor, opcjonalnie)","f_entity_ethernet":"Łącze Ethernet (binary_sensor)","f_entity_permit_join":"Zezwolenie na dołączanie (switch)","f_entity_restart_core":"Restart rdzenia (button)","f_entity_restart_zigbee":"Restart Zigbee (button)","f_entity_temp_core":"Temperatura układu rdzenia (sensor)","f_entity_temp_zigbee":"Temperatura układu Zigbee (sensor)","f_entity_ram":"Użycie RAM (sensor, %)","f_entity_uptime":"Czas pracy Zigbee (sensor, sekundy lub znacznik czasu)","f_entity_version":"Wersja mostka Zigbee2MQTT (sensor)","f_entity_devices":"Liczba sparowanych urządzeń (sensor, opcjonalnie)"},"pt-BR":{"unknown":"Desconhecido","name":"Coordenador Zigbee","online":"Conectado","offline":"Desconectado","unavailable":"Indisponível","join":"Permitir emparelhamento","restart_core":"Reiniciar núcleo","restart_zigbee":"Reiniciar Zigbee","join_confirm":"Permitir que novos dispositivos Zigbee entrem na rede?","restart_confirm":"Reiniciar o coordenador? Os dispositivos Zigbee ficarão brevemente indisponíveis.","temp_core":"Temp. do núcleo","temp_zigbee":"Temp. do chip Zigbee","ram":"RAM","uptime":"Tempo de atividade Zigbee","version":"Versão da ponte","devices":"Dispositivos","f_model":"Modelo do coordenador","f_entity_connection":"Conexão da ponte Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Reinício da ponte necessário (binary_sensor, opcional)","f_entity_ethernet":"Conexão Ethernet (binary_sensor)","f_entity_permit_join":"Permitir emparelhamento (switch)","f_entity_restart_core":"Reiniciar núcleo (button)","f_entity_restart_zigbee":"Reiniciar Zigbee (button)","f_entity_temp_core":"Temperatura do chip principal (sensor)","f_entity_temp_zigbee":"Temperatura do chip Zigbee (sensor)","f_entity_ram":"Uso de RAM (sensor, %)","f_entity_uptime":"Tempo de atividade Zigbee (sensor, segundos ou timestamp)","f_entity_version":"Versão da ponte Zigbee2MQTT (sensor)","f_entity_devices":"Número de dispositivos emparelhados (sensor, opcional)"},"pt-PT":{"unknown":"Desconhecido","name":"Coordenador Zigbee","online":"Ligado","offline":"Desligado","unavailable":"Indisponível","join":"Permitir emparelhamento","restart_core":"Reiniciar núcleo","restart_zigbee":"Reiniciar Zigbee","join_confirm":"Permitir que novos dispositivos Zigbee se juntem à rede?","restart_confirm":"Reiniciar o coordenador? Os dispositivos Zigbee ficarão brevemente indisponíveis.","temp_core":"Temp. do núcleo","temp_zigbee":"Temp. do chip Zigbee","ram":"RAM","uptime":"Tempo de atividade Zigbee","version":"Versão da ponte","devices":"Dispositivos","f_model":"Modelo do coordenador","f_entity_connection":"Ligação da ponte Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Reinício da ponte necessário (binary_sensor, opcional)","f_entity_ethernet":"Ligação Ethernet (binary_sensor)","f_entity_permit_join":"Permitir emparelhamento (switch)","f_entity_restart_core":"Reiniciar núcleo (button)","f_entity_restart_zigbee":"Reiniciar Zigbee (button)","f_entity_temp_core":"Temperatura do chip principal (sensor)","f_entity_temp_zigbee":"Temperatura do chip Zigbee (sensor)","f_entity_ram":"Utilização de RAM (sensor, %)","f_entity_uptime":"Tempo de atividade Zigbee (sensor, segundos ou carimbo de data/hora)","f_entity_version":"Versão da ponte Zigbee2MQTT (sensor)","f_entity_devices":"Número de dispositivos emparelhados (sensor, opcional)"},"ro":{"unknown":"Necunoscut","name":"Coordonator Zigbee","online":"Conectat","offline":"Deconectat","unavailable":"Indisponibil","join":"Permite asocierea","restart_core":"Repornește core","restart_zigbee":"Repornește Zigbee","join_confirm":"Permiți dispozitivelor Zigbee noi să se alăture rețelei?","restart_confirm":"Repornești coordonatorul? Dispozitivele Zigbee vor fi indisponibile pentru scurt timp.","temp_core":"Temp. core","temp_zigbee":"Temp. cip Zigbee","ram":"RAM","uptime":"Funcționare Zigbee","version":"Versiune bridge","devices":"Dispozitive","f_model":"Model de coordonator","f_entity_connection":"Conexiunea bridge-ului Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Repornire bridge necesară (binary_sensor, opțional)","f_entity_ethernet":"Legătură Ethernet (binary_sensor)","f_entity_permit_join":"Permite asocierea (switch)","f_entity_restart_core":"Repornește core (button)","f_entity_restart_zigbee":"Repornește Zigbee (button)","f_entity_temp_core":"Temperatura cipului core (sensor)","f_entity_temp_zigbee":"Temperatura cipului Zigbee (sensor)","f_entity_ram":"Utilizare RAM (sensor, %)","f_entity_uptime":"Timp de funcționare Zigbee (sensor, secunde sau timestamp)","f_entity_version":"Versiunea bridge-ului Zigbee2MQTT (sensor)","f_entity_devices":"Număr de dispozitive asociate (sensor, opțional)"},"ru":{"unknown":"Неизвестно","name":"Координатор Zigbee","online":"В сети","offline":"Не в сети","unavailable":"Недоступно","join":"Разрешить сопряжение","restart_core":"Перезапустить ядро","restart_zigbee":"Перезапустить Zigbee","join_confirm":"Разрешить новым устройствам Zigbee подключаться к сети?","restart_confirm":"Перезапустить координатор? Устройства Zigbee будут временно недоступны.","temp_core":"Темп. ядра","temp_zigbee":"Темп. чипа Zigbee","ram":"ОЗУ","uptime":"Время работы Zigbee","version":"Версия моста","devices":"Устройства","f_model":"Модель координатора","f_entity_connection":"Соединение моста Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Требуется перезапуск моста (binary_sensor, необязательно)","f_entity_ethernet":"Соединение Ethernet (binary_sensor)","f_entity_permit_join":"Разрешить сопряжение (switch)","f_entity_restart_core":"Перезапуск ядра (button)","f_entity_restart_zigbee":"Перезапуск Zigbee (button)","f_entity_temp_core":"Температура основного чипа (sensor)","f_entity_temp_zigbee":"Температура чипа Zigbee (sensor)","f_entity_ram":"Использование ОЗУ (sensor, %)","f_entity_uptime":"Время работы Zigbee (sensor, секунды или метка времени)","f_entity_version":"Версия моста Zigbee2MQTT (sensor)","f_entity_devices":"Количество устройств (sensor, необязательно)"},"sr":{"unknown":"Непознато","name":"Zigbee координатор","online":"На мрежи","offline":"Ван мреже","unavailable":"Недоступно","join":"Дозволи упаривање","restart_core":"Поново покрени језгро","restart_zigbee":"Поново покрени Zigbee","join_confirm":"Дозволити новим Zigbee уређајима да се придруже мрежи?","restart_confirm":"Поново покренути координатор? Zigbee уређаји ће накратко бити недоступни.","temp_core":"Темп. језгра","temp_zigbee":"Темп. Zigbee чипа","ram":"RAM","uptime":"Време непрекидног рада Zigbee-а","version":"Верзија моста","devices":"Уређаји","f_model":"Модел координатора","f_entity_connection":"Веза моста Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Потребно поновно покретање моста (binary_sensor, опционо)","f_entity_ethernet":"Ethernet веза (binary_sensor)","f_entity_permit_join":"Дозвола придруживања (прекидач)","f_entity_restart_core":"Поновно покретање језгра (дугме)","f_entity_restart_zigbee":"Поновно покретање Zigbee-а (дугме)","f_entity_temp_core":"Температура главног чипа (сензор)","f_entity_temp_zigbee":"Температура Zigbee чипа (сензор)","f_entity_ram":"Заузеће RAM-а (сензор, %)","f_entity_uptime":"Време непрекидног рада Zigbee-а (сензор, секунде или временска ознака)","f_entity_version":"Верзија моста Zigbee2MQTT (сензор)","f_entity_devices":"Број упарених уређаја (сензор, опционо)"},"sr-Latn":{"unknown":"Nepoznato","name":"Zigbee koordinator","online":"Na mreži","offline":"Van mreže","unavailable":"Nedostupno","join":"Dozvoli uparivanje","restart_core":"Ponovo pokreni jezgro","restart_zigbee":"Ponovo pokreni Zigbee","join_confirm":"Dozvoliti novim Zigbee uređajima da se pridruže mreži?","restart_confirm":"Ponovo pokrenuti koordinator? Zigbee uređaji će nakratko biti nedostupni.","temp_core":"Temp. jezgra","temp_zigbee":"Temp. Zigbee čipa","ram":"RAM","uptime":"Vreme neprekidnog rada Zigbee-a","version":"Verzija mosta","devices":"Uređaji","f_model":"Model koordinatora","f_entity_connection":"Veza mosta Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Potrebno ponovno pokretanje mosta (binary_sensor, opciono)","f_entity_ethernet":"Ethernet veza (binary_sensor)","f_entity_permit_join":"Dozvola pridruživanja (prekidač)","f_entity_restart_core":"Ponovno pokretanje jezgra (dugme)","f_entity_restart_zigbee":"Ponovno pokretanje Zigbee-a (dugme)","f_entity_temp_core":"Temperatura glavnog čipa (senzor)","f_entity_temp_zigbee":"Temperatura Zigbee čipa (senzor)","f_entity_ram":"Zauzeće RAM-a (senzor, %)","f_entity_uptime":"Vreme neprekidnog rada Zigbee-a (senzor, sekunde ili vremenska oznaka)","f_entity_version":"Verzija mosta Zigbee2MQTT (senzor)","f_entity_devices":"Broj uparenih uređaja (senzor, opciono)"},"sv":{"unknown":"Okänd","name":"Zigbee-koordinator","online":"Online","offline":"Offline","unavailable":"Otillgänglig","join":"Tillåt parkoppling","restart_core":"Starta om kärnan","restart_zigbee":"Starta om Zigbee","join_confirm":"Tillåta nya Zigbee-enheter att ansluta till nätverket?","restart_confirm":"Starta om koordinatorn? Zigbee-enheter blir tillfälligt otillgängliga.","temp_core":"Kärntemp.","temp_zigbee":"Zigbee-chipets temp.","ram":"RAM","uptime":"Zigbee-drifttid","version":"Bryggans version","devices":"Enheter","f_model":"Koordinatormodell","f_entity_connection":"Anslutning till Zigbee2MQTT-bryggan (binary_sensor)","f_entity_restart_required":"Omstart av bryggan krävs (binary_sensor, valfri)","f_entity_ethernet":"Ethernet-länk (binary_sensor)","f_entity_permit_join":"Tillåt anslutning (switch)","f_entity_restart_core":"Starta om kärnan (knapp)","f_entity_restart_zigbee":"Starta om Zigbee (knapp)","f_entity_temp_core":"Kärnchipets temperatur (sensor)","f_entity_temp_zigbee":"Zigbee-chipets temperatur (sensor)","f_entity_ram":"RAM-användning (sensor, %)","f_entity_uptime":"Zigbee-drifttid (sensor, sekunder eller tidsstämpel)","f_entity_version":"Version för Zigbee2MQTT-bryggan (sensor)","f_entity_devices":"Antal parkopplade enheter (sensor, valfri)"},"tr":{"unknown":"Bilinmiyor","name":"Zigbee koordinatör","online":"Çevrimiçi","offline":"Çevrimdışı","unavailable":"Kullanılamıyor","join":"Eşleştirmeye izin ver","restart_core":"Çekirdeği yeniden başlat","restart_zigbee":"Zigbee'yi yeniden başlat","join_confirm":"Yeni Zigbee cihazlarının ağa katılmasına izin verilsin mi?","restart_confirm":"Koordinatör yeniden başlatılsın mı? Zigbee cihazları kısa süreliğine ulaşılamayacak.","temp_core":"Çekirdek sıc.","temp_zigbee":"Zigbee çip sıc.","ram":"RAM","uptime":"Zigbee çalışma süresi","version":"Köprü sürümü","devices":"Cihazlar","f_model":"Koordinatör modeli","f_entity_connection":"Zigbee2MQTT köprü bağlantısı (binary_sensor)","f_entity_restart_required":"Köprü yeniden başlatma gerekli (binary_sensor, isteğe bağlı)","f_entity_ethernet":"Ethernet bağlantısı (binary_sensor)","f_entity_permit_join":"Eşleştirmeye izin ver (switch)","f_entity_restart_core":"Çekirdeği yeniden başlat (button)","f_entity_restart_zigbee":"Zigbee'yi yeniden başlat (button)","f_entity_temp_core":"Çekirdek çip sıcaklığı (sensor)","f_entity_temp_zigbee":"Zigbee çip sıcaklığı (sensor)","f_entity_ram":"RAM kullanımı (sensor, %)","f_entity_uptime":"Zigbee çalışma süresi (sensor, saniye veya zaman damgası)","f_entity_version":"Zigbee2MQTT köprü sürümü (sensor)","f_entity_devices":"Eşleşmiş cihaz sayısı (sensor, isteğe bağlı)"},"uk":{"unknown":"Невідомо","name":"Координатор Zigbee","online":"У мережі","offline":"Не в мережі","unavailable":"Недоступно","join":"Дозволити підключення","restart_core":"Перезапустити ядро","restart_zigbee":"Перезапустити Zigbee","join_confirm":"Дозволити новим пристроям Zigbee приєднуватися до мережі?","restart_confirm":"Перезапустити координатор? Пристрої Zigbee ненадовго стануть недоступними.","temp_core":"Темп. ядра","temp_zigbee":"Темп. чипа Zigbee","ram":"ОЗП","uptime":"Час роботи Zigbee","version":"Версія моста","devices":"Пристрої","f_model":"Модель координатора","f_entity_connection":"З'єднання моста Zigbee2MQTT (binary_sensor)","f_entity_restart_required":"Потрібен перезапуск моста (binary_sensor, необов'язково)","f_entity_ethernet":"Ethernet-з'єднання (binary_sensor)","f_entity_permit_join":"Дозвіл на підключення (switch)","f_entity_restart_core":"Перезапуск ядра (button)","f_entity_restart_zigbee":"Перезапуск Zigbee (button)","f_entity_temp_core":"Температура чипа ядра (sensor)","f_entity_temp_zigbee":"Температура чипа Zigbee (sensor)","f_entity_ram":"Використання ОЗП (sensor, %)","f_entity_uptime":"Час роботи Zigbee (sensor, секунди або мітка часу)","f_entity_version":"Версія моста Zigbee2MQTT (sensor)","f_entity_devices":"Кількість підключених пристроїв (sensor, необов'язково)"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // modèles : photo détourée (pw × ph = repère propre à la photo), box = emplacement dans le viewBox 220×230 de la carte,
  // led_zigbee = LED d'état Zigbee2MQTT (face latérale), led_eth = LED liaison / activité du port Ethernet (RJ45)
  // Physical adapter art is separate from the monitored bridge or native link.
  const EXACT_COORD = Object.freeze({
    ha_zbt1: { label: 'Home Assistant Connect ZBT-1', profile: 'zbt1', finish: 'blue', aliases: ['ZBT-1', 'Home Assistant Connect ZBT-1', 'NC-ZBT-9710'], native: false },
    ha_zbt2: { label: 'Home Assistant Connect ZBT-2', profile: 'zbt2', finish: 'white', aliases: ['ZBT-2', 'Home Assistant Connect ZBT-2'], native: false },
    smlight_slzb06m: { label: 'SMLIGHT SLZB-06M', profile: 'slzb06', finish: 'charcoal', aliases: ['SLZB-06M', 'SMLIGHT SLZB-06M'], native: true },
    smlight_slzb06p7: { label: 'SMLIGHT SLZB-06P7', profile: 'slzb06', finish: 'charcoal', aliases: ['SLZB-06P7', 'SMLIGHT SLZB-06P7'], native: true },
    smlight_slzb07: { label: 'SMLIGHT SLZB-07', profile: 'slzb07', finish: 'charcoal', aliases: ['SLZB-07', 'SMLIGHT SLZB-07'], native: false },
  });
  const exactCoordKey = (v) => { const k = String(v ?? '').trim().toLowerCase(); return Object.keys(EXACT_COORD).find(m => k === m || EXACT_COORD[m].aliases.some(x => x.toLowerCase() === k)) || ''; };
  const exactReg = (h, id) => h?.entities?.[id];
  const exactCoordEntity = (h, id, domain, platform, role, dc, anchor, expected) => {
    const s = id && h?.states?.[id], reg = exactReg(h, id);
    if (!s || !id.startsWith(domain + '.') || (s.entity_id && s.entity_id !== id) || (dc && s.attributes?.device_class !== dc)) return null;
    if (reg?.platform && reg.platform !== platform) return null;
    if (role && reg?.translation_key && reg.translation_key !== role) return null;
    if (anchor && reg?.device_id && reg.device_id !== anchor) return null;
    if (platform === 'smlight' && expected && reg?.device_id && h?.devices?.[reg.device_id]?.model) {
      const actual = String(h.devices[reg.device_id].model).trim().toLowerCase().replace(/^smlight /,'');
      if (actual !== expected.toLowerCase().replace(/^smlight /,'')) return null;
    }
    if (platform === 'mqtt' && reg?.device_id && h?.devices?.[reg.device_id]) {
      const d = h.devices[reg.device_id];
      if ((d.manufacturer && d.manufacturer !== 'Zigbee2MQTT') || (d.model && d.model !== 'Bridge')) return null;
    }
    return s;
  };
  const exactCoordStatus = (m, c, h) => {
    const source = c.entity_connection ? 'bridge' : m.native && c.entity_ethernet ? 'ethernet' : m.native && c.entity_wifi ? 'wifi' : 'bridge';
    const id = source === 'bridge' ? c.entity_connection : c['entity_' + source];
    const s = exactCoordEntity(h, id, 'binary_sensor', source === 'bridge' ? 'mqtt' : 'smlight', source === 'bridge' ? 'connection_state' : source, 'connectivity', undefined, m.label);
    const st = s?.state === 'on' ? 'online' : s?.state === 'off' ? 'offline' : s?.state === 'unavailable' ? 'unavailable' : 'unknown';
    return { source, st, s, id };
  };
  const exactCoordMetric = (h, id, role, dc, units, anchor, expected) => {
    const s = exactCoordEntity(h, id, 'sensor', 'smlight', role, dc, anchor, expected);
    if (!s || !units.includes(s.attributes?.unit_of_measurement) || !/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(s.state))) return null;
    const n = Number(s.state);
    return Number.isFinite(n) && (dc !== 'data_size' || n >= 0) ? { n, unit: s.attributes.unit_of_measurement, s } : null;
  };
  const exactCoordUptime = (h, id, anchor, expected) => {
    const s = exactCoordEntity(h, id, 'sensor', 'smlight', 'core_uptime', 'timestamp', anchor, expected);
    if (!s || !/^\d{4}-\d{2}-\d{2}T/.test(String(s.state))) return null;
    const ms = Date.now() - Date.parse(s.state); return Number.isFinite(ms) && ms >= 0 ? { n: ms / 1000, s } : null;
  };
  const exactCoordArt = (key, m) => {
    let body;
    if (m.profile === 'zbt1') body = `<path d="M38 50H78V42H174Q179 42 179 47V104Q179 109 174 109H78V101H38Z" fill="url(#zblue)" stroke="#3897c2"/><path d="M38 50H78V76H38Z" fill="#7bd5fa"/><rect x="54" y="60" width="10" height="13" rx="1" fill="#28343c"/><rect x="54" y="83" width="10" height="13" rx="1" fill="#28343c"/><path d="M107 58H126L147 76L126 95H107Z" fill="#f5fafc"/><path d="M115 68L135 76L115 85" fill="none" stroke="#55bfe6" stroke-width="3"/><circle cx="115" cy="68" r="3" fill="#55bfe6"/><circle cx="135" cy="76" r="3" fill="#55bfe6"/><circle cx="115" cy="85" r="3" fill="#55bfe6"/>`;
    else if (m.profile === 'zbt2') body = `<path d="M81 121Q81 116 92 114H128Q139 116 139 121V132Q139 136 133 136H87Q81 136 81 132Z" fill="url(#zwhite)" stroke="#92999d"/><path d="M101 29Q101 26 105 26H115Q119 26 119 29V99Q119 110 133 119H87Q101 110 101 99Z" fill="url(#zwhite)" stroke="#aeb4b7"/><rect x="101" y="11" width="18" height="25" rx="4" fill="#d9dce0" stroke="#a9b0b4"/><path d="M103 34H117" stroke="#adb3b6"/>`;
    else {
      const usb = m.profile === 'slzb07', x = usb ? 67 : 25, y = 112, w = usb ? 76 : 151, d = usb ? 25 : 21, end = x+w;
      body = `<rect x="${x}" y="${y}" width="${w}" height="${d}" rx="2" fill="url(#zblack)" stroke="#202224"/>` +
       (usb ? `<rect x="${x}" y="${y+4}" width="20" height="${d-8}" rx="1" fill="#bfc2c5" stroke="#878c8f"/><path d="M${x+5} ${y+9}h4m4 0h4" stroke="#4c555d" stroke-width="2"/>` : `<path d="M${x+7} ${y+4}H${end-7}" stroke="#676d70" stroke-width="1"/>${Array.from({length:17},(_,i)=>`<rect x="${x+12+i*7.6}" y="${y+7}" width="2" height="7" rx=".4" fill="#25292c"/>`).join('')}`) +
       `<circle cx="${end-4}" cy="${y+d/2}" r="6" fill="#3a3e41" stroke="#181b1c"/><path d="M${end-4} ${y+d/2}Q${end-9} ${y+d/2-4} ${end-9} ${y+3}L${end-9} ${usb?34:10}Q${end-4} ${usb?29:5} ${end+1} ${usb?34:10}L${end+1} ${y+3}Q${end+1} ${y+d/2} ${end-4} ${y+d/2}Z" fill="url(#zblack)" stroke="#17191a"/>`;
    }
    return `<svg class="zc-exact-art" viewBox="0 0 220 166" role="img" aria-label="${esc(m.label)}" data-model="${esc(key)}" data-profile="${esc(m.profile)}" data-finish="${esc(m.finish)}"><defs><linearGradient id="zblue"><stop stop-color="#85d9fa"/><stop offset=".6" stop-color="#55bce9"/><stop offset="1" stop-color="#429dcc"/></linearGradient><linearGradient id="zwhite"><stop stop-color="#bfc5c9"/><stop offset=".35" stop-color="#f8f9fa"/><stop offset=".65" stop-color="#eaedef"/><stop offset="1" stop-color="#a2a8ab"/></linearGradient><linearGradient id="zblack" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#606367"/><stop offset=".5" stop-color="#414548"/><stop offset="1" stop-color="#282b2d"/></linearGradient></defs><g class="zc-body">${body}</g><g class="zc-exact-cue" fill="none" aria-hidden="true"><circle cx="110" cy="153" r="8"/><path class="zc-exact-symbol" d="M106 153h8"/></g></svg>`;
  };
  const MODELS = {
    sonoff_zbbridge_p: {label:'SONOFF ZBBridge-P', signalOnly:true},
    sonoff_dongle_mp10: { label: 'SONOFF Dongle-MP10', usb: true, radio: 'MP10' },
    sonoff_dongle_pp10: { label: 'SONOFF Dongle-PP10', usb: true, radio: 'PP10' },
    sonoff_dongle_lmg21: { label: 'SONOFF Dongle-LMG21', usb: true, radio: 'LMG21' },
    sonoff_dongle_m: { label: 'SONOFF Dongle-M', usb: true, radio: 'M' },
    sonoff_dongle_pmg24: { label: 'SONOFF Dongle-PMG24', usb: true, radio: 'PMG24' },
    sonoff_zbdongle_e: { label: 'SONOFF ZBDongle-E', usb: 'E' },
    sonoff_zbdongle_p: { label: 'SONOFF ZBDongle-P', usb: 'P' },
    slzb06: {
      label: 'SMLIGHT SLZB-06', pw: 640, ph: 884, box: [45, 14, 130, 179],
      led_zigbee: [113, 665],
      led_eth: [[589, 782], [617, 771]],
      img: window.__acImg("zigbee-coordinator",0),
    },
  };
  Object.assign(MODELS, EXACT_COORD);
  const modelKey = (m) => exactCoordKey(m) || (MODELS[String(m || '').toLowerCase()] ? String(m).toLowerCase() : 'slzb06');

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--zc-ok:var(--appliance-ok-color,#43a047);--zc-warn:var(--appliance-warn-color,#ffa000);--zc-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.online .badge{background:color-mix(in srgb,var(--zc-ok) 20%,transparent);color:var(--zc-ok)}
.unavailable .badge{background:color-mix(in srgb,var(--zc-alert) 20%,transparent);color:var(--zc-alert)}
svg{display:block;width:100%;max-width:calc(220px * var(--illus-scale,1));height:auto;margin:4px auto 0;overflow:visible}
.photo{filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))}
.ledglow{opacity:0;filter:blur(2.5px);transition:opacity .4s}
.led{fill:#2b3138;transition:fill .3s}
.zig .ledglow,.zig .led{fill:#3ddc6a}
.online .zig .led{fill:#3ddc6a;filter:drop-shadow(0 0 2px #3ddc6a)}.online .zig .ledglow{opacity:.6}
.restart .zig .ledglow,.restart .zig .led{fill:var(--zc-warn)}
.restart .zig .led{filter:drop-shadow(0 0 2px var(--zc-warn));animation:zcblink 1s steps(1) infinite}.restart .zig .ledglow{opacity:.6}
.eth-g .ledglow,.eth-g .led{fill:#3ddc6a}.eth-a .ledglow,.eth-a .led{fill:#ffb300}
.ethup .eth-g .led,.ethup .eth-a .led{filter:drop-shadow(0 0 2px currentColor)}.ethup .eth-g .ledglow,.ethup .eth-a .ledglow{opacity:.55}
.join .zig .ledglow,.join .zig .led{fill:#29b6f6}.join .zig .led{filter:drop-shadow(0 0 2.5px #29b6f6);animation:zcblink .6s steps(1) infinite}.join .zig .ledglow{opacity:.7}
@keyframes zcblink{0%,100%{opacity:1}50%{opacity:.25}}
.noanim *{animation:none!important}
.zc-exact .zc-exact-cue{stroke:#89949c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.zc-exact.online .zc-exact-cue{stroke:var(--zc-ok)}
.zc-exact.offline .zc-exact-cue{stroke:var(--zc-warn)}
.zc-exact.bridge.offline .zc-exact-cue>circle{animation:zc-exact-warning 1.5s ease-in-out infinite}
@keyframes zc-exact-warning{50%{opacity:.35}}
@media(prefers-reduced-motion:reduce){.zc-exact .zc-exact-cue>circle{animation:none!important}}
.zc-exact .ac-xc,.zc-exact .extra{display:none!important}
ha-card.zc-exact.compact{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);align-items:center;gap:3px;padding:6px}
ha-card.zc-exact.compact.has-tiles{grid-template-columns:repeat(auto-fit,minmax(min(100%,105px),1fr))}
.zc-exact.compact .head{grid-column:1/-1;min-width:0}.zc-exact.compact .badge{white-space:normal;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}
.zc-exact.compact svg{grid-column:1;grid-row:2;max-width:min(100%,130px);width:100%;margin:0 auto}
.zc-exact.compact .tiles{min-width:0;grid-column:auto;grid-row:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;margin:0}
.zc-exact.compact .tile{min-width:0;padding:2px 3px;overflow-wrap:anywhere}.zc-exact.compact .tile .l{font-size:9px;line-height:12px}.zc-exact.compact .tile .v{font-size:11px;line-height:14px;margin-top:0}
.zc-exact.compact:not(.has-tiles) .tiles{display:none}

.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.ctrls{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
.ctrls.hide{display:none}
.ctrls button{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctrls button.on{background:#29b6f6;color:#06202b}
.ctrls button ha-icon{--mdc-icon-size:16px}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{margin-top:3px}.compact .tiles{gap:3px;margin-top:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  const uptimeSeconds = (st) => {
    if (!st || /^(unavailable|unknown|none)$/i.test(String(st.state))) return NaN;
    const raw = String(st.state), n = parseFloat(raw.replace(',', '.'));
    if ((st.attributes || {}).device_class === 'timestamp' || (!isFinite(n) && !isNaN(Date.parse(raw)))) { const ms = Date.now() - Date.parse(raw); return ms > 0 ? ms / 1000 : NaN; }
    if (!isFinite(n)) return NaN;
    const u = String((st.attributes || {}).unit_of_measurement || 's').toLowerCase();
    return n * (u === 'd' ? 86400 : u === 'h' ? 3600 : u === 'min' ? 60 : u === 'ms' ? 0.001 : 1);
  };
  const fmtUptime = (sec, loc) => {
    if (!isFinite(sec)) return '--';
    const f = (v, unit) => new Intl.NumberFormat(loc, { style: 'unit', unit, unitDisplay: 'narrow', maximumFractionDigits: 0 }).format(v);
    const d = Math.floor(sec / 86400), h = Math.floor((sec % 86400) / 3600), mi = Math.floor((sec % 3600) / 60);
    return d ? `${f(d, 'day')} ${f(h, 'hour')}` : h ? `${f(h, 'hour')} ${f(mi, 'minute')}` : f(mi, 'minute');
  };

  // illustration : photo dans son repère pw × ph, mise à l'échelle dans le viewBox 220×230 via box=[x,y,w,h] ;
  // les LED (petits cercles avec halo) sont placées dans ce même repère, donc en coordonnées de la photo
  const SVG = (label, m) => {
    const [bx, by, bw] = m.box, k = bw / m.pw;
    const led = (cx, cy, cls, r = 15, gr = 22) => `<g class="${cls}"><ellipse class="ledglow" cx="${cx}" cy="${cy}" rx="${gr}" ry="${gr * 0.45}"/><circle class="led" cx="${cx}" cy="${cy}" r="${r}"/></g>`;
    return `
<svg viewBox="0 0 220 230" role="img" aria-label="${esc(label)}">
 <g transform="translate(${bx} ${by}) scale(${k.toFixed(5)})">
  <image class="photo" href="${m.img}" x="0" y="0" width="${m.pw}" height="${m.ph}"/>
  ${led(m.led_zigbee[0], m.led_zigbee[1], 'zig')}
  ${led(m.led_eth[0][0], m.led_eth[0][1], 'eth-g', 9, 13)}
  ${led(m.led_eth[1][0], m.led_eth[1][1], 'eth-a', 9, 13)}
 </g>
</svg>`;
  };

  class ApplianceZigbeeCoordinatorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_ethernet: 'binary_sensor:ethernet', entity_temp_core: 'sensor@temperature:core_temperature', entity_temp_zigbee: 'sensor@temperature:zigbee_temperature',
        entity_ram: 'sensor:ram_usage', entity_uptime: 'sensor:core_uptime',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const pick = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        model: 'slzb06',
        entity_connection: pick(/zigbee2mqtt.*bridge.*connection/i, 'binary_sensor'),
        entity_ethernet: pick(/slzb.*ethernet/i, 'binary_sensor'),
        entity_permit_join: pick(/zigbee2mqtt.*permit.*join/i, 'switch'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, animations: true, ...c };
      this._exactKey = exactCoordKey(c.model);
      const selected=MODELS[modelKey(c.model)];
      if(selected.usb||selected.signalOnly){
        for(const k of ['entity_restart_required','entity_restart_core','entity_restart_zigbee','entity_permit_join','entity_ethernet','entity_temp_core','entity_temp_zigbee','entity_ram','entity_uptime','entity_devices','entity_version','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action'])delete this._c[k];
        this._c.show_controls=false;
      }
      if (this._exactKey) {
        for (const k of ['entity_restart_required','entity_restart_core','entity_restart_zigbee','entity_permit_join','entity_devices','entity_version','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action']) delete this._c[k];
        if (!EXACT_COORD[this._exactKey].native) for (const k of ['entity_ethernet','entity_wifi','entity_temp_core','entity_temp_zigbee','entity_ram','entity_uptime']) delete this._c[k];
        this._c.show_controls = false;
      }
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 4; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _on(id) { const s = this._st(id); return this._ok(s) && /^(on|true|1)$/i.test(String(s.state).trim()); }
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _unit(id, d) { return String((this._st(id)?.attributes || {}).unit_of_measurement || d || '').trim(); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const m = MODELS[modelKey(this._c.model)];
      this._model = m;
      root.innerHTML = `<style>${CSS}${sonoffStyle}</style><ha-card>
        <div class="head"><div class="title" id="zctitle"></div><div class="badge" id="zcbadge"></div></div>
        ${this._exactKey ? exactCoordArt(this._exactKey, m) : m.usb ? dongleFace(m) : SVG(this._c.name || m.label, m)}
        <div class="ctrls" id="zcctrls"></div>
        <div class="tiles">
          <div class="tile hide" data-k="temp_core"><div class="l"><ha-icon icon="mdi:thermometer"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="temp_zigbee"><div class="l"><ha-icon icon="mdi:thermometer"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="ram"><div class="l"><ha-icon icon="mdi:memory"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="uptime"><div class="l"><ha-icon icon="mdi:clock-outline"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="version"><div class="l"><ha-icon icon="mdi:chip"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="devices"><div class="l"><ha-icon icon="mdi:zigbee"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._exactKey ? exactCoordStatus(this._model, this._c, this._hass).id : this._c.entity_connection));
      const tgt = { temp_core: 'entity_temp_core', temp_zigbee: 'entity_temp_zigbee', ram: 'entity_ram', uptime: 'entity_uptime', version: 'entity_version', devices: 'entity_devices' };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[tgt[el.dataset.k]])));
      root.getElementById('zcctrls').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); this._cmd(b.dataset.k); } });
      this._root = root; this._built = true;
    }

    _state() {
      if (this._model?.usb) {
        const id = this._c.entity_connection;
        if(this._dvIn && this._dvIn.entity_connection!==id) return 'unavailable';
        const s = /^binary_sensor[.][a-z0-9_]+$/.test(id) && this._st(id);
        const reg=exactReg(this._hass,id),d=reg?.device_id&&this._hass?.devices?.[reg.device_id];
        if((reg?.platform&&reg.platform!=='mqtt')||(reg?.translation_key&&reg.translation_key!=='connection_state')||(d?.manufacturer&&d.manufacturer!=='Zigbee2MQTT')||(d?.model&&d.model!=='Bridge'))return 'unknown';
        if (!s || s.state === 'unavailable') return 'unavailable';
        if(s.attributes?.assumed_state || (s.attributes?.device_class && s.attributes.device_class!=='connectivity')) return 'unknown';
        return s.state === 'on' ? 'online' : s.state === 'off' ? 'offline' : 'unknown';
      }
      const c = this._c, s = this._st(c.entity_connection) || this._st(c.entity_ethernet);
      if (!s) return 'unavailable';
      if (!this._ok(s)) return 'unavailable';
      return /^(on|true|1)$/i.test(String(s.state).trim()) ? 'online' : 'offline';
    }

    _cmd(k) {
      if (this._exactKey || this._model?.usb || this._model?.signalOnly) return;
      const c = this._c, hass = this._hass; if (!hass) return;
      if (k === 'join' && c.entity_permit_join) {
        const on = this._on(c.entity_permit_join);
        if (on || !window.confirm || window.confirm(this._t('join_confirm'))) hass.callService('switch', on ? 'turn_off' : 'turn_on', { entity_id: c.entity_permit_join });
      } else if (k === 'restart_core' && c.entity_restart_core) {
        if (!window.confirm || window.confirm(this._t('restart_confirm'))) hass.callService('button', 'press', { entity_id: c.entity_restart_core });
      } else if (k === 'restart_zigbee' && c.entity_restart_zigbee) {
        if (!window.confirm || window.confirm(this._t('restart_confirm'))) hass.callService('button', 'press', { entity_id: c.entity_restart_zigbee });
      }
    }

    _signalOnly(m) {
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      if(!this._built||this._model!==m){
        this._model=m;
        root.innerHTML=`<style>ha-card{display:grid;justify-items:center;gap:6px;padding:12px;text-align:center;overflow-wrap:anywhere}
        svg{width:min(100%,${c.compact?146:212}px)}output{font-variant-numeric:tabular-nums}</style>
        <ha-card><strong></strong>${sonoffArt('ZBBridge-P',`<rect x="37" y="10" width="166" height="166" rx="17" fill="url(#shell)" stroke="#bdbdc1"/>
        <rect x="38" y="11" width="164" height="164" rx="16" fill="url(#lip)"/>
        <path d="M106 24h9m9 0h9" stroke="#79787e" stroke-width="4"/>
        <rect x="78" y="74" width="84" height="40" fill="#87868a" stroke="#ccc" stroke-width="2"/>
        <text x="120" y="89" text-anchor="middle" fill="white" font-size="8">Zigbee Bridge</text>
        <text x="120" y="106" text-anchor="middle" fill="white" font-weight="bold" font-size="16">SONOFF</text>`)}
        <output></output></ha-card>`;
        this._built=true;
      }
      root.querySelector('strong').textContent=c.name||m.label;
      const id=c.entity_rssi,s=typeof id==='string'&&/^sensor[.][a-z0-9_]+$/.test(id)&&(!this._dvIn||this._dvIn.entity_rssi===id)&&this._st(id);
      const a=s?.attributes||{},v=String(s?.state??'').trim(),out=root.querySelector('output');
      const valid=!a.assumed_state&&a.unit_of_measurement==='dBm'&&(!a.device_class||a.device_class==='signal_strength')&&/^-\d+(?:\.\d+)?$/.test(v)&&Number.isFinite(Number(v))&&Number(v)<0;
      out.dataset.state=valid?'reading':!s||s.state==='unavailable'?'unavailable':'unknown';
      out.textContent=valid?'RSSI '+v+' dBm':this._t(out.dataset.state);
    }
    _renderExact() {
      const c = this._c, r = this._root, m = this._model, h = this._hass;
      const status = exactCoordStatus(m, c, h), { st, source } = status;
      // The primary diagnostic is one explicitly selected source. Never fall back from a silent bridge to a link.
      const nativeIds = ['entity_ethernet','entity_wifi','entity_temp_core','entity_temp_zigbee','entity_ram','entity_uptime'];
      const primaryNative = source !== 'bridge' ? exactReg(h,status.id) : null;
      const anchor = primaryNative?.device_id || nativeIds.map(k => exactReg(h, c[k])).find(e => e?.platform === 'smlight' && e.device_id)?.device_id;
      const tc = m.native && exactCoordMetric(h,c.entity_temp_core,'core_temperature','temperature',['°C','°F'],anchor,m.label);
      const tz = m.native && exactCoordMetric(h,c.entity_temp_zigbee,'zigbee_temperature','temperature',['°C','°F'],anchor,m.label);
      const ram = m.native && exactCoordMetric(h,c.entity_ram,'ram_usage','data_size',['B','kB','KB','KiB','MB','MiB','GB','GiB'],anchor,m.label);
      const up = m.native && exactCoordUptime(h,c.entity_uptime,anchor,m.label);
      const V = {temp_core:tc&&[this._fmt(tc.n,1),tc.unit],temp_zigbee:tz&&[this._fmt(tz.n,1),tz.unit],ram:ram&&[this._fmt(ram.n,1),ram.unit],uptime:up&&[fmtUptime(up.n,window.applianceLocale(c,h)),''],version:null,devices:null};
      this._card.className = `zc-exact ${st} ${source} ${c.compact ? 'compact' : ''} ${Object.values(V).some(Boolean) ? 'has-tiles' : ''} ${c.animations===false ? 'noanim' : ''}`;
      r.getElementById('zctitle').textContent=c.name || m.label;
      const title = source === 'bridge' ? 'Zigbee2MQTT' : source === 'ethernet' ? 'Ethernet' : 'Wi-Fi';
      const badge = r.getElementById('zcbadge'); badge.textContent = title + ': ' + this._t(st); badge.style.display=c.show_status===false?'none':'';
      r.querySelector('.zc-exact-art').setAttribute('aria-label', (c.name||m.label)+' · '+badge.textContent);
      r.querySelector('.zc-exact-symbol').setAttribute('d',{online:'M106 153l3 3 5-6',offline:'M106 149l8 8m0-8-8 8',unknown:'M107 149q3-3 6 0t-3 5m0 3v.5',unavailable:'M105 153h10'}[st]);
      const ctrl=r.getElementById('zcctrls');ctrl.classList.add('hide');ctrl.replaceChildren();
      for(const [k,v] of Object.entries(V)){const el=r.querySelector(`.tile[data-k="${k}"]`);el.classList.toggle('hide',!v);const label=k==='uptime'?(up?.s?.attributes?.friendly_name||'Core uptime'):k==='temp_zigbee'&&c.compact?'Zigbee':this._l(k);el.querySelector('.lbl').textContent=c.labels?.[k]||label;const small=document.createElement('small');small.textContent=v?.[1]||'';el.querySelector('.v').replaceChildren(v?.[0]||'',small);}
    }

    _render() {
      const m=MODELS[modelKey(this._c.model)];
      if(m.signalOnly)return this._signalOnly(m);
      if (!this._built || this._model !== MODELS[modelKey(this._c.model)]) this._build();
      if (this._exactKey) { this._renderExact(); return; }
      const c = this._c, r = this._root, card = this._card;
      const st = this._state(), join = !this._model.usb && c.entity_permit_join && this._on(c.entity_permit_join);
      const restartReq = !this._model.usb && c.entity_restart_required && this._on(c.entity_restart_required);
      const ethUp = this._model.usb ? false : c.entity_ethernet ? this._on(c.entity_ethernet) : st === 'online';
      card.className = `${st}${ethUp ? ' ethup' : ''}${join ? ' join' : restartReq ? ' restart' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;

      r.getElementById('zctitle').textContent = c.name || this._model.label;
      const badge = r.getElementById('zcbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      const ctr = r.getElementById('zcctrls');
      const btns = this._model.usb ? [] : [
        c.entity_permit_join ? ['join', join ? 'mdi:account-check' : 'mdi:account-plus', 'join', join] : null,
        c.entity_restart_core ? ['restart_core', 'mdi:restart', 'restart_core', false] : null,
        c.entity_restart_zigbee ? ['restart_zigbee', 'mdi:zigbee', 'restart_zigbee', false] : null,
      ].filter(Boolean);
      ctr.classList.toggle('hide', !btns.length || c.show_controls === false);
      const sig = btns.map((b) => b.join('|')).join(';');
      if (ctr._sig !== sig) {
        ctr._sig = sig;
        ctr.innerHTML = btns.map(([k, icon, lbl, on]) => `<button class="${on ? 'on' : ''}" data-k="${k}" title="${esc(this._l(lbl))}" aria-label="${esc(this._l(lbl))}"><ha-icon icon="${icon}"></ha-icon></button>`).join('');
      }

      const tc = this._num(c.entity_temp_core), tz = this._num(c.entity_temp_zigbee), ram = this._num(c.entity_ram);
      const up = uptimeSeconds(this._st(c.entity_uptime)), dv = this._num(c.entity_devices);
      const verSt = this._st(c.entity_version);
      const V = {
        temp_core: [!!this._st(c.entity_temp_core), this._fmt(tc, 0), this._unit(c.entity_temp_core, '°C')],
        temp_zigbee: [!!this._st(c.entity_temp_zigbee), this._fmt(tz, 0), this._unit(c.entity_temp_zigbee, '°C')],
        ram: [!!this._st(c.entity_ram), this._fmt(ram, 0), this._unit(c.entity_ram, '%')],
        uptime: [!!this._st(c.entity_uptime), fmtUptime(up, window.applianceLocale(this._c, this._hass)), ''],
        version: [!!verSt, this._ok(verSt) ? String(verSt.state) : '--', ''],
        devices: [!!this._st(c.entity_devices), this._fmt(dv, 0), ''],
      };
      Object.entries(V).forEach(([k, [show, val, unit]]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`);
        el.classList.toggle('hide', !!this._model.usb || !show);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceZigbeeCoordinatorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceZigbeeCoordinatorCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => { const old=modelKey(this._c.model); this._c = e.detail.value; if(old!==modelKey(this._c.model))this._draw(); this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const exact = EXACT_COORD[exactCoordKey(this._c.model)];
      const modelField = { name: 'model', default: 'slzb06', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } };
      if (exact) this._form.schema = [{ name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } }, modelField,
        ent('entity_connection','binary_sensor'),...(exact.native?[ent('entity_ethernet','binary_sensor'),ent('entity_wifi','binary_sensor'),ent('entity_temp_core','sensor'),ent('entity_temp_zigbee','sensor'),ent('entity_ram','sensor'),ent('entity_uptime','sensor')]:[]),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },window.applianceLanguageField(T),
        { type: 'grid',name:'',schema:[bool('show_status'),bool('compact', false),bool('animations')]}];
      else this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } },
        { name: 'model', default: 'slzb06', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } },
        ent('entity_connection', 'binary_sensor'), ent('entity_restart_required', 'binary_sensor'), ent('entity_ethernet', 'binary_sensor'),
        ent('entity_permit_join', 'switch'), ent('entity_restart_core', 'button'), ent('entity_restart_zigbee', 'button'),
        ent('entity_temp_core', 'sensor'), ent('entity_temp_zigbee', 'sensor'), ent('entity_ram', 'sensor'), ent('entity_uptime', 'sensor'),
        ent('entity_version', 'sensor'), ent('entity_devices', 'sensor'),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_controls'), bool('animations')] },
      ];
      if (MODELS[modelKey(this._c.model)].signalOnly) {
        this._form.schema=[...this._form.schema.filter(x=>['model','name','language'].includes(x.name)),ent('entity_rssi','sensor'),bool('compact',false)];
      }
      if (MODELS[modelKey(this._c.model)].usb) {
        this._form.schema = this._form.schema.filter(x => ['model','name','labels','entity_connection','illustration_size','transparent','language'].includes(x.name));
        this._form.schema.push(bool('show_status'),bool('compact',false),bool('animations'));
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { if(exact&&s.name==='entity_wifi')return 'Wi-Fi (binary_sensor)';if(exact&&s.name==='entity_ram')return 'RAM (sensor, kB)';if(exact&&s.name==='entity_uptime')return 'Core uptime (timestamp)'; const l = window.applianceLang(T, this._c, this._hass); return T[l][`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceZigbeeCoordinatorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Coordinateur Zigbee en photo détourée (SMLIGHT SLZB-06) avec Zigbee2MQTT : LED de connexion et de liaison Ethernet, autoriser l'appairage, redémarrer, températures, RAM, disponibilité.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/zigbee-coordinator.md',
  });
})();
