/* Carte « Brosse à dents électrique » — custom:appliance-toothbrush-card
 * Brosse posée sur son socle de charge : photo (Oral-B iO) ou dessin. L'écran de la brosse montre la batterie (au repos, en charge)
 * ou les secteurs de la bouche (pendant le brossage) ; la bague lumineuse prend la couleur de la pression (vert : bonne, rouge : trop
 * forte, blanc : trop faible) ; le socle s'éclaire en charge.
 * Intégration Oral-B de Home Assistant : il suffit de choisir l'appareil (ou l'entité d'état), les autres entités du même appareil
 * sont trouvées par leur translation_key (batterie et signal par leur device_class). Chaque entité reste réglable à la main.
 */
(() => {
  const TAG = 'appliance-toothbrush-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Electric toothbrush","brushing":"Brushing","charging":"Charging","idle":"Idle","standby":"Standby","off":"Off","out":"Out of range","battery":"Battery","brushing_time":"Brushing time","last":"Last brushing","sector":"Sector","pressure_high":"Too much pressure","mode":"Mode","pressure":"Pressure","signal":"Signal","style_photo":"Photo","style_drawing":"Drawing","f_device":"Toothbrush (Oral-B device)","f_entity_state":"State","f_entity_battery":"Battery","f_entity_time":"Brushing time","f_entity_sector":"Sector","f_entity_sectors":"Number of sectors","f_entity_mode":"Brushing mode","f_entity_pressure":"Pressure","f_entity_signal":"Signal strength","f_target_seconds":"Brushing goal (s)","f_show_battery":"Battery tile","f_show_time":"Brushing time tile","f_show_mode":"Mode tile","f_show_pressure":"Pressure tile","f_show_sector":"Sector tile","f_show_signal":"Signal tile"},"cs":{"name":"Elektrický zubní kartáček","brushing":"Čištění","charging":"Nabíjení","idle":"Nečinný","standby":"Pohotovost","off":"Vypnuto","out":"Mimo dosah","battery":"Baterie","brushing_time":"Doba čištění","last":"Poslední čištění","sector":"Sektor","pressure_high":"Příliš velký tlak","mode":"Režim","pressure":"Tlak","signal":"Signál","style_photo":"Fotografie","style_drawing":"Kresba","f_device":"Zubní kartáček (zařízení Oral-B)","f_entity_state":"Stav","f_entity_battery":"Baterie","f_entity_time":"Doba čištění","f_entity_sector":"Sektor","f_entity_sectors":"Počet sektorů","f_entity_mode":"Režim čištění","f_entity_pressure":"Tlak","f_entity_signal":"Síla signálu","f_target_seconds":"Cíl čištění (s)","f_show_battery":"Dlaždice baterie","f_show_time":"Dlaždice doby čištění","f_show_mode":"Dlaždice režimu","f_show_pressure":"Dlaždice tlaku","f_show_sector":"Dlaždice sektoru","f_show_signal":"Dlaždice signálu"},"da":{"name":"Elektrisk tandbørste","brushing":"Børster","charging":"Oplader","idle":"Inaktiv","standby":"Standby","off":"Slukket","out":"Uden for rækkevidde","battery":"Batteri","brushing_time":"Børstetid","last":"Seneste børstning","sector":"Sektor","pressure_high":"For meget tryk","mode":"Tilstand","pressure":"Tryk","signal":"Signal","style_photo":"Foto","style_drawing":"Tegning","f_device":"Tandbørste (Oral-B-enhed)","f_entity_state":"Status","f_entity_battery":"Batteri","f_entity_time":"Børstetid","f_entity_sector":"Sektor","f_entity_sectors":"Antal sektorer","f_entity_mode":"Børstetilstand","f_entity_pressure":"Tryk","f_entity_signal":"Signalstyrke","f_target_seconds":"Børstemål (s)","f_show_battery":"Felt batteri","f_show_time":"Felt børstetid","f_show_mode":"Felt tilstand","f_show_pressure":"Felt tryk","f_show_sector":"Felt sektor","f_show_signal":"Felt signal"},"de":{"name":"Elektrische Zahnbürste","brushing":"Putzen","charging":"Lädt","idle":"Bereit","standby":"Standby","off":"Aus","out":"Außer Reichweite","battery":"Akku","brushing_time":"Putzdauer","last":"Letztes Putzen","sector":"Sektor","pressure_high":"Zu viel Druck","mode":"Modus","pressure":"Druck","signal":"Signal","style_photo":"Foto","style_drawing":"Zeichnung","f_device":"Zahnbürste (Oral-B-Gerät)","f_entity_state":"Zustand","f_entity_battery":"Akku","f_entity_time":"Putzdauer","f_entity_sector":"Sektor","f_entity_sectors":"Anzahl der Sektoren","f_entity_mode":"Putzmodus","f_entity_pressure":"Druck","f_entity_signal":"Signalstärke","f_target_seconds":"Putzziel (s)","f_show_battery":"Kachel Akku","f_show_time":"Kachel Putzdauer","f_show_mode":"Kachel Modus","f_show_pressure":"Kachel Druck","f_show_sector":"Kachel Sektor","f_show_signal":"Kachel Signal"},"es":{"name":"Cepillo de dientes eléctrico","brushing":"Cepillando","charging":"Cargando","idle":"En reposo","standby":"En espera","off":"Apagado","out":"Fuera de alcance","battery":"Batería","brushing_time":"Tiempo de cepillado","last":"Último cepillado","sector":"Sector","pressure_high":"Demasiada presión","mode":"Modo","pressure":"Presión","signal":"Señal","style_photo":"Foto","style_drawing":"Dibujo","f_device":"Cepillo de dientes (dispositivo Oral-B)","f_entity_state":"Estado","f_entity_battery":"Batería","f_entity_time":"Tiempo de cepillado","f_entity_sector":"Sector","f_entity_sectors":"Número de sectores","f_entity_mode":"Modo de cepillado","f_entity_pressure":"Presión","f_entity_signal":"Intensidad de la señal","f_target_seconds":"Objetivo de cepillado (s)","f_show_battery":"Mosaico batería","f_show_time":"Mosaico tiempo de cepillado","f_show_mode":"Mosaico modo","f_show_pressure":"Mosaico presión","f_show_sector":"Mosaico sector","f_show_signal":"Mosaico señal"},"fr":{"name":"Brosse à dents électrique","brushing":"Brossage","charging":"En charge","idle":"Au repos","standby":"En veille","off":"Éteinte","out":"Hors de portée","battery":"Batterie","brushing_time":"Temps de brossage","last":"Dernier brossage","sector":"Secteur","pressure_high":"Pression trop forte","mode":"Mode","pressure":"Pression","signal":"Signal","style_photo":"Photo","style_drawing":"Dessin","f_device":"Brosse à dents (appareil Oral-B)","f_entity_state":"État","f_entity_battery":"Batterie","f_entity_time":"Temps de brossage","f_entity_sector":"Secteur","f_entity_sectors":"Nombre de secteurs","f_entity_mode":"Mode de brossage","f_entity_pressure":"Pression","f_entity_signal":"Force du signal","f_target_seconds":"Objectif de brossage (s)","f_show_battery":"Tuile batterie","f_show_time":"Tuile temps de brossage","f_show_mode":"Tuile mode","f_show_pressure":"Tuile pression","f_show_sector":"Tuile secteur","f_show_signal":"Tuile signal"},"hu":{"name":"Elektromos fogkefe","brushing":"Fogmosás","charging":"Töltés","idle":"Tétlen","standby":"Készenlét","off":"Kikapcsolva","out":"Hatótávon kívül","battery":"Akkumulátor","brushing_time":"Fogmosási idő","last":"Utolsó fogmosás","sector":"Szektor","pressure_high":"Túl nagy nyomás","mode":"Mód","pressure":"Nyomás","signal":"Jel","style_photo":"Fénykép","style_drawing":"Rajz","f_device":"Fogkefe (Oral-B eszköz)","f_entity_state":"Állapot","f_entity_battery":"Akkumulátor","f_entity_time":"Fogmosási idő","f_entity_sector":"Szektor","f_entity_sectors":"Szektorok száma","f_entity_mode":"Fogmosási mód","f_entity_pressure":"Nyomás","f_entity_signal":"Jelerősség","f_target_seconds":"Fogmosási cél (s)","f_show_battery":"Akkumulátor csempe","f_show_time":"Fogmosási idő csempe","f_show_mode":"Mód csempe","f_show_pressure":"Nyomás csempe","f_show_sector":"Szektor csempe","f_show_signal":"Jel csempe"},"it":{"name":"Spazzolino elettrico","brushing":"Spazzolatura","charging":"In carica","idle":"A riposo","standby":"In standby","off":"Spento","out":"Fuori portata","battery":"Batteria","brushing_time":"Tempo di spazzolatura","last":"Ultima spazzolatura","sector":"Settore","pressure_high":"Troppa pressione","mode":"Modalità","pressure":"Pressione","signal":"Segnale","style_photo":"Foto","style_drawing":"Disegno","f_device":"Spazzolino (dispositivo Oral-B)","f_entity_state":"Stato","f_entity_battery":"Batteria","f_entity_time":"Tempo di spazzolatura","f_entity_sector":"Settore","f_entity_sectors":"Numero di settori","f_entity_mode":"Modalità di spazzolatura","f_entity_pressure":"Pressione","f_entity_signal":"Intensità del segnale","f_target_seconds":"Obiettivo di spazzolatura (s)","f_show_battery":"Riquadro batteria","f_show_time":"Riquadro tempo di spazzolatura","f_show_mode":"Riquadro modalità","f_show_pressure":"Riquadro pressione","f_show_sector":"Riquadro settore","f_show_signal":"Riquadro segnale"},"nb":{"name":"Elektrisk tannbørste","brushing":"Pusser","charging":"Lader","idle":"Inaktiv","standby":"Hvilemodus","off":"Av","out":"Utenfor rekkevidde","battery":"Batteri","brushing_time":"Pussetid","last":"Siste tannpuss","sector":"Sektor","pressure_high":"For mye trykk","mode":"Modus","pressure":"Trykk","signal":"Signal","style_photo":"Foto","style_drawing":"Tegning","f_device":"Tannbørste (Oral-B-enhet)","f_entity_state":"Status","f_entity_battery":"Batteri","f_entity_time":"Pussetid","f_entity_sector":"Sektor","f_entity_sectors":"Antall sektorer","f_entity_mode":"Pussemodus","f_entity_pressure":"Trykk","f_entity_signal":"Signalstyrke","f_target_seconds":"Pussemål (s)","f_show_battery":"Flis batteri","f_show_time":"Flis pussetid","f_show_mode":"Flis modus","f_show_pressure":"Flis trykk","f_show_sector":"Flis sektor","f_show_signal":"Flis signal"},"nl":{"name":"Elektrische tandenborstel","brushing":"Poetsen","charging":"Opladen","idle":"Inactief","standby":"Stand-by","off":"Uit","out":"Buiten bereik","battery":"Batterij","brushing_time":"Poetstijd","last":"Laatste poetsbeurt","sector":"Sector","pressure_high":"Te veel druk","mode":"Modus","pressure":"Druk","signal":"Signaal","style_photo":"Foto","style_drawing":"Tekening","f_device":"Tandenborstel (Oral-B-apparaat)","f_entity_state":"Status","f_entity_battery":"Batterij","f_entity_time":"Poetstijd","f_entity_sector":"Sector","f_entity_sectors":"Aantal sectoren","f_entity_mode":"Poetsmodus","f_entity_pressure":"Druk","f_entity_signal":"Signaalsterkte","f_target_seconds":"Poetsdoel (s)","f_show_battery":"Tegel batterij","f_show_time":"Tegel poetstijd","f_show_mode":"Tegel modus","f_show_pressure":"Tegel druk","f_show_sector":"Tegel sector","f_show_signal":"Tegel signaal"},"pl":{"name":"Szczoteczka elektryczna","brushing":"Szczotkowanie","charging":"Ładowanie","idle":"Bezczynna","standby":"Czuwanie","off":"Wyłączona","out":"Poza zasięgiem","battery":"Bateria","brushing_time":"Czas szczotkowania","last":"Ostatnie szczotkowanie","sector":"Sektor","pressure_high":"Za duży nacisk","mode":"Tryb","pressure":"Nacisk","signal":"Sygnał","style_photo":"Zdjęcie","style_drawing":"Rysunek","f_device":"Szczoteczka (urządzenie Oral-B)","f_entity_state":"Stan","f_entity_battery":"Bateria","f_entity_time":"Czas szczotkowania","f_entity_sector":"Sektor","f_entity_sectors":"Liczba sektorów","f_entity_mode":"Tryb szczotkowania","f_entity_pressure":"Nacisk","f_entity_signal":"Siła sygnału","f_target_seconds":"Cel szczotkowania (s)","f_show_battery":"Kafelek baterii","f_show_time":"Kafelek czasu szczotkowania","f_show_mode":"Kafelek trybu","f_show_pressure":"Kafelek nacisku","f_show_sector":"Kafelek sektora","f_show_signal":"Kafelek sygnału"},"pt-BR":{"name":"Escova de dentes elétrica","brushing":"Escovando","charging":"Carregando","idle":"Em repouso","standby":"Em espera","off":"Desligada","out":"Fora de alcance","battery":"Bateria","brushing_time":"Tempo de escovação","last":"Última escovação","sector":"Setor","pressure_high":"Pressão excessiva","mode":"Modo","pressure":"Pressão","signal":"Sinal","style_photo":"Foto","style_drawing":"Desenho","f_device":"Escova de dentes (dispositivo Oral-B)","f_entity_state":"Estado","f_entity_battery":"Bateria","f_entity_time":"Tempo de escovação","f_entity_sector":"Setor","f_entity_sectors":"Número de setores","f_entity_mode":"Modo de escovação","f_entity_pressure":"Pressão","f_entity_signal":"Intensidade do sinal","f_target_seconds":"Meta de escovação (s)","f_show_battery":"Bloco bateria","f_show_time":"Bloco tempo de escovação","f_show_mode":"Bloco modo","f_show_pressure":"Bloco pressão","f_show_sector":"Bloco setor","f_show_signal":"Bloco sinal"},"pt-PT":{"name":"Escova de dentes elétrica","brushing":"A escovar","charging":"A carregar","idle":"Em repouso","standby":"Em espera","off":"Desligada","out":"Fora de alcance","battery":"Bateria","brushing_time":"Tempo de escovagem","last":"Última escovagem","sector":"Setor","pressure_high":"Pressão excessiva","mode":"Modo","pressure":"Pressão","signal":"Sinal","style_photo":"Foto","style_drawing":"Desenho","f_device":"Escova de dentes (dispositivo Oral-B)","f_entity_state":"Estado","f_entity_battery":"Bateria","f_entity_time":"Tempo de escovagem","f_entity_sector":"Setor","f_entity_sectors":"Número de setores","f_entity_mode":"Modo de escovagem","f_entity_pressure":"Pressão","f_entity_signal":"Intensidade do sinal","f_target_seconds":"Objetivo de escovagem (s)","f_show_battery":"Mosaico bateria","f_show_time":"Mosaico tempo de escovagem","f_show_mode":"Mosaico modo","f_show_pressure":"Mosaico pressão","f_show_sector":"Mosaico setor","f_show_signal":"Mosaico sinal"},"ro":{"name":"Periuță de dinți electrică","brushing":"Periere","charging":"Se încarcă","idle":"Inactivă","standby":"Așteptare","off":"Oprită","out":"În afara razei","battery":"Baterie","brushing_time":"Timp de periere","last":"Ultima periere","sector":"Sector","pressure_high":"Presiune prea mare","mode":"Mod","pressure":"Presiune","signal":"Semnal","style_photo":"Fotografie","style_drawing":"Desen","f_device":"Periuță de dinți (dispozitiv Oral-B)","f_entity_state":"Stare","f_entity_battery":"Baterie","f_entity_time":"Timp de periere","f_entity_sector":"Sector","f_entity_sectors":"Număr de sectoare","f_entity_mode":"Mod de periere","f_entity_pressure":"Presiune","f_entity_signal":"Putere semnal","f_target_seconds":"Obiectiv de periere (s)","f_show_battery":"Dală baterie","f_show_time":"Dală timp de periere","f_show_mode":"Dală mod","f_show_pressure":"Dală presiune","f_show_sector":"Dală sector","f_show_signal":"Dală semnal"},"ru":{"name":"Электрическая зубная щётка","brushing":"Чистка","charging":"Зарядка","idle":"Ожидание","standby":"Спящий режим","off":"Выключена","out":"Вне зоны","battery":"Батарея","brushing_time":"Время чистки","last":"Последняя чистка","sector":"Сектор","pressure_high":"Слишком сильное давление","mode":"Режим","pressure":"Давление","signal":"Сигнал","style_photo":"Фото","style_drawing":"Рисунок","f_device":"Зубная щётка (устройство Oral-B)","f_entity_state":"Состояние","f_entity_battery":"Батарея","f_entity_time":"Время чистки","f_entity_sector":"Сектор","f_entity_sectors":"Число секторов","f_entity_mode":"Режим чистки","f_entity_pressure":"Давление","f_entity_signal":"Уровень сигнала","f_target_seconds":"Цель чистки (с)","f_show_battery":"Плитка батареи","f_show_time":"Плитка времени чистки","f_show_mode":"Плитка режима","f_show_pressure":"Плитка давления","f_show_sector":"Плитка сектора","f_show_signal":"Плитка сигнала"},"sr":{"name":"Електрична четкица за зубе","brushing":"Прање зуба","charging":"Пуни се","idle":"Неактивна","standby":"Стање приправности","off":"Искључена","out":"Ван домета","battery":"Батерија","brushing_time":"Време прања","last":"Последње прање","sector":"Сектор","pressure_high":"Превелик притисак","mode":"Режим","pressure":"Притисак","signal":"Сигнал","style_photo":"Фотографија","style_drawing":"Цртеж","f_device":"Четкица за зубе (Oral-B уређај)","f_entity_state":"Стање","f_entity_battery":"Батерија","f_entity_time":"Време прања","f_entity_sector":"Сектор","f_entity_sectors":"Број сектора","f_entity_mode":"Режим прања","f_entity_pressure":"Притисак","f_entity_signal":"Јачина сигнала","f_target_seconds":"Циљ прања (s)","f_show_battery":"Плочица батерије","f_show_time":"Плочица времена прања","f_show_mode":"Плочица режима","f_show_pressure":"Плочица притиска","f_show_sector":"Плочица сектора","f_show_signal":"Плочица сигнала"},"sr-Latn":{"name":"Električna četkica za zube","brushing":"Pranje zuba","charging":"Puni se","idle":"Neaktivna","standby":"Stanje pripravnosti","off":"Isključena","out":"Van dometa","battery":"Baterija","brushing_time":"Vreme pranja","last":"Poslednje pranje","sector":"Sektor","pressure_high":"Prevelik pritisak","mode":"Režim","pressure":"Pritisak","signal":"Signal","style_photo":"Fotografija","style_drawing":"Crtež","f_device":"Četkica za zube (Oral-B uređaj)","f_entity_state":"Stanje","f_entity_battery":"Baterija","f_entity_time":"Vreme pranja","f_entity_sector":"Sektor","f_entity_sectors":"Broj sektora","f_entity_mode":"Režim pranja","f_entity_pressure":"Pritisak","f_entity_signal":"Jačina signala","f_target_seconds":"Cilj pranja (s)","f_show_battery":"Pločica baterije","f_show_time":"Pločica vremena pranja","f_show_mode":"Pločica režima","f_show_pressure":"Pločica pritiska","f_show_sector":"Pločica sektora","f_show_signal":"Pločica signala"},"sv":{"name":"Eltandborste","brushing":"Borstar","charging":"Laddar","idle":"Inaktiv","standby":"Viloläge","off":"Av","out":"Utom räckvidd","battery":"Batteri","brushing_time":"Borsttid","last":"Senaste borstning","sector":"Sektor","pressure_high":"För hårt tryck","mode":"Läge","pressure":"Tryck","signal":"Signal","style_photo":"Foto","style_drawing":"Teckning","f_device":"Tandborste (Oral-B-enhet)","f_entity_state":"Status","f_entity_battery":"Batteri","f_entity_time":"Borsttid","f_entity_sector":"Sektor","f_entity_sectors":"Antal sektorer","f_entity_mode":"Borstläge","f_entity_pressure":"Tryck","f_entity_signal":"Signalstyrka","f_target_seconds":"Borstmål (s)","f_show_battery":"Ruta batteri","f_show_time":"Ruta borsttid","f_show_mode":"Ruta läge","f_show_pressure":"Ruta tryck","f_show_sector":"Ruta sektor","f_show_signal":"Ruta signal"},"uk":{"name":"Електрична зубна щітка","brushing":"Чищення","charging":"Заряджання","idle":"Очікування","standby":"Сплячий режим","off":"Вимкнена","out":"Поза зоною","battery":"Батарея","brushing_time":"Час чищення","last":"Останнє чищення","sector":"Сектор","pressure_high":"Надто сильний тиск","mode":"Режим","pressure":"Тиск","signal":"Сигнал","style_photo":"Фото","style_drawing":"Малюнок","f_device":"Зубна щітка (пристрій Oral-B)","f_entity_state":"Стан","f_entity_battery":"Батарея","f_entity_time":"Час чищення","f_entity_sector":"Сектор","f_entity_sectors":"Кількість секторів","f_entity_mode":"Режим чищення","f_entity_pressure":"Тиск","f_entity_signal":"Рівень сигналу","f_target_seconds":"Мета чищення (с)","f_show_battery":"Плитка батареї","f_show_time":"Плитка часу чищення","f_show_mode":"Плитка режиму","f_show_pressure":"Плитка тиску","f_show_sector":"Плитка сектора","f_show_signal":"Плитка сигналу"}};
  const PLATFORM = 'oralb';
  // option de la carte → translation_key de l'intégration Oral-B (batterie et signal : device_class)
  const KEYS = { entity_state: 'toothbrush_state', entity_time: 'time', entity_sector: 'sector', entity_sectors: 'number_of_sectors', entity_mode: 'mode', entity_pressure: 'pressure' };
  const CLASSES = { entity_battery: 'battery', entity_signal: 'signal_strength' };
  // sans registre d'entités : suffixes des entity_id anglais (sensor.<brosse>_time…)
  const SUFFIX = { entity_time: 'time', entity_sector: 'sector', entity_sectors: 'number_of_sectors', entity_mode: 'mode', entity_pressure: 'pressure', entity_battery: 'battery', entity_signal: 'signal_strength' };
  const ENT = ['entity_state', 'entity_battery', 'entity_time', 'entity_sector', 'entity_sectors', 'entity_mode', 'entity_pressure', 'entity_signal'];
  const TILES = [['battery', 'mdi:battery', 'entity_battery', 'show_battery'], ['time', 'mdi:timer-outline', 'entity_time', 'show_time'], ['mode', 'mdi:tooth-outline', 'entity_mode', 'show_mode'],
    ['pressure', 'mdi:gauge', 'entity_pressure', 'show_pressure'], ['sector', 'mdi:chart-pie', 'entity_sector', 'show_sector'], ['signal', 'mdi:bluetooth', 'entity_signal', 'show_signal']];
  const IMG = window.__acImg("toothbrush",0);

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--tb-ok:var(--appliance-ok-color,#43d17a);--tb-charge:var(--appliance-cold-color,#4aa8ff);
  --tb-warn:var(--appliance-warn-color,#ffb02e);--tb-err:var(--appliance-error-color,#ff4d3f)}
.head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.brushing .badge{background:color-mix(in srgb,var(--tb-ok) 22%,transparent);color:var(--tb-ok)}
.charging .badge{background:color-mix(in srgb,var(--tb-charge) 22%,transparent);color:var(--tb-charge)}
.body{display:flex;align-items:center;gap:8px 16px;margin-top:4px}
svg.tb{display:block;flex:none;height:calc(210px * var(--illus-scale,1));width:auto;max-width:40%;cursor:pointer;overflow:visible}
.side{flex:1 1 0;min-width:0}
.big{font-size:30px;line-height:34px;font-weight:700;color:var(--primary-text-color);font-variant-numeric:tabular-nums}
.big small{font-size:15px;font-weight:500;margin-left:2px;color:var(--secondary-text-color)}
.brushing .big{color:var(--tb-ok)}.charging .big{color:var(--tb-charge)}
.lbl0{font-size:11px;color:var(--secondary-text-color)}
.bar{position:relative;height:6px;margin:6px 0 4px;border-radius:3px;background:var(--secondary-background-color,rgba(127,127,127,.2));overflow:hidden}
.bar i{display:block;height:100%;width:0;border-radius:3px;background:var(--tb-ok);transition:width .9s linear}
.bar.low i{background:var(--tb-warn)}.bar.crit i{background:var(--tb-err)}.charging .bar i{background:var(--tb-charge)}
.bar b{position:absolute;top:0;bottom:0;width:2px;background:var(--card-background-color,var(--ha-card-background,#1c1c1e))}
.sub{font-size:12px;line-height:16px;color:var(--secondary-text-color);min-height:16px;margin-bottom:8px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.alert .v{color:var(--tb-err)}
/* ---- illustration ---- */
.scr{fill:#07080a}.scr-c{opacity:0;transition:opacity .3s}
.st-idle .scr-bat,.charging .scr-bat,.brushing .scr-sec{opacity:1}
.bt-o{fill:none;stroke:#c9ced6;stroke-width:3}.bt-f{fill:var(--tb-ok);transition:height .6s,y .6s}
.bt-f.low{fill:var(--tb-warn)}.bt-f.crit{fill:var(--tb-err)}.charging .bt-f{fill:var(--tb-charge)}
.bolt{fill:#fff;opacity:0}.charging .bolt{opacity:1;animation:tbblink 1.8s ease-in-out infinite}
.sec{fill:none;stroke:#30343c;stroke-width:9}.sec.done{stroke:var(--tb-ok)}.sec.cur{stroke:#fff;animation:tbblink 1s ease-in-out infinite}
.prog{fill:#30343c}.prog-f{fill:var(--tb-ok)}
.ring{fill:none;stroke:transparent;stroke-width:7;transition:stroke .3s}
.brushing .ring{stroke:var(--tb-ok);filter:drop-shadow(0 0 5px var(--tb-ok))}
.brushing.p-high .ring{stroke:var(--tb-err);filter:drop-shadow(0 0 6px var(--tb-err))}
.brushing.p-low .ring{stroke:#f4f6ff;filter:drop-shadow(0 0 5px #fff)}
.glow{fill:url(#tbglow);opacity:0;transition:opacity .6s}.charging .glow{opacity:.95;animation:tbglow 2.6s ease-in-out infinite alternate}
.wave{fill:none;stroke:var(--tb-ok);stroke-width:4;stroke-linecap:round;opacity:0}
.brushing .wave{animation:tbwave .5s ease-out infinite}.brushing .wave.w2{animation-delay:-.25s}
.out svg.tb .brush{opacity:.55;filter:grayscale(.6)}
.noanim *{animation:none!important}
/* dessin */
.d-ch{fill:url(#tbch);stroke:#9aa1ad;stroke-width:2}.d-ch2{fill:#f4f5f8;stroke:#b5bbc6;stroke-width:2}
.d-h{fill:url(#tbh);stroke:#a3a9b4;stroke-width:2}.d-chr{fill:url(#tbchr)}
.d-hd{fill:#fbfbfd;stroke:#a3a9b4;stroke-width:2}.d-br{fill:#7fc8ea}.d-br2{fill:#e9f6fc}.d-br3{fill:#2d9bd2}
@keyframes tbblink{50%{opacity:.35}}
@keyframes tbglow{to{opacity:.55}}
@keyframes tbwave{0%{opacity:.9;transform:scale(.85)}100%{opacity:0;transform:scale(1.25)}}
`;

  // dessin de la brosse et du socle (même géométrie que la photo, viewBox 230 × 1054)
  const DRAW = `<ellipse class="d-ch" cx="115" cy="1018" rx="106" ry="32"/><rect class="d-ch" x="9" y="980" width="212" height="40" stroke="none"/>
    <ellipse class="d-ch2" cx="115" cy="980" rx="106" ry="26"/>
    <path class="d-h" d="M60 925Q60 958 88 958L142 958Q170 958 170 925L170 470Q170 405 152 352L134 120Q133 72 127 62L103 62Q97 72 96 120L78 352Q60 405 60 470Z"/>
    <rect class="d-chr" x="72" y="925" width="86" height="34" rx="14"/><rect class="d-chr" x="78" y="333" width="74" height="16" rx="6"/>
    <ellipse class="d-hd" cx="115" cy="38" rx="28" ry="29"/><circle class="d-br" cx="115" cy="38" r="21"/><circle class="d-br2" cx="115" cy="38" r="13"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<circle class="d-br3" cx="${(115 + 17 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(38 + 17 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.4"/>`).join('')}
    <circle class="d-br3" cx="115" cy="38" r="5"/>
    <rect class="scr" x="84" y="401" width="65" height="211" rx="28"/>`;
  // arc d'un secteur (i sur n) autour du centre de l'écran
  const arc = (i, n, cx = 116.5, cy = 470, r = 22) => {
    const g = n > 1 ? 0.16 : 0, a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + g, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - g;
    const p = (a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    return n <= 1 ? `M${cx} ${cy - r}a${r} ${r} 0 1 1 -0.01 0` : `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`;
  };
  const SVG = (label, drawing, n) => `<svg class="tb" viewBox="0 0 230 1054" role="img" aria-label="${window.applianceEsc(label)}"><defs>
    <radialGradient id="tbglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4aa8ff" stop-opacity=".95"/><stop offset=".55" stop-color="#2f7dff" stop-opacity=".45"/><stop offset="1" stop-color="#2f7dff" stop-opacity="0"/></radialGradient>
    <linearGradient id="tbh" x1="0" x2="1"><stop offset="0" stop-color="#dfe2e8"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#c8ccd4"/></linearGradient>
    <linearGradient id="tbch" x1="0" x2="1"><stop offset="0" stop-color="#d7dbe2"/><stop offset=".4" stop-color="#fafbfc"/><stop offset="1" stop-color="#c3c8d0"/></linearGradient>
    <linearGradient id="tbchr" x1="0" x2="1"><stop offset="0" stop-color="#8b9099"/><stop offset=".4" stop-color="#f2f3f5"/><stop offset="1" stop-color="#7d838d"/></linearGradient></defs>
    <ellipse class="glow" cx="115" cy="1026" rx="140" ry="48"/>
    <g class="brush">${drawing ? DRAW : `<image href="${IMG}" x="0" y="0" width="230" height="1054"/><rect class="scr" x="84" y="401" width="65" height="211" rx="28"/>`}</g>
    <g class="scr-c scr-bat"><rect class="bt-o" x="102" y="432" width="29" height="138" rx="6"/><rect class="bt-o" x="110" y="424" width="13" height="8" rx="2"/>
      <rect class="bt-f" id="tbbf" x="106" y="566" width="21" height="0" rx="3"/><path class="bolt" d="M120 470l-14 33h10l-4 27 15-36h-10z"/></g>
    <g class="scr-c scr-sec">${Array.from({ length: n }, (_, i) => `<path class="sec" data-s="${i + 1}" d="${arc(i, n)}"/>`).join('')}
      <rect class="prog" x="96" y="530" width="41" height="7" rx="3.5"/><rect class="prog-f" id="tbpf" x="96" y="530" width="0" height="7" rx="3.5"/></g>
    <ellipse class="ring" cx="115" cy="341" rx="38" ry="6"/>
    <path class="wave" d="M78 20q-10 18 0 36" style="transform-origin:86px 38px"/><path class="wave" d="M152 20q10 18 0 36" style="transform-origin:144px 38px"/>
    <path class="wave w2" d="M70 14q-14 24 0 48" style="transform-origin:80px 38px"/><path class="wave w2" d="M160 14q14 24 0 48" style="transform-origin:150px 38px"/></svg>`;

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceToothbrushCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const e = Object.values((hass && hass.entities) || {}).find((x) => x.platform === PLATFORM && x.translation_key === 'toothbrush_state' && x.device_id);
      return e ? { device: e.device_id } : {};
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (window.applianceSize) window.applianceSize(this, c);
      this._c = { style: 'photo', target_seconds: 120, show_status: true, ...Object.fromEntries(TILES.map(([k, , , o]) => [o, k !== 'signal'])), ...c };
      this._built = false; this._reg = null; this._ids = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      this._hass = h; if (!this._c) return;
      this._resolve();
      if (window.applianceChanged(this, h, this._watch)) this._render();
    }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d }); }
    _clock(s) { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

    /* Entités : celles de la config, complétées par celles du même appareil Oral-B */
    _resolve() {
      const h = this._hass, reg = h.entities || {};
      if (this._ids && this._reg === reg) return;
      this._reg = reg;
      const c = this._c, list = Object.values(reg).filter((e) => e.platform === PLATFORM && e.device_id);
      let dev = c.device;
      const manual = ENT.map((k) => c[k]).filter(Boolean);
      if (!dev && manual.length) dev = manual.map((id) => list.find((e) => e.entity_id === id)).find(Boolean)?.device_id;
      if (!dev && !manual.length) dev = list.find((e) => e.translation_key === 'toothbrush_state')?.device_id;
      const mine = dev ? list.filter((e) => e.device_id === dev) : [];
      const ids = {};
      for (const k of ENT) {
        ids[k] = c[k] || (KEYS[k] && mine.find((e) => e.translation_key === KEYS[k] && e.entity_id.startsWith('sensor.'))
          || CLASSES[k] && mine.find((e) => ((h.states[e.entity_id] || {}).attributes || {}).device_class === CLASSES[k]))?.entity_id;
      }
      // sans registre (ou entités hors registre) : voisines de l'entité d'état par leur suffixe
      const base = ids.entity_state && ids.entity_state.startsWith('sensor.') ? ids.entity_state : '';
      if (base) for (const [k, s] of Object.entries(SUFFIX)) if (!ids[k] && h.states[`${base}_${s}`]) ids[k] = `${base}_${s}`;
      this._ids = ids;
      this._watch = { ...ids };
    }
    _s(k) { const id = this._ids[k]; return id ? this._st(id) : undefined; }
    _v(k) { const s = this._s(k); return this._ok(s) ? String(s.state).trim() : ''; }
    _n(k) { const v = parseFloat(this._v(k).replace(',', '.')); return isFinite(v) ? v : NaN; }
    // texte d'une valeur (mode, pression…) : traduction de Home Assistant, sinon la valeur mise en forme
    _txt(k) {
      const s = this._s(k), v = this._v(k); if (!v) return '';
      if (this._hass.formatEntityState) { try { const f = this._hass.formatEntityState(s); if (f && f !== v) return f; } catch (e) { /* ancienne version */ } }
      const p = v.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
      return p.charAt(0).toUpperCase() + p.slice(1);
    }
    _state() {
      const s = this._s('entity_state'), v = this._v('entity_state').toLowerCase().replace(/[_-]+/g, ' ');
      if (!this._ids.entity_state) return isNaN(this._n('entity_battery')) ? 'out' : 'idle';
      if (!s || !v) return 'out';
      if (/^(running|brushing)$/.test(v)) return 'brushing';
      if (v === 'charging') return 'charging';
      if (/^(sleeping|sleep|transport|standby)$/.test(v)) return 'standby';
      if (/^(off|power off)$/.test(v)) return 'off';
      return 'idle';
    }
    _sector() { const m = this._v('entity_sector').match(/(\d+)/); return m ? +m[1] : 0; }
    _sectors() { const n = Math.round(this._n('entity_sectors')); return n >= 1 && n <= 8 ? n : 4; }
    _press() { const v = this._v('entity_pressure').toLowerCase(); return /high|hoch|haut|fort/.test(v) ? 'high' : /low|niedrig|faible|bas/.test(v) ? 'low' : v ? 'normal' : ''; }

    _build() {
      const c = this._c, root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      this._n0 = this._sectors();
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="tbtitle"></div><div class="badge" id="tbbadge"></div></div>
        <div class="body">${SVG(c.name || this._t('name'), c.style === 'drawing', this._n0)}
          <div class="side"><div class="big" id="tbbig"></div><div class="lbl0" id="tbbl"></div><div class="bar" id="tbbar"><i id="tbbi"></i></div><div class="sub" id="tbsub"></div>
            <div class="tiles">${TILES.map(([k, ic, e]) => `<div class="tile hide" data-k="${k}" data-e="${e}"><div class="l"><ha-icon icon="${window.applianceIcon(c, k, ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></div>
        </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._ids.entity_state || this._ids.entity_battery));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._ids[el.dataset.e])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._lng = this._lang(T);
    }

    _render() {
      this._resolve();
      if (!this._built || this._lng !== this._lang(T) || this._n0 !== this._sectors()) this._build();
      const c = this._c, r = this._root, st = this._state(), pr = this._press();
      const bat = this._n('entity_battery'), time = this._n('entity_time'), sec = this._sector(), n = this._n0, goal = Math.max(10, Number(c.target_seconds) || 120);
      const lv = isNaN(bat) ? '' : bat <= 10 ? 'crit' : bat <= 25 ? 'low' : '';
      this._card.className = `${st}${st === 'idle' || st === 'standby' || st === 'off' ? ' st-idle' : ''}${pr ? ` p-${pr}` : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('tbtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('tbbadge'); badge.textContent = this._l(st); badge.style.display = c.show_status === false ? 'none' : '';

      // écran de la brosse : batterie, ou secteurs et progression du brossage
      const bf = r.getElementById('tbbf'), hgt = isNaN(bat) ? 0 : Math.max(0, Math.min(100, bat)) * 1.3;
      bf.setAttribute('height', hgt.toFixed(1)); bf.setAttribute('y', (566 - hgt).toFixed(1)); bf.setAttribute('class', `bt-f ${lv}`);
      r.querySelectorAll('.sec').forEach((p) => { const i = +p.dataset.s; p.setAttribute('class', `sec${sec && i < sec ? ' done' : ''}${i === sec ? ' cur' : ''}`); });
      r.getElementById('tbpf').setAttribute('width', isNaN(time) ? 0 : (41 * Math.min(1, time / goal)).toFixed(1));

      // grande valeur : temps de brossage pendant le brossage, sinon batterie
      const big = r.getElementById('tbbig'), bar = r.getElementById('tbbar'), sub = r.getElementById('tbsub');
      const brushing = st === 'brushing', small = (t) => { const e = document.createElement('small'); e.textContent = t; return e; };
      bar.querySelectorAll('b').forEach((e) => e.remove());
      if (brushing) {
        big.replaceChildren(isNaN(time) ? '--' : this._clock(time), small(`/ ${this._clock(goal)}`));
        r.getElementById('tbbl').textContent = this._l('brushing_time');
        r.getElementById('tbbi').style.width = `${isNaN(time) ? 0 : Math.min(100, (time / goal) * 100).toFixed(1)}%`;
        bar.className = 'bar';
        for (let i = 1; i < n; i++) { const b = document.createElement('b'); b.style.left = `${(i / n) * 100}%`; bar.appendChild(b); }
        sub.textContent = [sec ? `${this._l('sector')} ${sec} / ${n}` : '', pr === 'high' ? this._l('pressure_high') : ''].filter(Boolean).join(' · ');
      } else {
        big.replaceChildren(isNaN(bat) ? '--' : this._fmt(bat), small('%'));
        r.getElementById('tbbl').textContent = this._l('battery');
        r.getElementById('tbbi').style.width = `${isNaN(bat) ? 0 : Math.max(0, Math.min(100, bat))}%`;
        bar.className = `bar ${lv}`;
        sub.textContent = !isNaN(time) && time > 0 ? `${this._l('last')}${/^fr/.test(this._lang(T)) ? ' : ' : ': '}${this._clock(time)}` : '';
      }

      // tuiles
      const VAL = {
        battery: [isNaN(bat) ? '--' : this._fmt(bat), '%'], time: [isNaN(time) ? '--' : this._clock(time), ''],
        mode: [this._txt('entity_mode') || '--', ''], pressure: [this._txt('entity_pressure') || '--', ''],
        sector: [sec ? `${sec} / ${n}` : '--', ''], signal: [this._fmt(this._n('entity_signal')), (this._s('entity_signal')?.attributes || {}).unit_of_measurement || 'dBm'],
      };
      TILES.forEach(([k, , e, opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = VAL[k];
        el.classList.toggle('hide', !this._ids[e] || c[opt] === false);
        el.classList.toggle('alert', k === 'pressure' && pr === 'high' && brushing);
        el.querySelector('.lbl').textContent = this._l(k === 'time' ? (brushing ? 'brushing_time' : 'last') : k);
        el.querySelector('.v').replaceChildren(String(val), small(unit));
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceToothbrushCardEditor extends HTMLElement {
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
      const l = window.applianceLang(T, this._c, this._hass), tr = (k) => T[l]?.[k] ?? T.en[k] ?? k;
      const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'style', default: 'photo', selector: { select: { mode: 'dropdown', options: ['photo', 'drawing'].map((value) => ({ value, label: tr(`style_${value}`) })) } } },
        { name: 'device', selector: { device: { filter: [{ integration: PLATFORM }] } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...ENT.map((k) => ent(k, 'sensor')),
        { name: 'target_seconds', default: 120, selector: { number: { min: 10, max: 600, step: 10, mode: 'box', unit_of_measurement: 's' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...TILES.map(([k, , , o]) => bool(o, k !== 'signal')), bool('animations')] },
      ];
      this._form.computeLabel = (s) => T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  if (!(window.__acHasReal||customElements.get.bind(customElements))(TAG + '-editor')) (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceToothbrushCardEditor);

  window.applianceDefine(TAG, ApplianceToothbrushCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Brosse à dents électrique (Oral-B) : batterie, charge, temps de brossage, secteurs, mode et pression ; photo ou dessin.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/toothbrush.md',
  });
})();
