/* Carte « Coordinateur Zigbee » — custom:appliance-zigbee-coordinator-card
 * Coordinateur Zigbee en photo détourée (SMLIGHT SLZB-06) avec ses LED animées : LED Zigbee2MQTT (verte quand le bridge
 * est connecté, rouge clignotante si un redémarrage est requis) et les deux LED du port Ethernet (lien / activité).
 * Boutons : autoriser l'appairage (switch, confirmation), redémarrer le cœur / Zigbee (button, confirmation).
 * Tuiles : températures (cœur, puce Zigbee), RAM, disponibilité Zigbee, version du bridge.
 */
(() => {
  const sonoffStyle = `
    ha-card.compact:has(svg.sonoff){display:flex;flex-direction:column;padding:6px;box-sizing:border-box}
    ha-card.compact svg.sonoff{flex:1 1 125px;min-height:0;max-height:140px;width:100%;margin:3px auto}
    ha-card.compact:has(svg.sonoff) .head{flex:none;gap:3px}
    ha-card.compact:has(svg.sonoff) .title{font-size:12px;line-height:15px}
    ha-card.compact:has(svg.sonoff) .badge{font-size:10px;padding:1px 5px}
    ha-card.compact:has(svg.sonoff) .tiles{grid-template-columns:repeat(auto-fit,minmax(86px,1fr));margin-top:2px;gap:3px}
    ha-card.compact:has(svg.sonoff) .tile{padding:2px}
    ha-card.compact:has(svg.sonoff) .line{margin-top:1px}

    .sonoff .signal{opacity:0;transition:opacity .32s ease}
    .motion .sonoff .signal,.online .sonoff .signal{opacity:1}
    .sonoff .magnet{transition:transform .32s ease}
    .open .sonoff .magnet,.left_open .sonoff .magnet{transform:translateX(31px)}
    .unknown .sonoff .magnet,.unavailable .sonoff .magnet{visibility:hidden}
    .unknown .sonoff *,.unavailable .sonoff *,.noanim .sonoff *{transition:none}
    @media(prefers-reduced-motion:reduce){.sonoff *{transition:none!important}}
  `;
  const sonoffArt = (label, body) => `<svg class="sonoff" data-view="front" viewBox="0 0 240 200" role="img" aria-label="SONOFF ${label}">
    <defs>
      <linearGradient id="shell"><stop stop-color="#c6c7cb"/><stop offset=".04" stop-color="#e9e9ed"/><stop offset=".22" stop-color="#fcfcfe"/><stop offset=".62" stop-color="#f1f0f4"/><stop offset=".95" stop-color="#d6d6db"/><stop offset="1" stop-color="#babcc2"/></linearGradient>
      <linearGradient id="lip" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset=".15" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-opacity="0"/><stop offset="1" stop-color="#424054" stop-opacity=".22"/></linearGradient>
      <radialGradient id="shade"><stop stop-color="#182231" stop-opacity=".31"/><stop offset="1" stop-color="#182231" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="120" cy="178" rx="82" ry="9" fill="url(#shade)"/>${body}</svg>`;
  function dongleFace(m) {
    if(m.radio){
      const twin=['M','MP10'].includes(m.radio), nano=m.radio==='LMG21', left=m.radio==='PP10';
      const [x,y,w,h]=twin?[36,139,168,31]:nano?[98,137,44,26]:[85,141,70,23];
      const finish=nano?'#28282b':m.radio.endsWith('10')?'#415952':'#50546b';
      const aerial=a=>`<g transform="translate(${a} 0)">
        <rect x="-6" y="${nano?18:11}" width="12" height="145" rx="6" fill="url(#rubber)"/>
        <rect x="-7" y="113" width="14" height="42" rx="5" fill="url(#rubber)" stroke="#1b1b1c"/>
        <rect x="-4" y="119" width="1" height="19" fill="#555"/>
        <circle cy="150" r="7" fill="#222" stroke="#454548"/><circle cy="150" r="3" fill="#17171a"/></g>`;
      return sonoffArt('Dongle-'+m.radio,`<g data-case="${m.radio}">
        <defs><linearGradient id="rubber"><stop stop-color="#101014"/><stop offset=".32" stop-color="#444347"/><stop offset=".7" stop-color="#222226"/><stop offset="1" stop-color="#111"/></linearGradient></defs>
        <g transform="${left?'translate(240 0) scale(-1 1)':''}">
          ${twin?`<rect x="15" y="142" width="210" height="16" rx="7" fill="url(#rubber)"/>${aerial(15)}`:
          `<g transform="translate(${x-36} ${y+h/2-12})"><g transform="translate(14 5) scale(.62)"><rect width="38" height="24" rx="1" fill="url(#shell)" stroke="#929598"/><rect width="38" height="24" fill="url(#lip)"/><path fill="#434449" d="M9 4h8v5H9zM9 15h8v5H9z"/></g></g>`}
          <rect x="${x+w-3}" y="142" width="26" height="16" rx="5" fill="url(#rubber)"/>${aerial(twin?225:x+w+20)}
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${nano?9:4}" fill="${finish}" stroke="#15191f"/>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#lip)"/>
          <path d="M${x+4} ${y+2}v${h-4}m${w-8} 0v-${h-4}" stroke="#131419" opacity=".65"/>
        </g></g>`);
    }
    const w = m.usb === 'P' ? 130 : 100;
    return sonoffArt(m.label,`
      <defs>
        <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#131419"/><stop offset=".12" stop-color="#55565b"/><stop offset=".38" stop-color="#222328"/><stop offset=".7" stop-color="#38383e"/><stop offset=".95" stop-color="#121316"/></linearGradient>
      </defs>
      <g transform="translate(${(190-w)/2} 73)">
        <path d="M${w} 16h23v12h-23" fill="#c39a55"/>
        <path d="M${w+8} 22h19V-41" fill="none" stroke="#16171b" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M${w+24} 18V-41" stroke="#494b50" stroke-width="2" stroke-linecap="round"/>
        <rect width="${w}" height="44" rx="3" fill="url(#metal)" stroke="#15161a"/>
        ${[3,7,11,33,37,41].map(y=>`<path d="M2 ${y}h${w-4}" stroke="#050607" stroke-width="2"/><path d="M2 ${y+1}h${w-4}" stroke="#686970"/>`).join('')}
        <text x="7" y="25" font-family="sans-serif" font-size="9" fill="#cecfd4">Sonoff</text>
        <rect x="-21" y="12" width="21" height="20" fill="url(#shell)" stroke="#8b8b8b"/>
        <path d="M-15 15h5v4h-5zm0 10h5v4h-5z" fill="#45464a"/>
      </g>
      <g transform="translate(83 131)">
        <rect width="74" height="42" rx="3" fill="url(#metal)" stroke="#17181d"/>
        ${[5,11,17,23,29,35,41,47,53,59,65].map(x=>`<path d="M${x} 1v6" stroke="#090910" stroke-width="3"/>`).join('')}
        <rect x="17" y="14" width="40" height="16" fill="#26262a" stroke="#c5c6cc" stroke-width="2"/>
        <rect x="18" y="15" width="38" height="7" fill="#e5e5e7"/>
        ${[24,32,40,48].map(x=>`<path d="M${x} 21h3" stroke="#d2b470" stroke-width="2"/>`).join('')}
      </g>
      <rect class="signal" x="87" y="187" width="66" height="3" rx="1.5" fill="#199575"/>`);
  }
  const TAG = 'appliance-zigbee-coordinator-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n zigbee_coordinator*/{};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // modèles : photo détourée (pw × ph = repère propre à la photo), box = emplacement dans le viewBox 220×230 de la carte,
  // led_zigbee = LED d'état Zigbee2MQTT (face latérale), led_eth = LED liaison / activité du port Ethernet (RJ45)
  // Physical adapter art is separate from the monitored bridge or native link.
  const EXACT_COORD = Object.freeze({
    ha_zbt1: { label: 'Home Assistant Connect ZBT-1', profile: 'zbt1', finish: 'blue', aliases: ['ZBT-1', 'Home Assistant Connect ZBT-1', 'NC-ZBT-9710'], native: false },
    ha_zbt2: { label: 'Home Assistant Connect ZBT-2', profile: 'zbt2', finish: 'white', aliases: ['ZBT-2', 'Home Assistant Connect ZBT-2'], native: false },
    smlight_slzb06m: { label: 'SMLIGHT SLZB-06M', profile: 'slzb06', finish: 'charcoal', aliases: ['SLZB-06M', 'SMLIGHT SLZB-06M'], native: true },
    smlight_slzb06p7: { label: 'SMLIGHT SLZB-06P7', profile: 'slzb06', finish: 'charcoal', aliases: ['SLZB-06P7', 'SMLIGHT SLZB-06P7'], native: true },
    smlight_slzb07: { label: 'SMLIGHT SLZB-07', profile: 'slzb07', finish: 'charcoal', aliases: ['SLZB-07', 'SMLIGHT SLZB-07'], native: false },
  });
  const exactCoordKey = (v) => { const k = String(v ?? '').trim().toLowerCase(); return Object.keys(EXACT_COORD).find(m => k === m || EXACT_COORD[m].aliases.some(x => x.toLowerCase() === k)) || ''; };
  const exactReg = (h, id) => h?.entities?.[id];
  const exactCoordEntity = (h, id, domain, platform, role, dc, anchor, expected) => {
    const s = id && h?.states?.[id], reg = exactReg(h, id);
    if (!s || !id.startsWith(domain + '.') || (s.entity_id && s.entity_id !== id) || (dc && s.attributes?.device_class !== dc)) return null;
    if (reg?.platform && reg.platform !== platform) return null;
    if (role && reg?.translation_key && reg.translation_key !== role) return null;
    if (anchor && reg?.device_id && reg.device_id !== anchor) return null;
    if (platform === 'smlight' && expected && reg?.device_id && h?.devices?.[reg.device_id]?.model) {
      const actual = String(h.devices[reg.device_id].model).trim().toLowerCase().replace(/^smlight /,'');
      if (actual !== expected.toLowerCase().replace(/^smlight /,'')) return null;
    }
    if (platform === 'mqtt' && reg?.device_id && h?.devices?.[reg.device_id]) {
      const d = h.devices[reg.device_id];
      if ((d.manufacturer && d.manufacturer !== 'Zigbee2MQTT') || (d.model && d.model !== 'Bridge')) return null;
    }
    return s;
  };
  const exactCoordStatus = (m, c, h) => {
    const source = c.entity_connection ? 'bridge' : m.native && c.entity_ethernet ? 'ethernet' : m.native && c.entity_wifi ? 'wifi' : 'bridge';
    const id = source === 'bridge' ? c.entity_connection : c['entity_' + source];
    const s = exactCoordEntity(h, id, 'binary_sensor', source === 'bridge' ? 'mqtt' : 'smlight', source === 'bridge' ? 'connection_state' : source, 'connectivity', undefined, m.label);
    const st = s?.state === 'on' ? 'online' : s?.state === 'off' ? 'offline' : s?.state === 'unavailable' ? 'unavailable' : 'unknown';
    return { source, st, s, id };
  };
  const exactCoordMetric = (h, id, role, dc, units, anchor, expected) => {
    const s = exactCoordEntity(h, id, 'sensor', 'smlight', role, dc, anchor, expected);
    if (!s || !units.includes(s.attributes?.unit_of_measurement) || !/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(s.state))) return null;
    const n = Number(s.state);
    return Number.isFinite(n) && (dc !== 'data_size' || n >= 0) ? { n, unit: s.attributes.unit_of_measurement, s } : null;
  };
  const exactCoordUptime = (h, id, anchor, expected) => {
    const s = exactCoordEntity(h, id, 'sensor', 'smlight', 'core_uptime', 'timestamp', anchor, expected);
    if (!s || !/^\d{4}-\d{2}-\d{2}T/.test(String(s.state))) return null;
    const ms = Date.now() - Date.parse(s.state); return Number.isFinite(ms) && ms >= 0 ? { n: ms / 1000, s } : null;
  };
  const exactCoordArt = (key, m) => {
    let body;
    if (m.profile === 'zbt1') body = `<path d="M38 50H78V42H174Q179 42 179 47V104Q179 109 174 109H78V101H38Z" fill="url(#zblue)" stroke="#3897c2"/><path d="M38 50H78V76H38Z" fill="#7bd5fa"/><rect x="54" y="60" width="10" height="13" rx="1" fill="#28343c"/><rect x="54" y="83" width="10" height="13" rx="1" fill="#28343c"/><path d="M107 58H126L147 76L126 95H107Z" fill="#f5fafc"/><path d="M115 68L135 76L115 85" fill="none" stroke="#55bfe6" stroke-width="3"/><circle cx="115" cy="68" r="3" fill="#55bfe6"/><circle cx="135" cy="76" r="3" fill="#55bfe6"/><circle cx="115" cy="85" r="3" fill="#55bfe6"/>`;
    else if (m.profile === 'zbt2') body = `<path d="M81 121Q81 116 92 114H128Q139 116 139 121V132Q139 136 133 136H87Q81 136 81 132Z" fill="url(#zwhite)" stroke="#92999d"/><path d="M101 29Q101 26 105 26H115Q119 26 119 29V99Q119 110 133 119H87Q101 110 101 99Z" fill="url(#zwhite)" stroke="#aeb4b7"/><rect x="101" y="11" width="18" height="25" rx="4" fill="#d9dce0" stroke="#a9b0b4"/><path d="M103 34H117" stroke="#adb3b6"/>`;
    else {
      const usb = m.profile === 'slzb07', x = usb ? 67 : 25, y = 112, w = usb ? 76 : 151, d = usb ? 25 : 21, end = x+w;
      body = `<rect x="${x}" y="${y}" width="${w}" height="${d}" rx="2" fill="url(#zblack)" stroke="#202224"/>` +
       (usb ? `<rect x="${x}" y="${y+4}" width="20" height="${d-8}" rx="1" fill="#bfc2c5" stroke="#878c8f"/><path d="M${x+5} ${y+9}h4m4 0h4" stroke="#4c555d" stroke-width="2"/>` : `<path d="M${x+7} ${y+4}H${end-7}" stroke="#676d70" stroke-width="1"/>${Array.from({length:17},(_,i)=>`<rect x="${x+12+i*7.6}" y="${y+7}" width="2" height="7" rx=".4" fill="#25292c"/>`).join('')}`) +
       `<circle cx="${end-4}" cy="${y+d/2}" r="6" fill="#3a3e41" stroke="#181b1c"/><path d="M${end-4} ${y+d/2}Q${end-9} ${y+d/2-4} ${end-9} ${y+3}L${end-9} ${usb?34:10}Q${end-4} ${usb?29:5} ${end+1} ${usb?34:10}L${end+1} ${y+3}Q${end+1} ${y+d/2} ${end-4} ${y+d/2}Z" fill="url(#zblack)" stroke="#17191a"/>`;
    }
    return `<svg class="zc-exact-art" viewBox="0 0 220 166" role="img" aria-label="${esc(m.label)}" data-model="${esc(key)}" data-profile="${esc(m.profile)}" data-finish="${esc(m.finish)}"><defs><linearGradient id="zblue"><stop stop-color="#85d9fa"/><stop offset=".6" stop-color="#55bce9"/><stop offset="1" stop-color="#429dcc"/></linearGradient><linearGradient id="zwhite"><stop stop-color="#bfc5c9"/><stop offset=".35" stop-color="#f8f9fa"/><stop offset=".65" stop-color="#eaedef"/><stop offset="1" stop-color="#a2a8ab"/></linearGradient><linearGradient id="zblack" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#606367"/><stop offset=".5" stop-color="#414548"/><stop offset="1" stop-color="#282b2d"/></linearGradient></defs><g class="zc-body">${body}</g><g class="zc-exact-cue" fill="none" aria-hidden="true"><circle cx="110" cy="153" r="8"/><path class="zc-exact-symbol" d="M106 153h8"/></g></svg>`;
  };
  const MODELS = {
    sonoff_zbbridge_p: {label:'SONOFF ZBBridge-P', signalOnly:true},
    sonoff_dongle_mp10: { label: 'SONOFF Dongle-MP10', usb: true, radio: 'MP10' },
    sonoff_dongle_pp10: { label: 'SONOFF Dongle-PP10', usb: true, radio: 'PP10' },
    sonoff_dongle_lmg21: { label: 'SONOFF Dongle-LMG21', usb: true, radio: 'LMG21' },
    sonoff_dongle_m: { label: 'SONOFF Dongle-M', usb: true, radio: 'M' },
    sonoff_dongle_pmg24: { label: 'SONOFF Dongle-PMG24', usb: true, radio: 'PMG24' },
    sonoff_zbdongle_e: { label: 'SONOFF ZBDongle-E', usb: 'E' },
    sonoff_zbdongle_p: { label: 'SONOFF ZBDongle-P', usb: 'P' },
    slzb06: {
      label: 'SMLIGHT SLZB-06', pw: 640, ph: 884, box: [45, 14, 130, 179],
      led_zigbee: [113, 665],
      led_eth: [[589, 782], [617, 771]],
      img: 'data:image/webp;base64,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',
    },
  };
  Object.assign(MODELS, EXACT_COORD);
  const modelKey = (m) => exactCoordKey(m) || (MODELS[String(m || '').toLowerCase()] ? String(m).toLowerCase() : 'slzb06');

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--zc-ok:var(--appliance-ok-color,#43a047);--zc-warn:var(--appliance-warn-color,#ffa000);--zc-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.online .badge{background:color-mix(in srgb,var(--zc-ok) 20%,transparent);color:var(--zc-ok)}
.unavailable .badge{background:color-mix(in srgb,var(--zc-alert) 20%,transparent);color:var(--zc-alert)}
svg{display:block;width:100%;max-width:calc(220px * var(--illus-scale,1));height:auto;margin:4px auto 0;overflow:visible}
.photo{filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))}
.ledglow{opacity:0;filter:blur(2.5px);transition:opacity .4s}
.led{fill:#2b3138;transition:fill .3s}
.zig .ledglow,.zig .led{fill:#3ddc6a}
.online .zig .led{fill:#3ddc6a;filter:drop-shadow(0 0 2px #3ddc6a)}.online .zig .ledglow{opacity:.6}
.restart .zig .ledglow,.restart .zig .led{fill:var(--zc-warn)}
.restart .zig .led{filter:drop-shadow(0 0 2px var(--zc-warn));animation:zcblink 1s steps(1) infinite}.restart .zig .ledglow{opacity:.6}
.eth-g .ledglow,.eth-g .led{fill:#3ddc6a}.eth-a .ledglow,.eth-a .led{fill:#ffb300}
.ethup .eth-g .led,.ethup .eth-a .led{filter:drop-shadow(0 0 2px currentColor)}.ethup .eth-g .ledglow,.ethup .eth-a .ledglow{opacity:.55}
.join .zig .ledglow,.join .zig .led{fill:#29b6f6}.join .zig .led{filter:drop-shadow(0 0 2.5px #29b6f6);animation:zcblink .6s steps(1) infinite}.join .zig .ledglow{opacity:.7}
@keyframes zcblink{0%,100%{opacity:1}50%{opacity:.25}}
.noanim *{animation:none!important}
.zc-exact .zc-exact-cue{stroke:#89949c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.zc-exact.online .zc-exact-cue{stroke:var(--zc-ok)}
.zc-exact.offline .zc-exact-cue{stroke:var(--zc-warn)}
.zc-exact.bridge.offline .zc-exact-cue>circle{animation:zc-exact-warning 1.5s ease-in-out infinite}
@keyframes zc-exact-warning{50%{opacity:.35}}
@media(prefers-reduced-motion:reduce){.zc-exact .zc-exact-cue>circle{animation:none!important}}
.zc-exact .ac-xc,.zc-exact .extra{display:none!important}
ha-card.zc-exact.compact{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);align-items:center;gap:3px;padding:6px}
ha-card.zc-exact.compact.has-tiles{grid-template-columns:repeat(auto-fit,minmax(min(100%,105px),1fr))}
.zc-exact.compact .head{grid-column:1/-1;min-width:0}.zc-exact.compact .badge{white-space:normal;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}
.zc-exact.compact svg{grid-column:1;grid-row:2;max-width:min(100%,130px);width:100%;margin:0 auto}
.zc-exact.compact .tiles{min-width:0;grid-column:auto;grid-row:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;margin:0}
.zc-exact.compact .tile{min-width:0;padding:2px 3px;overflow-wrap:anywhere}.zc-exact.compact .tile .l{font-size:9px;line-height:12px}.zc-exact.compact .tile .v{font-size:11px;line-height:14px;margin-top:0}
.zc-exact.compact:not(.has-tiles) .tiles{display:none}

.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.ctrls{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
.ctrls.hide{display:none}
.ctrls button{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctrls button.on{background:#29b6f6;color:#06202b}
.ctrls button ha-icon{--mdc-icon-size:16px}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{margin-top:3px}.compact .tiles{gap:3px;margin-top:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  const uptimeSeconds = (st) => {
    if (!st || /^(unavailable|unknown|none)$/i.test(String(st.state))) return NaN;
    const raw = String(st.state), n = parseFloat(raw.replace(',', '.'));
    if ((st.attributes || {}).device_class === 'timestamp' || (!isFinite(n) && !isNaN(Date.parse(raw)))) { const ms = Date.now() - Date.parse(raw); return ms > 0 ? ms / 1000 : NaN; }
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

  // illustration : photo dans son repère pw × ph, mise à l'échelle dans le viewBox 220×230 via box=[x,y,w,h] ;
  // les LED (petits cercles avec halo) sont placées dans ce même repère, donc en coordonnées de la photo
  const SVG = (label, m) => {
    const [bx, by, bw] = m.box, k = bw / m.pw;
    const led = (cx, cy, cls, r = 15, gr = 22) => `<g class="${cls}"><ellipse class="ledglow" cx="${cx}" cy="${cy}" rx="${gr}" ry="${gr * 0.45}"/><circle class="led" cx="${cx}" cy="${cy}" r="${r}"/></g>`;
    return `
<svg viewBox="0 0 220 230" role="img" aria-label="${esc(label)}">
 <g transform="translate(${bx} ${by}) scale(${k.toFixed(5)})">
  <image class="photo" href="${m.img}" x="0" y="0" width="${m.pw}" height="${m.ph}"/>
  ${led(m.led_zigbee[0], m.led_zigbee[1], 'zig')}
  ${led(m.led_eth[0][0], m.led_eth[0][1], 'eth-g', 9, 13)}
  ${led(m.led_eth[1][0], m.led_eth[1][1], 'eth-a', 9, 13)}
 </g>
</svg>`;
  };

  class ApplianceZigbeeCoordinatorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_ethernet: 'binary_sensor:ethernet', entity_temp_core: 'sensor@temperature:core_temperature', entity_temp_zigbee: 'sensor@temperature:zigbee_temperature',
        entity_ram: 'sensor:ram_usage', entity_uptime: 'sensor:core_uptime',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const pick = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        model: 'slzb06',
        entity_connection: pick(/zigbee2mqtt.*bridge.*connection/i, 'binary_sensor'),
        entity_ethernet: pick(/slzb.*ethernet/i, 'binary_sensor'),
        entity_permit_join: pick(/zigbee2mqtt.*permit.*join/i, 'switch'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_controls: true, animations: true, ...c };
      this._exactKey = exactCoordKey(c.model);
      const selected=MODELS[modelKey(c.model)];
      if(selected.usb||selected.signalOnly){
        for(const k of ['entity_restart_required','entity_restart_core','entity_restart_zigbee','entity_permit_join','entity_ethernet','entity_temp_core','entity_temp_zigbee','entity_ram','entity_uptime','entity_devices','entity_version','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action'])delete this._c[k];
        this._c.show_controls=false;
      }
      if (this._exactKey) {
        for (const k of ['entity_restart_required','entity_restart_core','entity_restart_zigbee','entity_permit_join','entity_devices','entity_version','extra_controls','extra_tiles','tap_action','hold_action','double_tap_action']) delete this._c[k];
        if (!EXACT_COORD[this._exactKey].native) for (const k of ['entity_ethernet','entity_wifi','entity_temp_core','entity_temp_zigbee','entity_ram','entity_uptime']) delete this._c[k];
        this._c.show_controls = false;
      }
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 4; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _on(id) { const s = this._st(id); return this._ok(s) && /^(on|true|1)$/i.test(String(s.state).trim()); }
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _unit(id, d) { return String((this._st(id)?.attributes || {}).unit_of_measurement || d || '').trim(); }
    _more(id) { if (window.applianceMore) window.applianceMore(this, id); }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const m = MODELS[modelKey(this._c.model)];
      this._model = m;
      root.innerHTML = `<style>${CSS}${sonoffStyle}</style><ha-card>
        <div class="head"><div class="title" id="zctitle"></div><div class="badge" id="zcbadge"></div></div>
        ${this._exactKey ? exactCoordArt(this._exactKey, m) : m.usb ? dongleFace(m) : SVG(this._c.name || m.label, m)}
        <div class="ctrls" id="zcctrls"></div>
        <div class="tiles">
          <div class="tile hide" data-k="temp_core"><div class="l"><ha-icon icon="mdi:thermometer"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="temp_zigbee"><div class="l"><ha-icon icon="mdi:thermometer"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="ram"><div class="l"><ha-icon icon="mdi:memory"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="uptime"><div class="l"><ha-icon icon="mdi:clock-outline"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="version"><div class="l"><ha-icon icon="mdi:chip"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
          <div class="tile hide" data-k="devices"><div class="l"><ha-icon icon="mdi:zigbee"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>
        </div>
      </ha-card>`;
      this._card = root.querySelector('ha-card');
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._exactKey ? exactCoordStatus(this._model, this._c, this._hass).id : this._c.entity_connection));
      const tgt = { temp_core: 'entity_temp_core', temp_zigbee: 'entity_temp_zigbee', ram: 'entity_ram', uptime: 'entity_uptime', version: 'entity_version', devices: 'entity_devices' };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(this._c[tgt[el.dataset.k]])));
      root.getElementById('zcctrls').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); this._cmd(b.dataset.k); } });
      this._root = root; this._built = true;
    }

    _state() {
      if (this._model?.usb) {
        const id = this._c.entity_connection;
        if(this._dvIn && this._dvIn.entity_connection!==id) return 'unavailable';
        const s = /^binary_sensor[.][a-z0-9_]+$/.test(id) && this._st(id);
        const reg=exactReg(this._hass,id),d=reg?.device_id&&this._hass?.devices?.[reg.device_id];
        if((reg?.platform&&reg.platform!=='mqtt')||(reg?.translation_key&&reg.translation_key!=='connection_state')||(d?.manufacturer&&d.manufacturer!=='Zigbee2MQTT')||(d?.model&&d.model!=='Bridge'))return 'unknown';
        if (!s || s.state === 'unavailable') return 'unavailable';
        if(s.attributes?.assumed_state || (s.attributes?.device_class && s.attributes.device_class!=='connectivity')) return 'unknown';
        return s.state === 'on' ? 'online' : s.state === 'off' ? 'offline' : 'unknown';
      }
      const c = this._c, s = this._st(c.entity_connection) || this._st(c.entity_ethernet);
      if (!s) return 'unavailable';
      if (!this._ok(s)) return 'unavailable';
      return /^(on|true|1)$/i.test(String(s.state).trim()) ? 'online' : 'offline';
    }

    _cmd(k) {
      if (this._exactKey || this._model?.usb || this._model?.signalOnly) return;
      const c = this._c, hass = this._hass; if (!hass) return;
      if (k === 'join' && c.entity_permit_join) {
        const on = this._on(c.entity_permit_join);
        if (on || !window.confirm || window.confirm(this._t('join_confirm'))) hass.callService('switch', on ? 'turn_off' : 'turn_on', { entity_id: c.entity_permit_join });
      } else if (k === 'restart_core' && c.entity_restart_core) {
        if (!window.confirm || window.confirm(this._t('restart_confirm'))) hass.callService('button', 'press', { entity_id: c.entity_restart_core });
      } else if (k === 'restart_zigbee' && c.entity_restart_zigbee) {
        if (!window.confirm || window.confirm(this._t('restart_confirm'))) hass.callService('button', 'press', { entity_id: c.entity_restart_zigbee });
      }
    }

    _signalOnly(m) {
      const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
      if(!this._built||this._model!==m){
        this._model=m;
        root.innerHTML=`<style>ha-card{display:grid;justify-items:center;gap:6px;padding:12px;text-align:center;overflow-wrap:anywhere}
        svg{width:min(100%,${c.compact?146:212}px)}output{font-variant-numeric:tabular-nums}</style>
        <ha-card><strong></strong>${sonoffArt('ZBBridge-P',`<rect x="37" y="10" width="166" height="166" rx="17" fill="url(#shell)" stroke="#bdbdc1"/>
        <rect x="38" y="11" width="164" height="164" rx="16" fill="url(#lip)"/>
        <path d="M106 24h9m9 0h9" stroke="#79787e" stroke-width="4"/>
        <rect x="78" y="74" width="84" height="40" fill="#87868a" stroke="#ccc" stroke-width="2"/>
        <text x="120" y="89" text-anchor="middle" fill="white" font-size="8">Zigbee Bridge</text>
        <text x="120" y="106" text-anchor="middle" fill="white" font-weight="bold" font-size="16">SONOFF</text>`)}
        <output></output></ha-card>`;
        this._built=true;
      }
      root.querySelector('strong').textContent=c.name||m.label;
      const id=c.entity_rssi,s=typeof id==='string'&&/^sensor[.][a-z0-9_]+$/.test(id)&&(!this._dvIn||this._dvIn.entity_rssi===id)&&this._st(id);
      const a=s?.attributes||{},v=String(s?.state??'').trim(),out=root.querySelector('output');
      const valid=!a.assumed_state&&a.unit_of_measurement==='dBm'&&(!a.device_class||a.device_class==='signal_strength')&&/^-\d+(?:\.\d+)?$/.test(v)&&Number.isFinite(Number(v))&&Number(v)<0;
      out.dataset.state=valid?'reading':!s||s.state==='unavailable'?'unavailable':'unknown';
      out.textContent=valid?'RSSI '+v+' dBm':this._t(out.dataset.state);
    }
    _renderExact() {
      const c = this._c, r = this._root, m = this._model, h = this._hass;
      const status = exactCoordStatus(m, c, h), { st, source } = status;
      // The primary diagnostic is one explicitly selected source. Never fall back from a silent bridge to a link.
      const nativeIds = ['entity_ethernet','entity_wifi','entity_temp_core','entity_temp_zigbee','entity_ram','entity_uptime'];
      const primaryNative = source !== 'bridge' ? exactReg(h,status.id) : null;
      const anchor = primaryNative?.device_id || nativeIds.map(k => exactReg(h, c[k])).find(e => e?.platform === 'smlight' && e.device_id)?.device_id;
      const tc = m.native && exactCoordMetric(h,c.entity_temp_core,'core_temperature','temperature',['°C','°F'],anchor,m.label);
      const tz = m.native && exactCoordMetric(h,c.entity_temp_zigbee,'zigbee_temperature','temperature',['°C','°F'],anchor,m.label);
      const ram = m.native && exactCoordMetric(h,c.entity_ram,'ram_usage','data_size',['B','kB','KB','KiB','MB','MiB','GB','GiB'],anchor,m.label);
      const up = m.native && exactCoordUptime(h,c.entity_uptime,anchor,m.label);
      const V = {temp_core:tc&&[this._fmt(tc.n,1),tc.unit],temp_zigbee:tz&&[this._fmt(tz.n,1),tz.unit],ram:ram&&[this._fmt(ram.n,1),ram.unit],uptime:up&&[fmtUptime(up.n,window.applianceLocale(c,h)),''],version:null,devices:null};
      this._card.className = `zc-exact ${st} ${source} ${c.compact ? 'compact' : ''} ${Object.values(V).some(Boolean) ? 'has-tiles' : ''} ${c.animations===false ? 'noanim' : ''}`;
      r.getElementById('zctitle').textContent=c.name || m.label;
      const title = source === 'bridge' ? 'Zigbee2MQTT' : source === 'ethernet' ? 'Ethernet' : 'Wi-Fi';
      const badge = r.getElementById('zcbadge'); badge.textContent = title + ': ' + this._t(st); badge.style.display=c.show_status===false?'none':'';
      r.querySelector('.zc-exact-art').setAttribute('aria-label', (c.name||m.label)+' · '+badge.textContent);
      r.querySelector('.zc-exact-symbol').setAttribute('d',{online:'M106 153l3 3 5-6',offline:'M106 149l8 8m0-8-8 8',unknown:'M107 149q3-3 6 0t-3 5m0 3v.5',unavailable:'M105 153h10'}[st]);
      const ctrl=r.getElementById('zcctrls');ctrl.classList.add('hide');ctrl.replaceChildren();
      for(const [k,v] of Object.entries(V)){const el=r.querySelector(`.tile[data-k="${k}"]`);el.classList.toggle('hide',!v);const label=k==='uptime'?(up?.s?.attributes?.friendly_name||'Core uptime'):k==='temp_zigbee'&&c.compact?'Zigbee':this._l(k);el.querySelector('.lbl').textContent=c.labels?.[k]||label;const small=document.createElement('small');small.textContent=v?.[1]||'';el.querySelector('.v').replaceChildren(v?.[0]||'',small);}
    }

    _render() {
      const m=MODELS[modelKey(this._c.model)];
      if(m.signalOnly)return this._signalOnly(m);
      if (!this._built || this._model !== MODELS[modelKey(this._c.model)]) this._build();
      if (this._exactKey) { this._renderExact(); return; }
      const c = this._c, r = this._root, card = this._card;
      const st = this._state(), join = !this._model.usb && c.entity_permit_join && this._on(c.entity_permit_join);
      const restartReq = !this._model.usb && c.entity_restart_required && this._on(c.entity_restart_required);
      const ethUp = this._model.usb ? false : c.entity_ethernet ? this._on(c.entity_ethernet) : st === 'online';
      card.className = `${st}${ethUp ? ' ethup' : ''}${join ? ' join' : restartReq ? ' restart' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;

      r.getElementById('zctitle').textContent = c.name || this._model.label;
      const badge = r.getElementById('zcbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      const ctr = r.getElementById('zcctrls');
      const btns = this._model.usb ? [] : [
        c.entity_permit_join ? ['join', join ? 'mdi:account-check' : 'mdi:account-plus', 'join', join] : null,
        c.entity_restart_core ? ['restart_core', 'mdi:restart', 'restart_core', false] : null,
        c.entity_restart_zigbee ? ['restart_zigbee', 'mdi:zigbee', 'restart_zigbee', false] : null,
      ].filter(Boolean);
      ctr.classList.toggle('hide', !btns.length || c.show_controls === false);
      const sig = btns.map((b) => b.join('|')).join(';');
      if (ctr._sig !== sig) {
        ctr._sig = sig;
        ctr.innerHTML = btns.map(([k, icon, lbl, on]) => `<button class="${on ? 'on' : ''}" data-k="${k}" title="${esc(this._l(lbl))}" aria-label="${esc(this._l(lbl))}"><ha-icon icon="${icon}"></ha-icon></button>`).join('');
      }

      const tc = this._num(c.entity_temp_core), tz = this._num(c.entity_temp_zigbee), ram = this._num(c.entity_ram);
      const up = uptimeSeconds(this._st(c.entity_uptime)), dv = this._num(c.entity_devices);
      const verSt = this._st(c.entity_version);
      const V = {
        temp_core: [!!this._st(c.entity_temp_core), this._fmt(tc, 0), this._unit(c.entity_temp_core, '°C')],
        temp_zigbee: [!!this._st(c.entity_temp_zigbee), this._fmt(tz, 0), this._unit(c.entity_temp_zigbee, '°C')],
        ram: [!!this._st(c.entity_ram), this._fmt(ram, 0), this._unit(c.entity_ram, '%')],
        uptime: [!!this._st(c.entity_uptime), fmtUptime(up, window.applianceLocale(this._c, this._hass)), ''],
        version: [!!verSt, this._ok(verSt) ? String(verSt.state) : '--', ''],
        devices: [!!this._st(c.entity_devices), this._fmt(dv, 0), ''],
      };
      Object.entries(V).forEach(([k, [show, val, unit]]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`);
        el.classList.toggle('hide', !!this._model.usb || !show);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  customElements.define(TAG, ApplianceZigbeeCoordinatorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceZigbeeCoordinatorCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => { const old=modelKey(this._c.model); this._c = e.detail.value; if(old!==modelKey(this._c.model))this._draw(); this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const exact = EXACT_COORD[exactCoordKey(this._c.model)];
      const modelField = { name: 'model', default: 'slzb06', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } };
      if (exact) this._form.schema = [{ name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } }, modelField,
        ent('entity_connection','binary_sensor'),...(exact.native?[ent('entity_ethernet','binary_sensor'),ent('entity_wifi','binary_sensor'),ent('entity_temp_core','sensor'),ent('entity_temp_zigbee','sensor'),ent('entity_ram','sensor'),ent('entity_uptime','sensor')]:[]),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },window.applianceLanguageField(T),
        { type: 'grid',name:'',schema:[bool('show_status'),bool('compact', false),bool('animations')]}];
      else this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } },
        { name: 'model', default: 'slzb06', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: m.label })) } } },
        ent('entity_connection', 'binary_sensor'), ent('entity_restart_required', 'binary_sensor'), ent('entity_ethernet', 'binary_sensor'),
        ent('entity_permit_join', 'switch'), ent('entity_restart_core', 'button'), ent('entity_restart_zigbee', 'button'),
        ent('entity_temp_core', 'sensor'), ent('entity_temp_zigbee', 'sensor'), ent('entity_ram', 'sensor'), ent('entity_uptime', 'sensor'),
        ent('entity_version', 'sensor'), ent('entity_devices', 'sensor'),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('show_controls'), bool('animations')] },
      ];
      if (MODELS[modelKey(this._c.model)].signalOnly) {
        this._form.schema=[...this._form.schema.filter(x=>['model','name','language'].includes(x.name)),ent('entity_rssi','sensor'),bool('compact',false)];
      }
      if (MODELS[modelKey(this._c.model)].usb) {
        this._form.schema = this._form.schema.filter(x => ['model','name','labels','entity_connection','illustration_size','transparent','language'].includes(x.name));
        this._form.schema.push(bool('show_status'),bool('compact',false),bool('animations'));
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { if(exact&&s.name==='entity_wifi')return 'Wi-Fi (binary_sensor)';if(exact&&s.name==='entity_ram')return 'RAM (sensor, kB)';if(exact&&s.name==='entity_uptime')return 'Core uptime (timestamp)'; const l = window.applianceLang(T, this._c, this._hass); return T[l][`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  customElements.define(TAG + '-editor', ApplianceZigbeeCoordinatorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: "Coordinateur Zigbee en photo détourée (SMLIGHT SLZB-06) avec Zigbee2MQTT : LED de connexion et de liaison Ethernet, autoriser l'appairage, redémarrer, températures, RAM, disponibilité.", preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/zigbee-coordinator.md',
  });
})();
