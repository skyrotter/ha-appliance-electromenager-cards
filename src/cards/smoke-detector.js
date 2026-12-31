(()=>{
 const {collect, register} = window.applianceModelFamilies();
 let hiddenCards=[];
/* Carte « Détecteur de fumée » — custom:appliance-smoke-detector-card
 * Détecteur fixé au plafond, deux modèles (option model) : cylinder (cylindre compact, bouton-LED carré, bande grillagée)
 * ou round (rond plat classique). Alarme : la fumée monte, la LED rouge clignote, des ondes sonores partent du détecteur.
 * CO (facultatif, entity_co : binary_sensor ou sensor en ppm) : nappe de gaz et ondes orange. Test : le bouton s'enfonce,
 * ondes bleues. Mode gaz (detector: gas, ou model: gas) : même dessin, textes « Gaz », nuage de gaz, entity_level / entity_valve /
 * entity_siren facultatifs. Pile faible / défaut : LED orange et pictogramme. Boutons « Tester » et « Couper l'alarme » facultatifs.
 */
(() => {
  const TAG = 'appliance-smoke-detector-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n smoke_detector*/{};

  // états reconnus : on / off des binary_sensor, et textes des capteurs (toutes langues des traductions)
  const ON_RE = /^(on|true|yes|1|detected|alarm|alarming|triggered|fire|smoke|emergency|active|gas|leak)$/i;
  const OFF_RE = /^(off|false|no|0|clear|idle|ok|normal|none|safe|not_detected|no_smoke|inactive|standby)$/i;
  const SMOKE_WORDS = ['smoke', 'alarm', 'fire', 'fumée', 'fumee', 'feu', 'rauch', 'feuer', 'fumo', 'incendio', 'røyk', 'brann', 'rook', 'brand', 'fum', 'incendiu', 'дым', 'пожар', 'dim', 'požar', 'дим', 'gas', 'gaz', 'methane', 'méthane', 'metan', 'lpg'];

  // card-helpers périmé (cache du navigateur) : la carte s'affiche sans le bandeau « hors ligne » au lieu de planter (#990)
  const isOffline = (hass, id) => !!window.applianceIsOffline && window.applianceIsOffline(hass, id);

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--sd-ok:var(--appliance-ok-color,#43a047);--sd-alert:var(--appliance-alert-color,#db4437);
  --sd-warn:var(--appliance-warn-color,#ffa000);--sd-cold:var(--appliance-cold-color,#2b9af9);transition:box-shadow .5s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok .badge{background:color-mix(in srgb,var(--sd-ok) 20%,transparent);color:var(--sd-ok)}
.alarm .badge{background:color-mix(in srgb,var(--sd-alert) 22%,transparent);color:var(--sd-alert)}
.co .badge,.mild .badge,.low_battery .badge,.fault .badge{background:color-mix(in srgb,var(--sd-warn) 22%,transparent);color:var(--sd-warn)}
.test .badge,.warmup .badge{background:color-mix(in srgb,var(--sd-cold) 22%,transparent);color:var(--sd-cold)}
ha-card.alarm{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-alert) 30%,transparent)}
ha-card.co,ha-card.mild{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-warn) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-warn) 25%,transparent)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--sd-alert);font-weight:500;text-align:center}
.alert.on{display:block}.co .alert,.mild .alert,.fault .alert{color:var(--sd-warn)}.warmup .alert{color:var(--sd-cold)}
svg{display:block;width:100%;max-width:calc(200px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{display:flex;align-items:center;gap:4px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.red{background:color-mix(in srgb,var(--sd-alert) 25%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--sd-alert)}.tile.warn .v{color:var(--sd-warn)}
/* ---- illustration ---- */
.sd-led{fill:#2e7d32}
.ok .sd-led{animation:sdbeat 6s infinite}
.alarm .sd-led,.co .sd-led,.test .sd-led{fill:#ff1744;animation:sdfast .5s infinite}
.low_battery .sd-led,.fault .sd-led{fill:#ffa000;animation:sdbeat 3s infinite}
.mild .sd-led{fill:#ffa000;animation:sdfast .8s infinite}.warmup .sd-led{fill:#29b6f6;animation:sdfast 1.6s infinite}
.mild .sd-wave{animation:sdwave 1.8s ease-out infinite;stroke:var(--sd-warn)}.mild .sd-gas{animation:sdgas 3s ease-in-out infinite}
.unavailable .sd-led{fill:#444}
.sd-glow{opacity:0}.alarm .sd-glow,.co .sd-glow,.test .sd-glow{opacity:1;animation:sdfast .5s infinite}
.sd-wave{fill:none;stroke:#ff5252;stroke-width:2.5;opacity:0;transform-box:view-box;transform-origin:100px 54px}
.alarm .sd-wave,.test .sd-wave,.co .sd-wave{animation:sdwave 1.2s ease-out infinite}
.test .sd-wave{stroke:var(--sd-cold)}.co .sd-wave{stroke:var(--sd-warn)}
.sd-wave.w2{animation-delay:.4s}.sd-wave.w3{animation-delay:.8s}
.sd-smoke{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.alarm .sd-smoke{animation:sdsmoke 4s ease-in infinite}
.alarm .sd-smoke.s2{animation-delay:1.3s}.alarm .sd-smoke.s3{animation-delay:2.6s}
.sd-gas{opacity:0}.co .sd-gas{animation:sdgas 3s ease-in-out infinite}
.sd-gc{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.gas .sd-smoke{display:none}
.gas.alarm .sd-gc{animation:sdsmoke 4s ease-in infinite}
.gas.alarm .sd-gc.g2{animation-delay:1.3s}.gas.alarm .sd-gc.g3{animation-delay:2.6s}
.sd-co{opacity:0}.co .sd-co{opacity:1}
.sd-btn{transform-box:fill-box;transform-origin:50% 50%}.test .sd-btn{animation:sdpress 1.2s infinite}
.sd-bat,.sd-fault{opacity:0}.low_battery .sd-bat{opacity:1;animation:sdbeat 2s infinite}.fault .sd-fault{opacity:1}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important}
@keyframes sdbeat{0%,92%,100%{fill-opacity:.25}95%{fill-opacity:1}}
@keyframes sdfast{50%{opacity:.15}}
@keyframes sdwave{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
@keyframes sdsmoke{0%{opacity:0;transform:translate(0,40px) scale(.6)}25%{opacity:.85}100%{opacity:0;transform:translate(0,-8px) scale(1.4)}}
@keyframes sdpress{0%,100%{transform:scale(1)}30%{transform:scale(.85)}}
@keyframes sdgas{0%,100%{opacity:0;transform:translateY(20px)}50%{opacity:.6;transform:translateY(0)}}
` + (window.applianceOfflineCss || '');

  /* éléments communs aux deux modèles : plafond, fumée, gaz, ondes, pictogrammes pile / défaut */
  const DEFS = `<linearGradient id="sdceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"/><stop offset="1" stop-color="#262c38"/></linearGradient>
    <radialGradient id="sdsmk"><stop offset="0" stop-color="#9aa3ad" stop-opacity=".9"/><stop offset="1" stop-color="#9aa3ad" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdgasg"><stop offset="0" stop-color="#ffb74d" stop-opacity=".7"/><stop offset="1" stop-color="#ffb74d" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdglowg"><stop offset="0" stop-color="#ff1744" stop-opacity=".8"/><stop offset="1" stop-color="#ff1744" stop-opacity="0"/></radialGradient>`;
  const BACK = `<rect x="0" y="0" width="200" height="12" fill="url(#sdceil)"/>
    <ellipse class="sd-smoke" cx="72" cy="122" rx="30" ry="14" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdsmk)"/>
    <ellipse class="sd-gc" cx="72" cy="122" rx="30" ry="14" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdgasg)"/>
    <ellipse class="sd-gas" cx="100" cy="120" rx="64" ry="18" fill="url(#sdgasg)"/>
    ${['', ' w2', ' w3'].map((w) => `<path class="sd-wave${w}" d="M54 70 Q44 54 54 38 M146 70 Q156 54 146 38"/>`).join('')}`;
  const ICONS = `<g class="sd-bat"><rect x="146" y="80" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="168" y="83" width="3" height="6" fill="#ffa000"/><rect x="149" y="83" width="4" height="6" fill="#ffa000"/></g>
    <g class="sd-fault"><path d="M157 76 L171 100 H143 Z" fill="#ffa000"/><path d="M157 84 V92" stroke="#222" stroke-width="2.4"/><circle cx="157" cy="96" r="1.4" fill="#222"/></g>`;

  const MODELS = {
    // cylindre compact : embase évasée, bouton-LED carré, bande grillagée
    cylinder: `<defs>${DEFS}
      <linearGradient id="sdcyl" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".6" stop-color="#f4f6f8"/><stop offset="1" stop-color="#b9c0c8"/></linearGradient>
      <linearGradient id="sdmesh" x1="0" x2="1"><stop offset="0" stop-color="#7d858e"/><stop offset=".35" stop-color="#e3e7eb"/><stop offset=".6" stop-color="#c5cbd1"/><stop offset="1" stop-color="#6f7780"/></linearGradient>
      <pattern id="sdholes" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#000" fill-opacity=".35"/></pattern></defs>
      ${BACK}
      <path d="M58 12 H142 L136 22 H64 Z" fill="url(#sdcyl)"/><path d="M64 22 H136" stroke="#9aa3ad" stroke-width="1"/>
      <rect x="66" y="22" width="68" height="36" fill="url(#sdcyl)"/>
      <rect x="66" y="58" width="68" height="14" fill="url(#sdmesh)"/><rect x="66" y="58" width="68" height="14" fill="url(#sdholes)"/>
      <path d="M66 58 H134 M66 72 H134" stroke="#8a929b" stroke-width=".8"/>
      <rect x="66" y="72" width="68" height="22" fill="url(#sdcyl)"/>
      <ellipse cx="100" cy="94" rx="34" ry="5" fill="#dfe4e9" stroke="#b5bdc6" stroke-width=".8"/><ellipse cx="100" cy="94.5" rx="9" ry="2" fill="#c7ced6"/>
      <text class="sd-co" x="100" y="86" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="38" r="16" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="94" y="32" width="12" height="12" rx="3" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <rect class="sd-led" x="96" y="34" width="8" height="8" rx="2"/>
      ${ICONS}`,
    // rond plat classique : socle, corps à fentes, bouton test et LED dessous
    round: `<defs>${DEFS}
      <linearGradient id="sdbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient></defs>
      ${BACK}
      <rect x="56" y="12" width="88" height="8" rx="2" fill="#e6eaef"/>
      <path d="M48 20 H152 Q152 50 140 56 H60 Q48 50 48 20 Z" fill="url(#sdbody)"/>
      <g stroke="#aab2bc" stroke-width="2.4" stroke-linecap="round"><path d="M58 30 V44 M68 30 V46 M78 30 V47 M122 30 V47 M132 30 V46 M142 30 V44"/></g>
      <text class="sd-co" x="100" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <ellipse cx="100" cy="56" rx="40" ry="7" fill="#e9edf2" stroke="#c4cbd3"/>
      <circle class="sd-glow" cx="124" cy="55" r="12" fill="url(#sdglowg)"/>
      <ellipse class="sd-btn" cx="100" cy="56" rx="13" ry="3.6" fill="#d7dde4" stroke="#b5bdc6"/>
      <circle class="sd-led" cx="124" cy="55" r="2.8"/>
      ${ICONS}`,
  };
  // détecteur de gaz sur prise murale (type Shelly Gas, #1036) : plaque de prise, boîtier blanc, capteur rond grillagé,
  // LED et bouton de test en bas ; le gaz (plus lourd que l'air pour le propane) s'accumule en bas
  MODELS.plug = `<defs>${DEFS}
      <linearGradient id="sdplug" x1="0" x2="1"><stop offset="0" stop-color="#d4d9df"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3f5f7"/><stop offset="1" stop-color="#c3c9d0"/></linearGradient>
      <pattern id="sdgrid" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#59616b"/></pattern></defs>
      ${BACK.replace(/<rect x="0" y="0" width="200" height="12"[^>]*\/>/, '')}
      <rect x="64" y="6" width="72" height="72" rx="8" fill="#e8ecf0" stroke="#c9d0d7"/>
      <rect x="69" y="11" width="62" height="62" rx="6" fill="none" stroke="#d3d9df"/>
      <rect x="70" y="16" width="60" height="96" rx="11" fill="url(#sdplug)" stroke="#b9c1c9"/>
      <path d="M74 106 Q100 112 126 106" stroke="#c5ccd3" stroke-width="1" fill="none"/>
      <circle cx="100" cy="50" r="19" fill="#eef1f4" stroke="#c2c9d1"/>
      <circle cx="100" cy="50" r="15" fill="url(#sdgrid)"/>
      <text class="sd-co" x="100" y="80" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="90" r="13" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="91" y="85" width="18" height="10" rx="5" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <circle class="sd-led" cx="100" cy="90" r="2.6"/>
      ${ICONS}`;
  /* Ring Alarm Smoke & CO Listener: under the ceiling, the smoke rises from the floor, carbon monoxide = orange molecules, both can be there together */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const RINGS = {
    // Straight on the face, as you see it when you look up at the ceiling
    ring_smoke_co: { n: 'Alarm Smoke & CO Listener', f: ['white'], cls: 'rkr', draw: (F, S) => `${S.halo(120, 98, 104, 99)}${S.puck(120, 98, 72, F)}<path d="M112.5 169.6H127.5V171.4Q127.5 173 126 173H114Q112.5 173 112.5 171.4Z" fill="${F.b}" stroke="${F.edge}" stroke-width=".6"/>
      <g class="rk-snd">${[82, 90].map((r) => { const x = r * .866, y = r * .5; return `<path d="M${120 - x} ${98 - y}A${r} ${r} 0 0 0 ${120 - x} ${98 + y}M${120 + x} ${98 - y}A${r} ${r} 0 0 1 ${120 + x} ${98 + y}"/>`; }).join('')}</g>
      <filter id="rksmo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter><g class="rk-smk" filter="url(#rksmo)">${[[50, 168, 17], [84, 178, 16], [120, 184, 16], [156, 177, 17], [190, 166, 15], [44, 34, 12], [192, 32, 12]].map(([x, y, r], i) => `<g class="s${i % 3}"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + r * .9}" cy="${y + 5}" r="${r * .75}"/><circle cx="${x - r * .8}" cy="${y + 3}" r="${r * .7}"/><circle cx="${x + r * .3}" cy="${y - r * .6}" r="${r * .7}"/></g>`).join('')}</g>
      <g class="rk-mol">${[[30, 42], [58, 20], [168, 20], [196, 42], [30, 154], [196, 154]].map(([x, y], i) => `<g class="s${i % 3}"><path d="M${x} ${y - 2}H${x + 13}M${x} ${y + 2}H${x + 13}" stroke="#8d4a00" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="6.6" fill="#454b52" stroke="#ffae42" stroke-width="1.5"/><circle cx="${x + 13}" cy="${y}" r="5.4" fill="#ff8c1a" stroke="#ffd08a" stroke-width="1.1"/></g>`).join('')}</g>` },
  };
  const RING_CSS = RK.css + (RK.note || '') + `svg.rkv{max-width:calc(240px * var(--illus-scale,1))}.rk-lamp,.rk-lg{fill:none;stroke:#5cb8f0;stroke-width:2.5;transition:stroke .3s}.rk-lg{stroke:var(--rk-c);stroke-width:8;opacity:0}.alarm .rk-lg,.co .rk-lg,.test .rk-lg,.fault .rk-lg{opacity:.35;animation:rkpulse .6s infinite}.alarm{--rk-c:var(--sd-alert)}.co,.fault{--rk-c:var(--sd-warn)}.test{--rk-c:var(--sd-cold)}.alarm .rk-lamp,.co .rk-lamp,.test .rk-lamp,.fault .rk-lamp{stroke:var(--rk-c);animation:rkpulse .6s infinite}.unavailable .rk-lamp{stroke:#8a929a}
.alarm .rk-halo,.co .rk-halo{opacity:.9;animation:rkpulse .9s infinite}.rk-snd{fill:none;stroke:var(--rk-c);stroke-width:2.6;stroke-linecap:round;opacity:0}.alarm .rk-snd,.co .rk-snd,.test .rk-snd{opacity:.9;animation:rkpulse .6s infinite}
.rk-smk,.rk-mol{opacity:0;transition:opacity .5s}.rk-smk{fill:#868f97}.alarm .rk-smk{opacity:.8}.withco .rk-mol{opacity:1}.alarm .rk-smk g{animation:rkrise 3.6s ease-in-out infinite alternate}.withco .rk-mol g{animation:rkrise 2.8s ease-in-out infinite alternate}.rkv .s1{animation-delay:-1.2s!important}.rkv .s2{animation-delay:-2.3s!important}@keyframes rkrise{to{transform:translate(5px,-12px)}}`;
  const SVG = (model, label) => `<svg viewBox="25 0 150 140" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}">${MODELS[model] || MODELS.cylinder}</svg>`;

  const TILES = [['since', 'mdi:clock-outline', 'show_since'], ['co_level', 'mdi:molecule-co', 'show_co'], ['battery', 'mdi:battery', 'show_battery'], ['temperature', 'mdi:thermometer', 'show_temperature'], ['level', 'mdi:gauge', 'show_level']];

  class ApplianceSmokeDetectorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery temperature', entity_smoke: 'binary_sensor@smoke!interconnected;binary_sensor@gas;event:alarm;sensor:gas_detected',
        entity_co: 'binary_sensor@carbon_monoxide!interconnected;sensor@carbon_monoxide', entity_test: 'binary_sensor:test_in_progress', entity_level: 'sensor:gas_concentration',
        entity_operation: 'sensor:self_test', entity_fault: 'binary_sensor:hardware_fault',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const smoke = ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'smoke') || ids.find((i) => /(smoke|fumee|fumée|rauch)/i.test(i)) || '';
      const dev = smoke.split('.')[1] || '\u0000';
      // Shelly Gas (#1036) : binary_sensor gas + capteurs du même appareil (concentration ppm, niveau d'alarme, état du capteur, autotest)
      const gas = !smoke && ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'gas');
      if (gas) {
        const pre = gas.split('.')[1].replace(/_gas$/, ''), mine = ids.filter((i) => i.startsWith('sensor.' + pre));
        const opt = (i) => (hass.states[i].attributes || {}).options || [], has = (w) => mine.find((i) => opt(i).includes(w)) || '';
        return {
          entity_smoke: gas, detector: 'gas', model: 'plug',
          entity_level: mine.find((i) => /ppm/i.test((hass.states[i].attributes || {}).unit_of_measurement || '')) || '',
          entity_alarm_state: has('heavy') || mine.find((i) => /alarm/.test(i)) || '',
          entity_operation: has('warmup') || mine.find((i) => /operation|sensor_state/.test(i)) || '',
          entity_test: has('running') || mine.find((i) => /self_test/.test(i)) || '',
        };
      }
      return {
        entity_smoke: smoke,
        entity_battery: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'battery' && i.includes(dev.split('_')[0])) || '',
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'cylinder', co_threshold: 50, battery_low: 20, show_status: true, show_offline_time: true, show_since: true, show_co: true, show_battery: true, show_temperature: true, show_level: true, show_buttons: true, ...c };
      // mode gaz : detector: gas, ou model: gas (alias) ; le dessin reste celui du détecteur de fumée
      if (c.model === 'gas') this._c.model = 'cylinder', this._c.detector = 'gas';
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    // textes : labels (config) > variante gaz (gas_<clé>) > langue > anglais
    _t(k) {
      const L = this._c && this._c.labels;
      if (L && L[k] != null && L[k] !== '') return String(L[k]);
      const tr = T[this._lang()];
      if (this._c && this._c.detector === 'gas') { const g = tr['gas_' + k] ?? T.en['gas_' + k]; if (g != null) return g; }
      return tr[k] ?? T.en[k] ?? k;
    }
    _l(k) { return this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // vrai si l'état annonce une alarme : on / detected / texte « fumée »…
    _on(s, words = []) {
      if (!this._ok(s)) return false;
      const v = String(s.state).trim().toLowerCase();
      if (OFF_RE.test(v) || /^(no|not|pas|kein|nessun|ingen|geen|nu |нет|nema)\b/.test(v)) return false;
      return ON_RE.test(v) || words.some((w) => (w.length > 3 ? v.includes(w) : v === w)); // mots courts : égalité stricte
    }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
    }
    _call(id, pressLike) {
      if (!this._hass || !id) return;
      const dom = id.split('.')[0];
      const off = { switch: 'turn_off', siren: 'turn_off', input_boolean: 'turn_off', light: 'turn_off' };
      const [d, s] = { button: ['button', 'press'], input_button: ['input_button', 'press'], script: ['script', 'turn_on'], automation: ['automation', 'trigger'], scene: ['scene', 'turn_on'] }[dom]
        || (pressLike ? [dom, 'turn_on'] : off[dom] ? [dom, off[dom]] : ['homeassistant', 'turn_off']);
      this._hass.callService(d, s, { entity_id: id });
    }

    _compute() {
      const c = this._c;
      const sS = this._st(c.entity_smoke), coS = this._st(c.entity_co);
      const smoke0 = this._on(sS, SMOKE_WORDS);
      // CO : binary_sensor, ou capteur en ppm comparé à co_threshold
      const coPpm = this._num(coS), coNumeric = !isNaN(coPpm) && !/^binary_sensor\./.test(c.entity_co || '');
      const co = coNumeric ? coPpm >= Number(c.co_threshold) : this._on(coS, ['co', 'carbon', 'monoxy', 'gas', 'gaz']);
      // niveau d'alarme (Shelly Gas : none / mild / heavy / test) et état du capteur (normal / warmup / fault)
      const aS = this._st(c.entity_alarm_state), av = this._ok(aS) ? String(aS.state).trim().toLowerCase() : '';
      const oS = this._st(c.entity_operation), ov = this._ok(oS) ? String(oS.state).trim().toLowerCase() : '';
      const heavy = /^(heavy|high|severe|alarm)$/.test(av), mild = /^(mild|low|light|warning|pre_?alarm)$/.test(av);
      const warmup = /^(warm_?up|warming_?up|init|initiali[sz]ing|preheat(ing)?)$/.test(ov);
      const test = this._on(this._st(c.entity_test), ['test', 'running', 'pending']) || /test/i.test(String(sS && sS.state)) || av === 'test';
      const smoke = smoke0 || heavy;
      const fault = this._on(this._st(c.entity_fault), ['fault', 'error', 'défaut', 'tamper', 'problem']) || /^(fault|error|failure|end_of_life)$/.test(ov);
      // batterie : capteur en %, ou binary_sensor battery (on = faible)
      const bS = this._st(c.entity_battery), bat = this._num(bS);
      const batBinary = !!bS && /^binary_sensor\./.test(c.entity_battery);
      const low = batBinary ? this._on(bS) : !isNaN(bat) && bat < Number(c.battery_low);
      // hors ligne : tous les capteurs (fumée, CO) muets, ou une partie seulement (l'autre ne doit pas faire croire que tout va bien)
      const ids = [c.entity_smoke, c.entity_co].filter(Boolean), dead = !this._ok(sS) && !this._ok(coS);
      const off = dead ? ids : ids.filter((i) => isOffline(this._hass, i)), partial = !dead && off.length > 0;
      const both = co && smoke, st = dead ? 'unavailable' : smoke ? 'alarm' : co ? 'co' : mild ? 'mild' : test ? 'test' : partial ? 'unavailable' : fault ? 'fault' : warmup ? 'warmup' : low ? 'low_battery' : 'ok';
      const vS = this._st(c.entity_valve), valveClosed = this._ok(vS) && /^(off|closed|closing)$/i.test(String(vS.state));
      return { st, both, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const ring = RINGS[this._c.model];
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="sdtitle"></div><div class="badge" id="sdbadge"></div></div>
        ${ring ? RK.svg(this._c.name || this._t('name'), ring, this._c.finish) : SVG(this._c.model, this._c.name || this._t('name'))}
        <div class="alert" id="sdalert"></div>
        <div class="ctl" id="sdctl"><button id="sdvalve"><ha-icon icon="mdi:valve"></ha-icon><span></span></button><button id="sdtest"><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span></span></button><button class="red" id="sdmute"><ha-icon icon="mdi:volume-off"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_smoke || this._c.entity_co));
      root.getElementById('sdtest').addEventListener('click', () => this._call(this._c.entity_test_button, true));
      root.getElementById('sdmute').addEventListener('click', () => this._call(this._c.entity_silence || this._c.entity_siren, false));
      // vanne de coupure (gaz) : bascule, comme sur la carte détecteur de fuite
      root.getElementById('sdvalve').addEventListener('click', () => {
        const id = this._c.entity_valve; if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        const run = () => this._hass.callService(['switch', 'valve', 'input_boolean'].includes(dom) ? dom : 'homeassistant', 'toggle', { entity_id: id });
        // réouverture de la vanne de gaz : confirmation « Annuler / OK », sauf confirm_actions: false (la fermeture reste immédiate)
        if (this._compute().valveClosed && this._c.confirm_actions !== false) window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run); else run();
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ since: c.entity_smoke, co_level: c.entity_co, battery: c.entity_battery, temperature: c.entity_temperature, level: c.entity_level }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, both, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial } = this._compute();
      const offline = st === 'unavailable' && off.length > 0;
      card.className = st + (offline ? ' offline' : '') + (offline && partial ? ' partial' : '') + (c.detector === 'gas' ? ' gas' : '') + (c.animations === false ? ' noanim' : '');
      if (RINGS[c.model]) {
        card.classList.toggle('withco', both || st === 'co');
        window.applianceMarks(r.querySelector('.marks'), this._hass, [['fumes', c.entity_smoke], ['co', c.entity_co], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['comm', c.entity_info]]);
      }
      r.getElementById('sdtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('sdbadge');
      badge.textContent = this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';

      const al = r.getElementById('sdalert');
      al.textContent = st === 'alarm' ? this._t('alarm_at').replace('{t}', this._time(sS.last_changed))
        : st === 'co' ? (coNumeric ? this._t('co_ppm').replace('{n}', String(Math.round(coPpm))) : this._t('co_detected'))
          : st === 'mild' ? (isNaN(this._num(this._st(c.entity_level))) ? this._t('mild_detail') : this._t('mild_ppm').replace('{n}', String(Math.round(this._num(this._st(c.entity_level))))))
            : st === 'warmup' ? this._t('warmup_detail')
              : st === 'fault' ? this._t('fault_detail') : '';
      if (offline && window.applianceOfflineAlert) window.applianceOfflineAlert(al, this._hass, off, { t: (k) => this._t(k), lang: this._lang(), names: partial, time: c.show_offline_time });
      al.classList.toggle('on', !!al.textContent);

      // « Tester » hors alarme, « Couper l'alarme » seulement pendant une alarme
      const alarming = st === 'alarm' || st === 'co' || st === 'mild';
      const bt = r.getElementById('sdtest'), bm = r.getElementById('sdmute');
      const bv = r.getElementById('sdvalve');
      bv.classList.toggle('hide', !c.entity_valve);
      bv.classList.toggle('red', alarming && !valveClosed);
      bv.querySelector('span').textContent = this._t(valveClosed ? 'open_valve' : 'close_valve');
      bt.classList.toggle('hide', !c.entity_test_button || alarming);
      bm.classList.toggle('hide', !(c.entity_silence || c.entity_siren) || !alarming);
      bt.disabled = !!c.entity_test_button && isOffline(this._hass, c.entity_test_button);
      bt.querySelector('span').textContent = this._t('test_button');
      bm.querySelector('span').textContent = this._t('silence');
      r.getElementById('sdctl').classList.toggle('hide', c.show_buttons === false || (bt.classList.contains('hide') && bm.classList.contains('hide') && bv.classList.contains('hide')));

      const lvS = this._st(c.entity_level), tS = this._st(c.entity_temperature), tc = window.applianceTemp ? window.applianceTemp(this._hass, c) : null;
      const temp = this._num(tS), tempV = tc ? tc.conv(temp, tS) : temp;
      const V = {
        since: [c.entity_smoke, this._ok(sS) ? this._time(sS.last_changed) : '--', '', ''],
        co_level: [coNumeric || c.entity_co, coNumeric ? String(Math.round(coPpm)) : this._t(this._ok(coS) ? (st === 'co' ? 'co_detected_short' : 'ok') : 'unavailable'), coNumeric ? 'ppm' : '', st === 'co' ? 'bad' : ''],
        battery: [c.entity_battery, batBinary ? this._t(low ? 'low' : 'ok') : isNaN(bat) ? '--' : String(Math.round(bat)), batBinary ? '' : '%', low ? 'warn' : ''],
        level: [c.entity_level, isNaN(this._num(lvS)) ? '--' : (Math.round(this._num(lvS) * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), (lvS && lvS.attributes && lvS.attributes.unit_of_measurement) || '', st === 'alarm' ? 'bad' : st === 'mild' ? 'warn' : ''],
        temperature: [c.entity_temperature, isNaN(tempV) ? '--' : (Math.round(tempV * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), tc ? tc.unit : '°C', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', cls === 'bad'); el.classList.toggle('warn', cls === 'warn');
        el.querySelector('.lbl').textContent = this._l(k === 'since' && st === 'alarm' ? 'alarm_tile' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  collect(TAG, ApplianceSmokeDetectorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSmokeDetectorCardEditor extends HTMLElement {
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
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'cylinder', label: tr.model_cylinder }, { value: 'round', label: tr.model_round }, { value: 'plug', label: tr.model_plug || T.en.model_plug }, ...RK.models(RINGS)] } } },
        { name: 'detector', selector: { select: { mode: 'dropdown', options: [{ value: 'smoke', label: tr.name }, { value: 'gas', label: tr.gas_name || T.en.gas_name }] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_smoke', ['binary_sensor', 'sensor', 'input_boolean', 'switch', 'event']),
        ent('entity_co', ['binary_sensor', 'sensor']),
        { name: 'co_threshold', default: 50, selector: { number: { min: 1, max: 1000, step: 1, mode: 'box', unit_of_measurement: 'ppm' } } },
        ent('entity_test', ['binary_sensor', 'sensor', 'input_boolean']),
        ent('entity_alarm_state', 'sensor'),
        ent('entity_operation', 'sensor'),
        ent('entity_test_button', ['button', 'input_button', 'script', 'switch']),
        ent('entity_silence', ['button', 'input_button', 'switch', 'siren', 'script', 'input_boolean']),
        ent('entity_siren', 'siren'),
        ent('entity_level', 'sensor'),
        ent('entity_valve', ['valve', 'switch', 'input_boolean']),
        ent('entity_fault', 'binary_sensor'),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        ...(RINGS[this._c.model] ? RK.fields('tamper info') : []),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('entity_temperature', 'sensor'),
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_offline_time'), bool('show_since'), bool('show_co'), bool('show_battery'), bool('show_temperature'), bool('show_level'), bool('show_buttons'), bool('animations')] },
      ].filter(Boolean);
      this._form.computeLabel = (s) => window.applianceEditorLabel(RK.label(s.name), this._hass);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
    }
  }
  collect(TAG + '-editor', ApplianceSmokeDetectorCardEditor);

  hiddenCards = hiddenCards || [];
  hiddenCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur de fumée ou de gaz animé (2 modèles) : alarme, CO, test, pile faible, défaut, boutons Tester et Couper l\'alarme.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smoke-detector.md',
  });
})();

/* Carte « Détecteur de fumée » — custom:appliance-smoke-detector-card
 * Détecteur fixé au plafond, deux modèles (option model) : cylinder (cylindre compact, bouton-LED carré, bande grillagée)
 * ou round (rond plat classique). Alarme : la fumée monte, la LED rouge clignote, des ondes sonores partent du détecteur.
 * CO (facultatif, entity_co : binary_sensor ou sensor en ppm) : nappe de gaz et ondes orange. Test : le bouton s'enfonce,
 * ondes bleues. Mode gaz (detector: gas, ou model: gas) : même dessin, textes « Gaz », nuage de gaz, entity_level / entity_valve /
 * entity_siren facultatifs. Pile faible / défaut : LED orange et pictogramme. Boutons « Tester » et « Couper l'alarme » facultatifs.
 */
(() => {
  const TAG = 'appliance-smoke-detector-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n smoke_detector*/{};

  /*@part unifi-sense*/

  // états reconnus : on / off des binary_sensor, et textes des capteurs (toutes langues des traductions)
  const ON_RE = /^(on|true|yes|1|detected|alarm|alarming|triggered|fire|smoke|emergency|active|gas|leak)$/i;
  const OFF_RE = /^(off|false|no|0|clear|idle|ok|normal|none|safe|not_detected|no_smoke|inactive|standby)$/i;
  const SMOKE_WORDS = ['smoke', 'alarm', 'fire', 'fumée', 'fumee', 'feu', 'rauch', 'feuer', 'fumo', 'incendio', 'røyk', 'brann', 'rook', 'brand', 'fum', 'incendiu', 'дым', 'пожар', 'dim', 'požar', 'дим', 'gas', 'gaz', 'methane', 'méthane', 'metan', 'lpg'];

  // card-helpers périmé (cache du navigateur) : la carte s'affiche sans le bandeau « hors ligne » au lieu de planter (#990)
  const isOffline = (hass, id) => !!window.applianceIsOffline && window.applianceIsOffline(hass, id);

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--sd-ok:var(--appliance-ok-color,#43a047);--sd-alert:var(--appliance-alert-color,#db4437);
  --sd-warn:var(--appliance-warn-color,#ffa000);--sd-cold:var(--appliance-cold-color,#2b9af9);transition:box-shadow .5s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok .badge{background:color-mix(in srgb,var(--sd-ok) 20%,transparent);color:var(--sd-ok)}
.alarm .badge{background:color-mix(in srgb,var(--sd-alert) 22%,transparent);color:var(--sd-alert)}
.co .badge,.mild .badge,.low_battery .badge,.fault .badge{background:color-mix(in srgb,var(--sd-warn) 22%,transparent);color:var(--sd-warn)}
.test .badge,.warmup .badge{background:color-mix(in srgb,var(--sd-cold) 22%,transparent);color:var(--sd-cold)}
ha-card.alarm{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-alert) 30%,transparent)}
ha-card.co,ha-card.mild{box-shadow:0 0 0 1px color-mix(in srgb,var(--sd-warn) 60%,transparent),0 0 22px color-mix(in srgb,var(--sd-warn) 25%,transparent)}
.alert{display:none;margin-top:2px;font-size:11px;color:var(--sd-alert);font-weight:500;text-align:center}
.alert.on{display:block}.co .alert,.mild .alert,.fault .alert{color:var(--sd-warn)}.warmup .alert{color:var(--sd-cold)}
svg{display:block;width:100%;max-width:calc(200px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer;overflow:visible}
.ctl{display:flex;justify-content:center;gap:6px;margin-top:6px}.ctl.hide,.ctl button.hide{display:none}
.ctl button{display:flex;align-items:center;gap:4px;border:0;border-radius:10px;padding:6px 14px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button.red{background:color-mix(in srgb,var(--sd-alert) 25%,var(--secondary-background-color))}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--sd-alert)}.tile.warn .v{color:var(--sd-warn)}
/* ---- illustration ---- */
.sd-led{fill:#2e7d32}
.ok .sd-led{animation:sdbeat 6s infinite}
.alarm .sd-led,.co .sd-led,.test .sd-led{fill:#ff1744;animation:sdfast .5s infinite}
.low_battery .sd-led,.fault .sd-led{fill:#ffa000;animation:sdbeat 3s infinite}
.mild .sd-led{fill:#ffa000;animation:sdfast .8s infinite}.warmup .sd-led{fill:#29b6f6;animation:sdfast 1.6s infinite}
.mild .sd-wave{animation:sdwave 1.8s ease-out infinite;stroke:var(--sd-warn)}.mild .sd-gas{animation:sdgas 3s ease-in-out infinite}
.unavailable .sd-led{fill:#444}
.sd-glow{opacity:0}.alarm .sd-glow,.co .sd-glow,.test .sd-glow{opacity:1;animation:sdfast .5s infinite}
.sd-wave{fill:none;stroke:#ff5252;stroke-width:2.5;opacity:0;transform-box:view-box;transform-origin:100px 54px}
.alarm .sd-wave,.test .sd-wave,.co .sd-wave{animation:sdwave 1.2s ease-out infinite}
.test .sd-wave{stroke:var(--sd-cold)}.co .sd-wave{stroke:var(--sd-warn)}
.sd-wave.w2{animation-delay:.4s}.sd-wave.w3{animation-delay:.8s}
.sd-smoke{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.alarm .sd-smoke{animation:sdsmoke 4s ease-in infinite}
.alarm .sd-smoke.s2{animation-delay:1.3s}.alarm .sd-smoke.s3{animation-delay:2.6s}
.sd-gas{opacity:0}.co .sd-gas{animation:sdgas 3s ease-in-out infinite}
.sd-gc{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.gas .sd-smoke{display:none}
.gas.alarm .sd-gc{animation:sdsmoke 4s ease-in infinite}
.gas.alarm .sd-gc.g2{animation-delay:1.3s}.gas.alarm .sd-gc.g3{animation-delay:2.6s}
.sd-co{opacity:0}.co .sd-co{opacity:1}
.sd-btn{transform-box:fill-box;transform-origin:50% 50%}.test .sd-btn{animation:sdpress 1.2s infinite}
.sd-bat,.sd-fault{opacity:0}.low_battery .sd-bat{opacity:1;animation:sdbeat 2s infinite}.fault .sd-fault{opacity:1}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important}
@keyframes sdbeat{0%,92%,100%{fill-opacity:.25}95%{fill-opacity:1}}
@keyframes sdfast{50%{opacity:.15}}
@keyframes sdwave{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.5)}}
@keyframes sdsmoke{0%{opacity:0;transform:translate(0,40px) scale(.6)}25%{opacity:.85}100%{opacity:0;transform:translate(0,-8px) scale(1.4)}}
@keyframes sdpress{0%,100%{transform:scale(1)}30%{transform:scale(.85)}}
@keyframes sdgas{0%,100%{opacity:0;transform:translateY(20px)}50%{opacity:.6;transform:translateY(0)}}
` + USP.css + (window.applianceOfflineCss || '');

  /* éléments communs aux deux modèles : plafond, fumée, gaz, ondes, pictogrammes pile / défaut */
  const DEFS = `<linearGradient id="sdceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"/><stop offset="1" stop-color="#262c38"/></linearGradient>
    <radialGradient id="sdsmk"><stop offset="0" stop-color="#9aa3ad" stop-opacity=".9"/><stop offset="1" stop-color="#9aa3ad" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdgasg"><stop offset="0" stop-color="#ffb74d" stop-opacity=".7"/><stop offset="1" stop-color="#ffb74d" stop-opacity="0"/></radialGradient>
    <radialGradient id="sdglowg"><stop offset="0" stop-color="#ff1744" stop-opacity=".8"/><stop offset="1" stop-color="#ff1744" stop-opacity="0"/></radialGradient>`;
  const BACK = `<rect x="0" y="0" width="200" height="12" fill="url(#sdceil)"/>
    <ellipse class="sd-smoke" cx="72" cy="122" rx="30" ry="14" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdsmk)"/>
    <ellipse class="sd-smoke s3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdsmk)"/>
    <ellipse class="sd-gc" cx="72" cy="122" rx="30" ry="14" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g2" cx="128" cy="126" rx="34" ry="15" fill="url(#sdgasg)"/>
    <ellipse class="sd-gc g3" cx="100" cy="114" rx="26" ry="12" fill="url(#sdgasg)"/>
    <ellipse class="sd-gas" cx="100" cy="120" rx="64" ry="18" fill="url(#sdgasg)"/>
    ${['', ' w2', ' w3'].map((w) => `<path class="sd-wave${w}" d="M54 70 Q44 54 54 38 M146 70 Q156 54 146 38"/>`).join('')}`;
  const ICONS = `<g class="sd-bat"><rect x="146" y="80" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="168" y="83" width="3" height="6" fill="#ffa000"/><rect x="149" y="83" width="4" height="6" fill="#ffa000"/></g>
    <g class="sd-fault"><path d="M157 76 L171 100 H143 Z" fill="#ffa000"/><path d="M157 84 V92" stroke="#222" stroke-width="2.4"/><circle cx="157" cy="96" r="1.4" fill="#222"/></g>`;

  const MODELS = {
    // cylindre compact : embase évasée, bouton-LED carré, bande grillagée
    cylinder: `<defs>${DEFS}
      <linearGradient id="sdcyl" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".6" stop-color="#f4f6f8"/><stop offset="1" stop-color="#b9c0c8"/></linearGradient>
      <linearGradient id="sdmesh" x1="0" x2="1"><stop offset="0" stop-color="#7d858e"/><stop offset=".35" stop-color="#e3e7eb"/><stop offset=".6" stop-color="#c5cbd1"/><stop offset="1" stop-color="#6f7780"/></linearGradient>
      <pattern id="sdholes" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#000" fill-opacity=".35"/></pattern></defs>
      ${BACK}
      <path d="M58 12 H142 L136 22 H64 Z" fill="url(#sdcyl)"/><path d="M64 22 H136" stroke="#9aa3ad" stroke-width="1"/>
      <rect x="66" y="22" width="68" height="36" fill="url(#sdcyl)"/>
      <rect x="66" y="58" width="68" height="14" fill="url(#sdmesh)"/><rect x="66" y="58" width="68" height="14" fill="url(#sdholes)"/>
      <path d="M66 58 H134 M66 72 H134" stroke="#8a929b" stroke-width=".8"/>
      <rect x="66" y="72" width="68" height="22" fill="url(#sdcyl)"/>
      <ellipse cx="100" cy="94" rx="34" ry="5" fill="#dfe4e9" stroke="#b5bdc6" stroke-width=".8"/><ellipse cx="100" cy="94.5" rx="9" ry="2" fill="#c7ced6"/>
      <text class="sd-co" x="100" y="86" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="38" r="16" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="94" y="32" width="12" height="12" rx="3" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <rect class="sd-led" x="96" y="34" width="8" height="8" rx="2"/>
      ${ICONS}`,
    // rond plat classique : socle, corps à fentes, bouton test et LED dessous
    round: `<defs>${DEFS}
      <linearGradient id="sdbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient></defs>
      ${BACK}
      <rect x="56" y="12" width="88" height="8" rx="2" fill="#e6eaef"/>
      <path d="M48 20 H152 Q152 50 140 56 H60 Q48 50 48 20 Z" fill="url(#sdbody)"/>
      <g stroke="#aab2bc" stroke-width="2.4" stroke-linecap="round"><path d="M58 30 V44 M68 30 V46 M78 30 V47 M122 30 V47 M132 30 V46 M142 30 V44"/></g>
      <text class="sd-co" x="100" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <ellipse cx="100" cy="56" rx="40" ry="7" fill="#e9edf2" stroke="#c4cbd3"/>
      <circle class="sd-glow" cx="124" cy="55" r="12" fill="url(#sdglowg)"/>
      <ellipse class="sd-btn" cx="100" cy="56" rx="13" ry="3.6" fill="#d7dde4" stroke="#b5bdc6"/>
      <circle class="sd-led" cx="124" cy="55" r="2.8"/>
      ${ICONS}`,
  };
  // détecteur de gaz sur prise murale (type Shelly Gas, #1036) : plaque de prise, boîtier blanc, capteur rond grillagé,
  // LED et bouton de test en bas ; le gaz (plus lourd que l'air pour le propane) s'accumule en bas
  MODELS.plug = `<defs>${DEFS}
      <linearGradient id="sdplug" x1="0" x2="1"><stop offset="0" stop-color="#d4d9df"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3f5f7"/><stop offset="1" stop-color="#c3c9d0"/></linearGradient>
      <pattern id="sdgrid" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#59616b"/></pattern></defs>
      ${BACK.replace(/<rect x="0" y="0" width="200" height="12"[^>]*\/>/, '')}
      <rect x="64" y="6" width="72" height="72" rx="8" fill="#e8ecf0" stroke="#c9d0d7"/>
      <rect x="69" y="11" width="62" height="62" rx="6" fill="none" stroke="#d3d9df"/>
      <rect x="70" y="16" width="60" height="96" rx="11" fill="url(#sdplug)" stroke="#b9c1c9"/>
      <path d="M74 106 Q100 112 126 106" stroke="#c5ccd3" stroke-width="1" fill="none"/>
      <circle cx="100" cy="50" r="19" fill="#eef1f4" stroke="#c2c9d1"/>
      <circle cx="100" cy="50" r="15" fill="url(#sdgrid)"/>
      <text class="sd-co" x="100" y="80" text-anchor="middle" font-size="8" font-weight="700" fill="#e65100" font-family="sans-serif">CO</text>
      <circle class="sd-glow" cx="100" cy="90" r="13" fill="url(#sdglowg)"/>
      <rect class="sd-btn" x="91" y="85" width="18" height="10" rx="5" fill="#e3e7eb" stroke="#c2c9d1" stroke-width=".8"/>
      <circle class="sd-led" cx="100" cy="90" r="2.6"/>
      ${ICONS}`;
  const SVG = (model, label) => `<svg viewBox="25 0 150 140" role="img" aria-label="${String(label).replace(/[&<>"]/g, '')}">${MODELS[model] || MODELS.cylinder}</svg>`;

  const TILES = [['since', 'mdi:clock-outline', 'show_since'], ['co_level', 'mdi:molecule-co', 'show_co'], ['battery', 'mdi:battery', 'show_battery'], ['temperature', 'mdi:thermometer', 'show_temperature'], ['level', 'mdi:gauge', 'show_level']];

  class ApplianceSmokeDetectorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery temperature', entity_smoke: 'binary_sensor@smoke!interconnected;binary_sensor@gas;event:alarm;sensor:gas_detected',
        entity_co: 'binary_sensor@carbon_monoxide!interconnected;sensor@carbon_monoxide', entity_test: 'binary_sensor:test_in_progress', entity_level: 'sensor:gas_concentration',
        entity_operation: 'sensor:self_test', entity_fault: 'binary_sensor:hardware_fault',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const smoke = ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'smoke') || ids.find((i) => /(smoke|fumee|fumée|rauch)/i.test(i)) || '';
      const dev = smoke.split('.')[1] || '\u0000';
      // Shelly Gas (#1036) : binary_sensor gas + capteurs du même appareil (concentration ppm, niveau d'alarme, état du capteur, autotest)
      const gas = !smoke && ids.find((i) => i.startsWith('binary_sensor.') && dc(i) === 'gas');
      if (gas) {
        const pre = gas.split('.')[1].replace(/_gas$/, ''), mine = ids.filter((i) => i.startsWith('sensor.' + pre));
        const opt = (i) => (hass.states[i].attributes || {}).options || [], has = (w) => mine.find((i) => opt(i).includes(w)) || '';
        return {
          entity_smoke: gas, detector: 'gas', model: 'plug',
          entity_level: mine.find((i) => /ppm/i.test((hass.states[i].attributes || {}).unit_of_measurement || '')) || '',
          entity_alarm_state: has('heavy') || mine.find((i) => /alarm/.test(i)) || '',
          entity_operation: has('warmup') || mine.find((i) => /operation|sensor_state/.test(i)) || '',
          entity_test: has('running') || mine.find((i) => /self_test/.test(i)) || '',
        };
      }
      return {
        entity_smoke: smoke,
        entity_battery: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'battery' && i.includes(dev.split('_')[0])) || '',
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'cylinder', co_threshold: 50, battery_low: 20, show_status: true, show_offline_time: true, show_since: true, show_co: true, show_battery: true, show_temperature: true, show_level: true, show_buttons: true, ...c };
      // mode gaz : detector: gas, ou model: gas (alias) ; le dessin reste celui du détecteur de fumée
      if (c.model === 'gas') this._c.model = 'cylinder', this._c.detector = 'gas';
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    // textes : labels (config) > variante gaz (gas_<clé>) > langue > anglais
    _t(k) {
      const L = this._c && this._c.labels;
      if (L && L[k] != null && L[k] !== '') return String(L[k]);
      const tr = T[this._lang()];
      if (this._c && this._c.detector === 'gas') { const g = tr['gas_' + k] ?? T.en['gas_' + k]; if (g != null) return g; }
      return tr[k] ?? T.en[k] ?? k;
    }
    _l(k) { return this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(s) { if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // vrai si l'état annonce une alarme : on / detected / texte « fumée »…
    _on(s, words = []) {
      if (!this._ok(s)) return false;
      const v = String(s.state).trim().toLowerCase();
      if (OFF_RE.test(v) || /^(no|not|pas|kein|nessun|ingen|geen|nu |нет|nema)\b/.test(v)) return false;
      return ON_RE.test(v) || words.some((w) => (w.length > 3 ? v.includes(w) : v === w)); // mots courts : égalité stricte
    }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
    }
    _call(id, pressLike) {
      if (!this._hass || !id) return;
      const dom = id.split('.')[0];
      const off = { switch: 'turn_off', siren: 'turn_off', input_boolean: 'turn_off', light: 'turn_off' };
      const [d, s] = { button: ['button', 'press'], input_button: ['input_button', 'press'], script: ['script', 'turn_on'], automation: ['automation', 'trigger'], scene: ['scene', 'turn_on'] }[dom]
        || (pressLike ? [dom, 'turn_on'] : off[dom] ? [dom, off[dom]] : ['homeassistant', 'turn_off']);
      this._hass.callService(d, s, { entity_id: id });
    }

    _compute() {
      const c = this._c;
      // UniFi: one event (or text) entity says smoke or co
      const usp = USP.has(c.model), sS = usp ? USP.calm(this._st(c.entity_smoke), c.entity_smoke) : this._st(c.entity_smoke), isCo = usp && !!sS && /^co$/i.test(sS.state);
      const coS = usp ? USP.calm(this._st(c.entity_co), c.entity_co) || (sS && { ...sS, state: isCo ? 'on' : this._ok(sS) ? 'off' : sS.state }) : this._st(c.entity_co);
      const smoke0 = this._on(sS, SMOKE_WORDS);
      // CO : binary_sensor, ou capteur en ppm comparé à co_threshold
      const coPpm = this._num(coS), coNumeric = !isNaN(coPpm) && !/^binary_sensor\./.test(c.entity_co || '');
      const co = coNumeric ? coPpm >= Number(c.co_threshold) : this._on(coS, ['co', 'carbon', 'monoxy', 'gas', 'gaz']);
      // niveau d'alarme (Shelly Gas : none / mild / heavy / test) et état du capteur (normal / warmup / fault)
      const aS = this._st(c.entity_alarm_state), av = this._ok(aS) ? String(aS.state).trim().toLowerCase() : '';
      const oS = this._st(c.entity_operation), ov = this._ok(oS) ? String(oS.state).trim().toLowerCase() : '';
      const heavy = /^(heavy|high|severe|alarm)$/.test(av), mild = /^(mild|low|light|warning|pre_?alarm)$/.test(av);
      const warmup = /^(warm_?up|warming_?up|init|initiali[sz]ing|preheat(ing)?)$/.test(ov);
      const test = this._on(this._st(c.entity_test), ['test', 'running', 'pending']) || /test/i.test(String(sS && sS.state)) || av === 'test';
      const smoke = smoke0 || heavy;
      const fault = this._on(this._st(c.entity_fault), ['fault', 'error', 'défaut', 'tamper', 'problem']) || /^(fault|error|failure|end_of_life)$/.test(ov);
      // batterie : capteur en %, ou binary_sensor battery (on = faible)
      const bS = this._st(c.entity_battery), bat = this._num(bS);
      const batBinary = !!bS && /^binary_sensor\./.test(c.entity_battery);
      const low = batBinary ? this._on(bS) : !isNaN(bat) && bat < Number(c.battery_low);
      // hors ligne : tous les capteurs (fumée, CO) muets, ou une partie seulement (l'autre ne doit pas faire croire que tout va bien)
      const ids = [c.entity_smoke, c.entity_co].filter(Boolean), dead = !this._ok(sS) && !this._ok(coS);
      const off = dead ? ids : ids.filter((i) => isOffline(this._hass, i)), partial = !dead && off.length > 0;
      const st = dead ? 'unavailable' : smoke ? 'alarm' : co ? 'co' : mild ? 'mild' : test ? 'test' : partial ? 'unavailable' : fault ? 'fault' : warmup ? 'warmup' : low ? 'low_battery' : 'ok';
      const vS = this._st(c.entity_valve), valveClosed = this._ok(vS) && /^(off|closed|closing)$/i.test(String(vS.state));
      return { st, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial };
    }

    _title() { return this._c.name || (USP.has(this._c.model) ? USP.title(this._c.model) : this._t('name')); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="sdtitle"></div><div class="badge" id="sdbadge"></div></div>
        ${USP.has(this._c.model) ? USP.svg(this._title()) : SVG(this._c.model, this._c.name || this._t('name'))}
        <div class="alert" id="sdalert"></div>
        <div class="ctl" id="sdctl"><button id="sdvalve"><ha-icon icon="mdi:valve"></ha-icon><span></span></button><button id="sdtest"><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span></span></button><button class="red" id="sdmute"><ha-icon icon="mdi:volume-off"></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_smoke || this._c.entity_co));
      root.getElementById('sdtest').addEventListener('click', () => this._call(this._c.entity_test_button, true));
      root.getElementById('sdmute').addEventListener('click', () => this._call(this._c.entity_silence || this._c.entity_siren, false));
      // vanne de coupure (gaz) : bascule, comme sur la carte détecteur de fuite
      root.getElementById('sdvalve').addEventListener('click', () => {
        const id = this._c.entity_valve; if (!this._hass || !id) return;
        const dom = id.split('.')[0];
        const run = () => this._hass.callService(['switch', 'valve', 'input_boolean'].includes(dom) ? dom : 'homeassistant', 'toggle', { entity_id: id });
        // réouverture de la vanne de gaz : confirmation « Annuler / OK », sauf confirm_actions: false (la fermeture reste immédiate)
        if (this._compute().valveClosed && this._c.confirm_actions !== false) window.applianceConfirm(this, { action: 'toggle', confirmation: true }, run); else run();
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ since: c.entity_smoke, co_level: c.entity_co, battery: c.entity_battery, temperature: c.entity_temperature, level: c.entity_level }[el.dataset.k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, sS, coS, coPpm, coNumeric, bS, bat, batBinary, low, valveClosed, off, partial } = this._compute();
      const offline = st === 'unavailable' && off.length > 0;
      card.className = st + (offline ? ' offline' : '') + (offline && partial ? ' partial' : '') + (c.detector === 'gas' ? ' gas' : '') + (c.animations === false ? ' noanim' : '');
      r.getElementById('sdtitle').textContent = this._title();
      if (USP.has(c.model)) USP.draw(this, [[c.entity_smoke, 'smoke'], [c.entity_co, 'co'], [c.entity_battery, 'battery'], ...(Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id])]);
      const badge = r.getElementById('sdbadge');
      badge.textContent = this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';

      const al = r.getElementById('sdalert');
      al.textContent = st === 'alarm' ? this._t('alarm_at').replace('{t}', this._time(sS.last_changed))
        : st === 'co' ? (coNumeric ? this._t('co_ppm').replace('{n}', String(Math.round(coPpm))) : this._t('co_detected'))
          : st === 'mild' ? (isNaN(this._num(this._st(c.entity_level))) ? this._t('mild_detail') : this._t('mild_ppm').replace('{n}', String(Math.round(this._num(this._st(c.entity_level))))))
            : st === 'warmup' ? this._t('warmup_detail')
              : st === 'fault' ? this._t('fault_detail') : '';
      if (offline && window.applianceOfflineAlert) window.applianceOfflineAlert(al, this._hass, off, { t: (k) => this._t(k), lang: this._lang(), names: partial, time: c.show_offline_time });
      al.classList.toggle('on', !!al.textContent);

      // « Tester » hors alarme, « Couper l'alarme » seulement pendant une alarme
      const alarming = st === 'alarm' || st === 'co' || st === 'mild';
      const bt = r.getElementById('sdtest'), bm = r.getElementById('sdmute');
      const bv = r.getElementById('sdvalve');
      bv.classList.toggle('hide', !c.entity_valve);
      bv.classList.toggle('red', alarming && !valveClosed);
      bv.querySelector('span').textContent = this._t(valveClosed ? 'open_valve' : 'close_valve');
      bt.classList.toggle('hide', !c.entity_test_button || alarming);
      bm.classList.toggle('hide', !(c.entity_silence || c.entity_siren) || !alarming);
      bt.disabled = !!c.entity_test_button && isOffline(this._hass, c.entity_test_button);
      bt.querySelector('span').textContent = this._t('test_button');
      bm.querySelector('span').textContent = this._t('silence');
      r.getElementById('sdctl').classList.toggle('hide', c.show_buttons === false || (bt.classList.contains('hide') && bm.classList.contains('hide') && bv.classList.contains('hide')));

      const lvS = this._st(c.entity_level), tS = this._st(c.entity_temperature), tc = window.applianceTemp ? window.applianceTemp(this._hass, c) : null;
      const temp = this._num(tS), tempV = tc ? tc.conv(temp, tS) : temp;
      const V = {
        since: [c.entity_smoke, this._ok(sS) ? this._time(sS.last_changed) : '--', '', ''],
        co_level: [coNumeric || c.entity_co, coNumeric ? String(Math.round(coPpm)) : this._t(this._ok(coS) ? (st === 'co' ? 'co_detected_short' : 'ok') : 'unavailable'), coNumeric ? 'ppm' : '', st === 'co' ? 'bad' : ''],
        battery: [c.entity_battery, batBinary ? this._t(low ? 'low' : 'ok') : isNaN(bat) ? '--' : String(Math.round(bat)), batBinary ? '' : '%', low ? 'warn' : ''],
        level: [c.entity_level, isNaN(this._num(lvS)) ? '--' : (Math.round(this._num(lvS) * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), (lvS && lvS.attributes && lvS.attributes.unit_of_measurement) || '', st === 'alarm' ? 'bad' : st === 'mild' ? 'warn' : ''],
        temperature: [c.entity_temperature, isNaN(tempV) ? '--' : (Math.round(tempV * 10) / 10).toLocaleString(window.applianceLocale(this._c, this._hass)), tc ? tc.unit : '°C', ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', cls === 'bad'); el.classList.toggle('warn', cls === 'warn');
        el.querySelector('.lbl').textContent = this._l(k === 'since' && st === 'alarm' ? 'alarm_tile' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  register(TAG, ApplianceSmokeDetectorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSmokeDetectorCardEditor extends HTMLElement {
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
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'cylinder', label: tr.model_cylinder }, { value: 'round', label: tr.model_round }, { value: 'plug', label: tr.model_plug || T.en.model_plug }, ...USP.options('unifi_smoke_co')] } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        { name: 'detector', selector: { select: { mode: 'dropdown', options: [{ value: 'smoke', label: tr.name }, { value: 'gas', label: tr.gas_name || T.en.gas_name }] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity_smoke', ['binary_sensor', 'sensor', 'input_boolean', 'switch', 'event']),
        ent('entity_co', ['binary_sensor', 'sensor']),
        { name: 'co_threshold', default: 50, selector: { number: { min: 1, max: 1000, step: 1, mode: 'box', unit_of_measurement: 'ppm' } } },
        ent('entity_test', ['binary_sensor', 'sensor', 'input_boolean']),
        ent('entity_alarm_state', 'sensor'),
        ent('entity_operation', 'sensor'),
        ent('entity_test_button', ['button', 'input_button', 'script', 'switch']),
        ent('entity_silence', ['button', 'input_button', 'switch', 'siren', 'script', 'input_boolean']),
        ent('entity_siren', 'siren'),
        ent('entity_level', 'sensor'),
        ent('entity_valve', ['valve', 'switch', 'input_boolean']),
        ent('entity_fault', 'binary_sensor'),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('entity_temperature', 'sensor'),
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_offline_time'), bool('show_since'), bool('show_co'), bool('show_battery'), bool('show_temperature'), bool('show_level'), bool('show_buttons'), bool('animations')] },
      ].filter(Boolean);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  register(TAG + '-editor', ApplianceSmokeDetectorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur de fumée ou de gaz animé (2 modèles) : alarme, CO, test, pile faible, défaut, boutons Tester et Couper l\'alarme.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smoke-detector.md',
  });
})();

})();
