/* Fonctions partagées par les cartes autonomes (chargées avant elles, une seule fois).
 * window.applianceLang(T, cfg, hass)   → langue des textes : option language, sinon langue de Home Assistant,
 *                                        si elle existe dans T (région conservée, pt → pt-PT, no / nn → nb), sinon en.
 * window.applianceLanguageField(T)    → champ language de l'éditeur, limité aux traductions de T.
 * window.applianceLocale(cfg, hass, dates) → locale des nombres et dates : option language, sinon langue de Home Assistant,
 *                                        même sans traduction (un utilisateur polonais garde « 1,5 »).
 *                                        Pour les nombres, le réglage « Format des nombres » du profil HA (number_format) prime
 *                                        sur la langue ; dates = true l'ignore.
 * window.applianceNum(st)              → valeur numérique d'un état (climate / water_heater : current_temperature), sinon NaN.
 * window.applianceWatts(st)            → puissance en W (kW et MW convertis), sinon NaN.
 * window.applianceChanged(el, hass, cfg, ttl) → faut-il redessiner la carte ? (entités de la config, langue, format, ttl ms)
 */
(() => {
  const haLang = (cfg, hass) => {
    const h = hass || document.querySelector('home-assistant')?.hass;
    return String((cfg && cfg.language) || (h && (h.locale?.language || h.language)) || document.documentElement.lang || 'en').replace('_', '-');
  };
  window.applianceLang = (T, cfg, hass) => window.applianceResolveLanguage(T, haLang(cfg, hass));
  // Shared native language names: adding a translation never requires editing every card.
  const LANGUAGE_NAMES = {
    en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano',
    cs: 'Čeština', da: 'Dansk', sv: 'Svenska', hu: 'Magyar', nb: 'Norsk bokmål', nl: 'Nederlands',
    pl: 'Polski', ro: 'Română', ru: 'Русский', uk: 'Українська', sr: 'Српски', 'sr-Latn': 'Srpski (latinica)',
    'pt-PT': 'Português (Portugal)', 'pt-BR': 'Português (Brasil)',
  };
  window.applianceLanguageField = (T) => ({
    name: 'language', selector: { select: {
      options: Object.keys(T).map((value) => ({ value, label: LANGUAGE_NAMES[value] || value })),
    } },
  });
  // Réglage « Format des nombres » du profil HA (hass.locale.number_format) → locale équivalente
  const NUM_FMT = { comma_decimal: 'en-US', decimal_comma: 'de-DE', space_comma: 'fr-FR' };
  window.applianceLocale = (cfg, hass, dates) => {
    const h = hass || document.querySelector('home-assistant')?.hass;
    let l = haLang(cfg, hass);
    if (!dates && !(cfg && cfg.language) && h && h.locale) {
      const nf = h.locale.number_format;
      if (NUM_FMT[nf]) l = NUM_FMT[nf];
      else if (nf === 'system' && typeof navigator !== 'undefined' && navigator.language) l = navigator.language;
    }
    try { return Intl.NumberFormat.supportedLocalesOf(l).length ? l : 'en'; } catch (e) { return 'en'; }
  };
  // Devise des coûts (#1071) : option `currency` telle quelle, sinon le symbole de la devise de Home Assistant (CAD → $, PLN → zł…), sinon €.
  // codes : true → un code écrit dans l'option (« USD ») devient aussi un symbole
  window.applianceCurrency = (cfg, hass, codes) => {
    const own = cfg && cfg.currency ? String(cfg.currency) : '', cur = own || (hass && hass.config && hass.config.currency);
    if (own && !(codes && /^[A-Z]{3}$/.test(own))) return own;
    try { return new Intl.NumberFormat(window.applianceLocale(cfg, hass), { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol' }).formatToParts(0).find((x) => x.type === 'currency').value; }
    catch (e) { return cur || '€'; } // devise absente ou inconnue
  };
  // Heure d'une date au format du profil HA (hass.locale.time_format : language / system / 12 / 24) ; extra = options Intl en plus (ex. weekday)
  window.applianceClock = (hass, date, locale, extra) => {
    const h = hass || document.querySelector('home-assistant')?.hass, tf = h && h.locale && h.locale.time_format;
    const o = { hour: '2-digit', minute: '2-digit', ...(extra || {}) };
    if (tf === '24') o.hourCycle = 'h23'; else if (tf === '12') o.hourCycle = 'h12';
    const l = tf === 'system' && typeof navigator !== 'undefined' && navigator.language ? navigator.language : locale;
    try { return (extra ? date.toLocaleString(l, o) : date.toLocaleTimeString(l, o)); } catch (e) { return date.toTimeString().slice(0, 5); }
  };
  window.applianceNum = (s) => {
    if (!s) return NaN;
    // climate / water_heater : l'état est un mode, la température actuelle est dans current_temperature
    if (/^(climate|water_heater)\./.test(s.entity_id)) { const t = Number(s.attributes && s.attributes.current_temperature); return s.attributes && s.attributes.current_temperature != null && isFinite(t) ? t : NaN; }
    const v = parseFloat(String(s.state).replace(',', '.'));
    return isFinite(v) ? v : NaN;
  };
  // Redessiner ? Home Assistant passe un nouveau hass à chaque changement d'une entité quelconque de la maison :
  // on ne redessine que si une entité citée dans la configuration (listes comprises), la langue, le format des
  // nombres, la config HA, le registre des entités ou la configuration de la carte ont changé, et au moins toutes
  // les 30 s (textes relatifs à l'heure : « il y a 5 min »). Les états de HA sont immuables : comparer les objets suffit.
  const ENTITY_RE = /^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;
  const idsOf = (v, out = new Set()) => {
    if (typeof v === 'string') { if (ENTITY_RE.test(v)) out.add(v); }
    else if (Array.isArray(v)) v.forEach((x) => idsOf(x, out));
    else if (v && typeof v === 'object') Object.values(v).forEach((x) => idsOf(x, out));
    return out;
  };
  // réglages de HA lus par les cartes (langue, formats, unité de température, devise), comparés par valeur
  const settings = (h) => [h.language, h.locale?.language, h.locale?.number_format, h.locale?.time_format,
    h.config?.unit_system?.temperature, h.config?.currency].join('|');
  // prix du kWh (option price_per_kwh) : un nombre, ou une entité (capteur de tarif heures pleines / creuses) ; NaN si l'entité est absente ou indisponible.
  // Avec une carte (el) et le capteur de consommation (src, énergie en kWh ou puissance), un capteur de tarif donne le PRIX MOYEN PONDÉRÉ de la période
  // [t0, t1] (par défaut : depuis minuit) : chaque kWh compté au prix en vigueur au moment où il a été consommé (historique de HC / HP). Tant que
  // l'historique n'est pas lu (ou s'il est vide), c'est le prix actuel. cout = énergie × prix moyen = somme des kWh × prix de leur heure.
  // t0 = 'session' (src = compteur de la session, borne de recharge) : depuis sa dernière remise à zéro, cherchée sur 3 jours ; sans remise à zéro, depuis minuit.
  window.appliancePrice = (hass, v, el, src, t0, t1) => {
    if (typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v.trim())) {
      const id = v.trim(), st = hass && hass.states && hass.states[id], cur = st ? parseFloat(String(st.state).replace(',', '.')) : NaN;
      const avg = el && src ? weightedPrice(el, hass, id, src, t0, t1) : NaN;
      return Number.isFinite(avg) ? avg : cur;
    }
    // le champ de l'éditeur est un texte : « 0,25 » (virgule) accepté
    return Number(typeof v === 'string' ? v.trim().replace(',', '.') : v);
  };
  const weightedPrice = (el, hass, priceId, src, t0, t1) => {
    if (!hass || typeof hass.callWS !== 'function' || !hass.states[src] || !hass.states[priceId]) return NaN;
    const d = new Date(), session = t0 === 'session', day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), from = session ? day - 3 * 864e5 : t0 ? +t0 : day, to = t1 ? +t1 : Date.now();
    const key = `${priceId}|${src}|${session ? 'session' : from}|${t1 ? to : 'now'}`, C = el._avgPrice || (el._avgPrice = {}), e = C[key], now = Date.now();
    if (e && (e.busy || now - e.at < (t1 ? 6 * 3600e3 : 10 * 60000))) return e.v;
    const ent = C[key] = { v: e ? e.v : NaN, at: now, busy: true };
    const num = (x) => parseFloat(String(x).replace(',', '.')), tm = (p) => (p.lu ?? p.lc) * 1000;
    hass.callWS({ type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date(to).toISOString(), entity_ids: [priceId, src], minimal_response: true, no_attributes: true, significant_changes_only: false })
      .then((r) => {
        const P = ((r && r[priceId]) || []).map((p) => ({ t: tm(p), v: num(p.s) })).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v));
        let E = ((r && r[src]) || []).map((p) => ({ t: tm(p), v: num(p.s) })).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v));
        if (session) {
          let i = E.length - 1; while (i > 0 && E[i].v >= E[i - 1].v * .9) i--;
          // la valeur juste avant la remise à zéro compte comme 0 ; sinon la dernière valeur d'avant minuit sert de départ
          if (i > 0) E = [{ t: E[i - 1].t, v: 0 }, ...E.slice(i)]; else { const k = E.findIndex((p) => p.t >= day); E = k < 0 ? E.slice(-1) : E.slice(Math.max(0, k - 1)); }
        }
        if (!P.length || E.length < 2) { ent.v = NaN; return; }
        const priceAt = (t) => { let x = P[0].v; for (const q of P) { if (q.t <= t) x = q.v; else break; } return x; };
        const power = /^\s*k?w\s*$/i.test(String((hass.states[src].attributes || {}).unit_of_measurement || ''));
        let w = 0, c = 0;
        for (let i = 1; i < E.length; i++) {
          // énergie : hausse du compteur (une baisse = remise à zéro, la nouvelle valeur compte) ; puissance : valeur précédente × durée
          const k = power ? E[i - 1].v * (E[i].t - E[i - 1].t) : (E[i].v >= E[i - 1].v ? E[i].v - E[i - 1].v : E[i].v);
          if (k > 0) { w += k; c += k * priceAt(power ? (E[i - 1].t + E[i].t) / 2 : E[i].t); }
        }
        ent.v = w > 0 ? c / w : NaN;
      }).catch(() => { ent.v = NaN; })
      .finally(() => { ent.busy = false; ent.at = Date.now(); if (el._hass) { el._applianceSeen = null; if (el._update) el._update(true); else if (el._render) el._render(); } });
    return ent.v;
  };
  // small gauges drawn beside a device: every state of an entity has its own look, unknown (?) and unavailable (cross) too
  // list: [kind, entity id, options]. battery {low}, wifi, volume (number entity), clock / film (timestamps), detect / chime / voice / play (on / off, its attribute status),
  // fault (icon) = nothing while the entity works, for what the drawing itself shows; link = the device: nothing while it answers
  // tamper, mains, comm (info sensor of ring-mqtt, {ac}), bypass, tone (selects), alarm (what set it off), timer (seconds), mic / talk (volumes), lock; {bad} = on is an alarm
  // box = a <g data-at="x y rows step">: the gauges are placed inside the drawing itself
  // --mc on the box: columns (of 5) that the configured gauges need. It depends on the configuration alone, so that the device never moves with a state
  // returns what it read, by kind: { value, low }
  const MARK = {
    battery: (v, k) => `<path d="M10 4.6V3h4v1.6" fill="none"/><rect x="7.5" y="4.6" width="9" height="15.4" rx="2" fill="none"/>${typeof v === 'number' ? `<rect x="9" y="${(18.5 - 12.4 * v / 100).toFixed(1)}" width="6" height="${(12.4 * v / 100).toFixed(1)}" rx=".8" fill="${k}" stroke="none"/>` : ''}${v === 0 ? '<path d="M12 8.4V13.2M12 16.6V16.7"/>' : ''}`, // the bolt of a charging battery is added below
    wifi: (v, k) => [0, 1, 2, 3].map((i) => `<rect x="${4 + i * 4.3}" y="${15.5 - i * 3.6}" width="3" height="${4 + i * 3.6}" rx="1" stroke="none" fill="${i < v ? k : '#4c545d'}"/>`).join(''),
    volume: (v, k) => `<path d="M3.5 9.6H6.4L10.4 6V18L6.4 14.4H3.5Z" fill="${k}"/>${v > 0 ? `<path d="M12.4 9.8Q13.6 12 12.4 14.2${v >= .4 ? 'M13.9 7.4Q16.3 12 13.9 16.6' : ''}" fill="none"/>` : v === 0 ? '<path d="M12.6 9.8L16 14.2M16 9.8L12.6 14.2"/>' : ''}` + BAR(v, k),
    clock: (v) => `<circle cx="12" cy="12" r="9" fill="none"/>${v}`,
    film: (v) => `<rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.4" fill="none"/><path d="M6 4.4V19.6M18 4.4V19.6" stroke-dasharray="1.6 1.9"/>${v}`,
    detect: (v, k) => `<path d="M3.4 12Q12 3.6 20.6 12Q12 20.4 3.4 12Z" fill="none"/><circle cx="12" cy="12" r="3" fill="${v === true ? k : 'none'}"/>`,
    chime: (v, k) => `<path d="M12 4.2C8.6 4.2 7.4 7 7.4 9.8V13.6L5.6 16.2H18.4L16.6 13.6V9.8C16.6 7 15.4 4.2 12 4.2ZM10.4 18.4A1.7 1.7 0 0 0 13.6 18.4" fill="${v === true ? k : 'none'}"/>`,
    voice: (v, k) => `<path d="M4 6.4Q4 4.6 5.8 4.6H18.2Q20 4.6 20 6.4V13.4Q20 15.2 18.2 15.2H11L7 19V15.2H5.8Q4 15.2 4 13.4Z" fill="${v === true ? k : 'none'}" fill-opacity=".45"/><path d="M8 8.4H16M8 11.4H13.4"/>`,
    play: (v, k) => `<circle cx="12" cy="12" r="8.2" fill="none"/><path d="M9.8 8L16 12L9.8 16Z" fill="${v === false || v == null ? 'none' : k}"/>`,
    motion: () => '<path d="M5.4 7.6Q2.8 12 5.4 16.4M8 9.4Q6.6 12 8 14.6M18.6 7.6Q21.2 12 18.6 16.4M16 9.4Q17.4 12 16 14.6" fill="none"/><circle cx="12" cy="12" r="1.8"/>',
    bell: () => '<circle cx="12" cy="12" r="8" fill="none"/><circle cx="12" cy="12" r="3.4"/>',
    lamp: () => '<path d="M9.4 16.2C9.4 13.6 6.8 12.8 6.8 9.4A5.2 5.2 0 0 1 17.2 9.4C17.2 12.8 14.6 13.6 14.6 16.2ZM9.8 19H14.2" fill="none"/>',
    siren: () => '<path d="M7.4 17V12.4A4.6 4.6 0 0 1 16.6 12.4V17ZM5.4 19.6H18.6M12 3.4V5.2M4.8 6.4L6.2 7.6M19.2 6.4L17.8 7.6" fill="none"/>',
    live: () => '<rect x="3.4" y="7" width="11.4" height="10" rx="2" fill="none"/><path d="M14.8 11L20.4 8V16L14.8 13" fill="none"/>',
    link: () => '<path d="M7.4 17.6A4 4 0 0 1 7.2 9.7A5.2 5.2 0 0 1 17 9.4A4.2 4.2 0 0 1 16.8 17.6Z" fill="none"/>',
    drop: () => '<path d="M12 4C15 8.4 17 11 17 14A5 5 0 0 1 7 14C7 11 9 8.4 12 4Z" fill="none"/>',
    frost: () => '<path d="M12 4V20M5 8L19 16M19 8L5 16" fill="none"/>',
    fumes: () => '<path d="M8 19Q4 15 8 11.5T8 4.5M13 19Q9 15 13 11.5T13 4.5M18 19Q14 15 18 11.5T18 4.5" fill="none"/>',
    co: () => '<circle cx="8.4" cy="12" r="4" fill="none"/><circle cx="16.6" cy="12" r="3" fill="none"/>',
    tamper: (v) => (v === true ? '<path d="M5 10.6V17Q5 19 7 19H17Q19 19 19 17V10.6M5 8.6L18.4 4M12 11V14.4M12 16.6V16.7" fill="none"/>' : '<rect x="5" y="6" width="14" height="13" rx="2" fill="none"/><path d="M5 9.6H19" fill="none"/>' + (v === false ? '<path d="M9 14L11.2 16.2L15.2 12.2" fill="none"/>' : '')),
    mains: (v) => `<path d="M9 3.4V8M15 3.4V8M6.4 8H17.6V11.4Q17.6 16.4 12 16.4T6.4 11.4ZM12 16.4V20.6"${v === true ? '' : ' fill="none"'}/>`,
    comm: () => '<path d="M6.4 6.4Q2.6 12 6.4 17.6M9.2 9Q7.4 12 9.2 15M17.6 6.4Q21.4 12 17.6 17.6M14.8 9Q16.6 12 14.8 15" fill="none"/><circle cx="12" cy="12" r="1.7"/>',
    bypass: (v) => '<path d="M12 3.6L19 6.2V11.6C19 16 16 19 12 20.6C8 19 5 16 5 11.6V6.2Z" fill="none"/>' + ({ never: '<path d="M8.6 12L11 14.4L15.4 9.8" fill="none"/>', faulted: '<path d="M12 3.6L19 6.2V11.6C19 16 16 19 12 20.6Z" stroke="none" opacity=".75"/>' }[v] || ''),
    tone: (v) => ({
      'ding dong': '<circle cx="7.6" cy="16.4" r="2.4"/><circle cx="16" cy="12.8" r="2.4"/><path d="M10 16.4V7.4M18.4 12.8V4" fill="none"/>', harp: '<path d="M7 4.6V19.4H18Q17.6 8.6 7 4.6M10.4 7.6V19M14 10.6V19" fill="none"/>', navi: '<path d="M12 3.6L14 10L20.4 12L14 14L12 20.4L10 14L3.6 12L10 10Z"/>',
      'wind chime': '<path d="M4.6 5.6H19.4M7 5.6V13M10.4 5.6V18M13.8 5.6V15.4M17.2 5.6V11" fill="none"/>', 'dinner bell': '<path d="M16.4 18.4H5L12 5.4L17.4 15.4M13 12.6L20 8.6" fill="none"/>', echo: '<circle cx="5.4" cy="12" r="1.4"/><path d="M8.8 8.6Q11 12 8.8 15.4M12.4 6.6Q16 12 12.4 17.4M16 4.8Q21 12 16 19.2" fill="none"/>',
      'ping pong': '<circle cx="9.6" cy="9.6" r="5.2"/><path d="M13.6 13.6L18.8 18.8" stroke-width="2.6"/><circle cx="18.4" cy="6.4" r="1.4" fill="none"/>', siren: '<path d="M7.4 17V12.4A4.6 4.6 0 0 1 16.6 12.4V17ZM5.4 19.6H18.6M12 3.4V5.2"/>', sonar: '<circle cx="12" cy="12" r="8" fill="none"/><circle cx="12" cy="12" r="4.2" fill="none"/><path d="M12 12L17.6 6.4" fill="none"/>', xylophone: '<path d="M6 5V19M10.2 7V17M14.4 9V15M18.6 10.6V13.4" stroke-width="2.6"/>',
    }[v] || '<circle cx="9" cy="16.6" r="2.8"/><path d="M11.8 16.6V5L17.4 7" fill="none"/>'),
    timer: (v, k) => `<path d="M9.6 3.4H14.4M12 3.4V5.4" fill="none"/><circle cx="12" cy="13" r="7.4" fill="none"/>${v > 0 ? `<path d="M12 13V5.6A7.4 7.4 0 ${v > .5 ? 1 : 0} 1 ${(12 + 7.4 * Math.sin(v * 6.28)).toFixed(1)} ${(13 - 7.4 * Math.cos(v * 6.28)).toFixed(1)}Z" stroke="none" fill="${k}"/>` : ''}`,
    unlock: () => MARK.lock(false),
    mode: (v, k) => '<path d="M12 3.2L19.4 5.9V11.6C19.4 16.2 16.4 19.4 12 21C7.6 19.4 4.6 16.2 4.6 11.6V5.9Z" fill="none"/>' + (v === 'off' ? '<path d="M9.2 9L14.8 14.6M14.8 9L9.2 14.6"/>' : v === 'home' ? '<circle cx="12" cy="8.4" r="1.5"/><path d="M10.2 11.4H13.8V15H13V18H11V15H10.2Z"/>' : v === 'away' ? '<circle cx="13.8" cy="7.6" r="1.4"/><path d="M8.6 11L11.4 9.6L13.4 11.4L15.8 11.8M12 11L10.6 14L13 15.4V18M10.6 14L9.6 16H7.6" fill="none"/>' : v === 'alarm' ? '<path d="M12 7.4V13M12 16V16.1"/>' : ''),
    lock: (v) => `<rect x="5.6" y="11" width="12.8" height="9" rx="2"${v === true ? '' : ' fill="none"'}/><path d="${v === false ? 'M8.2 11V7.4A3.8 3.8 0 0 1 15.4 5.8' : 'M8.2 11V8A3.8 3.8 0 0 1 15.8 8V11'}" fill="none"/>`,
    horn: () => '<path d="M7.4 16.4V12.4A4.6 4.6 0 0 1 16.6 12.4V16.4ZM5.4 19.4H18.6"/><path d="M12 3.4V5.2M4.6 6L6.2 7.4M19.4 6L17.8 7.4" fill="none"/>',
    police: () => '<path d="M12 3.6L18.8 6V11.6C18.8 16 16 19 12 20.6C8 19 5.2 16 5.2 11.6V6Z" fill="none"/><path d="M12 7.6L13.3 10.4L16.2 10.7L14 12.7L14.7 15.7L12 14.1L9.3 15.7L10 12.7L7.8 10.7L10.7 10.4Z"/>',
    fire: () => '<path d="M12 3.6C13 7.4 17.6 9.4 17.6 14.2A5.6 5.6 0 0 1 6.4 14.2C6.4 11.8 7.8 10.6 8.4 8.8C9.6 9.4 10.2 10.4 10.4 11.4C11.8 9.4 12.4 6.6 12 3.6Z"/>',
    chirps: () => '<circle cx="9" cy="16.6" r="2.8"/><path d="M11.8 16.6V5L17.4 7" fill="none"/>',
    dings: () => '<circle cx="9.4" cy="12" r="5.6" fill="none"/><circle cx="9.4" cy="12" r="2.2"/><path d="M17 8.4Q19 12 17 15.6M19.4 6.4Q22.4 12 19.4 17.6" fill="none"/>',
    moves: () => '<circle cx="9.6" cy="5.8" r="2"/><path d="M9.6 9V14L7 19M9.6 14L12.4 19M6.4 11.6L9.6 9.6L12.8 12M17 8.4Q19 12 17 15.6M19.4 6.4Q22.4 12 19.4 17.6" fill="none"/>',
    night: (v) => `<path d="M18.6 14.6A7.4 7.4 0 1 1 10.4 4.6A6 6 0 0 0 18.6 14.6Z"${v === true ? '' : ' fill="none"'}/>`,
    snooze: () => '<path d="M4.6 9.4H10.4L4.6 17H10.4M13.4 5H18.6L13.4 11.6H18.6" fill="none"/>',
    mic: (v, k) => `<rect x="6.2" y="4" width="6" height="9.6" rx="3"/><path d="M3.8 11Q3.8 16 9.2 16T14.6 11M9.2 16V19.6" fill="none"/>${v === 0 ? '<path d="M3.4 19L15 4.6"/>' : ''}` + BAR(v, k),
    talk: (v, k) => `<circle cx="9" cy="8" r="3.4"/><path d="M3.4 18.6Q3.4 13.4 9 13.4T14.6 18.6"/>${v === 0 ? '<path d="M3.4 19L15 4.6"/>' : ''}` + BAR(v, k),
    alarm: (v) => {
      const man = '<circle cx="9.6" cy="6.6" r="2.8"/><path d="M4.4 19V15.6Q4.4 11.4 9.6 11.4T14.8 15.6V19Z"/>', flame = '<path transform="translate(-2.6 0)" d="M12 3.6C13 7.4 17.6 9.4 17.6 14.2A5.6 5.6 0 0 1 6.4 14.2C6.4 11.8 7.8 10.6 8.4 8.8C9.6 9.4 10.2 10.4 10.4 11.4C11.8 9.4 12.4 6.6 12 3.6Z"/>';
      const co = '<circle cx="8" cy="12" r="4" fill="none"/><circle cx="16" cy="12" r="3" fill="none"/>', sure = '<path d="M15.6 7.4L17.6 9.4L21 5.4" fill="none" stroke="#fff"/>', fast = '<path d="M16.4 4.6L19 7.2L16.4 9.8M19 4.6L21.4 7.2L19 9.8" fill="none" stroke="#fff"/>';
      return { 'all-clear': '<path d="M12 3.6L19 6.2V11.6C19 16 16 19 12 20.6C8 19 5 16 5 11.6V6.2ZM8.6 12L11 14.4L15.4 9.8" fill="none"/>', 'entry-delay': '<path d="M5 20V4H13V20M10.4 12V12.1" fill="none"/><circle cx="17" cy="8" r="3.8" fill="none"/><path d="M17 6V8L18.4 9" fill="none"/>', 'burglar-alarm': man, 'user-verified-burglar-alarm': man + sure, 'burglar-accelerated-alarm': man + fast,
        'fire-alarm': flame, 'fire-accelerated-alarm': flame + fast, 'co-alarm': co, 'user-verified-co-or-fire-alarm': '<g transform="translate(-1 3) scale(.8)">' + flame + '</g><circle cx="17.6" cy="16" r="2.8" fill="none"/>' + sure, panic: '<circle cx="12" cy="12" r="5.6" fill="none"/><path d="M12 9V12.4M12 14.6V14.7M5 5L6.8 6.8M19 5L17.2 6.8M5 19L6.8 17.2M19 19L17.2 17.2" fill="none"/>' }[v] || '<circle cx="12" cy="12" r="7" fill="none"/>';
    },
  };
  const BAR = (v, k) => `<rect x="16.6" y="3.4" width="5" height="17.2" rx="1.4" stroke="none" fill="#4c545d"/>${v > 0 ? `<rect x="16.6" y="${(20.6 - 17.2 * v).toFixed(1)}" width="5" height="${(17.2 * v).toFixed(1)}" rx="1.3" stroke="none" fill="${k}"/>` : ''}`;
  // kinds that only show when their entity fails: last in the list, so that the gauges keep their places
  const FAULT = ['motion', 'bell', 'lamp', 'siren', 'live', 'link', 'drop', 'frost', 'fumes', 'co', 'unlock'];
  window.applianceMarks = (box, hass, list) => {
    const out = {}, OK = '#58d68d', GREY = '#8b949e', WARN = '#ffb02e', BAD = '#ff5a4d', at = box && box.dataset.at ? box.dataset.at.split(' ').map(Number) : null; let nth = 0;
    const html = list.filter((m) => m && m[1]).sort((a, b) => FAULT.includes(a[0]) - FAULT.includes(b[0])).map(([kind, id, o = {}]) => {
      const s = hass.states[id], raw = s ? String(s.state) : 'unavailable', gone = /^(unknown|unavailable)$/i.test(raw) ? raw.toLowerCase() : '', num = window.applianceNum(s || { state: raw });
      let v = null, k = GREY, slash = false, blink = false; const r = out[kind] = { value: NaN, low: false };
      if (FAULT.includes(kind)) { if (!gone || (gone === 'unknown' && /^event\./.test(id))) return ''; } // event unknown: nothing happened yet
      else if (gone) v = null;
      else if (kind === 'battery') {
        const bin = /^binary_sensor\./.test(id); r.low = bin ? raw === 'on' : num < (o.low ?? 20); r.value = bin ? NaN : num;
        v = bin ? (r.low ? 8 : 100) : Math.max(0, Math.min(100, num)); k = r.low ? BAD : v < 50 ? WARN : OK; blink = r.low; r.charging = !!o.charging;
      } else if (kind === 'wifi') {
        r.level = { very_poor: 1, poor: 2, good: 3, very_good: 4 }[raw.toLowerCase()]; r.value = num;
        v = r.level || (num < 0 ? 1 + [-75, -65, -50].filter((l) => num >= l).length : num >= 0 ? 1 + [25, 50, 75].filter((l) => num >= l).length : null); r.low = v !== null && v < 3; k = v === 1 ? BAD : r.low ? WARN : OK;
      } else if (kind === 'volume' || kind === 'mic' || kind === 'talk') { const max = Number(s.attributes.max) || (s.attributes.unit_of_measurement === '%' ? 100 : 11); r.value = num; v = isNaN(num) ? null : Math.max(0, Math.min(1, num / max)); k = v > 0 ? '#8ec5ff' : GREY; }
      else if (kind === 'clock' || kind === 'film') {
        const d = new Date(raw), hand = (a, l, w = 1.5) => `<path stroke-width="${w}" d="M12 12L${(12 + l * Math.sin(a)).toFixed(1)} ${(12 - l * Math.cos(a)).toFixed(1)}"/>`, m = d.getMinutes(), cat = String(s.attributes.category || '');
        if (!isNaN(d)) { k = '#d5dbe1'; v = hand((d.getHours() % 12 + m / 60) * Math.PI / 6, 4, 2.4) + hand(m * Math.PI / 30, kind === 'film' ? 5.6 : 7) + (kind === 'film' ? `<circle cx="18.6" cy="6" r="2.4" fill="${BAD}" stroke="none"/>` : cat ? `<circle cx="18.6" cy="5.6" r="2.6" fill="${{ ding: '#35b4ff', motion: WARN }[cat] || '#fff'}" stroke="none"/>` : ''); }
      } else if (kind === 'timer') { r.value = num; v = num > 0 ? Math.max(.05, Math.min(.999, Math.log(1 + num * 1000 / (o.max || 32768)) / 6.91)) : 0; k = v ? '#8ec5ff' : GREY; slash = !v; }
      else if (kind === 'bypass') { v = raw.toLowerCase(); k = v === 'never' ? OK : v === 'faulted' ? WARN : BAD; slash = v === 'always'; }
      else if (kind === 'tone') { v = raw.toLowerCase(); slash = v === 'disabled'; k = slash ? GREY : '#d3b5ff'; }
      else if (kind === 'alarm') { v = raw.toLowerCase(); k = v === 'all-clear' ? OK : v === 'entry-delay' ? WARN : BAD; blink = k !== OK; }
      else if (kind === 'mode') { v = o.v; k = o.v === 'off' ? '#4cc3ee' : BAD; blink = !!o.wait || o.v === 'alarm'; }
      else if (kind === 'lock') { v = raw === 'locked'; k = v ? OK : WARN; }
      else if (kind === 'mains' || kind === 'comm') { const a = s.attributes; v = /^(ok|on|online|connected)$/i.test(String(a[kind === 'mains' ? 'acStatus' : 'commStatus'] ?? raw)); r.value = v; k = v ? OK : BAD; slash = blink = !v; }
      else if (o.bad || kind === 'tamper') { v = r.value = /^(on|true|1|tamper)$/i.test(raw); k = v ? BAD : kind === 'tamper' ? OK : GREY; blink = v; }
      else { // on / off
        const on = /^(on|true|yes|1)$/i.test(raw), stt = String(s.attributes.status || ''); r.value = on; v = on; k = stt === 'failed' ? BAD : stt === 'activating' ? WARN : on ? OK : GREY; slash = !on && kind !== 'play'; blink = stt === 'activating'; if (stt === 'failed' || stt === 'activating') v = stt;
      }
      const c = gone ? '#6d757e' : k, mark = MARK[kind](v ?? (kind === 'clock' || kind === 'film' ? '' : null), c) + (r.charging ? '<path d="M14 4.6L7.2 13.4H11.4L10 19.6L16.8 10.4H12.6Z" stroke="#12161c" stroke-width=".9" fill="#fff"/>' : '');
      const n = nth++;
      return `<svg class="mark${blink ? ' blink' : ''}${gone || k === WARN || k === BAD ? ' hot' : ''}" data-m="${kind}"${at ? ` x="${at[0] - Math.floor(n / at[2]) * at[3]}" y="${at[1] + n % at[2] * at[3]}" width="${at[3] - 3}" height="${at[3] - 3}"` : ''} viewBox="0 0 24 24" aria-hidden="true"><rect x=".6" y=".6" width="22.8" height="22.8" rx="6" fill="#12161c" fill-opacity=".86" stroke="${gone === 'unavailable' ? BAD : gone ? WARN : '#39414a'}" stroke-width=".9"/><g stroke="${c}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="${c}"${gone ? ' opacity=".75"' : ''}>${mark}${slash ? '<path d="M4.4 19.6L19.6 4.4" stroke="#12161c" stroke-width="4"/><path d="M4.4 19.6L19.6 4.4"/>' : ''}</g>${gone === 'unavailable' ? `<path d="M5 5L19 19M19 5L5 19" stroke="${BAD}" stroke-width="2.2" stroke-linecap="round"/>` : gone ? `<circle cx="16.8" cy="16.8" r="6.4" fill="#12161c"/><path d="M14.6 15A2.3 2.3 0 1 1 17.9 17.1Q16.8 17.6 16.8 18.7M16.8 21V21.1" fill="none" stroke="${WARN}" stroke-width="1.7" stroke-linecap="round"/>` : ''}</svg>`;
    }).join('');
    if (box) box.parentNode.style.setProperty('--mc', Math.ceil(list.filter((m) => m && m[1] && !FAULT.includes(m[0])).length / (at ? at[2] : 5)));
    if (box && box._sig !== html) { box._sig = html; box.innerHTML = html; }
    return out;
  };
  /* Ring accessories (models ring_… of the alarm, sensor, smoke, leak, gateway, switch and light cards): what their drawings share. Each card keeps its own
   * models: { n: name, f: [finishes, the first one is the default], draw: (F, S) => svg }, F = colours of the finish, S = shapes below. The picture is 240 x 200
   * in every state, device centred on (120, 100) and moved left by the columns of gauges that the configuration asks for: nothing moves with a state. */
  window.applianceRing = (() => {
    // face from a to b, edge, ink = the word on the body
    const FIN = { white: ['White', { a: '#ffffff', b: '#e6e9eb', edge: '#bfc5ca', ink: '#a5acb2' }], black: ['Black', { a: '#48494c', b: '#242527', edge: '#0f1011', ink: '#8b8d90' }], dark_grey: ['Dark Grey', { a: '#6b6e71', b: '#4b4e51', edge: '#313335', ink: '#a2a5a8' }], blue: ['Blue', { a: '#2a9bdc', b: '#1880bd', edge: '#0f5f90', ink: '#ffffff' }] };
    const S = {
      // the wordmark as thin round strokes, from the photos: x-height 10, width 25.4, baseline at y = 10; t = transform
      logo: (c, t, w = 1.05) => `<path d="M0 10V3.6Q0 0 3.8 0M7 .2V10M10 10V3.4Q10 0 13 0T16 3.4V10M25.4 3.4Q25.4 0 22.4 0T19.4 3.4V6.6Q19.4 10 22.4 10T25.4 6.6M25.4 3.4V10.2Q25.4 13.6 22 13.6H20.6" transform="${t}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="7" cy="-3" r="${w * .72}" transform="${t}" fill="${c}"/>`,
      waves: (cx, cy, r, c = '', ry = r) => [0, 1, 2].map((i) => `<ellipse class="rk-w w${i} ${c}" cx="${cx}" cy="${cy}" rx="${r}" ry="${ry}" style="transform-origin:${cx}px ${cy}px"/>`).join(''),
      // round housing of the Flood & Freeze Sensor and the Smoke & CO Listener (75 mm), straight on its face: domed rim, flat disc of .63, name, light ring below it
      puck: (cx, cy, r, F) => { const s = r * .015, c = (k, a) => `<circle cx="${cx}" cy="${cy}" r="${r * k}" ${a}/>`; return `<defs><filter id="rkps" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><radialGradient id="rkpb" gradientUnits="userSpaceOnUse" cx="${cx - r * .2}" cy="${cy - r * .26}" r="${r * 1.32}"><stop offset="0" stop-color="#fff"/><stop offset=".48" stop-color="#fafbfb"/><stop offset=".7" stop-color="#edeff1"/><stop offset=".88" stop-color="#d6dbdf"/><stop offset="1" stop-color="#bac1c7"/></radialGradient><linearGradient id="rkpf" x1=".2" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eff1f3"/></linearGradient><linearGradient id="rkpg" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#b9c0c6"/><stop offset="1" stop-color="#dfe3e6"/></linearGradient></defs>
        ${c(1, 'fill="#000" opacity=".4" filter="url(#rkps)" transform="translate(1.5 5)"')}${c(1, `fill="${F.edge}" transform="translate(0 1.4)"`)}${c(1, `fill="url(#rkpb)" stroke="${F.edge}" stroke-width=".6"`)}<path d="M${cx - r * .93} ${cy - r * .16}A${r * .945} ${r * .945} 0 0 1 ${cx + r * .3} ${cy - r * .896}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>${c(.642, 'fill="none" stroke="#fff" stroke-width="1.2"')}${c(.63, 'fill="url(#rkpf)" stroke="url(#rkpg)" stroke-width="1"')}
        ${S.logo(F.ink, `translate(${cx - 12.7 * s} ${cy - r * .12 - 5 * s}) scale(${s})`, 1.15)}<circle class="rk-lg" cx="${cx}" cy="${cy + r * .25}" r="${r * .172}"/><circle class="rk-lamp" cx="${cx}" cy="${cy + r * .25}" r="${r * .172}"/>`; },
      halo: (cx, cy, rx, ry = rx) => `<ellipse class="rk-halo" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#rkhalo)"/>`,
    };
    const fin = (M, id) => (M.f.includes(id) ? id : M.f[0]);
    return {
      logo: S.logo,
      // one line for the name and the badge: a longer badge must not make the card higher
      // room for a message that only some states show (two lines), so that the card keeps its height
      note: '.alert,.alert.on{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;height:32px;line-height:15px}.offline .alert.on{display:flex;box-sizing:border-box;padding-block:0;margin-top:2px;height:32px;line-height:14px}.offline .alert span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}',
      css: `.head{flex-wrap:nowrap}.title{display:block;min-width:0;white-space:nowrap;text-overflow:ellipsis}.badge{flex:0 0 auto;max-width:70%;overflow:hidden;text-overflow:ellipsis}.rk-dev{transform:translateX(calc(var(--mc,0) * -14px))}svg .mark{margin:0;max-width:none;width:24px;height:24px;border-radius:0;cursor:inherit;filter:none}.mark.blink{animation:rkblink 1.2s infinite}
.rkv{text-rendering:geometricPrecision}.rk-w,.rk-halo{opacity:0;transition:opacity .3s}.rk-w{fill:none;stroke:var(--rk-c,#35b4ff);stroke-width:2.4}.rkr .rk-w{stroke-width:1.7}.rk-w.w1{animation-delay:-.5s!important}.rk-w.w2{animation-delay:-1s!important}
.rkv .mark{opacity:.72}.rkv .mark.hot{opacity:1}.rkv .mark path[stroke='#fff']{stroke-width:3.6}
.unknown .rk-dev,.unavailable .rk-dev{filter:grayscale(1) opacity(.6)}.unavailable svg.rkv,.unavailable svg .mark{filter:none}
.noanim .rkv,.noanim .rkv *{animation:none!important;transition:none!important}@media (prefers-reduced-motion:reduce){.rkv,.rkv *{animation:none!important;transition:none!important}}
@keyframes rkblink{50%{opacity:.35}}@keyframes rkwave{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.55)}}@keyframes rkspin{to{transform:rotate(360deg)}}@keyframes rkpulse{50%{opacity:.35}}`,
      defs: (F) => `<defs><linearGradient id="rkface" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="${F.a}"/><stop offset="1" stop-color="${F.b}"/></linearGradient><radialGradient id="rkhalo"><stop offset="0" stop-color="var(--rk-c,#35b4ff)" stop-opacity=".75"/><stop offset="1" stop-color="var(--rk-c,#35b4ff)" stop-opacity="0"/></radialGradient></defs>`,
      svg(label, M, finish, cls = '') { const F = FIN[fin(M, finish)][1]; return `<svg class="rkv${cls}${M.cls ? ' ' + M.cls : ''}" viewBox="0 0 240 200" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}">${this.defs(F)}<g class="rk-dev">${M.draw(F, S)}</g><g class="marks" data-at="${M.at || '221 5 10 19'}"></g></svg>`; },
      draw(M, finish) { const F = FIN[fin(M, finish)][1]; return this.defs(F) + M.draw(F, S); },
      // the rest of what ring-mqtt says about a device, from its info sensor: charging battery
      battery: (hass, c) => ({ low: Number(c.battery_low) || 20, charging: ((hass.states[c.entity_info] || {}).attributes || {}).batteryStatus === 'charging' }),
      models: (RG) => Object.entries(RG).map(([value, m]) => ({ value, label: 'Ring ' + m.n })),
      finish: (RG, c) => (RG[c.model] && RG[c.model].f.length > 1 ? [{ name: 'finish', default: RG[c.model].f[0], selector: { select: { mode: 'dropdown', options: RG[c.model].f.map((value) => ({ value, label: FIN[value][0] })) } } }] : []),
      // editor fields of the optional entities (names without entity_) and their labels: ring_… in the editor section of the translations
      fields: (names) => names.split(' ').map((n) => ({ name: 'entity_' + n, selector: { entity: { domain: { info: 'sensor', alarm_kind: 'sensor', signal: 'sensor', volume: 'number', duration: 'number', bypass: 'select', chirp: 'select', chirps: 'switch', siren_state: 'switch', panic_police: 'switch', panic_fire: 'switch', 2: ['switch', 'light'] }[n] || 'binary_sensor' } } })),
      label: (name, own) => (own && name === 'model' ? 'door_model' : own && name === 'entity_battery' ? 'ring_entity_battery' : /^(finish|entity_(tamper|info|alarm_kind|signal|volume|duration|bypass|chirps?|siren_state|panic_\w+|motion|freeze|2))$/.test(name) ? 'ring_' + name : name),
    };
  })();
  window.applianceChanged = (el, hass, cfg, ttl = 30000) => {
    const p = el._applianceSeen, now = Date.now();
    if (window.applianceMenuOpen(el)) return false; // menu d'une tuile ouvert : la carte est redessinée à sa fermeture (#1067)
    if (el && el.hasAttribute && el.hasAttribute('tiles-pos')) Promise.resolve().then(() => window.applianceTilePos && window.applianceTilePos(el)); // tiles_position : réapplique après un rendu
    if (el && el.hasAttribute && el.hasAttribute('no-tiles')) Promise.resolve().then(() => window.applianceNoTiles && window.applianceNoTiles(el)); // show_tiles: false : réapplique après un rendu
    if (!p || p.cfg !== cfg) el._applianceIds = [...idsOf(cfg)];
    const set = hass ? settings(hass) : '';
    const due = ttl > 0 && p && now - p.at >= ttl;
    const changed = !p || !hass || p.cfg !== cfg || due || p.set !== set || p.hass.entities !== hass.entities
      || el._applianceIds.some((i) => p.hass.states[i] !== hass.states[i]);
    if (changed && hass) el._applianceSeen = { hass, set, cfg, at: now };
    // extra_tiles pour toutes les cartes autonomes : ajoutées après le rendu de la carte (microtâche) dans sa grille .tiles, ou .stats marquée data-xt (#1067),
    // à chaque changement, ou si un rendu complet de la grille les a effacées
    // (config de la carte : celle passée ici, ou el._c quand la carte passe une liste d'entités suivies à la place)
    const xc = cfg && Array.isArray(cfg.extra_tiles) ? cfg : el && el._c && Array.isArray(el._c.extra_tiles) ? el._c : el && el._config && Array.isArray(el._config.extra_tiles) ? el._config : null;
    if (hass && xc && xc.extra_tiles.length && !el._acOwnExtra) {
      Promise.resolve().then(() => {
        const box = el.shadowRoot && (el.shadowRoot.querySelector('.tiles') || el.shadowRoot.querySelector('.stats[data-xt]'));
        if (box && (changed || !box.querySelector('.extra'))) window.applianceExtraTiles(el, box, xc.extra_tiles, el._hass || hass, xc);
      });
    }
    // tile_sort : réordonne les tuiles après leur rendu et l'ajout des extra_tiles (deux microtâches : l'ajout des extra_tiles passe en premier)
    const sc = cfg && Array.isArray(cfg.tile_sort) ? cfg : el && el._c && Array.isArray(el._c.tile_sort) ? el._c : null;
    if (hass && sc && !el._acOwnExtra) Promise.resolve().then(() => Promise.resolve().then(() => window.applianceTileSort(el, sc.tile_sort)));
    // extra_controls (#1027) : commandes ajoutées après le rendu de la carte (microtâche), sous ses tuiles ; retirées si l'option disparaît
    const cc = [cfg, el && el._c, el && el._config].find((x) => x && Array.isArray(x.extra_controls)) || null;
    if (hass && (cc || el._acXc)) Promise.resolve().then(() => window.applianceExtraControls(el, cc, el._hass || hass));
    return changed;
  };
  // extra_controls (#1027) : liste { entity, name, icon, visible, confirm } de commandes compactes, même forme que extra_tiles.
  // La commande dépend du domaine : pastille marche / arrêt, menu, − valeur +, bouton d'action. Entité absente ou indisponible : masquée
  // (« unknown » aussi, sauf pour les boutons, scènes et scripts : un bouton jamais pressé est « unknown »).
  // visible: { entity, state } (state : valeur ou liste ; state_not pour l'inverse ; liste de conditions = toutes vraies).
  // confirm: true → pastille et bouton : 2e clic dans les 4 s, comme le bouton marche ; menu et valeur : fenêtre Annuler / OK (applianceConfirm).
  // control: slider → un nombre se règle avec un curseur sur toute la largeur ; la valeur part au relâchement (#1135).
  // extra_controls_collapsed: true → tout est replié sur une ligne « Réglages » qui résume ce qui est actif ; un clic déplie.
  const XC_T = {"en":{"settings":"Settings","confirm":"Tap again to confirm","decrease":"Decrease","increase":"Increase"},"cs":{"settings":"Nastavení","confirm":"Klepněte znovu pro potvrzení","decrease":"Snížit","increase":"Zvýšit"},"da":{"settings":"Indstillinger","confirm":"Tryk igen for at bekræfte","decrease":"Sænk","increase":"Øg"},"de":{"settings":"Einstellungen","confirm":"Zum Bestätigen erneut tippen","decrease":"Verringern","increase":"Erhöhen"},"es":{"settings":"Ajustes","confirm":"Toca de nuevo para confirmar","decrease":"Disminuir","increase":"Aumentar"},"fr":{"settings":"Réglages","confirm":"Touchez encore pour confirmer","decrease":"Diminuer","increase":"Augmenter"},"hu":{"settings":"Beállítások","confirm":"Koppintson újra a megerősítéshez","decrease":"Csökkentés","increase":"Növelés"},"it":{"settings":"Impostazioni","confirm":"Tocca di nuovo per confermare","decrease":"Diminuisci","increase":"Aumenta"},"nb":{"settings":"Innstillinger","confirm":"Trykk igjen for å bekrefte","decrease":"Reduser","increase":"Øk"},"nl":{"settings":"Instellingen","confirm":"Tik nogmaals om te bevestigen","decrease":"Verlagen","increase":"Verhogen"},"pl":{"settings":"Ustawienia","confirm":"Stuknij ponownie, aby potwierdzić","decrease":"Zmniejsz","increase":"Zwiększ"},"pt-BR":{"settings":"Configurações","confirm":"Toque novamente para confirmar","decrease":"Diminuir","increase":"Aumentar"},"pt-PT":{"settings":"Definições","confirm":"Toque novamente para confirmar","decrease":"Diminuir","increase":"Aumentar"},"ro":{"settings":"Setări","confirm":"Atinge din nou pentru a confirma","decrease":"Micșorează","increase":"Mărește"},"ru":{"settings":"Настройки","confirm":"Нажмите ещё раз для подтверждения","decrease":"Уменьшить","increase":"Увеличить"},"sr":{"settings":"Подешавања","confirm":"Додирните поново да бисте потврдили","decrease":"Смањи","increase":"Повећај"},"sr-Latn":{"settings":"Podešavanja","confirm":"Dodirnite ponovo da biste potvrdili","decrease":"Smanji","increase":"Povećaj"},"sv":{"settings":"Inställningar","confirm":"Tryck igen för att bekräfta","decrease":"Minska","increase":"Öka"},"tr":{"settings":"Ayarlar","confirm":"Onaylamak için tekrar dokunun","decrease":"Azalt","increase":"Artır"},"uk":{"settings":"Налаштування","confirm":"Торкніться ще раз для підтвердження","decrease":"Зменшити","increase":"Збільшити"}};
  const XC_KIND = { switch: 'pill', input_boolean: 'pill', light: 'pill', fan: 'pill', select: 'select', input_select: 'select',
    number: 'number', input_number: 'number', button: 'button', input_button: 'button', script: 'button', scene: 'button' };
  const XC_ICON = { switch: 'mdi:toggle-switch-variant', input_boolean: 'mdi:toggle-switch-variant', light: 'mdi:lightbulb', fan: 'mdi:fan',
    select: 'mdi:format-list-bulleted', input_select: 'mdi:format-list-bulleted', number: 'mdi:ray-vertex', input_number: 'mdi:ray-vertex',
    button: 'mdi:gesture-tap-button', input_button: 'mdi:gesture-tap-button', script: 'mdi:script-text-play', scene: 'mdi:palette' };
  const XC_CSS = `
.ac-xc{grid-column:1/-1;margin-top:8px;display:flex;flex-direction:column;gap:6px;min-width:0;cursor:default}
.ac-xc .xc-body{display:flex;flex-wrap:wrap;gap:6px}
.ac-xc .xc{box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;min-height:32px;max-width:100%;min-width:0;padding:0 11px;border-radius:16px;border:0;
  background:var(--ac-tile-bg,rgba(127,127,127,.09));color:var(--primary-text-color);font:500 12.5px/1.2 var(--paper-font-body1_-_font-family,inherit);cursor:pointer}
.ac-xc .xc ha-icon{--mdc-icon-size:17px;flex:none;color:var(--secondary-text-color)}
.ac-xc .xc>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.ac-xc .xc:focus-visible,.ac-xc select:focus-visible,.ac-xc .xc-head:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}
.ac-xc .xc-pill.on{background:color-mix(in srgb,var(--ac-xc-on,var(--primary-color,#03a9f4)) 22%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ac-xc-on,var(--primary-color,#03a9f4)) 55%,transparent)}
.ac-xc .xc-pill.on ha-icon{color:var(--ac-xc-on,var(--primary-color,#03a9f4))}
.ac-xc .xc-btn{box-shadow:inset 0 0 0 1px rgba(127,127,127,.35);background:transparent}
.ac-xc .xc-btn:active,.ac-xc .xc-pill:active{transform:scale(.97)}
.ac-xc .xc.armed{background:var(--ac-alert,var(--error-color,#db4437));color:#fff;box-shadow:none;animation:ac-xc-pulse 1s ease-in-out infinite}
.ac-xc .xc.armed ha-icon{color:#fff}
@keyframes ac-xc-pulse{50%{opacity:.75}}
.ac-xc .xc-sel{cursor:default;padding-right:4px}
.ac-xc select{min-width:0;max-width:150px;height:26px;padding:0 4px;border:0;border-radius:8px;font:600 12.5px/1.2 inherit;color:var(--primary-text-color);
  background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);cursor:pointer;color-scheme:light dark}
.ac-xc option{color:var(--primary-text-color);background:var(--card-background-color,#fff)}
.ac-xc .xc-num{cursor:default;padding:0 3px 0 11px}
.ac-xc .xc-num b{font-weight:600;white-space:nowrap;min-width:3ch;text-align:center;font-variant-numeric:tabular-nums}
.ac-xc .xc-num small{font-size:11px;font-weight:500;color:var(--secondary-text-color);margin-left:1px}
.ac-xc .xc-num button{flex:none;width:26px;height:26px;border:0;border-radius:50%;padding:0;font:600 16px/1 inherit;color:var(--primary-text-color);
  background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);cursor:pointer}
.ac-xc .xc-num button:disabled{opacity:.35;cursor:not-allowed}
.ac-xc .xc-rng{display:flex;flex:1 1 100%;cursor:default;gap:8px}
.ac-xc .xc-rng>span{flex:0 1 auto;max-width:45%}
.ac-xc .xc-rng input{flex:1 1 60px;min-width:60px;height:28px;margin:0;accent-color:var(--ac-xc-on,var(--primary-color,#03a9f4));cursor:pointer;touch-action:pan-y}
.ac-xc .xc-rng b{flex:none;font-weight:600;white-space:nowrap;min-width:5ch;text-align:end;font-variant-numeric:tabular-nums}
.ac-xc .xc-rng small{font-size:11px;font-weight:500;color:var(--secondary-text-color);margin-left:1px}
.ac-xc .xc-head{display:flex;align-items:center;gap:6px;width:100%;min-height:32px;padding:0 10px;border:0;border-radius:10px;
  background:var(--ac-tile-bg,rgba(127,127,127,.09));color:var(--primary-text-color);font:600 12.5px/1.2 var(--paper-font-body1_-_font-family,inherit);cursor:pointer;text-align:start}
.ac-xc .xc-head ha-icon{--mdc-icon-size:17px;flex:none;color:var(--secondary-text-color)}
.ac-xc .xc-head .sum{flex:1;min-width:0;font-weight:400;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ac-xc .xc-head .chev{transition:transform .2s}
.ac-xc .xc-head[aria-expanded="true"] .chev{transform:rotate(180deg)}
@media (prefers-reduced-motion:reduce){.ac-xc .xc.armed{animation:none}}`;
  const xcCond = (hass, v) => {
    if (Array.isArray(v)) return v.every((x) => xcCond(hass, x));
    if (!v || typeof v !== 'object' || !v.entity) return true;
    const s = hass.states[v.entity]; if (!s) return false;
    const cur = String(s.state), has = (w) => [].concat(w).map(String).includes(cur);
    return (v.state == null || has(v.state)) && (v.state_not == null || !has(v.state_not));
  };
  const xcDec = (step) => { const s = String(step); return s.includes('.') ? s.split('.')[1].length : 0; };
  window.applianceExtraControls = (el, cfg, hass) => {
    const root = el && el.shadowRoot; if (!root) return;
    let box = root.querySelector('.ac-xc');
    const list = cfg && Array.isArray(cfg.extra_controls) ? cfg.extra_controls : [];
    el._acXc = list.length ? { cfg, hass } : null;
    // i : rang dans la liste de la configuration (repris au clic par xcItem)
    const items = hass ? list.map((it, i) => ({ it: typeof it === 'string' ? { entity: it } : it, i })).filter(({ it }) => it && typeof it.entity === 'string').map(({ it, i }) => {
      const d = it.entity.split('.')[0], st = hass.states[it.entity];
      return { it, i, d, st, kind: XC_KIND[d] };
    }).filter((x) => x.kind && x.st && x.st.state !== 'unavailable' && (x.kind === 'button' || x.st.state !== 'unknown') && xcCond(hass, x.it.visible)) : [];
    if (!items.length) { if (box) box.remove(); el._acXcSig = null; return; }
    if (!root.querySelector('style[data-acxc]')) { const s = document.createElement('style'); s.dataset.acxc = ''; s.textContent = XC_CSS; root.appendChild(s); }
    // sous la grille de tuiles (cartes de base : .stats), sinon en bas de la carte
    const anchor = root.querySelector('.tiles, .stats'), card = root.querySelector('ha-card');
    const fresh = !box;
    if (fresh) {
      box = document.createElement('div'); box.className = 'ac-xc';
      // les clics restent dans la zone (pas d'action de la carte, pas d'appui long)
      ['click', 'pointerdown', 'keydown', 'mousedown', 'touchstart'].forEach((t) => box.addEventListener(t, (ev) => ev.stopPropagation(), { passive: true }));
      box.addEventListener('click', (ev) => window.__acXcClick(el, ev));
      box.addEventListener('change', (ev) => window.__acXcChange(el, ev));
      box.addEventListener('input', (ev) => {
        const s = ev.target; if (!s || s.type !== 'range') return;
        el._acXcDrag = Date.now();
        const o = s.parentElement.querySelector('b i'), n = xcDec(s.step), x = el._hass || hass, cf = el._acXc && el._acXc.cfg;
        if (o) o.textContent = Number(s.value).toLocaleString(window.applianceLocale(cf, x), { minimumFractionDigits: n, maximumFractionDigits: n });
      });
      box.addEventListener('pointercancel', () => { el._acXcDrag = 0; xcRedraw(el); });
    }
    if (anchor && anchor.parentElement) { if (anchor.nextElementSibling !== box) anchor.after(box); }
    else if (card) { if (box.parentElement !== card) card.appendChild(box); }
    else if (box.parentNode !== root) root.appendChild(box);
    const now = Date.now(), arm = el._acXcArm && el._acXcArm.until > now ? el._acXcArm.i : -1, pend = el._acXcPend || (el._acXcPend = {});
    const L = XC_T[window.applianceLang(XC_T, cfg, hass)] || XC_T.en, tx = (k) => L[k] ?? XC_T.en[k] ?? k;
    const loc = window.applianceLocale(cfg, hass), esc = escA, collapsed = cfg.extra_controls_collapsed === true, open = !collapsed || !!el._acXcOpen;
    const fmtSt = (st, v) => { try { return hass.formatEntityState ? hass.formatEntityState(st, v) : String(v ?? st.state); } catch (e) { return String(v ?? st.state); } };
    const sig = JSON.stringify([list, collapsed, open, arm, tx('settings'), loc, items.map((x) => [x.st.state, x.st.last_updated, pend[x.it.entity]])]);
    if (!fresh && sig === el._acXcSig) return;
    if (!fresh && el._acXcDrag > now - 8000) return; // curseur tenu par l'utilisateur : ne pas le redessiner sous son doigt
    const foc = root.activeElement && box.contains(root.activeElement) && root.activeElement.type === 'range' ? root.activeElement.dataset.i : null;
    el._acXcSig = sig;
    const sum = [], html = items.map(({ it, i, d, st, kind }) => {
      const a = st.attributes || {}, name = esc(it.name || a.friendly_name || it.entity), ic = esc(it.icon || a.icon || XC_ICON[d]);
      const armed = arm === i, icon = `<ha-icon icon="${armed ? 'mdi:alert' : ic}"></ha-icon>`, label = armed ? esc(tx('confirm')) : name;
      if (kind === 'pill') {
        const on = st.state === 'on';
        if (on) sum.push(it.name || a.friendly_name || it.entity);
        return `<button type="button" class="xc xc-pill${on ? ' on' : ''}${armed ? ' armed' : ''}" data-i="${i}" aria-pressed="${on}" title="${name}">${icon}<span>${label}</span></button>`;
      }
      if (kind === 'button') return `<button type="button" class="xc xc-btn${armed ? ' armed' : ''}" data-i="${i}" title="${name}">${icon}<span>${label}</span></button>`;
      if (kind === 'select') {
        // choix en attente affiché tant que Home Assistant n'a pas suivi
        const opts = Array.isArray(a.options) ? a.options : [], p = pend[it.entity], cur = p && p.t > now - 5000 && p.v !== st.state ? p.v : st.state;
        sum.push(fmtSt(st, cur));
        return `<label class="xc xc-sel" title="${name}">${icon}<span>${name}</span><select data-i="${i}" aria-label="${name}">${(opts.includes(cur) ? opts : [cur, ...opts])
          .map((o) => `<option value="${esc(o)}"${o === cur ? ' selected' : ''}>${esc(fmtSt(st, o))}</option>`).join('')}</select></label>`;
      }
      // number : − valeur + (valeur en attente affichée tant que Home Assistant n'a pas suivi)
      const min = Number(a.min ?? 0), max = Number(a.max ?? 100), step = Number(a.step) > 0 ? Number(a.step) : 1, p = pend[it.entity];
      const v = p && p.t > now - 5000 && Number(st.state) !== p.v ? p.v : Number(st.state), unit = a.unit_of_measurement || '';
      const txt = Number.isFinite(v) ? v.toLocaleString(loc, { minimumFractionDigits: xcDec(step), maximumFractionDigits: xcDec(step) }) : esc(st.state);
      sum.push(`${it.name || a.friendly_name || it.entity} ${txt}${unit ? ` ${unit}` : ''}`);
      if (it.control === 'slider' && Number.isFinite(v)) return `<label class="xc xc-rng" title="${name}">${icon}<span>${name}</span><input type="range" data-i="${i}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${name}" aria-valuetext="${txt}${unit ? ` ${esc(unit)}` : ''}"><b><i style="font-style:normal">${txt}</i>${unit ? `<small>${esc(unit)}</small>` : ''}</b></label>`;
      return `<div class="xc xc-num" title="${name}">${icon}<span>${name}</span><button type="button" data-i="${i}" data-d="-1" aria-label="${esc(tx('decrease'))} ${name}"${v <= min ? ' disabled' : ''}>−</button>`
        + `<b>${txt}${unit ? `<small>${esc(unit)}</small>` : ''}</b><button type="button" data-i="${i}" data-d="1" aria-label="${esc(tx('increase'))} ${name}"${v >= max ? ' disabled' : ''}>+</button></div>`;
    }).join('');
    const head = collapsed ? `<button type="button" class="xc-head" data-x="toggle" aria-expanded="${open}"><ha-icon icon="mdi:tune-variant"></ha-icon><span>${esc(tx('settings'))}</span>`
      + `<span class="sum">${esc(sum.join(' · '))}</span><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></button>` : '';
    box.innerHTML = head + (open ? `<div class="xc-body">${html}</div>` : '');
    if (foc != null) { const f = box.querySelector(`input[data-i="${foc}"]`); if (f) f.focus({ preventScroll: true }); } // réglage au clavier : garde le curseur actif
  };
  // redessine les commandes (armement terminé, choix annulé…)
  const xcRedraw = (el) => { el._acXcSig = null; if (el._acXc) window.applianceExtraControls(el, el._acXc.cfg, el._hass || el._acXc.hass); };
  const xcItem = (el, i) => { const l = el._acXc && el._acXc.cfg && el._acXc.cfg.extra_controls, it = l && l[i]; return typeof it === 'string' ? { entity: it } : it; };
  window.__acXcClick = (el, ev) => {
    const t = ev.target.closest && ev.target.closest('button'); if (!t || t.disabled) return;
    if (t.dataset.x === 'toggle') { el._acXcOpen = !el._acXcOpen; xcRedraw(el); return; }
    const i = Number(t.dataset.i), it = xcItem(el, i), hass = el._hass || (el._acXc && el._acXc.hass);
    if (!it || !hass) return;
    const id = it.entity, d = id.split('.')[0], st = hass.states[id];
    if (t.dataset.d) {
      // − / + : pas de l'entité, bornes min / max ; confirm → fenêtre Annuler / OK
      const a = (st && st.attributes) || {}, step = Number(a.step) > 0 ? Number(a.step) : 1, p = (el._acXcPend || {})[id];
      const cur = p && p.t > Date.now() - 5000 ? p.v : Number(st && st.state), n = xcDec(step);
      if (!Number.isFinite(cur)) return;
      const v = Number(Math.min(Number(a.max ?? 100), Math.max(Number(a.min ?? 0), cur + Number(t.dataset.d) * step)).toFixed(n));
      const run = () => { (el._acXcPend || (el._acXcPend = {}))[id] = { v, t: Date.now() }; hass.callService(d, 'set_value', { entity_id: id, value: v }); xcRedraw(el); };
      if (it.confirm === true) window.applianceConfirm(el, { action: 'toggle', confirmation: true }, run); else run();
      return;
    }
    // pastille, bouton : confirm → 1er clic arme (4 s), 2e clic agit, comme le bouton marche des cartes
    if (it.confirm === true && !(el._acXcArm && el._acXcArm.i === i && el._acXcArm.until > Date.now())) {
      el._acXcArm = { i, until: Date.now() + 4000 };
      clearTimeout(el._acXcTimer); el._acXcTimer = setTimeout(() => { el._acXcArm = null; xcRedraw(el); }, 4100);
      xcRedraw(el); return;
    }
    el._acXcArm = null; clearTimeout(el._acXcTimer);
    window.applianceToggle(hass, id);
    xcRedraw(el);
  };
  window.__acXcChange = (el, ev) => {
    const s = ev.target, rng = !!s && s.type === 'range'; if (!s || !(rng || s.tagName === 'SELECT')) return;
    if (rng) el._acXcDrag = 0;
    const it = xcItem(el, Number(s.dataset.i)), hass = el._hass || (el._acXc && el._acXc.hass), v = rng ? Number(s.value) : s.value;
    if (!it || !hass) return;
    const id = it.entity, d = id.split('.')[0];
    const run = () => { (el._acXcPend || (el._acXcPend = {}))[id] = { v, t: Date.now() }; hass.callService(d, rng ? 'set_value' : 'select_option', rng ? { entity_id: id, value: v } : { entity_id: id, option: v }); xcRedraw(el); };
    // confirm : le menu reprend d'abord la valeur de Home Assistant (elle reste si le choix est annulé)
    if (it.confirm === true) { xcRedraw(el); window.applianceConfirm(el, { action: 'toggle', confirmation: true }, run); } else run();
  };
  window.applianceControlsSizeField = { name: 'controls_size', selector: { number: { min: 80, max: 200, step: 5, mode: 'slider', unit_of_measurement: '%' } } };
  window.applianceControlFields = [window.applianceControlsSizeField, { name: 'extra_controls', selector: { object: {} } }, { name: 'extra_controls_collapsed', selector: { boolean: {} } }];
  // Menu déroulant dans une tuile (#1067) : liste native, transparente, posée sur toute la tuile (select, input_select).
  // Tant qu'elle est ouverte la carte n'est pas redessinée, sinon elle se refermerait à chaque mise à jour ; 20 s au plus,
  // car un navigateur ne signale pas toujours une liste refermée sans choix.
  window.applianceMenuOpen = (el) => !!el && el._acDd > Date.now();
  const ddRedraw = (card) => { card._acDd = 0; card._applianceSeen = null; card._lastKey = null; card.hass = card._hass; };
  // src { key, list, cur, fmt, call } : liste qui ne vient pas d'un select (effets d'une lampe, #1150)
  window.applianceTileMenu = (card, tile, id, hass, name, labels, src) => {
    const st = id && hass && hass.states[id], d = String(id).split('.')[0], opts = src ? src.list : st && (st.attributes || {}).options;
    if (!st || !tile || !(src || /^(input_)?select$/.test(d)) || !Array.isArray(opts) || !opts.length || /^(unavailable|unknown)$/i.test(String(st.state))) return false;
    const real = src ? src.cur : st.state, key = src ? src.key : id;
    const pend = card._acDdPend || (card._acDdPend = {}), p = pend[key];
    if (p && (p.t < Date.now() - 5000 || p.v === real)) delete pend[key];
    const cur = pend[key] ? pend[key].v : real; // choix affiché tout de suite, en attendant Home Assistant
    const fmt = (v) => { const own = window.applianceStateLabel(labels, v); if (own !== null) return own; if (src) return src.fmt(v); try { return hass.formatEntityState ? hass.formatEntityState(st, v) : String(v); } catch (e) { return String(v); } };
    const val = tile.querySelector('.v, .val'); if (val && cur !== real) val.textContent = fmt(cur);
    const s = document.createElement('select'); s.className = 'ac-dd'; s.dataset.dd = key; s.setAttribute('aria-label', name || (st.attributes || {}).friendly_name || id);
    s.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;opacity:0;cursor:pointer;font-size:16px;z-index:1'; // 16px : pas de zoom sur iPhone
    s.append(...(opts.includes(cur) ? opts : [cur, ...opts]).map((o) => {
      const e = document.createElement('option'); e.value = o; e.textContent = fmt(o); e.selected = o === cur;
      e.style.cssText = 'color:var(--primary-text-color,#222);background:var(--card-background-color,#fff)'; return e;
    }));
    const arrow = document.createElement('span'); arrow.className = 'ac-dd-arrow'; arrow.setAttribute('aria-hidden', 'true');
    arrow.style.cssText = 'display:inline-block;flex:none;box-sizing:border-box;width:.55em;height:.55em;margin-inline-start:.5em;vertical-align:.2em;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)';
    tile.style.position = 'relative'; tile.style.cursor = 'pointer';
    // le menu remplace l'ouverture de l'entité : la tuile n'est plus un bouton
    ['role', 'tabindex', 'data-e'].forEach((x) => tile.removeAttribute(x));
    ['click', 'pointerdown', 'pointerup', 'mousedown', 'touchstart', 'keydown'].forEach((t) => s.addEventListener(t, (ev) => ev.stopPropagation(), { passive: true }));
    const hold = () => { card._acDd = Date.now() + 20000; };
    let kbd = false; // choix au clavier : le focus est rendu au menu redessiné
    s.addEventListener('pointerdown', () => { kbd = false; hold(); });
    s.addEventListener('keydown', (ev) => { kbd = true; if (ev.key === 'Enter' || ev.key === ' ' || (ev.altKey && /^Arrow/.test(ev.key))) hold(); });
    s.addEventListener('keyup', (ev) => { if (ev.key === 'Escape' && window.applianceMenuOpen(card)) ddRedraw(card); });
    s.addEventListener('focus', () => { if (s.matches(':focus-visible')) { tile.style.outline = '2px solid var(--primary-color,#03a9f4)'; tile.style.outlineOffset = '2px'; } });
    s.addEventListener('blur', () => { tile.style.outline = ''; if (s.isConnected && window.applianceMenuOpen(card)) ddRedraw(card); });
    s.addEventListener('change', () => {
      const v = s.value, h = card._hass || hass; pend[key] = { v, t: Date.now() };
      if (src) src.call(v, h); else h.callService(d, 'select_option', { entity_id: id, option: v });
      ddRedraw(card);
      if (kbd) setTimeout(() => { const n = [...card.shadowRoot.querySelectorAll('select.ac-dd')].find((x) => x.dataset.dd === key); if (n && !card.shadowRoot.activeElement) n.focus({ preventScroll: true }); }, 0);
      // choix refusé par Home Assistant : la vraie valeur revient
      setTimeout(() => { if (pend[key] && card.isConnected && !window.applianceMenuOpen(card)) ddRedraw(card); }, 5100);
    });
    (tile.querySelector('.lbl, .l') || tile).append(arrow); tile.append(s); // flèche à côté du libellé : la valeur garde toute la largeur
    return true;
  };
  // state_labels d'une tuile (#1159) : texte perso d'un état, ou null. Un on / off écrit sans guillemets peut arriver en true / false (YAML 1.1).
  window.applianceStateLabel = (map, state) => {
    if (!map || typeof map !== 'object') return null;
    const k = String(state), key = [k, { on: 'true', off: 'false' }[k]].find((x) => x && Object.prototype.hasOwnProperty.call(map, x) && map[x] != null && map[x] !== '');
    return key ? String(map[key]) : null;
  };
  // stat_type / period d'une tuile extra_tiles (#1245) : valeur lue dans les statistiques longue durée de Home Assistant, même écriture que la carte
  // Statistique native. Gardée sur la carte entre deux rendus ; relue au plus une fois par minute quand l'entité ou le jour change, sinon toutes les 5 min.
  const STAT_TYPES = ['change', 'mean', 'min', 'max'], STAT_PERIODS = ['calendar', 'rolling_window', 'fixed_period'];
  const statQuery = (item) => {
    if (!item || (item.stat_type == null && item.period == null)) return null;
    const type = item.stat_type == null ? 'change' : item.stat_type, p = item.period == null ? {} : item.period;
    const keys = typeof p === 'object' ? Object.keys(p) : ['?'];
    const ok = STAT_TYPES.includes(type) && keys.length <= 1 && keys.every((k) => STAT_PERIODS.includes(k) && p[k] && typeof p[k] === 'object');
    return { id: item.entity, type, period: p, ok, key: JSON.stringify([item.entity, type, p]) };
  };
  const statRefresh = (card, hass) => {
    const tiles = () => [...((card.shadowRoot && card.shadowRoot.querySelectorAll('.extra')) || [])].filter((el) => el._acStat);
    const all = card._acStats || (card._acStats = new Map()), now = Date.now();
    tiles().forEach((el) => {
      const q = el._acStat, st = hass.states[q.id];
      if (!q.ok || !st || typeof hass.callWS !== 'function') return;
      const e = all.get(q.key) || { at: 0, value: null }, sig = `${st.state}|${new Date(now).toDateString()}`;
      if (e.busy || (e.at && now - e.at < (sig === e.sig ? 300000 : 60000))) return;
      Object.assign(e, { busy: true, at: now, sig }); all.set(q.key, e);
      Promise.resolve().then(() => hass.callWS({ type: 'recorder/statistic_during_period', statistic_id: q.id, ...q.period, types: [q.type] }))
        .then((r) => { e.value = r && Number.isFinite(r[q.type]) ? r[q.type] : null; })
        .catch(() => { e.value = null; e.sig = null; }) // nouvel essai une minute plus tard
        .finally(() => { e.busy = false; tiles().forEach((x) => { if (x._acStat.key === q.key) x._acStatDraw(e.value); }); });
    });
  };
  // appareil à l'arrêt : sa carte n'est plus redessinée, une horloge commune relit donc les valeurs (minuit, 1er du mois…)
  const statCards = new Set(); let statTimer = 0;
  const statWatch = (card) => {
    if (card._acStatRef) return;
    card._acStatRef = new WeakRef(card); statCards.add(card._acStatRef);
    if (!statTimer) statTimer = setInterval(() => {
      statCards.forEach((ref) => { const c = ref.deref(); if (!c) statCards.delete(ref); else if (c.isConnected && c._hass) statRefresh(c, c._hass); });
      if (!statCards.size) { clearInterval(statTimer); statTimer = 0; }
    }, 60000);
  };
  // extra_tiles : liste { entity, name, icon, dropdown, state_labels, stat_type, period } rendue comme tuiles supplémentaires à la suite des autres (même style, un clic
  // ouvre le more-info de l'entité, masquée si l'entité est absente ou indisponible). `card` fournit _more(id).
  window.applianceExtraTiles = (card, container, list, hass, cfg) => {
    if (!container) return;
    container.querySelectorAll('.extra').forEach((el) => el.remove());
    // forme des tuiles, data-xt : tile (défaut), stat (robots, aquarium, batterie, borne) ou val (.tile à .val / .lbl, robots en disposition compacte)
    const kind = container.dataset.xt || 'tile';
    if (!Array.isArray(list) || !hass) return;
    const loc = window.applianceLocale(cfg, hass);
    list.forEach((it) => {
      const item = typeof it === 'string' ? { entity: it } : it;
      const id = item && item.entity, st = id && hass.states[id];
      if (!st || /^(unavailable|unknown)$/i.test(String(st.state))) return;
      const a = st.attributes || {}, n = Number(st.state), unit = a.unit_of_measurement || '';
      const el = document.createElement('div'); el.className = kind === 'stat' ? 'stat extra' : 'tile extra'; el.dataset.eid = id; el.dataset.entity = id;
      const l = document.createElement('div'); l.className = 'l';
      const ic = item.icon || a.icon;
      if (ic) { const i = document.createElement('ha-icon'); i.setAttribute('icon', ic); l.appendChild(i); }
      const lbl = document.createElement('span'); lbl.className = 'lbl'; lbl.textContent = item.name || a.friendly_name || id; l.appendChild(lbl);
      const v = document.createElement('div'); v.className = 'v';
      const stat = statQuery(item), own = window.applianceStateLabel(item.state_labels, st.state);
      if (stat) {
        el._acStat = stat;
        el._acStatDraw = (x) => {
          if (x === null) { v.textContent = '–'; return; }
          const small = document.createElement('small'); small.textContent = unit;
          v.replaceChildren(x.toLocaleString(loc, { maximumFractionDigits: 2 }), ...(unit ? [kind === 'tile' ? small : ` ${unit}`] : []));
        };
        const seen = card._acStats && card._acStats.get(stat.key); el._acStatDraw(seen ? seen.value : null);
      } else if (own !== null) v.textContent = own;
      else if (unit && st.state !== '' && Number.isFinite(n)) {
        const small = document.createElement('small'); small.textContent = unit;
        v.replaceChildren(n.toLocaleString(loc, { maximumFractionDigits: 2 }), small);
      } else if (!unit && /^-?\d+\.\d{3,}$/.test(String(st.state)) && !Number.isInteger(((hass.entities || {})[id] || {}).display_precision)) {
        v.textContent = n.toLocaleString(loc, { maximumFractionDigits: 2 }); // nombre sans unité à rallonge (load average, #1087) ; la précision réglée dans HA garde la priorité
      } else v.textContent = hass.formatEntityState ? hass.formatEntityState(st) : String(st.state);
      if (kind === 'tile') el.append(l, v);
      else {
        const small = v.querySelector('small'); if (small) small.replaceWith(` ${unit}`); // même écriture que les tuiles de ces cartes : « 80 % », sans icône
        if (kind === 'val') { v.className = 'val'; el.append(v, lbl); } else { l.replaceChildren(lbl.textContent); el.append(v, l); }
        el.style.cursor = 'pointer'; el.style.minWidth = '0'; el.style.overflowWrap = 'anywhere';
      }
      el.addEventListener('click', (ev) => { ev.stopPropagation(); if (card._more) card._more(id); else if (card._moreInfo) card._moreInfo(id); else card.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); });
      container.appendChild(el);
      if (item.dropdown === true && !stat) window.applianceTileMenu(card, el, id, hass, lbl.textContent, item.state_labels); // menu dans la tuile (#1067)
    });
    if ([...container.children].some((el) => el._acStat)) { statRefresh(card, hass); statWatch(card); }
    // grille au nombre de colonnes fixé par la carte : recomptée avec les tuiles ajoutées
    const n = container.children.length;
    if (kind === 'stat' && /^repeat\(\d+, *(1fr|minmax)/.test(container.style.gridTemplateColumns) && container.querySelector('.extra')) container.style.gridTemplateColumns = `repeat(${n > 4 ? Math.ceil(n / 2) : n}, minmax(0, 1fr))`;
  };
  // tile_sort : liste ordonnée de tuiles (nom affiché, clé interne data-k ou entité) ; les tuiles citées passent en premier dans cet ordre
  // (propriété CSS order, sans toucher au DOM), les autres gardent leur place à la suite. Concerne aussi les extra_tiles.
  window.applianceTileSort = (el, list) => {
    const root = el && el.shadowRoot; if (!root || !Array.isArray(list)) return;
    const norm = (v) => String(v ?? '').trim().toLowerCase(), want = list.map((v) => norm(typeof v === 'object' && v ? v.entity || v.name || v.tile : v)).filter(Boolean);
    root.querySelectorAll('.tiles, .stats').forEach((box) => box.querySelectorAll(':scope > .tile').forEach((t) => {
      const lbl = t.querySelector('.lbl'), keys = [t.dataset.k, t.dataset.entity, t.dataset.eid, lbl && lbl.textContent].map(norm).filter(Boolean);
      const i = want.findIndex((w) => keys.includes(w));
      t.style.order = i >= 0 ? String(i - want.length) : '';
    }));
  };
  window.applianceWatts = (s) => {
    const v = window.applianceNum(s); if (isNaN(v)) return NaN;
    const u = String((s.attributes || {}).unit_of_measurement || '').trim();
    return /^kw$/i.test(u) ? v * 1000 : u === 'MW' ? v * 1e6 : v;
  };
  // Libellé d'éditeur : repli lisible tant que le dictionnaire editor-labels n'est pas encore chargé (déclenche son chargement).
  const human = (n) => { const t = String(n).replace(/^entity_/, '').replace(/_/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1); };
  if (!window.applianceEditorLabel) {
    window.applianceEditorLabel = (name) => {
      if (typeof window.applianceLoadChunk === 'function') window.applianceLoadChunk('editor-labels');
      return name ? human(name) : '';
    };
  }
  // illustration_size (en %, 30 à 300) : échelle du dessin, lue par chaque carte via --illus-scale
  // show_tiles: false (#967) : masque toute la zone de tuiles (.tiles, .stats, extra_tiles compris), garde le titre, l'état et le dessin.
  // Feuille partagée ajoutée au shadow DOM (elle survit aux innerHTML des cartes) ; reposée après chaque rendu par applianceChanged.
  let NT_SHEET = null;
  window.applianceNoTiles = (el) => {
    const root = el && el.shadowRoot;
    if (!root || !('adoptedStyleSheets' in root) || typeof CSSStyleSheet !== 'function') return;
    if (!NT_SHEET) { try { NT_SHEET = new CSSStyleSheet(); NT_SHEET.replaceSync(':host([no-tiles]) .tiles,:host([no-tiles]) .stats,:host([no-tiles]) .vtiles{display:none!important}'); } catch (e) { return; } }
    if (!root.adoptedStyleSheets.includes(NT_SHEET)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, NT_SHEET];
  };
  // controls_size : taille des tuiles et des boutons en % (80 à 200, défaut 100), pour les tablettes murales. Le titre et le dessin ne changent pas.
  // Feuille partagée, comme show_tiles : zoom sur les grilles de tuiles, les rangées de boutons (qui passent à la ligne) et les boutons isolés ; un bouton déjà dans une zone agrandie ne l'est pas deux fois.
  // Cartes de base : une seule colonne de tuiles quand deux ne tiennent plus (jamais plus de deux).
  let CZ_SHEET = null;
  const CZ_CSS = `
:host([controls-size]) :is(.tiles,.stats,.vtiles,.ac-xc,.modes,.ctl,.ctrls,.btns,.steps,.presets,.set,button,select){zoom:var(--ac-controls-zoom,1)}
:host([controls-size]) :is(.tiles,.stats,.vtiles,.ac-xc,.modes,.ctl,.ctrls,.btns,.steps,.presets,.set,button) :is(.tiles,.stats,.vtiles,.ac-xc,.modes,.ctl,.ctrls,.btns,.steps,.presets,.set,button,select){zoom:1}
:host([controls-size]) ha-card.compact{--ac-controls-zoom:var(--ac-controls-zoom-compact)}
:host([controls-size="big"]) :is(.ctl,.ctrls,.btns){flex-wrap:wrap}
:host([controls-size="big"]) :is(.stat,.tile){min-width:0;overflow-wrap:anywhere}
:host([controls-size="big"]) .btns>.btn{min-width:max-content;max-width:100%}
:host([controls-size="big"]) ha-card:not(.layout-split):not(.compact) .stats[data-xt]{grid-template-columns:repeat(auto-fit,minmax(min(100%,78px),1fr))!important}
:host([controls-size="big"]) ha-card:not(.compact) .body>.side:has(>.tiles){flex-basis:min(100%,calc(130px * var(--ac-controls-zoom,1)))}
:host([controls-size="big"]:not([illus-pos]):not([tiles-pos="left"]):not([tiles-pos="right"])) .wrap:not(.layout-split) .stats{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(96px,40%)),1fr))}`;
  window.applianceControlsSize = (el, cfg) => {
    const n = Number(cfg && cfg.controls_size), z = n > 0 ? Math.max(80, Math.min(200, n)) / 100 : 1;
    if (z === 1) { el.removeAttribute('controls-size'); el.style.removeProperty('--ac-controls-zoom'); el.style.removeProperty('--ac-controls-zoom-compact'); return; }
    el.setAttribute('controls-size', z > 1 ? 'big' : 'small'); el.style.setProperty('--ac-controls-zoom', String(z));
    el.style.setProperty('--ac-controls-zoom-compact', String(Math.min(1.5, z))); // compact: true : colonne étroite, 150 % au plus
    window.applianceControlsSheet(el); Promise.resolve().then(() => window.applianceControlsSheet(el)); // la carte peut créer son shadow DOM après cet appel
  };
  window.applianceControlsSheet = (el) => {
    const root = el && el.shadowRoot;
    if (!root || !el.hasAttribute('controls-size') || !('adoptedStyleSheets' in root) || typeof CSSStyleSheet !== 'function') return;
    if (!CZ_SHEET) { try { CZ_SHEET = new CSSStyleSheet(); CZ_SHEET.replaceSync(CZ_CSS); } catch (e) { return; } }
    if (!root.adoptedStyleSheets.includes(CZ_SHEET)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, CZ_SHEET];
  };
  window.applianceSize = (el, cfg) => {
    window.applianceControlsSize(el, cfg);
    el.toggleAttribute('ac-force-motion', cfg?.animations === true);
    el.toggleAttribute('no-tiles', !!cfg && cfg.show_tiles === false);
    if (cfg && cfg.show_tiles === false) { window.applianceNoTiles(el); Promise.resolve().then(() => window.applianceNoTiles(el)); }
    const n = Number(cfg && cfg.illustration_size);
    if (n > 0) el.style.setProperty('--illus-scale', String(Math.max(0.3, Math.min(3, n / 100))));
    else el.style.removeProperty('--illus-scale');
    // dessin agrandi : la carte passe en disposition empilée plus tôt (voir card.css), sinon le titre est tronqué
    el.toggleAttribute('illus-big', n > 100);
    // transparent : la carte laisse voir le fond du tableau de bord (variables de ha-card, héritées dans le shadow DOM)
    const T = { '--ha-card-background': 'transparent', '--ha-card-box-shadow': 'none', '--ha-card-border-width': '0' };
    for (const [k, v] of Object.entries(T)) { if (cfg && cfg.transparent) el.style.setProperty(k, v); else el.style.removeProperty(k); }
    // tile_background : « transparent » (défaut, léger voile gris) ou « theme » (fond secondaire du thème HA) → --ac-tile-bg, lue par les tuiles
    // « none » : tuiles sans aucun fond (la variable CSS --ac-tile-bg peut aussi être posée dans le thème pour toutes les cartes)
    // couleur libre (nom CSS, #hex, rgb()/rgba()/hsl(), var(--x), transparent) ; une valeur inconnue est ignorée
    const col = (v) => { const x = typeof v === 'string' ? v.trim() : ''; return /^(#[0-9a-f]{3,8}|[a-z]+|(rgb|hsl)a?\([\d\s.,%/-]+\)|var\(--[\w-]+\))$/i.test(x) ? x : ''; };
    // priorité : tile_color (couleur libre), puis tile_background (theme / none), puis la case tile_transparent
    if (cfg && col(cfg.tile_color)) el.style.setProperty('--ac-tile-bg', col(cfg.tile_color));
    else if (cfg && cfg.tile_background === 'theme') el.style.setProperty('--ac-tile-bg', 'var(--secondary-background-color, rgba(127,127,127,.12))');
    else if (cfg && (cfg.tile_background === 'none' || cfg.tile_transparent === true)) el.style.setProperty('--ac-tile-bg', 'transparent');
    else el.style.removeProperty('--ac-tile-bg');
    // illustration_background : « none » (ou la case illustration_transparent) retire le cadre sombre derrière le dessin (--ac-illus-bg, aussi posable dans le thème)
    if (cfg && (cfg.illustration_background === 'none' || cfg.illustration_transparent === true)) el.style.setProperty('--ac-illus-bg', 'transparent');
    else el.style.removeProperty('--ac-illus-bg');
    // text_color : titre et valeurs ; label_color : libellés des tuiles (variables du thème, locales à la carte)
    if (cfg && col(cfg.text_color)) el.style.setProperty('--primary-text-color', col(cfg.text_color)); else el.style.removeProperty('--primary-text-color');
    if (cfg && col(cfg.label_color)) el.style.setProperty('--secondary-text-color', col(cfg.label_color)); else el.style.removeProperty('--secondary-text-color');
    // tile_order : « name » (nom au-dessus) ou « value » (valeur au-dessus) → attribut tile-order sur la carte ; absent = ordre historique de la carte
    if (cfg && (cfg.tile_order === 'name' || cfg.tile_order === 'value')) el.setAttribute('tile-order', cfg.tile_order);
    else el.removeAttribute('tile-order');
    // title_size : taille du titre des cartes de base en px (défaut 14, comme les cartes récentes) ; title_bold : titre en gras
    const ts = Number(cfg && cfg.title_size);
    if (ts >= 8 && ts <= 40) el.style.setProperty('--ac-title-size', `${ts}px`); else el.style.removeProperty('--ac-title-size');
    if (cfg && cfg.title_bold === true) el.style.setProperty('--ac-title-weight', '600'); else el.style.removeProperty('--ac-title-weight');
    // tile_size (#1008) : taille des valeurs des tuiles en px (défaut 14) ; les libellés suivent (3/4 de la valeur, au moins 9 px)
    const tz = Number(cfg && cfg.tile_size);
    if (tz >= 8 && tz <= 32) { el.style.setProperty('--ac-tile-value-size', `${tz}px`); el.style.setProperty('--ac-tile-label-size', `${Math.max(9, Math.round(tz * 0.75))}px`); }
    else { el.style.removeProperty('--ac-tile-value-size'); el.style.removeProperty('--ac-tile-label-size'); }
    // vertical_align: center → contenu des cartes de base centré verticalement dans une case plus haute (sinon calé en haut)
    el.toggleAttribute('valign-center', !!cfg && cfg.vertical_align === 'center');
    // illustration_position: left | right → dessin à côté des 2 premières tuiles (attribut illus-pos, voir card.css) ; absent = centré (défaut)
    if (cfg && !(cfg.tiles_position === 'top' || cfg.tiles_position === 'left' || cfg.tiles_position === 'right' || cfg.tiles_position === 'bottom') && (cfg.illustration_position === 'left' || cfg.illustration_position === 'right')) el.setAttribute('illus-pos', cfg.illustration_position); else el.removeAttribute('illus-pos');
    // tiles_position : top | left | right → tuiles au-dessus / à gauche / à droite du dessin (attribut tiles-pos, voir applianceTilePos) ; absent = en dessous (défaut)
    const tp = cfg && cfg.tiles_position;
    if (tp === 'top' || tp === 'left' || tp === 'right' || tp === 'bottom') el.setAttribute('tiles-pos', tp); else el.removeAttribute('tiles-pos');
    queueMicrotask(() => window.applianceTilePos && window.applianceTilePos(el));
    // header_lines (#926) : hauteur réservée à l'en-tête, en lignes (1 à 4), pour aligner les dessins d'une rangée de cartes dont les titres
    // font 1, 2 ou 3 lignes (titre long, badge renvoyé dessous) ; une ligne = 1,3 × la taille du titre, au moins 20 px
    const hl = Number(cfg && cfg.header_lines);
    if (hl >= 1 && hl <= 4) el.style.setProperty('--ac-head-min', `calc(${Math.round(hl)} * max(20px, 1.3 * var(--ac-title-size, 14px)))`); else el.style.removeProperty('--ac-head-min');
    // title_layout: stacked → ancienne disposition des cartes de base (titre puis état, empilés) ; par défaut titre à gauche et état à droite
    if (cfg && cfg.title_layout === 'stacked') el.setAttribute('title-layout', 'stacked'); else el.removeAttribute('title-layout');
  };
  // Températures (multi-pays) : unité d'affichage = option temperature_unit (C / F), sinon celle de Home Assistant, sinon °C.
  const tu = (u) => {
    const s = String(u || '').trim().toLowerCase();
    return s === '℉' || /^°?f(ahrenheit)?$/.test(s) ? 'F' : s === '℃' || /^°?c(elsius)?$/.test(s) ? 'C' : /^k(elvin)?$/.test(s) ? 'K' : null;
  };
  window.applianceTemp = (hass, cfg) => {
    const h = hass || document.querySelector('home-assistant')?.hass;
    const sys = tu(h?.config?.unit_system?.temperature) || 'C';
    const f = (tu(cfg && cfg.temperature_unit) || (sys === 'F' ? 'F' : 'C')) === 'F';
    const ok = (v) => v != null && Number.isFinite(Number(v));
    const fromC = (v) => (f ? v * 1.8 + 32 : v);
    return {
      unit: f ? '°F' : '°C',
      conv: (v, st) => {
        if (!ok(v)) return v;
        const src = tu(st && st.attributes && st.attributes.unit_of_measurement) || sys;
        const vc = src === 'F' ? (v - 32) / 1.8 : src === 'K' ? v - 273.15 : v;
        return src === (f ? 'F' : 'C') ? v : fromC(vc);
      },
      c: (v) => (ok(v) ? fromC(Number(v)) : v),
      d: (v) => (ok(v) && f ? Number(v) * 1.8 : v),
      toC: (v) => (ok(v) && f ? (v - 32) / 1.8 : v),
      range: (min, max) => ({ min: Math.floor(fromC(min)), max: Math.ceil(fromC(max)) }),
    };
  };
  window.applianceTempField = { name: 'temperature_unit', selector: { select: { mode: 'dropdown', options: [{ value: 'C', label: '°C' }, { value: 'F', label: '°F' }] } } };
  const TP_CSS = `
:host([tiles-pos="top"]) .ac-tp{display:flex;flex-direction:column}
:host([tiles-pos="top"]) .ac-tp>.head{order:-3}
:host([tiles-pos="top"]) .ac-tp>.ac-tl{order:-2;margin:6px 0 4px}
:host([tiles-pos="left"]) .ac-tp,:host([tiles-pos="right"]) .ac-tp{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);column-gap:10px;align-items:center}
:host([tiles-pos="left"]) .ac-tp>*,:host([tiles-pos="right"]) .ac-tp>*{grid-column:1/-1}
:host([tiles-pos="left"]) .ac-tp>.head,:host([tiles-pos="right"]) .ac-tp>.head{grid-row:1}
:host([tiles-pos="left"]) .ac-tp>.ac-ill,:host([tiles-pos="right"]) .ac-tp>.ac-ill,:host([tiles-pos="left"]) .ac-tp>.ac-tl,:host([tiles-pos="right"]) .ac-tp>.ac-tl{grid-row:2}
:host([tiles-pos="left"]) .ac-tp>.ac-tl,:host([tiles-pos="right"]) .ac-tp>.ac-tl{margin:0;grid-template-columns:minmax(0,1fr)}
:host([tiles-pos="right"]) .ac-tp>.ac-ill,:host([tiles-pos="left"]) .ac-tp>.ac-tl{grid-column:1}
:host([tiles-pos="right"]) .ac-tp>.ac-tl,:host([tiles-pos="left"]) .ac-tp>.ac-ill{grid-column:2}`;
  window.applianceTilePos = (el) => {
    const root = el.shadowRoot;
    if (!root || !el.hasAttribute('tiles-pos')) return;
    if (root.querySelector('.top .illus')) return;
    const tiles = root.querySelector('.tiles, .stats'), box = tiles && tiles.parentElement;
    if (!box) return;
    if (!root.querySelector('style[data-actp]')) { const st = document.createElement('style'); st.dataset.actp = ''; st.textContent = TP_CSS; root.appendChild(st); }
    box.classList.add('ac-tp'); tiles.classList.add('ac-tl');
    const ill = [...box.children].find((n) => !n.matches('.head,.ac-tl') && (n.matches('svg,img') || n.querySelector('svg,img')));
    if (ill) ill.classList.add('ac-ill');
  };
  window.applianceTileFields = (hass) => [
    { name: 'show_tiles', selector: { boolean: {} }, default: true },
    { name: 'header_lines', selector: { number: { min: 1, max: 4, step: 1, mode: 'box' } } },
    { name: 'tile_background', selector: { select: { mode: 'dropdown', options: [
      { value: 'transparent', label: window.applianceEditorLabel('tile_bg_transparent', hass) }, { value: 'theme', label: window.applianceEditorLabel('tile_bg_theme', hass) }, { value: 'none', label: window.applianceEditorLabel('tile_bg_none', hass) }] } } },
    { name: 'tile_transparent', selector: { boolean: {} } },
    { name: 'illustration_transparent', selector: { boolean: {} } },
    { name: 'tile_color', selector: { text: {} } },
    { name: 'text_color', selector: { text: {} } },
    { name: 'label_color', selector: { text: {} } },
    { name: 'illustration_background', selector: { select: { mode: 'dropdown', options: [
      { value: 'default', label: window.applianceEditorLabel('illus_bg_default', hass) }, { value: 'none', label: window.applianceEditorLabel('illus_bg_none', hass) }] } } },
    { name: 'tiles_position', selector: { select: { mode: 'dropdown', options: [
      { value: 'bottom', label: window.applianceEditorLabel('tiles_pos_bottom', hass) }, { value: 'top', label: window.applianceEditorLabel('tiles_pos_top', hass) },
      { value: 'left', label: window.applianceEditorLabel('tiles_pos_left', hass) }, { value: 'right', label: window.applianceEditorLabel('tiles_pos_right', hass) }] } } },
    { name: 'tile_sort', selector: { object: {} } },
    { name: 'tile_order', selector: { select: { mode: 'dropdown', options: [
      { value: 'name', label: window.applianceEditorLabel('tile_order_name', hass) }, { value: 'value', label: window.applianceEditorLabel('tile_order_value', hass) }] } } },
  ];
  window.applianceIcon = (cfg, key, def) => { const v = cfg && cfg.icons && cfg.icons[key]; return typeof v === 'string' && /^[\w-]+:[\w-]+$/.test(v.trim()) ? v.trim() : def; };
  window.applianceMore = (el, id) => { if (id) el.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); };
  const escA = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  window.applianceTileAttrs = (id) => (id ? ` data-e="${escA(id)}" role="button" tabindex="0" style="cursor:pointer"` : '');
  window.applianceLinkTiles = (box, el) => {
    if (!box || box._applianceLinked) return;
    box._applianceLinked = true;
    const go = (e) => { const t = e.target.closest && e.target.closest('[data-e]'); if (t && box.contains(t)) { e.stopPropagation(); window.applianceMore(el, t.dataset.e); } };
    box.addEventListener('click', go);
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e); } });
  };
  // Détecteurs de sécurité (fumée, CO, fuite) hors ligne : contour en tirets, badge plein et bandeau avec la durée (#982).
  // Alarme en cours : contour rouge continu et lumineux, badge rouge plein, toujours plus visible que « hors ligne ».
  window.applianceOfflineCss = `
ha-card:is(.alarm,.co,.leak){--ac-al:var(--appliance-alert-color,#db4437);box-shadow:0 0 0 2px var(--ac-al),0 0 24px color-mix(in srgb,var(--ac-al) 50%,transparent)}
:is(.alarm,.co,.leak) .badge{background:var(--ac-al);color:#fff}
:is(.alarm,.co,.leak) .alert{color:var(--ac-al);font-size:13px;line-height:17px;font-weight:600}
ha-card.offline{--ac-off:var(--appliance-warn-color,#ffa000);outline:2px dashed var(--ac-off);outline-offset:-2px}
.offline .badge{background:var(--ac-off);color:#1f1300}
.offline .alert.on{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:6px;padding:6px 10px;border-radius:10px;
  background:color-mix(in srgb,var(--ac-off) 22%,transparent);color:var(--primary-text-color);font-size:13px;line-height:17px;font-weight:600;text-align:start}
.offline .alert ha-icon{--mdc-icon-size:22px;flex:none;color:var(--ac-off)}.offline .alert span{min-width:0;overflow-wrap:anywhere}
.offline.partial svg{filter:none}
.ctl button:disabled{opacity:.45;cursor:not-allowed}`;
  // entité absente ou « unavailable » ; « unknown » n'en fait pas partie (bouton jamais pressé, capteur pas encore lu)
  window.applianceIsOffline = (hass, id) => { const s = hass && hass.states[id]; return !s || String(s.state).toLowerCase() === 'unavailable'; };
  // bandeau : « Hors ligne depuis 5 jours », précédé des noms quand une partie seulement des capteurs est coupée ; durée = la plus longue coupure
  window.applianceOfflineAlert = (box, hass, ids, { t, lang, names, time }) => {
    const ms = Date.now() - Math.min(...ids.map((i) => Date.parse(hass.states[i] && hass.states[i].last_changed)).filter((v) => !isNaN(v)));
    const [n, unit] = ms >= 864e5 ? [ms / 864e5, 'day'] : ms >= 36e5 ? [ms / 36e5, 'hour'] : [ms / 6e4, 'minute'];
    let txt = t('offline');
    if (time !== false && isFinite(n) && n >= 1) {
      try { txt = t('offline_for').replace('{t}', new Intl.NumberFormat(lang, { style: 'unit', unit, unitDisplay: 'long' }).format(Math.floor(n))); } catch (e) { /* unité non gérée : texte sans durée */ }
    }
    if (names) txt = `${ids.map((i) => (hass.states[i] && hass.states[i].attributes && hass.states[i].attributes.friendly_name) || i).join(', ')} · ${txt}`;
    const ic = document.createElement('ha-icon'), sp = document.createElement('span');
    ic.setAttribute('icon', 'mdi:lan-disconnect'); sp.textContent = txt;
    box.replaceChildren(ic, sp);
  };
  const ACT = ['more-info', 'toggle', 'navigate', 'url', 'perform-action', 'none'];
  window.applianceActionFields = [...['tap_action', 'hold_action'].map((name) => ({ name, selector: { ui_action: { actions: ACT } } })), { name: 'confirm_action', selector: { boolean: {} } }, { name: 'confirm_text', selector: { text: {} } }];
  const dfltEntity = (c) => {
    if (!c) return '';
    if (typeof c.entity === 'string' && c.entity) return c.entity;
    const k = Object.keys(c).find((n) => /^entity_/.test(n) && typeof c[n] === 'string' && c[n]);
    return k ? c[k] : '';
  };
  window.applianceConf = (el, a) => {
    const c = el._c || el._config || {}, t = typeof a === 'string' ? a : a && a.action;
    if (a && typeof a === 'object' && a.confirmation) return a.confirmation;
    if (c.confirm_action === true && t && t !== 'none' && t !== 'more-info') return c.confirm_text ? { text: String(c.confirm_text) } : true;
    return undefined;
  };
  window.applianceConfirm = (el, a, run) => {
    const conf = window.applianceConf(el, a), hass = el._hass;
    if (!conf || !hass) { run(); return; }
    const ex = typeof conf === 'object' && Array.isArray(conf.exemptions) ? conf.exemptions : [];
    if (hass.user && ex.some((e) => e && e.user === hass.user.id)) { run(); return; }
    const loc = (k, p) => { try { const v = hass.localize && hass.localize(k, p); return v || ''; } catch (e) { return ''; } };
    const type = typeof a === 'string' ? a : a.action;
    const fr = /^fr/i.test(String(hass.language || ''));
    const text = (typeof conf === 'object' && conf.text ? String(conf.text) : '')
      || loc('ui.panel.lovelace.cards.actions.action_confirmation', { action: loc(`ui.panel.lovelace.editor.action-editor.actions.${type}`) || type })
      || (fr ? 'Voulez-vous vraiment effectuer cette action ?' : 'Are you sure?');
    const okTxt = loc('ui.common.ok') || 'OK', noTxt = loc('ui.common.cancel') || (fr ? 'Annuler' : 'Cancel');
    const dlg = document.createElement('dialog');
    dlg.setAttribute('role', 'alertdialog'); dlg.setAttribute('closedby', 'any');
    dlg.style.cssText = 'border:0;padding:0;margin:auto;background:transparent;max-width:none;max-height:none;overflow:visible;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)';
    if (!document.getElementById('ac-dlg-bd')) {
      const st = document.createElement('style'); st.id = 'ac-dlg-bd';
      st.textContent = 'dialog[role="alertdialog"]::backdrop{background:rgba(0,0,0,.5)}';
      document.head && document.head.appendChild(st);
    }
    const box = document.createElement('div');
    box.style.cssText = 'box-sizing:border-box;width:min(92vw,360px);padding:20px 22px 12px;border-radius:var(--ha-card-border-radius,12px);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 8px 32px rgba(0,0,0,.4)';
    const msg = document.createElement('div'); msg.textContent = text; msg.style.cssText = 'font-size:16px;line-height:22px;margin-bottom:14px;white-space:pre-line';
    const row = document.createElement('div'); row.style.cssText = 'display:flex;justify-content:flex-end;gap:8px';
    const mk = (label, strong) => { const bt = document.createElement('button'); bt.type = 'button'; bt.textContent = label; bt.style.cssText = `border:0;background:none;cursor:pointer;padding:8px 12px;border-radius:8px;font:600 14px/20px inherit;color:var(--primary-color,#03a9f4)${strong ? ';background:color-mix(in srgb,var(--primary-color,#03a9f4) 14%,transparent)' : ''}`; return bt; };
    const no = mk(noTxt, false), ok = mk(okTxt, true);
    let settled = false;
    const finish = (go) => {
      if (settled) return; settled = true;
      dlg.remove();
      if (go) run();
    };
    const close = (go) => {
      if (typeof dlg.close === 'function' && dlg.open) { dlg.returnValue = go ? 'ok' : 'cancel'; dlg.close(go ? 'ok' : 'cancel'); }
      finish(go);
    };
    dlg.addEventListener('close', () => finish(dlg.returnValue === 'ok'));
    dlg.addEventListener('click', (ev) => {
      if (ev.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) close(false);
    });
    no.onclick = () => close(false); ok.onclick = () => close(true);
    row.append(no, ok); box.append(msg, row); dlg.append(box); document.body.appendChild(dlg);
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    ok.focus();
  };
  window.applianceRunAction = (el, a0) => {
    const a = a0 && typeof a0 === 'object' && a0.confirmation ? { ...a0, confirmation: undefined } : a0;
    window.applianceConfirm(el, a0, () => window.applianceRunAction1(el, a));
  };
  window.applianceToggle = (hass, id) => {
    const d = id.split('.')[0], st = hass.states && hass.states[id] && hass.states[id].state;
    if (d === 'lock') hass.callService('lock', st === 'locked' ? 'unlock' : 'lock', { entity_id: id });
    else if (d === 'scene' || d === 'script') hass.callService(d, 'turn_on', { entity_id: id });
    else if (d === 'button' || d === 'input_button') hass.callService(d, 'press', { entity_id: id });
    else hass.callService(['light', 'switch', 'input_boolean', 'fan', 'cover'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: id });
  };
  window.applianceRunAction1 = (el, a) => {
    const c = el._c || el._config, hass = el._hass;
    const type = typeof a === 'string' ? a : a && a.action;
    if (!type || type === 'none' || !hass) return;
    const id = (a && a.entity) || dfltEntity(c);
    if (type === 'more-info') { window.applianceMore(el, id); return; }
    if (type === 'toggle' && id && /^(select|input_select|number|input_number|sensor|counter|binary_sensor)\./.test(id)) { window.applianceMore(el, id); return; }
    if (type === 'toggle' && id) { window.applianceToggle(hass, id); return; }
    el.dispatchEvent(new CustomEvent('hass-action', { detail: { config: { entity: id, tap_action: typeof a === 'string' ? { action: a } : a }, action: 'tap' }, bubbles: true, composed: true }));
  };
  window.applianceBindIllus = (el, target, fallback) => {
    if (!target || target._applianceActions) return;
    target._applianceActions = true;
    const cfg = () => el._c || el._config || {};
    let timer, held = false;
    const stop = () => clearTimeout(timer);
    target.addEventListener('click', () => {
      if (held) { held = false; return; }
      const c = cfg();
      if (c.tap_action) window.applianceRunAction(el, c.tap_action); else if (fallback) fallback();
    });
    target.addEventListener('pointerdown', (ev) => {
      held = false;
      const c = cfg();
      if (!c.hold_action || (ev.button != null && ev.button > 0)) return;
      stop();
      timer = setTimeout(() => { held = true; window.__acOnRelease(ev, () => window.applianceRunAction(el, c.hold_action)); }, 500);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => target.addEventListener(t, stop));
    target.addEventListener('contextmenu', (ev) => { if (cfg().hold_action) ev.preventDefault(); });
    // iOS ignore preventDefault sur « contextmenu » pour les images : sans ces propriétés (héritées), un appui long sur une photo ouvre le menu
    // Partager / Enregistrer / Copier par-dessus l'action tenir (hold_action)
    target.style.webkitTouchCallout = 'none'; target.style.webkitUserSelect = 'none'; target.style.userSelect = 'none';
  };
  window.applianceEsc = escA;
  window.applianceDefine = (tag, cls, meta) => {
    if (typeof customElements !== 'undefined' && !(window.__acHasReal ? window.__acHasReal(tag) : customElements.get(tag))) (window.__acDefine || customElements.define.bind(customElements))(tag, cls);
    if (meta && typeof window !== 'undefined') {
      window.customCards = window.customCards || [];
      window.customCards.push({
        preview: true,
        documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
        ...meta,
        type: tag,
      });
    }
  };
  const BaseHTMLElement = typeof HTMLElement !== 'undefined' ? HTMLElement : class {};
  window.ApplianceStandaloneBase = class extends BaseHTMLElement {
    _ensureRoot() {
      if (!this._root) this._root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      return this._root;
    }
    _st(id) { return id && this._hass && this._hass.states ? this._hass.states[id] : undefined; }
    _ok(s) { return !!s && !/^(unavailable|unknown|none|)$/i.test(String(s.state)); }
    _num(id) { return window.applianceNum(this._st(id)); }
    _watts(id) { return window.applianceWatts(this._st(id)); }
    _more(id) { window.applianceMore(this, id); }
    _lang(T) { return window.applianceLang(T, this._c || this._config, this._hass); }
    _loc(dates) { return window.applianceLocale(this._c || this._config, this._hass, dates); }
    getCardSize() { return 3; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }
  };
  // uptime entity (seconds, hours… or date of the last start) as « 9d 8h »
  const uptimeSeconds = (st) => {
    if (!st || /^(unavailable|unknown|none)$/i.test(String(st.state))) return NaN;
    const raw = String(st.state), n = parseFloat(raw.replace(',', '.'));
    if ((st.attributes || {}).device_class === 'timestamp' || /^\d{4}-\d{2}-\d{2}[T ]\d/.test(raw) || (!isFinite(n) && !isNaN(Date.parse(raw)))) { const ms = Date.now() - Date.parse(raw); return ms > 0 ? ms / 1000 : NaN; }
    if (!isFinite(n)) return NaN;
    const u = String((st.attributes || {}).unit_of_measurement || 's').toLowerCase();
    return n * (u === 'd' ? 86400 : u === 'h' ? 3600 : u === 'min' ? 60 : u === 'ms' ? 0.001 : 1);
  };
  const fmtUptime = (sec, loc) => {
    if (!isFinite(sec)) return '--';
    const f = (v, unit) => new Intl.NumberFormat(loc, { style: 'unit', unit, unitDisplay: 'narrow', maximumFractionDigits: 0 }).format(v);
    const d = Math.floor(sec / 86400), h = Math.floor((sec % 86400) / 3600), mi = Math.floor((sec % 3600) / 60);
    return d ? `${f(d, 'day')} ${f(h, 'hour')}` : h ? `${f(h, 'hour')} ${f(mi, 'minute')}` : f(mi, 'minute');
  };
  window.applianceUptimeSeconds = uptimeSeconds;
  window.applianceUptime = (st, loc) => fmtUptime(uptimeSeconds(st), loc);
  /* Front of a device with rounded upright edges on a sloping foot, in millimetres (many desk devices). size: width, height of the body, height with the foot; r: radius of the
     edges; inset: how much narrower the foot is; dip: how far the upper and lower edge of the body bend at the corners; col: [front, left [edge, near it], right [edge, near it]];
     foot: [above, below]; rim: [colour, opacity] of the upper edge; shade: [light above, dark below]. Ids start with id */
  window.applianceFront = (id, { size: [W, H, F], r, inset, dip, col: [front, left, right], foot, rim, shade }) => {
    const near = r * .34, ramp = (n, end, stops) => `<linearGradient id="${id}${n}" x1="0" y1="0" ${end}>${stops.map(([k, c, o = 1]) => `<stop offset="${+k.toFixed(4)}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
    const edge = (y, d) => `M0 ${y}Q${r * .3} ${y + d} ${r} ${y + d}H${W - r}Q${W - r * .3} ${y + d} ${W} ${y}`, back = `V${H}Q${W - r * .3} ${H + dip} ${W - r} ${H + dip}H${r}Q${r * .3} ${H + dip} 0 ${H}Z`, body = edge(dip, -dip) + back;
    return `<defs>${ramp('b', 'x2="1" y2="0"', [[0, left[0]], [near / W, left[1]], [r / W, front], [1 - r / W, front], [1 - near / W, right[1]], [1, right[0]]])}${ramp('v', 'x2="0" y2="1"', [[0, '#fff', shade[0]], [.25, '#fff', 0], [.7, '#000', 0], [1, '#000', shade[1]]])}${ramp('f', 'x2="0" y2="1"', [[0, foot[0]], [1, foot[1]]])}${ramp('e', 'x2="1" y2="0"', [[0, '#000', .16], [(inset + near) / W, '#000', 0], [1 - (inset + near) / W, '#000', 0], [1, '#000', .2]])}</defs>
<path d="M0 ${H - .2}L${inset} ${F}H${W - inset}L${W} ${H - .2}Z" fill="url(#${id}f)"/><path d="M0 ${H - .2}L${inset} ${F}H${W - inset}L${W} ${H - .2}Z" fill="url(#${id}e)"/><path d="M${inset * .2} ${H + (F - H) * .2}Q${r * .4} ${H + dip + (F - H) * .2} ${r} ${H + dip + (F - H) * .2}H${W - r}Q${W - r * .4} ${H + dip + (F - H) * .2} ${W - inset * .2} ${H + (F - H) * .2}" fill="none" stroke="#000" stroke-width=".35" opacity=".3"/>
<path d="${body}" fill="url(#${id}b)"/><path d="${body}" fill="url(#${id}v)"/><path d="${edge(dip + .3, -dip)}" fill="none" stroke="${rim[0]}" stroke-width=".6" opacity="${rim[1]}"/>`;
  };
  /* UniFi devices, shared by the internet box and PoE switch cards: every value of the device state sensor of Home Assistant's UniFi Network
     integration (DEVICE_STATES in its const.py), the most serious first. For each: online / offline / busy, colour and rhythm of the light, symbol (22 × 22, centred on 0).
     « unavailable » and « unknown » are those of Home Assistant, « restarting » (lost just after its restart button was pressed) is ours. */
  window.applianceUnifi = (() => {
    const T = {"en":{"adopting":"Adopting","adoption_failed":"Adoption failed","deleting":"Deleting","firmware_mismatch":"Firmware mismatch","heartbeat_missed":"Heartbeat missed","inform_error":"Inform error","isolated":"Isolated","pending":"Pending","provisioning":"Provisioning","upgrading":"Updating","restarting":"Restarting","firmware":"Firmware","link_speed":"Link speed","led":"LED light","unknown":"Unknown","adopting_timeout":"Adoption timed out","downloading":"Downloading","factory_reset":"Factory reset","restoring":"Restoring","offline":"Offline","p_port":"Port","p_ip":"IP address","p_mac":"MAC address","p_maker":"Manufacturer","p_model":"Model","p_yes":"Connected","p_no":"Not connected","p_clients":"Connected over Wi-Fi","p_none":"None of the devices that Home Assistant follows is on its Wi-Fi right now.","p_lost":"Access point not recognised. Set “entity” to one of its own entities.","p_prev":"Previous port","p_next":"Next port","p_close":"Close","p_of":"{n} of {all}","p_more":"Not listed: {n}. They are connected by cable, or have no enabled tracker in Home Assistant. Trackers can be enabled on the page of the UniFi integration.","p_off":"Disabled in Home Assistant","p_anon":"Unnamed device"},"cs":{"adopting":"Probíhá přijetí","adoption_failed":"Přijetí selhalo","deleting":"Odstraňování","firmware_mismatch":"Nesoulad firmwaru","heartbeat_missed":"Chybí heartbeat","inform_error":"Chyba inform","isolated":"Izolováno","pending":"Čeká","provisioning":"Konfigurace","upgrading":"Aktualizace","restarting":"Restartování","firmware":"Firmware","link_speed":"Rychlost linky","led":"LED světlo","unknown":"Neznámý","adopting_timeout":"Přijetí vypršelo","downloading":"Stahování","factory_reset":"Tovární nastavení","restoring":"Obnovování","offline":"Offline","p_port":"Port","p_ip":"IP adresa","p_mac":"MAC adresa","p_maker":"Výrobce","p_model":"Model","p_yes":"Připojeno","p_no":"Nepřipojeno","p_clients":"Připojeno přes Wi-Fi","p_none":"Žádné ze zařízení, která Home Assistant sleduje, teď není na jeho Wi-Fi.","p_lost":"Přístupový bod nebyl rozpoznán. Do „entity“ zadejte některou z jeho entit.","p_prev":"Předchozí port","p_next":"Další port","p_close":"Zavřít","p_of":"{n} z {all}","p_more":"Mimo seznam: {n}. Jsou připojena kabelem, nebo nemají v Home Assistantu povolený sledovač. Sledovače lze povolit na stránce integrace UniFi.","p_off":"Zakázáno v Home Assistantu","p_anon":"Nepojmenované zařízení"},"da":{"adopting":"Adopteres","adoption_failed":"Adoption mislykkedes","deleting":"Slettes","firmware_mismatch":"Firmware passer ikke","heartbeat_missed":"Manglende heartbeat","inform_error":"Inform-fejl","isolated":"Isoleret","pending":"Afventer","provisioning":"Konfigureres","upgrading":"Opdaterer","restarting":"Genstarter","firmware":"Firmware","link_speed":"Linkhastighed","led":"LED-lys","unknown":"Ukendt","adopting_timeout":"Tilføjelse fik timeout","downloading":"Henter","factory_reset":"Fabriksnulstilling","restoring":"Gendanner","offline":"Offline","p_port":"Port","p_ip":"IP-adresse","p_mac":"MAC-adresse","p_maker":"Producent","p_model":"Model","p_yes":"Forbundet","p_no":"Ikke forbundet","p_clients":"Forbundet via Wi-Fi","p_none":"Ingen af de enheder, som Home Assistant følger, er på dets Wi-Fi lige nu.","p_lost":"Adgangspunktet blev ikke genkendt. Angiv en af dets egne entiteter i “entity”.","p_prev":"Forrige port","p_next":"Næste port","p_close":"Luk","p_of":"{n} af {all}","p_more":"Ikke vist: {n}. De er forbundet med kabel eller har ingen aktiveret tracker i Home Assistant. Trackere kan aktiveres på siden for UniFi-integrationen.","p_off":"Deaktiveret i Home Assistant","p_anon":"Enhed uden navn"},"de":{"adopting":"Wird übernommen","adoption_failed":"Übernahme fehlgeschlagen","deleting":"Wird gelöscht","firmware_mismatch":"Firmware passt nicht","heartbeat_missed":"Heartbeat ausgeblieben","inform_error":"Inform-Fehler","isolated":"Isoliert","pending":"Ausstehend","provisioning":"Wird konfiguriert","upgrading":"Aktualisierung","restarting":"Neustart","firmware":"Firmware","link_speed":"Verbindungsgeschwindigkeit","led":"LED-Licht","unknown":"Unbekannt","adopting_timeout":"Zeitüberschreitung bei der Aufnahme","downloading":"Wird heruntergeladen","factory_reset":"Werksreset","restoring":"Wird wiederhergestellt","offline":"Offline","p_port":"Port","p_ip":"IP-Adresse","p_mac":"MAC-Adresse","p_maker":"Hersteller","p_model":"Modell","p_yes":"Verbunden","p_no":"Nicht verbunden","p_clients":"Über WLAN verbunden","p_none":"Keines der Geräte, die Home Assistant verfolgt, ist gerade in seinem WLAN.","p_lost":"Access Point nicht erkannt. Bei „entity“ eine seiner eigenen Entitäten angeben.","p_prev":"Vorheriger Port","p_next":"Nächster Port","p_close":"Schließen","p_of":"{n} von {all}","p_more":"Nicht aufgeführt: {n}. Sie sind per Kabel verbunden oder haben keinen aktivierten Tracker in Home Assistant. Tracker lassen sich auf der Seite der UniFi-Integration aktivieren.","p_off":"In Home Assistant deaktiviert","p_anon":"Unbenanntes Gerät"},"es":{"adopting":"Adoptando","adoption_failed":"Adopción fallida","deleting":"Eliminando","firmware_mismatch":"Firmware no coincide","heartbeat_missed":"Latido perdido","inform_error":"Error de inform","isolated":"Aislado","pending":"Pendiente","provisioning":"Configurando","upgrading":"Actualizando","restarting":"Reiniciando","firmware":"Firmware","link_speed":"Velocidad de enlace","led":"Luz LED","unknown":"Desconocido","adopting_timeout":"Tiempo de adopción agotado","downloading":"Descargando","factory_reset":"Restablecimiento de fábrica","restoring":"Restaurando","offline":"Desconectado","p_port":"Puerto","p_ip":"Dirección IP","p_mac":"Dirección MAC","p_maker":"Fabricante","p_model":"Modelo","p_yes":"Conectado","p_no":"No conectado","p_clients":"Conectados por Wi-Fi","p_none":"Ninguno de los dispositivos que sigue Home Assistant está ahora en su Wi-Fi.","p_lost":"Punto de acceso no reconocido. Indica en «entity» una de sus propias entidades.","p_prev":"Puerto anterior","p_next":"Puerto siguiente","p_close":"Cerrar","p_of":"{n} de {all}","p_more":"Sin mostrar: {n}. Están conectados por cable o no tienen un rastreador habilitado en Home Assistant. Los rastreadores se habilitan en la página de la integración UniFi.","p_off":"Deshabilitado en Home Assistant","p_anon":"Dispositivo sin nombre"},"fr":{"adopting":"Adoption en cours","adoption_failed":"Échec de l'adoption","deleting":"Suppression","firmware_mismatch":"Firmware incompatible","heartbeat_missed":"Signal de présence manqué","inform_error":"Erreur « inform »","isolated":"Isolé","pending":"En attente","provisioning":"Configuration en cours","upgrading":"Mise à jour","restarting":"Redémarrage","firmware":"Firmware","link_speed":"Vitesse du lien","led":"Voyant LED","unknown":"Inconnu","adopting_timeout":"Délai d’adoption dépassé","downloading":"Téléchargement","factory_reset":"Réinitialisation d’usine","restoring":"Restauration","offline":"Hors ligne","p_port":"Port","p_ip":"Adresse IP","p_mac":"Adresse MAC","p_maker":"Fabricant","p_model":"Modèle","p_yes":"Connecté","p_no":"Non connecté","p_clients":"Connectés en Wi-Fi","p_none":"Aucun des appareils suivis par Home Assistant n’est sur son Wi-Fi pour le moment.","p_lost":"Point d’accès non reconnu. Indiquez dans « entity » une de ses propres entités.","p_prev":"Port précédent","p_next":"Port suivant","p_close":"Fermer","p_of":"{n} sur {all}","p_more":"Non affichés : {n}. Ils sont connectés par câble, ou n’ont pas de traqueur activé dans Home Assistant. Les traqueurs s’activent sur la page de l’intégration UniFi.","p_off":"Désactivé dans Home Assistant","p_anon":"Appareil sans nom"},"hu":{"adopting":"Örökbefogadás","adoption_failed":"Sikertelen örökbefogadás","deleting":"Törlés","firmware_mismatch":"Firmware-eltérés","heartbeat_missed":"Kimaradt életjel","inform_error":"Inform hiba","isolated":"Elszigetelt","pending":"Függőben","provisioning":"Konfigurálás","upgrading":"Frissítés","restarting":"Újraindítás","firmware":"Firmware","link_speed":"Kapcsolat sebessége","led":"LED-fény","unknown":"Ismeretlen","adopting_timeout":"A befogadás időtúllépése","downloading":"Letöltés","factory_reset":"Gyári visszaállítás","restoring":"Visszaállítás","offline":"Offline","p_port":"Port","p_ip":"IP-cím","p_mac":"MAC-cím","p_maker":"Gyártó","p_model":"Modell","p_yes":"Csatlakoztatva","p_no":"Nincs csatlakoztatva","p_clients":"Wi-Fi-n csatlakozik","p_none":"A Home Assistant által követett eszközök közül most egy sincs a Wi-Fi-jén.","p_lost":"A hozzáférési pont nem ismerhető fel. Az „entity” mezőben add meg az egyik saját entitását.","p_prev":"Előző port","p_next":"Következő port","p_close":"Bezárás","p_of":"{n} / {all}","p_more":"Nem szerepel a listán: {n}. Kábellel csatlakoznak, vagy nincs engedélyezett követőjük a Home Assistantban. A követők a UniFi integráció oldalán engedélyezhetők.","p_off":"Letiltva a Home Assistantban","p_anon":"Névtelen eszköz"},"it":{"adopting":"Adozione in corso","adoption_failed":"Adozione non riuscita","deleting":"Eliminazione","firmware_mismatch":"Firmware non corrispondente","heartbeat_missed":"Heartbeat mancato","inform_error":"Errore inform","isolated":"Isolato","pending":"In attesa","provisioning":"Configurazione in corso","upgrading":"Aggiornamento","restarting":"Riavvio","firmware":"Firmware","link_speed":"Velocità del collegamento","led":"Luce LED","unknown":"Sconosciuto","adopting_timeout":"Tempo di adozione scaduto","downloading":"Download in corso","factory_reset":"Ripristino di fabbrica","restoring":"Ripristino in corso","offline":"Offline","p_port":"Porta","p_ip":"Indirizzo IP","p_mac":"Indirizzo MAC","p_maker":"Produttore","p_model":"Modello","p_yes":"Connesso","p_no":"Non connesso","p_clients":"Connessi tramite Wi-Fi","p_none":"Nessuno dei dispositivi seguiti da Home Assistant è ora sul suo Wi-Fi.","p_lost":"Access point non riconosciuto. Indica in «entity» una delle sue entità.","p_prev":"Porta precedente","p_next":"Porta successiva","p_close":"Chiudi","p_of":"{n} di {all}","p_more":"Non elencati: {n}. Sono connessi via cavo o non hanno un tracker abilitato in Home Assistant. I tracker si abilitano nella pagina dell’integrazione UniFi.","p_off":"Disabilitato in Home Assistant","p_anon":"Dispositivo senza nome"},"nb":{"adopting":"Adopteres","adoption_failed":"Adopsjon mislyktes","deleting":"Slettes","firmware_mismatch":"Fastvare stemmer ikke","heartbeat_missed":"Manglende heartbeat","inform_error":"Inform-feil","isolated":"Isolert","pending":"Venter","provisioning":"Konfigureres","upgrading":"Oppdaterer","restarting":"Starter på nytt","firmware":"Fastvare","link_speed":"Koblingshastighet","led":"LED-lys","unknown":"Ukjent","adopting_timeout":"Tilkobling fikk tidsavbrudd","downloading":"Laster ned","factory_reset":"Fabrikktilbakestilling","restoring":"Gjenoppretter","offline":"Offline","p_port":"Port","p_ip":"IP-adresse","p_mac":"MAC-adresse","p_maker":"Produsent","p_model":"Modell","p_yes":"Tilkoblet","p_no":"Ikke tilkoblet","p_clients":"Tilkoblet via Wi-Fi","p_none":"Ingen av enhetene som Home Assistant følger, er på dette Wi-Fi-nettet nå.","p_lost":"Tilgangspunktet ble ikke gjenkjent. Angi en av dets egne entiteter i «entity».","p_prev":"Forrige port","p_next":"Neste port","p_close":"Lukk","p_of":"{n} av {all}","p_more":"Ikke vist: {n}. De er tilkoblet med kabel eller har ingen aktivert sporer i Home Assistant. Sporere kan aktiveres på siden til UniFi-integrasjonen.","p_off":"Deaktivert i Home Assistant","p_anon":"Enhet uten navn"},"nl":{"adopting":"Adopteren","adoption_failed":"Adoptie mislukt","deleting":"Verwijderen","firmware_mismatch":"Firmware komt niet overeen","heartbeat_missed":"Heartbeat gemist","inform_error":"Inform-fout","isolated":"Geïsoleerd","pending":"In afwachting","provisioning":"Configureren","upgrading":"Bijwerken","restarting":"Herstarten","firmware":"Firmware","link_speed":"Verbindingssnelheid","led":"Ledlampje","unknown":"Onbekend","adopting_timeout":"Adoptie duurde te lang","downloading":"Downloaden","factory_reset":"Fabrieksreset","restoring":"Herstellen","offline":"Offline","p_port":"Poort","p_ip":"IP-adres","p_mac":"MAC-adres","p_maker":"Fabrikant","p_model":"Model","p_yes":"Verbonden","p_no":"Niet verbonden","p_clients":"Verbonden via wifi","p_none":"Geen van de apparaten die Home Assistant volgt, zit nu op zijn wifi.","p_lost":"Toegangspunt niet herkend. Vul bij ‘entity’ een van zijn eigen entiteiten in.","p_prev":"Vorige poort","p_next":"Volgende poort","p_close":"Sluiten","p_of":"{n} van {all}","p_more":"Niet in de lijst: {n}. Ze zijn met een kabel verbonden of hebben geen ingeschakelde tracker in Home Assistant. Trackers schakel je in op de pagina van de UniFi-integratie.","p_off":"Uitgeschakeld in Home Assistant","p_anon":"Naamloos apparaat"},"pl":{"adopting":"Adoptowanie","adoption_failed":"Adopcja nieudana","deleting":"Usuwanie","firmware_mismatch":"Niezgodne oprogramowanie","heartbeat_missed":"Brak sygnału życia","inform_error":"Błąd inform","isolated":"Odizolowane","pending":"Oczekuje","provisioning":"Konfigurowanie","upgrading":"Aktualizacja","restarting":"Ponowne uruchamianie","firmware":"Oprogramowanie","link_speed":"Prędkość łącza","led":"Dioda LED","unknown":"Nieznany","adopting_timeout":"Przekroczono czas adopcji","downloading":"Pobieranie","factory_reset":"Reset fabryczny","restoring":"Przywracanie","offline":"Offline","p_port":"Port","p_ip":"Adres IP","p_mac":"Adres MAC","p_maker":"Producent","p_model":"Model","p_yes":"Połączono","p_no":"Brak połączenia","p_clients":"Połączone przez Wi-Fi","p_none":"Żadne z urządzeń śledzonych przez Home Assistant nie jest teraz w jego sieci Wi-Fi.","p_lost":"Nie rozpoznano punktu dostępowego. Podaj w „entity” jedną z jego encji.","p_prev":"Poprzedni port","p_next":"Następny port","p_close":"Zamknij","p_of":"{n} z {all}","p_more":"Poza listą: {n}. Są połączone kablem albo nie mają włączonego trackera w Home Assistant. Trackery można włączyć na stronie integracji UniFi.","p_off":"Wyłączone w Home Assistant","p_anon":"Urządzenie bez nazwy"},"pt-BR":{"adopting":"Adotando","adoption_failed":"Falha na adoção","deleting":"Excluindo","firmware_mismatch":"Firmware incompatível","heartbeat_missed":"Heartbeat perdido","inform_error":"Erro de inform","isolated":"Isolado","pending":"Pendente","provisioning":"Configurando","upgrading":"Atualizando","restarting":"Reiniciando","firmware":"Firmware","link_speed":"Velocidade do link","led":"Luz LED","unknown":"Desconhecido","adopting_timeout":"Tempo de adoção esgotado","downloading":"Baixando","factory_reset":"Redefinição de fábrica","restoring":"Restaurando","offline":"Offline","p_port":"Porta","p_ip":"Endereço IP","p_mac":"Endereço MAC","p_maker":"Fabricante","p_model":"Modelo","p_yes":"Conectado","p_no":"Não conectado","p_clients":"Conectados por Wi-Fi","p_none":"Nenhum dos dispositivos que o Home Assistant acompanha está no Wi-Fi dele no momento.","p_lost":"Ponto de acesso não reconhecido. Informe em “entity” uma das entidades dele.","p_prev":"Porta anterior","p_next":"Próxima porta","p_close":"Fechar","p_of":"{n} de {all}","p_more":"Fora da lista: {n}. Estão conectados por cabo ou não têm um rastreador ativado no Home Assistant. Os rastreadores são ativados na página da integração UniFi.","p_off":"Desativado no Home Assistant","p_anon":"Dispositivo sem nome"},"pt-PT":{"adopting":"A adotar","adoption_failed":"Adoção falhada","deleting":"A eliminar","firmware_mismatch":"Firmware incompatível","heartbeat_missed":"Heartbeat em falta","inform_error":"Erro de inform","isolated":"Isolado","pending":"Pendente","provisioning":"A configurar","upgrading":"A atualizar","restarting":"A reiniciar","firmware":"Firmware","link_speed":"Velocidade da ligação","led":"Luz LED","unknown":"Desconhecido","adopting_timeout":"Tempo de adoção esgotado","downloading":"A transferir","factory_reset":"Reposição de fábrica","restoring":"A restaurar","offline":"Offline","p_port":"Porta","p_ip":"Endereço IP","p_mac":"Endereço MAC","p_maker":"Fabricante","p_model":"Modelo","p_yes":"Ligado","p_no":"Não ligado","p_clients":"Ligados por Wi-Fi","p_none":"De momento, nenhum dos dispositivos que o Home Assistant segue está no seu Wi-Fi.","p_lost":"Ponto de acesso não reconhecido. Indique em “entity” uma das suas entidades.","p_prev":"Porta anterior","p_next":"Porta seguinte","p_close":"Fechar","p_of":"{n} de {all}","p_more":"Fora da lista: {n}. Estão ligados por cabo ou não têm um rastreador ativado no Home Assistant. Os rastreadores ativam-se na página da integração UniFi.","p_off":"Desativado no Home Assistant","p_anon":"Dispositivo sem nome"},"ro":{"adopting":"Se adoptă","adoption_failed":"Adoptare eșuată","deleting":"Se șterge","firmware_mismatch":"Firmware nepotrivit","heartbeat_missed":"Heartbeat pierdut","inform_error":"Eroare inform","isolated":"Izolat","pending":"În așteptare","provisioning":"Se configurează","upgrading":"Se actualizează","restarting":"Se repornește","firmware":"Firmware","link_speed":"Viteza conexiunii","led":"Lumină LED","unknown":"Necunoscut","adopting_timeout":"Adoptarea a expirat","downloading":"Se descarcă","factory_reset":"Resetare la setările din fabrică","restoring":"Se restaurează","offline":"Deconectat","p_port":"Port","p_ip":"Adresă IP","p_mac":"Adresă MAC","p_maker":"Producător","p_model":"Model","p_yes":"Conectat","p_no":"Neconectat","p_clients":"Conectate prin Wi-Fi","p_none":"Niciunul dintre dispozitivele urmărite de Home Assistant nu este acum pe Wi-Fi-ul său.","p_lost":"Punct de acces nerecunoscut. Indică în „entity” una dintre entitățile lui.","p_prev":"Portul anterior","p_next":"Portul următor","p_close":"Închide","p_of":"{n} din {all}","p_more":"Neafișate: {n}. Sunt conectate prin cablu sau nu au un tracker activat în Home Assistant. Trackerele se activează pe pagina integrării UniFi.","p_off":"Dezactivat în Home Assistant","p_anon":"Dispozitiv fără nume"},"ru":{"adopting":"Подключение к контроллеру","adoption_failed":"Не удалось подключить к контроллеру","deleting":"Удаление","firmware_mismatch":"Несовместимая прошивка","heartbeat_missed":"Нет сигнала heartbeat","inform_error":"Ошибка inform","isolated":"Изолировано","pending":"Ожидание","provisioning":"Настройка","upgrading":"Обновление","restarting":"Перезагрузка","firmware":"Прошивка","link_speed":"Скорость соединения","led":"Светодиод","unknown":"Неизвестно","adopting_timeout":"Время принятия истекло","downloading":"Загрузка","factory_reset":"Сброс к заводским настройкам","restoring":"Восстановление","offline":"Не в сети","p_port":"Порт","p_ip":"IP-адрес","p_mac":"MAC-адрес","p_maker":"Производитель","p_model":"Модель","p_yes":"Подключено","p_no":"Не подключено","p_clients":"Подключены по Wi-Fi","p_none":"Сейчас в его сети Wi-Fi нет ни одного устройства, которое отслеживает Home Assistant.","p_lost":"Точка доступа не распознана. Укажите в «entity» один из её собственных объектов.","p_prev":"Предыдущий порт","p_next":"Следующий порт","p_close":"Закрыть","p_of":"{n} из {all}","p_more":"Не показано: {n}. Они подключены кабелем или не имеют включённого трекера в Home Assistant. Трекеры включаются на странице интеграции UniFi.","p_off":"Отключено в Home Assistant","p_anon":"Устройство без имени"},"sr":{"adopting":"Усвајање","adoption_failed":"Усвајање није успело","deleting":"Брисање","firmware_mismatch":"Фирмвер се не поклапа","heartbeat_missed":"Изостао heartbeat","inform_error":"Грешка inform","isolated":"Изолован","pending":"На чекању","provisioning":"Подешавање","upgrading":"Ажурирање","restarting":"Поновно покретање","firmware":"Фирмвер","link_speed":"Брзина везе","led":"LED светло","unknown":"Непознато","adopting_timeout":"Истекло време за усвајање","downloading":"Преузимање","factory_reset":"Враћање на фабричка подешавања","restoring":"Враћање","offline":"Ван мреже","p_port":"Порт","p_ip":"IP адреса","p_mac":"MAC адреса","p_maker":"Произвођач","p_model":"Модел","p_yes":"Повезано","p_no":"Није повезано","p_clients":"Повезани преко Wi-Fi мреже","p_none":"Тренутно ниједан уређај који Home Assistant прати није на његовој Wi-Fi мрежи.","p_lost":"Приступна тачка није препозната. У „entity” наведите један од њених ентитета.","p_prev":"Претходни порт","p_next":"Следећи порт","p_close":"Затвори","p_of":"{n} од {all}","p_more":"Није приказано: {n}. Повезани су каблом или немају омогућен трагач у Home Assistant-у. Трагачи се омогућавају на страници UniFi интеграције.","p_off":"Онемогућено у Home Assistant-у","p_anon":"Неименован уређај"},"sr-Latn":{"adopting":"Usvajanje","adoption_failed":"Usvajanje nije uspelo","deleting":"Brisanje","firmware_mismatch":"Firmver se ne poklapa","heartbeat_missed":"Izostao heartbeat","inform_error":"Greška inform","isolated":"Izolovan","pending":"Na čekanju","provisioning":"Podešavanje","upgrading":"Ažuriranje","restarting":"Ponovno pokretanje","firmware":"Firmver","link_speed":"Brzina veze","led":"LED svetlo","unknown":"Nepoznato","adopting_timeout":"Isteklo vreme za usvajanje","downloading":"Preuzimanje","factory_reset":"Vraćanje na fabrička podešavanja","restoring":"Vraćanje","offline":"Van mreže","p_port":"Port","p_ip":"IP adresa","p_mac":"MAC adresa","p_maker":"Proizvođač","p_model":"Model","p_yes":"Povezano","p_no":"Nije povezano","p_clients":"Povezani preko Wi-Fi mreže","p_none":"Trenutno nijedan uređaj koji Home Assistant prati nije na njegovoj Wi-Fi mreži.","p_lost":"Pristupna tačka nije prepoznata. U „entity” navedite jedan od njenih entiteta.","p_prev":"Prethodni port","p_next":"Sledeći port","p_close":"Zatvori","p_of":"{n} od {all}","p_more":"Nije prikazano: {n}. Povezani su kablom ili nemaju omogućen tragač u Home Assistant-u. Tragači se omogućavaju na stranici UniFi integracije.","p_off":"Onemogućeno u Home Assistant-u","p_anon":"Neimenovan uređaj"},"sv":{"adopting":"Adopteras","adoption_failed":"Adoptionen misslyckades","deleting":"Tas bort","firmware_mismatch":"Firmware matchar inte","heartbeat_missed":"Uteblivet heartbeat","inform_error":"Inform-fel","isolated":"Isolerad","pending":"Väntar","provisioning":"Konfigureras","upgrading":"Uppdaterar","restarting":"Startar om","firmware":"Firmware","link_speed":"Länkhastighet","led":"LED-lampa","unknown":"Okänd","adopting_timeout":"Adoptionen tog för lång tid","downloading":"Laddar ner","factory_reset":"Fabriksåterställning","restoring":"Återställer","offline":"Offline","p_port":"Port","p_ip":"IP-adress","p_mac":"MAC-adress","p_maker":"Tillverkare","p_model":"Modell","p_yes":"Ansluten","p_no":"Inte ansluten","p_clients":"Anslutna via Wi-Fi","p_none":"Ingen av enheterna som Home Assistant följer är på dess Wi-Fi just nu.","p_lost":"Åtkomstpunkten känns inte igen. Ange en av dess egna entiteter i ”entity”.","p_prev":"Föregående port","p_next":"Nästa port","p_close":"Stäng","p_of":"{n} av {all}","p_more":"Visas inte: {n}. De är anslutna med kabel eller har ingen aktiverad spårare i Home Assistant. Spårare kan aktiveras på UniFi-integrationens sida.","p_off":"Inaktiverad i Home Assistant","p_anon":"Namnlös enhet"},"tr":{"adopting":"Sahipleniliyor","adoption_failed":"Sahiplenme başarısız","deleting":"Siliniyor","firmware_mismatch":"Donanım yazılımı uyumsuz","heartbeat_missed":"Yaşam sinyali alınamadı","inform_error":"Inform hatası","isolated":"Yalıtılmış","pending":"Beklemede","provisioning":"Yapılandırılıyor","upgrading":"Güncelleniyor","restarting":"Yeniden başlatılıyor","firmware":"Donanım yazılımı","link_speed":"Bağlantı hızı","led":"LED ışığı","unknown":"Bilinmiyor","adopting_timeout":"Sahiplenme zaman aşımı","downloading":"İndiriliyor","factory_reset":"Fabrika ayarlarına sıfırlama","restoring":"Geri yükleniyor","offline":"Çevrimdışı","p_port":"Port","p_ip":"IP adresi","p_mac":"MAC adresi","p_maker":"Üretici","p_model":"Model","p_yes":"Bağlı","p_no":"Bağlı değil","p_clients":"Wi-Fi ile bağlı","p_none":"Home Assistant’ın izlediği cihazlardan hiçbiri şu anda onun Wi-Fi ağında değil.","p_lost":"Erişim noktası tanınmadı. “entity” için onun kendi varlıklarından birini girin.","p_prev":"Önceki port","p_next":"Sonraki port","p_close":"Kapat","p_of":"{n} / {all}","p_more":"Listelenmeyen: {n}. Kabloyla bağlılar ya da Home Assistant’ta etkin bir izleyicileri yok. İzleyiciler UniFi entegrasyonunun sayfasında etkinleştirilebilir.","p_off":"Home Assistant’ta devre dışı","p_anon":"Adsız cihaz"},"uk":{"adopting":"Підключення до контролера","adoption_failed":"Не вдалося підключити до контролера","deleting":"Видалення","firmware_mismatch":"Несумісна прошивка","heartbeat_missed":"Немає сигналу heartbeat","inform_error":"Помилка inform","isolated":"Ізольовано","pending":"Очікування","provisioning":"Налаштування","upgrading":"Оновлення","restarting":"Перезавантаження","firmware":"Прошивка","link_speed":"Швидкість з’єднання","led":"Світлодіод","unknown":"Невідомо","adopting_timeout":"Час прийняття вичерпано","downloading":"Завантаження","factory_reset":"Скидання до заводських налаштувань","restoring":"Відновлення","offline":"Не в мережі","p_port":"Порт","p_ip":"IP-адреса","p_mac":"MAC-адреса","p_maker":"Виробник","p_model":"Модель","p_yes":"Підключено","p_no":"Не підключено","p_clients":"Підключені через Wi-Fi","p_none":"Зараз у його мережі Wi-Fi немає жодного пристрою, який відстежує Home Assistant.","p_lost":"Точку доступу не розпізнано. Укажіть в «entity» одну з її власних сутностей.","p_prev":"Попередній порт","p_next":"Наступний порт","p_close":"Закрити","p_of":"{n} з {all}","p_more":"Не показано: {n}. Вони підключені кабелем або не мають увімкненого трекера в Home Assistant. Трекери вмикаються на сторінці інтеграції UniFi.","p_off":"Вимкнено в Home Assistant","p_anon":"Пристрій без назви"}};
    const S = {
      disconnected: ['offline', '#ff3b30', 'blink', 'M-4 -4L4 4M4 -4L-4 4'],
      adoption_failed: ['offline', '#ff3b30', 'still', 'M-5.5 0H-1.5M0 -4V4M3 -2.5L7 2.5M7 -2.5L3 2.5M-1.5 -4V4'],
      inform_error: ['offline', '#ff7a1a', 'double', 'M0 -5.5L6 4.5H-6ZM0 -2V1M0 2.8V2.9'],
      adopting_timeout: ['offline', '#ff7a1a', 'still', 'M-3.8 -5.5H3.8M-3.8 5.5H3.8M-3 -5.5C-3 -2 0 -1.2 0 0S-3 2 -3 5.5M3 -5.5C3 -2 0 -1.2 0 0S3 2 3 5.5'],
      heartbeat_missed: ['offline', '#ff7a1a', 'gap', 'M-7 0H-3.5L-1.5 -4.5L1.5 4.5L3 0H4M6.5 0H6.6'],
      isolated: ['offline', '#2f9bff', 'gap', 'M-2 -3H-4A3 3 0 0 0 -4 3H-2M2 -3H4A3 3 0 0 1 4 3H2M-1.5 5.5L1.5 -5.5'],
      unavailable: ['unavailable', '#8d97a3', 'none', 'M0 -5.5A5.5 5.5 0 1 0 .1 -5.5ZM-3.7 3.7L3.7 -3.7'],
      unknown: ['unavailable', '#8d97a3', 'still', 'M-2.5 -2.5A2.6 2.6 0 1 1 0 .8V1.5M0 4.7V4.8'],
      restarting: ['busy', '#ffffff', 'slow', 'M4 -3.5A5.3 5.3 0 1 0 5.3 .5M4.6 -6V-3H1.6'],
      upgrading: ['busy', '#2f9bff', 'swap', 'M0 -5.5V1.5M-3.2 -1.5L0 1.7L3.2 -1.5M-5 5H5'],
      factory_reset: ['busy', '#ffffff', 'fast', 'M-4 -3.5A5.3 5.3 0 1 1 -5.3 .5M-4.6 -6V-3H-1.6M0 0V.1'],
      restoring: ['busy', '#2f9bff', 'breath', 'M-5 1V5H5V1M0 2V-5.5M-3 -2.5L0 -5.5L3 -2.5'],
      downloading: ['busy', '#2f9bff', 'slow', 'M-3.5 .5A3 3 0 0 1 -3 -5A4 4 0 0 1 4 -4.6A2.7 2.7 0 0 1 4 .5M0 -1.5V5.5M-2.4 3.3L0 5.7L2.4 3.3'],
      deleting: ['busy', '#8d97a3', 'fade', 'M-5 -3.5H5M-2 -3.5V-5.3H2V-3.5M-3.8 -3.5L-3 5.3H3L3.8 -3.5'],
      adopting: ['busy', '#ffffff', 'breath', 'M0 -4.5V4.5M-4.5 0H4.5'],
      pending: ['busy', '#ffffff', 'still', 'M0 -5.5A5.5 5.5 0 1 0 .1 -5.5ZM0 -2.8V.3L2.2 1.8'],
      firmware_mismatch: ['online', '#ffa51f', 'still', 'M-4.5 -2H4.5M-4.5 2H4.5M-2.2 5.3L2.2 -5.3'],
      provisioning: ['online', '#2f9bff', 'fast', 'M0 -2.2A2.2 2.2 0 1 0 .1 -2.2ZM0 -6V-4M0 4V6M-6 0H-4M4 0H6M-4.2 -4.2L-2.9 -2.9M2.9 2.9L4.2 4.2M-4.2 4.2L-2.9 2.9M2.9 -2.9L4.2 -4.2'],
      connected: ['online', '#2f9bff', '', ''],
    };
    // same states under the names of the UniFi API, for the integrations that pass them on
    const API = { connection_interrupted: 'heartbeat_missed', pending_adoption: 'pending', updating: 'upgrading', getting_ready: 'provisioning' };
    const RESTART_MS = 10 * 60e3, OFF = /^(off|offline|not_home|down|false|problem|inactive|0)$/i;
    const low = (e) => String(e?.state ?? '').trim().toLowerCase(), gone = (e) => !e || /^(unavailable|unknown|)$/.test(low(e));
    // the devices connected to a port or to an access point. h: hass; hass.entities gives the device of an entity, hass.devices its maker, model and firmware
    const isT = (i) => /^device_tracker\./.test(i), attr = (h, i) => h.states[i]?.attributes || {}, mac = (v) => String(v || '').toLowerCase();
    // hass.entities leaves out the disabled entities: the registry is asked about an entity without a state, once for each version of hass.entities
    const asked = new Map(), disabled = (i) => !!asked.get(i)?.e?.disabled_by;
    const ask = (h, i, then) => {
      if (h.states[i] || (h.entities || {})[i]) { asked.delete(i); return; }
      if (!h.callWS || (asked.has(i) && asked.get(i).reg === h.entities)) return;
      const a = { reg: h.entities, e: asked.get(i)?.e }; asked.set(i, a);
      Promise.resolve(h.callWS({ type: 'config/entity_registry/get', entity_id: i })).catch(() => null).then((e) => { a.e = e; if (then) then(); });
    };
    const devId = (h, i) => ((h.entities || {})[i] || asked.get(i)?.e)?.device_id, devOf = (h, i) => (h.devices || {})[devId(h, i)], macs = (d) => (d?.connections || []).filter((c) => c[0] === 'mac').map((c) => mac(c[1]));
    const sibs = (h, i) => { const id = devId(h, i); return id ? Object.values(h.entities || {}).filter((e) => e.device_id === id) : []; };
    const named = (h, i) => { const d = devOf(h, i), f = attr(h, i).friendly_name; return String((isT(i) && f) || d?.name_by_user || d?.name || f || '').trim(); };
    // many clients have no name at all: their maker and the end of their address tell them apart
    const label = (h, i, t) => { const d = devOf(h, i), a = attr(h, i), m = mac(a.mac || macs(d)[0]).toUpperCase().slice(-5); return named(h, i) || (m && `${d?.manufacturer || a.oui || t('p_anon')} · ${m}`) || i; };
    // « radio » and « radio_proto » of a Wi-Fi client (WifiBand in aiounifi for the first)
    const BAND = new Map([['ng', 2.4], ['na', 5], ['6e', 6]]), STD = new Map([['a', '802.11a'], ['b', '802.11b'], ['g', '802.11g'], ['n', 'Wi-Fi 4'], ['ng', 'Wi-Fi 4'], ['na', 'Wi-Fi 4'], ['ac', 'Wi-Fi 5'], ['ax', 'Wi-Fi 6'], ['be', 'Wi-Fi 7']]);
    const tone = (k) => ({ offline: 'var(--appliance-alert-color,#db4437)', busy: '#2f9bff', online: k === 'provisioning' ? '#2f9bff' : 'var(--appliance-warn-color,#e08a00)' }[S[k][0]] || '#8d97a3');
    return {
      states: Object.keys(S),
      base: (k) => S[k][0],
      worst: (keys) => Object.keys(S).find((k) => keys.includes(k)),
      t: (l, k) => (T[l] || {})[k] ?? T.en[k],
      // state of a device: its state sensor (or any connectivity entity), its restart button and its firmware entity
      key(main, button, firmware) {
        if (gone(main)) return low(main) === 'unknown' ? 'unknown' : 'unavailable';
        const v = API[low(main)] || low(main), k = S[v] ? v : OFF.test(v) ? 'disconnected' : 'connected';
        const ago = Date.now() - Date.parse(String(button?.state)); // the state of a button is the time of its last press
        if (S[k][0] === 'offline' && ago >= 0 && ago < RESTART_MS) return 'restarting';
        return k === 'connected' && firmware?.attributes?.in_progress ? 'upgrading' : k;
      },
      // colour, rhythm and symbol of a state, on a card or on a part of its drawing
      // (lights: false: badge and symbol only, the lights of a link belong to its two ends)
      show(el, k, lights = true) {
        const plain = !k || k === 'connected';
        el.classList.toggle('ufs', !plain); el.classList.toggle('ufl', !plain && lights);
        [...el.classList].filter((n) => n.startsWith('uf-')).forEach((n) => el.classList.remove(n));
        if (plain) return;
        el.classList.add('uf-' + S[k][2]); if (S[k][1] === '#ffffff') el.classList.add('uf-white');
        el.style.setProperty('--ufc', S[k][1]); el.style.setProperty('--ufb', tone(k));
        el.querySelectorAll('.ufchip path').forEach((p) => p.setAttribute('d', S[k][3]));
      },
      // LED light entity: switched off, its colour and its brightness (devices with a ring) replace the usual blue
      led(el, s) {
        const a = (s && s.attributes) || {}, c = Array.isArray(a.rgb_color) && a.rgb_color.length === 3 ? a.rgb_color.map(Number) : null;
        el.classList.toggle('ledoff', low(s) === 'off'); el.classList.toggle('ledset', low(s) === 'on' && (!!c || a.brightness != null));
        el.style.setProperty('--ufl', c ? `rgb(${c.join(' ')})` : '#2f9bff'); el.style.setProperty('--ufo', a.brightness != null ? Math.max(.15, Math.min(1, a.brightness / 255)).toFixed(2) : 1);
      },
      // firmware entity: [newer version waiting, text of the tile]
      firmware(s) {
        const a = (s && s.attributes) || {}, on = low(s) === 'on', v = (x) => (x == null || x === '' ? '' : String(x));
        return [on, gone(s) ? '--' : on && v(a.latest_version) ? '→ ' + v(a.latest_version) : v(a.installed_version) || '--'];
      },
      // a device given by any of its entities: connected (yes, no, unavailable, disabled) and the lines that Home Assistant can fill, [label, text]
      info(h, id, t, loc, then) {
        ask(h, id, then);
        const d = devOf(h, id), own = sibs(h, id), dm = macs(d), s = h.states[id];
        const tr = isT(id) ? id : own.map((e) => e.entity_id).find((i) => isT(i) && attr(h, i).mac) || (dm.length ? Object.keys(h.states).find((i) => isT(i) && dm.includes(mac(attr(h, i).mac))) : '');
        const a = attr(h, tr), ts = tr && !gone(h.states[tr]) ? h.states[tr] : s, link = isT(tr || '') || attr(h, id).device_class === 'connectivity';
        const sensor = (key, re, not) => h.states[own.map((e) => (/^sensor\./.test(e.entity_id) && (e.translation_key === key || (re.test(e.entity_id) && !not?.test(e.entity_id))) && !gone(h.states[e.entity_id]) ? e.entity_id : '')).find(Boolean)];
        const sp = sensor('wired_client_link_speed', /_link_speed$/, /_(port|sfp)_?\d+_/), up = sensor('', /_uptime$/), ip = sensor('', /_ip(_address)?$/), v = Number(sp?.state);
        return { name: label(h, id, t), on: gone(ts) ? (disabled(id) ? 'p_off' : 'unavailable') : link && OFF.test(low(ts)) ? 'p_no' : 'p_yes', lines: [
          ['p_ip', a.ip || attr(h, id).ip || attr(h, id).ip_address || ip?.state], ['p_mac', a.mac || attr(h, id).mac || dm[0]], ['p_maker', d?.manufacturer || a.oui], ['p_model', d?.model], ['firmware', d?.sw_version],
          ['link_speed', sp && (isNaN(v) ? sp.state : `${v.toLocaleString(loc)} ${sp.attributes?.unit_of_measurement || ''}`)], ['uptime', up && window.applianceUptime(up, loc)],
        ].filter((x) => x[1] != null && x[1] !== '') };
      },
      device(h, id, t, loc, then, port) {
        const x = this.info(h, id, t, loc, then); if (port && !named(h, id)) x.name = port; // name given to the port in the card
        return `<button type="button" class="udn ${x.on}" data-more="${escA(id)}"><ha-icon icon="mdi:${x.on === 'p_yes' ? 'lan-connect' : 'lan-disconnect'}"></ha-icon><span>${escA(x.name)}</span><em>${escA(t(x.on))}</em></button>${x.lines.length ? `<div class="udl">${x.lines.map(([k, v]) => `<div>${escA(t(k))}<b>${escA(v)}</b></div>`).join('')}</div>` : ''}`;
      },
      // the addresses of the device that these entities belong to
      own: (h, ids) => { for (const i of ids) { const m = [...macs(devOf(h, i)), ...[i, ...sibs(h, i).map((e) => e.entity_id)].filter(isT).map((x) => mac(attr(h, x).mac))].filter(Boolean); if (m.length) return m; } return []; },
      // number of clients in the sensor `id`: all those of the device, on its Wi-Fi and on its ports. NaN when unknown, or when the sensor is that of another device
      count(h, id, own) { const s = h.states[id]; return gone(s) || (devId(h, id) && !this.own(h, [id]).some((m) => own.includes(m))) ? NaN : parseFloat(s.state); },
      seesClients: (h) => Object.keys(h.states).some((i) => isT(i) && attr(h, i).ap_mac),
      // Wi-Fi clients of an access point now
      clients: (h, own, t, loc) => Object.keys(h.states).filter((i) => isT(i) && own.includes(mac(attr(h, i).ap_mac)) && !gone(h.states[i]) && low(h.states[i]) !== 'not_home').map((id) => {
        const a = attr(h, id), b = BAND.get(mac(a.radio)), p = mac(a.radio_proto);
        return { id, name: label(h, id, t), anon: !named(h, id), ip: a.ip || '', radio: [b ? `${b.toLocaleString(loc)} GHz` : a.radio, b === 6 && p === 'ax' ? 'Wi-Fi 6E' : STD.get(p) || a.radio_proto].filter(Boolean).join(' · ') };
      }).sort((x, y) => x.anon - y.anon || x.name.localeCompare(y.name, loc)),
      // sign of the previous, next and close buttons: drawn here, so that it is there without the icons of Home Assistant
      sign: (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${{ p_prev: 'M14.5 6L8.5 12L14.5 18', p_next: 'M9.5 6L15.5 12L9.5 18', p_close: 'M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5' }[k]}"/></svg>`,
      // the part of a drawing under the finger, or the nearest one within max pixels
      near(svg, sel, e, max) {
        const hit = e.target.closest(sel); if (hit) return hit;
        let best = null, bd = max;
        svg.querySelectorAll(sel).forEach((g) => { const r = g.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)); if (d < bd) { bd = d; best = g; } });
        return best;
      },
      panelCss: `
.udh{display:flex;align-items:center;gap:8px;min-height:40px;font-weight:600;font-size:13px}.udh span{flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.udh i{font-style:normal;white-space:nowrap}
.udh button.udb{flex:none;width:40px;height:40px;padding:0;border:0;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:var(--primary-text-color);background:var(--secondary-background-color,rgba(127,127,127,.18))}.udh button.udb svg{flex:none;width:22px;height:22px;max-width:none;margin:0;filter:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
button.udn.udn,button.udc.udc{box-sizing:border-box;display:flex;align-items:center;justify-content:flex-start;gap:8px;width:100%;min-height:44px;margin:6px 0 0;padding:4px 10px;border:0;border-radius:10px;cursor:pointer;text-align:start;background:var(--secondary-background-color,rgba(127,127,127,.18));color:var(--primary-text-color);font:500 13px/17px var(--paper-font-body1_-_font-family,Roboto,sans-serif);--mdc-icon-size:18px}
.udn span,.udc span{flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.udc small{display:block;font-weight:400;font-size:11px;line-height:14px;color:var(--secondary-text-color)}
.udn em,.udc em{flex:none;font-style:normal;font-size:11px;color:var(--secondary-text-color)}.udn ha-icon{flex:none;color:var(--secondary-text-color)}.udn.p_yes :is(ha-icon,em){color:var(--appliance-ok-color,#43a047)}.udn.p_no :is(ha-icon,em){color:var(--appliance-alert-color,#db4437)}
.udl{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:4px 10px;margin-top:6px;color:var(--secondary-text-color)}.udl b{display:block;color:var(--primary-text-color);font-weight:600;overflow-wrap:anywhere}
.uds{max-height:260px;overflow-y:auto;overscroll-behavior:contain}.ude{padding:8px 0 4px;text-align:center;color:var(--secondary-text-color)}
:is(.udb,.udn,.udc,.udp):focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-2px}
`,
      // symbols beside the device: its state at (x, y), a newer firmware at (ux, uy)
      chip: (x, y, ux, uy, k = 1) => `<g class="ufchip" transform="translate(${x} ${y}) scale(${k})"><circle r="11"/><path/></g><g class="ufnew" transform="translate(${ux} ${uy}) scale(${k * .82})"><circle r="11"/><path d="M0 5.5V-4.5M-4 -.8L0 -4.8L4 -.8"/></g>`,
      css: `
.uf .head{flex-wrap:nowrap}.uf .title{min-width:0;-webkit-line-clamp:1;word-break:break-all}
.ufchip,.ufnew{display:none}.ufs .ufchip,.fwnew .ufnew{display:inline}
.ufchip circle{fill:var(--ufb);stroke:var(--card-background-color,#fff);stroke-width:1.5}.ufnew circle{fill:#1f9d55;stroke:var(--card-background-color,#fff);stroke-width:1.5}
.ufchip path,.ufnew path{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ufs .badge{background:color-mix(in srgb,var(--ufb) 20%,transparent)!important;color:var(--ufb)!important}
.ledset.ledset.ledset .led:not(.ll,.pl),.ledset.ledset.ledset .sys{--ledc:var(--ufl);opacity:var(--ufo)}.ledset.ledset.ledset .ledglow{--ledc:var(--ufl);opacity:calc(var(--ufo) * .8)}
.ufl.ufl.ufl.ufl .led:not(.ll,.pl),.ufl.ufl.ufl.ufl .sys{--ledc:var(--ufc);opacity:1;animation:none}.ufl.ufl.ufl.ufl .ledglow{--ledc:var(--ufc);opacity:.75;animation:none}
.ufl.ufl.ufl.uf-white .led:not(.ll,.pl),.ufl.ufl.ufl.uf-white .sys{filter:drop-shadow(0 0 2.5px #5f6b78)}
.ufl.ufl.ufl.uf-none :is(.led:not(.ll,.pl),.ledglow,.sys),.ledoff.ledoff.ledoff.ledoff.ledoff :is(.led:not(.ll,.pl),.ledglow,.sys){opacity:0;animation:none}
${['uf-blink 1.2s steps(1)', 'uf-double 1.8s steps(1)', 'uf-gap 5s steps(1)', 'uf-slow 3s ease-in-out', 'uf-swap .7s steps(1)', 'uf-fade 4s linear', 'uf-breath 2.4s ease-in-out', 'uf-fast .5s ease-in-out'].map((r) => { const [c, d, ...e] = r.split(' '), n = c; return `.ufl.ufl.ufl.${n}.${n} :is(.led:not(.ll,.pl),.ledglow,.sys){animation:${n.replace('-', '')} ${d} ${e.join(' ')} infinite}`; }).join('\n')}
@keyframes ufblink{50%{opacity:.1}}@keyframes ufdouble{0%,24%{opacity:1}12%,36%{opacity:.1}}@keyframes ufgap{88%{opacity:.05}}@keyframes ufslow{50%{opacity:.08}}
@keyframes ufswap{50%{--ledc:#fff;fill:#fff}}@keyframes uffade{70%,100%{opacity:.05}}@keyframes ufbreath{50%{opacity:.35}}@keyframes uffast{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.uf *{animation:none!important}}
`,
    };
  })();

})();

window.__acHelpers="82a3d85d5a6e";
