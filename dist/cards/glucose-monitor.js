(() => {
"use strict";
const T = {"en":{"name":"Glucose monitor","missing":"No current reading","notice":"Secondary display. Use the manufacturer’s app or monitor for clinical decisions and alerts.","source":"Source","entity":"Glucose","entity_time":"Reading time","entity_age":"Reading age (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Stale data","model":"Model"},"cs":{"name":"Glukometr","missing":"Bez aktuální hodnoty","notice":"Vedlejší displej. Pro klinická rozhodnutí a upozornění použijte aplikaci nebo přístroj výrobce.","source":"Zdroj","entity":"Glukóza","entity_time":"Čas měření","entity_age":"Stáří měření (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Zastaralé údaje","model":"Model"},"da":{"name":"Glukosemåler","missing":"Ingen aktuel måling","notice":"Sekundær visning. Brug producentens app eller måler til kliniske beslutninger og alarmer.","source":"Kilde","entity":"Glukose","entity_time":"Måletid","entity_age":"Målingens alder (LibreLinkUp)","entity_trend":"Tendens (Dexcom)","entity_stale":"Forældede data","model":"Model"},"de":{"name":"Glukosemonitor","missing":"Kein aktueller Wert","notice":"Zweitanzeige. Für klinische Entscheidungen und Warnungen die App oder das Messgerät des Herstellers verwenden.","source":"Quelle","entity":"Glukose","entity_time":"Messzeit","entity_age":"Alter der Messung (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Veraltete Daten","model":"Modell"},"es":{"name":"Monitor de glucosa","missing":"Sin lectura actual","notice":"Pantalla secundaria. Para decisiones clínicas y alertas, use la aplicación o el monitor del fabricante.","source":"Fuente","entity":"Glucosa","entity_time":"Hora de lectura","entity_age":"Antigüedad de la lectura (LibreLinkUp)","entity_trend":"Tendencia (Dexcom)","entity_stale":"Datos caducados","model":"Modelo"},"fr":{"name":"Lecteur de glycémie","missing":"Mesure indisponible","notice":"Affichage secondaire. Pour les décisions cliniques et les alertes, utilisez l’application ou le lecteur du fabricant.","source":"Source","entity":"Glycémie","entity_time":"Heure de mesure","entity_age":"Âge de la mesure (LibreLinkUp)","entity_trend":"Tendance (Dexcom)","entity_stale":"Données périmées","model":"Modèle"},"hu":{"name":"Glükózmérő","missing":"Nincs friss mérés","notice":"Másodlagos kijelző. Klinikai döntésekhez és riasztásokhoz használja a gyártó alkalmazását vagy mérőjét.","source":"Forrás","entity":"Glükóz","entity_time":"Mérés ideje","entity_age":"Mérés kora (LibreLinkUp)","entity_trend":"Tendencia (Dexcom)","entity_stale":"Elavult adatok","model":"Modell"},"it":{"name":"Monitor del glucosio","missing":"Nessuna lettura attuale","notice":"Display secondario. Per decisioni cliniche e avvisi usare l’app o il monitor del produttore.","source":"Fonte","entity":"Glucosio","entity_time":"Ora della lettura","entity_age":"Età della lettura (LibreLinkUp)","entity_trend":"Tendenza (Dexcom)","entity_stale":"Dati obsoleti","model":"Modello"},"nb":{"name":"Glukosemåler","missing":"Ingen aktuell måling","notice":"Sekundær visning. Bruk produsentens app eller måler for kliniske beslutninger og varsler.","source":"Kilde","entity":"Glukose","entity_time":"Måletid","entity_age":"Målingens alder (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Utdaterte data","model":"Modell"},"nl":{"name":"Glucosemeter","missing":"Geen actuele meting","notice":"Secundair scherm. Gebruik de app of meter van de fabrikant voor klinische beslissingen en waarschuwingen.","source":"Bron","entity":"Glucose","entity_time":"Meettijd","entity_age":"Ouderdom van meting (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Verouderde gegevens","model":"Model"},"pl":{"name":"Glukometr","missing":"Brak aktualnego odczytu","notice":"Ekran dodatkowy. Do decyzji klinicznych i alertów używaj aplikacji lub urządzenia producenta.","source":"Źródło","entity":"Glukoza","entity_time":"Czas pomiaru","entity_age":"Wiek odczytu (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Nieaktualne dane","model":"Model"},"pt-BR":{"name":"Monitor de glicose","missing":"Sem leitura atual","notice":"Tela secundária. Para decisões clínicas e alertas, use o aplicativo ou o monitor do fabricante.","source":"Fonte","entity":"Glicose","entity_time":"Hora da leitura","entity_age":"Idade da leitura (LibreLinkUp)","entity_trend":"Tendência (Dexcom)","entity_stale":"Dados desatualizados","model":"Modelo"},"pt-PT":{"name":"Monitor de glicose","missing":"Sem leitura atual","notice":"Ecrã secundário. Para decisões clínicas e alertas, utilize a aplicação ou o monitor do fabricante.","source":"Fonte","entity":"Glicose","entity_time":"Hora da leitura","entity_age":"Idade da leitura (LibreLinkUp)","entity_trend":"Tendência (Dexcom)","entity_stale":"Dados desatualizados","model":"Modelo"},"ro":{"name":"Monitor de glucoză","missing":"Fără citire actuală","notice":"Afișaj secundar. Pentru decizii clinice și alerte folosiți aplicația sau monitorul producătorului.","source":"Sursă","entity":"Glucoză","entity_time":"Ora citirii","entity_age":"Vechimea citirii (LibreLinkUp)","entity_trend":"Tendință (Dexcom)","entity_stale":"Date expirate","model":"Model"},"ru":{"name":"Монитор глюкозы","missing":"Нет свежих данных","notice":"Дополнительный экран. Для клинических решений и оповещений используйте приложение или монитор производителя.","source":"Источник","entity":"Глюкоза","entity_time":"Время измерения","entity_age":"Давность измерения (LibreLinkUp)","entity_trend":"Тенденция (Dexcom)","entity_stale":"Устаревшие данные","model":"Модель"},"sr":{"name":"Мерач глукозе","missing":"Нема свежег мерења","notice":"Помоћни приказ. За клиничке одлуке и упозорења користите апликацију или уређај произвођача.","source":"Извор","entity":"Глукоза","entity_time":"Време мерења","entity_age":"Старост мерења (LibreLinkUp)","entity_trend":"Тренд (Dexcom)","entity_stale":"Застарели подаци","model":"Модел"},"sr-Latn":{"name":"Merač glukoze","missing":"Nema svežeg merenja","notice":"Pomoćni prikaz. Za kliničke odluke i upozorenja koristite aplikaciju ili uređaj proizvođača.","source":"Izvor","entity":"Glukoza","entity_time":"Vreme merenja","entity_age":"Starost merenja (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Zastareli podaci","model":"Model"},"sv":{"name":"Glukosmätare","missing":"Ingen aktuell mätning","notice":"Sekundär visning. Använd tillverkarens app eller mätare för kliniska beslut och larm.","source":"Källa","entity":"Glukos","entity_time":"Mättid","entity_age":"Mätningens ålder (LibreLinkUp)","entity_trend":"Trend (Dexcom)","entity_stale":"Föråldrade data","model":"Modell"},"tr":{"name":"Glikoz ölçer","missing":"Güncel ölçüm yok","notice":"İkincil ekran. Klinik kararlar ve uyarılar için üreticinin uygulamasını veya cihazını kullanın.","source":"Kaynak","entity":"Glikoz","entity_time":"Ölçüm zamanı","entity_age":"Ölçüm yaşı (LibreLinkUp)","entity_trend":"Eğilim (Dexcom)","entity_stale":"Eski veriler","model":"Model"},"uk":{"name":"Монітор глюкози","missing":"Немає свіжих даних","notice":"Додатковий екран. Для клінічних рішень і сповіщень використовуйте застосунок або монітор виробника.","source":"Джерело","entity":"Глюкоза","entity_time":"Час вимірювання","entity_age":"Давність вимірювання (LibreLinkUp)","entity_trend":"Тенденція (Dexcom)","entity_stale":"Застарілі дані","model":"Модель"}};
const labels = (h, c) => T[window.applianceLang(T, c, h)] || T.en;
const models = ['Dexcom G6', 'Dexcom G7', 'FreeStyle Libre 2', 'FreeStyle Libre 2 Plus', 'FreeStyle Libre 3', 'FreeStyle Libre 3 Plus'];
const sources = ['dexcom', 'nightscout', 'librelinkup'];
const dexcomArrows = new Map(Object.entries({
  rising_quickly:'↑↑', rising:'↑', rising_slightly:'↗', steady:'→',
  falling_slightly:'↘', falling:'↓', falling_quickly:'↓↓'
}));
const arrows = new Map(Object.entries({
  DoubleUp:'↑↑', SingleUp:'↑', FortyFiveUp:'↗', Flat:'→', FortyFiveDown:'↘', SingleDown:'↓', DoubleDown:'↓↓'
}));

// Core serializes aware datetimes. Reject calendar rollover and local times.
function timestamp(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,6})?(?:Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/.test(s)) return NaN;
  const day = s.slice(0, 10);
  const date = new Date(day);
  return Number.isFinite(+date) && date.toISOString().startsWith(day) ? Date.parse(s) : NaN;
}

function reading(h, c, now) {
  const {source, entity} = c;
  if (!sources.includes(source) || h?.connected === false) return;
  const registry = h?.entities;
  const root = registry?.[entity];
  if (!root || root.platform !== source) return;
  const single = source === 'nightscout';
  // Both multi-entity integrations create one device per config entry.
  const device = h.devices?.[root.device_id];
  const entries = device?.config_entries ?? [device?.config_entry_id];
  if (!single && (!root.device_id || !Array.isArray(entries) || entries.length !== 1 ||
      typeof entries[0] !== 'string' || !entries[0] ||
      (device?.config_entry_id != null && entries[0] !== device.config_entry_id))) return;
  function field(id, dc, domain = 'sensor') {
    const meta = registry[id], state = h.states?.[id];
    if (!meta || meta.platform !== source || typeof id !== 'string' || !id.startsWith(domain + '.') ||
        !state?.attributes || state.attributes.device_class !== dc || state.attributes.restored || state.entity_id !== id) return;
    if (!single && (meta.device_id !== root.device_id || (meta.config_entry_id != null && meta.config_entry_id !== entries[0]))) return;
    return state;
  }
  const value = field(entity, 'blood_glucose_concentration');
  const unit = value?.attributes.unit_of_measurement;
  if (!['mg/dL','mmol/L'].includes(unit) || typeof value.state !== 'string' ||
      !/^\d+(?:\.\d+)?$/.test(value.state) || !(Number(value.state) > 0) || !Number.isFinite(Number(value.state))) return;
  const libre = source === 'librelinkup';
  if (libre && field(c.entity_stale, 'problem', 'binary_sensor')?.state !== 'off') return;
  if (libre && c.entity_age) {
    const age = field(c.entity_age, undefined);
    if (age?.attributes.unit_of_measurement !== 'min' || !/^[0-5]$/.test(age.state)) return;
  }
  let trend = single ? arrows.get(value.attributes.direction) : undefined;
  if (source === 'dexcom' && c.entity_trend) {
    const direction = field(c.entity_trend, 'enum');
    if (!direction) return;
    trend = dexcomArrows.get(direction.state);
  }
  const time = timestamp(single ? value.attributes.date : field(c.entity_time, 'timestamp')?.state);
  const expires = time + (libre ? 5 : 10) * 60000;
  if (!(time <= now && now < expires)) return;
  return {time, expires, value:value.state, unit, trend};
}

// Front views, drawn locally. No external assets or sensor-dependent colours.
function front(model) {
  const face = model === 'Dexcom G6'
    ? '<path d="M19 37 Q13 36 13 30 V22 Q13 15 21 14 L76 8 C105 6 105 48 76 46Z"/><text x="54" y="30">DEXCOM G6</text>'
    : model === 'Dexcom G7'
    ? '<rect x="29" y="7" width="50" height="40" rx="20" fill="#e6dcd1"/><circle cx="42" cy="32" r="1.4" fill="#68605a"/><text x="56" y="27">DEXCOM</text>'
    : model.startsWith('FreeStyle')
    ? '<circle cx="54" cy="27" r="23"/><circle cx="54" cy="' + (model.startsWith('FreeStyle Libre 3') ? 18 : 27) + '" r="' + (model.startsWith('FreeStyle Libre 3') ? 6 : 3.4) + '" fill="url(#well)"/>'
    : '<rect x="35" y="3" width="38" height="48" rx="10"/><rect x="39" y="8" width="30" height="32" rx="5" fill="#354956"/><path d="M54 15 Q42 31 54 32 Q66 31 54 15" fill="#e5eff5"/><circle cx="54" cy="45" r="2"/>';
  return `<svg aria-hidden="true" viewBox="0 0 108 54"><defs>
    <linearGradient id="shell" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c8cdd0"/></linearGradient>
    <linearGradient id="well"><stop stop-color="#676865"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#797876"/></linearGradient>
    </defs><g fill="url(#shell)" stroke="#a5a8aa" stroke-width=".55">${face}</g></svg>`;
}

class GlucoseMonitor extends HTMLElement {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    const t = labels();
    const select = options => ({select:{options}});
    const sensor = (device_class, domain = 'sensor') => ({entity:{domain, device_class}});
    return {
      schema: [
        {name:'source', selector:select(sources)},
        {name:'entity', selector:sensor('blood_glucose_concentration')},
        {name:'entity_time', selector:sensor('timestamp')},
        {name:'entity_stale', selector:sensor('problem','binary_sensor')},
        {name:'entity_age', selector:{entity:{domain:'sensor'}}},
        {name:'entity_trend', selector:sensor('enum')},
        {name:'model', selector:select(['generic', ...models])}
      ],
      computeLabel: s => t[s.name]
    };
  }
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.refresh = () => this.render();
  }
  connectedCallback() {
    document.addEventListener('visibilitychange', this.refresh);
    this.render();
  }
  disconnectedCallback() {
    clearTimeout(this.timer);
    document.removeEventListener('visibilitychange', this.refresh);
    this.shadowRoot.replaceChildren();
  }
  setConfig(c) {
    const key = JSON.stringify([c.source,c.entity,c.entity_time,c.entity_stale]);
    if (key !== this.key) this.latest = 0;
    this.key = key;
    this._config = {...c};
    this.render();
  }
  set hass(h) { this.h = h; this.render(); }
  getCardSize() { return 5; }
  render() {
    clearTimeout(this.timer);
    if (!this.isConnected || !this._config) return;
    const c = this._config, t = labels(this.h,c), root = this.shadowRoot;
    const model = models.includes(c.model) ? c.model : '';
    if (!root.firstChild || this.model !== model) {
      this.model = model;
      root.innerHTML = `<style>
        :host{display:block;container-type:inline-size}
        ha-card{display:grid;justify-items:center;text-align:center;padding:14px;gap:6px;overflow-wrap:anywhere}
        svg{width:min(100%,180px);filter:drop-shadow(0 3px 2px #16243526)}
        text{fill:#606467;stroke:none;font:5px sans-serif;text-anchor:middle}
        strong{font-size:clamp(22px,9cqi,36px);font-variant-numeric:tabular-nums}
        span,time{font-size:14px}footer{border-top:1px solid var(--divider-color,#9996);padding-top:9px;font:500 13px/1.45 sans-serif}
        @media(prefers-reduced-motion:no-preference){svg{transition:opacity .22s ease}}
        .empty svg{opacity:.72}
      </style><ha-card><b></b>${front(model)}<strong></strong><span></span><time></time><footer></footer></ha-card>`;
    }
    root.querySelector('svg').style.transition = c.animations === false ? 'none' : '';
    const r = reading(this.h,c,Date.now());
    const ok = r && r.time >= this.latest;
    if (ok) {
      this.latest = r.time;
      this.timer = setTimeout(this.refresh, Math.max(0,r.expires - Date.now()));
    }
    root.querySelector('ha-card').classList.toggle('empty', !ok);
    root.querySelector('b').textContent = model || t.name;
    root.querySelector('strong').textContent = ok ? r.value : '—';
    root.querySelector('span').textContent = ok ? [r.unit,r.trend].filter(Boolean).join(' ') : t.missing;
    root.querySelector('time').textContent = ok ? new Date(r.time).toLocaleTimeString() : '';
    root.querySelector('footer').textContent = t.notice;
  }
}
if (!(window.__acHasReal||customElements.get.bind(customElements))('appliance-glucose-monitor-card')) (window.__acDefine||customElements.define.bind(customElements))('appliance-glucose-monitor-card', GlucoseMonitor);
window.customCards.push({type:'appliance-glucose-monitor-card', name:'Appliance – Glucose monitor', names:Object.fromEntries(Object.keys(T).map(l => [l,T[l].name])), description:T.en.notice, preview:true});
})();
