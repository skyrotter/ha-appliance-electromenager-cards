/* Carte « Box TV » — custom:appliance-tv-box-card
 * Photos détourées : Apple TV 4K (model: apple_tv_4k), Freebox Player Pop (model: freebox_pop), Freebox Player Révolution (freebox_revolution), Freebox Player Devialet (freebox_devialet), Xiaomi TV Box S (xiaomi_tv_box_s),
 * NVIDIA Shield TV Pro (shield_tv_pro), Google TV Streamer (google_tv_streamer), Google TV (google_tv), Chromecast 3e gén. (chromecast).
 * Entité media_player (Android TV Remote, Cast, Freebox…),
 * remote facultatif pour l'allumage.
 * Animations : écran flottant avec pochette en fondu « Ken Burns », ambilight à la couleur de la
 * pochette, aurore animée sur l'accueil, égaliseur et barre de progression en lecture, pause qui
 * pulse, chargement qui tourne, ondes émises par la box, LED de la box (bande verte de la Shield,
 * LED blanche de la Xiaomi, halo du Player Pop), affichage du volume à l'écran quand il change.
 * États : off, standby, idle, on, playing, paused, buffering, unavailable.
 */
(() => {
  const TAG = 'appliance-tv-box-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"TV box","off":"Off","standby":"Standby","idle":"Idle","on":"On","playing":"Playing","paused":"Paused","buffering":"Loading","unavailable":"Unavailable","app":"App","volume":"Volume","power":"Power","muted":"Muted","play":"Play","pause":"Pause","previous":"Previous","source":"Next source","next":"Next","vol_down":"Volume down","vol_up":"Volume up","mute":"Mute","home":"Home","unknown":"Unknown","view":"Live view"},"cs":{"name":"TV box","off":"Vypnuto","standby":"Pohotovost","idle":"Nečinný","on":"Zapnuto","playing":"Přehrává","paused":"Pozastaveno","buffering":"Načítání","unavailable":"Nedostupné","app":"Aplikace","volume":"Hlasitost","power":"Napájení","muted":"Ztlumeno","play":"Přehrát","pause":"Pauza","previous":"Předchozí","source":"Další zdroj","next":"Další","vol_down":"Zeslabit","vol_up":"Zesílit","mute":"Ztlumit","home":"Domů","unknown":"Neznámé","view":"Živé zobrazení"},"da":{"name":"TV-boks","off":"Slukket","standby":"Standby","idle":"Inaktiv","on":"Tændt","playing":"Afspiller","paused":"På pause","buffering":"Indlæser","unavailable":"Utilgængelig","app":"App","volume":"Lydstyrke","power":"Tænd/sluk","muted":"Lyd slået fra","play":"Afspil","pause":"Pause","previous":"Forrige","source":"Næste kilde","next":"Næste","vol_down":"Skru ned","vol_up":"Skru op","mute":"Slå lyd fra","home":"Hjem","unknown":"Ukendt","view":"Livevisning"},"de":{"name":"TV-Box","off":"Aus","standby":"Standby","idle":"Leerlauf","on":"An","playing":"Wiedergabe","paused":"Pausiert","buffering":"Lädt","unavailable":"Nicht verfügbar","app":"App","volume":"Lautstärke","power":"Leistung","muted":"Stumm","play":"Wiedergabe","pause":"Pause","previous":"Zurück","next":"Weiter","vol_down":"Leiser","vol_up":"Lauter","mute":"Stumm","home":"Startseite","source":"Nächste Quelle","unknown":"Unbekannt","view":"Live-Ansicht"},"es":{"name":"Dispositivo de TV","off":"Apagado","standby":"En espera","idle":"Inactivo","on":"Encendido","playing":"Reproduciendo","paused":"En pausa","buffering":"Cargando","unavailable":"No disponible","app":"Aplicación","volume":"Volumen","power":"Potencia","muted":"Silenciado","play":"Reproducir","pause":"Pausa","previous":"Anterior","source":"Fuente siguiente","next":"Siguiente","vol_down":"Bajar volumen","vol_up":"Subir volumen","mute":"Silenciar","home":"Inicio","unknown":"Desconocido","view":"Vista en directo"},"fr":{"name":"Box TV","off":"Éteint","standby":"En veille","idle":"Au repos","on":"Allumée","playing":"Lecture","paused":"En pause","buffering":"Chargement","unavailable":"Indisponible","app":"Appli","volume":"Volume","power":"Puissance","muted":"Muet","play":"Lecture","pause":"Pause","previous":"Précédent","source":"Source suivante","next":"Suivant","vol_down":"Volume −","vol_up":"Volume +","mute":"Muet","home":"Accueil","unknown":"Inconnu","view":"Vue en direct"},"hu":{"name":"TV box","off":"Ki","standby":"Készenlét","idle":"Tétlen","on":"Be","playing":"Lejátszás","paused":"Szüneteltetve","buffering":"Betöltés","unavailable":"Nem elérhető","app":"Alkalmazás","volume":"Hangerő","power":"Teljesítmény","muted":"Némítva","play":"Lejátszás","pause":"Szünet","previous":"Előző","source":"Következő forrás","next":"Következő","vol_down":"Hangerő le","vol_up":"Hangerő fel","mute":"Némítás","home":"Kezdőlap","unknown":"Ismeretlen","view":"Élő nézet"},"it":{"name":"TV box","off":"Spento","standby":"Standby","idle":"Inattivo","on":"Accesa","playing":"In riproduzione","paused":"In pausa","buffering":"Caricamento","unavailable":"Non disponibile","app":"App","volume":"Volume","power":"Potenza","muted":"Muto","play":"Riproduci","pause":"Pausa","previous":"Precedente","source":"Sorgente successiva","next":"Successivo","vol_down":"Volume −","vol_up":"Volume +","mute":"Muto","home":"Home","unknown":"Sconosciuto","view":"Vista dal vivo"},"nb":{"name":"TV-boks","off":"Av","standby":"Hvilemodus","idle":"Inaktiv","on":"På","playing":"Spiller","paused":"Pause","buffering":"Laster","unavailable":"Utilgjengelig","app":"App","volume":"Volum","power":"Effekt","muted":"Dempet","play":"Spill","pause":"Pause","previous":"Forrige","source":"Neste kilde","next":"Neste","vol_down":"Volum ned","vol_up":"Volum opp","mute":"Demp","home":"Hjem","unknown":"Ukjent","view":"Direktevisning"},"nl":{"name":"Tv-box","off":"Uit","standby":"Stand-by","idle":"Inactief","on":"Aan","playing":"Speelt af","paused":"Gepauzeerd","buffering":"Laden","unavailable":"Niet beschikbaar","app":"App","volume":"Volume","power":"Vermogen","muted":"Gedempt","play":"Afspelen","pause":"Pauze","previous":"Vorige","source":"Volgende bron","next":"Volgende","vol_down":"Zachter","vol_up":"Harder","mute":"Dempen","home":"Start","unknown":"Onbekend","view":"Liveweergave"},"pl":{"name":"Dekoder TV","off":"Wył.","standby":"Czuwanie","idle":"Bezczynny","on":"Wł.","playing":"Odtwarzanie","paused":"Wstrzymano","buffering":"Ładowanie","unavailable":"Niedostępny","app":"Aplikacja","volume":"Głośność","power":"Moc","muted":"Wyciszono","play":"Odtwarzaj","pause":"Pauza","previous":"Poprzedni","source":"Następne źródło","next":"Następny","vol_down":"Ciszej","vol_up":"Głośniej","mute":"Wycisz","home":"Ekran główny","unknown":"Nieznany","view":"Widok na żywo"},"pt-BR":{"name":"Box de TV","off":"Desligado","standby":"Em espera","idle":"Inativo","on":"Ligado","playing":"Em reprodução","paused":"Em pausa","buffering":"Carregando","unavailable":"Indisponível","app":"Aplicativo","volume":"Volume","power":"Potência","muted":"Sem som","play":"Reproduzir","pause":"Pausa","previous":"Anterior","source":"Fonte seguinte","next":"Seguinte","vol_down":"Diminuir volume","vol_up":"Aumentar volume","mute":"Silenciar","home":"Início","unknown":"Desconhecido","view":"Visualização ao vivo"},"pt-PT":{"name":"Box de TV","off":"Desligado","standby":"Em espera","idle":"Inativo","on":"Ligado","playing":"Em reprodução","paused":"Em pausa","buffering":"A carregar","unavailable":"Indisponível","app":"Aplicação","volume":"Volume","power":"Potência","muted":"Sem som","play":"Reproduzir","pause":"Pausa","previous":"Anterior","source":"Fonte seguinte","next":"Seguinte","vol_down":"Diminuir volume","vol_up":"Aumentar volume","mute":"Silenciar","home":"Início","unknown":"Desconhecido","view":"Vista em direto"},"ro":{"name":"TV box","off":"Oprit","standby":"Standby","idle":"Inactiv","on":"Pornit","playing":"Redare","paused":"Pauză","buffering":"Se încarcă","unavailable":"Indisponibil","app":"Aplicație","volume":"Volum","power":"Putere","muted":"Fără sunet","play":"Redă","pause":"Pauză","previous":"Anterior","source":"Sursa următoare","next":"Următor","vol_down":"Volum −","vol_up":"Volum +","mute":"Fără sunet","home":"Acasă","unknown":"Necunoscut","view":"Vizualizare live"},"ru":{"name":"ТВ-приставка","off":"Выключен","standby":"Ожидание","idle":"Простой","on":"Включена","playing":"Воспроизведение","paused":"Пауза","buffering":"Загрузка","unavailable":"Недоступно","app":"Приложение","volume":"Громкость","power":"Мощность","muted":"Без звука","play":"Воспроизвести","pause":"Пауза","previous":"Назад","source":"Следующий источник","next":"Далее","vol_down":"Тише","vol_up":"Громче","mute":"Без звука","home":"Домой","unknown":"Неизвестно","view":"Просмотр в реальном времени"},"sr":{"name":"ТВ уређај","off":"Искључено","standby":"Приправност","idle":"Мировање","on":"Укључено","playing":"Репродукција","paused":"Паузирано","buffering":"Учитавање","unavailable":"Недоступно","app":"Апликација","volume":"Јачина звука","power":"Снага","muted":"Без звука","play":"Пусти","pause":"Пауза","previous":"Претходно","source":"Следећи извор","next":"Следеће","vol_down":"Утишај звук","vol_up":"Појачај звук","mute":"Искључи звук","home":"Почетна","unknown":"Непознато","view":"Приказ уживо"},"sr-Latn":{"name":"TV uređaj","off":"Isključeno","standby":"Pripravnost","idle":"Mirovanje","on":"Uključeno","playing":"Reprodukcija","paused":"Pauzirano","buffering":"Učitavanje","unavailable":"Nedostupno","app":"Aplikacija","volume":"Jačina zvuka","power":"Snaga","muted":"Bez zvuka","play":"Pusti","pause":"Pauza","previous":"Prethodno","source":"Sledeći izvor","next":"Sledeće","vol_down":"Utišaj zvuk","vol_up":"Pojačaj zvuk","mute":"Isključi zvuk","home":"Početna","unknown":"Nepoznato","view":"Prikaz uživo"},"sv":{"name":"TV-box","off":"Av","standby":"Standby","idle":"Inaktiv","on":"På","playing":"Spelar","paused":"Pausad","buffering":"Laddar","unavailable":"Otillgänglig","app":"App","volume":"Volym","power":"Effekt","muted":"Ljud avstängt","play":"Spela","pause":"Paus","previous":"Föregående","source":"Nästa källa","next":"Nästa","vol_down":"Sänk volymen","vol_up":"Höj volymen","mute":"Ljud av","home":"Hem","unknown":"Okänd","view":"Livevy"},"tr":{"name":"TV kutusu","off":"Kapalı","standby":"Beklemede","idle":"Boşta","on":"Açık","playing":"Oynatılıyor","paused":"Duraklatıldı","buffering":"Yükleniyor","unavailable":"Kullanılamıyor","app":"Uygulama","volume":"Ses seviyesi","power":"Güç","muted":"Sessiz","play":"Oynat","pause":"Duraklat","previous":"Önceki","source":"Sonraki kaynak","next":"Sonraki","vol_down":"Sesi kıs","vol_up":"Sesi aç","mute":"Sessiz","home":"Ana ekran","unknown":"Bilinmiyor","view":"Canlı görünüm"},"uk":{"name":"ТВ-приставка","off":"Вимк.","standby":"Режим очікування","idle":"Очікування","on":"Увімк.","playing":"Відтворюється","paused":"На паузі","buffering":"Завантаження","unavailable":"Недоступно","app":"Застосунок","volume":"Гучність","power":"Живлення","muted":"Звук вимкнено","play":"Відтворити","pause":"Пауза","previous":"Назад","source":"Наступне джерело","next":"Далі","vol_down":"Тихіше","vol_up":"Гучніше","mute":"Вимкнути звук","home":"Головна","unknown":"Невідомо","view":"Перегляд наживо"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* Chaque modèle : photo, position dans le dessin (x, y, w, h), couleur d'accent, point d'émission des ondes,
     et calque lumineux propre (LED). Coordonnées = px photo × échelle + décalage. */
  // Exact OEM cabinet references. Generic photo keys below remain unchanged.
  const streamFront=(label,platform,w,h,d,body,hasTop)=>{
    const apple=platform==='apple',scale=apple?1.02:.48,bw=w*scale,bh=h*scale,x=243-bw/2,y=113-bh/2;
    const base=`<defs><linearGradient id="stream-case" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#15191e"/><stop offset=".07" stop-color="#454b50"/><stop offset=".17" stop-color="#202429"/><stop offset=".84" stop-color="#15191c"/><stop offset=".96" stop-color="#353c43"/><stop offset="1" stop-color="#171b20"/></linearGradient><linearGradient id="stream-tube" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#191c20"/><stop offset=".35" stop-color="#43484c"/><stop offset=".65" stop-color="#272c31"/><stop offset="1" stop-color="#131619"/></linearGradient></defs>`;
    let face;
    if(apple)face=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${body==='apple_compact'?3.4:4.3}" fill="url(#stream-case)" stroke="#383e43" stroke-width=".48"/><path d="M${x+4} ${y+.9}H${x+bw-4}" stroke="#686e74" stroke-opacity=".45" stroke-width=".55"/><circle cx="${x+bw*.87}" cy="${y+bh*.74}" r=".85" fill="#40454a"/><path d="M${x+4} ${y+bh-.45}h${bw-8}" stroke="#111417" stroke-width=".5"/>`;
    else if(body==='shield_tube')face=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="1.8" fill="url(#stream-tube)" stroke="#454b4f" stroke-width=".48"/><path d="M${x+bw*.26} ${y+.4}v${bh-.8}" stroke="#0a0d10" stroke-width=".85"/><path d="M${x+bw*.266} ${y+.6}v${bh-1.2}" stroke="#72777b" stroke-opacity=".45" stroke-width=".4"/><text x="${x+bw*.87}" y="${y+bh*.57}" font-size="4.4" text-anchor="middle" font-weight="700" fill="#15191d">NVIDIA</text>`;
    else face=`<path d="M${x} ${y+bh*.33}L${x+bw*.71} ${y}H${x+bw-.8}L${x+bw} ${y+bh*.55}V${y+bh-1}l-1 1H${x+2}L${x} ${y+bh-1}Z" fill="url(#stream-case)" stroke="#394047" stroke-width=".6"/><path d="M${x} ${y+bh*.7}H${x+bw}" stroke="#14171b" stroke-width=".7"/><path d="M${x+bw*.71} ${y}L${x+bw*.85} ${y+bh*.7}H${x+bw}" stroke="#51585c" fill="none" stroke-opacity=".63" stroke-width=".35"/>`;
    const group=(shape,view)=>`<g class="photo exact-stream-front view-${view}" data-stream-view="${view}" data-stream-size="${w}x${h}x${d}" data-stream-finish="black">${shape}</g>`;
    const topW=w*scale,topH=d*scale,tx=243-topW/2,ty=92-topH/2;
    let top;
    if(hasTop&&apple)top=group(`<rect x="${tx}" y="${ty}" width="${topW}" height="${topH}" rx="${body==='apple_compact'?11:12}" fill="#252a2e" stroke="#505960" stroke-width=".65"/><rect x="${tx+1.6}" y="${ty+1.6}" width="${topW-3.2}" height="${topH-3.2}" rx="10" fill="#1d2226"/><path d="M242 87c-3-5-9-5-13-1-4 4-3 13 3 19 3 3 6 .9 9 .9s6 2.1 9-.9c2.8-2.7 4.8-6.4 5.3-9.7-4-1.8-5.2-5.5-3-8.8-3-2.7-7-3.3-10.3.5zM242 83c0-4 2.6-7 6.3-7.8-.2 3.8-2.6 6.8-6.3 7.8z" fill="#101316" transform="translate(${body==='apple_compact'?1:-9} 0)"/>${body==='apple_compact'?'':`<text x="258" y="103" font-size="19" font-weight="600" fill="#101316" text-anchor="middle">tv</text>`}`, 'top');
    else if(hasTop)top=group(`<rect x="${tx}" y="${ty}" width="${topW}" height="${topH}" rx=".5" fill="#262a2e" stroke="#515b62" stroke-width=".5"/><path d="M${tx} ${ty}H${tx+topW}L${tx+topW*.77} ${ty+topH*.71}L${tx+topW*.23} ${ty+topH*.27}Z" fill="#101316"/><path d="M${tx} ${ty+topH}L${tx+topW*.23} ${ty+topH*.27}L${tx+topW*.77} ${ty+topH*.71}L${tx+topW*.56} ${ty+topH}Z" fill="#30363a"/><path d="M${tx+topW*.23} ${ty+topH*.27}L${tx+topW*.77} ${ty+topH*.71}L${tx+topW} ${ty}" fill="none" stroke="#3b452b" stroke-width=".75"/><path d="M${tx+topW*.56} ${ty+topH}L${tx+topW*.77} ${ty+topH*.71}L${tx+topW} ${ty+topH}" fill="#171b1e"/><text x="${tx+topW*.85}" y="${ty+topH*.89}" font-size="4.5" fill="#666d72" text-anchor="middle">NVIDIA</text>`,'top');
    return {label,stream:platform,box:[x,y,bw,bh],wave:[x,y+bh/2],accent:apple?'#8d9eaf':'#76b900',led:'',art:base+group(face,'front'),...(top?{topArt:top,topBox:[tx,ty,topW,topH]}:{})};
  };
  // Model-specific Roku broad faces. The apertures are inert and never imply a physical LED.
  const rokuPlayerFront=(number,label)=>{
    const stick=number==='3840'||number==='3830';
    const cabinet=stick?`
      <rect x="190" y="95" width="14" height="14" rx="1" fill="#c2c4c7" stroke="#888c92"/>
      <path d="M191 97h11m-11 10h11" stroke="#e4e4e4" stroke-width=".8"/>
      <rect x="201" y="91" width="92" height="22" rx="1.4" fill="url(#rk-shell)" stroke="#44464a"/>
      <text x="235" y="106.6" font-size="14" font-family="Arial,sans-serif" font-weight="bold" letter-spacing="-.7" text-anchor="middle" fill="${number==='3840'?'#8869b5':'#77777a'}">Roku</text>
      <rect x="268" y="92" width="19" height="20" rx="5" fill="#141416" opacity=".8"/>
      <circle cx="277.5" cy="102" r="2.2" fill="#38383b"/>`:`
      <path d="M192 108 Q193 93 205 92 H279 Q291 93 292 108 Q292 114 286 114 H198 Q192 114 192 108Z" fill="url(#rk-shell)" stroke="#4b4b4e"/>
      <path d="M193 108 Q195 96 203 96 H281 Q289 96 291 108 Q291 112 285 112 H199 Q193 112 193 108Z" fill="#171719"/>
      <path d="M196 102 Q198 97 204 97 H280 Q287 98 288 102" fill="none" stroke="#37373b" stroke-width=".8"/>
      <circle cx="203" cy="106" r="1.3" fill="#404044"/>`;
    return {label,roku:true,rokuNumber:number,box:[190,91,103,23],accent:'#8d5fc6',wave:[190,102],led:'',
      art:`<g class="photo roku-front" data-roku-front="${number}">
        <defs><linearGradient id="rk-shell" x2="0" y2="1"><stop stop-color="#46464a"/><stop offset=".46" stop-color="#27272b"/><stop offset="1" stop-color="#111114"/></linearGradient></defs>
        ${cabinet}</g>`};
  };
  const MODELS = {
    roku_stick_3840: rokuPlayerFront('3840','Roku Streaming Stick HD (3840)'),
    roku_stick_plus_3830: rokuPlayerFront('3830','Roku Streaming Stick Plus (3830)'),
    roku_express_4k_3940: rokuPlayerFront('3940','Roku Express 4K (3940)'),
    roku_express_4k_plus_3941: rokuPlayerFront('3941','Roku Express 4K+ (3941)'),
    // Roku OEM front-face references; no physical status-lamp telemetry is inferred.
    roku_express_3960: {label:'Roku Express (3960)',roku:true,box:[192,94,100,26],accent:'#8d5fc6',wave:[192,107],led:'',art:`<g class="photo roku-front" data-roku-front="express"><path d="M193 101 Q196 94 205 94 H282 Q290 94 291 101 V114 Q291 120 283 120 H201 Q193 120 193 113Z" fill="#26282c" stroke="#45484b"/><path d="M197 103 Q243 99 287 103 V114 Q287 117 283 117H201Q197 117 197 113Z" fill="#141619"/><circle cx="206" cy="111" r="1.1" fill="#45515a"/></g>`},
    roku_premiere_3920_black: {label:'Roku Premiere (3920) • Black',roku:true,box:[192,95,100,25],accent:'#8d5fc6',wave:[192,107],led:'',art:`<g class="photo roku-front" data-roku-front="premiere-black"><rect x="193" y="95" width="98" height="25" rx="4" fill="#25272a" stroke="#45484b"/><rect x="195" y="101" width="94" height="17" rx="2.5" fill="#151719"/><circle cx="280" cy="110" r="1.1" fill="#47515b"/></g>`},
    roku_premiere_3920_white: {label:'Roku Premiere (3920) • White',roku:true,box:[192,95,100,25],accent:'#8d5fc6',wave:[192,107],led:'',art:`<g class="photo roku-front" data-roku-front="premiere-white"><rect x="193" y="95" width="98" height="25" rx="4" fill="#e3e4e3" stroke="#b5b8ba"/><rect x="195" y="101" width="94" height="17" rx="2.5" fill="#151719"/><circle cx="280" cy="110" r="1.1" fill="#47515b"/></g>`},
    roku_stick_4k_3820: {label:'Roku Streaming Stick 4K / 4K+ (3820 / 3821)',roku:true,box:[189,73,104,24],accent:'#8d5fc6',wave:[190,85],led:'',art:`<g class="photo roku-front" data-roku-front="stick"><rect x="189" y="78" width="16" height="14" rx="1.5" fill="#b7bdc0" stroke="#747a7d"/><path d="M192 83h10m-10 4h10" stroke="#6f777b"/><rect x="204" y="73" width="88" height="24" rx="4" fill="#26282b" stroke="#414447"/><text x="247" y="88" text-anchor="middle" font-size="9" fill="#75787c" font-weight="600">Roku</text><path d="M283 85h4" stroke="#4e555c" stroke-linecap="round"/></g>`},
    roku_ultra_4850: {label:'Roku Ultra (4850)',roku:true,box:[191,93,102,21],accent:'#8d5fc6',wave:[191,103],led:'',art:`<g class="photo roku-front" data-roku-front="ultra"><path d="M192 100h-6v10h7" fill="#784bab"/><path d="M193 99 Q196 93 209 93H280Q290 93 292 99V108Q292 114 283 114H202Q193 114 193 108Z" fill="#292a2c" stroke="#454649"/><path d="M197 102h91v6h-91Z" fill="#161719"/><path d="M202 110h67" stroke="#494c50" stroke-width="1.3" stroke-dasharray="1 3"/><path d="M280 105h5" stroke="#4e545a" stroke-linecap="round"/></g>`},
    roku_ultra_lt_4801: {label:'Roku Ultra LT (4801)',roku:true,box:[191,93,102,24],accent:'#8d5fc6',wave:[191,104],led:'',art:`<g class="photo roku-front" data-roku-front="ultra-lt"><path d="M192 101h-6v10h7" fill="#784bab"/><path d="M193 100 Q196 93 209 93H280Q290 93 292 100V110Q292 117 283 117H202Q193 117 193 110Z" fill="#28292c" stroke="#454649"/><path d="M198 103h89v6h-89Z" fill="#18191b"/><path d="M204 112h58" stroke="#484b4e" stroke-width="1.5" stroke-dasharray="2 4"/><rect x="277" y="104" width="8" height="3" rx="1.4" fill="#52575b"/></g>`},
    roku_streambar_9102: {label:'Roku Streambar (9102)',roku:true,box:[38,134,224,39],accent:'#8d5fc6',wave:[190,126],led:'',art:`<g class="photo roku-front" data-roku-front="streambar"><rect x="38" y="134" width="224" height="39" rx="8" fill="#202124" stroke="#47494d"/><path d="M45 142h210m-210 4h210m-210 4h210m-210 4h210m-210 4h210m-210 4h210m-210 4h210" stroke="#4a4b4e" stroke-width="1.3" stroke-dasharray=".7 2"/><text x="150" y="157" font-size="8" text-anchor="middle" font-weight="600" fill="#777a7e">Roku</text></g>`},
    roku_streambar_se_9104: {label:'Roku Streambar SE (9104)',roku:true,box:[76,135,148,37],accent:'#8d5fc6',wave:[194,126],led:'',art:`<g class="photo roku-front" data-roku-front="streambar-se"><rect x="76" y="135" width="148" height="37" rx="7" fill="#28292b" stroke="#4d4e52"/><path d="M82 142h136m-136 4h136m-136 4h136m-136 4h136m-136 4h136m-136 4h136m-136 4h136" stroke="#525456" stroke-width="1.1" stroke-dasharray=".9 2"/><text x="150" y="156" font-size="9" text-anchor="middle" font-weight="600" fill="#85868a">Roku</text></g>`},
    roku_streambar_pro_9101: {label:'Roku Streambar Pro (9101R2)',roku:true,box:[15,136,270,33],accent:'#8d5fc6',wave:[202,126],led:'',art:`<g class="photo roku-front" data-roku-front="streambar-pro"><rect x="15" y="136" width="270" height="33" rx="6" fill="#222325" stroke="#414345"/><path d="M20 143h260m-260 4h260m-260 4h260m-260 4h260m-260 4h260m-260 4h260" stroke="#4b4c4e" stroke-width="1.2" stroke-dasharray=".7 1.8"/></g>`},

    apple_tv_hd_a1625: streamFront("Apple TV HD (2015 \u00b7 A1625)","apple",98,35,98,"apple_gloss",true),
    apple_tv_4k_a1842: streamFront("Apple TV 4K (2017 \u00b7 A1842)","apple",98,35,98,"apple_gloss",true),
    apple_tv_4k_a2169: streamFront("Apple TV 4K (2021 \u00b7 A2169)","apple",98,35,98,"apple_gloss",true),
    apple_tv_4k_a2737: streamFront("Apple TV 4K Wi-Fi (2022 \u00b7 A2737)","apple",93,31,93,"apple_compact",true),
    apple_tv_4k_a2843: streamFront("Apple TV 4K Wi-Fi + Ethernet (2022 \u00b7 A2843)","apple",93,31,93,"apple_compact",true),
    shield_tv_2015: streamFront("NVIDIA SHIELD TV / Pro (2015 16GB / 500GB)","shield",210,25,130,"shield_large",true),
    shield_tv_2017: streamFront("NVIDIA SHIELD TV (2017 16GB)","shield",159,25.93,98,"shield_small",true),
    shield_tv_pro_2017: streamFront("NVIDIA SHIELD TV Pro (2017 500GB)","shield",210,25,130,"shield_large",true),
    shield_tv_pro_2019_front: streamFront("NVIDIA SHIELD TV Pro (2019 exact front)","shield",159,25.93,98,"shield_small",true),
    shield_tv_2019_tube: streamFront("NVIDIA SHIELD TV (2019 tube)","shield",165,40,40,"shield_tube",false),
    shield_tv_pro: {
      label: 'NVIDIA Shield TV Pro', img: window.__acImg("tv-box",0), box: [204, 22, 86.3, 150], accent: '#76b900', wave: [214, 70],
      // bande verte de la photo : coin haut → nœud → bas, et petite branche à droite
      led: `<path class="ledoff" d="M224.6 32.3 L260.3 58.6 L236.1 122.7 M260.3 58.6 L268.9 63.1"/>
            <path class="ledon" d="M224.6 32.3 L260.3 58.6 L236.1 122.7 M260.3 58.6 L268.9 63.1"/>
            <path class="ledrun" pathLength="100" d="M224.6 32.3 L260.3 58.6 L236.1 122.7"/>`,
    },
    xiaomi_tv_box_s: {
      label: 'Xiaomi TV Box S', img: window.__acImg("tv-box",1), box: [196, 76, 96, 96], accent: '#ff6900', wave: [204, 104],
      led: `<rect class="ledoff" x="240.6" y="165.6" width="7" height="2.4" rx="1.2"/><rect class="ledon dot" x="240.6" y="165.6" width="7" height="2.4" rx="1.2"/>`,
    },
    freebox_pop: {
      label: 'Freebox Player Pop', img: window.__acImg("tv-box",2), box: [186, 84, 112, 84.7], accent: '#e2001a', wave: [196, 112],
      // halo lumineux sous le galet (le Player Pop n'a pas de LED en façade)
      led: `<ellipse class="halo" cx="242" cy="166" rx="62" ry="9" fill="url(#tv-halo)"/>`,
    },
    // freebox_revolution : Freebox Player Révolution (v6, Free), photo détourée ; le voyant bleu du bouton marche s'allume
    freebox_revolution: {
      label: 'Freebox Player Révolution', img: window.__acImg("tv-box",3), box: [186, 122.7, 112, 45.3], accent: '#e2001a', wave: [240, 129],
      led: `<circle class="ledoff" cx="291.6" cy="136.2" r="1.6"/><circle class="ledon dot" cx="291.6" cy="136.2" r="1.6"/>`,
    },
    // freebox_devialet : Player TV Free Devialet (Freebox Delta / Ultra / Pop), vu de dessus, photo détourée ; anneau rouge autour
    // du disque noir central et halo sous le boîtier comme voyants d'état
    freebox_devialet: {
      label: 'Freebox Player Devialet', img: window.__acImg("tv-box",4), box: [190, 70, 104, 99.7], accent: '#e2001a', wave: [200, 116],
      led: `<ellipse class="halo" cx="242" cy="167" rx="56" ry="8" fill="url(#tv-halo)"/><circle class="ledon" cx="241.9" cy="126.3" r="14"/>`,
    },
    // apple_tv_4k : Apple TV 4K (boîtier noir laqué), photo détourée ; halo blanc sous le boîtier comme voyant d'état (pas de LED en façade)
    apple_tv_4k: {
      label: 'Apple TV 4K', img: window.__acImg("tv-box",5), box: [186, 87.2, 108, 80.8], accent: '#c7ccd1', wave: [196, 127.6],
      led: `<ellipse class="halo" cx="240" cy="166" rx="56" ry="8" fill="url(#tv-halo)"/>`,
    },
    google_tv_streamer: {
      label: 'Google TV Streamer', img: window.__acImg("tv-box",6), box: [186, 104, 108, 68], accent: '#4285f4', wave: [240, 114],
      led: '',
    },
    // fire_tv_stick_gen1 : Fire TV Stick 1re génération + télécommande simple (photo détourée) ; halo orange sous l'ensemble comme voyant d'état
    fire_tv_stick_gen1: {
      label: 'Amazon Fire TV Stick (1st gen.)', img: window.__acImg("tv-box",7), box: [186, 112, 108, 51.4], accent: '#ff9900', wave: [240, 118],
      led: `<ellipse class="halo" cx="240" cy="165" rx="58" ry="7" fill="url(#tv-halo)"/>`,
    },
    // fire_tv_stick : Fire TV Stick 4K / 4K Max + télécommande Alexa (photo détourée) ; le voyant bleu de la télécommande suit l'état
    fire_tv_stick: {
      label: 'Amazon Fire TV Stick 4K', img: window.__acImg("tv-box",8), box: [206, 22, 69.9, 150], accent: '#00a8e1', wave: [214, 70],
      led: `<circle class="ledoff" cx="267.5" cy="28.9" r="1.5"/><circle class="ledon dot" cx="267.5" cy="28.9" r="1.5"/>`,
    },
    // orange_tv : décodeur Orange TV 4K (KaonMedia), photo détourée ; voyant vert à l'angle avant gauche
    orange_tv: {
      label: 'Orange TV 4K (decodificador)', img: window.__acImg("tv-box",9), box: [186, 118, 108, 50.4], accent: '#ff7900', wave: [240, 124],
      led: `<circle class="ledoff" cx="189.6" cy="143.4" r="1.4"/><circle class="ledon dot" cx="189.6" cy="143.4" r="1.4"/>`,
    },
    // chromecast : Google Chromecast 3e génération (galet noir + câble HDMI), photo détourée ; ondes émises depuis le galet
    chromecast: {
      label: 'Google Chromecast', img: window.__acImg("tv-box",10), box: [194, 94, 94, 76], accent: '#4285f4', wave: [203, 112],
      led: '',
    },
    google_tv: {
      label: 'Google TV', img: window.__acImg("tv-box",11), box: [186, 104, 108, 68], accent: '#4285f4', wave: [240, 114],
      led: '',
    },
    // unifi_viewport: UniFi Protect Viewport (157 x 52 x 37 mm), drawn from the front. No media_player: `entity` is the select or the
    // sensor that holds the name of the live view. Its light bar sits on the lower end, so only its glow shows below the body.
    unifi_viewport: {
      label: 'UniFi Viewport', view: true, box: [217.5, 12, 51, 154], wave: [208, 89], accent: '#4a9bff',
      art: `<defs>
        <linearGradient id="tv-vb" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#101112"/><stop offset=".035" stop-color="#2b2c2e"/><stop offset=".12" stop-color="#37383a"/><stop offset=".3" stop-color="#303133"/><stop offset=".72" stop-color="#2a2b2d"/><stop offset=".9" stop-color="#333436"/><stop offset=".97" stop-color="#232426"/><stop offset="1" stop-color="#0d0e0f"/></linearGradient>
        <linearGradient id="tv-vd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".02" stop-color="#fff" stop-opacity=".07"/><stop offset=".5" stop-color="#000" stop-opacity=".06"/><stop offset=".93" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
       </defs>
       <g class="photo" id="tvbody"><path id="tv-vp" d="M222.6 12 H263.4 Q265.4 12 266 14 Q268.5 22.5 268.5 32 V147 Q268.5 156 266 164 Q265.4 166 263.4 166 H222.6 Q220.6 166 220 164 Q217.5 156 217.5 147 V32 Q217.5 22.5 220 14 Q220.6 12 222.6 12Z" fill="url(#tv-vb)" stroke="#565a5f" stroke-width=".5"/>
        <path d="M222.6 12 H263.4 Q265.4 12 266 14 Q268.5 22.5 268.5 32 V147 Q268.5 156 266 164 Q265.4 166 263.4 166 H222.6 Q220.6 166 220 164 Q217.5 156 217.5 147 V32 Q217.5 22.5 220 14 Q220.6 12 222.6 12Z" fill="url(#tv-vd)"/>
        <path d="M217.6 32.3 H268.4" stroke="#0a0a0b" stroke-width=".9"/><path d="M218 33.1 H268" stroke="#fff" stroke-opacity=".13" stroke-width=".5"/>
        <path d="M223 12.6 H263" stroke="#fff" stroke-opacity=".28" stroke-width=".6"/></g>`,
      led: '<ellipse class="halo" cx="243" cy="168.5" rx="25" ry="5" fill="url(#tv-halo)"/>',
    },
  };
  const BTN_KEYS = ['power', 'home', 'prev', 'play_pause', 'next', 'source', 'vol_down', 'mute', 'vol_up'];
  const ALIAS = { rokuexpress3960: 'roku_express_3960', rokustick4k3821: 'roku_stick_4k_3820', rokustreamingstick4k3821: 'roku_stick_4k_3820', roku3821: 'roku_stick_4k_3820', viewport: 'unifi_viewport', ufpviewport: 'unifi_viewport', firetvstickgen1: 'fire_tv_stick_gen1', firetvgen1: 'fire_tv_stick_gen1', firetv: 'fire_tv_stick', firetvstick: 'fire_tv_stick', amazonfiretv: 'fire_tv_stick', orange: 'orange_tv', orangetv: 'orange_tv', kaon: 'orange_tv', shield: 'shield_tv_pro', appletv: 'apple_tv_4k', appletv4k: 'apple_tv_4k', apple: 'apple_tv_4k', shieldtvpro: 'shield_tv_pro', xiaomi: 'xiaomi_tv_box_s', xiaomitvboxs: 'xiaomi_tv_box_s', mibox: 'xiaomi_tv_box_s', freebox: 'freebox_pop', freeboxpop: 'freebox_pop', devialet: 'freebox_devialet', freeboxdevialet: 'freebox_devialet', playerdevialet: 'freebox_devialet', freeboxplayerdevialet: 'freebox_devialet', delta: 'freebox_devialet', freeboxdelta: 'freebox_devialet', playerdelta: 'freebox_devialet', revolution: 'freebox_revolution', freeboxrevolution: 'freebox_revolution', playerrevolution: 'freebox_revolution', freeboxplayerrevolution: 'freebox_revolution', playerpop: 'freebox_pop', googletv: 'google_tv', chromecastgoogletv: 'google_tv', chromecast3: 'chromecast', chromecastgen3: 'chromecast', googletvstreamer: 'google_tv_streamer', tvstreamer: 'google_tv_streamer' };
  const modelKey = (m) => { const k = String(m || '').toLowerCase(); if (MODELS[k]) return k; const n = k.replace(/[^a-z0-9]/g, ''); return ALIAS[n] || 'shield_tv_pro'; };

  // Exact sourced player state is an integration report, not physical TV power or status LEDs.
  const streamActualPlayback=(s,hass,c)=>!!s&&(s.attributes?.assumed_state===undefined||s.attributes?.assumed_state===false)&&hass?.entities?.[c.entity]?.platform!=="androidtv_remote";
  const streamState=(s,hass,c)=>{
    const raw=['off','standby','idle','on','playing','paused','buffering'].includes(s?.state)?s.state:'unavailable';
    return !streamActualPlayback(s,hass,c)&&['idle','playing','paused','buffering'].includes(raw)?'on':raw;
  };
  const streamVolume=a=>typeof a.volume_level==='number'&&Number.isFinite(a.volume_level)&&a.volume_level>=0&&a.volume_level<=1?a.volume_level:NaN;
  const streamAction=(k,s,remote,c,hass,m)=>{
    if(!/^media_player\./.test(c.entity||'')||c.show_controls===false||c[`show_btn_${k}`]===false)return null;
    const st=streamState(s,hass,c),a=s?.attributes||{},sf=a.supported_features,platform=hass?.entities?.[c.entity]?.platform;
    const has=bit=>Number.isSafeInteger(sf)&&sf>=0&&!!(sf&bit), vol=streamVolume(a),live=!['off','standby','unavailable'].includes(st),call=(service,data={})=>['media_player',service,{entity_id:c.entity,...data}];
    if(st==='unavailable')return null;
    // HA Apple TV media-player power toggles logical HA state, not actual device power. Do not offer it as physical power.
    if(k==='power')return m.stream==='shield'&&platform==='androidtv_remote'?(live?has(256)&&call('turn_off'):has(128)&&call('turn_on')):null;
    if(!live)return null;
    if(k==='home'){
      const rp=hass?.entities?.[c.entity_remote]?.platform,mpDevice=hass?.entities?.[c.entity]?.device_id,rDevice=hass?.entities?.[c.entity_remote]?.device_id;
      return /^remote\./.test(c.entity_remote||'')&&remote?.state==='on'&&(!mpDevice||!rDevice||mpDevice===rDevice)&&((m.stream==='apple'&&rp==='apple_tv')||(m.stream==='shield'&&rp==='androidtv_remote'))?['remote','send_command',{entity_id:c.entity_remote,command:rp==='apple_tv'?'home':'HOME'}]:null;
    }
    if(k==='play_pause')return st==='playing'?has(1)&&call('media_pause'):st==='paused'&&has(16384)&&call('media_play');
    if(k==='prev'||k==='next')return ['playing','paused'].includes(st)&&has(k==='prev'?16:32)&&call(k==='prev'?'media_previous_track':'media_next_track');
    if(k==='source'){const list=Array.isArray(a.source_list)?[...new Set(a.source_list.filter(x=>typeof x==='string'&&x.trim()))]:[];return has(2048)&&list.length>1&&call('select_source',{source:list[(list.indexOf(a.source)+1)%list.length]});}
    if(k==='mute')return has(8)&&typeof a.is_volume_muted==='boolean'&&call('volume_mute',{is_volume_muted:!a.is_volume_muted});
    if(k==='vol_up'||k==='vol_down'){const up=k==='vol_up',n=Number(c.volume_step),step=Number.isFinite(n)&&n>0&&n<=1?n:.05;return has(4)&&Number.isFinite(vol)?call('volume_set',{volume_level:Math.round(Math.max(0,Math.min(1,vol+(up?step:-step)))*100)/100}):has(1024)&&call(up?'volume_up':'volume_down');}
    return null;
  };

  const rokuAction = (k, s, remote, c, hass) => {
    if (!/^media_player\./.test(c.entity || '') || c.show_controls === false || c[`show_btn_${k}`] === false) return null;
    const st=streamState(s,hass,c), a=s?.attributes || {}, sf=a.supported_features;
    const has = bit => Number.isSafeInteger(sf) && sf >= 0 && !!(sf & bit);
    const vol=streamVolume(a), live=!['off','standby','unavailable'].includes(st);
    const call=(service,data={})=>['media_player',service,{entity_id:c.entity,...data}];
    if (st==='unavailable') return null;
    if (k==='power') return live ? has(256) && call('turn_off') : has(128) && call('turn_on');
    if (!live) return null;
    if (k==='home') {const rp=hass?.entities?.[c.entity_remote]?.platform,mpDevice=hass?.entities?.[c.entity]?.device_id,rDevice=hass?.entities?.[c.entity_remote]?.device_id; return /^remote\./.test(c.entity_remote || '') && remote?.state==='on' && (!rp||rp==='roku')&&(!mpDevice||!rDevice||mpDevice===rDevice) && ['remote','send_command',{entity_id:c.entity_remote,command:'home'}];}
    if (k==='play_pause') return st==='playing' ? has(1) && call('media_pause') : st==='paused' && has(16384) && call('media_play');
    if (k==='prev') return streamActualPlayback(s,hass,c)&&has(16) && call('media_previous_track');
    if (k==='next') return streamActualPlayback(s,hass,c)&&has(32) && call('media_next_track');
    if (k==='source') {const list=Array.isArray(a.source_list) ? [...new Set(a.source_list.filter(x=>typeof x==='string'&&x.trim()))] : []; return has(2048)&&list.length>1&&call('select_source',{source:list[(list.indexOf(a.source)+1)%list.length]});}
    if (k==='mute') return has(8) && typeof a.is_volume_muted==='boolean' && call('volume_mute',{is_volume_muted:!a.is_volume_muted});
    if (k==='vol_up'||k==='vol_down') {const up=k==='vol_up', n=Number(c.volume_step), step=Number.isFinite(n)&&n>0&&n<=1?n:.05; return has(4)&&Number.isFinite(vol) ? call('volume_set',{volume_level:Math.round(Math.max(0,Math.min(1,vol+(up?step:-step)))*100)/100}) : has(1024)&&call(up?'volume_up':'volume_down');}
    return null;
  };

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --tv-ok:var(--appliance-ok-color,#43a047);--tv-alert:var(--appliance-alert-color,#db4437);--acc:#76b900;--amb:#3d7bff;--prog:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.playing .badge,.buffering .badge{background:color-mix(in srgb,var(--acc) 24%,transparent);color:var(--acc)}
.on .badge,.idle .badge,.paused .badge{background:color-mix(in srgb,var(--tv-ok) 20%,transparent);color:var(--tv-ok)}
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
.ctrls{display:flex;justify-content:center;gap:6px;margin-top:6px;flex-wrap:wrap}
.ctrls.hide{display:none}
.ctrls button{width:34px;height:34px;border-radius:50%;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:var(--primary-text-color);
  background:var(--secondary-background-color,rgba(127,127,127,.18));transition:transform .15s,background .3s,box-shadow .3s;--mdc-icon-size:19px;padding:0}
.ctrls button:hover{transform:scale(1.08)}.ctrls button:active{transform:scale(.92)}
.ctrls button.on{background:var(--acc);color:#fff;box-shadow:0 0 12px color-mix(in srgb,var(--acc) 60%,transparent)}
.ctrls button.main{width:40px;height:40px;--mdc-icon-size:22px}
.ctrls button:disabled{opacity:.35;cursor:default;transform:none}

/* ---- écran flottant ---- */
.amb{opacity:0;transition:opacity 1s,fill 1.2s}
.amb rect{fill:var(--amb);transition:fill 1.2s}
.on .amb,.idle .amb{opacity:.35}
.playing .amb{opacity:.75;animation:tvamb 4s ease-in-out infinite}
.paused .amb,.buffering .amb{opacity:.3}
@keyframes tvamb{50%{opacity:.45}}
.scr{fill:#05070a;stroke:#2a2f36;stroke-width:1.4}
.aur{opacity:0;transition:opacity .8s}
.on .aur,.idle .aur,.buffering .aur,.noart .aur{opacity:1}
.off .aur,.standby .aur,.unavailable .aur{opacity:0!important}
.aur ellipse{transform-box:fill-box;transform-origin:50% 50%}
.aur .a1{fill:var(--acc);opacity:.55;animation:tvau1 9s ease-in-out infinite}
.aur .a2{fill:#3d7bff;opacity:.5;animation:tvau2 11s ease-in-out infinite}
.aur .a3{fill:#b14dff;opacity:.4;animation:tvau3 13s ease-in-out infinite}
@keyframes tvau1{50%{transform:translate(60px,18px) scale(1.3)}}
@keyframes tvau2{50%{transform:translate(-50px,-14px) scale(1.4)}}
@keyframes tvau3{50%{transform:translate(30px,-20px) scale(.8)}}
.art{opacity:0;transition:opacity .9s;transform-box:fill-box;transform-origin:50% 50%}
.hasart.playing .art,.hasart.paused .art,.hasart.buffering .art,.hasart.on .art,.hasart.idle .art{opacity:1}
/* image chargée en on / idle (capture d'écran PiPup, appli sans MediaSession) : on masque l'aurore de fond */
.hasart.artok.on .aur,.hasart.artok.idle .aur{opacity:0}
.hasart.playing .art{animation:tvkb 18s ease-in-out infinite alternate}
.paused .art{filter:brightness(.5) saturate(.6)}
@keyframes tvkb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.14) translate(-6px,-3px)}}
.shade{opacity:0;transition:opacity .6s}
.playing .shade,.paused .shade,.buffering .shade,.on .shade,.idle .shade{opacity:1}
.app{fill:#fff;font:700 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);letter-spacing:.08em;opacity:0;transition:opacity .5s}
.mt{fill:#fff;font:700 9.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);opacity:0;transition:opacity .5s}
.ma{fill:#cfd6de;font:500 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);opacity:0;transition:opacity .5s}
.playing .app,.paused .app,.buffering .app,.on .app,.idle .app,.playing .mt,.paused .mt,.playing .ma,.paused .ma,.on .mt,.idle .mt{opacity:1}
.pbar{fill:rgba(255,255,255,.22)}.pfill{fill:var(--acc);transform-box:fill-box;transform-origin:0 50%;transform:scaleX(var(--prog));transition:transform 1s linear}
.prog{opacity:0}.hasdur.playing .prog,.hasdur.paused .prog{opacity:1}
.eq rect{fill:var(--acc);transform-box:fill-box;transform-origin:50% 100%;opacity:0}
.playing .eq rect{opacity:.95;animation:tveq .9s ease-in-out infinite}
.eq rect:nth-child(2){animation-delay:-.3s!important;animation-duration:.7s!important}.eq rect:nth-child(3){animation-delay:-.55s!important;animation-duration:1.1s!important}
.eq rect:nth-child(4){animation-delay:-.15s!important;animation-duration:.8s!important}
@keyframes tveq{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
.pz{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.paused .pz{opacity:.9;animation:tvpz 1.6s ease-in-out infinite}
@keyframes tvpz{50%{transform:scale(1.12);opacity:.55}}
.spin{fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:22 60;opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.buffering .spin{opacity:.9;animation:tvspin .9s linear infinite}
@keyframes tvspin{to{transform:rotate(360deg)}}
.glass{pointer-events:none}
.sby{fill:#ff2d2d;opacity:0}
.off .sby,.standby .sby{opacity:.9;animation:tvsby 3s ease-in-out infinite}
@keyframes tvsby{50%{opacity:.35}}
.osd{opacity:0;transition:opacity .35s}
.osd.show{opacity:1}
.osd .ob{fill:rgba(0,0,0,.55)}.osd .of{fill:#fff;transform-box:fill-box;transform-origin:0 50%;transition:transform .3s}
.osdt{fill:#fff;font:700 7px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif)}

/* ---- box ---- */
.photo{transition:filter .6s}
.off .photo,.unavailable .photo{filter:brightness(.72) saturate(.7)}
.shadow{opacity:.5}
.stream-sourced .sby,.stream-sourced .waves,.stream-sourced .amb{display:none!important}
.stream-sourced .waves path,.stream-sourced .sby{animation:none!important}
.stream-sourced .photo{filter:none!important}
.stream-sourced:not(.playing) .aur ellipse{animation:none}
@media (prefers-reduced-motion:reduce){.stream-sourced *{animation:none!important;transition:none!important}}
.waves path{fill:none;stroke:var(--acc);stroke-width:1.6;stroke-linecap:round;opacity:0}
.playing .waves path{animation:tvwave 1.8s ease-out infinite}
.waves path:nth-child(2){animation-delay:.3s!important}.waves path:nth-child(3){animation-delay:.6s!important}
@keyframes tvwave{0%{opacity:0;transform:translateX(4px)}25%{opacity:.9}100%{opacity:0;transform:translateX(-10px)}}
.ledoff{fill:#141618;stroke:#141618;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.ledon{fill:none;stroke:var(--acc);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;opacity:0;filter:drop-shadow(0 0 2.5px var(--acc));transition:opacity .6s}
.ledon.dot{fill:#fff;stroke:none;filter:drop-shadow(0 0 3px #fff)}
.on .ledon,.idle .ledon,.paused .ledon,.buffering .ledon{opacity:.85}
.playing .ledon{opacity:1}
.standby .ledon{opacity:.6;animation:tvbr 4s ease-in-out infinite}
@keyframes tvbr{50%{opacity:.08}}
.ledrun{fill:none;stroke:#eaffc0;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:8 92;opacity:0;filter:drop-shadow(0 0 3px #b6ff3b)}
.playing .ledrun{opacity:1;animation:tvrun 2.4s linear infinite}
@keyframes tvrun{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
.halo{opacity:0;transition:opacity .8s}
.on .halo,.idle .halo,.paused .halo,.buffering .halo{opacity:.55}
.playing .halo{opacity:.9;animation:tvhalo 3s ease-in-out infinite}
.standby .halo{opacity:.25}
@keyframes tvhalo{50%{opacity:.5}}
.noanim *{animation:none!important;transition:none!important}

/* ---- live view of a UniFi Viewport ---- */
.vw,.vx,.vq{opacity:0}.view.on .vw,.view.unavailable .vx,.view.unknown .vq{opacity:1}
.view.on .ma{opacity:1}.view .mt{font-size:13px}.view .ma{font-size:9px}.view .aur,.view .sby{opacity:0!important}
.view.unknown .photo{filter:brightness(.8)}.view .photo{pointer-events:none}
.view .dot0{fill:#fff;fill-opacity:.38}.view .dot1{fill:var(--acc)}

/* small: the name of the view grows on the screen instead of taking a tile */
.view .head{flex-wrap:nowrap}.view .title{min-width:0}.view .badge{overflow:hidden;text-overflow:ellipsis}.compact.view .tiles .tile[data-k=app],.compact.view .ma{display:none}.compact.view .mt{font-size:19px}

/* ---- compact : petits emplacements fixes ; l'illustration prend la hauteur restante (même règles que les autres cartes) ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}
.compact .title{font-size:12px;line-height:16px}
.compact .badge{font-size:10px;padding:0 6px}
.compact .alert,.compact .info,.compact .goal{flex:none;font-size:10px;margin-top:2px}
.compact .tiles{flex:none;gap:4px;margin-top:4px;grid-template-columns:repeat(auto-fit,minmax(56px,1fr))}
.compact .tile{padding:2px 5px;border-radius:8px}
.compact .tile .l ha-icon{--mdc-icon-size:12px}
.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
.compact > svg{flex:1 1 0;min-height:40px;width:calc(100% * min(1, var(--illus-scale,1)));max-width:none;height:auto;margin-top:3px}
.compact .ctrls{flex:none;gap:2px;margin-top:4px;flex-wrap:nowrap}
.compact.stream-sourced .ctrls{flex-wrap:wrap}
.compact .ctrls button{width:21px;height:21px;--mdc-icon-size:13px}
.compact .ctrls button.main{width:24px;height:24px;--mdc-icon-size:15px}
`;

  // live view of a UniFi Viewport: four quiet camera pictures, and the marks for a lost or unknown view
  const VIEW = `<g class="vw"><rect x="10" y="10" width="87.4" height="49" fill="#33485c"/><path d="M10 44 H97.4 V59 H10Z" fill="#46525c"/><path d="M22 44 V29 L38 19 L54 29 V44Z" fill="#6d7f8e"/><rect x="33" y="32" width="10" height="12" fill="#2a3844"/><path d="M62 59 L69 44 H77 L92 59Z" fill="#5b6872"/>
   <rect x="98.6" y="10" width="87.4" height="49" fill="#2f5260"/><path d="M98.6 41 Q120 33 143 41 T186 39 V59 H98.6Z" fill="#3f6b52"/><circle cx="162" cy="31" r="9" fill="#4f8263"/><rect x="160.8" y="37" width="2.4" height="9" fill="#30463a"/>
   <rect x="10" y="60.2" width="87.4" height="48.8" fill="#4a4653"/><path d="M10 98 H97.4 V109 H10Z" fill="#5d5866"/><rect x="40" y="70" width="17" height="28" fill="#7a7486"/><circle cx="53.4" cy="85" r="1.1" fill="#d8d3e2"/>
   <rect x="98.6" y="60.2" width="87.4" height="48.8" fill="#3a4a63"/><path d="M98.6 109 L128 82 H158 L186 109Z" fill="#4d5e78"/><path d="M128 60.2 V82 M158 60.2 V82" stroke="#50627e" stroke-width="1.2"/><path d="M10 74 H186 V109 H10Z" fill="#05080c" fill-opacity=".5"/></g>
  <g class="vx" fill="none" stroke="#9aa3ab" stroke-width="3" stroke-linecap="round"><rect x="66" y="32" width="64" height="40" rx="6" stroke-dasharray="6 6"/><path d="M88 43 l20 18 M108 43 l-20 18"/></g>
  <g class="vq"><rect x="66" y="32" width="64" height="40" rx="6" fill="none" stroke="#ffd34d" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><text x="98" y="63" text-anchor="middle" fill="#ffd34d" font-size="30" font-weight="700" font-family="Roboto,Arial,sans-serif" text-rendering="geometricPrecision">?</text></g>
  <g id="tvdots"></g>`;
  // SSH access of the Viewport, under the screen: a small terminal, lit, dark, crossed out or asked for
  const SSH = (v) => {
    const on = v === 'on', off = v === 'off', bad = v === 'unavailable', col = on ? '#4cd07d' : off ? '#8b949c' : bad ? '#9aa3ab' : '#ffd34d';
    return `<g data-s="${on ? 'on' : off ? 'off' : bad ? 'unavailable' : 'unknown'}"><rect x="12" y="128" width="52" height="36" rx="5" fill="${on ? '#123524' : '#1c2126'}" stroke="${col}" stroke-width="2.4"${on || off ? '' : ' stroke-dasharray="4 4"'}/>${on || off ? `<path d="M20 137 l6 5 l-6 5" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${on ? `<path d="M31 147 h9" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>` : `<path d="M16 160 L60 132" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`}` : bad ? `<path d="M20 137 l9 9 m0 -9 l-9 9" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>` : `<text x="24" y="149" text-anchor="middle" font-size="16" font-weight="700" fill="${col}" font-family="Roboto,Arial,sans-serif" text-rendering="geometricPrecision">?</text>`}<text x="47" y="159" text-anchor="middle" font-size="9.5" font-weight="700" fill="${col}" font-family="Roboto,Arial,sans-serif" text-rendering="geometricPrecision">SSH</text></g>`;
  };

  // icônes de lecture dessinées (pause, logo par défaut)
  const SVG = (label, m, cfg) => {
    const top=m.stream&&cfg?.view==='top'&&m.topArt;
    const [bx, by, bw, bh] = top?m.topBox:m.box, [wx, wy] = m.wave;
    return `
<svg viewBox="0 0 300 180" role="img" aria-label="${esc(label)}">
 <defs>
  <filter id="tv-blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="tv-blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
  <clipPath id="tv-scr"><rect x="10" y="10" width="176" height="99" rx="6"/></clipPath>
  <linearGradient id="tv-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient>
  <linearGradient id="tv-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".38" stop-color="#fff" stop-opacity=".03"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="tv-halo"><stop offset="0" style="stop-color:var(--acc)" stop-opacity=".9"/><stop offset="1" style="stop-color:var(--acc)" stop-opacity="0"/></radialGradient>
  <radialGradient id="tv-shadow"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 </defs>
 <!-- ambilight -->
 <g class="amb" filter="url(#tv-blur)"><rect x="4" y="4" width="188" height="111" rx="10"/></g>
 <rect class="scr" x="10" y="10" width="176" height="99" rx="6"/>
 <g clip-path="url(#tv-scr)">
  <g class="aur" filter="url(#tv-blur2)"><ellipse class="a1" cx="50" cy="40" rx="50" ry="26"/><ellipse class="a2" cx="140" cy="80" rx="55" ry="28"/><ellipse class="a3" cx="100" cy="30" rx="40" ry="22"/></g>
  <image class="art" id="tvart" x="10" y="10" width="176" height="99" preserveAspectRatio="xMidYMid slice"/>
  <rect class="shade" x="10" y="10" width="176" height="99" fill="url(#tv-shade)"/>${m.view ? `
  ${VIEW}` : ''}
  <text class="app" id="tvapp" x="18" y="22"></text>
  <text class="mt" id="tvmt" x="18" y="88"></text>
  <text class="ma" id="tvma" x="18" y="98"></text>
  <g class="eq"><rect x="164" y="80" width="3" height="12" rx="1"/><rect x="169" y="80" width="3" height="12" rx="1"/><rect x="174" y="80" width="3" height="12" rx="1"/><rect x="179" y="80" width="3" height="12" rx="1"/></g>
  <g class="prog"><rect class="pbar" x="18" y="103" width="160" height="2" rx="1"/><rect class="pfill" x="18" y="103" width="160" height="2" rx="1"/></g>
  <g class="pz"><circle cx="98" cy="56" r="14" fill="rgba(0,0,0,.45)"/><rect x="92.5" y="49" width="4" height="14" rx="1.2" fill="#fff"/><rect x="99.5" y="49" width="4" height="14" rx="1.2" fill="#fff"/></g>
  <circle class="spin" cx="98" cy="56" r="10"/>
  <g class="osd" id="tvosd"><rect class="ob" x="58" y="44" width="80" height="22" rx="6"/><text class="osdt" id="tvosdt" x="66" y="53">VOL</text>
   <rect x="66" y="57" width="64" height="3" rx="1.5" fill="rgba(255,255,255,.25)"/><rect class="of" id="tvosdf" x="66" y="57" width="64" height="3" rx="1.5"/></g>
  <rect class="glass" x="10" y="10" width="176" height="99" fill="url(#tv-glass)"/>
 </g>
 <circle class="sby" cx="98" cy="113.5" r="1.3"/>
 <path d="M84 109.5 h28 l3 5 h-34 z" fill="#23272d"/>
 <!-- box -->
 <ellipse class="shadow" cx="${bx + bw / 2}" cy="${by + bh - 1}" rx="${bw * 0.48}" ry="5" fill="url(#tv-shadow)"/>
 <g class="waves"><path d="M${wx} ${wy - 6} q-5 6 0 12"/><path d="M${wx - 5} ${wy - 10} q-8 10 0 20"/><path d="M${wx - 10} ${wy - 14} q-11 14 0 28"/></g>
 ${top || m.art || `<image class="photo" href="${m.img}" x="${bx}" y="${by}" width="${bw}" height="${bh}"/>`}
 ${m.led}${m.view ? '<g id="tvssh"></g>' : ''}
</svg>`;
  };

  class ApplianceTvBoxCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power', entity: 'media_player', entity_remote: 'remote+one',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const mp = ids.filter((i) => i.startsWith('media_player.'));
      const pick = mp.find((i) => /shield|freebox|devialet|player|xiaomi|mibox|tv_box|android|apple_?tv/i.test(i)) || mp[0] || '';
      const model = /apple_?tv/i.test(pick) ? 'apple_tv_4k' : /revolution/i.test(pick) ? 'freebox_revolution' : /devialet|delta/i.test(pick) ? 'freebox_devialet' : /freebox|player_pop|free/i.test(pick) ? 'freebox_pop' : /xiaomi|mibox|mi_box/i.test(pick) ? 'xiaomi_tv_box_s' : 'shield_tv_pro';
      const base = pick.split('.')[1] || '';
      const remote = ids.find((i) => i === `remote.${base}`) || '';
      return { entity: pick, model, ...(remote ? { entity_remote: remote } : {}) };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, show_artwork: true, show_app: true, show_volume: true, show_power: true, volume_step: 0.05, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    connectedCallback() { if (!this._tick) this._tick = setInterval(() => this._progress(), 1000); }
    disconnectedCallback() { clearInterval(this._tick); this._tick = null; clearTimeout(this._osdT); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) {
      const h=this._hass,s=id&&h?.states[id],number=this._model?.rokuNumber;
      if(number&&id===this._c.entity){
        const reg=h?.entities?.[id],hw=h?.devices?.[reg?.device_id]?.hw_version;
        if(!/^media_player\.[a-z0-9_]+$/.test(id)||s?.entity_id!==id||(reg?.platform&&reg.platform!=='roku')||
          (hw&&String(hw).slice(0,4)!==number))return undefined;
      }
      return s;
    }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const m = MODELS[modelKey(this._c.model)];
      this._model = m;
      this._ambUrl = ''; // nouvelle ha-card : la couleur d'ambiance (--amb) de l'affiche doit être recalculée
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="tvtitle"></div><div class="badge" id="tvbadge"></div></div>
        ${SVG(this._c.name || m.label, m, this._c)}
        <div class="ctrls" id="tvctrls"></div>
        <div class="tiles">
          <div class="tile hide" data-k="app"><div class="l"><ha-icon icon="mdi:apps"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="volume"><div class="l"><ha-icon icon="mdi:volume-high"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="power"><div class="l"><ha-icon icon="mdi:flash"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      this._card.style.setProperty('--acc', m.accent);
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(el.dataset.k === 'power' ? this._c.entity_power : this._c.entity)));
      root.getElementById('tvctrls').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); this._cmd(b.dataset.k); } });
      const art = root.getElementById('tvart');
      art.addEventListener('load', () => this._card.classList.add('artok'));
      this._root = root; this._built = true; this._lastVol = undefined; this._lastPic = undefined;
    }

    _state() {
      const s = this._st(this._c.entity);
      if (this._model?.stream||this._model?.roku) return streamState(s,this._hass,this._c);
      if (!s) return 'unavailable';
      const raw = String(s.state).toLowerCase();
      if (this._model && this._model.view) return ['unavailable', 'unknown'].includes(raw) ? raw : 'on'; // the state is the name of the live view
      if (raw === 'unknown') return 'unavailable';
      return ['off', 'standby', 'idle', 'on', 'playing', 'paused', 'buffering', 'unavailable'].includes(raw) ? raw : 'on';
    }

    // couleur moyenne de la pochette (ambilight) ; reste sur l'accent si l'image n'est pas lisible
    _ambient(url) {
      if (!url) { this._card.style.setProperty('--amb', this._model.accent); return; }
      if (this._ambUrl === url) return;
      this._ambUrl = url;
      try {
        const img = new Image(); img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const cv = document.createElement('canvas'); cv.width = cv.height = 8;
            const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, 8, 8);
            const d = cx.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0, n = 0;
            for (let i = 0; i < d.length; i += 4) { const w = Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) + 20; r += d[i] * w; g += d[i + 1] * w; b += d[i + 2] * w; n += w; }
            if (n && this._ambUrl === url) this._card.style.setProperty('--amb', `rgb(${Math.round(r / n)},${Math.round(g / n)},${Math.round(b / n)})`);
          } catch (e) { this._card.style.setProperty('--amb', this._model.accent); }
        };
        img.onerror = () => this._card.style.setProperty('--amb', this._model.accent);
        img.src = url;
      } catch (e) { this._card.style.setProperty('--amb', this._model.accent); }
    }

    // position de lecture estimée : media_position + temps écoulé depuis media_position_updated_at
    _progress() {
      if (!this._built || !this._hass) return;
      const s = this._st(this._c.entity); if (!s) { if(this._model.stream||this._model.roku) this._card.classList.remove('hasdur'); return; }
      const a = s.attributes || {}, dur = Number(a.media_duration), pos = Number(a.media_position);
      if ((this._model.stream||this._model.roku) && (!['playing','paused'].includes(streamState(s,this._hass,this._c)) || typeof a.media_duration !== 'number' || !Number.isFinite(a.media_duration) || typeof a.media_position !== 'number' || !Number.isFinite(a.media_position) || a.media_position < 0 || (a.media_position_updated_at && !Number.isFinite(Date.parse(a.media_position_updated_at))))) { this._card.classList.remove('hasdur'); return; }
      if (!(dur > 0) || !isFinite(pos)) { this._card.classList.remove('hasdur'); return; }
      let p = pos;
      if (String(s.state) === 'playing' && a.media_position_updated_at) p += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
      this._card.classList.add('hasdur');
      this._card.style.setProperty('--prog', Math.max(0, Math.min(1, p / dur)).toFixed(4));
    }

    _osd(vol, muted) {
      const r = this._root, el = r.getElementById('tvosd');
      r.getElementById('tvosdt').textContent = muted ? this._t('muted').toUpperCase() : `VOL ${Math.round(vol * 100)}`;
      r.getElementById('tvosdf').style.transform = `scaleX(${muted ? 0 : vol})`;
      el.classList.add('show'); clearTimeout(this._osdT);
      this._osdT = setTimeout(() => el.classList.remove('show'), 1800);
    }

    _cmd(k) {
      const hass = this._hass, c = this._c, id = c.entity, s = this._st(id); if (!s) return;
      const a = s.attributes || {}, sf = Number(a.supported_features), step = Number(c.volume_step) || 0.05;
      if (this._model.roku) {const job=rokuAction(k,s,this._st(c.entity_remote),c,hass); if(job) hass.callService(...job); return;}
      if (this._model.stream) {const job=streamAction(k,s,this._st(c.entity_remote),c,hass,this._model); if(job) hass.callService(...job); return;}
      if (this._model.view) return hass.callService(id.split('.')[0], k === 'prev' ? 'select_previous' : 'select_next', { entity_id: id, cycle: true });
      const call = (svc, data = {}) => hass.callService('media_player', svc, { entity_id: id, ...data });
      const off = ['off', 'standby', 'unavailable'].includes(String(s.state).toLowerCase());
      if (k === 'power') {
        // Android TV Remote : l'allumage passe mieux par l'entité remote
        if (c.entity_remote && this._st(c.entity_remote)) hass.callService('remote', off ? 'turn_on' : 'turn_off', { entity_id: c.entity_remote });
        else call(off ? 'turn_on' : 'turn_off');
      } else if (k === 'play_pause') call('media_play_pause');
      else if (k === 'prev') call('media_previous_track');
      else if (k === 'next') call('media_next_track');
      else if (k === 'source') {
        // source suivante dans source_list (HDMI 1 → HDMI 2 → …) ; select_source doit être géré par l'intégration
        const list = Array.isArray(a.source_list) ? a.source_list : [];
        if (list.length) call('select_source', { source: list[(list.indexOf(a.source) + 1) % list.length] });
      }
      else if (k === 'mute') call('volume_mute', { is_volume_muted: !a.is_volume_muted });
      else if (k === 'home' && c.entity_remote) hass.callService('remote', 'send_command', { entity_id: c.entity_remote, command: 'HOME' });
      else if (k === 'vol_up' || k === 'vol_down') {
        const v = Number(a.volume_level), up = k === 'vol_up';
        if (a.volume_level != null && isFinite(v) && (!isFinite(sf) || (sf & 4))) call('volume_set', { volume_level: Math.round(Math.max(0, Math.min(1, v + (up ? step : -step))) * 100) / 100 });
        else call(up ? 'volume_up' : 'volume_down');
      }
    }

    _render() {
      if (!this._built || this._model !== MODELS[modelKey(this._c.model)]) this._build();
      const c = this._c, r = this._root, card = this._card, s = this._st(c.entity), a = (s && s.attributes) || {};
      const st = this._state(), m = this._model, native=!!(m.stream||m.roku);
      const live = !['off', 'standby', 'unavailable', 'unknown'].includes(st);
      const genuine=!native||(streamActualPlayback(s,this._hass,c)&&(!m.rokuNumber||['playing','paused'].includes(st))), image=a.entity_picture_local||a.entity_picture||'';
      const pic = c.show_artwork !== false && live && genuine && (!native||typeof image==='string'&&/^(https?:\/\/|\/)/.test(image)) ? image : '';
      const art = r.getElementById('tvart');
      if (pic !== this._lastPic) { this._lastPic = pic; card.classList.remove('artok'); if (pic) art.setAttribute('href', pic); else art.removeAttribute('href'); if(!native)this._ambient(pic); }
      card.className = `${st}${pic ? ' hasart' : ' noart'}${card.classList.contains('artok') ? ' artok' : ''}${card.classList.contains('hasdur') ? ' hasdur' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}${m.view ? ' view' : ''}${native ? ' stream-sourced' : ''}${m.roku ? ' roku' : ''}`;
      if (!pic) card.style.setProperty('--amb', m.accent);

      // Viewport: name of the live view and its place in the list of the select
      const views = m.view && Array.isArray(a.options) ? a.options : [], at = m.view && live ? views.indexOf(s.state) : -1;
      const app = m.view || (native && !live) ? '' : native ? [a.app_name,a.source].find(x=>typeof x==='string'&&x.trim())||'' : a.app_name || a.source || '';
      const title = m.view ? (live ? s.state : '') : (native && !live ? '' : (native?genuine&&typeof a.media_title==='string'?a.media_title:'':a.media_title) || (live ? app || (m.rokuNumber?'':m.label) : ''));
      const sub = m.view ? (at < 0 ? '' : `${at + 1} / ${views.length}`) : native && (!live||!genuine) ? '' : [a.media_series_title,a.media_artist,a.media_album_name].filter(v=>native?typeof v==='string'&&v.trim():!!v).join(' · ');
      if (m.view) {
        const n = views.length, w = Math.min(12, 120 / (n || 1));
        r.getElementById('tvdots').innerHTML = at < 0 || n < 2 ? '' : views.map((_, i) => `<circle class="dot${i === at ? 1 : 0}" cx="${(176 - (n - 1 - i) * w).toFixed(1)}" cy="20" r="${(i === at ? w * .34 : w * .24).toFixed(1)}"/>`).join('');
        r.getElementById('tvssh').innerHTML = c.entity_ssh ? SSH(String((this._st(c.entity_ssh) || {}).state || 'unavailable')) : '';
      }
      const cut = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t);
      r.getElementById('tvapp').textContent = c.show_app === false ? '' : cut(String(app).toUpperCase(), 30);
      r.getElementById('tvmt').textContent = cut(String(title), m.view ? 24 : 30);
      r.getElementById('tvma').textContent = cut(String(sub), 42);
      this._progress();

      // affichage du volume à l'écran quand il change (pas au premier rendu)
      const vol = native ? streamVolume(a) : Number(a.volume_level), muted = native ? a.is_volume_muted === true : !!a.is_volume_muted, key = `${vol}|${muted}`;
      if (this._lastVol !== undefined && this._lastVol !== key && live && isFinite(vol)) this._osd(vol, muted);
      this._lastVol = key;

      r.getElementById('tvtitle').textContent = c.name || m.label;
      const badge = r.getElementById('tvbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      // télécommande (selon les fonctions annoncées : PAUSE 1, VOLUME_SET 4, MUTE 8, PREVIOUS 16, NEXT 32, TURN_ON 128, TURN_OFF 256, VOLUME_STEP 1024, PLAY 16384)
      const ctr = r.getElementById('tvctrls');
      ctr.classList.toggle('hide', c.show_controls === false || !s);
      const sf = Number(a.supported_features), has = (bit) => !isFinite(sf) || (sf & bit) !== 0;
      const play = st === 'playing', volOk = has(4) || has(1024);
      const btns = [
        ['power', 'mdi:power', 'power', live, has(128) || has(256) || !!c.entity_remote],
        ['home', 'mdi:home', 'home', null, !!c.entity_remote],
        ['prev', 'mdi:skip-previous', 'previous', null, has(16)],
        ['play_pause', play ? 'mdi:pause' : 'mdi:play', play ? 'pause' : 'play', null, has(1) || has(16384), 'main'],
        ['next', 'mdi:skip-next', 'next', null, has(32)],
        ['source', 'mdi:import', 'source', null, Array.isArray(a.source_list) && a.source_list.length > 1 && has(2048)],
        ['vol_down', 'mdi:volume-minus', 'vol_down', null, volOk],
        ['mute', muted ? 'mdi:volume-off' : 'mdi:volume-high', 'mute', muted, has(8)],
        ['vol_up', 'mdi:volume-plus', 'vol_up', null, volOk],
      ].map((b) => (m.view ? [...b.slice(0, 4), /^(prev|next)$/.test(b[0]) && /^(input_)?select\./.test(c.entity)] : native ? [...b.slice(0,4), !!(m.roku?rokuAction(b[0],s,this._st(c.entity_remote),c,this._hass):streamAction(b[0],s,this._st(c.entity_remote),c,this._hass,m)),b[5]] : b)).filter((b) => b[4] && c[`show_btn_${b[0]}`] !== false); // case décochée dans l'éditeur : bouton masqué
      const sig = btns.map((b) => b.join('|')).join(';') + st;
      if (ctr._sig !== sig) {
        ctr._sig = sig;
        ctr.innerHTML = btns.map(([k, icon, lbl, on, , cls]) => {
          const dis = st === 'unavailable' || (m.view && views.length < 2) || (!live && k !== 'power');
          return `<button class="${cls || ''}${on ? ' on' : ''}" data-k="${k}" title="${esc(this._t(lbl))}" aria-label="${esc(this._t(lbl))}"${dis ? ' disabled' : ''}><ha-icon icon="${icon}"></ha-icon></button>`;
        }).join('');
      }

      const pw = this._num(c.entity_power), pu = (this._st(c.entity_power)?.attributes || {}).unit_of_measurement || 'W';
      const V = {
        app: m.view ? [!!s && c.show_app !== false, live ? cut(s.state, 22) : '--', ''] : [!!s && !!app && c.show_app !== false, cut(String(app), 22), ''],
        volume: [!!s && a.volume_level != null && (!native || live && Number.isFinite(vol)) && c.show_volume !== false, muted ? '🔇' : this._fmt(vol * 100, 0), muted ? '' : '%'],
        power: [!!c.entity_power && c.show_power !== false, this._fmt(pw, pw < 10 ? 1 : 0), pu],
      };
      Object.entries(V).forEach(([k, [show, val, unit]]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`);
        el.classList.toggle('hide', !show);
        el.querySelector('.lbl').textContent = this._l(m.view && k === 'app' ? 'view' : k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceTvBoxCard);

  /* ---- éditeur visuel ---- */
  class ApplianceTvBoxCardEditor extends HTMLElement {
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
      const model=MODELS[modelKey(this._c.model)]||{},view=model.view;
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } },
        ...(model.stream&&model.topArt?[{name:'view',selector:{select:{mode:'dropdown',options:[{value:'front',label:'Front'},{value:'top',label:'Top'}]}}}]:[]),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', view ? ['select', 'sensor'] : 'media_player'), ...(view ? [ent('entity_ssh', ['switch', 'binary_sensor'])] : [ent('entity_remote', 'remote')]), ent('entity_power', 'sensor'),
        { name: 'volume_step', default: 0.05, selector: { number: { min: 0.01, max: 0.2, step: 0.01, mode: 'box' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_controls'), bool('show_artwork'), bool('show_app'), bool('show_volume'), bool('show_power'), bool('animations')] },
        // boutons de la télécommande, un par un
        { type: 'grid', name: '', schema: BTN_KEYS.map((k) => bool(`show_btn_${k}`)) },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name === 'model' ? 'tv_model' : s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceTvBoxCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Box TV en photo (Freebox Player Pop, Xiaomi TV Box S, NVIDIA Shield TV Pro) : écran flottant avec pochette et ambilight, égaliseur, LED de la box, télécommande (media_player).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
