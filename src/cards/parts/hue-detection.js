  // Dedicated original front portraits. Dashboard cue, not physical indicator telemetry.
  const HD = (() => {
    const models = {
      hue_sml001: ['Hue Indoor Motion Sensor (SML001)', 'indoor', 'white'],
      hue_sml003: ['Hue Indoor Motion Sensor (SML003)', 'indoor', 'white'],
      hue_sml002: ['Hue Outdoor Motion Sensor (SML002)', 'outdoor', 'black'],
      hue_sml004: ['Hue Outdoor Motion Sensor (SML004)', 'outdoor', 'black'],
      hue_soc001_white: ['Hue Secure Contact Sensor (SOC001) · White', 'contact', 'white'],
      hue_soc001_black: ['Hue Secure Contact Sensor (SOC001) · Black', 'contact', 'black'],
      sensereo_ms1: ['Sensereo MS-1 (LZ-1956Z)', 'smoke', 'white'],
    };
    const has = (m, ...types) => Object.hasOwn(models, m) && types.includes(models[m][1]);
    const options = (...types) => Object.entries(models).filter(([, v]) => types.includes(v[1])).map(([value, v]) => ({ value, label: v[0] }));
    const name = m => models[m]?.[0];
    const binary = (s, ...classes) => s && s.entity_id?.startsWith('binary_sensor.') && classes.includes(s.attributes?.device_class) && /^(on|off)$/.test(s.state) ? s : null;
    const numeric = (s, dc, ...units) => s?.entity_id?.startsWith('sensor.') && s.attributes?.device_class === dc && units.includes(s.attributes?.unit_of_measurement) && /^-?\d+(?:\.\d+)?$/.test(s.state) && Number.isFinite(Number(s.state)) ? Number(s.state) : NaN;
    const battery = s => binary(s, 'battery') || (numeric(s, 'battery', '%') >= 0 && numeric(s, 'battery', '%') <= 100 ? s : null);
    const css = `
svg.hd-front{max-width:calc(220px * var(--illus-scale,1))}
svg[data-model="sensereo_ms1"]~.tiles{grid-template-columns:repeat(auto-fit,minmax(86px,1fr))}
.hd-cue{stroke:#8b99a7;stroke-width:3;fill:none;opacity:0;transform-box:view-box;transform-origin:100px 74px}
.motion .hd-cue,.open .hd-cue,.left_open .hd-cue{stroke:#ec9b35;opacity:1;animation:hd-pulse 1.2s ease-in-out infinite}
.alarm .hd-cue{stroke:#db4437;opacity:1;animation:hd-pulse 1.2s ease-in-out infinite}
.lowbat .hd-cue,.low_battery .hd-cue{stroke:#e6a020;opacity:.8}
.unavailable .hd-cue,.unknown .hd-cue{stroke:#8c969f;stroke-dasharray:3 4;opacity:.75;animation:none}
.hd-magnet{transform:translateX(0);transition:transform .7s cubic-bezier(.2,.75,.3,1)}
.open .hd-magnet,.left_open .hd-magnet{transform:translateX(22px)}
.unavailable .hd-magnet,.unknown .hd-magnet{opacity:.38;transform:translateX(11px);transition:none}
.noanim .hd-magnet{transition:none!important}
@media(prefers-reduced-motion:reduce){.hd-cue{animation:none!important}.hd-magnet{transition:none!important}}
@keyframes hd-pulse{0%,100%{opacity:.5;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}
`;
    const defs = dark => `<defs><linearGradient id="hd-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark?'#3e4145':'#fff'}"/><stop offset=".52" stop-color="${dark?'#202225':'#f4f5f6'}"/><stop offset="1" stop-color="${dark?'#111315':'#d4d7db'}"/></linearGradient><radialGradient id="hd-pir" cx=".32" cy=".25" r=".85"><stop stop-color="#fff"/><stop offset=".58" stop-color="#e8eaeb"/><stop offset="1" stop-color="#bfc4ca"/></radialGradient><radialGradient id="hd-blacklens" cx=".32" cy=".20" r=".9"><stop stop-color="#5a5d61"/><stop offset=".52" stop-color="#292c30"/><stop offset="1" stop-color="#080a0b"/></radialGradient><clipPath id="hd-pir-clip"><circle cx="100" cy="80" r="19"/></clipPath></defs>`;
    const innerLens = `<circle cx="100" cy="80" r="20.5" fill="#aeb3b7"/><circle cx="100" cy="80" r="19" fill="url(#hd-pir)"/><g clip-path="url(#hd-pir-clip)" fill="none" stroke="#c9cdd0" stroke-width=".65" opacity=".7">${Array.from({length:8},(_,i)=>`<path d="M${81+i*5.5} 61v38M81 ${61+i*5.5}h38"/>`).join('')}</g><path d="M86 72Q100 59 112 72" stroke="#fff" opacity=".7" fill="none"/>`;
    const indoor = `<rect x="46" y="21" width="108" height="108" rx="22" fill="#000" opacity=".16" transform="translate(2 4)"/><rect x="46" y="20" width="108" height="108" rx="20" fill="url(#hd-body)" stroke="#c4c8cc"/><rect x="49" y="23" width="102" height="102" rx="18" fill="none" stroke="#fff" stroke-opacity=".8"/><circle cx="100" cy="51" r="4.4" fill="#c3c7ca"/>${innerLens}`;
    const outdoor = `<rect x="43" y="21" width="114" height="108" rx="15" fill="#000" opacity=".25" transform="translate(3 4)"/><rect x="43" y="20" width="114" height="108" rx="15" fill="url(#hd-body)" stroke="#0f1113" stroke-width="1.3"/><circle cx="100" cy="75" r="47" fill="url(#hd-blacklens)" stroke="#101214" stroke-width=".9"/><path d="M53.5 75Q100 80 146.5 75A46.5 46.5 0 0 1 53.5 75Z" fill="url(#hd-pir)" stroke="#b0b6bc" stroke-width=".8"/><path d="M59 82Q100 86 141 82M65 95Q100 100 135 95" fill="none" stroke="#d1d4d7" stroke-width=".85"/><path d="M65 49Q92 23 126 41" fill="none" stroke="#6c7073" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>`;
    const contact = dark => `<rect x="73" y="26" width="33" height="105" rx="7" fill="#000" opacity=".17" transform="translate(2 3)"/><rect x="71" y="23" width="33" height="105" rx="7" fill="url(#hd-body)" stroke="${dark?'#141618':'#c5c9cb'}"/><rect x="74" y="26" width="27" height="99" rx="5" fill="none" stroke="${dark?'#666a6d':'#fff'}" opacity=".7"/><circle cx="87.5" cy="45" r="10" fill="none" stroke="${dark?'#b8bec3':'#b9bec2'}" stroke-width="1.6"/><text x="87.5" y="107" transform="rotate(90 87.5 107)" text-anchor="middle" font-size="9" font-weight="600" font-family="sans-serif" fill="${dark?'#8c9297':'#a0a5aa'}">hue</text><g class="hd-magnet"><rect x="115" y="37" width="18" height="33" rx="5" fill="#000" opacity=".2" transform="translate(2 3)"/><rect x="115" y="37" width="18" height="33" rx="5" fill="url(#hd-body)" stroke="${dark?'#16181a':'#bfc3c7'}"/><rect x="117" y="39" width="14" height="29" rx="4" fill="none" stroke="${dark?'#55595e':'#fff'}" opacity=".8"/></g>`;
    const smoke = `<rect x="46" y="21" width="108" height="108" rx="35" fill="#000" opacity=".15" transform="translate(2 4)"/><rect x="46" y="20" width="108" height="108" rx="34" fill="url(#hd-body)" stroke="#c6c9cd"/><circle cx="100" cy="74" r="40" fill="none" stroke="#bfc3c7" stroke-width="1.1"/><circle cx="100" cy="74" r="36.8" fill="url(#hd-body)" stroke="#fff"/><rect x="91" y="24" width="18" height="5" rx="2.5" fill="#d1d4d7" stroke="#b6b9bd" stroke-width=".5"/><circle cx="100" cy="74" r="13" fill="#e6e8eb" stroke="#b5bac0" stroke-width=".8"/><circle cx="100" cy="74" r="10.8" fill="#f5f6f7" stroke="#d6d9dc"/><text x="100" y="75.8" text-anchor="middle" font-family="sans-serif" font-size="3.8" fill="#767d85">TEST/HUSH</text><g fill="#858c94">${Array.from({length:5},(_,row)=>Array.from({length:row+2},(_,i)=>`<circle cx="${100-(row+1)*2.1+i*4.2}" cy="${96+row*3}" r="1.1"/>`).join('')).join('')}</g>`;
    const svg = m => {
      const [label,type,finish] = models[m], dark = finish === 'black';
      return `<svg class="hd-front" data-model="${m}" data-finish="${finish}" data-view="front" viewBox="0 0 200 150" role="img" aria-label="${label}">${defs(dark)}${type==='contact' ? '<circle class="hd-cue" cx="100" cy="74" r="65"/>' : '<rect class="hd-cue" x="36" y="9" width="128" height="130" rx="30"/>'}${type==='indoor'?indoor:type==='outdoor'?outdoor:type==='contact'?contact(dark):smoke}</svg>`;
    };
    return { has, options, name, binary, numeric, battery, css, svg };
  })();
