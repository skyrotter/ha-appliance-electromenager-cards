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

  const T = {"en":{"name":"Alarm keypad","disarmed":"Not armed","ready":"Ready","armed":"Armed","armed_partial":"Armed partially","entry_delay":"Entry delay","exit_delay":"Exit delay","intrusion":"Intrusion","unavailable":"Unavailable","unknown":"Unavailable","zone_open_one":"zone open","zone_open_many":"zones open","zones_open":"Open zones","zones_fault":"Zones in fault","code_error":"Command refused","enter_code":"Enter code","f_entity_control":"Alarm panel to control (keys active)","f_entity":"Alarm status (sensor or alarm panel)","f_entity_zones_open":"Open zones count (sensor)","f_entity_zones_fault":"Zones in fault count (sensor)","f_zones":"Zones (up to 8: name, entity, entity_fault)","f_show_open":"Show the open zones tile","f_show_fault":"Show the zones in fault tile","f_show_zones":"Show the zone chips","siren_on":"Siren sounding","siren_off":"Siren off"},"cs":{"name":"Klávesnice alarmu","disarmed":"Nezajištěno","ready":"Připraveno","armed":"Zajištěno","armed_partial":"Částečně zajištěno","entry_delay":"Zpoždění vstupu","exit_delay":"Zpoždění odchodu","intrusion":"Vloupání","unavailable":"Nedostupné","unknown":"Nedostupné","zone_open_one":"zóna otevřena","zone_open_many":"zón otevřeno","zones_open":"Otevřené zóny","zones_fault":"Zóny s poruchou","code_error":"Příkaz odmítnut","enter_code":"Zadejte kód","f_entity_control":"Ovládaná ústředna alarmu (aktivní klávesy)","f_entity":"Stav alarmu (senzor nebo ústředna alarmu)","f_entity_zones_open":"Počet otevřených zón (senzor)","f_entity_zones_fault":"Počet zón s poruchou (senzor)","f_zones":"Zóny (až 8: name, entity, entity_fault)","f_show_open":"Zobrazit dlaždici otevřených zón","f_show_fault":"Zobrazit dlaždici zón s poruchou","f_show_zones":"Zobrazit štítky zón","siren_on":"Siréna houká","siren_off":"Siréna vypnuta"},"da":{"name":"Alarmpanel","disarmed":"Ikke aktiveret","ready":"Klar","armed":"Aktiveret","armed_partial":"Delvist aktiveret","entry_delay":"Indgangsforsinkelse","exit_delay":"Udgangsforsinkelse","intrusion":"Indbrud","unavailable":"Utilgængelig","unknown":"Utilgængelig","zone_open_one":"zone åben","zone_open_many":"zoner åbne","zones_open":"Åbne zoner","zones_fault":"Zoner med fejl","code_error":"Kommando afvist","enter_code":"Indtast kode","f_entity_control":"Alarmcentral der skal styres (aktive taster)","f_entity":"Alarmstatus (sensor eller alarmcentral)","f_entity_zones_open":"Antal åbne zoner (sensor)","f_entity_zones_fault":"Antal zoner med fejl (sensor)","f_zones":"Zoner (op til 8: navn, entity, entity_fault)","f_show_open":"Vis feltet med åbne zoner","f_show_fault":"Vis feltet med zoner med fejl","f_show_zones":"Vis zonechips","siren_on":"Sirenen lyder","siren_off":"Sirene slukket"},"de":{"name":"Alarm-Tastenfeld","disarmed":"Nicht scharf","ready":"Bereit","armed":"Scharf","armed_partial":"Teilweise scharf","entry_delay":"Eingangsverzögerung","exit_delay":"Ausgangsverzögerung","intrusion":"Einbruch","unavailable":"Nicht verfügbar","unknown":"Nicht verfügbar","zone_open_one":"Zone offen","zone_open_many":"Zonen offen","zones_open":"Offene Zonen","zones_fault":"Zonen mit Störung","code_error":"Befehl abgelehnt","enter_code":"Code eingeben","f_entity_control":"Zu steuernde Alarmzentrale (Tasten aktiv)","f_entity":"Alarmstatus (Sensor oder Alarmzentrale)","f_entity_zones_open":"Anzahl offener Zonen (Sensor)","f_entity_zones_fault":"Anzahl Zonen mit Störung (Sensor)","f_zones":"Zonen (bis zu 8: name, entity, entity_fault)","f_show_open":"Kachel Offene Zonen anzeigen","f_show_fault":"Kachel Zonen mit Störung anzeigen","f_show_zones":"Zonen-Chips anzeigen","siren_on":"Sirene ertönt","siren_off":"Sirene aus"},"es":{"name":"Teclado de alarma","disarmed":"Desactivada","ready":"Lista","armed":"Activada","armed_partial":"Activada parcialmente","entry_delay":"Retardo de entrada","exit_delay":"Retardo de salida","intrusion":"Intrusión","unavailable":"No disponible","unknown":"No disponible","zone_open_one":"zona abierta","zone_open_many":"zonas abiertas","zones_open":"Zonas abiertas","zones_fault":"Zonas en fallo","code_error":"Orden rechazada","enter_code":"Introducir el código","f_entity_control":"Panel de alarma a controlar (teclas activas)","f_entity":"Estado de la alarma (sensor o panel de alarma)","f_entity_zones_open":"Número de zonas abiertas (sensor)","f_entity_zones_fault":"Número de zonas en fallo (sensor)","f_zones":"Zonas (hasta 8: name, entity, entity_fault)","f_show_open":"Mostrar el mosaico de zonas abiertas","f_show_fault":"Mostrar el mosaico de zonas en fallo","f_show_zones":"Mostrar las etiquetas de zonas","siren_on":"Sirena sonando","siren_off":"Sirena apagada"},"fr":{"name":"Clavier d'alarme","disarmed":"Non actif","ready":"Prêt","armed":"Actif","armed_partial":"Actif partiel","entry_delay":"Tempo entrée","exit_delay":"Tempo sortie","intrusion":"Intrusion","unavailable":"Indisponible","unknown":"Indisponible","zone_open_one":"zone ouverte","zone_open_many":"zones ouvertes","zones_open":"Zones ouvertes","zones_fault":"Zones en défaut","code_error":"Commande refusée","enter_code":"Saisir le code","f_entity_control":"Centrale d'alarme à piloter (touches actives)","f_entity":"État de l'alarme (capteur ou centrale)","f_entity_zones_open":"Nombre de zones ouvertes (capteur)","f_entity_zones_fault":"Nombre de zones en défaut (capteur)","f_zones":"Zones (jusqu'à 8 : name, entity, entity_fault)","f_show_open":"Afficher la tuile zones ouvertes","f_show_fault":"Afficher la tuile zones en défaut","f_show_zones":"Afficher les pastilles de zones","siren_on":"Sirène en marche","siren_off":"Sirène arrêtée"},"hu":{"name":"Riasztó billentyűzet","disarmed":"Nincs élesítve","ready":"Kész","armed":"Élesítve","armed_partial":"Részlegesen élesítve","entry_delay":"Belépési késleltetés","exit_delay":"Kilépési késleltetés","intrusion":"Behatolás","unavailable":"Nem elérhető","unknown":"Nem elérhető","zone_open_one":"zóna nyitva","zone_open_many":"zóna nyitva","zones_open":"Nyitott zónák","zones_fault":"Hibás zónák","code_error":"Parancs elutasítva","enter_code":"Add meg a kódot","f_entity_control":"Vezérelt riasztóközpont (aktív billentyűk)","f_entity":"Riasztás állapota (sensor vagy riasztóközpont)","f_entity_zones_open":"Nyitott zónák száma (sensor)","f_entity_zones_fault":"Hibás zónák száma (sensor)","f_zones":"Zónák (legfeljebb 8: name, entity, entity_fault)","f_show_open":"Nyitott zónák csempe megjelenítése","f_show_fault":"Hibás zónák csempe megjelenítése","f_show_zones":"Zónajelvények megjelenítése","siren_on":"A sziréna szól","siren_off":"Sziréna ki"},"it":{"name":"Tastiera allarme","disarmed":"Disinserito","ready":"Pronto","armed":"Inserito","armed_partial":"Inserito parzialmente","entry_delay":"Ritardo di ingresso","exit_delay":"Ritardo di uscita","intrusion":"Intrusione","unavailable":"Non disponibile","unknown":"Non disponibile","zone_open_one":"zona aperta","zone_open_many":"zone aperte","zones_open":"Zone aperte","zones_fault":"Zone in guasto","code_error":"Comando rifiutato","enter_code":"Inserisci il codice","f_entity_control":"Centrale allarme da controllare (tasti attivi)","f_entity":"Stato dell'allarme (sensore o centrale allarme)","f_entity_zones_open":"Numero di zone aperte (sensore)","f_entity_zones_fault":"Numero di zone in guasto (sensore)","f_zones":"Zone (fino a 8: nome, entity, entity_fault)","f_show_open":"Mostra il riquadro zone aperte","f_show_fault":"Mostra il riquadro zone in guasto","f_show_zones":"Mostra i chip delle zone","siren_on":"Sirena in funzione","siren_off":"Sirena spenta"},"nb":{"name":"Alarmtastatur","disarmed":"Ikke aktivert","ready":"Klar","armed":"Aktivert","armed_partial":"Delvis aktivert","entry_delay":"Inngangsforsinkelse","exit_delay":"Utgangsforsinkelse","intrusion":"Innbrudd","unavailable":"Utilgjengelig","unknown":"Utilgjengelig","zone_open_one":"sone åpen","zone_open_many":"soner åpne","zones_open":"Åpne soner","zones_fault":"Soner med feil","code_error":"Kommando avvist","enter_code":"Skriv inn kode","f_entity_control":"Alarmsentral som styres (aktive taster)","f_entity":"Alarmstatus (sensor eller alarmsentral)","f_entity_zones_open":"Antall åpne soner (sensor)","f_entity_zones_fault":"Antall soner med feil (sensor)","f_zones":"Soner (opptil 8: navn, entitet, entity_fault)","f_show_open":"Vis ruten for åpne soner","f_show_fault":"Vis ruten for soner med feil","f_show_zones":"Vis sonebrikkene","siren_on":"Sirenen lyder","siren_off":"Sirene av"},"nl":{"name":"Alarmtoetsenbord","disarmed":"Niet ingeschakeld","ready":"Gereed","armed":"Ingeschakeld","armed_partial":"Gedeeltelijk ingeschakeld","entry_delay":"Ingangsvertraging","exit_delay":"Uitgangsvertraging","intrusion":"Inbraak","unavailable":"Niet beschikbaar","unknown":"Niet beschikbaar","zone_open_one":"zone open","zone_open_many":"zones open","zones_open":"Open zones","zones_fault":"Zones met storing","code_error":"Opdracht geweigerd","enter_code":"Code invoeren","f_entity_control":"Te bedienen alarmpaneel (actieve toetsen)","f_entity":"Alarmstatus (sensor of alarmpaneel)","f_entity_zones_open":"Aantal open zones (sensor)","f_entity_zones_fault":"Aantal zones met storing (sensor)","f_zones":"Zones (maximaal 8: naam, entiteit, entity_fault)","f_show_open":"Tegel open zones tonen","f_show_fault":"Tegel zones met storing tonen","f_show_zones":"Zonechips tonen","siren_on":"Sirene klinkt","siren_off":"Sirene uit"},"pl":{"name":"Klawiatura alarmu","disarmed":"Nieuzbrojony","ready":"Gotowy","armed":"Uzbrojony","armed_partial":"Uzbrojony częściowo","entry_delay":"Opóźnienie wejścia","exit_delay":"Opóźnienie wyjścia","intrusion":"Włamanie","unavailable":"Niedostępny","unknown":"Niedostępny","zone_open_one":"strefa otwarta","zone_open_many":"strefy otwarte","zones_open":"Otwarte strefy","zones_fault":"Strefy z usterką","code_error":"Polecenie odrzucone","enter_code":"Wpisz kod","f_entity_control":"Centrala alarmowa do sterowania (aktywne klawisze)","f_entity":"Stan alarmu (czujnik lub centrala alarmowa)","f_entity_zones_open":"Liczba otwartych stref (czujnik)","f_entity_zones_fault":"Liczba stref z usterką (czujnik)","f_zones":"Strefy (do 8: nazwa, encja, entity_fault)","f_show_open":"Pokaż kafelek otwartych stref","f_show_fault":"Pokaż kafelek stref z usterką","f_show_zones":"Pokaż plakietki stref","siren_on":"Syrena wyje","siren_off":"Syrena wyłączona"},"pt-BR":{"name":"Teclado do alarme","disarmed":"Desarmado","ready":"Pronto","armed":"Armado","armed_partial":"Armado parcialmente","entry_delay":"Retardo de entrada","exit_delay":"Retardo de saída","intrusion":"Intrusão","unavailable":"Indisponível","unknown":"Indisponível","zone_open_one":"zona aberta","zone_open_many":"zonas abertas","zones_open":"Zonas abertas","zones_fault":"Zonas em falha","code_error":"Comando recusado","enter_code":"Digite o código","f_entity_control":"Central de alarme a controlar (teclas ativas)","f_entity":"Estado do alarme (sensor ou central)","f_entity_zones_open":"Contador de zonas abertas (sensor)","f_entity_zones_fault":"Contador de zonas em falha (sensor)","f_zones":"Zonas (até 8: nome, entidade, entity_fault)","f_show_open":"Mostrar o bloco de zonas abertas","f_show_fault":"Mostrar o bloco de zonas em falha","f_show_zones":"Mostrar os chips das zonas","siren_on":"Sirene tocando","siren_off":"Sirene desligada"},"pt-PT":{"name":"Teclado do alarme","disarmed":"Desarmado","ready":"Pronto","armed":"Armado","armed_partial":"Armado parcialmente","entry_delay":"Atraso de entrada","exit_delay":"Atraso de saída","intrusion":"Intrusão","unavailable":"Indisponível","unknown":"Indisponível","zone_open_one":"zona aberta","zone_open_many":"zonas abertas","zones_open":"Zonas abertas","zones_fault":"Zonas em falha","code_error":"Comando recusado","enter_code":"Introduza o código","f_entity_control":"Central de alarme a controlar (teclas ativas)","f_entity":"Estado do alarme (sensor ou central)","f_entity_zones_open":"Contador de zonas abertas (sensor)","f_entity_zones_fault":"Contador de zonas em falha (sensor)","f_zones":"Zonas (até 8: nome, entidade, entity_fault)","f_show_open":"Mostrar o bloco de zonas abertas","f_show_fault":"Mostrar o bloco de zonas em falha","f_show_zones":"Mostrar os ícones das zonas","siren_on":"Sirene a tocar","siren_off":"Sirene desligada"},"ro":{"name":"Tastatură alarmă","disarmed":"Nearmat","ready":"Gata","armed":"Armat","armed_partial":"Armat parțial","entry_delay":"Întârziere la intrare","exit_delay":"Întârziere la ieșire","intrusion":"Intruziune","unavailable":"Indisponibil","unknown":"Indisponibil","zone_open_one":"zonă deschisă","zone_open_many":"zone deschise","zones_open":"Zone deschise","zones_fault":"Zone în defect","code_error":"Comandă refuzată","enter_code":"Introdu codul","f_entity_control":"Panou de alarmă de comandat (taste active)","f_entity":"Starea alarmei (senzor sau panou de alarmă)","f_entity_zones_open":"Număr de zone deschise (senzor)","f_entity_zones_fault":"Număr de zone în defect (senzor)","f_zones":"Zone (până la 8: nume, entity, entity_fault)","f_show_open":"Afișează placa zonelor deschise","f_show_fault":"Afișează placa zonelor în defect","f_show_zones":"Afișează etichetele zonelor","siren_on":"Sirena sună","siren_off":"Sirenă oprită"},"ru":{"name":"Клавиатура сигнализации","disarmed":"Снята с охраны","ready":"Готова","armed":"Под охраной","armed_partial":"Частичная охрана","entry_delay":"Задержка на вход","exit_delay":"Задержка на выход","intrusion":"Тревога (вторжение)","unavailable":"Недоступно","unknown":"Недоступно","zone_open_one":"зона открыта","zone_open_many":"зон открыто","zones_open":"Открытые зоны","zones_fault":"Зоны с ошибкой","code_error":"Команда отклонена","enter_code":"Введите код","f_entity_control":"Панель сигнализации для управления (активные кнопки)","f_entity":"Статус сигнализации (sensor или alarm_control_panel)","f_entity_zones_open":"Число открытых зон (сенсор)","f_entity_zones_fault":"Число зон с ошибкой (сенсор)","f_zones":"Зоны (до 8: name, entity, entity_fault)","f_show_open":"Показать плитку открытых зон","f_show_fault":"Показать плитку зон с ошибкой","f_show_zones":"Показать значки зон","siren_on":"Сирена звучит","siren_off":"Сирена выключена"},"sr":{"name":"Тастатура аларма","disarmed":"Није активиран","ready":"Спремно","armed":"Активиран","armed_partial":"Делимично активиран","entry_delay":"Одлагање при уласку","exit_delay":"Одлагање при изласку","intrusion":"Провала","unavailable":"Недоступно","unknown":"Недоступно","zone_open_one":"зона отворена","zone_open_many":"зоне отворене","zones_open":"Отворене зоне","zones_fault":"Зоне у квару","code_error":"Команда одбијена","enter_code":"Унесите шифру","f_entity_control":"Алармна централа којом се управља (тастери активни)","f_entity":"Статус аларма (сензор или алармна централа)","f_entity_zones_open":"Број отворених зона (сензор)","f_entity_zones_fault":"Број зона у квару (сензор)","f_zones":"Зоне (до 8: name, entity, entity_fault)","f_show_open":"Прикажи плочицу отворених зона","f_show_fault":"Прикажи плочицу зона у квару","f_show_zones":"Прикажи ознаке зона","siren_on":"Сирена се оглашава","siren_off":"Сирена искључена"},"sr-Latn":{"name":"Tastatura alarma","disarmed":"Nije aktiviran","ready":"Spremno","armed":"Aktiviran","armed_partial":"Delimično aktiviran","entry_delay":"Odlaganje pri ulasku","exit_delay":"Odlaganje pri izlasku","intrusion":"Provala","unavailable":"Nedostupno","unknown":"Nedostupno","zone_open_one":"zona otvorena","zone_open_many":"zone otvorene","zones_open":"Otvorene zone","zones_fault":"Zone u kvaru","code_error":"Komanda odbijena","enter_code":"Unesite šifru","f_entity_control":"Alarmna centrala kojom se upravlja (tasteri aktivni)","f_entity":"Status alarma (senzor ili alarmna centrala)","f_entity_zones_open":"Broj otvorenih zona (senzor)","f_entity_zones_fault":"Broj zona u kvaru (senzor)","f_zones":"Zone (do 8: name, entity, entity_fault)","f_show_open":"Prikaži pločicu otvorenih zona","f_show_fault":"Prikaži pločicu zona u kvaru","f_show_zones":"Prikaži oznake zona","siren_on":"Sirena se oglašava","siren_off":"Sirena isključena"},"sv":{"name":"Larmpanel","disarmed":"Ej larmad","ready":"Redo","armed":"Larmad","armed_partial":"Delvis larmad","entry_delay":"Ingångsfördröjning","exit_delay":"Utgångsfördröjning","intrusion":"Intrång","unavailable":"Otillgänglig","unknown":"Otillgänglig","zone_open_one":"zon öppen","zone_open_many":"zoner öppna","zones_open":"Öppna zoner","zones_fault":"Zoner med fel","code_error":"Kommandot nekades","enter_code":"Ange kod","f_entity_control":"Larmpanel att styra (tangenter aktiva)","f_entity":"Larmstatus (sensor eller larmpanel)","f_entity_zones_open":"Antal öppna zoner (sensor)","f_entity_zones_fault":"Antal zoner med fel (sensor)","f_zones":"Zoner (upp till 8: name, entity, entity_fault)","f_show_open":"Visa brickan för öppna zoner","f_show_fault":"Visa brickan för zoner med fel","f_show_zones":"Visa zonchips","siren_on":"Sirenen ljuder","siren_off":"Siren av"},"tr":{"name":"Alarm tuş takımı","disarmed":"Kurulu değil","ready":"Hazır","armed":"Kurulu","armed_partial":"Kısmen kurulu","entry_delay":"Giriş gecikmesi","exit_delay":"Çıkış gecikmesi","intrusion":"İhlal","unavailable":"Kullanılamıyor","unknown":"Kullanılamıyor","zone_open_one":"bölge açık","zone_open_many":"bölge açık","zones_open":"Açık bölgeler","zones_fault":"Arızalı bölgeler","code_error":"Komut reddedildi","enter_code":"Kodu girin","f_entity_control":"Kontrol edilecek alarm paneli (tuşlar aktif)","f_entity":"Alarm durumu (sensör veya alarm paneli)","f_entity_zones_open":"Açık bölge sayısı (sensör)","f_entity_zones_fault":"Arızalı bölge sayısı (sensör)","f_zones":"Bölgeler (en fazla 8: name, entity, entity_fault)","f_show_open":"Açık bölgeler kutucuğunu göster","f_show_fault":"Arızalı bölgeler kutucuğunu göster","f_show_zones":"Bölge çiplerini göster","siren_on":"Siren çalıyor","siren_off":"Siren kapalı"},"uk":{"name":"Клавіатура сигналізації","disarmed":"Не поставлено на охорону","ready":"Готово","armed":"На охороні","armed_partial":"Частково на охороні","entry_delay":"Затримка на вхід","exit_delay":"Затримка на вихід","intrusion":"Вторгнення","unavailable":"Недоступно","unknown":"Недоступно","zone_open_one":"зона відкрита","zone_open_many":"зон відкрито","zones_open":"Відкриті зони","zones_fault":"Зони з несправністю","code_error":"Команду відхилено","enter_code":"Введіть код","f_entity_control":"Панель сигналізації для керування (активні клавіші)","f_entity":"Стан сигналізації (датчик або панель сигналізації)","f_entity_zones_open":"Кількість відкритих зон (датчик)","f_entity_zones_fault":"Кількість зон з несправністю (датчик)","f_zones":"Зони (до 8: name, entity, entity_fault)","f_show_open":"Показувати плитку відкритих зон","f_show_fault":"Показувати плитку зон з несправністю","f_show_zones":"Показувати мітки зон","siren_on":"Сирена лунає","siren_off":"Сирену вимкнено"}};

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

  /* Ring Alarm (model: ring_…): keypads, base stations, panic button and outdoor siren. The colour and the shape of the light say the mode:
   * whole ring blue = disarmed, half ring orange = home, whole ring red = away, short arc turning = delay, waves = alarm.
   * Nothing here arms, disarms or sounds anything unless entity_control is set; the panic keys only show their switches. siren: entity is the siren switch */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const MODE = { disarm: ['off', 'm-off'], stay: ['home', 'm-home'], arm: ['away', 'm-away'] };
  const NUM = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '✕', '0', '✓'];
  // a front w wide and h high, seen straight on; at(u, v) = place of a part given as its share of the real width and height
  const FRONT = (x, cy, w, h) => { const at = (u, v) => [+(x + w * u).toFixed(2), +(cy + (v - .5) * h).toFixed(2)], p = (u, v) => at(u, v).join(' '); return { at, p, path: (ru, rv, k = .43) => `M${p(0, rv)}C${p(0, rv * k)} ${p(ru * k, 0)} ${p(ru, 0)}L${p(1 - ru, 0)}C${p(1 - ru * k, 0)} ${p(1, rv * k)} ${p(1, rv)}L${p(1, 1 - rv)}C${p(1, 1 - rv * k)} ${p(1 - ru * k, 1)} ${p(1 - ru, 1)}L${p(ru, 1)}C${p(ru * k, 1)} ${p(0, 1 - rv * k)} ${p(0, 1 - rv)}Z` }; };
  const PLASTIC = `<linearGradient id="rkmatt" x1=".9" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#f6f7f7"/><stop offset="1" stop-color="#e6e8e9"/></linearGradient><linearGradient id="rkrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#b9bdc0"/></linearGradient>`;
  // digits as strokes, cap height 10
  const DIG = { 1: 'M-2 -3.3L.7 -5V5', 2: 'M-2.9 -3.2C-2.3 -4.5 -1.2 -5 0 -5C1.8 -5 2.9 -4 2.9 -2.5C2.9 -.5 1 1.2 -2.9 4.9H3.2', 3: 'M-2.8 -4.4C-2 -4.8 -1.1 -5 -.2 -5C1.6 -5 2.6 -4.1 2.6 -2.7C2.6 -1.2 1.5 -.3 -1.1 -.3C1.7 -.3 3 .7 3 2.3C3 4 1.7 5 -.3 5C-1.4 5 -2.3 4.8 -3 4.3', 4: 'M1.6 5V-5L-3.5 2.2H3.6', 5: 'M2.6 -4.9H-2L-2.4 -.6C-1.7 -.9 -.9 -1 -.2 -1C1.8 -1 3 .1 3 1.9C3 3.9 1.7 5 -.3 5C-1.4 5 -2.3 4.8 -3 4.4', 6: 'M2.4 -4.8C-1.2 -5.6 -3.1 -3 -3.1 1C-3.1 3.6 -1.9 5 .1 5C1.9 5 3.1 3.8 3.1 2C3.1 .2 2 -.9 .3 -.9C-1.2 -.9 -2.6 0 -3.1 1.5', 7: 'M-3 -4.9H3.1L-1.2 5', 8: 'M0 -.3C-1.6 -.7 -2.6 -1.5 -2.6 -2.8C-2.6 -4.1 -1.5 -5 0 -5S2.6 -4.1 2.6 -2.8C2.6 -1.5 1.6 -.7 0 -.3C-1.9 .1 -3 1 -3 2.5C-3 4 -1.8 5 0 5S3 4 3 2.5C3 1 1.9 .1 0 -.3Z', 9: 'M-2.4 4.8C1.2 5.6 3.1 3 3.1 -1C3.1 -3.6 1.9 -5 -.1 -5C-1.9 -5 -3.1 -3.8 -3.1 -2C-3.1 -.2 -2 .9 -.3 .9C1.2 .9 2.6 0 3.1 -1.5', 0: 'M0 -5C2 -5 3.1 -3.2 3.1 0S2 5 0 5S-3.1 3.2 -3.1 0S-2 -5 0 -5Z', clear: 'M-3.2 -3.2L3.2 3.2M3.2 -3.2L-3.2 3.2', enter: 'M-4.6 .6L-1.6 3.4L4.8 -3' };
  const SHIELD = '<path d="M0 -6.3L5.2 -4.4V.3C5.2 3.3 3.1 5.3 0 6.5C-3.1 5.3 -5.2 3.3 -5.2 .3V-4.4Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>';
  const ICON = {
    disarm: SHIELD + '<path d="M-2.1 -2.2L2.1 2M2.1 -2.2L-2.1 2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>', stay: SHIELD + '<circle cx="0" cy="-2.7" r="1.25" fill="currentColor"/><path d="M-2.1 -1H2.1V2.6H1.3V5.6L0 6L-1.3 5.6V2.6H-2.1Z" fill="currentColor"/>',
    arm: SHIELD + '<circle cx="1.9" cy="-3" r="1.15" fill="currentColor"/><path d="M-3 -.2L-1 -1.9L1 -1.2L2.4 .2L4.2 .1M.6 -1L-1 1.6L1.4 3.2L.8 5.6M-1 1.6L-2.4 3.4H-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    police: '<path d="M-1.1 -4H1.1L.75 1.2H-.75Z" fill="currentColor"/><circle cx="0" cy="3" r="1" fill="currentColor"/><path d="M-2.8 -2.7Q-3.9 0 -2.8 2.7M-4.7 -3.6Q-6.5 0 -4.7 3.6M2.8 -2.7Q3.9 0 2.8 2.7M4.7 -3.6Q6.5 0 4.7 3.6" fill="none" stroke="currentColor" stroke-width=".85" stroke-linecap="round"/>',
    fire: '<path d="M-1 -5.8C.7 -4.4 1 -2.7 .7 -1.3C1.4 -1.7 2 -2.5 2.2 -3.4C3.8 -1.9 4.5 0 4.5 1.6C4.5 4.2 2.6 5.8 0 5.8S-4.5 4.2 -4.5 1.6C-4.5 -.9 -1.7 -2.4 -1 -5.8Z" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/><path d="M-.2 1.2C.2 2 .6 2.2 1 1.8C1.7 2.6 1.9 3.3 1.9 3.9C1.9 5.1 1.1 5.7 0 5.7S-1.9 5.1 -1.9 3.9C-1.9 2.8 -.8 2.4 -.2 1.2Z" fill="none" stroke="currentColor" stroke-width=".95"/>',
    med: '<circle r="5.3" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M-1.15 -3.3H1.15V-1.15H3.3V1.15H1.15V3.3H-1.15V1.15H-3.3V-1.15H-1.15Z" fill="currentColor"/>',
  };
  const KEYPAD2 = (F, S) => { // 10.5 x 11.2 x 1.9 cm
    const q = FRONT(39, 95, 162, 173);
    // a raised key: shadow under it, rim, domed face; g = what is printed on it
    const cap = (u, v, r, g, glow = '') => { const [x, y] = q.at(u, v); return `<g transform="translate(${x} ${y})"><circle cx=".3" cy="1.5" r="${r + 1.5}" fill="url(#rkkeysh)"/><circle r="${r + .35}" fill="url(#rkkeyrim)"/><circle r="${r - .15}" fill="url(#rkkey)"/>${glow}${g}</g>`; };
    const hit = (u, v, r) => { const [x, y] = q.at(u, v); return `<rect class="hit" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="4"/>`; };
    const U = [.418, .633, .848], V = [.3685, .532, .695, .8585], P = .151;
    const bar = [q.at(.33, .253), q.at(.93, .253)];
    return `<defs>${PLASTIC}<filter id="rkwide" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter><radialGradient id="rkkeysh"><stop offset=".72" stop-color="#5c6368" stop-opacity=".36"/><stop offset="1" stop-color="#5c6368" stop-opacity="0"/></radialGradient><linearGradient id="rkkeyrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe1e2"/><stop offset=".45" stop-color="#cfd2d4"/><stop offset="1" stop-color="#a9adb0"/></linearGradient><linearGradient id="rkkey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f8f9f9"/><stop offset="1" stop-color="#eceeef"/></linearGradient><radialGradient id="rkglow"><stop offset=".25" stop-color="var(--rk-c)" stop-opacity=".55"/><stop offset="1" stop-color="var(--rk-c)" stop-opacity="0"/></radialGradient><radialGradient id="rkback"><stop offset=".3" stop-color="#8fdcfb" stop-opacity=".7"/><stop offset="1" stop-color="#8fdcfb" stop-opacity="0"/></radialGradient><radialGradient id="rksos"><stop offset="0" stop-color="#ff5a4d"/><stop offset="1" stop-color="#e02018"/></radialGradient></defs>
      <path d="${q.path(.145, .137)}" transform="translate(0 7)" fill="#000" opacity=".4" filter="url(#rkwide)"/>${S.halo(120, 96, 114, 102)}<path d="${q.path(.145, .137)}" transform="translate(0 1.8)" fill="#a9adb0"/><path d="${q.path(.145, .137)}" transform="translate(0 .9)" fill="#d5d8da"/>
      <path d="${q.path(.145, .137)}" fill="url(#rkmatt)"/><path d="${q.path(.145, .137)}" fill="none" stroke="url(#rkrim)" stroke-width="1.1"/>
      <path d="M${q.p(.2855, .001)}L${q.p(.2855, .999)}" stroke="#b2b6b9" stroke-width=".6"/><path d="M${q.p(.2915, .002)}L${q.p(.2915, .998)}" stroke="#fff" stroke-width=".7"/>
      ${S.logo('#aeb2b5', `translate(${q.p(.085, .117)}) scale(.83)`, 1.4)}
      <g class="k2-net" fill="none" stroke="#e8433a" stroke-width=".8" stroke-linecap="round"><path d="M${q.p(.117, .212)}v3.6"/><path d="M${q.p(.103, .203)}q-1.7 2 0 4M${q.p(.131, .203)}q1.7 2 0 4M${q.p(.089, .197)}q-2.8 3 0 6M${q.p(.145, .197)}q2.8 3 0 6"/></g><g class="k2-bat" fill="none" stroke-width=".9"><path d="M${q.p(.188, .2)}h3.4v6.4h-3.4ZM${q.p(.195, .195)}h1.4"/></g>
      <g class="k2-bar"><path d="M${bar[0].join(' ')}L${bar[1].join(' ')}" stroke="var(--rk-c)" stroke-width="5" opacity=".25" stroke-linecap="round" pathLength="100"/><path d="M${bar[0].join(' ')}L${bar[1].join(' ')}" stroke="var(--rk-c)" stroke-width="1.7" stroke-linecap="round" pathLength="100"/></g>
      ${['disarm', 'stay', 'arm'].map((k, i) => `<g class="key ${MODE[k][1]}" data-k="${k}">${hit(U[i], .143, 13)}${cap(U[i], .143, 11.8, `<g class="ic">${ICON[k]}</g>`, '<circle class="glo" r="11.4" fill="url(#rkglow)"/>')}</g>`).join('')}
      ${['police', 'fire', 'med'].map((k, i) => { const [x, y] = q.at(P, V[i]); return `<g class="rk-pn p-${k}" transform="translate(${x} ${y})"><circle cx=".3" cy="1.4" r="12.6" style="fill:url(#rkkeysh);stroke:none"/><circle r="11.2" style="fill:url(#rkkey);stroke:url(#rkred);stroke-width:1"/><circle class="sos" r="10.4" style="stroke:none"/><g class="ic">${ICON[k]}</g></g>`; }).join('')}<linearGradient id="rkred" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d02a2b"/><stop offset="1" stop-color="#e98f89"/></linearGradient>
      ${(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="10.4" fill="#fff"/><circle r="10.2" fill="none" stroke="#dcdfe0" stroke-width=".9"/><circle r="8.9" fill="#f1f2f3" stroke="#e1e4e5" stroke-width=".7"/><path d="M-7.6 -4.4A8.8 8.8 0 0 1 7.6 -4.4" fill="none" stroke="#c4c8ca" stroke-width=".8"/><circle class="k2-pir" r="9"/></g>`)(q.at(P, V[3]))}
      ${NUM.map((n, i) => { const k = n === '✕' ? 'clear' : n === '✓' ? 'enter' : n, u = U[i % 3], v = V[Math.floor(i / 3)]; return `<g class="key num" data-k="${k}">${hit(u, v, 12)}${cap(u, v, 10.7, `<path class="ink" d="${DIG[k]}"/>`, '<circle class="glo bk" r="10.4" fill="url(#rkback)"/>')}</g>`; }).join('')}`; };
  const BASE2 = (F, S) => { // 16.9 x 16.9 x 3.7 cm
    const q = FRONT(34, 95, 172, 172), [cx, cy] = q.at(.495, .5), P = 2.47;
    return `<defs>${PLASTIC}<pattern id="rkdots" width="${P}" height="${P}" patternUnits="userSpaceOnUse"><circle cx="${P / 2}" cy="${P / 2}" r=".62" fill="#34383b"/></pattern><linearGradient id="rkgrill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d3d6d8"/><stop offset=".5" stop-color="#e9ebec"/><stop offset="1" stop-color="#f6f7f7"/></linearGradient><filter id="rksoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation=".45"/></filter><filter id="rkwide" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <path d="${q.path(.1, .1)}" transform="translate(0 7)" fill="#000" opacity=".4" filter="url(#rkwide)"/>${S.halo(120, 96, 114, 102)}<path d="${q.path(.1, .1)}" transform="translate(0 2)" fill="#a9adb0"/><path d="${q.path(.1, .1)}" transform="translate(0 1)" fill="#dfe1e2"/>
      <path d="${q.path(.1, .1)}" fill="url(#rkmatt)"/><path d="${q.path(.1, .1)}" fill="none" stroke="url(#rkrim)" stroke-width="1.1"/>
      <g transform="translate(${cx} ${cy})"><circle r="31.2" fill="#fff"/><circle r="30.6" fill="url(#rkgrill)"/>
        <g class="rk-ring" transform="rotate(-90)"><circle class="full wide" r="16" filter="url(#rkwide)"/><circle class="full" r="16" filter="url(#rksoft)"/><circle class="fill" r="16" pathLength="100" filter="url(#rksoft)"/></g>
        <circle r="30.6" fill="url(#rkdots)"/><path d="M-19 24A30.6 30.6 0 0 1 19 -24" fill="none" stroke="#3b3f42" stroke-width=".8" opacity=".85"/><path d="M19 -24A30.6 30.6 0 0 1 -19 24" fill="none" stroke="#a9aeb1" stroke-width=".7"/>${S.waves(0, 0, 34)}
        <g class="rk-horn b2"><path d="M-38 -12Q-44 0 -38 12M-46 -19Q-56 0 -46 19M38 -12Q44 0 38 12M46 -19Q56 0 46 19"/></g></g>
      ${S.logo('#c3c7c9', `translate(${q.p(.437, .87)}) scale(.77)`, 1.25)}`; };
  /* 1st generation, seen straight from the front as in the photos. Shares of the real width and height: X, Y */
  const KEYPAD1 = (F, S) => { // 14.9 x 10 x 2.3 cm
    const W = 200, H = 134.5, X = (u) => +(20 + W * u).toFixed(2), Y = (v) => +(29 + H * v).toFixed(2), [cx, cy] = [X(.744), Y(.622)], R = 41.4;
    const box = (d) => '<rect x="' + (20 + d) + '" y="' + (29 + d) + '" width="' + (W - 2 * d) + '" height="' + (H - 2 * d) + '" rx="' + (21 - d) + '"';
    const pol = (a, r) => (cx + r * Math.cos(a * Math.PI / 180)).toFixed(1) + ' ' + (cy + r * Math.sin(a * Math.PI / 180)).toFixed(1);
    const seg = (a, b) => `M${pol(a, R)}A${R} ${R} 0 0 1 ${pol(b, R)}L${pol(b, 25)}A25 25 0 0 0 ${pol(a, 25)}Z`;
    const U = [.1076, .2756, .4436], V = [.341, .527, .717, .908], small = (c, u, g) => `<g class="k1-s ${c}" transform="translate(${X(u)} ${Y(.116)})"><circle r="6.1"/><g>${g}</g></g>`;
    return `<defs>${PLASTIC}<linearGradient id="rkfl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfdfd"/><stop offset=".45" stop-color="#f4f4f4"/><stop offset="1" stop-color="#ebebeb"/></linearGradient><radialGradient id="rkbtn" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#f7f7f7"/><stop offset=".86" stop-color="#e1e2e2"/><stop offset="1" stop-color="#c9cbcc"/></radialGradient><radialGradient id="rkpit" cx=".64" cy=".68" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f1f1f1"/><stop offset="1" stop-color="#c6c8c9"/></radialGradient><radialGradient id="rkbsh"><stop offset=".6" stop-color="#7b8084" stop-opacity=".42"/><stop offset="1" stop-color="#7b8084" stop-opacity="0"/></radialGradient>
      <radialGradient id="rktor" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${R}"><stop offset=".58" stop-color="#cfd3d4"/><stop offset=".66" stop-color="#e9ebeb"/><stop offset=".8" stop-color="#fff"/><stop offset=".93" stop-color="#f4f4f4"/><stop offset="1" stop-color="#dcdedf"/></radialGradient><linearGradient id="rktol" x1=".3" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#9da2a5" stop-opacity=".34"/></linearGradient><radialGradient id="rkdisc" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fbfbfb"/><stop offset="1" stop-color="#eef0f0"/></radialGradient><radialGradient id="rkglow"><stop offset=".45" stop-color="var(--rk-c)" stop-opacity=".6"/><stop offset="1" stop-color="var(--rk-c)" stop-opacity="0"/></radialGradient><filter id="rkwide" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>
      ${box(1)} transform="translate(4 9)" fill="#000" opacity=".42" filter="url(#rkwide)"/>${S.halo(120, 97, 118, 96)}${box(0)} transform="translate(.9 1.7)" fill="#b2b6b8"/>${box(0)} transform="translate(.5 .9)" fill="#d9dbdc"/>${box(0)} fill="url(#rkfl)"/>${box(.5)} fill="none" stroke="url(#rkrim)" stroke-width="1"/>
      <path d="M20.6 ${Y(.244)}H120" stroke="#aeb1b3" stroke-width=".8"/><path d="M120 ${Y(.244)}H219.4" stroke="#d3d5d6" stroke-width=".6"/><path d="M20.6 ${Y(.244) + .8}H219.4" stroke="#fff" stroke-width=".7"/>
      <path d="M20.4 ${Y(.434)}H120M20.4 ${Y(.622)}H120M20.4 ${Y(.81)}H120M${X(.165)} ${Y(.244)}V163M${X(.332)} ${Y(.244)}V163M120 ${Y(.244)}V163" stroke="#b9bcbe" stroke-width=".9"/><path d="M20.4 ${Y(.434) + .9}H120M20.4 ${Y(.622) + .9}H120M20.4 ${Y(.81) + .9}H120M${X(.165) + .9} ${Y(.25)}V163M${X(.332) + .9} ${Y(.25)}V163M120.9 ${Y(.25)}V163" stroke="#fff" stroke-width=".8"/>
      ${S.logo('#a7a9aa', `translate(${X(.448)} ${Y(.088)}) scale(.82)`, 1.05)}
      ${small('k2-net', .108, '<path d="M-3.6 -.9Q0 -4 3.6 -.9M-2.3 .7Q0 -1.3 2.3 .7"/><circle class="dt" cy="2.2" r=".7"/>')}${small('k2-bat', .276, '<path d="M-1.9 -2.8H1.9V3.4H-1.9ZM-.8 -3.8H.8M-.6 1.6V1.7"/>')}${small('k1-warn rk-pn p-fire', .887, '<path d="M0 -3.4L3.6 2.8H-3.6ZM0 -1.2V.8M0 1.8V1.9"/>')}
      ${NUM.map((n, i) => { const k = n === '✕' ? 'clear' : n === '✓' ? 'enter' : n, u = U[i % 3], v = V[Math.floor(i / 3)], x = X(u), y = Y(v), w = k === 'clear' || k === 'enter'; return `<g class="key num" data-k="${k}"><rect class="hit" x="${x - 21}" y="${y - 12}" width="32" height="24" rx="3"/><circle cx="${x + .6}" cy="${y + 1.1}" r="9.6" fill="url(#rkbsh)"/><circle cx="${x}" cy="${y}" r="7.9" fill="url(#${n === '5' ? 'rkpit' : 'rkbtn'})"/><circle class="glo bk" cx="${x}" cy="${y}" r="7.9" fill="#8fdcfb"/>${w ? `<g class="rk-pn p-police"><circle class="k1-dot" cx="${x}" cy="${y}" r="2.7"/></g>` : ''}<path class="ink" d="${DIG[k]}" transform="translate(${x - 14.2} ${w ? y - 3.6 : y}) scale(${w ? .88 : .84})"/></g>`; }).join('')}
      <circle cx="${cx + .5}" cy="${cy + 1.2}" r="${R + .8}" fill="none" stroke="#fff" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#rktor)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#rktol)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#a3a7a9" stroke-width=".8"/><path d="${[-90, 30, 150].map((a) => `M${pol(a, R)}L${pol(a, 26)}`).join('')}" stroke="#a9adaf" stroke-width=".8"/><path d="${[-88.7, 31.3, 151.3].map((a) => `M${pol(a, R - .6)}L${pol(a, 26)}`).join('')}" stroke="#fff" stroke-width=".7"/>
      <circle cx="${cx}" cy="${cy}" r="25.4" fill="#e6e8e8" stroke="#b9bdbf" stroke-width=".7"/><circle cx="${cx}" cy="${cy}" r="23.8" fill="#fafafa" stroke="#d2d5d6" stroke-width=".6"/><circle class="k1-led" cx="${cx}" cy="${cy}" r="20.7"/>
      <g class="rk-ring" transform="translate(${cx} ${cy}) rotate(-90)"><circle class="full wide" r="20.7" filter="url(#rkwide)"/><circle class="full" r="20.7"/><circle class="fill" r="20.7" pathLength="100"/></g><circle cx="${cx}" cy="${cy}" r="18.2" fill="url(#rkdisc)" stroke="#c9d2d6" stroke-width=".6"/><path d="M${pol(200, 16.6)}A16.6 16.6 0 0 1 ${pol(290, 16.6)}" fill="none" stroke="#fff" stroke-width="1.2"/>
      ${[['arm', 150, 270, 212], ['stay', -90, 30, -32], ['disarm', 30, 150, 90]].map(([k, a, b, m]) => { const [x, y] = pol(m, 33.4).split(' '); return `<g class="key k1-m ${MODE[k][1]}" data-k="${k}"><path class="hit" d="${seg(a, b)}"/><circle class="glo" cx="${x}" cy="${y}" r="11" fill="url(#rkglow)"/><circle class="bg" cx="${x}" cy="${y}" r="6.3"/><g class="ic" transform="translate(${x} ${y}) scale(.68)">${ICON[k]}</g></g>`; }).join('')}
      ${S.waves(cx, cy, 44)}<path class="rk-near" d="M100 174Q120 168 140 174M90 182Q120 172 150 182"/><g class="rk-horn b2"><path d="M12 84Q5 96 12 108M4 76Q-7 96 4 116M228 84Q235 96 228 108M236 76Q247 96 236 116"/></g>`; };
  const BASE1 = (F, S) => { // 16.9 x 16.9 x 3.6 cm, glossy
    const P = 2.72, x = 34, y = 9, W = 172, r = (d) => `x="${x + d}" y="${y + d}" width="${W - 2 * d}" height="${W - 2 * d}" rx="${17.5 - d}"`;
    return `<defs>${PLASTIC}<linearGradient id="rkfl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfdfd"/><stop offset=".42" stop-color="#f7f7f7"/><stop offset=".62" stop-color="#eeeeee"/><stop offset="1" stop-color="#e6e6e7"/></linearGradient><linearGradient id="rkgloss" gradientUnits="userSpaceOnUse" x1="70" y1="20" x2="170" y2="150"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient><pattern id="rkmesh" x="120" y="95" width="${P}" height="${P}" patternUnits="userSpaceOnUse"><rect x=".5" y=".5" width="1.72" height="1.72" rx=".45" fill="#26292b"/></pattern><linearGradient id="rkgrill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dadb"/><stop offset="1" stop-color="#f6f6f6"/></linearGradient><filter id="rksoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation=".5"/></filter><filter id="rkwide" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="rkbcl"><rect ${r(.6)}/></clipPath></defs>
      <rect ${r(0)} transform="translate(0 7)" fill="#000" opacity=".4" filter="url(#rkwide)"/>${S.halo(120, 95, 112, 100)}<rect ${r(0)} transform="translate(0 2.6)" fill="#777c80"/><rect ${r(0)} transform="translate(0 1.5)" fill="#c3c6c8"/><rect ${r(0)} fill="url(#rkfl)"/><g clip-path="url(#rkbcl)"><path d="M34 9H206L34 118Z" fill="url(#rkgloss)" opacity=".7" filter="url(#rkwide)"/></g><rect ${r(.5)} fill="none" stroke="url(#rkrim)" stroke-width="1"/>
      <g transform="translate(120 95)"><circle r="31.6" fill="#fff"/><circle r="30.9" fill="url(#rkgrill)"/><g class="rk-ring" transform="rotate(-90)"><circle class="full wide" r="15.6" filter="url(#rkwide)"/><circle class="full" r="15.6" filter="url(#rksoft)"/><circle class="fill" r="15.6" pathLength="100" filter="url(#rksoft)"/></g></g>
      <circle cx="120" cy="95" r="30.9" fill="url(#rkmesh)"/><g class="rk-ring k1-over" transform="translate(120 95) rotate(-90)"><circle class="full" r="15.6"/><circle class="fill" r="15.6" pathLength="100"/></g><circle cx="120" cy="95" r="31" fill="none" stroke="#33373a" stroke-width="1"/><path d="M94 113.5A31.9 31.9 0 0 0 146 113.5" fill="none" stroke="#fff" stroke-width=".8"/>
      ${S.logo('#c3c5c7', 'translate(105.7 156.4) scale(1.13)', 1)}${S.logo('#fff', 'translate(106.2 157) scale(1.13)', .4)}${S.waves(120, 95, 35)}<g class="rk-horn b2"><path d="M78 82Q71 95 78 108M69 74Q58 95 69 116M162 82Q169 95 162 108M171 74Q182 95 171 116"/></g>`; };
  // Alarm Panic Button, 62 mm across, under its clear lid with two catches: the alarm state lights the groove of the button, the waves stay inside it, clear of the name
  const PANIC = (F, S) => {
    const c = (r, o, y = 98) => `<circle cx="120" cy="${y}" r="${r}" ${o}/>`, g = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    return `<defs>${g('rkpa', .3, 0, .6, 1, [0, '#ffffff'], [.5, '#f8f9f9'], [.8, '#e9ebed'], [1, '#dcdfe2'])}${g('rkpc', .3, 0, .6, 1, [0, '#fbfbfc'], [1, '#f0f1f2'])}${g('rkpe', .4, 0, .6, 1, [0, '#e3e6e8'], [1, '#c9cdd1'])}${g('rkpl', .2, 0, .8, 1, [0, '#ffffff'], [.5, '#e6e9eb'], [1, '#c2c8cd'])}<filter id="rkps" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><filter id="rkpt" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter></defs>${S.halo(120, 98, 108, 102)}
      ${c(78, 'transform="translate(1.5 6)" fill="#000" opacity=".4" filter="url(#rkps)"')}${c(78, 'fill="#a9b0b6"', 99.5)}${c(78, 'fill="url(#rkpl)" stroke="#bcc3c8" stroke-width=".6"')}${c(75.5, 'fill="#f4f5f6" stroke="#fff" stroke-width="1.2"')}${c(74.2, 'fill="url(#rkpa)" stroke="#b9c0c6" stroke-width=".7"')}<path d="M64 134A67 67 0 0 1 68 56" fill="none" stroke="#fff" stroke-width="8" filter="url(#rkpt)"/><path d="M176 134A67 67 0 0 0 172 56" fill="none" stroke="#fff" stroke-width="8" filter="url(#rkpt)"/><path d="M80 38A72 72 0 0 1 160 38" fill="none" stroke="#fff" stroke-width="5" filter="url(#rkpt)"/><path d="M70 146A70 70 0 0 0 170 146" fill="none" stroke="#aab1b7" stroke-width="5" opacity=".4" filter="url(#rkpt)"/>
      ${c(46, 'fill="none" stroke="#fff" stroke-width="3.4"', 98.8)}${c(46, 'fill="none" stroke="url(#rkpe)" stroke-width="2.8"')}${c(44.6, 'fill="url(#rkpc)"')}<circle class="rk-push" cx="120" cy="98" r="44.6"/><g class="rk-bang" transform="translate(120 98)"><path d="M-2.9 -9.6H2.9L1.6 5.6H-1.6ZM-1.6 6.6H1.6V9.9H-1.6Z" fill="currentColor"/><path d="M-6.9 -8.1Q-15.9 0 -6.9 8.1M-10.3 -9.9Q-20.3 0 -10.3 9.9M6.9 -8.1Q15.9 0 6.9 8.1M10.3 -9.9Q20.3 0 10.3 9.9" fill="none" stroke="currentColor" stroke-width="2.3"/></g>
      ${S.logo('#a6acb1', 'translate(108.2 153.6) scale(.93)', 1.15)}<path d="M109.8 20.6H130.4L130.8 25.8H109.4Z" fill="#fff" fill-opacity=".75" stroke="#b5bcc2" stroke-width=".7"/><path d="M110 23.4H130.4" stroke="#c8ced2" stroke-width=".7"/><path d="M103.6 170.2Q120 172.8 136.4 170.2L135.2 175Q120 178.4 104.8 175Z" fill="#fff" fill-opacity=".8" stroke="#b0b7bd" stroke-width=".7"/>
      ${S.waves(120, 98, 28)}<circle class="rk-mode" cx="120" cy="98" r="46"/><path class="rk-mode2" d="M74 98A46 46 0 0 0 166 98"/><path class="rk-mode3" d="M120 52A46 46 0 0 1 162.7 81" style="transform-origin:120px 98px"/>`;
  };
  // Alarm Outdoor Siren, 235 x 235 mm: octagonal shell of milky plastic that lights up red, blue plate of .925 with a bevel, raised white name
  const SIREN = () => {
    const o = (r, d) => { const k = r * .4142, v = [[-k, -r], [k, -r], [r, -k], [r, k], [k, r], [-k, r], [-r, k], [-r, -k]], t = d / (2 * k), at = (p, q) => `${(120 + p[0] + (q[0] - p[0]) * t).toFixed(1)} ${(100 + p[1] + (q[1] - p[1]) * t).toFixed(1)}`; return v.map((p, i) => `${i ? 'L' : 'M'}${at(p, v[(i + 7) % 8])}Q${(120 + p[0]).toFixed(1)} ${(100 + p[1]).toFixed(1)} ${at(p, v[(i + 1) % 8])}`).join('') + 'Z'; };
    const shell = o(78, 9), plate = o(72.1, 5), name = 'M-232 73V-39A50 50 0 0 1 -182 -89Q-165 -89 -151 -77M-102 -85V73M-41 73V-33A54 54 0 0 1 67 -33V73M234 -37A55 55 0 0 0 124 -37V18A55 55 0 0 0 234 18M234 -37V86A55 55 0 0 1 179 141Q155 141 138 116', word = (c, w, a = '') => `<g transform="translate(120 100) scale(.17)" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${a}><path d="${name}"/><path d="M-102 -140V-139.9" stroke-width="${w + 13}"/></g>`;
    return `<defs><linearGradient id="rkos" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fbfaff"/><stop offset=".5" stop-color="#e6e4ed"/><stop offset="1" stop-color="#c6c4cf"/></linearGradient><linearGradient id="rkop" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#1b9edd"/><stop offset="1" stop-color="#0c91d2"/></linearGradient><linearGradient id="rkob" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#5cb8ec"/><stop offset=".5" stop-color="#3fa7e2"/><stop offset="1" stop-color="#2b93d0"/></linearGradient><filter id="rkoh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter><filter id="rkoi" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.3"/></filter><filter id="rkow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter><clipPath id="rkoc"><path d="${plate}"/></clipPath></defs>
      <path d="${shell}" fill="#000" opacity=".42" transform="translate(1.5 5)" filter="url(#rkoh)"/><path class="rk-halo" d="${o(82, 9)}" fill="#ff3a26" filter="url(#rkoh)"/>
      <path d="${shell}" fill="#8f8d99" transform="translate(0 1.2)"/><path d="${shell}" fill="url(#rkos)" stroke="#b9b7c3" stroke-width=".6"/><path d="${o(76.6, 8)}" fill="none" stroke="#fff" stroke-width="1.1" opacity=".75"/><path class="rk-rim" d="${shell}"/><path class="rk-rim2" d="${o(75, 7)}"/>
      <path d="${plate}" fill="url(#rkob)" stroke="#8c7f92" stroke-width=".5"/><g clip-path="url(#rkoc)"><path d="${o(68.4, 1)}" fill="url(#rkop)" filter="url(#rkoi)"/></g><path d="${o(66.7, .4)}" fill="url(#rkop)" stroke="#0a78b1" stroke-width=".45"/>
      ${word('#8fdcff', 34, 'opacity=".55" filter="url(#rkow)"')}${word('#0a6ea6', 23, 'opacity=".5"').replace('100)', '100.8)')}${word('#fff', 22)}<g class="rk-horn"><path d="M34 74Q27 100 34 126M25 62Q14 100 25 138M206 74Q213 100 206 126M215 62Q226 100 215 138"/></g>`;
  };
  const RINGS = {
    ring_keypad_2: { n: 'Alarm Keypad (2nd Gen)', f: ['white'], lights: 1, cls: 'rkr', draw: KEYPAD2 },
    ring_keypad_1: { n: 'Alarm Keypad (1st Gen)', f: ['white'], lights: 1, cls: 'rkr rk1', draw: KEYPAD1 },
    ring_base_2: { n: 'Alarm Base Station (2nd Gen)', f: ['white'], ac: 1, mode: 1, cls: 'rkr', draw: BASE2 },
    ring_base_1: { n: 'Alarm Base Station (1st Gen)', f: ['white'], ac: 1, mode: 1, cls: 'rkr', draw: BASE1 },
    ring_panic_button: { n: 'Alarm Panic Button', f: ['white'], cls: 'rkr rkpb', press: 1, draw: PANIC },
    ring_siren: { n: 'Alarm Outdoor Siren', f: ['blue'], cls: 'rkr', siren: 1, draw: SIREN },
  };
  const RING_CSS = RK.css + `svg.rkv{max-width:calc(240px * var(--illus-scale,1))}.rk-ring{fill:none}.rk-ring>*{opacity:0;transition:opacity .3s}.rkv .key,.rk-pn{color:#8a929a}.dg{fill:#9aa1a8;transition:fill .3s}.key .lit,.key .back{fill:none;stroke-width:2.2;opacity:0;transition:opacity .3s}.rkv .live .key{color:#5d666e}
.disarmed,.ready{--rk-c:#2f9be8}.armed_partial,.exit_delay{--rk-c:#ff9f1c}.armed,.intrusion{--rk-c:#ff4136}.entry_delay{--rk-c:#ff6a2a}
.rk-ring>*{stroke:var(--rk-c)}.disarmed .full,.ready .full,.armed .full,.intrusion .full{opacity:1}.ready .full{stroke-dasharray:6 4}.armed_partial .half{opacity:1}.to-home .half,.to-away .full{opacity:.32}.exit_delay .turn{opacity:1;animation:rkspin 1.8s linear infinite}.entry_delay .turn{opacity:1;animation:rkspin .8s linear infinite}.entry_delay .half{opacity:.6;animation:rkpulse .8s infinite}
.key .lit{stroke:var(--rk-c);fill:var(--rk-c);fill-opacity:.2}.disarmed .m-off,.ready .m-off,.armed_partial .m-home,.armed .m-away,.to-home .m-home,.to-away .m-away{color:var(--rk-c)!important}.disarmed .m-off .lit,.ready .m-off .lit,.armed_partial .m-home .lit,.armed .m-away .lit,.to-home .m-home .lit,.to-away .m-away .lit{opacity:1}.ready .m-off .lit{stroke-dasharray:4 3}.exit_delay .lit{stroke-dasharray:5 4;animation:rkpulse .9s infinite}
.entry_delay .m-off{color:var(--rk-c)!important}.entry_delay .m-off .lit{opacity:1;animation:rkpulse .5s infinite}.entry_delay .back,.intrusion .back{stroke:var(--rk-c);opacity:.85;animation:rkpulse .7s infinite}.intrusion .dg,.entry_delay .dg{fill:var(--rk-c)}
.near .back{stroke:#35b4ff;opacity:.8}.near .dg{fill:#1c8fd6}.rk-near{fill:none;stroke:#35b4ff;stroke-width:2.4;stroke-linecap:round;opacity:0}.near .rk-near{opacity:.9}
.rk-pn circle{fill:none;stroke:#e08a84;stroke-width:1.3}.rk-pn{color:#e08a84}.police .p-police circle,.fire .p-fire circle{fill:#ff4136;stroke:#ff4136;animation:rkpulse .6s infinite}.police .p-police,.fire .p-fire{color:#fff}
.intrusion .rk-w{opacity:.6;animation:rkwave 1.5s ease-out infinite}.intrusion .rk-halo{opacity:.95;animation:rkpulse .8s infinite}.rk-horn{fill:none;stroke:#ffb02e;stroke-width:4;stroke-linecap:round;opacity:0}.horn .rk-horn{opacity:1;animation:rkpulse .45s infinite}
.rk-bang{color:#d93b45}.rk-push{fill:#ff4136;opacity:0}.pressed .rk-push{opacity:1;animation:rkpulse .7s infinite}.pressed .rk-bang{color:#fff}.pressed .rk-w{stroke:#fff}.rk-mode,.rk-mode2,.rk-mode3{fill:none;stroke:var(--rk-c);stroke-width:4;opacity:0}.disarmed .rk-mode,.ready .rk-mode,.armed .rk-mode,.intrusion .rk-mode{opacity:.9}.ready .rk-mode{stroke-dasharray:8 6}.armed_partial .rk-mode2,.entry_delay .rk-mode2{opacity:.9}.to-home .rk-mode2,.to-away .rk-mode{opacity:.32}.exit_delay .rk-mode3{opacity:1;animation:rkspin 1.8s linear infinite}.entry_delay .rk-mode3{opacity:1;animation:rkspin .8s linear infinite}
.rk-rim,.rk-rim2{fill:none}.rk-rim2{stroke:#ff7a3c;stroke-width:2.6;opacity:0}.armed_partial .rk-rim,.exit_delay .rk-rim{fill:#ffc878}.armed .rk-rim,.entry_delay .rk-rim{fill:#ff8f86}.exit_delay .rk-rim2,.entry_delay .rk-rim2{opacity:1;stroke-dasharray:11 9}.to-away .rk-rim2{stroke:#ee2a23}.intrusion .rk-rim,.horn .rk-rim{fill:#ff3a26}.intrusion .rk-rim2,.horn .rk-rim2{opacity:1;animation:rkpulse .5s infinite}.horn .rk-halo{opacity:.95;animation:rkpulse .5s infinite}.unknown .full,.unavailable .full{stroke:#8a929a}.unknown .full{opacity:1;stroke-dasharray:3 5}
/* 2nd generation: the lights of the real devices: blue = disarmed, red = home and away; the keypad lights the key of the mode and shows the delay as a bar that gets shorter, the base station fills its ring */
.rkr .rk-dev{--rk-c:#37b6e6}.armed_partial .rkr .rk-dev,.exit_delay .rkr .rk-dev,.entry_delay .rkr .rk-dev,.armed .rkr .rk-dev,.intrusion .rkr .rk-dev{--rk-c:#ee2a23}.rkr.rkpb .rk-dev{--rk-c:inherit}.rkr .key,.rkr .rk-pn{color:#9a9ea1}.rkv.rkr .key .ic,.rkr .rk-pn .ic{color:inherit}
.rkr .ink{fill:none;stroke:#9fa3a6;stroke-width:1.35;stroke-linecap:round;stroke-linejoin:round;transition:stroke .3s}.rkr .glo,.rkr .sos,.k2-bar,.k2-net,.k2-bat,.k2-pir{opacity:0;transition:opacity .3s}.rkr .rk-pn .sos{fill:url(#rksos)}.rkr .rk-pn .ic circle{stroke:none;fill:currentColor}.rkr .p-med .ic circle{fill:none;stroke:currentColor;stroke-width:1.1}
.disarmed .rkr .m-off .glo,.ready .rkr .m-off .glo,.armed_partial .rkr .m-home .glo,.armed .rkr .m-away .glo,.to-home .rkr .m-home .glo,.to-away .rkr .m-away .glo{opacity:.5}.exit_delay .rkr .glo:not(.bk),.exit_delay .rkr .m-home .ic,.exit_delay .rkr .m-away .ic{animation:rkpulse 1s infinite}
.entry_delay .rkr .m-off .glo{opacity:.75;animation:rkpulse .6s infinite}.near .rkr .bk,.entry_delay .rkr .bk{opacity:.85}.near .rkr .ink{stroke:#1d8fc4}.entry_delay .rkr .ink{stroke:#5f666b}.intrusion .rkr .ink{stroke:#ee2a23}.k2-pir{fill:#37b6e6;fill-opacity:.35;stroke:#37b6e6;stroke-width:1.4}.near .k2-pir{opacity:1;animation:rkpulse 1.2s infinite}
.k2-bar{fill:none}.k2-bar path{stroke-dasharray:100 200}.exit_delay .k2-bar,.entry_delay .k2-bar,.intrusion .k2-bar{opacity:1}.exit_delay .k2-bar path{stroke-dasharray:72 200;animation:rkdrain 8s linear infinite}.entry_delay .k2-bar path{stroke-dasharray:44 200;animation:rkdrain 4s linear infinite}.intrusion .k2-bar{animation:rkpulse .5s infinite}@keyframes rkdrain{from{stroke-dasharray:100 200}to{stroke-dasharray:0 200}}
.b-low .k2-bat,.b-red .k2-bat,.b-chg .k2-bat,.n-off .k2-net{opacity:1}.b-low .k2-bat{stroke:#f0b323}.b-red .k2-bat{stroke:#ee2a23}.b-chg .k2-bat{stroke:#35b765;animation:rkpulse 1.4s infinite}
.police .rkr .p-police .sos,.fire .rkr .p-fire .sos,.pressed .rkr .p-police .sos{opacity:1;animation:rkpulse .6s infinite}.police .rkr .p-police,.fire .rkr .p-fire,.pressed .rkr .p-police{color:#fff}
.rkr .rk-ring .full{stroke-width:7.4}.rkr .rk-ring .wide{stroke-width:10}.rkr .rk-ring .fill{stroke-width:7.4;stroke-dasharray:62 100}.rkr .rk-ring{opacity:.72}.rkr .full,.rkr .fill{stroke:var(--rk-c)}.disarmed .rkr .wide,.armed .rkr .wide{opacity:.35}.armed_partial .rkr .full{opacity:1}.armed_partial .rkr .wide{opacity:.35}.to-home .rkr .full,.to-away .rkr .full{opacity:.14}.exit_delay .rkr .fill{opacity:1;animation:rkfill 5s steps(8) infinite}@keyframes rkfill{from{stroke-dasharray:0 100}to{stroke-dasharray:100 100}}
.entry_delay .rkr .full{opacity:.55;animation:rkpulse .8s infinite}.intrusion .rkr .full{opacity:1;animation:rkpulse .5s infinite}.unknown .rkr .full,.unavailable .rkr .full{opacity:0}.rkr .b2{stroke-width:2.6}
.key path.hit{fill:transparent}.live .key:active path.hit{fill:rgba(127,127,127,.2)}.rk1 .ink{stroke:#7f7d7a;stroke-width:1.6}.rk1 .k1-dot{fill:#b3171c;stroke:none}.k1-s circle{fill:#d9dbdc;stroke:none;transition:fill .3s}.k1-s path{fill:none;stroke:#f8f8f8;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.k1-s .dt{fill:#f8f8f8}.rk1 .k1-s{opacity:1}.rk1 .k2-net{stroke:none}.n-off .rk1 .k2-net circle:not(.dt),.b-red .rk1 .k2-bat circle{fill:#ee2a23}.b-low .rk1 .k2-bat circle{fill:#f0a323}.b-chg .rk1 .k2-bat circle{fill:#35b765}.rk1 .k2-bat{stroke:none!important}
.intrusion .rk1 .k1-warn circle,.fire .rk1 .k1-warn circle{fill:#ee2a23}.k1-led{fill:none;stroke:#e3e6e7;stroke-width:4.9}.k1-m .bg{fill:#d5d8d9;transition:fill .3s}.rkv.rkr .k1-m .ic{color:#fafafa}.disarmed .m-off .bg,.ready .m-off .bg,.armed_partial .m-home .bg,.armed .m-away .bg,.to-home .m-home .bg,.to-away .m-away .bg,.entry_delay .m-off .bg{fill:var(--rk-c)}
.rk1 .rk-ring{opacity:1}.rk1 .rk-ring .full,.rk1 .rk-ring .fill{stroke-width:4.9}.rkr .k1-over{opacity:.45}
.rk-txt{min-height:0;text-align:center;font-size:13px;color:var(--primary-text-color)}.live .rk-txt{min-height:20px}.rk-txt .err{color:var(--ak-alert)}`;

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
    _ctl() { const c = this._c; if (RINGS[c.model]) return c.entity_control || ''; return c.entity_control || (/^alarm_control_panel\./.test(c.entity) ? c.entity : ''); }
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
      const ring = RINGS[this._c.model];
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="aktt"></div><div class="badge" id="akbadge"></div></div>
        ${ring ? `${RK.svg(this._c.name || this._t('name'), ring, this._c.finish)}<div class="rk-txt"><span id="aktitle"></span> <span id="aksub"></span></div>` : `<svg viewBox="0 0 200 282" role="img" aria-label="${(this._c.name || this._t('name')).replace(/"/g, '')}">${SVG()}</svg>`}
        <div class="zones" id="akzones"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      // le fond du clavier ouvre la fiche de l'entité ; les touches (data-k) pilotent l'alarme quand une centrale est configurée
      window.applianceBindIllus(this, root.getElementById('akbg') || root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.key').forEach((el) => el.addEventListener('click', (e) => { if (ring && this._ctl()) e.stopPropagation(); this._press(el.dataset.k); }));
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
      const ring = RINGS[c.model], swt = ring && ring.siren && /^(on|off)$/i.test((s || {}).state), lab = (k) => (swt ? this._l(k === 'intrusion' ? 'siren_on' : 'siren_off') : this._l(k));
      const st = swt ? (/^on$/i.test(s.state) ? 'intrusion' : 'disarmed') : norm(s ? s.state : 'unavailable'), nOpen = this._count(c.entity_zones_open, zones, 'entity'), nFault = this._count(c.entity_zones_fault, zones, 'entity_fault');
      card.className = `${st}${c.animations === false ? ' noanim' : ''}`;
      if (ring) {
        const on = (id) => this._on(this._st(id)), kind = String((this._st(c.entity_alarm_kind) || {}).state || ''), to = String(((s && s.attributes) || {}).targetState || '');
        const cls = { near: on(c.entity_motion), police: on(c.entity_panic_police), fire: on(c.entity_panic_fire), horn: on(c.entity_siren_state) || (swt && st === 'intrusion'), pressed: kind === 'panic', 'to-home': st === 'exit_delay' && /home/.test(to), 'to-away': st === 'exit_delay' && !/home/.test(to) };
        if (ring.lights) { const b = parseFloat((this._st(c.entity_battery) || {}).state), B = RK.battery(this._hass, c); Object.assign(cls, { 'b-chg': B.charging, 'b-red': !B.charging && b <= B.low / 2, 'b-low': !B.charging && b > B.low / 2 && b < B.low * 2, 'n-off': /error|offline/.test(String(((this._st(c.entity_info) || {}).attributes || {}).commStatus)) }); } // battery and network light of the keypad
        Object.keys(cls).forEach((k) => card.classList.toggle(k, !!cls[k]));
        const md = { disarmed: 'off', ready: 'off', armed_partial: 'home', armed: 'away', exit_delay: /home/.test(to) ? 'home' : 'away', entry_delay: 'alarm', intrusion: 'alarm' }[st];
        window.applianceMarks(r.querySelector('.marks'), this._hass, [[ring.mode ? 'mode' : 'link', c.entity, { v: md, wait: st === 'exit_delay' }], ['alarm', c.entity_alarm_kind], ['horn', c.entity_siren_state, { bad: 1 }], ['police', c.entity_panic_police, { bad: 1 }], ['fire', c.entity_panic_fire, { bad: 1 }], ['volume', c.entity_volume], ['chirps', c.entity_chirps], ['motion', c.entity_motion], ['wifi', c.entity_signal], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], [ring.ac ? 'mains' : 'comm', c.entity_info]]);
      }
      r.getElementById('aktt').textContent = c.name || this._t('name');
      const badge = r.getElementById('akbadge'); badge.textContent = lab(st); badge.style.display = c.show_status === false ? 'none' : '';
      // écran du clavier : statut + nombre de zones ouvertes
      const ti = r.getElementById('aktitle'), sub = r.getElementById('aksub');
      card.classList.toggle('live', !!this._ctl());
      // touches d'armement non prises en charge par la centrale : grisées et inactives
      r.querySelector('.key[data-k="arm"]')?.classList.toggle('na', !this._can('alarm_arm_away'));
      r.querySelector('.key[data-k="stay"]')?.classList.toggle('na', !this._can('alarm_arm_home'));
      ti.classList.toggle('err', !!this._msg);
      ti.textContent = this._msg || (this._buf ? '•'.repeat(this._buf.length) : ring ? '' : lab(st));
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
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: (T[window.applianceLang(T, null, this._hass)] || T.en).name || T.en.name }, ...RK.models(RINGS)] } } },
        { name: 'entity', required: true, selector: { entity: { domain: ['sensor', 'alarm_control_panel', 'input_select', 'select', ...((RINGS[this._c.model] || {}).siren ? ['switch'] : [])] } } },
        ...(RINGS[this._c.model] ? [...RK.fields('alarm_kind siren_state panic_police panic_fire volume chirps motion signal'), { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } }, ...RK.fields('tamper info')] : []),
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
      this._form.computeLabel = (s) => tr['f_' + s.name] || T.en['f_' + s.name] || window.applianceEditorLabel(RK.label(s.name, 1), this._hass);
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
