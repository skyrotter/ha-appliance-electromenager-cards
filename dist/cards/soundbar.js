/* Carte « Barre de son + caisson de basses » — custom:appliance-soundbar-card
 * Barre de son (Bose Smart Soundbar 900) et son caisson de basses (Bose Bass Module 500), photos détourées.
 * Entité media_player : en lecture, la barre lumineuse du dessus s'allume en blanc et des ondes sortent de la barre ;
 * muet : barre orange ; en veille / éteinte : tout est éteint. Le caisson (interrupteur) pulse avec des ondes basses
 * quand la barre joue, il est grisé quand il est éteint ou non relié (indisponible).
 * Boutons : marche / arrêt, muet, volume − / +, source suivante, caisson ; curseur de volume (pas = volume_step).
 * Tuiles (toutes facultatives) : volume, source, caisson (marche / arrêt), niveau du caisson, graves, aigus, voix centrale,
 * enceintes de hauteur, enceintes arrière (entités number) et mode audio (select).
 */
(() => {
  const TAG = 'appliance-soundbar-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Soundbar + subwoofer","muted":"Muted","st_playing":"Playing","st_paused":"Paused","st_on":"On","st_off":"Off","st_idle":"Idle","st_standby":"Standby","st_unknown":"Unknown","st_buffering":"Loading","st_unavailable":"Unavailable","on":"On","off":"Off","sub_unlinked":"Not linked","btn_power":"On / off","btn_mute":"Mute","btn_vol_down":"Volume down","btn_vol_up":"Volume up","btn_source":"Next source","btn_sub":"Subwoofer","volume":"Volume","source":"Source","subwoofer":"Subwoofer","sub_gain":"Subwoofer level","bass":"Bass","treble":"Treble","center":"Center voice","height":"Height speakers","rear":"Rear speakers","sound_mode":"Audio mode"},"cs":{"name":"Soundbar + subwoofer","muted":"Ztlumeno","st_playing":"Přehrává","st_paused":"Pozastaveno","st_on":"Zapnuto","st_off":"Vypnuto","st_idle":"Nečinný","st_standby":"Pohotovost","st_unknown":"Neznámé","st_buffering":"Načítání","st_unavailable":"Nedostupné","on":"Zapnuto","off":"Vypnuto","sub_unlinked":"Nepropojeno","btn_power":"Zap / vyp","btn_mute":"Ztlumit","btn_vol_down":"Ztišit","btn_vol_up":"Zesílit","btn_source":"Další zdroj","btn_sub":"Subwoofer","volume":"Hlasitost","source":"Zdroj","subwoofer":"Subwoofer","sub_gain":"Úroveň subwooferu","bass":"Basy","treble":"Výšky","center":"Hlas ve středu","height":"Výškové reproduktory","rear":"Zadní reproduktory","sound_mode":"Zvukový režim"},"da":{"name":"Soundbar + subwoofer","muted":"Lyd slået fra","st_playing":"Afspiller","st_paused":"På pause","st_on":"Tændt","st_off":"Slukket","st_idle":"Inaktiv","st_standby":"Standby","st_unknown":"Ukendt","st_buffering":"Indlæser","st_unavailable":"Utilgængelig","on":"Tændt","off":"Slukket","sub_unlinked":"Ikke forbundet","btn_power":"Tænd / sluk","btn_mute":"Slå lyd fra","btn_vol_down":"Skru ned","btn_vol_up":"Skru op","btn_source":"Næste kilde","btn_sub":"Subwoofer","volume":"Lydstyrke","source":"Kilde","subwoofer":"Subwoofer","sub_gain":"Subwooferniveau","bass":"Bas","treble":"Diskant","center":"Centerstemme","height":"Højdehøjttalere","rear":"Baghøjttalere","sound_mode":"Lydtilstand"},"de":{"name":"Soundbar + Subwoofer","muted":"Stumm","st_playing":"Wiedergabe","st_paused":"Pausiert","st_on":"An","st_off":"Aus","st_idle":"Inaktiv","st_standby":"Standby","st_unknown":"Unbekannt","st_buffering":"Lädt","st_unavailable":"Nicht verfügbar","on":"An","off":"Aus","sub_unlinked":"Nicht verbunden","btn_power":"Ein / Aus","btn_mute":"Stumm","btn_vol_down":"Leiser","btn_vol_up":"Lauter","btn_source":"Nächste Quelle","btn_sub":"Subwoofer","volume":"Lautstärke","source":"Quelle","subwoofer":"Subwoofer","sub_gain":"Subwoofer-Pegel","bass":"Bass","treble":"Höhen","center":"Center-Stimme","height":"Höhenlautsprecher","rear":"Rücklautsprecher","sound_mode":"Audiomodus"},"es":{"name":"Barra de sonido + subwoofer","muted":"Silenciada","st_playing":"Reproduciendo","st_paused":"En pausa","st_on":"Encendida","st_off":"Apagada","st_idle":"Inactivo","st_standby":"En espera","st_unknown":"Desconocido","st_buffering":"Cargando","st_unavailable":"No disponible","on":"Encendido","off":"Apagado","sub_unlinked":"No vinculado","btn_power":"Encender / apagar","btn_mute":"Silenciar","btn_vol_down":"Bajar volumen","btn_vol_up":"Subir volumen","btn_source":"Fuente siguiente","btn_sub":"Subwoofer","volume":"Volumen","source":"Fuente","subwoofer":"Subwoofer","sub_gain":"Nivel del subwoofer","bass":"Graves","treble":"Agudos","center":"Voz central","height":"Altavoces de altura","rear":"Altavoces traseros","sound_mode":"Modo de sonido"},"fr":{"name":"Barre de son + caisson","muted":"Muet","st_playing":"En lecture","st_paused":"En pause","st_on":"Allumée","st_off":"Éteinte","st_idle":"Inactif","st_standby":"Veille","st_unknown":"Inconnu","st_buffering":"Chargement","st_unavailable":"Indisponible","on":"Marche","off":"Arrêt","sub_unlinked":"Non relié","btn_power":"Marche / arrêt","btn_mute":"Muet","btn_vol_down":"Volume −","btn_vol_up":"Volume +","btn_source":"Source suivante","btn_sub":"Caisson de basses","volume":"Volume","source":"Source","subwoofer":"Caisson","sub_gain":"Niveau caisson","bass":"Graves","treble":"Aigus","center":"Voix centrale","height":"Enceintes de hauteur","rear":"Enceintes arrière","sound_mode":"Mode audio"},"hu":{"name":"Soundbar + mélynyomó","muted":"Némítva","st_playing":"Lejátszás","st_paused":"Szüneteltetve","st_on":"Be","st_off":"Ki","st_idle":"Tétlen","st_standby":"Készenlét","st_unknown":"Ismeretlen","st_buffering":"Betöltés","st_unavailable":"Nem elérhető","on":"Be","off":"Ki","sub_unlinked":"Nincs társítva","btn_power":"Be / ki","btn_mute":"Némítás","btn_vol_down":"Hangerő le","btn_vol_up":"Hangerő fel","btn_source":"Következő forrás","btn_sub":"Mélynyomó","volume":"Hangerő","source":"Forrás","subwoofer":"Mélynyomó","sub_gain":"Mélynyomó szintje","bass":"Mély","treble":"Magas","center":"Középsugárzó hang","height":"Magassági hangszórók","rear":"Hátsó hangszórók","sound_mode":"Hangmód"},"it":{"name":"Soundbar + subwoofer","muted":"Muto","st_playing":"In riproduzione","st_paused":"In pausa","st_on":"Accesa","st_off":"Spenta","st_idle":"Inattivo","st_standby":"Stand-by","st_unknown":"Sconosciuto","st_buffering":"Caricamento","st_unavailable":"Non disponibile","on":"Acceso","off":"Spento","sub_unlinked":"Non collegato","btn_power":"On / off","btn_mute":"Muto","btn_vol_down":"Volume giù","btn_vol_up":"Volume su","btn_source":"Sorgente successiva","btn_sub":"Subwoofer","volume":"Volume","source":"Sorgente","subwoofer":"Subwoofer","sub_gain":"Livello del subwoofer","bass":"Bassi","treble":"Alti","center":"Voce centrale","height":"Altoparlanti in altezza","rear":"Altoparlanti posteriori","sound_mode":"Modalità audio"},"nb":{"name":"Lydplanke + subwoofer","muted":"Dempet","st_playing":"Spiller","st_paused":"På pause","st_on":"På","st_off":"Av","st_idle":"Inaktiv","st_standby":"Hvilemodus","st_unknown":"Ukjent","st_buffering":"Laster","st_unavailable":"Utilgjengelig","on":"På","off":"Av","sub_unlinked":"Ikke koblet","btn_power":"På / av","btn_mute":"Demp","btn_vol_down":"Volum ned","btn_vol_up":"Volum opp","btn_source":"Neste kilde","btn_sub":"Subwoofer","volume":"Volum","source":"Kilde","subwoofer":"Subwoofer","sub_gain":"Subwoofer-nivå","bass":"Bass","treble":"Diskant","center":"Sentersstemme","height":"Høydehøyttalere","rear":"Bakre høyttalere","sound_mode":"Lydmodus"},"nl":{"name":"Soundbar + subwoofer","muted":"Gedempt","st_playing":"Afspelen","st_paused":"Gepauzeerd","st_on":"Aan","st_off":"Uit","st_idle":"Inactief","st_standby":"Stand-by","st_unknown":"Onbekend","st_buffering":"Laden","st_unavailable":"Niet beschikbaar","on":"Aan","off":"Uit","sub_unlinked":"Niet gekoppeld","btn_power":"Aan / uit","btn_mute":"Dempen","btn_vol_down":"Volume omlaag","btn_vol_up":"Volume omhoog","btn_source":"Volgende bron","btn_sub":"Subwoofer","volume":"Volume","source":"Bron","subwoofer":"Subwoofer","sub_gain":"Subwooferniveau","bass":"Bas","treble":"Hoge tonen","center":"Centrale stem","height":"Hoogtespeakers","rear":"Achterspeakers","sound_mode":"Geluidsmodus"},"pl":{"name":"Soundbar + subwoofer","muted":"Wyciszony","st_playing":"Odtwarzanie","st_paused":"Wstrzymany","st_on":"Włączony","st_off":"Wyłączony","st_idle":"Bezczynny","st_standby":"Czuwanie","st_unknown":"Nieznany","st_buffering":"Ładowanie","st_unavailable":"Niedostępny","on":"Włączony","off":"Wyłączony","sub_unlinked":"Niepołączony","btn_power":"Wł. / wył.","btn_mute":"Wycisz","btn_vol_down":"Ciszej","btn_vol_up":"Głośniej","btn_source":"Następne źródło","btn_sub":"Subwoofer","volume":"Głośność","source":"Źródło","subwoofer":"Subwoofer","sub_gain":"Poziom subwoofera","bass":"Basy","treble":"Soprany","center":"Głos centralny","height":"Głośniki wysokościowe","rear":"Głośniki tylne","sound_mode":"Tryb dźwięku"},"pt-BR":{"name":"Soundbar + subwoofer","muted":"Mudo","st_playing":"Tocando","st_paused":"Pausada","st_on":"Ligada","st_off":"Desligada","st_idle":"Inativo","st_standby":"Em espera","st_unknown":"Desconhecido","st_buffering":"Carregando","st_unavailable":"Indisponível","on":"Ligado","off":"Desligado","sub_unlinked":"Não conectado","btn_power":"Ligar / desligar","btn_mute":"Silenciar","btn_vol_down":"Volume −","btn_vol_up":"Volume +","btn_source":"Próxima fonte","btn_sub":"Subwoofer","volume":"Volume","source":"Fonte","subwoofer":"Subwoofer","sub_gain":"Nível do subwoofer","bass":"Graves","treble":"Agudos","center":"Voz central","height":"Alto-falantes de altura","rear":"Alto-falantes traseiros","sound_mode":"Modo de áudio"},"pt-PT":{"name":"Barra de som + subwoofer","muted":"Sem som","st_playing":"A reproduzir","st_paused":"Em pausa","st_on":"Ligada","st_off":"Desligada","st_idle":"Inativo","st_standby":"Em espera","st_unknown":"Desconhecido","st_buffering":"A carregar","st_unavailable":"Indisponível","on":"Ligado","off":"Desligado","sub_unlinked":"Não ligado","btn_power":"Ligar / desligar","btn_mute":"Silenciar","btn_vol_down":"Volume −","btn_vol_up":"Volume +","btn_source":"Fonte seguinte","btn_sub":"Subwoofer","volume":"Volume","source":"Fonte","subwoofer":"Subwoofer","sub_gain":"Nível do subwoofer","bass":"Graves","treble":"Agudos","center":"Voz central","height":"Colunas de altura","rear":"Colunas traseiras","sound_mode":"Modo de áudio"},"ro":{"name":"Soundbar + subwoofer","muted":"Fără sunet","st_playing":"Redare","st_paused":"Pauză","st_on":"Pornit","st_off":"Oprit","st_idle":"Inactiv","st_standby":"Standby","st_unknown":"Necunoscut","st_buffering":"Se încarcă","st_unavailable":"Indisponibil","on":"Pornit","off":"Oprit","sub_unlinked":"Neconectat","btn_power":"Pornit / oprit","btn_mute":"Fără sunet","btn_vol_down":"Volum mai mic","btn_vol_up":"Volum mai mare","btn_source":"Sursa următoare","btn_sub":"Subwoofer","volume":"Volum","source":"Sursă","subwoofer":"Subwoofer","sub_gain":"Nivel subwoofer","bass":"Bas","treble":"Înalte","center":"Voce centrală","height":"Boxe de înălțime","rear":"Boxe spate","sound_mode":"Mod audio"},"ru":{"name":"Саундбар + сабвуфер","muted":"Без звука","st_playing":"Воспроизведение","st_paused":"Пауза","st_on":"Вкл","st_off":"Выкл","st_idle":"Простой","st_standby":"Ожидание","st_unknown":"Неизвестно","st_buffering":"Загрузка","st_unavailable":"Недоступно","on":"Вкл","off":"Выкл","sub_unlinked":"Не подключён","btn_power":"Вкл / Выкл","btn_mute":"Без звука","btn_vol_down":"Тише","btn_vol_up":"Громче","btn_source":"Следующий источник","btn_sub":"Сабвуфер","volume":"Громкость","source":"Источник","subwoofer":"Сабвуфер","sub_gain":"Уровень сабвуфера","bass":"Басы","treble":"Высокие частоты","center":"Центральный канал","height":"Верхние динамики","rear":"Тыловые динамики","sound_mode":"Режим звука"},"sr":{"name":"Саундбар + сабвуфер","muted":"Без звука","st_playing":"Репродукција","st_paused":"Паузирано","st_on":"Укључено","st_off":"Искључено","st_idle":"Мировање","st_standby":"Приправност","st_unknown":"Непознато","st_buffering":"Учитавање","st_unavailable":"Недоступно","on":"Укључено","off":"Искључено","sub_unlinked":"Није повезан","btn_power":"Укључено / искључено","btn_mute":"Искључи звук","btn_vol_down":"Утишај звук","btn_vol_up":"Појачај звук","btn_source":"Следећи извор","btn_sub":"Сабвуфер","volume":"Јачина звука","source":"Извор","subwoofer":"Сабвуфер","sub_gain":"Ниво сабвуфера","bass":"Бас","treble":"Високи тонови","center":"Централни глас","height":"Висински звучници","rear":"Задњи звучници","sound_mode":"Режим звука"},"sr-Latn":{"name":"Saundbar + sabvufer","muted":"Bez zvuka","st_playing":"Reprodukcija","st_paused":"Pauzirano","st_on":"Uključeno","st_off":"Isključeno","st_idle":"Mirovanje","st_standby":"Pripravnost","st_unknown":"Nepoznato","st_buffering":"Učitavanje","st_unavailable":"Nedostupno","on":"Uključeno","off":"Isključeno","sub_unlinked":"Nije povezan","btn_power":"Uključeno / isključeno","btn_mute":"Isključi zvuk","btn_vol_down":"Utišaj zvuk","btn_vol_up":"Pojačaj zvuk","btn_source":"Sledeći izvor","btn_sub":"Sabvufer","volume":"Jačina zvuka","source":"Izvor","subwoofer":"Sabvufer","sub_gain":"Nivo sabvufera","bass":"Bas","treble":"Visoki tonovi","center":"Centralni glas","height":"Visinski zvučnici","rear":"Zadnji zvučnici","sound_mode":"Režim zvuka"},"sv":{"name":"Soundbar + subwoofer","muted":"Ljud avstängt","st_playing":"Spelar","st_paused":"Pausad","st_on":"På","st_off":"Av","st_idle":"Inaktiv","st_standby":"Viloläge","st_unknown":"Okänd","st_buffering":"Laddar","st_unavailable":"Otillgänglig","on":"På","off":"Av","sub_unlinked":"Inte länkad","btn_power":"På / av","btn_mute":"Ljud av","btn_vol_down":"Sänk volymen","btn_vol_up":"Höj volymen","btn_source":"Nästa källa","btn_sub":"Subwoofer","volume":"Volym","source":"Källa","subwoofer":"Subwoofer","sub_gain":"Subwooferns nivå","bass":"Bas","treble":"Diskant","center":"Centerröst","height":"Höjdhögtalare","rear":"Bakre högtalare","sound_mode":"Ljudläge"},"tr":{"name":"Soundbar + subwoofer","muted":"Sessiz","st_playing":"Oynatılıyor","st_paused":"Duraklatıldı","st_on":"Açık","st_off":"Kapalı","st_idle":"Boşta","st_standby":"Beklemede","st_unknown":"Bilinmiyor","st_buffering":"Yükleniyor","st_unavailable":"Kullanılamıyor","on":"Açık","off":"Kapalı","sub_unlinked":"Bağlı değil","btn_power":"Aç / kapat","btn_mute":"Sessiz","btn_vol_down":"Sesi kıs","btn_vol_up":"Sesi aç","btn_source":"Sonraki kaynak","btn_sub":"Subwoofer","volume":"Ses seviyesi","source":"Kaynak","subwoofer":"Subwoofer","sub_gain":"Subwoofer seviyesi","bass":"Bas","treble":"Tiz","center":"Merkez ses","height":"Yükseklik hoparlörleri","rear":"Arka hoparlörler","sound_mode":"Ses modu"},"uk":{"name":"Саундбар + сабвуфер","muted":"Звук вимкнено","st_playing":"Відтворення","st_paused":"Пауза","st_on":"Увімк.","st_off":"Вимк.","st_idle":"Очікування","st_standby":"Режим очікування","st_unknown":"Невідомо","st_buffering":"Завантаження","st_unavailable":"Недоступно","on":"Увімк.","off":"Вимк.","sub_unlinked":"Не під'єднано","btn_power":"Увімк. / вимк.","btn_mute":"Вимкнути звук","btn_vol_down":"Гучність тихіше","btn_vol_up":"Гучність голосніше","btn_source":"Наступне джерело","btn_sub":"Сабвуфер","volume":"Гучність","source":"Джерело","subwoofer":"Сабвуфер","sub_gain":"Рівень сабвуфера","bass":"Низькі","treble":"Високі","center":"Центральний канал голосу","height":"Верхні динаміки","rear":"Задні динаміки","sound_mode":"Аудіорежим"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--sb-ok:var(--appliance-ok-color,#43a047);--sb-alert:var(--appliance-alert-color,#db4437);
  --sb-warn:var(--appliance-warn-color,#ffa000);--sb-cold:var(--appliance-cold-color,#2b9af9);--sb-c:#9aa3ad}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
ha-card.playing{--sb-c:var(--sb-cold)}ha-card.paused,ha-card.on{--sb-c:var(--sb-ok)}ha-card.muted{--sb-c:var(--sb-warn)}
.playing .badge,.paused .badge,.on .badge,.muted .badge{background:color-mix(in srgb,var(--sb-c) 22%,transparent);color:var(--sb-c)}
svg{display:block;width:100%;max-width:calc(300px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.unavailable svg{filter:grayscale(.8) opacity(.55)}
.off .sb-art{filter:brightness(.9)}
/* barre lumineuse du dessus : blanche en lecture, orange en muet */
.sb-led{fill:#fff;opacity:0;filter:drop-shadow(0 0 3px #fff);transition:opacity .4s,fill .3s}
.on .sb-led,.paused .sb-led{opacity:.55}.playing .sb-led{opacity:.95;animation:sbglow 2.6s ease-in-out infinite}
.muted .sb-led{fill:var(--sb-warn);filter:drop-shadow(0 0 3px var(--sb-warn));opacity:.95;animation:none}
/* ondes sonores sous la barre */
.sb-wave{fill:none;stroke:var(--sb-c);stroke-width:1.8;stroke-linecap:round;opacity:0;transform-box:fill-box;transform-origin:50% 0}
.playing:not(.muted) .sb-wave{animation:sbwave 2.2s ease-out infinite}
.sb-wave:nth-child(2){animation-delay:.55s!important}.sb-wave:nth-child(3){animation-delay:1.1s!important}
.sb-mute{opacity:0;transition:opacity .3s}.muted .sb-mute{opacity:1}
/* caisson de basses : pulse et ondes graves quand la barre joue, grisé s'il est éteint ou non relié */
.sw-wrap{transition:filter .4s,opacity .4s}
.sub-off .sw-wrap,.sub-dead .sw-wrap{filter:grayscale(1);opacity:.4}
.sw-art{transform-box:fill-box;transform-origin:50% 100%}
.playing.sub-on:not(.muted) .sw-art{animation:swpulse .5s ease-in-out infinite alternate}
.sw-ring{fill:none;stroke:var(--sb-cold);stroke-width:2.2;opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.playing.sub-on:not(.muted) .sw-ring{animation:swring 1.5s ease-out infinite}
.sw-ring.r2{animation-delay:.75s!important}
.noanim .sb-led,.noanim .sb-wave,.noanim .sw-art,.noanim .sw-ring{animation:none!important}
.ctl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{flex:1 1 36px;max-width:62px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:7px 4px;cursor:pointer;min-width:0;
  background:var(--secondary-background-color);color:var(--primary-text-color)}
.ctl button ha-icon{--mdc-icon-size:18px;flex:none}
.ctl button:hover{filter:brightness(1.12)}.ctl button:disabled{opacity:.4;cursor:default;filter:none}
.ctl button.on{background:color-mix(in srgb,var(--sb-c) 28%,var(--secondary-background-color))}
.vol{display:flex;min-height:18px;align-items:center;gap:8px;margin-top:6px}.vol.hide{display:none}.vol ha-icon{--mdc-icon-size:18px;flex:none;color:var(--secondary-text-color)}
.vol input{flex:1;min-width:0;margin:0;accent-color:var(--sb-c)}.vol .vv{flex:none;min-width:3.2em;text-align:right;font-size:12px;font-variant-numeric:tabular-nums;color:var(--primary-text-color)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l ha-icon{--mdc-icon-size:12px;flex:none}.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.warn .v{color:var(--sb-warn)}
@keyframes sbglow{50%{opacity:.55}}
@keyframes sbwave{0%{opacity:.8;transform:translateY(0) scale(.85)}100%{opacity:0;transform:translateY(16px) scale(1.12)}}
@keyframes swpulse{from{transform:scale(1)}to{transform:scale(1.035,.985)}}
@keyframes swring{0%{opacity:.75;transform:scale(.6)}100%{opacity:0;transform:scale(1.55)}}
`;

  // photos détourées : barre de son (placée à (24, 24) sur 252 de large), caisson 282 × 247 (placé à (206, 98) sur 78 de large)
  const BAR = window.__acImg("soundbar",0);
  const SUB = window.__acImg("soundbar",1);
  const SVG = (label) => `<svg viewBox="0 0 300 184" role="img" aria-label="${esc(label)}">
    <ellipse cx="243" cy="164" rx="42" ry="5" fill="rgba(0,0,0,.22)"/>
    <g class="sw-wrap"><ellipse class="sw-ring" cx="245" cy="160" rx="46" ry="9"/><ellipse class="sw-ring r2" cx="245" cy="160" rx="46" ry="9"/>
      <image class="sw-art" href="${SUB}" x="206" y="98" width="78" height="68.3"/></g>
    <g class="sb-waves"><path class="sb-wave" d="M60 62 Q150 98 240 62"/><path class="sb-wave" d="M60 62 Q150 98 240 62"/><path class="sb-wave" d="M60 62 Q150 98 240 62"/></g>
    <image class="sb-art" href="${BAR}" x="24" y="24" width="252" height="31.6"/>
    <rect class="sb-led" x="36" y="36.3" width="228" height="1.3" rx=".65"/>
    <g class="sb-mute" transform="translate(142 104)"><path d="M0 4h5l6-5v18l-6-5H0z" fill="var(--sb-warn,#ffa000)"/><path d="M14 3l8 10M22 3l-8 10" stroke="var(--sb-warn,#ffa000)" stroke-width="2" stroke-linecap="round"/></g>
  </svg>`;

  /* ---- LG soundbars (option model: lg_…), straight from the front, all drawn to one scale from LG's sizes in mm. No photo.
     bar: width, height, front, rounded ends; sub: width, height, front; rear: width, height, front; tall fronts: height at which the lower band starts; eye: how the bar itself tells its input (three lamps, one lamp, a text display at the right or in the middle); last: 1 steel, 2 slate. */
  const LG = {
    s95: ['S95TR', [1250, 63, 'mesh', 6], [201.7, 407, 'port'], [159, 223, 'facet'], 'lamps'], s90: ['S90TY', [1250, 63, 'mesh', 6], [201.7, 407, 'port'], null, 'lamps'],
    s80: ['S80TR', [1000, 63, 'mesh', 6], [201.7, 407, 'port'], [100, 176.5, 'facet'], 'lamps'], h7: ['Sound Suite H7', [1200, 63, 'holes', 5], null, null, 'oled'],
    sg10: ['SG10TY', [1446, 150, 'tall', 5], [180, 394, 'plain'], null, 'text'], sc9: ['SC9S', [975, 63, 'cloth', 8], [221, 390, 'plain'], null, 'lamp', 1],
    s95qr: ['S95QR', [1200, 63, 'mesh', 6], [201.7, 407, 'port'], [159, 223, 'facet'], 'middle'], gx: ['GX', [1446, 150, 'tall', 2, .765], [180, 394, 'plain'], null, 'middle'], sp11: ['SP11RA', [1443, 63, 'edge', 5], [221, 390, 'cloth'], [130, 211.5, 'box'], 'text'], sp9: ['SP9YA', [1220, 57, 'plain', 5], [221, 390, 'cloth'], null, 'text'],
    sk10: ['SK10Y', [1443, 63, 'slats', 5], [221, 390, 'cloth'], null, 'text'], sk9: ['SK9Y', [1200, 58, 'ribs', 6], [221, 390, 'cloth'], null, 'text', 2],
    se6: ['SE6S', [800, 63, 'cloth', 31], null, null, 'lamp'], sn9: ['SN9YG', [1220, 57, 'cloth', 5], [221, 390, 'cloth'], null, 'text'], sn11: ['SN11RG', [1443, 63, 'cloth', 5], [221, 390, 'cloth'], [140, 220, 'box'], 'text'], sn10: ['SN10YG', [1443, 63, 'cloth', 5], [221, 390, 'cloth'], null, 'text'],
  };
  const lgKey = (c) => { const k = String((c && c.model) || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^lg/, ''); return /^lg/i.test(String((c && c.model) || '')) && LG[k] ? k : null; };
  const EXACT_BAR = {
    yamaha_musiccast_bar400: ['Yamaha MusicCast BAR 400',980,60,180,417,'bar400',['black']],
    yamaha_musiccast_bar40: ['Yamaha MusicCast BAR 40',980,60,252,373,'bar40',['black']],
    yamaha_musiccast_yas306: ['Yamaha MusicCast YAS-306',950,72,0,0,'yas306',['black','silver']],
    yamaha_musiccast_ysp1600: ['Yamaha MusicCast YSP-1600',1000,65,0,0,'ysp1600',['black','silver']],
    yamaha_musiccast_ysp2700: ['Yamaha MusicCast YSP-2700',944,51,295,297,'ysp2700',['black','silver']],
    yamaha_musiccast_ysp5600: ['Yamaha MusicCast YSP-5600',1100,212,0,0,'ysp5600',['black']],
    denon_home_soundbar_550: ['Denon Home Sound Bar 550',650,75,330,373,'home550',['black']],
  };
  const exactBar = c => Object.hasOwn(EXACT_BAR,c?.model) ? EXACT_BAR[c.model] : null;
  const exactBarHas=(a,bit)=>Number.isSafeInteger(a?.supported_features)&&a.supported_features>=0&&!!(a.supported_features&bit);
  const exactBarSources=a=>Array.isArray(a?.source_list)?[...new Set(a.source_list.filter(x=>typeof x==='string'&&x.trim()))]:[];
  const exactSub = c => !!(exactBar(c)?.[3]>0 && /^(switch|input_boolean)\./.test(c.entity_subwoofer||'') && c.show_subwoofer!==false);
  const EXACT_BAR_CSS = `
.exact-sb .sbx-play,.exact-sb .sbx-pause,.exact-sb .sbx-buffer {opacity:0}
.sbx-scene-playing .sbx-play,.sbx-scene-paused .sbx-pause,.sbx-scene-buffering .sbx-buffer {opacity:1}
.sbx-scene-playing .sbx-wave {animation:sbxwave 1.3s ease-in-out infinite alternate}
.sbx-scene-buffering .sbx-buffer {transform-box:fill-box;transform-origin:center;animation:sbxspin 1.1s linear infinite}
.sub-dead .exact-sb .sbx-sub,.sub-off .exact-sb .sbx-sub {opacity:.45}
.muted .exact-sb .sbx-play {stroke:#f5ad7d}
@keyframes sbxwave {from{opacity:.25}to{opacity:1}}
@keyframes sbxspin {to{transform:rotate(360deg)}}
.noanim .exact-sb *{animation:none!important}
@media (prefers-reduced-motion:reduce){.exact-sb *{animation:none!important}}
`;
  const exactBarSvg = c => {
    const d=exactBar(c), [label,bw,bh,sw,sh,family,palette]=d, yam=c.model.startsWith("yamaha"), finish=palette.includes(c.finish)?c.finish:palette[0], silver=finish==="silver", subWhite=family==="bar40"&&c.subwoofer_finish==="white";
    const hasSub=exactSub(c), s=Math.min(.25, (hasSub?265:280)/(bw+(hasSub?sw+55:0)));
    const W=bw*s,H=bh*s, SW=sw*s,SH=sh*s, total=W+(hasSub?SW+55*s:0), x=(300-total)/2, floor=hasSub?SH+18:57, y=floor-H;
    return `<svg class="illus exact-sb view-front m-${c.model} f-${finish} family-${family}" viewBox="0 0 300 ${floor+7}" role="img" aria-label="${label} straight-on cabinet"><title>${label}</title><defs><linearGradient id="sbxbody" x2="0" y2="1"><stop stop-color="${silver?"#e1e1e0":"#56595e"}"/><stop offset=".23" stop-color="${silver?"#b5b7b8":"#25282a"}"/><stop offset="1" stop-color="${silver?"#8d9092":"#17191b"}"/></linearGradient><pattern id="sbxmesh" width="1" height="1" patternUnits="userSpaceOnUse"><circle cx=".5" cy=".5" r=".24" fill="${silver?"#42484b":"#85888a"}" opacity=".24"/></pattern></defs>
    <g class="sbx-bar" data-oem-size="${bw}x${bh}"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="${family.startsWith("ysp")?H*.07:yam?H*.20:H*.32}" fill="url(#sbxbody)"/>${family==="ysp1600"?`<rect x="${x+W*.32}" y="${y+1}" width="${W*.28}" height="${H-2}" fill="#222629"/><rect x="${x+W*.32}" y="${y+1}" width="${W*.28}" height="${H-2}" fill="url(#sbxmesh)"/><rect x="${x+W*.68}" y="${y+H*.45}" width="${W*.022}" height="${H*.13}" fill="#111315"/>`:`<rect x="${x+1}" y="${y+1}" width="${W-2}" height="${H-2}" rx="${family.startsWith("ysp")?H*.04:H*.18}" fill="url(#sbxmesh)"/>`}${family==="yas306"?`<path d="M${x+W*.1} ${y+H*.15}h${W*.8}" stroke="${silver?"#dddfe0":"#55575a"}" stroke-width=".5"/>`:family==="ysp5600"?`<rect x="${x+W*.08}" y="${y+H*.91}" width="${W*.84}" height="${H*.06}" fill="#141617"/>`:""}<text x="${x+W/2}" y="${y+H*.8}" font-size="${Math.min(2.8,H*.21)}" text-anchor="middle" fill="#b2b5b7">${yam?"YAMAHA":"DENON"}</text></g>
    ${hasSub?`<g class="sbx-sub" data-oem-size="${sw}x${sh}"><rect x="${x+W+55*s}" y="${floor-SH}" width="${SW}" height="${SH}" rx="${yam?1:SW*.065}" fill="${subWhite?"#e0e0df":"url(#sbxbody)"}"/>${family==="bar400"?`<circle cx="${x+W+55*s+SW/2}" cy="${floor-SH*.25}" r="${SW*.29}" fill="#0b0d0e" stroke="#35383a" stroke-width=".6"/>`:`<rect x="${x+W+55*s+1}" y="${floor-SH+1}" width="${SW-2}" height="${SH-3}" rx="${SW*.05}" fill="url(#sbxmesh)"/>`}</g>`:""}
    <g class="sbx-play" fill="none" stroke="#8cc9aa" stroke-width="1.2"><path d="M${x+W/2-4} ${y-8}l5-4v8z"/><path class="sbx-wave" d="M${x+W/2+4} ${y-13}q4 5 0 10"/></g><path class="sbx-pause" fill="#8cc9aa" d="M${x+W/2-3} ${y-12}h2v8h-2zM${x+W/2+1} ${y-12}h2v8h-2z"/><circle class="sbx-buffer" cx="${x+W/2}" cy="${y-8}" r="3.5" fill="none" stroke="#8cc9aa" stroke-width="1" stroke-dasharray="5 3"/></svg>`;
  };
  const LG_CSS = `
.lgs text{text-rendering:geometricPrecision;font-family:Arial,Helvetica,sans-serif;fill:var(--primary-text-color);font-size:8.4px}.lgs .t1{font-size:9.4px;font-weight:700}.lgs .t2{font-size:7.4px;opacity:.75}.lgs .vn{font-weight:700;text-anchor:end}
.lgs .ic,.lgs .gl{fill:none;stroke:var(--primary-text-color);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}.lgs .gl{stroke:#fff;stroke-width:1.9}
.lgs .row{opacity:0;transition:opacity .4s}.lgs .row.on{opacity:1}.lgs .disc{fill:#5b6470;transition:fill .4s}.playing .lgs .disc{fill:var(--sb-cold)}.paused .lgs .disc,.on .lgs .disc{fill:var(--sb-ok)}.muted .lgs .disc{fill:var(--sb-warn)}
.lgs .pic{opacity:0}.lgs .pic.on{opacity:1}.lgs .veil{fill:#000;opacity:0}.lgs .pic.on~.veil{opacity:.42}.lgs .spin{transform-box:fill-box;transform-origin:center;opacity:0}.lgs-load .spin{opacity:1;animation:lgsturn 1.1s linear infinite}
.lgs .track{fill:var(--primary-text-color);opacity:.14}.lgs .band{transition:opacity .3s}.muted .lgs .band{fill:var(--sb-warn)}
.lgs .lamp{fill:#0a0b0c;transition:fill .3s}.lgs .lamp.lit{filter:drop-shadow(0 0 1.1px currentColor);fill:currentColor}.muted .lgs .lamp.lit{animation:lgsblink 1.2s steps(2,jump-none) infinite}
.lgs .show{font:700 5.2px 'Courier New',monospace;fill:#eef6ff;letter-spacing:.35px;text-anchor:middle}.muted .lgs .show{fill:#ffb45c}.lgs .strip{fill:#fff;opacity:0;transition:opacity .4s}.on .lgs .strip,.paused .lgs .strip{opacity:.35}.playing .lgs .strip{opacity:.85}.muted .lgs .strip{fill:var(--sb-warn)}
.lgs .cone{fill:#fff;opacity:0}.playing.sub-on:not(.muted) .lgs .cone{animation:lgscone .55s ease-in-out infinite alternate}.lgs .rear .cone{animation-duration:.8s!important}
.sub-off .lgs .sub,.sub-dead .lgs .sub{opacity:.4;filter:grayscale(1)}.lgs .off{fill:#05070a;opacity:0;transition:opacity .4s}.lgs-dark .off{opacity:.3}
.noanim .lgs *,.lgs-still .lgs *{animation:none!important}
@keyframes lgsturn{to{transform:rotate(360deg)}}@keyframes lgsblink{0%{opacity:1}100%{opacity:.25}}@keyframes lgscone{from{opacity:0}to{opacity:.1}}
@media (prefers-reduced-motion:reduce){.lgs *{animation:none!important}}
`;
  const LG_IC = { plug: 'M-3.6-2.6H3.6V.6L2.2 2.6H-2.2L-3.6.6ZM-1.6-2.6V-.9M1.6-2.6V-.9', bt: 'M-2.4-2.2L2.2 2.2L0 4.2V-4.2L2.2-2.2L-2.4 2.2', wifi: 'M-4.4-1.4a6.2 6.2 0 0 1 8.8 0M-2.6.7a3.7 3.7 0 0 1 5.2 0M0 3.1h.01', opt: 'M-3.4-3.4H3.4V3.4H-3.4ZM-1.2 0a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0', usb: 'M0-4.2V4M0 1.8L-2.6 0V-1.4M0 3L2.6 1.2V-.6M-1-3L0-4.4L1-3', note: 'M-1.4 2.8V-3.4L3-4.2V1.8M-1.4 2.8a1.5 1.2 0 1 1-3 0a1.5 1.2 0 1 1 3 0M3 1.8a1.5 1.2 0 1 1-3 0a1.5 1.2 0 1 1 3 0',
    tune: 'M-3.4-4V4M0-4V4M3.4-4V4M-4.6 1.4H-2.2M-1.2-1.6H1.2M2.2 2H4.6', moon: 'M1.4-4A4.2 4.2 0 1 0 4 1.6A3.6 3.6 0 0 1 1.4-4Z', vol: 'M-4.6-1.4H-2.6L.2-3.8V3.8L-2.6 1.4H-4.6ZM2.2-1.6q1.2 1.6 0 3.2', mute: 'M-4.6-1.4H-2.6L.2-3.8V3.8L-2.6 1.4H-4.6ZM2-1.5l3 3m0-3l-3 3' };
  const LG_GL = { playing: 'M-3-4.4L4.6 0L-3 4.4Z', paused: 'M-2.4-4V4M2.4-4V4', on: 'M-4.4.4L-1.4 3.4L4.6-3', idle: 'M-4 0h.01M0 0h.01M4 0h.01', off: 'M0-5V-.6M-3.2-3.4a4.8 4.8 0 1 0 6.4 0', standby: 'M1.4-4.6A4.8 4.8 0 1 0 4.6 1.8A4.1 4.1 0 0 1 1.4-4.6Z', buffering: '', unknown: 'M-2.6-2.4a2.7 2.7 0 1 1 4.1 2.3Q0 .9 0 2.1M0 4.8h.01', unavailable: 'M-6-1.8a8.6 8.6 0 0 1 12 0M-3.5 1a5 5 0 0 1 7 0M0 4h.01M-5.4 5L5.4-5.6' };
  // input as the bar says it: lamps [how many, colour] from the LG manual of the S90 / S95, short word of the text display, sign of the row
  const lgInput = (v) => { const s = String(v || '').toLowerCase(); return /spotify/.test(s) ? [3, '#35d06a', 'SPOT', 'note'] : /blue|^bt/.test(s) ? [2, '#fff', 'BT', 'bt'] : /wi-?fi|cast|airplay/.test(s) ? [3, '#fff', 'WI-FI', 'wifi'] : /arc|lg tv/.test(s) ? [1, '#fff', 'ARC', 'plug'] : /opt/.test(s) ? [1, '#fff', 'OPT', 'opt'] : /hdmi/.test(s) ? [1, '#ffc23a', String(v).toUpperCase().slice(0, 5), 'plug'] : /usb/.test(s) ? [1, '#b56bff', 'USB', 'usb'] : [1, '#fff', String(v || '').toUpperCase().slice(0, 6), 'note']; };
  const lgLogo = (x, y, s, ink) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${ink}" stroke-width=".9"><circle r="3"/><path d="M0-1.5V1.4H1.4M4.6-2.4V2.2H7M11.6-1.6a2.4 2.4 0 1 0 .3 2.6V.2H10"/></g>`;
  const lgSvg = (k, label) => {
    const [, [bw, bh, front, r, band = .8], sub, rear, eye, steel] = LG[k], s = Math.min(.2, 276 / bw), n = (v) => +v.toFixed(2), w = bw * s, h = bh * s, x = (300 - w) / 2, y = 34 - h, F = 158;
    const grad = (id, list, a = '0" y1="0" x2="0" y2="1') => `<linearGradient id="lgs-${id}" x1="${a}">${list.map(([o, c, p]) => `<stop offset="${o}" stop-color="${c}"${p != null ? ` stop-opacity="${p}"` : ''}/>`).join('')}</linearGradient>`, side = '0" y1="0" x2="1" y2="0';
    const face = (px, py, pw, ph, pr, tex) => `<rect x="${n(px)}" y="${n(py)}" width="${n(pw)}" height="${n(ph)}" rx="${n(pr)}" fill="url(#lgs-body)"/><rect x="${n(px)}" y="${n(py)}" width="${n(pw)}" height="${n(ph)}" rx="${n(pr)}" fill="url(#lgs-${tex})"/><rect x="${n(px)}" y="${n(py)}" width="${n(pw)}" height="${n(ph)}" rx="${n(pr)}" fill="url(#lgs-side)"/>`;
    const box = (cx, dim, cls) => {
      const [dw, dh, kind] = dim, pw = dw * s, ph = dh * s, px = cx - pw / 2, py = F - ph, facet = kind === 'facet';
      return `<g class="${cls}"><ellipse cx="${cx}" cy="${F + .4}" rx="${n(pw * .62)}" ry="2.4" fill="url(#lgs-sh)"/>${face(px, py, pw, ph, facet ? 1.2 : 1, 'cloth')}${facet ? `<path d="M${n(px)} ${n(py + .6)}h${n(pw * .2)}V${F - .4}h${n(-pw * .2)}z" fill="#000" fill-opacity=".34"/><path d="M${n(px + pw * .8)} ${n(py + .6)}h${n(pw * .2)}V${F - .4}h${n(-pw * .2)}z" fill="#000" fill-opacity=".22"/><path d="M${n(px + pw * .2)} ${n(py + 1)}V${F - .6}M${n(px + pw * .8)} ${n(py + 1)}V${F - .6}" stroke="#80858c" stroke-opacity=".4" stroke-width=".4"/>` : ''}
${kind === 'port' ? `<circle cx="${cx}" cy="${n(F - ph * .25)}" r="${n(pw * .27)}" fill="#0b0c0d" stroke="#4a4e54" stroke-width=".8"/><circle cx="${cx}" cy="${n(F - ph * .25)}" r="${n(pw * .19)}" fill="url(#lgs-hole)"/>` : ''}<path d="M${n(px + 1.5)} ${n(py + .4)}h${n(pw - 3)}" stroke="#8b9097" stroke-opacity=".8" stroke-width=".7"/>${kind === 'cloth' ? lgLogo(n(cx - 2.6), n(F - 6), .55, '#aeb3b9') : ''}
<rect class="cone" x="${n(px)}" y="${n(py)}" width="${n(pw)}" height="${n(ph)}" rx="1"/></g>`;
    };
    const m = y + h / 2, right = x + w, sc = sub ? 282 - sub[0] * s / 2 : 300, rw = rear ? rear[0] * s : 0, i0 = rear ? 20 + rw + 9 : 24, i1 = sub ? 282 - sub[0] * s - (rear ? rw + 20 : 14) : 276, iw = Math.min(i1 - i0, 170), ix = n(i0 + (i1 - i0 - iw) / 2), lx = n(right - 12 * (bw / 1250));
    const eyes = eye === 'lamps' ? [0, 1, 2].map((i) => `<circle class="lamp" cx="${n(lx - 8 + i * 4)}" cy="${n(m)}" r=".85"/>`).join('') : eye === 'lamp' ? `<circle class="lamp" cx="${n(lx - 4)}" cy="${n(m)}" r=".95"/>`
      : eye === 'oled' ? `<rect x="${n(x + 9)}" y="${n(m - 4)}" width="27" height="8" rx="1.2" fill="#040506" stroke="#33363b" stroke-width=".4"/><text class="show" x="${n(x + 22.5)}" y="${n(m + 1.8)}"></text><rect class="strip" x="${n(150 - 17)}" y="${n(m - .6)}" width="34" height="1.2" rx=".6"/>` : `<text class="show" x="${n(x + w * (eye === 'middle' ? .5 : .7))}" y="${n((front === 'tall' ? y + h * .42 : m) + 1.7)}"></text>`;
    // what marks the front: ribs along the lower part and round ends, slats over the whole height, a bright lower edge and feet
    const across = (v, ink, a, t) => `<path d="M${n(x + r * s * .6)} ${n(y + h * v)}h${n(w - r * s * 1.2)}" stroke="${ink}" stroke-opacity="${a}" stroke-width="${t}"/>`;
    const lines = front === 'ribs' ? `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r * s)}" fill="url(#lgs-round)"/>` + [.76, .85, .94].map((v) => across(v, '#000', .75, .7) + across(v + .045, '#c3ccd4', .8, .35)).join('') : front === 'slats' ? across(.93, '#000', .8, .9) + across(.985, '#6d7278', .7, .3) : front === 'edge' ? `${across(.93, '#000', .6, .6) + across(.965, '#d5d9de', .95, .7)}${[.12, .88].map((u) => `<rect x="${n(x + w * u - 7)}" y="${n(y + h - .1)}" width="14" height=".9" rx=".3" fill="#0b0c0d"/>`).join('')}` : '';
    const cut = (id) => `<clipPath id="lgs-${id}"><rect x="${ix + 29}" y="60" width="${n(iw - 29)}" height="66"/></clipPath>`;
    return `<svg viewBox="0 0 300 166" role="img" aria-label="${esc(label)}"><defs>${grad('body', steel === 2 ? [[0, '#46505a'], [.12, '#303940'], [.7, '#262d32'], [1, '#161b1f']] : steel ? [[0, '#5d636c'], [.12, '#474c54'], [.7, '#3b4047'], [1, '#2a2e33']] : [[0, '#3f4247'], [.12, '#2a2c30'], [.7, '#1d1f22'], [1, '#111214']])}${grad('side', [[0, '#000', .5], [.04, '#fff', .1], [.12, '#fff', .02], [.9, '#000', .02], [.97, '#fff', .05], [1, '#000', .5]], side)}${grad('gloss', [[0, '#2f3237'], [.3, '#0b0c0e'], [1, '#17191c']])}
<radialGradient id="lgs-sh"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><radialGradient id="lgs-hole" cy=".35"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#26292d"/></radialGradient>
<pattern id="lgs-cloth" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><path d="M0 .4h.8M.8 1.2h.8" stroke="#fff" stroke-opacity=".13" stroke-width=".4"/><path d="M.8 .4h.8M0 1.2h.8" stroke="#000" stroke-opacity=".35" stroke-width=".4"/></pattern><pattern id="lgs-mesh" width="1.5" height="1.3" patternUnits="userSpaceOnUse"><path d="M0 0L.75 .65L0 1.3M1.5 0L.75 .65L1.5 1.3" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width=".3"/></pattern><pattern id="lgs-holes" width="1.5" height="1.5" patternUnits="userSpaceOnUse"><circle cx=".4" cy=".4" r=".32" fill="#000" fill-opacity=".75"/><circle cx="1.15" cy="1.15" r=".32" fill="#000" fill-opacity=".75"/></pattern><pattern id="lgs-fine" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M0 .3h.5" stroke="#fff" stroke-opacity=".07" stroke-width=".3"/></pattern><pattern id="lgs-slats" width="4" height="1.05" patternUnits="userSpaceOnUse"><path d="M0 .2h4" stroke="#fff" stroke-opacity=".2" stroke-width=".28"/><path d="M0 .7h4" stroke="#000" stroke-opacity=".6" stroke-width=".4"/></pattern>${front === 'ribs' ? grad('round', [[0, '#000', .75], [.02, '#000', .3], [.05, '#fff', .1], [.08, '#fff', 0], [.92, '#fff', 0], [.95, '#fff', .1], [.98, '#000', .3], [1, '#000', .75]], side) : ''}${cut('t')}<clipPath id="lgs-p"><circle cx="${ix + 12}" cy="76" r="12"/></clipPath></defs>
<g class="lgs"><rect class="lgsfit" width="300" height="166" fill="none"/>
<path d="M8 35.4H292" stroke="var(--primary-text-color)" stroke-opacity=".28" stroke-width="1.4"/><ellipse cx="150" cy="35" rx="${n(w * .5)}" ry="1.8" fill="url(#lgs-sh)"/>
<g class="sb-waves"><path class="sb-wave" d="M${n(x + 20)} 40Q150 56 ${n(right - 20)} 40"/><path class="sb-wave" d="M${n(x + 20)} 40Q150 56 ${n(right - 20)} 40"/><path class="sb-wave" d="M${n(x + 20)} 40Q150 56 ${n(right - 20)} 40"/></g>
<g class="lgsbar">${face(x, y, w, h, r * s, ({ mesh: 'mesh', holes: 'holes', ribs: 'holes', slats: 'slats', plain: 'fine' })[front] || 'cloth')}${lines}${front === 'tall' ? `<path d="M${n(x + .3)} ${n(y + h * band)}h${n(w - .6)}v${n(h * (1 - band) - r * s)}q0 ${n(r * s)} ${n(-r * s)} ${n(r * s)}h${n(2 * r * s - w + .6)}q${n(-r * s)} 0 ${n(-r * s)} ${n(-r * s)}z" fill="url(#lgs-gloss)"/><path d="M${n(x + .3)} ${n(y + h * band)}h${n(w - .6)}" stroke="#7d8289" stroke-width=".5"/>` : ''}<path d="M${n(x + r * s)} ${n(y + .4)}h${n(w - 2 * r * s)}" stroke="#9a9fa6" stroke-opacity=".75" stroke-width=".6"/>
<rect class="off" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r * s)}"/>${eyes}</g>
${rear ? box(20 + rw / 2, rear, 'rear') + box(n(282 - sub[0] * s - 11 - rw / 2), rear, 'rear') : ''}${sub ? box(n(sc), sub, 'sub') : ''}
<g class="info"><circle class="disc" cx="${ix + 12}" cy="76" r="12"/><image class="pic" x="${ix}" y="64" width="24" height="24" preserveAspectRatio="xMidYMid slice" clip-path="url(#lgs-p)"/><circle class="veil" cx="${ix + 12}" cy="76" r="12"/><path class="gl" transform="translate(${ix + 12} 76)"/><circle class="gl spin" cx="${ix + 12}" cy="76" r="6" pathLength="100" stroke-dasharray="68 32"/>
<g clip-path="url(#lgs-t)"><text class="t1" x="${ix + 29}" y="75"></text><text class="t2" x="${ix + 29}" y="85"></text></g>
<g class="row r1"><path class="ic" transform="translate(${ix + 12} 103)"/><text x="${ix + 29}" y="106" clip-path="url(#lgs-t)"></text></g><g class="row r2"><path class="ic" transform="translate(${ix + 12} 119)"/><text x="${ix + 29}" y="122" clip-path="url(#lgs-t)"></text></g>
<g class="row r3"><path class="ic" transform="translate(${ix + 12} 137)"/><rect class="track" x="${ix + 29}" y="134.4" width="${n(iw - 54)}" height="5.2" rx="2.6"/>${['#43b45a', '#f2c230', '#e5483d'].map((c, i) => `<rect class="band" data-x="${ix + 29 + i * (iw - 54) / 3}" x="${n(ix + 29 + i * (iw - 54) / 3)}" y="134.4" width="0" height="5.2" rx="${i === 0 ? 2.6 : 1}" data-w="${n((iw - 54) / 3)}" fill="${c}"/>`).join('')}<text class="vn" x="${n(ix + iw)}" y="140"></text></g></g></g></svg>`;
  };

  const TILES = [['volume', 'mdi:volume-high', 'show_volume'], ['source', 'mdi:import', 'show_source'], ['subwoofer', 'mdi:speaker', 'show_subwoofer'],
    ['sub_gain', 'mdi:speaker-wireless', 'show_sub_gain'], ['bass', 'mdi:music-clef-bass', 'show_bass'], ['treble', 'mdi:music-clef-treble', 'show_treble'],
    ['center', 'mdi:speaker-multiple', 'show_center'], ['height', 'mdi:arrow-up-bold-box-outline', 'show_height'], ['rear', 'mdi:surround-sound', 'show_rear'],
    ['sound_mode', 'mdi:tune-variant', 'show_sound_mode']];
  // entité qui ouvre la fiche de chaque tuile
  const TILE_ENT = { volume: 'entity', source: 'entity', subwoofer: 'entity_subwoofer', sub_gain: 'entity_subwoofer_gain', bass: 'entity_bass', treble: 'entity_treble',
    center: 'entity_center', height: 'entity_height', rear: 'entity_rear', sound_mode: 'entity_sound_mode' };

  class ApplianceSoundbarCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity: 'media_player', entity_subwoofer_gain: 'number:sub_gain', entity_bass: 'number:bass', entity_treble: 'number:treble', entity_rear: 'number:surround_level',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    // détection automatique : media_player « bose / soundbar / barre de son », puis son caisson (switch) et ses réglages (number)
    static getStubConfig(hass) {
      const st = (hass && hass.states) || {}, ids = Object.keys(st);
      const RE = /soundbar|sound_bar|barre.?de.?son|bose|sonos.*(arc|beam|ray)|homebar|playbar|nakamichi|bar/i;
      const mp = ids.find((i) => i.startsWith('media_player.') && RE.test(i)) || ids.find((i) => i.startsWith('media_player.') && /bose/i.test((st[i].attributes || {}).friendly_name || '')) || '';
      const pre = (mp.split('.')[1] || '\u0000').replace(/_(media_player|player)$/, '');
      const near = (d, re) => ids.find((i) => i.startsWith(d + '.') && i.split('.')[1].startsWith(pre) && re.test(i)) || '';
      return {
        entity: mp,
        ...(near('switch', /sub|bass|caisson/i) ? { entity_subwoofer: near('switch', /sub|bass|caisson/i) } : {}),
        ...(near('number', /sub/i) ? { entity_subwoofer_gain: near('number', /sub/i) } : {}),
        ...(near('number', /bass|grave/i) ? { entity_bass: near('number', /^(?!.*sub).*(bass|grave)/i) || near('number', /bass|grave/i) } : {}),
        ...(near('number', /treble|aigu/i) ? { entity_treble: near('number', /treble|aigu/i) } : {}),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_slider: true, show_volume: true, show_source: true, show_subwoofer: true, show_sub_gain: true, show_bass: true,
        show_treble: true, show_center: true, show_height: true, show_rear: true, show_sound_mode: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    _compute() {
      const c = this._c, s = this._st(c.entity), a = (s && s.attributes) || {};
      const raw = s ? String(s.state).toLowerCase() : 'unavailable';
      let st = 'unavailable';
      if (s && raw !== 'unavailable') st = raw === 'playing' ? 'playing' : raw === 'paused' ? 'paused' : raw === 'off' || raw === 'standby' || raw === 'unknown' ? 'off' : 'on';
      let muted = st !== 'off' && st !== 'unavailable' && a.is_volume_muted === true;
      const exact=!!exactBar(c);
      if(exact && (!/^media_player\./.test(c.entity||'')||!['on','idle','playing','paused','buffering','standby','off'].includes(raw))) st='unavailable';
      const vol = exact ? (st!=='off'&&st!=='unavailable'&&typeof a.volume_level==='number' && Number.isFinite(a.volume_level) && a.volume_level>=0 && a.volume_level<=1 ? a.volume_level:null) : a.volume_level != null && isFinite(Number(a.volume_level)) ? Math.max(0, Math.min(1, Number(a.volume_level))) : null;
      // caisson : interrupteur (marche / arrêt) ; indisponible = non relié ; sans interrupteur on le suppose actif
      const sw = this._st(c.entity_subwoofer);
      const sub = exact ? (!exactSub(c) || !sw || !['on','off'].includes(String(sw.state)) ? 'dead' : String(sw.state)) : !c.entity_subwoofer ? 'on' : !sw || /^unavailable$/i.test(String(sw.state)) ? 'dead' : /^on$/i.test(String(sw.state)) ? 'on' : 'off';
      if(st==='unavailable') muted=false;
      return { st, a, muted, vol, sub, s, raw };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const lg = this._lg = lgKey(this._c), exact = this._exact = !!exactBar(this._c); // LG soundbar drawing
      root.innerHTML = `<style>${CSS}${lg ? LG_CSS : exact ? EXACT_BAR_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="sbtitle"></div><div class="badge" id="sbbadge"></div></div>
        ${lg ? lgSvg(lg, this._c.name || this._t('name')) : exact ? exactBarSvg(this._c) : SVG(this._c.name || this._t('name'))}
        <div class="vol" id="sbvol"><ha-icon icon="mdi:volume-medium"></ha-icon><input type="range" min="0" max="100" step="1"><span class="vv"></span></div>
        <div class="ctl" id="sbctl">
          <button data-a="power"><ha-icon icon="mdi:power"></ha-icon></button>
          <button data-a="mute"><ha-icon icon="mdi:volume-high"></ha-icon></button>
          <button data-a="vol_down"><ha-icon icon="mdi:volume-minus"></ha-icon></button>
          <button data-a="vol_up"><ha-icon icon="mdi:volume-plus"></ha-icon></button>
          <button data-a="source"><ha-icon icon="mdi:import"></ha-icon></button>
          <button data-a="sub"><ha-icon icon="mdi:speaker"></ha-icon></button>
        </div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('#sbctl button').forEach((b) => b.addEventListener('click', () => this._action(b.dataset.a)));
      const rg = root.querySelector('#sbvol input'), vv = root.querySelector('#sbvol .vv');
      rg.addEventListener('input', () => { this._drag = true; vv.textContent = `${rg.value} %`; });
      rg.addEventListener('change', () => { this._drag = false; const now=this._compute(); if(this._exact && (now.st==='off'||now.st==='unavailable'||now.vol==null||!exactBarHas(now.a,4)||this._c.show_controls===false||this._c.show_slider===false))return; this._call('media_player', 'volume_set', { volume_level: Number(rg.value) / 100 }); });
      rg.addEventListener('blur', () => { this._drag = false; });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[TILE_ENT[el.dataset.k]])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _call(dom, svc, data = {}, id) {
      const e = id || this._c.entity;
      if (this._hass && e) this._hass.callService(dom, svc, { entity_id: e, ...data });
    }
    _action(a) {
      const c = this._c, { st, a: at, vol } = this._compute(), step = Number(c.volume_step) || 0.05;
      if(this._exact) {
        const has=bit=>exactBarHas(at,bit);
        if(c.show_controls===false||!/^media_player\./.test(c.entity||'')||!['power','mute','vol_up','vol_down','source','sub'].includes(a))return;
        if(st==='unavailable' || (st==='off' && a!=='power'))return;
        if(a==='power' && !has(st==='off'?128:256))return;
        if(a==='mute' && (!has(8)||typeof at.is_volume_muted!=='boolean'))return;
        if((a==='vol_up'||a==='vol_down') && !(has(1024)||(has(4)&&vol!=null)))return;
        if(a==='source' && (!has(2048)||exactBarSources(at).length<2||!exactBarSources(at).includes(at.source)))return;
        if(a==='sub' && (!exactSub(c)||!['on','off'].includes(String(this._st(c.entity_subwoofer)?.state))))return;
      }
      if (a === 'power') this._call('media_player', st === 'off' ? 'turn_on' : 'turn_off');
      else if (a === 'mute') this._call('media_player', 'volume_mute', { is_volume_muted: !at.is_volume_muted });
      else if (a === 'vol_up' || a === 'vol_down') {
        if (vol != null && (!this._exact || (Number(at.supported_features)&4))) this._call('media_player', 'volume_set', { volume_level: Math.round(Math.max(0, Math.min(1, vol + (a === 'vol_up' ? step : -step))) * 100) / 100 });
        else this._call('media_player', a === 'vol_up' ? 'volume_up' : 'volume_down');
      } else if (a === 'source') {
        const list = this._exact?exactBarSources(at):Array.isArray(at.source_list) ? at.source_list : [];
        if (list.length) this._call('media_player', 'select_source', { source: list[(list.indexOf(at.source) + 1) % list.length] });
      } else if (a === 'sub' && c.entity_subwoofer) {
        const d = c.entity_subwoofer.split('.')[0];
        this._hass.callService(['switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: c.entity_subwoofer });
      }
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, a, muted, vol, sub, raw } = this._compute();
      card.className = `${st}${muted ? ' muted' : ''} sub-${sub}${c.animations === false ? ' noanim' : ''}${this._exact?' sbx-scene-'+(st==='unavailable'?'unavailable':raw):''}`;
      r.getElementById('sbtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('sbbadge');
      badge.textContent = muted ? this._t('muted') : this._t(`st_${st}`);
      badge.style.display = c.show_status === false ? 'none' : '';
      if (this._lg) this._lgDraw(st, a, muted, vol, badge);

      const off = st === 'off' || st === 'unavailable', sf = Number(a.supported_features);
      const has = (bit) => this._exact ? exactBarHas(a,bit) : !isFinite(sf) || sf <= 0 || (sf & bit) !== 0;   // VOLUME_SET 4, VOLUME_MUTE 8, TURN_ON 128, TURN_OFF 256, SELECT_SOURCE 2048
      const ctl = r.getElementById('sbctl');
      ctl.classList.toggle('hide', c.show_controls === false || !c.entity);
      ctl.querySelectorAll('button').forEach((b) => {
        const k = b.dataset.a, label = this._t(`btn_${k}`);
        b.title = label; b.setAttribute('aria-label', label);
        b.classList.toggle('hide', (k === 'mute' && (!has(8) || (this._exact && typeof a.is_volume_muted!=='boolean'))) || (k === 'vol_down' && !(has(1024) || (has(4) && (!this._exact || vol!=null)))) || (k === 'vol_up' && !(has(1024) || (has(4) && (!this._exact || vol!=null))))
          || (k === 'source' && !(has(2048) && (this._lg || (Array.isArray(a.source_list) && a.source_list.length > 1 && (!this._exact || (exactBarSources(a).length>1&&exactBarSources(a).includes(a.source))))))) || (k === 'sub' && (!c.entity_subwoofer || (this._exact && !exactSub(c)))) || (k === 'power' && !(this._exact ? (st!=='unavailable' && (off?has(128):has(256))) : has(128) || has(256))));
        b.classList.toggle('on', (k === 'power' && !off) || (k === 'mute' && muted) || (k === 'sub' && sub === 'on'));
        b.disabled = st === 'unavailable' ? true : (k === 'sub' ? sub === 'dead' : (off && k !== 'power'));
        if (k === 'mute') b.querySelector('ha-icon').setAttribute('icon', muted ? 'mdi:volume-off' : 'mdi:volume-high');
      });

      // curseur de volume (volume_set) : pas = volume_step si défini, sinon 1 % ; pas de reconstruction pendant qu'on le tient
      const vrow = r.getElementById('sbvol'), rg = vrow.querySelector('input'), vv = vrow.querySelector('.vv');
      vrow.classList.toggle('hide', c.show_slider === false || c.show_controls === false || !c.entity || (vol == null && !this._lg) || !has(4));
      rg.step = String(Math.max(1, Math.round((Number(c.volume_step) || 0.01) * 100)));
      rg.disabled = off;
      if (!this._drag) { rg.value = String(Math.round((vol || 0) * 100)); vv.textContent = vol == null ? '' : `${Math.round(vol * 100)} %`; }

      const num = (id) => { const s = this._st(id); return this._ok(s) ? [this._fmt(this._num(s)), (s.attributes || {}).unit_of_measurement || ''] : null; };
      const sm = this._st(c.entity_sound_mode);
      const V = {
        volume: [c.entity && (this._lg || vol != null), vol == null ? '--' : String(Math.round(vol * 100)), '%'],
        source: [c.entity && (this._lg || (this._exact ? !off && typeof a.source==='string'&&a.source.trim() : a.source)), a.source ? String(a.source) : '--', ''],
        subwoofer: [c.entity_subwoofer && (!this._exact || exactSub(c)), sub === 'dead' ? this._t('sub_unlinked') : this._t(sub === 'on' ? 'on' : 'off'), '', sub === 'dead' ? 'warn' : ''],
        sub_gain: [c.entity_subwoofer_gain, ...(num(c.entity_subwoofer_gain) || ['--', ''])],
        bass: [c.entity_bass, ...(num(c.entity_bass) || ['--', ''])],
        treble: [c.entity_treble, ...(num(c.entity_treble) || ['--', ''])],
        center: [c.entity_center, ...(num(c.entity_center) || ['--', ''])],
        height: [c.entity_height, ...(num(c.entity_height) || ['--', ''])],
        rear: [c.entity_rear, ...(num(c.entity_rear) || ['--', ''])],
        sound_mode: [c.entity_sound_mode || (this._lg && c.entity), this._ok(sm) ? String(sm.state) : !c.entity_sound_mode && a.sound_mode && !off ? String(a.sound_mode) : '--', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', cls === 'warn');
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
    // LG soundbar: state sign, picture and title, input, sound mode, volume, and the lamps or the display of the bar itself
    _lgDraw(st, a, muted, vol, badge) {
      const $ = (q) => this._root.querySelector(q), c = this._c, s = this._st(c.entity), raw = s ? String(s.state).toLowerCase() : 'unavailable', live = st !== 'off' && st !== 'unavailable';
      const key = raw === 'none' ? 'unknown' : LG_GL[raw] != null ? raw : 'on', word = ['idle', 'standby', 'unknown', 'buffering'].includes(key) ? this._t(`st_${key}`) : this._t(`st_${st}`);
      if (!muted) badge.textContent = word;
      this._card.classList.toggle('lgs-load', key === 'buffering'); this._card.classList.toggle('lgs-dark', !live); this._card.classList.toggle('lgs-still', !live);
      $('.gl').setAttribute('d', LG_GL[key]);
      const p = c.show_media === false ? '' : a.entity_picture_local || a.entity_picture || '', url = live && /^(https?:\/\/|\/)/.test(p) ? (p[0] === '/' && typeof this._hass.hassUrl === 'function' ? this._hass.hassUrl(p) : p) : '', pic = $('.pic');
      if ((pic.getAttribute('href') || '') !== url) { if (url) pic.setAttribute('href', url); else pic.removeAttribute('href'); }
      pic.classList.toggle('on', !!url);
      const title = live && c.show_media !== false && a.media_title ? String(a.media_title) : '', line = (q, t) => { $(q).textContent = t; };
      line('.t1', title || word); line('.t2', title ? String(a.media_artist || '') : '');
      const mode = this._st(c.entity_sound_mode), sm = live ? String((this._ok(mode) ? mode.state : a.sound_mode) || '') : '', src = live ? String(a.source || '') : '', [lamps, ink, short, sign] = lgInput(src);
      const row = (n, on, d, t) => { const g = $(`.r${n}`); g.classList.toggle('on', !!on); g.querySelector('.ic').setAttribute('d', LG_IC[d]); g.querySelector('text').textContent = t; };
      row(1, src, sign, src); row(2, sm, /night/i.test(sm) ? 'moon' : 'tune', sm); row(3, live && (vol != null || muted), muted ? 'mute' : 'vol', vol == null ? '' : String(Math.round(vol * 100)));
      this._root.querySelectorAll('.band').forEach((b, i) => { const full = Number(b.dataset.w), part = Math.max(0, Math.min(1, (vol || 0) * 3 - i)); b.setAttribute('width', (full * part).toFixed(2)); });
      const all = [...this._root.querySelectorAll('.lamp')], lit = !live ? (raw === 'standby' ? 1 : 0) : muted ? all.length : src ? lamps : 0, colour = raw === 'standby' ? '#ff3b30' : muted ? '#ff9a2e' : ink;
      all.forEach((l, i) => { l.classList.toggle('lit', i < lit); l.style.color = i < lit ? colour : ''; });
      if ($('.show')) line('.show', !live ? '' : muted ? 'MUTE' : short);
    }
    _fmt(v) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: 1 }); }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceSoundbarCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSoundbarCardEditor extends HTMLElement {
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
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', 'media_player'), ent('entity_subwoofer', ['switch', 'input_boolean']), ent('entity_subwoofer_gain', 'number'), ent('entity_bass', 'number'), ent('entity_treble', 'number'),
        ent('entity_center', 'number'), ent('entity_height', 'number'), ent('entity_rear', 'number'), ent('entity_sound_mode', ['select', 'input_select', 'sensor']),
        { name: 'volume_step', selector: { number: { min: 0.01, max: 0.2, step: 0.01, mode: 'box' } } },
        ...window.applianceActionFields,
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'default', label: 'Bose' }, ...Object.entries(LG).map(([k, [n]]) => ({ value: `lg_${k}`, label: `LG ${n} (drawing)` })), ...Object.entries(EXACT_BAR).map(([value,[label]])=>({value,label}))] } } },
        ...(exactBar(this._c)?[{name:'finish',selector:{select:{mode:'dropdown',options:exactBar(this._c)[6].map(value=>({value,label:value}))}}},...(this._c.model==='yamaha_musiccast_bar40'?[{name:'subwoofer_finish',selector:{select:{mode:'dropdown',options:[{value:'black',label:'Black'},{value:'white',label:'White'}]}}}]:[])]:[]),
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_controls'), bool('show_slider'), bool('show_volume'), bool('show_source'), bool('show_subwoofer'), ...(lgKey(this._c) ? [bool('show_sound_mode'), bool('show_media')] : []), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name==='subwoofer_finish'?window.applianceEditorLabel('finish',this._hass)+' (SUB 100)':window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceSoundbarCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Barre de son et caisson de basses animés (Bose Smart Soundbar 900, Bass Module 500…) : ondes, barre lumineuse, volume, source, réglages des graves et des aigus.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/soundbar.md',
  });
})();
