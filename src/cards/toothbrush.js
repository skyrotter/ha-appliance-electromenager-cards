/* Carte « Brosse à dents électrique » — custom:appliance-toothbrush-card
 * Brosse dessinée (SVG) posée sur son socle de charge. L'écran de la brosse montre la batterie (au repos, en charge)
 * ou les secteurs de la bouche (pendant le brossage) ; la bague lumineuse prend la couleur de la pression (vert : bonne, rouge : trop
 * forte, blanc : trop faible) ; le socle s'éclaire en charge.
 * Intégration Oral-B de Home Assistant : il suffit de choisir l'appareil (ou l'entité d'état), les autres entités du même appareil
 * sont trouvées par leur translation_key (batterie et signal par leur device_class). Chaque entité reste réglable à la main.
 */
(() => {
  const TAG = 'appliance-toothbrush-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n toothbrush*/{};
  const PLATFORM = 'oralb';
  // option de la carte → translation_key de l'intégration Oral-B (batterie et signal : device_class)
  const KEYS = { entity_state: 'toothbrush_state', entity_time: 'time', entity_sector: 'sector', entity_sectors: 'number_of_sectors', entity_mode: 'mode', entity_pressure: 'pressure' };
  const CLASSES = { entity_battery: 'battery', entity_signal: 'signal_strength' };
  // sans registre d'entités : suffixes des entity_id anglais (sensor.<brosse>_time…)
  const SUFFIX = { entity_time: 'time', entity_sector: 'sector', entity_sectors: 'number_of_sectors', entity_mode: 'mode', entity_pressure: 'pressure', entity_battery: 'battery', entity_signal: 'signal_strength' };
  const ENT = ['entity_state', 'entity_battery', 'entity_time', 'entity_sector', 'entity_sectors', 'entity_mode', 'entity_pressure', 'entity_signal'];
  const TILES = [['battery', 'mdi:battery', 'entity_battery', 'show_battery'], ['time', 'mdi:timer-outline', 'entity_time', 'show_time'], ['mode', 'mdi:tooth-outline', 'entity_mode', 'show_mode'],
    ['pressure', 'mdi:gauge', 'entity_pressure', 'show_pressure'], ['sector', 'mdi:chart-pie', 'entity_sector', 'show_sector'], ['signal', 'mdi:bluetooth', 'entity_signal', 'show_signal']];

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--tb-ok:var(--appliance-ok-color,#43d17a);--tb-charge:var(--appliance-cold-color,#4aa8ff);
  --tb-warn:var(--appliance-warn-color,#ffb02e);--tb-err:var(--appliance-error-color,#ff4d3f)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.brushing .badge{background:color-mix(in srgb,var(--tb-ok) 22%,transparent);color:var(--tb-ok)}
.charging .badge{background:color-mix(in srgb,var(--tb-charge) 22%,transparent);color:var(--tb-charge)}
.body{display:flex;align-items:center;gap:8px 16px;margin-top:4px}
svg.tb{display:block;flex:none;height:calc(210px * var(--illus-scale,1));width:auto;max-width:40%;cursor:pointer;overflow:visible}
.side{flex:1 1 0;min-width:0}
.big{font-size:30px;line-height:34px;font-weight:700;color:var(--primary-text-color);font-variant-numeric:tabular-nums}
.big small{font-size:15px;font-weight:500;margin-left:2px;color:var(--secondary-text-color)}
.brushing .big{color:var(--tb-ok)}.charging .big{color:var(--tb-charge)}
.lbl0{font-size:11px;color:var(--secondary-text-color)}
.bar{position:relative;height:6px;margin:6px 0 4px;border-radius:3px;background:var(--secondary-background-color,rgba(127,127,127,.2));overflow:hidden}
.bar i{display:block;height:100%;width:0;border-radius:3px;background:var(--tb-ok);transition:width .9s linear}
.bar.low i{background:var(--tb-warn)}.bar.crit i{background:var(--tb-err)}.charging .bar i{background:var(--tb-charge)}
.bar b{position:absolute;top:0;bottom:0;width:2px;background:var(--card-background-color,var(--ha-card-background,#1c1c1e))}
.sub{font-size:12px;line-height:16px;color:var(--secondary-text-color);min-height:16px;margin-bottom:8px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.alert .v{color:var(--tb-err)}
/* ---- illustration ---- */
.scr{fill:#07080a}.scr-c{opacity:0;transition:opacity .3s}
.st-idle .scr-bat,.charging .scr-bat,.brushing .scr-sec{opacity:1}
.bt-o{fill:none;stroke:#c9ced6;stroke-width:3}.bt-f{fill:var(--tb-ok);transition:height .6s,y .6s}
.bt-f.low{fill:var(--tb-warn)}.bt-f.crit{fill:var(--tb-err)}.charging .bt-f{fill:var(--tb-charge)}
.bolt{fill:#fff;opacity:0}.charging .bolt{opacity:1;animation:tbblink 1.8s ease-in-out infinite}
.sec{fill:none;stroke:#30343c;stroke-width:9}.sec.done{stroke:var(--tb-ok)}.sec.cur{stroke:#fff;animation:tbblink 1s ease-in-out infinite}
.prog{fill:#30343c}.prog-f{fill:var(--tb-ok)}
.ring{fill:none;stroke:transparent;stroke-width:7;transition:stroke .3s}
.brushing .ring{stroke:var(--tb-ok);filter:drop-shadow(0 0 5px var(--tb-ok))}
.brushing.p-high .ring{stroke:var(--tb-err);filter:drop-shadow(0 0 6px var(--tb-err))}
.brushing.p-low .ring{stroke:#f4f6ff;filter:drop-shadow(0 0 5px #fff)}
.glow{fill:url(#tbglow);opacity:0;transition:opacity .6s}.charging .glow{opacity:.95;animation:tbglow 2.6s ease-in-out infinite alternate}
.wave{fill:none;stroke:var(--tb-ok);stroke-width:4;stroke-linecap:round;opacity:0}
.brushing .wave{animation:tbwave .5s ease-out infinite}.brushing .wave.w2{animation-delay:-.25s}
.out svg.tb .brush{opacity:.55;filter:grayscale(.6)}
.noanim *{animation:none!important}
.d-ch{fill:url(#tbch);stroke:#9aa1ad;stroke-width:2}.d-ch2{fill:#f4f5f8;stroke:#b5bbc6;stroke-width:2}
.d-h{fill:url(#tbh);stroke:#a3a9b4;stroke-width:2}.d-chr{fill:url(#tbchr)}
.d-hd{fill:#fbfbfd;stroke:#a3a9b4;stroke-width:2}.d-br{fill:#7fc8ea}.d-br2{fill:#e9f6fc}.d-br3{fill:#2d9bd2}
@keyframes tbblink{50%{opacity:.35}}
@keyframes tbglow{to{opacity:.55}}
@keyframes tbwave{0%{opacity:.9;transform:scale(.85)}100%{opacity:0;transform:scale(1.25)}}
`;

  // dessin de la brosse et du socle (viewBox 230 × 1054)
  const DRAW = `<ellipse class="d-ch" cx="115" cy="1018" rx="106" ry="32"/><rect class="d-ch" x="9" y="980" width="212" height="40" stroke="none"/>
    <ellipse class="d-ch2" cx="115" cy="980" rx="106" ry="26"/>
    <path class="d-h" d="M60 925Q60 958 88 958L142 958Q170 958 170 925L170 470Q170 405 152 352L134 120Q133 72 127 62L103 62Q97 72 96 120L78 352Q60 405 60 470Z"/>
    <rect class="d-chr" x="72" y="925" width="86" height="34" rx="14"/><rect class="d-chr" x="78" y="333" width="74" height="16" rx="6"/>
    <ellipse class="d-hd" cx="115" cy="38" rx="28" ry="29"/><circle class="d-br" cx="115" cy="38" r="21"/><circle class="d-br2" cx="115" cy="38" r="13"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<circle class="d-br3" cx="${(115 + 17 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(38 + 17 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.4"/>`).join('')}
    <circle class="d-br3" cx="115" cy="38" r="5"/>
    <rect class="scr" x="84" y="401" width="65" height="211" rx="28"/>`;
  // arc d'un secteur (i sur n) autour du centre de l'écran
  const arc = (i, n, cx = 116.5, cy = 470, r = 22) => {
    const g = n > 1 ? 0.16 : 0, a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + g, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - g;
    const p = (a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    return n <= 1 ? `M${cx} ${cy - r}a${r} ${r} 0 1 1 -0.01 0` : `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`;
  };
  const SVG = (label, n) => `<svg class="tb" viewBox="0 0 230 1054" role="img" aria-label="${window.applianceEsc(label)}"><defs>
    <radialGradient id="tbglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4aa8ff" stop-opacity=".95"/><stop offset=".55" stop-color="#2f7dff" stop-opacity=".45"/><stop offset="1" stop-color="#2f7dff" stop-opacity="0"/></radialGradient>
    <linearGradient id="tbh" x1="0" x2="1"><stop offset="0" stop-color="#dfe2e8"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#c8ccd4"/></linearGradient>
    <linearGradient id="tbch" x1="0" x2="1"><stop offset="0" stop-color="#d7dbe2"/><stop offset=".4" stop-color="#fafbfc"/><stop offset="1" stop-color="#c3c8d0"/></linearGradient>
    <linearGradient id="tbchr" x1="0" x2="1"><stop offset="0" stop-color="#8b9099"/><stop offset=".4" stop-color="#f2f3f5"/><stop offset="1" stop-color="#7d838d"/></linearGradient></defs>
    <ellipse class="glow" cx="115" cy="1026" rx="140" ry="48"/>
    <g class="brush">${DRAW}</g>
    <g class="scr-c scr-bat"><rect class="bt-o" x="102" y="432" width="29" height="138" rx="6"/><rect class="bt-o" x="110" y="424" width="13" height="8" rx="2"/>
      <rect class="bt-f" id="tbbf" x="106" y="566" width="21" height="0" rx="3"/><path class="bolt" d="M120 470l-14 33h10l-4 27 15-36h-10z"/></g>
    <g class="scr-c scr-sec">${Array.from({ length: n }, (_, i) => `<path class="sec" data-s="${i + 1}" d="${arc(i, n)}"/>`).join('')}
      <rect class="prog" x="96" y="530" width="41" height="7" rx="3.5"/><rect class="prog-f" id="tbpf" x="96" y="530" width="0" height="7" rx="3.5"/></g>
    <ellipse class="ring" cx="115" cy="341" rx="38" ry="6"/>
    <path class="wave" d="M78 20q-10 18 0 36" style="transform-origin:86px 38px"/><path class="wave" d="M152 20q10 18 0 36" style="transform-origin:144px 38px"/>
    <path class="wave w2" d="M70 14q-14 24 0 48" style="transform-origin:80px 38px"/><path class="wave w2" d="M160 14q14 24 0 48" style="transform-origin:150px 38px"/></svg>`;

  const Base = window.ApplianceStandaloneBase || HTMLElement;
  class ApplianceToothbrushCard extends Base {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const e = Object.values((hass && hass.entities) || {}).find((x) => x.platform === PLATFORM && x.translation_key === 'toothbrush_state' && x.device_id);
      return e ? { device: e.device_id } : {};
    }
    setConfig(c) {
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (window.applianceSize) window.applianceSize(this, c);
      this._c = { target_seconds: 120, show_status: true, ...Object.fromEntries(TILES.map(([k, , , o]) => [o, k !== 'signal'])), ...c };
      this._built = false; this._reg = null; this._ids = null;
      if (this._hass) this._render();
    }
    set hass(h) {
      this._hass = h; if (!this._c) return;
      this._resolve();
      if (window.applianceChanged(this, h, this._watch)) this._render();
    }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d }); }
    _clock(s) { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

    /* Entités : celles de la config, complétées par celles du même appareil Oral-B */
    _resolve() {
      const h = this._hass, reg = h.entities || {};
      if (this._ids && this._reg === reg) return;
      this._reg = reg;
      const c = this._c, list = Object.values(reg).filter((e) => e.platform === PLATFORM && e.device_id);
      let dev = c.device;
      const manual = ENT.map((k) => c[k]).filter(Boolean);
      if (!dev && manual.length) dev = manual.map((id) => list.find((e) => e.entity_id === id)).find(Boolean)?.device_id;
      if (!dev && !manual.length) dev = list.find((e) => e.translation_key === 'toothbrush_state')?.device_id;
      const mine = dev ? list.filter((e) => e.device_id === dev) : [];
      const ids = {};
      for (const k of ENT) {
        ids[k] = c[k] || (KEYS[k] && mine.find((e) => e.translation_key === KEYS[k] && e.entity_id.startsWith('sensor.'))
          || CLASSES[k] && mine.find((e) => ((h.states[e.entity_id] || {}).attributes || {}).device_class === CLASSES[k]))?.entity_id;
      }
      // sans registre (ou entités hors registre) : voisines de l'entité d'état par leur suffixe
      const base = ids.entity_state && ids.entity_state.startsWith('sensor.') ? ids.entity_state : '';
      if (base) for (const [k, s] of Object.entries(SUFFIX)) if (!ids[k] && h.states[`${base}_${s}`]) ids[k] = `${base}_${s}`;
      this._ids = ids;
      this._watch = { ...ids };
    }
    _s(k) { const id = this._ids[k]; return id ? this._st(id) : undefined; }
    _v(k) { const s = this._s(k); return this._ok(s) ? String(s.state).trim() : ''; }
    _n(k) { const v = parseFloat(this._v(k).replace(',', '.')); return isFinite(v) ? v : NaN; }
    // texte d'une valeur (mode, pression…) : traduction de Home Assistant, sinon la valeur mise en forme
    _txt(k) {
      const s = this._s(k), v = this._v(k); if (!v) return '';
      if (this._hass.formatEntityState) { try { const f = this._hass.formatEntityState(s); if (f && f !== v) return f; } catch (e) { /* ancienne version */ } }
      const p = v.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
      return p.charAt(0).toUpperCase() + p.slice(1);
    }
    _state() {
      const s = this._s('entity_state'), v = this._v('entity_state').toLowerCase().replace(/[_-]+/g, ' ');
      if (!this._ids.entity_state) return isNaN(this._n('entity_battery')) ? 'out' : 'idle';
      if (!s || !v) return 'out';
      if (/^(running|brushing)$/.test(v)) return 'brushing';
      if (v === 'charging') return 'charging';
      if (/^(sleeping|sleep|transport|standby)$/.test(v)) return 'standby';
      if (/^(off|power off)$/.test(v)) return 'off';
      return 'idle';
    }
    _sector() { const m = this._v('entity_sector').match(/(\d+)/); return m ? +m[1] : 0; }
    _sectors() { const n = Math.round(this._n('entity_sectors')); return n >= 1 && n <= 8 ? n : 4; }
    _press() { const v = this._v('entity_pressure').toLowerCase(); return /high|hoch|haut|fort/.test(v) ? 'high' : /low|niedrig|faible|bas/.test(v) ? 'low' : v ? 'normal' : ''; }

    _build() {
      const c = this._c, root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      this._n0 = this._sectors();
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="tbtitle"></div><div class="badge" id="tbbadge"></div></div>
        <div class="body">${SVG(c.name || this._t('name'), this._n0)}
          <div class="side"><div class="big" id="tbbig"></div><div class="lbl0" id="tbbl"></div><div class="bar" id="tbbar"><i id="tbbi"></i></div><div class="sub" id="tbsub"></div>
            <div class="tiles">${TILES.map(([k, ic, e]) => `<div class="tile hide" data-k="${k}" data-e="${e}"><div class="l"><ha-icon icon="${window.applianceIcon(c, k, ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></div>
        </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._ids.entity_state || this._ids.entity_battery));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._ids[el.dataset.e])));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true; this._lng = this._lang(T);
    }

    _render() {
      this._resolve();
      if (!this._built || this._lng !== this._lang(T) || this._n0 !== this._sectors()) this._build();
      const c = this._c, r = this._root, st = this._state(), pr = this._press();
      const bat = this._n('entity_battery'), time = this._n('entity_time'), sec = this._sector(), n = this._n0, goal = Math.max(10, Number(c.target_seconds) || 120);
      const lv = isNaN(bat) ? '' : bat <= 10 ? 'crit' : bat <= 25 ? 'low' : '';
      this._card.className = `${st}${st === 'idle' || st === 'standby' || st === 'off' ? ' st-idle' : ''}${pr ? ` p-${pr}` : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('tbtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('tbbadge'); badge.textContent = this._l(st); badge.style.display = c.show_status === false ? 'none' : '';

      // écran de la brosse : batterie, ou secteurs et progression du brossage
      const bf = r.getElementById('tbbf'), hgt = isNaN(bat) ? 0 : Math.max(0, Math.min(100, bat)) * 1.3;
      bf.setAttribute('height', hgt.toFixed(1)); bf.setAttribute('y', (566 - hgt).toFixed(1)); bf.setAttribute('class', `bt-f ${lv}`);
      r.querySelectorAll('.sec').forEach((p) => { const i = +p.dataset.s; p.setAttribute('class', `sec${sec && i < sec ? ' done' : ''}${i === sec ? ' cur' : ''}`); });
      r.getElementById('tbpf').setAttribute('width', isNaN(time) ? 0 : (41 * Math.min(1, time / goal)).toFixed(1));

      // grande valeur : temps de brossage pendant le brossage, sinon batterie
      const big = r.getElementById('tbbig'), bar = r.getElementById('tbbar'), sub = r.getElementById('tbsub');
      const brushing = st === 'brushing', small = (t) => { const e = document.createElement('small'); e.textContent = t; return e; };
      bar.querySelectorAll('b').forEach((e) => e.remove());
      if (brushing) {
        big.replaceChildren(isNaN(time) ? '--' : this._clock(time), small(`/ ${this._clock(goal)}`));
        r.getElementById('tbbl').textContent = this._l('brushing_time');
        r.getElementById('tbbi').style.width = `${isNaN(time) ? 0 : Math.min(100, (time / goal) * 100).toFixed(1)}%`;
        bar.className = 'bar';
        for (let i = 1; i < n; i++) { const b = document.createElement('b'); b.style.left = `${(i / n) * 100}%`; bar.appendChild(b); }
        sub.textContent = [sec ? `${this._l('sector')} ${sec} / ${n}` : '', pr === 'high' ? this._l('pressure_high') : ''].filter(Boolean).join(' · ');
      } else {
        big.replaceChildren(isNaN(bat) ? '--' : this._fmt(bat), small('%'));
        r.getElementById('tbbl').textContent = this._l('battery');
        r.getElementById('tbbi').style.width = `${isNaN(bat) ? 0 : Math.max(0, Math.min(100, bat))}%`;
        bar.className = `bar ${lv}`;
        sub.textContent = !isNaN(time) && time > 0 ? `${this._l('last')}${/^fr/.test(this._lang(T)) ? ' : ' : ': '}${this._clock(time)}` : '';
      }

      // tuiles
      const VAL = {
        battery: [isNaN(bat) ? '--' : this._fmt(bat), '%'], time: [isNaN(time) ? '--' : this._clock(time), ''],
        mode: [this._txt('entity_mode') || '--', ''], pressure: [this._txt('entity_pressure') || '--', ''],
        sector: [sec ? `${sec} / ${n}` : '--', ''], signal: [this._fmt(this._n('entity_signal')), (this._s('entity_signal')?.attributes || {}).unit_of_measurement || 'dBm'],
      };
      TILES.forEach(([k, , e, opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = VAL[k];
        el.classList.toggle('hide', !this._ids[e] || c[opt] === false);
        el.classList.toggle('alert', k === 'pressure' && pr === 'high' && brushing);
        el.querySelector('.lbl').textContent = this._l(k === 'time' ? (brushing ? 'brushing_time' : 'last') : k);
        el.querySelector('.v').replaceChildren(String(val), small(unit));
      });
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceToothbrushCardEditor extends HTMLElement {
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
      const l = window.applianceLang(T, this._c, this._hass);
      const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { filter: [{ integration: PLATFORM }] } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...ENT.map((k) => ent(k, 'sensor')),
        { name: 'target_seconds', default: 120, selector: { number: { min: 10, max: 600, step: 10, mode: 'box', unit_of_measurement: 's' } } },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...TILES.map(([k, , , o]) => bool(o, k !== 'signal')), bool('animations')] },
      ];
      this._form.computeLabel = (s) => T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', ApplianceToothbrushCardEditor);

  window.applianceDefine(TAG, ApplianceToothbrushCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Brosse à dents électrique (Oral-B) : batterie, charge, temps de brossage, secteurs, mode et pression.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/toothbrush.md',
  });
})();
