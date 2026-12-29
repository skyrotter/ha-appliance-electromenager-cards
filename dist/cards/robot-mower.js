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
const I18N_MOW = {"en":{"name":"Robot mower","battery":"Battery","area":"Area","time":"Mowing","next":"Next start","status":"Status","blade":"Blade","rain":"Rain","start":"Mow","pause":"Pause","dock":"Dock","mowing":"Mowing","docked":"Docked","charging":"Charging","returning":"Returning","paused":"Paused","idle":"Idle","error":"Error","progress":"Progress","zone":"Zone"},"cs":{"name":"Robotická sekačka","battery":"Baterie","area":"Plocha","time":"Sečení","next":"Další start","status":"Stav","blade":"Nůž","rain":"Déšť","start":"Sekat","pause":"Pauza","dock":"Do stanice","mowing":"Seče","docked":"Ve stanici","charging":"Nabíjí se","returning":"Vrací se","paused":"Pozastaveno","idle":"Nečinná","error":"Chyba","progress":"Průběh","zone":"Zóna"},"da":{"name":"Robotplæneklipper","battery":"Batteri","area":"Areal","time":"Klipning","next":"Næste start","status":"Status","blade":"Kniv","rain":"Regn","start":"Klip","pause":"Pause","dock":"Dock","mowing":"Klipper","docked":"I ladestation","charging":"Oplader","returning":"Vender hjem","paused":"På pause","idle":"Inaktiv","error":"Fejl","progress":"Fremskridt","zone":"Zone"},"de":{"name":"Mähroboter","battery":"Akku","area":"Fläche","time":"Mähzeit","next":"Nächster Start","status":"Status","blade":"Messer","rain":"Regen","start":"Mähen","pause":"Pause","dock":"Station","mowing":"Mäht","docked":"In der Station","charging":"Lädt","returning":"Kehrt zurück","paused":"Pausiert","idle":"Inaktiv","error":"Fehler","progress":"Fortschritt","zone":"Zone"},"es":{"name":"Robot cortacésped","battery":"Batería","area":"Superficie","time":"Cortando","next":"Próximo inicio","status":"Estado","blade":"Cuchilla","rain":"Lluvia","start":"Cortar","pause":"Pausa","dock":"Base","mowing":"Cortando","docked":"En la base","charging":"Cargando","returning":"Volviendo","paused":"En pausa","idle":"Inactivo","error":"Error","progress":"Progreso","zone":"Zona"},"fr":{"name":"Robot tondeuse","battery":"Batterie","area":"Surface","time":"Tonte","next":"Prochain départ","status":"Statut","blade":"Lame","rain":"Pluie","start":"Tondre","pause":"Pause","dock":"Base","mowing":"Tonte","docked":"À la base","charging":"En charge","returning":"Retour base","paused":"En pause","idle":"Inactif","error":"Erreur","progress":"Progression","zone":"Zone"},"hu":{"name":"Robotfűnyíró","battery":"Akkumulátor","area":"Terület","time":"Nyírás","next":"Következő indítás","status":"Állapot","blade":"Penge","rain":"Eső","start":"Nyírás","pause":"Szünet","dock":"Dokkolás","mowing":"Nyírás","docked":"Dokkolva","charging":"Töltés","returning":"Visszatérés","paused":"Szüneteltetve","idle":"Tétlen","error":"Hiba","progress":"Haladás","zone":"Zóna"},"it":{"name":"Robot tagliaerba","battery":"Batteria","area":"Superficie","time":"Taglio","next":"Prossimo avvio","status":"Stato","blade":"Lama","rain":"Pioggia","start":"Taglia","pause":"Pausa","dock":"Base","mowing":"Taglio in corso","docked":"Alla base","charging":"In carica","returning":"Ritorno alla base","paused":"In pausa","idle":"Inattivo","error":"Errore","progress":"Avanzamento","zone":"Zona"},"nb":{"name":"Robotgressklipper","battery":"Batteri","area":"Areal","time":"Klipping","next":"Neste start","status":"Status","blade":"Kniver","rain":"Regn","start":"Klipp","pause":"Pause","dock":"Til lader","mowing":"Klipper","docked":"I laderen","charging":"Lader","returning":"På vei hjem","paused":"Pause","idle":"Inaktiv","error":"Feil","progress":"Fremdrift","zone":"Sone"},"nl":{"name":"Robotmaaier","battery":"Batterij","area":"Oppervlakte","time":"Maaitijd","next":"Volgende start","status":"Status","blade":"Mes","rain":"Regen","start":"Maaien","pause":"Pauze","dock":"Naar basis","mowing":"Aan het maaien","docked":"In basis","charging":"Laden","returning":"Keert terug","paused":"Gepauzeerd","idle":"Inactief","error":"Fout","progress":"Voortgang","zone":"Zone"},"pl":{"name":"Robot koszący","battery":"Bateria","area":"Powierzchnia","time":"Koszenie","next":"Następny start","status":"Status","blade":"Nóż","rain":"Deszcz","start":"Koś","pause":"Pauza","dock":"Stacja","mowing":"Koszenie","docked":"W stacji","charging":"Ładowanie","returning":"Powrót","paused":"Wstrzymano","idle":"Bezczynny","error":"Błąd","progress":"Postęp","zone":"Strefa"},"pt-BR":{"name":"Robô cortador de grama","battery":"Bateria","area":"Área","time":"Cortando grama","next":"Próximo início","status":"Estado","blade":"Lâmina","rain":"Chuva","start":"Cortar grama","pause":"Pausa","dock":"Base","mowing":"Cortando grama","docked":"Na base","charging":"Carregando","returning":"Retornando","paused":"Em pausa","idle":"Inativo","error":"Erro","progress":"Progresso","zone":"Zona"},"pt-PT":{"name":"Robô corta-relva","battery":"Bateria","area":"Área","time":"A cortar relva","next":"Próximo início","status":"Estado","blade":"Lâmina","rain":"Chuva","start":"Cortar relva","pause":"Pausa","dock":"Base","mowing":"A cortar relva","docked":"Na base","charging":"A carregar","returning":"A regressar","paused":"Em pausa","idle":"Inativo","error":"Erro","progress":"Progresso","zone":"Zona"},"ro":{"name":"Robot de tuns iarba","battery":"Baterie","area":"Suprafață","time":"Cosire","next":"Următoarea pornire","status":"Stare","blade":"Lamă","rain":"Ploaie","start":"Cosește","pause":"Pauză","dock":"Bază","mowing":"Cosește","docked":"La bază","charging":"Se încarcă","returning":"Revine la bază","paused":"În pauză","idle":"Inactiv","error":"Eroare","progress":"Progres","zone":"Zonă"},"ru":{"name":"Робот-газонокосилка","battery":"Батарея","area":"Площадь","time":"Стрижка","next":"Следующий запуск","status":"Статус","blade":"Нож","rain":"Дождь","start":"Косить","pause":"Пауза","dock":"На базу","mowing":"Стрижка","docked":"На базе","charging":"Зарядка","returning":"Возврат","paused":"Пауза","idle":"Простой","error":"Ошибка","progress":"Прогресс","zone":"Зона"},"sr":{"name":"Робот косилица","battery":"Батерија","area":"Површина","time":"Кошење","next":"Следећи почетак","status":"Статус","blade":"Сечиво","rain":"Киша","start":"Коси","pause":"Пауза","dock":"На станицу","mowing":"Кошење","docked":"На станици","charging":"Пуњење","returning":"Враћа се","paused":"Паузирано","idle":"Мировање","error":"Грешка","progress":"Напредак","zone":"Зона"},"sr-Latn":{"name":"Robot kosilica","battery":"Baterija","area":"Površina","time":"Košenje","next":"Sledeći početak","status":"Status","blade":"Sečivo","rain":"Kiša","start":"Kosi","pause":"Pauza","dock":"Na stanicu","mowing":"Košenje","docked":"Na stanici","charging":"Punjenje","returning":"Vraća se","paused":"Pauzirano","idle":"Mirovanje","error":"Greška","progress":"Napredak","zone":"Zona"},"sv":{"name":"Robotgräsklippare","battery":"Batteri","area":"Yta","time":"Klipper","next":"Nästa start","status":"Status","blade":"Kniv","rain":"Regn","start":"Klipp","pause":"Paus","dock":"Docka","mowing":"Klipper","docked":"Dockad","charging":"Laddar","returning":"Återvänder","paused":"Pausad","idle":"Inaktiv","error":"Fel","progress":"Förlopp","zone":"Zon"},"tr":{"name":"Robot çim biçme","battery":"Pil","area":"Alan","time":"Biçme","next":"Sonraki başlatma","status":"Durum","blade":"Bıçak","rain":"Yağmur","start":"Biç","pause":"Duraklat","dock":"İstasyona dön","mowing":"Biçiyor","docked":"İstasyonda","charging":"Şarj oluyor","returning":"Dönüyor","paused":"Duraklatıldı","idle":"Boşta","error":"Hata","progress":"İlerleme","zone":"Bölge"},"uk":{"name":"Робот-газонокосарка","battery":"Батарея","area":"Площа","time":"Кошення","next":"Наступний запуск","status":"Стан","blade":"Ніж","rain":"Дощ","start":"Косити","pause":"Пауза","dock":"На базу","mowing":"Кошення","docked":"На базі","charging":"Заряджається","returning":"Повертається","paused":"На паузі","idle":"Очікування","error":"Помилка","progress":"Прогрес","zone":"Зона"}};
// Modèles en photo détourée (option model) : img 640 x 498, disc = disque de la roue remis à plat, tyre / ring = tracés du pneu et de l'anneau lumineux
const MODELS_MOW = {
  navimow_i105: {"img": window.__acImg("robot-mower",0), "disc": window.__acImg("robot-mower",1), "tyre": "M155 213L144 218L140 222L141 228L137 232L130 231L119 238L117 244L119 258L114 268L107 272L105 283L110 290L110 318L107 323L108 329L114 337L122 364L120 373L123 380L130 385L145 413L145 420L149 426L156 428L176 451L177 459L182 464L192 464L208 475L213 484L222 489L234 483L241 483L247 491L254 493L268 488L269 482L278 480L281 483L294 475L295 472L295 459L292 451L289 450L289 445L299 445L302 439L300 396L303 387L300 385L299 375L288 342L287 330L284 329L284 324L267 291L260 282L259 278L245 259L232 247L227 239L216 232L208 224L195 224L193 216L190 214L178 217L177 212L174 211L170 212L170 217L160 218Z", "ring": "M157.8 152.4L164.9 164.6L172.0 171.4L179.1 175.3L214.7 190.4L221.8 193.4L229.0 195.4L236.1 196.6L243.2 197.8L250.3 198.4L257.4 199.0L264.5 199.6L271.7 199.6L278.8 199.3L285.9 199.0L293.0 198.4L300.1 197.8L307.2 196.6L314.4 195.4L321.5 193.7L328.6 191.9L335.7 189.5L342.8 187.1L350.0 184.2L357.1 180.3L364.2 176.2L371.3 170.2L378.4 162.5"}, // Segway Navimow i105 / i105E (#1072)
};
const modelOf = (c) => { const m = String(c.model || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^segway_/, ''); return MODELS_MOW[m] || MODELS_MOW[m.replace(/e$/, '')] || null; };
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
  static get deviceRules() {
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
          { value: 'default', label: window.applianceEditorLabel('bulb_model_drawing') }, { value: 'navimow_i105', label: 'Segway Navimow i105 / i105E (photo)' }] } } },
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
        const own = { entity_progress: 'progress', entity_zone: 'zone' }[s.name];
        return own ? (I18N_MOW[lang()] || I18N_MOW.en)[own] || I18N_MOW.en[own] : window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name);
      },
    };
  }

  setConfig(config) {
    if (window.applianceSize) window.applianceSize(this, config);
    if (!config.entity && !(config.device && config.device.length)) throw new Error('entity (lawn_mower.xxx) requise');
    this._config = { show_battery: true, show_area: true, show_time: true, show_next: true, show_status: true,
      show_blade: true, show_buttons: true, ...config };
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
    if (!this._hass) return;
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
    if (!e) return;
    const a = e.attributes || {};
    const status = String((this._st(c.entity_status) || {}).state || a.status || '').toLowerCase();
    let st = e.state === 'cleaning' ? 'mowing' : e.state;
    if (!['mowing', 'docked', 'returning', 'paused', 'idle', 'error'].includes(st)) st = 'idle';
    if (st === 'docked' && /charg/.test(status)) st = 'charging';
    // entity_error (#1072) : texte de l'erreur ; « none » = pas d'erreur. La tonte ou le retour en cours reste affiché, avec le badge
    const errS = this._st(c.entity_error), errTxt = errS && !NO_ERR.test(String(errS.state).trim()) ? this._txt(c.entity_error) : '';
    if (errTxt && !['mowing', 'returning'].includes(st)) st = 'error';
    const rainS = this._st(c.entity_rain);
    const raining = !!rainS && (rainS.state === 'on' || /rain|pluie|wet/i.test(rainS.state));

    r.getElementById('svg').setAttribute('class', `${st}${st === 'charging' ? ' docked' : ''}${raining ? ' raining' : ''}${!c.image && modelOf(c) ? ' photo' : ''}`);
    r.getElementById('card').classList.toggle('error', st === 'error' || !!errTxt);
    r.getElementById('err').textContent = errTxt || (st === 'error' ? (a.error || this._t('error')) : '');

    const active = { mowing: 'start', paused: 'pause', returning: 'dock', docked: 'dock', charging: 'dock' }[st];
    r.querySelectorAll('.btn').forEach((b) => b.classList.toggle('on', b.dataset.a === active));
    r.getElementById('btns').style.display = c.show_buttons ? '' : 'none';

    const batt = this._num(c.entity_battery) ?? (a.battery_level ?? null);
    const area = this._num(c.entity_area), time = this._minutes(c.entity_time), blade = this._num(c.entity_blade);
    // Prochain départ : timestamp → "ven. 14:30", sinon texte brut
    let next = null; const ns = this._st(c.entity_next_start);
    if (ns && !['unavailable', 'unknown'].includes(ns.state)) {
      const d = new Date(ns.state);
      next = isNaN(d) ? ns.state : d.toLocaleString(window.applianceLocale(c, this._hass, true).replace(/^en$/, 'en-GB'), { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    }
    const it = [], compact = c.layout === 'compact';
    const stTxt = raining && st !== 'mowing' ? `${this._t(st)} · ${this._t('rain')}` : this._t(st);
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
  _build() {
    // langue de ce rendu : le premier hass ne reconstruit pas le DOM si elle n'a pas changé
    this._lng = lang(this._hass, this._config);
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
    const art = mod ? this._photo(mod, compact, rain) : img ? `<svg viewBox="${compact ? '0 0 120 140' : '0 0 240 132'}" id="svg"><image class="uimg" href="${esc(img)}" width="${compact ? 120 : 240}" height="${compact ? 140 : 132}" preserveAspectRatio="xMidYMid meet"/></svg>` : `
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
