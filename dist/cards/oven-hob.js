/* Carte « Four + plaque » — custom:appliance-oven-hob-card
 * Le four et la plaque de cuisson côte à côte sur la même carte, avec UN SEUL capteur (puissance et / ou énergie qui remonte les deux appareils).
 * Les deux dessins sont ceux des cartes « Four » (appliance-oven-card) et « Plaque » (appliance-hob-card), réutilisés tels quels en mode
 * illustration seule : ils s'animent ensemble dès que la puissance dépasse le seuil. Sous les dessins, une puissance, une énergie et un coût communs.
 * Pour affiner chaque appareil, `oven:` et `hob:` acceptent n'importe quelles options de la carte correspondante (température du four, zones de la plaque…).
 */
(() => {
  const TAG = 'appliance-oven-hob-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Oven and hob","active":"Cooking","idle":"Off","unavailable":"Unavailable","power":"Power","energy":"Energy","cost":"Cost","f_power":"Power sensor (oven + hob)","f_energy":"Energy sensor (oven + hob)","f_cost":"Cost (sensor)","f_price_per_kwh":"Price per kWh (number or entity)","f_threshold":"Cooking above (W)","f_oven":"Oven options (object: temperature, door…)","f_hob":"Hob options (object: zone_1 … zone_4…)","f_show_power":"Power","f_show_energy":"Energy","f_show_cost":"Cost"},"cs":{"name":"Trouba a varná deska","active":"Vaří","idle":"Vypnuto","unavailable":"Nedostupné","power":"Výkon","energy":"Energie","cost":"Cena","f_power":"Senzor výkonu (trouba + deska)","f_energy":"Senzor energie (trouba + deska)","f_cost":"Cena (senzor)","f_price_per_kwh":"Cena za kWh (number nebo entita)","f_threshold":"Vaření nad (W)","f_oven":"Volby trouby (objekt: temperature, door…)","f_hob":"Volby varné desky (objekt: zone_1 … zone_4…)","f_show_power":"Výkon","f_show_energy":"Energie","f_show_cost":"Cena"},"da":{"name":"Ovn og kogeplade","active":"Tilbereder","idle":"Slukket","unavailable":"Utilgængelig","power":"Effekt","energy":"Energi","cost":"Pris","f_power":"Effektsensor (ovn + kogeplade)","f_energy":"Energisensor (ovn + kogeplade)","f_cost":"Pris (sensor)","f_price_per_kwh":"Pris pr. kWh (tal eller entitet)","f_threshold":"Tilbereder over (W)","f_oven":"Ovnindstillinger (objekt: temperature, door…)","f_hob":"Kogepladeindstillinger (objekt: zone_1 … zone_4…)","f_show_power":"Effekt","f_show_energy":"Energi","f_show_cost":"Pris"},"de":{"name":"Backofen und Kochfeld","active":"Kocht","idle":"Aus","unavailable":"Nicht verfügbar","power":"Leistung","energy":"Energie","cost":"Kosten","f_power":"Leistungssensor (Backofen + Kochfeld)","f_energy":"Energiesensor (Backofen + Kochfeld)","f_cost":"Kosten (Sensor)","f_price_per_kwh":"Preis pro kWh (Number oder Entität)","f_threshold":"Kocht über (W)","f_oven":"Backofenoptionen (Objekt: temperature, door …)","f_hob":"Kochfeldoptionen (Objekt: zone_1 … zone_4 …)","f_show_power":"Leistung","f_show_energy":"Energie","f_show_cost":"Kosten"},"es":{"name":"Horno y placa","active":"Cocinando","idle":"Apagado","unavailable":"No disponible","power":"Potencia","energy":"Energía","cost":"Coste","f_power":"Sensor de potencia (horno + placa)","f_energy":"Sensor de energía (horno + placa)","f_cost":"Coste (sensor)","f_price_per_kwh":"Precio por kWh (número o entidad)","f_threshold":"Cocinando por encima de (W)","f_oven":"Opciones del horno (objeto: temperature, door…)","f_hob":"Opciones de la placa (objeto: zone_1 … zone_4…)","f_show_power":"Potencia","f_show_energy":"Energía","f_show_cost":"Coste"},"fr":{"name":"Four et plaque","active":"En cuisson","idle":"Éteints","unavailable":"Indisponible","power":"Puissance","energy":"Énergie","cost":"Coût","f_power":"Capteur de puissance (four + plaque)","f_energy":"Capteur d'énergie (four + plaque)","f_cost":"Coût (capteur)","f_price_per_kwh":"Prix du kWh (nombre ou entité)","f_threshold":"En cuisson au-dessus de (W)","f_oven":"Options du four (objet : température, porte…)","f_hob":"Options de la plaque (objet : zone_1 … zone_4…)","f_show_power":"Puissance","f_show_energy":"Énergie","f_show_cost":"Coût"},"hu":{"name":"Sütő és főzőlap","active":"Főzés","idle":"Ki","unavailable":"Nem elérhető","power":"Teljesítmény","energy":"Energia","cost":"Költség","f_power":"Teljesítmény érzékelő (sütő + főzőlap)","f_energy":"Energia érzékelő (sütő + főzőlap)","f_cost":"Költség (sensor)","f_price_per_kwh":"kWh-ár (number vagy entitás)","f_threshold":"Főzés e felett (W)","f_oven":"Sütő beállításai (object: temperature, door…)","f_hob":"Főzőlap beállításai (object: zone_1 … zone_4…)","f_show_power":"Teljesítmény","f_show_energy":"Energia","f_show_cost":"Költség"},"it":{"name":"Forno e piano cottura","active":"In cottura","idle":"Spento","unavailable":"Non disponibile","power":"Potenza","energy":"Energia","cost":"Costo","f_power":"Sensore di potenza (forno + piano cottura)","f_energy":"Sensore di energia (forno + piano cottura)","f_cost":"Costo (sensor)","f_price_per_kwh":"Prezzo per kWh (number o entità)","f_threshold":"Cottura sopra (W)","f_oven":"Opzioni del forno (oggetto: temperature, door…)","f_hob":"Opzioni del piano cottura (oggetto: zone_1 … zone_4…)","f_show_power":"Potenza","f_show_energy":"Energia","f_show_cost":"Costo"},"nb":{"name":"Ovn og kokeplate","active":"Lager mat","idle":"Av","unavailable":"Utilgjengelig","power":"Effekt","energy":"Energi","cost":"Kostnad","f_power":"Effektsensor (ovn + kokeplate)","f_energy":"Energisensor (ovn + kokeplate)","f_cost":"Kostnad (sensor)","f_price_per_kwh":"Pris per kWh (tall eller entitet)","f_threshold":"Matlaging over (W)","f_oven":"Ovnsalternativer (objekt: temperature, door …)","f_hob":"Kokeplatealternativer (objekt: zone_1 … zone_4 …)","f_show_power":"Effekt","f_show_energy":"Energi","f_show_cost":"Kostnad"},"nl":{"name":"Oven en kookplaat","active":"Koken","idle":"Uit","unavailable":"Niet beschikbaar","power":"Vermogen","energy":"Energie","cost":"Kosten","f_power":"Vermogenssensor (oven + kookplaat)","f_energy":"Energiesensor (oven + kookplaat)","f_cost":"Kosten (sensor)","f_price_per_kwh":"Prijs per kWh (getal of entiteit)","f_threshold":"Koken boven (W)","f_oven":"Ovenopties (object: temperature, door…)","f_hob":"Kookplaatopties (object: zone_1 … zone_4…)","f_show_power":"Vermogen","f_show_energy":"Energie","f_show_cost":"Kosten"},"pl":{"name":"Piekarnik i płyta","active":"Gotowanie","idle":"Wyłączone","unavailable":"Niedostępne","power":"Moc","energy":"Energia","cost":"Koszt","f_power":"Czujnik mocy (piekarnik + płyta)","f_energy":"Czujnik energii (piekarnik + płyta)","f_cost":"Koszt (czujnik)","f_price_per_kwh":"Cena za kWh (liczba lub encja)","f_threshold":"Gotowanie powyżej (W)","f_oven":"Opcje piekarnika (obiekt: temperature, door…)","f_hob":"Opcje płyty (obiekt: zone_1 … zone_4…)","f_show_power":"Moc","f_show_energy":"Energia","f_show_cost":"Koszt"},"pt-BR":{"name":"Forno e cooktop","active":"Cozinhando","idle":"Desligado","unavailable":"Indisponível","power":"Potência","energy":"Energia","cost":"Custo","f_power":"Sensor de potência (forno + cooktop)","f_energy":"Sensor de energia (forno + cooktop)","f_cost":"Custo (sensor)","f_price_per_kwh":"Preço por kWh (número ou entidade)","f_threshold":"Cozinhando acima de (W)","f_oven":"Opções do forno (objeto: temperature, door…)","f_hob":"Opções do cooktop (objeto: zone_1 … zone_4…)","f_show_power":"Potência","f_show_energy":"Energia","f_show_cost":"Custo"},"pt-PT":{"name":"Forno e placa","active":"A cozinhar","idle":"Desligado","unavailable":"Indisponível","power":"Potência","energy":"Energia","cost":"Custo","f_power":"Sensor de potência (forno + placa)","f_energy":"Sensor de energia (forno + placa)","f_cost":"Custo (sensor)","f_price_per_kwh":"Preço por kWh (número ou entidade)","f_threshold":"A cozinhar acima de (W)","f_oven":"Opções do forno (objeto: temperature, door…)","f_hob":"Opções da placa (objeto: zone_1 … zone_4…)","f_show_power":"Potência","f_show_energy":"Energia","f_show_cost":"Custo"},"ro":{"name":"Cuptor și plită","active":"Gătește","idle":"Oprit","unavailable":"Indisponibil","power":"Putere","energy":"Energie","cost":"Cost","f_power":"Senzor de putere (cuptor + plită)","f_energy":"Senzor de energie (cuptor + plită)","f_cost":"Cost (senzor)","f_price_per_kwh":"Preț pe kWh (număr sau entitate)","f_threshold":"Gătește peste (W)","f_oven":"Opțiuni cuptor (obiect: temperature, door…)","f_hob":"Opțiuni plită (obiect: zone_1 … zone_4…)","f_show_power":"Putere","f_show_energy":"Energie","f_show_cost":"Cost"},"ru":{"name":"Духовка и варочная панель","active":"Готовит","idle":"Выкл.","unavailable":"Недоступно","power":"Мощность","energy":"Энергия","cost":"Стоимость","f_power":"Сенсор мощности (духовка + панель)","f_energy":"Сенсор энергии (духовка + панель)","f_cost":"Стоимость (сенсор)","f_price_per_kwh":"Цена за кВт·ч (число или объект)","f_threshold":"Готовка выше (Вт)","f_oven":"Параметры духовки (объект: temperature, door…)","f_hob":"Параметры панели (объект: zone_1 … zone_4…)","f_show_power":"Мощность","f_show_energy":"Энергия","f_show_cost":"Стоимость"},"sr":{"name":"Рерна и плоча за кување","active":"Кување","idle":"Искључено","unavailable":"Недоступно","power":"Снага","energy":"Енергија","cost":"Трошак","f_power":"Сензор снаге (рерна + плоча)","f_energy":"Сензор енергије (рерна + плоча)","f_cost":"Трошак (сензор)","f_price_per_kwh":"Цена по kWh (број или ентитет)","f_threshold":"Кување изнад (W)","f_oven":"Опције рерне (објекат: температура, врата…)","f_hob":"Опције плоче (објекат: zone_1 … zone_4…)","f_show_power":"Снага","f_show_energy":"Енергија","f_show_cost":"Трошак"},"sr-Latn":{"name":"Rerna i ploča za kuvanje","active":"Kuvanje","idle":"Isključeno","unavailable":"Nedostupno","power":"Snaga","energy":"Energija","cost":"Trošak","f_power":"Senzor snage (rerna + ploča)","f_energy":"Senzor energije (rerna + ploča)","f_cost":"Trošak (senzor)","f_price_per_kwh":"Cena po kWh (broj ili entitet)","f_threshold":"Kuvanje iznad (W)","f_oven":"Opcije rerne (objekat: temperatura, vrata…)","f_hob":"Opcije ploče (objekat: zone_1 … zone_4…)","f_show_power":"Snaga","f_show_energy":"Energija","f_show_cost":"Trošak"},"sv":{"name":"Ugn och häll","active":"Lagar mat","idle":"Av","unavailable":"Otillgänglig","power":"Effekt","energy":"Energi","cost":"Kostnad","f_power":"Effektsensor (ugn + häll)","f_energy":"Energisensor (ugn + häll)","f_cost":"Kostnad (sensor)","f_price_per_kwh":"Pris per kWh (nummer eller entitet)","f_threshold":"Lagar mat över (W)","f_oven":"Ugnsalternativ (objekt: temperature, door…)","f_hob":"Hällalternativ (objekt: zone_1 … zone_4…)","f_show_power":"Effekt","f_show_energy":"Energi","f_show_cost":"Kostnad"},"tr":{"name":"Fırın ve ocak","active":"Pişiriyor","idle":"Kapalı","unavailable":"Kullanılamıyor","power":"Güç","energy":"Enerji","cost":"Maliyet","f_power":"Güç sensörü (fırın + ocak)","f_energy":"Enerji sensörü (fırın + ocak)","f_cost":"Maliyet (sensör)","f_price_per_kwh":"kWh başına fiyat (sayı veya varlık)","f_threshold":"Pişirme eşiği (W)","f_oven":"Fırın seçenekleri (nesne: temperature, door…)","f_hob":"Ocak seçenekleri (nesne: zone_1 … zone_4…)","f_show_power":"Güç","f_show_energy":"Enerji","f_show_cost":"Maliyet"},"uk":{"name":"Духовка і плита","active":"Готування","idle":"Вимкнено","unavailable":"Недоступно","power":"Потужність","energy":"Енергія","cost":"Вартість","f_power":"Датчик потужності (духовка + плита)","f_energy":"Датчик енергії (духовка + плита)","f_cost":"Вартість (датчик)","f_price_per_kwh":"Ціна за кВт·год (число або сутність)","f_threshold":"Готування вище (Вт)","f_oven":"Параметри духовки (об’єкт: temperature, door…)","f_hob":"Параметри плити (об’єкт: zone_1 … zone_4…)","f_show_power":"Потужність","f_show_energy":"Енергія","f_show_cost":"Вартість"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const fin = (v) => typeof v === 'number' && Number.isFinite(v);

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;--oh-c:#8a929a}
ha-card.on{--oh-c:#ff7043}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--oh-c) 22%,transparent);color:var(--oh-c)}
.row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;align-items:end}
.row>*{min-width:0;display:block}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:6px 8px;min-width:0;cursor:pointer}
.tile .l{font-size:10.5px;color:var(--secondary-text-color)}.tile .v{font-size:16px;line-height:22px;font-weight:700;color:var(--primary-text-color);white-space:nowrap}.tile .v small{font-size:10px;font-weight:500;color:var(--secondary-text-color);margin-left:3px}
.on .tile.p .v{color:var(--oh-c)}.tile.hide{display:none}
`;

  class ApplianceOvenHobCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() { return { power: '$power', energy: '$energy', cost: '$cost' }; }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      return { power: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'power') || '', energy: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'energy') || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      if (![c, c.oven || {}, c.hob || {}].some((x) => x.device && x.device.length) && !c.power && !c.energy && !(c.oven && (c.oven.entity || c.oven.power)) && !(c.hob && (c.hob.entity || c.hob.power))) throw new Error('A power or energy sensor is required (power, energy)');
      this._c = { show_energy: true, show_cost: true, show_power: true, threshold: 50, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) {
      const ch = this._c && window.applianceChanged(this, h, this._c);
      this._hass = h;
      if (this._built) { this._oven.hass = h; this._hob.hass = h; }
      if (ch) this._render();
    }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 2 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _num(id) { const s = id && this._hass.states[id]; if (!s || /^(unavailable|unknown)$/i.test(String(s.state))) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return Number.isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = id && this._hass.states[id]; return String((s && s.attributes && s.attributes.unit_of_measurement) || d); }
    _fmt(v, d) { try { return new Intl.NumberFormat(this._lang(), { maximumFractionDigits: d }).format(v); } catch (e) { return String(Math.round(v * 10 ** d) / 10 ** d); } }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    // configuration des deux cartes enfants : options communes (capteur partagé), puis options propres (oven: / hob:)
    _child(kind) {
      const c = this._c, shared = {};
      ['power', 'energy', 'cost', 'price_per_kwh', 'threshold', 'language', 'animations'].forEach((k) => { if (c[k] != null && c[k] !== '') shared[k] = c[k]; });
      // a range is one device for both drawings; with several devices, which one is the oven is not known: oven: / hob: have their own `device`
      const dev = [].concat(c.device || []); if (dev.length === 1) shared.device = dev;
      // dessins agrandis (160 % par défaut) : deux appareils se partagent la largeur de la carte
      return { ...shared, illustration_only: true, transparent: true, illustration_size: c.illustration_size || 160, ...(c[kind] || {}), type: `custom:appliance-${kind}-card` };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="ohtitle"></div><div class="badge" id="ohbadge"></div></div>
        <div class="row" id="ohrow"></div>
        <div class="tiles"><div class="tile p" id="oht1"></div><div class="tile" id="oht2"></div><div class="tile" id="oht3"></div></div></ha-card>`;
      this._oven = document.createElement('appliance-oven-card'); this._hob = document.createElement('appliance-hob-card');
      [[this._oven, 'oven'], [this._hob, 'hob']].forEach(([el, kind]) => { try { el.setConfig(this._child(kind)); } catch (e) { /* option invalide : la carte enfant est ignorée */ } root.getElementById('ohrow').appendChild(el); });
      this._oven.hass = this._hass; this._hob.hass = this._hass;
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c.power || this._c.energy)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, hass = this._hass;
      const w = c.power ? this._num(c.power) : NaN, wu = this._unit(c.power, 'W'), watts = fin(w) ? (/^\s*kw\s*$/i.test(wu) ? w * 1000 : w) : NaN;
      const on = fin(watts) && watts > Number(c.threshold || 50);
      this._card.className = on ? 'on' : '';
      r.getElementById('ohtitle').textContent = c.name || this._t('name');
      r.getElementById('ohbadge').textContent = fin(watts) || c.energy ? this._t(on ? 'active' : 'idle') : this._t('unavailable');
      const e = this._num(c.energy), eu = this._unit(c.energy, 'kWh'), kwh = fin(e) ? (/^\s*wh\s*$/i.test(eu) ? e / 1000 : /^\s*mwh\s*$/i.test(eu) ? e * 1000 : e) : NaN;
      const price = c.price_per_kwh != null && c.price_per_kwh !== '' ? window.appliancePrice(hass, c.price_per_kwh, this, c.energy || c.power) : NaN, cs = c.cost && hass.states[c.cost];
      const cost = cs && !/^(unavailable|unknown)$/i.test(String(cs.state)) ? parseFloat(String(cs.state).replace(',', '.')) : (fin(price) && fin(kwh) ? kwh * price : NaN);
      const sym = window.applianceCurrency(c, hass, true);
      const tile = (id, label, v, u, show) => { const el = r.getElementById(id); el.classList.toggle('hide', !show); el.innerHTML = `<div class="l">${esc(label)}</div><div class="v">${v}<small>${esc(u)}</small></div>`; };
      tile('oht1', this._t('power'), fin(watts) ? this._fmt(watts >= 10000 ? watts / 1000 : watts, watts >= 10000 ? 1 : 0) : '--', watts >= 10000 ? 'kW' : 'W', c.show_power !== false && !!c.power);
      tile('oht2', this._t('energy'), fin(kwh) ? this._fmt(kwh, kwh < 10 ? 2 : 1) : '--', 'kWh', c.show_energy !== false && !!c.energy);
      tile('oht3', this._t('cost'), fin(cost) ? this._fmt(cost, 2) : '--', sym, c.show_cost !== false && (fin(cost) || !!c.cost || c.price_per_kwh != null));
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceOvenHobCard);

  /* ---- éditeur visuel ---- */
  class ApplianceOvenHobCardEditor extends HTMLElement {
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
      const ent = (name) => ({ name, selector: { entity: { domain: 'sensor' } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        ent('power'), ent('energy'), ent('cost'),
        { name: 'price_per_kwh', selector: { text: {} } },
        { name: 'threshold', selector: { number: { min: 0, max: 5000, step: 5, mode: 'box', unit_of_measurement: 'W' } } },
        { name: 'oven', selector: { object: {} } },
        { name: 'hob', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceActionFields,
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_power'), bool('show_energy'), bool('show_cost')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceOvenHobCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Four et plaque de cuisson côte à côte sur la même carte, avec un seul capteur de puissance : les deux dessins s\'animent ensemble, puissance, énergie et coût communs.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/oven-hob.md',
  });
})();
