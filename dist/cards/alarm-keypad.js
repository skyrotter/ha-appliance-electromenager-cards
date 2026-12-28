/* Carte « Clavier d'alarme » — custom:appliance-alarm-keypad-card
 * Clavier tactile blanc (écran, cadenas, pavé numérique, touches de navigation et de fonction) qui affiche l'état de l'alarme.
 * Entité d'état : capteur texte (non actif, tempo entrée, tempo sortie, actif, actif partiel, prêt, intrusion, en anglais ou en français)
 * ou alarm_control_panel (disarmed, armed_home, armed_away, arming, pending, triggered…). L'écran du clavier n'affiche que le statut
 * et le nombre de zones ouvertes. Facultatifs : compteurs de zones ouvertes / en défaut, et jusqu'à 8 zones { name, entity, entity_fault }
 * (binary_sensor) affichées en pastilles : ouverte = orange, en défaut = rouge.
 * Lecture seule : un appui ouvre la fiche de l'entité d'état. Le dessin est entièrement vectoriel (aucune image).
 */
(() => {
  const TAG = 'appliance-alarm-keypad-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Alarm keypad","disarmed":"Not armed","ready":"Ready","armed":"Armed","armed_partial":"Armed partially","entry_delay":"Entry delay","exit_delay":"Exit delay","intrusion":"Intrusion","unavailable":"Unavailable","unknown":"Unavailable","zone_open_one":"zone open","zone_open_many":"zones open","zones_open":"Open zones","zones_fault":"Zones in fault","code_error":"Command refused","enter_code":"Enter code","f_entity_control":"Alarm panel to control (keys active)","f_entity":"Alarm status (sensor or alarm panel)","f_entity_zones_open":"Open zones count (sensor)","f_entity_zones_fault":"Zones in fault count (sensor)","f_zones":"Zones (up to 8: name, entity, entity_fault)","f_show_open":"Show the open zones tile","f_show_fault":"Show the zones in fault tile","f_show_zones":"Show the zone chips"},"cs":{"name":"Klávesnice alarmu","disarmed":"Nezajištěno","ready":"Připraveno","armed":"Zajištěno","armed_partial":"Částečně zajištěno","entry_delay":"Zpoždění vstupu","exit_delay":"Zpoždění odchodu","intrusion":"Vloupání","unavailable":"Nedostupné","unknown":"Nedostupné","zone_open_one":"zóna otevřena","zone_open_many":"zón otevřeno","zones_open":"Otevřené zóny","zones_fault":"Zóny s poruchou","code_error":"Příkaz odmítnut","enter_code":"Zadejte kód","f_entity_control":"Ovládaná ústředna alarmu (aktivní klávesy)","f_entity":"Stav alarmu (senzor nebo ústředna alarmu)","f_entity_zones_open":"Počet otevřených zón (senzor)","f_entity_zones_fault":"Počet zón s poruchou (senzor)","f_zones":"Zóny (až 8: name, entity, entity_fault)","f_show_open":"Zobrazit dlaždici otevřených zón","f_show_fault":"Zobrazit dlaždici zón s poruchou","f_show_zones":"Zobrazit štítky zón"},"da":{"name":"Alarmpanel","disarmed":"Ikke aktiveret","ready":"Klar","armed":"Aktiveret","armed_partial":"Delvist aktiveret","entry_delay":"Indgangsforsinkelse","exit_delay":"Udgangsforsinkelse","intrusion":"Indbrud","unavailable":"Utilgængelig","unknown":"Utilgængelig","zone_open_one":"zone åben","zone_open_many":"zoner åbne","zones_open":"Åbne zoner","zones_fault":"Zoner med fejl","code_error":"Kommando afvist","enter_code":"Indtast kode","f_entity_control":"Alarmcentral der skal styres (aktive taster)","f_entity":"Alarmstatus (sensor eller alarmcentral)","f_entity_zones_open":"Antal åbne zoner (sensor)","f_entity_zones_fault":"Antal zoner med fejl (sensor)","f_zones":"Zoner (op til 8: navn, entity, entity_fault)","f_show_open":"Vis feltet med åbne zoner","f_show_fault":"Vis feltet med zoner med fejl","f_show_zones":"Vis zonechips"},"de":{"name":"Alarm-Tastenfeld","disarmed":"Nicht scharf","ready":"Bereit","armed":"Scharf","armed_partial":"Teilweise scharf","entry_delay":"Eingangsverzögerung","exit_delay":"Ausgangsverzögerung","intrusion":"Einbruch","unavailable":"Nicht verfügbar","unknown":"Nicht verfügbar","zone_open_one":"Zone offen","zone_open_many":"Zonen offen","zones_open":"Offene Zonen","zones_fault":"Zonen mit Störung","code_error":"Befehl abgelehnt","enter_code":"Code eingeben","f_entity_control":"Zu steuernde Alarmzentrale (Tasten aktiv)","f_entity":"Alarmstatus (Sensor oder Alarmzentrale)","f_entity_zones_open":"Anzahl offener Zonen (Sensor)","f_entity_zones_fault":"Anzahl Zonen mit Störung (Sensor)","f_zones":"Zonen (bis zu 8: name, entity, entity_fault)","f_show_open":"Kachel Offene Zonen anzeigen","f_show_fault":"Kachel Zonen mit Störung anzeigen","f_show_zones":"Zonen-Chips anzeigen"},"es":{"name":"Teclado de alarma","disarmed":"Desactivada","ready":"Lista","armed":"Activada","armed_partial":"Activada parcialmente","entry_delay":"Retardo de entrada","exit_delay":"Retardo de salida","intrusion":"Intrusión","unavailable":"No disponible","unknown":"No disponible","zone_open_one":"zona abierta","zone_open_many":"zonas abiertas","zones_open":"Zonas abiertas","zones_fault":"Zonas en fallo","code_error":"Orden rechazada","enter_code":"Introducir el código","f_entity_control":"Panel de alarma a controlar (teclas activas)","f_entity":"Estado de la alarma (sensor o panel de alarma)","f_entity_zones_open":"Número de zonas abiertas (sensor)","f_entity_zones_fault":"Número de zonas en fallo (sensor)","f_zones":"Zonas (hasta 8: name, entity, entity_fault)","f_show_open":"Mostrar el mosaico de zonas abiertas","f_show_fault":"Mostrar el mosaico de zonas en fallo","f_show_zones":"Mostrar las etiquetas de zonas"},"fr":{"name":"Clavier d'alarme","disarmed":"Non actif","ready":"Prêt","armed":"Actif","armed_partial":"Actif partiel","entry_delay":"Tempo entrée","exit_delay":"Tempo sortie","intrusion":"Intrusion","unavailable":"Indisponible","unknown":"Indisponible","zone_open_one":"zone ouverte","zone_open_many":"zones ouvertes","zones_open":"Zones ouvertes","zones_fault":"Zones en défaut","code_error":"Commande refusée","enter_code":"Saisir le code","f_entity_control":"Centrale d'alarme à piloter (touches actives)","f_entity":"État de l'alarme (capteur ou centrale)","f_entity_zones_open":"Nombre de zones ouvertes (capteur)","f_entity_zones_fault":"Nombre de zones en défaut (capteur)","f_zones":"Zones (jusqu'à 8 : name, entity, entity_fault)","f_show_open":"Afficher la tuile zones ouvertes","f_show_fault":"Afficher la tuile zones en défaut","f_show_zones":"Afficher les pastilles de zones"},"hu":{"name":"Riasztó billentyűzet","disarmed":"Nincs élesítve","ready":"Kész","armed":"Élesítve","armed_partial":"Részlegesen élesítve","entry_delay":"Belépési késleltetés","exit_delay":"Kilépési késleltetés","intrusion":"Behatolás","unavailable":"Nem elérhető","unknown":"Nem elérhető","zone_open_one":"zóna nyitva","zone_open_many":"zóna nyitva","zones_open":"Nyitott zónák","zones_fault":"Hibás zónák","code_error":"Parancs elutasítva","enter_code":"Add meg a kódot","f_entity_control":"Vezérelt riasztóközpont (aktív billentyűk)","f_entity":"Riasztás állapota (sensor vagy riasztóközpont)","f_entity_zones_open":"Nyitott zónák száma (sensor)","f_entity_zones_fault":"Hibás zónák száma (sensor)","f_zones":"Zónák (legfeljebb 8: name, entity, entity_fault)","f_show_open":"Nyitott zónák csempe megjelenítése","f_show_fault":"Hibás zónák csempe megjelenítése","f_show_zones":"Zónajelvények megjelenítése"},"it":{"name":"Tastiera allarme","disarmed":"Disinserito","ready":"Pronto","armed":"Inserito","armed_partial":"Inserito parzialmente","entry_delay":"Ritardo di ingresso","exit_delay":"Ritardo di uscita","intrusion":"Intrusione","unavailable":"Non disponibile","unknown":"Non disponibile","zone_open_one":"zona aperta","zone_open_many":"zone aperte","zones_open":"Zone aperte","zones_fault":"Zone in guasto","code_error":"Comando rifiutato","enter_code":"Inserisci il codice","f_entity_control":"Centrale allarme da controllare (tasti attivi)","f_entity":"Stato dell'allarme (sensore o centrale allarme)","f_entity_zones_open":"Numero di zone aperte (sensore)","f_entity_zones_fault":"Numero di zone in guasto (sensore)","f_zones":"Zone (fino a 8: nome, entity, entity_fault)","f_show_open":"Mostra il riquadro zone aperte","f_show_fault":"Mostra il riquadro zone in guasto","f_show_zones":"Mostra i chip delle zone"},"nb":{"name":"Alarmtastatur","disarmed":"Ikke aktivert","ready":"Klar","armed":"Aktivert","armed_partial":"Delvis aktivert","entry_delay":"Inngangsforsinkelse","exit_delay":"Utgangsforsinkelse","intrusion":"Innbrudd","unavailable":"Utilgjengelig","unknown":"Utilgjengelig","zone_open_one":"sone åpen","zone_open_many":"soner åpne","zones_open":"Åpne soner","zones_fault":"Soner med feil","code_error":"Kommando avvist","enter_code":"Skriv inn kode","f_entity_control":"Alarmsentral som styres (aktive taster)","f_entity":"Alarmstatus (sensor eller alarmsentral)","f_entity_zones_open":"Antall åpne soner (sensor)","f_entity_zones_fault":"Antall soner med feil (sensor)","f_zones":"Soner (opptil 8: navn, entitet, entity_fault)","f_show_open":"Vis ruten for åpne soner","f_show_fault":"Vis ruten for soner med feil","f_show_zones":"Vis sonebrikkene"},"nl":{"name":"Alarmtoetsenbord","disarmed":"Niet ingeschakeld","ready":"Gereed","armed":"Ingeschakeld","armed_partial":"Gedeeltelijk ingeschakeld","entry_delay":"Ingangsvertraging","exit_delay":"Uitgangsvertraging","intrusion":"Inbraak","unavailable":"Niet beschikbaar","unknown":"Niet beschikbaar","zone_open_one":"zone open","zone_open_many":"zones open","zones_open":"Open zones","zones_fault":"Zones met storing","code_error":"Opdracht geweigerd","enter_code":"Code invoeren","f_entity_control":"Te bedienen alarmpaneel (actieve toetsen)","f_entity":"Alarmstatus (sensor of alarmpaneel)","f_entity_zones_open":"Aantal open zones (sensor)","f_entity_zones_fault":"Aantal zones met storing (sensor)","f_zones":"Zones (maximaal 8: naam, entiteit, entity_fault)","f_show_open":"Tegel open zones tonen","f_show_fault":"Tegel zones met storing tonen","f_show_zones":"Zonechips tonen"},"pl":{"name":"Klawiatura alarmu","disarmed":"Nieuzbrojony","ready":"Gotowy","armed":"Uzbrojony","armed_partial":"Uzbrojony częściowo","entry_delay":"Opóźnienie wejścia","exit_delay":"Opóźnienie wyjścia","intrusion":"Włamanie","unavailable":"Niedostępny","unknown":"Niedostępny","zone_open_one":"strefa otwarta","zone_open_many":"strefy otwarte","zones_open":"Otwarte strefy","zones_fault":"Strefy z usterką","code_error":"Polecenie odrzucone","enter_code":"Wpisz kod","f_entity_control":"Centrala alarmowa do sterowania (aktywne klawisze)","f_entity":"Stan alarmu (czujnik lub centrala alarmowa)","f_entity_zones_open":"Liczba otwartych stref (czujnik)","f_entity_zones_fault":"Liczba stref z usterką (czujnik)","f_zones":"Strefy (do 8: nazwa, encja, entity_fault)","f_show_open":"Pokaż kafelek otwartych stref","f_show_fault":"Pokaż kafelek stref z usterką","f_show_zones":"Pokaż plakietki stref"},"pt-BR":{"name":"Teclado do alarme","disarmed":"Desarmado","ready":"Pronto","armed":"Armado","armed_partial":"Armado parcialmente","entry_delay":"Retardo de entrada","exit_delay":"Retardo de saída","intrusion":"Intrusão","unavailable":"Indisponível","unknown":"Indisponível","zone_open_one":"zona aberta","zone_open_many":"zonas abertas","zones_open":"Zonas abertas","zones_fault":"Zonas em falha","code_error":"Comando recusado","enter_code":"Digite o código","f_entity_control":"Central de alarme a controlar (teclas ativas)","f_entity":"Estado do alarme (sensor ou central)","f_entity_zones_open":"Contador de zonas abertas (sensor)","f_entity_zones_fault":"Contador de zonas em falha (sensor)","f_zones":"Zonas (até 8: nome, entidade, entity_fault)","f_show_open":"Mostrar o bloco de zonas abertas","f_show_fault":"Mostrar o bloco de zonas em falha","f_show_zones":"Mostrar os chips das zonas"},"pt-PT":{"name":"Teclado do alarme","disarmed":"Desarmado","ready":"Pronto","armed":"Armado","armed_partial":"Armado parcialmente","entry_delay":"Atraso de entrada","exit_delay":"Atraso de saída","intrusion":"Intrusão","unavailable":"Indisponível","unknown":"Indisponível","zone_open_one":"zona aberta","zone_open_many":"zonas abertas","zones_open":"Zonas abertas","zones_fault":"Zonas em falha","code_error":"Comando recusado","enter_code":"Introduza o código","f_entity_control":"Central de alarme a controlar (teclas ativas)","f_entity":"Estado do alarme (sensor ou central)","f_entity_zones_open":"Contador de zonas abertas (sensor)","f_entity_zones_fault":"Contador de zonas em falha (sensor)","f_zones":"Zonas (até 8: nome, entidade, entity_fault)","f_show_open":"Mostrar o bloco de zonas abertas","f_show_fault":"Mostrar o bloco de zonas em falha","f_show_zones":"Mostrar os ícones das zonas"},"ro":{"name":"Tastatură alarmă","disarmed":"Nearmat","ready":"Gata","armed":"Armat","armed_partial":"Armat parțial","entry_delay":"Întârziere la intrare","exit_delay":"Întârziere la ieșire","intrusion":"Intruziune","unavailable":"Indisponibil","unknown":"Indisponibil","zone_open_one":"zonă deschisă","zone_open_many":"zone deschise","zones_open":"Zone deschise","zones_fault":"Zone în defect","code_error":"Comandă refuzată","enter_code":"Introdu codul","f_entity_control":"Panou de alarmă de comandat (taste active)","f_entity":"Starea alarmei (senzor sau panou de alarmă)","f_entity_zones_open":"Număr de zone deschise (senzor)","f_entity_zones_fault":"Număr de zone în defect (senzor)","f_zones":"Zone (până la 8: nume, entity, entity_fault)","f_show_open":"Afișează placa zonelor deschise","f_show_fault":"Afișează placa zonelor în defect","f_show_zones":"Afișează etichetele zonelor"},"ru":{"name":"Клавиатура сигнализации","disarmed":"Снята с охраны","ready":"Готова","armed":"Под охраной","armed_partial":"Частичная охрана","entry_delay":"Задержка на вход","exit_delay":"Задержка на выход","intrusion":"Тревога (вторжение)","unavailable":"Недоступно","unknown":"Недоступно","zone_open_one":"зона открыта","zone_open_many":"зон открыто","zones_open":"Открытые зоны","zones_fault":"Зоны с ошибкой","code_error":"Команда отклонена","enter_code":"Введите код","f_entity_control":"Панель сигнализации для управления (активные кнопки)","f_entity":"Статус сигнализации (sensor или alarm_control_panel)","f_entity_zones_open":"Число открытых зон (сенсор)","f_entity_zones_fault":"Число зон с ошибкой (сенсор)","f_zones":"Зоны (до 8: name, entity, entity_fault)","f_show_open":"Показать плитку открытых зон","f_show_fault":"Показать плитку зон с ошибкой","f_show_zones":"Показать значки зон"},"sr":{"name":"Тастатура аларма","disarmed":"Није активиран","ready":"Спремно","armed":"Активиран","armed_partial":"Делимично активиран","entry_delay":"Одлагање при уласку","exit_delay":"Одлагање при изласку","intrusion":"Провала","unavailable":"Недоступно","unknown":"Недоступно","zone_open_one":"зона отворена","zone_open_many":"зоне отворене","zones_open":"Отворене зоне","zones_fault":"Зоне у квару","code_error":"Команда одбијена","enter_code":"Унесите шифру","f_entity_control":"Алармна централа којом се управља (тастери активни)","f_entity":"Статус аларма (сензор или алармна централа)","f_entity_zones_open":"Број отворених зона (сензор)","f_entity_zones_fault":"Број зона у квару (сензор)","f_zones":"Зоне (до 8: name, entity, entity_fault)","f_show_open":"Прикажи плочицу отворених зона","f_show_fault":"Прикажи плочицу зона у квару","f_show_zones":"Прикажи ознаке зона"},"sr-Latn":{"name":"Tastatura alarma","disarmed":"Nije aktiviran","ready":"Spremno","armed":"Aktiviran","armed_partial":"Delimično aktiviran","entry_delay":"Odlaganje pri ulasku","exit_delay":"Odlaganje pri izlasku","intrusion":"Provala","unavailable":"Nedostupno","unknown":"Nedostupno","zone_open_one":"zona otvorena","zone_open_many":"zone otvorene","zones_open":"Otvorene zone","zones_fault":"Zone u kvaru","code_error":"Komanda odbijena","enter_code":"Unesite šifru","f_entity_control":"Alarmna centrala kojom se upravlja (tasteri aktivni)","f_entity":"Status alarma (senzor ili alarmna centrala)","f_entity_zones_open":"Broj otvorenih zona (senzor)","f_entity_zones_fault":"Broj zona u kvaru (senzor)","f_zones":"Zone (do 8: name, entity, entity_fault)","f_show_open":"Prikaži pločicu otvorenih zona","f_show_fault":"Prikaži pločicu zona u kvaru","f_show_zones":"Prikaži oznake zona"},"sv":{"name":"Larmpanel","disarmed":"Ej larmad","ready":"Redo","armed":"Larmad","armed_partial":"Delvis larmad","entry_delay":"Ingångsfördröjning","exit_delay":"Utgångsfördröjning","intrusion":"Intrång","unavailable":"Otillgänglig","unknown":"Otillgänglig","zone_open_one":"zon öppen","zone_open_many":"zoner öppna","zones_open":"Öppna zoner","zones_fault":"Zoner med fel","code_error":"Kommandot nekades","enter_code":"Ange kod","f_entity_control":"Larmpanel att styra (tangenter aktiva)","f_entity":"Larmstatus (sensor eller larmpanel)","f_entity_zones_open":"Antal öppna zoner (sensor)","f_entity_zones_fault":"Antal zoner med fel (sensor)","f_zones":"Zoner (upp till 8: name, entity, entity_fault)","f_show_open":"Visa brickan för öppna zoner","f_show_fault":"Visa brickan för zoner med fel","f_show_zones":"Visa zonchips"},"tr":{"name":"Alarm tuş takımı","disarmed":"Kurulu değil","ready":"Hazır","armed":"Kurulu","armed_partial":"Kısmen kurulu","entry_delay":"Giriş gecikmesi","exit_delay":"Çıkış gecikmesi","intrusion":"İhlal","unavailable":"Kullanılamıyor","unknown":"Kullanılamıyor","zone_open_one":"bölge açık","zone_open_many":"bölge açık","zones_open":"Açık bölgeler","zones_fault":"Arızalı bölgeler","code_error":"Komut reddedildi","enter_code":"Kodu girin","f_entity_control":"Kontrol edilecek alarm paneli (tuşlar aktif)","f_entity":"Alarm durumu (sensör veya alarm paneli)","f_entity_zones_open":"Açık bölge sayısı (sensör)","f_entity_zones_fault":"Arızalı bölge sayısı (sensör)","f_zones":"Bölgeler (en fazla 8: name, entity, entity_fault)","f_show_open":"Açık bölgeler kutucuğunu göster","f_show_fault":"Arızalı bölgeler kutucuğunu göster","f_show_zones":"Bölge çiplerini göster"},"uk":{"name":"Клавіатура сигналізації","disarmed":"Не поставлено на охорону","ready":"Готово","armed":"На охороні","armed_partial":"Частково на охороні","entry_delay":"Затримка на вхід","exit_delay":"Затримка на вихід","intrusion":"Вторгнення","unavailable":"Недоступно","unknown":"Недоступно","zone_open_one":"зона відкрита","zone_open_many":"зон відкрито","zones_open":"Відкриті зони","zones_fault":"Зони з несправністю","code_error":"Команду відхилено","enter_code":"Введіть код","f_entity_control":"Панель сигналізації для керування (активні клавіші)","f_entity":"Стан сигналізації (датчик або панель сигналізації)","f_entity_zones_open":"Кількість відкритих зон (датчик)","f_entity_zones_fault":"Кількість зон з несправністю (датчик)","f_zones":"Зони (до 8: name, entity, entity_fault)","f_show_open":"Показувати плитку відкритих зон","f_show_fault":"Показувати плитку зон з несправністю","f_show_zones":"Показувати мітки зон"}};

  const CSS = `
:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--ak-ok:var(--appliance-ok-color,#43a047);--ak-warn:var(--appliance-warn-color,#ffa000);--ak-alert:var(--appliance-alert-color,#e53935);--ak-cold:var(--appliance-cold-color,#4a90d9);--ak-c:var(--ak-ok)}
ha-card.armed{--ak-c:var(--ak-cold)}ha-card.armed_partial,ha-card.entry_delay,ha-card.exit_delay{--ak-c:var(--ak-warn)}ha-card.intrusion{--ak-c:var(--ak-alert)}ha-card.unavailable,ha-card.unknown{--ak-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--ak-c) 22%,transparent);color:var(--ak-c)}
svg{display:block;width:100%;max-width:calc(220px * var(--illus-scale,1));height:auto;margin:8px auto 0;cursor:pointer;overflow:visible}
.zones{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:8px}.zones:empty{display:none}
.zone{display:flex;align-items:center;gap:4px;font-size:11px;padding:3px 9px;border-radius:12px;background:var(--ac-tile-bg,rgba(127,127,127,.09));color:var(--secondary-text-color);cursor:pointer}
.zone ha-icon{--mdc-icon-size:13px}.zone.open{color:var(--ak-warn);background:color-mix(in srgb,var(--ak-warn) 18%,transparent)}.zone.fault{color:var(--ak-alert);background:color-mix(in srgb,var(--ak-alert) 18%,transparent)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}
.tile.hide{display:none}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.warn .v{color:var(--ak-warn)}.tile.bad .v{color:var(--ak-alert)}
/* ---- illustration ---- */
.scr-t{font:600 13px/1 system-ui,sans-serif;fill:var(--ak-c)}.scr-s{font:500 9.5px/1 system-ui,sans-serif;fill:#5b6570}
.lk-on{opacity:.25}.lk-off{opacity:.25}
.armed .lk-on,.armed_partial .lk-on,.exit_delay .lk-on,.entry_delay .lk-on,.intrusion .lk-on,.disarmed .lk-off,.ready .lk-off{opacity:1}
.armed_partial .lk-off,.exit_delay .lk-off{opacity:.25}
.glow{fill:var(--ak-c);opacity:0}.intrusion .glow{animation:akp 1s ease-in-out infinite}.entry_delay .glow,.exit_delay .glow{animation:akp 1.6s ease-in-out infinite}
.armed .glow,.armed_partial .glow{opacity:.1}
.key{pointer-events:none}.live .key{cursor:pointer;pointer-events:all}.key rect.hit{fill:transparent}.live .key:active rect.hit{fill:rgba(127,127,127,.2)}
.live .key.na{pointer-events:none;opacity:.35}
.scr-t.err{fill:var(--ak-alert)}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important}
@keyframes akp{0%,100%{opacity:.04}50%{opacity:.32}}
`;

  // ---- dessin du clavier (viewBox 200 × 280) ----
  const KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['×', ''], ['0', ''], ['↵', '']];
  const SVG = () => {
    let k = '';
    KEYS.forEach(([n, l], i) => {
      const x = 50 + (i % 3) * 50, y = 138 + Math.floor(i / 3) * 28;
      k += `<g class="key" data-k="${n === '×' ? 'clear' : n === '↵' ? 'enter' : n}"><rect class="hit" x="${x - 22}" y="${y - 20}" width="44" height="27" rx="6"/>`
        + `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="17" fill="#3a4450">${n}</text>`
        + (l ? `<text x="${x}" y="${y + 8}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="5.5" fill="#8a929a">${l}</text>` : '') + '</g>';
    });
    const nav = [['M-4 0h8M-1.5-3L-4 0l2.5 3', 56], ['M0 4v-8M-3-1.5L0-4l3 2.5', 90], ['M0-4v8M-3 1.5L0 4l3-2.5', 124], ['M-4 0h8M1.5-3L4 0l-2.5 3', 158]]
      .map(([d, x]) => `<circle cx="${x - 6}" cy="244" r="10" fill="#1f2a36"/><path d="${d}" transform="translate(${x - 6} 244)" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    const fn = ['Stay', 'Force', 'Memory', 'Bypass'].map((t, i) => `<text x="${34 + i * 44}" y="276" text-anchor="middle" font-family="system-ui,sans-serif" font-size="6" fill="#4a5560">${t}</text>`).join('');
    return `<defs><linearGradient id="akbody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e9ec"/></linearGradient></defs>
      <g id="akbg"><rect x="4" y="2" width="192" height="276" rx="16" fill="url(#akbody)" stroke="#cfd4d9" stroke-width="2"/>
      <rect x="14" y="12" width="172" height="76" rx="3" fill="#fff" stroke="#e2e5e8"/>
      <rect class="glow" x="14" y="12" width="172" height="76" rx="3"/>
      <text class="scr-t" id="aktitle" x="100" y="44" text-anchor="middle"></text><text class="scr-s" id="aksub" x="100" y="64" text-anchor="middle"></text></g>
      <g class="key" data-k="arm"><rect class="hit" x="30" y="90" width="42" height="26" rx="6"/><g class="lk-on"><rect x="43" y="100" width="14" height="11" rx="2" fill="#b3194d"/><path d="M46 100v-4a4 4 0 0 1 8 0v4" stroke="#b3194d" stroke-width="2.6" fill="none"/></g></g>
      <g class="key" data-k="disarm"><rect class="hit" x="79" y="90" width="42" height="26" rx="6"/><g class="lk-off"><rect x="93" y="100" width="14" height="11" rx="2" fill="#1fa64a"/><path d="M96 100v-4a4 4 0 0 1 8 0" stroke="#1fa64a" stroke-width="2.6" fill="none"/></g></g>
      <rect x="143" y="93" width="11" height="15" rx="2" fill="none" stroke="#7d8791" stroke-width="1.5"/><rect x="147" y="97" width="11" height="15" rx="2" fill="#fff" stroke="#7d8791" stroke-width="1.5"/>
      ${k}${nav}
      <rect x="10" y="252" width="180" height="24" rx="0" fill="#c9cdd2" opacity=".55"/>${fn}<g class="key" data-k="stay"><rect class="hit" x="12" y="252" width="44" height="26" rx="4"/></g>`;
  };

  // état de l'alarme → clé unique, d'après le texte du capteur ou l'état d'un alarm_control_panel
  const norm = (raw) => {
    const r = String(raw).toLowerCase().replace(/[_-]+/g, ' ').trim();
    if (/^(unavailable|unknown|none|)$/.test(r)) return r === 'unavailable' ? 'unavailable' : 'unknown';
    if (/intrusion|trigger|d[eé]clench|alarm$/.test(r)) return 'intrusion';
    if (/entry|entr[eé]e|pending/.test(r)) return 'entry_delay';
    if (/exit|sortie|arming/.test(r)) return 'exit_delay';
    if (/not armed|disarm|inactive|non actif|d[eé]sarm|^off$/.test(r)) return 'disarmed';
    if (/partial|partiel|home|night|nuit|vacation|custom|stay/.test(r)) return 'armed_partial';
    if (/armed|away|actif|^on$/.test(r)) return 'armed';
    if (/ready|pr[eê]t/.test(r)) return 'ready';
    return 'unknown';
  };

  const TILES = [['open', 'mdi:door-open', 'show_open'], ['fault', 'mdi:alert-circle-outline', 'show_fault']];

  class ApplianceAlarmKeypadCard extends HTMLElement {
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => i.startsWith('alarm_control_panel.')) || ids.find((i) => /^sensor\..*alarm/.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object' || !c.entity) throw new Error('entity is required');
      this._c = { show_status: true, show_open: true, show_fault: true, show_zones: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _on(s) { return this._ok(s) && /^(on|open|detected|true)$/i.test(String(s.state)); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // centrale pilotée : entity_control, sinon entity si c'est déjà une alarm_control_panel
    _ctl() { const c = this._c; return c.entity_control || (/^alarm_control_panel\./.test(c.entity) ? c.entity : ''); }
    // mode d'armement pris en charge par la centrale (supported_features : ARM_HOME 1, ARM_AWAY 2) ; sans l'attribut, on suppose que oui
    _can(svc) {
      const bit = { alarm_arm_home: 1, alarm_arm_away: 2 }[svc]; if (!bit) return true;
      const f = Number(((this._st(this._ctl()) || {}).attributes || {}).supported_features);
      return !Number.isFinite(f) || (f & bit) !== 0;
    }
    // saisie du code sur le pavé : chiffres affichés masqués sur l'écran, effacés après 10 s d'inactivité ou après l'envoi
    _press(k) {
      const ctl = this._ctl(); if (!ctl || !this._hass) return;
      clearTimeout(this._tb); this._msg = '';
      if (/^\d$/.test(k)) { this._buf = ((this._buf || '') + k).slice(0, 8); }
      else if (k === 'clear') this._buf = '';
      else {
        const st = norm((this._st(this._c.entity) || {}).state), code = this._buf || undefined;
        const svc = k === 'arm' ? 'alarm_arm_away' : k === 'stay' ? 'alarm_arm_home' : k === 'disarm' ? 'alarm_disarm' : st === 'disarmed' || st === 'ready' ? 'alarm_arm_away' : 'alarm_disarm';
        if (!this._can(svc)) { if (this._buf) this._tb = setTimeout(() => { this._buf = ''; this._render(); }, 10000); this._render(); return; } // mode absent de la centrale : pas d'appel (sinon faux « code erroné »), le code saisi est gardé
        this._buf = '';
        Promise.resolve(this._hass.callService('alarm_control_panel', svc, { entity_id: ctl, ...(code ? { code } : {}) }))
          .catch(() => { this._msg = this._t('code_error'); this._render(); this._tb = setTimeout(() => { this._msg = ''; this._render(); }, 3000); });
      }
      if (this._buf) this._tb = setTimeout(() => { this._buf = ''; this._render(); }, 10000);
      this._render();
    }
    // carte retirée de la page : on efface le code à moitié saisi (et le message) pour qu'il ne réapparaisse pas
    disconnectedCallback() { clearTimeout(this._tb); this._buf = ''; this._msg = ''; if (this._built && this._hass) this._render(); }
    _zones() { return (Array.isArray(this._c.zones) ? this._c.zones : []).filter((z) => z && (z.entity || z.entity_fault)).slice(0, 8); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="aktt"></div><div class="badge" id="akbadge"></div></div>
        <svg viewBox="0 0 200 282" role="img" aria-label="${(this._c.name || this._t('name')).replace(/"/g, '')}">${SVG()}</svg>
        <div class="zones" id="akzones"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      // le fond du clavier ouvre la fiche de l'entité ; les touches (data-k) pilotent l'alarme quand une centrale est configurée
      window.applianceBindIllus(this, root.getElementById('akbg'), () => this._more(this._c.entity));
      root.querySelectorAll('.key').forEach((el) => el.addEventListener('click', () => this._press(el.dataset.k)));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ open: this._c.entity_zones_open, fault: this._c.entity_zones_fault }[el.dataset.k] || this._c.entity)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // nombre : capteur dédié s'il existe, sinon décompte des zones configurées
    _count(id, zones, key) {
      const s = this._st(id), v = this._ok(s) ? parseInt(String(s.state), 10) : NaN;
      if (isFinite(v)) return v;
      if (id) return null;
      return zones.length ? zones.filter((z) => this._on(this._st(z[key]))).length : null;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity), zones = this._zones();
      const st = norm(s ? s.state : 'unavailable'), nOpen = this._count(c.entity_zones_open, zones, 'entity'), nFault = this._count(c.entity_zones_fault, zones, 'entity_fault');
      card.className = `${st}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('aktt').textContent = c.name || this._t('name');
      const badge = r.getElementById('akbadge'); badge.textContent = this._l(st); badge.style.display = c.show_status === false ? 'none' : '';
      // écran du clavier : statut + nombre de zones ouvertes
      const ti = r.getElementById('aktitle'), sub = r.getElementById('aksub');
      card.classList.toggle('live', !!this._ctl());
      // touches d'armement non prises en charge par la centrale : grisées et inactives
      r.querySelector('.key[data-k="arm"]').classList.toggle('na', !this._can('alarm_arm_away'));
      r.querySelector('.key[data-k="stay"]').classList.toggle('na', !this._can('alarm_arm_home'));
      ti.classList.toggle('err', !!this._msg);
      ti.textContent = this._msg || (this._buf ? '•'.repeat(this._buf.length) : this._l(st));
      sub.textContent = this._msg || this._buf ? (this._buf ? this._t('enter_code') : '') : nOpen == null ? '' : `${nOpen} ${this._t(nOpen === 1 ? 'zone_open_one' : 'zone_open_many')}`;
      // pastilles de zones
      const zEl = r.getElementById('akzones'); zEl.replaceChildren();
      if (c.show_zones !== false) zones.forEach((z) => {
        const fault = this._on(this._st(z.entity_fault)), open = this._on(this._st(z.entity));
        const el = document.createElement('div'); el.className = `zone${fault ? ' fault' : open ? ' open' : ''}`;
        const ic = document.createElement('ha-icon'); ic.setAttribute('icon', fault ? 'mdi:alert-circle' : open ? 'mdi:door-open' : 'mdi:shield-check-outline');
        el.append(ic, z.name || z.entity || z.entity_fault);
        el.addEventListener('click', () => this._more(fault ? z.entity_fault : z.entity || z.entity_fault));
        zEl.appendChild(el);
      });
      const V = { open: [nOpen, nOpen > 0 ? 'warn' : ''], fault: [nFault, nFault > 0 ? 'bad' : ''] };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [v, cls] = V[k];
        el.classList.toggle('hide', v == null || c[opt] === false); el.classList.toggle('warn', cls === 'warn'); el.classList.toggle('bad', cls === 'bad');
        el.querySelector('.lbl').textContent = this._l(k === 'open' ? 'zones_open' : 'zones_fault'); el.querySelector('.v').textContent = v == null ? '' : String(v);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceAlarmKeypadCard);

  /* ---- éditeur visuel ---- */
  class ApplianceAlarmKeypadCardEditor extends HTMLElement {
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
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { name: 'entity', required: true, selector: { entity: { domain: ['sensor', 'alarm_control_panel', 'input_select', 'select'] } } },
        { name: 'entity_control', selector: { entity: { domain: 'alarm_control_panel' } } },
        { name: 'entity_zones_open', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_zones_fault', selector: { entity: { domain: 'sensor' } } },
        { name: 'zones', selector: { object: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_open'), bool('show_fault'), bool('show_zones'), bool('animations')] },
      ];
      const tr = T[window.applianceLang(T, null, this._hass)] || {};
      this._form.computeLabel = (s) => tr['f_' + s.name] || T.en['f_' + s.name] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceAlarmKeypadCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Clavier d'alarme : statut (non actif, tempo entrée / sortie, actif, partiel, intrusion), nombre de zones ouvertes ou en défaut et pastilles par zone.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/alarm-keypad.md',
  });
})();
