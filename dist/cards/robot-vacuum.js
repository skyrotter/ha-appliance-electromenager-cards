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

// Explicit product choices. Only documented pairings have a docked portrait.
const CLEANING_MODELS = new Map([
  ['roomba_670', ['iRobot Roomba 670 · Integrated Home Base', 'classic', '#343538', '#454648']],
  ['roomba_671', ['iRobot Roomba 671 Black', 'classic', '#202227', '#202225']],
  ['roomba_671_homebase_4648035', ['iRobot Roomba 671 Black · Home Base 4648035', 'classic', '#202227', '#202225']],
  ['roomba_675_black', ['iRobot Roomba 675 Black', 'classic', '#202227', '#202225']],
  ['roomba_675_black_homebase_4648035', ['iRobot Roomba 675 Black · Home Base 4648035', 'classic', '#202227', '#202225']],
  ['roomba_675_white', ['iRobot Roomba 675 White', 'classic', '#303135', '#e5e5e3']],
  ['roomba_675_white_homebase_4648035', ['iRobot Roomba 675 White · Home Base 4648035', 'classic', '#303135', '#e5e5e3']],
  ['roomba_676', ['iRobot Roomba 676', 'classic', '#343538', '#454648']],
  ['roomba_676_homebase_4648035', ['iRobot Roomba 676 · Home Base 4648035', 'classic', '#343538', '#454648']],
  ['roomba_677', ['iRobot Roomba 677 Silver', 'classic', '#292b30', '#b6b4b0']],
  ['roomba_677_homebase_4648035', ['iRobot Roomba 677 Silver · Home Base 4648035', 'classic', '#292b30', '#b6b4b0']],
  ['roomba_690', ['iRobot Roomba 690', 'classic', '#34363a', '#bfc4c8']],
  ['roomba_690_homebase_4648035', ['iRobot Roomba 690 · Home Base 4648035', 'classic', '#34363a', '#bfc4c8']],
  ['roomba_695', ['iRobot Roomba 695', 'classic', '#21242b', '#2e3440']],
  ['roomba_695_homebase_4648035', ['iRobot Roomba 695 · Home Base 4648035', 'classic', '#21242b', '#2e3440']],
  ['roomba_960', ['iRobot Roomba 960', 'classicCam', '#383a3d', '#a1a3a5']],
  ['roomba_960_homebase_4648035', ['iRobot Roomba 960 · Home Base 4648035', 'classicCam', '#383a3d', '#a1a3a5']],
  ['roomba_980', ['iRobot Roomba 980', 'classicCam', '#36383c', '#65594b']],
  ['roomba_980_homebase_4648035', ['iRobot Roomba 980 · Home Base 4648035', 'classicCam', '#36383c', '#65594b']],
  ['roomba_985', ['iRobot Roomba 985', 'classicCam', '#36383c', '#65594b']],
  ['roomba_985_homebase_4648035', ['iRobot Roomba 985 · Home Base 4648035', 'classicCam', '#36383c', '#65594b']],
  ['roomba_e5', ['iRobot Roomba e5', 'classic', '#24272b', '#373a40']],
  ['roomba_e5_homebase_4648035', ['iRobot Roomba e5 · Home Base 4648035', 'classic', '#24272b', '#373a40']],
  ['roomba_e6', ['iRobot Roomba e6', 'classic', '#24272b', '#b7ac99']],
  ['roomba_e6_homebase_4648035', ['iRobot Roomba e6 · Home Base 4648035', 'classic', '#24272b', '#b7ac99']],
  ['roomba_i5_plus', ['iRobot Roomba i5+', 'cloth', '#3e4246', '#74787a']],
  ['roomba_i7_plus', ['iRobot Roomba i7+', 'vision', '#232629', '#6e7278']],
  ['roomba_s9_plus', ['iRobot Roomba s9+', 'd', '#202328', '#a56e53']],
  ['roomba_j7_plus', ['iRobot Roomba j7+', 'frontCam', '#181a1d', '#9fa2a5']],
  ['roomba_j9_plus', ['iRobot Roomba j9+', 'frontCam', '#19191a', '#63564b']],
  ['roomba_combo_j7_plus', ['iRobot Roomba Combo j7+', 'arm', '#1c1e20', '#8e969a']],
  ['roomba_combo_10_max', ['iRobot Roomba Combo 10 Max', 'arm', '#282a2c', '#595c5d']],
  ['braava_m6_white', ['iRobot Braava jet m6 White', 'square', '#eef0f3', '#f9fafb']],
  ['braava_m6_black', ['iRobot Braava jet m6 Black', 'square', '#24272b', '#24272b']],
  ['braava_m6_graphite', ['iRobot Braava jet m6 Graphite', 'square', '#575b5e', '#55595e']],
  ['roomba_105_combo_black', ['iRobot Roomba 105 Combo Black · Charge Only', 'lidar', '#292c30', '#383b3f']],
  ['roomba_105_combo_white', ['iRobot Roomba 105 Combo White · Charge Only', 'lidar', '#e6e8eb', '#fbfcfc']],
  ['roomba_105_combo_autoempty_black', ['iRobot Roomba 105 Combo Black · AutoEmpty', 'lidar', '#292c30', '#383b3f']],
  ['roomba_105_vac_black', ['iRobot Roomba 105 Vac Black · Charge Only', 'lidar', '#292c30', '#383b3f']],
  ['roomba_105_vac_autoempty_black', ['iRobot Roomba 105 Vac Black · AutoEmpty', 'lidar', '#292c30', '#383b3f']],
  ['roomba_205_combo_white', ['iRobot Roomba 205 DustCompactor Combo White', 'dustcompact', '#e8eaec', '#f9fafb']],
  ['roomba_205_combo_black', ['iRobot Roomba 205 DustCompactor Combo Black', 'dustcompact', '#212325', '#343537']],
  ['roomba_205_vac_black', ['iRobot Roomba 205 DustCompactor Vac Black', 'dustcompact', '#212325', '#343537']],
  ['roomba_205_vac_white', ['iRobot Roomba 205 DustCompactor Vac White', 'dustcompact', '#e8eaec', '#f9fafb']],
  ['roomba_405_black', ['iRobot Roomba Plus 405 Combo Black', 'dual', '#242527', '#292c30']],
  ['roomba_405_white', ['iRobot Roomba Plus 405 Combo White', 'dual', '#e6e8eb', '#fbfcfc']],
  ['roomba_505_white', ['iRobot Roomba Plus 505 Combo White', 'dualPro', '#e6e8eb', '#fbfcfc']],
  ['roomba_505_black', ['iRobot Roomba Plus 505 Combo Black', 'dualPro', '#25272c', '#212327']],
  ['roomba_705_combo_white', ['iRobot Roomba Max 705 Combo White', 'rollerMax', '#e6e8eb', '#fbfcfc']],
  ['roomba_705_combo_black', ['iRobot Roomba Max 705 Combo Black', 'rollerMax', '#242527', '#323439']],
  ['roomba_705_vac_black', ['iRobot Roomba Max 705 Vac Black', 'lidar', '#25282c', '#2f3135']],
  ['roomba_705_vac_white', ['iRobot Roomba Max 705 Vac White', 'lidar', '#e6e8eb', '#fbfcfc']],
]);
const isIRobot = c => CLEANING_MODELS.has(c.model);
const cleaningModel = c => !String(c.image || '').trim() && isIRobot(c) ? c.model : null;
// These are product portraits. A HA mission phase cannot establish wheel motion,
// mop deployment, spray or tank contents. Only the external state marker pulses.
const irSeries = new Set(['roomba_690', 'roomba_960', 'roomba_980', 'roomba_e5', 'roomba_i5_plus', 'roomba_i7_plus', 'roomba_105_combo_black', 'roomba_205_combo_black', 'roomba_205_combo_white', 'roomba_405_black', 'roomba_405_white', 'roomba_505_black', 'roomba_505_white', 'roomba_705_vac_black', 'roomba_705_vac_white', 'roomba_705_combo_black', 'roomba_705_combo_white']);
for (const key of CLEANING_MODELS.keys()) if (/^roomba_(670|671|675|676|677|695|985|e6|105|205)(_|$)/.test(key) || key.endsWith('_homebase_4648035')) irSeries.add(key);
const iRobotPortraits = new Set([...irSeries,'roomba_s9_plus','roomba_j7_plus','roomba_j9_plus',
  'roomba_combo_j7_plus','roomba_combo_10_max','braava_m6_white','braava_m6_black','braava_m6_graphite']);

// Parallel projection. Stations represent the pictured bundle only.
// No station sensor, water level, charge light or wheel movement is inferred.
function seriesPortrait(model, defs, ramp, white) {
  const reportedFamily = model.split('_')[1], family = reportedFamily === '985' ? '980' : reportedFamily;
  const is = x => family === x;
  const classic600 = ['670','671','675','676','677','695'].includes(family);
  const legacy = classic600 || ['690','960','980','e5','e6','i5','i7'].includes(family);
  const max = is('705'), wood = max && model.includes('combo');
  const wash = is('405') || is('505');
  const homebase = model.endsWith('_homebase_4648035') || model === 'roomba_670', autoempty105 = is('105') && model.includes('_autoempty_');
  const charge105 = is('105') && !autoempty105;
  const charge205 = is('205');
  const dock = wash || max || is('i5') || is('i7') || homebase || charge105 || charge205 || autoempty105;
  const camera = is('505') || max, lidar = !legacy && !wood && !is('205');
  const hair = white ? '#aaa9a6' : '#101013', glint = white ? '#fff' : '#737379';
  const mats = `<defs>
    ${ramp('tank',['#333941','#738591','#52616c','#20252c'])}
    ${ramp('oak',white?['#dac5ad','#f8ecdd','#e5cdb4']:['#57433b','#927768','#69584e'])}
    ${ramp('graphite',['#222226','#68676a','#454549','#29292d'],'x2=".9" y2=".4"')}
    <radialGradient id="ir-bronze"><stop stop-color="#3c352c"/><stop offset=".65" stop-color="#83725f"/><stop offset="1" stop-color="#231e1a"/></radialGradient>
    <pattern id="ir-weave" width="1.4" height="1.4" patternUnits="userSpaceOnUse"><path d="M0 0L1 1" stroke="#fff" opacity=".35" stroke-width=".5"/></pattern>
    <pattern id="ir-grain" width="60" height="6" patternUnits="userSpaceOnUse"><path d="M0 1q21 1 60 0M0 2h35l25 1M0 5q24 -1 60 0" stroke="#422413" fill="none" opacity=".18" stroke-width=".42"/></pattern>
  </defs>`;
  const station = homebase ? `<g class="ir-base" data-station="${model==='roomba_670'?'integrated-home-base':'4648035'}">
    <defs><linearGradient id="ir-hb"><stop stop-color="#353537"/><stop offset=".5" stop-color="#525355"/><stop offset="1" stop-color="#29292b"/></linearGradient></defs>
    <ellipse cy="50" rx="47" ry="5" opacity=".17"/>
    <path d="M-35 -11H35L44 31Q44 49 0 51T-44 31Z" fill="#38383a" stroke="#242427"/>
    <path d="M-29 -7h58l8 37q0 12-37 16T-37 30Z" fill="#555557" stroke="#414145"/>
    <rect x="-34" y="-34" width="68" height="47" rx="9" fill="url(#ir-hb)" stroke="#27272a"/>
    <ellipse cy="-34" rx="34" ry="8" fill="#4a4a4c" stroke="#303033"/>
    <rect x="-12" y="-31" width="18" height="8" rx="3" fill="#171719"/>
    <ellipse cx="9" cy="-42" rx="6" ry="2.8" fill="#1a1a1b"/><rect x="3" y="-44" width="12" height="2" rx="1" fill="#323234"/>
    ${[-22,22].map(x=>`<rect x="${x-3}" y="24" width="6" height="3" rx=".7" fill="#aaa9a7"/>`).join('')}
  </g>` : charge105 ? `<g class="ir-base" data-station="ADU-N1">
    <defs><linearGradient id="ir-adu"><stop stop-color="#232326"/><stop offset=".2" stop-color="#414143"/><stop offset=".8" stop-color="#1b1b1e"/><stop offset="1" stop-color="#353537"/></linearGradient></defs>
    <path d="M-29 -31L-24 -36L25 -36L30 -31V12H-29Z" fill="url(#ir-adu)" stroke="#111113"/>
    <path d="M-29 -31L-24 -36H25L30 -31Q0 -24 -29 -31Z" fill="#454547" stroke="#272729"/>
    <path d="M-28 6H29V12Q0 16 -28 12Z" fill="#202023"/>
    ${[-16,16].map(x=>`<rect x="${x-3}" y="-13" width="6" height="8" rx="1" fill="#535356" stroke="#202023"/><path d="M${x-2} -12v6" stroke="#919193" stroke-width=".8"/>`).join('')}
  </g>` : charge205 ? `<g class="ir-base" data-station="ADT-N1">
    <ellipse cy="49" rx="45" ry="4" opacity=".13"/>
    <path d="M-35 -1H35L43 40Q43 46 37 46H-37Q-43 46-43 40Z" fill="${white?'#eeefef':'#353537'}" stroke="${white?'#a5a6a8':'#222225'}"/>
    <path d="M-35 -25L-29 -29H29L35 -25V16H-35Z" fill="${white?'#eceeed':'#1d1d1f'}" stroke="${white?'#aaaeb0':'#0c0c0e'}"/>
    <path d="M-35 -25L-29 -29H29L35 -25V-18H-35Z" fill="${white?'#fafafa':'#3b3b3d'}"/>
    <path d="M-30 -16H30V12H-30Z" fill="#101012"/>
    ${[-21,21].map(x=>`<path d="M${x-6} 13h12v16h-12Z" fill="${white?'#d9dad9':'#242426'}"/><rect x="${x-2.5}" y="19" width="5" height="3" rx=".8" fill="#a0a0a1"/>`).join('')}
  </g>` : autoempty105 ? `<g class="ir-base" data-station="ADV-N2">
    <defs><linearGradient id="ir-adv"><stop stop-color="#29292d"/><stop offset=".19" stop-color="#4f4f50"/><stop offset=".72" stop-color="#28282b"/><stop offset="1" stop-color="#151518"/></linearGradient></defs>
    <path d="M-33 5h66l8 42q-40 8-82 0Z" fill="#2c2c2f" stroke="#161619"/>
    <rect x="-32" y="-56" width="64" height="82" rx="6" fill="url(#ir-adv)" stroke="#161619"/>
    <path d="M-31 -52q31-12 62 0v5H-31Z" fill="#444449"/>
    <path d="M-30-10H30V12Q0 15-30 12Z" fill="#121214"/>
    <rect x="-22" y="12" width="44" height="13" rx="3" fill="#111113" stroke="#454548"/>
    <path d="M-22 -49v33M23 -49v33" stroke="#6b6b6c" stroke-width=".6" opacity=".5"/>
  </g>` : is('i7') ? `<g class="ir-base" data-station="I755840">
    <defs><linearGradient id="ir-i7-base"><stop stop-color="#191a1c"/><stop offset=".24" stop-color="#515153"/><stop offset=".8" stop-color="#303033"/><stop offset="1" stop-color="#121214"/></linearGradient></defs>
    <ellipse cy="52" rx="47" ry="5" opacity=".14"/>
    <path d="M-29 1H29L42 43Q0 57 -42 43Z" fill="#242426" stroke="#171719"/>
    <path d="M-29 -55L-20 -60H26L32 -55V35H-29Z" fill="url(#ir-i7-base)" stroke="#151517"/>
    <path d="M-29 -55L-20 -60H26L32 -55Z" fill="#4c4c4e"/>
    <rect x="-28" y="-53" width="51" height="40" rx="3" fill="#303033" stroke="#222224"/>
    <rect x="-21" y="-51" width="17" height="2" rx=".5" fill="#111113"/>
    <circle cx="-3" cy="-44" r="2.5" fill="#18181a" stroke="#555557" stroke-width=".8"/>
    <rect x="-28" y="-7" width="51" height="15" rx="1" fill="#222225" stroke="#121214"/>
    <path d="M-7 -4v6" stroke="#b8b9ba" stroke-width="1.2" opacity=".7"/>
    <path d="M24-4H30V17H24Z" fill="url(#ir-perfs)" opacity=".72"/>
    <path d="M-24 11H23V33H-24Z" fill="#111113"/><path d="M-24 24h47l8 13h-63Z" fill="#252527"/>
  </g>` : is('i5') ? `<g class="ir-base" data-station="I555020">
    <defs>
      <linearGradient id="ir-i5-face"><stop stop-color="#353333"/><stop offset=".18" stop-color="#5d5957"/><stop offset=".62" stop-color="#413f40"/><stop offset="1" stop-color="#282628"/></linearGradient>
      <linearGradient id="ir-i5-tab"><stop stop-color="#ab6237"/><stop offset=".3" stop-color="#ffd097"/><stop offset="1" stop-color="#a3613f"/></linearGradient>
    </defs>
    <ellipse cy="48" rx="51" ry="8" fill="#181519" opacity=".17"/>
    <path d="M-42 9H42L45 42Q42 55 0 55T-45 42Z" fill="url(#ir-skin)" stroke="#141317"/>
    <path d="M-39 -10H39V27H-39Z" fill="#19181a"/><path d="M-34 0H34V19H-34Z" fill="#090809"/>
    <path d="M-47 -47L-38 -53H40L47 -47V1L39 5H-41L-47 1Z" fill="#242326"/>
    <path d="M-47 -47L-38 -53H40L47 -47Z" fill="#625f5d"/>
    <rect x="-47" y="-47" width="89" height="49" rx="1.4" fill="url(#ir-i5-face)"/>
    ${Array.from({length:39},(_,i)=>`<path d="M${-45+2.23*i} -45v46" stroke="#131115" stroke-width="1" opacity=".78"/><path d="M${-44.4+2.23*i} -45v46" stroke="#ddd5cf" stroke-width=".4" opacity=".42"/>`).join('')}
    <path d="M-15 -47H10L8 -43H-13Z" fill="#121113"/><rect x="-10" y="-46.7" width="15" height="2.1" rx=".6" fill="url(#ir-i5-tab)"/>
  </g>` : `<g class="ir-base">
    <ellipse cy="48" rx="48" ry="7" fill="#15141a" opacity=".18"/>
    <path d="M-41 1h82v35Q40 55 0 55T-41 36Z" fill="url(#ir-skin)" stroke="${hair}"/>
    <path d="M-38 4h76v31Q38 51 0 51T-38 35Z" fill="url(#ir-lip)"/>
    <g transform="translate(0 ${max&&!wood?9:0}) scale(${max&&!wood?'.86 .84':'1'})">
      <rect x="-41" y="-54" width="82" height="73" rx="${wash||wood?3:8}" fill="url(#ir-skin)" stroke="${hair}" stroke-width=".7"/>
      <path d="M-40 -47Q-41 -56 -33 -57Q0 -61 34 -57Q41 -56 40 -47Q0 -43 -40 -47Z" fill="url(#ir-top)" stroke="${hair}" stroke-width=".55"/>
      <rect x="-37" y="-7" width="74" height="28" rx="4" fill="#0d0c0e"/>
      <rect x="-39" y="-46" width="78" height="46" rx="3" fill="${wood?'url(#ir-oak)':'url(#ir-top)'}" stroke="${hair}" stroke-width=".7"/>
      ${wood?' <rect x="-39" y="-46" width="78" height="46" rx="3" fill="url(#ir-grain)"/>':
        wash?`<path d="M-40 -47Q0 -44 40 -47V-25Q0 -22 -40 -25Z" fill="url(#ir-tank)" opacity="${white ? .38 : .84}"/>
          <path d="M-35 -46v20M3 -46v21M32 -46v20" stroke="#fff" opacity=".25" stroke-width="2"/>
          <path d="M0 -45v21M-32 -53h15M17 -53h15" stroke="${hair}" stroke-width="2"/>
          <rect x="38" y="-21" width="2" height="8" rx="1" fill="${is('505')?'#b37655':glint}"/>`:
        `<path d="M-33 -45h66M-28 -43h56" stroke="${glint}" stroke-width=".6"/><rect x="-6" y="-46" width="12" height="1.7" rx=".8" fill="${hair}"/>`}
    </g></g>`;
  const panel = is('960')||is('980')||is('i7');
  const inset = panel;
  const white675 = is('675') && model.includes('_white');
  const classicPaint = is('677')?['#aaa8a5','#d0ceca','#979693']:is('695')?['#171b24','#384047','#20242c']:is('670')||is('676')?['#323435','#555758','#282a2c']:white675?['#c7c8c9','#f3f3f0','#d8d9d5']:['#17181a','#333437','#1c1d20'];
  const classicTop = `<g>
    <defs>${ramp('classic-paint',classicPaint,'x2="1" y2="1"')}${ramp('classic-center',['#18191b','#3a3d41','#1b1c1e'],'x2=".8" y2="1"')}</defs>
    <circle r="51" fill="url(#ir-classic-paint)" stroke="#202124" stroke-width="1.4"/>
    <path d="M-35-23Q0-62 35-23Q38-20 35-17L30-16Q0-49-30-16L-35-17Q-38-20-35-23Z" fill="url(#ir-edge)" stroke="#161719" stroke-width=".9"/>
    <circle r="24.5" fill="url(#ir-classic-center)" stroke="${white675?'#baaa4c':'#202124'}" stroke-width="1"/>
    <circle r="9" fill="#a7a8a7" stroke="#09090b" stroke-width=".8"/>
    <circle r="6.5" fill="#c7c8c6" stroke="#85a449" stroke-width="1.3"/>
    <text y="1" font-size="3" text-anchor="middle" fill="#7f984d">CLEAN</text>
    <path d="M-13 31h26" stroke="${white675?'#4a4a4a':'#b3b4b4'}" stroke-width="1.5" opacity=".8"/>
    <circle cy="43" r="4.8" fill="url(#ir-edge)" stroke="#17181a"/>
    <circle cy="-52" r="4" fill="url(#ir-edge)" stroke="#0e0e11"/>
  </g>`;
  const e6Top = `<g>
    <defs>${ramp('e6-ring',['#8b8374','#cfc4ae','#a99b88','#c3b9a8'],'x2=".8" y2="1"')}</defs>
    <circle r="51" fill="url(#ir-e6-ring)" stroke="#181a1c" stroke-width="2"/>
    <circle r="36.5" fill="url(#ir-graphite)" stroke="#29292c"/>
    <path d="M-24 -24Q0-34 24-24" fill="none" stroke="#151517" stroke-width="3"/>
    <circle r="6.5" fill="#b6b6b8" stroke="#727276"/>
    <circle cx="-13" r="2.1" fill="#58585b"/><circle cx="13" r="2.1" fill="#58585b"/>
    <path d="M-11 22h22" stroke="#b8b8b8" stroke-width="1.6" opacity=".8"/>
    <circle cy="-52" r="4" fill="url(#ir-edge)" stroke="#0e0e11"/>
  </g>`;
  const finish = is('980')?'bronze':is('i7')?'graphite':is('i5')||is('e5')||is('960')||is('690')?'disc':'top';
  const classic = `<circle r="51" fill="url(#ir-${finish})" stroke="#090909" stroke-width="1.5"/>
    ${is('i5')?'<circle r="49" fill="url(#ir-weave)"/>':''}
    ${is('i5')?'<circle r="35" fill="url(#ir-graphite)"/><circle r="33" fill="none" stroke="#fff" stroke-opacity=".13"/>':inset?`<path d="M-22 -46Q0 -55 22 -46V7a22 22 0 0 1 -44 0Z" fill="url(#ir-lip)" stroke="#ddd" stroke-opacity=".43"/>
      <path d="M-22 -30h44" stroke="#000" stroke-width="3"/>`:
    `<circle r="35" fill="url(#ir-edge)"/>${is('690')?'<path d="M-38 -15Q0 -71 38 -15L31 -15Q0 -52 -31 -15Z" fill="#bfbfc1" stroke="#57575a"/><path d="M-19 -29Q0 -40 19 -29" fill="none" stroke="#8ba847"/>':'<circle r="28" fill="#202023"/><path d="M-26 -11h52" stroke="#0a0a0c"/>'}`}
    ${panel?`<path d="M-16 3H16L10 20H-10Z" fill="url(#ir-edge)" stroke="#101013"/><rect x="-8" y="7" width="16" height="10" rx="3" fill="url(#ir-eye)"/>`:''}
    <g transform="translate(0 ${inset?-15:0})"><circle r="7" fill="${is('i7')?'#131316':'url(#ir-disc)'}" stroke="#090909"/><circle r="5.8" stroke="#eee" stroke-opacity=".65" fill="none" stroke-width=".6"/>
      <circle cx="13" r="2.2" fill="#49494c"/><circle cx="-13" r="2.2" fill="#49494c"/></g>
    <circle cy="-52" r="4" fill="url(#ir-edge)" stroke="#0e0e11"/>`;
  const modern = `<circle r="53" fill="url(#ir-top)" stroke="${hair}"/>
    ${wood?'<path d="M-48 -22A53 53 0 0 1 -11 -52V-22Z" fill="url(#ir-disc)"/>':''}
    <path d="M-48 -22H48A53 53 0 0 0 -48 -22" opacity="${wood ? .42 : 1}" fill="${white?'#f4f4f3':'#141416'}"/>
    <path d="M-48 -22H48M-48 21H48" fill="none" stroke="${hair}"/>
    ${is('205')?`<path d="M-30 -22v65M30 -22v65" stroke="${hair}"/><rect x="-11" y="6" width="22" height="5" fill="url(#ir-disc)" stroke="${hair}"/>`:''}
    <rect x="-36" y="-24" width="15" height="4" rx="2" fill="url(#ir-disc)"/>
    ${lidar?`<ellipse cy="3" rx="15" ry="16" opacity=".23"/>
      <path d="M-13 -15H13V-2A13 13 0 1 1 -13 -2Z" fill="url(#ir-edge)"/>
      <circle cy="-15" r="13" fill="url(#ir-top)" stroke="${glint}" stroke-width=".8"/>`:''}`;
  return `${defs}${mats}<g class="ir-portrait${dock?' ir-pair':''}">${dock?station:''}
    <g class="ir-unit"><ellipse cy="35" rx="53" ry="9" fill="#06060a" opacity=".19"/>
      <path d="M-55 -9H55V10C55 50 -55 50 -55 10Z" fill="url(#ir-skin)" stroke="${hair}"/>
      <path d="M-54 8C-52 44 52 44 54 8" fill="none" stroke="${hair}" stroke-width="1.5"/>
      <path d="M-46 9v16M46 9v16" stroke="${hair}"/>
      <path d="M-45 11l15 7v10l-15 -6Z" fill="url(#ir-fins)" opacity=".67"/>
      ${is('105') && !model.includes('_vac_')?`<path d="M-36 15Q0 30 36 15V28Q0 44 -36 28Z" fill="url(#ir-tank)" stroke="#151619"/>
        <path d="M-35 17Q0 31 35 17V27Q0 41 -35 27Z" fill="#60949e" opacity=".52"/>
        <path d="M-33 19Q-29 28 -33 28M32 18V27M-22 30Q0 36 24 29" fill="none" stroke="#a1cbd2" opacity=".55"/>
        <rect x="-8" y="21" width="16" height="5" rx="1" fill="#95a858" stroke="#454742"/>`:is('205')?`<path d="M-53 8Q0 22 53 8V15Q0 32 -53 15Z" fill="${white?'#161719':'#101012'}"/>
        <rect x="-40" y="18" width="7" height="5" rx="1.2" fill="#18181b"/><rect x="33" y="18" width="7" height="5" rx="1.2" fill="#18181b"/>
        ${model.includes('_combo_')?'<path d="M-34 27Q0 39 34 27" fill="none" stroke="#68919a" stroke-width="3" opacity=".65"/>':''}`:camera?`<rect x="-16" y="20" width="32" height="13" rx="4" fill="#09090b" stroke="${glint}" stroke-width=".6"/>
        <circle cy="26" r="5" fill="url(#ir-eye)"/><path d="M-13 23h7M6 23h7" stroke="#53535a"/>`:
        !legacy?`<path d="M-13 23q13 2 26 0v7q-13 2 -26 0Z" fill="#121214"/>`:''}
      <g transform="translate(0 -9) scale(1 .545)"><circle r="55" fill="url(#ir-${legacy?'edge':'skin'})" stroke="${hair}"/>
        ${classic600?classicTop:is('e6')?e6Top:legacy?classic:modern}
        <path d="M-53 -4A53 53 0 0 0 53 -4" stroke="#fff" stroke-opacity=".26" fill="none"/>
      </g>
    </g><ellipse class="ir-activity" cy="47" rx="46" ry="5" fill="none" stroke="var(--cc)" stroke-width="1.2"/>
  </g>`;
}

function iRobotPortrait(model) {
  const mop = model.startsWith('braava'), white = model.includes('_white');
  const s9 = model === 'roomba_s9_plus', j9 = model === 'roomba_j9_plus';
  const max = model === 'roomba_combo_10_max', combo = model === 'roomba_combo_j7_plus' || max;
  const copper = s9 || model === 'braava_m6_black';
  const ramp = (id, stops, attrs='') => `<linearGradient id="ir-${id}" ${attrs}>${stops.map((v,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const darkClassicBumper = model.startsWith('roomba_675_white');
  const defs = `<defs>
    ${ramp('skin',white&&!darkClassicBumper?['#bdbdbd','#fbfaf9','#ececea','#fff','#bbb']:['#111114','#373739','#202023','#2d2c2f','#101012'])}
    ${ramp('top',white?['#e7e6e5','#fff','#d6d6d6']:['#424245','#242427','#111113'],'x2=".5" y2="1"')}
    ${ramp('edge',['#17171b','#47474a','#1e1e20','#0f0f11'])}
    ${ramp('lip',['#151517','#38383b','#202025'],'x2=".1" y2="1"')}
    ${ramp('disc',copper?['#83573f','#d3a583','#af8669','#d5ac8b','#88664e']:j9?['#59534d','#baafa0','#80786f','#cbc0ae','#635c53']:max||model.endsWith('graphite')?['#343437','#727274','#414145','#66666a','#29292d']:['#626368','#c7c7cb','#89898c','#d1d2d4','#696a70'],'x2=".87" y2=".35"')}
    <radialGradient id="ir-eye" cx=".33" cy=".27"><stop stop-color="#e0f4fa"/><stop offset=".27" stop-color="#3f545b"/><stop offset=".6" stop-color="#0a0b11"/><stop offset="1" stop-color="#292932"/></radialGradient>
    <pattern id="ir-perfs" width="2.5" height="3" patternUnits="userSpaceOnUse"><circle cx=".6" cy=".7" r=".57"/><circle cx="1.9" cy="2.2" r=".57"/></pattern>
    <pattern id="ir-fins" width="1.8" height="1" patternUnits="userSpaceOnUse"><path d="M.4 0v1" stroke="#09090b" stroke-width=".6"/></pattern>
  </defs>`;
  if (irSeries.has(model)) return seriesPortrait(model, defs, ramp, white);
  const disc = (y,r) => `<g transform="translate(0 ${y}) scale(1 .54)">
    <circle r="${r+.8}" fill="#131316"/><circle r="${r}" fill="url(#ir-disc)"/>
    ${Array.from({length:14},(_,i)=>`<circle r="${r-i*.83}" fill="none" stroke="#fff" stroke-opacity=".09" stroke-width=".3"/>`).join('')}
    <path d="M0 0L${-r*.72} ${-r*.68}A${r} ${r} 0 0 1 ${-r*.36} ${-r*.93}Z M0 0L${r*.71} ${r*.7}A${r} ${r} 0 0 1 ${r*.36} ${r*.93}Z" fill="#fff" opacity=".12"/>
    <circle r="4.2" fill="#17171a"/><path d="M-1 2l.8-2M.3-2h.2" stroke="#eee" stroke-width="1.2" stroke-linecap="round"/>
  </g>`;
  const m6 = `<path d="M-53-11L-57 28Q-57 41-44 42H44Q57 41 57 28L53-11Z" fill="#19191b"/>
    <path d="M-49-27H49L57 19V29Q57 37 45 37H-45Q-57 37-57 29V19Z" fill="url(#ir-skin)" stroke="#727275" stroke-width=".5"/>
    <path d="M-41-37H41Q49-37 50-29L57 14Q57 23 46 23H-46Q-57 23-57 14L-50-29Q-49-37-41-37Z" fill="url(#ir-top)" stroke="#919195" stroke-width=".48"/>
    <path d="M-46-13L-49 5Q-49 12-40 12H40Q49 12 49 5L46-13" fill="none" stroke="#111" stroke-width="1.4"/>
    <ellipse cy="-11" rx="40" ry="22" fill="${white?'#d5d4d2':'#141416'}"/>
    ${disc(-7,31)}
    <ellipse cy="-29" rx="4" ry="2.6" fill="url(#ir-eye)"/>
    <rect x="-5" y="9" width="10" height="3" rx="1" fill="#818181"/>
    <ellipse cx="37" cy="5" rx="6" ry="3.2" stroke="#929195" stroke-width=".45" fill="none"/>
    <text x="37" y="5.7" text-anchor="middle" font-size="2" fill="#aaa">CLEAN</text>
    <rect x="-16" y="15" width="32" height="7" rx="3.5" fill="#08090d"/>
    <ellipse cy="18.5" rx="4.5" ry="2.8" fill="#bbb"/><circle cy="18.5" r="1.8" fill="#18191b"/>
    <rect x="-5" y="31" width="10" height="10" rx="2" fill="#3f3e40"/>`;
  const dBody = `<path d="M-54-26H54V11C54 54-54 54-54 11Z" fill="url(#ir-skin)"/>
    <path d="M-54-29Q-54-35-47-35H47Q54-35 54-29V-8C54 38-54 38-54-8Z" fill="url(#ir-top)" stroke="#151518" stroke-width="1"/>
    <path d="M-50 5Q0 50 50 5V16Q0 65-50 16Z" fill="url(#ir-perfs)"/>
    <ellipse cy="-8" rx="41" ry="23" fill="#121214"/>${disc(-5,33)}
    <ellipse cy="-29" rx="5" ry="3" fill="url(#ir-eye)"/>
    <ellipse cx="42" cy="-28" rx="6" ry="3.5" fill="#131315" stroke="#5f5f62" stroke-width=".45"/>
    <text x="42" y="-27" fill="#aaa" font-size="2.3" text-anchor="middle">CLEAN</text>
    <path d="M-54-16Q-48-21-45-34M54-16Q48-21 45-34" stroke="#0d0d10" fill="none"/>`;
  const round = `<path d="M-59-9H59V10C59 53-59 53-59 10Z" fill="url(#ir-skin)" stroke="#0e0e11" stroke-width=".8"/>
    <ellipse cy="-9" rx="59" ry="32" fill="url(#ir-top)" stroke="#0d0d0e"/>
    <ellipse cy="-9" rx="54" ry="29" stroke="#57575b" stroke-width=".47" fill="none"/>
    ${combo?`<path d="M-53-14Q-48-42 0-39Q48-42 53-14L46-11Q4-27-46-11Z" fill="#121214" stroke="#55555b" stroke-width=".6"/>
      <path d="M-42-22Q0-38 42-22" fill="none" stroke="#39393d" stroke-width="3"/>`:''}
    ${disc(-7,combo?35:39)}
    <ellipse cx="20" cy="-22" rx="6.7" ry="3.6" fill="#29292a" stroke="#bfbfbf" stroke-width=".58"/>
    <path d="M-58 11C-49 47 49 47 58 11" fill="none" stroke="#0c0c0e" stroke-width=".8"/>
    ${max ? `<g class="ir-front"><rect x="-15" y="24" width="30" height="11" rx="4" fill="#0a0a0c" stroke="#45454a" stroke-width=".4"/>
      <rect x="-13" y="25" width="16" height="9" rx="3" fill="url(#ir-edge)"/>
      <circle cx="7" cy="29.5" r="3.6" fill="url(#ir-eye)"/></g>` : `<g class="ir-front"><rect x="-10" y="22" width="20" height="14" rx="3" fill="#0a0a0b" stroke="#5d5c60" stroke-width=".6"/>
      <rect x="-6" y="24" width="12" height="10" rx="1" fill="#9c9b9b"/><circle cy="29" r="4.4" fill="url(#ir-eye)"/></g>`}
    <rect x="-53" y="9" width="12" height="6" rx="2" fill="#09090a" transform="rotate(18 -53 9)"/>
    <path d="M45 10v15" stroke="#121214" stroke-width="1.4"/>`;
  const base = mop ? `<g data-station="ADD-N1">
    <defs><linearGradient id="ir-m6-dock"><stop stop-color="${white?'#d4d4d5':'#19191a'}"/><stop offset=".45" stop-color="${white?'#fff':'#353538'}"/><stop offset="1" stop-color="${white?'#d5d6d5':'#1e1e20'}"/></linearGradient></defs>
    <path d="M-42-14H42L56 41Q56 52 45 52H-45Q-56 52-56 41Z" fill="url(#ir-m6-dock)" stroke="${white?'#b2b6b9':'#111114'}"/>
    <rect x="-41" y="-44" width="82" height="37" rx="3" fill="url(#ir-m6-dock)" stroke="${white?'#a9abab':'#161619'}"/>
    <rect x="-40" y="-36" width="80" height="16" rx="1.5" fill="#101113"/>
    <path d="M-36 -7H36" stroke="${white?'#bbb':'#424245'}" stroke-width=".7"/>
    ${[-19,19].map(x=>`<rect x="${x-4}" y="-5" width="8" height="5" rx="1" fill="${white?'#bfc0bf':'#18181b'}"/><path d="M${x-2}-4h4" stroke="#a4a5a4" stroke-width="1"/>`).join('')}
    ${[23,31,39].map((y,i)=>[-29,-14,0,14,29].slice(i===2?1:0,i===2?4:5).map(x=>`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="1.1" fill="${white?'#c4c4c4':'#151517'}"/>`).join('')).join('')}
  </g>` : s9 ?
    `<path d="M-20-52L20-57L32-54V26L20 35H-20Z" fill="url(#ir-lip)"/>
    <rect x="-24" y="-54" width="44" height="83" rx="4" fill="url(#ir-edge)" stroke="#131317"/>
    <path d="M-24-13H20L32-16" fill="none" stroke="#c19e78" stroke-width="1.6"/>
    <path d="M21-10L31-13V10L21 14Z" fill="url(#ir-perfs)"/>
    <circle cx="-3" cy="-44" r="2" fill="#09090b"/><path d="M-4-6V1" stroke="#999" stroke-width="1.3"/>` :
    `<g transform="scale(${max?1.05:j9?.84:1} 1)">
      <path d="M-49-50L-36-55H57V24L46 34H-49Z" fill="url(#ir-lip)"/>
      <rect x="-50" y="-51" width="98" height="85" rx="2" fill="url(#ir-edge)"/>
      <rect x="-49" y="-49" width="96" height="${max?56:48}" rx="2" fill="url(#ir-fins)" opacity=".64"/>
      <path d="M-49-48H47" stroke="#555559" stroke-width=".5"/>
      ${max?`<path d="M-1-48V7" stroke="#090909" stroke-width="2"/>
        ${[-44,4].map(x=>`<rect x="${x}" y="-42" width="39" height="17" rx="2" fill="#444447" stroke="#717174" stroke-width=".55"/><path d="M${x+1}-34h37" stroke="#aaa" opacity=".47" stroke-width="1.5"/>`).join('')}
        <path d="M48-44h3v10h-3" fill="#b56738"/>
        <path d="M-43-41h37l-29 13h-8ZM5-41h37L16-28H5Z" fill="#fff" opacity=".12"/>
        <path d="M-42-41h35m13 0h35" stroke="#b6b6b7" stroke-width=".7"/>`:'<path d="M-10-50H7L5-47H-9Z" fill="#c98b5f"/>'}
      <rect x="-46" y="${max?7:0}" width="90" height="28" fill="#101012"/>
      <rect x="-4" y="${max?9:2}" width="7" height="6" fill="#29292d"/>
    </g>`;
  const dockKnown = true; // All three m6 finishes now have exact OEM dock references.
  return `${defs}<g${mop?' data-m6=""':''} class="ir-portrait${dockKnown?' ir-pair':''}">
    ${dockKnown?`<g class="ir-base">${base}<ellipse cy="48" rx="49" ry="6" fill="#000" opacity=".14"/></g>`:''}
    <g class="ir-unit"><ellipse cy="39" rx="52" ry="6" fill="#101015" opacity=".12"/>${mop?m6:s9?dBody:round}</g>
    <ellipse class="ir-activity" cy="47" rx="46" ry="5" fill="none" stroke="var(--cc)" stroke-width="1.2"/>
  </g>`;
}

// Straight-on robot front elevations. Product colours and package identities
// remain the exact existing model map. Never render the angled rear reservoir
// as a front feature; only documented static bumper/sensor details are shown.
function iRobotFrontPortrait(model) {
  const [label,shape,body,accent]=CLEANING_MODELS.get(model), family=model.split('_')[1], mop=shape==='square', d=shape==='d';
  const new105=family==='105',new205=family==='205',plus405=family==='405',plus505=family==='505',max705=family==='705',maxCombo=max705&&model.includes('_combo_');
  const modern=new105||new205||plus405||plus505||max705, camera=shape==='frontCam'||shape==='arm'||plus505||max705;
  const raised=new105||plus405||plus505||(max705&&!maxCombo), classic=!modern&&!camera&&!mop;
  const white=model.includes('_white'), darkWhite=model.startsWith('roomba_675_white'), shell=white&&!darkWhite?'#f1f2f2':body, dark=white&&!darkWhite?'#b4b8ba':'#151619';
  const width=mop?108:d?110:116,x=-width/2,top=-12,bottom=20;
  const station = model==='roomba_670'?'integrated-home-base':model.endsWith('_homebase_4648035')?'4648035':new105?(model.includes('_autoempty_')?'ADV-N2':'ADU-N1'):new205?'ADT-N1':mop?'ADD-N1':family==='i5'?'I555020':family==='i7'?'I755840':d?'s9-cleanbase':model==='roomba_combo_10_max'?'10max-autowash':model==='roomba_combo_j7_plus'?'combo-j7-cleanbase':family==='j7'?'j7-cleanbase':family==='j9'?'j9-cleanbase':plus405?'405-autowash':plus505?'505-autowash':max705?(maxCombo?'705-combo-autowash':'705-vac-autoempty'):null;
  const coded=['integrated-home-base','4648035','ADV-N2','ADU-N1','ADT-N1','ADD-N1','I555020','I755840'].includes(station);
  const legacyDock=station==='integrated-home-base'||station==='4648035', chargeOnly=station==='ADU-N1'||station==='ADT-N1', wash=plus405||plus505||station==='10max-autowash', timber=maxCombo;
  const shortTower=['j7-cleanbase','j9-cleanbase','combo-j7-cleanbase','I555020'].includes(station);
  const stationWhite=(mop||new205||plus405||plus505||max705)&&white;
  const dw=legacyDock?44:chargeOnly?38:mop?82:station==='I755840'?63:station==='ADV-N2'?72:station==='s9-cleanbase'?65:shortTower?84:wash||timber?94:78;
  const dh=legacyDock?34:chargeOnly?31:mop?40:station==='I755840'?108:station==='ADV-N2'?93:station==='s9-cleanbase'?108:shortTower?73:wash||timber?110:95;
  const dx=-dw/2,dy=43-dh, dockColor=stationWhite?'#e8ebed':'#282a2e', dockEdge=stationWhite?'#b6babd':'#141619';
  const ramp=(id,stops)=>`<linearGradient id="${id}">${stops.map((v,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  return `<defs>${ramp('irf-shell',[dark,shell,darkWhite?'#393b3d':white?'#fff':accent,shell,dark])}${ramp('irf-dock',[dockEdge,dockColor,stationWhite?'#fff':'#414348',dockColor,dockEdge])}${ramp('irf-wood',stationWhite?['#b5a18a','#e2d1b9','#c4b196']:['#59433a','#90745b','#473529'])}<radialGradient id="irf-lens"><stop stop-color="#95a2b1"/><stop offset=".4" stop-color="#404750"/><stop offset="1" stop-color="#090a0c"/></radialGradient></defs>
  <g class="ir-portrait ir-front-elevation${station?' ir-pair':''}"${mop?' data-m6=""':''}>
    ${station?`<g class="ir-base ir-front-base" data-station-family="${station}"${coded?` data-station="${station}"`:''} aria-label="Configured station front; not station telemetry">
      <ellipse cy="44" rx="${dw*.58}" ry="3" fill="#101114" opacity=".2"/>
      ${legacyDock||chargeOnly||mop?`<rect x="${dx-6}" y="39" width="${dw+12}" height="4.5" rx="1.1" fill="${dockColor}" stroke="${dockEdge}" stroke-width=".55"/>`:''}
      <rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="${legacyDock?8:chargeOnly?2.2:shortTower?3:4}" fill="url(#irf-dock)" stroke="${dockEdge}" stroke-width=".75"/>
      ${legacyDock?`<path d="M${dx+4} ${dy+7}H${-dx-4}" stroke="#777a7d" stroke-width=".7"/><circle cx="0" cy="${dy+7}" r="3" fill="#0c0d10" stroke="#585a5d" stroke-width=".6"/>`:chargeOnly?`<rect x="${dx+3}" y="${dy+4}" width="${dw-6}" height="${dh-7}" rx="1.6" fill="${stationWhite?'#25282b':'#101113'}"/><path d="M-8 ${dy+dh-5}h5m6 0h5" stroke="#aaa" stroke-width="1.6"/>`:mop?`<rect x="${dx+5}" y="${dy+9}" width="${dw-10}" height="${dh-15}" rx="2.2" fill="${stationWhite?'#d8dbdf':'#1a1c20'}"/><path d="M-9 ${dy+dh-7}h6m6 0h6" stroke="#96999c" stroke-width="1.4"/>`:`
        <path d="M${dx+2} ${dy+9}H${-dx-2}" stroke="${dockEdge}" stroke-width=".8"/>
        ${timber?`<rect x="${dx+2}" y="${dy+10}" width="${dw-4}" height="${dh*.55}" rx="2" fill="url(#irf-wood)"/><g stroke="#372a23" stroke-opacity=".4" stroke-width=".44">${Array.from({length:10},(_,i)=>`<path d="M${dx+4} ${dy+14+i*4}H${-dx-4}"/>`).join('')}</g>`:wash?`<rect x="${dx+4}" y="${dy+9}" width="${dw-8}" height="${dh*.45}" rx="2" fill="${station==='10max-autowash'?'#1d2126':stationWhite?'#c9cdd0':'#3a4249'}"/><rect x="${dx+6}" y="${dy+12}" width="${dw/2-8}" height="18" rx="1.6" fill="${stationWhite?'#aab6bd':'#545d66'}"/><rect x="2" y="${dy+12}" width="${dw/2-8}" height="18" rx="1.6" fill="${stationWhite?'#aab6bd':'#545d66'}"/><path d="M0 ${dy+11}v${dh*.4}" stroke="${dockEdge}" stroke-width="1"/>`:`${station==='s9-cleanbase'?`<path d="M${dx+1} ${dy+dh*.43}H${-dx-1}" stroke="#bf9676" stroke-width="2"/>`:shortTower?`<path d="M-7 ${dy+8}h14" stroke="#bc8a63" stroke-width="1.6"/>`:''}${station==='I555020'?`<g stroke="#75777a" stroke-opacity=".46" stroke-width=".28">${Array.from({length:78},(_,i)=>`<path d="M${dx+5+i*(dw-10)/77} ${dy+12}v${dh*.46}"/>`).join('')}</g>`:''}`}
        <rect x="${dx+4}" y="16" width="${dw-8}" height="26" rx="2.5" fill="#15171a"/>
        <path d="M${dx+2} 40H${-dx-2}" stroke="${dockEdge}" stroke-width="2.3"/>
      `}
    </g>`:''}
    <g class="ir-unit ir-front-unit" data-elevation="front" data-family="${family}" aria-label="${label} frontal body">
      <ellipse cy="23" rx="${width*.47}" ry="3.2" fill="#111216" opacity=".18"/>
      <rect x="${x+15}" y="16" width="13" height="7" rx="2.5" fill="#25272b"/><rect x="${-x-28}" y="16" width="13" height="7" rx="2.5" fill="#25272b"/>
      ${raised?`<rect x="-15" y="-23" width="30" height="12" rx="2" fill="#202125"/><rect x="-15" y="-23" width="30" height="4.6" rx="1.4" fill="${shell}" stroke="${dark}" stroke-width=".55"/>`:classic?`<rect x="-4.5" y="-16" width="9" height="5" rx="1.7" fill="#17181c" stroke="#66686c" stroke-width=".4"/>`:''}
      <rect x="${x}" y="${top}" width="${width}" height="${bottom-top}" rx="${mop||d?3.5:6.5}" fill="url(#irf-shell)" stroke="${dark}" stroke-width=".7"/>
      <path d="M${x+3} ${top+3}H${-x-3}" stroke="${white?'#d6d7d9':accent}" stroke-width="2.3"/>
      <path d="M${x+3} 13H${-x-3}" stroke="${dark}" stroke-width=".9"/>
      <g class="ir-front ir-front-face">
        ${mop?`<rect x="-10" y="2" width="20" height="7" rx="2.4" fill="#34363b"/><rect x="-3" y="4" width="6" height="2.7" rx="1.2" fill="#15161b"/><path d="M${x+8} 18H${-x-8}" stroke="${white?'#aeb5bb':'#656b72'}" stroke-width="2.2"/>`:d?`<rect x="${x+4}" y="-5" width="${width-8}" height="12" rx="2" fill="#202124"/><g fill="#77797b" opacity=".42">${Array.from({length:38},(_,i)=>`<circle cx="${x+7+i*(width-14)/37}" cy=".5" r=".6"/><circle cx="${x+7+i*(width-14)/37}" cy="3.4" r=".6"/>`).join('')}</g>`:camera?`<rect x="-11" y="-1" width="22" height="10" rx="2.3" fill="#111316" stroke="#565962" stroke-width=".55"/><circle cy="4" r="3.7" fill="url(#irf-lens)"/><rect x="-9.7" y="2" width="2.8" height="4" rx=".6" fill="#b6b9bc"/>`:modern?`<rect x="-12" y="0" width="24" height="7.8" rx="${new205?1.3:3.9}" fill="#15171c"/><path d="M${x+6} -4v15M${-x-6} -4v15" stroke="${dark}" stroke-width=".55"/>`:`<rect x="${x+3}" y="-6" width="${width-6}" height="11" rx="3.4" fill="#141519"/><path d="M${x+6} -5H${-x-6}" stroke="#35363a" stroke-width=".8"/>`}
      </g>
    </g>
    <ellipse class="ir-activity" cy="42" rx="45" ry="4" fill="none" stroke="var(--cc)" stroke-width="1.2"/>
  </g>`;
}
function cleaningArt(model, compact, view) {
  const front=view!=="overhead";
  const [label] = CLEANING_MODELS.get(model);
  const marks={cleaning:'M-5-2L-1 2 6-5M0-6v4M-2-4h4',returning:'M-6 0L0-6 6 0M-4 0v6h8V0',charging:'M2-6L-5 1H0L-2 6 5-1H0z',docked:'M-5-2h10v7h-10zM-2-6v4M2-6v4',paused:'M-3-5v10M3-5v10',idle:'M-4 0h.1M0 0h.1M4 0h.1',error:'M0-6v7M0 4v1',unknown:'M-4-3Q0-8 3-3Q5 0 0 2M0 5v.1',unavailable:'M-5-5l10 10M5-5l-10 10',emptying:'M-5-3H5M-3-5H3M-4-3l1 8h6l1-8'};
  return `<svg id="svg" viewBox="${compact?'43 0 154 142':'0 0 240 142'}" role="img" aria-label="${label}" data-model="${model}" data-view="${front?"front":"overhead"}"><g transform="translate(120 72)"><g class="cc-body">${front?iRobotFrontPortrait(model):iRobotPortrait(model)}</g>
    <circle id="cc-level" r="67" fill="none" stroke-width="1.8" pathLength="100" transform="rotate(-90)" stroke-linecap="round"/>
    <g class="cc-sign" transform="translate(-60 -51)"><circle r="10.3" stroke="#fff" stroke-width=".8"/><g stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">${Object.entries(marks).map(([k,path])=>`<path class="cc-${k}" d="${path}"/>`).join('')}</g></g>
    <g class="cc-mop" transform="translate(-60 51)"><circle r="9" fill="#117dac" stroke="#fff"/><path d="M0-6C-1-4-4 0-4 1a4 4 0 0 0 8 0C4 0 1-4 0-6" fill="#fff"/></g>
    </g></svg>`;
}
const CC_CSS = `
  .ir-card .btn:disabled { opacity:.5;cursor:default; }
  .ir-card:not(.compact) .title { min-height:22px;align-items:center;gap:4px;min-width:0; }
  .ir-card:not(.compact) .title > span:first-child { min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
  .ir-card .badge { flex:none;max-width:50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
  .ir-card .unavailable .uimg { opacity:.42; }
  .ir-card.ir-noanim * { animation:none!important;transition:none!important; }
  @media(prefers-reduced-motion:reduce) { .ir-card * { animation:none!important;transition:none!important; } }
  .ir-base,.ir-activity { display:none }
  .ir-at-base .ir-base,.cleaning .ir-activity { display:inline }
  .ir-at-base .ir-pair .ir-unit { transform:translate(0,26px) scale(.72) }
  .ir-at-base [data-m6] .ir-unit { transform:translate(0,16px) scale(.78) }
  .ir-at-base .ir-pair:has([data-station="ADU-N1"]) .ir-unit { transform:translate(0,12px) scale(.88) }
  .ir-at-base .ir-pair:has([data-station="ADT-N1"]) .ir-unit { transform:translate(0,16px) scale(.85) }
  .ir-at-base .ir-pair:has([data-station="4648035"]) .ir-unit,.ir-at-base .ir-pair:has([data-station="integrated-home-base"]) .ir-unit { transform:translate(0,18px) scale(.82) }
  .ir-at-base .ir-pair .ir-front { display:none }
  .ir-at-base .ir-front-elevation.ir-pair .ir-front-unit { transform:translate(0,27px) scale(.72) }
  .ir-at-base .ir-front-elevation.ir-pair:has([data-station="ADU-N1"]) .ir-front-unit { transform:translate(0,27px) scale(.82) }
  .ir-at-base .ir-front-elevation.ir-pair:has([data-station="ADT-N1"]) .ir-front-unit { transform:translate(0,27px) scale(.8) }
  .ir-at-base .ir-front-elevation.ir-pair:has([data-station="4648035"]) .ir-front-unit,.ir-at-base .ir-front-elevation.ir-pair:has([data-station="integrated-home-base"]) .ir-front-unit { transform:translate(0,27px) scale(.8) }
  @keyframes ir-activity { from {opacity:.85;transform:scaleX(.66)} to {opacity:.12;transform:scaleX(1.1)} }
  @media(prefers-reduced-motion:no-preference) {
    .cc-model.cleaning:not(.noanim) .ir-activity { animation: ir-activity 1.55s ease-in-out infinite alternate }
  }
  .cc-model { --cc:#677486; } .cc-model.cleaning { --cc:#058064; } .cc-model.returning { --cc:#1672c2; }
  .cc-model.charging { --cc:#13804d; } .cc-model.docked { --cc:#536aa0; } .cc-model.paused { --cc:#ae6200; }
  .cc-model.error { --cc:#c73238; } .cc-model.emptying { --cc:#7642bc; }
  .cc-sign circle { fill:var(--cc); } .cc-led { stroke:var(--cc); }
  .cc-sign path,.cc-mop { display:none; } .mop-attached .cc-mop { display:inline; }
  .cleaning .cc-cleaning,.returning .cc-returning,.charging .cc-charging,.docked .cc-docked,.paused .cc-paused,.idle .cc-idle,.error .cc-error,.emptying .cc-emptying,.unknown .cc-unknown,.unavailable .cc-unavailable { display:inline; }
  .unavailable .cc-body { opacity:.42; } .unknown .cc-body { opacity:.68; }
  @media(prefers-reduced-motion:no-preference) {
    .cc-model:not(.noanim).cleaning .cc-brush { animation:spin .65s linear infinite; }
    .cc-model:not(.noanim).cleaning .cc-led,.cc-model:not(.noanim).charging #cc-level { animation:breathe 1.6s ease-in-out infinite; }
    .cc-model:not(.noanim).returning .cc-returning,.cc-model:not(.noanim).emptying .cc-emptying { animation:hop 1.3s ease-in-out infinite; }
    .cc-model:not(.noanim).error .cc-sign circle { animation:breathe 1s ease-in-out infinite; }
    .cc-model:not(.noanim).cleaning.mop-attached .cc-mop { animation:breathe 1.2s ease-in-out infinite; }
  }
`;

function cleaningState(state, status, charge, dust) {
  // Primary HA state always wins over stale station or diagnostic signals.
  if (['unavailable','unknown','error','paused','returning','cleaning'].includes(state)) return state;
  if (!['docked','idle','charging'].includes(state)) return 'unknown';
  if (status === 'error') return 'error';
  if (dust === 'on' || (dust !== 'off' && /^(emptying|dust_collection)$/.test(status))) return 'emptying';
  if (state === 'charging' || charge === 'on' || (charge !== 'off' && status === 'charging')) return 'charging';
  return state;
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
    const lgForm = window.applianceLgForm ? window.applianceLgForm('robot_vacuum') : [];
    const lgModels = lgForm.find(x => x.name === 'model')?.selector?.select?.options || [];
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
          ...Array.from(CLEANING_MODELS, ([value, [label]]) => ({ value, label })),
          ...lgModels.filter(({value}) => value),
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
        ...lgForm.filter(x => x.name !== 'model'),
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

  _ccControlAllowed(action, e) {
    if (!isIRobot(this._config)) return true;
    if (!String(this._config.entity || '').startsWith('vacuum.') || !e || !['idle','docked','charging','cleaning','paused','returning','error'].includes(e.state)) return false;
    const f = e.attributes?.supported_features;
    const needed = {start:8192,pause:4,dock:16}[action]; // HA VacuumEntityFeature
    return !!needed && (typeof f === 'number' ? !!(f & needed) : false);
  }
  _call(action) {
    if (!this._hass || !this._ccControlAllowed(action,this._st(this._config.entity))) return;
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
    const c = this._config, r = this.shadowRoot, rr = rrModel(c), db = dbModel(c), cc = cleaningModel(c), ir = isIRobot(c);
    const e = (ir && !String(c.entity || '').startsWith('vacuum.') ? null : this._st(c.entity)) || ((rr || db || ir) && { state: 'unavailable' });
    if (!e) return;
    const a = e.attributes || {};
    const status = String((this._st(c.entity_status) || {}).state || a.status || '').toLowerCase();
    let st = ['cleaning', 'docked', 'returning', 'paused', 'idle', 'error'].includes(e.state) ? e.state : 'idle';
    if (st === 'docked' && /charg/.test(status)) st = 'charging';
    if (rr) st = rrState(e.state, status, this._st(c.entity_charging)?.state, this._st(c.entity_emptying)?.state);
    else if (db) st = dbState(e.state, status);
    else if (ir) st = cleaningState(e.state, status, this._st(c.entity_charging)?.state, this._st(c.entity_emptying)?.state);
    const emptying = !rr && !db && !ir && /empt|vidage|evacu|self.?clean/.test(status);

    // LG: the word of the appliance (or of Home Assistant) says more than the five states of the card
    const lgIds = this._lgOwn && st !== 'error' ? [c.entity_status, c.entity].filter((id) => this._txt(id) !== '—') : [], said = !this._lgOwn || st === 'error' ? this._t(emptying ? 'emptying' : st) : lgIds.length && e.state !== 'unavailable' ? this._txt(lgIds[0]) : this._state(e);

    const svg = r.getElementById('svg');
    if (rr || db || cc) {
      // Only signal a change. A resting device stays still and a refresh does not replay it.
      const marker = svg.querySelector(rr ? '.rr-sign' : db ? '.db-sign' : '.cc-sign');
      if (marker) {
        const next = st;
        if (marker.dataset.lastState && marker.dataset.lastState !== next && c.animations !== false &&
            !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
          marker.animate?.([{ opacity: .45 }, { opacity: 1 }], { duration: 320, easing: 'ease-out', id: 'state-cue' });
        }
        marker.dataset.lastState = next;
      }
    }
    svg.setAttribute('class', rr ? `${st} roborock` : db ? `${st} deebot${!['unavailable', 'unknown'].includes(st) && this._st(c.entity_mop)?.state === 'on' ? ' mop-attached' : ''}` : cc ? `${st} cc-model${c.animations === false ? ' noanim' : ''}${!['unavailable','unknown'].includes(st) && this._st(c.entity_mop)?.state === 'on' ? ' mop-attached' : ''}` : `${st}${emptying ? ' emptying' : ''}${st === 'charging' ? ' docked' : ''}`);
    if (iRobotPortraits.has(cc)) svg.classList.toggle('ir-at-base', e.state === 'docked');
    const card = r.getElementById('card');
    card.classList.toggle('error', st === 'error');
    card.classList.toggle('ir-card', ir);
    card.classList.toggle('ir-noanim', ir && c.animations === false);
    r.getElementById('err').textContent = st === 'error' ? (a.error || this._t('error')) : '';
    if (ir) r.getElementById('err').title = r.getElementById('err').textContent;
    if (this._lgOwn) r.getElementById('err').style.cssText = c.layout === 'compact' ? 'display:none' : 'margin:-12px 0'; // LG: the card keeps its height, with a name or without
    this._lastSt = st;

    // Boutons : met en évidence l'action correspondant à l'état
    const active = { cleaning: 'start', paused: 'pause', returning: 'dock', docked: 'dock', charging: 'dock' }[st];
    r.querySelectorAll('.btn').forEach((b) => { b.classList.toggle('on', b.dataset.a === active); if (ir) b.disabled = !this._ccControlAllowed(b.dataset.a,e); });
    r.getElementById('btns').style.display = c.show_buttons ? '' : 'none';

    const rawBattery = this._num(c.entity_battery) ?? (a.battery_level ?? null);
    const offline = ir && ['unknown','unavailable'].includes(st);
    const batt = ir && (offline || rawBattery === null || typeof rawBattery === 'boolean' || String(rawBattery).trim() === '' || !Number.isFinite(Number(rawBattery)) || Number(rawBattery) < 0 || Number(rawBattery) > 100) ? null : rawBattery;
    if (rr || db || cc) {
      const ring = r.getElementById(rr ? 'rr-level' : db ? 'db-level' : 'cc-level'), pct = Math.max(0, Math.min(100, Number(batt)));
      ring.style.display = batt === null || !Number.isFinite(pct) || ['unknown', 'unavailable'].includes(st) ? 'none' : '';
      ring.setAttribute('stroke-dasharray', `${pct || 0} 100`);
      ring.setAttribute('stroke', pct < 20 ? '#e53935' : pct < 50 ? '#e58b20' : '#20a477');
    }
    const area = offline ? null : this._num(c.entity_area), time = offline ? null : this._minutes(c.entity_time);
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
    if (c.show_fan && c.entity_fan) it.push([this._l('fan'), offline ? '—' : this._txt(c.entity_fan), c.entity_fan]);
    else if (c.show_fan && a.fan_speed) it.push([this._l('fan'), offline ? '—' : String(a.fan_speed), c.entity]);
    if (c.show_consumables) {
      const fl = offline ? null : this._num(c.entity_filter), br = offline ? null : this._num(c.entity_brush);
      if (fl !== null) it.push([this._l('filter'), `${Math.round(fl)} %`, c.entity_filter]);
      if (br !== null) it.push([this._l('brush'), `${Math.round(br)} %`, c.entity_brush]);
    }
    const stats = r.getElementById('stats'), fan = !offline && c.show_fan && c.entity_fan ? it.findIndex((x) => x[2] === c.entity_fan) : -1;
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
    const rr = rrModel(this._config), db = dbModel(this._config), cc = cleaningModel(this._config);
    const art = rr ? rrArt(rr, compact) : db ? dbArt(db, compact) : cc ? cleaningArt(cc, compact, this._config.view) : img ? `<svg viewBox="${compact ? '0 0 120 140' : '0 0 240 142'}" id="svg"><image class="uimg" href="${esc(img)}" width="${compact ? 120 : 240}" height="${compact ? 140 : 142}" preserveAspectRatio="xMidYMid meet"/></svg>` : `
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
    const btns = `<div class="btns" id="btns">${['start', 'pause', 'dock'].map((a) => `<button class="btn" data-a="${a}"><svg viewBox="0 0 24 24">${ICONS_VAC[a]}</svg>${this._t(a)}</button>`).join('')}</div>`;
    this.shadowRoot.innerHTML = `
    <style>${COMMON_CSS_VAC}${rr ? RR_CSS : db ? DB_CSS : isIRobot(this._config) ? CC_CSS : ''}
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
    if (!img && window.applianceLgArt) window.applianceLgArt(this, 'robot_vacuum', this._config, this.shadowRoot.getElementById('svg')); // LG: drawing in the file of the LG models
    this._built = true;
  }

  _update() {
    super._update();
    if (!this._built || !this._hass) return;
    const e = this._st(this._config.entity); if (!e) return;
    if (rrModel(this._config) || dbModel(this._config) || isIRobot(this._config)) return;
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
