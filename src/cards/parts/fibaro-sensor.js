  // Read-only, face-on FIBARO detector illustrations. The ring is dashboard UI,
  // not physical LED/siren telemetry. Do not derive alarms from numeric readings.
  const FB = (() => {
    const names = {
      fibaro_fgsd_002: 'FIBARO Smoke Sensor (FGSD-002)',
      fibaro_fgcd_001: 'FIBARO CO Sensor (FGCD-001)',
      fibaro_fgfs_101: 'FIBARO Flood Sensor (FGFS-101)',
    };
    const has = (m) => Object.hasOwn(names, m);
    const options = (...keys) => keys.map(value => ({ value, label: names[value] }));
    const binary = (s, dc) => s && s.entity_id?.startsWith('binary_sensor.') && s.attributes?.device_class === dc && /^(on|off)$/.test(s.state) ? s : null;
    const battery = (s) => binary(s, 'battery') || (s?.entity_id?.startsWith('sensor.') && s.attributes?.device_class === 'battery' && s.attributes?.unit_of_measurement === '%' && /^\d+(?:\.\d+)?$/.test(s.state) && Number(s.state) <= 100 ? s : null);
    const css = `
svg.fb-front{max-width:calc(200px * var(--illus-scale,1))}
.fb-status{fill:none;stroke:#a3acb6;stroke-width:3.2;opacity:0;transform-box:view-box;transform-origin:100px 74px}
.alarm .fb-status{stroke:var(--sd-alert,#db4437);opacity:1;animation:fb-pulse 1.2s ease-in-out infinite}
.co .fb-status{stroke:var(--sd-warn,#ffa000);opacity:1;animation:fb-pulse 1.2s ease-in-out infinite}
.leak .fb-status{stroke:#2b9af9;opacity:1;animation:fb-pulse 1.2s ease-in-out infinite}
.low_battery .fb-status,.fault .fb-status{stroke:#ffa000;opacity:.85}
.unavailable .fb-status{stroke:#929ba4;opacity:.65;stroke-dasharray:3 5}
@keyframes fb-pulse{0%,100%{opacity:.5;transform:scale(.97)}50%{opacity:1;transform:scale(1.04)}}
@media(prefers-reduced-motion:reduce){.fb-status{animation:none!important}}
`;
    const svg = (m) => {
      const leak = m === 'fibaro_fgfs_101', co = m === 'fibaro_fgcd_001';
      const body = leak
        ? '<ellipse cx="100" cy="80" rx="57" ry="46" fill="#111" opacity=".18"/><path d="M100 18A56 56 0 1 1 100 130A56 56 0 1 1 100 18Z" fill="url(#fb-shell)" stroke="#b6bbc1" stroke-width="1.2"/><path d="M53 63Q62 38 88 30" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M51 94Q76 122 113 118" fill="none" stroke="#d4d7da" stroke-width="1.2"/><text x="100" y="78" font-size="8" text-anchor="middle" letter-spacing=".8" fill="#8b9196" font-family="sans-serif">FLOOD SENSOR</text>'
        : `<circle cx="100" cy="76" r="54" fill="#111" opacity=".19"/><circle cx="100" cy="73" r="53" fill="url(#fb-metal)" stroke="#767d84" stroke-width=".9"/><circle cx="100" cy="73" r="51" fill="url(#fb-shell)" stroke="#c5cad0" stroke-width=".8"/><circle cx="100" cy="73" r="48" fill="none" stroke="#fff" stroke-opacity=".8"/>${co ? '<circle cx="100" cy="73" r="26" fill="url(#fb-inner)" stroke="#cdd1d5" stroke-width="1"/><circle cx="100" cy="73" r="8" fill="url(#fb-inner)" stroke="#aeb5bc" stroke-width="1"/><text x="100" y="110" text-anchor="middle" font-size="7" fill="#9a9da0" letter-spacing="1" font-family="sans-serif">CO SENSOR</text>' : '<circle cx="100" cy="73" r="26" fill="url(#fb-inner)" stroke="#d2d6da" stroke-width=".8"/><circle cx="100" cy="73" r="8.5" fill="url(#fb-inner)" stroke="#bfc5cb"/><circle cx="100" cy="73" r="6.4" fill="#f0f2f4"/><path d="M97 70Q100 67 103 70" stroke="#fff" fill="none" stroke-width=".9"/>'}`;
      return `<svg class="fb-front" viewBox="0 0 200 150" role="img" aria-label="${names[m]}"><defs><radialGradient id="fb-shell" cx=".33" cy=".22" r=".85"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f7f8f9"/><stop offset="1" stop-color="#d5d8db"/></radialGradient><linearGradient id="fb-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c0c4c8"/><stop offset=".5" stop-color="#888e93"/><stop offset="1" stop-color="#d5d9dc"/></linearGradient><radialGradient id="fb-inner" cx=".3" cy=".2" r=".85"><stop stop-color="#fff"/><stop offset="1" stop-color="#dce0e3"/></radialGradient></defs><circle class="fb-status" cx="100" cy="74" r="64"/>${body}</svg>`;
    };
    return { has, names, options, binary, battery, css, svg };
  })();
