/* « Siren and chime » card — custom:appliance-siren-card
 * A siren (on / off), a door chime (last ring, sounds played from its buttons, volume) or both. The drawing shows each state on its own:
 * strobe and sound waves while the siren sounds, a bell while somebody rings, a note or a buzzer while a button plays a sound, the volume
 * on five LEDs. Everything is optional. The button that stops a siren is only there while it sounds; the one that starts it only with show_start.
 */
(() => {
  const TAG = 'appliance-siren-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n siren*/{};

  /*@part unifi-sense*/

  const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);
  const MODELS = ['sonoff_6979033600829','siren', 'chime', 'unifi_siren', 'unifi_chime'];
  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--sr-ok:var(--appliance-ok-color,#43a047);--sr-alert:var(--appliance-alert-color,#db4437);--sr-warn:var(--appliance-warn-color,#ffa000);transition:box-shadow .5s}
.head{display:flex;align-items:center;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.quiet .badge{background:color-mix(in srgb,var(--sr-ok) 20%,transparent);color:var(--sr-ok)}
.sounding .badge{background:color-mix(in srgb,var(--sr-alert) 22%,transparent);color:var(--sr-alert)}
.ringing .badge,.playing .badge{background:color-mix(in srgb,var(--sr-warn) 22%,transparent);color:var(--sr-warn)}
ha-card.sounding{box-shadow:0 0 0 1px color-mix(in srgb,var(--sr-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--sr-alert) 30%,transparent)}
.line{min-height:15px;margin-top:3px;font-size:11px;line-height:15px;font-weight:500;color:var(--sr-alert);text-align:center}
.line:empty{display:none}
.ctl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}.ctl:empty{display:none}
.ctl button{display:flex;align-items:center;gap:4px;max-width:100%;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ctl button:disabled{opacity:.45;cursor:default}
.ctl button ha-icon{--mdc-icon-size:16px;flex:none}.ctl button.red{background:color-mix(in srgb,var(--sr-alert) 25%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}.tile.hide{display:none}.tile.warn .v{color:var(--sr-warn)}
` + USP.css;
  const TILES = [['last_ring', 'mdi:bell-ring', 'entity_ring'], ['volume', 'mdi:volume-high', 'entity_volume'], ['battery', 'mdi:battery', 'entity_battery'], ['changed', 'mdi:clock-outline', 'entity']];

  class ApplianceSirenCard extends HTMLElement {
    // config under its usual name: card-mod (findConfig) reads node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig() { return { entity: '' }; } // Never preselect a siren from unrelated HA devices.
    // Read-only discovery. Leave access and alarm controls explicit.
    static get deviceRules() { return { _: 'battery' }; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { ring_seconds: 10, battery_low: 20, show_status: true, show_last_ring: true, show_volume: true, show_battery: true, show_changed: true, show_buttons: true, show_start: false, ...c };
      if (!MODELS.includes(this._c.model)) this._c.model = 'siren';
      if(this._c.model==='sonoff_6979033600829'){
        for(const k of ['buttons','entity_ring','entity_battery','entity_volume','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action'])delete this._c[k];
        this._c.show_buttons=false;this._c.show_start=false;
      }
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _title() { const c = this._c; return c.name || USP.title(c.model) || this._t(`title_${c.model}`); }
    _name(id) { const s = this._st(id); return (s && s.attributes && s.attributes.friendly_name) || id; }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
    }
    _dur(iso) {
      const m = Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 60000)), f = (v, unit) => new Intl.NumberFormat(window.applianceLocale(this._c, this._hass), { style: 'unit', unit, unitDisplay: 'short' }).format(v);
      return m < 1 ? f(Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 1000)) || 0, 'second') : m < 60 ? f(m, 'minute') : m < 1440 ? f(Math.floor(m / 60), 'hour') : f(Math.floor(m / 1440), 'day');
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="srtitle"></div><div class="badge" id="srbadge"></div></div>
        ${USP.svg(this._title())}<div class="line" id="srline"></div><div class="ctl" id="srctl"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_ring || this._c.entity_volume));
      root.getElementById('srctl').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && this._hass) this._press(b.dataset.a); });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[TILES.find((t) => t[0] === el.dataset.k)[2]])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _press(a) {
      if(this._c.model==='sonoff_6979033600829')return;
      const c = this._c, h = this._hass;
      if (a === 'stop' || a === 'start') {
        const id = c.entity, d = id.split('.')[0], svc = d === 'media_player' ? 'media_stop' : a === 'stop' ? 'turn_off' : 'turn_on';
        const run = () => h.callService(d, svc, { entity_id: id });
        // a siren is loud: starting it is confirmed first, stopping it is not
        if (a === 'start' && c.confirm_actions !== false && window.applianceConfirm) window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run); else run();
        return;
      }
      const id = list(c.buttons)[Number(a)]; if (!id) return;
      const d = id.split('.')[0];
      h.callService(d, d === 'script' ? 'turn_on' : 'press', { entity_id: id });
    }

    _senseGuard() {
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      if(!this._built){
        const holes=[31,35,39,43].map((radius,i)=>Array.from({length:44+i*5},(_,n)=>{
          const a=2*Math.PI*(n+i*.5)/(44+i*5);
          return `<circle cx="${(64+radius*Math.cos(a)).toFixed(2)}" cy="${(64+radius*Math.sin(a)).toFixed(2)}" r="1.12"/>`;
        }).join('')).join('');
        root.innerHTML=`<style>ha-card{display:grid;justify-items:center;text-align:center;padding:12px;box-sizing:border-box;min-width:0;gap:8px;overflow-wrap:anywhere}
          svg{width:min(100%,${c.compact?126:182}px)}output{padding:4px 11px;border-radius:20px;background:var(--secondary-background-color,#eee)}
          output.active{background:#97272e;color:white}
          @media(prefers-reduced-motion:no-preference){output{transition:${c.animations===false?'none':'background .22s,color .22s'}}}</style>
          <ha-card><strong></strong><svg data-view="front" viewBox="0 0 128 128" aria-hidden="true">
          <defs><linearGradient id="rim" x2=".6" y2="1"><stop stop-color="white"/><stop offset=".4" stop-color="#ceced1"/><stop offset=".74" stop-color="#fbfbfc"/><stop offset="1" stop-color="#b5b5ba"/></linearGradient>
          <linearGradient id="red" x2=".85" y2=".6"><stop stop-color="#971d24"/><stop offset=".23" stop-color="#ca4443"/><stop offset=".56" stop-color="#b92830"/><stop offset="1" stop-color="#951c25"/></linearGradient></defs>
          <circle cx="64" cy="64" r="61" fill="url(#rim)" stroke="#ccc"/>
          <circle cx="64" cy="64" r="56" fill="url(#red)" stroke="#fff"/>
          <circle cx="64" cy="64" r="46" fill="#f5f5f5" stroke="#ddd"/><g fill="#656365">${holes}</g>
          <circle cx="64" cy="64" r="25" fill="url(#red)"/>
          <text x="64" y="67" text-anchor="middle" font-size="9" font-weight="bold" fill="white">Sonoff</text>
          </svg><output></output></ha-card>`;
        this._built=true;
      }
      const id=c.entity, sensor=typeof id==='string'&&/^sensor\.[a-z0-9_]+$/.test(id)&&(!this._dvIn||this._dvIn.entity===id)&&this._st(id);
      const raw=sensor?.state;
      const state=!sensor||raw==='unavailable'?'unavailable':!sensor.attributes?.assumed_state&&['none','manual','scene'].includes(raw)?raw:'unknown';
      root.querySelector('strong').textContent=c.name||'SONOFF SNZB-09P';
      const out=root.querySelector('output');out.dataset.state=state;
      out.classList.toggle('active',state==='manual'||state==='scene');
      out.textContent=['unknown','unavailable'].includes(state)?this._t(state):this._hass.formatEntityState?.(sensor)||state;
    }

    _render() {
      if(this._c.model==='sonoff_6979033600829')return this._senseGuard();
      if (!this._built) this._build();
      const c = this._c, r = this._root, s = this._st(c.entity), buttons = list(c.buttons);
      const now = USP.draw(this, [[c.entity, 'siren'], [c.entity_ring, 'ring'], ...buttons.map((id) => [id, 'tone']), [c.entity_volume, 'vol'], [c.entity_battery, 'battery'], ...list(c.indicators).map((id) => [id])]);
      const vals = Object.values(now), vol = this._st(c.entity_volume), v = parseFloat(vol && vol.state);
      const main = now.siren !== undefined ? now.siren : now.ring !== undefined && !['none', 'on'].includes(now.ring) && /^(unavailable|unknown)$/.test(now.ring) ? now.ring : '';
      const st = now.siren === 'on' ? 'sounding' : /^(unavailable|unknown)$/.test(main) && !(main === 'unknown' && now.siren === undefined) ? main : now.ring === 'on' ? 'ringing' : now.tone === 'on' || now.buzz === 'on' ? 'playing'
        : !vals.length && vol && vol.state === 'unavailable' ? 'unavailable' : v === 0 && !c.entity ? 'muted' : 'quiet';
      this._card.className = `usp-on ${st}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('srtitle').textContent = this._title();
      const badge = r.getElementById('srbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('srline').hidden = !c.entity;
      r.getElementById('srline').textContent = st === 'sounding' ? this._t('sounding_for').replace('{t}', this._dur(s.last_changed)) : '';

      const can = c.show_buttons !== false && s && /^(siren|switch|input_boolean|light|media_player)$/.test(c.entity.split('.')[0]), B = [];
      if (can && st === 'sounding') B.push(['stop', 'mdi:volume-off', this._l('stop'), 'red']);
      else if (can && c.show_start === true && !c.entity.startsWith('media_player.')) B.push(['start', 'mdi:alarm-light', this._l('start'), '', st === 'unavailable']);
      if (c.show_buttons !== false) buttons.forEach((id, i) => { const b = this._st(id); B.push([i, (b && b.attributes && b.attributes.icon) || 'mdi:music-note', this._name(id), '', !b || b.state === 'unavailable']); });
      const ctl = r.getElementById('srctl'), key = JSON.stringify(B);
      ctl.classList.toggle('keep', !!can); // room for the stop button, which only shows while it sounds
      if (this._ctl !== key || !ctl.firstChild) {
        this._ctl = key;
        ctl.replaceChildren(...B.map(([a, icon, text, cls, off]) => { const b = document.createElement('button'), i = document.createElement('ha-icon'), t = document.createElement('span'); b.type = 'button'; b.dataset.a = a; b.className = cls || ''; b.disabled = !!off; i.setAttribute('icon', icon); t.textContent = text; b.append(i, t); return b; }));
      }

      const bs = this._st(c.entity_battery), bat = parseFloat(bs && bs.state), rs = this._st(c.entity_ring), ev = rs && /^(sensor|event|input_datetime)\./.test(c.entity_ring) ? rs.state : rs && rs.last_changed;
      const V = {
        last_ring: [c.entity_ring, rs ? this._time(ev) : '--', ''], volume: [c.entity_volume, isNaN(v) ? '--' : String(Math.round(v)), isNaN(v) ? '' : '%'],
        battery: [c.entity_battery, isNaN(bat) ? '--' : String(Math.round(bat)), isNaN(bat) ? '' : '%', bat < Number(c.battery_low)], changed: [c.entity, s ? this._time(s.last_changed) : '--', ''],
      };
      r.querySelectorAll('.tile[data-k]').forEach((el) => {
        const k = el.dataset.k; if (!V[k]) return;
        const [show, val, unit, warn] = V[k];
        el.classList.toggle('hide', !show || c[`show_${k}`] === false); el.classList.toggle('warn', !!warn);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(val, small);
      });
    }
  }
  customElements.define(TAG, ApplianceSirenCard);

  /* ---- visual editor ---- */
  class ApplianceSirenCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const changed=this._c.model!==e.detail.value.model;
          this._c = e.detail.value;
          if(changed)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      const ent = (name, domain, multiple) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple: true } : {}) } } });
      const bool = (name, def = true) => ({ name, default: def, selector: { boolean: {} } });
      this._form.hass = this._hass;
      this._form.data = { ...this._c, ...(this._c.buttons != null ? { buttons: list(this._c.buttons) } : {}) };
      this._form.computeHelper = s => s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined;
      this._form.schema = [
        ...(window.applianceDeviceWrap ? [{ name: 'device', selector: { device: { multiple: true } } }] : []),
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'model', default: 'siren', selector: { select: { mode: 'dropdown', options: [{ value: 'siren', label: tr.model_siren }, { value: 'chime', label: tr.model_chime }, ...USP.options('unifi_siren', 'unifi_chime'),{value:'sonoff_6979033600829',label:'SONOFF SNZB-09P'}] } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []),
        ent('entity', ['siren', 'switch', 'input_boolean', 'binary_sensor', 'media_player']),
        ent('entity_ring', ['sensor', 'event', 'binary_sensor', 'input_datetime']),
        { name: 'ring_seconds', default: 10, selector: { number: { min: 1, max: 600, step: 1, mode: 'box', unit_of_measurement: 's' } } },
        ent('buttons', ['button', 'input_button', 'script'], true),
        ent('entity_volume', ['number', 'input_number', 'sensor']),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('indicators', null, true),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_last_ring'), bool('show_volume'), bool('show_battery'), bool('show_changed'), bool('show_buttons'), bool('show_start', false), bool('animations')] },
      ];
      if(this._c.model==='sonoff_6979033600829'){
        this._form.schema=[...this._form.schema.filter(x=>['model','name'].includes(x.name)),ent('entity','sensor'),bool('compact',false),bool('animations')];
      }
      this._form.computeLabel = (s) => tr[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceSirenCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Animated siren and door chime: sounding, ringing, sounds played, volume, battery.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/siren.md',
  });
})();
