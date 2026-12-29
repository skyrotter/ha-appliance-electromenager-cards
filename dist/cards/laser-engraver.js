/* Carte « Graveur / découpeur laser » — custom:appliance-laser-engraver-card (#1080)
 * model: xtool_m2 → photo détourée de la xTool M2 (corps, tiges, tête et capot séparés) ; sans model, un dessin de machine fermée.
 * Le capot fermé est dessiné par-dessus. Pendant le travail, la tête balaie le plateau et la gravure apparaît ligne par ligne (en boucle,
 * ou d'après entity_progress) ; cadrage : la tête fait le tour de la zone, sans fumée.
 * État : texte de entity_status (intégration HACS ha-xtool : idle, framing, processing_ready, processing, paused, finished,
 * error_fire_warning…), sinon puissance (entity_power + threshold).
 * Alerte feu : état, entity_fire (événement triggered / cleared ou capteur binaire) ; entity_alarm : alarme générale.
 */
(() => {
  const TAG = 'appliance-laser-engraver-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Laser engraver","status":"Status","unavailable":"Unavailable","st_idle":"Idle","st_sleep":"Off","st_frame":"Framing","st_ready":"Ready","st_work":"Working","st_pause":"Paused","st_done":"Finished","st_error":"Error","st_fire":"Fire!","alarm":"Alarm: check the machine","fire":"Fire detected: check the machine now!","lid":"Lid","lid_open":"Lid open","task_time":"Job time","last_job":"Last job","hours":"Total time","sessions":"Sessions","ink":"Ink","ink_low":"Ink low","power":"Power","energy":"Energy","progress":"Progress","pause":"Pause","resume":"Resume","cancel":"Cancel the job","cancel_confirm":"Cancel the current job?","fan":"Extraction","light":"Light","camera":"Camera","f_model":"Model","m_drawing":"Drawing","f_alarm":"Alarm (binary sensor)","f_fire":"Fire alert (event or binary sensor)","f_ink_alert":"Ink alert below","f_show":"Show: {v}"},"cs":{"name":"Laserový gravír","status":"Stav","unavailable":"Nedostupné","st_idle":"Nečinný","st_sleep":"Vypnuto","st_frame":"Rámování","st_ready":"Připraveno","st_work":"Probíhá","st_pause":"Pozastaveno","st_done":"Dokončeno","st_error":"Chyba","st_fire":"Oheň!","alarm":"Alarm: zkontrolujte stroj","fire":"Zjištěn oheň: ihned zkontrolujte stroj!","lid":"Kryt","lid_open":"Kryt otevřen","task_time":"Doba úlohy","last_job":"Poslední úloha","hours":"Celkový čas","sessions":"Relace","ink":"Inkoust","ink_low":"Málo inkoustu","power":"Výkon","energy":"Energie","progress":"Průběh","pause":"Pauza","resume":"Pokračovat","cancel":"Zrušit úlohu","cancel_confirm":"Zrušit probíhající úlohu?","fan":"Odsávání","light":"Světlo","camera":"Kamera","f_model":"Model","m_drawing":"Kresba","f_alarm":"Alarm (binární senzor)","f_fire":"Požární výstraha (událost nebo binární senzor)","f_ink_alert":"Upozornění na inkoust pod","f_show":"Zobrazit: {v}"},"da":{"name":"Lasergravør","status":"Status","unavailable":"Utilgængelig","st_idle":"Inaktiv","st_sleep":"Slukket","st_frame":"Rammekørsel","st_ready":"Klar","st_work":"I gang","st_pause":"På pause","st_done":"Færdig","st_error":"Fejl","st_fire":"Brand!","alarm":"Alarm: tjek maskinen","fire":"Brand registreret: tjek maskinen nu!","lid":"Låg","lid_open":"Låg åbent","task_time":"Jobtid","last_job":"Seneste job","hours":"Samlet tid","sessions":"Sessioner","ink":"Blæk","ink_low":"Lavt blækniveau","power":"Effekt","energy":"Energi","progress":"Fremskridt","pause":"Pause","resume":"Genoptag","cancel":"Annuller jobbet","cancel_confirm":"Annullere det igangværende job?","fan":"Udsugning","light":"Lys","camera":"Kamera","f_model":"Model","m_drawing":"Tegning","f_alarm":"Alarm (binær sensor)","f_fire":"Brandalarm (hændelse eller binær sensor)","f_ink_alert":"Blækadvarsel under","f_show":"Vis: {v}"},"de":{"name":"Lasergravierer","status":"Status","unavailable":"Nicht verfügbar","st_idle":"Bereitschaft","st_sleep":"Aus","st_frame":"Rahmen abfahren","st_ready":"Bereit","st_work":"In Betrieb","st_pause":"Pausiert","st_done":"Fertig","st_error":"Fehler","st_fire":"Feuer!","alarm":"Alarm: Gerät prüfen","fire":"Feuer erkannt: sofort Gerät prüfen!","lid":"Haube","lid_open":"Haube offen","task_time":"Auftragsdauer","last_job":"Letzter Auftrag","hours":"Gesamtzeit","sessions":"Sitzungen","ink":"Tinte","ink_low":"Tinte niedrig","power":"Leistung","energy":"Energie","progress":"Fortschritt","pause":"Pause","resume":"Fortsetzen","cancel":"Auftrag abbrechen","cancel_confirm":"Laufenden Auftrag abbrechen?","fan":"Absaugung","light":"Licht","camera":"Kamera","f_model":"Modell","m_drawing":"Zeichnung","f_alarm":"Alarm (Binärsensor)","f_fire":"Feueralarm (Ereignis oder Binärsensor)","f_ink_alert":"Tintenwarnung unter","f_show":"Anzeigen: {v}"},"es":{"name":"Grabadora láser","status":"Estado","unavailable":"No disponible","st_idle":"En reposo","st_sleep":"Apagada","st_frame":"Encuadre","st_ready":"Lista","st_work":"En curso","st_pause":"En pausa","st_done":"Terminado","st_error":"Error","st_fire":"¡Fuego!","alarm":"Alarma: revisa la máquina","fire":"Fuego detectado: ¡revisa la máquina ya!","lid":"Tapa","lid_open":"Tapa abierta","task_time":"Duración del trabajo","last_job":"Último trabajo","hours":"Tiempo total","sessions":"Sesiones","ink":"Tinta","ink_low":"Tinta baja","power":"Potencia","energy":"Energía","progress":"Progreso","pause":"Pausa","resume":"Reanudar","cancel":"Cancelar el trabajo","cancel_confirm":"¿Cancelar el trabajo en curso?","fan":"Extracción","light":"Luz","camera":"Cámara","f_model":"Modelo","m_drawing":"Dibujo","f_alarm":"Alarma (sensor binario)","f_fire":"Alerta de fuego (evento o sensor binario)","f_ink_alert":"Alerta de tinta por debajo de","f_show":"Mostrar: {v}"},"fr":{"name":"Graveur laser","status":"État","unavailable":"Indisponible","st_idle":"Au repos","st_sleep":"Éteint","st_frame":"Cadrage","st_ready":"Prêt","st_work":"En cours","st_pause":"En pause","st_done":"Terminé","st_error":"Erreur","st_fire":"Feu !","alarm":"Alarme : vérifie la machine","fire":"Feu détecté : va voir la machine !","lid":"Capot","lid_open":"Capot ouvert","task_time":"Durée du travail","last_job":"Dernier travail","hours":"Durée totale","sessions":"Sessions","ink":"Encre","ink_low":"Encre faible","power":"Puissance","energy":"Énergie","progress":"Avancement","pause":"Pause","resume":"Reprendre","cancel":"Annuler le travail","cancel_confirm":"Annuler le travail en cours ?","fan":"Extraction","light":"Éclairage","camera":"Caméra","f_model":"Modèle","m_drawing":"Dessin","f_alarm":"Alarme (capteur binaire)","f_fire":"Alerte feu (événement ou capteur binaire)","f_ink_alert":"Alerte encre sous","f_show":"Afficher : {v}"},"hu":{"name":"Lézergravírozó","status":"Állapot","unavailable":"Nem elérhető","st_idle":"Tétlen","st_sleep":"Kikapcsolva","st_frame":"Keretezés","st_ready":"Kész az indításra","st_work":"Folyamatban","st_pause":"Szüneteltetve","st_done":"Befejezve","st_error":"Hiba","st_fire":"Tűz!","alarm":"Riasztás: ellenőrizd a gépet","fire":"Tűz észlelve: azonnal ellenőrizd a gépet!","lid":"Fedél","lid_open":"Fedél nyitva","task_time":"Munka ideje","last_job":"Utolsó munka","hours":"Teljes idő","sessions":"Munkamenetek","ink":"Tinta","ink_low":"Kevés tinta","power":"Teljesítmény","energy":"Energia","progress":"Haladás","pause":"Szünet","resume":"Folytatás","cancel":"Munka megszakítása","cancel_confirm":"Megszakítod a folyamatban lévő munkát?","fan":"Elszívás","light":"Világítás","camera":"Kamera","f_model":"Modell","m_drawing":"Rajz","f_alarm":"Riasztás (bináris érzékelő)","f_fire":"Tűzriasztás (esemény vagy bináris érzékelő)","f_ink_alert":"Tintafigyelmeztetés ez alatt","f_show":"Megjelenítés: {v}"},"it":{"name":"Incisore laser","status":"Stato","unavailable":"Non disponibile","st_idle":"A riposo","st_sleep":"Spento","st_frame":"Inquadratura","st_ready":"Pronto","st_work":"In corso","st_pause":"In pausa","st_done":"Terminato","st_error":"Errore","st_fire":"Fuoco!","alarm":"Allarme: controlla la macchina","fire":"Fuoco rilevato: controlla subito la macchina!","lid":"Coperchio","lid_open":"Coperchio aperto","task_time":"Durata del lavoro","last_job":"Ultimo lavoro","hours":"Tempo totale","sessions":"Sessioni","ink":"Inchiostro","ink_low":"Inchiostro scarso","power":"Potenza","energy":"Energia","progress":"Avanzamento","pause":"Pausa","resume":"Riprendi","cancel":"Annulla il lavoro","cancel_confirm":"Annullare il lavoro in corso?","fan":"Aspirazione","light":"Luce","camera":"Telecamera","f_model":"Modello","m_drawing":"Disegno","f_alarm":"Allarme (sensore binario)","f_fire":"Allerta fuoco (evento o sensore binario)","f_ink_alert":"Avviso inchiostro sotto","f_show":"Mostra: {v}"},"nb":{"name":"Lasergraverer","status":"Status","unavailable":"Utilgjengelig","st_idle":"Inaktiv","st_sleep":"Av","st_frame":"Rammekjøring","st_ready":"Klar","st_work":"Pågår","st_pause":"Pauset","st_done":"Ferdig","st_error":"Feil","st_fire":"Brann!","alarm":"Alarm: sjekk maskinen","fire":"Brann oppdaget: sjekk maskinen nå!","lid":"Lokk","lid_open":"Lokk åpent","task_time":"Jobbtid","last_job":"Siste jobb","hours":"Total tid","sessions":"Økter","ink":"Blekk","ink_low":"Lite blekk","power":"Effekt","energy":"Energi","progress":"Fremdrift","pause":"Pause","resume":"Gjenoppta","cancel":"Avbryt jobben","cancel_confirm":"Avbryte pågående jobb?","fan":"Avtrekk","light":"Lys","camera":"Kamera","f_model":"Modell","m_drawing":"Tegning","f_alarm":"Alarm (binær sensor)","f_fire":"Brannvarsel (hendelse eller binær sensor)","f_ink_alert":"Blekkvarsel under","f_show":"Vis: {v}"},"nl":{"name":"Lasergraveerder","status":"Status","unavailable":"Niet beschikbaar","st_idle":"Inactief","st_sleep":"Uit","st_frame":"Kader aftasten","st_ready":"Gereed","st_work":"Bezig","st_pause":"Gepauzeerd","st_done":"Klaar","st_error":"Fout","st_fire":"Brand!","alarm":"Alarm: controleer de machine","fire":"Brand gedetecteerd: controleer nu de machine!","lid":"Kap","lid_open":"Kap open","task_time":"Taakduur","last_job":"Laatste taak","hours":"Totale tijd","sessions":"Sessies","ink":"Inkt","ink_low":"Inkt bijna op","power":"Vermogen","energy":"Energie","progress":"Voortgang","pause":"Pauze","resume":"Hervatten","cancel":"Taak annuleren","cancel_confirm":"Huidige taak annuleren?","fan":"Afzuiging","light":"Licht","camera":"Camera","f_model":"Model","m_drawing":"Tekening","f_alarm":"Alarm (binaire sensor)","f_fire":"Brandalarm (gebeurtenis of binaire sensor)","f_ink_alert":"Inktwaarschuwing onder","f_show":"Tonen: {v}"},"pl":{"name":"Grawerka laserowa","status":"Stan","unavailable":"Niedostępne","st_idle":"Bezczynna","st_sleep":"Wyłączona","st_frame":"Kadrowanie","st_ready":"Gotowa","st_work":"W trakcie","st_pause":"Wstrzymano","st_done":"Zakończono","st_error":"Błąd","st_fire":"Ogień!","alarm":"Alarm: sprawdź maszynę","fire":"Wykryto ogień: natychmiast sprawdź maszynę!","lid":"Pokrywa","lid_open":"Pokrywa otwarta","task_time":"Czas zadania","last_job":"Ostatnie zadanie","hours":"Czas łączny","sessions":"Sesje","ink":"Tusz","ink_low":"Mało tuszu","power":"Moc","energy":"Energia","progress":"Postęp","pause":"Pauza","resume":"Wznów","cancel":"Anuluj zadanie","cancel_confirm":"Anulować bieżące zadanie?","fan":"Odciąg","light":"Światło","camera":"Kamera","f_model":"Model","m_drawing":"Rysunek","f_alarm":"Alarm (czujnik binarny)","f_fire":"Alarm pożarowy (zdarzenie lub czujnik binarny)","f_ink_alert":"Ostrzeżenie o tuszu poniżej","f_show":"Pokaż: {v}"},"pt-BR":{"name":"Gravadora a laser","status":"Estado","unavailable":"Indisponível","st_idle":"Em repouso","st_sleep":"Desligada","st_frame":"Enquadramento","st_ready":"Pronta","st_work":"Em andamento","st_pause":"Pausado","st_done":"Concluído","st_error":"Erro","st_fire":"Fogo!","alarm":"Alarme: verifique a máquina","fire":"Fogo detectado: verifique a máquina agora!","lid":"Tampa","lid_open":"Tampa aberta","task_time":"Duração do trabalho","last_job":"Último trabalho","hours":"Tempo total","sessions":"Sessões","ink":"Tinta","ink_low":"Tinta baixa","power":"Potência","energy":"Energia","progress":"Progresso","pause":"Pausar","resume":"Retomar","cancel":"Cancelar o trabalho","cancel_confirm":"Cancelar o trabalho em andamento?","fan":"Exaustão","light":"Luz","camera":"Câmera","f_model":"Modelo","m_drawing":"Desenho","f_alarm":"Alarme (sensor binário)","f_fire":"Alerta de fogo (evento ou sensor binário)","f_ink_alert":"Alerta de tinta abaixo de","f_show":"Mostrar: {v}"},"pt-PT":{"name":"Gravadora a laser","status":"Estado","unavailable":"Indisponível","st_idle":"Em repouso","st_sleep":"Desligada","st_frame":"Enquadramento","st_ready":"Pronta","st_work":"Em curso","st_pause":"Em pausa","st_done":"Terminado","st_error":"Erro","st_fire":"Fogo!","alarm":"Alarme: verifique a máquina","fire":"Fogo detetado: verifique já a máquina!","lid":"Tampa","lid_open":"Tampa aberta","task_time":"Duração do trabalho","last_job":"Último trabalho","hours":"Tempo total","sessions":"Sessões","ink":"Tinta","ink_low":"Tinta baixa","power":"Potência","energy":"Energia","progress":"Progresso","pause":"Pausa","resume":"Retomar","cancel":"Cancelar o trabalho","cancel_confirm":"Cancelar o trabalho em curso?","fan":"Extração","light":"Luz","camera":"Câmara","f_model":"Modelo","m_drawing":"Desenho","f_alarm":"Alarme (sensor binário)","f_fire":"Alerta de fogo (evento ou sensor binário)","f_ink_alert":"Alerta de tinta abaixo de","f_show":"Mostrar: {v}"},"ro":{"name":"Gravator laser","status":"Stare","unavailable":"Indisponibil","st_idle":"În repaus","st_sleep":"Oprit","st_frame":"Încadrare","st_ready":"Pregătit","st_work":"În lucru","st_pause":"În pauză","st_done":"Terminat","st_error":"Eroare","st_fire":"Foc!","alarm":"Alarmă: verifică mașina","fire":"Foc detectat: verifică imediat mașina!","lid":"Capac","lid_open":"Capac deschis","task_time":"Durata lucrării","last_job":"Ultima lucrare","hours":"Timp total","sessions":"Sesiuni","ink":"Cerneală","ink_low":"Cerneală puțină","power":"Putere","energy":"Energie","progress":"Progres","pause":"Pauză","resume":"Reia","cancel":"Anulează lucrarea","cancel_confirm":"Anulezi lucrarea în curs?","fan":"Extracție","light":"Lumină","camera":"Cameră","f_model":"Model","m_drawing":"Desen","f_alarm":"Alarmă (senzor binar)","f_fire":"Alertă de foc (eveniment sau senzor binar)","f_ink_alert":"Alertă cerneală sub","f_show":"Afișează: {v}"},"ru":{"name":"Лазерный гравёр","status":"Состояние","unavailable":"Недоступно","st_idle":"Ожидание","st_sleep":"Выключен","st_frame":"Обводка рамки","st_ready":"Готов","st_work":"Работает","st_pause":"Пауза","st_done":"Завершено","st_error":"Ошибка","st_fire":"Огонь!","alarm":"Тревога: проверьте станок","fire":"Обнаружен огонь: срочно проверьте станок!","lid":"Крышка","lid_open":"Крышка открыта","task_time":"Время задания","last_job":"Последнее задание","hours":"Общее время","sessions":"Сеансы","ink":"Чернила","ink_low":"Мало чернил","power":"Мощность","energy":"Энергия","progress":"Прогресс","pause":"Пауза","resume":"Продолжить","cancel":"Отменить задание","cancel_confirm":"Отменить текущее задание?","fan":"Вытяжка","light":"Свет","camera":"Камера","f_model":"Модель","m_drawing":"Рисунок","f_alarm":"Тревога (бинарный датчик)","f_fire":"Пожарная тревога (событие или бинарный датчик)","f_ink_alert":"Предупреждать о чернилах ниже","f_show":"Показывать: {v}"},"sr":{"name":"Ласерски гравер","status":"Стање","unavailable":"Недоступно","st_idle":"Мирује","st_sleep":"Искључен","st_frame":"Уоквиривање","st_ready":"Спреман","st_work":"У току","st_pause":"Паузирано","st_done":"Завршено","st_error":"Грешка","st_fire":"Ватра!","alarm":"Аларм: проверите машину","fire":"Откривена ватра: одмах проверите машину!","lid":"Поклопац","lid_open":"Поклопац отворен","task_time":"Трајање посла","last_job":"Последњи посао","hours":"Укупно време","sessions":"Сесије","ink":"Мастило","ink_low":"Мало мастила","power":"Снага","energy":"Енергија","progress":"Напредак","pause":"Пауза","resume":"Настави","cancel":"Откажи посао","cancel_confirm":"Отказати текући посао?","fan":"Одсисавање","light":"Светло","camera":"Камера","f_model":"Модел","m_drawing":"Цртеж","f_alarm":"Аларм (бинарни сензор)","f_fire":"Упозорење на ватру (догађај или бинарни сензор)","f_ink_alert":"Упозорење за мастило испод","f_show":"Прикажи: {v}"},"sr-Latn":{"name":"Laserski graver","status":"Stanje","unavailable":"Nedostupno","st_idle":"Miruje","st_sleep":"Isključen","st_frame":"Uokvirivanje","st_ready":"Spreman","st_work":"U toku","st_pause":"Pauzirano","st_done":"Završeno","st_error":"Greška","st_fire":"Vatra!","alarm":"Alarm: proverite mašinu","fire":"Otkrivena vatra: odmah proverite mašinu!","lid":"Poklopac","lid_open":"Poklopac otvoren","task_time":"Trajanje posla","last_job":"Poslednji posao","hours":"Ukupno vreme","sessions":"Sesije","ink":"Mastilo","ink_low":"Malo mastila","power":"Snaga","energy":"Energija","progress":"Napredak","pause":"Pauza","resume":"Nastavi","cancel":"Otkaži posao","cancel_confirm":"Otkazati tekući posao?","fan":"Odsisavanje","light":"Svetlo","camera":"Kamera","f_model":"Model","m_drawing":"Crtež","f_alarm":"Alarm (binarni senzor)","f_fire":"Upozorenje na vatru (događaj ili binarni senzor)","f_ink_alert":"Upozorenje za mastilo ispod","f_show":"Prikaži: {v}"},"sv":{"name":"Lasergravör","status":"Status","unavailable":"Otillgänglig","st_idle":"Inaktiv","st_sleep":"Av","st_frame":"Ramkörning","st_ready":"Klar att starta","st_work":"Pågår","st_pause":"Pausad","st_done":"Klar","st_error":"Fel","st_fire":"Brand!","alarm":"Larm: kontrollera maskinen","fire":"Brand upptäckt: kontrollera maskinen nu!","lid":"Lock","lid_open":"Locket öppet","task_time":"Jobbtid","last_job":"Senaste jobb","hours":"Total tid","sessions":"Sessioner","ink":"Bläck","ink_low":"Lite bläck","power":"Effekt","energy":"Energi","progress":"Förlopp","pause":"Pausa","resume":"Återuppta","cancel":"Avbryt jobbet","cancel_confirm":"Avbryta pågående jobb?","fan":"Utsug","light":"Ljus","camera":"Kamera","f_model":"Modell","m_drawing":"Teckning","f_alarm":"Larm (binär sensor)","f_fire":"Brandlarm (händelse eller binär sensor)","f_ink_alert":"Bläckvarning under","f_show":"Visa: {v}"},"tr":{"name":"Lazer kazıma makinesi","status":"Durum","unavailable":"Kullanılamıyor","st_idle":"Boşta","st_sleep":"Kapalı","st_frame":"Çerçeveleme","st_ready":"Hazır","st_work":"Çalışıyor","st_pause":"Duraklatıldı","st_done":"Bitti","st_error":"Hata","st_fire":"Yangın!","alarm":"Alarm: makineyi kontrol edin","fire":"Yangın algılandı: makineyi hemen kontrol edin!","lid":"Kapak","lid_open":"Kapak açık","task_time":"İş süresi","last_job":"Son iş","hours":"Toplam süre","sessions":"Oturumlar","ink":"Mürekkep","ink_low":"Mürekkep az","power":"Güç","energy":"Enerji","progress":"İlerleme","pause":"Duraklat","resume":"Devam et","cancel":"İşi iptal et","cancel_confirm":"Süren iş iptal edilsin mi?","fan":"Emiş","light":"Işık","camera":"Kamera","f_model":"Model","m_drawing":"Çizim","f_alarm":"Alarm (ikili sensör)","f_fire":"Yangın uyarısı (olay veya ikili sensör)","f_ink_alert":"Mürekkep uyarısı eşiği","f_show":"Göster: {v}"},"uk":{"name":"Лазерний гравер","status":"Стан","unavailable":"Недоступно","st_idle":"Очікування","st_sleep":"Вимкнено","st_frame":"Обведення рамки","st_ready":"Готовий","st_work":"Працює","st_pause":"Пауза","st_done":"Завершено","st_error":"Помилка","st_fire":"Вогонь!","alarm":"Тривога: перевірте верстат","fire":"Виявлено вогонь: негайно перевірте верстат!","lid":"Кришка","lid_open":"Кришка відкрита","task_time":"Час завдання","last_job":"Останнє завдання","hours":"Загальний час","sessions":"Сеанси","ink":"Чорнило","ink_low":"Мало чорнила","power":"Потужність","energy":"Енергія","progress":"Перебіг","pause":"Пауза","resume":"Продовжити","cancel":"Скасувати завдання","cancel_confirm":"Скасувати поточне завдання?","fan":"Витяжка","light":"Світло","camera":"Камера","f_model":"Модель","m_drawing":"Малюнок","f_alarm":"Тривога (бінарний датчик)","f_fire":"Пожежна тривога (подія або бінарний датчик)","f_ink_alert":"Попереджати про чорнило нижче","f_show":"Показувати: {v}"}};
  const IMG = {"body": {"src": window.__acImg("laser-engraver",0), "x": 50, "y": 180, "w": 1136, "h": 832}, "head": {"src": window.__acImg("laser-engraver",1), "x": 190, "y": 246, "w": 200, "h": 244}, "rail": {"src": window.__acImg("laser-engraver",2), "x": 156, "y": 276, "w": 924, "h": 170}, "lid": {"src": window.__acImg("laser-engraver",3), "x": 8, "y": 10, "w": 1220, "h": 234}};
  const ON_RE = /^(on|true|1|open|triggered|detected)$/i, BAD_RE = /^(unavailable|unknown|none|)$/i;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // l'ordre compte : « error_fire_warning » avant « error », « processing_ready » avant « processing »
  const PHASES = [['fire', /fire|flame|feu|brand/], ['error', /error|fault|fail|alarm|emergency|erreur|fehler/], ['done', /finish|complet|\bdone|termin|fertig/], ['pause', /paus/], ['idle', /cancel|abort|stop/],
    ['ready', /ready|pret\b|bereit/], ['frame', /fram|cadr|preview/], ['work', /process|work|engrav|cutting|run|print|busy|^on$|en cours|grav|decoup/], ['sleep', /sleep|^off|power_off|eteint|shutdown/], ['idle', /idle|standby|veille|wait|repos/]];
  const phaseOf = (v) => { const n = norm(v); return n ? (PHASES.find(([, re]) => re.test(n)) || ['idle'])[0] : ''; };

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--le-c:120,130,140;--le-warn:var(--appliance-warning-color,#ffa31a)}
.p-work{--le-c:240,130,40}.p-frame,.p-ready{--le-c:70,150,230}.p-done{--le-c:80,175,95}.p-pause{--le-c:214,170,60}.p-error,.p-fire,.alarm{--le-c:224,60,50}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.p-work .badge,.p-frame .badge,.p-ready .badge,.p-done .badge,.p-pause .badge,.p-error .badge,.p-fire .badge,.alarm .badge{background:rgba(var(--le-c),.3);color:var(--primary-text-color)}
.alert{display:none;margin-top:4px;font-size:11px;font-weight:600;text-align:center;color:var(--le-warn)}.alert.on{display:block}
.red .alert{font-size:13px;padding:6px 8px;border-radius:8px;background:rgba(224,50,40,.9);color:#fff}
.red{animation:leframe 1s ease-in-out infinite;box-shadow:inset 0 0 0 4px #e5352b,0 0 14px rgba(229,53,43,.6)!important}
@keyframes leframe{50%{box-shadow:inset 0 0 0 4px rgba(229,53,43,.25),0 0 4px rgba(229,53,43,.2)}}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:4px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:6px}
.ctl button{display:flex;align-items:center;justify-content:center;border:0;border-radius:17px;height:34px;width:34px;padding:0;cursor:pointer;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);--mdc-icon-size:18px}
.ctl button.on{background:#f0b040;color:#1b1b1b}.ctl button.stop{color:#e5483c}.ctl button:disabled{opacity:.4;cursor:default}
.hide{display:none!important}
.bar{height:5px;border-radius:3px;margin-top:6px;background:rgba(127,127,127,.22);overflow:hidden}.bar i{display:block;height:100%;border-radius:3px;background:rgb(var(--le-c));transition:width .6s}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile{justify-content:space-between}.tile .l{line-height:12px}.tile .l span{min-width:0;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.inks{display:flex;gap:8px;margin-top:8px}.ink{flex:1 1 0;min-width:0;cursor:pointer;font-size:10px;line-height:14px;text-align:center;color:var(--secondary-text-color);white-space:nowrap}
.ink i{display:block;height:6px;border-radius:3px;background:rgba(127,127,127,.22);overflow:hidden;margin-bottom:2px}.ink b{display:block;height:100%;border-radius:3px;background:var(--k)}.ink.low{color:var(--le-warn);font-weight:700}
:host([tiles-pos="right"]) ha-card.ac-tp>.ac-ill,:host([tiles-pos="left"]) ha-card.ac-tp>.ac-ill{grid-row:2/6}
:host([tiles-pos="right"]) ha-card.ac-tp>:is(.ctl,.bar,.inks),:host([tiles-pos="left"]) ha-card.ac-tp>:is(.ctl,.bar,.inks){grid-column:var(--le-col)}
:host([tiles-pos="right"]) ha-card{--le-col:2}:host([tiles-pos="left"]) ha-card{--le-col:1}
/* ---- illustration ---- */
.lidc,.lido,.plate,.cut,.beam,.smoke,.okk,.fire,.warn,.lamp,.frm{opacity:0;transition:opacity .7s ease}
.lidon .lidc{opacity:1}.lidoff .lido{opacity:1}.lit .lamp{opacity:.5}
.p-work .plate,.p-frame .plate,.p-ready .plate,.p-pause .plate,.p-done .plate{opacity:1}
.p-work .cut,.p-pause .cut,.p-done .cut{opacity:1}.p-work .beam,.p-frame .beam{opacity:1}.p-work .smoke{opacity:.95}.fan .smoke{opacity:.6!important}.p-frame .frm,.p-ready .frm{opacity:.9}
.p-work .smoke{transition-delay:.4s}.p-done .okk{opacity:1}.p-fire .fire{opacity:1}.p-error .warn,.alarm:not(.p-fire) .warn{opacity:1}
.gan{transform:translateY(0);transition:transform 1.2s ease}.hd{transform:translateX(0);transition:transform 1.2s ease}
.p-work .gan,.p-pause .gan{animation:legan 18s linear infinite}.p-work .hd,.p-pause .hd{animation:lehd 1.5s ease-in-out infinite alternate}.p-work .rev,.p-pause .rev{animation:lerev 18s linear infinite}
.byp .gan{animation:none!important;transform:translateY(calc(var(--p)*230px + 40px))!important}.byp .rev{animation:none!important;transform:scaleY(var(--p))!important}
.p-pause *{animation-play-state:paused!important}.p-pause .okk{opacity:0}
.p-frame .gan{animation:lefy 6s linear infinite}.p-frame .hd{animation:lefx 6s linear infinite}
.rev{transform-origin:0 520px;transform:scaleY(1)}
@keyframes legan{0%{transform:translateY(40px)}92%,100%{transform:translateY(270px)}}@keyframes lerev{0%{transform:scaleY(0)}92%,100%{transform:scaleY(1)}}
@keyframes lehd{from{transform:translateX(178px)}to{transform:translateX(552px)}}
@keyframes lefx{0%,75%,100%{transform:translateX(118px)}25%,50%{transform:translateX(612px)}}@keyframes lefy{0%,25%,100%{transform:translateY(32px)}50%,75%{transform:translateY(292px)}}
.dot{animation:ledot .16s linear infinite alternate}@keyframes ledot{from{opacity:.65}to{opacity:1}}
.sm{fill:none;stroke:#e9edf0;stroke-width:13;stroke-linecap:round;stroke-dasharray:44 150;filter:blur(5px)}.p-work .sm{animation:lesm 2.4s linear infinite}@keyframes lesm{from{stroke-dashoffset:194}to{stroke-dashoffset:0}}
.pw{fill:rgb(var(--le-c));opacity:.35}.p-work .pw,.p-frame .pw,.p-ready .pw,.p-done .pw,.p-pause .pw,.p-error .pw,.p-fire .pw{opacity:1}.p-work .pw,.p-ready .pw,.p-fire .pw{animation:leblink 1.4s ease-in-out infinite}@keyframes leblink{50%{opacity:.3}}
.fl{transform-box:fill-box;transform-origin:50% 100%;animation:lefl .5s ease-in-out infinite alternate}@keyframes lefl{from{transform:scale(1,.86)}to{transform:scale(.94,1.1)}}
.unavailable svg{filter:grayscale(.85) opacity(.6)}.p-sleep .ph{filter:brightness(.8)}
.noanim *,.noanim{animation:none!important}.noanim.p-work .gan{transform:translateY(150px)}.noanim.p-work .hd{transform:translateX(360px)}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1,var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctl{margin-top:4px}.compact .ctl button{height:24px;width:24px;--mdc-icon-size:14px}
.compact .tiles{margin-top:4px;gap:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px}
`;

  // Dessin : repères de la photo (1240 × 1040) ; la tête part en haut à gauche, sa pointe est en (258, 484)
  const im = (p, cls) => `<image class="${cls}" href="${p.src}" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" preserveAspectRatio="none"/>`;
  const DRAWN = {
    body: `<path d="M158 190H1078L1113 240L1156 870L1174 890L1160 980Q1155 1004 1130 1004H106Q80 1004 77 980L63 890L80 870L134 240Z" fill="url(#le-case)" stroke="#8d949b" stroke-width="3"/><path d="M62 890H1174" stroke="#9aa1a8" stroke-width="4"/>
 <path d="M160 250H1075L1125 846H113Z" fill="#23262a"/><path d="M160 250H1075L1084 420H148Z" fill="#3b4046"/><path d="M212 430H1020L1060 846H187Z" fill="url(#le-bed)"/><path d="M178 420L142 846M1060 420L1096 846" stroke="#aeb5bb" stroke-width="9"/>
 <circle cx="1008" cy="953" r="19" fill="#aeb4ba" stroke="#7b828a" stroke-width="3"/>`,
    rail: '<path d="M196 300H1042M196 381H1042" stroke="url(#le-rod)" stroke-width="15"/><path d="M163 282h34l2 90-15 64h-20zM1040 282h32l4 90-10 64h-14l-16-60z" fill="#8f969d"/>',
    head: '<path d="M200 252h148v116H200z" fill="#7a8188"/><path d="M200 310h100l4 168h-90z" fill="#d9dde1"/><path d="M210 326h80M210 340h80M210 354h80" stroke="#5a6168" stroke-width="6"/><path d="M200 292h180v18H200z" fill="#f08a2a"/>',
    lid: '<path d="M16 17H1220V135L1112 240L1080 190H160L136 240L16 135Z" fill="#f28a14" fill-opacity=".82" stroke="#ffb95a" stroke-width="4"/><path d="M16 135H1220" stroke="#ffcf87" stroke-width="4"/>',
  };
  const PL = 'M352 512H890L902 800H340Z'; // planche de bois
  const SVG = (label, photo) => `<svg viewBox="0 0 1240 1030" role="img" aria-label="${label}">
 <defs><linearGradient id="le-wood" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#d9b27c"/><stop offset=".5" stop-color="#e8c896"/><stop offset="1" stop-color="#cfa46a"/></linearGradient>
 <linearGradient id="le-case" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f8f9"/><stop offset="1" stop-color="#c9cdd1"/></linearGradient><linearGradient id="le-bed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2f33"/><stop offset="1" stop-color="#6b7076"/></linearGradient>
 <linearGradient id="le-rod" gradientUnits="userSpaceOnUse" x1="0" y1="292" x2="0" y2="389"><stop offset="0" stop-color="#eef1f3"/><stop offset="1" stop-color="#8b9299"/></linearGradient>
 <linearGradient id="le-lid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347" stop-opacity=".3"/><stop offset=".45" stop-color="#f58a12" stop-opacity=".14"/><stop offset="1" stop-color="#e87400" stop-opacity=".24"/></linearGradient>
 <radialGradient id="le-glow"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#e6f3ff"/><stop offset="1" stop-color="#3a7bff" stop-opacity="0"/></radialGradient>
 <radialGradient id="le-sh"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <clipPath id="le-in"><path d="M160 251H1075L1125 846H113Z"/></clipPath><clipPath id="le-rev"><rect class="rev" x="330" y="520" width="590" height="282"/></clipPath></defs>
 <ellipse cx="620" cy="1004" rx="590" ry="26" fill="url(#le-sh)"/>
 <g class="lido">${photo ? im(IMG.lid, 'ph') : DRAWN.lid}</g>
 ${photo ? im(IMG.body, 'ph') : DRAWN.body}
 <circle class="pw" cx="963" cy="954" r="9"/>
 <g clip-path="url(#le-in)">
  <path class="lamp" d="M160 251H1075L1125 846H113Z" fill="#dff1ff" style="mix-blend-mode:soft-light"/>
  <g class="plate"><path d="${PL}" transform="translate(5 9)" fill="#000" opacity=".35"/><path d="${PL}" fill="url(#le-wood)"/><path d="M352 560Q600 545 892 566M348 640Q560 660 896 632M344 730Q640 712 899 736" fill="none" stroke="#b98d55" stroke-width="3" opacity=".45"/></g>
  <path class="frm" d="M376 524H868L878 786H366Z" fill="none" stroke="#4aa8ff" stroke-width="5" stroke-dasharray="18 12"/>
  <g class="cut" clip-path="url(#le-rev)" fill="none" stroke="#54300f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
   <circle cx="620" cy="655" r="118"/><circle cx="620" cy="655" r="104" stroke-width="4"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M620 641C598 610 604 578 620 560C636 578 642 610 620 641Z" transform="rotate(${a} 620 655)" stroke-width="6" fill="#54300f" fill-opacity=".22"/>`).join('')}
   <path d="M420 560q40 18 0 60q40 18 0 60q40 18 0 70M820 560q-40 18 0 60q-40 18 0 60q-40 18 0 70" stroke-width="6"/></g>
  <g class="gan">${photo ? im(IMG.rail, 'ph') : DRAWN.rail}
   <g class="hd"><g class="beam"><path d="M253 478h10l-3 34h-4z" fill="#9fd0ff" opacity=".9"/><g class="dot"><circle cx="258" cy="512" r="42" fill="url(#le-glow)"/><circle cx="258" cy="512" r="6" fill="#fff"/></g></g>
    ${photo ? im(IMG.head, 'ph') : DRAWN.head}
    <g class="smoke">${['M264 500c30-40-20-70 14-118s-10-70 20-110', 'M250 500c-34-36 14-76-18-120s16-70-12-116', 'M276 504c46-30 8-80 48-112s0-80 40-104'].map((d, i) => `<path class="sm" d="${d}" style="animation-delay:-${i * 0.8}s"/>`).join('')}</g></g></g>
  <g class="fire">${[[470, 1], [600, 1.45], [735, 1.1]].map(([x, s], i) => `<g transform="translate(${x} 800) scale(${s})"><g class="fl" style="animation-delay:-${i * 0.17}s"><path d="M0 0C-62-10-66-78-26-112C-30-82-12-82-8-104C-4-138 6-160 34-178C28-140 66-120 62-66C60-22 36-4 0 0Z" fill="#ff6a1a"/><path d="M4-4C-30-10-30-48-8-68C-6-50 8-52 14-84C40-54 42-14 4-4Z" fill="#ffd34a"/></g></g>`).join('')}</g>
 </g>
 <path class="lidc" d="M142 168H1096L1160 806H74Z" fill="#ffcf92" style="mix-blend-mode:multiply"/>
 <g class="lidc"><path d="M130 176Q132 168 142 168H1096Q1106 168 1108 176L1172 806H62Z" fill="url(#le-lid)" stroke="#ffc56b" stroke-width="4"/><path d="M62 806H1172L1160 876Q1158 884 1148 884H88Q78 884 76 876Z" fill="#f28a14" fill-opacity=".62" stroke="#ffb95a" stroke-width="3"/>
  <path d="M590 170h52v70q0 10-10 10h-32q-10 0-10-10z" fill="#d9480f" opacity=".85"/><path d="M172 200L420 200L250 780L96 780Z" fill="#fff" opacity=".1"/><path d="M470 200L520 200L370 780L310 780Z" fill="#fff" opacity=".08"/><path d="M80 814H1154" stroke="#ffe0a8" stroke-width="4" opacity=".7"/></g>
 <g class="okk"><circle cx="1130" cy="900" r="62" fill="#4caf50"/><path d="M1102 900l20 20 36-40" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>
 <g class="warn"><circle cx="1130" cy="900" r="62" fill="#e0483c"/><path d="M1130 866v38" stroke="#fff" stroke-width="14" stroke-linecap="round"/><circle cx="1130" cy="929" r="8.500" fill="#fff"/></g>
</svg>`;

  // tuiles : [clé, icône, type (d : durée, n : nombre)]
  const TILES = [['task_time', 'mdi:timer-outline', 'd'], ['last_job', 'mdi:history', 'd'], ['hours', 'mdi:clock-outline', 'd'], ['sessions', 'mdi:counter', 'n'], ['power', 'mdi:flash', 'n'], ['energy', 'mdi:lightning-bolt-circle', 'n']];
  const INKS = [['cyan', 'C', '#12a5dc'], ['magenta', 'M', '#e0348b'], ['yellow', 'Y', '#f0c419'], ['black', 'K', '#6b7178']];
  // boutons : [option, libellé, icône, 1 = bascule]
  const BTNS = [['entity_pause', 'pause', 'mdi:pause'], ['entity_resume', 'resume', 'mdi:play'], ['entity_cancel', 'cancel', 'mdi:stop'], ['entity_fan', 'fan', 'mdi:fan', 1], ['entity_light', 'light', 'mdi:lightbulb', 1]];

  class ApplianceLaserEngraverCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity_status: 'sensor:status', entity_cover: 'binary_sensor:cover_open', entity_alarm: 'binary_sensor:alarm', entity_fire: 'event:uv_fire_alarm',
        entity_progress: 'sensor:task_progress|job_progress', entity_task_time: 'sensor:task_time', entity_last_job: 'sensor:last_job_time', entity_hours: 'sensor:working_time',
        entity_sessions: 'sensor:session_count', entity_ink_cyan: 'sensor:ink_cyan|inkjet_ink_cyan', entity_ink_magenta: 'sensor:ink_magenta|inkjet_ink_magenta',
        entity_ink_yellow: 'sensor:ink_yellow|inkjet_ink_yellow', entity_ink_black: 'sensor:ink_black|inkjet_ink_black', entity_light: 'light:fill_light|light;light+one', entity_camera: 'camera+all',
      };
    }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const all = (hass && hass.states) || {}, reg = (hass && hass.entities) || {}, mine = Object.keys(all).filter((i) => reg[i] && /xtool/.test(reg[i].platform || ''));
      if (!mine.length) return { entity_power: '' };
      const nm = (i) => norm(`${reg[i].translation_key || ''} ${i.split('.')[1]}`);
      const f = (dom, re) => mine.find((i) => i.startsWith(`${dom}.`) && re.test(nm(i))) || '', cams = mine.filter((i) => i.startsWith('camera.'));
      const o = {
        entity_status: f('sensor', /(^| |_)(status|statut|etat)( |$)/), entity_cover: f('binary_sensor', /cover|lid|capot/), entity_alarm: f('binary_sensor', /alarm/), entity_fire: f('event', /fire|feu/),
        entity_task_time: f('sensor', /task_time/), entity_last_job: f('sensor', /last_job/), entity_hours: f('sensor', /working_(seconds|time|hours)/), entity_sessions: f('sensor', /session/),
        ...Object.fromEntries(INKS.map(([k]) => [`entity_ink_${k}`, f('sensor', new RegExp(k))])),
        entity_pause: f('button', /pause/), entity_resume: f('button', /resume/), entity_cancel: f('button', /cancel/), entity_fan: f('switch', /smoking_fan|exhaust|fan/), entity_light: f('light', /fill|light/),
        entity_camera: cams.length ? cams : '',
      };
      const dev = hass.devices && hass.devices[(reg[o.entity_status || mine[0]] || {}).device_id], m2 = /\bM2\b/i.test(`${(dev && dev.model) || ''} ${(dev && dev.name) || ''}`);
      return { ...(m2 ? { model: 'xtool_m2' } : {}), ...Object.fromEntries(Object.entries(o).filter(([, v]) => v)) };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, threshold: 15, ink_alert: 10, ...c };
      this._built = false;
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
    _more(id) { window.applianceMore(this, id); }
    _dom(id) { return String(id || '').split('.')[0]; }
    _txt(id) { const s = this._st(id); if (!s) return ''; try { if (this._hass.formatEntityState) return this._hass.formatEntityState(s); } catch (e) { /* ancienne version */ } return String(s.state); }
    // durée : nombre avec son unité (s par défaut) ou « h:mm:ss » → « 1 h 05 », « 12 min », « 40 s »
    _dur(id) {
      const s = this._st(id); if (!s) return '--';
      const v = String(s.state), u = norm(this._unit(id, 's')), m = v.match(/^(\d+):(\d\d)(?::(\d\d))?$/);
      const sec = m ? (m[3] != null ? +m[1] * 3600 + +m[2] * 60 + +m[3] : +m[1] * 3600 + +m[2] * 60) : parseFloat(v) * (/^h/.test(u) ? 3600 : /^m(in|$)/.test(u) ? 60 : /^d/.test(u) ? 86400 : /^ms/.test(u) ? 0.001 : 1);
      if (!isFinite(sec)) return '--';
      if (sec < 60) return `${Math.round(sec)} s`;
      const t = Math.round(sec / 60), h = Math.floor(t / 60); return h >= 100 ? `${this._fmt(h)} h` : h ? `${h} h ${String(t % 60).padStart(2, '0')}` : `${t} min`;
    }
    _on(id) { const s = this._st(id); return !!s && ON_RE.test(String(s.state)); }

    _phase() {
      const c = this._c, st = this._st(c.entity_status), p = this._num(c.entity_power), dead = !st || BAD_RE.test(String(st.state));
      if (dead && !isFinite(p)) return 'unavailable';
      return dead ? (p > Number(c.threshold) ? 'work' : 'idle') : phaseOf(st.state) || 'idle';
    }
    // entité event : dernier type reçu (triggered / cleared) ; sinon capteur binaire
    _fire() {
      const s = this._st(this._c.entity_fire); if (!s) return false;
      return this._dom(this._c.entity_fire) === 'event' ? !BAD_RE.test(String(s.state)) && /trigger|start|detect/i.test(String((s.attributes || {}).event_type || '')) : ON_RE.test(String(s.state));
    }
    _press(k) {
      const id = this._c[k], d = this._dom(id), h = this._hass;
      const go = () => (d === 'button' || d === 'input_button' ? h.callService(d, 'press', { entity_id: id }) : d === 'script' || d === 'scene' ? h.callService(d, 'turn_on', { entity_id: id }) : h.callService(['switch', 'input_boolean', 'light', 'fan'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: id }));
      if (k === 'entity_cancel') window.applianceConfirm(this, { action: 'toggle', confirmation: { text: this._t('cancel_confirm') } }, go); else go();
    }
    _cams() { return [].concat(this._c.entity_camera || []).filter((i) => typeof i === 'string' && i); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), c = this._c;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="letitle"></div><div class="badge" id="lebadge"></div></div>
        ${SVG(esc(c.name || this._t('name')), c.model === 'xtool_m2')}
        <div class="alert" id="lealert" role="status"></div>
        <div class="bar hide" id="lebar"><i></i></div>
        <div class="ctl" id="lectl">${BTNS.map(([k, , ic]) => `<button type="button" class="hide${k === 'entity_cancel' ? ' stop' : ''}" data-b="${k}"><ha-icon icon="${ic}"></ha-icon></button>`).join('')}${this._cams().map((id, i) => `<button type="button" data-cam="${i}"><ha-icon icon="mdi:camera"></ha-icon></button>`).join('')}</div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        <div class="inks hide" id="leinks">${INKS.map(([k, a, col]) => `<div class="ink hide" data-ink="${k}" style="--k:${col}"><i><b></b></i><span>${a}</span></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(c.entity_status || c.entity_power));
      root.getElementById('lectl').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.cam) this._more(this._cams()[b.dataset.cam]); else this._press(b.dataset.b); });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(c[`entity_${el.dataset.k}`])));
      root.querySelectorAll('.ink').forEach((el) => el.addEventListener('click', () => this._more(c[`entity_ink_${el.dataset.ink}`])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, no0 = this._phase(), ph = this._fire() ? 'fire' : no0, no = ph === 'unavailable';
      const alarm = ph === 'fire' || this._on(c.entity_alarm), cov = this._st(c.entity_cover), known = !!cov && !BAD_RE.test(String(cov.state)), open = known && this._on(c.entity_cover);
      const pr = this._num(c.entity_progress), act = ph === 'work' || ph === 'pause', byp = act && isFinite(pr);
      card.className = [no ? 'unavailable' : `p-${ph}`, open ? 'lidoff' : 'lidon', alarm ? 'alarm red' : '', byp ? 'byp' : '', this._on(c.entity_light) ? 'lit' : '', this._on(c.entity_fan) ? 'fan' : '',
        c.animations === false ? 'noanim' : '', c.compact === true ? 'compact' : '', card.classList.contains('ac-tp') ? 'ac-tp' : ''].filter(Boolean).join(' ');
      card.style.setProperty('--p', byp ? Math.max(0, Math.min(1, pr / 100)) : 0);
      r.getElementById('letitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('lebadge'), sl = c.state_labels && typeof c.state_labels === 'object' ? c.state_labels[ph] : null;
      badge.textContent = sl || this._t(no ? 'unavailable' : `st_${ph}`); badge.style.display = c.show_status === false ? 'none' : '';
      const low = INKS.filter(([k]) => this._num(c[`entity_ink_${k}`]) <= Number(c.ink_alert));
      const al = [ph === 'fire' ? this._t('fire') : alarm && this._t('alarm'), ph === 'error' && this._txt(c.entity_status), open && this._t('lid_open'), low.length && `${this._t('ink_low')} (${low.map((x) => x[1]).join(', ')})`].filter(Boolean), ab = r.getElementById('lealert');
      ab.textContent = al.join(' · '); ab.classList.toggle('on', al.length > 0 && (!no || alarm));
      const bar = r.getElementById('lebar'); bar.classList.toggle('hide', !byp); bar.firstElementChild.style.width = byp ? `${Math.max(0, Math.min(100, pr))}%` : '0';

      // commandes
      const job = ['work', 'frame', 'pause', 'ready'].includes(ph) || ph === 'error', show = { entity_pause: ph === 'work', entity_resume: ph === 'pause', entity_cancel: job || ph === 'fire' }; let any = this._cams().length;
      BTNS.forEach(([k, lab, , tog]) => {
        const b = r.querySelector(`[data-b="${k}"]`), s = this._st(c[k]), vis = !!s && show[k] !== false; b.classList.toggle('hide', !vis); any += vis;
        if (!s) return;
        b.title = this._l(lab); b.setAttribute('aria-label', b.title); b.disabled = String(s.state) === 'unavailable';
        if (tog) { const on = ON_RE.test(String(s.state)); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
      });
      r.querySelectorAll('[data-cam]').forEach((b, i) => { const s = this._st(this._cams()[i]); b.title = (s && s.attributes && s.attributes.friendly_name) || this._l('camera'); b.setAttribute('aria-label', b.title); });
      r.getElementById('lectl').classList.toggle('hide', !any || c.show_controls === false);

      // tuiles
      TILES.forEach(([k, , ty]) => {
        const id = c[`entity_${k}`], el = r.querySelector(`.tile[data-k="${k}"]`), v = el.querySelector('.v'), hide = !id || c[`show_${k}`] === false;
        el.classList.toggle('hide', hide); if (hide) return;
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = k === 'power' ? this._unit(id, 'W') : k === 'energy' ? this._unit(id, 'kWh') : '';
        v.replaceChildren(ty === 'd' ? this._dur(id) : this._fmt(this._num(id), k === 'energy' ? 2 : 0), small);
      });
      let inks = 0;
      INKS.forEach(([k, a]) => {
        const id = c[`entity_ink_${k}`], n = this._num(id), el = r.querySelector(`[data-ink="${k}"]`); el.classList.toggle('hide', !id); if (!id) return; inks++;
        el.classList.toggle('low', n <= Number(c.ink_alert)); el.querySelector('b').style.width = `${isNaN(n) ? 0 : Math.max(0, Math.min(100, n))}%`;
        el.querySelector('span').textContent = `${a} ${this._fmt(n)}${isNaN(n) ? '' : ' %'}`; el.title = `${this._l('ink')} ${a}`;
      });
      r.getElementById('leinks').classList.toggle('hide', !inks || c.show_ink === false);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceLaserEngraverCard);

  /* ---- éditeur visuel ---- */
  class ApplianceLaserEngraverCardEditor extends HTMLElement {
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
      const L = T[window.applianceLang(T, this._c, this._hass)] || T.en, t = (k) => L[k] ?? T.en[k];
      const ent = (name, domain, x) => ({ name, selector: { entity: { domain, ...x } } }), bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const num = (name, min, max, unit) => ({ name, selector: { number: { min, max, step: 1, mode: 'box', unit_of_measurement: unit } } });
      const BT = ['button', 'input_button', 'script'], SW = ['switch', 'input_boolean', 'light', 'fan'], shows = [...TILES.map(([k]) => k), 'ink'];
      this._form.hass = this._hass; this._form.data = { ...this._c, ...(typeof this._c.entity_camera === 'string' ? { entity_camera: [this._c.entity_camera] } : {}) };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: t('m_drawing') }, { value: 'xtool_m2', label: 'xTool M2 (photo)' }] } } },
        { name: 'labels', selector: { object: {} } }, { name: 'state_labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []),
        ent('entity_status', ['sensor', 'select', 'input_select', 'binary_sensor']), ent('entity_cover', ['binary_sensor', 'input_boolean']), ent('entity_alarm', ['binary_sensor', 'input_boolean']), ent('entity_fire', ['event', 'binary_sensor', 'input_boolean']), ent('entity_progress', 'sensor'),
        ...TILES.slice(0, 4).map(([k]) => ent(`entity_${k}`, 'sensor')), ...INKS.map(([k]) => ent(`entity_ink_${k}`, 'sensor')), num('ink_alert', 0, 100, '%'),
        ent('entity_power', 'sensor'), num('threshold', 0, 500, 'W'), ent('entity_energy', 'sensor'),
        ent('entity_pause', BT), ent('entity_resume', BT), ent('entity_cancel', BT), ent('entity_fan', SW), ent('entity_light', SW), ent('entity_camera', 'camera', { multiple: true }),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_controls'), ...shows.map((k) => bool(`show_${k}`)), bool('animations')] },
      ];
      const OWN = { model: 'f_model', entity_status: 'status', entity_cover: 'lid', entity_alarm: 'f_alarm', entity_fire: 'f_fire', entity_progress: 'progress', ink_alert: 'f_ink_alert', entity_pause: 'pause', entity_resume: 'resume', entity_cancel: 'cancel', entity_fan: 'fan', entity_light: 'light', entity_camera: 'camera', ...Object.fromEntries(TILES.map(([k]) => [`entity_${k}`, k])) };
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => {
        const sh = /^show_(.+)$/.exec(s.name || ''), ik = /^entity_ink_(\w+)$/.exec(s.name || '');
        return sh && shows.includes(sh[1]) ? t('f_show').replace('{v}', t(sh[1])) : ik ? `${t('ink')} ${INKS.find(([k]) => k === ik[1])[1]} (${ik[1]})` : OWN[s.name] ? t(OWN[s.name]) : window.applianceEditorLabel(s.name, this._hass);
      };
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceLaserEngraverCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Graveur / découpeur laser animé (xTool M2 et autres) : capot, gravure, alerte feu, durées, encres, boutons.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/laser-engraver.md',
  });
})();
