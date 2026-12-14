/* Carte « Brosse à dents électrique » — custom:appliance-toothbrush-card
 * Brosse posée sur son socle de charge : photo (Oral-B iO) ou dessin. L'écran de la brosse montre la batterie (au repos, en charge)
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
  const IMG = 'data:image/webp;base64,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';

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--tb-ok:var(--appliance-ok-color,#43d17a);--tb-charge:var(--appliance-cold-color,#4aa8ff);
  --tb-warn:var(--appliance-warn-color,#ffb02e);--tb-err:var(--appliance-error-color,#ff4d3f)}
.head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px}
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
/* dessin */
.d-ch{fill:url(#tbch);stroke:#9aa1ad;stroke-width:2}.d-ch2{fill:#f4f5f8;stroke:#b5bbc6;stroke-width:2}
.d-h{fill:url(#tbh);stroke:#a3a9b4;stroke-width:2}.d-chr{fill:url(#tbchr)}
.d-hd{fill:#fbfbfd;stroke:#a3a9b4;stroke-width:2}.d-br{fill:#7fc8ea}.d-br2{fill:#e9f6fc}.d-br3{fill:#2d9bd2}
@keyframes tbblink{50%{opacity:.35}}
@keyframes tbglow{to{opacity:.55}}
@keyframes tbwave{0%{opacity:.9;transform:scale(.85)}100%{opacity:0;transform:scale(1.25)}}
`;

  // dessin de la brosse et du socle (même géométrie que la photo, viewBox 230 × 1054)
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
  const SVG = (label, drawing, n) => `<svg class="tb" viewBox="0 0 230 1054" role="img" aria-label="${window.applianceEsc(label)}"><defs>
    <radialGradient id="tbglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4aa8ff" stop-opacity=".95"/><stop offset=".55" stop-color="#2f7dff" stop-opacity=".45"/><stop offset="1" stop-color="#2f7dff" stop-opacity="0"/></radialGradient>
    <linearGradient id="tbh" x1="0" x2="1"><stop offset="0" stop-color="#dfe2e8"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#c8ccd4"/></linearGradient>
    <linearGradient id="tbch" x1="0" x2="1"><stop offset="0" stop-color="#d7dbe2"/><stop offset=".4" stop-color="#fafbfc"/><stop offset="1" stop-color="#c3c8d0"/></linearGradient>
    <linearGradient id="tbchr" x1="0" x2="1"><stop offset="0" stop-color="#8b9099"/><stop offset=".4" stop-color="#f2f3f5"/><stop offset="1" stop-color="#7d838d"/></linearGradient></defs>
    <ellipse class="glow" cx="115" cy="1026" rx="140" ry="48"/>
    <g class="brush">${drawing ? DRAW : `<image href="${IMG}" x="0" y="0" width="230" height="1054"/><rect class="scr" x="84" y="401" width="65" height="211" rx="28"/>`}</g>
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
      this._c = { style: 'photo', target_seconds: 120, show_status: true, ...Object.fromEntries(TILES.map(([k, , , o]) => [o, k !== 'signal'])), ...c };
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
        <div class="body">${SVG(c.name || this._t('name'), c.style === 'drawing', this._n0)}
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
      const l = window.applianceLang(T, this._c, this._hass), tr = (k) => T[l]?.[k] ?? T.en[k] ?? k;
      const ent = (name, domain) => ({ name, selector: { entity: { domain } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'style', default: 'photo', selector: { select: { mode: 'dropdown', options: ['photo', 'drawing'].map((value) => ({ value, label: tr(`style_${value}`) })) } } },
        { name: 'device', selector: { device: { filter: [{ integration: PLATFORM }] } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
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
    description: 'Brosse à dents électrique (Oral-B) : batterie, charge, temps de brossage, secteurs, mode et pression ; photo ou dessin.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/toothbrush.md',
  });
})();
