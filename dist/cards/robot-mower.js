/* ================================================================== */
/* appliance-robot-mower-card.js                                    */
/* ================================================================== */
(() => {
"use strict";
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
const define = (tag, cls) => { if (!(window.__acHasReal||customElements.get.bind(customElements))(tag)) (window.__acDefine||customElements.define.bind(customElements))(tag, cls); };
window.customCards = window.customCards || [];
/* appliance-robot-mower-card — robot tondeuse + station sur bande de pelouse, animé, avec commandes
 * type: custom:appliance-robot-mower-card
 * Compatible lawn_mower.* (recommandé) et vacuum.* (certaines intégrations de tondeuses)
 */
const I18N_MOW = {"en":{"leaving":"Leaving dock","unknown":"Unknown","unavailable":"Unavailable","name":"Robot mower","battery":"Battery","area":"Area","time":"Mowing","next":"Next start","status":"Status","blade":"Blade","rain":"Rain","start":"Mow","pause":"Pause","dock":"Dock","mowing":"Mowing","docked":"Docked","charging":"Charging","returning":"Returning","paused":"Paused","idle":"Idle","error":"Error","progress":"Progress","zone":"Zone"},"cs":{"leaving":"Odjíždí ze stanice","unknown":"Neznámé","unavailable":"Nedostupné","name":"Robotická sekačka","battery":"Baterie","area":"Plocha","time":"Sečení","next":"Další start","status":"Stav","blade":"Nůž","rain":"Déšť","start":"Sekat","pause":"Pauza","dock":"Do stanice","mowing":"Seče","docked":"Ve stanici","charging":"Nabíjí se","returning":"Vrací se","paused":"Pozastaveno","idle":"Nečinná","error":"Chyba","progress":"Průběh","zone":"Zóna"},"da":{"leaving":"Forlader stationen","unknown":"Ukendt","unavailable":"Utilgængelig","name":"Robotplæneklipper","battery":"Batteri","area":"Areal","time":"Klipning","next":"Næste start","status":"Status","blade":"Kniv","rain":"Regn","start":"Klip","pause":"Pause","dock":"Dock","mowing":"Klipper","docked":"I ladestation","charging":"Oplader","returning":"Vender hjem","paused":"På pause","idle":"Inaktiv","error":"Fejl","progress":"Fremskridt","zone":"Zone"},"de":{"leaving":"Verlässt die Ladestation","unknown":"Unbekannt","unavailable":"Nicht verfügbar","name":"Mähroboter","battery":"Akku","area":"Fläche","time":"Mähzeit","next":"Nächster Start","status":"Status","blade":"Messer","rain":"Regen","start":"Mähen","pause":"Pause","dock":"Station","mowing":"Mäht","docked":"In der Station","charging":"Lädt","returning":"Kehrt zurück","paused":"Pausiert","idle":"Inaktiv","error":"Fehler","progress":"Fortschritt","zone":"Zone"},"es":{"leaving":"Saliendo de la base","unknown":"Desconocido","unavailable":"No disponible","name":"Robot cortacésped","battery":"Batería","area":"Superficie","time":"Cortando","next":"Próximo inicio","status":"Estado","blade":"Cuchilla","rain":"Lluvia","start":"Cortar","pause":"Pausa","dock":"Base","mowing":"Cortando","docked":"En la base","charging":"Cargando","returning":"Volviendo","paused":"En pausa","idle":"Inactivo","error":"Error","progress":"Progreso","zone":"Zona"},"fr":{"leaving":"Départ de la station","unknown":"Inconnu","unavailable":"Indisponible","name":"Robot tondeuse","battery":"Batterie","area":"Surface","time":"Tonte","next":"Prochain départ","status":"Statut","blade":"Lame","rain":"Pluie","start":"Tondre","pause":"Pause","dock":"Base","mowing":"Tonte","docked":"À la base","charging":"En charge","returning":"Retour base","paused":"En pause","idle":"Inactif","error":"Erreur","progress":"Progression","zone":"Zone"},"hu":{"leaving":"Elhagyja a dokkolót","unknown":"Ismeretlen","unavailable":"Nem elérhető","name":"Robotfűnyíró","battery":"Akkumulátor","area":"Terület","time":"Nyírás","next":"Következő indítás","status":"Állapot","blade":"Penge","rain":"Eső","start":"Nyírás","pause":"Szünet","dock":"Dokkolás","mowing":"Nyírás","docked":"Dokkolva","charging":"Töltés","returning":"Visszatérés","paused":"Szüneteltetve","idle":"Tétlen","error":"Hiba","progress":"Haladás","zone":"Zóna"},"it":{"leaving":"Uscita dalla base","unknown":"Sconosciuto","unavailable":"Non disponibile","name":"Robot tagliaerba","battery":"Batteria","area":"Superficie","time":"Taglio","next":"Prossimo avvio","status":"Stato","blade":"Lama","rain":"Pioggia","start":"Taglia","pause":"Pausa","dock":"Base","mowing":"Taglio in corso","docked":"Alla base","charging":"In carica","returning":"Ritorno alla base","paused":"In pausa","idle":"Inattivo","error":"Errore","progress":"Avanzamento","zone":"Zona"},"nb":{"leaving":"Forlater ladestasjonen","unknown":"Ukjent","unavailable":"Utilgjengelig","name":"Robotgressklipper","battery":"Batteri","area":"Areal","time":"Klipping","next":"Neste start","status":"Status","blade":"Kniver","rain":"Regn","start":"Klipp","pause":"Pause","dock":"Til lader","mowing":"Klipper","docked":"I laderen","charging":"Lader","returning":"På vei hjem","paused":"Pause","idle":"Inaktiv","error":"Feil","progress":"Fremdrift","zone":"Sone"},"nl":{"leaving":"Verlaat laadstation","unknown":"Onbekend","unavailable":"Niet beschikbaar","name":"Robotmaaier","battery":"Batterij","area":"Oppervlakte","time":"Maaitijd","next":"Volgende start","status":"Status","blade":"Mes","rain":"Regen","start":"Maaien","pause":"Pauze","dock":"Naar basis","mowing":"Aan het maaien","docked":"In basis","charging":"Laden","returning":"Keert terug","paused":"Gepauzeerd","idle":"Inactief","error":"Fout","progress":"Voortgang","zone":"Zone"},"pl":{"leaving":"Opuszcza stację","unknown":"Nieznany","unavailable":"Niedostępny","name":"Robot koszący","battery":"Bateria","area":"Powierzchnia","time":"Koszenie","next":"Następny start","status":"Status","blade":"Nóż","rain":"Deszcz","start":"Koś","pause":"Pauza","dock":"Stacja","mowing":"Koszenie","docked":"W stacji","charging":"Ładowanie","returning":"Powrót","paused":"Wstrzymano","idle":"Bezczynny","error":"Błąd","progress":"Postęp","zone":"Strefa"},"pt-BR":{"leaving":"Saindo da base","unknown":"Desconhecido","unavailable":"Indisponível","name":"Robô cortador de grama","battery":"Bateria","area":"Área","time":"Cortando grama","next":"Próximo início","status":"Estado","blade":"Lâmina","rain":"Chuva","start":"Cortar grama","pause":"Pausa","dock":"Base","mowing":"Cortando grama","docked":"Na base","charging":"Carregando","returning":"Retornando","paused":"Em pausa","idle":"Inativo","error":"Erro","progress":"Progresso","zone":"Zona"},"pt-PT":{"leaving":"A sair da base","unknown":"Desconhecido","unavailable":"Indisponível","name":"Robô corta-relva","battery":"Bateria","area":"Área","time":"A cortar relva","next":"Próximo início","status":"Estado","blade":"Lâmina","rain":"Chuva","start":"Cortar relva","pause":"Pausa","dock":"Base","mowing":"A cortar relva","docked":"Na base","charging":"A carregar","returning":"A regressar","paused":"Em pausa","idle":"Inativo","error":"Erro","progress":"Progresso","zone":"Zona"},"ro":{"leaving":"Părăsește stația","unknown":"Necunoscut","unavailable":"Indisponibil","name":"Robot de tuns iarba","battery":"Baterie","area":"Suprafață","time":"Cosire","next":"Următoarea pornire","status":"Stare","blade":"Lamă","rain":"Ploaie","start":"Cosește","pause":"Pauză","dock":"Bază","mowing":"Cosește","docked":"La bază","charging":"Se încarcă","returning":"Revine la bază","paused":"În pauză","idle":"Inactiv","error":"Eroare","progress":"Progres","zone":"Zonă"},"ru":{"leaving":"Выезд со станции","unknown":"Неизвестно","unavailable":"Недоступно","name":"Робот-газонокосилка","battery":"Батарея","area":"Площадь","time":"Стрижка","next":"Следующий запуск","status":"Статус","blade":"Нож","rain":"Дождь","start":"Косить","pause":"Пауза","dock":"На базу","mowing":"Стрижка","docked":"На базе","charging":"Зарядка","returning":"Возврат","paused":"Пауза","idle":"Простой","error":"Ошибка","progress":"Прогресс","zone":"Зона"},"sr":{"leaving":"Напушта станицу","unknown":"Непознато","unavailable":"Недоступно","name":"Робот косилица","battery":"Батерија","area":"Површина","time":"Кошење","next":"Следећи почетак","status":"Статус","blade":"Сечиво","rain":"Киша","start":"Коси","pause":"Пауза","dock":"На станицу","mowing":"Кошење","docked":"На станици","charging":"Пуњење","returning":"Враћа се","paused":"Паузирано","idle":"Мировање","error":"Грешка","progress":"Напредак","zone":"Зона"},"sr-Latn":{"leaving":"Napušta stanicu","unknown":"Nepoznato","unavailable":"Nedostupno","name":"Robot kosilica","battery":"Baterija","area":"Površina","time":"Košenje","next":"Sledeći početak","status":"Status","blade":"Sečivo","rain":"Kiša","start":"Kosi","pause":"Pauza","dock":"Na stanicu","mowing":"Košenje","docked":"Na stanici","charging":"Punjenje","returning":"Vraća se","paused":"Pauzirano","idle":"Mirovanje","error":"Greška","progress":"Napredak","zone":"Zona"},"sv":{"leaving":"Lämnar laddstationen","unknown":"Okänd","unavailable":"Otillgänglig","name":"Robotgräsklippare","battery":"Batteri","area":"Yta","time":"Klipper","next":"Nästa start","status":"Status","blade":"Kniv","rain":"Regn","start":"Klipp","pause":"Paus","dock":"Docka","mowing":"Klipper","docked":"Dockad","charging":"Laddar","returning":"Återvänder","paused":"Pausad","idle":"Inaktiv","error":"Fel","progress":"Förlopp","zone":"Zon"},"tr":{"leaving":"İstasyondan ayrılıyor","unknown":"Bilinmiyor","unavailable":"Kullanılamıyor","name":"Robot çim biçme","battery":"Pil","area":"Alan","time":"Biçme","next":"Sonraki başlatma","status":"Durum","blade":"Bıçak","rain":"Yağmur","start":"Biç","pause":"Duraklat","dock":"İstasyona dön","mowing":"Biçiyor","docked":"İstasyonda","charging":"Şarj oluyor","returning":"Dönüyor","paused":"Duraklatıldı","idle":"Boşta","error":"Hata","progress":"İlerleme","zone":"Bölge"},"uk":{"leaving":"Виїзд зі станції","unknown":"Невідомо","unavailable":"Недоступно","name":"Робот-газонокосарка","battery":"Батарея","area":"Площа","time":"Кошення","next":"Наступний запуск","status":"Стан","blade":"Ніж","rain":"Дощ","start":"Косити","pause":"Пауза","dock":"На базу","mowing":"Кошення","docked":"На базі","charging":"Заряджається","returning":"Повертається","paused":"На паузі","idle":"Очікування","error":"Помилка","progress":"Прогрес","zone":"Зона"}};
// Modèles en photo détourée (option model) : img 640 x 498, disc = disque de la roue remis à plat, tyre / ring = tracés du pneu et de l'anneau lumineux
const MODELS_MOW = {
  navimow_i105: {"img": window.__acImg("robot-mower",0), "disc": window.__acImg("robot-mower",1), "tyre": "M155 213L144 218L140 222L141 228L137 232L130 231L119 238L117 244L119 258L114 268L107 272L105 283L110 290L110 318L107 323L108 329L114 337L122 364L120 373L123 380L130 385L145 413L145 420L149 426L156 428L176 451L177 459L182 464L192 464L208 475L213 484L222 489L234 483L241 483L247 491L254 493L268 488L269 482L278 480L281 483L294 475L295 472L295 459L292 451L289 450L289 445L299 445L302 439L300 396L303 387L300 385L299 375L288 342L287 330L284 329L284 324L267 291L260 282L259 278L245 259L232 247L227 239L216 232L208 224L195 224L193 216L190 214L178 217L177 212L174 211L170 212L170 217L160 218Z", "ring": "M157.8 152.4L164.9 164.6L172.0 171.4L179.1 175.3L214.7 190.4L221.8 193.4L229.0 195.4L236.1 196.6L243.2 197.8L250.3 198.4L257.4 199.0L264.5 199.6L271.7 199.6L278.8 199.3L285.9 199.0L293.0 198.4L300.1 197.8L307.2 196.6L314.4 195.4L321.5 193.7L328.6 191.9L335.7 189.5L342.8 187.1L350.0 184.2L357.1 180.3L364.2 176.2L371.3 170.2L378.4 162.5"}, // Segway Navimow i105 / i105E (#1072)
};
const modelOf = (c) => { const m = String(c.model || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^segway_/, ''); return MODELS_MOW[m] || MODELS_MOW[m.replace(/e$/, '')] || null; };
// Top views. The two pairs share a chassis. Keep the body fixed and animate only the surrounding cues.
const AUTOMOWERS = new Map([
  ['husqvarna_405x', '405X'], ['husqvarna_415x', '415X'],
  ['husqvarna_430x_nera', '430X NERA'], ['husqvarna_450x_nera', '450X NERA'],
]);
function automowerModel(c) {
  if (String(c.image || '').trim()) return null;
  return AUTOMOWERS.get(String(c.model || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^husqvarna_automower_/, 'husqvarna_'));
}

function automowerArt(model, compact, rain) {
  const nera = model.endsWith('NERA');
  const pair = (shape) => shape + `<g transform="translate(180 0) scale(-1 1)">${shape}</g>`;
  const gradient = (name, colours, vertical = false) => `<linearGradient id="am-${name}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">
    ${colours.map((c, i) => `<stop offset="${i / (colours.length - 1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
  const shell = nera
    ? 'M90 6 Q41 6 21 13 Q14 16 12 30 L30 80 Q32 91 18 101 Q7 112 6 146 L6 174 Q7 191 27 198 L67 210 Q90 215 113 210 L153 198 Q173 191 174 174 L174 146 Q173 112 162 101 Q148 91 150 80 L168 30 Q166 16 159 13 Q139 6 90 6Z'
    : 'M90 7 C45 7 22 11 16 31 L14 61 Q14 78 24 92 Q30 101 20 115 C9 128 10 164 17 181 Q23 198 54 206 Q90 216 126 206 Q157 198 163 181 C170 164 171 128 160 115 Q150 101 156 92 Q166 78 166 61 L164 31 C158 11 135 7 90 7Z';
  const side = nera ? `
    <path fill="url(#am-fender)" d="M14 29 Q15 14 30 13 L66 9 L60 68 Q57 86 71 102 L62 158 L51 191 Q5 188 10 153 Q11 115 30 105 L46 83 L47 59 L29 90 Q34 80 14 29Z"/>
    <path fill="url(#am-recess)" d="M30 88 L54 32 L45 88 L19 105 Q29 99 30 88Z"/>
    <path fill="url(#am-plate)" stroke="#3b3c3e" d="M17 29 L20 19 Q24 15 40 15 L42 31 L19 34Z"/>
    <path fill="none" stroke="#99999a" d="M16 121 Q13 145 31 155 L52 162 L61 142"/>
    <path fill="#252628" d="M8 157 Q17 177 56 181 L53 196 Q10 192 8 170Z"/>
    <path class="am-lamp" d="M10 158 Q14 174 55 179 L54 184 Q9 179 10 158Z"/>`
    : `
    <path fill="url(#am-fender)" d="M17 52 Q15 18 46 16 L61 18 L60 48 Q53 57 56 134 L60 170 Q20 154 18 136 Q14 122 28 112 Q34 104 29 93 L18 80Z"/>
    <path fill="url(#am-recess)" d="M22 34 Q25 21 49 21 L59 22 L48 39 Q38 60 27 87 L19 71 L22 57 L27 53Z"/>
    <path fill="#ababac" opacity=".7" d="M47 35 Q41 46 30 75 L36 40 L51 25Z"/>
    <path fill="url(#am-recess)" d="M18 131 Q21 121 31 108 L49 112 L60 168 L47 143 Q36 131 18 131Z"/>
    <path fill="none" stroke="#48494b" stroke-width="5" d="M15 153 Q15 189 51 197"/>
    <path class="am-lamp" d="M16 162 Q21 188 55 193 L55 196 Q18 190 16 162Z"/>`;
  const roof = nera ? `
    <path fill="#242528" d="M63 8 L117 8 L109 70 Q90 74 71 70Z"/>
    <path fill="url(#am-panel)" d="M69 13 H111 L105 65 H75Z"/>
    <rect x="75" y="30" width="30" height="32" rx="4" fill="#111416"/>
    <circle cx="90" cy="32" r="9" fill="#101112" stroke="#ccc" stroke-width="1.4"/>
    <circle cx="90" cy="31" r="6.5" fill="url(#am-plate)" stroke="#16171a"/>
    <path fill="url(#am-plate)" stroke="#353638" d="M61 61 L119 61 L110 106 Q108 111 103 111 H77 Q72 111 70 106Z"/>
    <path fill="#535456" stroke="#262729" d="M68 116 H112 L117 133 H63Z"/>`
    : `
    <path fill="#111214" d="M64 17 H116 L119 86 Q118 112 111 130 Q90 143 69 130 Q62 112 61 86Z"/>
    <path fill="url(#am-panel)" stroke="#222" d="M65 37 L115 37 L117 81 Q117 105 109 125 Q90 134 71 125 Q63 105 63 81Z"/>
    <path fill="url(#am-plate)" d="M65 91 L72 111 Q90 120 108 111 L115 91 L109 123 Q90 132 71 123Z"/>
    <text x="90" y="86" text-anchor="middle" font-size="6.7" fill="#e7e8e8">Husqvarna</text>`;
  const y = nera ? 14 : 24;
  const badge = nera ? 121 : 95;
  return `<svg id="svg" viewBox="${compact ? '21 -6 198 147' : '0 -6 240 147'}" role="img" aria-label="Husqvarna Automower ${model}">
    <defs>
      ${gradient('shell',['38393b','555659','77787b','606164','4f5053','38393b'])}
      ${gradient('panel',['353638','555659','414244','303133'])}
      ${gradient('fender',['464749','838487','616265','424346'])}
      ${gradient('recess',['252628','37383a','696a6c'])}
      ${gradient('plate',['898a8c','626366','505154'],true)}
      ${gradient('stop',['ff6354','ed3024','a81810'],true)}
      <radialGradient id="am-shadow"><stop offset=".6" stop-opacity=".32"/><stop offset="1" stop-opacity="0"/></radialGradient>
    </defs>
    <g transform="translate(66 0) scale(.6)" font-family="Arial,sans-serif">
      <ellipse cx="90" cy="116" rx="105" ry="116" fill="url(#am-shadow)"/>
      ${pair(`<rect x="10" y="30" width="33" height="81" rx="11" fill="#18191a"/>
        <path class="am-tyre" d="M17 38 V103" fill="none" stroke="#404144" stroke-width="11" stroke-dasharray="4 6"/>
        ${Array.from({length: 7}, (_, i) => `<path class="am-grass" stroke="${['#5a9949','#9bbf58','#88af5b'][i%3]}" stroke-width="2.4" stroke-linecap="round" d="M${5-i%3*7} ${108+i*10} l-4 -5" style="animation-delay:-${i*.13}s"/>`).join('')}`)}
      <path d="${shell}" transform="translate(0 4)" fill="#191a1c" stroke="#1b1c1d" stroke-width="4"/>
      <path d="${shell}" fill="url(#am-shell)" stroke="#323335" stroke-width="2"/>
      ${pair(side)}
      ${roof}
      <rect x="71" y="${y-6}" width="38" height="12" rx="3.5" fill="url(#am-stop)" stroke="#661810"/>
      <text x="90" y="${y+2.4}" font-weight="bold" fill="#a32319" text-anchor="middle" font-size="7">STOP</text>
      <g transform="translate(90 ${badge})" fill="#f4f4f5" text-anchor="middle" font-style="italic" font-weight="bold">
        <text font-size="7" letter-spacing="1">auto</text><text font-size="7" y="5.5">mower</text>
        <text font-size="4.7" y="11">${model}</text>
      </g>
      <path d="M54 199 L63 148 Q65 143 72 143 H108 Q115 143 117 148 L126 199 L111 208 H69Z" fill="url(#am-panel)" stroke="#292a2b"/>
      ${pair(`<path d="M64 153 L60 191 L69 187 L70 158Z" fill="#303132" stroke="#858688"/><path d="M62 164 L61 176" stroke="#ed9e6c" stroke-width="2"/>`)}
      <path d="M73 177 H107 L103 196 H77Z" fill="url(#am-recess)"/>
      <g transform="translate(90 162)" fill="none" stroke="#e6e6e6" stroke-width="2.5">
        <rect x="-10" y="-7" width="20" height="16" rx="6"/><path d="M-8 -6 V-10 M0 -7 V-11 M8 -6 V-10 M-4 -4 V6 M4 -4 V6 M-4 1 H4"/>
      </g>
      <path class="am-edge" d="${shell}" fill="none" stroke-width="3"/>
    </g>
    <g class="rain">${rain}</g>
    <g transform="translate(189 19)" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path class="am-home" stroke="#3695ef" d="M-9 0 L0 -8 L9 0 M-6 -2 V7 H6 V-2"/>
      <path class="am-charge" fill="#ffb900" d="M1 -10 L-7 2 H-1 L-3 10 L7 -3 H1Z"/>
      <path class="am-pause" stroke="#f59e17" stroke-width="4" d="M-4 -6 V6 M4 -6 V6"/>
      <path class="am-leave" stroke="#28a56c" d="M0 -8 V8 M-6 2 L0 8 L6 2"/>
      <path class="am-alert" stroke="#ed4946" d="M0 -8 L9 8 H-9Z M0 -2 V1 M0 5 v.1"/>
      <path class="am-away" stroke="#9499a1" d="M-7 -7 L7 7 M-7 7 L7 -7"/>
    </g>
    <g class="am-battery" transform="translate(175 108)" fill="none" stroke="currentColor">
      <rect width="27" height="12" rx="2.5" stroke-width="1.5"/><path d="M30 4 V8" stroke-width="2"/>
      <rect class="am-level" x="2" y="2" height="8" rx="1" stroke="none"/>
    </g>
  </svg>`;
}
// Model names used in the editor and SVG come only from this list.
const MAMMOTION_MODELS = new Map([
  ['mammotion_luba_2_awd', 'Mammotion LUBA 2 AWD'],
  ['mammotion_luba_mini_awd', 'Mammotion LUBA mini AWD'],
  ['mammotion_yuka', 'Mammotion YUKA'],
  ['mammotion_yuka_mini', 'Mammotion YUKA mini'],
]);
function mammotionModel(c) {
  if (String(c.image || '').trim()) return null;
  return MAMMOTION_MODELS.get(String(c.model || '').toLowerCase().replace(/[^a-z0-9]+/g, '_'));
}

const pair = (shape) => shape + `<g transform="translate(180 0) scale(-1 1)">${shape}</g>`;
const gradient = (name, colours, vertical = false) => `<linearGradient id="am-${name}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">
    ${colours.map((c, i) => `<stop offset="${i / (colours.length - 1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;

// Front towards the bottom of the card. LUBA has exposed front rollers, YUKA a closed nose.
function mammotionBody(model) {
  const mini = model.includes('mini'), luba = model.includes('LUBA');
  const tyre = (x, y, w, h) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#am-rubber)" stroke="#111316" stroke-width="2"/>
    <path class="am-tyre" d="M${x+w/2} ${y+3} v${h-6}" fill="none" stroke="#484a4c" stroke-dasharray="5 5" stroke-width="${w-2}"/>
    <path d="M${x+w/2} ${y+1} v${h-2}" stroke="#171819" stroke-width="4"/>`;
  const stop = (y) => `
    <g transform="translate(90 ${y})">
      <path fill="#191b1e" d="M-19 0 L-12 -13 H12 L19 0 L12 13 H-12Z"/>
      <path fill="url(#am-stop)" stroke="#8b171b" d="M-15 0 L-10 -10 H10 L15 0 L10 10 H-10Z"/>
      <text fill="white" font-size="6.4" font-weight="bold" text-anchor="middle" y="2">STOP</text>
    </g>`;
  const camera = (y, white) => `
    <g transform="translate(90 ${y})">
      <rect x="-23" y="-18" width="46" height="39" rx="7" fill="#191d21"/>
      <rect x="-22" y="-17" width="44" height="30" rx="6" fill="${white ? 'url(#am-pearl)' : 'url(#am-panel)'}"/>
      ${lens(-13)}${lens(13)}
      <path stroke="#5e6a77" d="M-6 17 H6"/>
    </g>`;
  function lens(x) {
    return `<circle cx="${x}" cy="16" r="4.4" fill="#090d13" stroke="#434d57"/><circle cx="${x-1}" cy="15" r="1.3" fill="#91bada"/>`;
  }
  const paint = `
    ${gradient('pearl',['b7bdc3','edeff0','ffffff','f6f7f8','d6dadd','acb3b9'])}
    ${gradient('rubber',['101113','35373a','22242a','121315'])}`;
  let shell, chassis, top;
  if (luba) {
    shell = mini
      ? 'M67 7 H113 L164 50 Q169 54 169 62 V111 Q169 119 161 123 L117 144 L108 207 H72 L63 144 L19 123 Q11 119 11 111 V62 Q11 54 16 50Z'
      : 'M68 8 Q90 3 112 8 L116 35 L164 70 Q168 74 168 84 V126 Q168 134 161 136 L116 149 L105 202 Q90 208 75 202 L64 149 L19 136 Q12 134 12 126 V84 Q12 74 16 70 L64 35Z';
    chassis = pair(`
      ${tyre(8,14,36,72)}
      <path fill="#282b30" d="M32 154 L73 131 L81 183 L35 194Z"/>
      <path d="M30 155 L65 144 M30 186 L65 170" stroke="#787e83" stroke-width="7"/>
      <circle cx="54" cy="161" r="9" fill="url(#am-plate)" stroke="#17191a"/>
      <circle cx="54" cy="161" r="5" fill="#cbd0d4"/>
      ${tyre(8,140,15,58)}${tyre(25,138,15,62)}`) + `
      <rect x="11" y="201" width="158" height="14" rx="4" fill="#171a1d"/>
      <rect x="12" y="207" width="156" height="7" rx="2" fill="${mini ? '#34373a' : 'url(#am-pearl)'}"/>`;
    top = (mini ? `
      ${pair('<path d="M16 112 L15 58 L52 29 L31 60Z" fill="#bbc1c6" opacity=".56"/>')}
      <path fill="url(#am-panel)" stroke="#25292d" d="M67 7 H113 L136 27 L112 65 Q115 86 105 87 H75 Q65 86 68 65 L44 27Z"/>
      <path d="M48 139 L67 105 H113 L132 139 L114 158 H66Z" fill="#50545a"/>
      <path d="M71 158 L76 199 H104 L109 158Z" fill="url(#am-pearl)"/>
      ${stop(65)}${camera(129,true)}` : `
      ${pair(`<path fill="#c8ced2" d="M15 124 L60 99 L57 111 L33 134Z"/>
        <circle cx="54" cy="115" r="4.5" fill="#474a4d" stroke="#dadde0"/>
        <path d="M36 57 L54 44" stroke="#981b22" stroke-width="5"/>`)}
      ${stop(54)}${camera(139,true)}`) + `
      ${pair('<rect class="am-lamp" x="17" y="209" width="30" height="3" rx="1.5"/>')}
      <text x="90" y="26" font-size="5.9" font-weight="bold" text-anchor="middle" fill="${mini ? '#bbbfc3' : '#75787b'}">MAMMOTION</text>`;
  } else {
    shell = mini
      ? 'M68 7 H112 L133 85 Q135 92 156 99 Q173 104 171 146 C169 193 146 213 90 213 C34 213 11 193 9 146 Q7 104 24 99 Q45 92 47 85Z'
      : 'M64 7 H116 L125 67 L163 85 Q177 94 175 128 C171 190 151 211 90 211 C29 211 9 190 5 128 Q3 94 17 85 L55 67Z';
    chassis = pair(`<path stroke="#35383b" stroke-width="19" d="M24 43 H80"/>
      ${tyre(mini ? 10 : 9,16,mini ? 26 : 35,mini ? 75 : 65)}`);
    top = `
      ${pair(`<path fill="#25282c" d="M${mini ? '28 125 Q26 166 39 180 L39 120Z' : '22 107 Q17 143 32 154 L35 108Z'}"/>
        <path class="am-lamp yuka-strip" d="M${mini ? '31 128 Q30 156 36 170 V125Z' : '25 112 Q23 139 30 147 L32 112Z'}"/>`)}
      <path fill="url(#am-panel)" stroke="#25282c" stroke-width="2" d="${mini ? 'M71 65 Q73 60 90 60 Q107 60 109 65 L117 184 Q117 194 106 194 H74 Q63 194 63 184Z' : 'M62 54 H118 L123 161 H57Z'}"/>
      <circle cx="90" cy="${mini ? 78 : 70}" r="9" fill="url(#am-pearl)" stroke="#15191f" stroke-width="2"/>
      ${stop(mini ? 108 : 99)}
      <path d="M86 125 H94 M86 130 H94 M86 135 H94" stroke="#6cad67" stroke-width="2"/>
      ${pair(`<circle cx="74" cy="${mini ? 77 : 65}" r="1.8" fill="#9fa5aa"/>`)}
      <circle cx="90" cy="${mini ? 78 : 70}" r="3.5" fill="#a3a7a8"/>
      <path d="M75 201 Q90 205 105 201" stroke="#697077" stroke-width="2" fill="none"/>
      ${camera(mini ? 173 : 155,false)}
      ${mini ? '<circle cx="90" cy="170" r="11" fill="#141619" stroke="#787d81"/><circle cx="90" cy="170" r="7" fill="#3d4249"/>' : '<path d="M66 46 H114" stroke="#e8c447" stroke-width="4"/>'}
      <text x="90" y="34" font-size="6" text-anchor="middle" font-weight="bold" fill="#74777b">MAMMOTION</text>`;
  }
  return `<defs>${paint}</defs>${chassis}
    <path d="${shell}" transform="translate(0 3)" fill="#23262a" stroke="#121519" stroke-width="4"/>
    <path d="${shell}" fill="url(#am-pearl)" stroke="#979ea5" stroke-width="1.5"/>
    ${top}
    <path class="am-edge" d="${shell}" fill="none" stroke-width="3"/>`;
}

function mammotionArt(model, compact, rain) {
  const body = mammotionBody(model);
  return `<svg id="svg" viewBox="${compact ? '21 -6 198 147' : '0 -6 240 147'}" role="img" aria-label="${model}">
    <defs>
      ${gradient('panel',['353638','555659','414244','303133'])}
      ${gradient('plate',['898a8c','626366','505154'],true)}
      ${gradient('stop',['ff6354','ed3024','a81810'],true)}
      <radialGradient id="am-shadow"><stop offset=".6" stop-opacity=".32"/><stop offset="1" stop-opacity="0"/></radialGradient>
    </defs>
    <g transform="translate(66 0) scale(.6)" font-family="Arial,sans-serif">
      <ellipse cx="90" cy="116" rx="105" ry="116" fill="url(#am-shadow)"/>
      ${pair(`${Array.from({length: 7}, (_, i) => `<path class="am-grass" stroke="${['#5a9949','#9bbf58','#88af5b'][i%3]}" stroke-width="2.4" stroke-linecap="round" d="M${5-i%3*7} ${108+i*10} l-4 -5" style="animation-delay:-${i*.13}s"/>`).join('')}`)}
      ${body}
    </g>
    <g class="rain">${rain}</g>
    <g transform="translate(189 19)" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path class="am-home" stroke="#3695ef" d="M-9 0 L0 -8 L9 0 M-6 -2 V7 H6 V-2"/>
      <path class="am-charge" fill="#ffb900" d="M1 -10 L-7 2 H-1 L-3 10 L7 -3 H1Z"/>
      <path class="am-pause" stroke="#f59e17" stroke-width="4" d="M-4 -6 V6 M4 -6 V6"/>
      <path class="am-leave" stroke="#28a56c" d="M0 -8 V8 M-6 2 L0 8 L6 2"/>
      <path class="am-alert" stroke="#ed4946" d="M0 -8 L9 8 H-9Z M0 -2 V1 M0 5 v.1"/>
      <path class="am-away" stroke="#9499a1" d="M-7 -7 L7 7 M-7 7 L7 -7"/>
    </g>
    <g class="am-battery" transform="translate(175 108)" fill="none" stroke="currentColor">
      <rect width="27" height="12" rx="2.5" stroke-width="1.5"/><path d="M30 4 V8" stroke-width="2"/>
      <rect class="am-level" x="2" y="2" height="8" rx="1" stroke="none"/>
    </g>
  </svg>`;
}



// Worx Landroid model fronts use only reported lawn_mower activity and native battery/error sensors.
// Do not infer mechanical motion, cutting, zone/path, safety, charging or live camera from HA state.
const WORX_MODELS = new Map([
 ['wr130e',{name:'Landroid S300 WR130E',w:361,d:507,h:205,shape:'s'}],
 ['wr141e',{name:'Landroid WR141E (M500 / S400)',w:404,d:558,h:205,shape:'m'}],
 ['wr142e',{name:'Landroid M700 WR142E',w:404,d:558,h:205,shape:'m'}],
 ['wr147e1',{name:'Landroid L1000 WR147E.1',w:428,d:628,h:225,shape:'l1'}],
 ['wr155e',{name:'Landroid L2000 WR155E',w:445,d:630,h:225,shape:'l2'}],
 ['wr206e',{name:'Landroid Vision M600 WR206E',w:460,d:626,h:265,shape:'vm'}],
 ['wr208e',{name:'Landroid Vision M800 WR208E',w:460,d:626,h:265,shape:'vm'}],
 ['wr213e',{name:'Landroid Vision L1300 WR213E',w:487,d:638,h:265,shape:'vl'}],
 ['wr216e',{name:'Landroid Vision L1600 WR216E',w:487,d:638,h:265,shape:'vl'}],
]);
const worxModel = c => {
 const id = String(c?.model || '').toLowerCase().match(/^worx_(wr[0-9]+e1?)_(front|top)$/);
 const model = id && WORX_MODELS.get(id[1]);
 return model ? {...model,id:id[1],view:id[2]} : null;
};
const worxOptions = Array.from(WORX_MODELS, ([id,m]) => ['front','top'].map(view=>({value:'worx_'+id+'_'+view,label:'Worx '+m.name+' ('+view+')'}))).flat();
// The same status panel serves all read-only mowers. Non-Worx selections use
// explicit HA mappings so that even installations with multiple brands stay isolated.
const gardenModels = [
  ['gardena_sileno_city_500', 'GARDENA smart SILENO city 500', 'city', 'silver-turquoise', '#e3e5e3', '#73777a'],
  ['bosch_indego_s_plus_500', 'Bosch Indego S+ 500', 'indego', 'green-black', '#64947f', '#12372c'],
  ['bosch_indego_m_plus_700', 'Bosch Indego M+ 700', 'indego', 'green-black', '#64947f', '#12372c'],
  ['navimow_i108', 'Segway Navimow i108', 'i', 'graphite-orange', '#475261', '#151920'],
  ['navimow_h800', 'Segway Navimow H800', 'h', 'grey-orange', '#aaa7a4', '#565355'],
  ['navimow_x315', 'Segway Navimow X315', 'x', 'silver-black-orange', '#fafbff', '#919dad'],
];
const gardenViews = new Map(gardenModels.flatMap(([id,name,shape,finish,light,dark]) =>
  ['front','top'].map(view => [id+'_'+view,{id,name,shape,finish,light,dark,view}])));
const gardenModel = c => {
  const key=String(c?.model || '').toLowerCase();
  return gardenViews.get(key) || gardenViews.get(key+'_front');
};
const gardenOptions = Array.from(gardenViews, ([value,m])=>({value,label:m.name+' ('+m.view+')'}));
const readOnlyModel = c => gardenModel(c) || worxModel(c);

// Hardware is static. These paths are confined to the illustration, above the HA status panel.
const gardenDeck = 'url(#garden-deck)', trim = 'url(#wx-plastic)';
const gardenPanel = (x,y) => `<g transform="translate(${x} ${y})">
  <rect width="28" height="25" rx="4" fill="${trim}" stroke="#141718"/>
  <rect x="3" y="2" width="22" height="6" rx="1" fill="#db302d"/>
  <rect x="5" y="10" width="18" height="6" rx="1" fill="#707980"/>
  <path d="M6 20H22" stroke="#989e9d" stroke-width="2.6" stroke-dasharray="3 2"/></g>`;
const gardenDisc = (x,y,r) => `<g transform="translate(${x} ${y})">
  <circle r="${r}" fill="url(#garden-metal)" stroke="#13181f"/>
  <circle r="${r*.49}" fill="#25262b" stroke="#535667"/>
  <circle r="${r*.28}" fill="#171a20"/></g>`;
const gardenFront = ({shape}) => {
  const city=shape==='city', bosch=shape==='indego', h=shape==='h', x=shape==='x';
  const base=`<ellipse cx="120" cy="104" rx="82" ry="9" fill="url(#wx-shadow)"/>
    ${worxTyre(47,43,19,58)}${worxTyre(174,43,19,58)}
    ${worxTyre(79,85,11,21)}${worxTyre(150,85,11,21)}`;
  if(city) return base+`<path d="M42 61Q43 38 72 34H168Q197 38 198 61L190 90Q183 99 120 99Q57 99 50 90Z" fill="${trim}"/>
    <path d="M44 57Q49 30 79 25Q120 20 161 25Q191 30 196 57Q185 73 120 74Q55 73 44 57Z" fill="${gardenDeck}"/>
    <path d="M69 39Q77 25 91 24H149Q163 25 171 39L158 50Q120 56 82 50Z" fill="#22272b" stroke="#00adbf" stroke-width="3"/>
    <path d="M49 69Q120 90 191 69M62 91H178" fill="none" stroke="#626366" stroke-width="1.7"/>
    <rect x="114" y="45" width="12" height="3" rx="1.5" fill="#080b0c"/>
    <text x="120" y="39" text-anchor="middle" fill="#ddd" font-size="6">GARDENA</text>`;
  if(bosch) return base+`<path d="M49 57Q46 39 66 30L85 26H155L174 30Q194 39 191 57L186 86L171 96H69L54 86Z" fill="${trim}"/>
    <path d="M48 68Q48 36 75 27L90 22H150L165 27Q192 36 192 68L176 81H64Z" fill="${gardenDeck}"/>
    <path d="M81 26H159L163 55L148 65H92L77 55Z" fill="${trim}"/>
    <path d="M98 23H142L144 30H96Z" fill="#dc3026"/><path d="M104 34H136L137 42H103Z" fill="#414648"/>
    <text x="120" y="56" text-anchor="middle" fill="#dfe2e0" font-weight="bold" font-size="7">BOSCH</text>
    <path d="M61 96L66 76H174L179 96L162 98L155 87H85L78 98Z" fill="#141719" stroke="#363e42" stroke-width="3"/>
    <path d="M75 96L78 84H162L165 96" stroke="#51585a" fill="none" stroke-width="2"/>`;
  return base+`<path d="M48 56Q48 33 76 28H164Q192 33 192 56L188 89L169 98H71L52 89Z" fill="${trim}"/>
    <path d="M45 62Q46 30 76 26H164Q194 30 195 62L187 79Q120 88 53 79Z" fill="${gardenDeck}"/>
    <path d="M67 35Q82 21 120 22Q158 21 173 35L166 52Q120 60 74 52Z" fill="${trim}"/>
    ${h?'':`<path d="M47 49L55 43V80L49 76ZM193 49L185 43V80L191 76Z" fill="#e95018"/>`}
    <rect x="131" y="23" width="19" height="5" rx="1" fill="#ce2526"/>
    ${h?`<path d="M47 75Q120 89 193 75L189 90Q120 103 51 90Z" fill="#ff6818"/>
      <path d="M52 79Q120 93 188 79" stroke="#ffab65" fill="none"/>
      <rect x="92" y="68" width="56" height="5" rx="2" fill="#211f1f"/>`:
      `<ellipse cx="112" cy="38" rx="24" ry="11" fill="url(#garden-metal)"/><ellipse cx="112" cy="37" rx="12" ry="5" fill="#22252a"/>
      <rect x="${x?88:108}" y="${x?49:55}" width="${x?64:24}" height="15" rx="6" fill="#12161c" stroke="#40454e"/>
      ${(x?[97,120,143]:[120]).map(cx=>`<circle cx="${cx}" cy="${x?56:62}" r="4" fill="#070b10" stroke="#485762"/><circle cx="${cx-1}" cy="${x?55:61}" r="1" fill="#7f94a9"/>`).join('')}
      <path d="M99 95V86Q120 82 141 86V95" stroke="#45494b" fill="#141619"/>`}
    <text x="120" y="${h?45:75}" font-size="6" text-anchor="middle" fill="${x?'#333':'#eee'}">NAVIMOW</text>`;
};
const gardenTop = ({shape}) => {
  const city=shape==='city', bosch=shape==='indego', h=shape==='h', x=shape==='x';
  const rim=city?'#00aebe':bosch?'#393f3e':h?'#47494c':'#ef5721';
  const deck=bosch?'M94 9H146L156 23V92L147 110H93L84 92V23Z':
    'M120 6Q155 6 157 32L161 79Q162 111 120 112Q78 111 79 79L83 32Q85 6 120 6Z';
  return `<ellipse cx="120" cy="63" rx="52" ry="57" fill="url(#wx-shadow)"/>
    <path d="${deck}" fill="${gardenDeck}" stroke="#25292c" stroke-width="3"/>
    ${[77,152].map(a=>`<g>${worxTyre(a,17,11,41)}<path d="M${a+5} 19v37" stroke="${rim}" stroke-width="2" stroke-dasharray="3 1"/></g>`).join('')}
    ${city?`<rect x="96" y="14" width="48" height="74" rx="22" fill="#353a3c" stroke="#00adbf" stroke-width="3"/>
      <rect x="101" y="10" width="38" height="7" rx="3" fill="#df4a21"/><circle cx="120" cy="78" r="3" fill="#111"/>
      <text x="120" y="64" fill="white" font-size="5" text-anchor="middle">GARDENA</text>`:
    bosch?`<path d="M100 12H140L145 72L134 84H106L95 72Z" fill="${trim}"/>${gardenPanel(106,16)}
      <text x="120" y="67" font-size="6" text-anchor="middle" fill="#ddd">BOSCH</text>
      <path d="M91 107L95 98H145L149 107" stroke="#26292a" stroke-width="5" fill="none"/>`:
    `<rect x="92" y="14" width="56" height="71" rx="15" fill="${trim}"/>
      ${gardenPanel(106,17)}${gardenDisc(120,63,17)}
      <path d="M96 88Q120 92 144 88" fill="none" stroke="#171b22" stroke-width="${x?7:3}"/>
      ${h?'<path d="M81 79Q82 110 120 110Q158 110 159 79" fill="none" stroke="#ff7317" stroke-width="6"/>':''}`}
  `;
};
const gardenArt = m => `<defs>
  <linearGradient id="garden-deck" x2="0" y2="1"><stop stop-color="${m.dark}"/><stop offset=".43" stop-color="${m.light}"/><stop offset=".95" stop-color="${m.dark}"/></linearGradient>
  <linearGradient id="garden-metal"><stop stop-color="#70737a"/><stop offset=".45" stop-color="#e5e9ef"/><stop offset="1" stop-color="#8b9099"/></linearGradient>
  </defs><g class="wx-shell" data-model="${m.id}" data-view="${m.view}" data-finish="${m.finish}">${m.view==='front'?gardenFront(m):gardenTop(m)}</g>`;

const readOnlyConfig = c => {
 if (!readOnlyModel(c)) return c;
 const out={...c, show_buttons:false};
 if (gardenModel(c)) delete out.entity_error;
 for (const k of ['entity_area','entity_time','entity_next_start','entity_blade','entity_rain','entity_status','entity_charging','entity_leaving','entity_progress','entity_zone','extra_tiles','extra_controls','tap_action','hold_action','double_tap_action','image']) delete out[k];
 return out;
};
const worxRules = {
 entity:'landroid_cloud.lawn_mower:mower+one',
 entity_battery:'landroid_cloud.sensor:battery+one',
 entity_error:'landroid_cloud.sensor:error+one'
};
// Additional activities reported by Landroid Cloud 7.2.0. Keep these neutral and static.
const worxExtra = new Set(['starting','edgecut','zoning','searching_zone','escaped_digital_fence','rain_delayed']);
const mowerActivity = (id,s,isWorx) => {
 if (!s) return 'unavailable';
 if (s.attributes?.assumed_state || !/^lawn_mower\./.test(String(id))) return 'unknown';
 const raw=String(s.state).toLowerCase().trim();
 return (isWorx && worxExtra.has(raw)) || ['mowing','returning','docked','paused','idle','error','unknown','unavailable'].includes(raw)?raw:'unknown';
};
const mowerBattery=(id,s)=>{
 if(!/^sensor\./.test(String(id)) || !s || s.attributes?.assumed_state || s.attributes?.device_class!=='battery' || s.attributes?.unit_of_measurement!=='%')return null;
 const v=String(s.state).trim(),n=Number(v);
 return /^\d+(?:\.\d+)?$/.test(v)&&Number.isFinite(n)&&n>=0&&n<=100?n:null;
};
const worxHasError=(id,s)=>/^sensor\./.test(String(id)) && s && !s.attributes?.assumed_state && s.attributes?.device_class==='enum' && !NO_ERR.test(String(s.state).trim());
const worxDefs=`<defs>
 <linearGradient id="wx-orange" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffaf37"/><stop offset=".20" stop-color="#f38a14"/><stop offset=".62" stop-color="#e36b03"/><stop offset="1" stop-color="#ad4404"/></linearGradient>
 <linearGradient id="wx-edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb64c"/><stop offset=".55" stop-color="#f27912"/><stop offset="1" stop-color="#bc4502"/></linearGradient>
 <linearGradient id="wx-plastic" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5c6268"/><stop offset=".24" stop-color="#303439"/><stop offset=".65" stop-color="#171a1e"/><stop offset="1" stop-color="#0b0e11"/></linearGradient>
 <linearGradient id="wx-rubber" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#16181b"/><stop offset=".3" stop-color="#44484b"/><stop offset=".65" stop-color="#323638"/><stop offset="1" stop-color="#121416"/></linearGradient>
 <linearGradient id="wx-panel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4e575e"/><stop offset=".32" stop-color="#181d22"/><stop offset="1" stop-color="#373d41"/></linearGradient>
 <radialGradient id="wx-lens"><stop stop-color="#9ac8df"/><stop offset=".30" stop-color="#384f64"/><stop offset=".55" stop-color="#142637"/><stop offset=".8" stop-color="#080e14"/><stop offset="1" stop-color="#273744"/></radialGradient>
 <radialGradient id="wx-shadow"><stop stop-color="#000" stop-opacity=".36"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 </defs>`;
const worxTyre=(x,y,w,h,spoke=false)=>`<g class="wx-wheel"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w*.27}" fill="url(#wx-rubber)" stroke="#191b1d" stroke-width="1"/>
 ${Array.from({length:8},(_,i)=>`<path d="M${x+.4} ${y+2+i*(h-4)/8}l${w-.8} 2.2" stroke="#1c1e21" stroke-width="2.4" fill="none"/><path d="M${x+1} ${y+1+i*(h-4)/8}l${w-2} 2.2" stroke="#656b6e" stroke-opacity=".45" stroke-width=".55"/>`).join('')}
 ${spoke?`<path d="M${x+w*.25} ${y+h*.2}v${h*.6}M${x+w*.75} ${y+h*.2}v${h*.6}" stroke="#e87816" stroke-width=".7" opacity=".7"/>`:''}</g>`;
const worxPanel=(x,y,w,h,dial)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#151a1f" stroke="#72787d" stroke-width=".6"/>
 <rect x="${x+w*.13}" y="${y+2}" width="${w*.74}" height="${h*.30}" rx="1" fill="#2c3438" stroke="#7b8286" stroke-width=".3"/>
 ${dial?`<circle cx="${x+w*.5}" cy="${y+h*.68}" r="${h*.18}" fill="#343a40" stroke="#787f85" stroke-width=".65"/><circle cx="${x+w*.5}" cy="${y+h*.68}" r="${h*.09}" fill="#1b2125"/>`:`<g fill="#767d82">${Array.from({length:6},(_,i)=>`<rect x="${x+3+(i%3)*(w-6)/3}" y="${y+h*.52+Math.floor(i/3)*3}" width="${(w-8)/3}" height="1.6" rx=".5"/>`).join('')}</g>`}</g>`;
const worxStop=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.3" fill="#b82f28" stroke="#551e1b" stroke-width=".55"/><text x="${x+w/2}" y="${y+h*.70}" font-size="${h*.45}" text-anchor="middle" fill="#ffc6b6" font-weight="bold">STOP</text>`;
// Vision uses a dark, segmented deck, silver bridge and orange trim rather than the classic rounded orange bonnet.
const worxVisionFront=m=>{
 const W=145*m.w/460,H=W*m.h/m.w,x=120-W/2,y=62-H/2,b=y+H,tw=W*.16;
 return `<ellipse cx="120" cy="${b+6}" rx="${W*.60}" ry="9" fill="url(#wx-shadow)"/>
 ${worxTyre(x-1,y+H*.28,tw,H*.75)}${worxTyre(x+W-tw+1,y+H*.28,tw,H*.75)}
 <path d="M${x+W*.10} ${y+H*.38} L${x+W*.25} ${y+H*.29} H${x+W*.75} L${x+W*.90} ${y+H*.38} L${x+W*.93} ${b-H*.13} H${x+W*.64} L${x+W*.60} ${b-H*.37} H${x+W*.40} L${x+W*.36} ${b-H*.13} H${x+W*.07}Z" fill="url(#wx-edge)" stroke="#77370e" stroke-width="1"/>
 <path d="M${x+W*.12} ${y+H*.39} L${x+W*.30} ${y+H*.32} H${x+W*.70} L${x+W*.88} ${y+H*.39} L${x+W*.93} ${b-H*.31} L${x+W*.64} ${b-H*.26} L${x+W*.58} ${b-H*.40} H${x+W*.42} L${x+W*.36} ${b-H*.26} L${x+W*.07} ${b-H*.31}Z" fill="url(#wx-plastic)" stroke="#53585d" stroke-width=".8"/>
 ${[.12,.19,.26,.33,.67,.74,.81,.88].map(k=>`<path d="M${x+W*k} ${b-H*.27}v${H*.13}" stroke="#171a1e" stroke-width="3"/>`).join('')}
 <path d="M${x+W*.25} ${y+H*.27} Q120 ${y+H*.11} ${x+W*.75} ${y+H*.27} L${x+W*.80} ${y+H*.51} L${x+W*.60} ${y+H*.58} H${x+W*.40} L${x+W*.20} ${y+H*.51}Z" fill="url(#wx-panel)" stroke="#454e57" stroke-width=".7"/>
 <path d="M${x+W*.20} ${y+H*.49} L${x+W*.40} ${y+H*.57} H${x+W*.60} L${x+W*.80} ${y+H*.49} L${x+W*.78} ${y+H*.59} L${x+W*.60} ${y+H*.68} H${x+W*.40} L${x+W*.22} ${y+H*.58}Z" fill="#aeb6bc" stroke="#6f787f" stroke-width=".7"/>
 <rect x="108" y="${y+H*.03}" width="24" height="${H*.32}" rx="6.5" fill="#353a3e" stroke="#9ea4a7" stroke-width="2"/><rect x="111" y="${y+H*.06}" width="18" height="${H*.25}" rx="4" fill="#11161b"/><circle cx="120" cy="${y+H*.18}" r="4.1" fill="url(#wx-lens)" stroke="#a53a30" stroke-width=".7"/>
 ${worxStop(107,y+H*.35,26,5)}<text x="120" y="${y+H*.54}" font-size="5.6" fill="#c6cbd0" text-anchor="middle" font-weight="bold">WORX</text>
 <path d="M111 ${b-H*.30}Q120 ${b-H*.40} 129 ${b-H*.30}L132 ${b+1}H108Z" fill="#939ca4" stroke="#40474f" stroke-width=".8"/>
 ${worxTyre(111,b-H*.23,18,H*.29)}
 <text x="${x+W*.23}" y="${b-H*.32}" font-size="5" text-anchor="middle" fill="#e37a17" font-weight="bold">VISION</text>`;
};
const worxFront=m=>{
 if(m.shape[0]==='v')return worxVisionFront(m);
 const vis=m.shape[0]==='v',s=m.shape==='s',l=m.shape[0]==='l',W=145*m.w/460,H=W*m.h/m.w,x=120-W/2,y=63-H/2,base=y+H,wh=W*.15;
 const shell=`M${x+W*.03} ${base-H*.25} Q${x} ${base-H*.52} ${x+W*.13} ${y+H*.25} Q${x+W*.2} ${y+H*.06} 120 ${y+H*.055} Q${x+W*.80} ${y+H*.06} ${x+W*.87} ${y+H*.25} Q${x+W} ${base-H*.52} ${x+W*.97} ${base-H*.25} L${x+W*.91} ${base-H*.12} H${x+W*.09}Z`;
 const lower=`M${x+W*.06} ${base-H*.28} Q120 ${base-H*.19} ${x+W*.94} ${base-H*.28} L${x+W*.90} ${base-H*.04} Q120 ${base+H*.025} ${x+W*.10} ${base-H*.04}Z`;
 const bumpers=vis?`<path d="M${x+W*.08} ${base-H*.29} L${x+W*.35} ${base-H*.29} L${x+W*.32} ${base-H*.10} H${x+W*.1}Z M${x+W*.65} ${base-H*.29} H${x+W*.92} L${x+W*.90} ${base-H*.10} H${x+W*.68}Z" fill="url(#wx-plastic)" stroke="#555b62" stroke-width=".6"/>
 <rect x="108" y="${base-H*.37}" width="24" height="12" rx="3.3" fill="#24292d" stroke="#5f686e" stroke-width=".8"/><circle cx="120" cy="${base-H*.37+6}" r="4.3" fill="url(#wx-lens)" stroke="#89949d" stroke-width=".55"/><circle cx="118.7" cy="${base-H*.37+4.8}" r="1.1" fill="#e3eef3" opacity=".72"/>`:`<path d="M${x+W*.12} ${base-H*.22} Q120 ${base-H*.16} ${x+W*.88} ${base-H*.22}" fill="none" stroke="#778087" stroke-width=".8"/>
 ${Array.from({length:s?5:12},(_,i)=>`<path d="M${x+W*.15+i*W*.70/(s?4:11)} ${base-H*.16}v${H*.083}" stroke="#42474c" stroke-width="1.35"/>`).join('')}`;
 return `<ellipse cx="120" cy="${base+1}" rx="${W*.58}" ry="9" fill="url(#wx-shadow)"/>
 ${worxTyre(x-1,y+H*.35,wh,H*.60,l&&m.shape==='l1')}${worxTyre(x+W-wh+1,y+H*.35,wh,H*.60,l&&m.shape==='l1')}
 ${l||m.shape==='vl'?`<rect x="${x+W*.29}" y="${base-H*.18}" width="10" height="10" rx="4" fill="url(#wx-rubber)"/><rect x="${x+W*.64}" y="${base-H*.18}" width="10" height="10" rx="4" fill="url(#wx-rubber)"/>`:`<rect x="115" y="${base-H*.18}" width="10" height="11" rx="4" fill="url(#wx-rubber)"/>`}
 <path d="${shell}" fill="url(#wx-orange)" stroke="#7c380c" stroke-width="1.25"/>
 <path d="M${x+W*.17} ${y+H*.21} Q120 ${y+H*.11} ${x+W*.83} ${y+H*.21} L${x+W*.78} ${y+H*.40} Q120 ${y+H*.32} ${x+W*.22} ${y+H*.40}Z" fill="url(#wx-edge)" stroke="#ffc061" stroke-opacity=".6" stroke-width=".6"/>
 <path d="M${x+W*.36} ${y+H*.08} L${x+W*.64} ${y+H*.08} L${x+W*.70} ${y+H*.24} Q120 ${y+H*.29} ${x+W*.30} ${y+H*.24}Z" fill="url(#wx-panel)" stroke="#353d43" stroke-width=".6"/>
 ${worxStop(112,y+H*.045,16,4.6)}<path d="${lower}" fill="${s?'url(#wx-edge)':'url(#wx-plastic)'}" stroke="#252a2c" stroke-width=".9"/>
 ${bumpers}
 <text x="120" y="${y+H*.47}" font-size="${vis?6:5.6}" font-weight="800" text-anchor="middle" fill="#202426" letter-spacing=".2">WORX</text>
 ${vis?`<text x="120" y="${y+H*.55}" font-size="3.2" font-weight="bold" fill="#343535" text-anchor="middle">LANDROID VISION</text>`:''}`;
};
const worxVisionTop=m=>{
 const W=77*m.w/460,D=W*m.d/m.w,x=120-W/2,y=6+(108-D)/2,b=y+D,wh=W*.18;
 return `<ellipse cx="120" cy="${y+D*.52}" rx="${W*.62}" ry="${D*.53}" fill="url(#wx-shadow)"/>
 ${worxTyre(x,y+D*.08,wh,D*.43)}${worxTyre(x+W-wh,y+D*.08,wh,D*.43)}
 <path d="M${x+W*.19} ${y+D*.12} L${x+W*.20} ${y+5} Q120 ${y-1} ${x+W*.80} ${y+5} L${x+W*.81} ${y+D*.12} L${x+W*.79} ${y+D*.48} L${x+W*.94} ${y+D*.59} L${x+W*.94} ${b-6} Q${x+W*.78} ${b+1} ${x+W*.59} ${b-6} L${x+W*.57} ${b-D*.18} H${x+W*.43} L${x+W*.41} ${b-6} Q${x+W*.22} ${b+1} ${x+W*.06} ${b-6} L${x+W*.06} ${y+D*.59} L${x+W*.21} ${y+D*.48}Z" fill="url(#wx-plastic)" stroke="#ee7c12" stroke-width="2"/>
 <path d="M${x+W*.16} ${y+D*.55} L${x+W*.40} ${y+D*.56} L${x+W*.40} ${b-9} Q${x+W*.25} ${b-4} ${x+W*.10} ${b-9}Z M${x+W*.84} ${y+D*.55} L${x+W*.60} ${y+D*.56} L${x+W*.60} ${b-9} Q${x+W*.75} ${b-4} ${x+W*.90} ${b-9}Z" fill="url(#wx-panel)" stroke="#626d75" stroke-width=".7"/>
 <rect x="${x+W*.25}" y="${y+D*.09}" width="${W*.50}" height="${D*.24}" rx="5" fill="url(#wx-panel)" stroke="#65717b" stroke-width=".7"/>
 <rect x="${x+W*.29}" y="${y+D*.12}" width="${W*.42}" height="${D*.09}" rx="1.7" fill="#171c20" stroke="#59656d" stroke-width=".5"/>
 ${worxPanel(120-W*.14,y+D*.32,W*.28,D*.17,true)}${worxStop(120-W*.13,y+D*.50,W*.26,D*.065)}
 <path d="M${x+W*.23} ${y+D*.48}L${x+W*.40} ${y+D*.58}H${x+W*.60}L${x+W*.77} ${y+D*.48}L${x+W*.75} ${y+D*.54}L${x+W*.60} ${y+D*.64}H${x+W*.40}L${x+W*.25} ${y+D*.54}Z" fill="#9da8b0" stroke="#48535c" stroke-width=".6"/>
 <circle cx="${x+W*.29}" cy="${y+D*.39}" r="${W*.06}" fill="#252d35" stroke="#767e85" stroke-width=".6"/>
 <text x="120" y="${y+D*.29}" font-size="4.8" text-anchor="middle" font-weight="bold" fill="#c0c8cc">WORX</text>
 <rect x="114" y="${b-D*.18}" width="12" height="14" rx="3" fill="#30373e" stroke="#aab3bb" stroke-width="1.2"/>
 <circle cx="120" cy="${b-D*.18+8}" r="3" fill="url(#wx-lens)" stroke="#7f97a6" stroke-width=".5"/>
 ${worxTyre(116,b-9,8,12)}<text x="${x+W*.25}" y="${b-14}" text-anchor="middle" font-size="4.2" fill="#e78222" font-weight="bold">VISION</text>`;
};
const worxTop=m=>{
 if(m.shape[0]==='v')return worxVisionTop(m);
 const vis=m.shape[0]==='v',s=m.shape==='s',l=m.shape[0]==='l',W=75*m.w/460,D=W*m.d/m.w,x=120-W/2,y=7+(108-D)/2,b=y+D,wh=W*.17,
 shell=`M120 ${b} Q${x+W*.08} ${b} ${x+W*.05} ${b-D*.20} L${x+W*.05} ${y+D*.44} Q${x+W*.15} ${y+D*.34} ${x+W*.16} ${y+D*.24} L${x+W*.16} ${y+D*.11} Q${x+W*.20} ${y+D*.01} 120 ${y+3} Q${x+W*.8} ${y+D*.01} ${x+W*.84} ${y+D*.11} L${x+W*.84} ${y+D*.24} Q${x+W*.85} ${y+D*.34} ${x+W*.95} ${y+D*.44} L${x+W*.95} ${b-D*.20} Q${x+W*.92} ${b} 120 ${b}Z`;
 return `<ellipse cx="120" cy="${y+D*.57}" rx="${W*.62}" ry="${D*.54}" fill="url(#wx-shadow)"/>
 ${worxTyre(x-1,y+D*.09,wh,D*.35,m.shape==='l1')}${worxTyre(x+W-wh+1,y+D*.09,wh,D*.35,m.shape==='l1')}
 <path d="${shell}" fill="${vis?'url(#wx-plastic)':'url(#wx-orange)'}" stroke="${vis?'#e87b17':'#8b3b05'}" stroke-width="${vis?2.1:1.1}"/>
 <path d="M${x+W*.14} ${y+D*.39} L${x+W*.86} ${y+D*.39} L${x+W*.91} ${b-D*.17} Q120 ${b-D*.06} ${x+W*.09} ${b-D*.17}Z" fill="${vis?'url(#wx-panel)':'url(#wx-edge)'}" stroke="${vis?'#69747b':'#ffb56a'}" stroke-width=".7"/>
 <path d="M${x+W*.22} ${y+D*.07}H${x+W*.78}L${x+W*.77} ${y+D*.38} Q120 ${y+D*.50} ${x+W*.23} ${y+D*.38}Z" fill="url(#wx-panel)" stroke="#20262a" stroke-width=".9"/>
 <rect x="${x+W*.33}" y="${y+D*.075}" width="${W*.34}" height="${D*.16}" rx="3" fill="#21272d" stroke="#606970" stroke-width=".5"/>
 ${worxPanel(120-W*.15,y+D*.25,W*.30,D*.17,l||vis)}
 ${worxStop(120-W*.14,y+D*.42,W*.28,D*.065)}
 <circle cx="${x+W*.20}" cy="${y+D*.48}" r="${W*.067}" fill="url(#wx-plastic)" stroke="#b9510d" stroke-width=".7"/><path d="M${x+W*.17} ${y+D*.48}h${W*.06}" stroke="#9ea4a7" stroke-width=".7"/>
 <text x="120" y="${b-D*.20}" font-size="6.1" font-weight="800" text-anchor="middle" fill="${vis?'#c1ccd2':'#202427'}">WORX</text>
 ${vis?`<path d="M${x+W*.1} ${b-D*.12} L${x+W*.36} ${b-D*.11} L${x+W*.36} ${b-2} H${x+W*.14}Z M${x+W*.64} ${b-D*.11} L${x+W*.9} ${b-D*.12} L${x+W*.86} ${b-2}H${x+W*.64}Z" fill="url(#wx-plastic)"/><rect x="114" y="${b-8}" width="12" height="7" rx="2" fill="#24292e"/><circle cx="120" cy="${b-5}" r="2.4" fill="url(#wx-lens)" stroke="#687986" stroke-width=".4"/>`:`<path d="M${x+W*.1} ${b-D*.11} Q120 ${b-D*.04} ${x+W*.9} ${b-D*.11}" fill="none" stroke="${s?'#b74d09':'#22282e'}" stroke-width="3.4"/>`}`;
};
const readOnlyArt=m=>`<svg id="svg" class="worx" viewBox="${m.view==='top'?'45 0 150 150':'20 0 200 150'}" role="img" aria-label="${esc((m.finish?'':'Worx ')+m.name+' '+m.view)}">${worxDefs}
 ${m.finish?gardenArt(m):`<g class="wx-shell" data-model="${m.id}" data-view="${m.view}" data-finish="orange-black" data-width="${m.w}" data-depth="${m.d}" data-height="${m.h}">${m.view==='top'?worxTop(m):worxFront(m)}</g>`}
 <g class="wx-report" transform="translate(70 120)"><rect class="wx-border" width="100" height="22" rx="6" fill="#232a32" stroke="#53606b" stroke-width=".7"/>
 <circle class="wx-dot" cx="11" cy="11" r="3.2" fill="#8f9ba5"/>
 <text class="wx-status" x="18" y="13.4" font-size="7.2" fill="#c6d1d8" font-weight="600">—</text>
 <g class="wx-battery" transform="translate(63 6.5)"><rect width="27" height="10" rx="1.5" fill="#38434d" stroke="#788792" stroke-width=".6"/><rect x="27.6" y="3" width="2" height="4" rx=".7" fill="#788792"/>
 <rect class="wx-level" x="1" y="1" width="0" height="8" rx=".8" fill="#63cf97"/><text class="wx-pct" x="13.5" y="7.3" font-size="6.1" text-anchor="middle" font-weight="bold" fill="#e3edf2">—</text></g>
 </g></svg>`;

const NO_ERR = /^(|none|no[ _]?error|ok|normal|0|unknown|unavailable)$/i;
// Langue de Home Assistant (no / nn → nb), utilisée quand `language` n'est pas configuré
const lang = (h, cfg) => window.applianceLang(I18N_MOW, cfg, h);
const ICONS_MOW = {
  start: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',
  dock: '<path d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3z"/>',
};

// Logique commune (états, services, stats) — le dessin est dans la carte « seule » ci-dessous
class ApplianceRobotMowerCard extends HTMLElement {
  // option `device` (see core/device.js)
  static deviceRules(c) {
    if (gardenModel(c)) return {};
    if (worxModel(c)) return [].concat(c.device || []).filter(Boolean).length === 1 ? worxRules : {};
    return {
      _: 'battery', entity: 'lawn_mower', entity_area: 'sensor:stats_area_mower!total', entity_time: 'sensor:stats_time!total', entity_next_start: 'sensor:next_start_timestamp',
      entity_blade: 'sensor:cutting_blade_usage_time|lifespan_blade', entity_status: 'sensor:mode', entity_error: 'sensor:error', entity_zone: 'sensor:work_area',
    };
  }
  static getStubConfig(hass) { return { entity: Object.keys((hass && hass.states) || {}).find((i) => i.startsWith('lawn_mower.')) || '' }; }

  static getConfigForm() {
    return {
      schema: [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'entity', required: true, selector: { entity: { domain: ['lawn_mower', 'vacuum'] } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [
          { value: 'default', label: window.applianceEditorLabel('bulb_model_drawing') }, { value: 'navimow_i105', label: 'Segway Navimow i105 / i105E (photo)' },
          ...Array.from(AUTOMOWERS, ([value, model]) => ({ value, label: 'Husqvarna Automower ' + model })),
          ...Array.from(MAMMOTION_MODELS, ([value, label]) => ({ value, label })),
          ...worxOptions, ...gardenOptions,
        ] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(),
        { name: 'extra_tiles', selector: { object: {} } },
        { name: 'entity_battery', selector: { entity: { domain: 'sensor', device_class: 'battery' } } },
        { name: 'entity_area', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_time', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_next_start', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_blade', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_rain', selector: { entity: { domain: ['binary_sensor', 'sensor'] } } },
        { name: 'entity_status', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_charging', selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entity_leaving', selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entity_progress', selector: { entity: { domain: 'sensor' } } },
        { name: 'entity_zone', selector: { entity: { domain: ['sensor', 'select', 'input_select'] } } },
        { name: 'entity_error', selector: { entity: { domain: 'sensor' } } },
        { type: 'grid', name: '', schema: [
          { name: 'show_battery', selector: { boolean: {} }, default: true },
          { name: 'show_area', selector: { boolean: {} }, default: true },
          { name: 'show_time', selector: { boolean: {} }, default: true },
          { name: 'show_next', selector: { boolean: {} }, default: true },
          { name: 'show_status', selector: { boolean: {} }, default: true },
          { name: 'show_blade', selector: { boolean: {} }, default: true },
          { name: 'show_buttons', selector: { boolean: {} }, default: true },
        ] },
        { name: 'layout', selector: { select: { mode: 'dropdown', options: ['default', 'compact'] } } },
        { name: 'image', selector: { text: {} } },
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(I18N_MOW),
      ],
      computeHelper: (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help') : undefined),
      computeLabel: (s) => {
        const own = { entity_progress: 'progress', entity_zone: 'zone', entity_charging: 'charging', entity_leaving: 'leaving' }[s.name];
        return own ? (I18N_MOW[lang()] || I18N_MOW.en)[own] || I18N_MOW.en[own] : window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name);
      },
    };
  }

  setConfig(config) {
    if (window.applianceSize) window.applianceSize(this, config);
    if (!config.entity && !(config.device && config.device.length)) throw new Error('entity (lawn_mower.xxx) requise');
    this._config = { show_battery: true, show_area: true, show_time: true, show_next: true, show_status: true,
      show_blade: true, show_buttons: true, ...config };
    this._config = readOnlyConfig(this._config);
    this._built = false; this._build();
  }
  set hass(h) {
    // Sans `language` dans la config, on suit la langue de Home Assistant (reconstruit si elle change)
    const l = this._config && lang(h, this._config);
    if (l && l !== this._lng) { this._lng = l; this._hass = h; this._built = false; this._build(); }
    this._hass = h; if (window.applianceChanged(this, h, this._config)) this._update(); }
  getCardSize() { return this._config && this._config.layout === 'compact' ? 3 : 6; }
  getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }
  _t(k) { return (I18N_MOW[lang(this._hass, this._config)] || I18N_MOW.en)[k] ?? I18N_MOW.en[k] ?? k; }
  // libellé perso (option labels) sinon traduction
  _l(k) { const L = this._config && this._config.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }

  _call(action) {
    if (!this._hass || readOnlyModel(this._config)) return;
    const domain = this._config.entity.split('.')[0];
    const map = domain === 'vacuum'
      ? { start: 'start', pause: 'pause', dock: 'return_to_base' }
      : { start: 'start_mowing', pause: 'pause', dock: 'dock' };
    this._hass.callService(domain, map[action], { entity_id: this._config.entity });
  }

  _st(id) { return id && this._hass && this._hass.states[id]; }
  // durée en minutes : unité du capteur (s, min, h, j) ou texte H:MM:SS ; sans unité, la valeur est en minutes
  _minutes(id) {
    const s = this._st(id); if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const raw = String(s.state).trim();
    if (/^\d+:\d{2}(:\d{2})?$/.test(raw)) { const p = raw.split(':').map(Number); return p.length === 3 ? p[0] * 60 + p[1] + p[2] / 60 : p[0] * 60 + p[1]; }
    const n = parseFloat(raw.replace(',', '.')); if (!Number.isFinite(n)) return null;
    const u = String((s.attributes && s.attributes.unit_of_measurement) || '').trim().toLowerCase();
    return /^(s|sec|secs|second|seconds|sek)$/.test(u) ? n / 60 : /^(h|hr|hrs|hour|hours|std)$/.test(u) ? n * 60 : /^(d|day|days|j|t)$/.test(u) ? n * 1440 : n;
  }

  // valeur traduite par Home Assistant quand c'est possible, null si le capteur ne donne rien
  _txt(id) {
    const s = this._st(id); if (!s || ['unavailable', 'unknown', ''].includes(s.state)) return null;
    try { return this._hass.formatEntityState ? this._hass.formatEntityState(s) : String(s.state); } catch (e) { return String(s.state); }
  }

  _num(id) {
    const s = this._st(id); if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const n = parseFloat(s.state); return Number.isFinite(n) ? n : null;
  }

  _update() {
    if (!this._built || !this._hass) return;
    const c = this._config, r = this.shadowRoot, e = this._st(c.entity);
    if(readOnlyModel(c)) return this._updateReadOnly();
    const am = mammotionModel(c) || automowerModel(c);
    if (!e && !am) return;
    const a = e?.attributes || {};
    const status = String((this._st(c.entity_status) || {}).state || a.status || '').toLowerCase();
    let st = e?.state === 'cleaning' ? 'mowing' : e?.state || 'unavailable';
    const offline = am && ['unavailable', 'unknown'].includes(st);
    if (!offline && !['mowing', 'docked', 'returning', 'paused', 'idle', 'error'].includes(st)) st = 'idle';
    // Automower Connect groups charging with docked and leaving the station with mowing.
    // Optional sensors distinguish charging from parking and leaving the base from mowing.
    if (st === 'docked' && (c.entity_charging ? this._st(c.entity_charging)?.state === 'on' : /charg/.test(status))) st = 'charging';
    const leaving = st === 'mowing' && this._st(c.entity_leaving)?.state === 'on';
    // entity_error (#1072) : texte de l'erreur ; « none » = pas d'erreur. La tonte ou le retour en cours reste affiché, avec le badge
    const errS = !offline && this._st(c.entity_error), errTxt = errS && !NO_ERR.test(String(errS.state).trim()) ? this._txt(c.entity_error) : '';
    if (errTxt && !['mowing', 'returning'].includes(st)) st = 'error';
    const rainS = this._st(c.entity_rain);
    const raining = !!rainS && (rainS.state === 'on' || /rain|pluie|wet/i.test(rainS.state));

    const svg = r.getElementById('svg');
    const drawingState = am && leaving ? 'leaving' : st;
    // Mammotion can report paused and charging at the same time.
    const pausedCharge = st === 'paused' && mammotionModel(c) && this._st(c.entity_charging)?.state === 'on';
    if (mammotionModel(c)) {
      // Signal a new state even when no battery entity is available.
      const next = drawingState + (pausedCharge ? '-charging' : '');
      if (svg.dataset.lastState && svg.dataset.lastState !== next && c.animations !== false &&
          !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        svg.animate?.([{ opacity: .8 }, { opacity: 1 }], { duration: 320, easing: 'ease-out', id: 'state-cue' });
      }
      svg.dataset.lastState = next;
    }
    svg.setAttribute('class', `${drawingState}${pausedCharge ? ' paused-charge' : ''}${am ? ' automower' : ''}${st === 'charging' ? ' docked' : ''}${raining ? ' raining' : ''}${!c.image && modelOf(c) ? ' photo' : ''}`);
    r.getElementById('card').classList.toggle('error', st === 'error' || !!errTxt);
    r.getElementById('err').textContent = errTxt || (st === 'error' ? (a.error || this._t('error')) : '');

    const active = { mowing: 'start', paused: 'pause', returning: 'dock', docked: 'dock', charging: 'dock' }[st];
    r.querySelectorAll('.btn').forEach((b) => b.classList.toggle('on', b.dataset.a === active));
    r.getElementById('btns').style.display = c.show_buttons ? '' : 'none';

    const batt = this._num(c.entity_battery) ?? (a.battery_level ?? null);
    if (am) {
      const pct = batt == null || batt === '' ? NaN : Number(batt);
      svg.querySelector('.am-battery').style.display = !offline && c.show_battery && Number.isFinite(pct) ? '' : 'none';
      if (Number.isFinite(pct)) {
        const level = svg.querySelector('.am-level');
        level.setAttribute('width', 23 * Math.min(100, Math.max(0, pct)) / 100);
        level.setAttribute('fill', pct < 20 ? '#ef4444' : pct < 40 ? '#f59e0b' : '#39ad70');
      }
    }
    const area = this._num(c.entity_area), time = this._minutes(c.entity_time), blade = this._num(c.entity_blade);
    // Prochain départ : timestamp → "ven. 14:30", sinon texte brut
    let next = null; const ns = this._st(c.entity_next_start);
    if (ns && !['unavailable', 'unknown'].includes(ns.state)) {
      const d = new Date(ns.state);
      next = isNaN(d) ? ns.state : d.toLocaleString(window.applianceLocale(c, this._hass, true).replace(/^en$/, 'en-GB'), { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    }
    const it = [], compact = c.layout === 'compact';
    const stateLabel = pausedCharge ? [this._t('paused'), this._t('charging')].join(' · ') : this._t(leaving ? 'leaving' : st);
    const stTxt = raining && st !== 'mowing' ? `${stateLabel} · ${this._t('rain')}` : stateLabel;
    if (compact) { r.getElementById('card').dataset.st = st; r.getElementById('cst').textContent = stTxt; }
    if (c.show_battery) it.push([this._l('battery'), batt === null ? '—' : `${Math.round(batt)} %`, c.entity_battery || c.entity]);
    if (c.show_status && !compact) it.push([this._l('status'), stTxt, c.entity_status || c.entity]);
    const prog = this._num(c.entity_progress), zone = this._txt(c.entity_zone);
    if (prog !== null) it.push([this._l('progress'), `${Math.round(prog)} %`, c.entity_progress]);
    if (zone !== null) it.push([this._l('zone'), zone, c.entity_zone]);
    if (c.show_area && area !== null) it.push([this._l('area'), `${Math.round(area)} m²`, c.entity_area]);
    if (c.show_time && time !== null) it.push([this._l('time'), Math.round(time) >= 60 ? `${Math.floor(Math.round(time) / 60)}h${String(Math.round(time) % 60).padStart(2, '0')}` : `${Math.round(time)} min`, c.entity_time]);
    if (c.show_next && next) it.push([this._l('next'), next, c.entity_next_start]);
    if (c.show_blade && blade !== null) it.push([this._l('blade'), `${Math.round(blade)} %`, c.entity_blade]);
    const stats = r.getElementById('stats');
    window.applianceLinkTiles(stats, this);
    if (compact) { stats.innerHTML = it.map(([l, v, id]) => `<div class="tile"${window.applianceTileAttrs(id)}><span class="val">${esc(v)}</span><span class="lbl">${esc(l)}</span></div>`).join(''); return; }
    stats.style.gridTemplateColumns = `repeat(${it.length > 4 ? Math.ceil(it.length / 2) : it.length}, 1fr)`;
    stats.innerHTML = it.map(([l, v, id]) => `<div class="stat"${window.applianceTileAttrs(id)}><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');
  }
}
window.customCards = window.customCards || [];

/* ───────────────────────────────────────────────────────────────
 * Variante « tondeuse seule » : pas de fond, pas de station, pas de pelouse
 * type: custom:appliance-robot-mower-solo-card  (mêmes options que la carte complète)
 * ─────────────────────────────────────────────────────────────── */
class ApplianceRobotMowerSoloCard extends ApplianceRobotMowerCard {
  // modèle en photo : roue qui tourne, brins d'herbe, anneau lumineux coloré selon l'état. Mêmes classes d'état que le dessin
  _photo(m, compact, rain) {
    const herbs = Array.from({ length: 14 }, (_, i) =>
      `<path class="pclip" d="M${130 + (i * 53) % 400} ${486 + (i * 17) % 22} q${i % 2 ? 6 : -6} -10 ${i % 3 ? 3 : -4} -22" stroke="${['#6cc457', '#3f9d35', '#8ad46f'][i % 3]}" style="--dx:${(i % 2 ? 1 : -1) * (24 + (i * 19) % 60)}px;--dy:${-(40 + (i * 23) % 70)}px;animation-delay:${(i * .13) % 1.1}s"/>`).join('');
    return `<svg viewBox="${compact ? '42 0 184 132' : '0 0 240 132'}" id="svg" class="photo">
        <defs><clipPath id="tyc"><path d="${m.tyre}"/></clipPath>
          <radialGradient id="msh"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
          <linearGradient id="wlt" x1=".85" y1=".1" x2=".2" y2=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
        <g class="rain">${rain}</g>
        <g transform="translate(${compact ? 48 : 40} 5) scale(.248)">
          <ellipse cx="330" cy="430" rx="330" ry="82" fill="url(#msh)"/>
          <g class="body">
            <image href="${m.img}" width="640" height="498"/>
            <g clip-path="url(#tyc)"><g transform="translate(198.8 357.7) rotate(153.93) scale(.6427 1.1732)"><circle class="lug" r="113" pathLength="100"/></g></g>
            <g transform="translate(198.8 357.7) rotate(153.93) scale(.6427 1.1732)"><g class="wh"><image href="${m.disc}" x="-100" y="-100" width="200" height="200" preserveAspectRatio="none"/></g></g>
            <ellipse cx="198.8" cy="357.7" rx="64.3" ry="117.3" transform="rotate(153.93 198.8 357.7)" fill="url(#wlt)"/>
            <path class="ring halo" d="${m.ring}"/><path class="ring" d="${m.ring}"/>
          </g>
          ${herbs}
        </g>
        <path class="ico bolt" d="M214 6 l-10 16 h7 l-3 13 l11 -17 h-7 z" fill="#ffd43b"/>
        <path class="ico home" d="M214 8 l-12 11 h4 v10 h6 v-7 h4 v7 h6 v-10 h4 z" fill="#3fa9ff"/>
        <path class="ico pz" d="M206 10 h5 v18 h-5z M216 10 h5 v18 h-5z" fill="#ffb300"/>
      </svg>`;
  }
  _updateReadOnly() {
    const c=this._config,r=this.shadowRoot,svg=r.getElementById('svg'),e=this._st(c.entity);
    const st=mowerActivity(c.entity,e,!!worxModel(c)),offline=st==='unavailable'||st==='unknown';
    const batt=offline?null:mowerBattery(c.entity_battery,this._st(c.entity_battery));
    const err=!offline&&worxHasError(c.entity_error,this._st(c.entity_error));
    const errTxt=err?this._txt(c.entity_error):null;
    const label=worxExtra.has(st)?this._txt(c.entity):this._t(st);
    const word=worxExtra.has(st) || lang(this._hass,c)!=='en' ? label : {mowing:'MOW',returning:'RETURN',docked:'DOCK',paused:'PAUSE',idle:'IDLE',error:'ERROR',unavailable:'—',unknown:'?'}[st];
    svg.setAttribute('class','worx '+st+(err?' has-error':''));
    const status=svg.querySelector('.wx-status');
    status.textContent=word;
    status.removeAttribute('textLength');
    if (word?.length>8) {
      status.setAttribute('lengthAdjust','spacingAndGlyphs');
      status.setAttribute('textLength','41');
    }
    svg.querySelector('.wx-report').style.display=c.show_status===false&&c.show_battery===false?'none':'';
    status.style.display=svg.querySelector('.wx-dot').style.display=c.show_status===false?'none':'';
    svg.querySelector('.wx-pct').textContent=batt==null?'—':Math.round(batt)+'%';
    svg.querySelector('.wx-battery').style.display=c.show_battery===false?'none':'';
    svg.querySelector('.wx-level').style.setProperty('--wx-width',batt==null?'0':String(batt/100));
    svg.querySelector('.wx-level').setAttribute('width',batt==null?'0':'25');
    svg.querySelector('.wx-level').setAttribute('fill',batt==null?'#53606b':batt<20?'#e66b64':batt<40?'#deb34e':'#69cd99');
    r.getElementById('card').dataset.st=st;
    r.getElementById('cst').textContent=label;
    r.getElementById('err').textContent=errTxt || (st==='error'?this._t('error'):'');
    r.getElementById('card').classList.toggle('error',st==='error'||!!err);
    r.getElementById('batt').textContent=batt==null?'—':Math.round(batt)+' %';
    r.getElementById('batt-tile').hidden=c.show_battery===false;
    r.getElementById('status-tile').hidden=c.show_status===false;
  }
  _buildReadOnly() {
    if(!this.shadowRoot)this.attachShadow({mode:'open'});
    const c=this._config,m=readOnlyModel(c),compact=c.layout==='compact';
    this.shadowRoot.innerHTML=`<style>
      :host{display:block;container-type:inline-size;height:100%}ha-card{padding:12px;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;min-width:0;overflow:hidden;height:100%;color:var(--primary-text-color,#ddd)}
      .wx-title{font-size:14px;font-weight:600;overflow-wrap:anywhere;line-height:1.25}
      .wx-art{width:min(100%,calc(250px * var(--illus-scale,1)));margin:auto;max-width:100%}
      .wx-art svg{width:100%;height:auto;display:block}
      .wx-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
      .wx-tile{padding:7px;background:var(--ac-tile-bg,rgba(127,127,127,.10));border-radius:8px;min-width:0;overflow-wrap:anywhere}
      .wx-tile[hidden]{display:none}.wx-v{font-size:14px;font-weight:600}.wx-l{font-size:11px;color:var(--secondary-text-color,#90989d)}
      #err{font-size:11px;color:#ed7c72;overflow-wrap:anywhere;min-width:0}#err:empty{display:none}
      .wx-level{transform-box:fill-box;transform-origin:left;transform:scaleX(var(--wx-width,0));transition:transform .5s ease-out,fill .3s}
      .wx-dot{transition:fill .25s}.mowing .wx-dot{fill:#62d298;animation:wx-pulse 2.2s ease-in-out infinite}
      .returning .wx-dot{fill:#63baed;animation:wx-pulse 2.2s ease-in-out infinite}.docked .wx-dot{fill:#65c99a}
      .paused .wx-dot{fill:#f0bd58}.error .wx-dot,.has-error .wx-dot{fill:#f1746d}
      .error .wx-border,.has-error .wx-border{stroke:#f1746d}.unknown .wx-border,.unavailable .wx-border{stroke-dasharray:1.5 1.5}
      .unavailable .wx-shell,.unknown .wx-shell{opacity:.52}
      @keyframes wx-pulse{50%{opacity:.45}}
      @media(prefers-reduced-motion:reduce){.worx *{animation:none!important;transition:none!important}}
      .wx-no-motion .worx *{animation:none!important;transition:none!important}
      .wx-compact{padding:8px;gap:6px}.wx-compact .wx-art{width:min(100%,185px)}
      @container (max-width:200px){ha-card{padding:8px;gap:6px}.wx-stats{grid-template-columns:minmax(0,1fr)}.wx-tile{padding:6px}.wx-title{font-size:12px}.wx-v{font-size:12px}}
    </style><ha-card id="card" class="${compact?'wx-compact ':''}${c.animations===false?'wx-no-motion':''}">
      <div class="wx-title">${esc(c.name||(m.finish?'':'Worx ')+m.name)}</div>
      <div class="wx-art">${readOnlyArt(m)}</div>
      <span id="err"></span>
      <div class="wx-stats">
        <div class="wx-tile" id="status-tile" ${c.show_status===false?'hidden':''}><div id="cst" class="wx-v">—</div><div class="wx-l">${esc(this._l('status'))}</div></div>
        <div class="wx-tile" id="batt-tile" ${c.show_battery===false?'hidden':''}><div id="batt" class="wx-v">—</div><div class="wx-l">${esc(this._l('battery'))}</div></div>
      </div></ha-card>`;
    this._built=true;
    if(this._hass)this._updateReadOnly();
  }
  _build() {
    // langue de ce rendu : le premier hass ne reconstruit pas le DOM si elle n'a pas changé
    this._lng = lang(this._hass, this._config);
    if(readOnlyModel(this._config)) return this._buildReadOnly();
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    const wheel = (x, y, rr) => `<g transform="translate(${x} ${y})"><circle r="${rr}" fill="#1b1b1b"/>
      <g class="spin">${[0, 45, 90, 135].map((a) => `<rect x="${-rr}" y="-.7" width="${rr * 2}" height="1.4" fill="#2e2e2e" transform="rotate(${a})"/>`).join('')}
      <circle r="${rr * .55}" fill="#8d959c"/><path d="M${-rr * .55} 0 H${rr * .55} M0 ${-rr * .55} V${rr * .55}" stroke="#4a4f55" stroke-width="1.2"/></g></g>`;
    const clips = Array.from({ length: 10 }, (_, i) =>
      `<path class="clip" d="M${36 + (i % 4) * 2} ${-3 - (i % 3) * 2} l2 -3" stroke="${i % 2 ? '#6cc457' : '#3f9d35'}" style="animation-delay:${i * .11}s"/>`).join('');
    const rain = Array.from({ length: 18 }, (_, i) =>
      `<line class="drop" x1="${14 + (i * 13) % 212}" y1="${-10 - (i * 9) % 30}" x2="${12 + (i * 13) % 212}" y2="${-2 - (i * 9) % 30}" style="animation-delay:${(i * .13) % 1}s"/>`).join('');
    const compact = this._config.layout === 'compact', img = String(this._config.image || '').trim();
    // option image : la photo de l'utilisateur remplace le dessin (mêmes classes d'état pour l'atténuer à l'arrêt)
    const mod = img ? null : modelOf(this._config);
    const am = automowerModel(this._config);
    const mm = mammotionModel(this._config);
    const art = mm ? mammotionArt(mm, compact, rain) : am ? automowerArt(am, compact, rain) : mod ? this._photo(mod, compact, rain) : img ? `<svg viewBox="${compact ? '0 0 120 140' : '0 0 240 132'}" id="svg"><image class="uimg" href="${esc(img)}" width="${compact ? 120 : 240}" height="${compact ? 140 : 132}" preserveAspectRatio="xMidYMid meet"/></svg>` : `
      <svg viewBox="${compact ? '30 0 196 132' : '0 0 240 132'}" id="svg">
        <defs><linearGradient id="shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f7f8"/><stop offset="1" stop-color="#b8bec4"/></linearGradient></defs>
        <g class="rain">${rain}</g>
        <g transform="translate(112 120) scale(2.05)">
          <ellipse cx="2" cy="1" rx="40" ry="3" fill="rgba(0,0,0,.25)"/>
          <g>${[[42, -14], [46, -8], [40, -20]].map(([x, y], i) => `<line class="speed" x1="${x}" y1="${y}" x2="${x + 8}" y2="${y}" style="animation-delay:${i * .2}s"/>`).join('')}</g>
          ${clips}
          <g class="body">
            <ellipse class="blade" cx="0" cy="-4" rx="14" ry="1.2"/>
            <path d="M-34 -6 Q-36 -22 -16 -27 L16 -28 Q34 -27 37 -12 L37 -6 Z" fill="url(#shell)"/>
            <path d="M-30 -18 Q-26 -26 -12 -27 L14 -28 Q28 -27 32 -18 Z" fill="#8bc34a"/>
            <path d="M-30 -18 H32" stroke="rgba(0,0,0,.12)" stroke-width=".6"/>
            <rect x="-36" y="-10" width="10" height="5" rx="2" fill="#30343a"/>
            <rect x="-6" y="-31" width="16" height="4" rx="2" fill="#30343a"/><circle cx="12" cy="-29" r="1.6" fill="#e53935"/>
            <path d="M8 -31 V-42" stroke="#30343a" stroke-width="1.6"/><circle cx="8" cy="-43" r="2.4" fill="#30343a"/>
            <circle class="led" cx="-14" cy="-23" r="1.8"/>
          </g>
          ${wheel(22, -9, 10)}${wheel(-24, -5, 5.5)}
        </g>
        <path class="ico bolt" d="M214 6 l-10 16 h7 l-3 13 l11 -17 h-7 z" fill="#ffd43b"/>
        <path class="ico home" d="M214 8 l-12 11 h4 v10 h6 v-7 h4 v7 h6 v-10 h4 z" fill="#3fa9ff"/>
        <path class="ico pz" d="M206 10 h5 v18 h-5z M216 10 h5 v18 h-5z" fill="#ffb300"/>
      </svg>`;
    const btns = `<div class="btns" id="btns">${['start', 'pause', 'dock'].map((a) => `<button class="btn" data-a="${a}"><svg viewBox="0 0 24 24">${ICONS_MOW[a]}</svg>${this._t(a)}</button>`).join('')}</div>`;
    this.shadowRoot.innerHTML = `
    <style>${COMMON_CSS_MOW}
      .body { animation:none; } .mowing .body { animation:bounce .35s ease-in-out infinite alternate; }
      .error .body { animation:shake .4s ease-in-out infinite; transform-origin:0 -10px; }
      .spin { transform:rotate(0); } .mowing .spin, .returning .spin { animation:spin .6s linear infinite; }
      .blade { fill:none; stroke:#9aa1a8; stroke-width:.8; stroke-dasharray:2 2; opacity:.35; }
      .mowing .blade { opacity:.9; animation:bladespin .12s linear infinite; }
      .clip { fill:none; stroke-width:1.4; stroke-linecap:round; opacity:0; transform-box:fill-box; transform-origin:center; } .mowing .clip { animation:fly .8s ease-out infinite; }
      .speed { stroke:var(--primary-text-color,#888); stroke-width:1; stroke-linecap:round; opacity:0; }
      .mowing .speed, .returning .speed { animation:streak .7s linear infinite; }
      .led { fill:#9e9e9e; } .mowing .led { fill:#43ff64; animation:blink 1.4s infinite; }
      .docked .led, .charging .led { fill:#43ff64; animation:breathe 2.4s ease-in-out infinite; }
      .returning .led { fill:#3fa9ff; } .paused .led { fill:#ffb300; animation:blink 1s infinite; } .error .led { fill:#ff3b30; animation:blink .5s infinite; }
      .rain { display:none; } .raining .rain { display:inline; }
      .drop { stroke:#7fb8ff; stroke-width:1.4; stroke-linecap:round; animation:fall 1s linear infinite; }
      .ico { opacity:0; transition:opacity .4s; }
      .charging .bolt, .docked .bolt { opacity:1; animation:breathe 1.6s ease-in-out infinite; }
      .returning .home { opacity:1; animation:hop 1s ease-in-out infinite; } .paused .pz { opacity:1; }
      /* Automower: state cues outside the fixed shell and on its light strips. */
      /* Mammotion: state cues outside the fixed shell and on its light strips. */
      .automower .am-tyre, .automower .am-grass { animation:none; }
      .automower .am-grass, .automower .am-edge { opacity:0; }
      .automower .am-lamp { fill:#a5a6a9; }
      .automower.mowing .am-tyre, .automower.leaving .am-tyre, .automower.returning .am-tyre { animation:tread .38s linear infinite; }
      .automower.mowing .am-grass { opacity:1; animation:scatter 1s ease-out infinite; }
      .automower.mowing .am-lamp, .automower.leaving .am-lamp, .automower.returning .am-lamp { fill:#edfcff; filter:drop-shadow(0 0 3px #99deff); }
      .automower .am-home, .automower .am-charge, .automower .am-pause, .automower .am-leave, .automower .am-alert, .automower .am-away { display:none; }
      .automower.docked:not(.charging) .am-home, .automower.returning .am-home, .automower.charging .am-charge,
      .automower.paused .am-pause, .automower.leaving .am-leave, .automower.error .am-alert,
      .automower.unavailable .am-away, .automower.unknown .am-away { display:inline; }
      .automower.returning .am-home, .automower.leaving .am-leave { animation:hop 1s ease-in-out infinite; }
      .automower.charging .am-charge, .automower.charging .am-level { animation:breathe 1.6s ease-in-out infinite; }
      .automower.error .am-edge, .error .automower.mowing .am-edge, .error .automower.returning .am-edge { opacity:1; stroke:#ef4444; animation:blink 1s infinite; }
      .automower.unavailable, .automower.unknown { opacity:.52; }
      .automower.mowing .am-lamp.yuka-strip, .automower.returning .am-lamp.yuka-strip, .automower.leaving .am-lamp.yuka-strip { fill:#67d275; filter:drop-shadow(0 0 3px #6fde90); }
      .automower.paused-charge .am-charge { display:inline; transform:translateY(23px); }
      .automower .am-battery { color:var(--secondary-text-color,#777); }
      @keyframes tread { to { stroke-dashoffset:10; } }
      @keyframes scatter { 0% { opacity:0; transform:translate(8px,10px) } 24% { opacity:1 } 100% { opacity:0; transform:translate(-15px,-28px) } }
      @media (prefers-reduced-motion:reduce) { #svg.automower * { animation:none !important; } }
      /* modèle en photo */
      .photo .body { transform-box:fill-box; transform-origin:50% 90%; } .photo.mowing .body { animation:pbounce .18s ease-in-out infinite alternate; }
      .wh { transform-origin:0 0; animation:pspin 2.2s linear infinite paused; } .mowing .wh, .returning .wh { animation-play-state:running; }
      .lug { fill:none; stroke:#8f1500; stroke-width:17; stroke-dasharray:1.6 3.4; opacity:0; transition:opacity .4s; }
      .mowing .lug, .returning .lug { opacity:.42; animation:plug 2.2s linear infinite; }
      .ring { fill:none; stroke:#3d8bff; stroke-width:6; stroke-linecap:round; stroke-linejoin:round; opacity:0; transition:opacity .4s, stroke .4s; }
      .ring.halo { stroke-width:20; filter:blur(7px); }
      .docked .ring, .charging .ring { opacity:.95; animation:breathe 2.4s ease-in-out infinite; } .mowing .ring, .returning .ring { opacity:.9; }
      .paused .ring { stroke:#ff9800; opacity:1; } .error .ring { stroke:#ff3b30; opacity:1; animation:blink 1s infinite; }
      .pclip { fill:none; stroke-width:5; stroke-linecap:round; opacity:0; transform-box:fill-box; transform-origin:center; } .mowing .pclip { animation:pfly 1.1s ease-out infinite; }
      @keyframes pbounce { to { transform:translateY(-2.4px) } }
      @keyframes pspin { to { transform:rotate(360deg) } }
      @keyframes plug { to { stroke-dashoffset:-100 } }
      @keyframes pfly { 0% { opacity:0; transform:translate(0,0) } 20% { opacity:1 } 100% { opacity:0; transform:translate(var(--dx),var(--dy)) rotate(200deg) } }
      @media (prefers-reduced-motion:reduce) { .photo *, .photo.mowing .body { animation:none !important; } }
      @keyframes bounce { to { transform:translateY(-.6px) } }
      @keyframes shake { 0%,100% { transform:rotate(0) } 25% { transform:rotate(-2deg) } 75% { transform:rotate(2deg) } }
      @keyframes spin { to { transform:rotate(-360deg) } }
      @keyframes bladespin { to { stroke-dashoffset:6 } }
      @keyframes fly { 0% { opacity:0; transform:translate(0,0) } 25% { opacity:1 } 100% { opacity:0; transform:translate(14px,-10px) rotate(160deg) } }
      @keyframes streak { 0% { opacity:0; transform:translateX(0) } 30% { opacity:.5 } 100% { opacity:0; transform:translateX(14px) } }
      @keyframes fall { from { transform:translateY(0) } to { transform:translateY(140px) } }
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
    this._built = true;
  }
}
const COMMON_CSS_MOW = `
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
  .btn.on { background:var(--primary-color,#43a047); color:#fff; }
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
define('appliance-robot-mower-solo-card', ApplianceRobotMowerSoloCard);
window.customCards.push({ type: 'appliance-robot-mower-solo-card', name: 'Appliance – Robot mower (solo) / Robot tondeuse (seul)', names: Object.fromEntries(Object.keys(I18N_MOW).map((l) => [l, `${I18N_MOW[l].name} (${l === 'fr' ? 'seul' : 'solo'})`])), description: 'Robot tondeuse seule (sans fond ni station), animée, avec commandes', preview: true });
})();
