/* ================================================================== */
/* appliance-robot-vacuum-card.js                                   */
/* ================================================================== */
(() => {
"use strict";
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
const define = (tag, cls) => { if (!(window.__acHasReal||customElements.get.bind(customElements))(tag)) (window.__acDefine||customElements.define.bind(customElements))(tag, cls); };
window.customCards = window.customCards || [];
/* appliance-robot-vacuum-card — robot aspirateur + station de vidage, animé, avec commandes
 * type: custom:appliance-robot-vacuum-card
 */
const I18N_VAC = {"en":{"view":"View","front_view":"Front view","angle_view":"Three-quarter view","unknown":"Unknown","unavailable":"Unavailable","name":"Robot vacuum","battery":"Battery","area":"Area","time":"Time","fan":"Suction","status":"Status","filter":"Filter","brush":"Brush","start":"Start","pause":"Pause","dock":"Dock","cleaning":"Cleaning","docked":"Docked","charging":"Charging","returning":"Returning","paused":"Paused","idle":"Idle","error":"Error","emptying":"Emptying","mop":"Mop attached","washing_mop":"Washing mop","drying_mop":"Drying mop"},"cs":{"view":"Pohled","front_view":"Přední pohled","angle_view":"Tříčtvrteční pohled","unknown":"Neznámé","unavailable":"Nedostupné","name":"Robotický vysavač","battery":"Baterie","area":"Plocha","time":"Čas","fan":"Sání","status":"Stav","filter":"Filtr","brush":"Kartáč","start":"Spustit","pause":"Pauza","dock":"Do stanice","cleaning":"Uklízí","docked":"Ve stanici","charging":"Nabíjí se","returning":"Vrací se","paused":"Pozastaveno","idle":"Nečinný","error":"Chyba","emptying":"Vyprazdňuje","mop":"Mop připojen","washing_mop":"Mytí mopu","drying_mop":"Sušení mopu"},"da":{"view":"Visning","front_view":"Set forfra","angle_view":"Skrå visning","unknown":"Ukendt","unavailable":"Utilgængelig","name":"Robotstøvsuger","battery":"Batteri","area":"Areal","time":"Tid","fan":"Sugeevne","status":"Status","filter":"Filter","brush":"Børste","start":"Start","pause":"Pause","dock":"Dock","cleaning":"Gør rent","docked":"I dock","charging":"Oplader","returning":"Vender hjem","paused":"På pause","idle":"Inaktiv","error":"Fejl","emptying":"Tømmer","mop":"Moppe monteret","washing_mop":"Vasker moppe","drying_mop":"Tørrer moppe"},"de":{"view":"Ansicht","front_view":"Frontansicht","angle_view":"Dreiviertelansicht","unknown":"Unbekannt","unavailable":"Nicht verfügbar","name":"Saugroboter","battery":"Akku","area":"Fläche","time":"Dauer","fan":"Saugleistung","status":"Status","filter":"Filter","brush":"Bürste","start":"Start","pause":"Pause","dock":"Station","cleaning":"Reinigt","docked":"In der Station","charging":"Lädt","returning":"Kehrt zurück","paused":"Pausiert","idle":"Inaktiv","error":"Fehler","emptying":"Entleert","mop":"Wischmopp angebracht","washing_mop":"Mopp wird gewaschen","drying_mop":"Mopp wird getrocknet"},"es":{"view":"Vista","front_view":"Vista frontal","angle_view":"Vista en tres cuartos","unknown":"Desconocido","unavailable":"No disponible","name":"Robot aspirador","battery":"Batería","area":"Superficie","time":"Tiempo","fan":"Succión","status":"Estado","filter":"Filtro","brush":"Cepillo","start":"Iniciar","pause":"Pausa","dock":"Base","cleaning":"Limpiando","docked":"En la base","charging":"Cargando","returning":"Volviendo","paused":"En pausa","idle":"Inactivo","error":"Error","emptying":"Vaciando","mop":"Mopa instalada","washing_mop":"Lavando la mopa","drying_mop":"Secando la mopa"},"fr":{"view":"Vue","front_view":"Vue de face","angle_view":"Vue de trois quarts","unknown":"Inconnu","unavailable":"Indisponible","name":"Robot aspirateur","battery":"Batterie","area":"Surface","time":"Durée","fan":"Aspiration","status":"Statut","filter":"Filtre","brush":"Brosse","start":"Démarrer","pause":"Pause","dock":"Base","cleaning":"Nettoyage","docked":"À la base","charging":"En charge","returning":"Retour base","paused":"En pause","idle":"Inactif","error":"Erreur","emptying":"Vidage","mop":"Serpillière fixée","washing_mop":"Lavage de la serpillière","drying_mop":"Séchage de la serpillière"},"hu":{"view":"Nézet","front_view":"Elölnézet","angle_view":"Háromnegyedes nézet","unknown":"Ismeretlen","unavailable":"Nem elérhető","name":"Robotporszívó","battery":"Akkumulátor","area":"Terület","time":"Idő","fan":"Szívóerő","status":"Állapot","filter":"Szűrő","brush":"Kefe","start":"Indítás","pause":"Szünet","dock":"Dokkolás","cleaning":"Tisztítás","docked":"Dokkolva","charging":"Töltés","returning":"Visszatérés","paused":"Szüneteltetve","idle":"Tétlen","error":"Hiba","emptying":"Ürítés","mop":"Felmosó csatlakoztatva","washing_mop":"Felmosó mosása","drying_mop":"Felmosó szárítása"},"it":{"view":"Vista","front_view":"Vista frontale","angle_view":"Vista di tre quarti","unknown":"Sconosciuto","unavailable":"Non disponibile","name":"Robot aspirapolvere","battery":"Batteria","area":"Superficie","time":"Durata","fan":"Aspirazione","status":"Stato","filter":"Filtro","brush":"Spazzola","start":"Avvia","pause":"Pausa","dock":"Base","cleaning":"Pulizia","docked":"Alla base","charging":"In carica","returning":"Ritorno alla base","paused":"In pausa","idle":"Inattivo","error":"Errore","emptying":"Svuotamento","mop":"Panno installato","washing_mop":"Lavaggio panno","drying_mop":"Asciugatura panno"},"nb":{"view":"Visning","front_view":"Visning forfra","angle_view":"Skråvisning","unknown":"Ukjent","unavailable":"Utilgjengelig","name":"Robotstøvsuger","battery":"Batteri","area":"Areal","time":"Tid","fan":"Sugeeffekt","status":"Status","filter":"Filter","brush":"Børste","start":"Start","pause":"Pause","dock":"Til lader","cleaning":"Rengjør","docked":"I laderen","charging":"Lader","returning":"På vei hjem","paused":"Pause","idle":"Inaktiv","error":"Feil","emptying":"Tømmer","mop":"Mopp montert","washing_mop":"Vasker mopp","drying_mop":"Tørker mopp"},"nl":{"view":"Weergave","front_view":"Vooraanzicht","angle_view":"Driekwartaanzicht","unknown":"Onbekend","unavailable":"Niet beschikbaar","name":"Robotstofzuiger","battery":"Batterij","area":"Oppervlakte","time":"Tijd","fan":"Zuigkracht","status":"Status","filter":"Filter","brush":"Borstel","start":"Start","pause":"Pauze","dock":"Naar basis","cleaning":"Aan het poetsen","docked":"In basis","charging":"Laden","returning":"Keert terug","paused":"Gepauzeerd","idle":"Inactief","error":"Fout","emptying":"Aan het legen","mop":"Dweil bevestigd","washing_mop":"Dweil wassen","drying_mop":"Dweil drogen"},"pl":{"view":"Widok","front_view":"Widok z przodu","angle_view":"Widok pod kątem","unknown":"Nieznany","unavailable":"Niedostępny","name":"Robot sprzątający","battery":"Bateria","area":"Powierzchnia","time":"Czas","fan":"Moc ssania","status":"Status","filter":"Filtr","brush":"Szczotka","start":"Start","pause":"Pauza","dock":"Stacja","cleaning":"Czyszczenie","docked":"W stacji","charging":"Ładowanie","returning":"Powrót","paused":"Wstrzymano","idle":"Bezczynny","error":"Błąd","emptying":"Opróżnianie","mop":"Mop zamontowany","washing_mop":"Mycie mopa","drying_mop":"Suszenie mopa"},"pt-BR":{"view":"Vista","front_view":"Vista frontal","angle_view":"Vista em três quartos","unknown":"Desconhecido","unavailable":"Indisponível","name":"Robô aspirador","battery":"Bateria","area":"Área","time":"Duração","fan":"Sucção","status":"Estado","filter":"Filtro","brush":"Escova","start":"Iniciar","pause":"Pausa","dock":"Base","cleaning":"Limpando","docked":"Na base","charging":"Carregando","returning":"Retornando","paused":"Em pausa","idle":"Inativo","error":"Erro","emptying":"Esvaziando","mop":"Pano instalado","washing_mop":"Lavando o pano","drying_mop":"Secando o pano"},"pt-PT":{"view":"Vista","front_view":"Vista frontal","angle_view":"Vista a três quartos","unknown":"Desconhecido","unavailable":"Indisponível","name":"Robô aspirador","battery":"Bateria","area":"Área","time":"Duração","fan":"Sucção","status":"Estado","filter":"Filtro","brush":"Escova","start":"Iniciar","pause":"Pausa","dock":"Base","cleaning":"A limpar","docked":"Na base","charging":"A carregar","returning":"A regressar","paused":"Em pausa","idle":"Inativo","error":"Erro","emptying":"A esvaziar","mop":"Mopa instalada","washing_mop":"A lavar a mopa","drying_mop":"A secar a mopa"},"ro":{"view":"Vedere","front_view":"Vedere din față","angle_view":"Vedere din trei sferturi","unknown":"Necunoscut","unavailable":"Indisponibil","name":"Robot aspirator","battery":"Baterie","area":"Suprafață","time":"Timp","fan":"Aspirare","status":"Stare","filter":"Filtru","brush":"Perie","start":"Start","pause":"Pauză","dock":"Bază","cleaning":"Curățare","docked":"La bază","charging":"Se încarcă","returning":"Revine la bază","paused":"În pauză","idle":"Inactiv","error":"Eroare","emptying":"Golire","mop":"Mop montat","washing_mop":"Spălare mop","drying_mop":"Uscare mop"},"ru":{"view":"Вид","front_view":"Вид спереди","angle_view":"Вид в три четверти","unknown":"Неизвестно","unavailable":"Недоступно","name":"Робот-пылесос","battery":"Батарея","area":"Площадь","time":"Время","fan":"Всасывание","status":"Статус","filter":"Фильтр","brush":"Щётка","start":"Старт","pause":"Пауза","dock":"На базу","cleaning":"Уборка","docked":"На базе","charging":"Зарядка","returning":"Возврат","paused":"Пауза","idle":"Простой","error":"Ошибка","emptying":"Очистка","mop":"Швабра установлена","washing_mop":"Промывка швабры","drying_mop":"Сушка швабры"},"sr":{"view":"Приказ","front_view":"Поглед спреда","angle_view":"Поглед из три четвртине","unknown":"Непознато","unavailable":"Недоступно","name":"Робот усисивач","battery":"Батерија","area":"Површина","time":"Време","fan":"Усисавање","status":"Статус","filter":"Филтер","brush":"Четка","start":"Покрени","pause":"Пауза","dock":"На станицу","cleaning":"Чишћење","docked":"На станици","charging":"Пуњење","returning":"Враћа се","paused":"Паузирано","idle":"Мировање","error":"Грешка","emptying":"Пражњење","mop":"Крпа постављена","washing_mop":"Прање крпе","drying_mop":"Сушење крпе"},"sr-Latn":{"view":"Prikaz","front_view":"Pogled spreda","angle_view":"Pogled iz tri četvrtine","unknown":"Nepoznato","unavailable":"Nedostupno","name":"Robot usisivač","battery":"Baterija","area":"Površina","time":"Vreme","fan":"Usisavanje","status":"Status","filter":"Filter","brush":"Četka","start":"Pokreni","pause":"Pauza","dock":"Na stanicu","cleaning":"Čišćenje","docked":"Na stanici","charging":"Punjenje","returning":"Vraća se","paused":"Pauzirano","idle":"Mirovanje","error":"Greška","emptying":"Pražnjenje","mop":"Krpa postavljena","washing_mop":"Pranje krpe","drying_mop":"Sušenje krpe"},"sv":{"view":"Vy","front_view":"Framifrån","angle_view":"Trekvartsvy","unknown":"Okänd","unavailable":"Otillgänglig","name":"Robotdammsugare","battery":"Batteri","area":"Yta","time":"Tid","fan":"Sugkraft","status":"Status","filter":"Filter","brush":"Borste","start":"Start","pause":"Paus","dock":"Docka","cleaning":"Städar","docked":"Dockad","charging":"Laddar","returning":"Återvänder","paused":"Pausad","idle":"Inaktiv","error":"Fel","emptying":"Tömmer","mop":"Mopp monterad","washing_mop":"Tvättar moppen","drying_mop":"Torkar moppen"},"tr":{"view":"Görünüm","front_view":"Önden görünüm","angle_view":"Üç çeyrek görünüm","unknown":"Bilinmiyor","unavailable":"Kullanılamıyor","name":"Robot süpürge","battery":"Pil","area":"Alan","time":"Süre","fan":"Emiş","status":"Durum","filter":"Filtre","brush":"Fırça","start":"Başlat","pause":"Duraklat","dock":"İstasyona dön","cleaning":"Temizliyor","docked":"İstasyonda","charging":"Şarj oluyor","returning":"Dönüyor","paused":"Duraklatıldı","idle":"Boşta","error":"Hata","emptying":"Boşaltıyor","mop":"Paspas takılı","washing_mop":"Paspas yıkanıyor","drying_mop":"Paspas kurutuluyor"},"uk":{"view":"Вигляд","front_view":"Вигляд спереду","angle_view":"Вигляд у три чверті","unknown":"Невідомо","unavailable":"Недоступно","name":"Робот-пилосос","battery":"Батарея","area":"Площа","time":"Час","fan":"Потужність всмоктування","status":"Стан","filter":"Фільтр","brush":"Щітка","start":"Старт","pause":"Пауза","dock":"На базу","cleaning":"Прибирання","docked":"На базі","charging":"Заряджається","returning":"Повертається","paused":"На паузі","idle":"Очікування","error":"Помилка","emptying":"Спорожнення","mop":"Швабру встановлено","washing_mop":"Миття швабри","drying_mop":"Сушіння швабри"}};
// Langue de Home Assistant (no / nn → nb), utilisée quand `language` n'est pas configuré
const lang = (h, cfg) => window.applianceLang(I18N_VAC, cfg, h);
const ICONS_VAC = {
  start: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',
  dock: '<path d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3z"/>',
};

// Vues de dessus. Les variantes partagent le châssis mais pas le capot ni les commandes.
const ROBOROCK = new Map([
  ['roborock_s7_white', 'Roborock S7 White'], ['roborock_s7_black', 'Roborock S7 Black'],
  ['roborock_s8_white', 'Roborock S8 White'], ['roborock_s8_black', 'Roborock S8 Black'],
  ['roborock_qrevo_curv', 'Roborock Qrevo Curv'], ['roborock_saros_10r', 'Roborock Saros 10R'],
]);
const rrModel = c => !String(c.image || '').trim() && ROBOROCK.has(c.model) ? c.model : null;
function rrArt(model, compact) {
  const s7 = model.startsWith('roborock_s7_'), curv = model === 'roborock_qrevo_curv', saros = model === 'roborock_saros_10r';
  const dark = saros || model.endsWith('_black'), flex = curv || saros;
  const seam = dark ? '#0a0c10' : '#acb1b9', edge = dark ? '#181a20' : '#e2e4e7', ink = dark ? '#cacbd0' : '#747b85';
  const gradient = (id, colours) => `<linearGradient id="rr-${id}" x1="0" y1="0" x2="0.9" y2="1">${colours.map((c,i) => `<stop offset="${i/(colours.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const pad = x => `<g transform="translate(${x} 35)"><circle r="19" fill="${edge}" stroke="${ink}" stroke-width="2" stroke-dasharray=".65 .6"/>
    <circle r="16.8" fill="none" stroke="${seam}" stroke-width="2"/><circle r="14" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="7 1"/></g>`;
  const signs = {
    cleaning: 'M-1-5Q-1 0-6 0Q-1 0-1 5Q-1 0 4 0Q-1 0-1-5ZM4-5v2M3-4h2', returning: 'M-6 0l6-5 6 5M-4-1v6h3V2h2v3h3v-6',
    charging: 'M1-6l-5 7h4l-1 5 5-7H0z', paused: 'M-2-4v8M2-4v8', idle: 'M-4 0h.1M0 0h.1M4 0h.1',
    docked: 'M-5 1v4H5V1M-2-5v3M2-5v3M-3-2h6v1a3 3 0 0 1-6 0z',
    error: 'M0-5v6M0 4v.2', unavailable: 'M-4-4l8 8M4-4l-8 8', unknown: 'M-3-3a3 2.6 0 1 1 4 2.5L0 1M0 4v.2',
    emptying: 'M-5-3H5M-2-5h4M-4-3l1 8h6l1-8M0 0v2',
  };
  return `<svg id="svg" viewBox="${compact ? '43 0 154 142' : '0 0 240 142'}" role="img" aria-label="${ROBOROCK.get(model)}">
    <defs>
      ${gradient('shell', dark ? (saros ? ['#060709','#141519','#34363b','#111216'] : ['#53555b','#37393e','#1e1f22','#111215']) : ['#fff','#eceef1','#fafbfc','#dfe1e5'])}
      ${gradient('steel', ['#777c84','#fafcff','#9da2aa','#f8f9fc','#757b84'])}
      ${gradient('rim', dark && !s7 ? ['#575961','#0a0b0d','#4e5055','#07080a'] : ['#acb0b7','#fff','#aaaeb4','#f0f2f4'])}
      ${gradient('glass', ['#030405','#17181d','#484a51','#c0c3ca'])}
    </defs>
    <g transform="translate(120 72)">
      <g class="rr-body">
        ${flex ? pad(32)+pad(-18) : ''}
        <g transform="translate(${flex ? '40 -40' : '33 -33'})">
          <g class="rr-brush">${(flex ? [-65,14] : [-66,6,78,150,222]).map(a => `<path transform="rotate(${a})" d="M0 0H9L${flex ? 19 : 21} 1" stroke="#757983" stroke-width="1.5" fill="none"/>`).join('')}</g>
          <circle r="4.8" fill="${edge}" stroke="${seam}" stroke-width=".5"/><circle r="2" fill="url(#rr-steel)"/>
        </g>
        <circle r="56.7" cy="1" fill="#101520" opacity=".18"/>
        <circle r="56" fill="url(#rr-rim)" stroke="${seam}" stroke-width=".6"/>
        <circle r="53.9" fill="url(#rr-shell)" stroke="${seam}" stroke-width=".45"/>
        ${saros ? '<path d="M-50-9A51 51 0 0 1 50-9Q0-37-50-9Z" fill="url(#rr-glass)" stroke="#101115" stroke-width=".45"/>' : ''}
        ${!flex ? `<path d="${s7 ? 'M-54-10H54' : 'M-54 3Q-49-2-15-1Q0 11 15-1Q49-2 54 3'}" fill="none" stroke="${seam}" stroke-width=".55"/>
          <path d="M-6 54Q0 55 6 54" fill="none" stroke="${s7 && !dark ? '#e94a0a' : seam}" stroke-width="3"/>` : ''}
        <path d="M-56 3l2-1M56 3l-2-1" stroke="${dark ? '#91949b' : '#fff'}" stroke-width="2"/>
        ${saros ? '' : `<g transform="translate(0 -11)">
          ${s7 ? [18,20,22,24].map(r => `<circle r="${r}" fill="none" stroke="url(#rr-rim)" opacity="${dark ? .38 : .15}" stroke-width=".85"/>`).join('') : ''}
          <circle cy="1.2" r="${flex ? 12.8 : 16}" fill="${seam}" opacity=".75"/>
          <circle r="${flex ? 12.4 : 15.7}" fill="url(#rr-steel)" stroke="${seam}" stroke-width=".4"/>
          <circle r="${flex ? 11 : 13.6}" fill="${curv ? '#cdd1d8' : 'url(#rr-shell)'}" stroke="${seam}" stroke-width=".6"/>
          <path d="M-2.8-3H2L-3 2.6H3L.7.1" fill="none" stroke="${curv ? '#fff' : ink}" stroke-width=".7"/>
        </g>`}
        <g transform="translate(0 ${curv ? -35 : -38}) rotate(${saros ? 90 : 0})">
          <rect x="${flex ? -6 : -10}" y="-2.6" width="${flex ? 12 : 20}" height="5.2" rx="2.6" fill="${saros || s7 && dark ? '#25262c' : 'url(#rr-steel)'}" stroke="${seam}" stroke-width=".4"/>
          <g stroke="${saros || s7 && dark ? ink : '#555a65'}" fill="none" stroke-width=".48" transform="translate(${flex ? -2.5 : 0} 0)">
            <path d="M0-1.6V0M-.8-1a1.3 1.3 0 1 0 1.6 0M5-0l1.5-1.3L8 0M5.5-.4v1.6h2V-.4"/>
            ${flex ? '' : '<circle cx="-6.5" r="1.1"/><path d="M-3.3-2v4M3.3-2v4"/>'}
          </g>
        </g>
        <text y="${s7 || flex ? 42 : 32}" fill="${ink}" opacity=".82" font-size="3.6" text-anchor="middle" font-family="sans-serif" letter-spacing=".28">roborock</text>
        <path class="rr-led" d="M-8-44Q0-46 8-44" fill="none" stroke-width="1.7" stroke-linecap="round"/>
      </g>
      <circle id="rr-level" r="67" fill="none" stroke-width="1.9" stroke-linecap="round" pathLength="100" transform="rotate(-90)"/>
      <g class="rr-sign" transform="translate(-60 -51)">
        <circle r="10.3" stroke="#fff" stroke-width=".9"/>
        <g fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
          ${Object.entries(signs).map(([k,d]) => `<path class="rr-${k}" d="${d}"/>`).join('')}
        </g>
      </g>
    </g>
  </svg>`;
}
const RR_CSS = `
  .roborock { --rr:#677486; }
  .roborock.cleaning { --rr:#058064; } .roborock.docked { --rr:#536aa0; }
  .roborock.charging { --rr:#13804d; } .roborock.returning { --rr:#1672c2; }
  .roborock.paused { --rr:#ae6200; } .roborock.error { --rr:#c73238; } .roborock.emptying { --rr:#7642bc; }
  .rr-sign circle { fill:var(--rr); } .rr-led { stroke:var(--rr); }
  .rr-sign path { display:none; }
  .cleaning .rr-cleaning, .charging .rr-charging, .returning .rr-returning, .docked .rr-docked,
  .paused .rr-paused, .idle .rr-idle, .error .rr-error, .emptying .rr-emptying,
  .unknown .rr-unknown, .unavailable .rr-unavailable { display:inline; }
  .unavailable .rr-body { opacity:.42; } .unknown .rr-body { opacity:.68; }
  @media (prefers-reduced-motion:no-preference) {
    .cleaning .rr-brush { animation:spin .8s linear infinite; }
    .cleaning .rr-led, .charging #rr-level, .charging .rr-led { animation:breathe 1.6s ease-in-out infinite; }
    .returning .rr-returning, .emptying .rr-emptying { animation:rr-lift 1s ease-in-out infinite; }
    .error .rr-sign circle, .error .rr-led { animation:breathe 1s ease-in-out infinite; }
  }
  @keyframes rr-lift { 50% { transform:translateY(-2px) } }
`;

// Les capteurs de la station peuvent garder leur dernière valeur si le robot disparaît.
function rrState(state, status, charge, dust) {
  if (['unavailable', 'unknown', 'error', 'paused', 'returning', 'cleaning'].includes(state)) return state;
  if (status === 'error' || status === 'charging_error') return 'error';
  if (status === 'docking' || status === 'returning_home') return 'returning';
  if (['spot_cleaning', 'zoned_cleaning', 'segment_cleaning', 'cleaning'].includes(status)) return 'cleaning';
  if (dust === 'on' || (dust !== 'off' && /^(dust_collection|emptying|emptying_the_bin|emptying_dustbin)$/.test(status))) return 'emptying';
  if (state === 'charging' || charge === 'on' || (charge !== 'off' && status === 'charging')) return 'charging';
  return state === 'docked' || state === 'idle' ? state : 'unknown';
}


// ECOVACS DEEBOT, vue de dessus. Deux brosses, télémètre et capot propres à chaque série.
const DEEBOTS = new Map([
  ['deebot_n8', 'ECOVACS DEEBOT N8'], ['deebot_t8_aivi', 'ECOVACS DEEBOT OZMO T8 AIVI'],
  ['deebot_t9', 'ECOVACS DEEBOT T9'], ['deebot_x1_omni', 'ECOVACS DEEBOT X1 OMNI'],
]);
const dbModel = c => !String(c.image || '').trim() && DEEBOTS.has(c.model) ? c.model : null;
function dbArt(model, compact) {
  const x1 = model === 'deebot_x1_omni', t8 = model === 'deebot_t8_aivi', n8 = model === 'deebot_n8';
  const line = t8 ? '#131313' : x1 ? '#717478' : '#abb0ba', ink = t8 ? '#b2b4b5' : '#525962';
  const brush = side => `<g transform="translate(${side * 34} -33) scale(${side} 1)">
    <g class="db-brush">${[-76, -16, 44].map(a => `<path transform="rotate(${a})" d="M0 0H11L21-1V1L11 .6H0Z" fill="#64666b" stroke="#45484c" stroke-width=".55"/>`).join('')}</g></g>`;
  const gradient = (id, colours) => `<linearGradient id="db-${id}" x1="0" y1="0" x2="0.9" y2="1">${colours.map((c,i) => `<stop offset="${i/(colours.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const signs = {
    cleaning: 'M-1-5Q-1 0-6 0Q-1 0-1 5Q-1 0 4 0Q-1 0-1-5ZM4-5v2M3-4h2', returning: 'M-6 0l6-5 6 5M-4-1v6h3V2h2v3h3v-6',
    charging: 'M1-6l-5 7h4l-1 5 5-7H0z', paused: 'M-2-4v8M2-4v8', idle: 'M-4 0h.1M0 0h.1M4 0h.1',
    docked: 'M-5 1v4H5V1M-2-5v3M2-5v3M-3-2h6v1a3 3 0 0 1-6 0z',
    error: 'M0-5v6M0 4v.2', unavailable: 'M-4-4l8 8M4-4l-8 8', unknown: 'M-3-3a3 2.6 0 1 1 4 2.5L0 1M0 4v.2',
    washing_mop: 'M0-6C-1-4-4 0-4 1a4 4 0 0 0 8 0C4 0 1-4 0-6Z',
    drying_mop: 'M-5-3H2a1.5 1.5 0 1 0-1-2M-5 0H5M-5 3H1a1.5 1.5 0 1 1-1 2',
    emptying: 'M-5-3H5M-2-5h4M-4-3l1 8h6l1-8M0 0v2',
  };
  return `<svg id="svg" viewBox="${compact ? '43 0 154 142' : '0 0 240 142'}" role="img" aria-label="${DEEBOTS.get(model)}">
    <defs>
      ${gradient('shell', x1 ? ['#fff','#c3c5c6','#96979a','#636369','#b2b3b5'] : t8 ? ['#1b1b1d','#303033','#202022','#121214'] : n8 ? ['#fff','#f5f6fb','#e8ebf2','#fafbfe'] : ['#fff','#f9fafc','#ececf1','#f6f7fa'])}
      ${gradient('rim', x1 || t8 ? ['#66676a','#060709','#26282a','#07080a'] : ['#a8acb3','#fff','#c8cad1','#f3f4f7'])}
      ${gradient('metal', t8 ? ['#101012','#555659','#141416','#464749','#121214'] : ['#a9aeb4','#fff','#c5c8ce','#fff','#93979e'])}
      <pattern id="db-grain" width="6" height="1.1" patternUnits="userSpaceOnUse"><path d="M0 .3H6" stroke="#fff" opacity=".045" stroke-width=".3"/></pattern>
    </defs>
    <g transform="translate(120 72)">
      <g class="db-body">
        ${brush(1)}${brush(-1)}
        <circle r="56.5" cy="1" fill="#090f20" opacity=".19"/>
        <circle r="56" fill="url(#db-rim)" stroke="${line}" stroke-width=".6"/>
        <path d="M-56-1A56 56 0 0 1 56-1L50-4H-50Z" fill="url(#db-rim)" stroke="${line}" stroke-width=".45"/>
        <path d="M-50-1C-50-35-29-53 0-53S50-35 50-1C50 33 30 50 0 50S-50 33-50-1Z" fill="url(#db-shell)" stroke="${line}" stroke-width=".5"/>
        ${x1 ? `<path d="M-55-2L-50-4Q-46-53 0-53Q46-53 50-4L55-2A55 55 0 0 1-55-2" fill="url(#db-shell)"/>
          <path d="M-4.5-52V-40H4.5V-52" fill="#fff" opacity=".35" stroke="#737579" stroke-width=".5"/>` :
          `<path d="M-47-22H47" stroke="${line}" stroke-width=".45"/>`}
        ${n8 ? '<rect x="-10" y="-54.5" width="20" height="4.6" rx="1.3" fill="#fff" stroke="#c7cbd2" stroke-width=".45"/><text y="-51" font-size="2.8" fill="#838790" text-anchor="middle">TrueMapping</text>' : ''}
        ${t8 ? '<circle r="51" fill="url(#db-grain)"/><path d="M-10-54H10V-50H-10Z" fill="#141516"/>' : ''}
        ${!t8 && !n8 && !x1 ? '<path d="M-49-3Q-43-60 29-44L-27 43Q-49 31-49-3Z" fill="white" opacity=".42"/>' : ''}
        <path d="M-56 1l6-3M56 1l-6-3" fill="none" stroke="${t8 ? '#08090a' : '#56585d'}" stroke-width="1.1"/>
        <g transform="translate(0 ${x1 ? -26 : -22})">
          <rect x="-14" y="-12" width="28" height="28" rx="${x1 ? 14 : 11}" fill="${x1 ? '#090a0c' : line}" opacity=".85"/>
          <rect x="-14" y="-14" width="28" height="27" rx="${x1 ? 13.5 : 11}" fill="url(#db-metal)" stroke="${line}" stroke-width=".45"/>
          <circle r="12.2" fill="${t8 ? 'url(#db-metal)' : x1 ? '#c3c6c8' : '#fdfdff'}" stroke="${line}" stroke-width=".4"/>
          ${x1 ? '<circle r="9.5" fill="none" stroke="#fff" stroke-width=".5" stroke-dasharray="12 3"/>' : ''}
          <path d="M-2.2-2Q0-4 2.2-2M-2.2 2Q0 4 2.2 2M-1.3 0h2.6M0-1v2" fill="none" stroke="${x1 ? '#fff' : ink}" stroke-width=".55"/>
        </g>
        <g transform="translate(${x1 ? '0 -46' : '21 -29'})">
          <circle r="3.1" fill="none" stroke="${ink}" stroke-width=".4"/>
          <path class="db-led" d="M0-1.7V0M-1-1a1.5 1.5 0 1 0 2 0" stroke-width="1.05" fill="none"/>
        </g>
        <text y="${x1 ? 39 : 34}" font-family="sans-serif" font-size="3.1" letter-spacing=".55" text-anchor="middle" fill="${ink}">DEEBOT</text>
      </g>
      <g class="db-mop" transform="translate(-60 51)">
        <circle r="9.5" fill="#0877ad" stroke="white" stroke-width=".9"/>
        <path d="M0-6C-1-4-4 0-4 1a4 4 0 0 0 8 0C4 0 1-4 0-6Z" fill="#fff"/>
      </g>
      <circle id="db-level" r="67" fill="none" stroke-width="1.9" stroke-linecap="round" pathLength="100" transform="rotate(-90)"/>
      <g class="db-sign" transform="translate(-60 -51)">
        <circle r="10.3" stroke="#fff" stroke-width=".9"/>
        <g fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
          ${Object.entries(signs).map(([k,d]) => `<path class="db-${k}" d="${d}"/>`).join('')}
        </g>
      </g>
    </g>
  </svg>`;
}
const DB_CSS = `
  .deebot { --db:#677486; }
  .deebot.cleaning { --db:#058064; } .deebot.docked { --db:#536aa0; }
  .deebot.charging { --db:#13804d; } .deebot.returning { --db:#1672c2; }
  .deebot.paused { --db:#ae6200; } .deebot.error { --db:#c73238; } .deebot.emptying { --db:#7642bc; }
  .deebot.washing_mop { --db:#0478a4; } .deebot.drying_mop { --db:#bc5312; }
  .db-mop { display:none; } .mop-attached .db-mop { display:inline; }
  .db-sign circle { fill:var(--db); } .db-led { stroke:var(--db); }
  .db-sign path { display:none; }
  .cleaning .db-cleaning, .charging .db-charging, .returning .db-returning, .docked .db-docked,
  .paused .db-paused, .idle .db-idle, .error .db-error, .emptying .db-emptying,
  .washing_mop .db-washing_mop, .drying_mop .db-drying_mop,
  .unknown .db-unknown, .unavailable .db-unavailable { display:inline; }
  .unavailable .db-body { opacity:.42; } .unknown .db-body { opacity:.68; }
  @media (prefers-reduced-motion:no-preference) {
    .cleaning .db-brush { animation:spin .8s linear infinite; }
    .washing_mop .db-washing_mop, .drying_mop .db-drying_mop, .cleaning .db-led, .charging #db-level, .charging .db-led { animation:breathe 1.6s ease-in-out infinite; }
    .returning .db-returning, .emptying .db-emptying { animation:db-lift 1s ease-in-out infinite; }
    .error .db-sign circle, .error .db-led { animation:breathe 1s ease-in-out infinite; }
  }
  @keyframes db-lift { 50% { transform:translateY(-2px) } }
`;

// Ne pas masquer une erreur ou un robot indisponible avec un ancien état de station.
function dbState(state, status) {
  if (state === 'idle' || state === 'docked') {
    if (status === 'washing_mop' || status === 'drying_mop') return status;
    if (status === 'emptying_dustbin' || status === 'emptying') return 'emptying';
    if (status === 'charging') return 'charging';
  }
  return ['idle', 'cleaning', 'docked', 'returning', 'paused', 'charging', 'error', 'unavailable'].includes(state) ? state : 'unknown';
}


// SwitchBot: original product portraits. The state machine shows only the activity
// exposed by Home Assistant; BLE can report dust collection and water service as
// "cleaning". Do not animate a brush, camera, mop, wheel, station or water tank.
const SWITCHBOT_VACUUMS = new Map([
  ['switchbot_k10_plus', 'SwitchBot K10+'],
  ['switchbot_k10_plus_pro', 'SwitchBot K10+ Pro'],
  ['switchbot_s10', 'SwitchBot S10'],
  ['switchbot_s20', 'SwitchBot S20 (Water Tank)'],
  ['switchbot_s20_auto_fill', 'SwitchBot S20 (Auto-Fill & Drain)'],
]);
const sbModel = c => !String(c.image || '').trim() && SWITCHBOT_VACUUMS.has(c.model) ? c.model : null;

function switchBotStation(model) {
  const mini = model.includes('k10'), pro = model === 'switchbot_k10_plus_pro';
  const s20 = model.startsWith('switchbot_s20'), auto = model === 'switchbot_s20_auto_fill';
  // OEM width/height ratios scaled to the robot diameter at its docked illustration scale.
  const w = mini ? 74 : s20 ? 86 : 59, h = mini ? 91 : s20 ? (auto ? 68 : 104) : 94;
  const x = -w/2, y = 42-h, bay = mini ? '#34363a' : '#8b8e91';
  return `<g class="sb-base" aria-label="Configured base; not station telemetry">
    <defs><linearGradient id="sb-wall"><stop stop-color="#b7b9bd"/><stop offset=".11" stop-color="#eceeef"/><stop offset=".35" stop-color="#fff"/><stop offset=".86" stop-color="#e4e5e7"/><stop offset="1" stop-color="#b5b8bc"/></linearGradient></defs>
    <ellipse cy="43" rx="${w*.58}" ry="4" fill="#15171a" opacity=".18"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="url(#sb-wall)" stroke="#adb0b4" stroke-width=".7"/>
    <path d="M${x+3} ${y+5}Q0 ${y+13} ${-x-3} ${y+5}" fill="none" stroke="#cacdd0" stroke-width=".85"/>
    <rect x="${x+4}" y="${mini?7:10}" width="${w-8}" height="${mini?33:30}" rx="4" fill="${mini&&pro?'#7f8184':bay}"/>
    <path d="M${x+6} 17Q0 9 ${-x-6} 17" fill="none" stroke="#33383b" stroke-width="3.5"/>
    ${s20 ? `<rect x="${x+1.8}" y="${y+(auto?13:40)}" width="${w-3.6}" height="${auto?27:32}" rx="5" fill="#f3f4f5" stroke="#d2d4d6" stroke-width=".8"/><path d="M${x+8} ${y+(auto?15:42)}H${-x-15}" stroke="#a8adb1" stroke-width="2"/> ${auto? `<ellipse cx="${-x-12}" cy="${y+7}" rx="7" ry="2.2" fill="none" stroke="#868b90"/>` : `<path d="M0 ${y+3}v9" stroke="#c1c5c8"/><path d="M${x+10} ${y+5}h8M12 ${y+5}h8" stroke="#c1c5c8"/>`}` : ''}
    ${mini? `<path d="M${x+1} 6H${-x-1}" stroke="#d4d6d9"/>${Array.from({length:8},(_,i)=>`<path d="M${-x-7} ${12+i*2}h2" stroke="#a1a5a7" stroke-width=".55"/>`).join('')}` : ''}
    <text y="${s20?y+(auto?28:30):y+20}" font-family="sans-serif" font-size="3.3" fill="#85878a" text-anchor="middle">SwitchBot</text>
  </g>`;
}
function switchBotBody(model) {
  const pro = model.endsWith('_pro'), mini = model.includes('k10');
  const port = mini && !pro ? 'scale(.71 .46)' : '';
  return `<g transform="scale(${mini ? .85 : .99})">
    <defs>
      <linearGradient id="sb-skirt"><stop stop-color="#b1b3b7"/><stop offset=".13" stop-color="#eee"/><stop offset=".37" stop-color="#fff"/><stop offset=".79" stop-color="#dadcdf"/><stop offset="1" stop-color="#abafb3"/></linearGradient>
      <radialGradient id="sb-lens" cx=".32" cy=".22"><stop stop-color="#b4d1da"/><stop offset=".42" stop-color="#333942"/><stop offset="1" stop-color="#0c0d11"/></radialGradient>
    </defs>
    <ellipse cy="34" rx="54" ry="9" opacity=".14"/>
    <path d="M-51 19l-13 7m15 -5 -6 10m8 -8 4 10" stroke="#8e9193" stroke-width="1" fill="none"/>
    <path d="M-57 -9H57V11C57 47 -57 47 -57 11Z" fill="url(#sb-skirt)" stroke="#a1a4a7" stroke-width=".7"/>
    <path d="M-56 10C-53 44 53 44 56 10" stroke="#8b9096" fill="none"/>
    <ellipse cy="-9" rx="57" ry="27" fill="#f6f7f8" stroke="#babec2"/>
    <ellipse cy="-9" rx="52" ry="24" fill="#fff" stroke="#d4d5d6"/>
    <path d="M-50 -16Q-31 -1 -47 14M47 -17Q35 -5 49 17V25" fill="none" stroke="#c3c7ca" stroke-width=".8"/>
    <g transform="translate(${mini?0:12} ${mini?-9:-17})">
      <ellipse cy="4" rx="18" ry="8" fill="#cfd1d4"/>
      <path d="M-15 -10H15V0A15 7 0 0 1-15 0Z" fill="url(#sb-skirt)" stroke="#b7babc"/>
      <path d="M-14 -7Q0 0 14 -7V0Q0 9 -14 0Z" fill="#16171a"/>
      <ellipse cy="-10" rx="15" ry="6.8" fill="#fafafa" stroke="#c9cbcd"/>
      <ellipse cy="-10" rx="12" ry="5" fill="none" stroke="#ebeced"/>
    </g>
    <g transform="translate(${mini?-13:11} 23) rotate(${mini?5:-5}) ${port}">
      <rect x="-17" y="-6" width="34" height="13" rx="6" fill="#1c1c20" stroke="#919496"/>
      <rect x="-15" y="-5" width="30" height="10" rx="5" fill="#303137"/>
      ${mini&&!pro?'':`<ellipse rx="7" ry="4" fill="url(#sb-lens)"/>`}
    </g>
    ${pro?'<rect x="46" y="8" width="6" height="9" rx="2" fill="#25262b"/>':''}
    ${mini?'':'<path d="M-29 -6h14" stroke="#c3c7cc" stroke-width="4" stroke-linecap="round"/><path d="M-22 -8v4" stroke="#fff"/>'}
  </g>`;
}

// True front elevation, with no exposed top plane or angled side. Static
// physical sensor windows only; the external activity halo is symbolic.
function sbFrontPortrait(model) {
  const mini=model.includes('k10'), pro=model.endsWith('_pro'), s20=model.startsWith('switchbot_s20'), auto=model.endsWith('_auto_fill');
  const width=mini?98:114, x=-width/2, bodyTop=-11, bottom=20, turret=mini?23:28;
  const sw=mini?76:s20?88:60, sh=mini?95:s20?(auto?69:106):98, sy=43-sh, sx=-sw/2;
  return `<defs>
    <linearGradient id="sbf-case"><stop stop-color="#aeb2b6"/><stop offset=".14" stop-color="#eaecef"/><stop offset=".43" stop-color="#fff"/><stop offset=".78" stop-color="#e5e7e9"/><stop offset="1" stop-color="#b2b5b8"/></linearGradient>
    <linearGradient id="sbf-dock"><stop stop-color="#b9bcc0"/><stop offset=".13" stop-color="#f2f3f4"/><stop offset=".86" stop-color="#ededee"/><stop offset="1" stop-color="#b8babd"/></linearGradient>
    <radialGradient id="sbf-eye"><stop stop-color="#89a3ad"/><stop offset=".4" stop-color="#343b45"/><stop offset="1" stop-color="#111318"/></radialGradient>
  </defs><g class="sb-base sb-front-base" aria-label="Configured station front; not station telemetry">
    <ellipse cx="0" cy="44" rx="${sw*.59}" ry="3" fill="#15171a" opacity=".14"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${mini?6:4}" fill="url(#sbf-dock)" stroke="#aeb1b5" stroke-width=".6"/>
    <path d="M${sx+2} ${sy+9}H${-sx-2}" stroke="#c0c4c8" stroke-width=".7"/>
    ${s20?`<path d="M${sx+2} ${sy+(auto?23:39)}H${-sx-2}" stroke="#c0c4c8" stroke-width=".9"/><rect x="${sx+3}" y="${sy+(auto?24:40)}" width="${sw-6}" height="${auto?15:29}" rx="2.5" fill="#f0f1f2" stroke="#d3d5d8" stroke-width=".65"/>`:''}
    <rect x="${sx+4}" y="15" width="${sw-8}" height="27" rx="2.5" fill="${mini&&!pro?'#25272c':'#85878a'}"/>
    <path d="M${sx+2} 40H${-sx-2}" stroke="#b4b7ba" stroke-width="2.6"/>
    <text y="${sy+19}" text-anchor="middle" font-size="3" fill="#85898d">SwitchBot</text>
  </g><g class="sb-unit sb-front-unit" data-elevation="front">
    <ellipse cx="0" cy="23" rx="${width*.48}" ry="3.2" fill="#121316" opacity=".16"/>
    <rect x="${x+17}" y="15" width="12" height="7" rx="3" fill="#303337"/><rect x="${-x-29}" y="15" width="12" height="7" rx="3" fill="#303337"/>
    <rect x="${-turret/2}" y="${mini?-23:-22}" width="${turret}" height="${mini?13:12}" rx="2" fill="#26272b"/>
    <rect x="${-turret/2}" y="${mini?-23:-22}" width="${turret}" height="4.8" rx="1.6" fill="url(#sbf-case)" stroke="#c0c4c8" stroke-width=".45"/>
    <rect x="${x}" y="${bodyTop}" width="${width}" height="${bottom-bodyTop}" rx="6" fill="url(#sbf-case)" stroke="#9ca1a7" stroke-width=".75"/>
    <path d="M${x+4} ${bodyTop+4}H${-x-4}M${x+4} 13H${-x-4}" stroke="#afb4b8" stroke-width=".62"/>
    <g class="sb-front-face">
      ${mini&&!pro?`<rect x="-9" y="-1" width="18" height="5" rx="2.4" fill="#25272b"/>`:s20?`<rect x="-38" y="-1" width="23" height="10" rx="4" fill="#17191c" stroke="#71767b" stroke-width=".65"/><circle cx="-27" cy="4" r="3.6" fill="url(#sbf-eye)"/><circle cx="-34" cy="4" r="1.2" fill="#51565d"/><circle cx="-20" cy="4" r="1.2" fill="#51565d"/>`:`<rect x="-13" y="-1" width="26" height="9" rx="4" fill="#181a1e"/><circle r="3.15" cy="3.5" fill="url(#sbf-eye)"/><circle cx="-8" cy="3.5" r="1.5" fill="#55565c"/><circle cx="8" cy="3.5" r="1.5" fill="#55565c"/>`}
      <path d="M${x+5} -5v17M${-x-5} -5v17" stroke="#c9ccce" stroke-width=".6"/>
    </g>
  </g>`;
}
function sbArt(model, compact, view) {
  const front=view!=="overhead";
  const label = SWITCHBOT_VACUUMS.get(model), s20 = model.startsWith('switchbot_s20');
  const marks={cleaning:'M-5-2L-1 2 6-5M0-6v4M-2-4h4',returning:'M-6 0L0-6 6 0M-4 0v6h8V0',charging:'M2-6L-5 1H0L-2 6 5-1H0z',docked:'M-5-2h10v7h-10zM-2-6v4M2-6v4',paused:'M-3-5v10M3-5v10',idle:'M-4 0h.1M0 0h.1M4 0h.1',error:'M0-6v7M0 4v1',unknown:'M-4-3Q0-8 3-3Q5 0 0 2M0 5v.1',unavailable:'M-5-5l10 10M5-5l-10 10',emptying:'M-5-3H5M-3-5H3M-4-3l1 8h6l1-8'};
  return `<svg id="svg" viewBox="${compact?'43 0 154 142':'0 0 240 142'}" role="img" aria-label="${label}" data-model="${model}" data-view="${front?"front":"overhead"}"><g transform="translate(120 72)">
    <g class="sb-body">${front?sbFrontPortrait(model):`${switchBotStation(model)}<g class="sb-unit">${s20 ? `
      <defs>
        <linearGradient id="s20-case"><stop stop-color="#abb2b6"/><stop offset=".09" stop-color="#e7e9ec"/><stop offset=".29" stop-color="#fff"/><stop offset=".73" stop-color="#dddfe2"/><stop offset=".96" stop-color="#bfc4c8"/><stop offset="1" stop-color="#989fa5"/></linearGradient>
        <radialGradient id="s20-optic" cx=".35" cy=".32"><stop stop-color="#aed1db"/><stop offset=".25" stop-color="#384b55"/><stop offset=".55" stop-color="#0c0d12"/><stop offset="1" stop-color="#4a4a50"/></radialGradient>
      </defs>
      <ellipse cy="37" rx="52" ry="8" opacity=".14"/>
      <g transform="translate(-45 35)"><g stroke="#90969d" stroke-width=".8" fill="none">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M0 0Q-1 8 5 15M0 0Q0 9 7 15M0 0Q2 10 8 14"/>`).join('')}</g></g>
      <path d="M-58-10H58V17A58 27 0 0 1-58 17Z" fill="url(#s20-case)" stroke="#afb4bb" stroke-width=".5"/>
      <path d="M-58 15A58 27 0 0 0 58 15" stroke="#a4a7ad" fill="none" stroke-width=".55"/>
      <ellipse cy="-10" rx="58" ry="27" fill="#f6f7f8" stroke="#a6acb1" stroke-width=".6"/>
      <ellipse cy="-10" rx="55" ry="25" fill="#fafafa" stroke="#d1d5d8" stroke-width=".6"/>
      <path d="M-55-11Q-22-32 29-31M46 5V32" fill="none" stroke="#c4c8cb" stroke-width=".65"/>
      <text transform="translate(14 -18) skewX(-30) scale(1 .6)" font-size="5" fill="#97999b">SwitchBot</text>
      <ellipse cx="-13" cy="-6" rx="16" ry="7.6" opacity=".13"/>
      <path d="M-29-15H1V-8A15 6 0 0 1-29-8Z" fill="#242426"/>
      <path d="M-29-17H1V-12A15 6 0 0 1-29-12Z" fill="url(#s20-case)"/>
      <ellipse cx="-14" cy="-17" rx="15" ry="6" fill="#fcfcfc" stroke="#c2c6cc" stroke-width=".6"/>
      <path d="M-39 20Q-42 21-41 29Q-40 34-25 36Q-16 37-17 28Q-17 23-23 23Z" fill="#151519" stroke="#9ba2aa" stroke-width="1"/>
      <g transform="translate(-29 28) rotate(10)"><circle r="4.7" fill="url(#s20-optic)"/><circle cx="-8" r="1.7" fill="#48494a"/><circle cx="8" r="1.6" fill="#37393d"/></g>
      <g stroke="#a0a3a8" stroke-width=".42">${Array.from({length:12},(_,i)=>`<path d="M${16+i*1.6} ${30-i*.42}v2"/>`).join('')}</g>
    ` : switchBotBody(model)}</g>`}
      <ellipse class="sb-activity" cy="49" rx="44" ry="5" fill="none" stroke="var(--sb)" stroke-width="1.2"/>
    </g><circle id="sb-level" r="67" fill="none" stroke-width="1.8" pathLength="100" transform="rotate(-90)" stroke-linecap="round"/>
    <g class="sb-sign" transform="translate(-60 -51)"><circle r="10.3" stroke="#fff" stroke-width=".8"/><g stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">${Object.entries(marks).map(([k,path])=>`<path class="sb-${k}" d="${path}"/>`).join('')}</g></g>
    <g class="sb-mop" transform="translate(-60 51)"><circle r="9" fill="#117dac" stroke="#fff"/><path d="M0-6C-1-4-4 0-4 1a4 4 0 0 0 8 0C4 0 1-4 0-6" fill="#fff"/></g>
  </g></svg>`;
}
const SB_CSS = `
  .switchbot { --sb:#677486; } .switchbot.cleaning { --sb:#058064; } .switchbot.returning { --sb:#1672c2; }
  .switchbot.charging { --sb:#13804d; } .switchbot.docked { --sb:#536aa0; } .switchbot.paused { --sb:#ae6200; }
  .switchbot.error { --sb:#c73238; } .switchbot.emptying { --sb:#7642bc; }
  .sb-base,.sb-activity,.sb-sign path,.sb-mop { display:none; }
  .sb-at-base .sb-base,.switchbot.cleaning .sb-activity,.mop-attached .sb-mop { display:inline; }
  .sb-at-base .sb-unit { transform:translate(0,26px) scale(.72); }
  .sb-at-base .sb-front-unit { transform:translate(0,27px) scale(.72); }
  .sb-at-base .sb-front-face { display:none; }
  .sb-sign circle { fill:var(--sb); }
  .cleaning .sb-cleaning,.returning .sb-returning,.charging .sb-charging,.docked .sb-docked,.paused .sb-paused,.idle .sb-idle,.error .sb-error,.unknown .sb-unknown,.unavailable .sb-unavailable,.emptying .sb-emptying { display:inline; }
  .unknown .sb-body { opacity:.68; } .unavailable .sb-body { opacity:.42; }
  .btn:disabled { cursor:default; opacity:.45; }
  @media(prefers-reduced-motion:no-preference) {
    .switchbot.cleaning:not(.noanim) .sb-activity { animation:sb-halo 1.55s ease-in-out infinite alternate; }
  }
  @keyframes sb-halo { from {opacity:.85;transform:scaleX(.66)} to {opacity:.12;transform:scaleX(1.1)} }
`;
// The primary entity wins. Only explicitly reported charging/emptying can refine
// a docked state; a switch may be a command, so it is not evidence of emptying.
function sbState(raw, status, charge, empty) {
  if (raw === 'docked') {
    if (empty === 'on' || (empty !== 'off' && /^(emptying|dust_collection|emptying_dustbin)$/.test(status))) return 'emptying';
    if (charge === 'on' || (charge !== 'off' && status === 'charging')) return 'charging';
  }
  return ['idle','cleaning','docked','returning','paused','charging','error','unavailable'].includes(raw) ? raw : 'unknown';
}
function sbControlAllowed(action, e) {
  const features=e?.attributes?.supported_features;
  const bits={start:8192,pause:4,dock:16};
  return !!e && ['idle','cleaning','docked','returning','paused','charging'].includes(e.state) &&
    Number.isInteger(features) && !!(features & bits[action]);
}

// Logique commune (états, services, stats) — le dessin est dans la carte « seule » ci-dessous
class ApplianceRobotVacuumCard extends HTMLElement {
  // option `device` (see core/device.js)
  static get deviceRules() {
    return {
      _: 'battery', entity: 'vacuum', entity_area: 'sensor:cleaning_area|clean_area|stats_area!total|last|mower', entity_time: 'sensor:cleaning_time|clean_time|stats_time!total|last',
      entity_status: 'sensor:status!dock|station|mqtt', entity_filter: 'sensor:filter_time_left|lifespan_filter|filter_remaining|filter_life|filter_left',
      entity_brush: 'sensor:main_brush_time_left|lifespan_brush|main_brush_remaining|rolling_brush_life|main_brush_left',
    };
  }
  static getStubConfig(hass) { return { entity: Object.keys((hass && hass.states) || {}).find((i) => i.startsWith('vacuum.')) || '' }; }

  static getConfigForm() {
    return {
      computeHelper: (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help') : undefined),
      schema: [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'entity', required: true, selector: { entity: { domain: 'vacuum' } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [
          { value: 'default', label: window.applianceEditorLabel('bulb_model_drawing') },
          ...Array.from(ROBOROCK, ([value, label]) => ({ value, label })),
          ...Array.from(DEEBOTS, ([value, label]) => ({ value, label })),
          ...Array.from(SWITCHBOT_VACUUMS, ([value, label]) => ({ value, label })),
          ...(window.applianceLgForm ? window.applianceLgForm('robot_vacuum')[0].selector.select.options.slice(1) : []),
        ] } } },
        { name: 'view', selector: { select: {mode:'dropdown',options:[{value:'front',label:(I18N_VAC[lang()]||I18N_VAC.en).front_view},{value:'overhead',label:(I18N_VAC[lang()]||I18N_VAC.en).angle_view}] } }, default:'front' },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(),
        { name: 'extra_tiles', selector: { object: {} } },
        { name: 'entity_battery', selector: { entity: { domain: 'sensor', device_class: 'battery' } } },
        { name: 'entity_area', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_time', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_status', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_charging', selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entity_emptying', selector: { entity: { domain: ['switch', 'binary_sensor'] } } },
        { name: 'entity_mop', selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entity_fan', selector: { entity: { domain: ['select', 'input_select', 'number', 'input_number', 'sensor'] } } },
        { name: 'entity_filter', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_brush', selector: { entity: { domain: 'sensor' } } },
        ...(window.applianceLgForm ? window.applianceLgForm('robot_vacuum').slice(1) : []),
        { type: 'grid', name: '', schema: [
          { name: 'show_battery', selector: { boolean: {} }, default: true },
          { name: 'show_area', selector: { boolean: {} }, default: true },
          { name: 'show_time', selector: { boolean: {} }, default: true },
          { name: 'show_fan', selector: { boolean: {} }, default: true },
          { name: 'show_status', selector: { boolean: {} }, default: true },
          { name: 'show_consumables', selector: { boolean: {} }, default: true },
          { name: 'show_buttons', selector: { boolean: {} }, default: true },
        ] },
        { name: 'layout', selector: { select: { mode: 'dropdown', options: ['default', 'compact'] } } },
        { name: 'image', selector: { text: {} } },
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(I18N_VAC),
      ],
      computeLabel: (s) => {
        const own = { entity_charging: 'charging', entity_emptying: 'emptying', entity_mop: 'mop', view:'view' }[s.name];
        return own ? (I18N_VAC[lang()] || I18N_VAC.en)[own] : window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name);
      },
    };
  }

  setConfig(config) {
    if (window.applianceSize) window.applianceSize(this, config);
    if (!config.entity && !(config.device && config.device.length)) throw new Error('entity (vacuum.xxx) requise');
    this._config = { show_battery: true, show_area: true, show_time: true, show_fan: true, show_status: true,
      show_consumables: true, show_buttons: true, ...config };
    this._built = false; this._build();
  }
  set hass(h) {
    // Sans `language` dans la config, on suit la langue de Home Assistant (reconstruit si elle change)
    const l = this._config && lang(h, this._config);
    if (l && l !== this._lng) { this._lng = l; this._hass = h; this._built = false; this._build(); }
    this._hass = h; if (window.applianceChanged(this, h, this._config)) this._update(); }
  getCardSize() { return this._config && this._config.layout === 'compact' ? 3 : 6; }
  getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }
  _t(k) { return (I18N_VAC[lang(this._hass, this._config)] || I18N_VAC.en)[k] ?? I18N_VAC.en[k] ?? k; }
  // libellé perso (option labels) sinon traduction
  _l(k) { const L = this._config && this._config.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }

  _call(action) {
    if (!this._hass) return;
    if (SWITCHBOT_VACUUMS.has(this._config.model) && !sbControlAllowed(action,this._st(this._config.entity))) return;
    const svc = { start: 'start', pause: 'pause', dock: 'return_to_base' }[action];
    this._hass.callService('vacuum', svc, { entity_id: this._config.entity });
  }

  _st(id) { return id && this._hass && this._hass.states[id]; }
  // valeur traduite par Home Assistant quand c'est possible, sinon état brut et unité
  _txt(id) {
    const s = this._st(id); if (!s || ['unavailable', 'unknown', ''].includes(s.state)) return '—';
    try { if (this._hass.formatEntityState) return this._hass.formatEntityState(s); } catch (e) { /* ancienne version */ }
    const u = (s.attributes || {}).unit_of_measurement; return u ? `${s.state} ${u}` : String(s.state);
  }
  _state(s) { try { return this._hass.formatEntityState(s); } catch (e) { return String(s.state); } }
  // durée en minutes : unité du capteur (s, min, h, j) ou texte H:MM:SS ; sans unité, la valeur est en minutes
  _minutes(id) {
    const s = this._st(id); if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const raw = String(s.state).trim();
    if (/^\d+:\d{2}(:\d{2})?$/.test(raw)) { const p = raw.split(':').map(Number); return p.length === 3 ? p[0] * 60 + p[1] + p[2] / 60 : p[0] * 60 + p[1]; }
    const n = parseFloat(raw.replace(',', '.')); if (!Number.isFinite(n)) return null;
    const u = String((s.attributes && s.attributes.unit_of_measurement) || '').trim().toLowerCase();
    return /^(s|sec|secs|second|seconds|sek)$/.test(u) ? n / 60 : /^(h|hr|hrs|hour|hours|std)$/.test(u) ? n * 60 : /^(d|day|days|j|t)$/.test(u) ? n * 1440 : n;
  }

  _num(id) {
    const s = this._st(id); if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const n = parseFloat(s.state); return Number.isFinite(n) ? n : null;
  }

  _update() {
    if (!this._built || !this._hass) return;
    const c = this._config, r = this.shadowRoot, rr = rrModel(c), db = dbModel(c), sb = sbModel(c), sbSelected = SWITCHBOT_VACUUMS.has(c.model);
    const e = this._st(c.entity) || ((rr || db || sbSelected) && { state: 'unavailable' });
    if (!e) return;
    const a = e.attributes || {};
    const status = String((this._st(c.entity_status) || {}).state || a.status || '').toLowerCase();
    let st = ['cleaning', 'docked', 'returning', 'paused', 'idle', 'error'].includes(e.state) ? e.state : 'idle';
    if (st === 'docked' && /charg/.test(status)) st = 'charging';
    if (rr) st = rrState(e.state, status, this._st(c.entity_charging)?.state, this._st(c.entity_emptying)?.state);
    else if (db) st = dbState(e.state, status);
    else if (sbSelected) st = sbState(e.state, status, this._st(c.entity_charging)?.state, typeof c.entity_emptying === 'string' && c.entity_emptying.startsWith('binary_sensor.') ? this._st(c.entity_emptying)?.state : undefined);
    const emptying = !rr && !db && !sbSelected && /empt|vidage|evacu|self.?clean/.test(status);

    // LG: the word of the appliance (or of Home Assistant) says more than the five states of the card
    const lgIds = this._lgOwn && st !== 'error' ? [c.entity_status, c.entity].filter((id) => this._txt(id) !== '—') : [], said = !this._lgOwn || st === 'error' ? this._t(emptying ? 'emptying' : st) : lgIds.length && e.state !== 'unavailable' ? this._txt(lgIds[0]) : this._state(e);

    const svg = r.getElementById('svg');
    if (rr || db || sb) {
      // Only signal a change. A resting device stays still and a refresh does not replay it.
      const marker = svg.querySelector(rr ? '.rr-sign' : db ? '.db-sign' : '.sb-sign');
      if (marker) {
        const next = st;
        if (marker.dataset.lastState && marker.dataset.lastState !== next && c.animations !== false && !(sb && ['unknown','unavailable','error'].includes(next)) &&
            !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
          marker.animate?.([{ opacity: .45 }, { opacity: 1 }], { duration: 320, easing: 'ease-out', id: 'state-cue' });
        }
        marker.dataset.lastState = next;
      }
    }
    svg.setAttribute('class', rr ? `${st} roborock` : db ? `${st} deebot${!['unavailable', 'unknown'].includes(st) && this._st(c.entity_mop)?.state === 'on' ? ' mop-attached' : ''}` : sb ? `${st} switchbot${e.state === 'docked' ? ' sb-at-base' : ''}${c.animations === false ? ' noanim' : ''}${!['unknown','unavailable'].includes(st) && this._st(c.entity_mop)?.state === 'on' ? ' mop-attached' : ''}` : `${st}${emptying ? ' emptying' : ''}${st === 'charging' ? ' docked' : ''}`);
    r.getElementById('card').classList.toggle('error', st === 'error');
    r.getElementById('err').textContent = st === 'error' ? (a.error || this._t('error')) : '';
    if (this._lgOwn) r.getElementById('err').style.cssText = c.layout === 'compact' ? 'display:none' : 'margin:-12px 0'; // LG: the card keeps its height, with a name or without
    this._lastSt = st;

    // Boutons : met en évidence l'action correspondant à l'état
    const active = { cleaning: 'start', paused: 'pause', returning: 'dock', docked: 'dock', charging: 'dock' }[st];
    r.querySelectorAll('.btn').forEach((b) => { b.classList.toggle('on', b.dataset.a === active); if (sbSelected) b.disabled = !sbControlAllowed(b.dataset.a,e); });
    r.getElementById('btns').style.display = c.show_buttons ? '' : 'none';

    const battery = this._num(c.entity_battery) ?? (a.battery_level ?? null);
    const batt = sbSelected && (['unknown','unavailable'].includes(st) || battery == null || typeof battery === 'boolean' || !String(battery).trim() || !Number.isFinite(Number(battery)) || Number(battery)<0 || Number(battery)>100) ? null : battery;
    if (rr || db || sb) {
      const ring = r.getElementById(rr ? 'rr-level' : db ? 'db-level' : 'sb-level'), pct = Math.max(0, Math.min(100, Number(batt)));
      ring.style.display = batt === null || !Number.isFinite(pct) || ['unknown', 'unavailable'].includes(st) ? 'none' : '';
      ring.setAttribute('stroke-dasharray', `${pct || 0} 100`);
      ring.setAttribute('stroke', pct < 20 ? '#e53935' : pct < 50 ? '#e58b20' : '#20a477');
    }
    const area = this._num(c.entity_area), time = this._minutes(c.entity_time);
    const it = [], compact = c.layout === 'compact';
    if (compact) {
      r.getElementById('card').dataset.st = st;
      r.getElementById('cst').textContent = said;
    }
    if (c.show_battery) it.push([this._l('battery'), batt === null ? '—' : `${Math.round(batt)} %`, c.entity_battery || c.entity]);
    if (c.show_status && !compact) it.push([this._l('status'), said, c.entity_status || c.entity]);
    if (c.show_area) it.push([this._l('area'), area === null ? '—' : `${Math.round(area)} m²`, c.entity_area]);
    if (c.show_time) it.push([this._l('time'), time === null ? '—' : `${Math.round(time)} min`, c.entity_time]);
    // aspiration : entity_fan (select, number, capteur) remplace la vitesse globale du robot ; un clic ouvre cette entité, ou son menu dans la tuile pour un select (#1067)
    if (c.show_fan && c.entity_fan) it.push([this._l('fan'), this._txt(c.entity_fan), c.entity_fan]);
    else if (c.show_fan && a.fan_speed) it.push([this._l('fan'), String(a.fan_speed), c.entity]);
    if (c.show_consumables) {
      const fl = this._num(c.entity_filter), br = this._num(c.entity_brush);
      if (fl !== null) it.push([this._l('filter'), `${Math.round(fl)} %`, c.entity_filter]);
      if (br !== null) it.push([this._l('brush'), `${Math.round(br)} %`, c.entity_brush]);
    }
    const stats = r.getElementById('stats'), fan = c.show_fan && c.entity_fan ? it.findIndex((x) => x[2] === c.entity_fan) : -1;
    const menu = () => { if (fan >= 0) window.applianceTileMenu(this, stats.children[fan], c.entity_fan, this._hass, this._l('fan')); };
    window.applianceLinkTiles(stats, this);
    if (compact) { stats.innerHTML = it.map(([l, v, id]) => `<div class="tile"${window.applianceTileAttrs(id)}><span class="val">${esc(v)}</span><span class="lbl">${esc(l)}</span></div>`).join(''); menu(); return; }
    stats.style.gridTemplateColumns = `repeat(${it.length > 4 ? Math.ceil(it.length / 2) : it.length}, 1fr)`;
    stats.innerHTML = it.map(([l, v, id]) => `<div class="stat"${window.applianceTileAttrs(id)}><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');
    menu();
  }
}
window.customCards = window.customCards || [];

/* ───────────────────────────────────────────────────────────────
 * Variante « robot seul » : pas de fond, pas de station, animation sur place
 * type: custom:appliance-robot-vacuum-solo-card  (mêmes options que la carte complète)
 * ─────────────────────────────────────────────────────────────── */
const COMMON_CSS_VAC = `
  :host { display:block; }:host{height:100%} ha-card{height:100%;box-sizing:border-box}
  ha-card { padding:12px; overflow:hidden; }
  .title { font-weight:600; margin:0 4px 4px; display:flex; justify-content:space-between; align-items:center; }
  .badge { font-size:.75em; color:#fff; background:#e53935; border-radius:10px; padding:2px 8px; display:none; animation:blink 1s infinite; }
  .error .badge { display:inline-block; }
  svg { width:100%; max-width:calc(100% * var(--illus-scale,1)); margin-left:auto; margin-right:auto; height:auto; display:block; overflow:visible; }
  .btns { display:flex; gap:8px; margin-top:8px; }
  .btn { flex:1; display:flex; align-items:center; justify-content:center; gap:6px; border:none; cursor:pointer; border-radius:999px; padding:8px 6px;
    background:var(--secondary-background-color, rgba(127,127,127,.15)); color:var(--primary-text-color,#222); font:600 .85em system-ui,sans-serif; transition:transform .1s, background .2s; }
  .btn:active { transform:scale(.95); } .btn svg { width:18px; height:18px; fill:currentColor; }
  .btn.on { background:var(--primary-color,#03a9f4); color:#fff; }
  .stats { display:grid; gap:8px; margin-top:8px; }
  .stat { text-align:center; display:flex; flex-direction:column; background:var(--ac-tile-bg, rgba(127,127,127,.09)); border-radius:10px; padding:6px 4px; }
  :host([tile-order="name"]) .stat { flex-direction:column-reverse; }
  .stat .v { font-weight:700; font-size:1.02em; } .stat .l { font-size:.7em; opacity:.65; text-transform:uppercase; letter-spacing:.04em; }
  @keyframes blink { 50% { opacity:.3 } } @keyframes breathe { 50% { opacity:.4 } }
  /* format compact : vignette à gauche, nom + état, tuiles, boutons dessous */
  .compact { padding:14px; }
  .compact .top { display:grid; grid-template-columns:auto minmax(0,1fr); grid-template-areas:"illus head" "illus stats"; column-gap:14px; row-gap:10px; align-items:start; }
  .compact .illus { grid-area:illus; width:var(--appliance-illustration-size,116px); aspect-ratio:120/140; border-radius:16px; padding:4px; box-sizing:content-box;
    display:flex; align-items:center; background:radial-gradient(circle at 50% 40%, rgba(127,127,127,.10), rgba(127,127,127,.03) 70%); }
  .compact .illus svg { width:100%; height:auto; }
  .compact .head { grid-area:head; display:flex; flex-direction:column; gap:3px; min-width:0; }
  .compact .name { font-size:16px; font-weight:600; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .compact .status { display:flex; align-items:center; gap:6px; font-size:13px; color:var(--secondary-text-color); }
  .compact .dot { width:8px; height:8px; border-radius:50%; flex:none; background:var(--disabled-text-color,#9e9e9e); }
  .compact[data-st=cleaning] .dot, .compact[data-st=mowing] .dot { background:var(--appliance-ok-color,#43a047); box-shadow:0 0 0 3px rgba(67,160,71,.25); }
  .compact[data-st=cleaning] .status, .compact[data-st=mowing] .status { color:var(--primary-text-color); }
  .compact[data-st=returning] .dot { background:#3fa9ff; } .compact[data-st=paused] .dot { background:#ffb300; } .compact[data-st=error] .dot { background:#e53935; }
  .compact .badge { align-self:flex-start; }
  .compact .stats { grid-area:stats; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; margin-top:0; }
  .compact .tile { display:flex; flex-direction:column; padding:6px 9px; border-radius:10px; min-width:0; background:var(--ac-tile-bg, rgba(127,127,127,.09)); }
  :host([tile-order=\"name\"]) .compact .tile { flex-direction:column-reverse; }
  .compact .val { font-size:14px; font-weight:600; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .compact .lbl { font-size:11px; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .compact .btns { margin-top:10px; } .compact .btn { border-radius:10px; }
  /* image perso (option image) : atténuée à l'arrêt, nette en marche */
  .uimg { transition:opacity .4s, filter .4s; opacity:.8; }
  .cleaning .uimg, .mowing .uimg, .returning .uimg { opacity:1; }
  .error .uimg { filter:drop-shadow(0 0 4px #e53935); }`;

class ApplianceRobotVacuumSoloCard extends ApplianceRobotVacuumCard {
  _build() {
    // langue de ce rendu : le premier hass ne reconstruit pas le DOM si elle n'a pas changé
    this._lng = lang(this._hass, this._config);
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    const brush = (x) => `<g transform="translate(${x} 113)"><g class="brush">
      ${[0, 120, 240].map((a) => `<line x1="0" y1="0" x2="17" y2="0" transform="rotate(${a}) scale(1 .35)" stroke="#6b7178" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
      <circle r="3" fill="#30343a"/></g></g>`;
    const dust = Array.from({ length: 12 }, (_, i) =>
      `<circle class="dust" cx="${70 + (i * 37) % 100}" cy="${132 + (i % 3) * 3}" r="${1.2 + (i % 3) * .5}" style="animation-delay:${(i * .17) % 1.4}s"/>`).join('');
    const compact = this._config.layout === 'compact', img = String(this._config.image || '').trim();
    // option image : la photo de l'utilisateur remplace le dessin (mêmes classes d'état pour l'atténuer à l'arrêt)
    const rr = rrModel(this._config), db = dbModel(this._config), sb = sbModel(this._config);
    const art = rr ? rrArt(rr, compact) : db ? dbArt(db, compact) : sb ? sbArt(sb, compact, this._config.view) : img ? `<svg viewBox="${compact ? '0 0 120 140' : '0 0 240 142'}" id="svg"><image class="uimg" href="${esc(img)}" width="${compact ? 120 : 240}" height="${compact ? 140 : 142}" preserveAspectRatio="xMidYMid meet"/></svg>` : `
      <svg viewBox="${compact ? '28 4 196 136' : '0 0 240 142'}" id="svg">
        <defs>
          <linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d3d8dd"/></linearGradient>
          <linearGradient id="side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9bfc5"/><stop offset="1" stop-color="#868d94"/></linearGradient>
        </defs>
        ${dust}
        <g class="bot">
          <ellipse cx="120" cy="122" rx="96" ry="11" fill="rgba(0,0,0,.25)"/>
          ${brush(64)}${brush(176)}
          <path d="M30 78 V96 Q30 120 120 120 Q210 120 210 96 V78 Z" fill="url(#side)"/>
          <path d="M34 92 Q40 116 120 117 Q200 116 206 92 V100 Q200 121 120 121 Q40 121 34 100 Z" fill="#2b2f35"/>
          <ellipse cx="120" cy="78" rx="90" ry="30" fill="url(#top)"/>
          <ellipse class="track" cx="120" cy="80" rx="74" ry="23"/>
          <ellipse class="ring" id="ring" cx="120" cy="80" rx="74" ry="23" pathLength="100" stroke-dasharray="0 100" transform="rotate(180 120 80)"/>
          <circle cx="104" cy="94" r="3.5" fill="#cfd4d9" stroke="#b5bbc1"/><circle cx="136" cy="94" r="3.5" fill="#cfd4d9" stroke="#b5bbc1"/>
          <rect x="102" y="54" width="36" height="18" rx="9" fill="#2b2f35"/>
          <ellipse cx="120" cy="55" rx="18" ry="5.5" fill="#4a4f56"/>
          <rect x="108" y="62" width="24" height="4" rx="2" fill="#111"/>
          <rect class="scan" x="108" y="62" width="6" height="4" rx="2"/>
        </g>
        <path class="ico bolt" d="M206 8 l-10 16 h7 l-3 13 l11 -17 h-7 z" fill="#ffd43b"/>
        <path class="ico home" d="M206 10 l-12 11 h4 v10 h6 v-7 h4 v7 h6 v-10 h4 z" fill="#3fa9ff"/>
        <path class="ico pz" d="M198 12 h5 v18 h-5z M208 12 h5 v18 h-5z" fill="#ffb300"/>
      </svg>`;
    const btns = `<div class="btns" id="btns">${['start', 'pause', 'dock'].map((a) => `<button class="btn" data-a="${a}"${SWITCHBOT_VACUUMS.has(this._config.model) ? ' disabled' : ''}><svg viewBox="0 0 24 24">${ICONS_VAC[a]}</svg>${this._t(a)}</button>`).join('')}</div>`;
    this.shadowRoot.innerHTML = `
    <style>${COMMON_CSS_VAC}${rr ? RR_CSS : db ? DB_CSS : SWITCHBOT_VACUUMS.has(this._config.model) ? SB_CSS : ''}
      .bot { transform-origin:120px 100px; }
      .cleaning .bot { animation:wiggle 2.4s ease-in-out infinite; }
      .returning .bot { animation:wiggle 1.6s ease-in-out infinite; }
      .error .bot { animation:shake .4s ease-in-out infinite; }
      .brush { transform:rotate(0); } .cleaning .brush { animation:spin .3s linear infinite; } .returning .brush { animation:spin 1s linear infinite; }
      .dust { fill:#9a9a9a; opacity:0; } .cleaning .dust { animation:suck 1.4s ease-in infinite; }
      .scan { fill:#7fe0ff; opacity:.0; } .cleaning .scan, .returning .scan { opacity:.9; animation:scan 1.2s linear infinite; }
      .track { fill:none; stroke:rgba(0,0,0,.12); stroke-width:3.5; }
      .ring { fill:none; stroke:var(--rc,#43a047); stroke-width:3.5; stroke-linecap:round; transition:stroke-dasharray 1s ease, stroke .6s;
        filter:drop-shadow(0 0 3px var(--rc,#43a047)); }
      .charging .ring, .docked .ring { animation:breathe 2.4s ease-in-out infinite; }
      .paused .ring { stroke:#ffb300; animation:blink 1s infinite; } .error .ring { stroke:#ff3b30; animation:blink .5s infinite; }
      .ico { opacity:0; transition:opacity .4s; }
      .charging .bolt, .docked .bolt { opacity:1; animation:breathe 1.6s ease-in-out infinite; }
      .returning .home { opacity:1; animation:hop 1s ease-in-out infinite; }
      .paused .pz { opacity:1; }
      @keyframes wiggle { 0%,100% { transform:translateX(0) rotate(0) } 25% { transform:translateX(-6px) rotate(-1.5deg) } 75% { transform:translateX(6px) rotate(1.5deg) } }
      @keyframes shake { 0%,100% { transform:rotate(0) } 25% { transform:rotate(-2deg) } 75% { transform:rotate(2deg) } }
      @keyframes spin { to { transform:rotate(360deg) } }
      @keyframes suck { 0% { opacity:0; transform:translateY(0) } 30% { opacity:.9 } 100% { opacity:0; transform:translateY(-20px) scale(.4) } }
      @keyframes scan { from { transform:translateX(0) } to { transform:translateX(18px) } }
      @keyframes hop { 50% { transform:translateY(-4px) } }
    </style>
    <ha-card id="card"${compact ? ' class="compact"' : ''}>${compact ? `
      <div class="top"><div class="illus">${art}</div>
        <div class="head"><div class="name">${esc(this._config.name || this._t('name'))}</div>
          <div class="status"><span class="dot"></span><span id="cst"></span></div><span class="badge" id="err"></span></div>
        <div class="stats" id="stats" data-xt="val"></div></div>${btns}` : `
      <div class="title"><span>${esc(this._config.name || this._t('name'))}</span><span class="badge" id="err"></span></div>
      ${art}${btns}
      <div class="stats" id="stats" data-xt="stat"></div>`}
    </ha-card>`;
    this.shadowRoot.querySelectorAll('.btn').forEach((b) => { b.onclick = () => this._call(b.dataset.a); });
    // .illus n'existe qu'en mode compact : sinon le dessin lui-même (#svg)
    window.applianceBindIllus(this, this.shadowRoot.querySelector('.illus') || this.shadowRoot.getElementById('svg'), () => window.applianceMore(this, this._config.entity));
    if (sb || SWITCHBOT_VACUUMS.has(this._config.model)) this._lgOwn = null;
    if (!img && !sb && window.applianceLgArt) window.applianceLgArt(this, 'robot_vacuum', this._config, this.shadowRoot.getElementById('svg')); // LG: drawing in the file of the LG models
    this._built = true;
  }

  _update() {
    super._update();
    if (!this._built || !this._hass) return;
    const e = this._st(this._config.entity); if (!e) return;
    if (rrModel(this._config) || dbModel(this._config) || sbModel(this._config)) return;
    // Anneau lumineux = niveau de batterie
    const b = this._num(this._config.entity_battery) ?? (e.attributes.battery_level ?? null);
    const pct = b === null ? 100 : Math.max(0, Math.min(100, b));
    const ring = this.shadowRoot.getElementById('ring');
    if (this._lgOwn) this._lgOwn({ hass: this._hass, c: this._config, e });
    if (!ring) return; // image perso : pas d'anneau de batterie
    ring.setAttribute('stroke-dasharray', `${pct} 100`);
    this.shadowRoot.getElementById('svg').style.setProperty('--rc', pct < 20 ? '#e53935' : pct < 50 ? '#fb8c00' : '#43a047');
  }
}
define('appliance-robot-vacuum-solo-card', ApplianceRobotVacuumSoloCard);
window.customCards.push({ type: 'appliance-robot-vacuum-solo-card', name: 'Appliance – Robot vacuum (solo) / Robot aspirateur (seul)', names: Object.fromEntries(Object.keys(I18N_VAC).map((l) => [l, `${I18N_VAC[l].name} (${l === 'fr' ? 'seul' : 'solo'})`])), description: 'Robot aspirateur seul (sans fond ni station), animé, avec commandes', preview: true });
})();
