/* Carte « Chauffe-eau instantané » — custom:appliance-tankless-water-heater-card
 * Chauffe-eau électrique sans ballon à plusieurs étages (11-27 kW, 1 à 4 chambres de chauffe, une par disjoncteur) :
 * boîtier noir, chambres en cuivre qui rougeoient quand leur étage chauffe, eau froide à droite, eau chaude à gauche,
 * afficheur rouge (température de sortie, sinon puissance) avec pommeau de douche, rangée de disjoncteurs avec voyants.
 * Entités : puissance (et énergie) de chaque étage, par exemple d'un moniteur par circuit (Emporia Vue, Shelly EM…),
 * ou une puissance totale ; températures de sortie / d'entrée et débit facultatifs. Un étage chauffe au-dessus de stage_threshold.
 */
(() => {
  const TAG = 'appliance-tankless-water-heater-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Tankless water heater","heating":"Heating","idle":"Standby","unavailable":"Unavailable","power":"Power","stages":"Stages","energy":"Energy","cost":"Cost","outlet":"Outlet","inlet":"Inlet","flow":"Flow"},"cs":{"name":"Průtokový ohřívač vody","heating":"Ohřívá","idle":"Pohotovost","unavailable":"Nedostupné","power":"Výkon","stages":"Stupně","energy":"Energie","cost":"Cena","outlet":"Výstup","inlet":"Vstup","flow":"Průtok"},"da":{"name":"Gennemstrømningsvandvarmer","heating":"Opvarmer","idle":"Standby","unavailable":"Utilgængelig","power":"Effekt","stages":"Trin","energy":"Energi","cost":"Pris","outlet":"Udløb","inlet":"Indløb","flow":"Flow"},"de":{"name":"Durchlauferhitzer","heating":"Heizt","idle":"Bereit","unavailable":"Nicht verfügbar","power":"Leistung","stages":"Stufen","energy":"Energie","cost":"Kosten","outlet":"Auslauf","inlet":"Zulauf","flow":"Durchfluss"},"es":{"name":"Calentador instantáneo","heating":"Calentando","idle":"En espera","unavailable":"No disponible","power":"Potencia","stages":"Etapas","energy":"Energía","cost":"Coste","outlet":"Salida","inlet":"Entrada","flow":"Caudal"},"fr":{"name":"Chauffe-eau instantané","heating":"Chauffe","idle":"Veille","unavailable":"Indisponible","power":"Puissance","stages":"Étages","energy":"Énergie","cost":"Coût","outlet":"Sortie","inlet":"Entrée","flow":"Débit"},"hu":{"name":"Átfolyós vízmelegítő","heating":"Fűtés","idle":"Készenlét","unavailable":"Nem elérhető","power":"Teljesítmény","stages":"Fokozatok","energy":"Energia","cost":"Költség","outlet":"Kimenet","inlet":"Bemenet","flow":"Átfolyás"},"it":{"name":"Scaldabagno istantaneo","heating":"Riscalda","idle":"In attesa","unavailable":"Non disponibile","power":"Potenza","stages":"Stadi","energy":"Energia","cost":"Costo","outlet":"Uscita","inlet":"Ingresso","flow":"Portata"},"nb":{"name":"Gjennomstrømningsbereder","heating":"Varmer opp","idle":"Hvile","unavailable":"Utilgjengelig","power":"Effekt","stages":"Trinn","energy":"Energi","cost":"Kostnad","outlet":"Utløp","inlet":"Innløp","flow":"Gjennomstrømning"},"nl":{"name":"Doorstromer","heating":"Verwarmt","idle":"Stand-by","unavailable":"Niet beschikbaar","power":"Vermogen","stages":"Trappen","energy":"Energie","cost":"Kosten","outlet":"Uitlaat","inlet":"Inlaat","flow":"Debiet"},"pl":{"name":"Przepływowy podgrzewacz wody","heating":"Grzanie","idle":"Czuwanie","unavailable":"Niedostępny","power":"Moc","stages":"Stopnie","energy":"Energia","cost":"Koszt","outlet":"Wylot","inlet":"Wlot","flow":"Przepływ"},"pt-BR":{"name":"Aquecedor de passagem","heating":"Aquecendo","idle":"Em espera","unavailable":"Indisponível","power":"Potência","stages":"Estágios","energy":"Energia","cost":"Custo","outlet":"Saída","inlet":"Entrada","flow":"Vazão"},"pt-PT":{"name":"Esquentador elétrico instantâneo","heating":"A aquecer","idle":"Em espera","unavailable":"Indisponível","power":"Potência","stages":"Estágios","energy":"Energia","cost":"Custo","outlet":"Saída","inlet":"Entrada","flow":"Caudal"},"ro":{"name":"Încălzitor instant de apă","heating":"Încălzire","idle":"Repaus","unavailable":"Indisponibil","power":"Putere","stages":"Trepte","energy":"Energie","cost":"Cost","outlet":"Ieșire","inlet":"Intrare","flow":"Debit"},"ru":{"name":"Проточный водонагреватель","heating":"Нагрев","idle":"Ожидание","unavailable":"Недоступно","power":"Мощность","stages":"Ступени","energy":"Энергия","cost":"Стоимость","outlet":"Выход","inlet":"Вход","flow":"Расход"},"sr":{"name":"Проточни бојлер","heating":"Грејање","idle":"Приправност","unavailable":"Недоступно","power":"Снага","stages":"Степени","energy":"Енергија","cost":"Трошак","outlet":"Излаз","inlet":"Улаз","flow":"Проток"},"sr-Latn":{"name":"Protočni bojler","heating":"Grejanje","idle":"Pripravnost","unavailable":"Nedostupno","power":"Snaga","stages":"Stepeni","energy":"Energija","cost":"Trošak","outlet":"Izlaz","inlet":"Ulaz","flow":"Protok"},"sv":{"name":"Genomströmningsberedare","heating":"Värmer","idle":"Vänteläge","unavailable":"Ej tillgänglig","power":"Effekt","stages":"Steg","energy":"Energi","cost":"Kostnad","outlet":"Utlopp","inlet":"Inlopp","flow":"Flöde"},"tr":{"name":"Şofben (anlık su ısıtıcı)","heating":"Isıtıyor","idle":"Beklemede","unavailable":"Kullanılamıyor","power":"Güç","stages":"Kademeler","energy":"Enerji","cost":"Maliyet","outlet":"Çıkış","inlet":"Giriş","flow":"Debi"},"uk":{"name":"Проточний водонагрівач","heating":"Нагрівання","idle":"Очікування","unavailable":"Недоступно","power":"Потужність","stages":"Ступені","energy":"Енергія","cost":"Вартість","outlet":"Вихід","inlet":"Вхід","flow":"Витрата"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
  const N = [1, 2, 3, 4];

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--th-heat:var(--appliance-heat-color,#ff6a3d);--th-cold:#3d9bff}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.heating .badge{background:color-mix(in srgb,var(--th-heat) 22%,transparent);color:var(--th-heat)}
svg{display:block;width:100%;max-width:calc(190px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:4px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}

/* ---- illustration ---- */
.glow{opacity:0;transition:opacity .5s}
.stg.on .glow{opacity:.85;animation:thpulse 1.6s ease-in-out infinite alternate}
@keyframes thpulse{to{opacity:.5}}
.coil{fill:none;stroke:#ffd27a;stroke-width:1.4;stroke-linejoin:round;opacity:0;transition:opacity .5s}
.stg.on .coil{opacity:.95;animation:thcoil .5s ease-in-out infinite alternate}
@keyframes thcoil{to{opacity:.55}}
.led{fill:#4a4d52;transition:fill .3s}
.stg.on .led{fill:#ff3b30;filter:drop-shadow(0 0 2px #ff3b30)}
.lever{fill:#c9cdd2;transition:transform .3s}
.flow{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:4 7;opacity:0}
.heating .flow{opacity:.9;animation:thflow .7s linear infinite}
@keyframes thflow{to{stroke-dashoffset:-11}}
.dsp{font:700 12px/1 'DSEG7 Classic','Courier New',monospace;fill:#ff3b30;letter-spacing:.5px}
.unavailable .dsp,.unavailable .shower{opacity:0}
.shower{opacity:0;transition:opacity .4s}
.heating .shower{opacity:1}
.pwr{fill:#3a1010}.heating .pwr,.idle .pwr{fill:#ff3b30}
.noanim *{animation:none!important}
`;

  // une chambre de chauffe : borne, bague laiton, tube cuivre, lueur, résistance, numéro, fil vers les disjoncteurs
  const chamber = (i, x, w, n) => {
    const cx = x + w / 2, coil = Array.from({ length: 13 }, (_, k) => `${k ? 'L' : 'M'}${(cx + (k % 2 ? w * .28 : -w * .28)).toFixed(1)} ${62 + k * 10}`).join(' ');
    const bx = 131 + (i + .5) * (42 / n);
    return `<g class="stg" data-i="${i}">
     <path d="M${cx} 38 C${cx} 20 ${bx} 16 ${(bx + 150) / 2} 100 S${bx} 140 ${bx} 156" fill="none" stroke="#c0392b" stroke-width="1.6" opacity=".8"/>
     <rect x="${x + w * .18}" y="36" width="${w * .64}" height="8" rx="1.5" fill="#15171a"/>
     <rect x="${x - 1}" y="44" width="${w + 2}" height="7" rx="1.5" fill="url(#thbrass)"/>
     <rect x="${x}" y="51" width="${w}" height="145" fill="url(#thcu)"/>
     <rect class="glow" x="${x}" y="51" width="${w}" height="145" fill="url(#thglow)"/>
     <path class="coil" d="${coil}"/>
     <rect x="${cx - 9}" y="150" width="18" height="12" rx="2.5" fill="#e53935"/>
     <text x="${cx}" y="159" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">#${i + 1}</text>
    </g>`;
  };
  const breaker = (i, n) => {
    const w = 42 / n, x = 131 + i * w;
    return `<g class="stg brk" data-i="${i}"><rect x="${x + 1}" y="156" width="${w - 2}" height="24" rx="1.5" fill="#34373b"/>
     <rect class="lever" x="${x + w / 2 - 2.5}" y="160" width="5" height="8" rx="1"/><circle class="led" cx="${x + w / 2}" cy="174" r="2"/></g>`;
  };
  const SVG = (label, n) => {
    const w = Math.min(16, 84 / n - 7), step = 84 / n, xs = Array.from({ length: n }, (_, i) => 34 + i * step + (step - w) / 2);
    const x0 = xs[0] + w / 2;
    return `
<svg viewBox="0 0 200 250" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="thcu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3f22"/><stop offset=".35" stop-color="#e3a27a"/><stop offset=".55" stop-color="#c47a4f"/><stop offset="1" stop-color="#6b3519"/></linearGradient>
  <linearGradient id="thbrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6a1e"/><stop offset=".4" stop-color="#e7c86a"/><stop offset="1" stop-color="#7a5a16"/></linearGradient>
  <linearGradient id="thglow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff3b1f" stop-opacity=".2"/><stop offset=".5" stop-color="#ff7a2e"/><stop offset="1" stop-color="#ff3b1f" stop-opacity=".2"/></linearGradient>
  <linearGradient id="thbody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e2124"/><stop offset="1" stop-color="#0c0d0f"/></linearGradient>
  <linearGradient id="thsilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dde1"/><stop offset="1" stop-color="#8d9298"/></linearGradient>
 </defs>
 <rect x="30" y="222" width="140" height="10" rx="2" fill="url(#thsilver)"/>
 <rect x="22" y="4" width="156" height="222" rx="10" fill="url(#thbody)" stroke="#2c3035" stroke-width="1.2"/>
 <!-- collecteur bas : eau froide (droite) vers les chambres -->
 <rect x="${x0 - 4}" y="194" width="${150 - x0 + 8}" height="9" rx="4" fill="url(#thcu)"/>
 ${xs.map((x, i) => chamber(i, x, w, n)).join('')}
 <!-- boîtier de commande : afficheur, pommeau de douche, bouton -->
 <rect x="128" y="28" width="48" height="84" rx="4" fill="#1b1d20" stroke="#30343a"/>
 <rect x="132" y="40" width="40" height="20" rx="2" fill="#070707" stroke="#3a1414"/>
 <text class="dsp" id="thdsp" x="152" y="54.5" text-anchor="middle"></text>
 <g class="shower" transform="translate(146 64)" fill="#ff3b30"><path d="M2 0 h8 a1 1 0 0 1 1 1 v1.5 h-10 v-1.5 a1 1 0 0 1 1 -1z"/><circle cx="2.5" cy="5" r=".8"/><circle cx="6" cy="5" r=".8"/><circle cx="9.5" cy="5" r=".8"/><circle cx="4" cy="7.5" r=".8"/><circle cx="8" cy="7.5" r=".8"/></g>
 <circle cx="152" cy="92" r="11" fill="#0e1012" stroke="#3a3e44" stroke-width="1.5"/><circle cx="152" cy="92" r="6" fill="#16181b"/>
 <!-- disjoncteurs (un par étage) -->
 <rect x="128" y="150" width="48" height="34" rx="3" fill="#25282c" stroke="#9aa0a6" stroke-width="1.2"/>
 ${Array.from({ length: n }, (_, i) => breaker(i, n)).join('')}
 <!-- sortie eau chaude (gauche) et arrivée eau froide (droite) -->
 <rect x="${x0 - 4.5}" y="196" width="9" height="46" fill="url(#thcu)"/>
 <rect x="${x0 - 7}" y="204" width="14" height="8" rx="2" fill="url(#thbrass)"/>
 <path class="flow" d="M${x0} 200 V244" stroke="#ff6a3d"/>
 <rect x="145.5" y="196" width="9" height="46" fill="url(#thcu)"/>
 <rect x="143" y="204" width="14" height="8" rx="2" fill="url(#thbrass)"/>
 <path class="flow" d="M150 244 V200" stroke="#3d9bff"/>
 <path d="M${x0 - 5} 244 h10 l-5 5z" fill="#e53935"/><path d="M145 249 h10 l-5 -5z" fill="#3d9bff"/>
 <circle class="pwr" cx="100" cy="214" r="3"/>
</svg>`;
  };

  const TILES = [
    ['power', 'mdi:flash', 'show_power'],
    ['stages', 'mdi:fire-circle', 'show_stages'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['cost', 'mdi:cash', 'show_cost'],
    ['outlet', 'mdi:thermometer-chevron-up', 'show_outlet'],
    ['inlet', 'mdi:thermometer-chevron-down', 'show_inlet'],
    ['flow', 'mdi:water-pump', 'show_flow'],
  ];

  class ApplianceTanklessWaterHeaterCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power energy', entity_outlet_temp: 'water_heater', entity_flow: 'sensor@volume_flow_rate',
      };
    }
    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    // entités d'un moniteur par circuit : « water heater circuit 1 power », « … daily energy » (Emporia Vue), stage / line / étage…
    static getStubConfig(hass) {
      const S = (hass && hass.states) || {}, ids = Object.keys(S).filter((i) => i.startsWith('sensor.'));
      const dev = /water_?heater|tankless|instant|chauffe_?eau|durchlauf|calentador|boiler/i;
      const u = (i) => String((S[i].attributes || {}).unit_of_measurement || '').trim();
      const o = {};
      N.forEach((n) => {
        const re = new RegExp(`(?:circuit|stage|line|ligne|etage|stufe|kreis|phase|l)_?${n}(?!\\d)`, 'i');
        const p = ids.find((i) => dev.test(i) && re.test(i) && /^(W|kW)$/.test(u(i)));
        const e = ids.find((i) => dev.test(i) && re.test(i) && /^(Wh|kWh|MWh)$/.test(u(i)));
        if (p) o[`stage_${n}_power`] = p;
        if (e) o[`stage_${n}_energy`] = e;
      });
      const t = ids.find((i) => dev.test(i) && /outlet|sortie|hot|temp/i.test(i) && /°/.test(u(i)));
      if (t) o.entity_outlet_temp = t;
      return o;
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { return window.applianceNum(this._st(id)); }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // énergie en kWh (capteur en Wh / MWh converti)
    _kwh(id) { const v = this._num(id), u = String(this._unit(id, 'kWh')).trim(); return isNaN(v) ? NaN : /^wh$/i.test(u) ? v / 1000 : u === 'MWh' ? v * 1000 : v; }
    // nombre d'étages dessinés : stage_count, sinon le plus haut étage configuré, sinon 3
    _count() {
      const c = this._c, n = Number(c.stage_count);
      if (n >= 1 && n <= 4) return Math.round(n);
      const hi = N.filter((i) => c[`stage_${i}_power`] || c[`stage_${i}_energy`]).pop();
      return hi || 3;
    }

    _compute() {
      const c = this._c, n = this._count(), thr = Number(c.stage_threshold ?? 50);
      const stages = N.slice(0, n).map((i) => {
        const id = c[`stage_${i}_power`], s = this._st(id), w = window.applianceWatts(s);
        return { i, id, ok: this._ok(s), w, on: !isNaN(w) && w > thr };
      });
      const withP = stages.filter((s) => !isNaN(s.w));
      let power = withP.length ? withP.reduce((a, s) => a + s.w, 0) : NaN;
      if (c.entity_power) { const tw = window.applianceWatts(this._st(c.entity_power)); if (!isNaN(tw)) power = tw; }
      const eIds = N.slice(0, n).map((i) => c[`stage_${i}_energy`]).filter(Boolean);
      const eParts = eIds.map((id) => [id, this._kwh(id)]).filter(([, v]) => !isNaN(v));
      let energy = eParts.length ? eParts.reduce((a, [, v]) => a + v, 0) : NaN;
      if (c.entity_energy && !isNaN(this._kwh(c.entity_energy))) energy = this._kwh(c.entity_energy);
      // coût : énergie de chaque étage × prix (tarif variable pondéré par la consommation de cet étage), puis somme
      let cost = NaN;
      if (c.price_per_kwh && !isNaN(energy)) {
        const parts = c.entity_energy ? [[c.entity_energy, energy]] : eParts;
        const vals = parts.map(([id, v]) => { const p = window.appliancePrice(this._hass, c.price_per_kwh, this, id); return Number.isFinite(p) ? v * p : NaN; }).filter((x) => !isNaN(x));
        if (vals.length) cost = vals.reduce((a, b) => a + b, 0);
      }
      const active = stages.filter((s) => s.on).length;
      const anyOk = stages.some((s) => s.ok) || this._ok(this._st(c.entity_power)) || this._ok(this._st(c.entity_outlet_temp)) || eIds.some((id) => this._ok(this._st(id)));
      const heating = active > 0 || (!withP.length && !isNaN(power) && power > thr);
      const st = heating ? 'heating' : anyOk ? 'idle' : 'unavailable';
      const tc = window.applianceTemp(this._hass, c);
      const out = tc.conv(this._num(c.entity_outlet_temp), this._st(c.entity_outlet_temp));
      const inl = tc.conv(this._num(c.entity_inlet_temp), this._st(c.entity_inlet_temp));
      const flow = this._num(c.entity_flow);
      return { n, stages, power, energy, cost, active, st, tc, out, inl, flow, withP: withP.length };
    }

    _build(n) {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c, name = c.name || this._t('name');
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
        <div class="head"><div class="title" id="thtitle">${esc(name)}</div><div class="badge" id="thbadge"></div></div>
        ${SVG(name, n)}
        <div class="tiles" id="thtiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity_power || c.stage_1_power || c.entity_outlet_temp); });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const id = this._tileEnt && this._tileEnt[el.dataset.k];
        if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = n;
    }

    _render() {
      const m = this._compute(), c = this._c;
      if (this._built !== m.n) this._build(m.n);
      const r = this._root;
      this._card.className = `${m.st}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('thtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('thbadge');
      badge.textContent = m.st === 'heating' && m.withP ? `${this._t('heating')} · ${m.active}/${m.n}` : this._t(m.st);
      badge.style.display = c.show_status === false ? 'none' : '';
      // étages : chambre qui rougeoie et voyant du disjoncteur
      r.querySelectorAll('.stg').forEach((g) => { const s = m.stages[Number(g.dataset.i)]; g.classList.toggle('on', !!(s && s.on)); });
      // afficheur : température de sortie (« 49C »), sinon puissance en kW pendant la chauffe
      const dsp = !isNaN(m.out) ? `${this._fmt(m.out, 0)}${m.tc.unit.replace('°', '')}` : m.st === 'heating' && !isNaN(m.power) ? `${(m.power / 1000).toFixed(m.power >= 9950 ? 0 : 1)}kW` : m.st === 'unavailable' ? '' : '--';
      r.getElementById('thdsp').textContent = dsp;

      const cur = window.applianceCurrency(c, this._hass);
      const pw = isNaN(m.power) ? ['--', ''] : m.power >= 1000 ? [this._fmt(m.power / 1000, 2), 'kW'] : [this._fmt(m.power, m.power < 10 ? 1 : 0), 'W'];
      const pwEnt = c.entity_power || (m.stages.find((s) => s.id) || {}).id;
      const enEnt = c.entity_energy || N.map((i) => c[`stage_${i}_energy`]).find(Boolean);
      const V = {
        power: [pwEnt, pw[0], pw[1]],
        stages: [m.withP ? (m.stages.find((s) => s.on) || m.stages.find((s) => s.id) || {}).id : '', `${m.active} / ${m.n}`, ''],
        energy: [enEnt, this._fmt(m.energy, 2), isNaN(m.energy) ? '' : 'kWh'],
        cost: [!isNaN(m.cost) ? enEnt : '', this._fmt(m.cost, 2), cur],
        outlet: [c.entity_outlet_temp, this._fmt(m.out, 0), m.tc.unit],
        inlet: [c.entity_inlet_temp, this._fmt(m.inl, 0), m.tc.unit],
        flow: [c.entity_flow, this._fmt(m.flow, 1), this._unit(c.entity_flow, '')],
      };
      this._tileEnt = {};
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [ent, val, unit] = V[k];
        this._tileEnt[k] = ent;
        el.classList.toggle('hide', !ent || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceTanklessWaterHeaterCard);

  /* ---- éditeur visuel ---- */
  class ApplianceTanklessWaterHeaterCardEditor extends HTMLElement {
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
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { name: 'stage_count', selector: { number: { min: 1, max: 4, step: 1, mode: 'box' } } },
        ...N.map((i) => ({ type: 'grid', name: '', schema: [ent(`stage_${i}_power`, 'sensor'), ent(`stage_${i}_energy`, 'sensor')] })),
        { name: 'stage_threshold', selector: { number: { min: 0, max: 5000, step: 1, mode: 'box', unit_of_measurement: 'W' } } },
        { type: 'grid', name: '', schema: [ent('entity_power', 'sensor'), ent('entity_energy', 'sensor')] },
        { type: 'grid', name: '', schema: [ent('entity_outlet_temp', ['sensor', 'water_heater']), ent('entity_inlet_temp', 'sensor')] },
        ent('entity_flow', 'sensor'),
        { name: 'price_per_kwh', selector: { text: {} } },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceTanklessWaterHeaterCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Chauffe-eau électrique instantané à plusieurs étages (11-27 kW) : chambres qui chauffent selon la puissance de chaque circuit, afficheur, disjoncteurs.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tankless-water-heater.md',
  });
})();
