/* ================================================================== */
/* appliance-deye-pro-b-battery-card.js                                    */
/* ================================================================== */
(() => {
"use strict";
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
/* appliance-deye-pro-b-battery-card — batterie rack Deye SE-G5.1 Pro-B, modules empilables
 * type: custom:appliance-deye-pro-b-battery-card
 * Sur chaque module : charge en % sur un écran, 5 LED de charge, voyant de santé vert / orange / rouge, interrupteur marche / arrêt.
 */
const I18N_DEYE = {"en":{"name":"Deye Pro-B battery","power":"Power","energy":"Energy","temp":"Temperature","charging":"Charging","discharging":"Discharging","idle":"Idle","off":"Off","full":"Full in","empty":"Empty in","low":"Low battery","health":"Health"},"cs":{"name":"Baterie Deye Pro-B","power":"Výkon","energy":"Energie","temp":"Teplota","charging":"Nabíjí se","discharging":"Vybíjí se","idle":"Nečinná","off":"Vypnuto","full":"Plná za","empty":"Prázdná za","low":"Slabá baterie","health":"Zdraví"},"da":{"name":"Deye Pro-B-batteri","power":"Effekt","energy":"Energi","temp":"Temperatur","charging":"Oplader","discharging":"Aflader","idle":"Inaktiv","off":"Slukket","full":"Fuld om","empty":"Tom om","low":"Lavt batteri","health":"Sundhed"},"de":{"name":"Deye Pro-B-Batterie","power":"Leistung","energy":"Energie","temp":"Temperatur","charging":"Lädt","discharging":"Entlädt","idle":"Ruhe","off":"Aus","full":"Voll in","empty":"Leer in","low":"Batterie schwach","health":"Zustand"},"es":{"name":"Batería Deye Pro-B","power":"Potencia","energy":"Energía","temp":"Temperatura","charging":"Cargando","discharging":"Descargando","idle":"Inactiva","off":"Apagada","full":"Llena en","empty":"Vacía en","low":"Batería baja","health":"Salud"},"fr":{"name":"Batterie Deye Pro-B","power":"Puissance","energy":"Énergie","temp":"Température","charging":"En charge","discharging":"En décharge","idle":"Repos","off":"Arrêt","full":"Plein dans","empty":"Vide dans","low":"Batterie faible","health":"Santé"},"hu":{"name":"Deye Pro-B akkumulátor","power":"Teljesítmény","energy":"Energia","temp":"Hőmérséklet","charging":"Töltés","discharging":"Kisütés","idle":"Tétlen","off":"Kikapcsolva","full":"Tele","empty":"Üres","low":"Alacsony akkuszint","health":"Állapot"},"it":{"name":"Batteria Deye Pro-B","power":"Potenza","energy":"Energia","temp":"Temperatura","charging":"In carica","discharging":"In scarica","idle":"Inattiva","off":"Spenta","full":"Carica completa tra","empty":"Scarica completa tra","low":"Batteria scarica","health":"Salute"},"nb":{"name":"Deye Pro-B-batteri","power":"Effekt","energy":"Energi","temp":"Temperatur","charging":"Lader","discharging":"Utlader","idle":"Inaktiv","off":"Av","full":"Full om","empty":"Tom om","low":"Lavt batteri","health":"Helse"},"nl":{"name":"Deye Pro-B-batterij","power":"Vermogen","energy":"Energie","temp":"Temperatuur","charging":"Laden","discharging":"Ontladen","idle":"Inactief","off":"Uit","full":"Vol over","empty":"Leeg over","low":"Batterij bijna leeg","health":"Gezondheid"},"pl":{"name":"Akumulator Deye Pro-B","power":"Moc","energy":"Energia","temp":"Temperatura","charging":"Ładowanie","discharging":"Rozładowywanie","idle":"Bezczynny","off":"Wyłączony","full":"Pełna za","empty":"Pusta za","low":"Niski poziom baterii","health":"Kondycja"},"pt-BR":{"name":"Bateria Deye Pro-B","power":"Potência","energy":"Energia","temp":"Temperatura","charging":"Carregando","discharging":"Descarregando","idle":"Inativo","off":"Desligada","full":"Cheia em","empty":"Vazia em","low":"Bateria fraca","health":"Saúde"},"pt-PT":{"name":"Bateria Deye Pro-B","power":"Potência","energy":"Energia","temp":"Temperatura","charging":"A carregar","discharging":"A descarregar","idle":"Inativo","off":"Desligada","full":"Cheia em","empty":"Vazia em","low":"Bateria fraca","health":"Saúde"},"ro":{"name":"Baterie Deye Pro-B","power":"Putere","energy":"Energie","temp":"Temperatură","charging":"Se încarcă","discharging":"Se descarcă","idle":"Repaus","off":"Oprită","full":"Plină în","empty":"Goală în","low":"Baterie slabă","health":"Sănătate"},"ru":{"name":"Батарея Deye Pro-B","power":"Мощность","energy":"Энергия","temp":"Температура","charging":"Зарядка","discharging":"Разрядка","idle":"Простой","off":"Выключена","full":"Полный заряд через","empty":"Разрядка через","low":"Низкий заряд","health":"Состояние"},"sr":{"name":"Deye Pro-B батерија","power":"Снага","energy":"Енергија","temp":"Температура","charging":"Пуњење","discharging":"Пражњење","idle":"Мировање","off":"Искључено","full":"Пуна за","empty":"Празна за","low":"Слаба батерија","health":"Здравље"},"sr-Latn":{"name":"Deye Pro-B baterija","power":"Snaga","energy":"Energija","temp":"Temperatura","charging":"Punjenje","discharging":"Pražnjenje","idle":"Mirovanje","off":"Isključeno","full":"Puna za","empty":"Prazna za","low":"Slaba baterija","health":"Zdravlje"},"sv":{"name":"Deye Pro-B-batteri","power":"Effekt","energy":"Energi","temp":"Temperatur","charging":"Laddar","discharging":"Laddar ur","idle":"Inaktiv","off":"Av","full":"Full om","empty":"Tom om","low":"Lågt batteri","health":"Hälsa"},"tr":{"name":"Deye Pro-B batarya","power":"Güç","energy":"Enerji","temp":"Sıcaklık","charging":"Şarj oluyor","discharging":"Deşarj oluyor","idle":"Boşta","off":"Kapalı","full":"Dolu olmasına","empty":"Boş olmasına","low":"Düşük batarya","health":"Sağlık"},"uk":{"name":"Акумулятор Deye Pro-B","power":"Потужність","energy":"Енергія","temp":"Температура","charging":"Заряджається","discharging":"Розряджається","idle":"Очікування","off":"Вимкнено","full":"Повний через","empty":"Порожній через","low":"Низький заряд","health":"Стан"}};
const lang = (h, cfg) => window.applianceLang(I18N_DEYE, cfg, h);
/* Taille d'un module (façade + pieds) dans son repère : les pieds reposent sur le dessus du module suivant, le pas vertical est donc
   la hauteur totale. 5,12 kWh par module (fiche technique Deye). */
const DEYE = { w: 300, face: 90, h: 118, kwh: 5.12, max: 8 };
const list = (v) => (Array.isArray(v) ? v : [v]).filter(Boolean);
// nombre de modules : count, ou le nombre de capteurs par module s'il y en a plus
const moduleCount = (c) => Math.max(1, Math.min(DEYE.max, Math.max(Math.round(Number(c.count)) || 1, ...[c.entity_module_soc, c.entity_health, c.entity_switch].map((v) => list(v).length))));
// colonnes : module_columns (1 ou 2), sinon deux au-delà de 4 modules
const moduleCols = (c) => { const n = moduleCount(c), k = Number(c.module_columns); return n > 1 && (k === 1 || k === 2) ? k : n > 4 ? 2 : 1; };
const HEALTH_COLOR = { ok: '#43a047', warn: '#ffa000', bad: '#e53935' };
const OWN_LABELS = ['count', 'module_columns', 'entity_module_soc', 'entity_temperature', 'entity_health', 'health_warn', 'health_bad', 'entity_switch', 'show_health'];

class ApplianceDeyeProBBatteryCard extends HTMLElement {
  // option `device` (see core/device.js)
  static get deviceRules() {
    return {
      _: 'temperature', entity_soc: 'sensor@battery:battery_soc|state_of_charge|soc;$battery', entity_power: 'sensor@power:battery_power',
    };
  }
  static getStubConfig(hass) {
    // capteurs de batterie domestique, ceux dont le nom contient « deye » d'abord
    const S = (hass && hass.states) || {}, dc = (i) => (S[i].attributes || {}).device_class;
    const ids = Object.keys(S).filter((i) => i.startsWith('sensor.') && /deye|batter|storage/i.test(i)).sort((a, b) => /deye/i.test(b) - /deye/i.test(a));
    const soh = ids.find((i) => /(^|_)soh(_|$)|state_of_health/i.test(i));
    return { entity_soc: ids.find((i) => dc(i) === 'battery' && i !== soh) || '', entity_power: ids.find((i) => dc(i) === 'power' && /batter/i.test(i)) || '', ...(soh ? { entity_health: [soh] } : {}), count: 1 };
  }

  static getConfigForm() {
    const ent = (domain, device_class, multiple) => ({ entity: { domain, ...(device_class ? { device_class } : {}), ...(multiple ? { multiple: true } : {}) } });
    const num = (min, max, step, unit) => ({ number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } });
    const grid = (...schema) => ({ type: 'grid', name: '', schema });
    const show = (k) => ({ name: `show_${k}`, selector: { boolean: {} }, default: true });
    return {
      schema: [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'count', selector: num(1, DEYE.max, 1) },
        { name: 'module_columns', selector: num(1, 2, 1) },
        { name: 'entity_soc', selector: ent('sensor', 'battery') },
        { name: 'entity_module_soc', selector: ent('sensor', '', true) },
        { name: 'entity_power', selector: ent('sensor', 'power') },
        { name: 'invert_power', selector: { boolean: {} } },
        { name: 'entity_charge_power', selector: ent('sensor', 'power') },
        { name: 'entity_discharge_power', selector: ent('sensor', 'power') },
        // santé et marche / arrêt : un capteur pour tous les modules, ou un par module (de haut en bas)
        { name: 'entity_health', selector: ent(['sensor', 'binary_sensor'], '', true) },
        grid({ name: 'health_warn', selector: num(0, 100, 1, '%') }, { name: 'health_bad', selector: num(0, 100, 1, '%') }),
        { name: 'entity_switch', selector: ent(['switch', 'input_boolean', 'binary_sensor', 'sensor'], '', true) },
        { name: 'entity_energy', selector: ent('sensor', 'energy') },
        { name: 'entity_temperature', selector: ent('sensor', 'temperature') },
        grid({ name: 'capacity_kwh', selector: num(1, 100, 0.01, 'kWh') }, { name: 'max_power', selector: num(500, 50000, 100, 'W') }, { name: 'low_threshold', selector: num(0, 50, 1, '%') }),
        grid(...['power', 'energy', 'temperature', 'health', 'time'].map(show)),
        window.applianceTempField,
        { name: 'status_position', selector: { select: { mode: 'dropdown', options: ['auto', 'inside', 'below'] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(),
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []),
        window.applianceLanguageField(I18N_DEYE),
      ],
      computeHelper: (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help') : undefined),
      computeLabel: (s) => window.applianceEditorLabel(OWN_LABELS.includes(s.name) ? 'deye_' + s.name : s.name),
    };
  }

  setConfig(config) {
    if (window.applianceSize) window.applianceSize(this, config);
    const raw = config || {};
    // Convention : puissance > 0 = charge (inverser avec invert_power si ton capteur est l'inverse)
    this._config = { show_power: true, show_energy: true, show_temperature: true, show_health: true, show_time: true,
      count: 1, max_power: 5000, low_threshold: 15, health_warn: 80, health_bad: 60, invert_power: false, status_position: 'auto', ...raw };
    if (raw.capacity_kwh == null) this._config.capacity_kwh = moduleCount(this._config) * DEYE.kwh;
    this._build();
    if (this._hass) this._update();
  }
  set hass(h) {
    this._hass = h;
    // Sans `language` dans la config, on suit la langue de Home Assistant (reconstruit si elle change)
    const l = lang(h, this._config);
    if (l !== this._lng) { this._lng = l; this._build(); }
    if (window.applianceChanged(this, h, this._config)) this._update();
  }
  getCardSize() { const c = this._config || {}; return 3 + Math.ceil(moduleCount(c) / moduleCols(c)) * 2; }
  getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }
  _t(k) { return (I18N_DEYE[lang(this._hass, this._config)] || I18N_DEYE.en)[k] ?? I18N_DEYE.en[k] ?? k; }
  // libellé perso (option labels) sinon traduction
  _l(k) { const L = this._config && this._config.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }

  // Scène dessinée Deye SE-G5.1 Pro-B : modules rack empilés (deux colonnes au-delà de 4). Sur chaque module : écran avec l'état de charge,
  // 5 LED de charge, voyant de santé à 3 couleurs, interrupteur et disjoncteur jaune qui basculent (entity_switch), câbles entre modules.
  _scene() {
    const n = moduleCount(this._config), cols = moduleCols(this._config), D = DEYE, rows = Math.ceil(n / cols), top = 20;
    const s = cols === 2 ? 148 / D.w : Math.min(1, 320 / (D.h * Math.min(n, 4))), H = top + rows * D.h * s + 8;
    this._vb = `0 0 320 ${H.toFixed(1)}`;
    const term = (x, y, c1, c2) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="3" fill="url(#${c1})" stroke="${c2}" stroke-width=".6"/>
        ${[[-7, -7], [7, -7], [-7, 7], [7, 7]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="1.2" fill="#000" opacity=".5"/>`).join('')}
        <circle cx="${x}" cy="${y}" r="6" fill="#000" opacity=".35"/><circle cx="${x}" cy="${y}" r="3.6" fill="url(#dych)" stroke="#59616b" stroke-width=".5"/>`;
    const handle = (x) => `<rect x="${x + 1.5}" y="11" width="5" height="70" rx="2.5" fill="#000" opacity=".12"/><rect x="${x}" y="9" width="5" height="70" rx="2.5" fill="url(#dych)" stroke="#7d858e" stroke-width=".5"/>`;
    const lever = (x) => `<rect x="${x}" y="35" width="14" height="24" rx="1.5" fill="#cfd5db" stroke="#9aa2ab" stroke-width=".5"/><rect x="${x + 4}" y="37" width="6" height="20" rx="1" fill="#2a2f35"/>
        <g class="dy-lever"><rect x="${x + .5}" y="47.5" width="13" height="9.5" rx="1.6" fill="url(#dyyl)" stroke="#a87f00" stroke-width=".5"/><path d="M${x + 3} 50.5h8M${x + 3} 53h8" stroke="#a87f00" stroke-width=".7" stroke-linecap="round" opacity=".7"/></g>`;
    const unit = (i) => `
        <g class="dy-u" data-u="${i}">
        <rect x="1" y="82" width="34" height="36" fill="url(#dylg)" stroke="#aab2ba" stroke-width=".6"/><rect x="265" y="82" width="34" height="36" fill="url(#dylg)" stroke="#aab2ba" stroke-width=".6"/>
        <rect x="1" y="90" width="34" height="5" fill="#000" opacity=".14"/><rect x="265" y="90" width="34" height="5" fill="#000" opacity=".14"/>
        <rect x="0" y="0" width="300" height="90" rx="2.5" fill="url(#dybd)" stroke="#aab2ba" stroke-width=".8"/>
        <path d="M2.5 1.4h295" stroke="#fff" stroke-width="1.2"/><rect x=".6" y="86" width="298.8" height="3.6" rx="1.5" fill="#000" opacity=".07"/>
        ${handle(6)}${handle(289)}
        ${term(28, 32, 'dybk', '#0b0d10')}${term(28, 58, 'dybk', '#0b0d10')}${term(224, 32, 'dyrd', '#8c1a1f')}${term(224, 58, 'dyrd', '#8c1a1f')}
        <path d="M41 32h4M41 58h4M206.5 32h4M208.5 30v4M206.5 58h4M208.5 56v4" stroke="#3a3f45" stroke-width="1"/>
        <text class="dy-t" x="51" y="13.5">SE-G5.1 Pro-B${n > 1 ? ` · ${i + 1}` : ''}</text>
        <rect x="50" y="19" width="106" height="46" rx="3" fill="#0c1720" stroke="#8f98a2" stroke-width="1"/>
        <path class="bolt" transform="translate(68 27) scale(.32)" d="M6 0 l-28 38 h17 l-9 32 l30 -41 h-18 z"/>
        <path class="arrow" transform="translate(66 27) scale(.32)" d="M0 70 l-28 -30 h17 v-34 h22 v34 h17 z"/>
        <text class="soc" x="114" y="47" style="font-size:27px"></text>
        <text class="state" x="104" y="60" style="font-size:7px"></text>
        <path d="M51.5 20.5h103l-34 43h-69z" fill="#fff" opacity=".05"/>
        <g fill="#2a2f35" stroke="#7d858e" stroke-width=".4"><rect x="60" y="72" width="13" height="6" rx=".8"/><rect x="82" y="70" width="11" height="10" rx=".8"/><rect x="94" y="70" width="11" height="10" rx=".8"/><rect x="113" y="70" width="11" height="10" rx=".8"/><rect x="133" y="72" width="11" height="5" rx=".8"/></g>
        <text class="dy-s" x="181" y="14.5">SOH</text>
        <rect x="163" y="18" width="36" height="13" rx="6.5" fill="#1b2026" stroke="#8f98a2" stroke-width=".6"/>
        <circle class="dy-l ok" cx="170.5" cy="24.5" r="3.9"/><circle class="dy-l warn" cx="181" cy="24.5" r="3.9"/><circle class="dy-l bad" cx="191.5" cy="24.5" r="3.9"/>
        ${[0, 1, 2, 3, 4].map((k) => `<circle class="dy-c" data-k="${k}" cx="${165 + k * 8}" cy="44" r="2.7"/>`).join('')}
        <path d="M163 55l36 -5v5z" fill="#3a3f45"/><text class="dy-s" x="181" y="64">SOC</text>
        <g class="dy-sw">
          <rect x="252" y="6" width="22" height="12" rx="1.5" fill="#15181b" stroke="#59616b" stroke-width=".6"/>
          <rect class="dy-r1" x="253.2" y="7.2" width="9.6" height="9.6" rx="1"/><rect class="dy-r0" x="263.2" y="7.2" width="9.6" height="9.6" rx="1"/>
          <path d="M258 9.8v4.4" stroke="#fff" stroke-width="1" stroke-linecap="round"/><circle cx="268" cy="12" r="2" fill="none" stroke="#fff" stroke-width=".9"/>
          <text class="dy-s dy-on" x="263" y="29">ON</text>
          <rect x="243" y="32" width="40" height="30" rx="2" fill="#f4f6f8" stroke="#9aa2ab" stroke-width=".7"/>${lever(247)}${lever(265)}
          <text class="dy-s dy-off" x="263" y="71">OFF</text>
        </g>
        <circle cx="263" cy="78.5" r="2.4" fill="url(#dych)" stroke="#59616b" stroke-width=".5"/>
        </g>`;
    // câbles d'une colonne, tracés du bas vers le haut (sens de la décharge) : ponts entre modules puis départ au-dessus du premier
    // data-a / data-z : modules alimentés par le câble (pas de flux s'ils sont tous éteints)
    const cable = (first, m) => {
      const P = [];
      for (let k = m - 1; k > 0; k--) { const a = k * D.h + 32, b = (k - 1) * D.h + 58; P.push([`M28 ${a}C48 ${a - 26} 48 ${b + 26} 28 ${b}`, 'n', k], [`M224 ${a}C204 ${a - 26} 204 ${b + 26} 224 ${b}`, 'p', k]); }
      const y = (-top + 3) / s;
      P.push([`M28 32C46 16 44 4 44 ${y.toFixed(1)}`, 'n', 0], [`M224 32C206 16 208 4 208 ${y.toFixed(1)}`, 'p', 0]);
      return P.map(([d, k, a]) => `<path class="dy-cb" d="${d}"/><path class="dy-cable ${k}" d="${d}"/><path class="flow" data-a="${first + a}" data-z="${first + m - 1}" d="${d}"/>`).join('');
    };
    const col = (j) => {
      const first = j * rows, m = Math.min(rows, n - first), x = cols === 2 ? 8 + j * 156 : (320 - D.w * s) / 2, y = top + (rows - m) * D.h * s;
      return `<ellipse cx="${(x + D.w * s / 2).toFixed(1)}" cy="${(H - 7.5).toFixed(1)}" rx="${(D.w * s * .53).toFixed(1)}" ry="5" fill="url(#dysh)"/>
      <g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})">
        ${Array.from({ length: m }, (_, k) => `<g transform="translate(0 ${k * D.h})">${unit(first + k)}</g>`).join('')}
        ${cable(first, m)}
      </g>`;
    };
    const lg = (id, v, ...st) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
    return `<defs>${lg('dybd', 1, [0, '#f8f9fb'], [.5, '#eef1f4'], [1, '#d9dee3'])}${lg('dylg', 0, [0, '#c5cad0'], [.5, '#e3e7eb'], [1, '#b9bfc6'])}${lg('dych', 0, [0, '#a3abb4'], [.4, '#fbfcfd'], [1, '#7d858e'])}
      ${lg('dybk', 1, [0, '#3a3f45'], [1, '#15181b'])}${lg('dyrd', 1, [0, '#ef5350'], [1, '#c4282d'])}${lg('dyyl', 1, [0, '#ffe066'], [1, '#f0b400'])}
      <radialGradient id="dysh"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      ${Array.from({ length: cols }, (_, j) => col(j)).join('')}`;
  }

  // Santé d'une entité : SOH en % (seuils health_warn / health_bad), binary_sensor (on = problème) ou texte (normal, warning, fault…). null = inconnue
  _health(id) {
    const st = id && this._hass && this._hass.states[id], c = this._config;
    if (!st || ['unavailable', 'unknown', ''].includes(st.state)) return null;
    const s = String(st.state).trim().toLowerCase(), v = Number(s);
    if (Number.isFinite(v)) return { v, k: v < c.health_bad ? 'bad' : v < c.health_warn ? 'warn' : 'ok' };
    if (id.startsWith('binary_sensor.')) return { k: s === 'on' ? 'bad' : 'ok' };
    if (/^(ok|good|normal|healthy|none|no)\b/.test(s)) return { k: 'ok' };
    if (/fault|alarm|error|fail|critical|problem|protect|bad|poor|replace/.test(s)) return { k: 'bad' };
    if (/warn|degrad|fair|weak|attention/.test(s)) return { k: 'warn' };
    return null;
  }
  // Marche / arrêt : true, false, ou null si l'état est inconnu
  _isOn(id) {
    const st = id && this._hass && this._hass.states[id], s = st ? String(st.state).trim().toLowerCase() : '';
    if (/^(off|false|0|stopped|shutdown|disabled|open)$/.test(s)) return false;
    return !s || ['unavailable', 'unknown'].includes(s) ? null : true;
  }
  _modules(r, c, soc, mode, col) {
    const links = list(c.entity_module_soc), hs = list(c.entity_health), sw = list(c.entity_switch);
    const at = (a, i) => (a.length === 1 ? a[0] : a[i]); // un seul capteur : il vaut pour tous les modules
    const offs = [];
    r.querySelectorAll('.dy-u').forEach((u) => {
      const i = +u.dataset.u, sid = at(sw, i), on = sid ? this._isOn(sid) : true, off = on === false; offs[i] = off;
      const own = links.length ? this._num(links[i]) : soc, v = own === null ? null : Math.max(0, Math.min(100, own)), h = off ? null : this._health(at(hs, i));
      u.classList.toggle('off', off); u.classList.toggle('unk', on === null);
      ['ok', 'warn', 'bad'].forEach((k) => u.classList.toggle(`h-${k}`, !!h && h.k === k));
      u.style.setProperty('--lc', col(v || 0));
      u.querySelector('.soc').textContent = off ? 'OFF' : v === null ? '—' : `${Math.round(v)}%`;
      u.querySelector('.state').textContent = off ? '' : this._t(mode).toUpperCase();
      const lit = off || v === null ? 0 : Math.ceil(v / 20);
      u.querySelectorAll('.dy-c').forEach((el) => { const k = +el.dataset.k; el.classList.toggle('on', k < lit); el.classList.toggle('last', k === lit - 1); });
    });
    r.querySelectorAll('.flow').forEach((el) => { el.style.display = offs.slice(+el.dataset.a, +el.dataset.z + 1).every(Boolean) ? 'none' : ''; });
  }

  _num(id) {
    if (!id || !this._hass) return null;
    const s = this._hass.states[id];
    if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const n = parseFloat(s.state); return Number.isFinite(n) ? n : null;
  }
  // puissance en W (capteur en W, kW ou MW converti)
  _w(id) {
    if (!id || !this._hass) return null;
    const s = this._hass.states[id];
    if (!s || ['unavailable', 'unknown'].includes(s.state)) return null;
    const n = window.applianceWatts ? window.applianceWatts(s) : parseFloat(s.state); return Number.isFinite(n) ? n : null;
  }

  _build() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    const c = this._config, scene = this._scene(); // calcule aussi this._vb (hauteur selon le nombre de modules)
    this.shadowRoot.innerHTML = `
    <style>
      :host { display:block; height:100%; }
      ha-card { height:100%; box-sizing:border-box; padding:12px; overflow:hidden; container-type:inline-size; }
      .title { font-weight:600; margin:0 4px 4px; display:flex; justify-content:space-between; align-items:center; gap:6px; }
      .title span { min-width:0; overflow-wrap:anywhere; }
      .badge { flex:none; font-size:.75em; color:#fff; background:#e53935; border-radius:10px; padding:2px 8px; display:none; animation:blink 1s infinite; }
      .low .badge { display:inline-block; }
      svg { width:100%; max-width:calc(100% * var(--illus-scale,1)); margin:0 auto; height:auto; display:block; overflow:visible; }
      .flow { fill:none; stroke-width:2; stroke-linecap:round; stroke-dasharray:2 9; opacity:0; }
      .charging .flow { stroke:#fff6a0; opacity:1; animation:dash var(--fs,1s) linear infinite reverse; }
      .discharging .flow { stroke:#b3f5ff; opacity:1; animation:dash var(--fs,1s) linear infinite; }
      .soc { font-weight:800; text-anchor:middle; } .state { font:700 7px system-ui,sans-serif; text-anchor:middle; letter-spacing:.12em; }
      .bolt { fill:#ffb300; opacity:0; } .charging .bolt { opacity:1; animation:blink 1.2s infinite; }
      .arrow { fill:#00acc1; opacity:0; } .discharging .arrow { opacity:1; animation:blink 1.2s infinite; }
      .soc { fill:var(--ac-lcd,#38d9ff); opacity:1; font-family:ui-monospace,"Courier New",monospace; } .state { fill:#8fb4c4; }
      .sp-below .state { display:none; } @container (max-width:260px) { .sp-auto .state { display:none; } }
      .dy-t { fill:#3a3f45; font:700 8px system-ui,sans-serif; } .dy-s { fill:#59616b; font:700 6px system-ui,sans-serif; text-anchor:middle; letter-spacing:.06em; }
      .dy-cb { fill:none; stroke:#000; stroke-opacity:.28; stroke-width:6.4; stroke-linecap:round; }
      .dy-cable { fill:none; stroke-width:4.8; stroke-linecap:round; } .dy-cable.n { stroke:#2b3036; } .dy-cable.p { stroke:#d8353a; }
      .flow { stroke-width:2; }
      .dy-l { opacity:.2; transition:opacity .4s; } .dy-l.ok { fill:#3ddc5a; } .dy-l.warn { fill:#ffb300; } .dy-l.bad { fill:#ff3b30; }
      .h-ok .dy-l.ok, .h-warn .dy-l.warn, .h-bad .dy-l.bad { opacity:1; }
      .h-ok .dy-l.ok { filter:drop-shadow(0 0 2.5px #3ddc5a); } .h-warn .dy-l.warn { filter:drop-shadow(0 0 2.5px #ffb300); }
      .h-bad .dy-l.bad { filter:drop-shadow(0 0 3px #ff3b30); animation:blink 1s infinite; }
      .dy-c { fill:#aab2ba; transition:fill .6s; } .dy-c.on { fill:var(--lc,#43a047); filter:drop-shadow(0 0 1.6px var(--lc,#43a047)); }
      .charging .dy-c.on.last { animation:blink 1s infinite; }
      .dy-lever { transform:translateY(-11px); transition:transform .35s cubic-bezier(.5,0,.3,1.4); } .off .dy-lever { transform:none; }
      .dy-r1 { fill:#2e9e4f; transition:fill .3s; } .dy-r0 { fill:#2a2f35; transition:fill .3s; } .off .dy-r1 { fill:#2a2f35; } .off .dy-r0 { fill:#6f7781; }
      .dy-on { fill:#2e8b45; } .off .dy-on { fill:#9aa2ab; } .off .dy-off { fill:#c62828; } .unk .dy-sw { opacity:.45; }
      .off .soc { fill:#4d6470; } .off .bolt, .off .arrow { opacity:0; animation:none; }
      @media (prefers-reduced-motion:reduce) { svg * { animation:none!important; transition:none!important; } }
      .status-line { display:none; text-align:center; font-weight:700; font-size:max(11px, .75em); letter-spacing:.08em; text-transform:uppercase; color:var(--secondary-text-color); margin:2px 0 4px; }
      .sp-below .status-line { display:block; } @container (max-width:260px) { .sp-auto .status-line { display:block; } }
      .tiles { display:grid; grid-template-columns:repeat(auto-fit,minmax(78px,1fr)); gap:8px; margin-top:6px; }
      .tile { text-align:center; display:flex; flex-direction:column; min-width:0; background:var(--ac-tile-bg, rgba(127,127,127,.09)); border-radius:10px; padding:6px 4px; }
      :host([tile-order="name"]) .tile { flex-direction:column-reverse; }
      /* extra_tiles : nom d'abord dans le DOM, même présentation que les tuiles de la carte */
      .tile.extra { flex-direction:column-reverse; justify-content:flex-end; cursor:pointer; } :host([tile-order="name"]) .tile.extra { flex-direction:column; }
      .tile .v small { font-size:1em; margin-left:.25em; } .tile .l ha-icon { --mdc-icon-size:13px; margin-right:3px; }
      .tile .v { font-weight:700; font-size:1.05em; color:var(--tc, inherit); } .tile .l { font-size:.7em; opacity:.65; text-transform:uppercase; letter-spacing:.04em; overflow-wrap:anywhere; }
      @keyframes dash { to { stroke-dashoffset:-11; } } @keyframes blink { 50% { opacity:.35; } }
      @media (prefers-reduced-motion:reduce) { .badge { animation:none; } }
    </style>
    <ha-card id="card" class="sp-${['inside', 'below'].includes(c.status_position) ? c.status_position : 'auto'}">
      <div class="title head"><span>${esc(c.name || this._t('name'))}</span><span class="badge">${esc(this._t('low'))}</span></div>
      <svg viewBox="${this._vb}" id="svg" role="img">${scene}</svg>
      <div class="status-line" id="statusline"></div>
      <div class="tiles" id="tiles"></div>
    </ha-card>`;
    window.applianceBindIllus(this, this.shadowRoot.getElementById('svg'), () => { const k = this._config; window.applianceMore(this, k.entity_soc || list(k.entity_module_soc)[0] || k.entity_power || k.entity_charge_power || k.entity_discharge_power); });
    this._applianceSeen = null; // DOM neuf : le prochain hass redessine
  }

  _update() {
    if (!this._hass) return;
    const c = this._config, r = this.shadowRoot, svg = r.getElementById('svg');
    let soc = this._num(c.entity_soc);
    // sans capteur global : moyenne des modules
    if (soc === null && !c.entity_soc) { const m = list(c.entity_module_soc).map((i) => this._num(i)).filter((x) => x !== null); if (m.length) soc = m.reduce((a, b) => a + b, 0) / m.length; }
    const socId = c.entity_soc || list(c.entity_module_soc)[0]; // entité ouverte par les tuiles énergie et temps
    const energy = this._num(c.entity_energy), tc = window.applianceTemp(this._hass, c), temp = tc.conv(this._num(c.entity_temperature), this._hass.states[c.entity_temperature]);
    let p = this._w(c.entity_power);
    // deux capteurs séparés (puissance vers / depuis la batterie) : charge − décharge
    if (!c.entity_power && (c.entity_charge_power || c.entity_discharge_power)) {
      const ch = this._w(c.entity_charge_power), di = this._w(c.entity_discharge_power);
      p = ch === null && di === null ? null : (ch || 0) - (di || 0);
    }
    if (p !== null && c.invert_power) p = -p;
    const pct = soc === null ? 0 : Math.max(0, Math.min(100, soc));
    const col = (v) => (v <= c.low_threshold ? '#e53935' : v <= 40 ? '#fb8c00' : '#43a047');
    const sws = list(c.entity_switch), allOff = sws.length > 0 && sws.every((i) => this._isOn(i) === false);
    const mode = allOff ? 'off' : p === null || Math.abs(p) < 10 ? 'idle' : p > 0 ? 'charging' : 'discharging';
    svg.classList.remove('charging', 'discharging', 'idle', 'off'); svg.classList.add(`${mode === 'off' ? 'idle' : mode}`);
    svg.style.setProperty('--fs', `${(1.4 - Math.min(Math.abs(p || 0) / c.max_power, 1) * 1.1).toFixed(2)}s`);
    svg.setAttribute('aria-label', `${c.name || this._t('name')} : ${soc === null ? '—' : `${Math.round(pct)} %`}, ${this._t(mode)}`);
    r.getElementById('statusline').textContent = this._t(mode).toUpperCase();
    // badge : charge globale ou un seul module sous le seuil
    r.getElementById('card').classList.toggle('low', [soc, ...list(c.entity_module_soc).map((i) => this._num(i))].some((v) => v !== null && v <= c.low_threshold));
    this._modules(r, c, soc, mode, col);

    const f = (v, d, u) => (v === null ? '—' : `${v.toFixed(d)} ${u}`), it = [];
    if (c.show_power) it.push(['power', this._l('power'), f(p === null ? null : Math.abs(p), 0, 'W'), c.entity_power || c.entity_charge_power || c.entity_discharge_power]);
    if (c.show_energy) it.push(['energy', this._l('energy'), f(energy !== null ? energy : soc === null ? null : c.capacity_kwh * pct / 100, 1, 'kWh'), c.entity_energy || socId]);
    if (c.show_temperature && c.entity_temperature) it.push(['temp', this._l('temp'), f(temp, 0, tc.unit), c.entity_temperature]);
    // santé : la plus mauvaise valeur s'il y a plusieurs capteurs, en couleur dès l'orange
    const hl = c.show_health ? list(c.entity_health).map((id) => ({ id, ...(this._health(id) || { k: null }) })) : [];
    if (hl.length) {
      const rank = { bad: 0, warn: 1, ok: 2 }, w = hl.sort((a, b) => (rank[a.k] ?? 3) - (rank[b.k] ?? 3) || (a.v ?? 0) - (b.v ?? 0))[0], hs = this._hass.states[w.id];
      let hv = w.k === null ? '—' : w.v != null ? f(w.v, 0, '%') : hs.state;
      try { if (w.k !== null && w.v == null && this._hass.formatEntityState) hv = this._hass.formatEntityState(hs) || hv; } catch (e) { /* état brut */ }
      it.push(['health', this._l('health'), hv, w.id, w.k === 'warn' || w.k === 'bad' ? HEALTH_COLOR[w.k] : '']);
    }
    // temps restant avant plein / vide
    if (c.show_time && !allOff && soc !== null && p !== null && Math.abs(p) >= 10 && c.capacity_kwh) {
      const mins = Math.round(c.capacity_kwh * (p > 0 ? 100 - pct : pct) / 100 * 60000 / Math.abs(p));
      it.push(['time', this._l(p > 0 ? 'full' : 'empty'), `${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, '0')}`, socId]);
    }
    const box = r.getElementById('tiles');
    box.innerHTML = it.map(([k, l, v, id, tint]) => `<div class="tile" data-k="${k}"${tint ? ` style="--tc:${tint}"` : ''}${window.applianceTileAttrs(id)}><div class="v">${esc(v)}</div><div class="l"><span class="lbl">${esc(l)}</span></div></div>`).join('');
    window.applianceLinkTiles(box, this);
  }
}
if (!(window.__acHasReal||customElements.get.bind(customElements))('appliance-deye-pro-b-battery-card')) (window.__acDefine||customElements.define.bind(customElements))('appliance-deye-pro-b-battery-card', ApplianceDeyeProBBatteryCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'appliance-deye-pro-b-battery-card', name: 'Appliance – Deye Pro-B battery / Batterie Deye Pro-B', names: Object.fromEntries(Object.keys(I18N_DEYE).map((l) => [l, I18N_DEYE[l].name])), description: 'Batterie rack Deye SE-G5.1 Pro-B animée, modules empilables', preview: true });
})();
