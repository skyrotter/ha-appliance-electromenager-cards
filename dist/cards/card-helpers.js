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
    const d = new Date(), from = t0 ? +t0 : new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), to = t1 ? +t1 : Date.now();
    const key = `${priceId}|${src}|${from}|${t1 ? to : 'now'}`, C = el._avgPrice || (el._avgPrice = {}), e = C[key], now = Date.now();
    if (e && (e.busy || now - e.at < (t1 ? 6 * 3600e3 : 10 * 60000))) return e.v;
    const ent = C[key] = { v: e ? e.v : NaN, at: now, busy: true };
    const num = (x) => parseFloat(String(x).replace(',', '.')), tm = (p) => (p.lu ?? p.lc) * 1000;
    hass.callWS({ type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date(to).toISOString(), entity_ids: [priceId, src], minimal_response: true, no_attributes: true, significant_changes_only: false })
      .then((r) => {
        const P = ((r && r[priceId]) || []).map((p) => ({ t: tm(p), v: num(p.s) })).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v));
        const E = ((r && r[src]) || []).map((p) => ({ t: tm(p), v: num(p.s) })).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v));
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
  window.applianceControlFields = [{ name: 'extra_controls', selector: { object: {} } }, { name: 'extra_controls_collapsed', selector: { boolean: {} } }];
  // Menu déroulant dans une tuile (#1067) : liste native, transparente, posée sur toute la tuile (select, input_select).
  // Tant qu'elle est ouverte la carte n'est pas redessinée, sinon elle se refermerait à chaque mise à jour ; 20 s au plus,
  // car un navigateur ne signale pas toujours une liste refermée sans choix.
  window.applianceMenuOpen = (el) => !!el && el._acDd > Date.now();
  const ddRedraw = (card) => { card._acDd = 0; card._applianceSeen = null; card._lastKey = null; card.hass = card._hass; };
  window.applianceTileMenu = (card, tile, id, hass, name) => {
    const st = id && hass && hass.states[id], d = String(id).split('.')[0], opts = st && (st.attributes || {}).options;
    if (!tile || !/^(input_)?select$/.test(d) || !Array.isArray(opts) || !opts.length || /^(unavailable|unknown)$/i.test(String(st.state))) return false;
    const pend = card._acDdPend || (card._acDdPend = {}), p = pend[id];
    if (p && (p.t < Date.now() - 5000 || p.v === st.state)) delete pend[id];
    const cur = pend[id] ? pend[id].v : st.state; // choix affiché tout de suite, en attendant Home Assistant
    const fmt = (v) => { try { return hass.formatEntityState ? hass.formatEntityState(st, v) : String(v); } catch (e) { return String(v); } };
    const val = tile.querySelector('.v, .val'); if (val && cur !== st.state) val.textContent = fmt(cur);
    const s = document.createElement('select'); s.className = 'ac-dd'; s.dataset.dd = id; s.setAttribute('aria-label', name || (st.attributes || {}).friendly_name || id);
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
      const v = s.value, h = card._hass || hass; pend[id] = { v, t: Date.now() };
      h.callService(d, 'select_option', { entity_id: id, option: v });
      ddRedraw(card);
      if (kbd) setTimeout(() => { const n = [...card.shadowRoot.querySelectorAll('select.ac-dd')].find((x) => x.dataset.dd === id); if (n && !card.shadowRoot.activeElement) n.focus({ preventScroll: true }); }, 0);
      // choix refusé par Home Assistant : la vraie valeur revient
      setTimeout(() => { if (pend[id] && card.isConnected && !window.applianceMenuOpen(card)) ddRedraw(card); }, 5100);
    });
    (tile.querySelector('.lbl, .l') || tile).append(arrow); tile.append(s); // flèche à côté du libellé : la valeur garde toute la largeur
    return true;
  };
  // extra_tiles : liste { entity, name, icon, dropdown } rendue comme tuiles supplémentaires à la suite des autres (même style, un clic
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
      if (unit && st.state !== '' && Number.isFinite(n)) {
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
      if (item.dropdown === true) window.applianceTileMenu(card, el, id, hass, lbl.textContent); // menu dans la tuile (#1067)
    });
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
  window.applianceSize = (el, cfg) => {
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
})();

window.__acHelpers="478134d152f9";
