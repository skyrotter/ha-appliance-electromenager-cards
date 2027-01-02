(() => {
"use strict";
const T = {"en":{"name":"Glucose monitor","missing":"No current reading","libre":"PTST interprets the factory time as UTC. Unofficial API. No manufacturer or clinical validation. No live device tests.","notice":"Secondary display. Use the manufacturer’s app or monitor for clinical decisions and alerts.","source":"Source","entity":"Glucose","model":"Model"},"cs":{"name":"Glukometr","missing":"Bez aktuální hodnoty","libre":"PTST vykládá tovární čas jako UTC. Neoficiální API. Bez klinického ověření či ověření výrobcem. Bez testů na skutečném zařízení.","notice":"Vedlejší displej. Pro klinická rozhodnutí a upozornění použijte aplikaci nebo přístroj výrobce.","source":"Zdroj","entity":"Glukóza","model":"Model"},"da":{"name":"Glukosemåler","missing":"Ingen aktuel måling","libre":"PTST fortolker fabrikstiden som UTC. Uofficiel API. Ingen klinisk validering eller producentvalidering. Ikke testet på en fysisk enhed.","notice":"Sekundær visning. Brug producentens app eller måler til kliniske beslutninger og alarmer.","source":"Kilde","entity":"Glukose","model":"Model"},"de":{"name":"Glukosemonitor","missing":"Kein aktueller Wert","libre":"PTST liest die Werkszeit als UTC. Inoffizielle API. Keine Hersteller- oder klinische Validierung. Keine Tests mit realen Geräten.","notice":"Zweitanzeige. Für klinische Entscheidungen und Warnungen die App oder das Messgerät des Herstellers verwenden.","source":"Quelle","entity":"Glukose","model":"Modell"},"es":{"name":"Monitor de glucosa","missing":"Sin lectura actual","libre":"PTST interpreta la hora de fábrica como UTC. API no oficial. Sin validación clínica ni del fabricante. Sin pruebas con dispositivos reales.","notice":"Pantalla secundaria. Para decisiones clínicas y alertas, use la aplicación o el monitor del fabricante.","source":"Fuente","entity":"Glucosa","model":"Modelo"},"fr":{"name":"Lecteur de glycémie","missing":"Mesure indisponible","libre":"PTST interprète l’heure d’usine en UTC. API non officielle. Aucune validation clinique ou du fabricant. Aucun essai sur appareil réel.","notice":"Affichage secondaire. Pour les décisions cliniques et les alertes, utilisez l’application ou le lecteur du fabricant.","source":"Source","entity":"Glycémie","model":"Modèle"},"hu":{"name":"Glükózmérő","missing":"Nincs friss mérés","libre":"A PTST a gyári időt UTC-ként értelmezi. Nem hivatalos API. Nincs gyártói vagy klinikai ellenőrzés. Valódi eszközön nem teszteltük.","notice":"Másodlagos kijelző. Klinikai döntésekhez és riasztásokhoz használja a gyártó alkalmazását vagy mérőjét.","source":"Forrás","entity":"Glükóz","model":"Modell"},"it":{"name":"Monitor del glucosio","missing":"Nessuna lettura attuale","libre":"PTST interpreta l’ora di fabbrica come UTC. API non ufficiale. Nessuna convalida clinica o del produttore. Nessun test su dispositivi reali.","notice":"Display secondario. Per decisioni cliniche e avvisi usare l’app o il monitor del produttore.","source":"Fonte","entity":"Glucosio","model":"Modello"},"nb":{"name":"Glukosemåler","missing":"Ingen aktuell måling","libre":"PTST tolker fabrikktiden som UTC. Uoffisielt API. Ingen klinisk validering eller produsentvalidering. Ikke testet på fysisk enhet.","notice":"Sekundær visning. Bruk produsentens app eller måler for kliniske beslutninger og varsler.","source":"Kilde","entity":"Glukose","model":"Modell"},"nl":{"name":"Glucosemeter","missing":"Geen actuele meting","libre":"PTST leest de fabriekstijd als UTC. Onofficiële API. Geen klinische validatie of validatie door de fabrikant. Geen tests op echte apparaten.","notice":"Secundair scherm. Gebruik de app of meter van de fabrikant voor klinische beslissingen en waarschuwingen.","source":"Bron","entity":"Glucose","model":"Model"},"pl":{"name":"Glukometr","missing":"Brak aktualnego odczytu","libre":"PTST odczytuje czas fabryczny jako UTC. Nieoficjalne API. Bez walidacji klinicznej ani producenta. Bez testów na rzeczywistym urządzeniu.","notice":"Ekran dodatkowy. Do decyzji klinicznych i alertów używaj aplikacji lub urządzenia producenta.","source":"Źródło","entity":"Glukoza","model":"Model"},"pt-BR":{"name":"Monitor de glicose","missing":"Sem leitura atual","libre":"A PTST interpreta a hora de fábrica como UTC. API não oficial. Sem validação clínica ou do fabricante. Sem testes em dispositivos reais.","notice":"Tela secundária. Para decisões clínicas e alertas, use o aplicativo ou o monitor do fabricante.","source":"Fonte","entity":"Glicose","model":"Modelo"},"pt-PT":{"name":"Monitor de glicose","missing":"Sem leitura atual","libre":"A PTST interpreta a hora de fábrica como UTC. API não oficial. Sem validação clínica ou do fabricante. Sem testes em dispositivos reais.","notice":"Ecrã secundário. Para decisões clínicas e alertas, utilize a aplicação ou o monitor do fabricante.","source":"Fonte","entity":"Glicose","model":"Modelo"},"ro":{"name":"Monitor de glucoză","missing":"Fără citire actuală","libre":"PTST interpretează ora din fabrică drept UTC. API neoficial. Fără validare clinică sau din partea producătorului. Fără teste pe dispozitive reale.","notice":"Afișaj secundar. Pentru decizii clinice și alerte folosiți aplicația sau monitorul producătorului.","source":"Sursă","entity":"Glucoză","model":"Model"},"ru":{"name":"Монитор глюкозы","missing":"Нет свежих данных","libre":"PTST считает заводское время временем UTC. Неофициальный API. Нет клинической проверки или проверки производителем. На реальном устройстве не тестировалось.","notice":"Дополнительный экран. Для клинических решений и оповещений используйте приложение или монитор производителя.","source":"Источник","entity":"Глюкоза","model":"Модель"},"sr":{"name":"Мерач глукозе","missing":"Нема свежег мерења","libre":"PTST тумачи фабричко време као UTC. Незванични API. Без клиничке провере и провере произвођача. Није тестирано на стварном уређају.","notice":"Помоћни приказ. За клиничке одлуке и упозорења користите апликацију или уређај произвођача.","source":"Извор","entity":"Глукоза","model":"Модел"},"sr-Latn":{"name":"Merač glukoze","missing":"Nema svežeg merenja","libre":"PTST tumači fabričko vreme kao UTC. Nezvanični API. Bez kliničke provere i provere proizvođača. Nije testirano na stvarnom uređaju.","notice":"Pomoćni prikaz. Za kliničke odluke i upozorenja koristite aplikaciju ili uređaj proizvođača.","source":"Izvor","entity":"Glukoza","model":"Model"},"sv":{"name":"Glukosmätare","missing":"Ingen aktuell mätning","libre":"PTST tolkar fabrikstiden som UTC. Inofficiellt API. Ingen klinisk validering eller tillverkarvalidering. Inte testat på en fysisk enhet.","notice":"Sekundär visning. Använd tillverkarens app eller mätare för kliniska beslut och larm.","source":"Källa","entity":"Glukos","model":"Modell"},"tr":{"name":"Glikoz ölçer","missing":"Güncel ölçüm yok","libre":"PTST fabrika saatini UTC olarak yorumlar. Resmî olmayan API. Üretici veya klinik doğrulaması yok. Gerçek cihazda test edilmedi.","notice":"İkincil ekran. Klinik kararlar ve uyarılar için üreticinin uygulamasını veya cihazını kullanın.","source":"Kaynak","entity":"Glikoz","model":"Model"},"uk":{"name":"Монітор глюкози","missing":"Немає свіжих даних","libre":"PTST трактує заводський час як UTC. Неофіційний API. Без клінічної перевірки чи перевірки виробником. На реальному пристрої не випробувано.","notice":"Додатковий екран. Для клінічних рішень і сповіщень використовуйте застосунок або монітор виробника.","source":"Джерело","entity":"Глюкоза","model":"Модель"}};
const labels = (h, c) => T[window.applianceLang(T, c, h)] || T.en;
const models = ['Dexcom G6', 'Dexcom G7', 'FreeStyle Libre 2', 'FreeStyle Libre 2 Plus', 'FreeStyle Libre 3', 'FreeStyle Libre 3 Plus'];
const arrows = new Map(Object.entries({
  DoubleUp:'↑↑', SingleUp:'↑', FortyFiveUp:'↗', Flat:'→', FortyFiveDown:'↘', SingleDown:'↓', DoubleDown:'↓↓'
}));

// PTST LibreView 1.1.9, const.py TREND_MESSAGE.
const libreArrows = new Map(Object.entries({
  decreasing_fast:'↓', decreasing:'↘', stable:'→', increasing:'↗', increasing_fast:'↑'
}));

// Core serializes aware datetimes. Reject calendar rollover and local times.
function timestamp(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,6})?(?:Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/.test(s)) return NaN;
  const day = s.slice(0, 10);
  const date = new Date(day);
  return Number.isFinite(+date) && date.toISOString().startsWith(day) ? Date.parse(s) : NaN;
}

// Only one entity can attest to both the value and the sample time.
// Separate HA entities have no common sample ID, even on the same device.
// PTST publishes both representations of one reading. Check the state
// against its matching attribute, never reconstruct the state from a mirror.
function libreReading(attrs, raw) {
  const {measurement_timestamp: stamp, value_mg_dl: mg, value_mmol_l: mmol,
    unit_of_measurement: unit, app_unit_of_measurement: app} = attrs;
  if (attrs.state_class !== 'measurement' || attrs.device_class != null ||
      !['mg/dl', 'mmol/L'].includes(unit) || !['mg/dL', 'mmol/L'].includes(app) ||
      !Number.isSafeInteger(mg) || mg <= 0 || !Number.isFinite(mmol) || mmol <= 0 ||
      Number(raw) !== (unit === 'mg/dl' ? mg : mmol)) return;
  // For an mg/dL app PTST supplies the exact quotient. Otherwise allow
  // rounding of the two source representations (whole mg/dL, tenths mmol/L).
  if (app === 'mg/dL' ? mmol !== mg / 18 : Math.abs(mmol * 18 - mg) > 1.400001) return;
  // The SDK parses whole seconds. The integration explicitly assigns UTC.
  if (typeof stamp !== 'string' || !/T\d\d:\d\d:\d\d(?:\.0{1,6})?(?:Z|\+00:00)$/.test(stamp)) return;
  const time = timestamp(stamp);
  return {time, expires:time + 5 * 60000, value:raw, unit:unit === 'mg/dl' ? 'mg/dL' : unit,
    trend:libreArrows.get(attrs.trend), sample:[mg, mmol].join('/')};
}

function reading(h, c, now) {
  const id = c.entity;
  if (!['nightscout','libreview'].includes(c.source) || typeof id !== 'string' ||
      !id.startsWith('sensor.') || h?.connected === false || h?.entities?.[id]?.platform !== c.source) return;
  const value = h.states?.[id];
  const attrs = value?.attributes;
  if (value?.entity_id !== id || !attrs || attrs.restored) return;
  const raw = value.state;
  if (typeof raw !== 'string' || !/^\d+(?:\.\d+)?$/.test(raw) ||
      !Number.isFinite(Number(raw)) || Number(raw) <= 0) return;
  if (c.source === 'libreview') {
    const r = libreReading(attrs, raw);
    return r && r.time <= now && now < r.expires ? r : undefined;
  }
  if (attrs.device_class !== 'blood_glucose_concentration' ||
      !['mg/dL', 'mmol/L'].includes(attrs.unit_of_measurement)) return;
  const time = timestamp(attrs.date);
  const expires = time + 10 * 60000;
  if (!(time <= now && now < expires)) return;
  return {time, expires, value:raw, unit:attrs.unit_of_measurement, trend:arrows.get(attrs.direction)};
}

// Local front views. Plus versions share the case of their generation.
function front(model) {
  let face;
  if (model === 'Dexcom G6') {
    face = `<rect x="4" y="20" width="10" height="17" rx="4" fill="#a7b8cd"/>
      <path d="M10 19 Q11 15 22 14 Q52 9 76 7 C108 5 109 51 76 49 Q43 47 20 43 Q10 42 10 37Z" fill="url(#rim)"/>
      <path d="M11 19Q14 13 73 7C102 5 105 45 76 46Q15 43 11 37Z" fill="url(#steel)"/>
      <path d="M13 20Q15 15 54 12L63 39Q16 39 13 35Z" fill="#fff" opacity=".27" stroke="none"/>
      <text x="38" y="29">DEXCOM<tspan font-size="7">G6</tspan></text>`;
  } else if (model === 'Dexcom G7') {
    face = `<rect x="25" y="4" width="58" height="47" rx="23" fill="url(#rim)"/>
      <path d="M26 25H24V30H26M82 25H84V30H82" fill="#eef1f4"/>
      <rect x="28" y="6" width="52" height="41" rx="20" fill="url(#pearl)"/>
      <circle cx="42" cy="27" r="2.1" fill="#fff"/><circle cx="42" cy="34" r="1.2" fill="#5b5d62"/>
      <text x="57" y="29">DEXCOM</text>`;
  } else if (model.startsWith('FreeStyle')) {
    const small = model.startsWith('FreeStyle Libre 3');
    const detail = small
      ? `<circle cx="54" cy="19" r="6.6" fill="url(#rim)"/><circle cx="54" cy="19" r="5.7" fill="#ebe9e7"/>
         <rect x="51.8" y="14.5" width="4.4" height="9" rx="2" fill="#fff"/><circle cx="59.6" cy="19" r="1" fill="#bdbab8"/>`
      : `<circle cx="54" cy="27" r="3.4" fill="#645a48"/>
         <path d="M53 24h2v2h2v2h-2v2h-2v-2h-2v-2h2Z" fill="#faf8f3" stroke="none"/>
         <circle cx="54" cy="27" r=".65" fill="#554733"/>
         <circle cx="67" cy="36" r="1.2" fill="#eeedeb" stroke="#d7d5d4"/>`;
    face = `<g transform="translate(54 27) scale(${small ? .8 : 1}) translate(-54 -27)">
      <circle cx="54" cy="27" r="24" fill="url(#rim)"/>
      <circle cx="54" cy="26.6" r="23.1" fill="url(#porcelain)" stroke="#e5e4e3"/>
      <path d="M32 28A22 22 0 0 1 46 6" fill="none" stroke="#fff" stroke-width=".85"/>
      ${detail}</g>`;
  } else {
    face = '<rect x="35" y="3" width="38" height="48" rx="10"/><rect x="39" y="8" width="30" height="32" rx="5" fill="#354956"/><path d="M54 15 Q42 31 54 32 Q66 31 54 15" fill="#e5eff5"/><circle cx="54" cy="45" r="2"/>';
  }
  return `<svg aria-hidden="true" viewBox="0 0 108 54"><defs>
    <linearGradient id="shell" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c8cdd0"/></linearGradient>
    <linearGradient id="rim" x2=".7" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#a09fa1"/></linearGradient>
    <linearGradient id="steel" x2=".1" y2="1"><stop stop-color="#afc0d6"/><stop offset=".65" stop-color="#cdd7e4"/><stop offset="1" stop-color="#a9bacd"/></linearGradient>
    <linearGradient id="pearl" x2=".3" y2="1"><stop stop-color="#eff1f4"/><stop offset="1" stop-color="#c7c9ce"/></linearGradient>
    <radialGradient id="porcelain" cx=".3" cy=".4" r=".8"><stop stop-color="#f6f5f5"/><stop offset=".85" stop-color="#e1dfde"/><stop offset="1" stop-color="#c6c4c4"/></radialGradient>
    </defs><g fill="url(#shell)" stroke="#a5a8aa" stroke-width=".45">${face}</g></svg>`;
}

class GlucoseMonitor extends HTMLElement {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    const t = labels();
    const select = options => ({select:{options}});
    return {
      schema: [
        {name:'source', selector:select([{value:'nightscout',label:'Nightscout'}, {value:'libreview',label:'PTST LibreView 1.1.9'}])},
        {name:'entity', selector:{entity:{domain:'sensor'}}},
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
    const key = JSON.stringify([c.source,c.entity]);
    if (key !== this.key) { this.latest = 0; this.sample = undefined; }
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
        strong.long{font:600 clamp(11px,7cqi,24px) monospace;letter-spacing:-.03em}
        span,time{font-size:14px}footer{border-top:1px solid var(--divider-color,#9996);padding-top:9px;font:500 13px/1.45 sans-serif}
        @media(prefers-reduced-motion:no-preference){svg{transition:opacity .22s ease}}
        .empty svg{opacity:.72}
      </style><ha-card><b></b>${front(model)}<strong></strong><span></span><time></time><footer></footer></ha-card>`;
    }
    root.querySelector('svg').style.transition = c.animations === false ? 'none' : '';
    const r = reading(this.h,c,Date.now());
    const ok = r && (r.time > this.latest || (r.time === this.latest && r.sample === this.sample));
    if (ok) {
      this.latest = r.time;
      this.sample = r.sample;
      this.timer = setTimeout(this.refresh, Math.max(0,r.expires - Date.now()));
    }
    root.querySelector('ha-card').classList.toggle('empty', !ok);
    root.querySelector('b').textContent = model || t.name;
    root.querySelector('strong').classList.toggle('long', !!ok && r.value.length > 7);
    root.querySelector('strong').textContent = ok ? r.value : '—';
    root.querySelector('span').textContent = ok ? [r.unit,r.trend].filter(Boolean).join(' ') : t.missing;
    root.querySelector('time').textContent = ok ? new Date(r.time).toLocaleTimeString() : '';
    root.querySelector('footer').textContent = c.source === 'libreview' ? t.notice + ' ' + t.libre : t.notice;
  }
}
if (!(window.__acHasReal||customElements.get.bind(customElements))('appliance-glucose-monitor-card')) (window.__acDefine||customElements.define.bind(customElements))('appliance-glucose-monitor-card', GlucoseMonitor);
window.customCards.push({type:'appliance-glucose-monitor-card', name:'Appliance – Glucose monitor', names:Object.fromEntries(Object.keys(T).map(l => [l,T[l].name])), description:T.en.notice, preview:true});
})();
