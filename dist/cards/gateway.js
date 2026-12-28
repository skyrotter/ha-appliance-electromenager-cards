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

  const T = {"en":{"name":"Home automation gateway","online":"Online","offline":"Offline","unavailable":"Unavailable","update":"Update","devices":"Devices","devices_offline":"Offline devices","firmware":"Firmware","restart":"Restart","restart_confirm":"Restart the gateway? Its devices will be briefly unavailable.","f_model":"Gateway model","f_entity":"Gateway entity (connectivity binary_sensor, or any entity of the gateway)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none to turn off)","f_entity_update":"Firmware update (update)","f_entity_version":"Firmware version (sensor)","f_entity_devices":"Devices count (sensor, optional)","f_entity_restart":"Restart (button)","f_color":"LED colour","f_show_devices":"Show the device tiles"},"cs":{"name":"Brána chytré domácnosti","online":"Online","offline":"Offline","unavailable":"Nedostupné","update":"Aktualizace","devices":"Zařízení","devices_offline":"Zařízení offline","firmware":"Firmware","restart":"Restartovat","restart_confirm":"Restartovat bránu? Její zařízení budou krátce nedostupná.","f_model":"Model brány","f_entity":"Entita brány (binary_sensor připojení nebo libovolná entita brány)","f_integration":"Integrace (overkiz, hue, netatmo, zwave_js…; none pro vypnutí)","f_entity_update":"Aktualizace firmwaru (update)","f_entity_version":"Verze firmwaru (sensor)","f_entity_devices":"Počet zařízení (sensor, volitelné)","f_entity_restart":"Restart (button)","f_color":"Barva LED","f_show_devices":"Zobrazit dlaždice zařízení"},"da":{"name":"Smart home-gateway","online":"Online","offline":"Offline","unavailable":"Utilgængelig","update":"Opdatering","devices":"Enheder","devices_offline":"Enheder offline","firmware":"Firmware","restart":"Genstart","restart_confirm":"Genstart gatewayen? Dens enheder vil være utilgængelige et øjeblik.","f_model":"Gatewaymodel","f_entity":"Gateway-entitet (forbindelses-binary_sensor eller en vilkårlig entitet fra gatewayen)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none for at slå fra)","f_entity_update":"Firmwareopdatering (update)","f_entity_version":"Firmwareversion (sensor)","f_entity_devices":"Antal enheder (sensor, valgfri)","f_entity_restart":"Genstart (button)","f_color":"LED-farve","f_show_devices":"Vis enhedsfelterne"},"de":{"name":"Smart-Home-Gateway","online":"Online","offline":"Offline","unavailable":"Nicht verfügbar","update":"Update","devices":"Geräte","devices_offline":"Geräte offline","firmware":"Firmware","restart":"Neustart","restart_confirm":"Gateway neu starten? Die Geräte sind kurz nicht erreichbar.","f_model":"Gateway-Modell","f_entity":"Gateway-Entität (Verbindungs-binary_sensor oder eine beliebige Entität des Gateways)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none zum Ausschalten)","f_entity_update":"Firmware-Update (update)","f_entity_version":"Firmware-Version (sensor)","f_entity_devices":"Anzahl der Geräte (sensor, optional)","f_entity_restart":"Neustart (button)","f_color":"LED-Farbe","f_show_devices":"Gerätekacheln anzeigen"},"es":{"name":"Pasarela domótica","online":"En línea","offline":"Sin conexión","unavailable":"No disponible","update":"Actualización","devices":"Dispositivos","devices_offline":"Dispositivos sin conexión","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"¿Reiniciar la pasarela? Sus dispositivos no estarán disponibles durante unos instantes.","f_model":"Modelo de pasarela","f_entity":"Entidad de la pasarela (binary_sensor de conectividad, o cualquier entidad de la pasarela)","f_integration":"Integración (overkiz, hue, netatmo, zwave_js…; none para desactivar)","f_entity_update":"Actualización de firmware (update)","f_entity_version":"Versión de firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Color de los LED","f_show_devices":"Mostrar las casillas de dispositivos"},"fr":{"name":"Passerelle domotique","online":"En ligne","offline":"Hors ligne","unavailable":"Indisponible","update":"Mise à jour","devices":"Appareils","devices_offline":"Appareils hors ligne","firmware":"Micrologiciel","restart":"Redémarrer","restart_confirm":"Redémarrer la passerelle ? Ses appareils seront brièvement indisponibles.","f_model":"Modèle de passerelle","f_entity":"Entité de la passerelle (binary_sensor de connectivité, ou toute entité de la passerelle)","f_integration":"Intégration (overkiz, hue, netatmo, zwave_js… ; none pour désactiver)","f_entity_update":"Mise à jour du micrologiciel (update)","f_entity_version":"Version du micrologiciel (sensor)","f_entity_devices":"Nombre d'appareils (sensor, facultatif)","f_entity_restart":"Redémarrer (button)","f_color":"Couleur des voyants","f_show_devices":"Afficher les tuiles des appareils"},"hu":{"name":"Okosotthon-átjáró","online":"Online","offline":"Offline","unavailable":"Nem elérhető","update":"Frissítés","devices":"Eszközök","devices_offline":"Offline eszközök","firmware":"Firmware","restart":"Újraindítás","restart_confirm":"Újraindítod az átjárót? Az eszközei rövid ideig nem lesznek elérhetők.","f_model":"Átjáró típusa","f_entity":"Átjáró entitás (kapcsolat binary_sensor vagy az átjáró bármely entitása)","f_integration":"Integráció (overkiz, hue, netatmo, zwave_js…; none a kikapcsoláshoz)","f_entity_update":"Firmware-frissítés (update)","f_entity_version":"Firmware-verzió (sensor)","f_entity_devices":"Eszközök száma (sensor, opcionális)","f_entity_restart":"Újraindítás (button)","f_color":"LED színe","f_show_devices":"Eszközcsempék megjelenítése"},"it":{"name":"Gateway domotico","online":"Online","offline":"Offline","unavailable":"Non disponibile","update":"Aggiornamento","devices":"Dispositivi","devices_offline":"Dispositivi offline","firmware":"Firmware","restart":"Riavvia","restart_confirm":"Riavviare il gateway? I suoi dispositivi saranno brevemente non disponibili.","f_model":"Modello del gateway","f_entity":"Entità del gateway (binary_sensor di connessione o qualsiasi entità del gateway)","f_integration":"Integrazione (overkiz, hue, netatmo, zwave_js…; none per disattivare)","f_entity_update":"Aggiornamento firmware (update)","f_entity_version":"Versione firmware (sensor)","f_entity_devices":"Numero di dispositivi (sensor, facoltativo)","f_entity_restart":"Riavvio (button)","f_color":"Colore del LED","f_show_devices":"Mostra i riquadri dei dispositivi"},"nb":{"name":"Smarthus-gateway","online":"Tilkoblet","offline":"Frakoblet","unavailable":"Utilgjengelig","update":"Oppdatering","devices":"Enheter","devices_offline":"Frakoblede enheter","firmware":"Fastvare","restart":"Start på nytt","restart_confirm":"Starte gatewayen på nytt? Enhetene blir utilgjengelige en kort stund.","f_model":"Gatewaymodell","f_entity":"Gateway-entitet (tilkoblings-binary_sensor eller en hvilken som helst entitet fra gatewayen)","f_integration":"Integrasjon (overkiz, hue, netatmo, zwave_js…; none for å slå av)","f_entity_update":"Fastvareoppdatering (update)","f_entity_version":"Fastvareversjon (sensor)","f_entity_devices":"Antall enheter (sensor, valgfritt)","f_entity_restart":"Omstart (button)","f_color":"LED-farge","f_show_devices":"Vis enhetsflisene"},"nl":{"name":"Domoticagateway","online":"Online","offline":"Offline","unavailable":"Niet beschikbaar","update":"Update","devices":"Apparaten","devices_offline":"Apparaten offline","firmware":"Firmware","restart":"Herstarten","restart_confirm":"Gateway herstarten? De apparaten zijn even niet bereikbaar.","f_model":"Gatewaymodel","f_entity":"Gateway-entiteit (verbindings-binary_sensor of een willekeurige entiteit van de gateway)","f_integration":"Integratie (overkiz, hue, netatmo, zwave_js…; none om uit te schakelen)","f_entity_update":"Firmware-update (update)","f_entity_version":"Firmwareversie (sensor)","f_entity_devices":"Aantal apparaten (sensor, optioneel)","f_entity_restart":"Herstarten (button)","f_color":"Ledkleur","f_show_devices":"Apparaattegels tonen"},"pl":{"name":"Bramka inteligentnego domu","online":"Online","offline":"Offline","unavailable":"Niedostępna","update":"Aktualizacja","devices":"Urządzenia","devices_offline":"Urządzenia offline","firmware":"Oprogramowanie","restart":"Uruchom ponownie","restart_confirm":"Uruchomić ponownie bramkę? Jej urządzenia będą przez chwilę niedostępne.","f_model":"Model bramki","f_entity":"Encja bramki (binary_sensor połączenia lub dowolna encja bramki)","f_integration":"Integracja (overkiz, hue, netatmo, zwave_js…; none, aby wyłączyć)","f_entity_update":"Aktualizacja oprogramowania (update)","f_entity_version":"Wersja oprogramowania (sensor)","f_entity_devices":"Liczba urządzeń (sensor, opcjonalnie)","f_entity_restart":"Ponowne uruchomienie (button)","f_color":"Kolor diody LED","f_show_devices":"Pokaż kafelki urządzeń"},"pt-BR":{"name":"Gateway de automação","online":"Online","offline":"Offline","unavailable":"Indisponível","update":"Atualização","devices":"Dispositivos","devices_offline":"Dispositivos offline","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"Reiniciar o gateway? Seus dispositivos ficarão indisponíveis por alguns instantes.","f_model":"Modelo do gateway","f_entity":"Entidade do gateway (binary_sensor de conectividade, ou qualquer entidade do gateway)","f_integration":"Integração (overkiz, hue, netatmo, zwave_js…; none para desativar)","f_entity_update":"Atualização de firmware (update)","f_entity_version":"Versão do firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Cor dos LEDs","f_show_devices":"Mostrar os blocos de dispositivos"},"pt-PT":{"name":"Gateway domótico","online":"Online","offline":"Offline","unavailable":"Indisponível","update":"Atualização","devices":"Dispositivos","devices_offline":"Dispositivos offline","firmware":"Firmware","restart":"Reiniciar","restart_confirm":"Reiniciar o gateway? Os seus dispositivos ficarão indisponíveis por instantes.","f_model":"Modelo do gateway","f_entity":"Entidade do gateway (binary_sensor de conectividade, ou qualquer entidade do gateway)","f_integration":"Integração (overkiz, hue, netatmo, zwave_js…; none para desativar)","f_entity_update":"Atualização de firmware (update)","f_entity_version":"Versão do firmware (sensor)","f_entity_devices":"Número de dispositivos (sensor, opcional)","f_entity_restart":"Reiniciar (button)","f_color":"Cor dos LED","f_show_devices":"Mostrar os mosaicos de dispositivos"},"ro":{"name":"Gateway casă inteligentă","online":"Online","offline":"Offline","unavailable":"Indisponibil","update":"Actualizare","devices":"Dispozitive","devices_offline":"Dispozitive offline","firmware":"Firmware","restart":"Repornire","restart_confirm":"Reporniți gateway-ul? Dispozitivele sale vor fi indisponibile pentru scurt timp.","f_model":"Model gateway","f_entity":"Entitatea gateway-ului (binary_sensor de conexiune sau orice entitate a gateway-ului)","f_integration":"Integrare (overkiz, hue, netatmo, zwave_js…; none pentru dezactivare)","f_entity_update":"Actualizare firmware (update)","f_entity_version":"Versiune firmware (sensor)","f_entity_devices":"Număr de dispozitive (sensor, opțional)","f_entity_restart":"Repornire (button)","f_color":"Culoare LED","f_show_devices":"Afișează plăcile dispozitivelor"},"ru":{"name":"Шлюз умного дома","online":"В сети","offline":"Не в сети","unavailable":"Недоступно","update":"Обновление","devices":"Устройства","devices_offline":"Устройства не в сети","firmware":"Прошивка","restart":"Перезагрузить","restart_confirm":"Перезагрузить шлюз? Его устройства ненадолго станут недоступны.","f_model":"Модель шлюза","f_entity":"Сущность шлюза (binary_sensor подключения или любая сущность шлюза)","f_integration":"Интеграция (overkiz, hue, netatmo, zwave_js…; none — отключить)","f_entity_update":"Обновление прошивки (update)","f_entity_version":"Версия прошивки (sensor)","f_entity_devices":"Число устройств (sensor, необязательно)","f_entity_restart":"Перезагрузка (button)","f_color":"Цвет индикаторов","f_show_devices":"Показывать плитки устройств"},"sr":{"name":"Гејтвеј за кућну аутоматизацију","online":"На мрежи","offline":"Ван мреже","unavailable":"Недоступно","update":"Ажурирање","devices":"Уређаји","devices_offline":"Уређаји ван мреже","firmware":"Фирмвер","restart":"Поново покрени","restart_confirm":"Поново покренути гејтвеј? Његови уређаји ће накратко бити недоступни.","f_model":"Модел гејтвеја","f_entity":"Ентитет гејтвеја (binary_sensor повезаности или било који ентитет гејтвеја)","f_integration":"Интеграција (overkiz, hue, netatmo, zwave_js…; none за искључивање)","f_entity_update":"Ажурирање фирмвера (update)","f_entity_version":"Верзија фирмвера (сензор)","f_entity_devices":"Број уређаја (сензор, опционо)","f_entity_restart":"Поновно покретање (дугме)","f_color":"Боја LED-а","f_show_devices":"Прикажи плочице уређаја"},"sr-Latn":{"name":"Gejtvej za kućnu automatizaciju","online":"Na mreži","offline":"Van mreže","unavailable":"Nedostupno","update":"Ažuriranje","devices":"Uređaji","devices_offline":"Uređaji van mreže","firmware":"Firmver","restart":"Ponovo pokreni","restart_confirm":"Ponovo pokrenuti gejtvej? Njegovi uređaji će nakratko biti nedostupni.","f_model":"Model gejtveja","f_entity":"Entitet gejtveja (binary_sensor povezanosti ili bilo koji entitet gejtveja)","f_integration":"Integracija (overkiz, hue, netatmo, zwave_js…; none za isključivanje)","f_entity_update":"Ažuriranje firmvera (update)","f_entity_version":"Verzija firmvera (senzor)","f_entity_devices":"Broj uređaja (senzor, opciono)","f_entity_restart":"Ponovno pokretanje (dugme)","f_color":"Boja LED-a","f_show_devices":"Prikaži pločice uređaja"},"sv":{"name":"Hemautomationsgateway","online":"Online","offline":"Offline","unavailable":"Ej tillgänglig","update":"Uppdatering","devices":"Enheter","devices_offline":"Enheter offline","firmware":"Firmware","restart":"Starta om","restart_confirm":"Starta om gatewayen? Dess enheter blir otillgängliga en kort stund.","f_model":"Gatewaymodell","f_entity":"Gatewayens entitet (binary_sensor för anslutning, eller valfri entitet från gatewayen)","f_integration":"Integration (overkiz, hue, netatmo, zwave_js…; none för att stänga av)","f_entity_update":"Firmwareuppdatering (update)","f_entity_version":"Firmwareversion (sensor)","f_entity_devices":"Antal enheter (sensor, valfritt)","f_entity_restart":"Starta om (button)","f_color":"Lampornas färg","f_show_devices":"Visa enhetsrutorna"},"tr":{"name":"Akıllı ev ağ geçidi","online":"Çevrimiçi","offline":"Çevrimdışı","unavailable":"Kullanılamıyor","update":"Güncelleme","devices":"Cihazlar","devices_offline":"Çevrimdışı cihazlar","firmware":"Yazılım (firmware)","restart":"Yeniden başlat","restart_confirm":"Ağ geçidi yeniden başlatılsın mı? Bağlı cihazlar kısa süreliğine ulaşılamayacak.","f_model":"Ağ geçidi modeli","f_entity":"Ağ geçidi varlığı (connectivity binary_sensor veya herhangi bir varlığı)","f_integration":"Entegrasyon (overkiz, hue, netatmo, zwave_js…; kapatmak için none)","f_entity_update":"Yazılım güncellemesi (update)","f_entity_version":"Yazılım sürümü (sensor)","f_entity_devices":"Cihaz sayısı (sensor, isteğe bağlı)","f_entity_restart":"Yeniden başlat (button)","f_color":"LED rengi","f_show_devices":"Cihaz kutucuklarını göster"},"uk":{"name":"Шлюз розумного дому","online":"У мережі","offline":"Не в мережі","unavailable":"Недоступно","update":"Оновлення","devices":"Пристрої","devices_offline":"Пристрої не в мережі","firmware":"Прошивка","restart":"Перезавантажити","restart_confirm":"Перезавантажити шлюз? Його пристрої ненадовго стануть недоступними.","f_model":"Модель шлюзу","f_entity":"Сутність шлюзу (binary_sensor підключення або будь-яка сутність шлюзу)","f_integration":"Інтеграція (overkiz, hue, netatmo, zwave_js…; none — вимкнути)","f_entity_update":"Оновлення прошивки (update)","f_entity_version":"Версія прошивки (sensor)","f_entity_devices":"Кількість пристроїв (sensor, необов’язково)","f_entity_restart":"Перезавантаження (button)","f_color":"Колір індикаторів","f_show_devices":"Показувати плитки пристроїв"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* Chaque modèle : photo détourée (pw × ph = repère de la photo), intégration Home Assistant par défaut, couleur des voyants,
     voyants (x, y en px de la photo), bande lumineuse (strip, polyligne), anneau (ring : cx, cy, r), lueur interne (glow : cx, cy, rx, ry). */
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
  const ALIAS = { tahomaswitch: 'tahoma_switch', switch: 'tahoma_switch', somfy: 'tahoma_switch', tahomapremium: 'tahoma', hue: 'hue_bridge', huebridge: 'hue_bridge', philipshue: 'hue_bridge', legrand: 'legrand_control', control: 'legrand_control', legrandcontrol: 'legrand_control', netatmo: 'legrand_control', legrandmobile: 'legrand_control_mobile', controlmobile: 'legrand_control_mobile', bubendorff: 'idiamant', zwave: 'zwave_stick', zstick: 'zwave_stick', zstick7: 'zwave_stick', aeotec: 'zwave_stick', zwavejs: 'zwave_stick' };
  const modelKey = (m) => { const k = String(m || '').toLowerCase(); if (MODELS[k]) return k; return ALIAS[k.replace(/[^a-z0-9]/g, '')] || 'tahoma_switch'; };

  const CSS = `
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
    _model() { return MODELS[modelKey(this._c.model)]; }
    _integration() { const v = this._c.integration; return v === false || v === 'none' ? '' : String(v || this._model().integration || ''); }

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
      if (c.entity) {
        const s = this._st(c.entity);
        if (!s) return 'unavailable';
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
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="gwtitle"></div><div class="badge" id="gwbadge"></div></div>
        ${SVG(this._c.name || m.label, m)}
        <div class="ctrls hide" id="gwctrls"><button data-k="restart"><ha-icon icon="mdi:restart"></ha-icon><span></span></button></div>
        <div class="tiles">
          <div class="tile hide" data-k="devices"><div class="l"><ha-icon icon="mdi:devices"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="devices_offline"><div class="l"><ha-icon icon="mdi:lan-disconnect"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="firmware"><div class="l"><ha-icon icon="mdi:chip"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_update));
      const tgt = { devices: () => this._c.entity_devices, devices_offline: () => this._c.entity_devices, firmware: () => this._c.entity_update || this._c.entity_version };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(tgt[el.dataset.k]())));
      root.querySelector('#gwctrls button').addEventListener('click', (e) => {
        e.stopPropagation(); const c = this._c;
        if (!c.entity_restart || !this._hass) return;
        const scr = c.entity_restart.split('.')[0] === 'script';
        window.applianceConfirm(this, { action: 'toggle', confirmation: { text: this._t('restart_confirm') } }, () =>
          this._hass.callService(scr ? 'script' : 'button', scr ? 'turn_on' : 'press', { entity_id: c.entity_restart }));
      });
      this._root = root; this._built = true;
    }

    _render() {
      if (!this._built || this._mk !== modelKey(this._c.model)) this._build();
      const c = this._c, r = this._root, card = this._card, m = this._model();
      const dev = this._devices(), st = this._state(dev);

      // activité : un appareil de l'intégration vient de changer d'état -> salve d'ondes et voyants qui clignotent
      let last = 0; dev.ids.forEach((i) => { const s = this._hass.states[i]; const t = s && this._ok(s) ? Date.parse(s.last_changed) : NaN; if (t > last) last = t; });
      if (this._lastAct != null && last > this._lastAct && st === 'online' && c.animations !== false) {
        this._txUntil = Date.now() + 1600; clearTimeout(this._txT);
        this._txT = setTimeout(() => this._card && this._card.classList.remove('tx'), 1650);
      }
      this._lastAct = last;

      const upS = this._st(c.entity_update), upd = this._ok(upS) && String(upS.state) === 'on';
      const tx = this._txUntil && Date.now() < this._txUntil;
      card.className = `${st}${upd ? ' upd' : ''}${tx ? ' tx' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      card.style.setProperty('--gw-c', c.color || m.color);

      r.getElementById('gwtitle').textContent = c.name || m.label;
      const badge = r.getElementById('gwbadge');
      badge.textContent = upd && st === 'online' ? this._l('update') : this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';

      const ctr = r.getElementById('gwctrls');
      ctr.classList.toggle('hide', !c.entity_restart || c.show_controls === false);
      ctr.querySelector('span').textContent = this._l('restart');

      // tuiles : nombre d'appareils (capteur entity_devices, sinon compté dans l'intégration), hors ligne, micrologiciel
      const loc = window.applianceLocale(c, this._hass);
      const nS = this._st(c.entity_devices), nV = nS && this._ok(nS) ? parseFloat(String(nS.state).replace(',', '.')) : NaN;
      const total = isFinite(nV) ? nV : dev.total;
      const showDev = c.show_devices !== false && (isFinite(nV) || dev.total > 0);
      const verS = this._st(c.entity_version), ua = (upS && upS.attributes) || {};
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
        this._form.addEventListener('value-changed', (e) => { this._c = e.detail.value; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } },
        { name: 'model', default: 'tahoma_switch', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } },
        ent('entity'), { name: 'integration', selector: { text: {} } },
        ent('entity_update', 'update'), ent('entity_version', 'sensor'), ent('entity_devices', 'sensor'), ent('entity_restart'),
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
      this._form.computeLabel = (s) => { const l = window.applianceLang(T, this._c, this._hass); return T[l][`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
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
