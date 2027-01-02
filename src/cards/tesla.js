/* Carte « Tesla » — custom:appliance-tesla-card
 * Photo détourée, liste des ouvrants, autonomie, jauge de batterie à aiguille, puis vue de dessus
 * (portes, frunk et coffre qui s'ouvrent, pression des pneus), températures, charge et commandes.
 * États : charging, driving, parked, asleep, unavailable.
 * Les entités sont trouvées par `translation_key` dans le registre (Tesla Fleet, Teslemetry, Tessie) :
 * il suffit de choisir l'appareil, quels que soient la langue et le nom des entités.
 * TeslaFi (intégration HACS) n'a pas de translation_key : ses entités sont reconnues par la fin de leur entity_id.
 * Photo : « Tesla Model 3 173317.jpg » par Trop86, Wikimedia Commons, CC0, détourée.
 */
(() => {
  const TAG = 'appliance-tesla-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n tesla*/{};
  const PHOTO = /*@asset tesla-photo*/{}.img;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const PLATFORMS = ['tesla_fleet', 'teslemetry', 'tessie', 'teslafi'];
  // option de la carte → [domaine, translation_key possibles]
  const ENT = {
    entity_battery: ['sensor', 'charge_state_battery_level', 'charge_state_usable_battery_level'],
    entity_range: ['sensor', 'charge_state_battery_range'],
    entity_odometer: ['sensor', 'vehicle_state_odometer'],
    entity_status: ['binary_sensor', 'state'],
    entity_shift: ['sensor', 'drive_state_shift_state'],
    entity_location: ['device_tracker', 'location'],
    entity_charging: ['sensor', 'charge_state_charging_state'],
    entity_charge_rate: ['sensor', 'charge_state_charge_rate'],
    entity_charge_power: ['sensor', 'charge_state_charger_power'],
    entity_charge_energy: ['sensor', 'charge_state_charge_energy_added'],
    entity_charge_end: ['sensor', 'charge_state_minutes_to_full_charge'],
    entity_charge_limit: ['number', 'charge_state_charge_limit_soc'],
    entity_charge_switch: ['switch', 'charge_state_charging_state', 'charge_state_user_charge_enable_request'],
    entity_outside_temp: ['sensor', 'climate_state_outside_temp'],
    entity_inside_temp: ['sensor', 'climate_state_inside_temp'],
    entity_climate: ['climate', 'driver_temp', 'primary'],
    entity_lock: ['lock', 'vehicle_state_locked'],
    entity_frunk: ['cover', 'vehicle_state_ft'],
    entity_trunk: ['cover', 'vehicle_state_rt'],
    entity_windows: ['cover', 'windows'],
    entity_charge_port: ['cover', 'charge_state_charge_port_door_open'],
    entity_sentry: ['switch', 'vehicle_state_sentry_mode'],
    entity_flash: ['button', 'flash_lights'],
    entity_honk: ['button', 'honk'],
    entity_wake: ['button', 'wake'],
    entity_door_driver_front: ['binary_sensor', 'vehicle_state_df'],
    entity_door_driver_rear: ['binary_sensor', 'vehicle_state_dr'],
    entity_door_passenger_front: ['binary_sensor', 'vehicle_state_pf'],
    entity_door_passenger_rear: ['binary_sensor', 'vehicle_state_pr'],
    entity_tire_fl: ['sensor', 'vehicle_state_tpms_pressure_fl'],
    entity_tire_fr: ['sensor', 'vehicle_state_tpms_pressure_fr'],
    entity_tire_rl: ['sensor', 'vehicle_state_tpms_pressure_rl'],
    entity_tire_rr: ['sensor', 'vehicle_state_tpms_pressure_rr'],
    entity_tire_warning_fl: ['binary_sensor', 'vehicle_state_tpms_soft_warning_fl'],
    entity_tire_warning_fr: ['binary_sensor', 'vehicle_state_tpms_soft_warning_fr'],
    entity_tire_warning_rl: ['binary_sensor', 'vehicle_state_tpms_soft_warning_rl'],
    entity_tire_warning_rr: ['binary_sensor', 'vehicle_state_tpms_soft_warning_rr'],
  };
  // TeslaFi : option → « domaine.fin de l'entity_id » (noms anglais fixes de l'intégration, ex. sensor.ma_tesla_battery_range)
  const TFI = {
    entity_battery: 'sensor.battery', entity_range: 'sensor.battery_range', entity_odometer: 'sensor.odometer',
    entity_status: 'sensor.car_state', entity_shift: 'sensor.shift_state', entity_location: 'device_tracker.location',
    entity_charging: 'binary_sensor.charging', entity_charge_power: 'sensor.charger_power', entity_charge_energy: 'sensor.energy_added',
    entity_charge_end: 'sensor.charge_time_remaining', entity_charge_limit: 'number.set_charge_limit', entity_charge_switch: 'switch.charging',
    entity_outside_temp: 'sensor.outside_temperature', entity_inside_temp: 'sensor.cabin_temperature', entity_climate: 'climate.climate',
    entity_lock: 'lock.lock', entity_frunk: 'binary_sensor.front_trunk', entity_trunk: 'binary_sensor.rear_trunk',
    entity_charge_port: 'cover.charge_port_door', entity_flash: 'button.flash_lights', entity_honk: 'button.horn', entity_wake: 'button.wake_up',
    entity_door_driver_front: 'binary_sensor.front_driver_door', entity_door_driver_rear: 'binary_sensor.rear_driver_door',
    entity_door_passenger_front: 'binary_sensor.front_passenger_door', entity_door_passenger_rear: 'binary_sensor.rear_passenger_door',
    entity_tire_fl: 'sensor.tpms_front_left', entity_tire_fr: 'sensor.tpms_front_right', entity_tire_rl: 'sensor.tpms_rear_left', entity_tire_rr: 'sensor.tpms_rear_right',
  };
  // domaines acceptés en plus dans l'éditeur (capteurs en lecture seule de TeslaFi)
  const EXTRA = { entity_status: ['sensor'], entity_charging: ['binary_sensor'], entity_frunk: ['binary_sensor'], entity_trunk: ['binary_sensor'] };
  const RO = /^(binary_)?sensor\./; // ouvrant connu par un capteur : affiché, mais sans bouton
  const DOORS = ['entity_door_driver_front', 'entity_door_driver_rear', 'entity_door_passenger_front', 'entity_door_passenger_rear'];
  // La photo est rouge : chaque canal devient G + a × (R − G). Le gris (vitres, roues, plaque) ne change pas,
  // seule la peinture, où R dépasse G, prend la teinte choisie.
  const COLORS = { red: null, blue: [0.05, 0.32, 1.05], white: [1.65, 1.67, 1.69], silver: [1.05, 1.08, 1.12], grey: [0.46, 0.48, 0.5], black: [0.1, 0.11, 0.13] };
  const PAINT = (a) => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="tspaint" color-interpolation-filters="sRGB"><feColorMatrix values="${a.map((k) => `${k} ${(1 - k).toFixed(2)} 0 0 0`).join(' ')} 0 0 0 1 0"/></filter></svg>`;
  const BODY = { red: '#b3142b', blue: '#1f4c9a', white: '#e4e7ea', silver: '#a9afb6', grey: '#5d6369', black: '#24282d' };

  const CSS = `
:host{display:block}
ha-card{display:block;overflow:hidden;container-type:inline-size;--ts-red:var(--appliance-alert-color,#e0453a);--ts-ok:var(--appliance-ok-color,#43a047);--ts-mid:#ffa50a;
  --ts-tx:var(--primary-text-color);--ts-tx2:var(--secondary-text-color);--ts-line:var(--divider-color,rgba(127,127,127,.4));--ts-btn:var(--secondary-background-color)}
ha-card.dark{background:#000;--ts-tx:#fff;--ts-tx2:#b9bec4;--ts-line:#8a8f95;--ts-btn:#1d2024}
.in{padding:10px 12px 12px;color:var(--ts-tx);font-size:13px;line-height:1.25}
.head{display:flex;justify-content:space-between;gap:8px;font-size:12px}
.head .st{text-transform:uppercase;letter-spacing:.03em;white-space:nowrap}
.charging .head .st{color:var(--ts-ok)}.unavailable .head .st{color:var(--ts-red)}
.title{text-align:center;font-weight:500;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.photo{position:relative;width:min(100%,62% * var(--illus-scale,1));max-width:calc(330px * var(--illus-scale,1));margin:2px auto 4px;cursor:pointer}
.photo img{display:block;width:100%;height:auto;transition:opacity .8s}
.asleep .photo img,.unavailable .photo img{opacity:.6}
.photo::after{content:'';position:absolute;left:6%;right:6%;bottom:-2%;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),transparent);z-index:0}
.photo img{position:relative;z-index:1}
.bolt{position:absolute;z-index:2;left:93%;top:38%;width:26px;height:26px;margin:-13px;border-radius:50%;display:none;align-items:center;justify-content:center;background:var(--ts-ok);color:#fff;--mdc-icon-size:17px}
.charging .bolt{display:flex;animation:tspulse 1.6s ease-in-out infinite}
@keyframes tspulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ts-ok) 70%,transparent)}60%{box-shadow:0 0 0 10px transparent}}
.road{position:absolute;left:-8%;right:-8%;bottom:-3%;height:2px;display:none;background:repeating-linear-gradient(90deg,var(--ts-tx2) 0 22px,transparent 22px 44px)}
.driving .road{display:block;animation:tsroad .5s linear infinite}
@keyframes tsroad{to{background-position:44px 0}}
.loc{display:flex;align-items:center;justify-content:center;gap:3px;font-size:12px;color:var(--ts-tx2);--mdc-icon-size:14px;cursor:pointer}
.alert{margin:6px 0;text-align:center;color:var(--ts-red);font-weight:500}
.row{display:grid;grid-template-columns:minmax(0,1.32fr) minmax(0,1fr) minmax(0,1.1fr);gap:8px;align-items:center;margin-top:8px}
.row.two{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}.row.one{grid-template-columns:minmax(0,1fr)}
.open div{cursor:pointer;overflow-wrap:anywhere}
.open b{font-weight:500}.open .bad{color:var(--ts-red);font-weight:600}
.m{cursor:pointer;min-width:0}.m+.m{margin-top:7px}
.m .v,.ses .v{font-size:17px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gauge{cursor:pointer}.gauge svg{display:block;width:100%;max-width:190px;margin:0 auto;overflow:visible}
.needle{transform-origin:100px 100px;transition:transform 1.2s cubic-bezier(.3,1.3,.5,1)}
.pct{font-size:31px;fill:var(--ts-tx);text-anchor:middle;font-family:inherit}
.lim{stroke:var(--ts-tx);stroke-width:3;transform-origin:100px 100px}
.sep{display:flex;align-items:center;gap:8px;margin:12px 0 8px;color:var(--ts-tx2);font-weight:500}
.sep::before,.sep::after{content:'';flex:1;height:1px;background:var(--ts-line)}
.sep span{background:var(--ts-btn);padding:1px 12px}
.info{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:12px;align-items:center}
.info.solo{grid-template-columns:minmax(0,1fr)}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 10px}.grid .m+.m{margin-top:0}
.ses{border:2px solid var(--ts-line);border-radius:10px;margin:12px 0 0;padding:2px 8px 6px;text-align:center;min-width:0;cursor:pointer}
.ses legend{padding:0 6px;font-size:12px}.ses small{display:block;font-size:12px;color:var(--ts-tx2)}
.top{display:grid;grid-template-columns:auto minmax(0,92px) auto;align-items:center;justify-content:center;gap:0 6px}
.top svg{grid-column:2;grid-row:1/3;display:block;width:100%;overflow:visible;cursor:pointer}
.tire{text-align:center;font-size:17px;font-weight:600;cursor:pointer;min-width:34px}.tire small{display:block;font-size:11px;font-weight:400}
.tire.bad{color:var(--ts-red)}
.door,.lid{transition:transform .7s ease,fill .4s}
.open-d{fill:var(--ts-red)}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin-top:12px}
.step{display:flex;align-items:center;justify-content:space-between;background:var(--ts-btn);border-radius:10px;padding:4px}
.step div{text-align:center;min-width:0;font-size:11px;color:var(--ts-tx2)}.step b{display:block;font-size:15px;font-weight:600;color:var(--ts-tx)}
button{border:0;cursor:pointer;color:var(--ts-tx);background:var(--ts-btn);font:inherit}
button:hover{filter:brightness(1.2)}button:focus-visible{outline:2px solid var(--primary-color);outline-offset:1px}
.step button{width:36px;height:36px;border-radius:8px;--mdc-icon-size:18px;flex:none;background:transparent}
.ctl{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:6px;margin-top:8px}
.ctl button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px 6px;border-radius:10px;font-size:11px;line-height:14px;min-width:0;--mdc-icon-size:20px}
.ctl button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ctl .on{color:var(--ts-ok)}.ctl .warn{color:var(--ts-red)}.ctl .arm{background:var(--ts-red);color:#fff}
.ctl button:disabled{opacity:.4;cursor:default;filter:none}
@container (max-width:360px){.photo{width:min(100%,78% * var(--illus-scale,1))}.row{grid-template-columns:repeat(2,minmax(0,1fr))}.row .gauge{grid-column:1/-1}.info{grid-template-columns:minmax(0,1fr)}}
.noanim *,.noanim *::after{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

  // arc de la jauge : de a à b (en %) sur un demi-cercle de centre 100,100
  const pt = (p, r) => { const t = Math.PI * (1 - p / 100); return `${(100 + r * Math.cos(t)).toFixed(2)} ${(100 - r * Math.sin(t)).toFixed(2)}`; };
  const arc = (a, b, color) => `<path d="M${pt(a, 96)} A96 96 0 0 1 ${pt(b, 96)} L${pt(b, 66)} A66 66 0 0 0 ${pt(a, 66)} Z" fill="${color}"/>`;
  const GAUGE = `<svg viewBox="0 0 200 106" role="img">
    ${arc(0, 25, 'var(--ts-red)')}${arc(25, 70, 'var(--ts-mid)')}${arc(70, 100, 'var(--ts-ok)')}
    <path class="lim" id="tslim" d="M2 100 H36"/>
    <path class="needle" id="tsneedle" d="M12 100 L42 94 V106 Z" fill="var(--ts-tx)"/>
    <text class="pct" x="100" y="98" id="tspct"></text></svg>`;

  // vue de dessus, avant en haut : d1/d2 à gauche, d3/d4 à droite
  const seat = (x, y) => `<rect x="${x}" y="${y}" width="22" height="24" rx="6" fill="#2b2f34"/><rect x="${x + 2}" y="${y + 17}" width="18" height="11" rx="4" fill="#3c4249"/><rect x="${x + 6}" y="${y + 27}" width="10" height="5" rx="2" fill="#4a5159"/>`;
  const TOP = (body) => `<svg viewBox="0 0 120 250" role="img">
    <defs><linearGradient id="tsb" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".22" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset=".78" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient></defs>
    <g fill="#15181b"><rect x="9" y="38" width="9" height="30" rx="3"/><rect x="102" y="38" width="9" height="30" rx="3"/><rect x="9" y="180" width="9" height="30" rx="3"/><rect x="102" y="180" width="9" height="30" rx="3"/></g>
    <path id="tsbody" d="M60 5 C84 5 97 11 101 27 C106 46 106 66 105 92 L105 170 C106 196 105 216 100 232 C95 243 82 246 60 246 C38 246 25 243 20 232 C15 216 14 196 15 170 L15 92 C14 66 14 46 19 27 C23 11 36 5 60 5Z" fill="${body}" stroke="#7d848b" stroke-width=".8"/>
    <path d="M60 5 C84 5 97 11 101 27 C106 46 106 66 105 92 L105 170 C106 196 105 216 100 232 C95 243 82 246 60 246 C38 246 25 243 20 232 C15 216 14 196 15 170 L15 92 C14 66 14 46 19 27 C23 11 36 5 60 5Z" fill="url(#tsb)"/>
    <path d="M22 25 C25 17 31 13 38 11 L34 20 Z M98 25 C95 17 89 13 82 11 L86 20 Z" fill="#f4f8ff"/>
    <path d="M22 234 L38 240 L40 236 L24 227 Z M98 234 L82 240 L80 236 L96 227 Z" fill="#d8323c"/>
    <path class="lid" id="tsfrunk" d="M30 25 C42 17 78 17 90 25 L94 68 C76 60 44 60 26 68 Z" fill="#fff" fill-opacity=".07" stroke="#000" stroke-opacity=".35"/>
    <path d="M24 78 C42 64 78 64 96 78 L90 98 C76 90 44 90 30 98 Z" fill="#161b20"/>
    <path d="M30 98 C44 90 76 90 90 98 L91 188 C76 194 44 194 29 188 Z" fill="#101316"/>
    <rect x="33" y="97" width="54" height="6" rx="3" fill="#6b4a35"/><rect x="51" y="98" width="18" height="11" rx="1.5" fill="#3b82c4"/>
    <circle cx="44" cy="109" r="6.5" fill="none" stroke="#555d66" stroke-width="2"/>
    <rect x="56" y="112" width="8" height="38" rx="3" fill="#23272c"/>
    ${seat(33, 116)}${seat(65, 116)}
    <rect x="33" y="158" width="54" height="17" rx="5" fill="#2b2f34"/><rect x="33" y="173" width="54" height="9" rx="4" fill="#3c4249"/>
    <path d="M30 189 C46 195 74 195 90 189 L93 214 C78 222 42 222 27 214 Z" fill="#161b20"/>
    <path class="lid" id="tstrunk" d="M27 218 C44 226 76 226 93 218 L96 229 C88 239 32 239 24 229 Z" fill="#fff" fill-opacity=".07" stroke="#000" stroke-opacity=".35"/>
    <g fill="${body}" stroke="#7d848b" stroke-width=".8">
      <path class="door" id="tsd1" d="M15 88 L26 84 L28 100 V136 H15 Z" style="transform-origin:15px 88px"/><path class="door" id="tsd2" d="M15 138 H28 V182 L15 178 Z" style="transform-origin:15px 138px"/>
      <path class="door" id="tsd3" d="M105 88 L94 84 L92 100 V136 H105 Z" style="transform-origin:105px 88px"/><path class="door" id="tsd4" d="M105 138 H92 V182 L105 178 Z" style="transform-origin:105px 138px"/>
      <path d="M15 92 L5 96 L6 102 L15 99 Z M105 92 L115 96 L114 102 L105 99 Z"/>
    </g></svg>`;

  const BTN = [
    ['lock', 'entity_lock'], ['climate', 'entity_climate'], ['trunk', 'entity_trunk'], ['frunk', 'entity_frunk'],
    ['windows', 'entity_windows'], ['port', 'entity_charge_port'], ['charge', 'entity_charge_switch'], ['sentry', 'entity_sentry'],
    ['flash', 'entity_flash'], ['honk', 'entity_honk'], ['wake', 'entity_wake'],
  ];
  const NA = /^(unavailable|unknown|none|)$/;

  class ApplianceTeslaCard extends HTMLElement {
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const all = Object.values((hass && hass.entities) || {});
      const e = all.find((x) => PLATFORMS.includes(x.platform) && x.translation_key === 'vehicle_state_locked') || all.find((x) => x.platform === 'teslafi' && x.device_id);
      return e && e.device_id ? { device: e.device_id } : {};
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (window.applianceSize) window.applianceSize(this, c);
      this._c = { style: 'dark', car_color: 'red', ...c };
      this._built = false; this._reg = null; this._pend = {};
      if (this._hass) this._render();
    }
    set hass(h) {
      this._hass = h; if (!this._c) return;
      this._resolve();
      if (window.applianceChanged(this, h, this._watch)) this._render();
    }
    connectedCallback() { this._timer = setInterval(() => this._hass && this._c && this._render(), 60000); } // rafraîchit les durées
    disconnectedCallback() {
      clearInterval(this._timer); clearTimeout(this._armT); this._arm = null;
      Object.values(this._pend || {}).forEach((p) => clearTimeout(p.t)); this._pend = {};
    }
    getCardSize() { return 9; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k, t) { return (T[this._lang()][k] ?? T.en[k] ?? k).replace('{t}', t ?? ''); }

    /* Entités : celles de la config, complétées par celles du même véhicule */
    _resolve() {
      const reg = this._hass.entities || {};
      if (this._reg === reg && this._ids) return;
      this._reg = reg;
      const c = this._c, list = Object.values(reg).filter((e) => PLATFORMS.includes(e.platform) && e.device_id);
      const manual = Object.keys(ENT).map((k) => c[k]).filter(Boolean);
      let dev = c.device;
      if (!dev && manual.length) dev = manual.map((id) => list.find((e) => e.entity_id === id)).find(Boolean)?.device_id;
      else if (!dev) dev = (list.find((e) => e.translation_key === 'vehicle_state_locked') || list.find((e) => e.platform === 'teslafi'))?.device_id;
      const mine = dev ? list.filter((e) => e.device_id === dev) : [];
      const tfi = (k) => { const [dom, end] = (TFI[k] || '').split('.'); return end && mine.find((e) => e.platform === 'teslafi' && e.entity_id.startsWith(dom + '.') && e.entity_id.endsWith('_' + end)); };
      this._ids = {};
      for (const [k, [dom, ...keys]] of Object.entries(ENT)) {
        this._ids[k] = c[k] || (keys.map((tk) => mine.find((e) => e.translation_key === tk && e.entity_id.startsWith(dom + '.'))).find(Boolean) || tfi(k))?.entity_id;
      }
      this._watch = { ...this._ids, price: c.price_per_kwh }; // entités suivies : redessiner seulement quand l'une d'elles change
    }
    _s(k) { const id = this._ids[k]; return id ? this._hass.states[id] : undefined; }
    _v(k) { const s = this._s(k); const v = s ? String(s.state).toLowerCase() : ''; return NA.test(v) ? '' : v; }
    _num(k) { const v = parseFloat(this._v(k)); return isFinite(v) ? v : NaN; }
    _loc(dates) { return window.applianceLocale(this._c, this._hass, dates); }
    _fmt(v, d = 1) { try { return v.toLocaleString(this._loc(), { maximumFractionDigits: d }); } catch (e) { return String(+v.toFixed(d)); } }
    // montant : code de devise de Home Assistant (EUR…) écrit avec son symbole, ou option currency telle quelle
    _money(v) {
      const cur = this._c.currency || this._hass.config?.currency || 'EUR';
      if (/^[A-Z]{3}$/.test(cur)) { try { return v.toLocaleString(this._loc(), { style: 'currency', currency: cur }); } catch (e) { /* code inconnu */ } }
      return `${this._fmt(v, 2)} ${cur}`;
    }
    _unit(k) { return this._s(k)?.attributes?.unit_of_measurement || ''; }
    _val(k, d = 1) { const n = this._num(k); return isNaN(n) ? '--' : `${this._fmt(n, d)} ${this._unit(k)}`.trim(); }
    // ouvert (true), fermé (false) ou inconnu (null)
    _isOpen(k) { const v = this._v(k); return !v ? null : /^(on|open|opening|closing)$/.test(v); }
    _ago(s) {
      const m = s && s.last_changed ? Math.max(0, Math.floor((Date.now() - new Date(s.last_changed)) / 60000)) : NaN;
      if (isNaN(m)) return '';
      const [n, unit] = m < 60 ? [m, 'minute'] : m < 2880 ? [Math.floor(m / 60), 'hour'] : [Math.floor(m / 1440), 'day'];
      try { return new Intl.NumberFormat(this._loc(true), { style: 'unit', unit, unitDisplay: 'long' }).format(n); } catch (e) { return `${n} ${unit}`; }
    }
    _more(k) { window.applianceMore(this, this._ids[k]); }
    // fin de charge : horodatage (Tesla Fleet, Teslemetry, Tessie) ou durée restante (TeslaFi, en heures)
    _endAt(s) {
      if (!s || NA.test(String(s.state).toLowerCase())) return null;
      const n = Number(s.state);
      if (!isFinite(n)) return new Date(s.state);
      const u = s.attributes?.unit_of_measurement, f = { d: 86400, h: 3600, min: 60, s: 1 }[u] ?? 3600;
      return new Date(new Date(s.last_updated || s.last_changed || Date.now()).getTime() + n * f * 1000);
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), c = this._c;
      const m = (k, key) => `<div class="m" data-m="${k}" data-e="${key}"><div>${esc(this._t(k))}</div><div class="v"></div></div>`;
      const tire = (p) => `<div class="tire" data-tire="${p}" data-e="entity_tire_${p}"></div>`;
      const step = (k) => `<div class="step" data-step="${k}"><button data-d="-1" aria-label="${esc(this._t(k))} −"><ha-icon icon="mdi:minus"></ha-icon></button><div><b></b>${esc(this._t(k))}</div><button data-d="1" aria-label="${esc(this._t(k))} +"><ha-icon icon="mdi:plus"></ha-icon></button></div>`;
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="in">
        <div class="head"><span id="since"></span><span class="title" id="title"></span><span class="st" id="st"></span></div>
        <div class="photo" id="photo"><div class="road"></div>${COLORS[c.car_color] ? PAINT(COLORS[c.car_color]) : ''}<img id="img" alt=""><div class="bolt"><ha-icon icon="mdi:lightning-bolt"></ha-icon></div></div>
        <div class="loc" id="loc" data-e="entity_location"><ha-icon icon="mdi:map-marker"></ha-icon><span></span></div>
        <div class="alert" id="alert" hidden></div>
        <div class="row" id="row">
          <div class="open" id="open"></div>
          <div id="dist">${m('range', 'entity_range')}${m('odometer', 'entity_odometer')}</div>
          <div class="gauge" id="gauge" data-e="entity_battery">${GAUGE}</div>
        </div>
        <div id="more">
          <div class="sep"><span>${esc(this._t('other'))}</span></div>
          <div class="info" id="info">
            <div>
              <div class="grid">${m('rate', 'entity_charge_rate')}${m('outside', 'entity_outside_temp')}${m('power', 'entity_charge_power')}${m('inside', 'entity_inside_temp')}</div>
              <fieldset class="ses" id="ses" data-e="entity_charge_energy"><legend></legend><div class="v"></div><small></small></fieldset>
            </div>
            <div class="top" id="top">${tire('fl')}${TOP(BODY[c.car_color] || BODY.red)}${tire('fr')}${tire('rl')}${tire('rr')}</div>
          </div>
        </div>
        <div id="controls"><div class="steps">${step('target')}${step('limit')}</div>
          <div class="ctl">${BTN.map(([b]) => `<button data-b="${b}"><ha-icon></ha-icon><span></span></button>`).join('')}</div></div>
      </div></ha-card>`;
      const $ = (id) => root.getElementById(id);
      const img = $('img'); img.src = c.image || PHOTO; img.style.filter = !c.image && COLORS[c.car_color] ? 'url(#tspaint)' : '';
      window.applianceBindIllus(this, $('photo'), () => this._more(this._ids.entity_status ? 'entity_status' : 'entity_battery'));
      root.querySelectorAll('[data-e]').forEach((el) => el.addEventListener('click', () => this._more(el.dataset.e)));
      $('open').addEventListener('click', (e) => { const r = e.target.closest('[data-o]'); if (r) this._more(r.dataset.o); });
      root.querySelectorAll('.step button').forEach((b) => b.addEventListener('click', () => this._step(b.closest('.step').dataset.step, Number(b.dataset.d))));
      root.querySelectorAll('.ctl button').forEach((b) => b.addEventListener('click', () => this._press(b.dataset.b)));
      this._r = root; this._$ = $; this._built = true; this._lng = this._lang();
    }

    /* ---- commandes ---- */
    _call(domain, service, k, data = {}) { this._hass.callService(domain, service, { entity_id: this._ids[k], ...data }); }
    _coverAct(k) { return this._isOpen(k) ? 'close_cover' : 'open_cover'; }
    _press(b) {
      // déverrouiller ou ouvrir la voiture demande un second appui dans les 4 secondes
      const guarded = this._c.confirm !== false && ((b === 'lock' && this._v('entity_lock') === 'locked') || ['frunk', 'trunk', 'windows'].includes(b));
      if (guarded && this._arm !== b) {
        this._arm = b; clearTimeout(this._armT);
        this._armT = setTimeout(() => { this._arm = null; this._render(); }, 4000);
        this._render(); return;
      }
      clearTimeout(this._armT); this._arm = null;
      if (b === 'lock') this._call('lock', this._v('entity_lock') === 'locked' ? 'unlock' : 'lock', 'entity_lock');
      else if (b === 'climate') this._call('climate', this._v('entity_climate') && this._v('entity_climate') !== 'off' ? 'turn_off' : 'turn_on', 'entity_climate');
      else if (b === 'frunk') this._call('cover', 'open_cover', 'entity_frunk');
      else if (b === 'trunk') this._call('cover', this._coverAct('entity_trunk'), 'entity_trunk');
      else if (b === 'windows') this._call('cover', this._coverAct('entity_windows'), 'entity_windows');
      else if (b === 'port') this._call('cover', this._coverAct('entity_charge_port'), 'entity_charge_port');
      else if (b === 'charge') this._call('switch', this._v('entity_charge_switch') === 'on' ? 'turn_off' : 'turn_on', 'entity_charge_switch');
      else if (b === 'sentry') this._call('switch', this._v('entity_sentry') === 'on' ? 'turn_off' : 'turn_on', 'entity_sentry');
      else this._call('button', 'press', `entity_${b}`);
      this._render();
    }
    _stepInfo(k) {
      const temp = k === 'target', s = this._s(temp ? 'entity_climate' : 'entity_charge_limit'), a = (s && s.attributes) || {};
      const n = (v, d) => (v != null && isFinite(Number(v)) ? Number(v) : d);
      return temp
        ? { key: 'entity_climate', v: n(a.temperature, NaN), min: n(a.min_temp, 15), max: n(a.max_temp, 28), step: n(a.target_temp_step, 0.5), unit: this._hass.config?.unit_system?.temperature || '°C' }
        : { key: 'entity_charge_limit', v: this._num('entity_charge_limit'), min: n(a.min, 50), max: n(a.max, 100), step: Math.max(5, n(a.step, 1)), unit: '%' };
    }
    // les appuis rapides sont regroupés en une seule commande (chaque commande passe par le cloud Tesla)
    _step(k, dir) {
      const i = this._stepInfo(k), p = this._pend[k], cur = p ? p.v : i.v;
      if (isNaN(cur)) return;
      if (p) clearTimeout(p.t);
      const v = Math.max(i.min, Math.min(i.max, cur + dir * i.step));
      const t = setTimeout(() => {
        if (k === 'target') this._call('climate', 'set_temperature', i.key, { temperature: v });
        else this._call('number', 'set_value', i.key, { value: v });
        this._pend[k] = { v, t: setTimeout(() => { delete this._pend[k]; this._render(); }, 4000) };
      }, 800);
      this._pend[k] = { v, t }; this._render();
    }

    _state() {
      const ch = this._v('entity_charging'), shift = this._v('entity_shift');
      const ref = this._s('entity_status');
      const known = Object.keys(this._ids).filter((k) => this._ids[k]);
      if (known.every((k) => !this._s(k) || String(this._s(k).state) === 'unavailable')) return ['unavailable', ref];
      const stv = this._v('entity_status'); // binary_sensor (on/off) ou « Car State » de TeslaFi (sleeping, idling, charging, driving…)
      if (/^(charging|starting)$/.test(ch) || (ch === 'on' && this._ids.entity_charging.startsWith('binary_sensor.')) || (!ch && stv === 'charging')) return ['charging', this._s('entity_charging')];
      if (/^([drn]|drive|reverse|neutral)$/.test(shift)) return ['driving', this._s('entity_shift')];
      if (stv === 'driving') return ['driving', ref];
      if (stv === 'off' || stv === 'sleeping') return ['asleep', ref];
      return ['parked', this._s('entity_shift') || ref];
    }

    _render() {
      this._resolve();
      if (!this._built || this._lng !== this._lang()) this._build();
      const c = this._c, r = this._r, $ = this._$, ids = this._ids, show = (o) => c[o] !== false;
      const [st, ref] = this._state();
      const card = r.querySelector('ha-card');
      card.className = `${st} ${c.style === 'theme' || c.transparent ? '' : 'dark'} ${c.animations === false ? 'noanim' : ''}`;
      $('since').textContent = this._ago(ref);
      $('title').textContent = c.name || '';
      $('st').textContent = this._t(st);
      const none = !Object.values(ids).some(Boolean);
      $('alert').hidden = !none; $('alert').textContent = none ? this._t('no_vehicle') : '';
      $('img').alt = c.name || this._t('name');

      const loc = this._s('entity_location');
      $('loc').style.display = show('show_location') && this._v('entity_location') ? '' : 'none';
      if (loc) $('loc').querySelector('span').textContent = loc.state === 'home' ? this._t('home') : loc.state === 'not_home' ? this._t('away') : loc.state;

      /* ouvrants */
      const doors = DOORS.filter((k) => ids[k]), opened = doors.filter((k) => this._isOpen(k));
      const word = (o, k) => this._t(o === null ? 'unknown' : (o ? 'open' : 'closed') + (k === 'windows' ? '_pl' : k === 'port' ? '_port' : ''));
      const lines = [];
      // une porte ouverte remplace l'état du verrou (toujours visible sur le bouton) : la hauteur ne change pas
      if (opened.length) lines.push(['doors', `${this._t('doors_open')} (${opened.length})`, true, opened[0]]);
      else if (ids.entity_lock) { const v = this._v('entity_lock'); lines.push(['doors', !v ? this._t('unknown') : this._t(v === 'locked' ? 'doors_locked' : 'doors_unlocked'), !!v && v !== 'locked', 'entity_lock']); }
      [['trunk', 'entity_trunk'], ['frunk', 'entity_frunk'], ['windows', 'entity_windows'], ['port', 'entity_charge_port']].forEach(([k, e]) => {
        if (ids[e]) { const o = this._isOpen(e); lines.push([k, word(o, k), o === true && k !== 'port', e]); }
      });
      $('open').innerHTML = lines.map(([k, v, bad, e]) => `<div data-o="${e}" class="${bad ? 'bad' : ''}"><b>${esc(this._t(k))}${this._lang() === 'fr' ? ' ' : ''}:</b> ${esc(v)}</div>`).join('');

      /* valeurs */
      const D = { range: 1, odometer: 0, rate: 1, power: 1, outside: 1, inside: 1 };
      r.querySelectorAll('[data-m]').forEach((el) => {
        el.style.display = ids[el.dataset.e] ? '' : 'none';
        el.querySelector('.v').textContent = this._val(el.dataset.e, D[el.dataset.m]);
      });

      /* jauge : aiguille horizontale à gauche = 0 %, à droite = 100 % */
      const soc = this._num('entity_battery'), p = isNaN(soc) ? 0 : Math.max(0, Math.min(100, soc)), lim = this._num('entity_charge_limit');
      $('tsneedle').style.transform = `rotate(${p * 1.8}deg)`;
      $('tspct').textContent = isNaN(soc) ? '--' : `${Math.round(soc)}%`;
      $('tslim').style.display = isNaN(lim) ? 'none' : ''; $('tslim').style.transform = `rotate(${(isNaN(lim) ? 0 : lim) * 1.8}deg)`;
      const secs = [['open', show('show_openings') && lines.length], ['dist', show('show_range') && (ids.entity_range || ids.entity_odometer)], ['gauge', show('show_battery') && ids.entity_battery]];
      secs.forEach(([id, on]) => { $(id).style.display = on ? '' : 'none'; });
      const n = secs.filter(([, on]) => on).length;
      $('row').className = `row ${n === 2 ? 'two' : n === 1 ? 'one' : ''}`; $('row').style.display = n ? '' : 'none';

      /* dernière charge, ou charge en cours */
      const hasSes = show('show_session') && !!ids.entity_charge_energy, live = st === 'charging', kwh = this._num('entity_charge_energy');
      $('ses').style.display = hasSes ? '' : 'none';
      if (hasSes) {
        const price = c.price_per_kwh == null || c.price_per_kwh === '' ? NaN : window.appliancePrice(this._hass, c.price_per_kwh), end = this._s('entity_charge_end'), ses = $('ses'), chg = this._s('entity_charging');
        const at = this._endAt(end);
        ses.querySelector('legend').textContent = this._t(live ? 'session_now' : 'session');
        ses.querySelector('.v').textContent = this._val('entity_charge_energy', 2) + (price && !isNaN(kwh) ? ` · ${this._money(kwh * price)}` : '');
        ses.querySelector('small').textContent = live
          ? (at && !isNaN(at) ? this._t('full_at', window.applianceClock(this._hass, at, this._loc(true))) : '')
          : (chg && this._v('entity_charging') && this._ago(chg) ? this._t('ago', this._ago(chg)) : '');
      }

      /* vue de dessus : conducteur à gauche, sauf rhd */
      const side = c.rhd ? ['d3', 'd4', 'd1', 'd2'] : ['d1', 'd2', 'd3', 'd4'];
      DOORS.forEach((k, i) => {
        const el = $('ts' + side[i]), o = this._isOpen(k) === true, left = side[i] === 'd1' || side[i] === 'd2';
        el.classList.toggle('open-d', o); el.style.transform = o ? `rotate(${left ? 42 : -42}deg)` : '';
      });
      ['frunk', 'trunk'].forEach((k) => { const o = this._isOpen(`entity_${k}`) === true; $('ts' + k).classList.toggle('open-d', o); $('ts' + k).style.fillOpacity = o ? 0.9 : ''; });
      r.querySelectorAll('.tire').forEach((el) => {
        const q = el.dataset.tire, k = `entity_tire_${q}`, v = this._num(k);
        const small = document.createElement('small'); small.textContent = this._unit(k);
        el.replaceChildren(...(ids[k] && show('show_tires') ? [isNaN(v) ? '--' : this._fmt(v, this._unit(k) === 'psi' ? 0 : 1), small] : []));
        el.classList.toggle('bad', this._v(`entity_tire_warning_${q}`) === 'on' || (c.tire_min != null && v < Number(c.tire_min)));
      });
      const hasTop = show('show_top_view') && (doors.length || ids.entity_tire_fl || ids.entity_frunk);
      const hasGrid = ['rate', 'power', 'outside', 'inside'].some((k) => ids[r.querySelector(`[data-m="${k}"]`).dataset.e]) || hasSes;
      $('top').style.display = hasTop ? '' : 'none';
      $('info').classList.toggle('solo', !hasTop || !hasGrid); $('info').firstElementChild.style.display = hasGrid ? '' : 'none';
      $('more').style.display = show('show_details') && (hasTop || hasGrid) ? '' : 'none';

      this._controls(st);
    }

    _controls(st) {
      const r = this._r, ids = this._ids, on = this._c.show_controls !== false;
      this._$('controls').style.display = on ? '' : 'none';
      if (!on) return;
      ['target', 'limit'].forEach((k) => {
        const el = r.querySelector(`[data-step="${k}"]`), i = this._stepInfo(k), p = this._pend[k], v = p ? p.v : i.v;
        el.style.display = ids[i.key] ? '' : 'none';
        el.querySelector('b').textContent = isNaN(v) ? '--' : `${this._fmt(v, 1)} ${i.unit}`;
      });
      const locked = this._v('entity_lock') === 'locked', clim = this._v('entity_climate'), o = (k) => this._isOpen(`entity_${k}`) === true, sw = (k) => this._v(`entity_${k}`) === 'on';
      // [icône, libellé, classe]
      const V = {
        lock: [locked ? 'mdi:lock' : 'mdi:lock-open-variant', locked ? 'btn_unlock' : 'btn_lock', locked ? 'on' : this._v('entity_lock') ? 'warn' : ''],
        climate: ['mdi:fan', 'btn_climate', clim && clim !== 'off' ? 'on' : ''],
        trunk: ['mdi:car-back', 'btn_trunk', o('trunk') ? 'warn' : ''], frunk: ['mdi:car', 'btn_frunk', o('frunk') ? 'warn' : ''],
        windows: ['mdi:car-door', 'btn_windows', o('windows') ? 'warn' : ''],
        port: ['mdi:ev-plug-ccs2', 'btn_port', o('charge_port') ? 'on' : ''],
        charge: ['mdi:lightning-bolt', 'btn_charge', sw('charge_switch') ? 'on' : ''], sentry: ['mdi:shield-car', 'btn_sentry', sw('sentry') ? 'on' : ''],
        flash: ['mdi:car-light-high', 'btn_flash', ''], honk: ['mdi:bugle', 'btn_honk', ''], wake: ['mdi:alarm', 'btn_wake', ''],
      };
      BTN.forEach(([b, k]) => {
        const el = r.querySelector(`[data-b="${b}"]`), [icon, label, cls] = V[b], arm = this._arm === b;
        el.style.display = ids[k] && !RO.test(ids[k]) && (b !== 'wake' || st === 'asleep') ? '' : 'none';
        el.className = arm ? 'arm' : cls;
        el.disabled = (b === 'frunk' && o('frunk')) || !this._s(k) || String(this._s(k).state) === 'unavailable'; // le frunk se referme à la main
        el.querySelector('ha-icon').setAttribute('icon', arm ? 'mdi:alert' : icon);
        el.querySelector('span').textContent = this._t(arm ? 'confirm' : label); el.title = this._t(label);
      });
    }
  }
  customElements.define(TAG, ApplianceTeslaCard);

  /* ---- éditeur visuel ---- */
  class ApplianceTeslaCardEditor extends HTMLElement {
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
      const L = T[window.applianceLang(T, this._c, this._hass)], lab = (k) => L[k] ?? T.en[k] ?? k;
      const pick = (name, values, prefix) => ({ name, selector: { select: { mode: 'dropdown', options: values.map((value) => ({ value, label: lab(prefix + value) })) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { filter: PLATFORMS.map((integration) => ({ integration })) } } },
        { name: 'name', selector: { text: {} } },
        { type: 'grid', name: '', schema: [
          pick('car_color', Object.keys(COLORS), 'color_'), pick('style', ['dark', 'theme'], 'style_'),
          { name: 'price_per_kwh', selector: { text: {} } }, { name: 'currency', selector: { text: {} } },
          { name: 'tire_min', selector: { number: { min: 0, step: 0.1, mode: 'box' } } },
        ] },
        { name: 'image', selector: { text: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceActionFields,
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_openings'), bool('show_range'), bool('show_battery'), bool('show_location'), bool('show_details'), bool('show_session'),
          bool('show_top_view'), bool('show_tires'), bool('show_controls'), bool('confirm'), bool('animations'), bool('rhd', false),
        ] },
        { type: 'expandable', name: '', title: lab('f_entities'), flatten: true, schema: Object.entries(ENT).map(([name, [domain]]) => ({ name, selector: { entity: { domain: EXTRA[name] ? [domain, ...EXTRA[name]] : domain } } })) },
      ];
      // libellés propres à la carte (f_…), sinon ceux communs à toutes les cartes
      this._form.computeLabel = (s) => (s.name ? L['f_' + s.name] ?? T.en['f_' + s.name] ?? window.applianceEditorLabel(s.name, this._hass) : s.title || '');
    }
  }
  customElements.define(TAG + '-editor', ApplianceTeslaCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: 'Appliance – Tesla', names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Tesla : photo, ouvrants, jauge de batterie, charge, pression des pneus, climatisation et commandes.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tesla.md',
  });
})();
