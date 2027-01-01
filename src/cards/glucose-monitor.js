(() => {
"use strict";
const T = /*@i18n glucose*/{};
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
if (!customElements.get('appliance-glucose-monitor-card')) customElements.define('appliance-glucose-monitor-card', GlucoseMonitor);
window.customCards.push({type:'appliance-glucose-monitor-card', name:'Appliance – Glucose monitor', names:Object.fromEntries(Object.keys(T).map(l => [l,T[l].name])), description:T.en.notice, preview:true});
})();
