/* Carte « Thermomètre barbecue / sonde de cuisson » — custom:appliance-bbq-thermometer-card
 * Sondes de température filaires (type Weber iGrill, Inkbird, MEATER…) : un boîtier avec une ou plusieurs sondes, une LED d'état par sonde
 * qui change de couleur selon la température (bleu = cuisson, orange = presque, vert = prêt, rouge = trop cuit),
 * température actuelle et cible par sonde, température ambiante du gril, temps restant, batterie et signal Bluetooth,
 * historique de la première sonde (option show_graph).
 */
(() => {
  const TAG = 'appliance-bbq-thermometer-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n bbq_thermometer*/{};

  // états d'une sonde, du moins au plus urgent ; couleur de la LED
  const ORDER = ['off', 'measure', 'cooking', 'almost', 'ready', 'over'];
  const LED = { off: '#5b6068', measure: '#4aa8ff', cooking: '#4aa8ff', almost: '#ffb300', ready: '#3ddc5a', over: '#ff4d3d' };
  const MAXP = 4;

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--bq-ok:var(--appliance-ok-color,#43a047);--bq-warn:var(--appliance-warn-color,#ffa000);--bq-alert:var(--appliance-alert-color,#db4437);--bq-cold:var(--appliance-cold-color,#2b9af9)}
.head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.title{font-size:14px;font-weight:500;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.measure .badge,.cooking .badge{background:color-mix(in srgb,var(--bq-cold) 22%,transparent);color:var(--bq-cold)}
.almost .badge{background:color-mix(in srgb,var(--bq-warn) 24%,transparent);color:var(--bq-warn)}
.ready .badge{background:color-mix(in srgb,var(--bq-ok) 22%,transparent);color:var(--bq-ok)}
.over .badge{background:color-mix(in srgb,var(--bq-alert) 22%,transparent);color:var(--bq-alert)}
.body{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
svg.dev{display:block;flex:0 1 calc(210px * var(--illus-scale,1));width:calc(210px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer;overflow:visible}
.tiles{flex:1 1 130px;display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;min-width:0}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile .s{font-size:10px;line-height:13px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.hide{display:none}.tile.cooking .l ha-icon{color:var(--bq-cold)}.tile.almost .l ha-icon{color:var(--bq-warn)}.tile.ready .l ha-icon{color:var(--bq-ok)}.tile.over .l ha-icon{color:var(--bq-alert)}.tile.warn .v{color:var(--bq-warn)}
.graph{display:none;width:100%;height:46px;margin-top:6px}.graph.on{display:block}
.graph .a{fill:none;stroke:var(--bq-cold);stroke-width:1.6;stroke-linejoin:round}.graph .t{stroke:var(--bq-ok);stroke-width:1;stroke-dasharray:3 3;opacity:.8}
/* ---- compact ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-wrap:nowrap;gap:6px;margin-top:3px;align-items:stretch}
.compact svg.dev{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .tiles{flex:0 0 46%;grid-template-columns:1fr;gap:3px;align-content:center}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}.compact .tile .s{display:none}
.compact .graph{display:none}
/* ---- illustration : LED d'état par sonde ---- */
.led{fill:var(--c,#5b6068);transition:fill .5s}.ledg{fill:var(--c,#5b6068);opacity:0;filter:blur(5px);transition:fill .5s}
.st-measure .led,.st-cooking .led{animation:bqpulse 2.6s ease-in-out infinite}.st-cooking .ledg,.st-measure .ledg{opacity:.45}
.st-almost .led{animation:bqblink 1s steps(2,jump-none) infinite}.st-almost .ledg{opacity:.7;animation:bqblink 1s steps(2,jump-none) infinite}
.st-ready .led{animation:none}.st-ready .ledg{opacity:.8}
.st-over .led{animation:bqblink .45s steps(2,jump-none) infinite}.st-over .ledg{opacity:.85;animation:bqblink .45s steps(2,jump-none) infinite}
.steam{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;opacity:0}
.ready .steam,.over .steam{animation:bqsteam 3s ease-out infinite}.steam.s2{animation-delay:-1s!important}.steam.s3{animation-delay:-2s!important}
.unavailable svg.dev{filter:grayscale(.85) opacity(.65)}
.noanim *{animation:none!important}
@keyframes bqpulse{50%{opacity:.45}}
@keyframes bqblink{50%{opacity:.15}}
@keyframes bqsteam{0%{opacity:0;transform:translateY(0)}25%{opacity:.55}100%{opacity:0;transform:translateY(-24px)}}
`;

  const TILE_OPTS = [['ambient', 'mdi:fire', 'show_ambient'], ['time', 'mdi:timer-sand', 'show_time'], ['battery', 'mdi:battery', 'show_battery'], ['signal', 'mdi:bluetooth-connect', 'show_signal']];
  const ENT = { ambient: 'entity_ambient', time: 'entity_time', battery: 'entity_battery', signal: 'entity_signal' };

  // boîtier à une sonde : galet avec LED, câble, sonde piquée dans la viande
  const MINI = () => `<svg class="dev" viewBox="0 0 220 190" role="img"><defs>
      <linearGradient id="bqhub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4f57"/><stop offset="1" stop-color="#17191d"/></linearGradient>
      <linearGradient id="bqsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d949c"/><stop offset=".45" stop-color="#eef1f4"/><stop offset="1" stop-color="#7c838b"/></linearGradient></defs>
      <ellipse cx="110" cy="176" rx="92" ry="8" fill="#000" opacity=".25"/>
      <g id="bqmeat"><path d="M112 118c-6-22 20-40 52-38 34 2 48 24 38 46-10 20-40 34-66 28-18-4-20-18-24-36z" style="fill:var(--bq-meat,#c9534a)"/>
        <path d="M128 98c14-6 30-4 40 4M122 120c18 6 36 4 52-6" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <g><path class="steam" d="M140 78c-6-8 6-14 0-22"/><path class="steam s2" d="M158 74c-6-8 6-14 0-22"/><path class="steam s3" d="M176 78c-6-8 6-14 0-22"/></g>
      <path d="M62 114C70 160 118 162 126 132" stroke="#2a2d32" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="118" y="116" width="16" height="22" rx="4" transform="rotate(-20 126 127)" fill="#2e3238"/>
      <path d="M126 128L150 100" stroke="url(#bqsteel)" stroke-width="4" stroke-linecap="round"/>
      <rect x="16" y="36" width="92" height="82" rx="30" fill="url(#bqhub)"/><rect x="16" y="36" width="92" height="82" rx="30" fill="none" stroke="#fff" stroke-opacity=".12"/>
      <g class="p st-off" data-p="0"><circle class="ledg" cx="62" cy="76" r="22"/><circle class="led" cx="62" cy="76" r="13"/><circle cx="58" cy="71" r="4" fill="#fff" opacity=".35"/></g></svg>`;

  // boîtier multi-sondes (2 à 4) : barre avec une LED par sonde et des câbles qui pendent
  const MULTI = (n) => {
    const w = 188, x0 = 16, gap = w / n;
    const items = Array.from({ length: n }, (_, i) => {
      const cx = x0 + gap * (i + 0.5);
      return `<g class="p st-off" data-p="${i}"><circle class="ledg" cx="${cx.toFixed(1)}" cy="46" r="17"/><circle class="led" cx="${cx.toFixed(1)}" cy="46" r="9.5"/><circle cx="${(cx - 3).toFixed(1)}" cy="42.5" r="2.8" fill="#fff" opacity=".35"/>
        <text x="${cx.toFixed(1)}" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#cfd4da" font-family="system-ui,sans-serif">${i + 1}</text></g>
        <path d="M${cx.toFixed(1)} 94C${(cx + 8).toFixed(1)} 130 ${(cx - 8).toFixed(1)} 140 ${cx.toFixed(1)} 168" stroke="#2a2d32" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M${cx.toFixed(1)} 160V182" stroke="url(#bqsteel)" stroke-width="3.6" stroke-linecap="round"/>`;
    }).join('');
    return `<svg class="dev" viewBox="0 0 220 190" role="img"><defs>
      <linearGradient id="bqhub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4f57"/><stop offset="1" stop-color="#17191d"/></linearGradient>
      <linearGradient id="bqsteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d949c"/><stop offset=".45" stop-color="#eef1f4"/><stop offset="1" stop-color="#7c838b"/></linearGradient></defs>
      <ellipse cx="110" cy="186" rx="92" ry="4" fill="#000" opacity=".2"/>
      <rect x="10" y="14" width="200" height="86" rx="22" fill="url(#bqhub)"/><rect x="10" y="14" width="200" height="86" rx="22" fill="none" stroke="#fff" stroke-opacity=".12"/>
      <g><path class="steam" d="M60 12c-6-8 6-14 0-22"/><path class="steam s2" d="M110 12c-6-8 6-14 0-22"/><path class="steam s3" d="M160 12c-6-8 6-14 0-22"/></g>
      ${items}</svg>`;
  };

  class ApplianceBbqThermometerCard extends HTMLElement {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => /^sensor\./.test(i) && /(probe|grill|igrill|bbq|meat|meater|inkbird|barbecue|sonde)/i.test(i) && !/(battery|batterie|signal|rssi|ambient)/i.test(i)) || '', target: 70 };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { almost_margin: 10, over_margin: 8, battery_low: 20, graph_hours: 2, ...Object.fromEntries(TILE_OPTS.map(([, , o]) => [o, true])), ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    disconnectedCallback() { clearInterval(this._timer); }
    connectedCallback() { this._timer = setInterval(() => this._render(), 30000); } // temps restant

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _toC(v, unit) { return /f/i.test(unit) ? (v - 32) / 1.8 : v; }

    // sondes : liste probes [{ entity, name, target }] (1 à 4), sinon entity + target
    _probes() {
      const c = this._c, raw = Array.isArray(c.probes) && c.probes.length ? c.probes : [{ entity: c.entity, target: c.target, name: c.probe_name }];
      return raw.slice(0, MAXP).map((p) => (typeof p === 'string' ? { entity: p } : p || {}));
    }
    // consigne : un nombre, un nombre en texte, ou une entité (number, input_number, sensor)
    _target(p, unit) {
      const v = p.target;
      if (v == null || v === '') return NaN;
      if (typeof v === 'number') return v;
      const s = String(v).trim();
      if (/^[a-z_]+\.[a-z0-9_]+$/i.test(s)) { const n = this._num(s); return isNaN(n) ? NaN : n; }
      const n = parseFloat(s.replace(',', '.')); return isFinite(n) ? n : NaN;
    }
    _probeState(t, T, unit) {
      const tC = this._toC(t, unit), TC = this._toC(T, unit), almost = Number(this._c.almost_margin) || 10, over = Number(this._c.over_margin) || 8;
      if (isNaN(tC)) return 'off';
      if (isNaN(TC)) return 'measure';
      return tC >= TC + over ? 'over' : tC >= TC ? 'ready' : tC >= TC - almost ? 'almost' : 'cooking';
    }
    // temps restant : minutes / secondes / heures, durée « h:mm:ss » ou horodatage de fin
    _remaining(id) {
      const s = this._st(id); if (!this._ok(s)) return NaN;
      const raw = String(s.state).trim(), u = this._unit(id, '');
      if (/^\d+:\d{1,2}(:\d{1,2})?$/.test(raw)) { const [a, b, d = 0] = raw.split(':').map(Number); return a * 60 + b + d / 60; }
      if (/\d{4}-\d{2}-\d{2}T/.test(raw)) { const t = Date.parse(raw); return isFinite(t) ? Math.max(0, (t - Date.now()) / 60000) : NaN; }
      const n = parseFloat(raw.replace(',', '.')); if (!isFinite(n)) return NaN;
      return /^h/i.test(u) ? n * 60 : /^s/i.test(u) ? n / 60 : n;
    }
    _dur(m) { if (isNaN(m)) return '--'; const r = Math.round(m); return r < 60 ? `${r} min` : `${Math.floor(r / 60)} h ${String(r % 60).padStart(2, '0')}`; }

    _compute() {
      const probes = this._probes().map((p, i) => {
        const unit = this._unit(p.entity, '°C'), t = this._num(p.entity), tg = this._target(p, unit);
        const st = this._probeState(t, tg, unit);
        return { ...p, i, unit, t, tg, st, name: p.name || (this._probes().length > 1 ? `${this._t('probe')} ${i + 1}` : this._t('probe')) };
      });
      const worst = probes.reduce((a, p) => (ORDER.indexOf(p.st) > ORDER.indexOf(a) ? p.st : a), 'off');
      const known = probes.some((p) => !isNaN(p.t)) || ['entity_ambient', 'entity_time'].some((k) => this._ok(this._st(this._c[k])));
      return { probes, st: known ? worst : 'unavailable' };
    }

    _build(n) {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const multi = n > 1 || this._c.device === 'multi';
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="bqtitle"></div><div class="badge" id="bqbadge"></div></div>
        <div class="body">${multi ? MULTI(Math.max(2, n)) : MINI()}
          <div class="tiles">${Array.from({ length: n }, (_, i) => `<div class="tile hide" data-k="probe${i + 1}"><div class="l"><ha-icon icon="mdi:thermometer-probe"></ha-icon><span class="lbl"></span></div><div class="v"></div><div class="s"></div></div>`).join('')}
          ${TILE_OPTS.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        </div><svg class="graph" id="bqgraph" viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true"><line class="t" id="bqgt" x1="0" x2="300" y1="0" y2="0"/><polyline class="a" id="bqga" points=""/></svg></ha-card>`;
      const first = this._probes()[0];
      window.applianceBindIllus(this, root.querySelector('svg.dev'), () => this._more(first && first.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k, m = /^probe(\d)$/.exec(k);
        this._more(m ? (this._probes()[Number(m[1]) - 1] || {}).entity : this._c[ENT[k]]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._n = n; this._built = true;
    }

    _render() {
      const c = this._c, { probes, st } = this._compute();
      if (!this._built || this._n !== probes.length) this._build(probes.length);
      const r = this._root, card = this._card;
      card.className = `${st}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      r.getElementById('bqtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('bqbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      // LED de chaque sonde ; viande (boîtier à une sonde) de plus en plus cuite
      const svg = r.querySelector('svg.dev');
      probes.forEach((p, i) => {
        const g = svg.querySelector(`.p[data-p="${i}"]`); if (!g) return;
        g.setAttribute('class', `p st-${p.st}`); g.style.setProperty('--c', LED[p.st]);
      });
      const p0 = probes[0], frac = p0 && !isNaN(p0.t) && !isNaN(p0.tg) ? Math.max(0, Math.min(1, (p0.t - 20) / Math.max(1, p0.tg - 20))) : 0;
      const mix = (a, b, k) => Math.round(a + (b - a) * k);
      const meat = svg.querySelector('#bqmeat'); if (meat) meat.style.setProperty('--bq-meat', `rgb(${mix(201, 122, frac)},${mix(83, 78, frac)},${mix(74, 54, frac)})`);
      // vapeur : sur le boîtier multi-sondes, elle suit la sonde la plus avancée (classe de la carte)

      // tuiles : une par sonde (température et consigne), puis ambiante, temps restant, batterie, signal
      probes.forEach((p, i) => {
        const el = r.querySelector(`.tile[data-k="probe${i + 1}"]`); if (!el) return;
        el.className = `tile ${p.st}`;
        el.querySelector('.lbl').textContent = p.name;
        const small = document.createElement('small'); small.textContent = isNaN(p.t) ? '' : p.unit;
        el.querySelector('.v').replaceChildren(this._fmt(p.t, 1), small);
        el.querySelector('.s').textContent = isNaN(p.tg) ? '' : `${this._t('target')} ${this._fmt(p.tg, 0)} ${p.unit}`;
        el.classList.toggle('hide', !p.entity);
      });
      const bat = this._num(c.entity_battery), sg = this._st(c.entity_signal), rem = this._remaining(c.entity_time);
      const V = {
        ambient: [c.entity_ambient, this._fmt(this._num(c.entity_ambient), 0), this._unit(c.entity_ambient, '°C')],
        time: [c.entity_time, this._dur(rem), ''],
        battery: [c.entity_battery, this._fmt(bat, 0), this._unit(c.entity_battery, '%')],
        signal: [c.entity_signal, this._ok(sg) && isNaN(this._num(c.entity_signal)) ? String(sg.state) : this._fmt(this._num(c.entity_signal), 0), isNaN(this._num(c.entity_signal)) ? '' : this._unit(c.entity_signal, '%')],
      };
      TILE_OPTS.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', k === 'battery' && !isNaN(bat) && bat < Number(c.battery_low));
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
      this._graph(p0);
    }

    // historique de la première sonde (option show_graph) : relu au plus toutes les 60 s
    _graph(p) {
      const g = this._root.getElementById('bqgraph'), c = this._c, on = c.show_graph === true && c.compact !== true && p && p.entity;
      g.classList.toggle('on', !!on);
      if (!on || !this._hass || typeof this._hass.callWS !== 'function') return;
      const now = Date.now(); if (this._gAt && now - this._gAt < 60000) return;
      this._gAt = now;
      const hrs = Math.max(0.25, Number(c.graph_hours) || 2);
      this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(now - hrs * 3600e3).toISOString(), end_time: new Date(now).toISOString(), entity_ids: [p.entity], minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((res) => {
          const pts = ((res && res[p.entity]) || []).map((x) => ({ t: (x.lu ?? x.lc) * 1000, v: parseFloat(String(x.s).replace(',', '.')) })).filter((x) => isFinite(x.t) && isFinite(x.v));
          if (pts.length < 2 || !this._root) return;
          const vs = pts.map((x) => x.v).concat(isNaN(p.tg) ? [] : [p.tg]), lo = Math.min(...vs), hi = Math.max(...vs), sp = Math.max(1, hi - lo), t0 = now - hrs * 3600e3;
          const X = (t) => Math.max(0, Math.min(300, ((t - t0) / (now - t0)) * 300)), Y = (v) => 42 - ((v - lo) / sp) * 38;
          this._root.getElementById('bqga').setAttribute('points', pts.map((x) => `${X(x.t).toFixed(1)},${Y(x.v).toFixed(1)}`).join(' '));
          const gt = this._root.getElementById('bqgt'); gt.style.display = isNaN(p.tg) ? 'none' : ''; gt.setAttribute('y1', Y(p.tg).toFixed(1)); gt.setAttribute('y2', Y(p.tg).toFixed(1));
        }).catch(() => {});
    }
  }
  customElements.define(TAG, ApplianceBbqThermometerCard);

  /* ---- éditeur visuel ---- */
  class ApplianceBbqThermometerCardEditor extends HTMLElement {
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
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const num = (name, def, min, max, step, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', unit_of_measurement: unit } } });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ent('entity', 'sensor'), { name: 'target', selector: { text: {} } }, { name: 'probes', selector: { object: {} } },
        ent('entity_ambient', 'sensor'), ent('entity_time', ['sensor', 'input_number']), ent('entity_battery', 'sensor'), ent('entity_signal', 'sensor'),
        { name: 'device', default: 'mini', selector: { select: { mode: 'dropdown', options: [{ value: 'mini', label: tr.device_mini }, { value: 'multi', label: tr.device_multi }] } } },
        { type: 'grid', name: '', schema: [num('almost_margin', 10, 1, 50, 1, '°C'), num('over_margin', 8, 1, 50, 1, '°C'), num('battery_low', 20, 1, 100, 1, '%')] },
        { type: 'grid', name: '', schema: [bool('show_graph', false), num('graph_hours', 2, 0.25, 24, 0.25, 'h')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), ...TILE_OPTS.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeLabel = (s) => tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceBbqThermometerCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Thermomètre de barbecue / sonde de cuisson animé : une ou plusieurs sondes, LED d\'état (bleu, orange, vert, rouge), température et consigne par sonde, température du gril, temps restant, batterie, signal, historique.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/bbq-thermometer.md',
  });
})();
