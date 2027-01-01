/* Carte « Passerelle domotique » — custom:appliance-gateway-card
 * Passerelles et box domotiques en photo détourée : Somfy TaHoma switch (model: tahoma_switch), Somfy TaHoma ancienne génération
 * (tahoma), pont Philips Hue (hue_bridge), Legrand prise Control with Netatmo (legrand_control), prise Control mobile
 * (legrand_control_mobile), Bubendorff iDiamant with Netatmo (idiamant), clé Z-Wave Aeotec Z-Stick 7 (zwave_stick).
 * En ligne / hors ligne : entité de la passerelle (binary_sensor de connectivité, ou toute entité de l'appareil : indisponible =
 * hors ligne), sinon déduit des entités de son intégration (overkiz, hue, netatmo, zwave_js), trouvées toutes seules.
 * Animations : voyants de la passerelle (bande jaune de la TaHoma switch, 3 voyants bleus du pont Hue, voyant de la prise Control…),
 * ondes radio, salve d'ondes quand un appareil de l'intégration change d'état, voyant rouge qui clignote hors ligne.
 * Tuiles : appareils de l'intégration, appareils hors ligne, version du micrologiciel (entité update, orange quand une mise à
 * jour attend). Bouton : redémarrer (entité button, confirmation).
 */
(() => {
  const TAG = 'appliance-gateway-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"view":"View","v_front":"Front","v_side":"Side","name":"Home automation gateway","online":"Online","offline":"Offline","unavailable":"Unavailable","update":"Update","devices":"Devices","devices_offline":"Offline devices","firmware":"Firmware","restart":"Restart","restart_confirm":"Restart the gateway? Its devices will be briefly unavailable.","f_model":"Gateway model","f_entity":"Gateway entity (connectivity binary_sensor, or any entity of the gateway)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none to turn off)","f_entity_update":"Firmware update (update)","f_entity_version":"Firmware version (sensor)","f_entity_devices":"Devices count (sensor, optional)","f_entity_restart":"Restart (button)","f_color":"LED colour","f_show_devices":"Show the device tiles","on_battery":"On battery","unknown":"Unavailable"},"cs":{"view":"Pohled","v_front":"Zepředu","v_side":"Z boku","name":"Brána chytré domácnosti","online":"Online","offline":"Offline","unavailable":"Nedostupné","update":"Aktualizace","devices":"Zařízení","devices_offline":"Zařízení offline","firmware":"Firmware","restart":"Restartovat","restart_confirm":"Restartovat bránu? Její zařízení budou krátce nedostupná.","f_model":"Model brány","f_entity":"Entita brány (binary_sensor připojení nebo libovolná entita brány)","f_integration":"Integrace (overkiz, hue, netatmo, zwave_js…; none pro vypnutí)","f_entity_update":"Aktualizace firmwaru (update)","f_entity_version":"Verze firmwaru (sensor)","f_entity_devices":"Počet zařízení (sensor, volitelné)","f_entity_restart":"Restart (button)","f_color":"Barva LED","f_show_devices":"Zobrazit dlaždice zařízení","on_battery":"Na baterii","unknown":"Nedostupné"},"da":{"view":"Visning","v_front":"Forfra","v_side":"Fra siden","name":"Smart home-gateway","online":"Online","offline":"Offline","unavailable":"Utilgængelig","update":"Opdatering","devices":"Enheder","devices_offline":"Enheder offline","firmware":"Firmware","restart":"Genstart","restart_confirm":"Genstart gatewayen? Dens enheder vil være utilgængelige et øjeblik.","f_model":"Gatewaymodel","f_entity":"Gateway-entitet (forbindelses-binary_sensor eller en vilkårlig entitet fra gatewayen)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none for at slå fra)","f_entity_update":"Firmwareopdatering (update)","f_entity_version":"Firmwareversion (sensor)","f_entity_devices":"Antal enheder (sensor, valgfri)","f_entity_restart":"Genstart (button)","f_color":"LED-farve","f_show_devices":"Vis enhedsfelterne","on_battery":"På batteri","unknown":"Utilgængelig"},"de":{"view":"Ansicht","v_front":"Vorne","v_side":"Seite","name":"Smart-Home-Gateway","online":"Online","offline":"Offline","unavailable":"Nicht verfügbar","update":"Update","devices":"Geräte","devices_offline":"Geräte offline","firmware":"Firmware","restart":"Neustart","restart_confirm":"Gateway neu starten? Die Geräte sind kurz nicht erreichbar.","f_model":"Gateway-Modell","f_entity":"Gateway-Entität (Verbindungs-binary_sensor oder eine beliebige Entität des Gateways)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none zum Ausschalten)","f_entity_update":"Firmware-Update (update)","f_entity_version":"Firmware-Version (sensor)","f_entity_devices":"Anzahl der Geräte (sensor, optional)","f_entity_restart":"Neustart (button)","f_color":"LED-Farbe","f_show_devices":"Gerätekacheln anzeigen","on_battery":"Im Akkubetrieb","unknown":"Nicht verfügbar"},"es":{"view":"Vista","v_front":"Frente","v_side":"Lateral","name":"Pasarela domótica","online":"En línea","offline":"Sin conexión","unavailable":"No disponible","update":"Actualización","devices":"Dispositivos","devices_offline":"Dispositivos sin conexión","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"¿Reiniciar la pasarela? Sus dispositivos no estarán disponibles durante unos instantes.","f_model":"Modelo de pasarela","f_entity":"Entidad de la pasarela (binary_sensor de conectividad, o cualquier entidad de la pasarela)","f_integration":"Integración (overkiz, hue, netatmo, zwave_js…; none para desactivar)","f_entity_update":"Actualización de firmware (update)","f_entity_version":"Versión de firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Color de los LED","f_show_devices":"Mostrar las casillas de dispositivos","on_battery":"Con batería","unknown":"No disponible"},"fr":{"view":"Vue","v_front":"Face","v_side":"Côté","name":"Passerelle domotique","online":"En ligne","offline":"Hors ligne","unavailable":"Indisponible","update":"Mise à jour","devices":"Appareils","devices_offline":"Appareils hors ligne","firmware":"Micrologiciel","restart":"Redémarrer","restart_confirm":"Redémarrer la passerelle ? Ses appareils seront brièvement indisponibles.","f_model":"Modèle de passerelle","f_entity":"Entité de la passerelle (binary_sensor de connectivité, ou toute entité de la passerelle)","f_integration":"Intégration (overkiz, hue, netatmo, zwave_js… ; none pour désactiver)","f_entity_update":"Mise à jour du micrologiciel (update)","f_entity_version":"Version du micrologiciel (sensor)","f_entity_devices":"Nombre d'appareils (sensor, facultatif)","f_entity_restart":"Redémarrer (button)","f_color":"Couleur des voyants","f_show_devices":"Afficher les tuiles des appareils","on_battery":"Sur batterie","unknown":"Indisponible"},"hu":{"view":"Nézet","v_front":"Elölről","v_side":"Oldalról","name":"Okosotthon-átjáró","online":"Online","offline":"Offline","unavailable":"Nem elérhető","update":"Frissítés","devices":"Eszközök","devices_offline":"Offline eszközök","firmware":"Firmware","restart":"Újraindítás","restart_confirm":"Újraindítod az átjárót? Az eszközei rövid ideig nem lesznek elérhetők.","f_model":"Átjáró típusa","f_entity":"Átjáró entitás (kapcsolat binary_sensor vagy az átjáró bármely entitása)","f_integration":"Integráció (overkiz, hue, netatmo, zwave_js…; none a kikapcsoláshoz)","f_entity_update":"Firmware-frissítés (update)","f_entity_version":"Firmware-verzió (sensor)","f_entity_devices":"Eszközök száma (sensor, opcionális)","f_entity_restart":"Újraindítás (button)","f_color":"LED színe","f_show_devices":"Eszközcsempék megjelenítése","on_battery":"Akkumulátorról","unknown":"Nem elérhető"},"it":{"view":"Vista","v_front":"Fronte","v_side":"Lato","name":"Gateway domotico","online":"Online","offline":"Offline","unavailable":"Non disponibile","update":"Aggiornamento","devices":"Dispositivi","devices_offline":"Dispositivi offline","firmware":"Firmware","restart":"Riavvia","restart_confirm":"Riavviare il gateway? I suoi dispositivi saranno brevemente non disponibili.","f_model":"Modello del gateway","f_entity":"Entità del gateway (binary_sensor di connessione o qualsiasi entità del gateway)","f_integration":"Integrazione (overkiz, hue, netatmo, zwave_js…; none per disattivare)","f_entity_update":"Aggiornamento firmware (update)","f_entity_version":"Versione firmware (sensor)","f_entity_devices":"Numero di dispositivi (sensor, facoltativo)","f_entity_restart":"Riavvio (button)","f_color":"Colore del LED","f_show_devices":"Mostra i riquadri dei dispositivi","on_battery":"A batteria","unknown":"Non disponibile"},"nb":{"view":"Visning","v_front":"Forfra","v_side":"Fra siden","name":"Smarthus-gateway","online":"Tilkoblet","offline":"Frakoblet","unavailable":"Utilgjengelig","update":"Oppdatering","devices":"Enheter","devices_offline":"Frakoblede enheter","firmware":"Fastvare","restart":"Start på nytt","restart_confirm":"Starte gatewayen på nytt? Enhetene blir utilgjengelige en kort stund.","f_model":"Gatewaymodell","f_entity":"Gateway-entitet (tilkoblings-binary_sensor eller en hvilken som helst entitet fra gatewayen)","f_integration":"Integrasjon (overkiz, hue, netatmo, zwave_js…; none for å slå av)","f_entity_update":"Fastvareoppdatering (update)","f_entity_version":"Fastvareversjon (sensor)","f_entity_devices":"Antall enheter (sensor, valgfritt)","f_entity_restart":"Omstart (button)","f_color":"LED-farge","f_show_devices":"Vis enhetsflisene","on_battery":"På batteri","unknown":"Utilgjengelig"},"nl":{"view":"Aanzicht","v_front":"Voorkant","v_side":"Zijkant","name":"Domoticagateway","online":"Online","offline":"Offline","unavailable":"Niet beschikbaar","update":"Update","devices":"Apparaten","devices_offline":"Apparaten offline","firmware":"Firmware","restart":"Herstarten","restart_confirm":"Gateway herstarten? De apparaten zijn even niet bereikbaar.","f_model":"Gatewaymodel","f_entity":"Gateway-entiteit (verbindings-binary_sensor of een willekeurige entiteit van de gateway)","f_integration":"Integratie (overkiz, hue, netatmo, zwave_js…; none om uit te schakelen)","f_entity_update":"Firmware-update (update)","f_entity_version":"Firmwareversie (sensor)","f_entity_devices":"Aantal apparaten (sensor, optioneel)","f_entity_restart":"Herstarten (button)","f_color":"Ledkleur","f_show_devices":"Apparaattegels tonen","on_battery":"Op batterij","unknown":"Niet beschikbaar"},"pl":{"view":"Widok","v_front":"Przód","v_side":"Bok","name":"Bramka inteligentnego domu","online":"Online","offline":"Offline","unavailable":"Niedostępna","update":"Aktualizacja","devices":"Urządzenia","devices_offline":"Urządzenia offline","firmware":"Oprogramowanie","restart":"Uruchom ponownie","restart_confirm":"Uruchomić ponownie bramkę? Jej urządzenia będą przez chwilę niedostępne.","f_model":"Model bramki","f_entity":"Encja bramki (binary_sensor połączenia lub dowolna encja bramki)","f_integration":"Integracja (overkiz, hue, netatmo, zwave_js…; none, aby wyłączyć)","f_entity_update":"Aktualizacja oprogramowania (update)","f_entity_version":"Wersja oprogramowania (sensor)","f_entity_devices":"Liczba urządzeń (sensor, opcjonalnie)","f_entity_restart":"Ponowne uruchomienie (button)","f_color":"Kolor diody LED","f_show_devices":"Pokaż kafelki urządzeń","on_battery":"Na baterii","unknown":"Niedostępny"},"pt-BR":{"view":"Vista","v_front":"Frente","v_side":"Lateral","name":"Gateway de automação","online":"Online","offline":"Offline","unavailable":"Indisponível","update":"Atualização","devices":"Dispositivos","devices_offline":"Dispositivos offline","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"Reiniciar o gateway? Seus dispositivos ficarão indisponíveis por alguns instantes.","f_model":"Modelo do gateway","f_entity":"Entidade do gateway (binary_sensor de conectividade, ou qualquer entidade do gateway)","f_integration":"Integração (overkiz, hue, netatmo, zwave_js…; none para desativar)","f_entity_update":"Atualização de firmware (update)","f_entity_version":"Versão do firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Cor dos LEDs","f_show_devices":"Mostrar os blocos de dispositivos","on_battery":"Na bateria","unknown":"Indisponível"},"pt-PT":{"view":"Vista","v_front":"Frente","v_side":"Lado","name":"Gateway domótico","online":"Online","offline":"Offline","unavailable":"Indisponível","update":"Atualização","devices":"Dispositivos","devices_offline":"Dispositivos offline","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"Reiniciar o gateway? Os seus dispositivos ficarão indisponíveis por instantes.","f_model":"Modelo do gateway","f_entity":"Entidade do gateway (binary_sensor de conectividade, ou qualquer entidade do gateway)","f_integration":"Integração (overkiz, hue, netatmo, zwave_js…; none para desativar)","f_entity_update":"Atualização de firmware (update)","f_entity_version":"Versão do firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Cor dos LED","f_show_devices":"Mostrar os mosaicos de dispositivos","on_battery":"A bateria","unknown":"Indisponível"},"ro":{"view":"Vedere","v_front":"Față","v_side":"Lateral","name":"Gateway casă inteligentă","online":"Online","offline":"Offline","unavailable":"Indisponibil","update":"Actualizare","devices":"Dispozitive","devices_offline":"Dispozitive offline","firmware":"Firmware","restart":"Repornire","restart_confirm":"Reporniți gateway-ul? Dispozitivele sale vor fi indisponibile pentru scurt timp.","f_model":"Model gateway","f_entity":"Entitatea gateway-ului (binary_sensor de conexiune sau orice entitate a gateway-ului)","f_integration":"Integrare (overkiz, hue, netatmo, zwave_js…; none pentru dezactivare)","f_entity_update":"Actualizare firmware (update)","f_entity_version":"Versiune firmware (sensor)","f_entity_devices":"Număr de dispozitive (sensor, opțional)","f_entity_restart":"Repornire (button)","f_color":"Culoare LED","f_show_devices":"Afișează plăcile dispozitivelor","on_battery":"Pe baterie","unknown":"Indisponibil"},"ru":{"view":"Вид","v_front":"Спереди","v_side":"Сбоку","name":"Шлюз умного дома","online":"В сети","offline":"Не в сети","unavailable":"Недоступно","update":"Обновление","devices":"Устройства","devices_offline":"Устройства не в сети","firmware":"Прошивка","restart":"Перезагрузить","restart_confirm":"Перезагрузить шлюз? Его устройства ненадолго станут недоступны.","f_model":"Модель шлюза","f_entity":"Сущность шлюза (binary_sensor подключения или любая сущность шлюза)","f_integration":"Интеграция (overkiz, hue, netatmo, zwave_js…; none — отключить)","f_entity_update":"Обновление прошивки (update)","f_entity_version":"Версия прошивки (sensor)","f_entity_devices":"Число устройств (sensor, необязательно)","f_entity_restart":"Перезагрузка (button)","f_color":"Цвет индикаторов","f_show_devices":"Показывать плитки устройств","on_battery":"От батареи","unknown":"Недоступно"},"sr":{"view":"Поглед","v_front":"Спреда","v_side":"Са стране","name":"Гејтвеј за кућну аутоматизацију","online":"На мрежи","offline":"Ван мреже","unavailable":"Недоступно","update":"Ажурирање","devices":"Уређаји","devices_offline":"Уређаји ван мреже","firmware":"Фирмвер","restart":"Поново покрени","restart_confirm":"Поново покренути гејтвеј? Његови уређаји ће накратко бити недоступни.","f_model":"Модел гејтвеја","f_entity":"Ентитет гејтвеја (binary_sensor повезаности или било који ентитет гејтвеја)","f_integration":"Интеграција (overkiz, hue, netatmo, zwave_js…; none за искључивање)","f_entity_update":"Ажурирање фирмвера (update)","f_entity_version":"Верзија фирмвера (сензор)","f_entity_devices":"Број уређаја (сензор, опционо)","f_entity_restart":"Поновно покретање (дугме)","f_color":"Боја LED-а","f_show_devices":"Прикажи плочице уређаја","on_battery":"На батерији","unknown":"Недоступно"},"sr-Latn":{"view":"Pogled","v_front":"Spreda","v_side":"Sa strane","name":"Gejtvej za kućnu automatizaciju","online":"Na mreži","offline":"Van mreže","unavailable":"Nedostupno","update":"Ažuriranje","devices":"Uređaji","devices_offline":"Uređaji van mreže","firmware":"Firmver","restart":"Ponovo pokreni","restart_confirm":"Ponovo pokrenuti gejtvej? Njegovi uređaji će nakratko biti nedostupni.","f_model":"Model gejtveja","f_entity":"Entitet gejtveja (binary_sensor povezanosti ili bilo koji entitet gejtveja)","f_integration":"Integracija (overkiz, hue, netatmo, zwave_js…; none za isključivanje)","f_entity_update":"Ažuriranje firmvera (update)","f_entity_version":"Verzija firmvera (senzor)","f_entity_devices":"Broj uređaja (senzor, opciono)","f_entity_restart":"Ponovno pokretanje (dugme)","f_color":"Boja LED-a","f_show_devices":"Prikaži pločice uređaja","on_battery":"Na bateriji","unknown":"Nedostupno"},"sv":{"view":"Vy","v_front":"Framifrån","v_side":"Från sidan","name":"Hemautomationsgateway","online":"Online","offline":"Offline","unavailable":"Ej tillgänglig","update":"Uppdatering","devices":"Enheter","devices_offline":"Enheter offline","firmware":"Firmware","restart":"Starta om","restart_confirm":"Starta om gatewayen? Dess enheter blir otillgängliga en kort stund.","f_model":"Gatewaymodell","f_entity":"Gatewayens entitet (binary_sensor för anslutning, eller valfri entitet från gatewayen)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none för att stänga av)","f_entity_update":"Firmwareuppdatering (update)","f_entity_version":"Firmwareversion (sensor)","f_entity_devices":"Antal enheter (sensor, valfritt)","f_entity_restart":"Starta om (button)","f_color":"Lampornas färg","f_show_devices":"Visa enhetsrutorna","on_battery":"På batteri","unknown":"Otillgänglig"},"tr":{"view":"Görünüm","v_front":"Önden","v_side":"Yandan","name":"Akıllı ev ağ geçidi","online":"Çevrimiçi","offline":"Çevrimdışı","unavailable":"Kullanılamıyor","update":"Güncelleme","devices":"Cihazlar","devices_offline":"Çevrimdışı cihazlar","firmware":"Yazılım (firmware)","restart":"Yeniden başlat","restart_confirm":"Ağ geçidi yeniden başlatılsın mı? Bağlı cihazlar kısa süreliğine ulaşılamayacak.","f_model":"Ağ geçidi modeli","f_entity":"Ağ geçidi varlığı (connectivity binary_sensor veya herhangi bir varlığı)","f_integration":"Entegrasyon (overkiz, hue, netatmo, zwave_js…; kapatmak için none)","f_entity_update":"Yazılım güncellemesi (update)","f_entity_version":"Yazılım sürümü (sensor)","f_entity_devices":"Cihaz sayısı (sensor, isteğe bağlı)","f_entity_restart":"Yeniden başlat (button)","f_color":"LED rengi","f_show_devices":"Cihaz kutucuklarını göster","on_battery":"Pilde","unknown":"Kullanılamıyor"},"uk":{"view":"Вигляд","v_front":"Спереду","v_side":"Збоку","name":"Шлюз розумного дому","online":"У мережі","offline":"Не в мережі","unavailable":"Недоступно","update":"Оновлення","devices":"Пристрої","devices_offline":"Пристрої не в мережі","firmware":"Прошивка","restart":"Перезавантажити","restart_confirm":"Перезавантажити шлюз? Його пристрої ненадовго стануть недоступними.","f_model":"Модель шлюзу","f_entity":"Сутність шлюзу (binary_sensor підключення або будь-яка сутність шлюзу)","f_integration":"Інтеграція (overkiz, hue, netatmo, zwave_js…; none — вимкнути)","f_entity_update":"Оновлення прошивки (update)","f_entity_version":"Версія прошивки (sensor)","f_entity_devices":"Кількість пристроїв (sensor, необов’язково)","f_entity_restart":"Перезавантаження (button)","f_color":"Колір індикаторів","f_show_devices":"Показувати плитки пристроїв","on_battery":"Від батареї","unknown":"Недоступно"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* Chaque modèle : photo détourée (pw × ph = repère de la photo), intégration Home Assistant par défaut, couleur des voyants,
     voyants (x, y en px de la photo), bande lumineuse (strip, polyligne), anneau (ring : cx, cy, r), lueur interne (glow : cx, cy, rx, ry). */
  // Exact ZWA-2: native controller_status, independent of the other network nodes.
  const ZWA2 = { label: 'Home Assistant Connect ZWA-2', integration: '', exact: true, finish: 'white' };
  const zwa2Key = (v) => ['ha_zwa2','zwa-2','home assistant connect zwa-2'].includes(String(v??'').trim().toLowerCase());
  const zwa2State = (h,id) => {
    const s = id && h?.states?.[id], e = id && h?.entities?.[id];
    if (!s || !id.startsWith('sensor.') || (s.entity_id&&s.entity_id!==id) || (e?.platform&&e.platform!=='zwave_js') || (e?.translation_key&&e.translation_key!=='controller_status')) return { st:'unknown',s:null };
    const st = ['ready','jammed','unresponsive','unknown','unavailable'].includes(s.state) ? s.state : 'unknown';
    return { st,s };
  };
  const zwa2Art = (m) => `<svg class="zwa2-exact-art" viewBox="0 0 240 180" role="img" aria-label="${esc(m.label)}" data-model="ha_zwa2" data-finish="white"><defs><linearGradient id="zwa2-case"><stop stop-color="#bac0c3"/><stop offset=".36" stop-color="#f7f8f9"/><stop offset=".65" stop-color="#eceeef"/><stop offset="1" stop-color="#aaaeb2"/></linearGradient></defs><g class="zwa2-body"><path d="M90 141Q90 136 100 135H140Q150 136 150 141V149Q150 154 145 154H95Q90 154 90 149Z" fill="url(#zwa2-case)" stroke="#959b9e"/><path d="M114 27Q114 23 117 23H123Q126 23 126 27V120Q126 130 145 140H95Q114 130 114 120Z" fill="url(#zwa2-case)" stroke="#aeb3b6"/><rect x="114" y="4" width="12" height="26" rx="4" fill="#d0d4d6" stroke="#a9afb2"/><path d="M115 29h10" stroke="#adb1b4"/></g><g class="zwa2-exact-cue" fill="none" aria-hidden="true"><circle cx="120" cy="169" r="8"/><path class="zwa2-exact-symbol" d="M115 169h10"/></g></svg>`;
  const MODELS = {
    // tahoma_switch : Somfy TaHoma switch (1870595), vue de trois quarts ; bande jaune en pied = voyant d'état, point blanc sous le logo
    tahoma_switch: {
      label: 'Somfy TaHoma switch', integration: 'overkiz', color: '#ffb300', pw: 398, ph: 300,
      strip: '25,287.5 50,293 75,289 125,271 200,242 275,213 350,185 375,176 392,170', leds: [[231, 233, 4, '#fff']],
      img: window.__acImg("gateway",0),
    },
    // tahoma : Somfy TaHoma ancienne génération (boîtier blanc sur pied, 2401354 / 1811478), pas de voyant en façade : halo
    tahoma: { label: 'Somfy TaHoma', integration: 'overkiz', color: '#ffb300', pw: 382, ph: 360, leds: [], img: window.__acImg("gateway",1) },
    // hue_bridge : pont Philips Hue (2e génération) ; 3 voyants bleus (alimentation, réseau, Internet), anneau du bouton de liaison
    hue_bridge: {
      label: 'Philips Hue Bridge', integration: 'hue', color: '#3d8bff', pw: 353, ph: 360,
      leds: [[118, 57, 5.5], [177, 57, 5.5], [237, 57, 5.5]], ring: [176, 190, 64],
      img: window.__acImg("gateway",2),
    },
    // legrand_control : prise Control with Netatmo (passerelle « diamant » au-dessus de la prise, plaque blanche), voyant au centre du dôme
    legrand_control: {
      label: 'Legrand Control (with Netatmo)', integration: 'netatmo', color: '#3ddc84', pw: 173, ph: 400,
      leds: [[90, 128, 4.5]], img: window.__acImg("gateway",3),
    },
    // legrand_control_mobile : prise Control mobile with Netatmo (diamant noir à brancher), voyant en façade
    legrand_control_mobile: {
      label: 'Legrand Control mobile (with Netatmo)', integration: 'netatmo', color: '#3ddc84', pw: 377, ph: 320,
      leds: [[288, 203, 5]], img: window.__acImg("gateway",4),
    },
    // idiamant : passerelle Bubendorff iDiamant with Netatmo (volets roulants radio), pas de voyant visible : halo
    idiamant: { label: 'Bubendorff iDiamant (with Netatmo)', integration: 'netatmo', color: '#3ddc84', pw: 298, ph: 340, leds: [], img: window.__acImg("gateway",5) },
    // zwave_stick : clé USB Aeotec Z-Stick 7 (contrôleur Z-Wave JS) ; le boîtier translucide s'éclaire de l'intérieur
    zwave_stick: {
      label: 'Aeotec Z-Stick 7 (Z-Wave)', integration: 'zwave_js', color: '#4fc3f7', pw: 173, ph: 360,
      leds: [], glow: [86, 240, 62, 92], img: window.__acImg("gateway",6),
    },
  };
  MODELS.ha_zwa2 = ZWA2;
  /* Ring range extenders and lighting bridge (model: ring_…): blue radio waves in service, orange on battery (ac: the info sensor of ring-mqtt says acStatus), broken red waves when it no longer answers */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const arcs = (cx, cy, r) => '<g class="rk-air">' + [1, 2, 3].map((i) => { const h = 6 + i * 7, x = r + 1 + i * 8; return `<path class="a${i}" d="M${cx - x} ${cy - h}Q${cx - x - 5 - i} ${cy} ${cx - x} ${cy + h}M${cx + x} ${cy - h}Q${cx + x + 5 + i} ${cy} ${cx + x} ${cy + h}"/>`; }).join('') + '</g>';
  // front of a plug-in box with its soft shadow; o = outline (path or rectangle, without its colours)
  const box = (o, F) => `<defs><filter id="rkgs" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><filter id="rkgb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6"/></filter><linearGradient id="rkgf" x1=".1" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#f7f8f9"/><stop offset="1" stop-color="#e3e6e9"/></linearGradient></defs><${o} transform="translate(1.5 5)" fill="#000" opacity=".4" filter="url(#rkgs)"/><${o} transform="translate(0 1.5)" fill="${F.edge}"/><${o} fill="url(#rkgf)" stroke="${F.edge}" stroke-width=".7"/>`;
  const RINGS = {
    // straight from the front, sizes of the data sheets: 8.1 x 4.7, 8 x 4.6 and 10.3 x 6.9 cm
    ring_extender_2: { n: 'Alarm Range Extender (2nd Gen)', f: ['white'], ac: 1, cls: 'rkr', draw: (F, S) => `${S.halo(120, 98, 96, 104)}${arcs(120, 98, 48.7)}${box('rect x="71.3" y="14" width="97.4" height="168" rx="17"', F)}<path d="M74 60V31Q74 16.8 88.4 16.6H140" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>${S.logo('#a7adb3', 'translate(81.4 50.6) rotate(-90) scale(.94)', 1.25)}<circle cx="150.4" cy="162.7" r="11" fill="#d3d8dc"/><circle cx="150.4" cy="163.4" r="10.6" fill="#fff"/><circle cx="150.4" cy="162.7" r="9.3" fill="url(#rkgf)" stroke="#c3c9ce" stroke-width=".7"/><circle class="rk-lg" cx="150.4" cy="162.7" r="10.2"/><circle class="rk-lr" cx="150.4" cy="162.7" r="10.2"/>` },
    ring_extender_1: { n: 'Alarm Range Extender (1st Gen)', f: ['white'], ac: 1, cls: 'rkr blue', draw: (F, S) => { const B = 'M74.5 25.4Q74.5 24.4 75.6 24.4H164.4Q165.5 24.4 165.5 25.4V176Q165.5 181.6 159.6 182.4Q120 184.6 80.4 182.4Q74.5 181.6 74.5 176Z', G = '<path fill-rule="evenodd" d="M110.4 27V18.6Q110.4 9 120 9T129.6 18.6V27ZM120 12.2A4.1 4.6 0 0 0 120 21.4A4.1 4.6 0 0 0 120 12.2Z"'; return `<defs><linearGradient id="rkgc"><stop offset="0" stop-color="#9aa2a9" stop-opacity=".75"/><stop offset=".035" stop-color="#c9ced3" stop-opacity=".45"/><stop offset=".075" stop-color="#fff" stop-opacity=".9"/><stop offset=".19" stop-color="#eceef0" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".81" stop-color="#eef0f1" stop-opacity=".5"/><stop offset=".93" stop-color="#fff" stop-opacity=".95"/><stop offset=".965" stop-color="#ccd1d6" stop-opacity=".5"/><stop offset="1" stop-color="#8f979e" stop-opacity=".8"/></linearGradient></defs>${S.halo(120, 98, 96, 104)}${arcs(120, 98, 45.5)}${G} transform="translate(0 1.2)" fill="${F.edge}"/>${G} fill="#f3f5f6" stroke="${F.edge}" stroke-width=".7"/>${box(`path d="${B}"`, F)}<path d="${B}" fill="url(#rkgc)"/><path d="M75 25.2H165" stroke="#fff" stroke-width="1.2"/><path d="M91.8 24.8V182.8M148.2 24.8V182.8" stroke="#b7bec4" stroke-width=".9"/><path d="M92.8 25V182.8M149.2 25V182.8" stroke="#fff" stroke-width=".9"/>${S.logo('#a7adb3', 'translate(86.2 38) rotate(90) scale(.95 .74)', 1.2)}<circle class="rk-lg" cx="120" cy="164" r="4.6"/><circle class="rk-lr" cx="120" cy="164" r="4.6"/>`; } },
    ring_bridge_2: { n: 'Smart Lighting Bridge (2nd Gen)', f: ['white'], cls: 'rkr', draw: (F, S) => `${S.halo(120, 98, 96, 104)}${arcs(120, 98, 56.2)}${box('rect x="63.8" y="14" width="112.4" height="168" rx="19"', F)}<rect x="66.6" y="16.8" width="106.8" height="162.4" rx="16.6" fill="none" stroke="#aeb6bd" stroke-width="3" opacity=".35" filter="url(#rkgb)"/><path d="M66.4 70V34Q66.4 16.6 84 16.4H150" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><rect x="68.8" y="19" width="102.4" height="158" rx="14.6" fill="none" stroke="#fff" stroke-width="1.2" transform="translate(0 1.1)"/><rect x="68.8" y="19" width="102.4" height="158" rx="14.6" fill="url(#rkgf)" stroke="#b5bcc2" stroke-width="1.1"/>
      ${S.logo('#b2b9bf', 'translate(79.2 57) rotate(-90) scale(.96)', 3.1)}${S.logo('#f9fafb', 'translate(79.2 57) rotate(-90) scale(.96)', 1.7)}<circle class="rk-g2 rk-sw" cx="85" cy="138" r="3.9"/><circle class="rk-sw" cx="85" cy="138" r="2.1"/><circle class="rk-g2 rk-wl" cx="85" cy="154" r="3.9"/><circle class="rk-wl" cx="85" cy="154" r="2.1"/>
      <g fill="none" stroke="#868e95" stroke-width=".8" stroke-linecap="round"><path d="M82.9 144.2Q85 142.4 87.1 144.2M82.2 142.9Q85 140.7 87.8 142.9M82.9 147.4Q85 149.2 87.1 147.4M82.2 148.7Q85 150.9 87.8 148.7"/><path d="M85.9 158.7Q84.7 160.4 85.9 162.1M84.4 157.8Q82.6 160.4 84.4 163M82.9 156.9Q80.6 160.4 82.9 163.9"/><circle cx="85" cy="145.8" r=".7" fill="#868e95" stroke="none"/><circle cx="87.2" cy="160.4" r=".8" fill="#868e95" stroke="none"/></g>` },
  };
  const RING_CSS = RK.css + `.online{--rk-c:#35b4ff}.on_battery{--rk-c:#ff9f1c}.offline{--rk-c:var(--gw-alert)}.on_battery .badge{background:color-mix(in srgb,var(--gw-warn) 22%,transparent);color:var(--gw-warn)}.rk-lr,.rk-lg{fill:none;stroke:#35b35a;stroke-width:1.7;opacity:0}.rk-lg{stroke-width:5}.blue .rk-lr,.blue .rk-lg{stroke:#1f97f0}.online .rk-lr{opacity:1}.online .rk-lg{opacity:.3}.on_battery .rk-lr,.offline .rk-lr{stroke:var(--rk-c);opacity:1;animation:rkpulse 1s infinite}.on_battery .rk-lg,.offline .rk-lg{stroke:var(--rk-c);opacity:.35;animation:rkpulse 1s infinite}
.rk-sw,.rk-wl{fill:#b4bbc1}.rk-g2{opacity:0}.online .rk-sw{fill:#2fb557}.online .rk-wl,.offline .rk-wl{fill:#1f97f0}.online .rk-g2,.offline .rk-wl.rk-g2{opacity:.3}.offline .rk-wl{animation:rkpulse 2.4s infinite}
.online .rk-halo{opacity:.3}.on_battery .rk-halo{opacity:.45}.rk-air{fill:none;stroke:var(--rk-c);stroke-width:2.6;stroke-linecap:round;opacity:0}.online .rk-air,.on_battery .rk-air,.offline .rk-air{opacity:.9}.online .rk-air path{animation:rkpulse 2.4s infinite}.rk-air .a2{animation-delay:.3s!important}.rk-air .a3{animation-delay:.6s!important}.on_battery .rk-air .a3{opacity:0}.offline .rk-air{stroke-dasharray:2.4 6}`;
  const SHELLY_GATEWAYS = {
  "shelly_blu_gateway": [
    "Shelly BLU Gateway",
    "stick"
  ],
  "shelly_blu_gateway_gen3": [
    "Shelly BLU Gateway Gen3",
    "stick3"
  ],
  "shelly_ir_controller_gen4": [
    "Shelly IR Controller Gen4",
    "disc"
  ]
};

  const shellyGatewayArt=(model,view)=>{
    const [title,kind]=SHELLY_GATEWAYS[model],side=view==='side';
    const face=kind==='disc'?`<circle cx="120" cy="81" r="66" fill="#253037" stroke="#192024"/><circle cx="120" cy="81" r="59" fill="#2d383f"/><circle cx="120" cy="81" r="15" fill="none" stroke="#40637e" stroke-width="2.1"/><path d="M126 74q-12-3-12 5t10 5q4 8-8 9" stroke="#527c9a" stroke-width="1.8" fill="none"/>`:`<rect x="49" y="48" width="117" height="72" rx="8" fill="#f4f4f5" stroke="#bfc2c8"/><rect x="164" y="65" width="41" height="38" rx="2" fill="#b3b0a8" stroke="#85837f"/><rect x="190" y="70" width="8" height="7" rx="1" fill="#555"/><rect x="190" y="91" width="8" height="7" rx="1" fill="#555"/>${kind==='stick3'?'<text x="99" y="69" text-anchor="middle" font-size="11" font-style="italic" font-weight="bold" fill="#6d7078">Shelly</text><rect x="68" y="86" width="23" height="11" rx="3.5" fill="#e7e7e9" stroke="#b4b4ba"/><rect x="111" y="86" width="23" height="11" rx="3.5" fill="#e7e7e9" stroke="#b4b4ba"/>':'<rect x="96" y="82" width="11" height="3" rx="1.5" fill="#9da3a6"/>'}`;
    return `<svg class="shelly-gateway-art" data-view="${side?'side':'front'}" viewBox="0 0 240 170" role="img" aria-label="${title}">
    <ellipse cx="120" cy="152" rx="83" ry="5" fill="#0002"/>
    <g transform="${side?'matrix(.88 .06 0 .94 2 1)':'translate(0 0)'}">${side?kind==='disc'?'<circle cx="135" cy="75" r="67" fill="#172126" stroke="#29343a"/>':'<rect x="69" y="43" width="117" height="72" rx="8" fill="#a9adb3" stroke="#9ea2a9"/>':''}${face}</g>
    <g class="shelly-reachability" fill="none" stroke="var(--gw-ok)" stroke-width="2.1"><path d="M29 60q-13 20 0 40M211 60q13 20 0 40"/><path d="M19 46q-20 35 0 67M221 46q20 35 0 67"/></g></svg>`;
  };
  const ALIAS = { tahomaswitch: 'tahoma_switch', switch: 'tahoma_switch', somfy: 'tahoma_switch', tahomapremium: 'tahoma', hue: 'hue_bridge', huebridge: 'hue_bridge', philipshue: 'hue_bridge', legrand: 'legrand_control', control: 'legrand_control', legrandcontrol: 'legrand_control', netatmo: 'legrand_control', legrandmobile: 'legrand_control_mobile', controlmobile: 'legrand_control_mobile', bubendorff: 'idiamant', zwave: 'zwave_stick', zstick: 'zwave_stick', zstick7: 'zwave_stick', aeotec: 'zwave_stick', zwavejs: 'zwave_stick' };
  const modelKey = (m) => { if(zwa2Key(m))return 'ha_zwa2'; const k = String(m || '').toLowerCase(); if (MODELS[k] || RINGS[k] || SHELLY_GATEWAYS[k]) return k; return ALIAS[k.replace(/[^a-z0-9]/g, '')] || 'tahoma_switch'; };

  const CSS = `
ha-card.compact:has(>svg.shelly-gateway-art){display:flex;flex-direction:column}ha-card.compact:has(>svg.shelly-gateway-art)>.head,ha-card.compact:has(>svg.shelly-gateway-art)>.tiles,ha-card.compact:has(>svg.shelly-gateway-art)>.ctrls{flex:none}ha-card.compact>svg.shelly-gateway-art{flex:none;min-height:0;height:auto;width:100%;max-width:100%;margin:2px auto 0}

.shelly-reachability{opacity:0}.online .shelly-reachability{opacity:1}.shelly-reachability{transition:opacity .35s}.offline .shelly-reachability{opacity:.65;stroke:var(--gw-alert);stroke-dasharray:3 5}.unknown .shelly-gateway-art,.unavailable .shelly-gateway-art{opacity:.45}.noanim .shelly-reachability{transition:none!important;animation:none!important}@media(prefers-reduced-motion:reduce){.shelly-reachability{transition:none!important;animation:none!important}}@keyframes shelly-reach{0%{opacity:.4}100%{opacity:1}}

:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--gw-c:#ffb300;--gw-ok:var(--appliance-ok-color,#43a047);--gw-warn:var(--appliance-warn-color,#ffa000);--gw-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.online .badge{background:color-mix(in srgb,var(--gw-ok) 20%,transparent);color:var(--gw-ok)}
.offline .badge{background:color-mix(in srgb,var(--gw-alert) 20%,transparent);color:var(--gw-alert)}
.online.upd .badge{background:color-mix(in srgb,var(--gw-warn) 22%,transparent);color:var(--gw-warn)}
svg{display:block;width:100%;max-width:calc(240px * var(--illus-scale,1));height:auto;margin:4px auto 0;overflow:visible;cursor:pointer}
.photo{filter:drop-shadow(0 3px 4px rgba(0,0,0,.35));transition:filter .4s}
.offline .photo{filter:drop-shadow(0 3px 4px rgba(0,0,0,.35)) saturate(.85) brightness(.93)}
.unavailable svg{filter:grayscale(.85) opacity(.6)}
.halo{opacity:0;transition:opacity .6s}.online .halo{opacity:.45}.tx .halo{opacity:.8}
.wave{fill:none;stroke:var(--gw-c);stroke-width:2;opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.online .wave{animation:gwwave 3.6s ease-out infinite}.online .wave.w2{animation-delay:1.2s}.online .wave.w3{animation-delay:2.4s}
.tx .wave{animation-duration:1.1s}
.led{fill:#3a3f45;transition:fill .3s}
.online .led.on{fill:var(--led,var(--gw-c));filter:drop-shadow(0 0 3px var(--led,var(--gw-c)))}
.tx .led.on{animation:gwflash .35s steps(1) 3}
.offline .led.err{fill:var(--gw-alert);filter:drop-shadow(0 0 3px var(--gw-alert));animation:gwblink 1s steps(1) infinite}
.strip{fill:none;stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round;stroke:#c9ccd0;transition:stroke .3s}
.online .strip{stroke:var(--gw-c);filter:drop-shadow(0 0 4px var(--gw-c))}
.offline .strip{stroke:var(--gw-alert);animation:gwblink 1.2s steps(1) infinite}
.tx .strip{animation:gwflash .35s steps(1) 3}
.ring{fill:none;stroke:var(--gw-c);stroke-width:5;opacity:0;transition:opacity .4s}
.tx .ring{opacity:.75;filter:drop-shadow(0 0 4px var(--gw-c))}
.glow{opacity:0;mix-blend-mode:multiply;filter:blur(5px);transition:opacity .4s}.online .glow{opacity:.3}.tx .glow{opacity:.6}
.offline .glow{opacity:.5;fill:var(--gw-alert);animation:gwblink 1.2s steps(1) infinite}
@keyframes gwwave{0%{opacity:.7;transform:scale(.6)}100%{opacity:0;transform:scale(1.7)}}
@keyframes gwblink{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes gwflash{0%,100%{opacity:1}50%{opacity:.3}}
.noanim *{animation:none!important;transition:none!important}
.zwa2-exact .zwa2-exact-cue{stroke:#89949c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.zwa2-exact.ready .zwa2-exact-cue{stroke:var(--gw-ok)}
.zwa2-exact.jammed .zwa2-exact-cue{stroke:var(--gw-warn)}
.zwa2-exact.unresponsive .zwa2-exact-cue{stroke:var(--gw-alert)}
.zwa2-exact.jammed .badge{color:var(--gw-warn)}.zwa2-exact.unresponsive .badge{color:var(--gw-alert)}
.zwa2-exact.jammed .zwa2-exact-cue>circle,.zwa2-exact.unresponsive .zwa2-exact-cue>circle{animation:zwa2-warning 1.5s ease-in-out infinite}
@keyframes zwa2-warning{50%{opacity:.35}}
@media(prefers-reduced-motion:reduce){.zwa2-exact .zwa2-exact-cue>circle{animation:none!important}}
.zwa2-exact .ac-xc,.zwa2-exact .extra,.zwa2-exact .tiles{display:none!important}
ha-card.zwa2-exact.compact{display:grid;grid-template-rows:auto minmax(0,1fr);align-items:center;padding:6px;gap:3px}
.zwa2-exact.compact svg{max-width:137px;margin:0 auto}

.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.warn .v{color:var(--gw-warn)}.tile.bad .v{color:var(--gw-alert)}
.tile.hide{display:none}
.ctrls{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.ctrls.hide{display:none}
.ctrls button{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctrls button ha-icon{--mdc-icon-size:16px}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{margin-top:3px}.compact .tiles{gap:3px;margin-top:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  // illustration : photo ajustée dans le viewBox 240 × 170 (zone 170 × 136 centrée) ; voyants, bande et anneau dans le repère de la photo
  const SVG = (label, m) => {
    const k = Math.min(170 / m.pw, 136 / m.ph), w = m.pw * k, h = m.ph * k, x = (240 - w) / 2, y = 16 + (136 - h) / 2;
    const cx = 120, cy = y + h / 2, rx = Math.max(w, h) * 0.5;
    const leds = (m.leds || []).map(([lx, ly, r = 3, col], i) => `<circle class="led on${i === 0 ? ' err' : ''}" cx="${lx}" cy="${ly}" r="${r}"${col ? ` style="--led:${col}"` : ''}/>`).join('');
    return `
<svg viewBox="0 0 240 170" role="img" aria-label="${esc(label)}"><defs>
 <radialGradient id="gwhalo"><stop offset="0" stop-color="var(--gw-c)" stop-opacity=".55"/><stop offset="1" stop-color="var(--gw-c)" stop-opacity="0"/></radialGradient></defs>
 <ellipse class="halo" cx="${cx}" cy="${cy.toFixed(1)}" rx="${(rx + 22).toFixed(1)}" ry="${(h / 2 + 14).toFixed(1)}" fill="url(#gwhalo)"/>
 ${['', ' w2', ' w3'].map((c) => `<ellipse class="wave${c}" cx="${cx}" cy="${cy.toFixed(1)}" rx="${(w / 2 + 6).toFixed(1)}" ry="${(h / 2 + 6).toFixed(1)}"/>`).join('')}
 <ellipse cx="${cx}" cy="${(y + h + 2).toFixed(1)}" rx="${(w * 0.42).toFixed(1)}" ry="4" fill="#000" fill-opacity=".18"/>
 <g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k.toFixed(5)})">
  <image class="photo" href="${m.img}" x="0" y="0" width="${m.pw}" height="${m.ph}"/>
  ${m.glow ? `<ellipse class="glow" cx="${m.glow[0]}" cy="${m.glow[1]}" rx="${m.glow[2]}" ry="${m.glow[3]}" fill="var(--gw-c)"/>` : ''}
  ${m.strip ? `<polyline class="strip" points="${m.strip}"/>` : ''}
  ${m.ring ? `<circle class="ring" cx="${m.ring[0]}" cy="${m.ring[1]}" r="${m.ring[2]}"/>` : ''}
  ${leds}
 </g>
</svg>`;
  };

  const DOWN = /^(off|false|0|no|offline|disconnected|dead|error|failed|not_connected|unreachable)$/i;

  class ApplianceGatewayCard extends HTMLElement {
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const reg = Object.values((hass && hass.entities) || {}), has = (p) => reg.some((e) => e.platform === p);
      const model = has('overkiz') ? 'tahoma_switch' : has('hue') ? 'hue_bridge' : has('zwave_js') ? 'zwave_stick' : has('netatmo') ? 'legrand_control' : 'tahoma_switch';
      return { model };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_devices: true, animations: true, ...c };
      this._zwa2 = zwa2Key(c.model);
      const namedKey=modelKey(c.model);
      if(Object.hasOwn(SHELLY_GATEWAYS,namedKey)){
        this._c.model=namedKey;
        for(const k of ['entity_restart','entity_devices','entity_battery','entity_tamper','entity_info','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action'])delete this._c[k];
        this._c.integration='none';this._c.show_controls=false;this._c.show_devices=false;
      }
      if(this._zwa2){
        clearTimeout(this._txT);this._txUntil=0;
        for(const k of ['entity_restart','entity_devices','entity_update','entity_version','entity_battery','entity_tamper','entity_info','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action'])delete this._c[k];
        this._c.integration='none';this._c.show_controls=false;this._c.show_devices=false;
      }
      this._built = false; this._lastAct = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      const ch = this._c && window.applianceChanged(this, h, this._c);
      const ids = this._intIds(h), prev = this._hass;
      const moved = !!prev && ids.some((i) => prev.states[i] !== h.states[i]);
      this._hass = h;
      if (ch || moved) this._render();
    }
    getCardSize() { return 4; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _more(id) { if (id && window.applianceMore) window.applianceMore(this, id); }
    _model() { const k = modelKey(this._c.model); return MODELS[k] || (SHELLY_GATEWAYS[k]?{label:SHELLY_GATEWAYS[k][0],integration:'',color:'#6ba56e'}:null) || { label: 'Ring ' + RINGS[k].n, integration: '' }; }
    _integration() { if(Object.hasOwn(SHELLY_GATEWAYS,this._c.model))return ''; const v = this._c.integration; return v === false || v === 'none' ? '' : String(v || this._model().integration || ''); }

    // entités de l'intégration (registre hass.entities), mises en cache tant que le registre ne change pas
    _intIds(h) {
      const p = this._c ? this._integration() : '';
      if (!p || !h || !h.entities) return [];
      if (this._idsCache && this._idsCache.reg === h.entities && this._idsCache.p === p) return this._idsCache.ids;
      const ids = Object.values(h.entities).filter((e) => e && e.platform === p).map((e) => e.entity_id);
      this._idsCache = { reg: h.entities, p, ids };
      return ids;
    }
    _devices() {
      const h = this._hass, ids = this._intIds(h), byDev = new Map();
      ids.forEach((id) => { const e = h.entities[id], d = e && e.device_id; if (!d) return; if (!byDev.has(d)) byDev.set(d, []); byDev.get(d).push(h.states[id]); });
      let off = 0; byDev.forEach((sts) => { const known = sts.filter(Boolean); if (known.length && known.every((s) => !this._ok(s))) off++; });
      return { ids, total: byDev.size, off };
    }

    _state(dev) {
      const c = this._c;
      if(Object.hasOwn(SHELLY_GATEWAYS,c.model)){
        const id=c.entity,st=(!this._dvIn||this._dvIn.entity===id)?this._st(id):null;
        if(!st||!/^binary_sensor[.][a-z0-9_]+$/.test(id)||st.attributes?.device_class!=='connectivity'||st.attributes?.assumed_state)return 'unavailable';
        return st.state==='on'?'online':st.state==='off'?'offline':st.state==='unknown'?'unknown':'unavailable';
      }
      if (c.entity) {
        const s = this._st(c.entity);
        if (!s) return 'unavailable';
        const ring = RINGS[this._mk], a = (s && s.attributes) || {}; // Ring: info sensor
        if (ring && /^(unknown|unavailable)$/i.test(s.state)) return String(s.state).toLowerCase();
        if (ring && ring.ac && (/^error$/i.test(s.state) || a.acStatus === 'error')) return !a.commStatus || a.commStatus === 'ok' ? 'on_battery' : 'offline';
        if (!this._ok(s) || DOWN.test(String(s.state).trim())) return 'offline';
        return 'online';
      }
      if (!dev.ids.length) return 'unavailable';
      return dev.ids.some((i) => this._ok(this._hass.states[i])) ? 'online' : 'offline';
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const m = this._model();
      this._mk = modelKey(this._c.model);
      const ring = RINGS[this._mk];
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="gwtitle"></div><div class="badge" id="gwbadge"></div></div>
        ${this._zwa2 ? zwa2Art(ZWA2) : Object.hasOwn(SHELLY_GATEWAYS,this._mk)?shellyGatewayArt(this._mk,this._c.view):ring ? RK.svg(this._c.name || m.label, ring, this._c.finish) : SVG(this._c.name || m.label, m)}
        <div class="ctrls hide" id="gwctrls"><button data-k="restart"><ha-icon icon="mdi:restart"></ha-icon><span></span></button></div>
        <div class="tiles">
          <div class="tile hide" data-k="devices"><div class="l"><ha-icon icon="mdi:devices"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="devices_offline"><div class="l"><ha-icon icon="mdi:lan-disconnect"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="firmware"><div class="l"><ha-icon icon="mdi:chip"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      if(!Object.hasOwn(SHELLY_GATEWAYS,this._mk))window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_update));
      const tgt = { devices: () => this._c.entity_devices, devices_offline: () => this._c.entity_devices, firmware: () => this._c.entity_update || this._c.entity_version };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => !this._zwa2&&!Object.hasOwn(SHELLY_GATEWAYS,this._mk)&&this._more(tgt[el.dataset.k]())));
      root.querySelector('#gwctrls button').addEventListener('click', (e) => {
        e.stopPropagation(); const c = this._c;
        if (this._zwa2 || Object.hasOwn(SHELLY_GATEWAYS,this._mk)|| !c.entity_restart || !this._hass) return;
        const scr = c.entity_restart.split('.')[0] === 'script';
        window.applianceConfirm(this, { action: 'toggle', confirmation: { text: this._t('restart_confirm') } }, () =>
          this._hass.callService(scr ? 'script' : 'button', scr ? 'turn_on' : 'press', { entity_id: c.entity_restart }));
      });
      this._root = root; this._built = true;
    }

    _renderZwa2() {
      const c=this._c,r=this._root,{st,s}=zwa2State(this._hass,c.entity);
      this._card.className=`zwa2-exact ${st} ${c.compact?'compact':''} ${c.animations===false?'noanim':''}`;
      const title=c.name||ZWA2.label;r.getElementById('gwtitle').textContent=title;
      const badge=r.getElementById('gwbadge'),stateText=s&&typeof this._hass.formatEntityState==='function'&&s.state===st?this._hass.formatEntityState(s):null;
      badge.textContent=stateText||({ready:'Ready',jammed:'Jammed',unresponsive:'Unresponsive',unknown:'Unknown',unavailable:this._t('unavailable')}[st]);
      badge.style.display=c.show_status===false?'none':'';
      const art=r.querySelector('.zwa2-exact-art');art.setAttribute('aria-label',title+' · '+badge.textContent);
      art.querySelector('.zwa2-exact-symbol').setAttribute('d',{ready:'M115 169l4 4 6-8',jammed:'M120 164v6m0 3v1',unresponsive:'M115 164l10 10m0-10-10 10',unknown:'M117 165q3-3 6 0t-3 5m0 3v.5',unavailable:'M115 169h10'}[st]);
      const btn=r.querySelector('#gwctrls button');btn.disabled=true;r.getElementById('gwctrls').classList.add('hide');r.querySelectorAll('.tile').forEach(t=>t.classList.add('hide'));
    }

    _render() {
      if (!this._built || this._mk !== modelKey(this._c.model)) this._build();
      if(this._zwa2){this._renderZwa2();return;}
      const c = this._c, r = this._root, card = this._card, m = this._model();
      const dev = this._devices(), st = this._state(dev);

      // activité : un appareil de l'intégration vient de changer d'état -> salve d'ondes et voyants qui clignotent
      let last = 0; dev.ids.forEach((i) => { const s = this._hass.states[i]; const t = s && this._ok(s) ? Date.parse(s.last_changed) : NaN; if (t > last) last = t; });
      if (this._lastAct != null && last > this._lastAct && st === 'online' && c.animations !== false) {
        this._txUntil = Date.now() + 1600; clearTimeout(this._txT);
        this._txT = setTimeout(() => this._card && this._card.classList.remove('tx'), 1650);
      }
      this._lastAct = last;

      const named=Object.hasOwn(SHELLY_GATEWAYS,this._mk);
      const upS = !named||(/^update[.][a-z0-9_]+$/.test(c.entity_update)&&(!this._dvIn||this._dvIn.entity_update===c.entity_update))?this._st(c.entity_update):null, upd = this._ok(upS) && String(upS.state) === 'on';
      const tx = this._txUntil && Date.now() < this._txUntil;
      card.className = `${st}${upd ? ' upd' : ''}${tx ? ' tx' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      card.style.setProperty('--gw-c', c.color || m.color);

      const ring = RINGS[this._mk];
      if (ring) window.applianceMarks(r.querySelector('.marks'), this._hass, [['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], [ring.ac ? 'mains' : 'comm', c.entity_info || c.entity]]);
      r.getElementById('gwtitle').textContent = c.name || m.label;
      const badge = r.getElementById('gwbadge');
      badge.textContent = upd && st === 'online' ? this._l('update') : this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';

      const ctr = r.getElementById('gwctrls');
      ctr.classList.toggle('hide', Object.hasOwn(SHELLY_GATEWAYS,this._mk)||!c.entity_restart || c.show_controls === false);
      ctr.querySelector('span').textContent = this._l('restart');

      // tuiles : nombre d'appareils (capteur entity_devices, sinon compté dans l'intégration), hors ligne, micrologiciel
      const loc = window.applianceLocale(c, this._hass);
      const nS = this._st(c.entity_devices), nV = nS && this._ok(nS) ? parseFloat(String(nS.state).replace(',', '.')) : NaN;
      const total = isFinite(nV) ? nV : dev.total;
      const showDev = !Object.hasOwn(SHELLY_GATEWAYS,this._mk)&&c.show_devices !== false && (isFinite(nV) || dev.total > 0);
      const verS = !named||(/^sensor[.][a-z0-9_]+$/.test(c.entity_version)&&(!this._dvIn||this._dvIn.entity_version===c.entity_version))?this._st(c.entity_version):null, ua = (upS && upS.attributes) || {};
      const ver = this._ok(upS) && ua.installed_version ? String(ua.installed_version) : this._ok(verS) ? String(verS.state) : '';
      const latest = upd && ua.latest_version ? String(ua.latest_version) : '';
      const V = {
        devices: [showDev, Number(total).toLocaleString(loc), ''],
        devices_offline: [showDev && !isFinite(nV) && dev.total > 0, String(dev.off), dev.off ? 'bad' : ''],
        firmware: [!!(upS || verS), ver ? (latest ? `${ver} → ${latest}` : ver) : '--', upd ? 'warn' : ''],
      };
      Object.entries(V).forEach(([k, [show, val, cls]]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`);
        el.className = `tile${show ? '' : ' hide'}${cls ? ' ' + cls : ''}`;
        el.querySelector('.lbl').textContent = this._l(k);
        el.querySelector('.v').textContent = val;
        el.title = k === 'firmware' && latest ? `${this._l('update')} : ${latest}` : '';
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceGatewayCard);

  /* ---- éditeur visuel ---- */
  class ApplianceGatewayCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => { const old=modelKey(this._c.model);this._c = e.detail.value;if(old!==modelKey(this._c.model))this._draw(); this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const modelField={name:'model',default:'tahoma_switch',selector:{select:{mode:'dropdown',options:[...Object.entries(MODELS).map(([value,m])=>({value,label:m.label})),...Object.entries(SHELLY_GATEWAYS).map(([value,m])=>({value,label:m[0]})),...RK.models(RINGS)]}}};
      if(zwa2Key(this._c.model))this._form.schema=[{name:'name',selector:{text:{}}},modelField,ent('entity','sensor'),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},{name:'transparent',selector:{boolean:{}}},window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('compact',false),bool('animations')]}];
      else this._form.schema = [
        { name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } },
        { name: 'model', default: 'tahoma_switch', selector: { select: { mode: 'dropdown', options: [...Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })), ...Object.entries(SHELLY_GATEWAYS).map(([value,m])=>({value,label:m[0]})), ...RK.models(RINGS)] } } },
        ent('entity'), { name: 'integration', selector: { text: {} } },
        ent('entity_update', 'update'), ent('entity_version', 'sensor'), ent('entity_devices', 'sensor'), ent('entity_restart'),
        ...(RINGS[this._c.model] ? [{ name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } }, ...RK.fields('tamper info')] : []),
        { name: 'color', selector: { text: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_devices'), bool('compact', false), bool('show_controls'), bool('animations')] },
      ];
      if(Object.hasOwn(SHELLY_GATEWAYS,modelKey(this._c.model))){
        const tr={...T.en,...T[window.applianceLang(T,this._c,this._hass)]};
        this._form.data={...this._c,view:this._c.view==='side'?'side':'front'};
        this._form.schema=[...this._form.schema.filter(f=>['name','model','labels','illustration_size','transparent','entity_update','entity_version'].includes(f.name)),
          {name:'view',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:tr['v_'+value]}))}}},
          {name:'entity',selector:{entity:{domain:'binary_sensor',device_class:'connectivity'}}},
          bool('compact',false),bool('show_status'),bool('animations'),window.applianceLanguageField(T)];
      }
      this._form.computeLabel = (s) => { if(zwa2Key(this._c.model)&&s.name==='entity')return 'Z-Wave JS controller status (sensor)'; const l = window.applianceLang(T, this._c, this._hass); return s.name==='view'?T[l].view: T[l][`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(RK.label(s.name, 1), this._hass); };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceGatewayCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Passerelle domotique en photo détourée (Somfy TaHoma / TaHoma switch, pont Philips Hue, Legrand Control with Netatmo, Bubendorff iDiamant, clé Z-Wave Aeotec Z-Stick 7) : en ligne / hors ligne, voyants et ondes animés, appareils de l\'intégration et appareils hors ligne, micrologiciel.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gateway.md',
  });
})();
