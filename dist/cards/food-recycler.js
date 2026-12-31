/* Carte « Broyeur-sécheur de déchets alimentaires » — custom:appliance-food-recycler-card (#1059)
 * Dessinée d'après le Dreame SF25 WiFi (photo détourée, intégration HACS « Dreame SF25 Waste Disposer »), utilisable avec tout appareil
 * du même genre, y compris derrière une simple prise mesurée (entity_power + threshold).
 * Dessin : l'appareil et, en grand, la vue par le hublot : morceaux et lames (broyage), poudre chaude et vapeur (séchage),
 * eau et bulles (autonettoyage), poudre et coche (terminé).
 * Phase : texte de entity_status, sinon entity_running (précisée par entity_program), sinon puissance.
 * SF25 : suspended = éteint, standby = attend un programme, working = cycle en cours. Son programme « Broyage » broie puis sèche sans
 * dire où il en est : la carte montre alors le dessin mixte « En cours » et non le broyage seul.
 */
(() => {
  const TAG = 'appliance-food-recycler-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Food waste recycler","st_grind":"Grinding","st_sleep":"Sleeping","lid":"Lid","lid_open":"Lid open","open":"Open the lid","open_confirm":"Open the lid? The bucket may be hot.","silent":"Silent mode","f_days":"Filter: time left","unavailable":"Unavailable","st_dry":"Drying","st_clean":"Self-cleaning","st_cool":"Cooling down","st_run":"Running","st_pause":"Paused","st_done":"Finished","st_idle":"Standby","st_error":"Error","remaining":"Remaining","temperature":"Temperature","humidity":"Humidity","filter":"Filter","filter_low":"Replace the filter","power":"Power","energy":"Energy","program":"Program","pause":"Pause","resume":"Resume","wake":"Wake","child_lock":"Child lock","status":"Status","f_filter_alert":"Filter alert below (%)","f_show":"Show: {v}"},"cs":{"name":"Drtič kuchyňského odpadu","st_grind":"Drcení","st_sleep":"Režim spánku","lid":"Víko","lid_open":"Víko otevřené","open":"Otevřít víko","open_confirm":"Otevřít víko? Nádoba může být horká.","silent":"Tichý režim","f_days":"Filtr: zbývající doba","unavailable":"Nedostupné","st_dry":"Sušení","st_clean":"Samočištění","st_cool":"Chladnutí","st_run":"Běží","st_pause":"Pozastaveno","st_done":"Dokončeno","st_idle":"Pohotovost","st_error":"Chyba","remaining":"Zbývá","temperature":"Teplota","humidity":"Vlhkost","filter":"Filtr","filter_low":"Vyměňte filtr","power":"Výkon","energy":"Energie","program":"Program","pause":"Pozastavit","resume":"Pokračovat","wake":"Probudit","child_lock":"Dětská pojistka","status":"Stav","f_filter_alert":"Upozornění na filtr pod (%)","f_show":"Zobrazit: {v}"},"da":{"name":"Madaffaldskværn","st_grind":"Kværner","st_sleep":"I dvale","lid":"Låg","lid_open":"Låg åbent","open":"Åbn låget","open_confirm":"Åbn låget? Beholderen kan være varm.","silent":"Lydløs tilstand","f_days":"Filter: resterende tid","unavailable":"Utilgængelig","st_dry":"Tørring","st_clean":"Selvrensning","st_cool":"Afkøling","st_run":"Kører","st_pause":"På pause","st_done":"Færdig","st_idle":"Standby","st_error":"Fejl","remaining":"Tilbage","temperature":"Temperatur","humidity":"Luftfugtighed","filter":"Filter","filter_low":"Skift filteret","power":"Effekt","energy":"Energi","program":"Program","pause":"Pause","resume":"Genoptag","wake":"Væk","child_lock":"Børnesikring","status":"Status","f_filter_alert":"Filteralarm under (%)","f_show":"Vis: {v}"},"de":{"name":"Küchenabfall-Zerkleinerer","st_grind":"Zerkleinern","st_sleep":"Ruhezustand","lid":"Deckel","lid_open":"Deckel offen","open":"Deckel öffnen","open_confirm":"Deckel öffnen? Der Behälter kann heiß sein.","silent":"Stumm-Modus","f_days":"Filter: Restlaufzeit","unavailable":"Nicht verfügbar","st_dry":"Trocknen","st_clean":"Selbstreinigung","st_cool":"Abkühlen","st_run":"Läuft","st_pause":"Pausiert","st_done":"Fertig","st_idle":"Standby","st_error":"Fehler","remaining":"Restzeit","temperature":"Temperatur","humidity":"Luftfeuchtigkeit","filter":"Filter","filter_low":"Filter wechseln","power":"Leistung","energy":"Energie","program":"Programm","pause":"Pause","resume":"Fortsetzen","wake":"Wecken","child_lock":"Kindersicherung","status":"Status","f_filter_alert":"Filteralarm unter (%)","f_show":"Anzeigen: {v}"},"es":{"name":"Triturador de residuos de cocina","st_grind":"Triturando","st_sleep":"En reposo","lid":"Tapa","lid_open":"Tapa abierta","open":"Abrir la tapa","open_confirm":"¿Abrir la tapa? El recipiente puede estar caliente.","silent":"Modo silencioso","f_days":"Filtro: tiempo restante","unavailable":"No disponible","st_dry":"Secando","st_clean":"Autolimpieza","st_cool":"Enfriando","st_run":"En marcha","st_pause":"En pausa","st_done":"Terminado","st_idle":"En espera","st_error":"Error","remaining":"Restante","temperature":"Temperatura","humidity":"Humedad","filter":"Filtro","filter_low":"Cambia el filtro","power":"Potencia","energy":"Energía","program":"Programa","pause":"Pausa","resume":"Reanudar","wake":"Despertar","child_lock":"Bloqueo infantil","status":"Estado","f_filter_alert":"Alerta de filtro por debajo de (%)","f_show":"Mostrar: {v}"},"fr":{"name":"Broyeur de déchets alimentaires","st_grind":"Broyage","st_sleep":"En sommeil","lid":"Couvercle","lid_open":"Couvercle ouvert","open":"Ouvrir le couvercle","open_confirm":"Ouvrir le couvercle ? La cuve peut être chaude.","silent":"Mode silencieux","f_days":"Filtre : durée restante","unavailable":"Indisponible","st_dry":"Séchage","st_clean":"Auto-nettoyage","st_cool":"Refroidissement","st_run":"En cours","st_pause":"En pause","st_done":"Terminé","st_idle":"Veille","st_error":"Erreur","remaining":"Restant","temperature":"Température","humidity":"Humidité","filter":"Filtre","filter_low":"Remplacer le filtre","power":"Puissance","energy":"Énergie","program":"Programme","pause":"Pause","resume":"Reprendre","wake":"Réveiller","child_lock":"Sécurité enfant","status":"État","f_filter_alert":"Alerte filtre en dessous de (%)","f_show":"Afficher : {v}"},"hu":{"name":"Konyhai hulladékdaráló","st_grind":"Darálás","st_sleep":"Alvó mód","lid":"Fedél","lid_open":"Fedél nyitva","open":"Fedél nyitása","open_confirm":"Kinyitod a fedelet? A tartály forró lehet.","silent":"Néma mód","f_days":"Szűrő: hátralévő idő","unavailable":"Nem elérhető","st_dry":"Szárítás","st_clean":"Öntisztítás","st_cool":"Hűlés","st_run":"Fut","st_pause":"Szüneteltetve","st_done":"Kész","st_idle":"Készenlét","st_error":"Hiba","remaining":"Hátralévő","temperature":"Hőmérséklet","humidity":"Páratartalom","filter":"Szűrő","filter_low":"Cseréld a szűrőt","power":"Teljesítmény","energy":"Energia","program":"Program","pause":"Szünet","resume":"Folytatás","wake":"Ébresztés","child_lock":"Gyermekzár","status":"Állapot","f_filter_alert":"Szűrő riasztás alatt (%)","f_show":"Megjelenítés: {v}"},"it":{"name":"Trituratore di rifiuti alimentari","st_grind":"Triturazione","st_sleep":"In sospensione","lid":"Coperchio","lid_open":"Coperchio aperto","open":"Apri il coperchio","open_confirm":"Aprire il coperchio? Il contenitore può essere caldo.","silent":"Modalità silenziosa","f_days":"Filtro: tempo rimanente","unavailable":"Non disponibile","st_dry":"Asciugatura","st_clean":"Autopulizia","st_cool":"Raffreddamento","st_run":"In funzione","st_pause":"In pausa","st_done":"Terminato","st_idle":"Stand-by","st_error":"Errore","remaining":"Rimanente","temperature":"Temperatura","humidity":"Umidità","filter":"Filtro","filter_low":"Sostituire il filtro","power":"Potenza","energy":"Energia","program":"Programma","pause":"Pausa","resume":"Riprendi","wake":"Sveglia","child_lock":"Blocco bambini","status":"Stato","f_filter_alert":"Avviso filtro sotto (%)","f_show":"Mostra: {v}"},"nb":{"name":"Matavfallskvern","st_grind":"Kverner","st_sleep":"I dvale","lid":"Lokk","lid_open":"Lokk åpent","open":"Åpne lokket","open_confirm":"Åpne lokket? Beholderen kan være varm.","silent":"Lydløs modus","f_days":"Filter: gjenstående tid","unavailable":"Utilgjengelig","st_dry":"Tørker","st_clean":"Selvrens","st_cool":"Kjøler ned","st_run":"I gang","st_pause":"Pause","st_done":"Ferdig","st_idle":"Hvilemodus","st_error":"Feil","remaining":"Gjenstår","temperature":"Temperatur","humidity":"Fuktighet","filter":"Filter","filter_low":"Bytt filteret","power":"Effekt","energy":"Energi","program":"Program","pause":"Pause","resume":"Fortsett","wake":"Vekk","child_lock":"Barnesikring","status":"Status","f_filter_alert":"Filtervarsel under (%)","f_show":"Vis: {v}"},"nl":{"name":"Voedselafvalvermaler","st_grind":"Vermalen","st_sleep":"Slaapstand","lid":"Deksel","lid_open":"Deksel open","open":"Deksel openen","open_confirm":"Deksel openen? De emmer kan heet zijn.","silent":"Stille modus","f_days":"Filter: resterende tijd","unavailable":"Niet beschikbaar","st_dry":"Drogen","st_clean":"Zelfreiniging","st_cool":"Afkoelen","st_run":"Bezig","st_pause":"Gepauzeerd","st_done":"Klaar","st_idle":"Stand-by","st_error":"Fout","remaining":"Resterend","temperature":"Temperatuur","humidity":"Vochtigheid","filter":"Filter","filter_low":"Filter vervangen","power":"Vermogen","energy":"Energie","program":"Programma","pause":"Pauze","resume":"Hervatten","wake":"Wekken","child_lock":"Kinderslot","status":"Status","f_filter_alert":"Filtermelding onder (%)","f_show":"Tonen: {v}"},"pl":{"name":"Rozdrabniacz odpadów kuchennych","st_grind":"Mielenie","st_sleep":"Uśpiony","lid":"Pokrywa","lid_open":"Pokrywa otwarta","open":"Otwórz pokrywę","open_confirm":"Otworzyć pokrywę? Pojemnik może być gorący.","silent":"Tryb cichy","f_days":"Filtr: pozostały czas","unavailable":"Niedostępna","st_dry":"Osuszanie","st_clean":"Samoczyszczenie","st_cool":"Schładzanie","st_run":"Pracuje","st_pause":"Wstrzymano","st_done":"Zakończono","st_idle":"Czuwanie","st_error":"Błąd","remaining":"Pozostało","temperature":"Temperatura","humidity":"Wilgotność","filter":"Filtr","filter_low":"Wymień filtr","power":"Moc","energy":"Energia","program":"Program","pause":"Pauza","resume":"Wznów","wake":"Obudź","child_lock":"Blokada rodzicielska","status":"Status","f_filter_alert":"Alarm filtra poniżej (%)","f_show":"Pokaż: {v}"},"pt-BR":{"name":"Triturador de resíduos de alimentos","st_grind":"Triturando","st_sleep":"Em repouso","lid":"Tampa","lid_open":"Tampa aberta","open":"Abrir a tampa","open_confirm":"Abrir a tampa? O recipiente pode estar quente.","silent":"Modo silencioso","f_days":"Filtro: tempo restante","unavailable":"Indisponível","st_dry":"Secando","st_clean":"Autolimpeza","st_cool":"Resfriando","st_run":"Em funcionamento","st_pause":"Em pausa","st_done":"Concluído","st_idle":"Em espera","st_error":"Erro","remaining":"Restante","temperature":"Temperatura","humidity":"Umidade","filter":"Filtro","filter_low":"Substitua o filtro","power":"Potência","energy":"Energia","program":"Programa","pause":"Pausa","resume":"Retomar","wake":"Acordar","child_lock":"Bloqueio infantil","status":"Estado","f_filter_alert":"Alerta do filtro abaixo de (%)","f_show":"Mostrar: {v}"},"pt-PT":{"name":"Triturador de resíduos alimentares","st_grind":"A triturar","st_sleep":"Em repouso","lid":"Tampa","lid_open":"Tampa aberta","open":"Abrir a tampa","open_confirm":"Abrir a tampa? O recipiente pode estar quente.","silent":"Modo silencioso","f_days":"Filtro: tempo restante","unavailable":"Indisponível","st_dry":"A secar","st_clean":"Autolimpeza","st_cool":"A arrefecer","st_run":"Em funcionamento","st_pause":"Em pausa","st_done":"Concluído","st_idle":"Em espera","st_error":"Erro","remaining":"Restante","temperature":"Temperatura","humidity":"Humidade","filter":"Filtro","filter_low":"Substitua o filtro","power":"Potência","energy":"Energia","program":"Programa","pause":"Pausa","resume":"Retomar","wake":"Acordar","child_lock":"Bloqueio infantil","status":"Estado","f_filter_alert":"Alerta do filtro abaixo de (%)","f_show":"Mostrar: {v}"},"ro":{"name":"Tocător de resturi alimentare","st_grind":"Măcinare","st_sleep":"În repaus","lid":"Capac","lid_open":"Capac deschis","open":"Deschide capacul","open_confirm":"Deschizi capacul? Recipientul poate fi fierbinte.","silent":"Mod silențios","f_days":"Filtru: timp rămas","unavailable":"Indisponibil","st_dry":"Uscare","st_clean":"Autocurățare","st_cool":"Răcire","st_run":"Funcționează","st_pause":"În pauză","st_done":"Terminat","st_idle":"Standby","st_error":"Eroare","remaining":"Rămas","temperature":"Temperatură","humidity":"Umiditate","filter":"Filtru","filter_low":"Înlocuiți filtrul","power":"Putere","energy":"Energie","program":"Program","pause":"Pauză","resume":"Reia","wake":"Trezește","child_lock":"Blocare copii","status":"Stare","f_filter_alert":"Alertă filtru sub (%)","f_show":"Afișează: {v}"},"ru":{"name":"Измельчитель пищевых отходов","st_grind":"Измельчение","st_sleep":"Спящий режим","lid":"Крышка","lid_open":"Крышка открыта","open":"Открыть крышку","open_confirm":"Открыть крышку? Чаша может быть горячей.","silent":"Беззвучный режим","f_days":"Фильтр: осталось","unavailable":"Недоступно","st_dry":"Сушка","st_clean":"Самоочистка","st_cool":"Остывание","st_run":"Работает","st_pause":"Пауза","st_done":"Завершено","st_idle":"Ожидание","st_error":"Ошибка","remaining":"Осталось","temperature":"Температура","humidity":"Влажность","filter":"Фильтр","filter_low":"Замените фильтр","power":"Мощность","energy":"Энергия","program":"Программа","pause":"Пауза","resume":"Продолжить","wake":"Разбудить","child_lock":"Защита от детей","status":"Статус","f_filter_alert":"Оповещение о фильтре ниже (%)","f_show":"Показывать: {v}"},"sr":{"name":"Уређај за рециклажу отпада од хране","st_grind":"Млевење","st_sleep":"Спавање","lid":"Поклопац","lid_open":"Поклопац отворен","open":"Отвори поклопац","open_confirm":"Отворити поклопац? Посуда може бити врућа.","silent":"Тихи режим","f_days":"Филтер: преостало време","unavailable":"Недоступно","st_dry":"Сушење","st_clean":"Самочишћење","st_cool":"Хлађење","st_run":"У раду","st_pause":"Паузирано","st_done":"Завршено","st_idle":"Приправност","st_error":"Грешка","remaining":"Преостало","temperature":"Температура","humidity":"Влажност","filter":"Филтер","filter_low":"Замените филтер","power":"Снага","energy":"Енергија","program":"Програм","pause":"Пауза","resume":"Настави","wake":"Пробуди","child_lock":"Заштита за децу","status":"Статус","f_filter_alert":"Упозорење за филтер испод (%)","f_show":"Прикажи: {v}"},"sr-Latn":{"name":"Uređaj za reciklažu otpada od hrane","st_grind":"Mlevenje","st_sleep":"Spavanje","lid":"Poklopac","lid_open":"Poklopac otvoren","open":"Otvori poklopac","open_confirm":"Otvoriti poklopac? Posuda može biti vruća.","silent":"Tihi režim","f_days":"Filter: preostalo vreme","unavailable":"Nedostupno","st_dry":"Sušenje","st_clean":"Samočišćenje","st_cool":"Hlađenje","st_run":"U radu","st_pause":"Pauzirano","st_done":"Završeno","st_idle":"Pripravnost","st_error":"Greška","remaining":"Preostalo","temperature":"Temperatura","humidity":"Vlažnost","filter":"Filter","filter_low":"Zamenite filter","power":"Snaga","energy":"Energija","program":"Program","pause":"Pauza","resume":"Nastavi","wake":"Probudi","child_lock":"Zaštita za decu","status":"Status","f_filter_alert":"Upozorenje za filter ispod (%)","f_show":"Prikaži: {v}"},"sv":{"name":"Matavfallskvarn","st_grind":"Maler","st_sleep":"Viloläge","lid":"Lock","lid_open":"Locket öppet","open":"Öppna locket","open_confirm":"Öppna locket? Behållaren kan vara varm.","silent":"Tyst läge","f_days":"Filter: återstående tid","unavailable":"Otillgänglig","st_dry":"Torkar","st_clean":"Självrengöring","st_cool":"Svalnar","st_run":"Pågår","st_pause":"Pausad","st_done":"Klar","st_idle":"Viloläge","st_error":"Fel","remaining":"Kvar","temperature":"Temperatur","humidity":"Luftfuktighet","filter":"Filter","filter_low":"Byt filter","power":"Effekt","energy":"Energi","program":"Program","pause":"Paus","resume":"Återuppta","wake":"Väck","child_lock":"Barnlås","status":"Status","f_filter_alert":"Larma för filter under (%)","f_show":"Visa: {v}"},"tr":{"name":"Gıda atığı öğütücü","st_grind":"Öğütüyor","st_sleep":"Uyku modunda","lid":"Kapak","lid_open":"Kapak açık","open":"Kapağı aç","open_confirm":"Kapak açılsın mı? Hazne sıcak olabilir.","silent":"Sessiz mod","f_days":"Filtre: kalan süre","unavailable":"Kullanılamıyor","st_dry":"Kurutma","st_clean":"Kendi kendini temizliyor","st_cool":"Soğutma","st_run":"Çalışıyor","st_pause":"Duraklatıldı","st_done":"Tamamlandı","st_idle":"Beklemede","st_error":"Hata","remaining":"Kalan","temperature":"Sıcaklık","humidity":"Nem","filter":"Filtre","filter_low":"Filtreyi değiştirin","power":"Güç","energy":"Enerji","program":"Program","pause":"Duraklat","resume":"Devam et","wake":"Uyandır","child_lock":"Çocuk kilidi","status":"Durum","f_filter_alert":"Filtre uyarı eşiği (%)","f_show":"Göster: {v}"},"uk":{"name":"Подрібнювач харчових відходів","st_grind":"Подрібнення","st_sleep":"Режим сну","lid":"Кришка","lid_open":"Кришка відкрита","open":"Відкрити кришку","open_confirm":"Відкрити кришку? Чаша може бути гарячою.","silent":"Беззвучний режим","f_days":"Фільтр: залишилось","unavailable":"Недоступно","st_dry":"Сушіння","st_clean":"Самоочищення","st_cool":"Охолодження","st_run":"Працює","st_pause":"На паузі","st_done":"Завершено","st_idle":"Режим очікування","st_error":"Помилка","remaining":"Залишилось","temperature":"Температура","humidity":"Вологість","filter":"Фільтр","filter_low":"Замініть фільтр","power":"Потужність","energy":"Енергія","program":"Програма","pause":"Пауза","resume":"Продовжити","wake":"Розбудити","child_lock":"Захист від дітей","status":"Стан","f_filter_alert":"Тривога фільтра нижче (%)","f_show":"Показувати: {v}"}};
  const ON_RE = /^(on|true|1|open|running)$/i;
  const BAD_RE = /^(unavailable|unknown|none|)$/i;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const IMG = {"img": window.__acImg("food-recycler",0)};
  const ACTIVE = ['grind', 'dry', 'clean', 'cool', 'run'];
  // texte d'état → phase ; l'ordre compte (« not_running » avant « running », « self_cleaning » avant « drying »)
  const PHASES = [['error', /error|fault|erreur|fehler/], ['done', /finish|complet|\bdone|termin|fertig/], ['pause', /paus/], ['clean', /clean|nettoy|wash|reinig/], ['cool', /cool|refroid|abkuhl/],
    ['grind', /grind|shred|crush|mill|broy|compact|zerklein|mahl/], ['dry', /dry|sech|steril|heat|trock/], ['sleep', /sleep|sommeil|suspend/], ['idle', /idle|standby|veille|off|stop|arret|ready|pret|wait|not_running|inacti/], ['run', /run|work|process|^on$|cours|marche/]];
  const phaseOf = (v) => { const n = norm(v); return n ? (PHASES.find(([, re]) => re.test(n)) || [''])[0] : ''; };

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--fr-c:120,130,140;--fr-warn:var(--appliance-warning-color,#ffa31a)}
.p-grind{--fr-c:106,170,70}.p-dry,.p-run{--fr-c:236,138,52}.p-clean{--fr-c:60,160,220}.p-cool{--fr-c:100,180,215}.p-done{--fr-c:90,175,95}.p-pause{--fr-c:214,170,60}.p-error{--fr-c:224,72,60}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.act .badge,.p-done .badge,.p-pause .badge,.p-error .badge{background:rgba(var(--fr-c),.3);color:var(--primary-text-color)}
.alert{display:none;margin-top:4px;font-size:11px;font-weight:600;text-align:center;color:var(--fr-warn)}.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(330px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:6px}
.ctl button{display:flex;align-items:center;justify-content:center;border:0;border-radius:17px;height:34px;width:34px;padding:0;cursor:pointer;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);--mdc-icon-size:18px}
.ctl button.on{background:rgb(var(--fr-k,236,138,52));color:#1b1b1b}
.ctl button:disabled,.ctl select:disabled{opacity:.4;cursor:default}
.prg{display:flex;align-items:center;gap:6px;height:34px;box-sizing:border-box;padding:0 10px;border-radius:17px;flex:1 1 100%;min-width:0;max-width:calc(100% - 16px);color:var(--primary-text-color);background:var(--secondary-background-color,rgba(127,127,127,.18));--mdc-icon-size:18px}
.prg select{border:0;background:transparent;color:var(--primary-text-color);font:500 13px var(--paper-font-body1_-_font-family,Roboto,sans-serif);flex:1;min-width:0;cursor:pointer}.prg option{color:#111;background:#fff}
.hide{display:none!important}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--fr-warn)}
/* tuiles à droite ou à gauche : les commandes se rangent avec elles, à côté de l'appareil */
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-ill,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-ill{grid-row:2/4}
:host([tiles-pos="right"]) ha-card.ac-tp>.ctl{grid-column:2;grid-row:2}:host([tiles-pos="left"]) ha-card.ac-tp>.ctl{grid-column:1;grid-row:2}
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-tl,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-tl{grid-row:3;margin-top:6px;grid-template-columns:repeat(auto-fit,minmax(62px,1fr))}
/* ---- illustration ---- */
.food,.crumbs,.water,.steam,.heat,.okk,.err,.led{opacity:0;transition:opacity 1.2s ease}
.spin{transform-box:view-box;transform-origin:234px 84px}
.p-grind .food{opacity:1}.p-run .food,.p-pause .food{opacity:.45}
.p-dry .crumbs,.p-run .crumbs,.p-cool .crumbs,.p-done .crumbs,.p-pause .crumbs{opacity:1}
.p-grind .crumbs{opacity:.35}
.p-clean .water{opacity:1}.p-dry .heat,.p-run .heat{opacity:1;animation:frheat 3s ease-in-out infinite}
.p-dry .steam,.p-run .steam,.p-cool .steam{opacity:.8}.p-cool .steam{opacity:.35}
.p-done .okk,.p-error .err{opacity:1}
.act .led,.p-done .led,.p-pause .led,.p-error .led{opacity:1}
.p-grind .food .spin{animation:frmix 5s ease-in-out infinite}.p-grind .rotor,.p-clean .rotor{animation:frmix 2.4s ease-in-out infinite}
.p-run .food .spin{animation:frmix 14s ease-in-out infinite}.p-dry .rotor,.p-run .rotor{animation:frspin 16s linear infinite}
.p-dry .crumbs .spin,.p-run .crumbs .spin{animation:frspin 26s linear infinite}
.p-grind .bit{animation:frbit 1.1s ease-in-out infinite alternate}.bit{transform-box:fill-box;transform-origin:center}
@keyframes frspin{to{transform:rotate(360deg)}}
@keyframes frmix{0%{transform:rotate(0)}48%{transform:rotate(400deg)}52%{transform:rotate(400deg)}100%{transform:rotate(0)}}
@keyframes frbit{to{transform:rotate(70deg) scale(.72)}}
@keyframes frheat{50%{opacity:.55}}
.stm{fill:none;stroke:rgb(var(--fr-c));stroke-width:2.6;stroke-linecap:round;stroke-dasharray:12 34;filter:blur(.9px)}
.act .stm{animation:frstm 2.6s linear infinite}@keyframes frstm{from{stroke-dashoffset:46}to{stroke-dashoffset:0}}
.bub{fill:#fff;opacity:.75}.p-clean .bub{animation:frbub 1.9s ease-in infinite}
@keyframes frbub{0%{transform:translateY(8px);opacity:0}30%{opacity:.8}100%{transform:translateY(-16px);opacity:0}}
.led{fill:rgb(var(--fr-c))}.act .led{animation:frheat 2.4s ease-in-out infinite}
.time{font:700 17px var(--paper-font-body1_-_font-family,Roboto,sans-serif);fill:var(--primary-text-color);text-anchor:middle}
.lead{stroke:var(--secondary-text-color);stroke-width:.8;opacity:.35;fill:none}
.p-sleep .photo,.p-idle .photo{filter:brightness(.9)}.photo{transition:filter .6s}
.p-pause *{animation-play-state:paused!important}
.unavailable svg{filter:grayscale(.85) opacity(.6)}
.noanim *{animation:none!important}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1,var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctl{margin-top:4px}.compact .ctl button{height:24px;font-size:10px;--mdc-icon-size:14px}
.compact .tiles{margin-top:4px;gap:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px}
`;

  // Dessin : repères 300 × 190 ; hublot de l'appareil en (74.8, 35.9), vue agrandie centrée en (234, 84)
  const FOOD = [[26,0,7.2,5.8,119,'#e8752a'],[-19,18,8.4,3.6,131,'#5f9b3a'],[2,-26,7.5,3.6,114,'#c93a2c'],[14,18,5.4,5.4,162,'#e6c23e'],[-17,-3,8.9,5.9,167,'#8bbf4f'],[27,-17,7.6,4.9,135,'#f0e6d2'],[-4,17,5.1,5.6,153,'#8a5a3a'],[-8,-15,6.9,4.3,50,'#e8752a'],[26,9,7.6,4.5,169,'#5f9b3a'],[-16,7,7.6,4.2,141,'#c93a2c'],[16,-34,8.4,5.1,80,'#e6c23e'],[10,31,7.1,3.1,144,'#8bbf4f'],[-29,-16,6.6,5.5,98,'#f0e6d2'],[17,-4,5.1,5.1,54,'#8a5a3a'],[-12,17,8.6,4.4,101,'#e8752a'],[-4,-25,7.3,3.6,69,'#5f9b3a'],[18,15,6.2,3.0,104,'#c93a2c'],[-33,2,5.5,3.7,25,'#e6c23e']];
  const CRUMBS = [[-5,1,2.0],[14,35,2.1],[6,-45,1.9],[-22,17,3.0],[1,-1,3.0],[35,-0,1.1],[20,-1,2.2],[34,9,1.4],[31,2,2.3],[-32,27,1.2],[-14,-16,1.1],[-20,-19,1.3],[17,-31,1.4],[-20,-20,1.7],[-17,-14,2.5],[-13,-13,2.2],[-29,25,2.0],[12,4,1.3],[-1,33,2.5],[-25,14,2.8],[-32,-4,2.9],[32,32,2.0],[-28,-25,1.2],[18,-11,2.5],[-10,6,1.6],[-2,10,2.1],[38,25,1.4],[-15,27,2.5],[31,-11,2.2],[-44,7,1.8],[25,5,2.2],[11,5,1.7],[15,7,2.0],[27,8,2.9],[27,29,2.9],[23,14,2.0],[8,-10,2.9],[-8,0,1.1],[-27,26,1.1],[10,7,1.3],[-20,12,1.7],[-15,-42,2.0],[-30,-8,2.1],[-12,31,1.3],[7,-2,1.3],[-22,-34,2.0],[-29,32,1.4],[-36,-4,2.5],[24,-11,2.0],[-19,13,1.6],[12,-35,2.5],[5,20,1.5],[11,43,1.4],[22,-17,1.2],[12,-1,2.7],[-15,3,2.9],[-31,28,2.1],[-8,-37,2.7],[-16,33,2.7],[-19,-15,2.4]];
  const BROWN = ['#8d6238', '#a87a49', '#6f4a28', '#bd9160'];
  const BUB = [[-26, 14, 4], [-10, 26, 3], [8, 18, 5], [24, 24, 3.4], [30, 2, 2.6], [-34, -4, 3], [-4, -2, 3.6], [16, -14, 2.8]];
  const blade = (a) => `<path d="M234 84c7-4 20-7 33-2 1 3-1 6-4 7-11 3-22 1-29-5z" transform="rotate(${a} 234 84)" fill="url(#fr-steel)" stroke="#50565c" stroke-width=".6"/>`;
  const SVG = (label) => `<svg viewBox="0 0 300 190" role="img" aria-label="${label}">
 <defs><clipPath id="fr-cp"><circle cx="234" cy="84" r="47"/></clipPath>
 <radialGradient id="fr-bowl" cx=".5" cy=".45"><stop offset="0" stop-color="#3a3c40"/><stop offset=".7" stop-color="#1d1f22"/><stop offset="1" stop-color="#0b0c0d"/></radialGradient>
 <radialGradient id="fr-heat"><stop offset="0" stop-color="#ff7a1a" stop-opacity=".12"/><stop offset=".75" stop-color="#ff7a1a" stop-opacity=".3"/><stop offset="1" stop-color="#ff5a00" stop-opacity=".6"/></radialGradient>
 <linearGradient id="fr-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset="1" stop-color="#878e95"/></linearGradient>
 <linearGradient id="fr-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfdfd"/><stop offset="1" stop-color="#a9adb1"/></linearGradient>
 <radialGradient id="fr-sh"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="86" cy="172" rx="86" ry="11" fill="url(#fr-sh)"/>
 <image class="photo" href="${IMG.img}" x="8" y="14" width="160" height="168"/>
 <ellipse class="heat" cx="74.8" cy="36" rx="24" ry="4.4" fill="#ff7a1a" opacity=".5"/>
 <ellipse class="led" cx="47" cy="43.6" rx="3.6" ry="1.1"/>
 <g class="steam">${['M62 32 C56 24 68 18 61 9 S56 0 62 -7', 'M75 31 C82 22 68 16 76 6 S82 -4 75 -10', 'M88 32 C82 24 95 18 88 9 S84 0 90 -6'].map((d, i) => `<path class="stm" d="${d}" style="animation-delay:-${i * 0.9}s"/>`).join('')}</g>
 <path class="lead" d="M84 31.2 L215 36.5 M86 40.4 L200 124"/>
 <circle cx="234" cy="84" r="52" fill="url(#fr-rim)"/><circle cx="234" cy="84" r="48" fill="#26282b"/><circle cx="234" cy="84" r="47" fill="url(#fr-bowl)"/>
 <g clip-path="url(#fr-cp)">
  <g class="crumbs"><circle cx="234" cy="84" r="47" fill="#5b3c22"/><g class="spin">${CRUMBS.map(([x, y, r], i) => `<circle cx="${234 + x}" cy="${84 + y}" r="${r}" fill="${BROWN[i % 4]}"/>`).join('')}</g></g>
  <g class="water"><circle cx="234" cy="84" r="47" fill="#3c9fd6" opacity=".5"/></g>
  <g class="spin rotor">${[0, 120, 240].map(blade).join('')}<circle cx="234" cy="84" r="6.5" fill="url(#fr-steel)" stroke="#50565c" stroke-width=".7"/></g>
  <g class="food"><g class="spin">${FOOD.map(([x, y, a, b, r, c], i) => `<g transform="translate(${234 + x} ${84 + y}) rotate(${r})"><rect class="bit" x="${-a}" y="${-b}" width="${a * 2}" height="${b * 2}" rx="${(b * 0.75).toFixed(1)}" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width=".7" style="animation-delay:-${(i * 0.17).toFixed(2)}s"/></g>`).join('')}</g></g>
  <g class="water">${BUB.map(([x, y, r], i) => `<circle class="bub" cx="${234 + x}" cy="${84 + y}" r="${r}" style="animation-delay:-${(i * 0.31).toFixed(2)}s"/>`).join('')}</g>
  <circle class="heat" cx="234" cy="84" r="47" fill="url(#fr-heat)"/>
  <path d="M196 62a46 46 0 0 1 44-25c-18 6-32 17-38 34z" fill="#fff" opacity=".13"/>
 </g>
 <g class="okk"><circle cx="270" cy="121" r="12" fill="#4caf50"/><path d="M264.500 121l4 4 7-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
 <g class="err"><circle cx="270" cy="121" r="12" fill="#e0483c"/><path d="M270 114.500v7" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><circle cx="270" cy="126.200" r="1.7" fill="#fff"/></g>
 <text class="time" id="frtime" x="234" y="158"></text>
</svg>`;

  const TILES = [['temperature', 'mdi:thermometer', 'show_temperature'], ['humidity', 'mdi:water-percent', 'show_humidity'], ['filter', 'mdi:air-filter', 'show_filter'],
    ['power', 'mdi:flash', 'show_power'], ['energy', 'mdi:lightning-bolt-circle', 'show_energy']];
  // boutons : [option, icône, 1 = bascule]
  const BTNS = [['entity_wake', 'mdi:sleep-off'], ['entity_pause', 'mdi:pause'], ['entity_resume', 'mdi:play'], ['entity_open', 'mdi:package-up'], ['entity_child_lock', 'mdi:lock', 1], ['entity_silent', 'mdi:volume-off', 1]];

  class ApplianceFoodRecyclerCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy temperature humidity', entity_status: 'sensor:status', entity_running: 'binary_sensor@running;binary_sensor:running', entity_program: 'select:program',
        entity_time: 'sensor:remaining_time', entity_error: 'sensor:error', entity_lid: 'binary_sensor:lid', entity_filter: 'sensor:carbon_filter_pct',
        entity_filter_days: 'sensor:carbon_filter_days', entity_child_lock: 'switch:child_lock+set', entity_silent: 'switch:silent_mode+set',
      };
    }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const all = (hass && hass.states) || {}, reg = (hass && hass.entities) || {}, mine = Object.keys(all).filter((i) => reg[i] && /^dreame_sf25/.test(reg[i].platform || ''));
      if (!mine.length) return { entity_power: '' };
      // clé de traduction ou fin de l'entity_id, qui suit la langue de Home Assistant à l'installation
      const nm = (i) => norm(`${reg[i].translation_key || ''} ${i.split('.')[1]}`), at = (i) => all[i].attributes || {};
      const f = (dom, re, cls, no) => mine.find((i) => i.startsWith(`${dom}.`) && (!cls || at(i).device_class === cls) && (!re || re.test(nm(i))) && !(no && no.test(nm(i)))) || '';
      const pct = (i) => at(i).unit_of_measurement === '%';
      const o = {
        entity_status: f('sensor', /(^| |_)(status|state|etat|estado)( |$)/), entity_running: f('binary_sensor', null, 'running') || f('binary_sensor', /running|marche/),
        entity_program: f('select', /program|mode/), entity_time: f('sensor', /remain|restant/, '', /filt/), entity_error: f('sensor', /error|erreur|fault/),
        entity_lid: f('binary_sensor', /lid|couvercle|tapa/) || f('binary_sensor', null, 'opening') || f('binary_sensor', null, 'door'),
        entity_temperature: f('sensor', null, 'temperature'), entity_humidity: f('sensor', null, 'humidity'),
        entity_filter: mine.find((i) => i.startsWith('sensor.') && /filt/.test(nm(i)) && pct(i)) || '', entity_filter_days: mine.find((i) => i.startsWith('sensor.') && /filt/.test(nm(i)) && !pct(i)) || '',
        entity_power: f('sensor', null, 'power'), entity_energy: f('sensor', null, 'energy'),
        entity_pause: f('button', /pause/), entity_resume: f('button', /resume|reprendre/), entity_wake: f('button', /wake|reveil/), entity_open: f('button', /open|ouvrir/),
        entity_child_lock: f('switch', /child|enfant|lock/), entity_silent: f('switch', /mute|silen/),
      };
      return Object.fromEntries(Object.entries(o).filter(([, v]) => v));
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, threshold: 10, filter_alert: 10, ...c };
      this._built = false; this._was = '';
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dom(id) { return String(id || '').split('.')[0]; }
    // texte traduit par Home Assistant (états des intégrations), sinon valeur brute
    _txt(id) { const s = this._st(id); if (!s) return ''; try { if (this._hass.formatEntityState) return this._hass.formatEntityState(s); } catch (e) { /* ancienne version */ } return String(s.state); }

    _phase() {
      const c = this._c, st = this._st(c.entity_status), run = this._st(c.entity_running), p = this._num(c.entity_power), prg = this._st(c.entity_program);
      const dead = (x) => !x || BAD_RE.test(String(x.state));
      if (dead(st) && dead(run) && !isFinite(p)) return 'unavailable';
      let ph = dead(st) ? '' : phaseOf(st.state);
      const on = !dead(run) ? ON_RE.test(String(run.state)) : dead(st) && !c.entity_status && !c.entity_running && p > Number(c.threshold);
      if (!on && !ph && !dead(st) && dead(run)) ph = 'idle';
      if (on && ['', 'run', 'idle', 'sleep'].includes(ph)) ph = '';
      if (on && !ph || ph === 'run') { const q = dead(prg) ? '' : phaseOf(prg.state); ph = ['dry', 'clean', 'cool'].includes(q) ? q : 'run'; }
      if (!ph) ph = 'idle';
      const e = this._st(c.entity_error);
      if (e && !BAD_RE.test(String(e.state)) && !/^(0|ok|off|no|normal|no_?error|no_?fault|no error|aucune?)$/i.test(String(e.state))) ph = 'error';
      return ph;
    }
    // minutes restantes : nombre avec son unité, « h:mm(:ss) » ou date de fin
    _left() {
      const s = this._st(this._c.entity_time); if (!s) return NaN;
      const v = String(s.state), u = String((s.attributes || {}).unit_of_measurement || 'min').toLowerCase();
      if (/^\d{4}-\d\d-\d\dT/.test(v)) return Math.max(0, (Date.parse(v) - Date.now()) / 6e4);
      const m = v.match(/^(\d+):(\d\d)(:\d\d)?$/); if (m) return +m[1] * 60 + +m[2];
      return parseFloat(v) * (/^h/.test(u) ? 60 : /^s/.test(u) ? 1 / 60 : /^d/.test(u) ? 1440 : 1);
    }
    _press(k) {
      const id = this._c[k], d = this._dom(id), h = this._hass, hot = this._num(this._c.entity_temperature) >= 50;
      const go = () => (d === 'button' || d === 'input_button' ? h.callService(d, 'press', { entity_id: id }) : d === 'script' || d === 'scene' ? h.callService(d, 'turn_on', { entity_id: id }) : h.callService(['switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: id }));
      if (k === 'entity_open' && (hot || ACTIVE.includes(this._ph) || this._ph === 'pause')) window.applianceConfirm(this, { action: 'toggle', confirmation: { text: this._t('open_confirm') } }, go); else go();
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="frtitle"></div><div class="badge" id="frbadge"></div></div>
        ${SVG(esc(c.name || this._t('name')))}
        <div class="alert" id="fralert"></div>
        <div class="ctl" id="frctl"><label class="prg hide" id="frprg"><ha-icon icon="mdi:playlist-play"></ha-icon><select id="frsel" aria-label="${esc(this._l('program'))}"></select></label>${BTNS.map(([k, ic]) => `<button type="button" class="hide" data-b="${k}"><ha-icon icon="${ic}"></ha-icon></button>`).join('')}</div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity_status || c.entity_running || c.entity_power));
      root.getElementById('frctl').addEventListener('click', (e) => { const b = e.target.closest('button[data-b]'); if (b && !b.disabled) this._press(b.dataset.b); });
      const sel = root.getElementById('frsel');
      sel.addEventListener('change', () => this._hass.callService(this._dom(c.entity_program), 'select_option', { entity_id: c.entity_program, option: sel.value }));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(c[`entity_${el.dataset.k}`] || c.entity_filter_days)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card; let ph = this._phase();
      // fin de cycle vue en direct : « Terminé » jusqu'à l'ouverture du couvercle ou au cycle suivant
      const lid = this._st(c.entity_lid), open = !!lid && ON_RE.test(String(lid.state));
      if (ACTIVE.includes(ph)) this._was = 'act'; else if (this._was === 'act' && (ph === 'idle' || ph === 'sleep')) this._was = 'done';
      if (open && this._was === 'done') this._was = '';
      if (this._was === 'done' && (ph === 'idle' || ph === 'sleep')) ph = 'done';
      this._ph = ph;
      const act = ACTIVE.includes(ph), no = ph === 'unavailable';
      card.className = `${no ? 'unavailable' : `p-${ph}`}${act ? ' act' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${card.classList.contains('ac-tp') ? ' ac-tp' : ''}`;
      r.getElementById('frtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('frbadge'); badge.textContent = this._t(no ? 'unavailable' : `st_${ph}`); badge.style.display = c.show_status === false ? 'none' : '';
      const left = this._left(), h = Math.floor(Math.round(left) / 60), m = Math.round(left) % 60;
      r.getElementById('frtime').textContent = c.show_remaining !== false && (act || ph === 'pause') && left > 0 ? (h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`) : '';
      const fil = this._num(c.entity_filter), low = isFinite(fil) && fil <= Number(c.filter_alert);
      const al = [ph === 'error' && this._st(c.entity_error) && !BAD_RE.test(String(this._st(c.entity_error).state)) && this._txt(c.entity_error), open && this._t('lid_open'), low && this._t('filter_low')].filter(Boolean), ab = r.getElementById('fralert');
      ab.textContent = al.join(' · '); ab.classList.toggle('on', al.length > 0 && !no);

      // commandes
      const show = { entity_wake: ph === 'sleep' || ph === 'done', entity_pause: act, entity_resume: ph === 'pause' }; let any = 0;
      BTNS.forEach(([k, , tog]) => {
        const b = r.querySelector(`[data-b="${k}"]`), s = this._st(c[k]), vis = !!s && show[k] !== false; b.classList.toggle('hide', !vis); any += vis;
        if (!s) return;
        b.title = this._l(k.slice(7)); b.setAttribute('aria-label', b.title); b.disabled = String(s.state) === 'unavailable';
        if (tog) { const on = ON_RE.test(String(s.state)); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
      });
      const ps = this._st(c.entity_program), opts = ps && Array.isArray((ps.attributes || {}).options) ? ps.attributes.options : [], sel = r.getElementById('frsel');
      r.getElementById('frprg').classList.toggle('hide', !opts.length); any += opts.length;
      if (opts.length) {
        const nm = (o) => { try { return this._hass.formatEntityState ? this._hass.formatEntityState(ps, o) : o; } catch (e) { return o; } }, sig = JSON.stringify(opts.map((o) => [o, nm(o)]));
        if (sel.dataset.sig !== sig) { sel.dataset.sig = sig; sel.innerHTML = opts.map((o) => `<option value="${esc(o)}">${esc(nm(o))}</option>`).join(''); }
        sel.value = String(ps.state); sel.disabled = String(ps.state) === 'unavailable';
      }
      r.getElementById('frctl').classList.toggle('hide', c.show_controls === false || !any);

      // tuiles
      const V = {
        temperature: [c.entity_temperature, this._fmt(this._num(c.entity_temperature), 0), this._unit(c.entity_temperature, '°C')],
        humidity: [c.entity_humidity, this._fmt(this._num(c.entity_humidity), 0), '%'],
        filter: isFinite(fil) || !c.entity_filter_days ? [c.entity_filter, this._fmt(fil, 0), `%${this._st(c.entity_filter_days) ? ` · ${this._txt(c.entity_filter_days)}` : ''}`, low] : [c.entity_filter_days, this._txt(c.entity_filter_days), ''],
        power: [c.entity_power, this._fmt(this._num(c.entity_power), 0), this._unit(c.entity_power, 'W')],
        energy: [c.entity_energy, this._fmt(this._num(c.entity_energy), 2), this._unit(c.entity_energy, 'kWh')],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [has, val, unit, bad] = V[k], v = el.querySelector('.v');
        el.classList.toggle('hide', !has || c[opt] === false); el.classList.toggle('bad', !!bad);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? ''; v.replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceFoodRecyclerCard);

  /* ---- éditeur visuel ---- */
  class ApplianceFoodRecyclerCardEditor extends HTMLElement {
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
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const num = (name, min, max, unit) => ({ name, selector: { number: { min, max, step: 1, mode: 'box', unit_of_measurement: unit } } });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_status', ['sensor', 'input_select', 'select']), ent('entity_running', ['binary_sensor', 'input_boolean', 'switch']), ent('entity_program', ['select', 'input_select']), ent('entity_time', 'sensor'), ent('entity_error', ['sensor', 'binary_sensor']), ent('entity_lid', 'binary_sensor'),
        ent('entity_power', 'sensor'), num('threshold', 0, 500, 'W'), ent('entity_energy', 'sensor'), ent('entity_temperature', 'sensor'), ent('entity_humidity', 'sensor'), ent('entity_filter', 'sensor'), ent('entity_filter_days', 'sensor'), num('filter_alert', 0, 100, '%'),
        ...['entity_pause', 'entity_resume', 'entity_wake', 'entity_open'].map((k) => ent(k, ['button', 'input_button', 'script'])), ent('entity_child_lock', ['switch', 'input_boolean']), ent('entity_silent', ['switch', 'input_boolean']),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_controls'), bool('show_remaining'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      // libellés : ceux de la carte quand le nom d'option a un autre sens dans l'éditeur commun
      const L = T[window.applianceLang(T, this._c, this._hass)] || T.en, t = (k) => L[k] ?? T.en[k];
      const OWN = { entity_status: 'status', entity_running: 'st_run', entity_program: 'program', entity_lid: 'lid', entity_temperature: 'temperature', entity_filter: 'filter', entity_filter_days: 'f_days', filter_alert: 'f_filter_alert', entity_pause: 'pause', entity_resume: 'resume', entity_wake: 'wake', entity_open: 'open', entity_child_lock: 'child_lock', entity_silent: 'silent' };
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { const x = TILES.find(([, , o]) => o === s.name); return x ? t('f_show').replace('{v}', t(x[0])) : s.name === 'show_remaining' ? t('f_show').replace('{v}', t('remaining')) : OWN[s.name] ? t(OWN[s.name]) : window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceFoodRecyclerCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Broyeur-sécheur de déchets alimentaires animé (Dreame SF25 et autres) : phase, temps restant, filtre, programme.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/food-recycler.md',
  });
})();
